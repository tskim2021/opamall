<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

/*
* orderformupdate.php 에서 사용.
*/

include_once(G5_SHOP_PATH.'/settle_stripe.inc.php');
require_once(G5_SHOP_PATH.'/stripe/lib/Stripe.php');

Stripe::setApiKey($stripe['secret_key']);

$token      = $_POST['stripeToken'];
$good_mny   = (int)$_POST['good_mny'];

$cemail = $od_email ? $od_email : 'customer@example.com';
if (strtoupper($default['de_stripe_currency']) == 'USD') {
    $order_price = (number_format($order_price, 2, '.', '') * 100);
}

$error = '';
try {
    $charge = Stripe_Charge::create(array(
        "amount" => $order_price,
        "currency" => $default['de_stripe_currency'],
        "card" => $token,
        "description" => $cemail
    ));
}
catch (Exception $e) {
    $error = $e->getMessage();
}

if ($error) {
    alert($e->getMessage());
}

$od_tno             = $charge->id;
$od_app_no          = $charge->customer;
$od_receipt_price   = $charge->amount;
$pg_price           = $od_receipt_price;
$od_receipt_time    = G5_TIME_YMDHIS;
$od_bank_account    = '';