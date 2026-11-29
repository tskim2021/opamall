<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가 

// 선택옵션으로 인해 셀합치기가 가변적으로 변함
$colspan = 5;
//if ($is_category) $colspan++;
if ($is_checkbox) $colspan++;
if ($is_good) $colspan++;
if ($is_nogood) $colspan++;

$colspan_minus2 = $colspan - 2; ///***

$title_bg = "#F8F8F9";
$border_bg = "#E5E5E5";
$border_bottom_bg = "#E5E5E5";

$data_url = $g5[url]."/data/file/$bo_table";

$image_ok = 1; /// 첨부 이미지 출력하지 않으려면 0로 변경.
$num_of_images = 1; /// 첨부 이미지 출력 갯수. 'all'로 지정하면 전체 출력.

// 제목이 두줄로 표시되는 경우 이 코드를 사용해 보세요.
// <nobr style='display:block; overflow:hidden; width:000px;'>제목</nobr>
?>

<!-- 게시판 목록 시작 -->
<table width="<?php echo $width?>" align=center cellpadding=0 cellspacing=0><tr><td>

<!-- 분류 셀렉트 박스, 게시물 몇건, 관리자화면 링크 -->
<table width="100%" cellspacing="0" cellpadding="0">
<tr height="25">
    <?php if ($is_category) { ?><td width="50%"><form name="fcategory" method="get"><select name=sca onchange="location='<?php echo $category_location?>'+this.value;"><option value=''><?php echo _t('전체'); ?></option><?php echo $category_option?></select></form></td><?php } ?>
    <td align="right">
        <?php echo _t('게시물'); ?> <?php echo number_format($total_count)?><?php echo _t('건'); ?> 
        <?php if ($rss_href) { ?><a href='<?php echo $rss_href?>'><img src='<?php echo $board_skin_url?>/img/btn_rss.gif' border=0 align=absmiddle></a><?php }?>
        <?php if ($admin_href) { ?><a href="<?php echo $admin_href?>"><img src="<?php echo $board_skin_url?>/img/btn_admin.gif" title="관리자" border="0" align="absmiddle"></a><?php }?></td>
</tr>
<tr><td height=5></td></tr>
</table>

