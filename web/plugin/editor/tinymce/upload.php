<?php
include_once('../../../common.php');

header('Content-Type: application/json; charset=utf-8');

function tinymce_upload_error($msg) {
    http_response_code(400);
    echo json_encode(array('error' => $msg));
    exit;
}

if ($is_guest) {
    tinymce_upload_error(_t('로그인 후 이용해 주십시오.'));
}

if (empty($_FILES['file']) || !is_uploaded_file($_FILES['file']['tmp_name'])) {
    tinymce_upload_error(_t('업로드된 파일이 없습니다.'));
}

$file = $_FILES['file'];

$max_size = 5 * 1024 * 1024; // 5MB
if ($file['size'] > $max_size) {
    tinymce_upload_error(_t('파일 용량이 너무 큽니다.').' (5MB)');
}

$allowed_ext = array('gif', 'jpg', 'jpeg', 'png', 'webp');
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if (!in_array($ext, $allowed_ext)) {
    tinymce_upload_error(_t('이미지 파일만 업로드 가능합니다.'));
}

$image_info = @getimagesize($file['tmp_name']);
if ($image_info === false) {
    tinymce_upload_error(_t('이미지 파일이 아닙니다.'));
}

$sub_dir = date('Ym');
$upload_dir = G5_DATA_PATH.'/editor_upload/'.$sub_dir;
if (!is_dir($upload_dir)) {
    @mkdir($upload_dir, G5_DIR_PERMISSION, true);
    @chmod($upload_dir, G5_DIR_PERMISSION);
}

$new_filename = date('YmdHis').'_'.substr(md5(uniqid((string)mt_rand(), true)), 0, 10).'.'.$ext;
$dest_path = $upload_dir.'/'.$new_filename;

if (!move_uploaded_file($file['tmp_name'], $dest_path)) {
    tinymce_upload_error(_t('파일 업로드에 실패했습니다.'));
}
chmod($dest_path, G5_FILE_PERMISSION);

$location = G5_DATA_URL.'/editor_upload/'.$sub_dir.'/'.$new_filename;

echo json_encode(array('location' => $location));
?>
