<?php
if (!defined('_GNUBOARD_')) exit;
if (in_array($_SERVER['REQUEST_METHOD'] ?? '', array('GET','HEAD'), true) && parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH) === '/index.php') {
    $q = $_SERVER['QUERY_STRING'] ?? '';
    header('Location: /'.($q !== '' ? '?'.$q : ''), true, 301);
    exit;
}
