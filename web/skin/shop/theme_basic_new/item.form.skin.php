<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_CSS_URL.'/style.css">', 0);

//echo "<BR>";
//echo "it works 11111111111111111111111111111";
//echo "<BR>";

?>

<form id="fitem" name="fitem" method="post" action="<?php echo $action_url; ?>" onsubmit="return fitem_submit(this);">
<input type="hidden" name="it_id[]" value="<?php echo $it_id; ?>">
<input type="hidden" name="sw_direct">
<input type="hidden" name="url">
    <div class="shop-product">
        <div class="row">
            <div class="col-md-5 md-m-b-30">
                <div class="shop-product-img">
                    <div class="product-img-big">
                        <?php
                        $big_img_count = 0;
                        $thumbnails = array();
                        for($i=1; $i<=10; $i++) {
                            if(!$it['it_img'.$i])
                                continue;

                            $img = get_it_thumbnail($it['it_img'.$i], $default['de_mimg_width'], $default['de_mimg_height']);

                            if($img) {
                                // 썸네일
                                $thumb = get_it_thumbnail($it['it_img'.$i], 60, 60);
                                $thumbnails[] = $thumb;
                                $big_img_count++;

                                echo '<a href="'.G5_SHOP_URL.'/largeimage.php?it_id='.$it['it_id'].'&amp;no='.$i.'" target="_blank" class="popup_item_image">'.$img.'</a>';
                            }
                        }

                        if($big_img_count == 0) {
                            echo '<img src="'.G5_SHOP_URL.'/img/no_image.gif" alt="">';
                        }
                        ?>
                    </div>
                </div>
                <div class="m-b-20"></div>
                <div class="shop-product-prev-next">
                    <?php
                    if ($prev_href || $next_href) {
                        $prev_title = '<i class="fa fa-caret-left" aria-hidden="true"></i> '.$prev_title;
                        $next_title = $next_title.' <i class="fa fa-caret-right" aria-hidden="true"></i>';

                        echo $prev_href.$prev_title.$prev_href2;
                        echo $next_href.$next_title.$next_href2;
                    } else {
                        echo '<span class="sound_only">'._t('이 분류에 등록된 다른 상품이 없습니다.').'</span>';
                    }
                    ?>
                    <div class="ckearfix"></div>
                </div>
                <div class="shop-product-star-sns">
                    <?php if ($star_score) { ?>
                        <span class="sound_only"><?php echo _t('고객평점'); ?></span>
                        <img src="<?php echo G5_SHOP_URL; ?>/img/s_star<?php echo $star_score?>.png" alt="" class="sit_star" width="100">
                        <?php echo _t('별'); ?><?php echo $star_score?><?php echo _t('개'); ?>
                    <?php } ?>
                    <span title="<?php echo _t('사용후기'); ?>"><i class="fa fa-commenting-o" aria-hidden="true"></i><span class="sound_only"><?php echo _t('리뷰'); ?></span> <?php echo $it['it_use_cnt']; ?></span>
                    <span class="li-divider"></span>
                    <span title="<?php echo _t('위시리스트저장'); ?>"><i class="fa fa-heart-o" aria-hidden="true"></i><span class="sound_only"><?php echo _t('위시'); ?></span> <?php echo get_wishlist_count_by_item($it['it_id']); ?></span>

                    <div class="btn-group item-share-wrap">
                        <button type="button" class="item-share-btn" data-bs-toggle="dropdown"><i class="fa fa-share-alt" aria-hidden="true"></i><span class="sound_only"><?php echo _t('sns 공유'); ?></span></button>
                        <div class="dropdown-menu sns_area">
                            <div class="share-sns">
                                <?php echo $sns_share_links; ?>
                                <a href="javascript:popup_item_recommend('<?php echo $it['it_id']; ?>');" id="sit_btn_rec" class="share-rec"><i class="fa fa-envelope-o" aria-hidden="true"></i><span class="sound_only"><?php echo _t('추천하기'); ?></span></a>
                            </div>
                        </div>
                    </div>
                </div>
                <script>
                    $(".item-share-btn").click(function(){
                        $(".sns_area").show();
                    });
                    $(document).mouseup(function (e){
                        var container = $(".sns_area");
                        if( container.has(e.target).length === 0)
                            container.hide();
                    });
                </script>
            </div>
            <div class="col-md-7">
                <div class="shop-product-form 2017_renewal_itemform">
                    <?php if ($it['ca_name']) { ?>
                    <div class="pdp-badge"><?php echo _t($it['ca_name']); ?></div>
                    <?php } ?>
                    <h3 class="product-title">
                        <strong><?php echo stripslashes(_t($it['it_name'])); ?> </strong>
                        <span class="sound_only"><?php echo _t('요약정보 및 구매'); ?></span>
                    </h3>
                    <?php if (trim((string)$it['it_basic']) !== '') { ?>
                    <p class="pdp-short-description" style="margin:10px 0 18px;font-size:15px;font-weight:400;line-height:1.7;color:#64748b;white-space:pre-line;overflow-wrap:anywhere;"><?php echo htmlspecialchars(trim((string)$it['it_basic']), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); ?></p>
                    <?php } ?>
                    <?php if ($star_score || $it['it_use_cnt']) { ?>
                    <div class="pdp-rating-row">
                        <img src="<?php echo G5_SHOP_URL; ?>/img/s_star<?php echo (int)$star_score; ?>.png" alt="" class="pdp-rating-stars" width="90">
                        <span class="pdp-rating-score"><?php echo number_format($star_score, 1); ?></span>
                        <span class="pdp-rating-count">(<?php echo number_format($it['it_use_cnt']); ?><?php echo _t('件'); ?>)</span>
                    </div>
                    <?php } ?>
                    <p class="text-gray"></p>
                    <?php if($is_orderable) { ?>
                        <p class="sound_only"><?php echo _t('상품 선택옵션'); ?> <?php echo $option_count; ?> <?php echo _t('개, 추가옵션'); ?> <?php echo $supply_count; ?> <?php echo _t('개'); ?></p>
                    <?php } ?>

                    <?php if (!$it['it_use']) { ?>
                    <div class="pdp-price-card">
                        <div class="pdp-price-now"><?php echo _t('판매중지'); ?></div>
                    </div>
                    <?php } else if ($it['it_tel_inq']) { ?>
                    <div class="pdp-price-card">
                        <div class="pdp-price-now"><?php echo _t('전화문의'); ?></div>
                    </div>
                    <?php } else {
                        global $g5;
                        $pdp_has_tiers = false;
                        $pdp_min_price = get_price($it);
                        $pdp_opt_sql = "select io_id, io_price from {$g5['g5_shop_item_option_table']} where io_type='0' and it_id='".$it['it_id']."' and io_use='1'";
                        $pdp_opt_result = sql_query($pdp_opt_sql);
                        while ($pdp_opt_row = sql_fetch_array($pdp_opt_result)) {
                            if ($pdp_opt_row['io_id'] > 0) {
                                $pdp_has_tiers = true;
                                $pdp_per_box = ($it['it_price'] + $pdp_opt_row['io_price']) / $pdp_opt_row['io_id'];
                                if ($pdp_per_box < $pdp_min_price) $pdp_min_price = $pdp_per_box;
                            }
                        }
                    ?>
                    <div class="pdp-price-card">
                        <div class="pdp-price-label"><?php echo _t('最安値'); ?></div>
                        <div class="pdp-price-now">
                            <?php echo display_priceItem(intval($pdp_min_price)); ?><?php if ($pdp_has_tiers) { ?><span class="pdp-price-tilde">~</span><?php } ?>
                            <input type="hidden" id="it_price" value="<?php echo get_price($it); ?>">
                        </div>
                    </div>
                    <?php } ?>

                    <div class="shop-description-box">
                        <table class="table">
                            <tbody>
                            <?php if ($it['it_maker']) { ?>
                                <tr>
                                    <th class="tal" scope="row"><?php echo _t('제조사'); ?></th>
                                    <td class="tal"><?php echo _t($it['it_maker']); ?></td>
                                </tr>
                            <?php } ?>

                            <?php if ($it['it_origin']) { ?>
                                <tr>
                                    <th class="tal" scope="row"><?php echo _t('원산지') ;?></th>
                                    <td class="tal"><?php echo _t($it['it_origin']); ?></td>
                                </tr>
                            <?php } ?>

                            <?php if ($it['it_brand']) { ?>
                                <tr>
                                    <th class="tal" scope="row"><?php echo _t('브랜드'); ?></th>
                                    <td class="tal"><?php echo _t($it['it_brand']); ?></td>
                                </tr>
                            <?php } ?>

                            <?php if ($it['it_model']) { ?>
                                <tr>
                                    <th class="tal" scope="row"><?php echo _t('모델'); ?></th>
                                    <td class="tal"><?php echo _t($it['it_model']); ?></td>
                                </tr>
                            <?php } ?>

                            <?php
                            /* 재고 표시하는 경우 주석 해제
                            <tr>
                                <th scope="row"><?php echo _t('재고수량'); ?></th>
                                <td><?php echo number_format(get_it_stock_qty($it_id)); ?> 개</td>
                            </tr>
                            */
                            ?>

                            <?php if ($config['cf_use_point']) { // 포인트 사용한다면 ?>
                                <tr>
                                    <th class="tal" scope="row"><?php echo _t('포인트'); ?></th>
                                    <td class="tal">
                                        <?php
                                        if($it['it_point_type'] == 2) {
                                            echo _t('구매금액(추가옵션 제외)의').' '.$it['it_point'].'%';
                                        } else {
                                            $it_point = get_item_point($it);
                                            echo number_format($it_point)._t('점');
                                        }
                                        ?>
                                    </td>
                                </tr>
                            <?php } ?>
                            <?php
                            $ct_send_cost_label = _t('배송비결제');

                            if($it['it_sc_type'] == 1)
                                $sc_method = _t('무료배송');
                            else {
                                if($it['it_sc_method'] == 1)
                                    $sc_method = _t('수령후 지불');
                                else if($it['it_sc_method'] == 2) {
                                    $ct_send_cost_label = '<label for="ct_send_cost">'._t('배송비결제').'</label>';
                                    $sc_method = '<select name="ct_send_cost" id="ct_send_cost">
                                      <option value="0">'._t('주문시 결제').'</option>
                                      <option value="1">'._t('수령후 지불').'</option>
                                  </select>';
                                }
                                else
                                    $sc_method = _t('주문시 결제');
                            }
                            ?>
                            <tr style="display:none">
                                <th class="tal">11<?php echo $ct_send_cost_label; ?></th>
                                <td class="tal">22<?php echo $sc_method; ?></td>
                            </tr>
                            <?php if($it['it_buy_min_qty']) { ?>
                            <tr>
                                <th class="tal"><?php echo _t('최소구매수량'); ?></th>
                                <td class="tal"><?php echo number_format($it['it_buy_min_qty']); ?> <?php echo _t('개'); ?></td>
                            </tr>
                            <?php } ?>
                            <?php if($it['it_buy_max_qty']) { ?>
                            <tr>
                                <th class="tal"><?php echo _t('최대구매수량'); ?></th>
                                <td class="tal"><?php echo number_format($it['it_buy_max_qty']); ?> <?php echo _t('개'); ?></td>
                            </tr>
                            <?php } ?>
                            <tr>
                                <th class="tal"><?php echo _t('商品番号'); ?></th>
                                <td class="tal"><?php echo stripslashes($it['it_id']); ?></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <?php if($option_item) { ?>
                    <div class="sit_option sit_option_bulk">
                        <?php
                            echo $option_item;
                        ?>
                    </div>
                    <?php } ?>
                    <?php if($supply_item) { ?>
                    <div  class="sit_option">
                        <h3><?php echo _t('추가옵션'); ?></h3>
                        <?php // 추가옵션
                        echo $supply_item;
                        ?>
                    </div>
                    <?php } ?>
                    <?php if ($is_orderable) { ?>
                        <?php if ($option_item) { ?>
                        <div id="pdp_selected_summary" class="pdp-selected-summary">
                            <span class="pdp-selected-label"><?php echo _t('選択中'); ?></span>
                            <span id="pdp_selected_set" class="pdp-selected-set"></span>
                            <span id="pdp_selected_total" class="pdp-selected-total"></span>
                        </div>
                        <?php } else { ?>
                    <div id="sit_sel_option" class="sit_option">
                        <h3><?php echo _t('선택된 옵션'); ?></h3>

                        <?php
                            if(!$it['it_buy_min_qty'])
                                $it['it_buy_min_qty'] = 1;
                            ?>
                            <ul id="sit_opt_added">
                                <li class="sit_opt_list">
                                    <input type="hidden" name="io_type[<?php echo $it_id; ?>][]" value="0">
                                    <input type="hidden" name="io_id[<?php echo $it_id; ?>][]" value="">
                                    <input type="hidden" name="io_value[<?php echo $it_id; ?>][]" value="<?php echo $it['it_name']; ?>">
                                    <input type="hidden" class="io_price" value="0">
                                    <input type="hidden" class="io_stock" value="<?php echo $it['it_stock_qty']; ?>">
                                    <div class="opt_name">
                                        <span class="sit_opt_subj"><?php echo _t($it['it_name']); ?></span>
                                    </div>
                                    <div class="opt_count">
                                        <label for="ct_qty_<?php echo $i; ?>" class="sound_only"><?php echo _t('수량'); ?></label>
                                        <button type="button" class="sit_qty_minus"><i class="fa fa-minus" aria-hidden="true"></i><span class="sound_only"><?php echo _t('감소') ;?></span></button>
                                        <input type="text" name="ct_qty[<?php echo $it_id; ?>][]" value="<?php echo $it['it_buy_min_qty']; ?>" id="ct_qty_<?php echo $i; ?>" class="num_input" size="5">
                                        <button type="button" class="sit_qty_plus"><i class="fa fa-plus" aria-hidden="true"></i><span class="sound_only"><?php echo _t('증가'); ?></span></button>
                                        <span class="sit_opt_prc">+0<?php echo _t('원'); ?></span>
                                    </div>
                                </li>
                            </ul>

                            <script>
                                $(function() {
                                    price_calculate();
                                });
                            </script>
                        </div>
                        <div id="sit_tot_price"></div>
                        <?php } ?>
                    <?php } ?>
                    <?php include __DIR__.'/item.membership-benefit.skin.php'; ?>
                    <?php if($is_soldout) { ?>
                    <p id="sit_ov_soldout"><?php echo _t('상품의 재고가 부족하여 구매할 수 없습니다.'); ?></p>
                    <?php } ?>
                    <div class="pdp-cta-row">
                        <a href="javascript:item_wish(document.fitem, '<?php echo $it['it_id']; ?>');" id="sit_btn_wish" class="pdp-wish-btn"><i class="fa fa-heart-o" aria-hidden="true"></i><span class="sound_only"><?php echo _t('위시리스트'); ?></span></a>
                        <div id="sit_ov_btn" style="display:none">
                            <?php if ($is_orderable) { ?>
                                <button type="submit" onclick="document.pressed=this.value;" value="<?php echo _t('바로구매'); ?>" id="sit_btn_buy"><i class="fa fa-credit-card" aria-hidden="true"></i> <?php echo _t('바로구매') ;?></button>
                                <button type="submit" onclick="document.pressed=this.value;" value="<?php echo _t('장바구니'); ?>" id="sit_btn_cart"><i class="fa fa-shopping-cart" aria-hidden="true"></i> <?php echo _t('장바구니'); ?></button>
                            <?php } ?>
                            <?php if(!$is_orderable && $it['it_soldout'] && $it['it_stock_sms']) { ?>
                                <a href="javascript:popup_stocksms('<?php echo $it['it_id']; ?>');" id="sit_btn_alm"><i class="fa fa-bell-o" aria-hidden="true"></i> <?php echo _t('재입고알림'); ?></a>
                            <?php } ?>
                            <?php if ($naverpay_button_js) { ?>
                                <div class="itemform-naverpay"><?php echo $naverpay_request_js.$naverpay_button_js; ?></div>
                            <?php } ?>
                        </div>
                    </div>
                    <script>
                        // 세트 구매 옵션 선택 강조 + 선택 금액 표시
                        function selectOptRow(radio)
                        {
                            var table = radio.closest('table');
                            table.querySelectorAll('.it_opt_row').forEach(function(r){ r.classList.remove('it_opt_row_selected'); });
                            var row = radio.closest('tr');
                            row.classList.add('it_opt_row_selected');
                            updateSelectedSummary(row);
                        }

                        function updateSelectedSummary(row)
                        {
                            var setEl = document.getElementById('pdp_selected_set');
                            var totalEl = document.getElementById('pdp_selected_total');
                            if (!setEl || !totalEl || !row) return;
                            var cells = row.querySelectorAll('td');
                            var setLabel = cells[0] ? cells[0].textContent.trim() : '';
                            var totalLabel = row.querySelector('.it_opt_total') ? row.querySelector('.it_opt_total').textContent.trim() : '';
                            setEl.textContent = setLabel;
                            totalEl.textContent = totalLabel;
                        }

                        document.addEventListener('DOMContentLoaded', function() {
                            var checked = document.querySelector('.it_opt_table input.it_opt_radio:checked');
                            if (checked) updateSelectedSummary(checked.closest('tr'));
                        });

                        // 상품보관
                        function item_wish(f, it_id)
                        {
                            f.url.value = "<?php echo G5_SHOP_URL; ?>/wishupdate.php?it_id="+it_id;
                            f.action = "<?php echo G5_SHOP_URL; ?>/wishupdate.php";
                            f.submit();
                        }

                        // 추천메일
                        function popup_item_recommend(it_id)
                        {
                            if (!g5_is_member)
                            {
                                if (confirm("<?php echo _t('회원만 추천하실 수 있습니다.'); ?>"))
                                    document.location.href = "<?php echo G5_BBS_URL; ?>/login.php?url=<?php echo urlencode(G5_SHOP_URL."/item.php?it_id=$it_id"); ?>";
                            }
                            else
                            {
                                url = "./itemrecommend.php?it_id=" + it_id;
                                opt = "scrollbars=yes,width=616,height=420,top=10,left=10";
                                popup_window(url, "itemrecommend", opt);
                            }
                        }

                        // 재입고SMS 알림
                        function popup_stocksms(it_id)
                        {
                            url = "<?php echo G5_SHOP_URL; ?>/itemstocksms.php?it_id=" + it_id;
                            opt = "scrollbars=yes,width=616,height=420,top=10,left=10";
                            popup_window(url, "itemstocksms", opt);
                        }
                    </script>
                </div>
            </div>
        </div>
    </div>
