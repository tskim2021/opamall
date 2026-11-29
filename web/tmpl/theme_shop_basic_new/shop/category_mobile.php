<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

function get_mshop_category_mobile($ca_id, $len)
{
    global $g5;

    $sql = " select ca_id, ca_name from {$g5['g5_shop_category_table']}
                where ca_use = '1' ";
    if($ca_id)
        $sql .= " and ca_id like '$ca_id%' ";
    $sql .= " and length(ca_id) = '$len' order by ca_order, ca_id ";

    return $sql;
}

$mshop_categories = get_shop_category_array(true);
?>

<div id="mobile_category" class="menu">
    <div class="menu_wr">

        <?php echo outlogin('shop_basic_mobile'); // 아웃로그인 ?>

        <div class="content">
            <?php
            $i = 0;
            foreach($mshop_categories as $cate1){
                if( empty($cate1) ) continue;

                $mshop_ca_row1 = $cate1['text'];
                if($i == 0){
                    echo '<ul class="cate">'.PHP_EOL;
                    ?>
                    <?php if($default['de_type1_list_use']) { ?><li style="width:20%; float:left;"><a href="<?php echo shop_type_url('1'); ?>"><?php echo _t("히트상품"); ?></a></li><?php }?>
                    <?php if($default['de_type2_list_use']) { ?><li style="width:20%; float:left;"><a href="<?php echo shop_type_url('2'); ?>"><?php echo _t("추천상품"); ?></a></li><?php }?>
                    <?php if($default['de_type3_list_use']) { ?><li style="width:20%; float:left;"><a href="<?php echo shop_type_url('3'); ?>"><?php echo _t("NEW"); ?></a></li><?php }?>
                    <?php if($default['de_type4_list_use']) { ?><li style="width:20%; float:left;"><a href="<?php echo shop_type_url('4'); ?>"><?php echo _t("BEST"); ?></a></li><?php }?>
                    <?php if($default['de_type5_list_use']) { ?><li style="width:20%; float:left;"><a href="<?php echo shop_type_url('5'); ?>"><?php echo _t("SALE"); ?></a></li><?php }?>
                <?php }?>
                <li style="clear:both;">
                <a href="<?php echo $mshop_ca_row1['url']; ?>"><?php echo get_text($mshop_ca_row1['ca_name']); ?></a>
                <?php
                if( count($cate1) > 1 )
                    echo '<button class="sub_ct_toggle ct_op sub_ct_toggle_1st">'.get_text($mshop_ca_row1['ca_name']).' サブカテゴリーを開く</button>'.PHP_EOL;

                $j=0;
                foreach($cate1 as $key=>$cate2){
                    if( empty($cate2) || $key === 'text' ) continue;

                    $mshop_ca_row2 = $cate2['text'];
                    if($j == 0)
                        echo '<ul class="sub_cate sub_cate1 sub_cate_mm sub_cate_bb">'.PHP_EOL;
                    ?>
                    <li>
                    <a href="<?php echo $mshop_ca_row2['url']; ?>"><?php echo get_text($mshop_ca_row2['ca_name']); ?></a>
                    <?php
                    $mshop_ca_res3 = sql_query(get_mshop_category_mobile($mshop_ca_row2['ca_id'], 6));
                    if( count($cate2) > 1 )
                        echo '<button type="button" class="sub_ct_toggle ct_op sub_ct_toggle_bt">'.get_text($mshop_ca_row2['ca_name']).' サブカテゴリーを開く</button>'.PHP_EOL;

                    $k = 0;
                    foreach($cate2 as $cate3_key=>$cate3){
                        if( empty($cate2) || $cate3_key === 'text' ) continue;

                        $mshop_ca_row3 = $cate3['text'];
                        if($k == 0)
                            echo '<ul class="sub_cate sub_cate2">'.PHP_EOL;
                        ?>
                        <li>
                        <a href="<?php echo $mshop_ca_row3['url']; ?>"><?php echo get_text($mshop_ca_row3['ca_name']); ?></a>
                        <?php
                        $mshop_ca_res4 = sql_query(get_mshop_category_mobile($mshop_ca_row3['ca_id'], 8));
                        if(sql_num_rows($mshop_ca_res4))
                            echo '<button type="button" class="sub_ct_toggle ct_op sub_ct_toggle_bt">'.get_text($mshop_ca_row3['ca_name']).' サブカテゴリーを開く</button>'.PHP_EOL;

                        for($m=0; $mshop_ca_row4=sql_fetch_array($mshop_ca_res4); $m++) {
                            if($m == 0)
                                echo '<ul class="sub_cate sub_cate3">'.PHP_EOL;
                            ?>
                            <li>
                            <a href="<?php echo shop_category_url($mshop_ca_row4['ca_id']); ?>"><?php echo get_text($mshop_ca_row4['ca_name']); ?></a>
                            <?php
                            $mshop_ca_res5 = sql_query(get_mshop_category_mobile($mshop_ca_row4['ca_id'], 10));
                            if(sql_num_rows($mshop_ca_res5))
                                echo '<button type="button" class="sub_ct_toggle ct_op sub_ct_toggle_bt">'.get_text($mshop_ca_row4['ca_name']).' サブカテゴリーを開く</button>'.PHP_EOL;

                            for($n=0; $mshop_ca_row5=sql_fetch_array($mshop_ca_res5); $n++) {
                                if($n == 0)
                                    echo '<ul class="sub_cate sub_cate4">'.PHP_EOL;
                                ?>
                                <li>
                                    <a href="<?php echo shop_category_url($mshop_ca_row5['ca_id']); ?>"><?php echo get_text($mshop_ca_row5['ca_name']); ?></a>
                                </li>
                                <?php
                            }

                            if($n > 0)
                                echo '</ul>'.PHP_EOL;
                            ?>
                            </li>
                            <?php
                        }

                        if($m > 0)
                            echo '</ul>'.PHP_EOL;
                        ?>
                        </li>
                        <?php
                        $k++;
                    }

                    if($k > 0)
                        echo '</ul>'.PHP_EOL;
                    ?>
                    </li>
                    <?php
                    $j++;
                }

                if($j > 0)
                    echo '</ul>'.PHP_EOL;
                ?>
                </li>
                <?php
                $i++;
            }   // end for

            if($i > 0)
                echo '</ul>'.PHP_EOL;
            else
                echo '<p>カテゴリーがありません。</p>'.PHP_EOL;
            ?>
        </div>

        <?php include(G5_SHOP_SKIN_PATH.'/boxtodayview.mobile.skin.php'); // 오늘 본 상품 ?>

        <ul id="cate_tnb">
            <li><a href="<?php echo G5_SHOP_URL; ?>/mypage.php"><i class="fa fa-user-circle-o" aria-hidden="true"></i> <?php echo _t("마이쇼핑"); ?></a></li>
            <li><a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php"><i class="fa fa-list-alt" aria-hidden="true"></i> <?php echo _t("주문내역"); ?></a></li>
            <li><a href="<?php echo G5_BBS_URL ?>/faq.php"><i class="fa fa-question"></i> <?php echo _t("FAQ"); ?></a></li>
            <li><a href="<?php echo G5_BBS_URL ?>/qalist.php"><i class="fa fa-comments"></i> <?php echo _t("1:1문의"); ?></a></li>
            <li><a href="<?php echo G5_SHOP_URL ?>/itemuselist.php"><i class="fa fa-camera"></i> <?php echo _t("사용후기"); ?></a></li>
			<!--<li><a href="<?php echo G5_SHOP_URL ?>/personalpay.php"><i class="fa fa-credit-card"></i> <?php echo _t("개인결제"); ?></a></li>-->
            <li><a href="<?php echo G5_SHOP_URL ?>/itemqalist.php"><i class="fa fa-pencil-square-o" aria-hidden="true"></i> <?php echo _t("상품문의"); ?></a></li>
            <!--<li><a href="<?php echo G5_SHOP_URL; ?>/couponzone.php"><i class="fa fa-ticket"></i> <?php echo _t("쿠폰존"); ?></a></li>-->
            <li><a href="<?php echo get_pretty_url('notice'); ?>"><i class="fa fa-home"></i> <?php echo _t("공지사항"); ?></a></li>
            <!--<li><a href="<?php echo get_pretty_url('qna'); ?>"><i class="fa fa-pencil" aria-hidden="true"></i> <?php echo _t("질문과답변"); ?></a></li>-->
            <li><a href="<?php echo get_pretty_url('event'); ?>"><i class="fa fa-gift" aria-hidden="true"></i> <?php echo _t("이벤트"); ?></a></li>
            <!--<li><a href="<?php echo get_pretty_url('review'); ?>"><i class="fa fa-picture-o" aria-hidden="true"></i> <?php echo _t("포토리뷰"); ?></a></li>-->
        </ul>
    </div>
