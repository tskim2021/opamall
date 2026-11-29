<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

include_once(G5_LIB_PATH.'/mailer.lib.php');

//------------------------------------------------------------------------------
// 운영자에게 메일보내기
//------------------------------------------------------------------------------
// 메일 작성/발송 오류가 주문 완료 처리를 막지 않도록 보호
try {
    $subject = '['.$config['cf_title'].'] 新規ご注文のお知らせ（注文番号 '.$od_id.' / '.($od_name !== '' ? $od_name : $member['mb_id']).' 様）';
    $ob_lvl = ob_get_level();
    ob_start();
    include G5_SHOP_PATH.'/mail/orderupdate1.mail.php';
    $content = ob_get_contents();
    ob_end_clean();

    $admin_mail_sent = Gmailer('opamall.cs@gmail.com', $subject, $content, 1, $od_email, $od_name);
    if (!$admin_mail_sent) error_log('[ordermail] admin notification delivery failed');
} catch (Throwable $e) {
    while (ob_get_level() > $ob_lvl) ob_end_clean();
    error_log('[ordermail] admin mail failed: '.$e->getMessage());
}
//------------------------------------------------------------------------------

//------------------------------------------------------------------------------
// 주문자에게 메일보내기
//------------------------------------------------------------------------------
try {
    $subject = '['.$config['cf_title'].'] ご注文ありがとうございます（注文番号 '.$od_id.'）';
    $ob_lvl = ob_get_level();
    ob_start();
    include G5_SHOP_PATH.'/mail/orderupdate2.mail.php';
    $content = ob_get_contents();
    ob_end_clean();

    mailer($config['cf_admin_email_name'], $config['cf_admin_email'], $od_email, $subject, $content, 1);
} catch (Throwable $e) {
    while (ob_get_level() > $ob_lvl) ob_end_clean();
    error_log('[ordermail] customer mail failed: '.$e->getMessage());
}
//------------------------------------------------------------------------------


//------------------------------------------------------------------------------
// 판매자에게 메일 보내기 (상품별로 보낸다.)
//------------------------------------------------------------------------------

unset($list);
$sql = " select b.it_sell_email,
                a.it_id,
                a.it_name,
                a.io_id
           from {$g5['g5_shop_cart_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id )
          where a.od_id = '$od_id'
            and a.ct_select = '1'
            and b.it_sell_email <> ''
          group by a.it_id, a.io_id ";
$result = sql_query($sql);
for ($i=0; $row=sql_fetch_array($result); $i++)
{
    // 합계금액 계산 (같은 상품이라도 옵션/묶음구매 단위(io_id)가 다르면 별도로 집계)
    // 주의: io_type=0(묶음구매 옵션)에서는 io_price가 이미 그 옵션 1건의 총액이고
    // ct_qty는 박스 수 표기를 겸하므로 ct_qty를 곱하면 안 됨 (곱하면 중복 계산되어 과청구됨)
    $sql = " select SUM(IF(io_type = 1, (io_price * ct_qty), ((ct_price + io_price)))) as price,
                    SUM(ct_point * ct_qty) as point,
                    SUM(ct_qty) as qty
                from {$g5['g5_shop_cart_table']}
                where it_id = '{$row['it_id']}'
                  and io_id = '{$row['io_id']}'
                  and od_id = '$od_id'
                  and ct_select = '1' ";
    $sum = sql_fetch($sql);

    // 옵션정보
    $sql2 = " select ct_option, ct_qty, io_price
                from {$g5['g5_shop_cart_table']}
                where it_id = '{$row['it_id']}' and io_id = '{$row['io_id']}' and od_id = '$od_id' and ct_select = '1'
                order by io_type asc, ct_id asc ";
    $result2 = sql_query($sql2);

    $options = '';
    $options_ul = ' style="margin:0;padding:0"'; // ul style
    $options_li = ' style="padding:5px 0;list-style:none"'; // li style
    for($k=0; $row2=sql_fetch_array($result2); $k++) {
        if($k == 0)
            $options .= '<ul'.$options_ul.'>'.PHP_EOL;
        $price_plus = '';
        if($row2['io_price'] >= 0)
            $price_plus = '+';
		//$row2['ct_option'].
        //$options .= '<li'.$options_li.'>'.$row2['ct_option'].' ('.$price_plus.display_priceRecent($row2['io_price']).') '.$row2['ct_qty'].'개</li>'.PHP_EOL;
		$options .= '<li'.$options_li.'>'.' ('.$price_plus.display_priceRecent($row2['io_price']).') '.$row2['ct_qty']._t('개').'</li>'.PHP_EOL;
    }

    if($k > 0)
        $options .= '</ul>';

    $list[$i]['it_id']   = $row['it_id'];
    $list[$i]['it_simg'] = get_it_image($row['it_id'], 70, 70);
    $list[$i]['it_name'] = $row['it_name'];
    $list[$i]['it_opt']  = $options;
    $list[$i]['ct_price'] = $sum['price'];

    $subject = $config['cf_title'].' - '._t('주문 알림 메일').' ('._t('주문자').' '.$od_name._t('님').')';
    ob_start();
    include G5_SHOP_PATH.'/mail/orderupdate3.mail.php';
    $content = ob_get_contents();
    ob_end_clean();

    mailer($config['cf_admin_email_name'], $config['cf_admin_email'],  $row['it_sell_email'], $subject, $content, 1);
}
//==============================================================================
?>
