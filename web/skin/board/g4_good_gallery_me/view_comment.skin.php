<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가
?>

<script language="JavaScript">
// 글자수 제한
var char_min = parseInt(<?php echo $comment_min?>); // 최소
var char_max = parseInt(<?php echo $comment_max?>); // 최대
</script>

<?php if ($cwin==1) { ?><table width=100% cellpadding=10 align=center><tr><td><?php }?>

<!-- 코멘트 리스트 -->
<div id="commentContents">
<?php
for ($i=0; $i<count($list); $i++) {
    $comment_id = $list[$i][wr_id];
?>
<a name="c_<?php echo $comment_id?>"></a>
<table width=100% cellpadding=0 cellspacing=0>
<tr>
    <td><?php for ($k=0; $k<strlen($list[$i][wr_comment_reply]); $k++) echo "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"; ?></td>
    <td width='100%'>
        <table width=100% cellpadding=0 cellspacing=0>
        <tr>
            <!-- 이름, 아이피 -->
            <td><strong><?php echo $list[$i][name]?><?php if ($is_ip_view) { echo "&nbsp;({$list[$i][ip]})"; } ?></strong></td>
            <!-- 링크 버튼, 코멘트 작성시간 -->
            <td align=right>
                <?php if ($list[$i][is_reply]) { echo "<a href=\"javascript:comment_box('{$comment_id}', 'c');\"><img src='$board_skin_url/img/btn_comment_reply.gif' border=0 align=absmiddle></a> "; } ?>
                <?php if ($list[$i][is_edit]) { echo "<a href=\"javascript:comment_box('{$comment_id}', 'cu');\"><img src='$board_skin_url/img/btn_comment_update.gif' border=0 align=absmiddle></a> "; } ?>
                <?php if ($list[$i][is_del])  { echo "<a href=\"javascript:comment_delete('{$list[$i][del_link]}');\"><img src='$board_skin_url/img/btn_comment_delete.gif' border=0 align=absmiddle></a> "; } ?>
                &nbsp;&nbsp;<?php echo $list[$i][datetime]?></td>
        </tr>
        </table>

        <table width=100% cellpadding=0 cellspacing=0 style='border:1px solid #BBBBBB;background:#F8F8F9;'>
        <tr>                            
            <td colspan=2 style='line-height:150%; padding:7px; word-break:break-all;'>
                <!-- 코멘트 출력 -->
                <div><span class="ct lh">
                <?php
                    $str = $list[$i][content];

                    $str = preg_replace("/\[\<a\s.*href\=\"(http|https|ftp|mms)\:\/\/([^[:space:]]+)\.(mp3|wma|wmv|asf|asx|mpg|mpeg)\".*\<\/a\>\]/i", "<script>doc_write(obj_movie('$1://$2.$3'));</script>", $str);
                    $str = preg_replace("/\[\<a\s.*href\=\"(http|https|ftp)\:\/\/([^[:space:]]+)\.(swf)\".*\<\/a\>\]/i", "<script>doc_write(flash_movie('$1://$2.$3'));</script>", $str);
                    $str = preg_replace("/\[\<a\s*href\=\"(http|https|ftp)\:\/\/([^[:space:]]+)\.(gif|png|jpg|jpeg|bmp)\"\s*[^\>]*\>[^\s]*\<\/a\>\]/i", "<img src='$1://$2.$3' id='target_resize_image[]' onclick='image_window(this);'>", $str);

                    echo $str;
                ?>
                </span></div>
                <?php if ($list[$i][trackback]) { echo "<p>".$list[$i][trackback]."</p>"; } ?>
                <span id='edit_<?php echo $comment_id?>' style='display:none;'></span><!-- 수정 -->
                <span id='reply_<?php echo $comment_id?>' style='display:none;'></span><!-- 답변 -->
            </td>
        </tr>
        </table>

        <table width=100% cellpadding=0 cellspacing=0>
        <tr><td colspan=2 height=20></td></tr>
        </table><textarea id='save_comment_<?php echo $comment_id?>' style='display:none;'><?php echo get_text($list[$i][wr_content], 0)?></textarea></td>
</tr>
</table>
<?php } ?>
</div>
<!-- 코멘트 리스트 -->


