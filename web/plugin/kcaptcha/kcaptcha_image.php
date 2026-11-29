<?php
include_once("_common.php");
include_once('captcha.lib.php');

error_reporting(E_ALL & ~E_DEPRECATED);
ini_set("display_errors", 0);

$captcha = new KCAPTCHA();

//echo get_session("ss_captcha_key");
//exit;

$captcha->setKeyString(get_session("ss_captcha_key"));
$captcha->getKeyString();

//exit;

// Included PHP files can emit whitespace before the JPEG.
while (ob_get_level() > 0) {
    ob_end_clean();
}
$captcha->image();

?>
