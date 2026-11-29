<?php
include_once("_common.php");

$number = get_session("ss_captcha_key");
if (is_string($number) && preg_match('/\A[0-9]{6}\z/', $number)) {
    echo G5_CAPTCHA_URL.'/kcaptcha_audio.php';
}
