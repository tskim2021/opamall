<?php
include_once('./_common.php');

define('_INDEX_', true);
//if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가
//
//if (G5_IS_MOBILE) {
//    include_once(G5_MOBILE_PATH.'/index.php');
//    return;
//}
//
//if(defined('G5_THEME_PATH')){
//	echo "1111111111111111==".G5_THEME_PATH.'/index.php'; 
//    include_once(G5_THEME_PATH.'/index.php');
//}else{
//	echo "2222222222222222";
//    include_once($g5['tmpl_path'].'/index.php'); ///goodbuilder
//}


///define("_INDEX_", TRUE);

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/index.php');
    return;
}

if(file_exists(G5_THEME_SHOP_PATH.'/index.php')) {
	//echo "1111111";
	//echo "1111111111111adff".G5_THEME_SHOP_PATH.'/index.php';
	///home1/gshop001/public_html/tmpl/theme_shop_basic_new/shop/index.php
    include_once(G5_THEME_SHOP_PATH.'/index.php');
} else {

	//echo "2222222222222"; 
	//echo "it works";
	//echo G5_SHOP_SKIN_PATH.'/index.skin.php';

    include_once(G5_SHOP_PATH.'/shop.head.php'); ///goodbuilder. 헤드 별도.
    include_once(G5_SHOP_SKIN_PATH.'/index.skin.php'); ///goodbuilder. 스킨 형태로, 본문 내용만.
    include_once(G5_SHOP_PATH.'/shop.tail.php'); ///goodbuilder. 테일 별도
}

?>
