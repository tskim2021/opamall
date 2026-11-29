<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

if (!function_exists('format_tel_hyphen')) {
    // 전화번호를 000-0000-0000 형태로 정리 (국제번호 +81 형식은 일본 국내표기로 변환)
    function format_tel_hyphen($raw) {
        $digits = preg_replace('/[^0-9]/', '', $raw);
        if (substr($digits, 0, 2) === '81' && strlen($digits) >= 12) {
            $digits = '0'.substr($digits, 2);
        }
        if (strlen($digits) === 11) {
            return substr($digits, 0, 3).'-'.substr($digits, 3, 4).'-'.substr($digits, 7, 4);
        }
        return $digits;
    }
}

require_once(G5_SHOP_PATH.'/settle_'.$default['de_pg_service'].'.inc.php');
require_once(G5_SHOP_PATH.'/settle_kakaopay.inc.php');

// wetoz : eximbay
if ($default['de_eximbay_use']) { 
    require_once(G5_SHOP_PATH.'/settle_eximbay.inc.php');
} 

if( $default['de_inicis_lpay_use'] ){   //이니시스 Lpay 사용시
    require_once(G5_SHOP_PATH.'/inicis/lpay_common.php');
}

// 결제대행사별 코드 include (스크립트 등)
require_once(G5_SHOP_PATH.'/'.$default['de_pg_service'].'/orderform.1.php');

if( $default['de_inicis_lpay_use'] ){   //이니시스 L.pay 사용시
    require_once(G5_SHOP_PATH.'/inicis/lpay_form.1.php');
}

if($is_kakaopay_use) {
    require_once(G5_SHOP_PATH.'/kakaopay/orderform.1.php');
}

?>

