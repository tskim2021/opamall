<?php
include_once('./_common.php');

if( isset($sfl) && ! in_array($sfl, array('b.it_name', 'a.it_id', 'a.is_subject', 'a.is_content', 'a.is_name', 'a.mb_id')) ){
    //다른값이 들어가있다면 초기화
    $sfl = '';
}

if( isset($sst) && ! in_array($sst, array('a.is_id', 'a.is_score', 'b.it_name')) ){
    $sst = '';
}

if( isset($sod) && ! in_array(strtolower($sod), array('asc', 'desc')) ){
    $sod = '';
}

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/itemuselist.php');
    return;
}

$g5['title'] = _t('사용후기');
$shop_list_page = true;
include_once('./_head.php');

$sql_common = " from `{$g5['g5_shop_item_use_table']}` a join `{$g5['g5_shop_item_table']}` b on (a.it_id=b.it_id) ";
$sql_search = " where a.is_confirm = '1' ";

if(!$sfl)
    $sfl = 'b.it_name';

if ($stx) {
    $sql_search .= " and ( ";
    switch ($sfl) {
        case "a.it_id" :
            $sql_search .= " ($sfl like '$stx%') ";
            break;
        case "a.is_name" :
        case "a.mb_id" :
            $sql_search .= " ($sfl = '$stx') ";
            break;
        default :
            $sql_search .= " ($sfl like '%$stx%') ";
            break;
    }
    $sql_search .= " ) ";
}

if (!$sst) {
    $sst  = "a.is_id";
    $sod = "desc";
}
$sql_order = $sst === "a.is_id"
    ? " order by a.is_time desc, a.is_id desc "
    : " order by $sst $sod, a.is_time desc, a.is_id desc ";

$sql = " select count(*) as cnt
         $sql_common
         $sql_search
         $sql_order ";
$row = sql_fetch($sql);
$total_count = $row['cnt'];

$rows = $config['cf_page_rows'];
$total_page  = ceil($total_count / $rows);  // 전체 페이지 계산
if ($page < 1) { $page = 1; } // 페이지가 없으면 첫 페이지 (1 페이지)
$from_record = ($page - 1) * $rows; // 시작 열을 구함

$sql = " select *
          $sql_common
          $sql_search
          $sql_order
          limit $from_record, $rows ";

//echo $sql;

$result = sql_query($sql);

$itemuselist_skin = G5_SHOP_SKIN_PATH.'/itemuselist.skin.php';

//echo $itemuselist_skin; 
///home1/opamall1020/public_html/skin/shop/theme_basic_new/itemuselist.skin.php

if(!file_exists($itemuselist_skin)) {
    echo str_replace(G5_PATH.'/', '', $itemuselist_skin).' '._t('스킨 파일이 존재하지 않습니다.');
} else {
    include_once($itemuselist_skin);
}

include_once('./_tail.php');
?>
