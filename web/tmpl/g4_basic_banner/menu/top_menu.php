<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

echo("<div id='mainMenu'>
<table width=100% height=100% border=0 cellspacing=0 cellpadding=0>
<tr>
");

reset($menu);

for($i=0; $i<count($menu_list); $i++) {

	$td_width = $sub_pos[$i+1] - $sub_pos[$i] -  1; // 1px decrement for border line
	if($i == 0) $td_width--; // 1px decrement to 'home' for gsub positions

	$menu_name=_t($menu_list[$i][0]);

	///if($i==0)
	///	$menu_link="$g5[url]/index.php";
	///else
		$menu_link=$menu_list[$i][1];

	if($menu_list[$i][2]) {
		$target_link="window.open(this.href, \'{$menu_list[$i][2]}\'); return false;";
	}

	if($i == $main_index) {
		$menu_status="mainActive"; // New
		$menu_hover="mainActiveHover"; // New
	} else {
		$menu_status="mainNormal"; // New
		$menu_hover="mainNormalHover"; // New
	}

	if ($ShowHideType=='simple' or $ShowHideType=='simple_timeout') {
		echo("<td width=\"$td_width\" class=\"$menu_status\" onmouseover=\"className='{$menu_hover}'; showGlobalSub($i, ".count($menu_list).");\"><a href=\"$menu_link\" class=\"main\" $target_link>$menu_name</a></td>");
	} else {
		echo("<td width=\"$td_width\" class=\"$menu_status\" onmouseover=\"className='{$menu_hover}'; showGlobalSub($i, ".count($menu_list).");\" onmouseout=\"className='{$menu_status}'; hideGlobalSub(event, $i);\"><a href=\"$menu_link\" class=\"main\" $target_link>$menu_name</a></td>");
	}

	echo "\n";

} // for

echo("<td class=\"mainNormal2\" style='text-align:right;'>&nbsp;</td>
</tr>
</table>
</div>
");

?>
