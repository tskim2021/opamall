<?php
if ($_SERVER['REQUEST_METHOD'] !== 'GET') { http_response_code(405); exit; }
ob_start();
include_once dirname(__DIR__).'/common.php';
ob_end_clean();
require_once __DIR__.'/catalog-data.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('Vary: Cookie');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');
echo json_encode(native_catalog_data(), JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_INVALID_UTF8_SUBSTITUTE);