<form name="forderform" id="forderform" method="post" action="<?php echo $order_action_url; ?>" autocomplete="off">
<div id="sod_frm" class="order-v2">
    <!-- 주문상품 확인 시작 { -->
    <div class="sod_left">
    <div class="tbl_head03 tbl_wrap od_prd_list">
        <h2 class="od_prd_list_title"><i class="fa fa-cube" aria-hidden="true"></i> <?php echo _t('注文商品'); ?></h2>
        <table id="sod_list">
        <thead>
        <tr>
            <th scope="col"><?php echo _t('상품명'); ?></th>
            <th scope="col"><?php echo _t('총수량'); ?></th>
            <th scope="col"><?php echo _t('판매가'); ?></th>
            <th scope="col"><?php echo _t('소계'); ?></th>
            <th scope="col"><?php echo _t('포인트'); ?></th>
            <th scope="col"><?php echo _t('배송비'); ?></th>
        </tr>
        </thead>
        <tbody>
        <?php
        $tot_point = 0;
        $tot_sell_price = 0;

        $goods = $goods_it_id = "";
        $goods_count = -1;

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
                        b.ca_id3,
                        b.it_notax,
						a.io_id,
						a.io_type
                   from {$g5['g5_shop_cart_table']} a left join {$g5['g5_shop_item_table']} b on ( a.it_id = b.it_id )
                  where a.od_id = '$s_cart_id'
                    and a.ct_select = '1' ";
        $sql .= " group by a.it_id, a.io_id ";
        $sql .= " order by a.ct_id ";
        $result = sql_query($sql);

		//echo $sql;
		//exit; 

        $good_info = '';
        $it_send_cost = 0;
        $it_cp_count = 0;

        $comm_tax_mny = 0; // 과세금액
        $comm_vat_mny = 0; // 부가세
        $comm_free_mny = 0; // 면세금액
        $tot_tax_mny = 0;

        for ($i=0; $row=sql_fetch_array($result); $i++)
        {
            // 합계금액 계산 (같은 상품이라도 옵션/묶음구매 단위(io_id)가 다르면 별도로 집계)
            // 주의: io_type=0(묶음구매 옵션)에서는 io_price가 이미 그 옵션 1건의 총액이고
            // ct_qty는 박스 수 표기를 겸하므로 ct_qty를 곱하면 안 됨 (곱하면 중복 계산되어 과청구됨)
            $sql = " select SUM(IF(io_type = 1, (io_price * ct_qty), ((ct_price + io_price)))) as price,
                            SUM(ct_point * ct_qty) as point,
                            SUM(ct_qty) as qty,
                            COUNT(*) as buy_cnt
                        from {$g5['g5_shop_cart_table']}
                        where it_id = '{$row['it_id']}'
                          and io_id = '{$row['io_id']}'
                          and od_id = '$s_cart_id' ";
            $sum = sql_fetch($sql);

            if (!$goods)
            {
                //$goods = addslashes($row[it_name]);
                //$goods = get_text($row[it_name]);
                $goods = preg_replace("/\'|\"|\||\,|\&|\;/", "", $row['it_name']);
                $goods_it_id = $row['it_id'];
            }
            $goods_count++;

            // 에스크로 상품정보
            if($default['de_escrow_use']) {
                if ($i>0)
                    $good_info .= chr(30);
                $good_info .= "seq=".($i+1).chr(31);
                $good_info .= "ordr_numb={$od_id}_".sprintf("%04d", $i).chr(31);
                $good_info .= "good_name=".addslashes($row['it_name']).chr(31);
                $good_info .= "good_cntx=".$row['ct_qty'].chr(31);
                $good_info .= "good_amtx=".$row['ct_price'].chr(31);
            }

            $image = get_it_image($row['it_id'], 80, 80);

            $it_name = '<b>' . stripslashes($row['it_name']) . '</b>';
            $it_options = print_item_options($row['it_id'], $s_cart_id, $row['io_id']);

            // 복합과세금액
            if($default['de_tax_flag_use']) {
                if($row['it_notax']) {
                    $comm_free_mny += $sum['price'];
                } else {
                    $tot_tax_mny += $sum['price'];
                }
            }

            $point      = $sum['point'];
            $sell_price = $sum['price'];

            // 쿠폰
            if($is_member) {
                $cp_button = '';
                $cp_count = 0;

                $sql = " select cp_id
                            from {$g5['g5_shop_coupon_table']}
                            where mb_id IN ( '{$member['mb_id']}', '전체회원' )
                              and cp_start <= '".G5_TIME_YMD."'
                              and cp_end >= '".G5_TIME_YMD."'
                              and cp_minimum <= '$sell_price'
                              and (
                                    ( cp_method = '0' and cp_target = '{$row['it_id']}' )
                                    OR
                                    ( cp_method = '1' and ( cp_target IN ( '{$row['ca_id']}', '{$row['ca_id2']}', '{$row['ca_id3']}' ) ) )
                                  ) ";
                $res = sql_query($sql);

                for($k=0; $cp=sql_fetch_array($res); $k++) {
                    if(is_used_coupon($member['mb_id'], $cp['cp_id']))
                        continue;

                    $cp_count++;
                }

                if($cp_count) {
                    $cp_button = '<button type="button" class="cp_btn">クーポン適用</button>';
                    $it_cp_count++;
                }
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
        ?>

        <tr>

            <td class="td_prd">
                <div class="sod_img"><?php echo $image; ?></div>
                <div class="sod_name">
                    <input type="hidden" name="it_id[<?php echo $i; ?>]"    value="<?php echo $row['it_id']; ?>">
                    <input type="hidden" name="it_name[<?php echo $i; ?>]"  value="<?php echo get_text($row['it_name']); ?>">
                    <input type="hidden" name="it_price[<?php echo $i; ?>]" value="<?php echo $sell_price; ?>">
                    <input type="hidden" name="cp_id[<?php echo $i; ?>]" value="">
                    <input type="hidden" name="cp_price[<?php echo $i; ?>]" value="0">
                    <?php if($default['de_tax_flag_use']) { ?>
                    <input type="hidden" name="it_notax[<?php echo $i; ?>]" value="<?php echo $row['it_notax']; ?>">
                    <?php } ?>
                    <?php echo $it_name; ?>
                    <?php echo $cp_button; ?>
                    <div class="sod_code"><?php echo _t('商品番号'); ?>: <?php echo stripslashes($row['it_id']); ?></div>
                    <?php if ($it_options) { ?>
                    <div class="sod_option"><?php echo $it_options; ?></div>
                    <?php } ?>
                    <div class="sod_qty_price"><?php if ($row['io_type'] == 0 && $row['io_id'] !== '') { echo get_text($row['io_id'])._t('箱', $lang).($sum['buy_cnt'] > 1 ? ' × '.number_format($sum['buy_cnt']) : ''); } else { echo number_format($sum['qty']).'個'; } ?> ・ <span class="total_price"><?php echo number_format($sell_price); ?></span>円</div>
                 </div>
            </td>
            <td class="td_num" data-label="<?php echo _t('총수량'); ?>"><?php echo number_format($sum['qty']); ?></td>
            <td class="td_numbig  text_right" data-label="<?php echo _t('판매가'); ?>"><?php echo number_format($sell_price/$row['io_id']); ?></td>
            <td class="td_numbig  text_right" data-label="<?php echo _t('소계'); ?>"><span class="total_price"><?php echo number_format($sell_price); ?></span></td>
            <td class="td_numbig  text_right" data-label="<?php echo _t('포인트'); ?>"><?php echo number_format($point); ?></td>
            <td class="td_dvr" data-label="<?php echo _t('배송비'); ?>"><?php echo $ct_send_cost; ?></td>
        </tr>

        <?php
            $tot_point      += $point;
            $tot_sell_price += $sell_price;
        } // for 끝

        if ($i == 0) {
            //echo '<tr><td colspan="7" class="empty_table">장바구니에 담긴 상품이 없습니다.</td></tr>';
            alert('<?php echo _t("장바구니가 비어 있습니다");?>.', G5_SHOP_URL.'/cart.php');
        } else {
            // 배송비 계산
            $send_cost = get_sendcost($s_cart_id);
        }

        // 복합과세처리
        if($default['de_tax_flag_use']) {
            $comm_tax_mny = round(($tot_tax_mny + $send_cost) / 1.1);
            $comm_vat_mny = ($tot_tax_mny + $send_cost) - $comm_tax_mny;
        }
        ?>
        </tbody>
        </table>
    </div>

    <?php if ($goods_count) $goods .= ' '._t("외").' '.$goods_count._t('건'); ?>
    <!-- } 주문상품 확인 끝 -->

        <input type="hidden" name="od_price"    value="<?php echo $tot_sell_price; ?>">
        <input type="hidden" name="org_od_price"    value="<?php echo $tot_sell_price; ?>">
        <input type="hidden" name="od_send_cost" value="<?php echo $send_cost; ?>">
        <input type="hidden" name="od_send_cost2" value="0">
        <input type="hidden" name="item_coupon" value="0">
        <input type="hidden" name="od_coupon" value="0">
        <input type="hidden" name="od_send_coupon" value="0">
        <input type="hidden" name="od_goods_name" value="<?php echo $goods; ?>">

        <?php
        // 결제대행사별 코드 include (결제대행사 정보 필드)
        require_once(G5_SHOP_PATH.'/'.$default['de_pg_service'].'/orderform.2.php');

        if($is_kakaopay_use) {
            require_once(G5_SHOP_PATH.'/kakaopay/orderform.2.php');
        }
        ?>

        <!-- 주문하시는 분 입력 시작 { -->
        <section id="sod_frm_orderer">
            <h2><?php echo _t('配送先情報'); ?></h2>

            <div class="tbl_frm01 tbl_wrap">
                <table>
                <tbody>
                <tr>
                    <th scope="row">
						<label for="od_name"><?php echo _t('お名前（カタカナ）'); ?><span class="req-star" aria-hidden="true">*</span><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
					</th>
                    <td>
						<input type="text" name="od_name" value="<?php echo trim(get_text($member['mb_name3']).' '.get_text($member['mb_name4'])); ?>" id="od_name" required class="frm_input required" maxlength="20" placeholder="<?php echo _t('セイ メイ'); ?>">
						<span class="frm_info"><?php echo _t('国際配送に使用するため、お名前はカタカナでご入力ください。'); ?><br><?php echo _t('例：ヤマダ タロウ'); ?></span>
					</td>
                </tr>

                <?php if (!$is_member) { // 비회원이면 ?>
                <tr>
                    <th scope="row"><label for="od_pwd"><?php echo _t('비밀번호'); ?></label></th>
                    <td>
                        <span class="frm_info"><?php echo _t('영,숫자 3~20자 (주문서 조회시 필요)'); ?></span>
                        <input type="password" name="od_pwd" id="od_pwd" required class="frm_input required" maxlength="20">
                    </td>
                </tr>
                <?php } ?>

                <tr>
                    <th scope="row"><label for="od_tel"><?php echo _t('電話番号'); ?><span class="req-star" aria-hidden="true">*</span><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label></th>
                    <td><input type="text" name="od_tel" value="<?php echo format_tel_hyphen($member['mb_tel']); ?>" id="od_tel" required class="frm_input required tel_hyphen" maxlength="13" placeholder="000-0000-0000"></td>
                </tr>
                <!--<tr>
                    <th scope="row"><label for="od_hp"><?php echo _t('핸드폰'); ?></label></th>
                    <td><input type="text" name="od_hp" value="<?php echo get_text($member['mb_hp']); ?>" id="od_hp" class="frm_input" maxlength="20"></td>
                </tr>-->

				<!-- 주문하시는 분 주소는 배송지 정보와 중복되어 UI에서 제거. od_addr* 는 배송지"주문자와 동일" 기능과 서버측 저장을 위해 회원 프로필 주소로 채워 hidden 유지 -->
                                <input type="hidden" name="od_zip" id="od_zip" value="<?php echo $member['mb_zip1'].$member['mb_zip2']; ?>">
                                <input type="hidden" name="od_addr1" id="od_addr1" value="<?php echo get_text($member['mb_addr1']) ?>">
                                <input type="hidden" name="od_addr2" id="od_addr2" value="<?php echo get_text($member['mb_addr2']) ?>">
                                <input type="hidden" name="od_addr_jibeon" value="<?php echo get_text($member['mb_addr_jibeon']); ?>">
<!--                 <tr> -->
<!--                     <th scope="row">주소</th> -->
<!--                     <td> -->
<!--                         <label for="od_zip" class="sound_only">우편번호<strong class="sound_only"> <?php echo _t('필수'); ?></strong></label> -->
<!--                         <input type="text" name="od_zip" value="<?php echo $member['mb_zip1'].$member['mb_zip2']; ?>" id="od_zip" required class="frm_input required" size="8" maxlength="6" placeholder="우편번호"> -->
<!--                         <button type="button" class="btn_address" onclick="win_zip('forderform', 'od_zip', 'od_addr1', 'od_addr2', 'od_addr3', 'od_addr_jibeon');">주소 검색</button><br> -->
<!--                         <input type="text" name="od_addr1" value="<?php echo get_text($member['mb_addr1']) ?>" id="od_addr1" required class="frm_input frm_address required" size="60" placeholder="기본주소"> -->
<!--                         <label for="od_addr1" class="sound_only">기본주소<strong class="sound_only"> <?php echo _t('필수'); ?></strong></label><br> -->
<!--                         <input type="text" name="od_addr2" value="<?php echo get_text($member['mb_addr2']) ?>" id="od_addr2" class="frm_input frm_address" size="60" placeholder="상세주소"> -->
<!--                         <label for="od_addr2" class="sound_only">상세주소</label> -->
<!--                         <br> -->
<!--                         <input type="text" name="od_addr3" value="<?php echo get_text($member['mb_addr3']) ?>" id="od_addr3" class="frm_input frm_address" size="60" readonly="readonly" placeholder="참고항목"> -->
<!--                         <label for="od_addr3" class="sound_only">참고항목</label><br> -->
<!--                         <input type="hidden" name="od_addr_jibeon" value="<?php echo get_text($member['mb_addr_jibeon']); ?>"> -->
<!--                     </td> -->
<!--                 </tr> -->
                <tr>
                    <th scope="row"><label for="od_email"><?php echo _t('メールアドレス'); ?><span class="req-star" aria-hidden="true">*</span><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label></th>
                    <td><input type="text" name="od_email" value="<?php echo $member['mb_email']; ?>" id="od_email" required class="frm_input required" size="35" maxlength="100"></td>
                </tr>

                <?php if ($default['de_hope_date_use']) { // 배송희망일 사용 ?>
                <tr>
                    <th scope="row"><label for="od_hope_date"><?php echo _t('희망배송일'); ?></label></th>
                    <td>
                        <!-- <select name="od_hope_date" id="od_hope_date">
                        <option value="">선택하십시오.</option>
                        <?php
                        for ($i=0; $i<7; $i++) {
                            $sdate = date("Y-m-d", time()+86400*($default['de_hope_date_after']+$i));
                            echo '<option value="'.$sdate.'">'.$sdate.' ('.get_yoil($sdate).')</option>'.PHP_EOL;
                        }
                        ?>
                        </select> -->
                        <input type="text" name="od_hope_date" value="" id="od_hope_date" required class="frm_input required" size="11" maxlength="10" readonly="readonly"> <?php echo _t('이후로 배송 바랍니다.'); ?>
                    </td>
                </tr>
                <?php } ?>
                </tbody>
                </table>
            </div>
        </section>
        <!-- } 주문하시는 분 입력 끝 -->

        <!-- 받으시는 분 입력 시작 { -->
        <section id="sod_frm_taker">
            <h2><span class="sod_frm_taker_title"><?php echo _t('받으시는 분'); ?></span><?php if($is_member) { ?><a href="<?php echo G5_SHOP_URL; ?>/orderaddress.php" id="order_address" class="sod_addr_manage_btn"><i class="fa fa-map-marker" aria-hidden="true"></i> <?php echo _t('배송지목록'); ?></a><?php } ?></h2>

            <div class="tbl_frm01 tbl_wrap">
                <table>
                <tbody>
                <!-- 받으시는 분 이름은 주문자 이름과 동일하게 자동 반영 (숨김 필드) -->
                <input type="hidden" name="od_b_name" id="od_b_name" value="">
                <?php if($is_member) { ?>
                <!-- 배송지명은 받으시는 분 이름으로 서버에서 자동 저장 (orderformupdate.php) -->
                <input type="hidden" name="ad_subject" id="ad_subject" value="">
                <?php } ?>
                <input type="hidden" name="od_b_tel" id="od_b_tel" value="">
				<!--
                <tr>
                    <th scope="row"><label for="od_b_hp"><?php echo _t('핸드폰'); ?></label></th>
                    <td><input type="text" name="od_b_hp" id="od_b_hp" class="frm_input" maxlength="20"></td>
                </tr>-->

                <!-- <tr> -->
                <!--     <th scope="row"><?php echo _t('주소'); ?></th> -->
                <!--     <td id="sod_frm_addr"> -->
                <!--         <label for="od_b_zip" class="sound_only"><?php echo _t('우편번호'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label> -->
                <!--         <input type="text" name="od_b_zip" id="od_b_zip" required class="frm_input required" size="8" maxlength="6" placeholder="<?php echo _t('우편번호'); ?>"> -->
                <!--         <button type="button" class="btn_address" onclick="win_zip('forderform', 'od_b_zip', 'od_b_addr1', 'od_b_addr2', 'od_b_addr3', 'od_b_addr_jibeon');"><?php echo _t('주소 검색'); ?></button><br> -->
                <!--         <input type="text" name="od_b_addr1" id="od_b_addr1" required class="frm_input frm_address required" size="60" placeholder="<?php echo _t('기본주소'); ?>"> -->
                <!--         <label for="od_b_addr1" class="sound_only"><?php echo _t('기본주소'); ?><strong> 필수</strong></label><br> -->
                <!--         <input type="text" name="od_b_addr2" id="od_b_addr2" class="frm_input frm_address" size="60" placeholder="<?php echo _t('상세주소'); ?>"> -->
                <!--         <label for="od_b_addr2" class="sound_only"><?php echo _t('상세주소'); ?></label> -->
                <!--         <br> -->
                <!--         <input type="text" name="od_b_addr3" id="od_b_addr3" readonly="readonly" class="frm_input frm_address" size="60" placeholder="<?php echo _t('참고항목'); ?>"> -->
                <!--         <label for="od_b_addr3" class="sound_only"><?php echo _t('참고항목'); ?></label><br> -->
                <!--         <input type="hidden" name="od_b_addr_jibeon" value=""> -->
                <!--     </td> -->
                <!-- </tr> -->

				<tr class="od_addr_row">
                                <td id="sod_frm_addr">
                                    <label class="sound_only"><?php echo _t("주소", $lang); ?></label>

                                    <label for="od_b_zip" class="od_addr_sub_label"><?php echo _t("郵便番号", $lang); ?><span class="req-star" aria-hidden="true">*</span><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
                                    <div class="od_zip_input_wrap">
                                        <span class="od_zip_icon">〒</span>
                                        <input type="text" name="od_b_zip" id="od_b_zip" required class="frm_input required" size="8" maxlength="8" placeholder="000-0000">
                                    </div>
									<b class="tooltip tooltip-top-right"><?php echo _t("郵便番号を入力すると、住所が自動で入力されます。", $lang); ?></b>

                                    <label for="od_b_addr1" class="od_addr_sub_label"><?php echo _t("都道府県・市区町村", $lang); ?><span class="req-star" aria-hidden="true">*</span><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
                                    <input type="text" name="od_b_addr1" id="od_b_addr1" size="60" class="frm_input frm_address required" placeholder="<?php echo _t("都道府県・市区町村", $lang); ?>">

                                    <label for="od_b_addr2" class="od_addr_sub_label"><?php echo _t("町名・番地", $lang); ?><span class="req-star" aria-hidden="true">*</span><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
                                    <input type="text" name="od_b_addr2" id="od_b_addr2" size="60" class="frm_input frm_address required" placeholder="<?php echo _t("例：○○町1-2-3", $lang); ?>">

                                    <label for="od_b_addr3" class="od_addr_sub_label"><?php echo _t("建物名・部屋番号（任意）", $lang); ?></label>
                                    <input type="text" name="od_b_addr3" id="od_b_addr3" size="60" class="frm_input frm_address" placeholder="<?php echo _t("建物名・部屋番号など", $lang); ?>">

                                    <input type="hidden" name="od_b_addr_jibeon" value="">
                                </td>
                            </tr>
                </tbody>
                </table>
            </div>
        </section>
        <!-- } 받으시는 분 입력 끝 -->

        <section id="sod_frm_memo">
            <h2><?php echo _t('配送のご要望（任意）'); ?></h2>
            <textarea name="od_memo" id="od_memo" placeholder="<?php echo _t('配送に関するご要望を入力してください（例：置き配、宅配ボックス指定など）'); ?>"></textarea>
        </section>
    </div>

    <div class="sod_right">
        <section id="sod_frm_pay_method">
            <h2><?php echo _t('お支払い方法'); ?></h2>
            <div id="od_pay_sl">
                <?php
                if (!$default['de_card_point'])
                    echo '<p id="sod_frm_pt_alert"><strong>'._t("무통장입금").'</strong>'._t("이외의 결제 수단으로 결제하시는 경우 포인트를 적립해드리지 않습니다.").'</p>';

                $multi_settle == 0;
                $checked = '';

                $escrow_title = "";
                if ($default['de_escrow_use']) {
                    $escrow_title = _t("에스크로")."<br>";
                }

                if ($is_kakaopay_use || $default['de_bank_use'] || $default['de_vbank_use'] || $default['de_iche_use'] || $default['de_card_use'] || $default['de_hp_use'] || $default['de_easy_pay_use'] || $default['de_inicis_lpay_use'] || $default['de_stripe_use'] ) {
                    echo '<fieldset id="sod_frm_paysel">';
                    echo '<legend>'._t('결제방법 선택').'</legend>';
                }

                // 카카오페이
                if($is_kakaopay_use) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_kakaopay" name="od_settle_case" value="KAKAOPAY" '.$checked.'> <label for="od_settle_kakaopay" class="kakaopay_icon lb_icon">KAKAOPAY</label>'.PHP_EOL;
                    $checked = '';
                }

                // 무통장입금 사용
                if ($default['de_bank_use']) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_bank" name="od_settle_case" value="무통장" '.$checked.'> <label for="od_settle_bank" class="lb_icon bank_icon">'._t('무통장입금').'</label>'.PHP_EOL;
                    $checked = '';
                }

                // 가상계좌 사용
                if ($default['de_vbank_use']) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_vbank" name="od_settle_case" value="가상계좌" '.$checked.'> <label for="od_settle_vbank" class="lb_icon vbank_icon">'.$escrow_title.''._t('가상계좌').'</label>'.PHP_EOL;
                    $checked = '';
                }

                // 계좌이체 사용
                if ($default['de_iche_use']) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_iche" name="od_settle_case" value="계좌이체" '.$checked.'> <label for="od_settle_iche" class="lb_icon iche_icon">'.$escrow_title.''._t('계좌이체').'</label>'.PHP_EOL;
                    $checked = '';
                }

                // 휴대폰 사용
                if ($default['de_hp_use']) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_hp" name="od_settle_case" value="휴대폰" '.$checked.'> <label for="od_settle_hp" class="lb_icon hp_icon">'._t('휴대폰').'</label>'.PHP_EOL;
                    $checked = '';
                }

                // 신용카드 사용
                if ($default['de_card_use']) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_card" name="od_settle_case" value="신용카드" '.$checked.'> <label for="od_settle_card" class="lb_icon card_icon">'._t('신용카드').'</label>'.PHP_EOL;
                    $checked = '';
                }
				
				// wetoz : stripe
                if ($default['de_stripe_use']) {
                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_stripe" name="od_settle_case" checked value="stripe" '.$checked.'> <label for="od_settle_stripe" class="lb_icon card_icon" style="padding-left:57px;">Credit / Debit Card</label>'.PHP_EOL;
                    echo '<input type="hidden" name="stripeToken" id="stripeToken" />'.PHP_EOL;
                    $checked = '';
                }

                // wetoz : eximbay
                if ($default['de_eximbay_use']) { 
                    
                    ?>
                    <style>
                        #sod_frm_paysel .paypal_icon {background: url('./eximbay/img/pay_icon12.png') no-repeat 17px 50% #fff;}
                        #sod_frm_paysel .alipay_icon {background: url('./eximbay/img/pay_icon11.png') no-repeat 17px 50% #fff;}
                        #sod_frm_paysel .wechat_icon {background: url('./eximbay/img/pay_icon10.png') no-repeat 17px 50% #fff;}
                    </style>
                    <?php
                    require_once(G5_SHOP_PATH.'/eximbay/orderform.enc.php');
                    $de_eximbay_pay = unserialize($default['de_eximbay_pay']);
                    if (is_array($de_eximbay_pay)) { 
                        $z = 0;
                        foreach ($de_eximbay_pay as $k) {
                            $pay_name = payment_type($k);
                            $pay_class = 'card_icon';
                            if (strtolower($pay_name) == 'paypal') { 
                                $pay_class = 'paypal_icon';
                            } 
                            else if (strtolower($pay_name) == 'alipay') { 
                                $pay_class = 'alipay_icon';
                            } 
                            else if (strtolower($pay_name) == 'wechat') { 
                                $pay_class = 'wechat_icon';
                            } 
                            echo '<input type="radio" checked id="od_settle_eximbay'.$z.'" name="od_settle_case" value="'.$k.'" class="od_settle_eximbay" data-eximbay="1"> <label for="od_settle_eximbay'.$z.'" class="lb_icon '.$pay_class.'">'.$pay_name.'</label>'.PHP_EOL;
                            $z++;
                        }
                        $checked = '';
                    }
                }

                // PG 간편결제
                if($default['de_easy_pay_use']) {
                    switch($default['de_pg_service']) {
                        case 'lg':
                            $pg_easy_pay_name = 'PAYNOW';
                            break;
                        case 'inicis':
                            $pg_easy_pay_name = 'KPAY';
                            break;
                        default:
                            $pg_easy_pay_name = 'PAYCO';
                            break;
                    }

                    $multi_settle++;
                    echo '<input type="radio" id="od_settle_easy_pay" name="od_settle_case" value="간편결제" '.$checked.'> <label for="od_settle_easy_pay" class="'.$pg_easy_pay_name.' lb_icon">'.$pg_easy_pay_name.'</label>'.PHP_EOL;
                    $checked = '';
                }

                //이니시스 Lpay
                if($default['de_inicis_lpay_use']) {
                    echo '<input type="radio" id="od_settle_inicislpay" data-case="lpay" name="od_settle_case" value="lpay" '.$checked.'> <label for="od_settle_inicislpay" class="inicis_lpay lb_icon">L.pay</label>'.PHP_EOL;
                    $checked = '';
                }

                $temp_point = 0;
                // 회원이면서 포인트사용이면
                if ($is_member && $config['cf_use_point'])
                {
                    // 포인트 결제 사용 포인트보다 회원의 포인트가 크다면
                    if ($member['mb_point'] >= $default['de_settle_min_point'])
                    {
                        $temp_point = (int)$default['de_settle_max_point'];

                        if($temp_point > (int)$tot_sell_price)
                            $temp_point = (int)$tot_sell_price;

                        if($temp_point > (int)$member['mb_point'])
                            $temp_point = (int)$member['mb_point'];

                        $point_unit = (int)$default['de_settle_point_unit'];
                        $temp_point = (int)((int)($temp_point / $point_unit) * $point_unit);
                ?>
                <div class="sod_frm_point">
                    <div>
                        <label for="od_temp_point"><?php echo _t('사용 포인트'); ?>(<?php echo $point_unit; ?><?php echo _t('점 단위'); ?>)</label>
                        <input type="hidden" name="max_temp_point" value="<?php echo $temp_point; ?>">
                        <input type="text" name="od_temp_point" value="0" id="od_temp_point"  size="7"> <?php echo _t('점'); ?>
                    </div>
                    <div id="sod_frm_pt">
                        <span><strong><?php echo _t('보유포인트'); ?></strong><?php echo display_point($member['mb_point']); ?></span>
                        <span class="max_point_box"><strong><?php echo _t('최대 사용 가능 포인트'); ?></strong><em id="use_max_point"><?php echo display_point($temp_point); ?></em></span>
                    </div>
                </div>
                <?php
                    $multi_settle++;
                    }
                }

                if ($default['de_bank_use']) {
                    // 은행계좌를 배열로 만든후
                    $str = explode("\n", trim($default['de_bank_account']));
                    if (count($str) <= 1)
                    {
                        $bank_account = '<input type="hidden" name="od_bank_account" value="'.$str[0].'">'.$str[0].PHP_EOL;
                    }
                    else
                    {
                        $bank_account = '<select name="od_bank_account" id="od_bank_account">'.PHP_EOL;
                        $bank_account .= '<option value="">선택하십시오.</option>';
                        for ($i=0; $i<count($str); $i++)
                        {
                            //$str[$i] = str_replace("\r", "", $str[$i]);
                            $str[$i] = trim($str[$i]);
                            $bank_account .= '<option value="'.$str[$i].'">'.$str[$i].'</option>'.PHP_EOL;
                        }
                        $bank_account .= '</select>'.PHP_EOL;
                    }
                    echo '<div id="settle_bank" style="display:none">';
                    echo '<label for="od_bank_account" class="sound_only">입금할 계좌</label>';
                    echo $bank_account;
                    echo '<br><label for="od_deposit_name">입금자명</label> ';
                    echo '<input type="text" name="od_deposit_name" id="od_deposit_name" size="10" maxlength="20">';
                    echo '</div>';
                }

                if ($is_kakaopay_use || $default['de_bank_use'] || $default['de_vbank_use'] || $default['de_iche_use'] || $default['de_card_use'] || $default['de_hp_use'] || $default['de_easy_pay_use'] || $default['de_inicis_lpay_use'] 
					|| $default['de_stripe_use']) {
                    echo '</fieldset>';
                }

                if ($multi_settle == 0)
                    //echo '<p>결제할 방법이 없습니다.<br>운영자에게 알려주시면 감사하겠습니다.</p>';
					//echo "<p><BR></p>";

                ?>
            </div>
        </section>
        <!-- } 결제수단 카드 끝 -->
        <section id="sod_frm_pay_amount">
            <h2><?php echo _t('お支払い金額'); ?></h2>
        <!-- 주문상품 합계 시작 { -->
        <div id="sod_bsk_tot">
            <ul>
                <li class="sod_bsk_sell">
                    <span><?php echo _t('주문'); ?></span>
                    <strong><?php echo number_format($tot_sell_price); ?></strong><?php echo _t('원'); ?>
                </li>
                <li class="sod_bsk_coupon">
                    <span><?php echo _t('쿠폰할인'); ?></span>
                    <strong id="ct_tot_coupon">0</strong><?php echo _t('원'); ?>
                </li>
                <li class="sod_bsk_dvr">
                    <span><?php echo _t('배송비'); ?></span>
                    <strong><?php echo number_format($send_cost); ?></strong><?php echo _t('원'); ?>
                </li>
                <li class="sod_bsk_point">
                    <span><?php echo _t('포인트'); ?></span>
                    <strong><?php echo number_format($tot_point); ?></strong><?php echo _t('점'); ?>
                </li>
               <li class="sod_bsk_cnt">
                    <span><?php echo _t('총계'); ?></span>
                    <?php $tot_price = $tot_sell_price + $send_cost; // 총계 = 주문상품금액합계 + 배송비 ?>
                    <strong id="ct_tot_price"><?php echo number_format($tot_price); ?></strong><?php echo _t('원'); ?>
                </li>

            </ul>
        </div>
        <!-- } 주문상품 합계 끝 -->


        <!-- 결제정보 입력 시작 { -->
        <?php
        if ($default['de_pg_service'] == 'kcp' && !($default['de_iche_use'] || $default['de_vbank_use'] || $default['de_hp_use'] || $default['de_card_use'] || $default['de_samsung_pay_use'] || $is_kakaopay_use )) { 
            ?>
            <form name="sm_form" method="POST">
                <input type="hidden" name="good_name"     value="<?php echo $goods; ?>">
                <input type="hidden" name="good_mny"      value="<?php echo $tot_price ?>" >
                <input type="hidden" name="buyr_name"     value="">
                <input type="hidden" name="buyr_tel1"     value="">
                <input type="hidden" name="buyr_tel2"     value="">
                <input type="hidden" name="buyr_mail"     value="">
                <input type="hidden" name="settle_method" value="">
                <input type="hidden" name="payco_direct"   value="">
                <input type="hidden" name="ordr_idxx" value="<?php echo $od_id; ?>">
                <input type="hidden" name="approval_key" id="approval">
                <input type="hidden" name="rcvr_name" value="">
                <input type="hidden" name="rcvr_tel1" value="">
                <input type="hidden" name="rcvr_tel2" value="">
                <input type="hidden" name="rcvr_add1" value="">
                <input type="hidden" name="rcvr_add2" value="">
                <input type="hidden" name="rcvr_mail" value="">
                <input type="hidden" name="rcvr_zipx" value="">
            </form>
            <?php
        }

        $oc_cnt = $sc_cnt = 0;
        if($is_member) {
            // 주문쿠폰
            $sql = " select cp_id
                        from {$g5['g5_shop_coupon_table']}
                        where mb_id IN ( '{$member['mb_id']}', '전체회원' )
                          and cp_method = '2'
                          and cp_start <= '".G5_TIME_YMD."'
                          and cp_end >= '".G5_TIME_YMD."'
                          and cp_minimum <= '$tot_sell_price' ";
            $res = sql_query($sql);

            for($k=0; $cp=sql_fetch_array($res); $k++) {
                if(is_used_coupon($member['mb_id'], $cp['cp_id']))
                    continue;

                $oc_cnt++;
            }

            if($send_cost > 0) {
                // 배송비쿠폰
                $sql = " select cp_id
                            from {$g5['g5_shop_coupon_table']}
                            where mb_id IN ( '{$member['mb_id']}', '전체회원' )
                              and cp_method = '3'
                              and cp_start <= '".G5_TIME_YMD."'
                              and cp_end >= '".G5_TIME_YMD."'
                              and cp_minimum <= '$tot_sell_price' ";
                $res = sql_query($sql);

                for($k=0; $cp=sql_fetch_array($res); $k++) {
                    if(is_used_coupon($member['mb_id'], $cp['cp_id']))
                        continue;

                    $sc_cnt++;
                }
            }
        }
        ?>


            <div class="pay_tbl">
                <table>
                <tbody>
                <?php if($oc_cnt > 0) { ?>
                <tr>
                    <th scope="row"><?php echo _t('주문할인'); ?></th>
                    <td>
                        <strong id="od_cp_price">0</strong><?php echo _t('원'); ?>
                        <input type="hidden" name="od_cp_id" value="">
                        <button type="button" id="od_coupon_btn" class="btn_frmline"><?php echo _t('쿠폰적용'); ?></button>
                    </td>
                </tr>
                <?php } ?>
                <?php if($sc_cnt > 0) { ?>
                <tr>
                    <th scope="row"><?php echo _t('배송비할인'); ?></th>
                    <td>
                        <strong id="sc_cp_price">0</strong><?php echo _t('원'); ?>
                        <input type="hidden" name="sc_cp_id" value="">
                        <button type="button" id="sc_coupon_btn" class="btn_frmline"><?php echo _t('쿠폰적용'); ?></button>
                    </td>
                </tr>
                <?php } ?>

                <tr>
                    <th><?php echo _t('추가배송비'); ?></th>
                    <td><strong id="od_send_cost2">0</strong><?php echo _t('원'); ?><!--<br>(<?php echo _t('지역에 따라 추가되는 도선료 등의 배송비입니다.'); ?>)--></td>
                </tr>
                </tbody>
                </table>
            </div>
            <div id="od_tot_price">
                <span><?php echo _t('총 주문금액'); ?></span>
                <strong><?php echo number_format($tot_price); ?></strong><?php echo _t('원'); ?>
            </div>

			<div class="sod_pay_notice">
				<p class="sod_pay_notice_title"><?php echo _t('クレジット/デビットカードでお支払い'); ?></p>
				<ul class="sod_pay_notice_list">
					<li><?php echo _t('決済完了後のキャンセル、及び注文変更はお受付出来ません。'); ?></li>
					<li><?php echo _t('サイトに記載の「円価格」が適用されます。'); ?></li>
				</ul>
				<p class="sod_pay_notice_title"><?php echo _t('【安心セキュリティ】'); ?></p>
				<p><?php echo _t('クレジットカード情報の漏洩防止のため、クレジットカード情報は保存しておりません。'); ?></p>

				<div class="sod_pay_badges"><img src="/shop/img/bottomImg.png" alt="Visa, Mastercard, American Express, JCB"></div>

				<p class="sod_pay_notice_sub"><?php echo _t('海外決済が可能なカードで決済が可能です。'); ?></p>
				<p class="sod_pay_contact"><?php echo _t('お支払い・ご注文に関するお問い合わせ'); ?><br>
					<b><?php echo get_text($config['cf_admin_email']); ?></b></p>
			</div>
        </section>
        <!-- } 결제 정보 입력 끝 -->

        <?php
        // 결제대행사별 코드 include (주문버튼)
        require_once(G5_SHOP_PATH.'/'.$default['de_pg_service'].'/orderform.3.php');

        if($is_kakaopay_use) {
            require_once(G5_SHOP_PATH.'/kakaopay/orderform.3.php');
        }
        ?>

        <?php
        if ($default['de_escrow_use']) {
            // 결제대행사별 코드 include (에스크로 안내)
            require_once(G5_SHOP_PATH.'/'.$default['de_pg_service'].'/orderform.4.php');
        }
        ?>
    </div>

