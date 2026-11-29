<?php // 굿빌더 ?>
<?
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

// 메인 끝, 우측 사이드, 하단
?>
</td></tr></table>
<br><br><br>
</td>
<!-- 메인 끝 -->
<td valign="top" width="<?php echo $width_main_right?>" align="left">
<!-- 우측 사이드 -->
<?php if($width_main_right > 0) { ?>
<div style="width:<?php $tmp_div_width = $config2w['cf_width_main_right'] - 5; echo $tmp_div_width; ?>px; margin:0 2px 0 3px">
<?
echo "<br>\n";
for($i = 0; $i < $config2w['cf_max_main_right']; $i++) {

	if($config2w['cf_main_right_nouse_'.$i] == "checked") continue;

	if($config2w['cf_main_right_admin_'.$i] == "checked") {
		if ($is_admin != "super") continue;
	}

	if($config2w['cf_main_right_name_'.$i]) {
		echo "
<div class=\"{$config2w['cf_main_right_style_'.$i]}\">".call_name($config2w['cf_main_right_name_'.$i])."</div>
";
	}
}
?>
</div>
<?php  } /// if ?>
<!-- 우측 사이드 끝 -->
</td></tr></table>

<!-- 하단 이미지 -->
<table width="<?php echo $config2w['cf_width_main_total']?>" border=0 cellspacing=0 cellpadding=0 align=center style="margin-top:0px">
<tr><td>
<?
$width_main_total = $config2w['cf_width_main_total'];
$width_main_total_half = ($width_main_total - 10) / 2;

for($i = 0; $i < $config2w['cf_max_tail']; $i++) {

	if($config2w['cf_tail_name_'.$i] == '') continue;
	if($config2w['cf_tail_nouse_'.$i] == 'checked') continue;

	if($config2w['cf_tail_long_'.$i] == "checked") {
		$config2w['cf_tail_long'] = "checked"; /// 임시 변수. 하단 화면 관련 skin에서 사용
		echo "
<table border=0 cellspacing=0 cellpadding=0 style=\"margin-left:0px;\">
<tr><td width=\"$width_main_total\" valign=\"top\">
<div class=\"{$config2w['cf_tail_style_'.$i]}\">".call_name($config2w['cf_tail_name_'.$i])."</div>
</td></tr>
</table>
";
	} else {
		$config2w['cf_tail_long'] = ""; /// 임시 변수. 하단 화면 관련 skin에서 사용
		echo "
<table border=0 cellspacing=0 cellpadding=0 style=\"margin-left:0px;\">
<tr><td width=\"$width_main_total_half\" valign=\"top\">
<div class=\"{$config2w['cf_tail_style_'.$i]}\">".call_name($config2w['cf_tail_name_'.$i])."</div>
</td><td width=2></td>
";
		$i++;
		echo "
<td width=\"$width_main_totla_half\" valign=\"top\">
<div class=\"{$config2w['cf_tail_style_'.$i]}\">".call_name($config2w['cf_tail_name_'.$i])."</div>
</td></tr>
</table>
";
	}
	/// if($i == 0) echo "<div style='height:20px'>&nbsp;</div>";
}
?>
</td></tr>
</table>
<!-- 하단 이미지 끝 -->

<br>
<!-- 하단 -->
<table width="<?php echo $config2w['cf_width_main_total']?>" border=0 cellspacing=0 cellpadding=0 align=center><tr><td valign="top">
<?php include_once("$g5[tmpl_path]/menu/bottom_menu.php"); ?>
<?php
if(G5_DEVICE_BUTTON_DISPLAY && !G5_IS_MOBILE) { ?>
<a href="<?php echo get_device_change_url(); ?>" id="device_change"><?php echo _t('모바일 버전으로 보기'); ?></a>
<?php
}
?>

<?php if(defined('POWERED_BY') && POWERED_BY) { ?>
<div id="powered_by">
    Powered by <a href="<?php echo BUILDER_HOME?>" target="_blank">Goodbuilder</a> 
    <?php if(defined('DESIGNED_BY') && DESIGNED_BY) { ?>
    / Designed by <a href="<?php echo BUILDER_HOME?>" target="_blank">Goodbuilder</a>
    <?php } ?>
</div>
<?php } ?>

<?php
if ($config['cf_analytics']) {
    echo $config['cf_analytics'];
}
?>
</td></tr></table>
<!-- 하단 끝 -->

<!-- 끝 -->

<?
include_once(G5_TMPL_PATH."/tail.sub.php");
?>
