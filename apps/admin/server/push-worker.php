<?php
// CLI worker. Apple/Google 자격증명은 서버의 /etc/opamall-admin-push/config.php 에만 둡니다.
require_once dirname(__DIR__).'/common.php';
$configFile = '/etc/opamall-admin-push/config.php';
if (!is_file($configFile)) { fwrite(STDERR, "push provider config is missing\n"); exit(2); }
$provider = require $configFile;
if (!is_array($provider)) { fwrite(STDERR, "push provider config is invalid\n"); exit(2); }

function op_b64($value) { return rtrim(strtr(base64_encode($value), '+/', '-_'), '='); }
function op_der_to_raw_ecdsa($der) {
    $offset = 0;
    if (strlen($der) < 2 || ord($der[$offset++]) !== 0x30) throw new RuntimeException('invalid_ecdsa_signature');
    $length = ord($der[$offset++]);
    if ($length & 0x80) { $bytes = $length & 0x7f; $length = 0; for ($i = 0; $i < $bytes; $i++) $length = ($length << 8) | ord($der[$offset++]); }
    if ($offset + $length > strlen($der) || ord($der[$offset++]) !== 0x02) throw new RuntimeException('invalid_ecdsa_signature');
    $rlen = ord($der[$offset++]);
    if ($rlen & 0x80) { $bytes = $rlen & 0x7f; $rlen = 0; for ($i = 0; $i < $bytes; $i++) $rlen = ($rlen << 8) | ord($der[$offset++]); }
    $r = substr($der, $offset, $rlen); $offset += $rlen;
    if (ord($der[$offset++]) !== 0x02) throw new RuntimeException('invalid_ecdsa_signature');
    $slen = ord($der[$offset++]);
    if ($slen & 0x80) { $bytes = $slen & 0x7f; $slen = 0; for ($i = 0; $i < $bytes; $i++) $slen = ($slen << 8) | ord($der[$offset++]); }
    $s = substr($der, $offset, $slen);
    $r = ltrim($r, "\0"); $s = ltrim($s, "\0");
    return str_pad($r, 32, "\0", STR_PAD_LEFT).str_pad($s, 32, "\0", STR_PAD_LEFT);
}
function op_jwt($header, $payload, $key, $algorithm, $ecdsaRaw = false) {
    $encoded = op_b64(json_encode($header, JSON_UNESCAPED_SLASHES)).'.'.op_b64(json_encode($payload, JSON_UNESCAPED_SLASHES));
    $signature = '';
    if (!openssl_sign($encoded, $signature, $key, $algorithm)) throw new RuntimeException('jwt_sign_failed');
    if ($ecdsaRaw) $signature = op_der_to_raw_ecdsa($signature);
    return $encoded.'.'.op_b64($signature);
}
function op_http($url, $headers, $body = null) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>20,CURLOPT_HTTPHEADER=>$headers,CURLOPT_CUSTOMREQUEST=>$body===null?'GET':'POST']);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
    $response = curl_exec($ch); $status = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE); $error = curl_error($ch); curl_close($ch);
    return [$status, $response === false ? '' : $response, $error];
}
function op_apns_token($cfg) {
    static $token = null;
    if ($token) return $token;
    if (empty($cfg['key_file']) || empty($cfg['key_id']) || empty($cfg['team_id']) || !is_file($cfg['key_file'])) return '';
    $key = file_get_contents($cfg['key_file']);
    $token = op_jwt(['alg'=>'ES256','kid'=>$cfg['key_id']], ['iss'=>$cfg['team_id'],'iat'=>time()], $key, OPENSSL_ALGO_SHA256, true);
    return $token;
}
function op_fcm_token($cfg) {
    static $token = null;
    if ($token) return $token;
    $file = $cfg['service_account_file'] ?? '';
    if (!$file || !is_file($file)) return '';
    $service = json_decode(file_get_contents($file), true);
    if (!$service['client_email'] || !$service['private_key']) return '';
    $now = time();
    $jwt = op_jwt(['alg'=>'RS256','typ'=>'JWT'], ['iss'=>$service['client_email'],'scope'=>'https://www.googleapis.com/auth/firebase.messaging','aud'=>'https://oauth2.googleapis.com/token','iat'=>$now,'exp'=>$now+3600], $service['private_key'], OPENSSL_ALGO_SHA256);
    [$status,$body] = op_http('https://oauth2.googleapis.com/token',['Content-Type: application/x-www-form-urlencoded'],'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion='.rawurlencode($jwt));
    $data = json_decode($body, true);
    if ($status !== 200 || empty($data['access_token'])) throw new RuntimeException('fcm_oauth_failed_'.$status);
    $token = $data['access_token']; return $token;
}
function op_deliver_apns($event, $device, $cfg) {
    $jwt = op_apns_token($cfg); if (!$jwt) return ['status'=>0,'provider'=>''];
    $host = (($device['environment'] ?? '') === 'development') ? 'api.sandbox.push.apple.com' : 'api.push.apple.com';
    $data = json_decode($event['data_json'], true) ?: [];
    [$status,$body] = op_http('https://'.$host.'/3/device/'.rawurlencode($device['token']), ['authorization: bearer '.$jwt,'apns-topic: '.($cfg['topic'] ?? 'net.opamall.admin'),'apns-push-type: alert','apns-priority: 10','Content-Type: application/json'], json_encode(['aps'=>['alert'=>['title'=>$event['title'],'body'=>$event['body']],'sound'=>'default','badge'=>1],'orderId'=>(string)$event['order_id']]+$data, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES));
    return ['status'=>$status,'provider'=>'apns:'.($body ? substr(hash('sha256',$body),0,16) : bin2hex(random_bytes(8)))];
}
function op_deliver_fcm($event, $device, $cfg) {
    $token = op_fcm_token($cfg); if (!$token || empty($cfg['project_id'])) return ['status'=>0,'provider'=>''];
    $data = json_decode($event['data_json'], true) ?: [];
    $data['orderId'] = (string)$event['order_id'];
    $data['eventId'] = (string)$event['id'];
    foreach ($data as $key=>$value) $data[$key] = (string)$value;
    [$status,$body] = op_http('https://fcm.googleapis.com/v1/projects/'.rawurlencode($cfg['project_id']).'/messages:send', ['authorization: Bearer '.$token,'Content-Type: application/json'], json_encode(['message'=>['token'=>$device['token'],'notification'=>['title'=>$event['title'],'body'=>$event['body']],'data'=>$data,'android'=>['priority'=>'HIGH','notification'=>['channel_id'=>'orders','sound'=>'default']]]], JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES));
    $decoded = json_decode($body, true);
    return ['status'=>$status,'provider'=>'fcm:'.($decoded['name'] ?? substr(hash('sha256',$body),0,16))];
}