</div>
</form>

<?php
if( $default['de_inicis_lpay_use'] ){   //이니시스 L.pay 사용시
    require_once(G5_SHOP_PATH.'/inicis/lpay_order.script.php');
}
?>
<script>
// 전화번호 000-0000-0000 형태로 자동 정리
function formatTelHyphen(el) {
    if (!el) return;
    var digits = el.value.replace(/[^0-9]/g, '').slice(0, 11);
    var formatted = digits;
    if (digits.length > 7) {
        formatted = digits.slice(0, 3) + '-' + digits.slice(3, 7) + '-' + digits.slice(7);
    } else if (digits.length > 3) {
        formatted = digits.slice(0, 3) + '-' + digits.slice(3);
    }
    el.value = formatted;
}

// 우편번호 000-0000 형태로 자동 정리 + 7자리가 되면 주소 자동조회
function formatZipHyphen(el) {
    if (!el) return '';
    var digits = el.value.replace(/[^0-9]/g, '').slice(0, 7);
    var formatted = digits;
    if (digits.length > 3) {
        formatted = digits.slice(0, 3) + '-' + digits.slice(3);
    }
    el.value = formatted;
    return digits;
}

function autoFillAddressFromZip(zipEl, addr1Name) {
    var digits = zipEl.value.replace(/[^0-9]/g, '');
    if (digits.length !== 7) return;

    $.ajax({
        type: 'get',
        url: '<?php echo G5_URL; ?>/jpaddr.php',
        data: { type: 'search', zipcode: digits },
        dataType: 'json'
    }).done(function(response) {
        if (response && response.length > 0) {
            var addr = response[0];
            var f = document.forderform;
            // 都道府県・市区町村 (도도부현+시구정촌)
            var addr1El = f[addr1Name];
            if (addr1El) {
                addr1El.value = [addr.address1, addr.address2].filter(function(v){ return v; }).join('');
            }
            // 町名・番地 (정명은 자동, 번지는 사용자가 이어서 입력)
            var addr2El = f[addr1Name.replace('addr1', 'addr2')];
            if (addr2El) {
                addr2El.value = addr.address3 || '';
                addr2El.focus();
                var pos = addr2El.value.length;
                if (addr2El.setSelectionRange) addr2El.setSelectionRange(pos, pos);
            }
        }
    });
}

