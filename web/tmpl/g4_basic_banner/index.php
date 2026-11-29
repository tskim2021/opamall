<?php // 굿빌더 ?>
<?
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

if($site_name == '') $site_name = $config['cf_title']; /// 2010.11.25
$index_title = trim("$site_name $index_title_comment ");

$g5['title'] = $index_title;
$main_page = 1; /// main, subpage 구분을 위해 추가.  2013.01.18
include_once(G5_TMPL_PATH.'/head.php');
?>

<?php if(0) { ?>
<!-- 슬라이딩 메인 배너 -->
<table width="100%" border=0 cellspacing=0 cellpadding=0 style="margin:0;padding:0"><tr><td align=center>
<?php $options = array("514","132", "36"); echo latest("g4_good_main_gal", "gallery_main_ad", 5, 0, 1, $options);?>
</td></tr></table> 
<br>
<?php } ?>

<table border=0 cellspacing=0 cellpadding=0 align=center><tr><td align=left valign="top">

<?
$width_main_half = ($width_main - 10) / 2;

for($i = 0; $i < $config2w['cf_max_main']; $i++) {

	if($config2w['cf_main_nouse_'.$i] == 'checked') continue;

	if($config2w['cf_main_name_'.$i] == '') continue;

	if($config2w['cf_main_long_'.$i] == "checked") {
		echo "
<table border=0 cellspacing=0 cellpadding=0 style=\"margin-left:0px;\">
<tr><td width=\"$width_main\" valign=\"top\">
<div class=\"{$config2w['cf_main_style_'.$i]}\">".call_name($config2w['cf_main_name_'.$i])."</div>
</td></tr>
</table>
";
	} else {
		echo "
<table border=0 cellspacing=0 cellpadding=0 style=\"margin-left:0px;\">
<tr><td width=\"$width_main_half\" valign=\"top\">
<div class=\"{$config2w['cf_main_style_'.$i]}\">".call_name($config2w['cf_main_name_'.$i])."</div>
</td><td width=10></td>
";
		$i++;
		echo "
<td width=\"$width_main_half\" valign=\"top\">
<div class=\"{$config2w['cf_main_style_'.$i]}\">".call_name($config2w['cf_main_name_'.$i])."</div>
</td></tr>
</table>
";
	}
}
?>

<!-- 메인 끝 -->
</td></tr></table>

<br>

<?
include_once(G5_TMPL_PATH.'/tail.php');
?>
