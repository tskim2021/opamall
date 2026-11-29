<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

if(defined('G5_USE_HOOK_CODE') && G5_USE_HOOK_CODE) { /// hook code

function get_mshop_category($ca_id, $len)
{
    global $g5;

    if($g5['is_db_trans']) {
        require $g5['locale_path'].'/include/ml/mobile/shop'.'/category.inc.1.php';
    } else {
        $sql = " select ca_id, ca_name from {$g5['g5_shop_category_table']}
                    where ca_use = '1' ";
        if($ca_id)
            $sql .= " and ca_id like '$ca_id%' ";
        $sql .= " and length(ca_id) = '$len' order by ca_order, ca_id ";
    }

    return $sql;
}

$mshop_categories = get_shop_category_array(true);
?>

<div id="category" class="menu">
    <div class="menu_wr">
        <?php echo outlogin('shop_basic'); // 외부 로그인 ?>

        <div class="content">
            <?php
            $i = 0;
            foreach($mshop_categories as $cate1){
                if( empty($cate1) ) continue;

                $mshop_ca_row1 = $cate1['text'];
                if($i == 0)
                    echo '<ul class="cate">'.PHP_EOL;
            ?>
                <li>
                    <a href="<?php echo $mshop_ca_row1['url']; ?>"><?php echo get_text(_t($mshop_ca_row1['ca_name'])); ?></a>
                    <?php
                    if( count($cate1) > 1 )
                        echo '<button class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row1['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                    $j=0;
                    foreach($cate1 as $key=>$cate2){
                        if( empty($cate2) || $key === 'text' ) continue;
                        
                        $mshop_ca_row2 = $cate2['text'];
                        if($j == 0)
                            echo '<ul class="sub_cate sub_cate1">'.PHP_EOL;
                    ?>
                        <li>
                            <a href="<?php echo $mshop_ca_row2['url']; ?>"><?php echo get_text(_t($mshop_ca_row2['ca_name'])); ?></a>
                            <?php
                            $mshop_ca_res3 = sql_query(get_mshop_category($mshop_ca_row2['ca_id'], 6));
                            if( count($cate2) > 1 )
                                echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row2['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;
                            
                            $k = 0;
                            foreach($cate2 as $cate3_key=>$cate3){
                                if( empty($cate2) || $cate3_key === 'text' ) continue;
                                
                                $mshop_ca_row3 = $cate3['text'];
                                if($k == 0)
                                    echo '<ul class="sub_cate sub_cate2">'.PHP_EOL;
                            ?>
                                <li>
                                    <a href="<?php echo $mshop_ca_row3['url']; ?>"><?php echo get_text(_t($mshop_ca_row3['ca_name'])); ?></a>
                                    <?php
                                    $mshop_ca_res4 = sql_query(get_mshop_category($mshop_ca_row3['ca_id'], 8));
                                    if(sql_num_rows($mshop_ca_res4))
                                        echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row3['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                    for($m=0; $mshop_ca_row4=sql_fetch_array($mshop_ca_res4); $m++) {
                                        if($m == 0)
                                            echo '<ul class="sub_cate sub_cate3">'.PHP_EOL;
                                    ?>
                                        <li>
                                            <a href="<?php echo $mshop_ca_href.$mshop_ca_row4['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row4['ca_name'])); ?></a>
                                            <?php
                                            $mshop_ca_res5 = sql_query(get_mshop_category($mshop_ca_row4['ca_id'], 10));
                                            if(sql_num_rows($mshop_ca_res5))
                                                echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row4['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                            for($n=0; $mshop_ca_row5=sql_fetch_array($mshop_ca_res5); $n++) {
                                                if($n == 0)
                                                    echo '<ul class="sub_cate sub_cate4">'.PHP_EOL;
                                            ?>
                                                <li>
                                                    <a href="<?php echo $mshop_ca_href.$mshop_ca_row5['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row5['ca_name'])); ?></a>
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
                echo '<p>'._t('등록된 분류가 없습니다.').'</p>'.PHP_EOL;
            ?>
        </div>
       
        <?php include(G5_MSHOP_SKIN_PATH.'/boxtodayview.skin.php'); // 오늘 본 상품 ?>

        <ul id="cate_tnb">
            <li><a href="<?php echo G5_SHOP_URL; ?>/couponzone.php"><i class="fa fa-ticket"></i> <?php echo _t('쿠폰존'); ?></a></li>
            <li><a href="<?php echo G5_SHOP_URL; ?>/itemuselist.php"><i class="fa fa-camera"></i> <?php echo _t('사용후기'); ?></a></li>
            <li><a href="<?php echo G5_BBS_URL; ?>/faq.php"><i class="fa fa-question"></i><?php echo _t('FAQ'); ?></a></li>
            <li><a href="<?php echo G5_BBS_URL; ?>/qalist.php"><i class="fa fa-comments"></i><?php echo _t('1:1문의'); ?></a></li>
            <li><a href="<?php echo G5_SHOP_URL; ?>/personalpay.php"><i class="fa fa-credit-card"></i><?php echo _t('개인결제'); ?></a></li>
            <li><a href="<?php echo G5_URL; ?>"><i class="fa fa-home"></i><?php echo _t('커뮤니티'); ?></a></li>
        </ul> 
    </div>
</div>
<script>
jQuery(function ($){

    $("button.sub_ct_toggle").on("click", function() {
        var $this = $(this);
        $sub_ul = $(this).closest("li").children("ul.sub_cate");

        if($sub_ul.size() > 0) {
            var txt = $this.text();

            if($sub_ul.is(":visible")) {
                txt = txt.replace(/<?php echo _t('닫기'); ?>$/, "<?php echo _t('열기'); ?>");
                $this
                    .removeClass("ct_cl")
                    .text(txt);
            } else {
                txt = txt.replace(/<?php echo _t('열기'); ?>$/, "<?php echo _t('닫기'); ?>");
                $this
                    .addClass("ct_cl")
                    .text(txt);
            }

            $sub_ul.toggle();
        }
    });
});
</script>
<?php
} else if(defined('G5_USE_NEW_CODE') && G5_USE_NEW_CODE) { /// new code

function get_mshop_category($ca_id, $len)
{
    global $g5;

    if($g5['is_db_trans']) {
        require $g5['locale_path'].'/include/ml/mobile/shop'.'/category.inc.2.php';
    } else {
        $sql = " select ca_id, ca_name from {$g5['g5_shop_category_table']}
                    where ca_use = '1' ";
        if($ca_id)
            $sql .= " and ca_id like '$ca_id%' ";
        $sql .= " and length(ca_id) = '$len' order by ca_order, ca_id ";
    }

    return $sql;
}
?>

<div id="category" class="menu">
    <button type="button" class="menu_close"><i class="fa fa-times" aria-hidden="true"></i><span class="sound_only"><?php echo _t('카테고리').' '._t('닫기'); ?></span></button>
    <div class="cate_bg"></div>
    <div class="menu_wr">
        <?php echo outlogin('shop_basic'); // 외부 로그인 ?>
               
        <form name="frmsearch1" action="<?php echo G5_SHOP_URL; ?>/search.php" onsubmit="return search_submit(this);">
        <aside id="hd_sch">
            <div class="sch_inner">
                <h2><?php echo _t('상품 검색'); ?></h2>
                <label for="sch_str" class="sound_only"><?php echo _t('상품명'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
                <input type="text" name="q" value="<?php echo stripslashes(get_text(get_search_string($q))); ?>" id="sch_str" required class="frm_input" placeholder="<?php echo _t('검색어를 입력해주세요'); ?>">
                <button type="submit" value="<?php echo _t('검색'); ?>" class="sch_submit"><i class="fa fa-search" aria-hidden="true"></i></button>
            </div>
        </aside>
        </form>
        <script>
        function search_submit(f) {
            if (f.q.value.length < 2) {
                alert("<?php echo _t('검색어는 두글자 이상 입력하십시오.'); ?>");
                f.q.select();
                f.q.focus();
                return false;
            }

            return true;
        }

        </script>

        <ul class="cate_tab">
            <li><a href="#cate_01" class="selected"><?php echo _t('카테고리'); ?></a></li>
            <li><a href="#cate_02"><?php echo _t('마이 페이지'); ?></a></li>
            <li><a href="#cate_03"><?php echo _t('오늘 본 상품'); ?></a></li>
        </ul>
        <ul class="content">
            <li id="cate_01"  class="con">
                <?php
                $mshop_ca_href = G5_SHOP_URL.'/list.php?ca_id=';
                $mshop_ca_res1 = sql_query(get_mshop_category('', 2));
                for($i=0; $mshop_ca_row1=sql_fetch_array($mshop_ca_res1); $i++) {
                    if($i == 0)
                        echo '<ul class="cate">'.PHP_EOL;
                ?>
                    <li>
                        <a href="<?php echo $mshop_ca_href.$mshop_ca_row1['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row1['ca_name'])); ?></a>
                        <?php
                        $mshop_ca_res2 = sql_query(get_mshop_category($mshop_ca_row1['ca_id'], 4));
                        if(sql_num_rows($mshop_ca_res2))
                            echo '<button class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row1['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                        for($j=0; $mshop_ca_row2=sql_fetch_array($mshop_ca_res2); $j++) {
                            if($j == 0)
                                echo '<ul class="sub_cate sub_cate1">'.PHP_EOL;
                        ?>
                            <li>
                                <a href="<?php echo $mshop_ca_href.$mshop_ca_row2['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row2['ca_name'])); ?></a>
                                <?php
                                $mshop_ca_res3 = sql_query(get_mshop_category($mshop_ca_row2['ca_id'], 6));
                                if(sql_num_rows($mshop_ca_res3))
                                    echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row2['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                for($k=0; $mshop_ca_row3=sql_fetch_array($mshop_ca_res3); $k++) {
                                    if($k == 0)
                                        echo '<ul class="sub_cate sub_cate2">'.PHP_EOL;
                                ?>
                                    <li>
                                        <a href="<?php echo $mshop_ca_href.$mshop_ca_row3['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row3['ca_name'])); ?></a>
                                        <?php
                                        $mshop_ca_res4 = sql_query(get_mshop_category($mshop_ca_row3['ca_id'], 8));
                                        if(sql_num_rows($mshop_ca_res4))
                                            echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row3['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                        for($m=0; $mshop_ca_row4=sql_fetch_array($mshop_ca_res4); $m++) {
                                            if($m == 0)
                                                echo '<ul class="sub_cate sub_cate3">'.PHP_EOL;
                                        ?>
                                            <li>
                                                <a href="<?php echo $mshop_ca_href.$mshop_ca_row4['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row4['ca_name'])); ?></a>
                                                <?php
                                                $mshop_ca_res5 = sql_query(get_mshop_category($mshop_ca_row4['ca_id'], 10));
                                                if(sql_num_rows($mshop_ca_res5))
                                                    echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text(_t($mshop_ca_row4['ca_name'])).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                                for($n=0; $mshop_ca_row5=sql_fetch_array($mshop_ca_res5); $n++) {
                                                    if($n == 0)
                                                        echo '<ul class="sub_cate sub_cate4">'.PHP_EOL;
                                                ?>
                                                    <li>
                                                        <a href="<?php echo $mshop_ca_href.$mshop_ca_row5['ca_id']; ?>"><?php echo get_text(_t($mshop_ca_row5['ca_name'])); ?></a>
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
                                }

                                if($k > 0)
                                    echo '</ul>'.PHP_EOL;
                                ?>
                            </li>
                        <?php
                        }

                        if($j > 0)
                            echo '</ul>'.PHP_EOL;
                        ?>
                    </li>
                <?php
                }

                if($i > 0)
                    echo '</ul>'.PHP_EOL;
                else
                    echo '<p>'._t('등록된 분류가 없습니다.').'</p>'.PHP_EOL;
                ?>
            </li>
            <li id="cate_02" class="con">
                <ul id="hd_tnb" class="cate">
                    <li class="bd"><a href="<?php echo G5_SHOP_URL; ?>/mypage.php"><?php echo _t('마이 페이지'); ?></a></li>
                    <li class="bd"><a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php"><?php echo _t('주문 내역'); ?></a></li>
                    <li class="bd"><a href="<?php echo G5_SHOP_URL; ?>/couponzone.php"><?php echo _t('쿠폰 존'); ?></a></li>
                    <li class="bd"><a href="<?php echo G5_BBS_URL; ?>/faq.php"><?php echo _t('FAQ'); ?></a></li>
                    <li><a href="<?php echo G5_BBS_URL; ?>/qalist.php"><?php echo _t('1:1 문의'); ?></a></li>
                    <li><a href="<?php echo G5_SHOP_URL; ?>/personalpay.php"><?php echo _t('개인 결제'); ?></a></li>
                    <li><a href="<?php echo G5_SHOP_URL; ?>/listtype.php?type=5"><?php echo _t('세일 상품'); ?></a></li>
                </ul> 
            </li>
            <li id="cate_03" class="con"><?php include(G5_MSHOP_SKIN_PATH.'/boxtodayview.skin.php'); // 오늘 본 상품 ?></li>
        </ul>
    </div>
</div>
<script>
$(function (){

    $("button.sub_ct_toggle").on("click", function() {
        var $this = $(this);
        $sub_ul = $(this).closest("li").children("ul.sub_cate");

        if($sub_ul.size() > 0) {
            var txt = $this.text();

            if($sub_ul.is(":visible")) {
                txt = txt.replace(/<?php echo _t('닫기'); ?>$/, "<?php echo _t('열기'); ?>");
                $this
                    .removeClass("ct_cl")
                    .text(txt);
            } else {
                txt = txt.replace(/<?php echo _t('열기'); ?>$/, "<?php echo _t('닫기'); ?>");
                $this
                    .addClass("ct_cl")
                    .text(txt);
            }

            $sub_ul.toggle();
        }
    });


    $(".content li.con").hide();
    $(".content li.con:first").show();   
    $(".cate_tab li a").click(function(){
        $(".cate_tab li a").removeClass("selected");
        $(this).addClass("selected");
        $(".content li.con").hide();
        //$($(this).attr("href")).show();
        $($(this).attr("href")).fadeIn();
    });
     
});
</script>
<?php
} else { /// 5.2

function get_mshop_category($ca_id, $len)
{
    global $g5;

    if($g5['is_db_trans']) {
        require $g5['locale_path'].'/include/ml/mobile/shop'.'/category.inc.3.php';
    } else {
        $sql = " select ca_id, ca_name from {$g5['g5_shop_category_table']}
                    where ca_use = '1' ";
        if($ca_id)
            $sql .= " and ca_id like '$ca_id%' ";
        $sql .= " and length(ca_id) = '$len' order by ca_order, ca_id ";
    }

    return $sql;
}
?>

<button type="button" id="hd_ct"><?php echo _t('분류'); ?></button>
<div id="category">
    <div class="ct_wr">
        <ul class="cate_tab">
            <li><a href="#" class="ct_tab_sl">CATEGORY</a></li>
            <li><a href="<?php echo G5_SHOP_URL; ?>/mypage.php">MY PAGE</a></li>
            <li><a href="<?php echo G5_SHOP_URL; ?>/cart.php">CART</a></li>
        </ul>
        <?php
        $mshop_ca_href = G5_SHOP_URL.'/list.php?ca_id=';
        $mshop_ca_res1 = sql_query(get_mshop_category('', 2));
        for($i=0; $mshop_ca_row1=sql_fetch_array($mshop_ca_res1); $i++) { $mshop_ca_row1['ca_name'] = _t($mshop_ca_row1['ca_name']);
            if($i == 0)
                echo '<ul class="cate">'.PHP_EOL;
        ?>
            <li>
                <a href="<?php echo $mshop_ca_href.$mshop_ca_row1['ca_id']; ?>"><?php echo get_text($mshop_ca_row1['ca_name']); ?></a>
                <?php
                $mshop_ca_res2 = sql_query(get_mshop_category($mshop_ca_row1['ca_id'], 4));
                if(sql_num_rows($mshop_ca_res2))
                    echo '<button class="sub_ct_toggle ct_op">'.get_text($mshop_ca_row1['ca_name']).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                for($j=0; $mshop_ca_row2=sql_fetch_array($mshop_ca_res2); $j++) { $mshop_ca_row2['ca_name'] = _t($mshop_ca_row2['ca_name']);
                    if($j == 0)
                        echo '<ul class="sub_cate sub_cate1">'.PHP_EOL;
                ?>
                    <li>
                        <a href="<?php echo $mshop_ca_href.$mshop_ca_row2['ca_id']; ?>">- <?php echo get_text($mshop_ca_row2['ca_name']); ?></a>
                        <?php
                        $mshop_ca_res3 = sql_query(get_mshop_category($mshop_ca_row2['ca_id'], 6));
                        if(sql_num_rows($mshop_ca_res3))
                            echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text($mshop_ca_row2['ca_name']).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                        for($k=0; $mshop_ca_row3=sql_fetch_array($mshop_ca_res3); $k++) { $mshop_ca_row3['ca_name'] = _t($mshop_ca_row3['ca_name']);
                            if($k == 0)
                                echo '<ul class="sub_cate sub_cate2">'.PHP_EOL;
                        ?>
                            <li>
                                <a href="<?php echo $mshop_ca_href.$mshop_ca_row3['ca_id']; ?>">- <?php echo get_text($mshop_ca_row3['ca_name']); ?></a>
                                <?php
                                $mshop_ca_res4 = sql_query(get_mshop_category($mshop_ca_row3['ca_id'], 8));
                                if(sql_num_rows($mshop_ca_res4))
                                    echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text($mshop_ca_row3['ca_name']).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                for($m=0; $mshop_ca_row4=sql_fetch_array($mshop_ca_res4); $m++) { $mshop_ca_row4['ca_name'] = _t($mshop_ca_row4['ca_name']);
                                    if($m == 0)
                                        echo '<ul class="sub_cate sub_cate3">'.PHP_EOL;
                                ?>
                                    <li>
                                        <a href="<?php echo $mshop_ca_href.$mshop_ca_row4['ca_id']; ?>">- <?php echo get_text($mshop_ca_row4['ca_name']); ?></a>
                                        <?php
                                        $mshop_ca_res5 = sql_query(get_mshop_category($mshop_ca_row4['ca_id'], 10));
                                        if(sql_num_rows($mshop_ca_res5))
                                            echo '<button type="button" class="sub_ct_toggle ct_op">'.get_text($mshop_ca_row4['ca_name']).' '._t('하위분류 열기').'</button>'.PHP_EOL;

                                        for($n=0; $mshop_ca_row5=sql_fetch_array($mshop_ca_res5); $n++) { $mshop_ca_row5['ca_name'] = _t($mshop_ca_row5['ca_name']);
                                            if($n == 0)
                                                echo '<ul class="sub_cate sub_cate4">'.PHP_EOL;
                                        ?>
                                            <li>
                                                <a href="<?php echo $mshop_ca_href.$mshop_ca_row5['ca_id']; ?>">- <?php echo get_text($mshop_ca_row5['ca_name']); ?></a>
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
                        }

                        if($k > 0)
                            echo '</ul>'.PHP_EOL;
                        ?>
                    </li>
                <?php
                }

                if($j > 0)
                    echo '</ul>'.PHP_EOL;
                ?>
            </li>
        <?php
        }

        if($i > 0)
            echo '</ul>'.PHP_EOL;
        else
            echo '<p>'._t('등록된 분류가 없습니다.').'</p>'.PHP_EOL;
        ?>
        <button type="button" class="pop_close"><span class="sound_only"><?php echo _t('카테고리'); ?> </span><?php echo _t('닫기'); ?></button>
    </div>
</div>

<script>
$(function (){
    var $category = $("#category");

    $("#hd_ct").on("click", function() {
        $category.css("display","block");
    });

    $("#category .pop_close").on("click", function(){
        $category.css("display","none");
    });

    $("button.sub_ct_toggle").on("click", function() {
        var $this = $(this);
        $sub_ul = $(this).closest("li").children("ul.sub_cate");

        if($sub_ul.size() > 0) {
            var txt = $this.text();

            if($sub_ul.is(":visible")) {
                txt = txt.replace(/<?php echo _t('닫기'); ?>$/, "<?php echo _t('열기'); ?>");
                $this
                    .removeClass("ct_cl")
                    .text(txt);
            } else {
                txt = txt.replace(/<?php echo _t('열기'); ?>$/, "<?php echo _t('닫기'); ?>");
                $this
                    .addClass("ct_cl")
                    .text(txt);
            }

            $sub_ul.toggle();
        }
    });
});
</script>
<?php
} /// 5.2
?>