</div>

</form>


<script>
$(function(){
    // 상품이미지 첫번째 링크
    $("#sit_pvi_big a:first").addClass("visible");

    // 상품이미지 미리보기 (썸네일에 마우스 오버시)
    $("#sit_pvi .img_thumb").bind("mouseover focus", function(){
        var idx = $("#sit_pvi .img_thumb").index($(this));
        $("#sit_pvi_big a.visible").removeClass("visible");
        $("#sit_pvi_big a:eq("+idx+")").addClass("visible");
    });

    // 상품이미지 크게보기
    $(".popup_item_image").click(function() {
        var url = $(this).attr("href");
        var top = 10;
        var left = 10;
        var opt = 'scrollbars=yes,top='+top+',left='+left;
        popup_window(url, "largeimage", opt);

        return false;
    });
});

function fsubmit_check(f)
{
    // 판매가격이 0 보다 작다면
    if (document.getElementById("it_price").value < 0) {
        alert("<?php echo _t('전화로 문의해 주시면 감사하겠습니다.'); ?>");
        return false;
    }

    if($(".sit_opt_list").size() < 1) {
        alert("<?php echo _t('상품의 선택옵션을 선택해 주십시오.') ;?>");
        return false;
    }

    var val, io_type, result = true;
    var sum_qty = 0;
    var min_qty = parseInt(<?php echo $it['it_buy_min_qty']; ?>);
    var max_qty = parseInt(<?php echo $it['it_buy_max_qty']; ?>);
    var $el_type = $("input[name^=io_type]");

    $("input[name^=ct_qty]").each(function(index) {
        val = $(this).val();

        if(val.length < 1) {
            alert("<?php echo _t('수량을 입력해 주십시오.'); ?>");
            result = false;
            return false;
        }

        if(val.replace(/[0-9]/g, "").length > 0) {
            alert("<?php echo _t('수량은 숫자로 입력해 주십시오.'); ?>");
            result = false;
            return false;
        }

        if(parseInt(val.replace(/[^0-9]/g, "")) < 1) {
            alert("<?php echo _t('수량은 1이상 입력해 주십시오.'); ?>");
            result = false;
            return false;
        }

        io_type = $el_type.eq(index).val();
        if(io_type == "0")
            sum_qty += parseInt(val);
    });

    if(!result) {
        return false;
    }

    if(min_qty > 0 && sum_qty < min_qty) {
        alert("<?php echo _t('선택옵션 개수 총합'); ?> "+number_format(String(min_qty))+"<?php echo _t('개 이상 주문해 주십시오.'); ?>");
        return false;
    }

    if(max_qty > 0 && sum_qty > max_qty) {
        alert("<?php echo _t('선택옵션 개수 총합'); ?> "+number_format(String(max_qty))+"<?php echo _t('개 이하로 주문해 주십시오.'); ?>");
        return false;
    }

    return true;
}

