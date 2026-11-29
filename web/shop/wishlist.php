<?php
include_once('./_common.php');

if(defined('G5_USE_NEW_CODE') && G5_USE_NEW_CODE) { /// new code

if (!$is_member)
    goto_url(G5_BBS_URL."/login.php?url=".urlencode(G5_SHOP_URL.'/wishlist.php'));

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/wishlist.php');
    return;
}

// 테마에 wishlist.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_wishlist_file = G5_THEME_SHOP_PATH.'/wishlist.php';
    if(is_file($theme_wishlist_file)) {
        include_once($theme_wishlist_file);
        return;
        unset($theme_wishlist_file);
    }
}

$g5['title'] = _t("위시리스트");
$shop_list_page = true;
include_once('./_head.php');
?>

<!-- 위시리스트 시작 { -->
<div id="sod_ws" class="wish-v2 wish-page-wrap">
    <?php
    if($g5['is_db_trans']) {
        require $g5['locale_path'].'/include/ml/shop'.'/wishlist.inc.1.php';
    } else {
        $sql  = " select a.wi_id, a.wi_time, b.* from {$g5['g5_shop_wish_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id ) ";
        $sql .= " where a.mb_id = '{$member['mb_id']}' order by a.wi_id desc ";
    }
    $result = sql_query($sql);
    $wi_count = sql_num_rows($result);
    ?>

    <div class="wish-v2-header">
        <h2><i class="fa fa-heart" aria-hidden="true"></i> <?php echo _t('위시리스트'); ?></h2>
        <span class="wish-v2-count"><?php echo number_format($wi_count); ?></span>
    </div>

    <?php if ($wi_count) { ?>
    <div class="product-main-10 row g-2 g-lg-4">
        <?php
        for ($i=0; $row = sql_fetch_array($result); $i++) {

            $row['it_name'] = _t($row['it_name']);
            $row['it_basic'] = _t($row['it_basic']);

            // 카드 담기용 기본(첫번째 구매가능) 세트옵션 조회
            $sql_opt = " select io_id, io_price, io_stock_qty from {$g5['g5_shop_item_option_table']}
                            where it_id = '{$row['it_id']}' and io_type = '0' and io_use = '1'
                            order by (io_stock_qty = 0) asc, io_no asc limit 1 ";
            $opt_row = sql_fetch($sql_opt);
            $has_opt = isset($opt_row['io_id']) && $opt_row['io_id'] !== '';

            if ($has_opt)
                $viewPrice = intval(($row['it_price'] + $opt_row['io_price']) / $opt_row['io_id']);
            else
                $viewPrice = intval($row['it_price']);

            $sqlB = " select avg(is_score) as is_score, count(*) as CNT from g5_shop_item_use where it_id = '{$row['it_id']}' ";
            $resultB = sql_fetch($sqlB);

            $is_soldout_item = is_soldout($row['it_id']);
        ?>
        <div class="col-6 col-lg-6 col-xl-3">
            <div class="item-main-10">
                <div class="product-img b-tl-br-radius-m">
                    <a href="./wishupdate.php?w=d&amp;wi_id=<?php echo $row['wi_id']; ?>" class="wish-badge wish-badge-active" title="<?php echo _t('삭제'); ?>" onclick="return confirm('<?php echo _t('위시리스트에서 삭제하시겠습니까?'); ?>');"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></a>
                    <a href="<?php echo shop_item_url($row['it_id']); ?>">
                        <div class="product-img-in">
                            <div class="hvr-img"></div>
                            <?php echo get_it_image($row['it_id'], 600, 600, '', '', stripslashes($row['it_name']), false); ?>
                            <div class="rgba-banner-area"><?php echo item_icon($row); ?></div>
                        </div>
                    </a>
                </div>
                <div class="product-description">
                    <div class="product-description-in">
                        <div class="product-ratings">
                            <ul>
                            <?php
                            $score = (int)$resultB['is_score'];
                            $count = (int)$resultB['CNT'];
                            for ($s = 1; $s <= 5; $s++) {
                                if ($score > 0 && $s <= $score) {
                                    echo '<li><i class="rating-selected fa fa-star on"></i></li>';
                                } else {
                                    echo '<li><i class="rating fa fa-star"></i></li>';
                                }
                            }
                            ?>
                            <span style="margin-left:5px;color:#555;">(<?php echo $count; ?>)</span>
                            </ul>
                        </div>
                        <div class="product-name en-font"><a href="<?php echo shop_item_url($row['it_id']); ?>"><?php echo stripslashes($row['it_name']); ?></a></div>
                        <div class="product-price">
                            <div class="cust-price"><?php echo display_price($viewPrice); ?></div>
                        </div>
                        <div class="wish-v2-added"><?php echo _t('보관일'); ?> : <?php echo substr($row['wi_time'], 0, 10); ?></div>

                        <?php if ($is_soldout_item) { ?>
                        <div class="wish-v2-soldout"><?php echo _t('품절'); ?></div>
                        <?php } else if ($row['it_tel_inq']) { ?>
                        <div class="wish-v2-soldout"><?php echo _t('전화문의'); ?></div>
                        <?php } else { ?>
                        <form method="post" action="./cartupdate.php" class="wish-v2-cart-form">
                            <input type="hidden" name="url" value="./wishlist.php">
                            <input type="hidden" name="it_id[]" value="<?php echo $row['it_id']; ?>">
                            <input type="hidden" name="io_type[<?php echo $row['it_id']; ?>][]" value="0">
                            <input type="hidden" name="io_id[<?php echo $row['it_id']; ?>][]" value="<?php echo $has_opt ? $opt_row['io_id'] : ''; ?>">
                            <input type="hidden" name="io_value[<?php echo $row['it_id']; ?>][]" value="<?php echo $has_opt ? '개수'.$opt_row['io_id'] : stripslashes($row['it_name']); ?>">
                            <?php if ($has_opt) { ?>
                            <input type="hidden" name="chk_io_id[<?php echo $row['it_id']; ?>][]" value="<?php echo $opt_row['io_id']; ?>">
                            <input type="hidden" name="io_price[<?php echo $row['it_id']; ?>][]" value="<?php echo $opt_row['io_price']; ?>">
                            <?php } ?>
                            <input type="hidden" name="ct_qty[<?php echo $row['it_id']; ?>][]" value="1">
                            <button type="submit" class="wish-v2-cart-btn"><i class="fa fa-shopping-cart" aria-hidden="true"></i> <?php echo _t('장바구니 담기'); ?></button>
                        </form>
                        <?php } ?>
                    </div>
                </div>
            </div>
        </div>
        <?php } ?>
    </div>
    <?php } else { ?>
    <div class="wish-v2-empty"><i class="fa fa-heart-o" aria-hidden="true"></i><?php echo _t('보관함이 비었습니다.'); ?></div>
    <?php } ?>
</div>
<!-- } 위시리스트 끝 -->

