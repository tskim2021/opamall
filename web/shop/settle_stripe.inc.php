<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

/*
 * Use only the Stripe settings saved in the current OPAMALL admin page.
 */
$stripe_admin = sql_fetch("SELECT publicKey, secretKey
                           FROM paymentSettings
                           WHERE provider = 'stripe'
                             AND isActive = 1
                             AND mode = 'live'
                           LIMIT 1");

if (empty($stripe_admin['secretKey']) || empty($stripe_admin['publicKey'])) {
    die('Stripe payment settings are not configured in the admin panel.');
}

$stripe = array(
  'secret_key'      => $stripe_admin['secretKey'],
  'publishable_key' => $stripe_admin['publicKey']
);

$stripe_logo_image = '';
$logo_img = G5_DATA_PATH.'/common/stripe_logo_img';
if (file_exists($logo_img))
    $stripe_logo_image = G5_DATA_URL.'/common/stripe_logo_img';
?>
