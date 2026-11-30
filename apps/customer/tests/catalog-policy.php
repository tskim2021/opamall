<?php
require __DIR__.'/../server/catalog-policy.php';
function verify($condition, $message) { if (!$condition) throw new RuntimeException($message); }
verify(native_catalog_mode(false, '') === 'sample', 'Guest must receive samples');
verify(native_catalog_mode(false, 'normal-member') === 'sample', 'Unauthenticated identity must not select catalog');
verify(native_catalog_mode(true, 'test1') === 'sample', 'Demo member must receive samples');
verify(native_catalog_mode(true, 'normal-member') === 'standard', 'Normal authenticated member must retain catalog');
verify(native_catalog_mode(true, '') === 'sample', 'Missing member must fail closed');
$products = require __DIR__.'/../server/sample-catalog.php';
verify(count($products) === 10, 'Exactly ten samples');
verify(count(array_unique(array_column($products, 'id'))) === 10, 'Unique sample IDs');
foreach ($products as $p) {
    verify(strpos($p['id'], 'sample-') === 0, 'Samples must not share shop IDs');
    verify(strpos($p['description'], '販売商品ではありません') !== false, 'Samples must disclose non-sale status');
    verify($p['price'] > 0 && !empty($p['art']), 'Complete sample display data');
}
echo "PASS: identity selection and ten isolated, disclosed sample fixtures\n";
