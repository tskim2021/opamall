<?php
$sub_menu = '400650';
include_once('./_common.php');
include_once(G5_EDITOR_LIB);

auth_check($auth[$sub_menu], "w");

$sql = " select * 
           from g5_shop_item_use a
           left join {$g5['member_table']} b on (a.mb_id = b.mb_id)
           left join {$g5['g5_shop_item_table']} c on (a.it_id = c.it_id)
          where is_id = '$is_id' ";



//exit;

$is = sql_fetch($sql);

//if (!$is['review_id'])
//    alert('등록된 자료가 없습니다.');

$mb=get_member($is["mb_id"]);
//$name = get_sideview($is['mb_id'], get_text($is['is_name']), $is['mb_email'], $is['mb_homepage']);

// 확인
$is_confirm_yes  =  $is['is_confirm'] ? 'checked="checked"' : '';
$is_confirm_no   = !$is['is_confirm'] ? 'checked="checked"' : '';

$g5['title'] = '사용후기';
include_once (G5_ADMIN_PATH.'/admin.head.php');

$qstr = 'page='.$page.'&amp;sort1='.$sort1.'&amp;sort2='.$sort2;
?>
<?php //echo $sql; ?> 
<form name="fitemuseform" method="post" action="./itemuseformupdate.php" onsubmit="return fitemuseform_submit(this);" enctype="multipart/form-data">
<input type="hidden" name="w" value="<?php echo $w; ?>">
<input type="hidden" name="is_id" value="<?php echo $is_id; ?>">
<input type="hidden" name="it_id" value="<?php echo $is['is_id']; ?>">
<input type="hidden" name="page" value="<?php echo $page; ?>">
<input type="hidden" name="sort1" value="<?php echo $sort1; ?>">
<input type="hidden" name="sort2" value="<?php echo $sort2; ?>">
<input type="hidden" name="ctimg_1" value="<?php echo $is['cimg_1'];?>">
<input type="hidden" name="ctimg_2" value="<?php echo $is['cimg_2'];?>">
<input type="hidden" name="ctimg_3" value="<?php echo $is['cimg_3'];?>">


<div class="tbl_frm01 tbl_wrap">
    <table>
    <caption><?php echo $g5['title']; ?> 수정</caption>
    <colgroup>
        <col class="grid_4">
        <col>
    </colgroup>
    <tbody>
    <tr>
        <th scope="row">상품명</th>
        <td>
			<?php 
				if($_GET['w']!="u"){ 
			?>
			<select id="it_id" name="it_id">
			<?php
			$sql="select * from g5_shop_item order by it_id";
			$result=sql_query($sql);
			for($i=0;$row=sql_fetch_array($result);$i++){ 
			?>
			<option value="<?php echo $row['it_id'];?>">[<?php echo $row['it_id'];?>]<?php echo $row['it_name'];?></option>
			<?php } ?>
			</select>
			<?php }else{ 			
				echo $is['it_name'];
			}?>
				
		</td>
    </tr>
    <tr>
        <th scope="row">이름</th>
        <td>
			<?php 
				if($_GET['w']!="u"){ 
			?>
			<select id="mb_id" name="mb_id">
			<?php
			$sql="select * from g5_member order by mb_name";
			$result=sql_query($sql);
			for($i=0;$row=sql_fetch_array($result);$i++){ 
			?>
			<option value="<?php echo $row['mb_id'];?>"><?php //echo $row['mb_name'];?>[ <?php echo $row['mb_id'];?> ]</option>
			<?php } ?>
			</select>
			<?php }else{ 
					$mb=get_member($is['mb_id']);
					echo "[".$mb['mb_id']."]";  
			}?>
			
		</td>
    </tr>
	<tr>
        <th scope="row">신규 ID/닉네임</th>
        <td>id입력: 
			<input type="text" id="mb_id2" name="mb_id2">
