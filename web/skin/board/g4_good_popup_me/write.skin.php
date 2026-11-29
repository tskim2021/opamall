<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

include_once "$board_skin_path/write.skin.inc.php";

/// 멀티 에디터 지원. 현재 cheditor4, geditor 지원
if($g5['editor_name'] == "") $g5['editor_name'] = "geditor"; /// cheditor4, geditor

if ($is_dhtml_editor) {
    if($g5['editor_name'] == "cheditor4") {
        include_once("$g5[legacy_path]/lib/cheditor4.lib.php");
        echo "<script src='$g5[cheditor4_url]/cheditor.js'></script>";
        echo cheditor1('wr_content', '100%', '250');
    }
}

$title_bg = "#F8F8F9";
$border_bg = "#E5E5E5";
?>

<script language="javascript">
// 글자수 제한
var char_min = parseInt(<?php echo $write_min?>); // 최소
var char_max = parseInt(<?php echo $write_max?>); // 최대
</script>

<form name="fwrite" method="post" onsubmit="return fwrite_check(this);" enctype="multipart/form-data" style="margin:0px;">
<input type=hidden name=null> 
<input type=hidden name=w        value="<?php echo $w?>">
<input type=hidden name=bo_table value="<?php echo $bo_table?>">
<input type=hidden name=wr_id    value="<?php echo $wr_id?>">
<input type=hidden name=sca      value="<?php echo $sca?>">
<input type=hidden name=sfl      value="<?php echo $sfl?>">
<input type=hidden name=stx      value="<?php echo $stx?>">
<input type=hidden name=spt      value="<?php echo $spt?>">
<input type=hidden name=sst      value="<?php echo $sst?>">
<input type=hidden name=sod      value="<?php echo $sod?>">
<input type=hidden name=page     value="<?php echo $page?>">
<input type=hidden name=is_legacy value="1">

<table width="<?php echo $width?>" align=center cellpadding=0 cellspacing=0><tr><td>

<table width="100%" border="0" cellspacing="0" cellpadding="0">
<colgroup width=100>
<colgroup width=''>
<tr><td colspan=2 height=2 bgcolor=<?php echo $border_bg?>></td></tr>
<tr><td style='padding-left:20px' colspan=2 height=38 bgcolor=<?php echo $title_bg?>><strong><?php echo $title_msg?></strong></td></tr>

<?php if ($is_name) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('이름'); ?></td>
    <td><input class=ed maxlength=20 size=15 name=wr_name itemname="<?php echo _t('이름'); ?>" required value="<?php echo $name?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_password) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('패스워드'); ?></td>
    <td><input class=ed type=password maxlength=20 size=15 name=wr_password itemname="<?php echo _t('패스워드'); ?>" <?php echo $password_required?>></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_email) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('이메일'); ?></td>
    <td><input class=ed maxlength=100 size=50 name=wr_email email itemname="<?php echo _t('이메일'); ?>" value="<?php echo $email?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_homepage) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('홈페이지'); ?></td>
    <td><input class=ed size=50 name=wr_homepage itemname="<?php echo _t('홈페이지'); ?>" value="<?php echo $homepage?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_notice || $is_html || $is_secret || $is_mail) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('옵션'); ?></td>
    <td><?php if ($is_notice) { ?><input type=checkbox name=notice value="1" <?php echo $notice_checked?>><?php echo _t('공지'); ?>&nbsp;<?php } ?>
        <?php if ($is_html) { ?>
            <?php if ($is_dhtml_editor) { ?>
            <input type=hidden value="html1" name="html">
            <?php } else { ?>
            <input onclick="html_auto_br(this);" type=checkbox value="<?php echo $html_value?>" name="html" <?php echo $html_checked?>><span class=w_title>html</span>&nbsp;
            <?php } ?>
        <?php } ?>
        <?php if ($is_secret) { ?>
            <?php if ($is_admin || $is_secret==1) { ?>
            <input type=checkbox value="secret" name="secret" <?php echo $secret_checked?>><span class=w_title><?php echo _t('비밀글'); ?></span>&nbsp;
            <?php } else { ?>
            <input type=hidden value="secret" name="secret">
            <?php } ?>
        <?php } ?>
        <?php if ($is_mail) { ?><input type=checkbox value="mail" name="mail" <?php echo $recv_email_checked?>><?php echo _t('답변메일받기'); ?>&nbsp;<?php } ?></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('팝업 여부'); ?></td>
    <td>
<input type=radio name=wr_1 value="0" <?php if($write[wr_1] == "0") echo "checked"; ?> itemname="<?php echo _t('팝업여부'); ?>"><?php echo _t('사용하지않음'); ?>
&nbsp;&nbsp;
<input type=radio name=wr_1 value="1" <?php if($write[wr_1] == "1") echo "checked"; ?> itemname="<?php echo _t('팝업여부'); ?>"><?php echo _t('팝업'); ?>
    </td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('팝업 내용'); ?></td>
    <td>
