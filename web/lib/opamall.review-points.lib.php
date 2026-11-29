<?php
if (!defined('_GNUBOARD_')) exit;

function opamall_award_review_points($review_id, $member_id, $product_id)
{
    global $g5, $config;
    if (!$config['cf_use_point'] || !$member_id || !$review_id) return false;
    $member_sql = sql_real_escape_string($member_id);
    $product_sql = sql_real_escape_string($product_id);
    $review_id = (int)$review_id;
    $locked = sql_query("LOCK TABLES {$g5['point_table']} WRITE,{$g5['member_table']} WRITE,
        {$g5['g5_shop_order_table']} READ,{$g5['g5_shop_cart_table']} READ,{$g5['g5_shop_item_use_table']} READ", false);
    if (!$locked) throw new RuntimeException('Review reward lock failed');
    try {
        $review = sql_fetch("SELECT is_id FROM {$g5['g5_shop_item_use_table']}
            WHERE is_id='$review_id' AND mb_id='$member_sql' AND it_id='$product_sql'");
        if (empty($review['is_id'])) return false;
        $already = sql_fetch("SELECT po_id FROM {$g5['point_table']} WHERE mb_id='$member_sql'
            AND po_rel_table='@review' AND po_rel_action='review:$review_id' LIMIT 1");
        if (!empty($already['po_id'])) return false;
        $result = sql_query("SELECT MIN({$g5['g5_shop_cart_table']}.ct_id) reward_cart_id
            FROM {$g5['g5_shop_cart_table']} INNER JOIN {$g5['g5_shop_order_table']}
                ON {$g5['g5_shop_order_table']}.od_id={$g5['g5_shop_cart_table']}.od_id
            WHERE {$g5['g5_shop_order_table']}.mb_id='$member_sql'
                AND {$g5['g5_shop_cart_table']}.it_id='$product_sql'
                AND {$g5['g5_shop_order_table']}.od_status IN ('입금','준비','배송','완료')
                AND {$g5['g5_shop_cart_table']}.ct_status IN ('입금','준비','배송','완료')
            GROUP BY {$g5['g5_shop_cart_table']}.od_id ORDER BY reward_cart_id");
        while ($purchase = sql_fetch_array($result)) {
            $cart_id = (int)$purchase['reward_cart_id'];
            $credited = sql_fetch("SELECT po_id FROM {$g5['point_table']} WHERE mb_id='$member_sql'
                AND po_rel_table='@review' AND po_rel_id='$cart_id' LIMIT 1");
            if (!empty($credited['po_id'])) continue;
            return insert_point($member_id, 200, 'レビュー投稿特典（レビュー #'.$review_id.'）',
                '@review', (string)$cart_id, 'review:'.$review_id) === 1;
        }
        return false;
    } finally {
        sql_query('UNLOCK TABLES');
    }
}
