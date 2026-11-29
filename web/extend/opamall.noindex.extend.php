<?php
// Utility forms remain usable by shoppers but must never be search results.
if (!defined('_GNUBOARD_')) exit;
$opamall_seo_path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH) ?: '';
if (preg_match('~^/(?:mobile/)?shop/(?:itemuseform(?:update)?|itemqaform(?:update)?|itemuselist|itemqalist|cart(?:update)?|wishlist|order[^/]*|personalpay[^/]*|itemstocksms|search)\.php$~i', $opamall_seo_path)
    || preg_match('~^/bbs/(?:login|logout|register[^/]*|password[^/]*|member[^/]*|memo[^/]*|formmail[^/]*|alert[^/]*|opamall_analytics)\.php$~i', $opamall_seo_path)) {
    $GLOBALS['opamall_seo_noindex'] = true;
    if (!headers_sent()) header('X-Robots-Tag: noindex, follow', true);
}
unset($opamall_seo_path);
