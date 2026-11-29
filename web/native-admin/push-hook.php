<?php
// 주문 저장이 성공한 뒤 호출되어 관리자 기기 전체에 보낼 이벤트를 한 번만 생성합니다.
function opamall_admin_enqueue_order_push($order_id) {
    global $g5;
    $order_id = preg_replace('/[^0-9A-Za-z_-]/', '', (string)$order_id);
    if ($order_id === '') return;
    $order = sql_fetch("SELECT od_id,od_name,od_cart_count,od_cart_price,od_status FROM {$g5['g5_shop_order_table']} WHERE od_id='".sql_real_escape_string($order_id)."' LIMIT 1", false);
    if (!$order['od_id']) return;
    $title = '새 주문이 접수되었습니다';
    $name = trim((string)$order['od_name']) ?: '고객';
    $body = $name.'님 · '.number_format((int)$order['od_cart_price']).'원 · '.((int)$order['od_cart_count']).'개 상품';
    $data = json_encode(['type'=>'order-created','orderId'=>(string)$order['od_id']], JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
    sql_query("INSERT IGNORE INTO g5_opamall_admin_push_events (event_key,order_id,title,body,data_json) VALUES ('".sql_real_escape_string($order_id.':order-created')."','".sql_real_escape_string($order_id)."','".sql_real_escape_string($title)."','".sql_real_escape_string($body)."','".sql_real_escape_string($data)."')", false);
}
