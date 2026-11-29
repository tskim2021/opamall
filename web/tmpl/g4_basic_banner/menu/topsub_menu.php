<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

function SubList($side_num) {
	global $menu_list;
	global $menu;
	global $main_index;
	global $side_index;
	global $va;

	if($va == '')
		echo "<table border=0 cellspacing=1 cellpadding=0 bgcolor=#eeeeee><tr>";
	else
		echo "<table border=0 cellspacing=1 cellpadding=0 bgcolor=#eeeeee width=100%>";
	echo "\n";

	for($i=0; $i<count($menu[$side_num]); $i++) {

		$menu_name=_t($menu[$side_num][$i][0]);
		$menu_link=$menu[$side_num][$i][1];

		if($menu[$side_num][$i][2]) {
			$target_link="window.open(this.href, '{$menu[$side_num][$i][2]}'); return false;";
		}

		if($side_num==$main_index  && $i==$side_index) {
			$menu_status="subActive";
			$menu_hover="subActiveHover";
		}
		else {
			$menu_status="subNormal";
			$menu_hover="subNormalHover";
		}

		if($va == '') {
			echo "<td height=25 class=\"$menu_status\" onmouseover=\"this.className='{$menu_hover}'\" onmouseout=\"this.className='{$menu_status}'\"";
			echo ">&nbsp;<a href=\"$menu_link\" class=\"sub\" onClick=\"$target_link\">$menu_name</a>&nbsp;</td>\n";
		} else {
			echo "<tr height=30><td class=\"$menu_status\" onmouseover=\"this.className='{$menu_hover}'\" onmouseout=\"this.className='{$menu_status}'\"";
			/// echo ">&nbsp;&nbsp;<a href=\"$menu_link\" class=\"sub\" onClick=\"$target_link\">$menu_name</a>&nbsp;</td></tr>\n";
			echo " style='padding-left:5px; padding-right:5px;'><a href=\"$menu_link\" class=\"sub\" onClick=\"$target_link\">$menu_name</a></td></tr>\n";
			/// echo "\n";
		}
	} // for

	if($va == '')
		echo "<td></td></tr>\n</table>";
	else
		echo "<tr><td></td></tr>\n</table>";
	echo "\n";
} // func

/// echo "<div id=\"mainSub\">\n";
echo "<div>\n";

for($i=0; $i<count($menu_list); $i++) {
	$display_style="none";

	if($va == '') {
		if ($ShowHideType=='simple') { 
			echo "<span id=\"mainSub{$i}\" style=\"z-index:5;margin:0 0 0 {$sub_pos[$i]}px;display:$display_style;\" onmouseover=\"this.style.display='block';\" onmouseout=\"this.style.display='none';\">";
		} else if ($ShowHideType=='simple_timeout' or $ShowHideType=='timeout') { 
			echo "<span id=\"mainSub{$i}\" style=\"z-index:5;margin:0 0 0 {$sub_pos[$i]}px;display:$display_style;\" onmouseover=\"this.style.display='block'; clearTimeout(TO);\" onmouseout=\"this.style.display='none';\">";
		} else { 
			echo "<span id=\"mainSub{$i}\" style=\"z-index:5;margin:0 0 0 {$sub_pos[$i]}px;display:$display_style;\" onmouseout=\"hideGlobalSub(event, '{$i}');\">";
		}
	} else {
		$span_width = $sub_pos[$i+1] - $sub_pos[$i] -  1; // 1px decrement for border line
		$span_pos = $sub_pos[$i];

		if ($ShowHideType=='simple') { 
			echo "<span id=\"mainSub{$i}\" style=\"width:{$span_width}px; z-index:5;margin:0 0 0 {$span_pos}px;display:$display_style;\" onmouseover=\"this.style.display='block';\" onmouseout=\"this.style.display='none';\">";
		} else if ($ShowHideType=='simple_timeout' or $ShowHideType=='timeout') { 
			echo "<span id=\"mainSub{$i}\" style=\"width:{$span_width}px; z-index:5;margin:0 0 0 {$span_pos}px;display:$display_style;top:120px; position:absolute;\" onmouseover=\"this.style.display='block'; clearTimeout(TO);\" onmouseout=\"this.style.display='none';\">";
		} else { 
			echo "<span id=\"mainSub$i\" style=\"width:{$span_width}px; z-index:5;margin:0 0 0 {$span_pos}px;display:$display_style;\" onmouseout=\"hideGlobalSub(event, '{$i}');\">";
		}
	} // if else

	echo "\n";
	if(count($menu[$i]) > 0) SubList($i);
	echo "</span>";
	echo "\n";

} // end for

echo "</div>\n";

?>
