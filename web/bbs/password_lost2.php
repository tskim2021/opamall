<?php
include_once('./_common.php');
include_once(G5_CAPTCHA_PATH.'/captcha.lib.php');
include_once(G5_LIB_PATH.'/mailer.lib.php');

if ($is_member) {
    alert_close(_t('이미 로그인중입니다.'), G5_URL);
}

//if (!chk_captcha()) {
//    alert(_t('자동등록방지 숫자가 틀렸습니다.'));
//}

if( $_COOKIE["capt"] != $_POST['captcha'] )
{
	echo "<script>alert('"._t('자동등록방지 숫자가 틀렸습니다.')."');</script>";
}

$email = get_email_address(trim($_POST['mb_email']));

if (!$email)
    alert_close(_t('메일주소 오류입니다.'));

$sql = " select count(*) as cnt from {$g5['member_table']} where mb_email = '$email' ";
$row = sql_fetch($sql);
if ($row['cnt'] > 1)
    alert(_t('동일한 메일주소가 2개 이상 존재합니다.').'\\n\\n'._t('관리자에게 문의하여 주십시오.'));

$sql = " select mb_no, mb_id, mb_name, mb_nick, mb_email, mb_datetime, mb_leave_date from {$g5['member_table']} where mb_email = '$email' ";
$mb = sql_fetch($sql);
if (!$mb['mb_id'] || $mb['mb_leave_date'])
    alert(_t('존재하지 않는 회원입니다.'));
else if (is_admin($mb['mb_id']))
    alert(_t('관리자 아이디는 접근 불가합니다.'));

// 임시비밀번호 발급
$change_password = rand(100000, 999999);
$mb_lost_certify = get_encrypt_string($change_password);

// 어떠한 회원정보도 포함되지 않은 일회용 난수를 생성하여 인증에 사용
$mb_nonce = md5(pack('V*', rand(), rand(), rand(), rand()));

// 임시비밀번호와 난수를 mb_lost_certify 필드에 저장
$sql = " update {$g5['member_table']} set mb_lost_certify = '$mb_nonce $mb_lost_certify' where mb_id = '{$mb['mb_id']}' ";
sql_query($sql);

// 인증 링크 생성
$href = G5_BBS_URL.'/password_lost_certify.php?mb_no='.$mb['mb_no'].'&amp;mb_nonce='.$mb_nonce;

$subject = "[".$config['cf_title']."] パスワード再設定のご案内";

$content = "";

$content .= '<div style="margin:30px auto;width:600px;border:10px solid #f7f7f7">';
$content .= '<div style="border:1px solid #dedede">';
$content .= '<h1 style="padding:30px 30px 0;background:#f7f7f7;color:#555;font-size:1.4em">';
$content .= 'パスワード再設定のご案内';
$content .= '</h1>';
$content .= '<span style="display:block;padding:10px 30px 30px;background:#f7f7f7;text-align:right">';
$content .= '<a href="'.G5_URL.'" target="_blank">'.$config['cf_title'].'</a>';
$content .= '</span>';
$content .= '<p style="margin:20px 0 0;padding:30px 30px 30px;border-bottom:1px solid #eee;line-height:1.7em">';
$content .= get_text($mb['mb_name'] !== '' ? $mb['mb_name'] : $mb['mb_id']).' 様<br>'.G5_TIME_YMDHIS.' にパスワード再設定のご依頼を受け付けました。<br><br>';
$content .= '当サイトでは管理者もお客様のパスワードを確認することができないため、新しい仮パスワードを発行してご案内しています。<br>';
$content .= '下記の仮パスワードをご確認のうえ、<span style="color:#ff3061"><strong>「パスワードを変更する」</strong>ボタンをクリックしてください。</span><br>';
$content .= '「パスワードが変更されました」と表示されたら、下記のログインIDと仮パスワードでログインしてください。<br>';
$content .= 'ログイン後は、「情報の変更」メニューから新しいパスワードに変更してください。<br><br><span style="color:#888">※このメールにお心当たりがない場合は、お手数ですが破棄してください。</span>';
$content .= '</p>';
$content .= '<p style="margin:0;padding:30px 30px 30px;border-bottom:1px solid #eee;line-height:1.7em">';
$content .= '<span style="display:inline-block;width:100px">ログインID</span> '.$mb['mb_id'].'<br>';
$content .= '<span style="display:inline-block;width:100px">仮パスワード</span> <strong style="color:#ff3061">'.$change_password.'</strong>';
$content .= '</p>';
$content .= '<a href="'.$href.'" target="_blank" style="display:block;padding:30px 0;background:#484848;color:#fff;text-decoration:none;text-align:center">パスワードを変更する</a>';
$content .= '</div>';
$content .= '</div>';

mailer($config['cf_admin_email_name'], $config['cf_admin_email'], $mb['mb_email'], $subject, $content, 1);

run_event('password_lost2_after', $mb, $mb_nonce, $mb_lost_certify);

alert_close($email.' 宛にパスワード再設定のご案内メールを送信しました。\\n\\nメールをご確認ください。');
?>
