<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

include_once "$board_skin_path/write.skin.inc.php";

if(!file_exists(G5_PATH.'/cheditor4') && !file_exists(G5_PATH.'/cheditor5')) $is_dhtml_editor = false; /// goodbuilder

if ($is_dhtml_editor) {
    include_once("$g5[legacy_path]/lib/cheditor4.lib.php");
    echo "<script src='$g5[cheditor4_url]/cheditor.js'></script>";
    echo cheditor1('wr_content', '100%', '250');
}
?>

<div style="height:14px; line-height:1px; font-size:1px;">&nbsp;</div>

<style type="text/css">
.write_head { height:30px; text-align:center; color:#8492A0; }
.field { border:1px solid #ccc; }
</style>

<script type="text/javascript">
// 글자수 제한
var char_min = parseInt(<?php echo $write_min?>); // 최소
var char_max = parseInt(<?php echo $write_max?>); // 최대
</script>

<form name="fwrite" method="post" onsubmit="return fwrite_submit(this);" enctype="multipart/form-data" style="margin:0px;">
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


<div style="border:1px solid #ddd; height:34px; background:url(<?php echo $board_skin_url?>/img/title_bg.gif) repeat-x;">
<div style="font-weight:bold; font-size:14px; margin:7px 0 0 10px;">:: <?php echo $title_msg?> ::</div>
</div>
<div style="height:3px; background:url(<?php echo $board_skin_url?>/img/title_shadow.gif) repeat-x; line-height:1px; font-size:1px;"></div>


<table width="100%" border="0" cellspacing="0" cellpadding="0">
<colgroup width=90>
<colgroup width=''>
<tr><td colspan="2" style="background:url(<?php echo $board_skin_url?>/img/title_bg.gif) repeat-x; height:3px;"></td></tr>
<?php if ($is_name) { ?>
<tr>
    <td class=write_head><?php echo _t('이름'); ?></td>
    <td><input class='ed' maxlength=20 size=15 name=wr_name itemname="<?php echo _t('이름'); ?>" required value="<?php echo $name?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_password) { ?>
<tr>
    <td class=write_head><?php echo _t('패스워드'); ?></td>
    <td><input class='ed' type=password maxlength=20 size=15 name=wr_password itemname="<?php echo _t('패스워드'); ?>" <?php echo $password_required?>></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_email) { ?>
<tr>
    <td class=write_head><?php echo _t('이메일'); ?></td>
    <td><input class='ed' maxlength=100 size=50 name=wr_email email itemname="<?php echo _t('이메일'); ?>" value="<?php echo $email?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_homepage) { ?>
<tr>
    <td class=write_head><?php echo _t('홈페이지'); ?></td>
    <td><input class='ed' size=50 name=wr_homepage itemname="<?php echo _t('홈페이지'); ?>" value="<?php echo $homepage?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php 
$option = "";
$option_hidden = "";
if ($is_notice || $is_html || $is_secret || $is_mail) { 
    $option = "";
    if ($is_notice) { 
        $option .= "<input type=checkbox name=notice value='1' $notice_checked>"._t("공지")."&nbsp;";
    }

    if ($is_html) {
        if ($is_dhtml_editor) {
            $option_hidden .= "<input type=hidden value='html1' name='html'>";
        } else {
            $option .= "<input onclick='html_auto_br(this);' type=checkbox value='$html_value' name='html' $html_checked><span class=w_title>html</span>&nbsp;";
        }
    }

    if ($is_secret) {
        if ($is_admin || $is_secret==1) {
            $option .= "<input type=checkbox value='secret' name='secret' $secret_checked><span class=w_title>"._t("비밀글")."</span>&nbsp;";
        } else {
            $option_hidden .= "<input type=hidden value='secret' name='secret'>";
        }
    }
    
    if ($is_mail) {
        $option .= "<input type=checkbox value='mail' name='mail' $recv_email_checked>"._t("답변메일받기")."&nbsp;";
    }
}

echo $option_hidden;
if ($option) {
?>
<tr>
    <td class=write_head><?php echo _t('옵션'); ?></td>
    <td><?php echo $option?></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_category) { ?>
<tr>
    <td class=write_head><?php echo _t('분류'); ?></td>
    <td><select name=ca_name required itemname="<?php echo _t('분류'); ?>"><option value=""><?php echo _t('선택하세요'); ?><?php echo $category_option?></select></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<tr>
    <td class=write_head><?php echo _t('제목'); ?></td>
    <td><input class='ed' style="width:100%;" name=wr_subject id="wr_subject" itemname="<?php echo _t('제목'); ?>" required value="<?php echo $subject?>"></td></tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<tr>
    <td class='write_head' style='padding:5 0 5 10;' colspan='2'>
        <?php if ($is_dhtml_editor) { ?>
            <?php echo cheditor2('wr_content', $content);?>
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
        <?php if ($write_min || $write_max) { ?><script type="text/javascript"> check_byte('wr_content', 'char_count'); </script><?php }?>
        <?php } ?>
    </td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#dddddd></td></tr>

<?php if ($is_link) { ?>
<?php for ($i=1; $i<=$g5[link_count]; $i++) { ?>
<tr>
    <td class=write_head><?php echo _t('링크'); ?> #<?php echo $i?></td>
    <td><input type='text' class='ed' size=50 name='wr_link<?php echo $i?>' itemname='<?php echo _t('링크'); ?> #<?php echo $i?>' value='<?php echo $write["wr_link{$i}"]?>'></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>
<?php } ?>

<?php if ($is_file) { ?>
<tr>
    <td class=write_head>
        <table cellpadding=0 cellspacing=0>
        <tr>
            <td class=write_head style="padding-top:10px; line-height:20px;">
                <?php echo _t('파일첨부'); ?><br> 
                <span onclick="add_file();" style="cursor:pointer;"><img src="<?php echo $board_skin_url?>/img/btn_file_add.gif"></span> 
                <span onclick="del_file();" style="cursor:pointer;"><img src="<?php echo $board_skin_url?>/img/btn_file_minus.gif"></span>
            </td>
        </tr>
        </table>
    </td>
    <td style='padding:5 0 5 0;'><table id="variableFiles" cellpadding=0 cellspacing=0></table><?php // print_r2($file); ?>
        <script type="text/javascript">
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

            objCell.innerHTML = "<input type='file' class='ed' name='bf_file[]' title='<?php echo _t('파일 용량'); ?> <?php echo $upload_max_filesize?> <?php echo _t('이하만 업로드 가능'); ?>'>";
            if (delete_code)
                objCell.innerHTML += delete_code;
            else
            {
                <?php if ($is_file_content) { ?>
                objCell.innerHTML += "<br><input type='text' class='ed' size=50 name='bf_content[]' title='<?php echo _t('업로드 이미지 파일에 해당 되는 내용을 입력하세요.'); ?>'>";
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
    <td class=write_head><?php echo _t('트랙백주소'); ?></td>
    <td><input class='ed' size=50 name=wr_trackback itemname="<?php echo _t('트랙백'); ?>" value="<?php echo $trackback?>">
        <?php if ($w=="u") { ?><input type=checkbox name="re_trackback" value="1"><?php echo _t('핑 보냄'); ?><?php } ?></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

<?php if ($is_guest) { ?>
<tr>
    <!--
    <td class=write_head><img id='kcaptcha_image' /></td>
    <td><input class='ed' type=input size=10 name=wr_key itemname="<?php echo _t('자동등록방지'); ?>" required>&nbsp;&nbsp;<?php echo _t('왼쪽의 글자를 입력하세요.'); ?></td>
    -->
    <td class=write_head><?php echo _t('자동등록방지'); ?></td>
    <td><?php echo $captcha_html ?></td>
</tr>
<tr><td colspan=2 height=1 bgcolor=#e7e7e7></td></tr>
<?php } ?>

</table>

<table width="100%" border="0" cellspacing="0" cellpadding="0">
<tr>
    <td width="100%" align="center" valign="top" style="padding-top:30px;">
        <input type=image id="btn_submit" src="<?php echo $board_skin_url?>/img/btn_write.gif" accesskey='s' style="border:0">&nbsp;
        <a href="./board.php?bo_table=<?php echo $bo_table?>"><img id="btn_list" src="<?php echo $board_skin_url?>/img/btn_list.gif" border=0></a></td>
</tr>
</table>

</td></tr></table>
</form>

<!--<script type="text/javascript" src="<?php echo "$g5[legacy_url]/js/jquery.kcaptcha.js"?>"></script>-->
<script type="text/javascript">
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

with (document.fwrite) 
{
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

function html_auto_br(obj) 
{
    if (obj.checked) {
        result = confirm("<?php echo _t('자동 줄바꿈을 하시겠습니까?'); ?>\n\n<?php echo _t('자동 줄바꿈은 게시물 내용중 줄바뀐 곳을'); ?><br><?php echo _t('태그로 변환하는 기능입니다.'); ?>");
        if (result)
            obj.value = "html2";
        else
            obj.value = "html1";
    }
    else
        obj.value = "";
}

function fwrite_submit(f) 
{
    /*
    var s = "";
    if (s = word_filter_check(f.wr_subject.value)) {
        alert("<?php echo _t('제목에 금지단어'); ?>('"+s+"')<?php echo _t('가 포함되어있습니다'); ?>");
        return false;
    }

    if (s = word_filter_check(f.wr_content.value)) {
        alert("<?php echo _t('내용에 금지단어'); ?>('"+s+"')<?php echo _t('가 포함되어있습니다'); ?>");
        return false;
    }
    */

    if (document.getElementById('char_count')) {
        if (char_min > 0 || char_max > 0) {
            var cnt = parseInt(document.getElementById('char_count').innerHTML);
            if (char_min > 0 && char_min > cnt) {
                alert("<?php echo _t('내용은'); ?> "+char_min+"<?php echo _t('글자 이상 쓰셔야 합니다.'); ?>");
                return false;
            } 
            else if (char_max > 0 && char_max < cnt) {
                alert("<?php echo _t('내용은'); ?> "+char_max+"<?php echo _t('글자 이하로 쓰셔야 합니다.'); ?>");
                return false;
            }
        }
    }

    if (document.getElementById('tx_wr_content')) {
        if (!ed_wr_content.outputBodyText()) { 
            alert('<?php echo _t('내용을 입력하십시오.'); ?>'); 
            ed_wr_content.returnFalse();
            return false;
        }
    }

    <?php
    if ($is_dhtml_editor) echo cheditor3('wr_content');
    ?>

    var subject = "";
    var content = "";
    $.ajax({
        url: "<?php echo $board_skin_url?>/ajax.filter.php",
        type: "POST",
        data: {
            "subject": f.wr_subject.value,
            "content": f.wr_content.value
        },
        dataType: "json",
        async: false,
        cache: false,
        success: function(data, textStatus) {
            subject = data.subject;
            content = data.content;
        }
    });

    if (subject) {
        alert("<?php echo _t('제목에 금지단어'); ?>('"+subject+"')<?php echo _t('가 포함되어있습니다'); ?>");
        f.wr_subject.focus();
        return false;
    }

    if (content) {
        alert("<?php echo _t('내용에 금지단어'); ?>('"+content+"')<?php echo _t('가 포함되어있습니다'); ?>");
        if (typeof(ed_wr_content) != "undefined") 
            ed_wr_content.returnFalse();
        else 
            f.wr_content.focus();
        return false;
    }

    /*
    if (!check_kcaptcha(f.wr_key)) {
        return false;
    }
    */
    <?php echo $captcha_js; // 캡챠 사용시 자바스크립트에서 입력된 캡챠를 검사함  ?>

    document.getElementById('btn_submit').disabled = true;
    document.getElementById('btn_list').disabled = true;

    <?php
    if ($g5[https_url])
        echo "f.action = '$g5[https_url]/$g5[bbs]/write_update.php';";
    else
        echo "f.action = './write_update.php';";
    ?>
    
    return true;
}
</script>

<script type="text/javascript" src="<?php echo "$g5[legacy_url]/js/board.js"?>"></script>
<script type="text/javascript"> window.onload=function() { drawFont(); } </script>
<?php
if (!$member[mb_id])
    echo "<script type='text/javascript' src='$g5[url]/js/md5.js'></script>\n";
?>
