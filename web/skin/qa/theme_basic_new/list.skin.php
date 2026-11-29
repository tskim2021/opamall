<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// 선택옵션으로 인해 셀합치기가 가변적으로 변함
$colspan = 6;

if ($is_checkbox) $colspan++;

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$qa_skin_url.'/style.css">', 0);
?>

<div id="sct" class="qa_content_board">
<div class="sct-header-card">
    <div class="sct-card-title-row">
        <h2 class="sct-card-title">
            <span><?php echo $qaconfig['qa_title'] ?></span>
            <span class="sct-title-right">
                <span class="sct-total-count">全<?php echo number_format($total_count) ?>件</span>
                <?php if ($admin_href) { ?><a href="<?php echo $admin_href ?>" class="sct-admin-btn" title="<?php echo _t('관리자'); ?>"><i class="fa fa-user-circle" aria-hidden="true"></i><span class="sound_only"><?php echo _t('관리자'); ?></span></a><?php } ?>
                <?php if ($write_href) { ?><a href="<?php echo $write_href ?>" class="sct-admin-btn" title="<?php echo _t('문의등록'); ?>"><i class="fa fa-pencil" aria-hidden="true"></i><span class="sound_only"><?php echo _t('문의등록'); ?></span></a><?php } ?>
            </span>
        </h2>
    </div>

    <?php if ($category_option) { ?>
    <!-- 카테고리 시작 { -->
    <nav id="bo_cate">
        <h2><?php echo $qaconfig['qa_title'] ?> <?php echo _t('카테고리'); ?></h2>
        <ul id="bo_cate_ul">
            <?php echo $category_option ?>
        </ul>
    </nav>
    <!-- } 카테고리 끝 -->
    <?php } ?>

    <!-- 게시판 검색 시작 { -->
    <div id="sct_sortlst">
        <form name="fsearch" method="get" class="sqa-search-form">
        <input type="hidden" name="sca" value="<?php echo $sca ?>">
        <div class="sqa-search-controls" style="justify-content:flex-end;width:100%">
        <label for="stx" class="sound_only"><?php echo _t('검색어'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
        <input type="text" name="stx" value="<?php echo stripslashes($stx) ?>" id="stx" required class="sqa-search-input" size="25" maxlength="15" placeholder="<?php echo _t('검색어'); ?>">
        <button type="submit" value="<?php echo _t('검색'); ?>" class="sqa-search-btn"><i class="fa fa-search" aria-hidden="true"></i><span class="sound_only"><?php echo _t('검색'); ?></span></button>
        </div>
        </form>
    </div>
    <!-- } 게시판 검색 끝 -->
</div>
<!-- .sct-header-card -->

<div id="bo_list">

    <form name="fqalist" id="fqalist" action="./qadelete.php" onsubmit="return fqalist_submit(this);" method="post">
    <input type="hidden" name="stx" value="<?php echo $stx; ?>">
    <input type="hidden" name="sca" value="<?php echo $sca; ?>">
    <input type="hidden" name="page" value="<?php echo $page; ?>">

    <div class="qa_content_list" aria-label="<?php echo _t('문의 목록'); ?>">
        <?php
        for ($i=0; $i<count($list); $i++) {
            $is_done = $list[$i]['qa_status'] ? true : false;

            $content_preview = trim(strip_tags(html_entity_decode((string)$list[$i]['qa_content'], ENT_QUOTES, 'UTF-8')));
            $content_preview = get_text(mb_substr($content_preview, 0, 200));
            if ($content_preview === '') $content_preview = $list[$i]['subject'];
            if ($stx) $content_preview = search_font($stx, $content_preview);
        ?>
        <article class="qa_content_item <?php echo $is_done ? 'is_done' : 'is_waiting'; ?>">
            <?php if ($is_checkbox) { ?>
            <div class="qa_item_check chk_box">
                <input type="checkbox" name="chk_qa_id[]" value="<?php echo $list[$i]['qa_id'] ?>" id="chk_qa_id_<?php echo $i ?>" class="selec_chk">
                <label for="chk_qa_id_<?php echo $i ?>">
                    <span></span>
                    <b class="sound_only"><?php echo _t('선택'); ?>: <?php echo $list[$i]['subject']; ?></b>
                </label>
            </div>
            <?php } ?>

            <a href="<?php echo $list[$i]['view_href']; ?>" class="qa_item_link">
                <div class="qa_item_top">
                    <div class="qa_item_context">
                        <span class="qa_category"><?php echo _t($list[$i]['category']); ?></span>
                        <span class="qa_item_date"><?php echo $list[$i]['date']; ?></span>
                    </div>
                    <span class="qa_status <?php echo $is_done ? 'qa_status_done' : 'qa_status_waiting'; ?>">
                        <i class="fa <?php echo $is_done ? 'fa-check' : 'fa-clock-o'; ?>" aria-hidden="true"></i>
                        <?php echo $is_done ? _t('回答完了') : _t('回答待ち'); ?>
                    </span>
                </div>

                <span class="sound_only"><?php echo _t('お問い合わせ件名'); ?>: <?php echo $list[$i]['subject']; ?></span>
                <p class="qa_item_content"><?php echo $content_preview; ?></p>

                <div class="qa_item_bottom">
                    <span class="qa_item_author"><i class="fa fa-user-o" aria-hidden="true"></i> <?php echo mb_substr($list[$i]['name'],1,1)."*".mb_substr($list[$i]['name'],3,1); ?></span>
                    <?php if ($list[$i]['icon_file']) { ?>
                    <span class="qa_item_attachment"><i class="fa fa-paperclip" aria-hidden="true"></i> <?php echo _t('첨부파일'); ?></span>
                    <?php } ?>
                    <span class="qa_item_action"><?php echo _t('내용 보기'); ?> <i class="fa fa-angle-right" aria-hidden="true"></i></span>
                </div>
            </a>
        </article>
        <?php
        }
        ?>

        <?php if ($i == 0) { ?>
        <div class="qa_content_empty">
            <span class="qa_empty_icon"><i class="fa fa-inbox" aria-hidden="true"></i></span>
            <strong><?php echo _t('게시물이 없습니다.'); ?></strong>
        </div>
        <?php } ?>
    </div>

    <div class="bo_fx">
        <ul class="btn_bo_user">
            <?php if ($is_checkbox) { ?>
            <li class="qa_chkall">
                <label for="chkall">
                    <input type="checkbox" id="chkall" onclick="if (this.checked) all_checked(true); else all_checked(false);">
                    <?php echo _t('전체선택'); ?>
                </label>
            </li>
            <li><button type="submit" name="btn_submit" value="<?php echo _t('선택삭제'); ?>" onclick="document.pressed=this.value" class="btn btn_admin"><i class="fa fa-trash-o" aria-hidden="true"></i> <span><?php echo _t('선택삭제'); ?></span></button></li>
            <?php } ?>
            <?php if ($list_href) { ?><li><a href="<?php echo $list_href ?>" class="btn_b01 btn"><i class="fa fa-list" aria-hidden="true"></i> <span><?php echo _t('목록'); ?></span></a></li><?php } ?>
            <?php if ($write_href) { ?><li><a href="<?php echo $write_href ?>" class="btn_b011 btn"><i class="fa fa-pencil" aria-hidden="true"></i> <span><?php echo _t('문의등록'); ?></span></a></li><?php } ?>
        </ul>
    </div>
    </form>
</div>
<!-- #bo_list -->

<?php if($is_checkbox) { ?>
<noscript>
<p><?php echo _t('자바스크립트를 사용하지 않는 경우').'<br>'._t('별도의 확인 절차 없이 바로 선택삭제 처리하므로 주의하시기 바랍니다.'); ?></p>
</noscript>
<?php } ?>

<!-- 페이지 -->
<?php echo $list_pages;  ?>
</div>
<!-- .sct -->


<?php if ($is_checkbox) { ?>
<script>
function all_checked(sw) {
    var f = document.fqalist;

    for (var i=0; i<f.length; i++) {
        if (f.elements[i].name == "chk_qa_id[]")
            f.elements[i].checked = sw;
    }
}

function fqalist_submit(f) {
    var chk_count = 0;

    for (var i=0; i<f.length; i++) {
        if (f.elements[i].name == "chk_qa_id[]" && f.elements[i].checked)
            chk_count++;
    }

    if (!chk_count) {
        alert(document.pressed + "<?php echo _t('할 게시물을 하나 이상 선택하세요.'); ?>");
        return false;
    }

    if(document.pressed == "<?php echo _t('선택삭제'); ?>") {
        if (!confirm("<?php echo _t('선택한 게시물을 정말 삭제하시겠습니까?')."\n\n"._t('한번 삭제한 자료는 복구할 수 없습니다'); ?>"))
            return false;
    }

    return true;
}
</script>
<?php } ?>
<!-- } 게시판 목록 끝 -->
