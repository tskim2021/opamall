<?php
include_once("_common.php");

$number = get_session("ss_captcha_key");
if (!is_string($number) || !preg_match('/\A[0-9]{6}\z/', $number)) {
    http_response_code(400);
    exit;
}

$files = array();
foreach (str_split($number) as $digit) {
    $file = G5_CAPTCHA_PATH.'/mp3/'.$config['cf_captcha_mp3'].'/'.$digit.'.mp3';
    if (!is_readable($file)) {
        http_response_code(503);
        exit;
    }
    $files[] = $file;
}

// Stream only this session's challenge without exposing the private cache directory.
while (ob_get_level() > 0) {
    ob_end_clean();
}
header('Content-Type: audio/mpeg');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');
foreach ($files as $file) {
    readfile($file);
}
