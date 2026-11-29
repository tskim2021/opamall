<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가 
?>
<div style="height:12px; line-height:1px; font-size:1px;">&nbsp;</div>

<!-- 게시글 보기 시작 -->
<table id="bo_view" width="<?php echo $width?>" align="center" cellpadding="0" cellspacing="0"><tr><td>


<div style="clear:both; height:30px;">
    <div style="float:left; margin-top:6px;">
    <img src="<?php echo $board_skin_url?>/img/icon_date.gif" align=absmiddle border='0'>
    <span style="color:#888888;"><?php echo _t('작성일'); ?> : <?php echo date("y-m-d H:i", strtotime($view[wr_datetime]))?></span>
    </div>

    <!-- 링크 버튼 -->
    <div style="float:right;">
    <?php 
    ob_start(); 
    ?>
    <?php if ($copy_href) { echo "<a href=\"$copy_href\"><img src='$board_skin_url/img/btn_copy.gif' border='0' align='absmiddle'></a> "; } ?>
    <?php if ($move_href) { echo "<a href=\"$move_href\"><img src='$board_skin_url/img/btn_move.gif' border='0' align='absmiddle'></a> "; } ?>

    <?php if ($search_href) { echo "<a href=\"$search_href\"><img src='$board_skin_url/img/btn_list_search.gif' border='0' align='absmiddle'></a> "; } ?>
    <?php echo "<a href=\"$list_href\"><img src='$board_skin_url/img/btn_list.gif' border='0' align='absmiddle'></a> "; ?>
    <?php if ($update_href) { echo "<a href=\"$update_href\"><img src='$board_skin_url/img/btn_modify.gif' border='0' align='absmiddle'></a> "; } ?>
    <?php if ($delete_href) { echo "<a href=\"$delete_href\"><img src='$board_skin_url/img/btn_delete.gif' border='0' align='absmiddle'></a> "; } ?>
    <?php if ($reply_href) { echo "<a href=\"$reply_href\"><img src='$board_skin_url/img/btn_reply.gif' border='0' align='absmiddle'></a> "; } ?>
    <?php if ($write_href) { echo "<a href=\"$write_href\"><img src='$board_skin_url/img/btn_write.gif' border='0' align='absmiddle'></a> "; } ?>
    <?php
    $link_buttons = ob_get_contents();
    ob_end_flush();
    ?>
    </div>
</div>

<div style="border:1px solid #ddd; clear:both; height:34px; background:url(<?php echo $board_skin_url?>/img/title_bg.gif) repeat-x;">
    <table border=0 cellpadding=0 cellspacing=0 width=100%>
    <tr>
        <td style="padding:8px 0 0 10px;">
            <div style="color:#505050; font-size:13px; font-weight:bold; word-break:break-all;">
            <?php if ($is_category) { echo ($category_name ? "[$view[ca_name]] " : ""); } ?>
            <?php echo cut_hangul_last(get_text($view[wr_subject]))?>
            </div>
        </td>
        <td align="right" style="padding:6px 6px 0 0;" width=120>
            <?php if ($scrap_href) { echo "<a href=\"javascript:;\" onclick=\"win_scrap('$scrap_href');\"><img src='$board_skin_url/img/btn_scrap.gif' border='0' align='absmiddle'></a> "; } ?>
            <?php if ($trackback_url) { ?><a href="javascript:trackback_send_server('<?php echo $trackback_url?>');" style="letter-spacing:0;" title='<?php echo _t('주소 복사'); ?>'><img src="<?php echo $board_skin_url?>/img/btn_trackback.gif" border='0' align="absmiddle"></a><?php }?>
        </td>
    </tr>
    </table>
</div>
<div style="height:3px; background:url(<?php echo $board_skin_url?>/img/title_shadow.gif) repeat-x; line-height:1px; font-size:1px;"></div>


<table border=0 cellpadding=0 cellspacing=0 width=<?php echo $width?>>
<tr>
    <td height=30 background="<?php echo $board_skin_url?>/img/view_dot.gif" style="color:#888;">
        <div style="float:left;">
        &nbsp;<?php echo _t('글쓴이'); ?> : 
        <?php echo $view[name]?><?php if ($is_ip_view) { echo "&nbsp;($ip)"; } ?>
        </div>
        <div style="float:right;">
        <img src="<?php echo $board_skin_url?>/img/icon_view.gif" border='0' align=absmiddle> <?php echo _t('조회'); ?> : <?php echo number_format($view[wr_hit])?>
        <?php if ($is_good) { ?>&nbsp;<img src="<?php echo $board_skin_url?>/img/icon_good.gif" border='0' align=absmiddle> <?php echo _t('추천'); ?> : <?php echo number_format($view[wr_good])?><?php } ?>
        <?php if ($is_nogood) { ?>&nbsp;<img src="<?php echo $board_skin_url?>/img/icon_nogood.gif" border='0' align=absmiddle> <?php echo _t('비추천'); ?> : <?php echo number_format($view[wr_nogood])?><?php } ?>
        &nbsp;
        </div>
    </td>
</tr>