<input type=radio name=wr_2 value="0" <?php if($write[wr_2] == "0") echo "checked"; ?> itemname="<?php echo _t('팝업내용'); ?>"><?php echo _t('이미지만'); ?>
&nbsp;&nbsp;
<input type=radio name=wr_2 value="1" <?php if($write[wr_2] == "1") echo "checked"; ?> itemname="<?php echo _t('팝업내용'); ?>"><?php echo _t('제목+이미지'); ?>
&nbsp;&nbsp;
<input type=radio name=wr_2 value="2" <?php if($write[wr_2] == "2") echo "checked"; ?> itemname="<?php echo _t('팝업내용'); ?>"><?php echo _t('제목+텍스트'); ?>
&nbsp;&nbsp;
<input type=radio name=wr_2 value="3" <?php if($write[wr_2] == "3") echo "checked"; ?> itemname="<?php echo _t('팝업내용'); ?>"><?php echo _t('제목+이미지+텍스트'); ?>
    </td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_category) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('분류'); ?></td>
    <td><select name=ca_name required itemname="<?php echo _t('분류') ;?>"><option value=""><?php echo _t('선택하세요'); ?><?php echo $category_option?></select></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('제목'); ?></td>
    <td><input class=ed style="width:100%;" name=wr_subject id="wr_subject" itemname="<?php echo _t('제목'); ?>" required value="<?php echo $subject?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<tr>
    <td style='padding-left:20px;'>· <?php echo _t('내용'); ?></td>
    <td style='padding:5 0 5 0;'>
        <?php if ($is_dhtml_editor) { ?>
            <?php if($g5['editor_name'] == "cheditor4") { ?>
            <?php echo cheditor2('wr_content', $content);?>
            <?php } else { ?>
            <textarea id="wr_content" name="wr_content" class=tx style='width:100%; word-break:break-all;' rows=10 itemname="<?php echo _t('내용'); ?>" required 
            <?php echo ' geditor '; ?>
            <?php if ($write_min || $write_max) { ?>onkeyup="check_byte('wr_content', 'char_count');"<?php }?>><?php echo $content?></textarea>
            <?php if ($write_min || $write_max) { ?><script language="javascript"> check_byte('wr_content', 'char_count'); </script><?php }?>
            <?php } ?>
        <?php } else { ?>
            <table width=100% cellpadding=0 cellspacing=0>
            <tr>
                <td width=50% align=left valign=bottom>
                    <span style="cursor: pointer;" onclick="textarea_decrease('wr_content', 10);"><img src="<?php echo $board_skin_url?>/img/up.gif"></span>
                    <span style="cursor: pointer;" onclick="textarea_original('wr_content', 10);"><img src="<?php echo $board_skin_url?>/img/start.gif"></span>
                    <span style="cursor: pointer;" onclick="textarea_increase('wr_content', 10);"><img src="<?php echo $board_skin_url?>/img/down.gif"></span></td>
                <td width=50% align=right><?php if ($write_min || $write_max) { ?><span id=char_count></span><?php echo _t('글자'); ?><?php }?></td>
            </tr>
            </table>
            <textarea id="wr_content" name="wr_content" class=tx style='width:100%; word-break:break-all;' rows=10 itemname="<?php echo _t('내용'); ?>" required 
            <?php if ($write_min || $write_max) { ?>onkeyup="check_byte('wr_content', 'char_count');"<?php }?>><?php echo $content?></textarea>
            <?php if ($write_min || $write_max) { ?><script language="javascript"> check_byte('wr_content', 'char_count'); </script><?php }?>
        <?php } ?>
    </td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>

<?php if ($is_link) { ?>
<?php for ($i=1; $i<=$g5[link_count]; $i++) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('링크'); ?> #<?php echo $i?></td>
    <td><input type='text' class=ed size=50 name='wr_link<?php echo $i?>' itemname='<?php echo _t('링크'); ?> #<?php echo $i?>' value='<?php echo $write["wr_link{$i}"]?>'></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>
<?php } ?>

