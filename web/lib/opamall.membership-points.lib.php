<?php
if (!defined('_GNUBOARD_')) exit;

$g5['opamall_order_rewards_table'] = G5_TABLE_PREFIX.'opamall_order_rewards';
$g5['opamall_membership_policy_view'] = G5_TABLE_PREFIX.'opamall_membership_policy';
$g5['opamall_member_tiers_table'] = G5_TABLE_PREFIX.'opamall_member_tiers';

function opamall_membership_current_tier($member_id)
{
    global $g5;
    static $tiers = array();
    if (!$member_id) return null;
    if (array_key_exists($member_id, $tiers)) return $tiers[$member_id];
    $member_sql = sql_real_escape_string($member_id);
    $tiers[$member_id] = sql_fetch("SELECT t.tier_id,t.tier_name,t.point_rate
        FROM {$g5['opamall_membership_policy_view']} t
        LEFT JOIN {$g5['opamall_member_tiers_table']} m ON m.mb_id='$member_sql'
        WHERE t.is_active=1 AND (t.tier_id=m.tier_id OR t.min_amount=0)
        ORDER BY (t.tier_id=COALESCE(m.tier_id,-1)) DESC,t.sort_order,t.tier_id LIMIT 1");
    return $tiers[$member_id];
}

function opamall_membership_item_estimate($item, $option_id)
{
    global $g5, $member, $config;
    if (empty($member['mb_id']) || empty($config['cf_use_point'])) return null;
    $tier = opamall_membership_current_tier($member['mb_id']);
    if (empty($tier['tier_id'])) return null;
    $price = (int)$item['it_price'];
    if ($option_id !== '') {
        $item_id = sql_real_escape_string($item['it_id']);
        $option_id = sql_real_escape_string($option_id);
        $option = sql_fetch("SELECT io_price FROM {$g5['g5_shop_item_option_table']}
            WHERE it_id='$item_id' AND io_id='$option_id' AND io_type='0' AND io_use='1' LIMIT 1");
        if ($option) $price += (int)$option['io_price'];
    }
    return intdiv(max(0, $price) * (int)round((float)$tier['point_rate'] * 100), 10000);
}

function opamall_membership_reward_target($order, $reward, $product_amount, $credited, $now)
{
    if (in_array($order['od_status'], array('취소', '반품', '품절'), true)) return 0;
    $shipping = max(0, (int)$order['od_send_cost'] + (int)$order['od_send_cost2'] - (int)$order['od_send_coupon']);
    $cash = max(0, (int)$order['od_receipt_price'] - (int)$order['od_refund_price'] - $shipping);
    $products = max(0, $product_amount - (int)$order['od_coupon']);
    $base = min($cash, $products);
    $target = intdiv($base * (int)round((float)$reward['point_rate'] * 100), 10000);
    $due = strtotime($reward['created_at']) + max(0, (int)$reward['waiting_days']) * 86400;
    if ($order['od_status'] !== '완료' || (int)$order['od_misu'] > 0 || $now < $due) {
        return min(max(0, $credited), $target);
    }
    return $target;
}

function opamall_settle_membership_points($now = null)
{
    global $g5, $config;
    $summary = array('checked' => 0, 'credited' => 0, 'reversed' => 0);
    if (empty($config['cf_use_point'])) return $summary;
    if ($now === null) $now = time();
    $lock = sql_fetch("SELECT GET_LOCK('opamall_membership_points_settlement',0) acquired");
    if (empty($lock['acquired'])) return $summary;
    try {
        $orders = sql_query("SELECT od_id FROM {$g5['opamall_order_rewards_table']} ORDER BY od_id");
        while ($candidate = sql_fetch_array($orders)) {
            $order_id = sql_real_escape_string($candidate['od_id']);
            $locked = sql_query("LOCK TABLES {$g5['point_table']} WRITE,{$g5['member_table']} WRITE,
                {$g5['g5_shop_order_table']} READ,{$g5['g5_shop_cart_table']} READ,
                {$g5['opamall_order_rewards_table']} WRITE", false);
            if (!$locked) throw new RuntimeException('Membership settlement lock failed');
            try {
                $reward = sql_fetch("SELECT * FROM {$g5['opamall_order_rewards_table']} WHERE od_id='$order_id'");
                $order = sql_fetch("SELECT * FROM {$g5['g5_shop_order_table']} WHERE od_id='$order_id'");
                if (!$order || $order['mb_id'] !== $reward['mb_id']) continue;
                $member_id = sql_real_escape_string($reward['mb_id']);
                $owner = sql_fetch("SELECT mb_id,mb_leave_date FROM {$g5['member_table']} WHERE mb_id='$member_id'");
                if (!$owner) continue;
                $ledger = sql_fetch("SELECT COALESCE(SUM(po_point),0) credited,
                    COALESCE(MAX(CAST(SUBSTRING_INDEX(po_rel_action,':',-1) AS UNSIGNED)),0) revision
                    FROM {$g5['point_table']} WHERE mb_id='$member_id'
                      AND po_rel_table='@membership' AND po_rel_id='$order_id'");
                $products = sql_fetch("SELECT COALESCE(SUM(
                    GREATEST(0,IF(io_type=1,io_price,ct_price+io_price)*ct_qty-cp_price)),0) amount
                    FROM {$g5['g5_shop_cart_table']} WHERE od_id='$order_id' AND ct_status='완료'");
                $credited = (int)$ledger['credited'];
                $target = opamall_membership_reward_target($order, $reward, (int)$products['amount'], $credited, $now);
                if ($owner['mb_leave_date'] !== '') $target = min($credited, $target);
                $delta = $target - $credited;
                if ($delta) {
                    $revision = (int)$ledger['revision'] + 1;
                    $content = $delta > 0 ? '会員ランク購入特典' : '注文取消・返金に伴う会員特典調整';
                    $content .= '（'.$reward['tier_name'].' '.$reward['point_rate'].'%）注文 #'.$order_id;
                    $result = insert_point($reward['mb_id'], $delta, $content, '@membership', $order_id, 'change:'.$revision);
                    if ($result !== 1) throw new RuntimeException('Membership reward could not be recorded');
                    if ($delta > 0) $summary['credited'] += $delta;
                    else $summary['reversed'] -= $delta;
                }
                sql_query("UPDATE {$g5['opamall_order_rewards_table']} SET net_points='$target',
                    checked_at='".G5_TIME_YMDHIS."' WHERE od_id='$order_id'");
                $summary['checked']++;
            } finally {
                sql_query('UNLOCK TABLES');
            }
        }
    } finally {
        sql_query("SELECT RELEASE_LOCK('opamall_membership_points_settlement')");
    }
    return $summary;
}