// 바로구매, 장바구니 폼 전송
function fitem_submit(f)
{
    f.action = "<?php echo $action_url; ?>";
    f.target = "";

    if (document.pressed == "<?php echo _t('장바구니'); ?>") {
        f.sw_direct.value = 0;
    } else { // 바로구매
        f.sw_direct.value = 1;
    }

    // 판매가격이 0 보다 작다면
    if (document.getElementById("it_price").value < 0) {
        alert("<?php echo _t('전화로 문의해 주시면 감사하겠습니다.'); ?>");
        return false;
    }

    if($(".sit_opt_list").size() < 1) {
        alert("<?php echo _t('상품의 선택옵션을 선택해 주십시오.'); ?>");
        return false;
    }

    var val, io_type, result = true;
    var sum_qty = 0;
    var min_qty = parseInt(<?php echo $it['it_buy_min_qty']; ?>);
    var max_qty = parseInt(<?php echo $it['it_buy_max_qty']; ?>);
    var $el_type = $("input[name^=io_type]");

    $("input[name^=ct_qty]").each(function(index) {
        val = $(this).val();

        if(val.length < 1) {
            alert("<?php echo _t('수량을 입력해 주십시오.'); ?>");
            result = false;
            return false;
        }

        if(val.replace(/[0-9]/g, "").length > 0) {
            alert("<?php echo _t('수량은 숫자로 입력해 주십시오.'); ?>");
            result = false;
            return false;
        }

        if(parseInt(val.replace(/[^0-9]/g, "")) < 1) {
            alert("<?php echo _t('수량은 1이상 입력해 주십시오.'); ?>");
            result = false;
            return false;
        }

        io_type = $el_type.eq(index).val();
        if(io_type == "0")
            sum_qty += parseInt(val);
    });

    if(!result) {
        return false;
    }

    if(min_qty > 0 && sum_qty < min_qty) {
        alert("<?php echo _t('선택옵션 개수 총합'); ?> "+number_format(String(min_qty))+"<?php echo _t('개 이상 주문해 주십시오.'); ?>");
        return false;
    }

    if(max_qty > 0 && sum_qty > max_qty) {
        alert("<?php echo _t('선택옵션 개수 총합'); ?> "+number_format(String(max_qty))+"<?php echo _t('개 이하로 주문해 주십시오.'); ?>");
        return false;
    }

    return true;
}
</script>

<script>
        // 선택한 세트(io_id)만 담아 cartupdate.php 로 전송. direct=1 이면 장바구니를 거치지 않고 바로 주문서로 이동
        function submit_item_options(form_id, io_id, direct) {
            var form = document.getElementById(form_id);
            if (!form) {
                alert('ERROR');
                return;
            }
            $('input[name^="chk_io_id["][name$="[]"]').each(function() {
                var $el = $(this);
                if ($el.data('orig') === undefined) $el.data('orig', $el.val());
                $el.val($el.data('orig') == io_id ? $el.data('orig') : '');
            });
            form.sw_direct.value = direct ? 1 : 0;
            form.action = "./cartupdate.php";
            form.method = "POST";
            form.submit();
        }

        function submit_cart(form_id, io_id = null) {
            submit_item_options(form_id, io_id, 0);
        }

        function submit_order(form_id, io_id = null) {
            submit_item_options(form_id, io_id, 1);
        }

</script>

<?php /* 2017 리뉴얼한 테마 적용 스크립트입니다. 기존 스크립트를 오버라이드 합니다. */ ?>
<script src="<?php echo G5_JS_URL; ?>/shop.override.js"></script>