<!-- 제목 -->
<form name="fboardlist" method="post" style="margin:0px;">
<input type='hidden' name='bo_table' value='<?php echo $bo_table?>'>
<input type='hidden' name='sfl'  value='<?php echo $sfl?>'>
<input type='hidden' name='stx'  value='<?php echo $stx?>'>
<input type='hidden' name='spt'  value='<?php echo $spt?>'>
<input type="hidden" name="sst" value="<?php echo $sst ?>">
<input type="hidden" name="sod" value="<?php echo $sod ?>">
<input type='hidden' name='page' value='<?php echo $page?>'>
<input type='hidden' name='sw'   value=''>
<table id="bo_list" width=100% cellpadding=0 cellspacing=0>
<tr><td colspan=<?php echo $colspan?> align=right style="padding-right:5px"> <?php echo subject_sort_link('wr_datetime', $qstr2, 1)?><?php echo _t('날짜순'); ?></a> | <?php echo subject_sort_link('wr_hit', $qstr2, 1)?><?php echo _t('조회순'); ?></a> | <?php echo subject_sort_link('wr_good', $qstr2, 1)?><?php echo _t('추천순'); ?></a> | <?php echo subject_sort_link('wr_nogood', $qstr2, 1)?><?php echo _t('비추천순'); ?></a></td></tr>
<tr><td colspan=<?php echo $colspan?> height=1 bgcolor=<?php echo $border_bg?>></td></tr>
<!-- 목록 ///*** -->
<?php for ($i=0; $i<count($list); $i++) { ?>
<tr height=28 align=center bgcolor=<?php echo $title_bg?>> 
    <td>
        <?php 
        if ($list[$i][is_notice]) // 공지사항 
            echo "<img src=\"$board_skin_url/img/notice_icon.gif\" width=30 height=16>";
        else if ($wr_id == $list[$i][wr_id]) // 현재위치
            echo "<span style='color:#ff6600;font-weight:bold;'>{$list[$i][num]}</span>";
        else
            echo "<span style='color:#888888;'>{$list[$i][num]}</span>";
        ?></td>
    <?php /* if ($is_category) { ?><td><a href="<?php echo $list[$i][ca_name_href]?>"><span class=small style='color:#888888;'><?php echo $list[$i][ca_name]?></span></a></td><?php } */?>
    <?php if ($is_checkbox) { ?><td><input type=checkbox name=chk_wr_id[] value="<?php echo $list[$i][wr_id]?>"></td><?php } ?>
    <td colspan=<?php echo $colspan_minus2?> align=left style='word-break:break-all;'>
        <?php 
        echo $nobr_begin;
        ///echo $list[$i][reply];
        ///echo $list[$i][icon_reply];
        echo $list[$i][reply]?$list[$i][reply]:''; /// 통합 조정
        echo $list[$i][icon_reply]?$list[$i][icon_reply]:''; /// 통합 조정
        $style0 = " style='font-size:12px'"; ///***
        if ($is_category && $list[$i][ca_name]) { 
            echo "<span class=small><font color=gray $style0>[<a href='{$list[$i][ca_name_href]}' $style0>".$list[$i][ca_name]."</a>]</font></span> ";
        }
        /// $style = "";
        /// if ($list[$i][is_notice]) $style = " style='font-weight:bold;'";
        /// $style = " style='font-weight:bold; font-size:14px'";
        $style = " style='font-weight:bold; font-size:12px'";

        echo "<a href='{$list[$i][href]}' $style>";
        echo $list[$i][subject];
        echo "</a>";

        if ($list[$i][comment_cnt]) 
            echo " <a href=\"{$list[$i][comment_href]}\"><span style='font-family:Tahoma;font-size:7pt;color:#ff6600;'>{$list[$i][comment_cnt]}</span></a>";

        // if ($list[$i]['link']['count']) { echo "[{$list[$i]['link']['count']}]"; }
        // if ($list[$i]['file']['count']) { echo "<{$list[$i]['file']['count']}>"; }

        //echo " " . $list[$i][icon_new];
        echo " " . $list[$i][icon_file];
        echo " " . $list[$i][icon_link];
        echo " " . $list[$i][icon_hot];
        echo " " . $list[$i][icon_secret];
        echo $nobr_end;
        ?></td>
</tr>
<tr align=right bgcolor=<?php echo $title_bg?>> 
    <td></td>
    <?php if ($is_checkbox) { ?><td></td><?php } ?>
    <td colspan=<?php echo $colspan_minus2?> style="padding-right:5px; padding-bottom:5px; color:#7A8FDB"><?php echo _t('글쓴이'); ?> : <span style='display:inline; color:#333333'><?php echo $list[$i][name]?></span>
    <?php echo _t('날짜'); ?> : <span style='color:#333333;'><?php echo $list[$i][datetime2]?></span>
    <?php echo _t('조회수'); ?> : <span style='color:#333333;'><?php echo $list[$i][wr_hit]?></span>
    <?php /*?><span style='color:#333333;'><?php echo $list[$i][last2]?></span><?php */?>
    <?php if ($is_good) { ?><?php echo _t('추천'); ?> : <span style='color:#333333;'><?php echo $list[$i][wr_good]?></span><?php } ?>
    <?php if ($is_nogood) { ?><?php echo _t('비추천'); ?> : <span style='color:#333333;'><?php echo $list[$i][wr_nogood]?></span><?php } ?>
    </td>
</tr>
<tr><td colspan=<?php echo $colspan?> style="padding:15px; padding-top:15px"><a href="<?php echo $list[$i]['href']?>"><?php echo $list[$i]['content']?></a>
<?php if($image_ok) { ?>
<br>
<br>
<span id="writeContents" class="ct lh">
<?php
	if($num_of_images == 'all') $num_of_images = count($list[$i][file]);
        for ($j=0; $j<$num_of_images; $j++) {
            if ($list[$i][file][$j][file]) 
                echo "<a href='{$list[$i][href]}'><img src='$data_url/" . $list[$i][file][$j][file] . "' name='target_resize_image[]' border=0></a><br>";
        }
?>
</span>
<?php } /// image_ok ?>
</td></tr>
<tr><td colspan=<?php echo $colspan?> height=1 bgcolor=#E7E7E7></td></tr>
<?php }?>

