<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_SKIN_URL.'/style.css">', 0);
?>

<!-- 위시리스트 간략 보기 시작 { -->
<aside id="swish" class="op-area">
    <h2><?php echo _t('위시리스트'); ?></h2>
    <ul class="list-unstyled">
    <?php
    $wishlist_datas = get_wishlist_datas($member['mb_id'], true);
    $i = 0;
    foreach( (array) $wishlist_datas as $row )
    {
        if( !$row['it_id'] ) continue;

        echo '<li>';
        $it_name = get_text($row['it_name']);
        // 이미지로 할 경우
        $it_img = get_it_image($row['it_id'], 60, 60, true);
        echo '<div class="prd-img">'.$it_img.'</div>';
        echo '<a href="'.G5_SHOP_URL.'/item.php?it_id='.$row['it_id'].'">'._t($it_name).'</a>';
        //echo '<a href="'.G5_SHOP_URL.'/wishlist.php">'.$it_name.'</a>';
        echo '</li>';
        $i++;
    }   //end foreach

    if ($i==0)
        echo '<li class="li-empty">'._t('위시리스트 없음').'</li>'.PHP_EOL;
?>
    </ul>
    <a href="<?php echo G5_SHOP_URL; ?>/wishlist.php" class="btn-e btn-e-sm btn-e-block btn-e-dark btn-e-brd"><?php echo _t('위시리스트 더보기'); ?></a>
</aside>
