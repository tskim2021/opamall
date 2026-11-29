<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_SKIN_URL.'/style.css">', 0);

$sus_qstr = '';
if ($sfl && $stx)
    $sus_qstr = '&amp;sfl='.urlencode($sfl).'&amp;stx='.urlencode($stx);
$sus_sort_href = $_SERVER['SCRIPT_NAME'].'?';
$sus_sort_active = $sst ? $sst : 'a.is_id';
?>

<!-- 전체 상품 사용후기 목록 시작 { -->
<div id="sct">
<div class="sct-header-card">
    <div class="sct-card-title-row"><h2 class="sct-card-title"><span><?php echo $g5['title']; ?></span><span class="sct-title-right"><span class="sct-total-count">全<?php echo (int)$total_count; ?>個</span></span></h2></div>

    <div id="sct_sortlst">
    <div id="tab-category">
        <div class="category-list">
            <span class="<?php echo ($sus_sort_active == 'a.is_id') ? 'active' : ''; ?>"><a href="<?php echo $sus_sort_href.'sst=a.is_id&amp;sod=desc'.$sus_qstr; ?>"><?php echo _t('최근등록순'); ?></a></span>
            <span class="<?php echo ($sus_sort_active == 'a.is_score') ? 'active' : ''; ?>"><a href="<?php echo $sus_sort_href.'sst=a.is_score&amp;sod=desc'.$sus_qstr; ?>"><?php echo _t('평점높은순'); ?></a></span>
            <span class="<?php echo ($sus_sort_active == 'b.it_name') ? 'active' : ''; ?>"><a href="<?php echo $sus_sort_href.'sst=b.it_name&amp;sod=asc'.$sus_qstr; ?>"><?php echo _t('상품명순'); ?></a></span>
            <span class="fake-span"></span>
        </div>
    </div>

    <form method="get" action="<?php echo $_SERVER['SCRIPT_NAME']; ?>" class="sqa-search-form">
        <a href="<?php echo $_SERVER['SCRIPT_NAME']; ?>" class="sqa-search-all"><?php echo _t('전체보기'); ?></a>
        <div class="sqa-search-controls">
        <label for="sfl" class="sound_only"><?php echo _t('검색항목'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
        <select name="sfl" id="sfl" required class="sqa-search-select">
            <option value=""><?php echo _t('선택'); ?></option>
            <option value="b.it_name"    <?php echo get_selected($sfl, "b.it_name"); ?>><?php echo _t('상품명'); ?></option>
            <option value="a.it_id"      <?php echo get_selected($sfl, "a.it_id"); ?>><?php echo _t('상품코드'); ?></option>
            <option value="a.is_subject" <?php echo get_selected($sfl, "a.is_subject"); ?>><?php echo _t('후기제목'); ?></option>
            <option value="a.is_content" <?php echo get_selected($sfl, "a.is_content"); ?>><?php echo _t('후기내용'); ?></option>
            <option value="a.is_name"    <?php echo get_selected($sfl, "a.is_name"); ?>><?php echo _t('작성자명'); ?></option>
            <option value="a.mb_id"      <?php echo get_selected($sfl, "a.mb_id"); ?>><?php echo _t('작성자아이디'); ?></option>
        </select>

        <label for="stx" class="sound_only"><?php echo _t('검색어'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
        <input type="text" name="stx" value="<?php echo $stx; ?>" id="stx" required class="sqa-search-input">
        <button type="submit" value="<?php echo _t('검색'); ?>" class="sqa-search-btn"><i class="fa fa-search" aria-hidden="true"></i><span class="sound_only"><?php echo _t('검색'); ?></span></button>
        </div>
    </form>
    </div>
</div>

<div class="rv-list-wrap">
    <ul id="grid" class="rv-grid">
        <?php
        for ($i=0; $row=sql_fetch_array($result); $i++)
        {
            $score = (int)$row['is_score'];
            $review_href = G5_SHOP_URL.'/item.php?it_id='.$row['it_id'].'#sit_use';

            $name_src = $row['mb_id'];
                        $masked_name = opamall_public_author($name_src);

            $thumb_html = get_it_image($row['it_id'], 96, 96, false, '', htmlspecialchars($row['it_name'], ENT_QUOTES));

            $content_imgs = get_editor_image($row['is_content'], false);
            $photo_src = '';
            if (!empty($content_imgs[1][0])) {
                $photo_path = parse_url($content_imgs[1][0], PHP_URL_PATH);
                $photo_src = $photo_path ? G5_URL.$photo_path : $content_imgs[1][0];
            }

            $clean_text = get_text(cut_str(strip_tags(opamall_review_body($row['is_content'])), 90));
        ?>
        <li onclick="javascript:location.href='<?php echo $review_href; ?>';">
            <div class="inner rv-card">
                <div class="rv-rating">
<?php
for ($s = 1; $s <= 5; $s++) {
    echo ($s <= $score) ? '<i class="star on"></i>' : '<i class="star off"></i>';
}
?>
                    <span class="rv-score"><?php echo $score; ?></span>
                </div>
                <div class="rv-text"><?php echo $clean_text; ?></div>
                <?php if ($photo_src) { ?>
                <div class="rv-photo"><img src="<?php echo htmlspecialchars($photo_src, ENT_QUOTES); ?>" alt="" loading="lazy"></div>
                <?php } ?>
                <div class="rv-bottom">
                    <?php if ($thumb_html) { ?>
                    <div class="rv-thumb"><?php echo $thumb_html; ?></div>
                    <?php } ?>
                    <div class="rv-bottom-info">
                        <div class="rv-product"><?php echo get_text(cut_str($row['it_name'], 40)); ?></div>
                    </div>
                </div>
                <div class="rv-author-row">
                    <span class="rv-author"><?php echo $masked_name; ?></span>
                    <span class="rv-date"><?php echo substr($row['is_time'], 0, 10); ?></span>
                </div>
                <?php echo opamall_review_badge($row['is_content']); ?>
            </div>
        </li>
        <?php }
        if ($i == 0) echo '<li class="rv-empty">'._t('자료가 없습니다.').'</li>';
        ?>
    </ul>
</div>

<?php echo get_paging($config['cf_write_pages'], $page, $total_page, "{$_SERVER['SCRIPT_NAME']}?$qstr&amp;page="); ?>

</div>
<!-- } 전체 상품 사용후기 목록 끝 -->
