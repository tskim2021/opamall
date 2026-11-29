<?php
include_once('./_common.php');
include_once(G5_CAPTCHA_PATH.'/captcha.lib.php');

error_reporting( E_ALL );
ini_set( "display_errors", 1 );


if ($is_member) {
    alert(_t("이미 로그인중입니다."));
}

$g5['title'] = ('회원정보 찾기');
include_once(G5_PATH.'/head.sub.php');

$action_url = G5_HTTPS_BBS_URL."/password_lost2.php";

//echo $member_skin_path.'/password_lost.skin.php'; 
include_once($member_skin_path.'/password_lost.skin.php');

include_once(G5_PATH.'/tail.sub.php');
?>
