<?php
include_once('./_common.php');

if(defined('G5_USE_HOOK_CODE') && G5_USE_HOOK_CODE) { /// hook code

include_once(G5_SHOP_PATH.'/settle_naverpay.inc.php');

// 보관기간이 지난 상품 삭제
cart_item_clean();

// cart id 설정
set_cart_id($sw_direct);

$s_cart_id = get_session('ss_cart_id');
// 선택필드 초기화
$sql = " update {$g5['g5_shop_cart_table']} set ct_select = '0' where od_id = '$s_cart_id' ";
sql_query($sql);

$cart_action_url = G5_SHOP_URL.'/cartupdate.php';

if(function_exists('before_check_cart_price')) {
    before_check_cart_price($s_cart_id, true, true, true);
}

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/cart.php');
    return;
}

// 테마에 cart.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {

	//echo "111111111111111111";

    $theme_cart_file = G5_THEME_SHOP_PATH.'/cart.php';

	echo $theme_cart_file; 

    if(is_file($theme_cart_file)) {

		echo "222222222222222";
		exit;
        include_once($theme_cart_file);
        return;
        unset($theme_cart_file);
    }
}

$g5['title'] = _t('장바구니');
include_once('./_head.php');

echo "33333333333333333333";
exit;
?>

<!-- 장바구니 시작 { -->
<script src="<?php echo G5_JS_URL; ?>/shop.js"></script>
<script src="<?php echo G5_JS_URL; ?>/shop.override.js"></script>

<div id="sod_bsk" class="od_prd_list">

    <form name="frmcartlist" id="sod_bsk_list" class="2017_renewal_itemform" method="post" action="<?php echo $cart_action_url; ?>">
    <div class="tbl_head03 tbl_wrap">
        <table>
        <thead>
        <tr>
            <th scope="col" class="chk_box">
                <input type="checkbox" name="ct_all" value="1" id="ct_all" checked="checked" class="selec_chk">
                <label for="ct_all"><span></span><b class="sound_only"><?php echo _t('상품 전체'); ?></b></label>
            </th>
            <th scope="col"><?php echo _t('상품명'); ?></th>
            <th scope="col"><?php echo _t('총수량'); ?></th>
            <th scope="col"><?php echo _t('판매가'); ?></th>
            <th scope="col"><?php echo _t('포인트'); ?></th>
            <th scope="col"><?php echo _t('배송비'); ?></th>
            <th scope="col"><?php echo _t('소계'); ?></th>
        </tr>
        </thead>
        <tbody>
        <?php
        $tot_point = 0;
        $tot_sell_price = 0;

        // $s_cart_id 로 현재 장바구니 자료 쿼리
        $sql = " select a.ct_id,
                        a.it_id,
                        a.it_name,
                        a.ct_price,
                        a.ct_point,
                        a.ct_qty,
                        a.ct_status,
                        a.ct_send_cost,
                        a.it_sc_type,
                        b.ca_id,
                        b.ca_id2,
                        b.ca_id3
                   from {$g5['g5_shop_cart_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id )
                  where a.od_id = '$s_cart_id' ";
        $sql .= " group by a.it_id ";
        $sql .= " order by a.ct_id ";
        $result = sql_query($sql);

        $it_send_cost = 0;

        for ($i=0; $row=sql_fetch_array($result); $i++)
        {
            // 합계금액 계산
            $sql = " select SUM(IF(io_type = 1, (io_price * ct_qty), ((ct_price + io_price) * ct_qty))) as price,
                            SUM(ct_point * ct_qty) as point,
                            SUM(ct_qty) as qty
                        from {$g5['g5_shop_cart_table']}
                        where it_id = '{$row['it_id']}'
                          and od_id = '$s_cart_id' ";
            $sum = sql_fetch($sql);

            if ($i==0) { // 계속쇼핑
                $continue_ca_id = $row['ca_id'];
            }

            $a1 = '<a href="'.shop_item_url($row['it_id']).'" class="prd_name"><b>';
            $a2 = '</b></a>';
            $image = get_it_image($row['it_id'], 80, 80);

            $it_name = $a1 . stripslashes(_t($row['it_name'])) . $a2;
            $it_options = print_item_options($row['it_id'], $s_cart_id);
            if($it_options) {
                $mod_options = '<div class="sod_option_btn"><button type="button" class="mod_options">'._t('선택사항수정').'</button></div>';
                //$it_name .= '<div class="sod_opt">'.$it_options.'</div>'; 
            }

            // 배송비
            switch($row['ct_send_cost'])
            {
                case 1:
                    $ct_send_cost = _t('착불');
                    break;
                case 2:
                    $ct_send_cost = _t('무료');
                    break;
                default:
                    $ct_send_cost = _t('선불');
                    break;
            }

            // 조건부무료
            if($row['it_sc_type'] == 2) {
                $sendcost = get_item_sendcost($row['it_id'], $sum['price'], $sum['qty'], $s_cart_id);

                if($sendcost == 0)
                    $ct_send_cost = _t('무료');
            }

            $point      = $sum['point'];
            $sell_price = $sum['price'];
        ?>

        <tr>
            <td class="td_chk chk_box">
                <input type="checkbox" name="ct_chk[<?php echo $i; ?>]" value="1" id="ct_chk_<?php echo $i; ?>" checked="checked" class="selec_chk">
            	<label for="ct_chk_<?php echo $i; ?>"><span></span><b class="sound_only"><?php echo _t('상품'); ?></b></label>
            </td> 
            
            <td class="td_prd">
                <div class="sod_img"><a href="<?php echo shop_item_url($row['it_id']); ?>"><?php echo $image; ?></a></div>
                <div class="sod_name">
                    <input type="hidden" name="it_id[<?php echo $i; ?>]" value="<?php echo $row['it_id']; ?>">
                    <input type="hidden" name="it_name[<?php echo $i; ?>]" value="<?php echo get_text($row['it_name']); ?>">
                   111<?php echo $it_name; //$mod_options ?> 222
                </div>
            </td>
            <td class="td_num"><?php echo number_format($sum['qty']); ?></td>
            <td class="td_numbig"><?php echo number_format(_cc($row['ct_price']), $g5['decimal_point']); ?></td>
            <td class="td_numbig"><?php echo number_format($point); ?></td>
            <td class="td_dvr"><?php echo $ct_send_cost; ?></td>
            <td class="td_numbig text_right"><span id="sell_price_<?php echo $i; ?>" class="total_prc"><?php echo number_format(_cc($sell_price), $g5['decimal_point']); ?></span></td>
        </tr>

        <?php
            $tot_point      += $point;
            $tot_sell_price += $sell_price;
        } // for 끝

        if ($i == 0) {
            echo '<tr><td colspan="7" class="empty_table">'._t('장바구니에 담긴 상품이 없습니다.').'</td></tr>';
        } else {
            // 배송비 계산
            $send_cost = get_sendcost($s_cart_id, 0);
        }
        ?>
        </tbody>
        </table>
        <div class="btn_cart_del">
            <button type="button" onclick="return form_check('seldelete');"><?php echo _t('선택삭제'); ?></button>
            <button type="button" onclick="return form_check('alldelete');"><?php echo _t('비우기'); ?></button>
        </div>
    </div>

    <?php
    $tot_price = $tot_sell_price + $send_cost; // 총계 = 주문상품금액합계 + 배송비
    if ($tot_price > 0 || $send_cost > 0) {
    ?>
    <div id="sod_bsk_tot">
        <ul>
            <li class="sod_bsk_dvr">
                <span><?php echo _t('배송비'); ?></span>
                <strong><?php echo number_format(_cc($send_cost), $g5['decimal_point']); ?></strong> <?php echo _t('원'); ?>
            </li>

            <li class="sod_bsk_pt">
                <span><?php echo _t('포인트'); ?></span>
                <strong><?php echo number_format($tot_point); ?></strong> <?php echo _t('점'); ?>
            </li>

            <li class="sod_bsk_cnt">
                <span><?php echo _t('총계').' '._t('가격'); ?></span>
                <strong><?php echo number_format(_cc($tot_price), $g5['decimal_point']); ?></strong> <?php echo _t('원'); ?> 
            </li>
        </ul>
    </div>
    <?php } ?>

    <div id="sod_bsk_act">
        <?php if ($i == 0) { ?>
        <a href="<?php echo G5_SHOP_URL; ?>/" class="btn01"><?php echo _t('쇼핑 계속하기'); ?></a>
        <?php } else { ?>
        <input type="hidden" name="url" value="./orderform.php">
        <input type="hidden" name="records" value="<?php echo $i; ?>">
        <input type="hidden" name="act" value="">
        <a href="<?php echo shop_category_url($continue_ca_id); ?>" class="btn01"><?php echo _t('쇼핑 계속하기'); ?></a>
        <button type="button" onclick="return form_check('buy');" class="btn_submit"><?php echo _t('주문하기'); ?></button>

        <?php if ($naverpay_button_js) { ?>
        <div class="cart-naverpay"><?php echo $naverpay_request_js.$naverpay_button_js; ?></div>
        <?php } ?>
        <?php } ?>
    </div>
    </form>
</div>

<script>
$(function() {
    var close_btn_idx;

    // 선택사항수정
    $(".mod_options").click(function() {
        var it_id = $(this).closest("tr").find("input[name^=it_id]").val();
        var $this = $(this);
        close_btn_idx = $(".mod_options").index($(this));

        $.post(
            "./cartoption.php",
            { it_id: it_id },
            function(data) {
                $("#mod_option_frm").remove();
                $this.after("<div id=\"mod_option_frm\"></div><div class=\"mod_option_bg\"></div>");
                $("#mod_option_frm").html(data);
                price_calculate();
            }
        );
    });

    // 모두선택
    $("input[name=ct_all]").click(function() {
        if($(this).is(":checked"))
            $("input[name^=ct_chk]").attr("checked", true);
        else
            $("input[name^=ct_chk]").attr("checked", false);
    });

    // 옵션수정 닫기
    $(document).on("click", "#mod_option_close", function() {
        $("#mod_option_frm, .mod_option_bg").remove();
        $(".mod_options").eq(close_btn_idx).focus();
    });
    $("#win_mask").click(function () {
        $("#mod_option_frm").remove();
        $(".mod_options").eq(close_btn_idx).focus();
    });

});

function fsubmit_check(f) {
    if($("input[name^=ct_chk]:checked").length < 1) {
        alert("<?php echo _t('구매하실 상품을 하나이상 선택해 주십시오.'); ?>");
        return false;
    }

    return true;
}

function form_check(act) {
    var f = document.frmcartlist;
    var cnt = f.records.value;

    if (act == "buy")
    {
        if($("input[name^=ct_chk]:checked").length < 1) {
            alert("<?php echo _t('주문하실 상품을 하나이상 선택해 주십시오.'); ?>");
            return false;
        }

        f.act.value = act;
        f.submit();
    }
    else if (act == "alldelete")
    {
        f.act.value = act;
        f.submit();
    }
    else if (act == "seldelete")
    {
        if($("input[name^=ct_chk]:checked").length < 1) {
            alert("<?php echo _t('삭제하실 상품을 하나이상 선택해 주십시오.'); ?>");
            return false;
        }

        f.act.value = act;
        f.submit();
    }

    return true;
}
</script>
<!-- } 장바구니 끝 -->

<?php
} else if(defined('G5_USE_NEW_CODE') && G5_USE_NEW_CODE) { /// new code



include_once(G5_SHOP_PATH.'/settle_naverpay.inc.php');

// 보관기간이 지난 상품 삭제
cart_item_clean();

// cart id 설정
set_cart_id($sw_direct);

$s_cart_id = get_session('ss_cart_id');
// 선택필드 초기화
$sql = " update {$g5['g5_shop_cart_table']} set ct_select = '0' where od_id = '$s_cart_id' ";
sql_query($sql);

$cart_action_url = G5_SHOP_URL.'/cartupdate.php';

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/cart.php');
    return;
}

// 테마에 cart.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {

	//echo "222222222222222222".G5_THEME_SHOP_PATH.'/cart.php';
    $theme_cart_file = G5_THEME_SHOP_PATH.'/cart.php';
    if(is_file($theme_cart_file)) {

		//echo "1111111111111";
        include_once($theme_cart_file);
        return;
        unset($theme_cart_file);
    }
}

