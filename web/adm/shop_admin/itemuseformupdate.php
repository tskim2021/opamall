<?php
$sub_menu = '400650';
include_once('./_common.php');

check_demo();

if ($w == 'd')
    auth_check($auth[$sub_menu], "d");
else
    auth_check($auth[$sub_menu], "w");

$qstr = "page=$page&amp;sort1=$sort1&amp;sort2=$sort2";


$is_content = $_POST['is_content']; 

$is_subject = $_POST['is_subject'];

@mkdir(G5_DATA_PATH."/review", G5_DIR_PERMISSION);
@chmod(G5_DATA_PATH."/review", G5_DIR_PERMISSION);

$bn_seq     = time(); 
//$it_img_dir ='/www/gykcha_com/www_root/html/_data/tmp'; 
$it_img_dir = G5_DATA_PATH.'/review';

	$cimg_1=$_POST["ctimg_1"];
	$cimg_2=$_POST["ctimg_2"];
	$cimg_3=$_POST["ctimg_3"];

	if ($cimg_1_del) {
		$file_img1 = $it_img_dir.'/'.$cimg_1;
		@unlink($file_img1);
		delete_item_thumbnail(dirname($file_img1), basename($file_img1));
		$cimg_1 = '';
	}
	if ($cimg_2_del) {
		$file_img2 = $it_img_dir.'/'.$cimg_2;
		@unlink($file_img2);
		delete_item_thumbnail(dirname($file_img2), basename($file_img2));
		$cimg_2 = '';
	}
	if ($cimg_3_del) {
		$file_img3 = $it_img_dir.'/'.$cimg_3;
		@unlink($file_img3);
		delete_item_thumbnail(dirname($file_img3), basename($file_img3));
		$cimg_3 = '';
	}


// 이미지업로드
	if ($_FILES['cimg_1']['name']) {
		if($w == 'u' && $it_img1) {
			$file_img1 = $it_img_dir.'/'.$cimg_1;
			@unlink($file_img1);
			delete_item_thumbnail(dirname($file_img1), basename($file_img1));
		}
		$cimg_1 = it_img_upload($_FILES['cimg_1']['tmp_name'], $_FILES['cimg_1']['name'], $it_img_dir.'/'.$bn_seq);
	}
	if ($_FILES['cimg_2']['name']) {
		if($w == 'u' && $it_img2) {
			$file_img2 = $it_img_dir.'/'.$cimg_2;
			@unlink($file_img2);
			delete_item_thumbnail(dirname($file_img2), basename($file_img2));
		}
		$cimg_2 = it_img_upload($_FILES['cimg_2']['tmp_name'], $_FILES['cimg_2']['name'], $it_img_dir.'/'.$bn_seq);
	}
	if ($_FILES['cimg_3']['name']) {
		if($w == 'u' && $it_img3) {
			$file_img3 = $it_img_dir.'/'.$cimg_3;
			@unlink($file_img3);
			delete_item_thumbnail(dirname($file_img3), basename($file_img3));
		}
		$cimg_3 = it_img_upload($_FILES['cimg_3']['tmp_name'], $_FILES['cimg_3']['name'], $it_img_dir.'/'.$bn_seq);
	}


	$dataPath="/www_root";//"/home1/study1020/public_html";
	$cimg_1  = str_replace( $dataPath,"", $cimg_1);
	$cimg_2  = str_replace( $dataPath,"", $cimg_2);
	$cimg_3  = str_replace( $dataPath,"", $cimg_3);


