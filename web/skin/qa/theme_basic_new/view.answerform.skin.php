<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가
?>

<section id="bo_v_ans_form" class="qa_answerform_board">
    <?php
    if($is_admin) // 관리자이면 답변등록
    {
    ?>
    <div class="qa_answerform_card">
        <h2 class="qa_answerform_title"><i class="fa fa-reply" aria-hidden="true"></i> <?php echo _t('답변등록'); ?></h2>

        <form name="fanswer" method="post" action="./qawrite_update.php" onsubmit="return fwrite_submit(this);" autocomplete="off">
        <input type="hidden" name="qa_id" value="<?php echo $view['qa_id']; ?>">
        <input type="hidden" name="w" value="a">
        <input type="hidden" name="sca" value="<?php echo $sca ?>">
        <input type="hidden" name="stx" value="<?php echo $stx; ?>">
        <input type="hidden" name="page" value="<?php echo $page; ?>">
        <?php
        $option = '';
        $option_hidden = '';
        $option = '';

        if ($is_dhtml_editor) {
            $option_hidden .= '<input type="hidden" name="qa_html" value="1">';
        } else {
            $option .= "\n".'<input type="checkbox" id="qa_html" name="qa_html" onclick="html_auto_br(this);" value="'.$html_value.'" '.$html_checked.'>'."\n".'<label for="qa_html">html</label>';
        }

        echo $option_hidden;
        ?>

        <div class="form_01">
            <ul>
                <?php if ($option) { ?>
                <li>
                    <?php echo _t('옵션'); ?>
                    <?php echo $option; ?>
                </li>
                <?php } ?>
                <li>
                    <label for="qa_subject" class="qa_field_label"><?php echo _t('제목'); ?><em><?php echo _t('필수'); ?></em></label>
                    <input type="text" name="qa_subject" value="" id="qa_subject" required class="frm_input full_input required" size="50" maxlength="255" placeholder="<?php echo _t('제목'); ?>">
                </li>
                <li class="qa_content_wrap <?php echo $is_dhtml_editor ? $config['cf_editor'] : ''; ?>">
                    <label for="qa_content" class="qa_field_label"><?php echo _t('내용'); ?><em><?php echo _t('필수'); ?></em></label>
                    <span class="wr_content">
                        <?php echo $editor_html; // 에디터 사용시는 에디터로, 아니면 textarea 로 노출 ?>
                    </span>
                </li>
            </ul>
        </div>

        <div class="btn_confirm">
            <input type="submit" value="<?php echo _t('답변쓰기'); ?>" id="btn_submit" accesskey="s" class="qa_view_btn is-primary is-wide">
        </div>
        </form>
    </div>

    <script>
    function html_auto_br(obj)
    {

    }

    function fwrite_submit(f)
    {
        <?php echo $editor_js; // 에디터 사용시 자바스크립트에서 내용을 폼필드로 넣어주며 내용이 입력되었는지 검사함   ?>

        var subject = "";
        var content = "";
        $.ajax({
            url: g5_bbs_url+"/ajax.filter.php",
            type: "POST",
            data: {
                "subject": f.qa_subject.value,
                "content": f.qa_content.value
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
            f.qa_subject.focus();
            return false;
        }

        if (content) {
            alert("<?php echo _t('내용에 금지단어'); ?>('"+content+"')<?php echo _t('가 포함되어있습니다'); ?>");
            if (typeof(ed_qa_content) != "undefined")
                ed_qa_content.returnFalse();
            else
                f.qa_content.focus();
            return false;
        }

        document.getElementById("btn_submit").disabled = "disabled";

        return true;
    }
    </script>
    <?php
    }
    else
    {
    ?>
    <div class="qa_waiting_notice">
        <span class="qa_waiting_icon"><i class="fa fa-hourglass-half" aria-hidden="true"></i></span>
        <p id="ans_msg"><?php echo _t('고객님의 문의에 대한 답변을 준비 중입니다.'); ?></p>
    </div>
    <?php
    }
    ?>
</section>
