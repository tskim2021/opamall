<?php
if (!defined('_GNUBOARD_')) { http_response_code(404); exit; }
require_once __DIR__.'/catalog-policy.php';
function native_catalog_data() {
    global $is_member, $member, $g5;
    $authenticated = !empty($is_member) && !empty($member['mb_id']);
    $mode = native_catalog_mode($authenticated, $authenticated ? $member['mb_id'] : '');
    $result = array('version'=>2, 'currency'=>'JPY', 'mode'=>$mode,
        'authenticated'=>$authenticated,
        // No member ID, password, session cookie, or personal data is sent to JS.
        'scope'=>hash('sha256', session_id().'|'.($authenticated ? $member['mb_id'] : 'guest')));
    if ($mode === 'sample') {
        $result['categories'] = array(array('id'=>'s1','name'=>'スキンケア'),array('id'=>'s2','name'=>'リップ・ボディ'),array('id'=>'s3','name'=>'ヘアケア'));
        $result['products'] = require __DIR__.'/sample-catalog.php';
        foreach ($result['products'] as &$product) {
            $product += array('sample'=>true,'image'=>'','soldOut'=>false,'inquiry'=>false,'rating'=>0,'reviews'=>0);
        }
        unset($product);
        return $result;
    }
    // Keep the original catalog selection, prices, translation and image mapping.
    $result['categories'] = array();
    $rs = sql_query("SELECT ca_id,ca_name FROM {$g5['g5_shop_category_table']} WHERE ca_use=1 ORDER BY ca_order,ca_id");
    while ($r = sql_fetch_array($rs)) $result['categories'][] = array('id'=>$r['ca_id'],'name'=>native_catalog_text($r['ca_name']));
    $result['products'] = array();
    $rs = sql_query("SELECT i.it_id,i.it_name,i.it_basic,i.it_price,i.it_img1,i.ca_id,i.it_soldout,i.it_tel_inq,i.it_use_avg,i.it_use_cnt FROM {$g5['g5_shop_item_table']} i JOIN {$g5['g5_shop_category_table']} c ON c.ca_id=i.ca_id WHERE i.it_use=1 AND c.ca_use=1 ORDER BY i.it_order,i.it_id DESC LIMIT 2000");
    while ($r = sql_fetch_array($rs)) {
        $image = $r['it_img1'];
        if ($image && !preg_match('#^https?://#', $image)) $image = 'https://opamall.net/data/item/'.implode('/', array_map('rawurlencode', explode('/', $image)));
        if (strpos($image,'http://opamall.net/') === 0) $image = 'https://'.substr($image,7);
        $result['products'][] = array('id'=>$r['it_id'],'name'=>native_catalog_text($r['it_name']),'description'=>native_catalog_text($r['it_basic']),'price'=>(float)$r['it_price'],'image'=>$image,'category'=>$r['ca_id'],'soldOut'=>(bool)$r['it_soldout'],'inquiry'=>(bool)$r['it_tel_inq'],'rating'=>(float)$r['it_use_avg'],'reviews'=>(int)$r['it_use_cnt']);
    }
    return $result;
}
function native_catalog_text($v) { return trim(html_entity_decode(strip_tags(_t((string)$v)), ENT_QUOTES, 'UTF-8')); }
