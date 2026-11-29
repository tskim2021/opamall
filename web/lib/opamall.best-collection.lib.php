<?php
if (!defined('_GNUBOARD_')) exit;

function opamall_best_collection_query($category, $limit) {
    global $g5;
    if (!is_string($category) || ($category !== '' && !preg_match('/^[a-z0-9]{1,20}$/iD', $category))) {
        throw new InvalidArgumentException('Invalid category');
    }
    $limit = max(1, (int)$limit);
    $where = '';
    if ($category !== '') {
        $category = sql_real_escape_string($category);
        $where = " AND (i.ca_id LIKE '{$category}%' OR i.ca_id2 LIKE '{$category}%' OR i.ca_id3 LIKE '{$category}%')";
    }
    return "SELECT i.*
        FROM {$g5['g5_shop_item_table']} i
        LEFT JOIN (
            SELECT c.it_id, SUM(c.ct_qty) sold_quantity
            FROM {$g5['g5_shop_cart_table']} c
            JOIN {$g5['g5_shop_order_table']} o ON o.od_id=c.od_id
            WHERE c.ct_status IN ('입금','준비','배송','완료')
              AND o.od_status IN ('입금','준비','배송','완료')
            GROUP BY c.it_id
        ) sales ON sales.it_id=i.it_id
        WHERE i.it_use=1 {$where}
        ORDER BY (i.it_type4=1) DESC,
                 IF(i.it_type4=1,i.it_order,0) ASC,
                 IF(i.it_type4=1,0,COALESCE(sales.sold_quantity,0)) DESC,
                 i.it_order ASC, i.it_id DESC
        LIMIT {$limit}";
}

function opamall_best_collection_list($category, $mobile=false) {
    global $default;
    $prefix = $mobile ? 'de_mobile_type4_' : 'de_type4_';
    $columns = max(1, (int)$default[$prefix.'list_mod']);
    $rows = max(1, (int)$default[$prefix.'list_row']);
    $list = new item_list();
    $list->set_mobile($mobile);
    $list->set_type(4);
    $list->set_list_mod($columns);
    $list->set_list_row($rows);
    $list->set_query(opamall_best_collection_query($category, $columns*$rows));
    $list->set_view('it_img', true);
    $list->set_view('it_id', false);
    $list->set_view('it_name', true);
    $list->set_view('it_basic', true);
    $list->set_view('it_cust_price', true);
    $list->set_view('it_price', true);
    $list->set_view('it_icon', true);
    $list->set_view('sns', true);
    return $list;
}