//여기 지나감
//echo "2222";

$g5['title'] = _t('장바구니');
$shop_list_page = true;
include_once('./_head.php');
?>


<!-- 장바구니 시작 { -->
<script src="<?php echo G5_JS_URL; ?>/shop.js"></script>
<script src="<?php echo G5_JS_URL; ?>/shop.override.js"></script>

<div class="cart-page-wrap">
<div class="shop-cart cart-v2">
    <form name="frmcartlist" id="sod_bsk_list" class="2017_renewal_itemform" method="post" action="<?php echo $cart_action_url; ?>">
        <?php
        $tot_point = 0;
        $tot_sell_price = 0;

        // $s_cart_id 로 현재 장바구니 자료 쿼리
        if($g5['is_db_trans'])
            require $g5['locale_path'].'/include/ml/shop'.'/cart.inc.1.php';
        else
            $sql = " select a.ct_id,
                        a.it_id,
                        a.it_name,
                        a.ct_price,
                        a.ct_point,
                        a.ct_qty,
                        a.ct_status,
                        a.ct_send_cost,
                        a.it_sc_type,
                        b.ca_id,
                        b.ca_id2,
                        b.ca_id3,
						a.io_id,
						a.io_price,
						a.io_type
                   from {$g5['g5_shop_cart_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id )
                  where a.od_id = '$s_cart_id' ";
        $sql .= " group by a.it_id, a.io_id ";
        $sql .= " order by a.ct_id ";
        $result = sql_query($sql);
        $cart_item_count = sql_num_rows($result);

        $it_send_cost = 0;
        ?>

        <div class="cart-v2-header">
            <h2><i class="fa fa-shopping-basket" aria-hidden="true"></i> <?php echo _t('장바구니'); ?> <?php if ($cart_item_count) { ?><span class="cart-v2-count"><?php echo $cart_item_count; ?>点</span><?php } ?></h2>
        </div>

        <div class="cart-v2-layout">
        <div class="cart-v2-left">

        <?php if ($cart_item_count) { ?>
        <div class="cart-v2-toolbar">
            <label class="cart-v2-selectall" for="ct_all">
                <input type="checkbox" name="ct_all" value="1" id="ct_all" checked="checked">
                <span class="cart-v2-checkbox"></span>
                <?php echo _t('전체선택'); ?>
            </label>
            <div class="cart-v2-toolbar-btns">
                <button type="button" class="cart-v2-btn-outline" onclick="return form_check('seldelete');"><i class="fa fa-trash-o" aria-hidden="true"></i> <?php echo _t('선택삭제'); ?></button>
                <button type="button" class="cart-v2-btn-outline" onclick="return form_check('alldelete');"><i class="fa fa-times" aria-hidden="true"></i> <?php echo _t('비우기'); ?></button>
            </div>
        </div>
        <?php } ?>

        <div class="cart-v2-list">
            <?php
            for ($i=0; $row=sql_fetch_array($result); $i++)
            {
                // 합계금액 계산 (같은 상품이라도 옵션/묶음구매 단위(io_id)가 다르면 별도로 집계)
                // 주의: io_type=0(묶음구매 옵션)에서는 io_price가 이미 그 옵션 1건의 총액이고
                // ct_qty는 박스 수 표기를 겸하므로 ct_qty를 곱하면 안 됨 (곱하면 중복 계산되어 과청구됨)
                // buy_cnt: 같은 옵션(묶음)을 몇 번 담았는지 (행 개수)
				$sql = " select SUM(IF(io_type = 1, (io_price * ct_qty), ((ct_price + io_price)))) as price,
                    SUM(ct_point * ct_qty) as point,
                    SUM(ct_qty) as qty,
                    COUNT(*) as buy_cnt
                from {$g5['g5_shop_cart_table']}
                where it_id = '{$row['it_id']}'
                  and io_id = '{$row['io_id']}'
                  and od_id = '$s_cart_id' ";

                $sum = sql_fetch($sql);

                if ($i==0) { // 계속쇼핑
                    $continue_ca_id = $row['ca_id'];
                }

                $a1 = '<a href="./item.php?it_id='.$row['it_id'].'" class="prd_name">';
                $a2 = '</a>';
                $image = get_it_image($row['it_id'], 80, 80);

                $it_name = $a1 . stripslashes(_t($row['it_name'])) . $a2;
                $it_options = print_item_options($row['it_id'], $s_cart_id, $row['io_id']);
                if($it_options) {
                    $mod_options = '<div class="sod_option_btn"><button type="button" class="mod_options">'._t('선택사항수정').'</button></div>';
                }

                // 배송비
                switch($row['ct_send_cost'])
                {
                    case 1:
                        $ct_send_cost = _t('착불');
                        break;
                    case 2:
                        $ct_send_cost = _t('무료');
                        break;
                    default:
                        $ct_send_cost = _t('선불');
                        break;
                }

                // 조건부무료
                if($row['it_sc_type'] == 2) {
                    $sendcost = get_item_sendcost($row['it_id'], $sum['price'], $sum['qty'], $s_cart_id);

                    if($sendcost == 0)
                        $ct_send_cost = _t('무료');
                }

                $point      = $sum['point'];
                $sell_price = $sum['price'];
            ?>

            <div class="cart-v2-row" data-it-id="<?php echo $row['it_id']; ?>" data-io-id="<?php echo $row['io_id']; ?>">
                <label class="cart-v2-row-chk" for="ct_chk_<?php echo $i; ?>">
                    <input type="checkbox" name="ct_chk[<?php echo $i; ?>]" value="1" id="ct_chk_<?php echo $i; ?>" class="cart-v2-chk-input" checked="checked">
                    <span class="cart-v2-checkbox"></span>
                    <span class="sound_only"><?php echo _t('상품'); ?></span>
                </label>

                <a class="cart-v2-thumb" href="./item.php?it_id=<?php echo $row['it_id']; ?>"><?php echo $image; ?></a>

                <div class="cart-v2-prd-info">
					<input type="hidden" name="it_id[<?php echo $i; ?>]"    value="<?php echo $row['it_id']; ?>">
					<input type="hidden" name="it_name[<?php echo $i; ?>]"  value="<?php echo get_text($row['it_name']); ?>">
					<input type="hidden" name="cart_io_id[<?php echo $i; ?>]" value="<?php echo $row['io_id']; ?>">
                    <div class="cart-v2-prd-name"><?php echo $it_name; ?></div>
                    <?php $is_bundle_opt = ($row['io_type'] == 0 && $row['io_id'] !== ''); ?>
                    <?php if ($it_options) { ?>
                    <?php if (!$is_bundle_opt) { ?>
                    <div class="cart-v2-options"><?php echo $it_options; ?></div>
                    <?php } ?>
                    <?php echo $mod_options; ?>
                    <?php } ?>
                    <div class="cart-v2-prd-meta">
                        <?php if ($is_bundle_opt) { ?>
                        <span><?php echo get_text($row['io_id']); ?><?php echo _t('箱', $lang); ?><?php if ($sum['buy_cnt'] > 1) { ?> × <?php echo number_format($sum['buy_cnt']); ?><?php } ?> ・ <?php echo number_format(_cc($sell_price), $g5['decimal_point']); ?> <?php echo _t('원'); ?></span>
                        <?php } else { ?>
                        <span><?php echo number_format($sum['qty']); ?><?php echo _t('개'); ?></span>
                        <?php } ?>
                        <span class="cart-v2-ship-badge"><?php echo $ct_send_cost; ?></span>
                        <?php if ($point > 0) { ?><span><?php echo _t('포인트'); ?> <?php echo number_format($point); ?><?php echo _t('점'); ?></span><?php } ?>
                    </div>
                </div>

                <div class="cart-v2-row-price">
                    <span id="sell_price_<?php echo $i; ?>" class="total_prc cart-v2-subtotal"><?php echo number_format(_cc($sell_price), $g5['decimal_point']); ?></span><span class="cart-v2-row-price-unit"><?php echo _t('원'); ?></span>
                </div>
            </div>

            <?php
                $tot_point      += $point;
                $tot_sell_price += $sell_price;
            } // for 끝

            if ($i == 0) {
                echo '<div class="cart-v2-empty"><i class="fa fa-shopping-basket" aria-hidden="true"></i>'._t('장바구니에 담긴 상품이 없습니다.').'</div>';
            } else {
                // 배송비 계산
                $send_cost = get_sendcost($s_cart_id, 0);
            }
            ?>
        </div>

        <?php if ($i == 0) { ?>
        <div class="cart-v2-empty-actions">
            <a href="<?php echo G5_SHOP_URL; ?>/" class="cart-v2-btn-secondary"><i class="fa fa-arrow-left" aria-hidden="true"></i> <?php echo _t('쇼핑 계속하기'); ?></a>
        </div>
        <?php } ?>

        </div>
        <?php // cart-v2-left 끝 ?>

        <?php
        $tot_price = $tot_sell_price + $send_cost; // 총계 = 주문상품금액합계 + 배송비
        if ($i > 0) {
        ?>
        <div class="cart-v2-summary-side">
            <div class="cart-v2-summary-card">
                <h3><?php echo _t('ご注文概要'); ?></h3>
                <ul class="cart-v2-summary-list">
                    <li><span><?php echo _t('商品金額'); ?></span><strong id="cart_sum_product"><span class="val"><?php echo number_format(_cc($tot_sell_price), $g5['decimal_point']); ?></span><span class="unit"><?php echo _t('원'); ?></span></strong></li>
                    <li><span><?php echo _t('배송비'); ?></span><strong id="cart_sum_ship"><span class="val"><?php echo number_format(_cc($send_cost), $g5['decimal_point']); ?></span><span class="unit"><?php echo _t('원'); ?></span></strong></li>
                    <li id="cart_sum_point_row"<?php echo ($tot_point > 0) ? '' : ' style="display:none"'; ?>><span><?php echo _t('포인트'); ?></span><strong id="cart_sum_point"><span class="val"><?php echo number_format($tot_point); ?></span><span class="unit"><?php echo _t('점'); ?></span></strong></li>
                </ul>
                <div class="cart-v2-summary-total">
                    <span><?php echo _t('총계').' '._t('가격'); ?></span>
                    <strong class="cart-total-price" id="cart_sum_total"><span class="val"><?php echo number_format(_cc($tot_price), $g5['decimal_point']); ?></span><span class="unit"><?php echo _t('원'); ?></span></strong>
                </div>

                <input type="hidden" name="url" value="./orderform.php">
                <input type="hidden" name="records" value="<?php echo $i; ?>">
                <input type="hidden" name="act" value="">
                <button type="button" onclick="return form_check('buy');" class="cart-v2-btn-primary"><i class="fa fa-bolt" aria-hidden="true"></i> <?php echo _t('주문하기'); ?></button>
                <a href="<?php echo G5_SHOP_URL; ?>/list.php?ca_id=<?php echo $continue_ca_id; ?>" class="cart-v2-btn-secondary"><?php echo _t('쇼핑 계속하기'); ?></a>

                <?php if ($naverpay_button_js) { ?>
                <div class="cart-naverpay"><?php echo $naverpay_request_js.$naverpay_button_js; ?></div>
                <?php } ?>
            </div>
        </div>
        <?php } ?>

        </div>
        <?php // cart-v2-layout 끝 ?>

    </form>

</div>
</div>

<script>
$(function() {
    var close_btn_idx;

    // 선택사항수정
    $(".mod_options").click(function() {
        var it_id = $(this).closest(".cart-v2-row").find("input[name^=it_id]").val();
        var $this = $(this);
        close_btn_idx = $(".mod_options").index($(this));

        $.post(
            "./cartoption.php",
            { it_id: it_id },
            function(data) {
                $("#mod_option_frm").remove();
                $this.after("<div id=\"mod_option_frm\"></div>");
                $("#mod_option_frm").html(data);
                price_calculate();
            }
        );
    });

    // 모두선택
    $("input[name=ct_all]").click(function() {
        if($(this).is(":checked"))
            $("input[name^=ct_chk]").attr("checked", true);
        else
            $("input[name^=ct_chk]").attr("checked", false);

        recalc_cart_summary();
    });

    // 개별 선택 시 주문요약 재계산
    $(".cart-v2-chk-input").on("change", function() {
        recalc_cart_summary();
    });

    // 옵션수정 닫기
    $(document).on("click", "#mod_option_close", function() {
        $("#mod_option_frm").remove();
        $(".mod_options").eq(close_btn_idx).focus();
    });
    $("#win_mask").click(function () {
        $("#mod_option_frm").remove();
        $(".mod_options").eq(close_btn_idx).focus();
    });

});

// 체크된 상품만 기준으로 주문요약(상품금액/배송비/포인트/합계)을 서버에서 다시 계산
// (연속 클릭 디바운스 + 응답 순서 역전 방지를 위한 시퀀스 가드)
var cart_calc_seq = 0;
var cart_calc_timer = null;
function recalc_cart_summary() {
    clearTimeout(cart_calc_timer);
    cart_calc_timer = setTimeout(function() {
        var my_seq = ++cart_calc_seq;

        // 같은 상품이라도 옵션(io_id)별로 줄이 나뉘어 있으므로 it_id/io_id 쌍으로 전달
        var it_ids = [];
        var io_ids = [];
        $(".cart-v2-row").each(function() {
            var $row = $(this);
            if ($row.find(".cart-v2-chk-input").is(":checked")) {
                it_ids.push($row.data("it-id"));
                io_ids.push($row.data("io-id"));
            }
        });

        $.post(
            "./cartcalc.php",
            { it_id: it_ids, io_id: io_ids },
            function(data) {
                if (!data || my_seq !== cart_calc_seq) return; // 늦게 도착한 이전 응답은 무시
                $("#cart_sum_product .val").text(data.product_total);
                $("#cart_sum_ship .val").text(data.send_cost);
                $("#cart_sum_total .val").text(data.grand_total);
                if (data.point_total && data.point_total !== "0") {
                    $("#cart_sum_point .val").text(data.point_total);
                    $("#cart_sum_point_row").show();
                } else {
                    $("#cart_sum_point_row").hide();
                }
            },
            "json"
        );
    }, 150);
}

function fsubmit_check(f) {
    if($("input[name^=ct_chk]:checked").length < 1) {
        alert("<?php echo _t('구매하실 상품을 하나이상 선택해 주십시오.'); ?>");
        return false;
    }

    return true;
}

function form_check(act) {
    var f = document.frmcartlist;
    var cnt = f.records.value;

    if (act == "buy")
    {
        if($("input[name^=ct_chk]:checked").length < 1) {
            alert("<?php echo _t('주문하실 상품을 하나이상 선택해 주십시오.'); ?>");
            return false;
        }

        f.act.value = act;
        f.submit();
    }
    else if (act == "alldelete")
    {
        f.act.value = act;
        f.submit();
    }
    else if (act == "seldelete")
    {
        if($("input[name^=ct_chk]:checked").length < 1) {
            alert("<?php echo _t('삭제하실 상품을 하나이상 선택해 주십시오.'); ?>");
            return false;
        }

        f.act.value = act;
        f.submit();
    }

    return true;
}
</script>
<!-- } 장바구니 끝 -->

<?php
} else { /// 5.2

include_once(G5_SHOP_PATH.'/settle_naverpay.inc.php');

// 보관기간이 지난 상품 삭제
cart_item_clean();

// cart id 설정
set_cart_id($sw_direct);

$s_cart_id = get_session('ss_cart_id');
// 선택필드 초기화
$sql = " update {$g5['g5_shop_cart_table']} set ct_select = '0' where od_id = '$s_cart_id' ";
sql_query($sql);

$cart_action_url = G5_SHOP_URL.'/cartupdate.php';

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/cart.php');
    return;
}

// 테마에 cart.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_cart_file = G5_THEME_SHOP_PATH.'/cart.php';
    if(is_file($theme_cart_file)) {
        include_once($theme_cart_file);
        return;
        unset($theme_cart_file);
    }
}