<?php
// 가변 파일
$cnt = 0;
for ($i=0; $i<count($view[file]); $i++) {
    if ($view[file][$i][source] && !$view[file][$i][view]) {
        $cnt++;
        echo "<tr><td height=30 background=\"$board_skin_url/img/view_dot.gif\">";
        echo "&nbsp;&nbsp;<img src='{$board_skin_url}/img/icon_file.gif' align=absmiddle border='0'>";
        echo "<a href=\"javascript:file_download('{$view[file][$i][href]}', '".urlencode($view[file][$i][source])."');\" title='{$view[file][$i][content]}'>";
        echo "&nbsp;<span style=\"color:#888;\">{$view[file][$i][source]} ({$view[file][$i][size]})</span>";
        echo "&nbsp;<span style=\"color:#ff6600; font-size:11px;\">[{$view[file][$i][download]}]</span>";
        echo "&nbsp;<span style=\"color:#d3d3d3; font-size:11px;\">DATE : {$view[file][$i][datetime]}</span>";
        echo "</a></td></tr>";
    }
}

// 링크
$cnt = 0;
for ($i=1; $i<=$g5[link_count]; $i++) {
    if ($view[link][$i]) {
        $cnt++;
        $link = cut_str($view[link][$i], 70);
        echo "<tr><td height=30 background=\"$board_skin_url/img/view_dot.gif\">";
        echo "&nbsp;&nbsp;<img src='{$board_skin_url}/img/icon_link.gif' align=absmiddle border='0'>";
        echo "<a href='{$view[link_href][$i]}' target=_blank>";
        echo "&nbsp;<span style=\"color:#888;\">{$link}</span>";
        echo "&nbsp;<span style=\"color:#ff6600; font-size:11px;\">[{$view[link_hit][$i]}]</span>";
        echo "</a></td></tr>";
    }
}
?>
<tr> 
    <td height="150" style="word-break:break-all; padding:10px;">
        <?php 
        // 파일 출력
        for ($i=0; $i<=count($view[file]); $i++) {
            if ($view[file][$i][view]) 
                echo $view[file][$i][view] . "<p>";
        }
        ?>

        <!-- 내용 출력 -->
        <span id="writeContents"><?php echo $view[content];?></span>
        
        <?php //echo $view[rich_content]; // {이미지:0} 과 같은 코드를 사용할 경우?>
        <!-- 테러 태그 방지용 --></xml></xmp><a href=""></a><a href=''></a>

        <?php if ($nogood_href) {?>
        <div style="width:72px; height:55px; background:url(<?php echo $board_skin_url?>/img/good_bg.gif) no-repeat; text-align:center; float:right;">
        <div style="color:#888; margin:7px 0 5px 0;"><?php echo _t('비추천'); ?> : <?php echo number_format($view[wr_nogood])?></div>
        <div><a href="<?php echo $nogood_href?>" target="hiddenframe"><img src="<?php echo $board_skin_url?>/img/icon_nogood.gif" border='0' align="absmiddle"></a></div>
        </div>
        <?php } ?>

        <?php if ($good_href) {?>
        <div style="width:72px; height:55px; background:url(<?php echo $board_skin_url?>/img/good_bg.gif) no-repeat; text-align:center; float:right;">
        <div style="color:#888; margin:7px 0 5px 0;"><span style='color:crimson;'><?php echo _t('추천'); ?> : <?php echo number_format($view[wr_good])?></span></div>
        <div><a href="<?php echo $good_href?>" target="hiddenframe"><img src="<?php echo $board_skin_url?>/img/icon_good.gif" border='0' align="absmiddle"></a></div>
        </div>
        <?php } ?>

</td>
</tr>
<?php if ($is_signature) { echo "<tr><td align='center' style='border-bottom:1px solid #E7E7E7; padding:5px 0;'>$signature</td></tr>"; } // 서명 출력 ?>
</table>
<br>

<?php
// 코멘트 입출력
include_once("./view_comment.php");
?>

<div style="height:1px; line-height:1px; font-size:1px; background-color:#ddd; clear:both;">&nbsp;</div>

<div style="clear:both; height:43px;">
    <div style="float:left; margin-top:10px;">
    <?php if ($prev_href) { echo "<a href=\"$prev_href\" title=\"$prev_wr_subject\"><img src='$board_skin_url/img/btn_prev.gif' border='0' align='absmiddle'></a>&nbsp;"; } ?>
    <?php if ($next_href) { echo "<a href=\"$next_href\" title=\"$next_wr_subject\"><img src='$board_skin_url/img/btn_next.gif' border='0' align='absmiddle'></a>&nbsp;"; } ?>
    </div>

    <!-- 링크 버튼 -->
    <div style="float:right; margin-top:10px;">
    <?php echo $link_buttons?>
    </div>
</div>

<div style="height:2px; line-height:1px; font-size:1px; background-color:#dedede; clear:both;">&nbsp;</div>

</td></tr></table><br>

<script type="text/javascript">
function file_download(link, file) {
    <?php if ($board[bo_download_point] < 0) { ?>if (confirm("'"+decodeURIComponent(file)+"' <?php echo _t('파일을 다운로드 하시면 포인트가 차감'); ?>(<?php echo number_format($board[bo_download_point])?><?php echo _t('점'); ?>)<?php echo _t('됩니다.'); ?>\n\n<?php echo _t('포인트는 게시물당 한번만 차감되며 다음에 다시 다운로드 하셔도 중복하여 차감하지 않습니다.'); ?>\n\n<?php echo _t('그래도 다운로드 하시겠습니까?'); ?>"))<?php }?>
    document.location.href=link;
}
</script>

<script type="text/javascript" src="<?php echo "$g5[legacy_url]/js/board.js"?>"></script>
<script type="text/javascript">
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
