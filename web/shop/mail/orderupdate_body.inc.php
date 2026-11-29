<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가
/*
 * 注文メール本文 (顧客宛 / 管理者宛 共通)
 * 呼び出し側で $mail_for_admin (true=管理者宛) を設定してから include する。
 * 使用変数: $list, $ttotal_price, $od_*  (shop/ordermail1.inc.php / shop/orderformupdate.php)
 */
$mail_for_admin = !empty($mail_for_admin);

$mail_font  = "font-family:'Hiragino Kaku Gothic ProN','Hiragino Sans','Yu Gothic',Meiryo,sans-serif";
$cont_st    = 'margin:0 auto 20px;width:94%;border:0;border-collapse:collapse';
$caption_st = 'padding:0 0 6px;font-weight:bold;text-align:left';
$th_st      = 'padding:8px;border-top:1px solid #e9e9e9;border-bottom:1px solid #e9e9e9;background:#f5f6fa;text-align:left;font-weight:normal;color:#555;vertical-align:top';
$td_st      = 'padding:8px;border-top:1px solid #e9e9e9;border-bottom:1px solid #e9e9e9;vertical-align:top';
$ft_a_st    = 'display:block;padding:30px 0;background:#484848;color:#fff;text-align:center;text-decoration:none';

$od_name_kana   = trim($od_name3.' '.$od_name4);
$orderer_name   = $od_name_kana !== '' ? $od_name_kana : $od_name;
$od_b_name_kana = trim($od_b_name3.' '.$od_b_name4);
$taker_name     = $od_b_name_kana !== '' ? $od_b_name_kana : $od_b_name;

$pay_labels = array(
    'stripe'   => 'クレジット/デビットカード',
    '신용카드' => 'クレジット/デビットカード',
    '무통장'   => '銀行振込',
    '계좌이체' => '口座振替',
    '가상계좌' => '仮想口座',
    '휴대폰'   => '携帯電話決済',
    '간편결제' => '簡易決済',
);
$pay_label = isset($pay_labels[$od_settle_case]) ? $pay_labels[$od_settle_case] : $od_settle_case;

$mail_heading = $mail_for_admin ? '新規ご注文のお知らせ' : 'ご注文ありがとうございます';
$mail_support = !empty($config['cf_admin_email']) ? $config['cf_admin_email'] : '';
?>
<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title><?php echo get_text($config['cf_title']); ?> - <?php echo $mail_heading; ?></title>
</head>

<body style="margin:0;padding:0;<?php echo $mail_font; ?>;color:#333">

