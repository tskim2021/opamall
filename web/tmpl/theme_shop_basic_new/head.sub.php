
<?php
// 이 파일은 새로운 파일 생성시 반드시 포함되어야 함
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

$begin_time = get_microtime();

if (!isset($g5['title'])) {
    $g5['title'] = $config['cf_title'];
    $g5_head_title = $g5['title'];
}
else {
    $g5_head_title = $g5['title']; // 상태바에 표시될 제목
    $g5_head_title .= " | ".$config['cf_title'];
}

$g5['title'] = strip_tags($g5['title']);
$g5_head_title = strip_tags($g5_head_title);

$seo_noindex = !empty($GLOBALS['opamall_seo_noindex']);
$seo_is_product = !$seo_noindex && isset($it) && is_array($it) && !empty($it['it_id']);
$seo_is_category = !$seo_noindex && !$seo_is_product && isset($ca) && is_array($ca) && !empty($ca['ca_id']);
$seo_category_variant = false;
$seo_request_path = parse_url(isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH);
$seo_is_home = !$seo_noindex && !$seo_is_product && !$seo_is_category && ($seo_request_path === '/' || $seo_request_path === '');
$seo_lang_map = array(
    'ko_KR' => 'ko',
    'ja_JP' => 'ja',
    'en_US' => 'en',
    'zh_CN' => 'zh-CN',
    'zh_TW' => 'zh-TW'
);
$seo_html_lang = 'ko';
if (isset($g5['lang']) && $g5['lang']) {
    $seo_html_lang = isset($seo_lang_map[$g5['lang']]) ? $seo_lang_map[$g5['lang']] : substr($g5['lang'], 0, 2);
}

// 현재 접속자
// 게시판 제목에 ' 포함되면 오류 발생
$g5['lo_location'] = addslashes($g5['title']);
if (!$g5['lo_location'])
    $g5['lo_location'] = addslashes(clean_xss_tags($_SERVER['REQUEST_URI']));
$g5['lo_url'] = addslashes(clean_xss_tags($_SERVER['REQUEST_URI']));
if (strstr($g5['lo_url'], '/'.G5_ADMIN_DIR.'/') || $is_admin == 'super') $g5['lo_url'] = '';

/*
// 만료된 페이지로 사용하시는 경우
header("Cache-Control: no-cache"); // HTTP/1.1
header("Expires: 0"); // rfc2616 - Section 14.21
header("Pragma: no-cache"); // HTTP/1.0
*/
?>
<!doctype html>
<html lang="<?php echo htmlspecialchars($seo_html_lang, ENT_QUOTES, 'UTF-8'); ?>">
<head>
<meta charset="utf-8">
<?php
if (G5_IS_MOBILE) {
    echo '<meta name="viewport" content="width=device-width,initial-scale=1.0,minimum-scale=1,maximum-scale=1,user-scalable=no">'.PHP_EOL;
    echo '<meta name="HandheldFriendly" content="true">'.PHP_EOL;
    echo '<meta name="format-detection" content="telephone=no">'.PHP_EOL;
} else {
    echo '<meta name="viewport" content="width=device-width,initial-scale=1.0,minimum-scale=1,maximum-scale=1,user-scalable=no">'.PHP_EOL;
    echo '<meta http-equiv="imagetoolbar" content="no">'.PHP_EOL;
    echo '<meta http-equiv="X-UA-Compatible" content="IE=edge">'.PHP_EOL;
}

