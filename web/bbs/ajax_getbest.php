<?php
include_once('../common.php');
include_once(G5_LIB_PATH.'/opamall.best-collection.lib.php');
$category = $_POST['ca_id'] ?? '';
if (!is_string($category) || !preg_match('/^[a-z0-9]{1,20}$/iD', $category)) {
    http_response_code(400);
    exit('Invalid category');
}
$list = opamall_best_collection_list($category, G5_IS_MOBILE);
echo $list->run();