window.closeCouponModal = function(){
    $('#modal_coupon_apply').modal('hide');
    $('#modal_od_coupon_apply').modal('hide');
};

var zipcode = "";
var form_action_url = "<?php echo $order_action_url; ?>";

$(function() {
    var $cp_btn_el;
    var $cp_row_el;

    $(".tel_hyphen").on("input", function() {
        formatTelHyphen(this);
    });

    // 받으시는 분 이름/전화번호는 위쪽 주문자 정보와 동일하게 자동 반영 (숨김 필드)
    $("#od_name").on("input", function() {
        $("#od_b_name").val(this.value);
    });
    $("#od_b_name").val($("#od_name").val());

    $("#od_tel").on("input", function() {
        $("#od_b_tel").val(this.value);
    });
    $("#od_b_tel").val($("#od_tel").val());

    $("#od_b_zip").on("input", function() {
        formatZipHyphen(this);
        autoFillAddressFromZip(this, 'od_b_addr1');
    });

    $(".cp_btn").click(function() {
        $cp_btn_el = $(this);
        $cp_row_el = $(this).closest("tr");
        $("#cp_frm").remove();
        var it_id = $cp_btn_el.closest("tr").find("input[name^=it_id]").val();

        $.post(
            "./orderitemcoupon.php",
            { it_id: it_id,  sw_direct: "<?php echo $sw_direct; ?>" },
            function(data) {
                $cp_btn_el.after(data);
            }
        );
    });

    $(document).on("click", ".cp_apply", function() {
        var $el = $(this).closest("tr");
        var cp_id = $el.find("input[name='f_cp_id[]']").val();
        var price = $el.find("input[name='f_cp_prc[]']").val();
        var subj = $el.find("input[name='f_cp_subj[]']").val();
        var sell_price;

        if(parseInt(price) == 0) {
            if(!confirm(subj+"クーポンの割引金額は"+price+"円です。\nクーポンを適用しますか？")) {
                return false;
            }
        }

        // 이미 사용한 쿠폰이 있는지
        var cp_dup = false;
        var cp_dup_idx;
        var $cp_dup_el;
        $("input[name^=cp_id]").each(function(index) {
            var id = $(this).val();

            if(id == cp_id) {
                cp_dup_idx = index;
                cp_dup = true;
                $cp_dup_el = $(this).closest("tr");;

                return false;
            }
        });

        if(cp_dup) {
            var it_name = $("input[name='it_name["+cp_dup_idx+"]']").val();
            if(!confirm(subj+ "クーポンは"+it_name+"に使用されています。\n"+it_name+"のクーポンを取り消してから適用しますか？")) {
                return false;
            } else {
                coupon_cancel($cp_dup_el);
                $("#cp_frm").remove();
                $cp_dup_el.find(".cp_btn").text("適用").focus();
                $cp_dup_el.find(".cp_cancel").remove();
            }
        }

        var $s_el = $cp_row_el.find(".total_price");;
        sell_price = parseInt($cp_row_el.find("input[name^=it_price]").val());
        sell_price = sell_price - parseInt(price);
        if(sell_price < 0) {
            alert("クーポン割引額が商品の注文金額を上回るため、クーポンを適用できません。");
            return false;
        }
        $s_el.text(number_format(String(sell_price)));
        $cp_row_el.find("input[name^=cp_id]").val(cp_id);
        $cp_row_el.find("input[name^=cp_price]").val(price);

        calculate_total_price();
        $("#cp_frm").remove();
        $cp_btn_el.text("<?php echo _t('변경')?>").focus();
        if(!$cp_row_el.find(".cp_cancel").size())
            $cp_btn_el.after("<button type=\"button\" class=\"cp_cancel\"><?php echo _t('취소')?></button>");
    });

    $(document).on("click", "#cp_close", function() {
        $("#cp_frm").remove();
        $cp_btn_el.focus();
    });

    $(document).on("click", ".cp_cancel", function() {
        coupon_cancel($(this).closest("tr"));
        calculate_total_price();
        $("#cp_frm").remove();
        $(this).closest("tr").find(".cp_btn").text("<?php echo _t('적용')?>").focus();
        $(this).remove();
    });

    $("#od_coupon_btn").click(function() {
        $("#od_coupon_frm").remove();
        var $this = $(this);
        var price = parseInt($("input[name=org_od_price]").val()) - parseInt($("input[name=item_coupon]").val());
        if(price <= 0) {
            alert('商品金額が0円のため、クーポンを使用できません。');
            return false;
        }
        $.post(
            "./ordercoupon.php",
            { price: price },
            function(data) {
                $this.after(data);
            }
        );
    });

	//coupon 적용버튼 
    $(document).on("click", ".od_cp_apply", function() {

        var $el = $(this).closest("tr");
        var cp_id = $el.find("input[name='o_cp_id[]']").val();
        var price = parseInt($el.find("input[name='o_cp_prc[]']").val());
        var subj = $el.find("input[name='o_cp_subj[]']").val();
        var send_cost = $("input[name=od_send_cost]").val();
        var item_coupon = parseInt($("input[name=item_coupon]").val());
        var od_price = parseInt($("input[name=org_od_price]").val()) - item_coupon;

        if(price == 0) {
            if(!confirm(subj+"クーポンの割引金額は"+price+"円です。\nクーポンを適用しますか？")) {
                return false;
            }
        }

        if(od_price - price <= 0) {
            alert("クーポン割引額が注文金額を上回るため、クーポンを適用できません。");
            return false;
        }

        $("input[name=sc_cp_id]").val("");
        $("#sc_coupon_btn").text("<?php echo _t('쿠폰적용');?>");
        $("#sc_coupon_cancel").remove();

        $("input[name=od_price]").val(od_price - price);
        $("input[name=od_cp_id]").val(cp_id);
        $("input[name=od_coupon]").val(price);
        $("input[name=od_send_coupon]").val(0);
        $("#od_cp_price").text(number_format(String(price)));
        $("#sc_cp_price").text(0);

		//추가한 금액
		$("#ct_tot_coupon").html( number_format(String(price)));
		$("#ct_tot_price").html(number_format(String(od_price-price)));


        calculate_order_price();
        $("#od_coupon_frm").remove();
        $("#od_coupon_btn").text("<?php echo _t('변경')?>").focus();
        if(!$("#od_coupon_cancel").size())
            $("#od_coupon_btn").after("<button type=\"button\" id=\"od_coupon_cancel\" class=\"cp_cancel\"><?php echo _t('취소')?></button>");
    });

    $(document).on("click", "#od_coupon_close", function() {
        $("#od_coupon_frm").remove();
        $("#od_coupon_btn").focus();
    });

    $(document).on("click", "#od_coupon_cancel", function() {
        var org_price = $("input[name=org_od_price]").val();
        var item_coupon = parseInt($("input[name=item_coupon]").val());
        $("input[name=od_price]").val(org_price - item_coupon);
        $("input[name=sc_cp_id]").val("");
        $("input[name=od_coupon]").val(0);
        $("input[name=od_send_coupon]").val(0);
        $("#od_cp_price").text(0);
        $("#sc_cp_price").text(0);
        calculate_order_price();
        $("#od_coupon_frm").remove();
        $("#od_coupon_btn").text("<?php echo _t('쿠폰적용');?>").focus();
        $(this).remove();
        $("#sc_coupon_btn").text("<?php echo _t('쿠폰적용');?>");
        $("#sc_coupon_cancel").remove();
    });

    $("#sc_coupon_btn").click(function() {
        $("#sc_coupon_frm").remove();
        var $this = $(this);
        var price = parseInt($("input[name=od_price]").val());
        var send_cost = parseInt($("input[name=od_send_cost]").val());
        $.post(
            "./ordersendcostcoupon.php",
            { price: price, send_cost: send_cost },
            function(data) {
                $this.after(data);
            }
        );
    });

    $(document).on("click", ".sc_cp_apply", function() {
        var $el = $(this).closest("tr");
        var cp_id = $el.find("input[name='s_cp_id[]']").val();
        var price = parseInt($el.find("input[name='s_cp_prc[]']").val());
        var subj = $el.find("input[name='s_cp_subj[]']").val();
        var send_cost = parseInt($("input[name=od_send_cost]").val());

        if(parseInt(price) == 0) {
            if(!confirm(subj+"クーポンの割引金額は"+price+"円です。\nクーポンを適用しますか？")) {
                return false;
            }
        }

        $("input[name=sc_cp_id]").val(cp_id);
        $("input[name=od_send_coupon]").val(price);
        $("#sc_cp_price").text(number_format(String(price)));
        calculate_order_price();
        $("#sc_coupon_frm").remove();
        $("#sc_coupon_btn").text("<?php echo _t('변경')?>").focus();
        if(!$("#sc_coupon_cancel").size())
            $("#sc_coupon_btn").after("<button type=\"button\" id=\"sc_coupon_cancel\" class=\"cp_cancel\"><?php echo _t('취소')?></button>");
    });

    $(document).on("click", "#sc_coupon_close", function() {
        $("#sc_coupon_frm").remove();
        $("#sc_coupon_btn").focus();
    });

    $(document).on("click", "#sc_coupon_cancel", function() {
        $("input[name=od_send_coupon]").val(0);
        $("#sc_cp_price").text(0);
        calculate_order_price();
        $("#sc_coupon_frm").remove();
        $("#sc_coupon_btn").text("クーポン適用").focus();
        $(this).remove();
    });

    $("#od_b_addr2").focus(function() {
        var zip = $("#od_b_zip").val().replace(/[^0-9]/g, "");
        if(zip == "")
            return false;

        var code = String(zip);

        if(zipcode == code)
            return false;

        zipcode = code;
        calculate_sendcost(code);
    });

    $("#od_settle_bank").on("click", function() {
        $("[name=od_deposit_name]").val( $("[name=od_name]").val() );
        $("#settle_bank").show();
    });
    
    // wetoz : eximbay : ,.od_settle_eximbay 추가
    $("#od_settle_iche,#od_settle_card,#od_settle_vbank,#od_settle_hp,#od_settle_easy_pay,#od_settle_kakaopay,.od_settle_eximbay,#od_settle_stripe").bind("click", function() {
        $("#settle_bank").hide();
    });

    // 배송지목록
    $("#order_address").on("click", function() {
        var url = this.href;
        window.open(url, "win_address", "left=100,top=100,width=800,height=600,scrollbars=1");
        return false;
    });
});