</div>
<script>
    jQuery(function ($){

        $("button.sub_ct_toggle_1st").on("click", function() {
            var $this = $(this);
            $sub_ul = $(this).closest("li").children("ul.sub_cate");
            $sub_ul.removeClass("sub_cate_mm");

            $('.sub_cate_mm').slideUp();

            if($sub_ul.size() > 0) {
                var txt = $this.text();

                if($sub_ul.is(":visible")) {
                    txt = txt.replace(/閉じる$/, "開く");
                    $this
                        .removeClass("ct_cl")
                        .text(txt);
                } else {
                    txt = txt.replace(/開く$/, "閉じる");
                    $this
                        .addClass("ct_cl")
                        .text(txt);
                }

                $sub_ul.slideToggle();
                $('.sub_cate_bb').addClass("sub_cate_mm");
            }
        });

        $("button.sub_ct_toggle_bt").on("click", function() {
            var $this = $(this);
            $sub_ul = $(this).closest("li").children("ul.sub_cate");

            if($sub_ul.size() > 0) {
                var txt = $this.text();

                if($sub_ul.is(":visible")) {
                    txt = txt.replace(/閉じる$/, "開く");
                    $this
                        .removeClass("ct_cl")
                        .text(txt);
                } else {
                    txt = txt.replace(/開く$/, "閉じる");
                    $this
                        .addClass("ct_cl")
                        .text(txt);
                }

                $sub_ul.slideToggle();
            }
        });


    });
</script>