<?php if ($is_comment_write) { ?>
<!-- 코멘트 입력 -->
<table width=100% cellpadding=3 cellspacing=0 bgcolor=#FFFFFF><tr><td align=right><a href="javascript:comment_box('', 'c');"><span class='small' style='color:#888888;'><?php echo _t('코멘트입력'); ?></span></a></td></tr></table>

<span id=comment_write style='display:none;'>
<form name="fviewcomment" method="post" action="<?php echo $comment_action_url; ?>" onsubmit="return fviewcomment_submit(this);" autocomplete="off" style="margin:0px;">
<input type=hidden name=w           id=w value='c'>
<input type=hidden name=bo_table    value='<?php echo $bo_table?>'>
<input type=hidden name=wr_id       value='<?php echo $wr_id?>'>
<input type=hidden name=comment_id  id='comment_id' value=''>
<input type=hidden name=sca         value='<?php echo $sca?>' >
<input type=hidden name=sfl         value='<?php echo $sfl?>' >
<input type=hidden name=stx         value='<?php echo $stx?>'>
<input type=hidden name=spt         value='<?php echo $spt?>'>
<input type=hidden name=page        value='<?php echo $page?>'>
<input type=hidden name=cwin        value='<?php echo $cwin?>'>
<input type=hidden name=is_legacy   value="1">
<table width=100% cellpadding=3 cellspacing=0 bgcolor=#F8F8F9>
<tr><td colspan=2>

    <?php if (0) { /// ?>
    <?php if ($is_guest) { ?>
        이름 <INPUT type=text maxLength=20 size=15 name="wr_name" itemname="이름" required class=ed>
        패스워드 <INPUT type=password maxLength=20 size=15 name="wr_password" itemname="패스워드" required class=ed>
            <?php if ($is_norobot) { ?>
                <?php echo $norobot_str?>
                <INPUT title="왼쪽의 글자중 빨간글자만 순서대로 입력하세요." type="input" name="wr_key" itemname="자동등록방지" required class=ed>
            <?php }?>
    <?php }?>
    <?php } /// ?>

    <?php if ($is_guest) { ?>
        <?php echo _t('이름'); ?> <INPUT type=text maxLength=20 size=10 name="wr_name" itemname="<?php echo _t('이름'); ?>" required class=ed>
        <?php echo _t('패스워드'); ?> <INPUT type=password maxLength=20 size=10 name="wr_password" itemname="<?php echo _t('패스워드'); ?>" required class=ed>
        <!--
        <?php if(0) { ?>
        <img id='kcaptcha_image' border='0' width=120 height=60 onclick="imageClick();" style="cursor:pointer;" title="글자가 잘안보이는 경우 클릭하시면 새로운 글자가 나옵니다.">
        <?php } else { ?>
        <img id='kcaptcha_image' />
        <?php } ?>
        <input title="<?php echo _t('왼쪽의 글자를 입력하세요.'); ?>" type="input" name="wr_key" size="10" itemname="<?php echo _t('자동등록방지'); ?>" required class=ed>
        -->
        <p><?php echo $captcha_html; ?></p>
    <?php } ?>

    <span style="cursor: pointer;" onclick="textarea_decrease('wr_content', 10);"><img src="<?php echo $board_skin_url?>/img/co_btn_up.gif"></span>
    <span style="cursor: pointer;" onclick="textarea_original('wr_content', 10);"><img src="<?php echo $board_skin_url?>/img/co_btn_init.gif"></span>
    <span style="cursor: pointer;" onclick="textarea_increase('wr_content', 10);"><img src="<?php echo $board_skin_url?>/img/co_btn_down.gif"></span>

    <?php if ($comment_min || $comment_max) { ?><span id=char_count></span><?php echo _t('글자'); ?><?php }?></td></tr>
<tr>
    <td width="95%">
        <textarea id="wr_content" name="wr_content" rows="10" itemname="<?php echo _t('내용'); ?>" required 
            <?php if ($comment_min || $comment_max) { ?>onkeyup="check_byte('wr_content', 'char_count');"<?php }?> style='width:100%; word-break:break-all;' class=tx></textarea>
            <?php if ($comment_min || $comment_max) { ?><script language="javascript"> check_byte('wr_content', 'char_count'); </script><?php }?></td>
    <td width=80 align=center><input type="image" src="<?php echo $board_skin_url?>/img/co_btn_write.gif" accesskey='s' style="border:0"></td></tr>
</table>
</form>
</span>

<?php if(0) { ?>
<script type="text/javascript"> var md5_norobot_key = ''; </script>
<script type="text/javascript" src="<?php echo $g5[legacy_url]?>/js/prototype.js"></script>
<script type="text/javascript">
function imageClick() {
    var url = "<?php echo $g5[bbs_url]?>/kcaptcha_session.php";
    var para = "";
    var myAjax = new Ajax.Request(
        url, 
        {
            method: 'post', 
            asynchronous: true,
            parameters: para, 
            onComplete: imageClickResult
        });
}

function imageClickResult(req) { 
    var result = req.responseText;
    var img = document.createElement("IMG");
    img.setAttribute("src", "<?php echo $g5[bbs_url]?>/kcaptcha_image.php?t=" + (new Date).getTime());
    document.getElementById('kcaptcha_image').src = img.getAttribute('src');

    md5_norobot_key = result;
}
</script>
<?php } else { ?>
<!--<script type="text/javascript" src="<?php echo "$g5[legacy_url]/js/jquery.kcaptcha.js"?>"></script>-->
<?php } ?>

<script type='text/javascript'> var g5_cf_filter = '<?php echo $config[cf_filter]?>'; </script>
<script type='text/javascript' src='<?php echo $g5[legacy_url]?>/js/filter.js'></script>
<script type="text/javascript">
var save_before = '';
var save_html = document.getElementById('comment_write').innerHTML;
function fviewcomment_submit(f)
{
    var pattern = /(^\s*)|(\s*$)/g; // \s 공백 문자

    var s;
    if (s = word_filter_check(document.getElementById('wr_content').value))
    {
        alert("<?php echo _t('내용에 금지단어'); ?>('"+s+"')<?php echo _t('가 포함되어있습니다'); ?>");
        document.getElementById('wr_content').focus();
        return false;
    }

    // 양쪽 공백 없애기
    var pattern = /(^\s*)|(\s*$)/g; // \s 공백 문자
    document.getElementById('wr_content').value = document.getElementById('wr_content').value.replace(pattern, "");
    if (char_min > 0 || char_max > 0)
    {
        check_byte('wr_content', 'char_count');
        var cnt = parseInt(document.getElementById('char_count').innerHTML);
        if (char_min > 0 && char_min > cnt)
        {
            alert("<?php echo _t('코멘트는'); ?> "+char_min+"<?php echo _t('글자 이상 쓰셔야 합니다.'); ?>");
            return false;
        } else if (char_max > 0 && char_max < cnt)
        {
            alert("<?php echo _t('코멘트는'); ?> "+char_max+"<?php echo _t('글자 이하로 쓰셔야 합니다.'); ?>");
            return false;
        }
    }
    else if (!document.getElementById('wr_content').value)
    {
        alert("<?php echo _t('코멘트를 입력하여 주십시오.'); ?>");
        return false;
    }

    if (typeof(f.wr_name) != 'undefined')
    {
        f.wr_name.value = f.wr_name.value.replace(pattern, "");
        if (f.wr_name.value == '')
        {
            alert('<?php echo _t('이름이 입력되지 않았습니다.'); ?>');
            f.wr_name.focus();
            return false;
        }
    }

    if (typeof(f.wr_password) != 'undefined')
    {
        f.wr_password.value = f.wr_password.value.replace(pattern, "");
        if (f.wr_password.value == '')
        {
            alert('<?php echo _t('패스워드가 입력되지 않았습니다.'); ?>');
            f.wr_password.focus();
            return false;
        }
    }

    /*
    <?php if (0) { /// ?>
    if (typeof(f.wr_key) != 'undefined')
    {
        if (hex_md5(f.wr_key.value) != md5_norobot_key)
        {
            alert('자동등록방지용 빨간글자가 순서대로 입력되지 않았습니다.');
            f.wr_key.focus();
            return false;
        }
    }
    <?php } /// ?>

    <?php if (0) { ?>
    if (typeof(f.wr_key) != 'undefined') {
        if (hex_md5(f.wr_key.value) != md5_norobot_key) {
            alert('자동등록방지용 글자가 제대로 입력되지 않았습니다.');
            f.wr_key.select();
            f.wr_key.focus();
            return false;
        }
    }
    <?php } else { ?>
    if (!check_kcaptcha(f.wr_key)) {
        return false;
    }
    <?php } ?>
    */

    <?php if($is_guest) echo chk_captcha_js(); ?>

    set_comment_token(f);

    return true;
}

function comment_box(comment_id, work)
{
    var el_id;
    // 코멘트 아이디가 넘어오면 답변, 수정
    if (comment_id)
    {
        if (work == 'c')
            el_id = 'reply_' + comment_id;
        else
            el_id = 'edit_' + comment_id;
    }
    else
        el_id = 'comment_write';

    if (save_before != el_id)
    {
        if (save_before)
        {
            document.getElementById(save_before).style.display = 'none';
            document.getElementById(save_before).innerHTML = '';
        }

        document.getElementById(el_id).style.display = '';
        document.getElementById(el_id).innerHTML = save_html;
        // 코멘트 수정
        if (work == 'cu')
        {
            document.getElementById('wr_content').value = document.getElementById('save_comment_' + comment_id).value;
            if (typeof char_count != 'undefined')
                check_byte('wr_content', 'char_count');
        }

        document.getElementById('comment_id').value = comment_id;
        document.getElementById('w').value = work;

        if(save_before) /// 추가
            $("#captcha_reload").trigger("click"); ///

        save_before = el_id;
    }

    /*
    <?php if (0) { ?>
    if (work == 'c') {
        <?php if (!$is_member) { ?>imageClick();<?php } ?>
    }
    <?php } else { ?>
    //jQuery(this).kcaptcha_load();
    if (comment_id && work == 'c')
        $.kcaptcha_run();
    <?php } ?>
    */
}

function comment_delete(url)
{
    if (confirm("<?php echo _t('이 코멘트를 삭제하시겠습니까?'); ?>")) location.href = url;
}

comment_box('', 'c'); // 코멘트 입력폼이 보이도록 처리하기위해서 추가 (root님)
</script>
<?php } ?>

<?php if($cwin==1) { ?></td><tr></table><p align=center><a href="javascript:window.close();"><img src="<?php echo $board_skin_url?>/img/btn_close.gif" border="0"></a><br><br><?php }?>