<?php if (count($list) == 0) { echo "<tr><td colspan='$colspan' height=100 align=center>"._t("게시물이 없습니다.")."</td></tr>"; } ?>
<tr><td colspan=<?php echo $colspan?> bgcolor=<?php echo $border_bottom_bg?> height=1></td></tr>
</table>
</form>

<!-- 페이지 -->
<table width="100%" cellspacing="0" cellpadding="0">
<tr> 
    <td width="100%" align="center" height=0 valign=bottom>
        <?php if ($prev_part_href) { echo "<a href='$prev_part_href'><img src='$board_skin_url/img/btn_search_prev.gif' border=0 align=absmiddle title='"._t("이전검색")."'></a>"; } ?>
        <?php
        // 기본으로 넘어오는 페이지를 아래와 같이 변환하여 이미지로도 출력할 수 있습니다.
        //echo $write_pages;
        $write_pages = str_replace("처음", "<img src='$board_skin_url/img/page_begin.gif' border='0' align='absmiddle' title='처음'>", $write_pages);
        $write_pages = str_replace("이전", "<img src='$board_skin_url/img/page_prev.gif' border='0' align='absmiddle' title='이전'>", $write_pages);
        $write_pages = str_replace("다음", "<img src='$board_skin_url/img/page_next.gif' border='0' align='absmiddle' title='다음'>", $write_pages);
        $write_pages = str_replace("맨끝", "<img src='$board_skin_url/img/page_end.gif' border='0' align='absmiddle' title='맨끝'>", $write_pages);
        $write_pages = preg_replace("/<span>([0-9]*)<\/span>/", "<b><font style=\"font-family:돋움; font-size:9pt; color:#797979\">$1</font></b>", $write_pages);
        $write_pages = preg_replace("/<b>([0-9]*)<\/b>/", "<b><font style=\"font-family:돋움; font-size:9pt; color:orange;\">$1</font></b>", $write_pages);
        ?>
        <?php echo $write_pages?>
        <?php if ($next_part_href) { echo "<a href='$next_part_href'><img src='$board_skin_url/img/btn_search_next.gif' border=0 align=absmiddle title='"._t("다음검색")."'></a>"; } ?>
    </td>
</tr>
</table>

<!-- 링크 버튼, 검색 -->
<form name=fsearch method=get style="margin:0px;">
<input type=hidden name=bo_table value="<?php echo $bo_table?>">
<input type=hidden name=sca      value="<?php echo $sca?>">
<table width=100% cellpadding=0 cellspacing=0>
<tr> 
    <td width="50%" height="40">
        <?php if ($list_href) { ?><a href="<?php echo $list_href?>"><img src="<?php echo $board_skin_url?>/img/btn_list.gif" border="0"></a><?php } ?>
        <?php if ($is_checkbox) { ?>
            <a href="javascript:select_delete();"><img src="<?php echo $board_skin_url?>/img/btn_select_delete.gif" border="0"></a>
            <a href="javascript:select_copy('copy');"><img src="<?php echo $board_skin_url?>/img/btn_select_copy.gif" border="0"></a>
            <a href="javascript:select_copy('move');"><img src="<?php echo $board_skin_url?>/img/btn_select_move.gif" border="0"></a>
        <?php } ?>
	&nbsp;
        <?php if ($write_href) { ?><a href="<?php echo $write_href?>"><img src="<?php echo $board_skin_url?>/img/btn_write.gif" border="0"></a><?php } ?>
    </td>
    <td width="50%" align="right">
        <select name=sfl>
            <option value='wr_subject'><?php echo _t('제목'); ?></option>
            <option value='wr_content'><?php echo _t('내용'); ?></option>
            <option value='wr_subject||wr_content'><?php echo _t('제목+내용'); ?></option>
            <option value='mb_id,1'><?php echo _t('회원아이디'); ?></option>
            <option value='mb_id,0'><?php echo _t('회원아이디(코)'); ?></option>
            <option value='wr_name,1'><?php echo _t('이름'); ?></option>
            <option value='wr_name,0'><?php echo _t('이름(코)'); ?></option>
        </select><input name=stx maxlength=20 size=10 itemname="<?php echo _t('검색어'); ?>" required value='<?php echo $stx?>'><select name=sop>
            <option value=and>and</option>
            <option value=or>or</option>
        </select>
        <input type=image src="<?php echo $board_skin_url?>/img/btn_search.gif" align=absmiddle style="border:0"></td>
