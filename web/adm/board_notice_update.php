<?php
$sub_menu = '700100';
include_once('./_common.php');

$chk = $_POST['chk'];

for($i=0; $i<count($chk); $i++){
    $del_sql = "delete from g5_write_notice where wr_id = '{$chk[$i]}'";
    sql_query($del_sql);
}

alert("성공적으로 삭제되었습니다.", './board_notice.php');