<?php
} else { /// 5.2

if (!$is_member)
    goto_url(G5_BBS_URL."/login.php?url=".urlencode(G5_SHOP_URL.'/wishlist.php'));

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/wishlist.php');
    return;
}

// 테마에 wishlist.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_wishlist_file = G5_THEME_SHOP_PATH.'/wishlist.php';
    if(is_file($theme_wishlist_file)) {
        include_once($theme_wishlist_file);
        return;
        unset($theme_wishlist_file);
    }
}

$g5['title'] = _t("위시리스트");
include_once('./_head.php');
?>

<!-- 위시리스트 시작 { -->
<div id="sod_ws">

    <form name="fwishlist" method="post" action="./cartupdate.php">
    <input type="hidden" name="act"       value="multi">
    <input type="hidden" name="sw_direct" value="">
    <input type="hidden" name="prog"      value="wish">

    <div class="tbl_head01 tbl_wrap">
        <table>
        <thead>
        <tr>
            <th scope="col"><?php echo _t('선택'); ?></th>
            <th scope="col"><?php echo _t('이미지'); ?></th>
            <th scope="col"><?php echo _t('상품명'); ?></th>
            <th scope="col"><?php echo _t('보관일시'); ?></th>
            <th scope="col"><?php echo _t('삭제'); ?></th>
        </tr>
        </thead>
        <tbody>
        <?php
        if($g5['is_db_trans']) {
            require $g5['locale_path'].'/include/ml/shop'.'/wishlist.inc.2.php';
        } else {
            $sql  = " select a.wi_id, a.wi_time, b.* from {$g5['g5_shop_wish_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id ) ";
            $sql .= " where a.mb_id = '{$member['mb_id']}' order by a.wi_id desc ";
        }
        $result = sql_query($sql);
        for ($i=0; $row = sql_fetch_array($result); $i++) {

            $out_cd = '';
            $sql = " select count(*) as cnt from {$g5['g5_shop_item_option_table']} where it_id = '{$row['it_id']}' and io_type = '0' ";
            $tmp = sql_fetch($sql);
            if($tmp['cnt'])
                $out_cd = 'no';

            $it_price = get_price($row);

            if ($row['it_tel_inq']) $out_cd = 'tel_inq';

            $image = get_it_image($row['it_id'], 70, 70);
        ?>

        <tr>
            <td class="td_chk">
                <?php
                // 품절검사
                if(is_soldout($row['it_id']))
                {
                ?>
                <?php echo _t('품절'); ?>
                <?php } else { //품절이 아니면 체크할수 있도록한다 ?>
                <label for="chk_it_id_<?php echo $i; ?>" class="sound_only"><?php echo _t($row['it_name']); ?></label>
                <input type="checkbox" name="chk_it_id[<?php echo $i; ?>]" value="1" id="chk_it_id_<?php echo $i; ?>" onclick="out_cd_check(this, '<?php echo $out_cd; ?>');">
                <?php } ?>
                <input type="hidden" name="it_id[<?php echo $i; ?>]" value="<?php echo $row['it_id']; ?>">
                <input type="hidden" name="io_type[<?php echo $row['it_id']; ?>][0]" value="0">
                <input type="hidden" name="io_id[<?php echo $row['it_id']; ?>][0]" value="">
                <input type="hidden" name="io_value[<?php echo $row['it_id']; ?>][0]" value="<?php echo $row['it_name']; ?>">
                <input type="hidden"   name="ct_qty[<?php echo $row['it_id']; ?>][0]" value="1">
            </td>
            <td class="sod_ws_img"><?php echo $image; ?></td>
            <td><a href="./item.php?it_id=<?php echo $row['it_id']; ?>"><?php echo stripslashes(_t($row['it_name'])); ?></a></td>
            <td class="td_datetime"><?php echo $row['wi_time']; ?></td>
            <td class="td_mngsmall"><a href="./wishupdate.php?w=d&amp;wi_id=<?php echo $row['wi_id']; ?>"><?php echo _t('삭제'); ?></a></td>
        </tr>
        <?php
        }

        if ($i == 0)
            echo '<tr><td colspan="5" class="empty_table">'._t('보관함이 비었습니다.').'</td></tr>';
        ?>
        </tr>
        </tbody>
        </table>
    </div>

    <div id="sod_ws_act">
        <button type="submit" class="btn01" onclick="return fwishlist_check(document.fwishlist,'');"><?php echo _t('장바구니 담기'); ?></button>
        <button type="submit" class="btn02" onclick="return fwishlist_check(document.fwishlist,'direct_buy');"><?php echo _t('주문하기'); ?></button>
    </div>
    </form>
</div>

<script>
<!--
    function out_cd_check(fld, out_cd)
    {
        if (out_cd == 'no'){
            alert("<?php echo _t('옵션이 있는 상품입니다.'); ?>\n\n<?php echo _t('상품을 클릭하여 상품페이지에서 옵션을 선택한 후 주문하십시오.'); ?>");
            fld.checked = false;
            return;
        }

        if (out_cd == 'tel_inq'){
            alert("<?php echo _t('이 상품은 전화로 문의해 주십시오.'); ?>\n\n<?php echo _t('장바구니에 담아 구입하실 수 없습니다.'); ?>");
            fld.checked = false;
            return;
        }
    }

    function fwishlist_check(f, act)
    {
        var k = 0;
        var length = f.elements.length;

        for(i=0; i<length; i++) {
            if (f.elements[i].checked) {
                k++;
            }
        }

        if(k == 0)
        {
            alert("<?php echo _t('상품을 하나 이상 체크 하십시오'); ?>");
            return false;
        }

        if (act == "direct_buy")
        {
            f.sw_direct.value = 1;
        }
        else
        {
            f.sw_direct.value = 0;
        }

        return true;
    }
//-->
</script>
<!-- } 위시리스트 끝 -->

<?php
} /// 5.2
?>
<?php
include_once('./_tail.php');
?>
