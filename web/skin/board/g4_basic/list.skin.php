<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가 

// 선택옵션으로 인해 셀합치기가 가변적으로 변함
$colspan = 5;

//if ($is_category) $colspan++;
if ($is_checkbox) $colspan++;
if ($is_good) $colspan++;
if ($is_nogood) $colspan++;

// 제목이 두줄로 표시되는 경우 이 코드를 사용해 보세요.
// <nobr style='display:block; overflow:hidden; width:000px;'>제목</nobr>
?>

<style>
.board_top { clear:both; }

.board_list { clear:both; width:100%; table-layout:fixed; margin:5px 0 0 0; }
.board_list th { font-weight:bold; font-size:12px; } 
.board_list th { background:url(<?php echo $board_skin_url?>/img/title_bg.gif) repeat-x; } 
.board_list th { white-space:nowrap; height:34px; overflow:hidden; text-align:center; } 
.board_list th { border-top:1px solid #ddd; border-bottom:1px solid #ddd; } 

.board_list tr.bg0 { background-color:#fafafa; } 
.board_list tr.bg1 { background-color:#ffffff; } 

.board_list td { padding:.5em; }
.board_list td { border-bottom:1px solid #ddd; } 
.board_list td.num { color:#999999; text-align:center; }
.board_list td.checkbox { text-align:center; }
.board_list td.subject { overflow:hidden; }
.board_list td.name { padding:0 0 0 10px; }
.board_list td.datetime { font:normal 11px tahoma; color:#BABABA; text-align:center; }
.board_list td.hit { font:normal 11px tahoma; color:#BABABA; text-align:center; }
.board_list td.good { font:normal 11px tahoma; color:#BABABA; text-align:center; }
.board_list td.nogood { font:normal 11px tahoma; color:#BABABA; text-align:center; }

.board_list .notice { font-weight:normal; }
.board_list .current { font:bold 11px tahoma; color:#E15916; }
.board_list .comment { font-family:Tahoma; font-size:10px; color:#EE5A00; }

.board_button { clear:both; margin:10px 0 0 0; }

.board_page { clear:both; text-align:center; margin:3px 0 0 0; }
.board_page a:link { color:#777; }

.board_search { text-align:center; margin:10px 0 0 0; }
.board_search .stx { height:21px; border:1px solid #9A9A9A; border-right:1px solid #D8D8D8; border-bottom:1px solid #D8D8D8; }
</style>

<!-- 게시판 목록 시작 -->
<table id="bo_list" width="<?php echo $width?>" align="center" cellpadding="0" cellspacing="0"><tr><td>

    <!-- 분류 셀렉트 박스, 게시물 몇건, 관리자화면 링크 -->
    <div class="board_top">
        <div style="float:left;">
            <form name="fcategory" method="get" style="margin:0px;">
            <?php if ($is_category) { ?>
            <select name=sca onchange="location='<?php echo $category_location?>'+<?php echo strtolower($g5[charset])=='utf-8' ? "encodeURIComponent(this.value)" : "this.value"?>;">
            <option value=''><?php echo _t('전체'); ?></option>
            <?php echo $category_option?>
            </select>
            <?php } ?>
            </form>
        </div>
        <div style="float:right;">
            <img src="<?php echo $board_skin_url?>/img/icon_total.gif" align="absmiddle" border='0'>
            <span style="color:#888888; font-weight:bold;"><?php echo _t('Total'); ?> <?php echo number_format($total_count)?></span>
            <?php if ($rss_href) { ?><a href='<?php echo $rss_href?>'><img src='<?php echo $board_skin_url?>/img/btn_rss.gif' border='0' align="absmiddle"></a><?php }?>
            <?php if ($admin_href) { ?><a href="<?php echo $admin_href?>"><img src="<?php echo $board_skin_url?>/img/btn_admin.gif" border='0' title="<?php echo _t('관리자'); ?>" align="absmiddle"></a><?php }?>
        </div>
    </div>

    <!-- 제목 -->
    <form name="fboardlist" method="post">
    <input type='hidden' name='bo_table' value='<?php echo $bo_table?>'>
    <input type='hidden' name='sfl'  value='<?php echo $sfl?>'>
    <input type='hidden' name='stx'  value='<?php echo $stx?>'>
    <input type='hidden' name='spt'  value='<?php echo $spt?>'>
    <input type="hidden" name="sst" value="<?php echo $sst ?>">
    <input type="hidden" name="sod" value="<?php echo $sod ?>">
    <input type='hidden' name='page' value='<?php echo $page?>'>
    <input type='hidden' name='sw'   value=''>

    <table cellspacing="0" cellpadding="0" class="board_list">
    <col width="50" />
    <?php if ($is_checkbox) { ?><col width="40" /><?php } ?>
    <col />
    <col width="110" />
    <col width="40" />
    <col width="50" />
    <?php if ($is_good) { ?><col width="40" /><?php } ?>
    <?php if ($is_nogood) { ?><col width="40" /><?php } ?>
    <tr>
        <th><?php echo _t('번호'); ?></th>
        <?php if ($is_checkbox) { ?><th><input onclick="if (this.checked) all_checked(true); else all_checked(false);" type="checkbox"></th><?php }?>
        <th><?php echo _t('제목'); ?></th>
        <th><?php echo _t('글쓴이'); ?></th>
        <th><?php echo subject_sort_link('wr_datetime', $qstr2, 1)?><?php echo _t('날짜'); ?></a></th>
        <th><?php echo subject_sort_link('wr_hit', $qstr2, 1)?><?php echo _t('조회'); ?></a></th>
        <?php if ($is_good) { ?><th><?php echo subject_sort_link('wr_good', $qstr2, 1)?><?php echo _t('추천'); ?></a></th><?php }?>
        <?php if ($is_nogood) { ?><th><?php echo subject_sort_link('wr_nogood', $qstr2, 1)?><?php echo _t('비추천'); ?></a></th><?php }?>
    </tr>

    <?php 
    for ($i=0; $i<count($list); $i++) { 
        $bg = $i%2 ? 0 : 1;
    ?>

    <tr class="bg<?php echo $bg?>"> 
        <td class="num">
            <?php 
            if ($list[$i][is_notice]) // 공지사항 
                echo "<b>"._t("공지")."</b>";
            else if ($wr_id == $list[$i][wr_id]) // 현재위치
                echo "<span class='current'>{$list[$i][num]}</span>";
            else
                echo $list[$i][num];
            ?>
        </td>
        <?php if ($is_checkbox) { ?><td class="checkbox"><input type=checkbox name=chk_wr_id[] value="<?php echo $list[$i][wr_id]?>"></td><?php } ?>
        <td class="subject">
            <?php 
            echo $nobr_begin;
            ///echo $list[$i][reply];
            ///echo $list[$i][icon_reply];
            echo $list[$i][reply]?$list[$i][reply]:''; /// 통합 조정
            echo $list[$i][icon_reply]?$list[$i][icon_reply]:''; /// 통합 조정
            if ($is_category && $list[$i][ca_name]) { 
                echo "<span class=small><font color=gray>[<a href='{$list[$i][ca_name_href]}'>{$list[$i][ca_name]}</a>]</font></span> ";
            }

            if ($list[$i][is_notice])
                echo "<a href='{$list[$i][href]}'><span class='notice'>{$list[$i][subject]}</span></a>";
            else
                echo "<a href='{$list[$i][href]}'>{$list[$i][subject]}</a>";

            if ($list[$i][comment_cnt]) 
                echo " <a href=\"{$list[$i][comment_href]}\"><span class='comment'>{$list[$i][comment_cnt]}</span></a>";

            // if ($list[$i]['link']['count']) { echo "[{$list[$i]['link']['count']}]"; }
            // if ($list[$i]['file']['count']) { echo "<{$list[$i]['file']['count']}>"; }

            echo " " . $list[$i][icon_new];
            echo " " . $list[$i][icon_file];
            echo " " . $list[$i][icon_link];
            echo " " . $list[$i][icon_hot];
            echo " " . $list[$i][icon_secret];
            echo $nobr_end;
            ?>
        </td>
        <td class="name"><?php echo $list[$i][name]?></td>
        <td class="datetime"><?php echo $list[$i][datetime2]?></td>
        <td class="hit"><?php echo $list[$i][wr_hit]?></td>
        <?php if ($is_good) { ?><td class="good"><?php echo $list[$i][wr_good]?></td><?php } ?>
        <?php if ($is_nogood) { ?><td class="nogood"><?php echo $list[$i][wr_nogood]?></td><?php } ?>
    </tr>
    <?php } // end for ?>

    <?php if (count($list) == 0) { echo "<tr><td colspan='$colspan' height=100 align=center>"._t("게시물이 없습니다.")."</td></tr>"; } ?>

    </table>
    </form>

    <div class="board_button">
        <div style="float:left;">
        <?php if ($list_href) { ?>
        <a href="<?php echo $list_href?>"><img src="<?php echo $board_skin_url?>/img/btn_list.gif" align="absmiddle" border='0'></a>
        <?php } ?>
        <?php if ($is_checkbox) { ?>
        <a href="javascript:select_delete();"><img src="<?php echo $board_skin_url?>/img/btn_select_delete.gif" align="absmiddle" border='0'></a>
        <a href="javascript:select_copy('copy');"><img src="<?php echo $board_skin_url?>/img/btn_select_copy.gif" align="absmiddle" border='0'></a>
        <a href="javascript:select_copy('move');"><img src="<?php echo $board_skin_url?>/img/btn_select_move.gif" align="absmiddle" border='0'></a>
        <?php } ?>
        </div>

        <div style="float:right;">
        <?php if ($write_href) { ?><a href="<?php echo $write_href?>"><img src="<?php echo $board_skin_url?>/img/btn_write.gif" border='0'></a><?php } ?>
        </div>
    </div>

    <!-- 페이지 -->
    <div class="board_page">
        <?php if ($prev_part_href) { echo "<a href='$prev_part_href'><img src='$board_skin_url/img/page_search_prev.gif' border='0' align=absmiddle title='"._t("이전검색")."'></a>"; } ?>
        <?php
        // 기본으로 넘어오는 페이지를 아래와 같이 변환하여 이미지로도 출력할 수 있습니다.
        //echo $write_pages;
        $write_pages = str_replace("처음", "<img src='$board_skin_url/img/page_begin.gif' border='0' align='absmiddle' title='처음'>", $write_pages);
        $write_pages = str_replace("이전", "<img src='$board_skin_url/img/page_prev.gif' border='0' align='absmiddle' title='이전'>", $write_pages);
        $write_pages = str_replace("다음", "<img src='$board_skin_url/img/page_next.gif' border='0' align='absmiddle' title='다음'>", $write_pages);
        $write_pages = str_replace("맨끝", "<img src='$board_skin_url/img/page_end.gif' border='0' align='absmiddle' title='맨끝'>", $write_pages);
        //$write_pages = preg_replace("/<span>([0-9]*)<\/span>/", "$1", $write_pages);
        $write_pages = preg_replace("/<b>([0-9]*)<\/b>/", "<b><span style=\"color:#4D6185; font-size:12px; text-decoration:underline;\">$1</span></b>", $write_pages);
        ?>
        <?php echo $write_pages?>
        <?php if ($next_part_href) { echo "<a href='$next_part_href'><img src='$board_skin_url/img/page_search_next.gif' border='0' align=absmiddle title='"._t("다음검색")."'></a>"; } ?>
    </div>

    <!-- 검색 -->
    <div class="board_search">
        <form name="fsearch" method="get">
        <input type="hidden" name="bo_table" value="<?php echo $bo_table?>">
        <input type="hidden" name="sca"      value="<?php echo $sca?>">
        <select name="sfl">
            <option value="wr_subject"><?php echo _t('제목'); ?></option>
            <option value="wr_content"><?php echo _t('내용'); ?></option>
            <option value="wr_subject||wr_content"><?php echo _t('제목+내용'); ?></option>
            <option value="mb_id,1"><?php echo _t('회원아이디'); ?></option>
            <option value="mb_id,0"><?php echo _t('회원아이디(코)'); ?></option>
            <option value="wr_name,1"><?php echo _t('글쓴이'); ?></option>
            <option value="wr_name,0"><?php echo _t('글쓴이(코)'); ?></option>
        </select>
        <input name="stx" class="stx" maxlength="20" itemname="<?php echo _t('검색어'); ?>" required value='<?php echo stripslashes($stx)?>'>
        <input type="image" src="<?php echo $board_skin_url?>/img/btn_search.gif" align="absmiddle" style="border:0">
        <input type="radio" name="sop" value="and">and
        <input type="radio" name="sop" value="or">or
        </form>
    </div>

</td></tr></table>

<script type="text/javascript">
if ('<?php echo $sca?>') document.fcategory.sca.value = '<?php echo $sca?>';
if ('<?php echo $stx?>') {
    document.fsearch.sfl.value = '<?php echo $sfl?>';

    if ('<?php echo $sop?>' == 'and') 
        document.fsearch.sop[0].checked = true;

    if ('<?php echo $sop?>' == 'or')
        document.fsearch.sop[1].checked = true;
} else {
    document.fsearch.sop[0].checked = true;
}
</script>

<?php if ($is_checkbox) { ?>
<script type="text/javascript">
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
