<?php
// The same WKWebView/Android cookie store is used by login and this bridge.
if ($_SERVER['REQUEST_METHOD'] !== 'GET') { http_response_code(405); exit; }
ob_start();
include_once dirname(__DIR__).'/common.php';
ob_end_clean();
require_once __DIR__.'/catalog-data.php';
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('Vary: Cookie');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');
$nonce = bin2hex(random_bytes(18));
header("Content-Security-Policy: default-src 'none'; script-src 'nonce-$nonce'; style-src 'unsafe-inline'; frame-ancestors 'self'");
$message = array('type'=>'opamall.catalog', 'request'=>substr((string)($_GET['request'] ?? ''),0,80), 'catalog'=>native_catalog_data());
?><!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OPAmall アカウント確認</title><body style="font-family:system-ui;padding:24px;color:#142A48"><p>アカウントを確認しました。この画面を閉じて商品一覧に戻ってください。</p><script nonce="<?php echo $nonce; ?>">
if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(<?php echo json_encode(json_encode($message, JSON_INVALID_UTF8_SUBSTITUTE), JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT); ?>);
</script></body></html>
