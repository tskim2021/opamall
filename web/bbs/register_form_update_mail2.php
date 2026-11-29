<?php
// 会員登録通知メール (管理者宛)
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

$mail_name = trim($mb_name) !== '' ? $mb_name : $mb_id;
$mail_font = "font-family:'Hiragino Kaku Gothic ProN','Hiragino Sans','Yu Gothic',Meiryo,sans-serif";
?>
<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>会員登録通知メール</title>
</head>

<body style="margin:0;padding:0;<?php echo $mail_font; ?>;color:#333">

<div style="margin:30px auto;width:600px;max-width:100%;border:10px solid #f7f7f7">
    <div style="border:1px solid #dedede">
        <h1 style="margin:0;padding:30px 30px 0;background:#f7f7f7;color:#555;font-size:1.4em">
            会員登録通知メール
        </h1>
        <span style="display:block;padding:10px 30px 30px;background:#f7f7f7;text-align:right">
            <a href="<?php echo G5_URL ?>" target="_blank"><?php echo get_text($config['cf_title']); ?></a>
        </span>
        <p style="margin:20px 0 0;padding:30px 30px 50px;min-height:160px;border-bottom:1px solid #eee;line-height:1.9">
            <b><?php echo get_text($mail_name); ?></b> 様が会員登録しました。<br>
            会員ID : <b><?php echo get_text($mb_id); ?></b><br>
            お名前 : <?php echo get_text($mb_name); ?><br>
            <?php if (isset($mb_nick) && $mb_nick !== '') { ?>ニックネーム : <?php echo get_text($mb_nick); ?><br><?php } ?>
            メールアドレス : <?php echo get_text($mb_email); ?><br>
            <?php if (!empty($mb_recommend)) { ?>紹介者ID : <?php echo get_text($mb_recommend); ?><?php } ?>
        </p>
        <a href="<?php echo G5_URL ?>/admin/" style="display:block;padding:30px 0;background:#484848;color:#fff;text-decoration:none;text-align:center">管理画面を開く</a>
    </div>
</div>

</body>
</html>
