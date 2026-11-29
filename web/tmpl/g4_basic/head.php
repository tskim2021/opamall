<?php // 굿빌더 ?>
<?
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

include_once(G5_TMPL_PATH.'/head.sub.php');
include_once("$g5[path]/lib/outlogin.lib.php");
include_once("$g5[path]/lib/poll.lib.php");
include_once("$g5[path]/lib/visit.lib.php");
include_once("$g5[path]/lib/connect.lib.php");
include_once("$g5[path]/lib/popular.lib.php");
include_once("$g5[path]/lib/good_group.lib.php"); /// New
include_once("$g5[path]/lib/good_guide.lib.php"); /// New
include_once("$g5[path]/lib/good_outnew.lib.php"); /// New
include_once("$g5[path]/lib/good_outsearch.lib.php"); /// New
include_once("$g5[path]/lib/good_sidemenu.lib.php"); /// New
include_once("$g5[path]/lib/latest.lib.php");

// 메뉴설정파일
include_once("$g5[tmpl_path]/menu/menu.php");

// 좌측 사이드, 상단, 메인 시작
$width_main = $config2w['cf_width_main'];
$width_main_left = $config2w['cf_width_main_left'];
$width_main_right = $config2w['cf_width_main_right'];

/// 서브 페이지의 경우 레이아웃 조정
$hide_left = $config2w['cf_hide_left'];
$hide_right = $config2w['cf_hide_right'];

if(!$main_page) {
    if($hide_left) {
        $width_main += $width_main_left;
        $width_main_left = 0;
    }
    if($hide_right) {
        $width_main += $width_main_right;
        $width_main_right = 0;
    }
}
?>
<?
echo PHP_EOL;
echo '<script type="text/javascript" src="'.$g5[url].'/js/good_common'.$ShowHide_ext.'.js"></script>'.PHP_EOL;
?>

<?php
    if(defined('_INDEX_')) echo latest('good_basic_popup', 'notice'); /// popup
?>

<!-- 시작 -->
<!-- 상단 -->
<table width="<?php echo $config2w['cf_width_main_total']?>" border=0 cellspacing=0 cellpadding=0 align=center>
<tr><td height=80 colspan=4 valign=top>
<?php if($config2w['cf_use_common_logo']) { ?>
<div style="float:left"><a href="<?php echo $g5['url']?>/"><img width="303" height="68" src="<?php echo G5_IMG_URL ?>/logo.png" border=0></a></div>
<?php } else { ?>
<div style="float:left"><a href="<?php echo $g5['url']?>/"><img width="303" height="68" src="<?php echo $g5[tmpl_url]?>/images/logo.png" border=0></a></div>
<?php } ?>
<!--<div style="float:right;top:0;">-->
<div style="float:right;margin-top:11px;">
<!-- 로그인 메뉴 -->
<?php include_once("$g5[tmpl_path]/menu/login_menu.php"); ?>
</div>
</td></tr>
<!-- 글로벌 메뉴 -->
<tr height=40>
<td width=5 class="mainNormalBg"></td>
<td width="<?php $tmp_width = $config2w['cf_width_main_total'] - 10; echo $tmp_width?>" align=left valign=bottom>
<!-- 글로벌 메인 메뉴 -->
<?php include_once("$g5[tmpl_path]/menu/top_menu.php"); ?>
<!-- 글로벌 서브 메뉴 -->
<?php include_once("$g5[tmpl_path]/menu/topsub_menu.php"); ?>
</td>
<td width=5 class="mainNormalBg"></td>
</tr></table>
<!-- 상단 끝 -->

<!-- 상단 아래 이미지 -->
<table width="<?php echo $config2w['cf_width_main_total']?>" border=0 cellspacing=0 cellpadding=0 align=center>
<tr><td>
<?
$width_main_total = $config2w['cf_width_main_total'];
$width_main_total_half = ($width_main_total - 10) / 2;

for($i = 0; $i < $config2w['cf_max_head']; $i++) {

	if($config2w['cf_head_name_'.$i] == '') continue;
	if($config2w['cf_head_nouse_'.$i] == 'checked') continue;

	if($config2w['cf_head_long_'.$i] == "checked") {
		$config2w['cf_head_long'] = "checked"; /// 임시 변수. 상단 화면 관련 skin에서 사용
		echo "
<table border=0 cellspacing=0 cellpadding=0 style=\"margin-left:0px;\">
<tr><td width=\"$width_main_total\" valign=\"top\">
<div class=\"{$config2w['cf_head_style_'.$i]}\">".call_name($config2w['cf_head_name_'.$i])."</div>
</td></tr>
</table>
";
	} else {
		$config2w['cf_head_long'] = ""; /// 임시 변수. 상단 화면 관련 skin에서 사용
		echo "
<table border=0 cellspacing=0 cellpadding=0 style=\"margin-left:0px;\">
<tr><td width=\"$width_main_total_half\" valign=\"top\">
<div class=\"{$config2w['cf_head_style_'.$i]}\">".call_name($config2w['cf_head_name_'.$i])."</div>
</td><td width=2></td>
";
		$i++;
		echo "
<td width=\"$width_main_totla_half\" valign=\"top\">
<div class=\"{$config2w['cf_head_style_'.$i]}\">".call_name($config2w['cf_head_name_'.$i])."</div>
</td></tr>
</table>
";
	}
	/// if($i == 0) echo "<div style='height:20px'>&nbsp;</div>";
}
?>
</td></tr>
</table>
<!-- 상단 아래 이미지 끝 -->

<table width="<?php echo $config2w['cf_width_main_total']?>" border=0 cellspacing=0 cellpadding=0 align=center>
<!-- 중단 -->
<tr><td width="<?php echo $width_main_left?>" valign="top" align="left">
<!-- 좌측 사이드 -->
<?php if($width_main_left > 0) { ?>
<div style="width:<?php $tmp_div_width = $config2w['cf_width_main_left'] - 5; echo $tmp_div_width; ?>px; margin:0 3px 0 2px">
<?
echo "<br>\n";
for($i = 0; $i < $config2w['cf_max_main_left']; $i++) {

	if($config2w['cf_main_left_nouse_'.$i] == "checked") continue;

	if($config2w['cf_main_left_admin_'.$i] == "checked") {
		if ($is_admin != "super") continue;
	}

	if($config2w['cf_main_left_name_'.$i]) {
		echo "
<div class=\"{$config2w['cf_main_left_style_'.$i]}\">".call_name($config2w['cf_main_left_name_'.$i])."</div>\n";
	}
}
?>
</div>
<?php } /// if ?>
<!-- 좌측 사이드 끝 -->
</td><td width="<?php echo $width_main?>" valign=top>
<!-- 메인 -->
<table width="100%" border="0" cellspacing="0" cellpadding="0" align=center><tr><td align=left style="padding:0 5px">
<br>
<!-- show navigation path -->
<table width="100%" border="0" cellspacing="0" cellpadding="2" align=center><tr><td>
<?
if(!defined('_INDEX_')) echo "<img src='{$g5[tmpl_url]}/images/home.gif' border=0 align=absmiddle> <font color=#555555><b>$g5[title]</b></font><br><br>\n";
?>
</td></tr></table>
<?php if(!defined('_INDEX_') && !preg_match('/^g4_/', $board['bo_skin'])) echo "<br>";?>
