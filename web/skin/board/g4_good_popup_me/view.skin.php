<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가 

$title_bg = "#F8F8F9";
/// $border_bg = "#B0ADF5";
$border_bg = "#E5E5E5";

$view_content_bg = "#F8F8F9";
/// $view_border_bg = "#BBBBBB";
$view_border_bg = "#E5E5E5";
?>

<!-- 게시글 보기 시작 -->
<table id="bo_view" width="<?php echo $width?>" align="center" cellpadding="0" cellspacing="0"><tr><td>

<!-- 링크 버튼 -->
<?php 
ob_start(); 
?>
<table width='100%' cellpadding=0 cellspacing=0 style="margin-bottom:5px">
<tr height=35>
    <td width=75%>
        <?php if ($copy_href) { echo "<a href=\"$copy_href\"><img src='$board_skin_url/img/btn_copy.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($move_href) { echo "<a href=\"$move_href\"><img src='$board_skin_url/img/btn_move.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($search_href) { echo "<a href=\"$search_href\"><img src='$board_skin_url/img/btn_list_search.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php echo "<a href=\"$list_href\"><img src='$board_skin_url/img/btn_list.gif' border='0' align='absmiddle'></a> "; ?>

        <?php if ($update_href) { echo "<a href=\"$update_href\"><img src='$board_skin_url/img/btn_modify.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($delete_href) { echo "<a href=\"$delete_href\"><img src='$board_skin_url/img/btn_delete.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($reply_href) { echo "<a href=\"$reply_href\"><img src='$board_skin_url/img/btn_reply.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($write_href) { echo "<a href=\"$write_href\"><img src='$board_skin_url/img/btn_write.gif' border='0' align='absmiddle'></a> "; } ?>

	&nbsp;
        <?php if ($good_href) { echo "<a href=\"$good_href\" target='hiddenframe'><img src='$board_skin_url/img/btn_good.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($nogood_href) { echo "<a href=\"$nogood_href\" target='hiddenframe'><img src='$board_skin_url/img/btn_nogood.gif' border='0' align='absmiddle'></a> "; } ?>
        <?php if ($scrap_href) { echo "<a href=\"javascript:;\" onclick=\"win_scrap('$scrap_href');\"><img src='$board_skin_url/img/btn_scrap.gif' border='0' align='absmiddle'></a> "; } ?>
    </td>
    <td width=25% align=right>
        <?php if ($prev_href) { echo "<a href=\"$prev_href\" title=\"$prev_wr_subject\"><img src='$board_skin_url/img/btn_prev.gif' border='0' align='absmiddle'></a>&nbsp;"; } ?>
        <?php if ($next_href) { echo "<a href=\"$next_href\" title=\"$next_wr_subject\"><img src='$board_skin_url/img/btn_next.gif' border='0' align='absmiddle'></a>&nbsp;"; } ?>
    </td>
</tr>
</table>
<?php
$link_buttons = ob_get_contents();
ob_end_flush();
?>

<!-- 제목, 글쓴이, 날짜, 조회, 추천, 비추천 -->
<table width="100%" cellspacing="0" cellpadding="0">
<tr><td height=2 bgcolor=<?php echo $border_bg?>></td></tr> 
<tr><td height=30 bgcolor=<?php echo $title_bg?> style="padding:5px 0 5px 0;">
    <table width=100% cellpadding=0 cellspacing=0>
    <tr>
    	<td style='word-break:break-all;'>&nbsp;&nbsp;<strong><span id="writeSubject"><?php if ($is_category) { echo ($category_name ? "[$view[ca_name]] " : ""); } ?><?php echo cut_hangul_last(get_text($view[wr_subject]))?></span></strong>
        <?php if($view[wr_1] == "1") { ?>
        &nbsp;&nbsp;<font color=ff6600>[<?php echo _t('팝업'); ?>]</font>
           <?php if($view[wr_2] == "0") { ?><font color=ff6600>[<?php echo _t('이미지만'); ?>]</font>
           <?php } else if($view[wr_2] == "1") { ?><font color=ff6600>[<?php echo _t('제목+이미지'); ?>]</font>
           <?php } else if($view[wr_2] == "2") { ?><font color=ff6600>[<?php echo _t('제목+텍스트'); ?>]</font>
           <?php } else if($view[wr_2] == "3") { ?><font color=ff6600>[<?php echo _t('제목+이미지+텍스트'); ?>]</font>
           <?php } ?>
        <?php } ?>
        </td>
    	<td width=50><a href="javascript:scaleFont(+1);"><img src='<?php echo $board_skin_url?>/img/icon_zoomin.gif' border=0 title='글자 확대'></a> 
            <a href="javascript:scaleFont(-1);"><img src='<?php echo $board_skin_url?>/img/icon_zoomout.gif' border=0 title='글자 축소'></a></td>
    </tr>
    </table></td></tr>
<tr><td height=30>&nbsp;&nbsp;<font color=#7A8FDB><?php echo _t('글쓴이'); ?></font> : <?php echo $view[name]?><?php if ($is_ip_view) { echo "&nbsp;($ip)"; } ?>&nbsp;&nbsp;&nbsp;&nbsp;
    <font color=#7A8FDB><?php echo _t('날짜'); ?></font> : <?php echo substr($view[wr_datetime],2,14)?>&nbsp;&nbsp;&nbsp;&nbsp;
    <font color=#7A8FDB><?php echo _t('조회'); ?></font> : <?php echo $view[wr_hit]?>&nbsp;&nbsp;&nbsp;&nbsp;
    <?php if ($is_good) { ?><font color=#7A8FDB><?php echo _t('추천'); ?></font> : <?php echo $view[wr_good]?>&nbsp;&nbsp;&nbsp;&nbsp;<?php }?>
    <?php if ($is_nogood) { ?><font color=#7A8FDB><?php echo _t('비추천'); ?></font> : <?php echo $view[wr_nogood]?>&nbsp;&nbsp;&nbsp;&nbsp;<?php }?>
    <?php if ($trackback_url) { ?><a href="javascript:trackback_send_server('<?php echo $trackback_url?>');" style="letter-spacing:0;" title='<?php echo _t('주소 복사'); ?>'><?php echo _t('트랙백 주소'); ?></a><?php }?>
    </td></tr>
<tr><td height=1 bgcolor=#E7E7E7></td></tr>

<?php
// 가변 파일
$cnt = 0;
for ($i=0; $i<count($view[file]); $i++) {
    if ($view[file][$i][source] && !$view[file][$i][view]) {
        $cnt++;
        //echo "<tr><td height=22>&nbsp;&nbsp;<img src='{$board_skin_url}/img/icon_file.gif' align=absmiddle> <a href='{$view[file][$i][href]}' title='{$view[file][$i][content]}'><strong>{$view[file][$i][source]}</strong> ({$view[file][$i][size]}), Down : {$view[file][$i][download]}, {$view[file][$i][datetime]}</a></td></tr>";
        echo "<tr><td height=22>&nbsp;&nbsp;<img src='{$board_skin_url}/img/icon_file.gif' align=absmiddle> <a href=\"javascript:file_download('{$view[file][$i][href]}', '{$view[file][$i][source]}');\" title='{$view[file][$i][content]}'><strong>{$view[file][$i][source]}</strong> ({$view[file][$i][size]}), Down : {$view[file][$i][download]}, {$view[file][$i][datetime]}</a></td></tr>";
    }
}

// 링크
$cnt = 0;
for ($i=1; $i<=$g5[link_count]; $i++) {
    if ($view[link][$i]) {
        $cnt++;
        $link = cut_str($view[link][$i], 70);
        echo "<tr><td height=22>&nbsp;&nbsp;<img src='{$board_skin_url}/img/icon_link.gif' align=absmiddle> <a href='{$view[link_href][$i]}' target=_blank><strong>{$link}</strong> ({$view[link_hit][$i]})</a></td></tr>";
    }
}
?>

<tr><td height=1 bgcolor=#E7E7E7></td></tr>
<tr> 
    <td height="150" 
        style='word-break:break-all;padding:5px;border:1px solid <?php echo $view_border_bg?>;background:<?php echo $view_content_bg?>;'>
        <span id="writeContents" class="ct lh">
        <?php 
        // 파일 출력
        for ($i=0; $i<=count($view[file]); $i++) {
            if ($view[file][$i][view]) 
                echo $view[file][$i][view] . "<p></p>";
        }
        ?>

        <!-- 내용 출력 -->
        <?php echo $view[content];?></span>
        
        <?php //echo $view[rich_content]; // {이미지:0} 과 같은 코드를 사용할 경우?>
        <!-- 테러 태그 방지용 --></xml></xmp><a href=""></a><a href=''></a>
        
        <?php if ($is_signature) { echo "<br>$signature<br><br>"; } // 서명 출력 ?></td>
</tr>
</table><br>

<?php
// 코멘트 입출력
include_once("./view_comment.php");
?>

<div style="height:5px"> </div>
<?php echo $link_buttons?>

</td></tr></table><br>

<script language="JavaScript">
function file_download(link, file) {
    <?php if ($board[bo_download_point] < 0) { ?>if (confirm("'"+file+"' <?php echo _t('파일을 다운로드 하시면 포인트가 차감'); ?>(<?php echo number_format($board[bo_download_point])?><?php echo _t('점'); ?>)<?php echo _t('됩니다.'); ?>\n\n<?php echo _t('포인트는 게시물당 한번만 차감되며 다음에 다시 다운로드 하셔도 중복하여 차감하지 않습니다.'); ?>\n\n<?php echo _t('그래도 다운로드 하시겠습니까?'); ?>"))<?php }?>
    document.location.href=link;
}
</script>

<script language="JavaScript" src="<?php echo "$g5[legacy_url]/js/board.js"?>"></script>
<script language="JavaScript">
window.onload=function() {
    resizeBoardImage(<?php echo (int)$board[bo_image_width]?>);
    drawFont();
}
</script>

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
    var $img = $("#bo_view img");
    var img_wrap = $("#bo_view").width();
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
<!-- 게시글 보기 끝 -->
<!-- 새창 대신 사용하는 iframe -->
<iframe width=0 height=0 name='hiddenframe' style='display:none;'></iframe>
