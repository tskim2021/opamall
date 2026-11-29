<?php
// 会員登録メール (会員様宛)
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

$mail_name    = trim($mb_name) !== '' ? $mb_name : $mb_id;
$mail_certify = !empty($config['cf_use_email_certify']);
$mail_font    = "font-family:'Hiragino Kaku Gothic ProN','Hiragino Sans','Yu Gothic',Meiryo,sans-serif";
$mail_title   = $mail_certify ? '会員登録のご案内' : '会員登録完了のお知らせ';
?>
<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title><?php echo $mail_title; ?> | <?php echo get_text($config['cf_title']); ?></title>
</head>

<body style="margin:0;padding:0;<?php echo $mail_font; ?>;color:#333">

<div style="margin:30px auto;width:600px;max-width:100%;border:10px solid #f7f7f7">
    <div style="border:1px solid #dedede">
        <h1 style="margin:0;padding:30px 30px 0;background:#f7f7f7;color:#555;font-size:1.4em">
            <?php echo $mail_title; ?>
        </h1>

        <p style="margin:20px 0 0;padding:30px 30px 50px;min-height:160px;border-bottom:1px solid #eee;line-height:1.9">
            <b><?php echo get_text($mail_name); ?></b> 様<br><br>
            <?php echo get_text($config['cf_title']); ?> にご登録いただき、誠にありがとうございます。<br>
            <?php if ($mail_certify) { ?>
            下の<strong>「メール認証」</strong>ボタンをクリックすると、会員登録が完了します。<br>
            <?php } else { ?>
            会員登録が完了いたしましたので、お知らせいたします。<br>
            <?php } ?>
            <br>
            今後ともどうぞよろしくお願いいたします。
        </p>

        <span style="display:block;padding:10px 30px 30px;background:#f7f7f7;text-align:right">
            <a href="<?php echo G5_URL ?>" target="_blank"><?php echo get_text($config['cf_title']); ?></a>
        </span>

        <?php if ($mail_certify) { ?>
        <a href="<?php echo $certify_href ?>" target="_blank" style="display:block;padding:30px 0;background:#484848;color:#fff;text-decoration:none;text-align:center">メール認証</a>
        <?php } else { ?>
        <a href="<?php echo G5_URL ?>" target="_blank" style="display:block;padding:30px 0;background:#484848;color:#fff;text-decoration:none;text-align:center">サイトへ移動</a>
        <?php } ?>
    </div>
</div>

</body>
</html>
