<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가
include_once(G5_LIB_PATH.'/thumbnail.lib.php');

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$qa_skin_url.'/style.css">', 0);
?>

<script src="<?php echo G5_JS_URL; ?>/viewimageresize.js"></script>

<!-- 게시물 읽기 시작 { -->

<article id="bo_v" class="qa_view_board">

    <h1 class="qa_view_page_title"><?php echo $qaconfig['qa_title']; ?></h1>

    <?php if ($prev_href || $next_href) { ?>
    <div class="qa_view_prevnext_row">
        <?php if ($prev_href) { ?><a href="<?php echo $prev_href ?>" class="qa_view_prevnext"><i class="fa fa-angle-left" aria-hidden="true"></i> <?php echo _t('이전글'); ?></a><?php } else { ?><span></span><?php } ?>
        <?php if ($next_href) { ?><a href="<?php echo $next_href ?>" class="qa_view_prevnext"><?php echo _t('다음글'); ?> <i class="fa fa-angle-right" aria-hidden="true"></i></a><?php } ?>
    </div>
    <?php } ?>

    <div class="qa_view_topbar">
        <ul class="qa_view_com">
            <li><a href="<?php echo $list_href ?>" class="qa_view_btn is-outline"><i class="fa fa-list" aria-hidden="true"></i> <?php echo _t('목록'); ?></a></li>
            <?php if ($write_href) { ?><li><a href="<?php echo $write_href ?>" class="qa_view_btn is-primary"><i class="fa fa-pencil" aria-hidden="true"></i> <?php echo _t('1:1문의 작성'); ?></a></li><?php } ?>
        </ul>
    </div>

    <div class="qa_view_card">
        <header class="qa_view_header">
            <span class="qa_write_kicker">CUSTOMER CARE</span>
            <h2 id="bo_v_title" class="qa_view_title"><?php echo _t('お問い合わせ内容'); ?></h2>
            <p class="qa_view_lead"><?php echo _t('お客様にご記入いただいたお問い合わせです。回答が登録されるとこちらでご確認いただけます。'); ?></p>

            <div id="bo_v_info" class="qa_view_meta">
                <span class="qa_category"><?php echo $view['category']; ?></span>
                <span class="sound_only"><?php echo _t('작성자'); ?></span>
                <span class="qa_view_meta_item"><i class="fa fa-user-o" aria-hidden="true"></i> <?php echo mb_substr($view['name'],1,1)."*".mb_substr($view['name'],3,1); ?></span>
                <span class="sound_only"><?php echo _t('작성일'); ?></span>
                <span class="qa_view_meta_item"><i class="fa fa-clock-o" aria-hidden="true"></i> <?php echo $view['datetime']; ?></span>
                <?php if($view['email']) { ?>
                <span class="sound_only"><?php echo _t('이메일'); ?></span>
                <span class="qa_view_meta_item"><i class="fa fa-envelope-o" aria-hidden="true"></i> <?php echo $view['email']; ?></span>
                <?php } ?>
                <?php if($view['hp']) { ?>
                <span class="sound_only"><?php echo _t('휴대폰'); ?></span>
                <span class="qa_view_meta_item"><i class="fa fa-phone" aria-hidden="true"></i> <?php echo $view['hp']; ?></span>
                <a href="sms:<?php echo preg_replace('/[^0-9+]/', '', $view['hp']); ?>" class="qa_view_meta_sms"><i class="fa fa-comment-o" aria-hidden="true"></i> <?php echo _t('문자 보내기'); ?></a>
                <?php } ?>
                <span class="qa_status <?php echo $view['qa_status'] ? 'qa_status_done' : 'qa_status_waiting'; ?>">
                    <i class="fa <?php echo $view['qa_status'] ? 'fa-check' : 'fa-clock-o'; ?>" aria-hidden="true"></i>
                    <?php echo $view['qa_status'] ? _t('回答完了') : _t('回答待ち'); ?>
                </span>
            </div>
        </header>

        <?php if ($view['linked_order']) { $lo = $view['linked_order']; ?>
        <section class="qa_linked_order">
            <div class="qa_linked_order_summary">
                <strong><?php echo _t('関連注文'); ?></strong>
                <span><?php echo $lo['od_id']; ?> · <?php echo $lo['od_time']; ?> · <?php echo $lo['status_label']; ?></span>
            </div>
            <?php if ($lo['it_id']) { ?>
            <a href="<?php echo $lo['detail_href']; ?>" class="qa_linked_order_item">
                <span class="qa_linked_order_thumb"><?php echo get_it_image($lo['it_id'], 56, 56); ?></span>
                <span class="qa_linked_order_item_info">
                    <b><?php echo _t('注文商品'); ?></b>
                    <span><?php echo $lo['it_name']; ?></span>
                </span>
            </a>
            <?php } ?>
            <div class="qa_linked_order_tno">
                <strong><?php echo _t('追跡番号'); ?></strong>
                <span><?php echo $lo['od_tno'] ? $lo['od_tno'] : _t('登録された追跡番号がありません'); ?></span>
            </div>
        </section>
        <?php } ?>

        <section id="bo_v_atc" class="qa_view_body">
            <h3 class="qa_view_section_label"><?php echo _t('お問い合わせ内容'); ?></h3>
            <p class="qa_view_section_desc"><?php echo _t('注文番号、商品名、お問い合わせ内容をお客様がご記入いただいたものです。'); ?></p>

            <?php
            // 파일 출력
            if($view['img_count']) {
                echo "<div id=\"bo_v_img\" class=\"qa_view_images\">\n";

                for ($i=0; $i<$view['img_count']; $i++) {
                    echo get_view_thumbnail($view['img_file'][$i], $qaconfig['qa_image_width']);
                }

                echo "</div>\n";
            }
             ?>

            <!-- 본문 내용 시작 { -->
            <div id="bo_v_con" class="qa_view_content_box"><?php echo get_view_thumbnail($view['content'], $qaconfig['qa_image_width']); ?></div>
            <!-- } 본문 내용 끝 -->

            <?php if($view['qa_type']) { ?>
            <div id="bo_v_addq" class="qa_view_addq"><a href="<?php echo $rewrite_href; ?>" class="qa_view_btn is-outline"><i class="fa fa-plus" aria-hidden="true"></i> <?php echo _t('追加のお問い合わせ'); ?></a></div>
            <?php } ?>

            <?php if($view['download_count']) { ?>

            <!-- 첨부파일 시작 { -->
            <section id="bo_v_file" class="qa_view_files">
                <h2><?php echo _t('첨부파일'); ?></h2>
                <ul>
                <?php
                // 가변 파일
                for ($i=0; $i<$view['download_count']; $i++) {
                 ?>
                    <li>
                        <i class="fa fa-download" aria-hidden="true"></i>
                        <a href="<?php echo $view['download_href'][$i];  ?>" class="view_file_download">
                            <strong><?php echo $view['download_source'][$i] ?></strong>
                        </a>
                    </li>
                <?php
                }
                 ?>
                </ul>
            </section>
            <!-- } 첨부파일 끝 -->
            <?php } ?>

        </section>
    </div>

    <?php
    // 질문글이고 등록된 답변이 있다면
    if(!$view['qa_type']) {
        ?>
        <section class="qa_view_answer_wrap">
            <h3 class="qa_view_section_label"><?php echo _t('ご回答内容'); ?></h3>
            <p class="qa_view_section_desc"><?php echo _t('お問い合わせに対するご回答です。'); ?></p>
            <?php
            if($view['qa_status'] && $answer['qa_id'])
                include_once($qa_skin_path.'/view.answer.skin.php');
            else
                include_once($qa_skin_path.'/view.answerform.skin.php');
            ?>
        </section>
        <?php
    }
    ?>

    <?php if ($update_href || $delete_href) { ?>
    <!-- 게시물 상단 버튼 시작 { -->
    <div id="bo_v_top" class="qa_view_actions">
        <ul class="qa_view_com">
            <?php if ($update_href) { ?><li><a href="<?php echo $update_href ?>" class="qa_view_btn is-outline"><i class="fa fa-pencil-square-o" aria-hidden="true"></i> <?php echo _t('수정'); ?></a></li><?php } ?>
            <?php if ($delete_href) { ?><li><a href="<?php echo $delete_href ?>" class="qa_view_btn is-outline" onclick="del(this.href); return false;"><i class="fa fa-trash-o" aria-hidden="true"></i> <?php echo _t('삭제'); ?></a></li><?php } ?>
        </ul>
    </div>
    <!-- } 게시물 상단 버튼 끝 -->
    <?php } ?>

    <?php if($view['rel_count']) { ?>
    <section id="bo_v_rel" class="qa_view_related">
        <h2><?php echo _t('연관질문'); ?></h2>

        <ul class="qa_view_related_list">
            <?php
            for($i=0; $i<$view['rel_count']; $i++) {
            ?>
            <li>
                <a href="<?php echo $rel_list[$i]['view_href']; ?>">
                    <span class="qa_category"><?php echo get_text($rel_list[$i]['category']); ?></span>
                    <span class="qa_view_related_subject"><?php echo $rel_list[$i]['subject']; ?></span>
                    <span class="qa_view_related_date"><?php echo $rel_list[$i]['date']; ?></span>
                </a>
            </li>
            <?php
            }
            ?>
        </ul>
    </section>
    <?php } ?>

</article>
<!-- } 게시판 읽기 끝 -->

<script>
$(function() {
    $("a.view_image").click(function() {
        window.open(this.href, "large_image", "location=yes,links=no,toolbar=no,top=10,left=10,width=10,height=10,resizable=yes,scrollbars=no,status=no");
        return false;
    });

    // 이미지 리사이즈
    $("#bo_v_atc").viewimageresize();
});
</script>
