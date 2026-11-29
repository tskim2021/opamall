<?php
if (!defined('_GNUBOARD_')) exit;

$config2w_m_local = array (
  'cf_search' => 'nouse',
  'cf_menu_style' => 'list',
  'cf_main_image' => 'nouse',
  'cf_use_common_logo' => '0',
  'cf_use_common_menu' => '0',
  'cf_use_common_addr' => '0',
);
$config2w_m_config_local = array (
  'cf_mobile_new_skin' => 'theme_basic_new',
  'cf_mobile_search_skin' => 'theme_basic_new',
  'cf_mobile_connect_skin' => 'theme_basic_new',
  'cf_mobile_faq_skin' => 'theme_basic_new',
  'cf_mobile_qa_skin' => 'theme_basic_new',
  'cf_mobile_co_skin' => 'theme_basic_new',
  'cf_mobile_member_skin' => 'theme_basic_new',
  'cf_mobile_shop_skin' => 'theme_basic_new',
  'cf_mobile_contents_skin' => '',
);
$config2w_m_board_all_local = array (
  0 => 
  array (
    'bo_table' => 'blog',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  1 => 
  array (
    'bo_table' => 'builder',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  2 => 
  array (
    'bo_table' => 'callcenter',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  3 => 
  array (
    'bo_table' => 'faq',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  4 => 
  array (
    'bo_table' => 'free',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  5 => 
  array (
    'bo_table' => 'gallery0',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  6 => 
  array (
    'bo_table' => 'gallery1',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  7 => 
  array (
    'bo_table' => 'gallery2',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  8 => 
  array (
    'bo_table' => 'gallery_ad',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  9 => 
  array (
    'bo_table' => 'gallery_main_ad',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  10 => 
  array (
    'bo_table' => 'intro',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  11 => 
  array (
    'bo_table' => 'main_banner',
    'bo_mobile_skin' => 'theme_gallery_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  12 => 
  array (
    'bo_table' => 'notice',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  13 => 
  array (
    'bo_table' => 'qa',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  14 => 
  array (
    'bo_table' => 'qna',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  15 => 
  array (
    'bo_table' => 'request',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
  16 => 
  array (
    'bo_table' => 'service',
    'bo_mobile_skin' => 'theme_basic_new',
    'bo_mobile_latest_skin' => 'good_basic',
  ),
);
$config2w_m_theme_config_local = array (
    'de_type1_list_use'             => 1,       // PC 히트상품 출력
    'de_type1_list_skin'            => 'main.10.skin.php', // PC 히트상품 출력스킨
    'de_type1_list_mod'             => 4,       // PC 히트상품 출력 1줄당 이미지 수
    'de_type1_list_row'             => 2,       // PC 히트상품 출력 출력 줄 수
    'de_type1_img_width'            => 230,     // PC 히트상품 이미지 폭
    'de_type1_img_height'           => 230,     // PC 히트상품 이미지 높이
    'de_type2_list_use'             => 1,       // PC 추천상품 출력
    'de_type2_list_skin'            => 'main.10.skin.php', // PC 추천상품 출력스킨
    'de_type2_list_mod'             => 4,       // PC 추천상품 출력 1줄당 이미지 수
    'de_type2_list_row'             => 2,       // PC 추천상품 출력 출력 줄 수
    'de_type2_img_width'            => 230,     // PC 추천상품 이미지 폭
    'de_type2_img_height'           => 230,     // PC 추천상품 이미지 높이
    'de_type3_list_use'             => 1,       // PC 최신상품 출력
    'de_type3_list_skin'            => 'main.40.skin.php', // PC 최신상품 출력스킨
    'de_type3_list_mod'             => 4,       // PC 최신상품 출력 1줄당 이미지 수
    'de_type3_list_row'             => 2,       // PC 최신상품 출력 출력 줄 수
    'de_type3_img_width'            => 230,     // PC 최신상품 이미지 폭
    'de_type3_img_height'           => 230,     // PC 최신상품 이미지 높이
    'de_type4_list_use'             => 1,       // PC 인기상품 출력
    'de_type4_list_skin'            => 'main.50.skin.php', // PC 인기상품 출력스킨
    'de_type4_list_mod'             => 1,       // PC 인기상품 출력 1줄당 이미지 수
    'de_type4_list_row'             => 5,       // PC 인기상품 출력 출력 줄 수
    'de_type4_img_width'            => 230,     // PC 인기상품 이미지 폭
    'de_type4_img_height'           => 230,     // PC 인기상품 이미지 높이
    'de_type5_list_use'             => 1,       // PC 할인상품 출력
    'de_type5_list_skin'            => 'main.10.skin.php', // PC 할인상품 출력스킨
    'de_type5_list_mod'             => 4,       // PC 할인상품 출력 1줄당 이미지 수
    'de_type5_list_row'             => 2,       // PC 할인상품 출력 출력 줄 수
    'de_type5_img_width'            => 230,     // PC 할인상품 이미지 폭
    'de_type5_img_height'           => 230,     // PC 할인상품 이미지 높이
    'de_mobile_type1_list_use'      => 1,       // 모바일 히트상품 출력
    'de_mobile_type1_list_skin'     => 'main.10.skin.php', // 모바일 히트상품 출력스킨
    'de_mobile_type1_list_mod'      => 2,       // 모바일 히트상품 출력 1줄당 이미지 수
    'de_mobile_type1_list_row'      => 2,       // 모바일 히트상품 출력 출력 줄 수
    'de_mobile_type1_img_width'     => 230,     // 모바일 히트상품 이미지 폭
    'de_mobile_type1_img_height'    => 230,     // 모바일 히트상품 이미지 높이
    'de_mobile_type2_list_use'      => 1,       // 모바일 추천상품 출력
    'de_mobile_type2_list_skin'     => 'main.20.skin.php', // 모바일 추천상품 출력스킨
    'de_mobile_type2_list_mod'      => 3,       // 모바일 추천상품 출력 1줄당 이미지 수
    'de_mobile_type2_list_row'      => 2,       // 모바일 추천상품 출력 출력 줄 수
    'de_mobile_type2_img_width'     => 130,     // 모바일 추천상품 이미지 폭
    'de_mobile_type2_img_height'    => 130,     // 모바일 추천상품 이미지 높이
    'de_mobile_type3_list_use'      => 1,       // 모바일 최신상품 출력
    'de_mobile_type3_list_skin'     => 'main.30.skin.php', // 모바일 최신상품 출력스킨
    'de_mobile_type3_list_mod'      => 1,       // 모바일 최신상품 출력 1줄당 이미지 수
    'de_mobile_type3_list_row'      => 8,       // 모바일 최신상품 출력 출력 줄 수
    'de_mobile_type3_img_width'     => 400,     // 모바일 최신상품 이미지 폭
    'de_mobile_type3_img_height'    => 200,     // 모바일 최신상품 이미지 높이
    'de_mobile_type4_list_use'      => 1,       // 모바일 인기상품 출력
    'de_mobile_type4_list_skin'     => 'main.10.skin.php', // 모바일 인기상품 출력스킨
    'de_mobile_type4_list_mod'      => 2,       // 모바일 인기상품 출력 1줄당 이미지 수
    'de_mobile_type4_list_row'      => 2,       // 모바일 인기상품 출력 출력 줄 수
    'de_mobile_type4_img_width'     => 230,     // 모바일 인기상품 이미지 폭
    'de_mobile_type4_img_height'    => 230,     // 모바일 인기상품 이미지 높이
    'de_mobile_type5_list_use'      => 1,       // 모바일 할인상품 출력
    'de_mobile_type5_list_skin'     => 'main.10.skin.php', // 모바일 할인상품 출력스킨
    'de_mobile_type5_list_mod'      => 2,       // 모바일 할인상품 출력 1줄당 이미지 수
    'de_mobile_type5_list_row'      => 2,       // 모바일 할인상품 출력 출력 줄 수
    'de_mobile_type5_img_width'     => 230,     // 모바일 할인상품 이미지 폭
    'de_mobile_type5_img_height'    => 230,     // 모바일 할인상품 이미지 높이
    'de_rel_list_use'               => 1,       // 관련상품 출력
    'de_rel_list_skin'              => 'relation.10.skin.php',  // 관련상품 출력 스킨
    'de_rel_list_mod'               => 5,       // 관련상품 1줄당 이미지 수
    'de_rel_img_width'              => 230,     // 관련상품 이미지 폭
    'de_rel_img_height'             => 230,     // 관련상품 이미지 높이
    'de_mobile_rel_list_use'        => 1,       // 모바일 관련상품 출력
    'de_mobile_rel_list_skin'       => 'relation.10.skin.php',  // 모바일 관련상품 출력 스킨
    'de_mobile_rel_list_mod'        => 3,       // 모바일 관련상품 1줄당 이미지 수
    'de_mobile_rel_img_width'       => 230,     // 모바일 관련상품 이미지 폭
    'de_mobile_rel_img_height'      => 230,     // 모바일 관련상품 이미지 높이
    'de_search_list_skin'           => 'list.10.skin.php',  // 검색상품 출력 스킨
    'de_search_list_mod'            => 4,       // 검색상품 1줄당 이미지 수
    'de_search_list_row'            => 5,       // 검색상품 출력 줄 수
    'de_search_img_width'           => 230,     // 검색상품 이미지 폭
    'de_search_img_height'          => 230,     // 검색상품 이미지 높이
    'de_mobile_search_list_skin'    => 'list.10.skin.php',  // 모바일 검색상품 출력 스킨
    'de_mobile_search_list_mod'     => 3,       // 모바일 검색상품 1줄당 이미지 수
    'de_mobile_search_list_row'     => 5,       // 모바일 검색상품 출력 줄 수
    'de_mobile_search_img_width'    => 230,     // 모바일 관련상품 이미지 폭
    'de_mobile_search_img_height'   => 230,     // 모바일 관련상품 이미지 높이
    'de_mimg_width'                 => 400,     // 상품상세 이미지 Width
    'de_mimg_height'                => 400,     // 상품상세 이미지 Height
);
?>