function coupon_cancel($el)
{
    var $dup_sell_el = $el.find(".total_price");
    var $dup_price_el = $el.find("input[name^=cp_price]");
    var org_sell_price = $el.find("input[name^=it_price]").val();

    $dup_sell_el.text(number_format(String(org_sell_price)));
    $dup_price_el.val(0);
    $el.find("input[name^=cp_id]").val("");
}

function calculate_total_price()
{
    var $it_prc = $("input[name^=it_price]");
    var $cp_prc = $("input[name^=cp_price]");
    var tot_sell_price = sell_price = tot_cp_price = 0;
    var it_price, cp_price, it_notax;
    var tot_mny = comm_tax_mny = comm_vat_mny = comm_free_mny = tax_mny = vat_mny = 0;
    var send_cost = parseInt($("input[name=od_send_cost]").val());

    $it_prc.each(function(index) {
        it_price = parseInt($(this).val());
        cp_price = parseInt($cp_prc.eq(index).val());
        sell_price += it_price;
        tot_cp_price += cp_price;
    });

    tot_sell_price = sell_price - tot_cp_price + send_cost;

    $("#ct_tot_coupon").text(number_format(String(tot_cp_price)));
    $("#ct_tot_price").text(number_format(String(tot_sell_price)));

    $("input[name=good_mny]").val(tot_sell_price);
    $("input[name=od_price]").val(sell_price - tot_cp_price);
    $("input[name=item_coupon]").val(tot_cp_price);
    $("input[name=od_coupon]").val(0);
    $("input[name=od_send_coupon]").val(0);
    <?php if($oc_cnt > 0) { ?>
    $("input[name=od_cp_id]").val("");
    $("#od_cp_price").text(0);
    if($("#od_coupon_cancel").size()) {
        $("#od_coupon_btn").text("クーポン適用");
        $("#od_coupon_cancel").remove();
    }
    <?php } ?>
    <?php if($sc_cnt > 0) { ?>
    $("input[name=sc_cp_id]").val("");
    $("#sc_cp_price").text(0);
    if($("#sc_coupon_cancel").size()) {
        $("#sc_coupon_btn").text("クーポン適用");
        $("#sc_coupon_cancel").remove();
    }
    <?php } ?>
    $("input[name=od_temp_point]").val(0);
    <?php if($temp_point > 0 && $is_member) { ?>
    calculate_temp_point();
    <?php } ?>
    calculate_order_price();
}

