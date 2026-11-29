<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

if (!defined("_ORDERINQUIRY_")) exit; // 개별 페이지 접근 불가

// 테마에 orderinquiry.sub.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_inquiry_file = G5_THEME_SHOP_PATH.'/orderinquiry.sub.php';
    if(is_file($theme_inquiry_file)) {
        include_once($theme_inquiry_file);
        return;
        unset($theme_inquiry_file);
    }
}
?>

<!-- 주문 내역 목록 시작 { -->
<?php if (!$limit) { ?><div class="mypage-order-total"><?php echo _t('총'); ?> <?php echo $cnt; ?> <?php echo _t('건'); ?></div><?php } ?>
<div class="mypage-order-table">
    <div class="mypage-order-thead">
        <span class="mypage-oc-date"><?php echo _t('주문일시'); ?> / <?php echo _t('주문서번호'); ?></span>
        <span class="mypage-oc-item"><?php echo _t('상품명'); ?>(<?php echo _t('개수'); ?>)</span>
        <span class="mypage-oc-price"><?php echo _t('주문금액'); ?></span>
        <span class="mypage-oc-state"><?php echo _t('상태'); ?></span>
    </div>
    <?php
    $sql = " select *
           from {$g5['g5_shop_order_table']}
          where mb_id = '{$member['mb_id']}'
          order by od_id desc
          $limit ";
    $result = sql_query($sql);
    for ($i=0; $row=sql_fetch_array($result); $i++)
    {
        $uid = md5($row['od_id'].$row['od_time'].$row['od_ip']);

        switch($row['od_status']) {
            case '주문':
                $od_status = '<span class="state-label state-01">'._t('입금확인중').'</span>';
                break;
            case '입금':
                $od_status = '<span class="state-label state-02">'._t('입금완료').'</span>';
                break;
            case '준비':
                $od_status = '<span class="state-label state-03">'._t('상품준비중').'</span>';
                break;
            case '배송':
                $od_status = '<span class="state-label state-04">'._t('상품배송').'</span>';
                break;
            case '완료':
                $od_status = '<span class="state-label state-05">'._t('배송완료').'</span>';
                break;
            default:
                $od_status = '<span class="state-label state-06">'._t('주문취소').'</span>';
                break;
        }

        // 주문에 포함된 대표 상품 1건 (썸네일/이름 표시용)
        $sql_cart = " select it_id, it_name from {$g5['g5_shop_cart_table']}
                       where od_id = '{$row['od_id']}' order by ct_id asc limit 1 ";
        $cart_row = sql_fetch($sql_cart);
        $qty_row  = sql_fetch(" select sum(ct_qty) as q from {$g5['g5_shop_cart_table']} where od_id = '{$row['od_id']}' ");
        ?>
        <div class="mypage-order-card">
            <input type="hidden" name="ct_id[<?php echo $i; ?>]" value="<?php echo $row['ct_id']; ?>">
            <div class="mypage-order-row-main">
                <div class="mypage-oc-date">
                    <span class="mypage-order-date"><?php echo substr($row['od_time'],2,14); ?> (<?php echo get_yoil($row['od_time']); ?>)</span>
                    <span class="mypage-order-id"><?php echo $row['od_id']; ?></span>
                </div>
                <div class="mypage-oc-item">
                    <?php if ($cart_row && $cart_row['it_id']) { ?>
                    <div class="mypage-order-thumb"><?php echo get_it_image($cart_row['it_id'], 60, 60); ?></div>
                    <span class="mypage-order-itname"><?php echo stripslashes(_t($cart_row['it_name'])); ?></span>
                    <?php } ?>
                    <span class="mypage-order-qty">(<?php echo number_format(($qty_row && $qty_row['q'] > 0) ? $qty_row['q'] : $row['od_cart_count']); ?>箱)</span>
                </div>
                <div class="mypage-oc-price"><?php echo display_priceRecent($row['od_cart_price'] + $row['od_send_cost'] + $row['od_send_cost2']); ?></div>
                <div class="mypage-oc-state"><?php echo $od_status; ?></div>
            </div>
            <div class="mypage-order-row-foot">
                <a href="<?php echo G5_SHOP_URL; ?>/orderinquiryview.php?od_id=<?php echo $row['od_id']; ?>&amp;uid=<?php echo $uid; ?>" class="mypage-order-detail-btn"><?php echo _t("注文詳細を見る") ?></a>
            </div>
        </div>
        <?php
    }

    if ($i == 0)
        echo '<div class="mypage-empty"><i class="fa fa-exclamation-circle" aria-hidden="true"></i>'._t('주문 내역이 없습니다.').'</div>';
    ?>
</div>
<!-- } 주문 내역 목록 끝 -->
