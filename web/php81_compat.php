<?php
// Compatibility shim for legacy GNUBOARD5 code running on PHP 8.1+
// Provides polyfills for functions removed in PHP 7/8 that this codebase still calls.

// PHP 8.1+ makes mysqli throw exceptions by default on query errors.
// This legacy codebase expects mysqli_query() to return false on failure instead.
mysqli_report(MYSQLI_REPORT_OFF);

error_reporting(E_ALL & ~E_DEPRECATED & ~E_WARNING & ~E_NOTICE);

// The remote MySQL server has high per-query latency (~200ms round trip),
// and this legacy storefront issues hundreds of sequential queries per page.
// Give requests enough wall time to finish rather than dying mid-render.
set_time_limit(120);

// PHP 8 turns use of undefined constants into a fatal Error (was just a
// warning + string fallback in PHP 7). This legacy theme code references
// EYOOM_THEME_URL inside an HTML comment that PHP still evaluates.
if (!defined('EYOOM_THEME_URL')) {
    define('EYOOM_THEME_URL', '');
}

if (!function_exists('get_magic_quotes_gpc')) {
    function get_magic_quotes_gpc() {
        return 0;
    }
}

if (!function_exists('get_magic_quotes_runtime')) {
    function get_magic_quotes_runtime() {
        return 0;
    }
}

if (!function_exists('set_magic_quotes_runtime')) {
    function set_magic_quotes_runtime($new_setting) {
        return false;
    }
}

if (!function_exists('create_function')) {
    function create_function($args, $code) {
        static $counter = 0;
        $counter++;
        $name = "__create_function_polyfill_{$counter}";
        eval("function {$name}({$args}) { {$code} }");
        return $name;
    }
}

if (!function_exists('each')) {
    function each(&$arr) {
        $key = key($arr);
        if ($key === null) {
            return false;
        }
        $val = current($arr);
        next($arr);
        return array(1 => $val, 'value' => $val, 0 => $key, 'key' => $key);
    }
}

if (!function_exists('money_format')) {
    function money_format($format, $number) {
        return number_format((float) $number, 2);
    }
}