$sql = "SELECT e.*,d.id device_id,d.token,d.platform,d.environment,d.bundle_id FROM g5_opamall_admin_push_events e JOIN g5_opamall_admin_push_devices d ON d.enabled=1 LEFT JOIN g5_opamall_admin_push_delivery x ON x.event_id=e.id AND x.device_id=d.id WHERE x.event_id IS NULL AND e.created_at>DATE_SUB(NOW(),INTERVAL 3 DAY) ORDER BY e.id LIMIT 100";
$result = sql_query($sql, false); $sent = 0; $failed = 0;
while ($event = sql_fetch_array($result)) {
    try {
        $response = $event['platform'] === 'ios' ? op_deliver_apns($event, $event, $provider['apns'] ?? []) : op_deliver_fcm($event, $event, $provider['fcm'] ?? []);
        if ($response['status'] >= 200 && $response['status'] < 300) {
            sql_query("INSERT IGNORE INTO g5_opamall_admin_push_delivery (event_id,device_id,provider_id) VALUES (".(int)$event['id'].",".(int)$event['device_id'].",'".sql_real_escape_string($response['provider'])."')"); $sent++;
        } elseif ($response['status'] === 410 || $response['status'] === 404) {
            sql_query("UPDATE g5_opamall_admin_push_devices SET enabled=0,updated_at=NOW() WHERE id=".(int)$event['device_id']); $failed++;
        } else { $failed++; }
    } catch (Throwable $error) { fwrite(STDERR, $error->getMessage()."\n"); $failed++; }
}
fwrite(STDOUT, json_encode(['sent'=>$sent,'failed'=>$failed], JSON_UNESCAPED_UNICODE)."\n");
