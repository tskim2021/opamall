<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가
?>

<section id="bo_v_ans" class="qa_answer_card">
    <header class="qa_answer_head">
        <span class="qa_answer_badge"><i class="fa fa-reply" aria-hidden="true"></i> <?php echo _t('ご回答'); ?></span>
        <span id="ans_datetime" class="qa_answer_date"><i class="fa fa-clock-o" aria-hidden="true"></i> <?php echo $answer['qa_datetime']; ?></span>
    </header>

    <div id="ans_con" class="qa_answer_content">
        <?php echo get_view_thumbnail(conv_content($answer['qa_content'], $answer['qa_html']), $qaconfig['qa_image_width']); ?>
    </div>

    <div id="ans_add" class="qa_answer_actions">
        <a href="<?php echo $rewrite_href; ?>" class="qa_view_btn is-primary"><i class="fa fa-plus" aria-hidden="true"></i> <?php echo _t('追加のお問い合わせ'); ?></a>
        <?php if($answer_update_href) { ?>
        <a href="<?php echo $answer_update_href; ?>" class="qa_view_btn is-outline"><?php echo _t('답변수정'); ?></a>
        <?php } ?>
        <?php if($answer_delete_href) { ?>
        <a href="<?php echo $answer_delete_href; ?>" class="qa_view_btn is-outline" onclick="del(this.href); return false;"><?php echo _t('답변삭제'); ?></a>
        <?php } ?>
    </div>
</section>
