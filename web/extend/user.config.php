<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

if (!function_exists('opamall_mail_plain')) {
    // HTML -> readable plain text for the text/plain alternative part
    function opamall_mail_plain($html)
    {
        $t = preg_replace('#<(style|head|script)\b[^>]*>.*?</\1>#is', '', $html);
        $t = preg_replace('#<br\s*/?>|</(p|div|tr|h[1-6]|li|table|caption)>#i', "\n", $t);
        $t = preg_replace('#</t[dh]>#i', ' ', $t);
        $t = html_entity_decode(strip_tags($t), ENT_QUOTES, 'UTF-8');
        $t = preg_replace('/[ \t\x{00a0}]+/u', ' ', $t);
        $t = preg_replace('/ *\n */', "\n", $t);
        $t = preg_replace('/\n{3,}/', "\n\n", $t);
        return trim($t);
    }
}

function Gmailer($to, $subject, $content, $type=1, $replyto='', $replyto_name='')
{
    global $config;
    global $g5;


	//echo "1234==>".$config['cf_email_use'];
	//echo "<BR>";

    // 메일발송 사용을 하지 않는다면
//    if (!$config['cf_email_use']) {
//        return;
//    }

    if ($type != 1) {
        $content = nl2br($content);
    }

	//echo G5_PHPMAILER_PATH.'/PHPMailerAutoload.php';
	//exit; 

//    include_once(G5_PHPMAILER_PATH.'/PHPMailerAutoload.php');
//    $mail = new PHPMailer(); // defaults to using php "mail()"
//    if (defined('G5_SMTP') && G5_SMTP) {
//        $mail->isSMTP();
//        $mail->SMTPAuth = true;
//        $mail->SMTPSecure = "ssl";
//        $mail->Host = "smtp.gmail.com";
//        $mail->Port = 465;
//        $mail->Username = "opamall.cs@gmail.com"; //사용할 지메일 계정
//        $mail->Password = "fxuz vqno msri pfmq"; //구글계정 패스워드
//    }
//    $mail->CharSet = 'UTF-8';
//    $mail->From = "opamall.cs@gmail.com"; //발송메일(=사용할 지메일 계정)
//    $mail->FromName = "opamall.cs";
//    $mail->Subject = $subject;
//    $mail->AltBody = ""; // optional, comment out and test
//    $mail->msgHTML($content);
//    $mail->addAddress($to);
//    return $mail->send();

	include_once(G5_PHPMAILER_PATH.'/PHPMailerAutoload.php');

$mail = new PHPMailer(true);

try {
    // SMTP 설정
    $mail->SMTPDebug = 0; // 운영: 디버그 출력 끔
    $mail->isSMTP();
    $mail->CharSet = "utf-8";
    $mail->Host = 'box5298.bluehost.com'; // 제공된 Outgoing Server
    $mail->SMTPAuth = true;
    $mail->Username = 'cs@opamall.net'; // 이메일 계정
    $mail->Password = 'apfmtl1!'; // 이메일 비밀번호
    $mail->SMTPSecure = 'ssl'; // SSL 사용
    $mail->Port = 465; // SSL 포트
    // SSL 인증 우회 옵션 설정 (필요 시)
    /*
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );
    */
    // 발신자 설정
    $mail->setFrom('cs@opamall.net', (!empty($config['cf_admin_email_name']) ? $config['cf_admin_email_name'] : 'OPAmall'));
    // 고객이 보낸 문의/주문 알림은 고객 메일로 바로 답장할 수 있도록 Reply-To 지정 (운영 메일 주소와 같으면 생략)
    if ($replyto !== '' && filter_var($replyto, FILTER_VALIDATE_EMAIL) && strcasecmp($replyto, 'cs@opamall.net') !== 0) {
        try { $mail->addReplyTo($replyto, (string)$replyto_name); } catch (Exception $e2) { }
    }

    // 수신자 추가
    $mail->addAddress($to);

    // 메일 내용 설정
    $mail->isHTML(true);
    $mail->Subject = mb_convert_encoding($subject, 'UTF-8');
    $mail->Body = $content;
    $mail->AltBody = opamall_mail_plain($content);

    // 메일 전송
    return $mail->send();
   // echo '메시지가 성공적으로 전송되었습니다.';
} catch (Exception $e) {
    error_log('[Gmailer] send failed: ' . $e->getMessage());
    return false;
}
	
}




?>