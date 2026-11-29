<?php
include_once('./_common.php');

if(defined('G5_USE_NEW_CODE') && G5_USE_NEW_CODE) { /// new code

$s_cart_id = get_session('ss_cart_id');

// 같은 상품이라도 옵션(io_id, 묶음구매 단위)별로 줄이 나뉘어 있을 수 있으므로
// it_id 단독이 아니라 it_id/io_id 쌍으로 어떤 줄이 선택됐는지 판단한다.
$post_it_id = (isset($_POST['it_id']) && is_array($_POST['it_id'])) ? $_POST['it_id'] : array();
$post_io_id = (isset($_POST['io_id']) && is_array($_POST['io_id'])) ? $_POST['io_id'] : array();

$pairs = array();
for ($i = 0; $i < count($post_it_id); $i++) {
    $it_id = preg_replace('#[^A-Za-z0-9_\-]#', '', $post_it_id[$i]);
    $io_id = isset($post_io_id[$i]) ? preg_replace('#[^A-Za-z0-9_\-]#', '', $post_io_id[$i]) : '';
    if ($it_id === '')
        continue;
    $pairs[] = array('it_id' => $it_id, 'io_id' => $io_id);
}

// 전체 선택해제 후 요청된 항목만 선택 상태로 표시 (get_sendcost() 가 참조하는 ct_select 필드)
$sql = " update {$g5['g5_shop_cart_table']} set ct_select = '0' where od_id = '$s_cart_id' ";
sql_query($sql);

$tot_point = 0;
$tot_sell_price = 0;
$send_cost = 0;

if (count($pairs)) {
    $or_conds = array();
    foreach ($pairs as $p) {
        $or_conds[] = "(it_id = '{$p['it_id']}' and io_id = '{$p['io_id']}')";
    }
    $where_pairs = implode(' or ', $or_conds);

    $sql = " update {$g5['g5_shop_cart_table']} set ct_select = '1' where od_id = '$s_cart_id' and ( $where_pairs ) ";
    sql_query($sql);

    foreach ($pairs as $p) {
        $sql2 = " select SUM(IF(io_type = 1, (io_price * ct_qty), ((ct_price + io_price)))) as price,
                         SUM(ct_point * ct_qty) as point
                     from {$g5['g5_shop_cart_table']}
                    where it_id = '{$p['it_id']}'
                      and io_id = '{$p['io_id']}'
                      and od_id = '$s_cart_id' ";
        $sum = sql_fetch($sql2);

        $tot_sell_price += $sum['price'];
        $tot_point      += $sum['point'];
    }

    $send_cost = get_sendcost($s_cart_id, 1);
}

$tot_price = $tot_sell_price + $send_cost;

header('Content-Type: application/json; charset=utf-8');
echo json_encode(array(
    'product_total' => number_format(_cc($tot_sell_price), $g5['decimal_point']),
    'send_cost'     => number_format(_cc($send_cost), $g5['decimal_point']),
    'point_total'   => number_format($tot_point),
    'grand_total'   => number_format(_cc($tot_price), $g5['decimal_point']),
));
exit;

} /// new code