function calculate_order_price()
{
    var sell_price = parseInt($("input[name=od_price]").val());
    var send_cost = parseInt($("input[name=od_send_cost]").val());
    var send_cost2 = parseInt($("input[name=od_send_cost2]").val());
    var send_coupon = parseInt($("input[name=od_send_coupon]").val());
    var tot_price = sell_price + send_cost + send_cost2 - send_coupon;

    $("input[name=good_mny]").val(tot_price);
    $("#od_tot_price").text(number_format(String(tot_price)));
    <?php if($temp_point > 0 && $is_member) { ?>
    calculate_temp_point();
    <?php } ?>
}

function calculate_temp_point()
{
    var sell_price = parseInt($("input[name=od_price]").val());
    var mb_point = parseInt(<?php echo $member['mb_point']; ?>);
    var max_point = parseInt(<?php echo $default['de_settle_max_point']; ?>);
    var point_unit = parseInt(<?php echo $default['de_settle_point_unit']; ?>);
    var temp_point = max_point;

    if(temp_point > sell_price)
        temp_point = sell_price;

    if(temp_point > mb_point)
        temp_point = mb_point;

    temp_point = parseInt(temp_point / point_unit) * point_unit;

    $("#use_max_point").text(number_format(String(temp_point))+"ポイント");
    $("input[name=max_temp_point]").val(temp_point);
}