<div style="margin:30px auto;width:600px;max-width:100%;border:10px solid #f7f7f7">
    <div style="border:1px solid #dedede">
        <h1 style="margin:0 0 20px;padding:30px 30px 20px;background:#f7f7f7;color:#555;font-size:1.4em">
            <?php echo get_text($config['cf_title']); ?> - <?php echo $mail_heading; ?>
        </h1>

        <p style="<?php echo $cont_st; ?>;line-height:1.8">
            <?php if ($mail_for_admin) { ?>
            新しいご注文が入りました。<br>
            <?php } else { ?>
            <b><?php echo get_text($orderer_name); ?></b> 様<br>
            このたびはご注文いただき、誠にありがとうございます。<br>
            下記の内容でご注文を承りました。<br>
            <?php } ?>
            <br>
            <strong>注文番号 <?php echo $od_id; ?></strong><br>
            ご注文日時 <?php echo G5_TIME_YMDHIS; ?>（<?php echo get_yoil(G5_TIME_YMDHIS); ?>）
        </p>

        <table style="<?php echo $cont_st; ?>">
        <caption style="<?php echo $caption_st; ?>">ご注文内容</caption>
        <tbody>
        <?php for ($i=0; $i<count($list); $i++) { ?>
        <tr>
            <td style="<?php echo $td_st; ?>;width:78px"><?php echo $list[$i]['it_simg']; ?></td>
            <td style="<?php echo $td_st; ?>">
                <a href="<?php echo shop_item_url($list[$i]['it_id']); ?>" target="_blank" style="color:#333;text-decoration:none;font-weight:bold"><?php echo $list[$i]['it_name']; ?></a>
                <?php echo $list[$i]['it_opt']; ?>
            </td>
            <td style="<?php echo $td_st; ?>;text-align:right;white-space:nowrap"><?php echo display_priceRecent($list[$i]['stotal_price']); ?></td>
        </tr>
        <?php } ?>
        <tr>
            <td colspan="2" style="<?php echo $th_st; ?>">送料</td>
            <td style="<?php echo $th_st; ?>;text-align:right;white-space:nowrap"><?php echo $od_send_cost > 0 ? display_priceRecent($od_send_cost) : '無料'; ?></td>
        </tr>
        <?php if ($od_send_cost2 > 0) { ?>
        <tr>
            <td colspan="2" style="<?php echo $th_st; ?>">追加送料</td>
            <td style="<?php echo $th_st; ?>;text-align:right;white-space:nowrap"><?php echo display_priceRecent($od_send_cost2); ?></td>
        </tr>
        <?php } ?>
        <tr>
            <td colspan="2" style="<?php echo $th_st; ?>"><strong>お支払い合計</strong></td>
            <td style="<?php echo $th_st; ?>;text-align:right;white-space:nowrap"><strong><?php echo display_priceRecent($ttotal_price); ?></strong></td>
        </tr>
        </tbody>
        </table>

        <table style="<?php echo $cont_st; ?>">
        <caption style="<?php echo $caption_st; ?>">お支払い情報</caption>
        <colgroup>
            <col style="width:130px">
            <col>
        </colgroup>
        <tbody>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">お支払い方法</th>
            <td style="<?php echo $td_st; ?>"><?php echo get_text($pay_label); ?></td>
        </tr>
        <?php if ($od_receipt_price > 0) { ?>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">お支払い金額</th>
            <td style="<?php echo $td_st; ?>"><?php echo display_priceRecent($od_receipt_price); ?>（決済完了）</td>
        </tr>
        <?php } ?>
        <?php if ($od_receipt_point > 0) { ?>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">ポイント利用</th>
            <td style="<?php echo $td_st; ?>"><?php echo display_point($od_receipt_point); ?></td>
        </tr>
        <?php } ?>
        </tbody>
        </table>

        <table style="<?php echo $cont_st; ?>">
        <caption style="<?php echo $caption_st; ?>">ご注文者</caption>
        <colgroup>
            <col style="width:130px">
            <col>
        </colgroup>
        <tbody>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">お名前（カナ）</th>
            <td style="<?php echo $td_st; ?>"><?php echo get_text($orderer_name); ?></td>
        </tr>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">連絡先</th>
            <td style="<?php echo $td_st; ?>"><?php echo get_text($od_tel); ?></td>
        </tr>
        <?php if ($mail_for_admin && !empty($od_email)) { ?>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">メールアドレス</th>
            <td style="<?php echo $td_st; ?>"><?php echo get_text($od_email); ?></td>
        </tr>
        <?php } ?>
        </tbody>
        </table>

        <table style="<?php echo $cont_st; ?>">
        <caption style="<?php echo $caption_st; ?>">お届け先</caption>
        <colgroup>
            <col style="width:130px">
            <col>
        </colgroup>
        <tbody>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">お名前（カナ）</th>
            <td style="<?php echo $td_st; ?>"><?php echo get_text($taker_name); ?></td>
        </tr>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">連絡先</th>
            <td style="<?php echo $td_st; ?>"><?php echo get_text($od_b_tel); ?></td>
        </tr>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">住所</th>
            <td style="<?php echo $td_st; ?>"><?php echo sprintf("〒%s%s", $od_b_zip1, $od_b_zip2).' '.print_address($od_b_addr1, $od_b_addr2, $od_b_addr3, $od_b_addr_jibeon); ?></td>
        </tr>
        <?php if ($od_hope_date) { ?>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">配送希望日</th>
            <td style="<?php echo $td_st; ?>"><?php echo $od_hope_date; ?>（<?php echo get_yoil($od_hope_date); ?>）</td>
        </tr>
        <?php } ?>
        <tr>
            <th scope="row" style="<?php echo $th_st; ?>">配送のご要望</th>
            <td style="<?php echo $td_st; ?>"><?php echo $od_memo !== '' ? $od_memo : '―'; ?></td>
        </tr>
        </tbody>
        </table>

        <?php if (!$mail_for_admin) { ?>
        <p style="<?php echo $cont_st; ?>;line-height:1.8">
            発送状況は、マイページの「注文詳細」からご確認いただけます。<br>
            ご不明な点がございましたら、<?php echo $mail_support !== '' ? '<b>'.get_text($mail_support).'</b> ' : ''; ?>までお問い合わせください。
        </p>
        <a href="<?php echo G5_SHOP_URL.'/orderinquiry.php'; ?>" target="_blank" style="<?php echo $ft_a_st; ?>">注文内容を確認する</a>
        <?php } else { ?>
        <a href="<?php echo G5_URL.'/admin/'; ?>" target="_blank" style="<?php echo $ft_a_st; ?>">管理画面で注文を確認する</a>
        <?php } ?>

    </div>
</div>

</body>
</html>
