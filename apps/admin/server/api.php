<?php
// OPAmall 관리자 앱 API. 이 파일은 /var/www/opamall/native-admin/api.php 에 배포됩니다.
define('NO_SESSION', false);
require_once dirname(__DIR__).'/common.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Authorization, Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

function oa_json($data, $status = 200) { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
function oa_fail($error, $message, $status = 400) { oa_json(['error' => $error, 'message' => $message], $status); }
function oa_q($value) { return "'".sql_real_escape_string((string)$value)."'"; }
function oa_body() { $body = json_decode(file_get_contents('php://input'), true); return is_array($body) ? $body : []; }
function oa_auth() {
    global $g5;
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/^Bearer\s+([A-Za-z0-9._-]{40,120})$/', $header, $m)) oa_fail('unauthorized', '관리자 로그인이 필요합니다.', 401);
    $hash = hash('sha256', $m[1]);
    $row = sql_fetch("SELECT s.id,s.admin_id,m.mb_name FROM g5_opamall_admin_sessions s JOIN {$g5['member_table']} m ON m.mb_id=s.admin_id WHERE s.token_hash=".oa_q($hash)." AND s.revoked_at IS NULL AND s.expires_at>NOW() LIMIT 1", false);
    if (!$row['admin_id'] || is_admin($row['admin_id']) === '') oa_fail('unauthorized', '관리자 세션이 만료되었습니다.', 401);
    sql_query("UPDATE g5_opamall_admin_sessions SET last_seen_at=NOW() WHERE id=".(int)$row['id'], false);
    return $row;
}
function oa_admin() {
    global $g5;
    $input = oa_body();
    $id = trim((string)($input['id'] ?? ''));
    $password = (string)($input['password'] ?? '');
    if (!preg_match('/^[A-Za-z0-9_@.\-]{1,255}$/D', $id) || $password === '') oa_fail('invalid_login', '관리자 아이디와 비밀번호를 입력해 주세요.', 422);
    $mb = sql_fetch("SELECT mb_id,mb_password,mb_name,mb_level FROM {$g5['member_table']} WHERE mb_id=".oa_q($id)." LIMIT 1", false);
    if (!$mb['mb_id'] || (int)$mb['mb_level'] < 10 || is_admin($mb['mb_id']) === '' || !check_password($password, $mb['mb_password'])) oa_fail('invalid_login', '관리자 계정을 확인해 주세요.', 401);
    $plain = bin2hex(random_bytes(32));
    $hash = hash('sha256', $plain);
    sql_query("INSERT INTO g5_opamall_admin_sessions (admin_id,token_hash,ip,user_agent,expires_at) VALUES (".oa_q($mb['mb_id']).','.oa_q($hash).','.oa_q($_SERVER['REMOTE_ADDR'] ?? '').','.oa_q(substr($_SERVER['HTTP_USER_AGENT'] ?? '',0,255)).",DATE_ADD(NOW(),INTERVAL 30 DAY))");
    oa_json(['token'=>$plain,'admin'=>['id'=>$mb['mb_id'],'name'=>$mb['mb_name'] ?: $mb['mb_id']]]);
}
function oa_order($row, $items) {
    return ['id'=>(string)$row['od_id'],'memberId'=>(string)$row['mb_id'],'name'=>(string)$row['od_name'],'email'=>(string)$row['od_email'],'status'=>(string)$row['od_status'],'payment'=>(string)$row['od_settle_case'],'cartPrice'=>(int)$row['od_cart_price'],'receiptPrice'=>(int)$row['od_receipt_price'],'itemCount'=>(int)$row['od_cart_count'],'time'=>(string)$row['od_time'],'items'=>$items];
}
function oa_orders() {
    global $g5;
    $rows = [];
    $result = sql_query("SELECT od_id,mb_id,od_name,od_email,od_status,od_settle_case,od_cart_price,od_receipt_price,od_cart_count,od_time FROM {$g5['g5_shop_order_table']} ORDER BY od_time DESC LIMIT 100", false);
    while ($row = sql_fetch_array($result)) {
        $items = [];
        $itemsResult = sql_query("SELECT it_name,ct_qty,ct_option FROM {$g5['g5_shop_cart_table']} WHERE od_id=".oa_q($row['od_id'])." ORDER BY ct_id ASC LIMIT 20", false);
        while ($item = sql_fetch_array($itemsResult)) $items[] = ['name'=>(string)$item['it_name'],'qty'=>(int)$item['ct_qty'],'option'=>(string)$item['ct_option']];
        $rows[] = oa_order($row, $items);
    }
    oa_json(['orders'=>$rows]);
}
function oa_push_register($admin) {
    $input = oa_body();
    $device = trim((string)($input['deviceId'] ?? ''));
    $token = trim((string)($input['token'] ?? ''));
    $platform = (string)($input['platform'] ?? '');
    $environment = (string)($input['environment'] ?? 'production');
    $bundle = (string)($input['bundleId'] ?? '');
    if (!preg_match('/^[A-Za-z0-9._-]{16,100}$/D', $device) || strlen($token)<32 || strlen($token)>4096 || preg_match('/\s/', $token) || !in_array($platform,['ios','android'],true) || !in_array($environment,['production','development'],true) || $bundle !== 'net.opamall.admin') oa_fail('invalid_push', '푸시 기기 정보가 올바르지 않습니다.', 422);
    sql_query("INSERT INTO g5_opamall_admin_push_devices (device_id,admin_id,token,platform,environment,bundle_id) VALUES (".oa_q($device).','.oa_q($admin['admin_id']).','.oa_q($token).','.oa_q($platform).','.oa_q($environment).','.oa_q($bundle).") ON DUPLICATE KEY UPDATE admin_id=VALUES(admin_id),token=VALUES(token),platform=VALUES(platform),environment=VALUES(environment),bundle_id=VALUES(bundle_id),enabled=1,updated_at=NOW()");
    oa_json(['registered'=>true]);
}
function oa_push_unregister($admin) {
    $device = trim((string)(oa_body()['deviceId'] ?? ''));
    sql_query("UPDATE g5_opamall_admin_push_devices SET enabled=0,updated_at=NOW() WHERE device_id=".oa_q($device)." AND admin_id=".oa_q($admin['admin_id']));
    oa_json(['ok'=>true]);
}
function oa_push_test($admin) {
    global $g5;
    $device = trim((string)(oa_body()['deviceId'] ?? ''));
    $found = sql_fetch("SELECT id FROM g5_opamall_admin_push_devices WHERE device_id=".oa_q($device)." AND admin_id=".oa_q($admin['admin_id'])." AND enabled=1 LIMIT 1", false);
    if (!$found['id']) oa_fail('device_not_registered', '먼저 이 기기의 주문 알림을 등록해 주세요.', 422);
    $key = 'test:'.$device.':'.bin2hex(random_bytes(8));
    sql_query("INSERT INTO g5_opamall_admin_push_events (event_key,order_id,title,body,data_json) VALUES (".oa_q($key).",'',".oa_q('OPAmall 관리자 알림 테스트').','.oa_q('주문 푸시 발송 경로가 연결되었습니다.').','.oa_q(json_encode(['type'=>'test'],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)).")");
    oa_json(['queued'=>true]);
}

$action = (string)($_GET['action'] ?? '');
if ($action === 'login') oa_admin();
if ($action === 'session') { $admin = oa_auth(); oa_json(['token'=>'','admin'=>['id'=>$admin['admin_id'],'name'=>$admin['mb_name'] ?: $admin['admin_id']]]); }
$admin = oa_auth();
if ($action === 'orders') oa_orders();
if ($action === 'push-register') oa_push_register($admin);
if ($action === 'push-unregister') oa_push_unregister($admin);
if ($action === 'push-test') oa_push_test($admin);
oa_fail('not_found', '지원하지 않는 요청입니다.', 404);
