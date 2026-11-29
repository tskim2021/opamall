<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_SKIN_URL.'/style.css">', 0);
?>

<!-- 장바구니 간략 보기 시작 { -->
<aside id="sbsk" class="op-area">
    <h2><?php echo _t('장바구니'); ?></h2>
    <form name="skin_frmcartlist" id="skin_sod_bsk_list" method="post" action="<?php echo G5_SHOP_URL.'/cartupdate.php'; ?>">
    <ul class="list-unstyled">
    <?php
    $cart_datas = get_boxcart_datas(true);
    $i = 0;
    foreach($cart_datas as $row)
    {
        if( !$row['it_id'] ) continue;

        echo '<li>';
        $it_name = get_text($row['it_name']);
        // 이미지로 할 경우
        $it_img = get_it_image($row['it_id'], 60, 60, true);
        echo '<a href="'.G5_SHOP_URL.'/cart.php">'._t($it_name).'</a>';
         echo '<div class="prd-img">'.$it_img.'</div>';
        echo '</li>';

        echo '<input type="hidden" name="act" value="buy" >';
        echo '<input type="hidden" name="ct_chk['.$i.']" value="1" >';
        echo '<input type="hidden" name="it_id['.$i.']" value="'.$row['it_id'].'">';
        echo '<input type="hidden" name="it_name['.$i.']"  value="'._t($it_name).'">';

        $i++;
    }   //end foreach

    if ($i==0)
        echo '<li class="li-empty">'._t('장바구니 상품 없음').'</li>'.PHP_EOL;
    ?>
    </ul>
    <?php if($i){ ?><button type="submit" class="btn-e btn-e-sm btn-e-block btn-e-crimson m-b-5"><?php echo _t('바로구매'); ?></button><?php } ?>
    <a href="<?php echo G5_SHOP_URL; ?>/cart.php" class="btn-e btn-e-sm btn-e-block btn-e-dark btn-e-brd"><?php echo _t('장바구니 바로가기'); ?></a>
    </form>
</aside>
<!-- } 장바구니 간략 보기 끝 -->

