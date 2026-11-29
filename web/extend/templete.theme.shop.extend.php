<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

if (defined('G5_USE_SHOP') and G5_USE_SHOP) {

if(!defined('_THEME_PREVIEW_')) {
    // 테마 경로 설정
    if(defined('G5_THEME_PATH')) {
        define('G5_THEME_SHOP_PATH',   G5_THEME_PATH.'/'.G5_SHOP_DIR);
        define('G5_THEME_SHOP_URL',    G5_THEME_URL. '/'.G5_SHOP_DIR);
        define('G5_THEME_MSHOP_PATH',  G5_THEME_MOBILE_PATH.'/'.G5_SHOP_DIR);
        define('G5_THEME_MSHOP_URL',   G5_THEME_MOBILE_URL. '/'.G5_SHOP_DIR);
    }

    // 스킨 경로 설정
    if(preg_match('#^theme/(.+)$#', $default['de_shop_skin'], $match)) {
        if(defined('G5_THEME_PATH')) {
            define('G5_SHOP_SKIN_PATH',  G5_THEME_PATH.'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
            define('G5_SHOP_SKIN_URL',   G5_THEME_URL .'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
        } else {
            define('G5_SHOP_SKIN_PATH',  G5_PATH.'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
            define('G5_SHOP_SKIN_URL',   G5_URL .'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
        }
    } else {
        define('G5_SHOP_SKIN_PATH',  G5_PATH.'/'.G5_SKIN_DIR.'/shop/'.$default['de_shop_skin']);
        define('G5_SHOP_SKIN_URL',   G5_URL .'/'.G5_SKIN_DIR.'/shop/'.$default['de_shop_skin']);
    }

    if(preg_match('#^theme/(.+)$#', $default['de_shop_mobile_skin'], $match)) {
        if(defined('G5_THEME_PATH')) {
            define('G5_MSHOP_SKIN_PATH', G5_THEME_MOBILE_PATH.'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
            define('G5_MSHOP_SKIN_URL',  G5_THEME_URL .'/'.G5_MOBILE_DIR.'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
        } else {
            define('G5_MSHOP_SKIN_PATH', G5_MOBILE_PATH.'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
            define('G5_MSHOP_SKIN_URL',  G5_MOBILE_URL .'/'.G5_SKIN_DIR.'/shop/'.$match[1]);
        }
    } else {
        define('G5_MSHOP_SKIN_PATH', G5_MOBILE_PATH.'/'.G5_SKIN_DIR.'/shop/'.$default['de_shop_mobile_skin']);
        define('G5_MSHOP_SKIN_URL',  G5_MOBILE_URL .'/'.G5_SKIN_DIR.'/shop/'.$default['de_shop_mobile_skin']);
    }

    define('G5_TMPL_SHOP_PATH', G5_TMPL_PATH.'/'.G5_SHOP_DIR);
    define('G5_TMPL_SHOP_URL',  G5_TMPL_URL.'/'.G5_SHOP_DIR);
    define('G5_MOBILE_TMPL_SHOP_PATH', G5_MOBILE_TMPL_PATH.'/'.G5_SHOP_DIR);
    define('G5_MOBILE_TMPL_SHOP_URL',  G5_MOBILE_TMPL_URL.'/'.G5_SHOP_DIR);
}

// 옵션 ID 특수문자 필터링 패턴
define('G5_OPTION_ID_FILTER', '/[\'\"\\\'\\\"]/');

/// 5.4
include_once(G5_LIB_PATH.'/shop.data.lib.php');
include_once(G5_LIB_PATH.'/shop.uri.lib.php');
/// extend/shop.extend.php에서 이동해 옴. 2018.04.12
include_once(G5_LIB_PATH.'/shop.lib.php');
include_once(G5_LIB_PATH.'/thumbnail.lib.php');

/// 쇼핑몰 템플릿별 설정 지원. 2019.08.10
if(!(defined('G5_IS_ADMIN') && G5_IS_ADMIN)) {
    if (defined('G5_USE_SHOP') and G5_USE_SHOP) {
        if(G5_IS_MOBILE && !(defined('G5_USE_INTERNAL_MOBILE') && G5_USE_INTERNAL_MOBILE))
            $que = " select * from $g5[config2w_m_theme_config_table] where cf_id='{$g5['mobile_tmpl']}' ";
        else
            $que = " select * from $g5[config2w_theme_config_table] where cf_id='{$g5['tmpl']}' ";
        $config2w_theme_config = sql_fetch($que);

        if(is_array($config2w_theme_config)) {
            $f = array_filter(array_keys($config2w_theme_config), 'de_match');
            $config2w_theme_de_config = array_intersect_key($config2w_theme_config, array_flip($f));
            if(is_array($config2w_theme_de_config)) $default = array_merge($default, array_filter(array_map('trim', $config2w_theme_de_config)));
        }
    }
}

} // use shop

add_replace('get_pretty_url', 'add_pretty_shop_url', 10, 5);
add_replace('false_short_url_clean', 'shop_short_url_clean', 10, 4);
add_replace('add_nginx_conf_rules', 'add_shop_nginx_conf_rules', 10, 3);
add_replace('add_mod_rewrite_rules', 'add_shop_mod_rewrite_rules', 10, 3);
add_replace('admin_dbupgrade', 'add_shop_admin_dbupgrade', 10, 3);
add_replace('exist_check_seo_title', 'shop_exist_check_seo_title', 10, 4);
?>