if ($w == "u")
{
//    $sql = "update {$g5['g5_shop_item_review_table']}
//               set 
//                   textArea_byteLimit = '$textArea_byteLimit',
//				   rating = '$rating',
//				   cimg_1 = '$cimg_1',
//				   cimg_2 = '$cimg_2',
//				   cimg_3 = '$cimg_3',
//				   wi_time= '$wi_time',
//                   is_confirm = '$is_confirm' 
//             where review_id = '$is_id' "; 

    $sql = "update {$g5['g5_shop_item_use_table']}
               set 
				   is_subject = '$is_subject',
                   is_content = '$is_content',
				   is_score = '$is_score',
				   is_time= '$is_time',
                   is_confirm = '$is_confirm' 
             where is_id = '$is_id' "; 


	//echo $sql;
	//exit;

    sql_query($sql);

    //update_use_cnt($_POST['it_id']);

    goto_url("./itemuseform.php?w=$w&amp;is_id=$is_id&amp;$qstr");
}else if ($w == "n")
{
	

	$writer=$_POST['mb_id']; 
	$mb=get_member($writer);
	$nickname=$mb['mb_nick'];


	if($mb_id2!=""){

		$writer=$_POST['mb_id2']; 
		$mb=get_member($writer);
		$nickname=$_POST['mb_nick'];

		$sqlc="select count(*) as CNT from g5_member where mb_id='".$mb_id2."'";
		$resultc=sql_fetch($sqlc);

		if($resultc['CNT']=="0"){ 

			$writer= $mb_id2;		
			$sql="INSERT INTO `g5_member` (`mb_id`, `mb_password`, `mb_name`, `mb_nick`, `mb_nick_date`, `mb_email`, `mb_homepage`, `mb_level`, `mb_sex`, 
	`mb_birth`, `mb_tel`, `mb_hp`, `mb_certify`, `mb_adult`, `mb_dupinfo`, `mb_zip1`, `mb_zip2`, `mb_addr1`, `mb_addr2`, `mb_addr3`, `mb_addr_jibeon`, 
	`mb_signature`, `mb_recommend`, `mb_point`, `mb_pay_price`, `mb_today_login`, `mb_login_ip`, `mb_datetime`, `mb_ip`, `mb_leave_date`, `mb_intercept_date`,
	 `mb_email_certify`, `mb_memo`, `mb_lost_certify`, `mb_mailling`, `mb_sms`, `mb_open`, `mb_open_date`, `mb_profile`, `mb_memo_call`, 
	`mb_1`, `mb_2`, `mb_3`, `mb_4`, `mb_5`, `mb_6`, `mb_7`, `mb_8`, `mb_9`, `mb_10`) VALUES ( '{$writer}', '*A4B6157319038724E3560894F7F932C8886EBFCF', '{$nickname}', '배움에끝이없다', '2017-08-14', 'test1@gmail.com', '', 1, '', '', '', '', '', 0, '', '', '', '', '', '', '', '', '', 0, 0, '2022-11-09 10:53:15', '58.143.232.94', '2017-08-14 11:08:12', '121.162.21.250', '', '', '2017-08-14 11:08:12', '', '', 1, 1, 0, '2017-08-14', '../resources/img/icon_user04.png', '', '', '', '', '', '', '', '', '', '', '');";
			//echo $sql;
			//echo "<BR>"; 
			sql_query($sql);  
		}
	}	

//    $sql = "insert {$g5['g5_shop_item_review_table']}
//               set 
//                    = '$textArea_byteLimit',
//				   it_id   = '$it_id',
//				   mb_id   = '$writer',
//				   rating  = '$rating',
//				   cimg_1  = '$cimg_1',
//				   cimg_2  = '$cimg_2',
//				   cimg_3  = '$cimg_3',
//				   wi_time = '".date('Y-m-d H:i:s')."',
//                   is_confirm = '$is_confirm'";             

	$sql = "insert {$g5['g5_shop_item_use_table']}
               set 
                   is_content = '$is_content',
				   is_subject = '$is_subject',
				   it_id   = '$it_id',
				   mb_id   = '$writer',
				   is_name = '$nickname',
				   is_score  = '$is_score',
				   is_time = '".date('Y-m-d H:i:s')."',
                   is_confirm = '$is_confirm'";   

	
	//echo $sql;
	//exit; 

    sql_query($sql);

    //update_use_cnt($_POST['it_id']); 
    goto_url("./itemuseform.php?w=$w&amp;is_id=$is_id&amp;$qstr"); 
}

else
{
    alert();
}
?>
