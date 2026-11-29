<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

$sct_sort_href = $_SERVER['SCRIPT_NAME'].'?';
if($ca_id)
    $sct_sort_href .= 'ca_id='.$ca_id;
else if($ev_id)
    $sct_sort_href .= 'ev_id='.$ev_id;
else if($type)
    $sct_sort_href .= 'type='.$type;
if($skin && !$type)
    $sct_sort_href .= '&amp;skin='.$skin;
$sct_sort_href .= '&amp;sort=';

$sct_sort_active = $sort ? $sort : 'it_sum_qty';

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_CSS_URL.'/style.css">', 0);
?>

<!-- 상품 정렬 선택 시작 { -->
<section id="sct_sort">
    <h2><?php echo _t('상품 정렬'); ?></h2>
    <style>
        /* native scroll fallback now that the sly.js plugin (dead external CDN) is gone */
        #tab-category { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
        #tab-category::-webkit-scrollbar { display: none; }
        #tab-category .category-list { display: flex; flex-wrap: nowrap; }
    </style>

    <!-- <ul>
        <li><a href="<?php echo $sct_sort_href; ?>it_price&amp;sortodr=asc"><?php echo _t('낮은가격순'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_price&amp;sortodr=desc"><?php echo _t('높은가격순'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_name&amp;sortodr=asc"><?php echo _t('상품명순'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_type1&amp;sortodr=desc"><?php echo _t('히트상품'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_type2&amp;sortodr=desc"><?php echo _t('추천상품'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_type3&amp;sortodr=desc"><?php echo _t('최신상품'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_type4&amp;sortodr=desc"><?php echo _t('인기상품'); ?></a></li>
        <li><a href="<?php echo $sct_sort_href; ?>it_type5&amp;sortodr=desc"><?php echo _t('할인상품'); ?></a></li>
    </ul> -->
    <div id="tab-category">
        <div class="category-list">
            <span class="<?php echo ($sct_sort_active == 'it_sum_qty') ? 'active' : ''; ?>"><a href="<?php echo $sct_sort_href; ?>it_sum_qty&amp;sortodr=desc"><?php echo _t('판매많은순'); ?></a></span>
            <!--<span><a href="<?php echo $sct_sort_href; ?>it_price&amp;sortodr=asc"><?php echo _t('낮은가격순'); ?></a></span>
            <span><a href="<?php echo $sct_sort_href; ?>it_price&amp;sortodr=desc"><?php echo _t('높은가격순'); ?></a></span>-->
            <span class="<?php echo ($sct_sort_active == 'it_use_avg') ? 'active' : ''; ?>"><a href="<?php echo $sct_sort_href; ?>it_use_avg&amp;sortodr=desc"><?php echo _t('평점높은순'); ?></a></span>
            <span class="<?php echo ($sct_sort_active == 'it_use_cnt') ? 'active' : ''; ?>"><a href="<?php echo $sct_sort_href; ?>it_use_cnt&amp;sortodr=desc"><?php echo _t('후기많은순'); ?></a></span>
            <span class="<?php echo ($sct_sort_active == 'it_update_time') ? 'active' : ''; ?>"><a href="<?php echo $sct_sort_href; ?>it_update_time&amp;sortodr=desc"><?php echo _t('최근등록순'); ?></a></span>
            <span class="fake-span"></span>
        </div>
        <div class="controls">
            <button class="btn prev"><i class="fa fa-caret-left"></i></button>
            <button class="btn next"><i class="fa fa-caret-right"></i></button>
        </div>
    </div>
    <div class="tab-category-divider"></div>
    <script>
        // NOTE: this used to load a drag/scroll plugin ("sly") from https://centcc.iwinv.net/,
        // an unrelated external CDN whose DNS no longer resolves. Every load of this page was
        // stalling ~22s waiting on that dead request. Replaced with plain CSS horizontal
        // scrolling (see .category-list overflow-x in shop.css) — no external dependency.
        $(function() {
            var $frame = $('#tab-category');
            var $wrap  = $frame.parent();
            var tabWidth = $frame.width();
            var categoryWidth = $('.category-list').width();
            if (tabWidth < categoryWidth) {
                $('.controls').show();
                $wrap.find('.prev').on('click', function () {
                    $frame.animate({ scrollLeft: '-=150' }, 200);
                });
                $wrap.find('.next').on('click', function () {
                    $frame.animate({ scrollLeft: '+=150' }, 200);
                });
            }
        });
    </script>
</section>
<!-- } 상품 정렬 선택 끝 -->
