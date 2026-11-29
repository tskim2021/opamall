<?php
include_once(__DIR__.'/_common.php');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit;
}
if (!isset($_SERVER['HTTP_ORIGIN']) || $_SERVER['HTTP_ORIGIN'] !== 'https://opamall.net') {
    http_response_code(403);
    exit;
}
$raw = file_get_contents('php://input', false, null, 0, 4097);
if (strlen($raw) > 4096) {
    http_response_code(413);
    exit;
}
$data = json_decode($raw, true);
if (!is_array($data) || !isset($data['id'], $data['type'], $data['page']) ||
    !is_string($data['id']) || !preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $data['id']) ||
    !in_array($data['type'], array('page_view', 'click', 'submit'), true) ||
    !is_string($data['page']) || strlen($data['page']) > 255 ||
    !preg_match('~^/(?!/)[a-zA-Z0-9_./-]*(?:\?it_id=[a-zA-Z0-9]{1,20})?$~', $data['page']) ||
    preg_match('~^/(?:admin|adm|api)(?:/|$)~', $data['page'])) {
    http_response_code(400);
    exit;
}
$minute = (int) floor(time() / 60);
$rate = get_session('opamall_analytics_rate');
if (!is_array($rate) || $rate[0] !== $minute)
    $rate = array($minute, 0);
if ($rate[1] >= 120) {
    http_response_code(429);
    exit;
}
$rate[1]++;
set_session('opamall_analytics_rate', $rate);
$id = sql_real_escape_string(strtolower($data['id']));
$type = sql_real_escape_string($data['type']);
$page = sql_real_escape_string($data['page']);
$agent = sql_real_escape_string(substr(isset($_SERVER['HTTP_USER_AGENT']) ? $_SERVER['HTTP_USER_AGENT'] : '', 0, 1024));
$table = G5_TABLE_PREFIX.'opamall_web_events';
$result = sql_query("INSERT IGNORE INTO `{$table}` (event_id,event_type,page,user_agent,created_at) VALUES ('{$id}','{$type}','{$page}','{$agent}',DATE_ADD(UTC_TIMESTAMP(),INTERVAL 9 HOUR))", false);
if (!$result) {
    error_log('[OPAMALL analytics] Event insert failed');
    http_response_code(503);
    exit;
}
// Optional for backwards compatibility with already-open cached pages.
if (isset($data['session']) && is_string($data['session']) && preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $data['session'])) {
    $sid = sql_real_escape_string(strtolower($data['session']));
    $source = 'direct'; $medium = 'none';
    $ref = isset($data['referrer']) && is_string($data['referrer']) ? substr($data['referrer'], 0, 512) : '';
    $host = strtolower(parse_url($ref, PHP_URL_HOST) ?: '');
    $scheme = strtolower(parse_url($ref, PHP_URL_SCHEME) ?: '');
    if ($ref !== '') {
        $source = 'unknown'; $medium = 'unknown';
        if (in_array($scheme, array('http','https'), true) && preg_match('/^[a-z0-9.-]{1,253}$/', $host)) {
            $host = preg_replace('/^www\./', '', $host);
            if ($host === 'opamall.net' || substr($host, -12) === '.opamall.net' || in_array($host, array('129.121.118.1','medimaru.129-121-118-1.sslip.io'), true)) {
                $source = 'internal_unknown'; $medium = 'unknown';
            } elseif (preg_match('/^(?:[^.]+\.)?google\.(?:com|co\.jp|co\.kr|[a-z]{2}|com\.[a-z]{2})$/', $host)) {
                $source = 'google'; $medium = 'organic';
            } elseif ($host === 'search.yahoo.co.jp') {
                $source = 'yahoo_japan'; $medium = 'organic';
            } else { $source = $host; $medium = 'referral'; }
        }
    }
    if (!empty($data['source']) && is_string($data['source']) && preg_match('/^[a-zA-Z0-9_.-]{1,64}$/', $data['source'])) {
        $source = strtolower($data['source']); $medium = 'campaign';
        if (!empty($data['medium']) && is_string($data['medium']) && preg_match('/^[a-zA-Z0-9_.-]{1,64}$/', $data['medium'])) $medium = strtolower($data['medium']);
    }
    $source = sql_real_escape_string($source); $medium = sql_real_escape_string($medium);
    // Duplicate event retries and later internal page views never replace the entry source.
    $session_result = sql_query("INSERT INTO `".G5_TABLE_PREFIX."opamall_web_sessions` (session_id,source,medium,user_agent,started_at,last_seen) VALUES ('{$sid}','{$source}','{$medium}','{$agent}',DATE_ADD(UTC_TIMESTAMP(),INTERVAL 9 HOUR),DATE_ADD(UTC_TIMESTAMP(),INTERVAL 9 HOUR)) ON DUPLICATE KEY UPDATE last_seen=VALUES(last_seen)", false);
    if (!$session_result) error_log('[OPAMALL analytics] Session insert failed');
}

http_response_code(204);
