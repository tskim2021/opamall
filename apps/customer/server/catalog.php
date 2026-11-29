<?php
// Public, read-only catalog. No member information, keys or order data are returned.
if ($_SERVER['REQUEST_METHOD'] !== 'GET') { http_response_code(405); exit; }
ob_start();
include_once(dirname(__DIR__).'/common.php');
ob_end_clean();
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');
function app_text($v) { return trim(html_entity_decode(strip_tags(_t((string)$v)), ENT_QUOTES, 'UTF-8')); }
$categories = array();
$rs = sql_query("SELECT ca_id,ca_name FROM {$g5['g5_shop_category_table']} WHERE ca_use=1 ORDER BY ca_order,ca_id");
while ($r = sql_fetch_array($rs)) $categories[] = array('id'=>$r['ca_id'], 'name'=>app_text($r['ca_name']));
$products = array();
$rs = sql_query("SELECT i.it_id,i.it_name,i.it_basic,i.it_price,i.it_img1,i.ca_id,i.it_soldout,i.it_tel_inq,i.it_use_avg,i.it_use_cnt FROM {$g5['g5_shop_item_table']} i JOIN {$g5['g5_shop_category_table']} c ON c.ca_id=i.ca_id WHERE i.it_use=1 AND c.ca_use=1 ORDER BY i.it_order,i.it_id DESC LIMIT 2000");
while ($r = sql_fetch_array($rs)) {
    $image = $r['it_img1'];
    if ($image && !preg_match('#^https?://#', $image)) $image = 'https://opamall.net/data/item/'.implode('/', array_map('rawurlencode', explode('/', $image)));
    if (strpos($image, 'http://opamall.net/') === 0) $image = 'https://'.substr($image,7);
    $products[] = array('id'=>$r['it_id'],'name'=>app_text($r['it_name']),'description'=>app_text($r['it_basic']),'price'=>(float)$r['it_price'],'image'=>$image,'category'=>$r['ca_id'],'soldOut'=>(bool)$r['it_soldout'],'inquiry'=>(bool)$r['it_tel_inq'],'rating'=>(float)$r['it_use_avg'],'reviews'=>(int)$r['it_use_cnt']);
}
echo json_encode(array('currency'=>'JPY','categories'=>$categories,'products'=>$products), JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_INVALID_UTF8_SUBSTITUTE);