<?php if ($is_file) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'><table cellpadding=0 cellspacing=0><tr><td>· <?php echo _t('파일'); ?> 
    <span onclick="add_file();" style="cursor:pointer;"><img src="<?php echo $board_skin_url?>/img/btn_file_add.gif"></span> 
    <span onclick="del_file();" style="cursor:pointer;"><img src="<?php echo $board_skin_url?>/img/btn_file_minus.gif"></span>
    </td></tr></table></td>
    <td style='padding:5 0 5 0;'><table id="variableFiles" cellpadding=0 cellspacing=0></table><?php // print_r2($file); ?>
        <script language="JavaScript">
        var flen = 0;
        function add_file(delete_code)
        {
            var upload_count = <?php echo (int)$board[bo_upload_count]?>;
            if (upload_count && flen >= upload_count)
            {
                alert("<?php echo _t('이 게시판은'); ?> "+upload_count+"<?php echo _t('개 까지만 파일 업로드가 가능합니다.'); ?>");
                return;
            }

            var objTbl;
            var objRow;
            var objCell;
            if (document.getElementById)
                objTbl = document.getElementById("variableFiles");
            else
                objTbl = document.all["variableFiles"];

            objRow = objTbl.insertRow(objTbl.rows.length);
            objCell = objRow.insertCell(0);

            objCell.innerHTML = "<input type='file' class=ed name='bf_file[]' title='<?php echo _t('파일 용량'); ?> <?php echo $upload_max_filesize?> <?php echo _t('이하만 업로드 가능'); ?>'>";
            if (delete_code)
                objCell.innerHTML += delete_code;
            else
            {
                <?php if ($is_file_content) { ?>
                objCell.innerHTML += "<br><input type='text' class=ed size=50 name='bf_content[]' title='<?php echo _t('업로드 이미지 파일에 해당 되는 내용을 입력하세요.'); ?>'>";
                <?php } ?>
                ;
            }

            flen++;
        }

        <?php echo $file_script; //수정시에 필요한 스크립트?>

        function del_file()
        {
            // file_length 이하로는 필드가 삭제되지 않아야 합니다.
            var file_length = <?php echo (int)$file_length?>;
            var objTbl = document.getElementById("variableFiles");
            if (objTbl.rows.length - 1 > file_length)
            {
                objTbl.deleteRow(objTbl.rows.length - 1);
                flen--;
            }
        }
        </script></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_trackback) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('트랙백주소'); ?></td>
    <td><input class=ed size=50 name=wr_trackback itemname="트랙백" value="<?php echo $trackback?>">
        <?php if ($w=="u") { ?><input type=checkbox name="re_trackback" value="1"><?php echo _t('핑 보냄'); ?><?php } ?></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if(0) { /// ?>
<?php if ($is_norobot) { ?>
<tr>
    <td style='padding-left:20px; height:30px;'>· <?php echo $norobot_str?></td>
    <td><input class=ed type=input size=10 name=wr_key itemname="자동등록방지" required>&nbsp;&nbsp;* 왼쪽의 글자중 <font color="red">빨간글자만</font> 순서대로 입력하세요.</td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>
<?php } /// ?>

<?php if ($is_guest) { ?>
<tr>
    <!--
    <?php if(0) { ?>
    <td class=write_head><img id='kcaptcha_image' border='0' width=120 height=60 onclick="imageClick();" style="cursor:pointer;" title="글자가 잘안보이는 경우 클릭하시면 새로운 글자가 나옵니다."></td>
    <?php } else { ?>
    <td class=write_head><img id='kcaptcha_image' border='0' width=120 height=60></td>
    <?php } ?>
    <td><input class='ed' type=input size=10 name=wr_key itemname="<?php echo _t('자동등록방지'); ?>" required>&nbsp;&nbsp;<?php echo _t('왼쪽의 글자를 입력하세요.'); ?></td>
    -->
    <td style='padding-left:20px; height:30px;'>· <?php echo _t('자동등록방지'); ?></td>
    <td><?php echo $captcha_html ?></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<tr><td colspan=2 height=1 bgcolor=#000000></td></tr>
</table>

<table width="100%" border="0" cellspacing="0" cellpadding="0">
<tr>
    <td width="100%" height="30" background="<?php echo $board_skin_url?>/img/write_down_bg.gif"></td>
</tr>
<tr>
    <td width="100%" align="center" valign="top">
        <input type=image id="btn_submit" src="<?php echo $board_skin_url?>/img/btn_write.gif" accesskey='s' style="border:0">&nbsp;
        <a href="./board.php?bo_table=<?php echo $bo_table?>"><img id="btn_list" src="<?php echo $board_skin_url?>/img/btn_list.gif" border=0></a></td>
</tr>
</table>

</td></tr></table>
</form>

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

<?php if (!$is_member) { ?>Event.observe(window, "load", imageClick);<?php } ?>
</script>
<?php } else { ?>
<!--<script type="text/javascript" src="<?php echo "$g5[legacy_url]/js/jquery.kcaptcha.js"?>"></script>-->
<?php } /// if else ?>

<script language="javascript">
<?php
// 관리자라면 분류 선택에 '공지' 옵션을 추가함
if (0 and $is_admin) 
{
    echo "
    if (typeof(document.fwrite.ca_name) != 'undefined')
    {
        document.fwrite.ca_name.options.length += 1;
        document.fwrite.ca_name.options[document.fwrite.ca_name.options.length-1].value = '공지';
        document.fwrite.ca_name.options[document.fwrite.ca_name.options.length-1].text = '"._t("공지")."';
    }";
} 
?>

with (document.fwrite) {
    if (typeof(wr_name) != "undefined")
        wr_name.focus();
    else if (typeof(wr_subject) != "undefined")
        wr_subject.focus();
    else if (typeof(wr_content) != "undefined")
        wr_content.focus();

    if (typeof(ca_name) != "undefined")
        if (w.value == "u")
            ca_name.value = "<?php echo $write[ca_name]?>";
}

function html_auto_br(obj) {
    if (obj.checked) {
        result = confirm("<?php echo _t('자동 줄바꿈을 하시겠습니까?'); ?>\n\n<?php echo _t('자동 줄바꿈은 게시물 내용중 줄바뀐 곳을'); ?>br><?php echo _t('태그로 변환하는 기능입니다.'); ?>");
        if (result)
            obj.value = "html2";
        else
            obj.value = "html1";
    }
    else
        obj.value = "";
}

function fwrite_check(f) {
    var s = "";
    if (s = word_filter_check(f.wr_subject.value)) {
        alert("<?php echo _t('제목에 금지단어'); ?>('"+s+"')<?php echo _t('가 포함되어있습니다'); ?>");
        return;
    }

    if (s = word_filter_check(f.wr_content.value)) {
        alert("<?php echo _t('내용에 금지단어'); ?>('"+s+"')<?php echo _t('가 포함되어있습니다'); ?>");
        return;
    }

    if (document.getElementById('char_count')) {
        if (char_min > 0 || char_max > 0) {
            var cnt = parseInt(document.getElementById('char_count').innerHTML);
            if (char_min > 0 && char_min > cnt) {
                alert("<?php echo _t('내용은'); ?> "+char_min+"<?php echo _t('글자 이상 쓰셔야 합니다.'); ?>");
                return;
            } 
            else if (char_max > 0 && char_max < cnt) {
                alert("<?php echo _t('내용은'); ?> "+char_max+"<?php echo _t('글자 이하로 쓰셔야 합니다.'); ?>");
                return;
            }
        }
    }

    <?php if(0) { /// ?>
    if (typeof(f.wr_key) != "undefined") {
        if (hex_md5(f.wr_key.value) != md5_norobot_key) {
            alert("자동등록방지용 빨간글자가 순서대로 입력되지 않았습니다.");
            f.wr_key.focus();
            return;
        }
    }
    <?php } /// ?>

    <?php if(0) { ?>
    if (typeof(f.wr_key) != 'undefined') {
        if (hex_md5(f.wr_key.value) != md5_norobot_key) {
            alert('자동등록방지용 글자가 제대로 입력되지 않았습니다.');
            f.wr_key.select();
            f.wr_key.focus();
            return false;
        }
    }
    <?php } else { ?>
    /*
    if (!check_kcaptcha(f.wr_key)) {
        return false;
    }
    */
    <?php echo $captcha_js; // 캡챠 사용시 자바스크립트에서 입력된 캡챠를 검사함  ?>
    <?php } ?>

    <?php if ($is_dhtml_editor) {
        if($g5['editor_name'] == "cheditor4") {
            echo cheditor3('wr_content');
            echo "if (!document.getElementById('tx_wr_content').value) { alert('"._t("내용을 입력하십시오.")."'); return; } ";
        } else {
    ?>
            var geditor_status = document.getElementById("geditor_wr_content_geditor_status");

            if (geditor_status != null)
            {
                if (geditor_status.value == "TEXT") {
                    f.html.value = "html2";
                }
                else if (geditor_status.value == "WYSIWYG") {
                    f.html.value = "html1";
                }
            }
     <?php } ?>
    <?php } ?>

    document.getElementById('btn_submit').disabled = true;
    document.getElementById('btn_list').disabled = true;

    f.action = "./write_update.php";
    f.submit();
}
</script>

<script language="JavaScript" src="<?php echo "$g5[legacy_url]/js/board.js"?>"></script>
<?php if ($is_dhtml_editor and $g5['editor_name'] == "geditor") {?><script language="JavaScript" src="<?php echo "$g5[url]/geditor/geditor.js"?>"></script><?php }?>
<script language="JavaScript">
window.onload=function() {
    drawFont();
}
</script>
<?php
if (!$member[mb_id])
    echo "<script type='text/javascript' src='$g5[legacy_url]/js/md5.js'></script>\n";
?>
<script type='text/javascript'> var g5_cf_filter = '<?php echo $config[cf_filter]?>'; </script>
<script type='text/javascript' src='<?php echo $g5[legacy_url]?>/js/filter.js'></script>