if(!$seo_is_product && !$seo_is_category && !$seo_is_home && $config['cf_add_meta']) {
    $seo_extra_meta = $config['cf_add_meta'];
    if ($seo_noindex)
        $seo_extra_meta = preg_replace('~<meta\b[^>]*name=["\']robots["\'][^>]*>~i', '', $seo_extra_meta);
    echo $seo_extra_meta.PHP_EOL;
}
if ($seo_noindex) echo '<meta name="robots" content="noindex,follow">'.PHP_EOL;
?>
<title><?php echo $g5_head_title; ?></title>
<?php
$seo_request = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$seo_request = $seo_request ? '/'.ltrim($seo_request, '/') : '/';
$seo_query = array();
$seo_raw_query = parse_url($_SERVER['REQUEST_URI'], PHP_URL_QUERY);
if ($seo_raw_query) {
    parse_str($seo_raw_query, $seo_query);
    foreach (array('utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid') as $seo_tracking_key)
        unset($seo_query[$seo_tracking_key]);
}
$seo_canonical = rtrim(G5_URL, '/').$seo_request;
$seo_canonical_query = $seo_query;
if ($seo_is_home) {
    $seo_canonical_query = array();
} elseif ($seo_is_category) {
    $seo_canonical_query = array();
    if (!empty($seo_query['ca_id']))
        $seo_canonical_query['ca_id'] = $seo_query['ca_id'];
    // Pagination contains different products; preserve each page's canonical URL.
    $seo_category_params = $seo_query;
    foreach (array('sort', 'sortodr') as $seo_empty_param) {
        if (isset($seo_category_params[$seo_empty_param]) && $seo_category_params[$seo_empty_param] === '')
            unset($seo_category_params[$seo_empty_param]);
    }
    if (isset($seo_query['page']) && is_scalar($seo_query['page']) &&
        ctype_digit((string)$seo_query['page']) && (int)$seo_query['page'] >= 1) {
        if ((int)$seo_query['page'] > 1)
            $seo_canonical_query['page'] = (int)$seo_query['page'];
        else
            unset($seo_category_params['page']);
    }
    // Non-empty sorting/filter parameters remain excluded from search.
    $seo_category_variant = (bool) array_diff_key($seo_category_params, $seo_canonical_query);
} elseif (strpos($seo_request, '/shop/item.php') === 0) {
    $seo_canonical_query = array();
    if (!empty($seo_query['it_id']))
        $seo_canonical_query['it_id'] = $seo_query['it_id'];
}
if ($seo_canonical_query)
    $seo_canonical .= '?'.http_build_query($seo_canonical_query);
echo '<link rel="canonical" href="'.htmlspecialchars($seo_canonical, ENT_QUOTES, 'UTF-8').'">'.PHP_EOL;