function calculate_sendcost(code)
{
    $.post(
        "./ordersendcost.php",
        { zipcode: code },
        function(data) {
            $("input[name=od_send_cost2]").val(data);
            $("#od_send_cost2").text(number_format(String(data)));

            zipcode = code;

            calculate_order_price();
        }
    );
}

function calculate_tax()
{
    var $it_prc = $("input[name^=it_price]");
    var $cp_prc = $("input[name^=cp_price]");
    var sell_price = tot_cp_price = 0;
    var it_price, cp_price, it_notax;
    var tot_mny = comm_free_mny = tax_mny = vat_mny = 0;
    var send_cost = parseInt($("input[name=od_send_cost]").val());
    var send_cost2 = parseInt($("input[name=od_send_cost2]").val());
    var od_coupon = parseInt($("input[name=od_coupon]").val());
    var send_coupon = parseInt($("input[name=od_send_coupon]").val());
    var temp_point = 0;

    $it_prc.each(function(index) {
        it_price = parseInt($(this).val());
        cp_price = parseInt($cp_prc.eq(index).val());
        sell_price += it_price;
        tot_cp_price += cp_price;
        it_notax = $("input[name^=it_notax]").eq(index).val();
        if(it_notax == "1") {
            comm_free_mny += (it_price - cp_price);
        } else {
            tot_mny += (it_price - cp_price);
        }
    });

    if($("input[name=od_temp_point]").size())
        temp_point = parseInt($("input[name=od_temp_point]").val());

    tot_mny += (send_cost + send_cost2 - od_coupon - send_coupon - temp_point);
    if(tot_mny < 0) {
        comm_free_mny = comm_free_mny + tot_mny;
        tot_mny = 0;
    }

    tax_mny = Math.round(tot_mny / 1.1);
    vat_mny = tot_mny - tax_mny;
    $("input[name=comm_tax_mny]").val(tax_mny);
    $("input[name=comm_vat_mny]").val(vat_mny);
    $("input[name=comm_free_mny]").val(comm_free_mny);
}