</tr>
</table>
</form>

</td></tr></table>

<script language="JavaScript">
if ('<?php echo $sca?>') document.fcategory.sca.value = '<?php echo $sca?>';
if ('<?php echo $stx?>') {
    document.fsearch.sfl.value = '<?php echo $sfl?>';
    document.fsearch.sop.value = '<?php echo $sop?>';
}
</script>

<script language="JavaScript" src="<?php echo "$g5[legacy_url]/js/board.js"?>"></script>
<script language="JavaScript">
window.onload=function() {
    resizeBoardImage(<?php echo (int)$board[bo_image_width]?>);
    drawFont();
}
</script>

<?php if ($is_checkbox) { ?>
<script language="JavaScript">
function all_checked(sw) {
    var f = document.fboardlist;

    for (var i=0; i<f.length; i++) {
        if (f.elements[i].name == "chk_wr_id[]")
            f.elements[i].checked = sw;
    }
}

function check_confirm(str) {
    var f = document.fboardlist;
    var chk_count = 0;

    for (var i=0; i<f.length; i++) {
        if (f.elements[i].name == "chk_wr_id[]" && f.elements[i].checked)
            chk_count++;
    }

    if (!chk_count) {
        alert(str + "<?php echo _t('할 게시물을 하나 이상 선택하세요.'); ?>");
        return false;
    }
    return true;
}

// 선택한 게시물 삭제
function select_delete() {
    var f = document.fboardlist;

    str = "삭제";
    if (!check_confirm(str))
        return;

    ///if (!confirm("선택한 게시물을 정말 "+str+" 하시겠습니까?\n\n한번 "+str+"한 자료는 복구할 수 없습니다"))
    if (!confirm("<?php echo _t('선택한 게시물을 정말 삭제 하시겠습니까?'); ?>\n\n<?php echo _t('한번 삭제한 자료는 복구할 수 없습니다'); ?>"))
        return;

    f.action = "./delete_all.php";
    f.submit();
}

// 선택한 게시물 복사 및 이동
function select_copy(sw) {
    var f = document.fboardlist;

    if (sw == "copy")
        str = "<?php echo _t('복사'); ?>";
    else
        str = "<?php echo _t('이동'); ?>";
                       
    if (!check_confirm(str))
        return;

    var sub_win = window.open("", "move", "left=50, top=50, width=500, height=550, scrollbars=1");

    f.sw.value = sw;
    f.target = "move";
    f.action = "./move.php";
    f.submit();
}
</script>
<?php } ?>

<script language="JavaScript">
// 이미지 등비율 리사이징
$(window).load(function() {
    view_image_resize();
});

var now = new Date();
var timeout = false;
var millisec = 200;
var tid;

$(window).resize(function() {
    now = new Date();
    if (timeout === false) {
        timeout = true;

        if(tid != null)
            clearTimeout(tid);

        tid = setTimeout(resize_check, millisec);
    }
});

function resize_check() {
    if (new Date() - now < millisec) {
        if(tid != null)
            clearTimeout(tid);

        tid = setTimeout(resize_check, millisec);
    } else {
        timeout = false;
        view_image_resize();
    }
}

function view_image_resize()
{
    var $img = $("#bo_list img");
    var img_wrap = $("#bo_list").width();
    ///var win_width = $(window).width() - 35;
    var win_width = $(window).width() - 60;
    var res_width = 0;

    if(img_wrap < win_width)
        res_width = img_wrap;
    else
        res_width = win_width;

    $img.each(function() {
        var img_width = $(this).width();
        var img_height = $(this).height();
        var this_width = $(this).data("width");
        var this_height = $(this).data("height");

        if(this_width == undefined) {
            $(this).data("width", img_width); // 원래 이미지 사이즈
            $(this).data("height", img_height);
            this_width = img_width;
            this_height = img_height;
        }

        if(this_width > res_width) {
            $(this).width(res_width);
            var res_height = Math.round(res_width * $(this).data("height") / $(this).data("width"));
            $(this).height(res_height);
        } else {
            $(this).width(this_width);
            $(this).height(this_height);
        }
    });
}
</script>
<!-- 게시판 목록 끝 -->