if ($seo_is_product) {
    $seo_product_name = trim(strip_tags(_t($it['it_name'])));
    $seo_product_desc = '';
    if (!empty($it['it_basic']))
        $seo_product_desc = trim(strip_tags($it['it_basic']));
    if (!$seo_product_desc && !empty($it['it_explan']))
        $seo_product_desc = trim(strip_tags($it['it_explan']));
    $seo_product_desc = preg_replace('/\\s+/u', ' ', $seo_product_desc);
    if (!$seo_product_desc)
        $seo_product_desc = $seo_product_name.' | OPAmall 個人輸入代行';
    if (function_exists('mb_substr'))
        $seo_product_desc = mb_substr($seo_product_desc, 0, 155, 'UTF-8');
    else
        $seo_product_desc = substr($seo_product_desc, 0, 155);

    $seo_product_image = '';
    if (function_exists('get_it_imageurl'))
        $seo_product_image = get_it_imageurl($it['it_id']);

    $seo_meta_name = htmlspecialchars($seo_product_name, ENT_QUOTES, 'UTF-8');
    $seo_meta_desc = htmlspecialchars($seo_product_desc, ENT_QUOTES, 'UTF-8');
    $seo_meta_url = htmlspecialchars($seo_canonical, ENT_QUOTES, 'UTF-8');
    echo '<meta name="description" content="'.$seo_meta_desc.'">'.PHP_EOL;
    echo '<meta name="robots" content="index,follow">'.PHP_EOL;
    echo '<meta property="og:type" content="product">'.PHP_EOL;
    echo '<meta property="og:title" content="'.$seo_meta_name.'">'.PHP_EOL;
    echo '<meta property="og:description" content="'.$seo_meta_desc.'">'.PHP_EOL;
    echo '<meta property="og:url" content="'.$seo_meta_url.'">'.PHP_EOL;
    if ($seo_product_image)
        echo '<meta property="og:image" content="'.htmlspecialchars($seo_product_image, ENT_QUOTES, 'UTF-8').'">'.PHP_EOL;

    $seo_product_schema = array(
        '@context' => 'https://schema.org',
        '@type' => 'Product',
        'name' => $seo_product_name,
        'description' => $seo_product_desc,
        'url' => $seo_canonical
    );
    // A retailer is not necessarily the product brand. Never invent missing brand data.
    if (!empty($it['it_brand']) && trim(strip_tags($it['it_brand'])) !== '')
        $seo_product_schema['brand'] = array('@type' => 'Brand', 'name' => trim(strip_tags($it['it_brand'])));
    if (!empty($it['it_maker']) && trim(strip_tags($it['it_maker'])) !== '')
        $seo_product_schema['manufacturer'] = array('@type' => 'Organization', 'name' => trim(strip_tags($it['it_maker'])));
    if ($seo_product_image)
        $seo_product_schema['image'] = array($seo_product_image);
    if (isset($it['it_price']) && is_numeric($it['it_price']) && (float)$it['it_price'] > 0 && empty($it['it_tel_inq'])) {
        $seo_product_schema['offers'] = array(
            '@type' => 'Offer',
            'seller' => array('@type' => 'Organization', 'name' => 'OPAmall'),
            'url' => $seo_canonical,
            'priceCurrency' => 'JPY',
            'price' => (string)(float)$it['it_price'],
            'availability' => (!empty($it['it_soldout']) || empty($it['it_use'])) ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
            'itemCondition' => 'https://schema.org/NewCondition'
        );
    }
    echo '<script type="application/ld+json">'.json_encode($seo_product_schema, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script>'.PHP_EOL;

    $seo_breadcrumb_schema = array(
        '@context' => 'https://schema.org',
        '@type' => 'BreadcrumbList',
        'itemListElement' => array(
            array('@type' => 'ListItem', 'position' => 1, 'name' => 'OPAmall', 'item' => rtrim(G5_URL, '/').'/'),
            array('@type' => 'ListItem', 'position' => 2, 'name' => trim(strip_tags(isset($it['ca_name']) ? _t($it['ca_name']) : '商品')), 'item' => rtrim(G5_URL, '/').'/shop/list.php?ca_id='.rawurlencode(isset($it['ca_id']) ? $it['ca_id'] : '')), 
            array('@type' => 'ListItem', 'position' => 3, 'name' => $seo_product_name, 'item' => $seo_canonical)
        )
    );
    echo '<script type="application/ld+json">'.json_encode($seo_breadcrumb_schema, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script>'.PHP_EOL;
} elseif ($seo_is_category) {
    $seo_category_name = trim(strip_tags(_t($ca['ca_name'])));
    $seo_category_desc = $seo_category_name.'の商品一覧。商品情報、価格、在庫状況をご確認いただけます。OPAmall 個人輸入代行。';
    $seo_category_url = $seo_canonical;
    $seo_meta_name = htmlspecialchars($seo_category_name, ENT_QUOTES, 'UTF-8');
    $seo_meta_desc = htmlspecialchars($seo_category_desc, ENT_QUOTES, 'UTF-8');
    $seo_meta_url = htmlspecialchars($seo_category_url, ENT_QUOTES, 'UTF-8');
    echo '<meta name="description" content="'.$seo_meta_desc.'">'.PHP_EOL;
    echo '<meta name="robots" content="'.($seo_category_variant ? 'noindex,follow' : 'index,follow').'">'.PHP_EOL;
    echo '<meta property="og:type" content="website">'.PHP_EOL;
    echo '<meta property="og:title" content="'.$seo_meta_name.'">'.PHP_EOL;
    echo '<meta property="og:description" content="'.$seo_meta_desc.'">'.PHP_EOL;
    echo '<meta property="og:url" content="'.$seo_meta_url.'">'.PHP_EOL;
    echo '<meta property="og:site_name" content="OPAmall">'.PHP_EOL;

    $seo_category_schema = array(
        '@context' => 'https://schema.org',
        '@type' => 'CollectionPage',
        'name' => $seo_category_name,
        'description' => $seo_category_desc,
        'url' => $seo_category_url,
        'isPartOf' => array('@type' => 'WebSite', 'name' => 'OPAmall', 'url' => rtrim(G5_URL, '/').'/')
    );
    echo '<script type="application/ld+json">'.json_encode($seo_category_schema, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script>'.PHP_EOL;
    $seo_category_breadcrumb = array(
        '@context' => 'https://schema.org',
        '@type' => 'BreadcrumbList',
        'itemListElement' => array(
            array('@type' => 'ListItem', 'position' => 1, 'name' => 'OPAmall', 'item' => rtrim(G5_URL, '/').'/'),
            array('@type' => 'ListItem', 'position' => 2, 'name' => $seo_category_name, 'item' => $seo_category_url)
        )
    );
    echo '<script type="application/ld+json">'.json_encode($seo_category_breadcrumb, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script>'.PHP_EOL;
} elseif ($seo_is_home) {
    $seo_home_desc = 'OPAmallは医薬品・美容・健康商品を取り扱う個人輸入代行サービスです。商品情報と価格をご確認いただけます。';
    $seo_meta_desc = htmlspecialchars($seo_home_desc, ENT_QUOTES, 'UTF-8');
    $seo_meta_url = htmlspecialchars(rtrim(G5_URL, '/').'/', ENT_QUOTES, 'UTF-8');
    echo '<meta name="description" content="'.$seo_meta_desc.'">'.PHP_EOL;
    echo '<meta name="robots" content="index,follow">'.PHP_EOL;
    echo '<meta property="og:type" content="website">'.PHP_EOL;
    echo '<meta property="og:title" content="OPAmall 個人輸入代行">'.PHP_EOL;
    echo '<meta property="og:description" content="'.$seo_meta_desc.'">'.PHP_EOL;
    echo '<meta property="og:url" content="'.$seo_meta_url.'">'.PHP_EOL;
    echo '<meta property="og:site_name" content="OPAmall">'.PHP_EOL;
    echo '<script type="application/ld+json">'.json_encode(array(
        '@context' => 'https://schema.org',
        '@type' => 'WebSite',
        'name' => 'OPAmall',
        'url' => rtrim(G5_URL, '/').'/',
        'description' => $seo_home_desc
    ), JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script>'.PHP_EOL;
}

$shop_css = '';
if (defined('_SHOP_')) $shop_css = '_shop';
echo '<link rel="stylesheet" href="'.G5_THEME_CSS_URL.'/'.(G5_IS_MOBILE?'mobile':'default').$shop_css.'.css?ver='.G5_CSS_VER.'">'.PHP_EOL;
?>
<!--[if lte IE 8]>
<script src="<?php echo G5_JS_URL ?>/html5.js"></script>
<![endif]-->
<script>
// 자바스크립트에서 사용하는 전역변수 선언
var g5_url       = "<?php echo G5_URL ?>";
var g5_bbs_url   = "<?php echo G5_BBS_URL ?>";
var g5_is_member = "<?php echo isset($is_member)?$is_member:''; ?>";
var g5_is_admin  = "<?php echo isset($is_admin)?$is_admin:''; ?>";
var g5_is_mobile = "<?php echo G5_IS_MOBILE ?>";
var g5_bo_table  = "<?php echo isset($bo_table)?$bo_table:''; ?>";
var g5_sca       = "<?php echo isset($sca)?$sca:''; ?>";
var g5_editor    = "<?php echo (isset($config['cf_editor']) && isset($board['bo_use_dhtml_editor']))?$config['cf_editor']:''; ?>";
var g5_cookie_domain = "<?php echo G5_COOKIE_DOMAIN ?>";
// 통화, 환율 관련 전역변수 선언
var g5_def_currency  = "<?php echo $g5['def_currency']; ?>";
var g5_currency  = "<?php echo $g5['currency']; ?>";
var g5_exchange_rate = "<?php echo $g5['exchange_rate']; ?>";
var g5_use_currency_conversion = "<?php if(defined('G5_USE_CURRENCY_CONVERSION') && G5_USE_CURRENCY_CONVERSION) echo '1'; else echo '0'; ?>";
</script>
<?php include_once $g5['locale_path'].'/basic/lang_js_var.inc.php'; ?>
<?php if (defined('_SHOP_') || defined('_CONTENTS_')) { ?>
<?php include_once $g5['locale_path'].'/basic/lang_shop_js_var.inc.php'; ?>
<?php } ?>
<script src="<?php echo G5_JS_URL ?>/jquery-1.8.3.min.js"></script>
<?php
if (defined('_SHOP_')) {
    if(!G5_IS_MOBILE) {
?>
<script src="<?php echo G5_JS_URL ?>/jquery.shop.menu.js?ver=<?php echo G5_JS_VER; ?>"></script>
<?php
    }
} else {
?>
<script src="<?php echo G5_JS_URL ?>/jquery.menu.js?ver=<?php echo G5_JS_VER; ?>"></script>
<?php } ?>
<script src="<?php echo G5_JS_URL ?>/common.js?ver=<?php echo G5_JS_VER; ?>"></script>
<script src="<?php echo G5_JS_URL ?>/wrest.js?ver=<?php echo G5_JS_VER; ?>"></script>
<script src="<?php echo G5_JS_URL ?>/placeholders.min.js"></script>
<script type="text/javascript" src="https://unpkg.com/swiper@7/swiper-bundle.min.js"></script>
<link rel="stylesheet" href="<?php echo G5_JS_URL ?>/font-awesome/css/font-awesome.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">

<link rel="icon" href="/img/favicon.ico" type="image/x-icon">
<link rel="shortcut icon" href="/img/favicon.ico" type="image/x-icon">

<?php
if(G5_IS_MOBILE) {
    echo '<script src="'.G5_JS_URL.'/modernizr.custom.70111.js"></script>'.PHP_EOL; // overflow scroll 감지
}
if(!defined('G5_IS_ADMIN'))
    echo $config['cf_add_script'];
?>
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/swiper@8/swiper-bundle.min.css"/>
<link rel="stylesheet" href="<?php echo G5_THEME_CSS_URL ?>/common.css?ver=<?php echo G5_CSS_VER; ?>"></script>
<link rel="stylesheet" href="<?php echo G5_THEME_CSS_URL ?>/header.css?ver=<?php echo G5_CSS_VER; ?>"></script>
<link rel="stylesheet" href="<?php echo G5_THEME_CSS_URL ?>/footer.css?ver=<?php echo G5_CSS_VER; ?>"></script>
<link rel="stylesheet" href="<?php echo G5_THEME_CSS_URL ?>/main.css?ver=<?php echo G5_CSS_VER; ?>"></script>
<link rel="stylesheet" href="<?php echo G5_THEME_CSS_URL ?>/shop.css?ver=<?php echo G5_CSS_VER; ?>"></script>
</head>
<body<?php echo isset($g5['body_script']) ? $g5['body_script'] : ''; ?>>

<?php
if($g5['lang_button_ok']) include_once G5_PATH.'/locale/basic/lang_button.inc.php';
?>
<?php
if ($is_member) { // 회원이라면 로그인 중이라는 메세지를 출력해준다.
    $sr_admin_msg = '';
    if ($is_admin == 'super') $sr_admin_msg = _t("최고관리자")." ";
    else if ($is_admin == 'group') $sr_admin_msg = _t("그룹관리자")." ";
    else if ($is_admin == 'board') $sr_admin_msg = _t("게시판관리자")." ";

    $hd_nm = trim($member['mb_name']) !== '' ? $member['mb_name'] : $member['mb_nick'];
    echo '<div id="hd_login_msg">'.$sr_admin_msg.(trim($hd_nm) !== '' ? get_text($hd_nm)._t('님').' ' : '')._t('로그인 중').' ';
    echo '<a href="'.G5_BBS_URL.'/logout.php">'._t('로그아웃').'</a></div>';
}
?>