function forderform_check(f)
{
    // 재고체크
    var stock_msg = order_stock_check();
    if(stock_msg.trim() != "") {
        alert(stock_msg);
        return false;
    }

    errmsg = "";
    errfld = "";
    var deffld = "";

    check_field(f.od_name, "<?php echo _t('주문하시는 분 이름을 입력하십시오.');?>"); 
    if (typeof(f.od_pwd) != 'undefined')
    {
        clear_field(f.od_pwd);
        if( (f.od_pwd.value.length<3) || (f.od_pwd.value.search(/([^A-Za-z0-9]+)/)!=-1) )
            error_field(f.od_pwd, "会員でない場合は、注文書照会時に必要なパスワードを3桁以上入力してください。");
    }
    check_field(f.od_tel,   "<?php echo _t('주문하시는 분 전화번호를 입력하십시오.');?>");

    clear_field(f.od_email);
    if(f.od_email.value=='' || f.od_email.value.search(/(\S+)@(\S+)\.(\S+)/) == -1)
        error_field(f.od_email, "<?php echo _t('E-mail을 바르게 입력해 주십시오.');?>");

    if (typeof(f.od_hope_date) != "undefined")
    {
        clear_field(f.od_hope_date);
        if (!f.od_hope_date.value)
            error_field(f.od_hope_date, "<?php echo _t('희망배송일을 선택하여 주십시오.');?>");
    }

    check_field(f.od_b_addr1, "<?php echo _t('주소검색을 이용하여 받으시는 분 주소를 입력하십시오.');?>");
    //check_field(f.od_b_addr2, "받으시는 분의 상세주소를 입력하십시오.");
    check_field(f.od_b_zip, "");

    var od_settle_bank = document.getElementById("od_settle_bank");
    if (od_settle_bank) {
        if (od_settle_bank.checked) {
            check_field(f.od_bank_account, "<?php echo _t('계좌번호를 선택하세요.');?>");
            check_field(f.od_deposit_name, "<?php echo _t('입금자명을 입력하세요.');?>");
        }
    }

    // 배송비를 받지 않거나 더 받는 경우 아래식에 + 또는 - 로 대입
    f.od_send_cost.value = parseInt(f.od_send_cost.value);

    if (errmsg)
    {
        alert(errmsg);
        errfld.focus();
        return false;
    }

    var settle_case = document.getElementsByName("od_settle_case");
    var settle_check = false;
    var settle_method = "";
    for (i=0; i<settle_case.length; i++)
    {
        if (settle_case[i].checked)
        {
            settle_check = true;
            settle_method = settle_case[i].value;
            break;
        }
    }
    if (!settle_check)
    {
        alert("お支払い方法を選択してください。");
        return false;
    }

    var od_price = parseInt(f.od_price.value);
    var send_cost = parseInt(f.od_send_cost.value);
    var send_cost2 = parseInt(f.od_send_cost2.value);
    var send_coupon = parseInt(f.od_send_coupon.value);

    var max_point = 0;
    if (typeof(f.max_temp_point) != "undefined")
        max_point  = parseInt(f.max_temp_point.value);

    var temp_point = 0;
    if (typeof(f.od_temp_point) != "undefined") {
        if (f.od_temp_point.value)
        {
            var point_unit = parseInt(<?php echo $default['de_settle_point_unit']; ?>);
            temp_point = parseInt(f.od_temp_point.value);

            if (temp_point < 0) {
                alert("포인트를 0 이상 입력하세요.");
                f.od_temp_point.select();
                return false;
            }

            if (temp_point > od_price) {
                alert("상품 주문금액(배송비 제외) 보다 많이 포인트결제할 수 없습니다.");
                f.od_temp_point.select();
                return false;
            }

            if (temp_point > <?php echo (int)$member['mb_point']; ?>) {
                alert("회원님의 포인트보다 많이 결제할 수 없습니다.");
                f.od_temp_point.select();
                return false;
            }

            if (temp_point > max_point) {
                alert(max_point + "점 이상 결제할 수 없습니다.");
                f.od_temp_point.select();
                return false;
            }

            if (parseInt(parseInt(temp_point / point_unit) * point_unit) != temp_point) {
                alert("포인트를 "+String(point_unit)+"점 단위로 입력하세요.");
                f.od_temp_point.select();
                return false;
            }

            // pg 결제 금액에서 포인트 금액 차감
            if(settle_method != "무통장") {
                f.good_mny.value = od_price + send_cost + send_cost2 - send_coupon - temp_point;
            }
        }
    }

    var tot_price = od_price + send_cost + send_cost2 - send_coupon - temp_point;

    if (document.getElementById("od_settle_iche")) {
        if (document.getElementById("od_settle_iche").checked) {
            if (tot_price < 150) {
                alert("계좌이체는 150원 이상 결제가 가능합니다.");
                return false;
            }
        }
    }

    if (document.getElementById("od_settle_card")) {
        if (document.getElementById("od_settle_card").checked) {
            if (tot_price < 1000) {
                alert("신용카드는 1000원 이상 결제가 가능합니다.");
                return false;
            }
        }
    }

    if (document.getElementById("od_settle_hp")) {
        if (document.getElementById("od_settle_hp").checked) {
            if (tot_price < 350) {
                alert("휴대폰은 350원 이상 결제가 가능합니다.");
                return false;
            }
        }
    }

    <?php if($default['de_tax_flag_use']) { ?>
    calculate_tax();
    <?php } ?>
		
		// wetoz : stripe {
    if (settle_method == 'stripe') {

        $('#display_pay_button').hide();
        $('#display_pay_process').show();

        stripe_set();
        return false;
    }
    // } wetoz : stripe

    <?php if($default['de_pg_service'] == 'inicis') { ?>
    if( f.action != form_action_url ){
        f.action = form_action_url;
        f.removeAttribute("target");
        f.removeAttribute("accept-charset");
    }
    <?php } ?>

    // 카카오페이 지불
    if(settle_method == "KAKAOPAY") {
        <?php if($default['de_tax_flag_use']) { ?>
        f.SupplyAmt.value = parseInt(f.comm_tax_mny.value) + parseInt(f.comm_free_mny.value);
        f.GoodsVat.value  = parseInt(f.comm_vat_mny.value);
        <?php } ?>
        getTxnId(f);
        return false;
    }

    <?php if($default['de_eximbay_use']) { // wetoz : eximbay ?>
    var eximbay_use = $(':input:radio[name=od_settle_case]:checked').attr('data-eximbay');
    if (eximbay_use == '1' && settle_method != '무통장') {
        fnSubmit(f);
        return false;
    }
    <?php } ?>

    var form_order_method = '';

    if( settle_method == "lpay" ){      //이니시스 L.pay 이면 ( 이니시스의 삼성페이는 모바일에서만 단독실행 가능함 )
        form_order_method = 'samsungpay';
    }

    if( jQuery(f).triggerHandler("form_sumbit_order_"+form_order_method) !== false ) {

        // pay_method 설정
        <?php if($default['de_pg_service'] == 'kcp') { ?>
        f.site_cd.value = f.def_site_cd.value;
        f.payco_direct.value = "";
        switch(settle_method)
        {
            case "계좌이체":
                f.pay_method.value   = "010000000000";
                break;
            case "가상계좌":
                f.pay_method.value   = "001000000000";
                break;
            case "휴대폰":
                f.pay_method.value   = "000010000000";
                break;
            case "신용카드":
                f.pay_method.value   = "100000000000";
                break;
            case "간편결제":
                <?php if($default['de_card_test']) { ?>
                f.site_cd.value      = "S6729";
                <?php } ?>
                f.pay_method.value   = "100000000000";
                f.payco_direct.value = "Y";
                break;
            default:
                f.pay_method.value   = "무통장";
                break;
        }
        <?php } else if($default['de_pg_service'] == 'lg') { ?>
        f.LGD_EASYPAY_ONLY.value = "";
        if(typeof f.LGD_CUSTOM_USABLEPAY === "undefined") {
            var input = document.createElement("input");
            input.setAttribute("type", "hidden");
            input.setAttribute("name", "LGD_CUSTOM_USABLEPAY");
            input.setAttribute("value", "");
            f.LGD_EASYPAY_ONLY.parentNode.insertBefore(input, f.LGD_EASYPAY_ONLY);
        }

        switch(settle_method)
        {
            case "계좌이체":
                f.LGD_CUSTOM_FIRSTPAY.value = "SC0030";
                f.LGD_CUSTOM_USABLEPAY.value = "SC0030";
                break;
            case "가상계좌":
                f.LGD_CUSTOM_FIRSTPAY.value = "SC0040";
                f.LGD_CUSTOM_USABLEPAY.value = "SC0040";
                break;
            case "휴대폰":
                f.LGD_CUSTOM_FIRSTPAY.value = "SC0060";
                f.LGD_CUSTOM_USABLEPAY.value = "SC0060";
                break;
            case "신용카드":
                f.LGD_CUSTOM_FIRSTPAY.value = "SC0010";
                f.LGD_CUSTOM_USABLEPAY.value = "SC0010";
                break;
            case "간편결제":
                var elm = f.LGD_CUSTOM_USABLEPAY;
                if(elm.parentNode)
                    elm.parentNode.removeChild(elm);
                f.LGD_EASYPAY_ONLY.value = "PAYNOW";
                break;
            default:
                f.LGD_CUSTOM_FIRSTPAY.value = "무통장";
                break;
        }
        <?php }  else if($default['de_pg_service'] == 'inicis') { ?>
        switch(settle_method)
        {
            case "계좌이체":
                f.gopaymethod.value = "DirectBank";
                break;
            case "가상계좌":
                f.gopaymethod.value = "VBank";
                break;
            case "휴대폰":
                f.gopaymethod.value = "HPP";
                break;
            case "신용카드":
                f.gopaymethod.value = "Card";
                f.acceptmethod.value = f.acceptmethod.value.replace(":useescrow", "");
                break;
            case "간편결제":
                f.gopaymethod.value = "Kpay";
                break;
            case "lpay":
                f.gopaymethod.value = "onlylpay";
                f.acceptmethod.value = f.acceptmethod.value+":cardonly";
                break;
            default:
                f.gopaymethod.value = "무통장";
                break;
        }
        <?php } ?>

        // 결제정보설정
        <?php if($default['de_pg_service'] == 'kcp') { ?>
        f.buyr_name.value = f.od_name.value;
        f.buyr_mail.value = f.od_email.value;
        f.buyr_tel1.value = f.od_tel.value;
        f.buyr_tel2.value = f.od_hp.value;
        f.rcvr_name.value = f.od_b_name.value;
        f.rcvr_tel1.value = f.od_b_tel.value;
        f.rcvr_tel2.value = f.od_b_hp.value;
        f.rcvr_mail.value = f.od_email.value;
        f.rcvr_zipx.value = f.od_b_zip.value;
        f.rcvr_add1.value = f.od_b_addr1.value;
        f.rcvr_add2.value = f.od_b_addr2.value;

        if(f.pay_method.value != "무통장") {
            jsf__pay( f );
        } else {
            f.submit();
        }
        <?php } ?>
        <?php if($default['de_pg_service'] == 'lg') { ?>
        f.LGD_BUYER.value = f.od_name.value;
        f.LGD_BUYEREMAIL.value = f.od_email.value;
        f.LGD_BUYERPHONE.value = f.od_hp.value;
        f.LGD_AMOUNT.value = f.good_mny.value;
        f.LGD_RECEIVER.value = f.od_b_name.value;
        f.LGD_RECEIVERPHONE.value = f.od_b_hp.value;
        <?php if($default['de_escrow_use']) { ?>
        f.LGD_ESCROW_ZIPCODE.value = f.od_b_zip.value;
        f.LGD_ESCROW_ADDRESS1.value = f.od_b_addr1.value;
        f.LGD_ESCROW_ADDRESS2.value = f.od_b_addr2.value;
        f.LGD_ESCROW_BUYERPHONE.value = f.od_hp.value;
        <?php } ?>
        <?php if($default['de_tax_flag_use']) { ?>
        f.LGD_TAXFREEAMOUNT.value = f.comm_free_mny.value;
        <?php } ?>

        if(f.LGD_CUSTOM_FIRSTPAY.value != "무통장") {
            launchCrossPlatform(f);
        } else {
            f.submit();
        }
        <?php } ?>
        <?php if($default['de_pg_service'] == 'inicis') { ?>
        f.price.value       = f.good_mny.value;
        <?php if($default['de_tax_flag_use']) { ?>
        f.tax.value         = f.comm_vat_mny.value;
        f.taxfree.value     = f.comm_free_mny.value;
        <?php } ?>
        f.buyername.value   = f.od_name.value;
        f.buyeremail.value  = f.od_email.value;
        f.buyertel.value    = f.od_tel.value;
        f.recvname.value    = f.od_b_name.value;
        f.recvtel.value     = f.od_b_tel.value;
        f.recvpostnum.value = f.od_b_zip.value;
        f.recvaddr.value    = f.od_b_addr1.value + " " +f.od_b_addr2.value;

        if(f.gopaymethod.value != "무통장") {
            // 주문정보 임시저장
            var order_data = $(f).serialize();
            var save_result = "";
            $.ajax({
                type: "POST",
                data: order_data,
                url: g5_url+"/shop/ajax.orderdatasave.php",
                cache: false,
                async: false,
                success: function(data) {
                    save_result = data;
                }
            });

            if(save_result) {
                alert(save_result);
                return false;
            }

            if(!make_signature(f))
                return false;
            
            paybtn(f);
        } else {
            f.submit();
        }
        <?php } ?>
    }

}

<?php if ($default['de_hope_date_use']) { ?>
$(function(){
    $("#od_hope_date").datepicker({ changeMonth: true, changeYear: true, dateFormat: "yy-mm-dd", showButtonPanel: true, yearRange: "c-99:c+99", minDate: "+<?php echo (int)$default['de_hope_date_after']; ?>d;", maxDate: "+<?php echo (int)$default['de_hope_date_after'] + 6; ?>d;" });
});
<?php } ?>
</script>


<?php if ($default['de_stripe_use']) { // wetoz : stripe ?>
    <?php include_once(G5_SHOP_PATH.'/settle_stripe.inc.php'); ?>
    <script src="https://checkout.stripe.com/checkout.js"></script>
    <script type="text/javascript">
    <!--
    var handler = StripeCheckout.configure({
        key: "<?php echo $stripe['publishable_key'];?>",
        locale: 'auto',
        token: function(token, args) {
            document.forms.forderform.stripeToken.value = token.id;
            document.forms.forderform.submit();
        },
        closed: function (token) {
            $('#display_pay_button').show();
            $('#display_pay_process').hide();
        }
    });
    $(window).on('popstate', function() {
        handler.close();
        $('#display_pay_button').show();
        $('#display_pay_process').hide();
    });
    function stripe_set() {

        var f = document.forms.forderform;

        var pay_price = f.good_mny.value;
        var pay_email = f.od_email.value;

        if ('<?php echo strtoupper($default['de_stripe_currency'])?>' == 'USD') {
            pay_price = (parseFloat(pay_price) * 100);
        }

        handler.open({
            image: '<?php echo $stripe_logo_image?>',
            name: '<?php echo stripslashes($goods); ?>',
            description: 'カード情報を入力してください。',
            currency: '<?php echo $default['de_stripe_currency']?>',
            email: pay_email,
            amount: pay_price
        });
    }
    //-->
    </script>
<?php } ?>
		