$g5['title'] = _t('장바구니');
include_once('./_head.php');
?>

<!-- 장바구니 시작 { -->
<script src="<?php echo G5_JS_URL; ?>/shop.js"></script>

<div id="sod_bsk">

    <form name="frmcartlist" id="sod_bsk_list" method="post" action="<?php echo $cart_action_url; ?>">
    <div class="tbl_head01 tbl_wrap">
        <table>
        <thead>
        <tr>
            <!--<th scope="col"><?php echo _t('상품이미지'); ?></th>--><!--  삭제 -->
            <th scope="col"><?php echo _t('상품명'); ?></th>
            <th scope="col"><?php echo _t('총수량'); ?></th>
            <th scope="col"><?php echo _t('판매가'); ?></th>
            <th scope="col"><?php echo _t('소계'); ?></th>
            <th scope="col"><?php echo _t('포인트'); ?></th>
            <th scope="col"><?php echo _t('배송비'); ?></th>
            <th scope="col">
                <label for="ct_all" class="sound_only"><?php echo _t('상품 전체'); ?></label>
                <input type="checkbox" name="ct_all" value="1" id="ct_all" checked="checked">
            </th>
        </tr>
        </thead>
        <tbody>
        <?php
        $tot_point = 0;
        $tot_sell_price = 0;

        // $s_cart_id 로 현재 장바구니 자료 쿼리
        if($g5['is_db_trans'])
            require $g5['locale_path'].'/include/ml/shop'.'/cart.inc.2.php';
        else
            $sql = " select a.ct_id,
                        a.it_id,
                        a.it_name,
                        a.ct_price,
                        a.ct_point,
                        a.ct_qty,
                        a.ct_status,
                        a.ct_send_cost,
                        a.it_sc_type,
                        b.ca_id,
                        b.ca_id2,
                        b.ca_id3
                   from {$g5['g5_shop_cart_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id )
                  where a.od_id = '$s_cart_id' ";
        $sql .= " group by a.it_id ";
        $sql .= " order by a.ct_id ";
        $result = sql_query($sql);

        $it_send_cost = 0;

        for ($i=0; $row=sql_fetch_array($result); $i++)
        {
            // 합계금액 계산
            $sql = " select SUM(IF(io_type = 1, (io_price * ct_qty), ((ct_price + io_price) * ct_qty))) as price,
                            SUM(ct_point * ct_qty) as point,
                            SUM(ct_qty) as qty
                        from {$g5['g5_shop_cart_table']}
                        where it_id = '{$row['it_id']}'
                          and od_id = '$s_cart_id' ";
            $sum = sql_fetch($sql);

            if ($i==0) { // 계속쇼핑
                $continue_ca_id = $row['ca_id'];
            }

            $a1 = '<a href="./item.php?it_id='.$row['it_id'].'"><b>';
            $a2 = '</b></a>';
            $image = get_it_image($row['it_id'], 70, 70);

            $it_name = $a1 . stripslashes(_t($row['it_name'])) . $a2;
            $it_options = print_item_options($row['it_id'], $s_cart_id);
            if($it_options) {
                $mod_options = '<div class="sod_option_btn"><button type="button" class="mod_options">'._t('선택사항수정').'</button></div>';
                $it_name .= '<div class="sod_opt">'.$it_options.'</div>';
            }

            // 배송비
            switch($row['ct_send_cost'])
            {
                case 1:
                    $ct_send_cost = _t('착불');
                    break;
                case 2:
                    $ct_send_cost = _t('무료');
                    break;
                default:
                    $ct_send_cost = _t('선불');
                    break;
            }

            // 조건부무료
            if($row['it_sc_type'] == 2) {
                $sendcost = get_item_sendcost($row['it_id'], $sum['price'], $sum['qty'], $s_cart_id);

                if($sendcost == 0)
                    $ct_send_cost = _t('무료');
            }

            $point      = $sum['point'];
            $sell_price = $sum['price'];
        ?>

        <tr>
            <td class="sod_img"><?php echo $image; ?></td>
            <!--<td>
                <input type="hidden" name="it_id[<?php echo $i; ?>]"    value="<?php echo $row['it_id']; ?>">
                <input type="hidden" name="it_name[<?php echo $i; ?>]"  value="<?php echo get_text($row['it_name']); ?>">
                <?php echo $it_name.$mod_options; ?>
            </td>--><!--  삭제 -->
            <td class="td_num"><?php echo number_format($sum['qty']); ?></td>
            <td class="td_numbig"><?php echo number_format(_cc($row['ct_price']), $g5['decimal_point']); ?></td>
            <td class="td_numbig"><span id="sell_price_<?php echo $i; ?>"><?php echo number_format(_cc($sell_price), $g5['decimal_point']); ?></span></td>
            <td class="td_numbig"><?php echo number_format($point); ?></td>
            <td class="td_dvr"><?php echo $ct_send_cost; ?></td>
            <td class="td_chk">
                <label for="ct_chk_<?php echo $i; ?>" class="sound_only"><?php echo _t('상품'); ?></label>
                <input type="checkbox" name="ct_chk[<?php echo $i; ?>]" value="1" id="ct_chk_<?php echo $i; ?>" checked="checked">
            </td>
        </tr>

        <tr><!-- 추가 -->
            <td colspan=7>
                <input type="hidden" name="it_id[<?php echo $i; ?>]"    value="<?php echo $row['it_id']; ?>">
                <input type="hidden" name="it_name[<?php echo $i; ?>]"  value="<?php echo get_text($row['it_name']); ?>">
                <?php echo $it_name.$mod_options; ?>
            </td>
        </tr>

        <?php
            $tot_point      += $point;
            $tot_sell_price += $sell_price;
        } // for 끝

        if ($i == 0) {
            echo '<tr><td colspan="7" class="empty_table">'._t('장바구니에 담긴 상품이 없습니다.').'</td></tr>';
        } else {
            // 배송비 계산
            $send_cost = get_sendcost($s_cart_id, 0);
        }
        ?>
        </tbody>
        </table>
    </div>

    <?php
    $tot_price = $tot_sell_price + $send_cost; // 총계 = 주문상품금액합계 + 배송비
    if ($tot_price > 0 || $send_cost > 0) {
    ?>
    <dl id="sod_bsk_tot">
        <?php if ($send_cost > 0) { // 배송비가 0 보다 크다면 (있다면) ?>
        <dt class="sod_bsk_dvr"><?php echo _t('배송비'); ?></dt>
        <dd class="sod_bsk_dvr"><strong><?php echo number_format(_cc($send_cost), $g5['decimal_point']); ?> <?php echo _t('원'); ?></strong></dd>
        <?php } ?>

        <?php
        if ($tot_price > 0) {
        ?>

        <dt class="sod_bsk_cnt"><?php echo _t('총계 가격/포인트'); ?></dt>
        <dd class="sod_bsk_cnt"><strong><?php echo number_format(_cc($tot_price), $g5['decimal_point']); ?> <?php echo _t('원'); ?> / <?php echo number_format($tot_point); ?> <?php echo _t('점'); ?></strong></dd>
        <?php } ?>

    </dl>
    <?php } ?>

    <div id="sod_bsk_act">
        <?php if ($i == 0) { ?>
        <a href="<?php echo G5_SHOP_URL; ?>/" class="btn01"><?php echo _t('쇼핑 계속하기'); ?></a>
        <?php } else { ?>
        <input type="hidden" name="url" value="./orderform.php">
        <input type="hidden" name="records" value="<?php echo $i; ?>">
        <input type="hidden" name="act" value="">
        <a href="<?php echo G5_SHOP_URL; ?>/list.php?ca_id=<?php echo $continue_ca_id; ?>" class="btn01"><?php echo _t('쇼핑 계속하기'); ?></a>
        <button type="button" onclick="return form_check('buy');" class="btn_submit"><?php echo _t('주문하기'); ?></button>
        <button type="button" onclick="return form_check('seldelete');" class="btn01"><?php echo _t('선택삭제'); ?></button>
        <button type="button" onclick="return form_check('alldelete');" class="btn01"><?php echo _t('비우기'); ?></button>
        <?php if ($naverpay_button_js) { ?>
        <div class="cart-naverpay"><?php echo $naverpay_request_js.$naverpay_button_js; ?></div>
        <?php } ?>
        <?php } ?>
    </div>

    </form>

</div>

<script>
$(function() {
    var close_btn_idx;

    // 선택사항수정
    $(".mod_options").click(function() {
        var it_id = $(this).closest("tr").find("input[name^=it_id]").val();
        var $this = $(this);
        close_btn_idx = $(".mod_options").index($(this));

        $.post(
            "./cartoption.php",
            { it_id: it_id },
            function(data) {
                $("#mod_option_frm").remove();
                $this.after("<div id=\"mod_option_frm\"></div>");
                $("#mod_option_frm").html(data);
                price_calculate();
            }
        );
    });

    // 모두선택
    $("input[name=ct_all]").click(function() {
        if($(this).is(":checked"))
            $("input[name^=ct_chk]").attr("checked", true);
        else
            $("input[name^=ct_chk]").attr("checked", false);
    });

    // 옵션수정 닫기
    $(document).on("click", "#mod_option_close", function() {
        $("#mod_option_frm").remove();
        $(".mod_options").eq(close_btn_idx).focus();
    });
    $("#win_mask").click(function () {
        $("#mod_option_frm").remove();
        $(".mod_options").eq(close_btn_idx).focus();
    });

});

function fsubmit_check(f) {
    if($("input[name^=ct_chk]:checked").size() < 1) {
        alert("<?php echo _t('구매하실 상품을 하나이상 선택해 주십시오.'); ?>");
        return false;
    }

    return true;
}

function form_check(act) {
    var f = document.frmcartlist;
    var cnt = f.records.value;

    if (act == "buy")
    {
        if($("input[name^=ct_chk]:checked").size() < 1) {
            alert("<?php echo _t('주문하실 상품을 하나이상 선택해 주십시오.'); ?>");
            return false;
        }

        f.act.value = act;
        f.submit();
    }
    else if (act == "alldelete")
    {
        f.act.value = act;
        f.submit();
    }
    else if (act == "seldelete")
    {
        if($("input[name^=ct_chk]:checked").size() < 1) {
            alert("<?php echo _t('삭제하실 상품을 하나이상 선택해 주십시오.'); ?>");
            return false;
        }

        f.act.value = act;
        f.submit();
    }

    return true;
}
</script>
<!-- } 장바구니 끝 -->

<?php
} /// 5.2
?>
<?php
include_once('./_tail.php');
?>
