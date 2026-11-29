<?php
	include_once('./_common.php');

	//var_dump($_POST);

	$sql =" update g5_write_notice set ";
	$sql.=" wr_hit      ='".$_POST['wr_hit']."',";
	$sql.=" wr_datetime ='".$_POST['wr_datetime']."' ";
	$sql.=" where wr_id='".$_POST['wr_id']."'";
	sql_query($sql); 
	
?>