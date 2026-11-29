<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

include_once(G5_SHOP_PATH.'/settle_stripe.inc.php');
require_once(G5_SHOP_PATH.'/stripe/lib/Stripe.php');

Stripe::setApiKey($stripe['secret_key']);

$ch = Stripe_Charge::retrieve($od_tno);

// 취소처리 
// $ch->refunds->create(array('amount' => $pg_price));