<!-- 			nick입력:  -->
<!-- 			<input type="hidden" id="mb_nick" name="mb_nick" value=""> -->
		</td>
    </tr>
    <tr>
        <th scope="row">평점</th>
        <td>
		<select name="is_score" id="is_score">
            <option value="5" <?php echo $is['is_score']=="5" ? "selected":"";?>>매우만족</option>
            <option value="4" <?php echo $is['is_score']=="4" ? "selected":"";?>>만족</option>
            <option value="3" <?php echo $is['is_score']=="3" ? "selected":"";?>>보통</option>
            <option value="2" <?php echo $is['is_score']=="2" ? "selected":"";?>>불만</option>
            <option value="1" <?php echo $is['is_score']=="1" ? "selected":"";?>>매우불만</option>
            </select>
		<img src="<?php echo G5_URL; ?>/shop/img/s_star<?php echo $is['is_score']!="" ? $is['is_score']:"5"; ?>.png"> (<?php echo $is['is_score']; ?>점)</td>
    </tr>
	<?php 
		if($_GET['w']=="u"){ 
	?>
	<tr>
        <th scope="row">날짜</th>
        <td>
			<input type="text" style="width:300px;height:40px" id="is_time" name="is_time" value="<?php echo $is['is_time'];?>">
		</td>
    </tr>
	<?php } ?>
	<tr>
        <th scope="row"><label for="is_subject">제목</label></th>
        <td><input type="text" name="is_subject" required class="required frm_input" id="is_subject" size="100"
        value='<?php echo conv_subject($is['is_subject'], 120); ?>'></td>
    </tr>
    <tr>
        <th scope="row">내용</th>
        <td><?php echo editor_html('is_content', $is['is_content']); ?></td>
    </tr>

	<?php $i="1";?>
			<tr>
				<th scope="row"><label for="cimg_<?php echo $i; ?>">이미지 <?php echo $i; ?></label></th>
				<td>
					<input type="file" name="cimg_<?php echo $i; ?>" id="cimg_<?php echo $i; ?>" value="<?php echo $is['cimg_'.$i];?>">
					<?php
					$bn_img = "/home1/opamall1020/public_html/".trim($is['cimg_'.$i]);					
					//echo $bn_img;					
					if(is_file($bn_img)) {					

						$thumb = get_it_thumbnail($bn_img, 25, 25);
						$img_tag = '<img src="'.$is['cimg_'.$i].'" style="width:200px;height:100px" class="shop_item_preview_image" >';
					?>
					<label for="cimg_<?php echo $i; ?>_del"><span class="sound_only">이미지 <?php echo $i; ?> </span>파일삭제</label>
					<input type="checkbox" name="cimg_<?php echo $i; ?>_del" id="cimg_<?php echo $i; ?>_del" value="1">

					<span class="sit_wimg_limg<?php echo $i; ?>"><?php echo $thumb; ?></span>
					<div id="limg<?php echo $i; ?>" class="banner_or_img" style="">
						<?php echo $img_tag; ?>
					</div>
					<?php } ?>
				</td>
			</tr>
	<?php $i="2";?>
			<tr>
				<th scope="row"><label for="cimg_<?php echo $i; ?>">이미지 <?php echo $i; ?></label></th>
				<td>
					<input type="file" name="cimg_<?php echo $i; ?>" id="cimg_<?php echo $i; ?>" value="<?php echo $is['cimg_'.$i];?>">
					<?php
					//$bn_img = "/www/gykcha_com/www_root/html/".trim($is['cimg_'.$i]);					
					//echo $bn_img;					
					if(is_file($bn_img)) {					

						$thumb = get_it_thumbnail($bn_img, 25, 25);
						$img_tag = '<img src="/html/'.$is['cimg_'.$i].'" style="width:200px;height:100px" class="shop_item_preview_image" >';
					?>
					<label for="cimg_<?php echo $i; ?>_del"><span class="sound_only">이미지 <?php echo $i; ?> </span>파일삭제</label>
					<input type="checkbox" name="cimg_<?php echo $i; ?>_del" id="cimg_<?php echo $i; ?>_del" value="1">

					<span class="sit_wimg_limg<?php echo $i; ?>"><?php echo $thumb; ?></span>
					<div id="limg<?php echo $i; ?>" class="banner_or_img" style="">
						<?php echo $img_tag; ?>
					</div>
					<?php } ?>
				</td>
			</tr>
	<?php $i="3";?>
			<tr>
				<th scope="row"><label for="cimg_<?php echo $i; ?>">이미지 <?php echo $i; ?></label></th>
				<td>
					<input type="file" name="cimg_<?php echo $i; ?>" id="cimg_<?php echo $i; ?>" value="<?php echo $is['cimg_'.$i];?>">
					<?php
					//$bn_img = "/www/gykcha_com/www_root/html/".trim($is['cimg_'.$i]);					
					//echo $bn_img;					
					if(is_file($bn_img)) {					

						$thumb = get_it_thumbnail($bn_img, 25, 25);
						$img_tag = '<img src="/html/'.$is['cimg_'.$i].'" style="width:200px;height:100px" class="shop_item_preview_image" >';
					?>
					<label for="cimg_<?php echo $i; ?>_del"><span class="sound_only">이미지 <?php echo $i; ?> </span>파일삭제</label>
					<input type="checkbox" name="cimg_<?php echo $i; ?>_del" id="cimg_<?php echo $i; ?>_del" value="1">

					<span class="sit_wimg_limg<?php echo $i; ?>"><?php echo $thumb; ?></span>
					<div id="limg<?php echo $i; ?>" class="banner_or_img" style="">
						<?php echo $img_tag; ?>
					</div>
					<?php } ?>
				</td>
			</tr>

    <tr>
        <th scope="row">확인</th>
        <td>
            <input type="radio" name="is_confirm" value="1" id="is_confirm_yes" <?php echo $is_confirm_yes; ?>>
            <label for="is_confirm_yes">예</label>
            <input type="radio" name="is_confirm" value="0" id="is_confirm_no" <?php echo $is_confirm_no; ?>>
            <label for="is_confirm_no">아니오</label>
        </td>
    </tr>
    </tbody>
    </table>
</div>

<div class="btn_confirm01 btn_confirm">
    <input type="submit" value="확인" class="btn_submit" accesskey="s">
    <a href="./itemuselist.php?<?php echo $qstr; ?>">목록</a>
</div>
</form>

<script>
function fitemuseform_submit(f)
{
    <?php echo get_editor_js('is_content'); ?>

    return true;
}
</script>

<?php
include_once (G5_ADMIN_PATH.'/admin.tail.php');
?>
