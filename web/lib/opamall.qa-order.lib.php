<?php
if (!defined('_GNUBOARD_')) exit;

function opamall_qa_validate_order($value, $member_id)
{
    global $g5;
    if (!is_scalar($value)) throw new InvalidArgumentException('ご自身の注文を選択してください。');
    $id = trim((string)$value);
    if ($id === '') return '';
    if (!preg_match('/\A[0-9]{1,32}\z/', $id) || $member_id === '') {
        throw new InvalidArgumentException('ご自身の注文を選択してください。');
    }
    $owner = sql_real_escape_string($member_id);
    $order = sql_fetch("SELECT od_id FROM {$g5['g5_shop_order_table']} WHERE od_id='$id' AND mb_id='$owner'");
    if (empty($order['od_id'])) throw new InvalidArgumentException('選択できない注文です。ご自身の注文を選択してください。');
    return (string)$order['od_id'];
}

function opamall_qa_member_orders($member_id)
{
    global $g5;
    $owner = sql_real_escape_string($member_id);
    $result = sql_query("SELECT od_id,od_time,
        (SELECT it_name FROM {$g5['g5_shop_cart_table']} WHERE {$g5['g5_shop_cart_table']}.od_id={$g5['g5_shop_order_table']}.od_id ORDER BY ct_id LIMIT 1) product_name
        FROM {$g5['g5_shop_order_table']} WHERE mb_id='$owner' ORDER BY od_id DESC");
    $orders = array();
    while ($order = sql_fetch_array($result)) $orders[] = $order;
    return $orders;
}
