<?php
$sub_menu = "700100";
include_once('./_common.php');

$id = implode("','",$_POST['chk']);

$del_sql = "delete from g5_write_notice where id in ('{$id}')";
sql_query($del_sql);

alert("성공적으로 삭제되었습니다.","./board_notice.php");
