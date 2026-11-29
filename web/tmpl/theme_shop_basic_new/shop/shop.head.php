<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

if(G5_IS_MOBILE) {


    //echo "1111111111";여기아님

    include_once(G5_THEME_MSHOP_PATH.'/shop.head.php');
    return;
}

include_once(G5_THEME_PATH.'/head.sub.php');
include_once(G5_LIB_PATH.'/outlogin.lib.php');
include_once(G5_LIB_PATH.'/poll.lib.php');
include_once(G5_LIB_PATH.'/visit.lib.php');
include_once(G5_LIB_PATH.'/connect.lib.php');
include_once(G5_LIB_PATH.'/popular.lib.php');
include_once(G5_LIB_PATH.'/latest.lib.php');



?>
<div class="wrapper-inner">

    <?php /*
    <header class="header" id="header-fixed">
        <div class="header-inner">
            <h1 class="header-logo">
                <a href="<?php echo G5_SHOP_URL ?>">
                    <img src="<?php echo G5_THEME_IMG_URL; ?>/shop_logo.png" alt="<?php echo $config['cf_title']; ?>">
                </a>
            </h1>
            <div class="gnb-wrap navbar-expand-lg">
                <nav class="gnb offcanvas offcanvas-start" tabindex="-1" id="offcanvasLeft" aria-controls="offcanvasLeftLabel">
                    <div class="mobile-box">
                        <div class="mobile-nav-trigger" data-bs-dismiss="offcanvas" aria-label="Close" role="button"><img src="<?php echo G5_THEME_URL ?>/img/icons/close-fill.png" alt="icon"></div>
                        <div class="login-box">
                            <ul class="d-f">
                                <li><a href="<?php echo G5_BBS_URL ?>/login.php"><?php echo _t("로그인");?></a></li>
                                <li><a href="<?php echo G5_BBS_URL ?>/register.php"><?php echo _t("회원가입");?></a></li>
                            </ul>
                        </div>
                    </div>
                    <ul class="gnb-nav">
                        <li class="dropdown ">
                            <a href=" <?php echo G5_SHOP_URL ?>/list.php?ca_id=b0" target="_self" class="dropdown-toggle nav-link">BEST</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=c0" target="_self" class="dropdown-toggle nav-link">推薦</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=a0" target="_self" class="dropdown-toggle nav-link">NEW</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=10" target="_self" class="dropdown-toggle nav-link">肌美容</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=20" target="_self" class="dropdown-toggle nav-link">脱毛髪</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=30" target="_self" class="dropdown-toggle nav-link">マンケア</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=40" target="_self" class="dropdown-toggle nav-link">ウーマンケア</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=50" target="_self" class="dropdown-toggle nav-link">ダイエット</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=60" target="_self" class="dropdown-toggle nav-link">学習ケア</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=70" target="_self" class="dropdown-toggle nav-link">抗生物質</a>
                        </li>
                        <li class="dropdown ">
                            <a href="<?php echo G5_SHOP_URL ?>/list.php?ca_id=90" target="_self" class="dropdown-toggle nav-link">その他商品</a>
                        </li>
                        <li class="dropdown ">
                            <a href="/bbs/board.php?bo_table=notice" target="_self" class="dropdown-toggle nav-link">お知らせ＆イベント</a>
                        </li>
                    </ul>
                    <div class="category-nav">
                        <ul>
                            <li><a href="<?php echo G5_SHOP_URL ?>/wishlist.php">WHISLIST</a></li>
                            <li><a href="<?php echo G5_SHOP_URL ?>/couponzone.php">COUPON</a></li>
                            <li><a href="<?php echo G5_BBS_URL ?>/faq.php">FAQ</a></li>
                            <li><a href="<?php echo G5_BBS_URL ?>/qalist.php">Q&amp;A</a></li>
                            <li><a href="<?php echo G5_URL ?>">Company</a></li>
                        </ul>
                    </div>
                </nav>
            </div>
            <div class="offcanvas-backdrop"></div>
            <div class="top-bar">
                <ul class="top-bar-list list-unstyled">
                    <?php if ($is_member) { ?>
                    <li class="btn-mypage top-bar-btn-adm">
                        <a data-bs-toggle="offcanvas" href="#offcanvasMember" role="button" aria-controls="offcanvasMember">
                            <img src="<?php echo G5_THEME_URL ?>/img/icons/user-line.svg" alt="icon" title="">
                        </a>
                    </li>
                    <?php } else { ?>
                    <li class="top-bar-btn-login register-btn">
                        <a href="<?php echo G5_BBS_URL ?>/register.php">
                            <span><?php echo _t("회원가입") ?></span>
                        </a>
                    </li>
                    <li class="top-bar-btn-login login-btn">
                        <a href="<?php echo G5_BBS_URL ?>/login.php">
                            <span><?php echo _t("로그인") ?></span>
                        </a>
                    </li>
                    <?php } ?>
                    <li class="btn-cart">
                        <a href="<?php echo G5_SHOP_URL ?>/cart.php">
                            <img src="<?php echo G5_THEME_URL ?>/img/icons/shopping-bag-line.svg" alt="icon">
                            <span>0</span>
                        </a>
                    </li>
                    <li class="btn-search">
                        <a data-bs-toggle="offcanvas" href="#offcanvasSearch" role="button" aria-controls="offcanvasSearch">
                            <img src="<?php echo G5_THEME_URL ?>/img/icons/search-line.svg" alt="icon">
                        </a>
                    </li>
                    <li class="mobile-nav-trigger" id="navToggle" role="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft" aria-controls="offcanvasLeft">
                        <button type="button">
                            <img src="<?php echo G5_THEME_URL ?>/img/icons/function-line.svg" alt="icon">
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </header>

    <div class="theme-offcanvas offcanvas offcanvas-end" tabindex="-1" id="offcanvasMember" aria-labelledby="offcanvasMemberLabel" style="visibility: visible;" aria-modal="true" role="dialog">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title en-font" id="offcanvasMemberLabel">Member</h5>
            <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <ul class="list-unstyled member-list">
                <?php if ($is_member) { ?>
                    <?php if ($is_admin == 'super' || $is_auth) {  ?>
                        <li>
                            <a href="<?php echo G5_URL ?>/admin">
                                <img src="<?php echo G5_THEME_URL; ?>/img/icons/settings-line-wht.svg" alt="icon">
                                <span><?php echo _t("관리자"); ?></span>
                            </a>
                        </li>
                    <?php } ?>
                    <li>
                        <a href="<?php echo G5_SHOP_URL; ?>/mypage.php">
                            <img src="<?php echo G5_THEME_URL; ?>/img/icons/user-line-wht.svg" alt="icon">
                            <span><?php echo _t("마이페이지"); ?></span>
                        </a>
                    </li>
                    <li>
                        <a href="<?php echo G5_BBS_URL ?>/logout.php">
                            <img src="<?php echo G5_THEME_URL; ?>/img/icons/shut-down-line-wht.svg" alt="icon">
                            <span><?php echo _t("로그아웃"); ?></span>
                        </a>
                    </li>
                <?php }  ?>
            </ul>
            <div class="shop-member-box">
                <div class="shop-member-box-title"><?php echo _t("장바구니"); ?><span><?php echo get_boxcart_datas_count(); ?></span></div>
                <?php include_once(G5_SHOP_SKIN_PATH.'/boxcart.skin.php'); ?>
                <div class="shop-member-box-title"><?php echo _t("위시리스트"); ?><span><?php echo get_wishlist_datas_count(); ?></span></div>
                <?php include_once(G5_SHOP_SKIN_PATH.'/boxwish.skin.php'); ?>
            </div>
        </div>
    </div>
    <div class="theme-offcanvas offcanvas offcanvas-end" tabindex="-1" id="offcanvasSearch" aria-labelledby="offcanvasSearchLabel" style="visibility: visible;" aria-modal="true" role="dialog">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title en-font" id="offcanvasSearchLabel">Search</h5>
            <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <div class="search-contents">
                <div class="search-contnets-mid">
                    <form name="frmsearch1" action="<?php echo G5_SHOP_URL; ?>/search.php" onsubmit="return search_submit(this);">
                        <label for="sch_str" class="sound_only">검색어 입력 필수</label>
                        <div class="input-button">
                            <input type="text" name="q" value="<?php echo stripslashes(get_text(get_search_string($q))); ?>" id="sch_str" class="sch_stx" placeholder="商品検索語入力" required>
                            <div class="button">
                                <input type="submit" id="sch_submit">
                                <img src="<?php echo G5_THEME_URL ?>/img/icons/search-line.svg" alt="icon">
                            </div>
                        </div>
                    </form>
                    <script>
                        function search_submit(f) {
                            if (f.q.value.length < 2) {
                                alert("キーワードは2文字以上入力してください。");
                                f.q.select();
                                f.q.focus();
                                return false;
                            }
                            return true;
                        }
                    </script>
                </div>
            </div>
            <div class="ebcontents ebcontents-search-keyword">
                <div class="ebcontents-search-keyword-inner">
                    <div class="master-title">
                        <h2 class="en-font">人気検索キーワード</h2>
                    </div>
                    <ul class="ebcontents-keyword-list">
                        <li class="item item-1">스티바A</li>
                        <li class="item item-2">리벨서스</li>
                        <li class="item item-3">메트포르민</li>
                        <li class="item item-4">핀페시아</li>
                        <li class="item item-5">ダイエット</li>
                        <li class="item item-6">디페린</li>
                        <li class="item item-7">수란트라</li>
                        <li class="item item-8">비아그라</li>
                    </ul>
                </div>
            </div>
            <script>
                $(document).ready(function() {
                    $('.ebcontents-keyword-list > li').on('click',
                        function() {
                            let txtValue = $(this).text();
                            $('#head_sch_str').val(txtValue);
                        }
                    );
                });
            </script>
            <div class="shop-member-box">
                <div class="shop-member-box-title">今日見た商品<span>0</span></div>
                <div id="stv" class="op-area">
                    <h2>今日見た商品</h2>
                    <p class="li-empty"><?php echo _t("해당내용 없음") ?></p>
                </div>
            </div>
            <div class="category-nav">
                <ul>
                    <li><a href="/shop/wishlist.php">WHISLIST</a></li>
                    <li><a href="/shop/couponzone.php">COUPON</a></li>
                    <li><a href="/bbs/faq.php">FAQ</a></li>
                    <li><a href="/bbs/qalist.php">Q&amp;A</a></li>
                    <li><a href="/">Company</a></li>
                </ul>
            </div>
        </div>
    </div>

    <script>
        $(function(){
            $(window).scroll( function() {
                if ($(document).scrollTop() > 0 ) {
                    $('#header-fixed').addClass('header-shadow');
                } else {
                    $('#header-fixed').removeClass('header-shadow');
                };
            });
            $(".btn-search").on("click", function(){
                if($("#offcanvasSearch").hasClass("show")){
                    $("#offcanvasSearch").removeClass("show");
                    $(".offcanvas-backdrop").removeClass("show");
                } else {
                    $("#offcanvasSearch").addClass("show");
                    $(".offcanvas-backdrop").addClass("show");
                }
            })
            $(".mobile-nav-trigger").on("click", function(){
                if($("#offcanvasLeft").hasClass("show")){
                    $("#offcanvasLeft").removeClass("show");
                    $(".offcanvas-backdrop").removeClass("show");
                } else {
                    $("#offcanvasLeft").addClass("show");
                    $(".offcanvas-backdrop").addClass("show");
                }
            })

            $(".btn-mypage").on("click", function(){
                if($("#offcanvasMember").hasClass("show")){
                    $("#offcanvasMember").removeClass("show");
                    $(".offcanvas-backdrop").removeClass("show");
                } else {
                    $("#offcanvasMember").addClass("show");
                    $(".offcanvas-backdrop").addClass("show");
                }
            })
            $(".btn-close").on("click", function(){
                $("#offcanvasSearch").removeClass("show");
                $("#offcanvasMember").removeClass("show");
                $(".offcanvas-backdrop").removeClass("show");
            })
        });
    </script>
    */ ?>
    <!--<section id="top_banner">
        <div>
            <button class="top_banner_close">1day close <i class="fa fa-times-circle" aria-hidden="true"></i></button>
            <div class="bn_banner_x">
                <a href="#none"><img src="https://ameyokovip.com/data/banner_dt/61?20240718174533" alt="" width="1000" height="180" title=""></a>
            </div>
        </div>
    </section>-->
    <div id="eventTopBar" class="event-top-bar">
        <span class="event-top-bar-text">🎉 期間限定キャンペーン実施中！詳しくはこちら</span>
        <button type="button" class="event-top-bar-close" onclick="var b=document.getElementById('eventTopBar');b.style.display='none';try{localStorage.setItem('opamall_event_bar_closed_v1','1');}catch(e){}" aria-label="閉じる">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
    </div>
    <script>
        (function(){
            try {
                if (localStorage.getItem('opamall_event_bar_closed_v1') === '1') {
                    var b = document.getElementById('eventTopBar');
                    if (b) b.style.display = 'none';
                }
            } catch(e) {}
        })();
    </script>
    <div id="hd">
        <h1 id="hd_h1"><?php echo $g5['title'] ?></h1>

        <div id="skip_to_container"><a href="#container"><?php echo _t('본문 바로가기'); ?></a></div>

        <div id="tnb">
            <h3><?php echo _t('회원메뉴'); ?></h3>
            <ul>
                <?php if(defined('G5_COMMUNITY_USE') && G5_COMMUNITY_USE) { ?>
                    <li class="tnb_shop"><a href="<?php echo G5_SHOP_URL; ?>/"><i class="fa fa-shopping-bag" aria-hidden="true"></i> <?php echo _t("쇼핑몰") ?></a></li>
                    <li class="tnb_community"><a href="<?php echo G5_URL; ?>/"><i class="fa fa-home" aria-hidden="true"></i> <?php echo _t("顧客センター") ?></a></li>
                <?php } 
				//echo "12121211212";
				?>
                <?php if ($is_member) { ?>
                    <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php"><?php echo _t("정보수정") ?></a></li>
                    <li><a href="/bbs/logout.php"><?php echo trim($member["mb_name"]) !== '' ? get_text($member["mb_name"])._t("님").' ' : ''; ?><?php echo _t("로그아웃") ?></a></li>
                    <?php if ($is_admin) {  ?>
                        <li class="tnb_admin"><a href="<?php echo G5_URL; ?>/admin"><b><?php echo _t("관리자") ?></b></a></li>
                    <?php }  ?>
                <?php } else { ?>
                    <li><a href="<?php echo G5_BBS_URL; ?>/register.php"><?php echo _t("회원가입") ?></a></li>
                    <li><a href="<?php echo G5_BBS_URL; ?>/login.php?url=<?php echo $urlencode; ?>"><b><?php echo _t("로그인") ?></b></a></li>
                <?php } ?>
            </ul>
        </div>
        <div id="hd_wrapper">
            <div id="logo">
                <a href="<?php echo G5_SHOP_URL ?>">
                    <img src="<?php echo G5_THEME_IMG_URL; ?>/shop_logo.png?v=<?php echo @filemtime(G5_THEME_PATH."/".G5_IMG_DIR."/shop_logo.png"); ?>" alt="<?php echo $config['cf_title']; ?>">
                </a>
                <!--<?php if($is_admin){?>
                <a href="<?php echo G5_ADMIN_URL ?>/shop_admin/configform.php#anc_scf_etc" class="btn_admin btn btn_admin_dt"><i class="fa fa-cog fa-spin fa-fw"></i><?php echo _t("로고수정") ?></a>
                <?php }?>-->
            </div>
            <div id="hd_scha">
                <h3><?php echo _t("쇼핑몰 검색") ?></h3>
                <form name="frmsearch1" action="<?php echo G5_SHOP_URL; ?>/search.php" onsubmit="return search_submit(this);">
                    <label for="sch_str" class="sound_only"><?php echo _t('검색어'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
                    <input type="text" name="q" value="<?php echo stripslashes(get_text(get_search_string($q))); ?>" id="sch_str" required>
                    <button type="submit" id="sch_submit"><i class="fa fa-search" aria-hidden="true"></i><span class="sound_only"><?php echo _t("검색") ?></span></button>
                </form>
                <script>
                    function search_submit(f) {
                        if (f.q.value.length < 2) {
                            alert("<?php echo _t("검색어는 두글자 이상 입력하십시오.") ?>");
                            f.q.select();
                            f.q.focus();
                            return false;
                        }
                        return true;
                    }
                </script>
            </div>
            <div id="sbn_side_menu">
                <ul>
                    <li class="tnb_cart"><a href="<?php echo G5_SHOP_URL; ?>/cart.php"><i class="sbn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></i> <?php echo _t("장바구니") ?> <span class="cart-countT"><?php echo get_boxcart_datas_count(); ?></span></a></li>
                    <li><a href="<?php echo G5_SHOP_URL; ?>/wishlist.php"><i class="sbn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></i> <?php echo _t("관심상품") ?> <span class="wish-countT"><?php echo get_wishlist_datas_count(); ?></span></a></li>
                    <li><a href="<?php echo G5_SHOP_URL; ?>/mypage.php"><i class="sbn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></i> <?php echo _t("마이쇼핑") ?></a></li>
                </ul>
            </div>

            <!-- } 쇼핑몰 배너 끝 -->
        </div>
        <?php
        /*
            상품분류입니다.
            카테고리를 출력할 수 있는 가로크기가 한정적이므로 카테고리 개수를 적당하게 조절하여 사용하십시오.
        */

        ?>
        <div id="hd_menu">
            <div class="hd_menu_all">
                <button type="button" id="menu_open"><i class="fa fa-bars" aria-hidden="true"></i> &nbsp;<?php echo _t("전체 카테고리") ?></button>
                <div id="hd_menu_category<?php if( !defined('_INDEX_') || !_INDEX_ ){ echo "sub";	}?>" class="hd_menu_category <?php if( !defined('_INDEX_') || !_INDEX_ ){ echo "sub";	}?>">
                    <ul class="ul_1st">
                        <?php
                        /*
                        왼쪽 카테고리가 들어갈 공간은 한정적입니다. 따라서 원하시는 카테고리만 출력이 가능합니다.
                        */
                        //$top_view_category = "10|20|30|40|50|60|70|80|90|a0|b0|c0|d0|e0"; //출력을 원하시는 1차 카테고리를 " | "를 구분자로 입력하세요. 만약 전체출력을 원하시면 $top_view_category = ""; 와 같이 값을 비웁니다.
						
						$top_view_category = "10|20|30|40|50|60|70|80|90|a0|b0|c0|d0|e0|g0|h0|i0|j0"; 
						
                        $top_2nd = true; // 2차메뉴를 출력하시려면 true, 숨기려면 false 를 입력하세요.
                        $top_3rd = true; //  3차메뉴를 출력하시려면 true, 숨기려면 false 를 입력하세요.
                        $top_4th = true; //  4차메뉴를 출력하시려면 true, 숨기려면 false 를 입력하세요.
						//echo G5_SHOP_SKIN_PATH.'/boxcategory.skin.php'
                        include_once(G5_SHOP_SKIN_PATH.'/boxcategory.skin.php'); // 상품분류가 자동으로 출력됩니다.  파일위치 : theme/테마폴더명/skin/shop/daon/boxcategory.daon.skin.php
                        ?>
                    </ul>
                </div>
                <div class="hd_menu_ad">
                    <?php
                    /*
                        상단 메뉴 설정 입니다. 2차까지 가능합니다.
                    */
                    ?>
                    <ul class="ul_1st">
                        <?php if($default['de_type1_list_use']) { ?><li><a href="<?php echo shop_type_url('1'); ?>"><?php echo _t("히트상품") ?></a></li><?php }?>
                        <?php if($default['de_type2_list_use']) { ?><li><a href="<?php echo shop_type_url('2'); ?>"><?php echo _t("추천상품") ?></a></li><?php }?>
                        <?php if($default['de_type3_list_use']) { ?><li><a href="<?php echo shop_type_url('3'); ?>"><?php echo _t("NEW") ?></a></li><?php }?>
                        <?php if($default['de_type4_list_use']) { ?><li><a href="<?php echo shop_type_url('4'); ?>"><?php echo _t("BEST") ?></a></li><?php }?>
                        <?php if($default['de_type5_list_use']) { ?><li><a href="<?php echo shop_type_url('5'); ?>"><?php echo _t("Sale") ?></a></li><?php }?>
                        <!--<li><a href="<?php echo G5_SHOP_URL; ?>/couponzone.php"><?php echo _t("쿠폰존") ?></a></li>-->
                        <!-- <li><a href="<?php echo G5_SHOP_URL ?>/personalpay.php"><?php echo _t("개인결제") ?></a></li>-->
                       <li><a href="<?php echo G5_SHOP_URL; ?>/itemuselist.php"><?php echo _t("사용후기") ?></a></li>
					   <li><a href="<?php echo get_pretty_url('event'); ?>"><?php echo _t("이벤트") ?></a></li>
                        <li>
                            <a href="#none"><?php echo _t("顧客センター") ?><i class="fa fa-angle-down" aria-hidden="true"></i></a>
                            <ul class="ul_2nd">
                                <li><a href="<?php echo G5_SHOP_URL; ?>/itemqalist.php"><?php echo _t("상품문의") ?></a></li>
                                <li><a href="<?php echo get_pretty_url('notice'); ?>"><?php echo _t("공지사항") ?></a></li>
                                <!--<li><a href="<?php echo get_pretty_url('qna'); ?>"><?php echo _t("QnA") ?></a></li>-->
                                <!--<li><a href="<?php echo get_pretty_url('review'); ?>"><?php echo _t("포토리뷰") ?></a></li>-->
                                <li><a href="<?php echo G5_BBS_URL ?>/faq.php"><?php echo _t("FAQ") ?></a></li>
                                <li><a href="<?php echo G5_BBS_URL ?>/qalist.php"><?php echo _t("1:1문의") ?></a></li>
                            </ul>
                        </li>
                    </ul>

                </div>
                <?php 

include_once(G5_THEME_SHOP_PATH.'/category_pc.php'); // 전체카테고리 보기  전체 카테고리는 2차까지 출력됩니다.  파일위치 : theme/테마폴더명/shop/category_pc.php 

//exit;
?>


            </div>
        </div>
    </div>

    <script>
        // 버튼에서 패널로, 패널에서 버튼으로 마우스가 이동할 때 깜빡이지 않도록
        // 약간의 지연을 두고 숨김 처리 (버튼 밖으로 나가도 안 닫히던 문제 수정)
        var categorySubHideTimer = null;
        function categorySubShow() {
            clearTimeout(categorySubHideTimer);
            $("#hd_menu_categorysub").stop(true, true).slideDown(180);
        }
        function categorySubHide() {
            clearTimeout(categorySubHideTimer);
            categorySubHideTimer = setTimeout(function() {
                $("#hd_menu_categorysub").stop(true, true).slideUp(180);
            }, 200);
        }

        $(document).on("mouseover", "#menu_open", categorySubShow);
        $(document).on("mouseleave", "#menu_open", categorySubHide);
        $(document).on("mouseover", "#hd_menu_categorysub", categorySubShow);
        $(document).on("mouseleave", "#hd_menu_categorysub", categorySubHide);

        var categoryFixedHideTimer = null;
        function categoryFixedShow() {
            clearTimeout(categoryFixedHideTimer);
            $("#hd_menu_category").stop(true, true).slideDown(180);
        }
        function categoryFixedHide() {
            clearTimeout(categoryFixedHideTimer);
            categoryFixedHideTimer = setTimeout(function() {
                $("#hd_menu_category").stop(true, true).slideUp(180);
            }, 200);
        }

        $(document).on("mouseover", ".jbFixed #menu_open", categoryFixedShow);
        $(document).on("mouseleave", ".jbFixed #menu_open", categoryFixedHide);
        $(document).on("mouseover", ".jbFixed #hd_menu_category", categoryFixedShow);
        $(document).on("mouseleave", ".jbFixed #hd_menu_category", categoryFixedHide);

        $(window).scroll(function() {
            var jbFixed_has = $( "#hd_menu" ).hasClass( "jbFixed" );
            if(jbFixed_has == false){
                $("#hd_menu_category").show();
            }
        });

        $(document).on("mouseover", ".ul_1st > li", function(e) {
            $(this).addClass("active");
            $(this).find(".ul_2nd").stop().show();
        });
        $(document).on("mouseleave", ".ul_1st > li", function(e) {
            $(".ul_1st li").removeClass("active");
            $(".ul_2nd").stop().hide();
        });
        $(".top_banner_close").on("click", function() {
            $("#top_banner").stop().slideUp();
        });


    </script>


    <header id="mobile_hd">
        <?php if ((!$bo_table || $w == 's' ) && defined('_INDEX_')) { ?><h1><?php echo $config['cf_title'] ?></h1><?php } ?>

        <div id="skip_to_container"><a href="#container"><?php echo _t('본문 바로가기'); ?></a></div>


        <ul id="mobile_hd_mb">
            <?php if ($is_member) { ?>
                <?php if ($is_admin) {  ?>
                    <li><a href="<?php echo G5_URL ?>/admin"><b><?php echo _t("관리자"); ?></b></a></li>
                <?php } else { ?>
                    <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php"><?php echo _t("정보수정"); ?></a></li>
                <?php } ?>
                <li><a href="<?php echo G5_BBS_URL; ?>/logout.php?url=shop"><?php echo _t("로그아웃"); ?></a></li>
            <?php } else { ?>
                <li><a href="<?php echo G5_BBS_URL; ?>/login.php?url=<?php echo $urlencode; ?>"><?php echo _t("로그인"); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL ?>/register.php" id="snb_join"><?php echo _t("회원가입"); ?></a></li>
            <?php } ?>
            <li><a href="<?php echo G5_SHOP_URL; ?>/mypage.php"><?php echo _t("마이쇼핑"); ?></a></li>
            <li><a href="<?php echo G5_BBS_URL; ?>/qawrite.php"><?php echo _t("1:1문의"); ?></a></li>
        </ul>

        <div id="mobile_hd_wr">
            <div id="mobile_logo">
                <a href="<?php echo G5_SHOP_URL ?>">
                    <img src="<?php echo G5_THEME_IMG_URL; ?>/shop_logo.png?v=<?php echo @filemtime(G5_THEME_PATH."/".G5_IMG_DIR."/shop_logo.png"); ?>" alt="<?php echo $config['cf_title']; ?>">
                </a>
            </div>
            <div id="mobile_hd_btn">
                <button type="button" id="mobile_btn_hdcate"><i class="fa fa-bars" aria-hidden="true"></i><span class="sound_only"><?php echo _t('분류'); ?></span></button>
                <a href="<?php echo G5_SHOP_URL; ?>/search.php" class="search"><i class="fa fa-search" aria-hidden="true"></i><span class="sound_only"><?php echo _t('검색'); ?></span></a>
                <a href="<?php echo G5_SHOP_URL; ?>/cart.php"><i class="fa fa-shopping-basket" aria-hidden="true"></i><span class="sound_only"><?php echo _t('장바구니'); ?></span><span class="cart-count cart-countT"><?php echo get_boxcart_datas_count(); ?></span></a>
            </div>
        </div>
        <div id="mobile_hd_menu_category" <?php if(!defined('_INDEX_')) echo "style='margin-bottom:15px;'";?>>
            <button type="button" id="mobile_btn_hdcate1"><i class="fa fa-bars" aria-hidden="true"></i><span class="sound_only"><?php echo _t('분류'); ?></span></button>
            <div class="m_all_menu">
                <ul class="ul_1st">
                    <?php
                    include_once(G5_SHOP_SKIN_PATH.'/boxcategory.mobile.skin.php'); // 전체 상품분류가 자동으로 출력됩니다.  파일위치 : theme/테마폴더명/skin/shop/daon/boxcategory.daon.mobile.skin.php
                    ?>
                </ul>
            </div>
        </div>
        <?php include_once(G5_THEME_SHOP_PATH.'/category_mobile.php');  // 분류  파일위치 : theme/테마폴더명/shop/category_mobile.php ?>
        <script>
            $( document ).ready( function() {
                var jbOffset = $( '#mobile_hd_menu_category' ).offset();
                $( window ).scroll( function() {
                    if ( $( document ).scrollTop() > jbOffset.top ) {
                        $( '#mobile_hd_menu_category' ).addClass( 'fixed' );
                    }
                    else {
                        $( '#mobile_hd_menu_category' ).removeClass( 'fixed' );
                    }
                });
            });

            function catetory_menu_fn( is_open ){
                var $cagegory = $("#mobile_category");

                if( is_open ){
                    $cagegory.fadeIn();
                    $("body").addClass("is_hidden");
                } else {
                    $cagegory.fadeOut();
                    $("body").removeClass("is_hidden");
                }
            }

            $(document).on("click", "#mobile_btn_hdcate, #mobile_btn_hdcate1", function(e) {
                // 오픈
                catetory_menu_fn(1);
            }).on("click", ".menu_close", function(e) {
                // 숨김
                catetory_menu_fn(0);
            }).on("click", ".cate_bg", function(e) {
                // 숨김
                catetory_menu_fn(0);
            });

        </script>
    </header>
	<?php //exit; ?>

    <?php if (!defined("_INDEX_")) { ?>
    <?php if (empty($shop_list_page) && empty($shop_item_page)) { ?>
    <div class="page-title-wrap">
        <div class="container">
            <h2>
                <span><i class="fas fa-arrow-alt-circle-right m-r-10"></i><?php echo _t($g5['title']) ?></span>
            </h2>
            <div class="sub-breadcrumb-wrap" style="display:none">
                <ul class="sub-breadcrumb hidden-xs">
                    <li><a href="<?php echo G5_SHOP_URL ?>"><?php echo _t('Home'); ?></a></li>
                    <li class="active"><?php echo _t($g5['title']); ?></li>
                </ul>
            </div>
        </div>
    </div>
    <?php } ?>

	<div class="sct-breadcrumb-bar">
	<div class="container">
	<div class="sub-breadcrumb-wrap">
                <ul class="sub-breadcrumb hidden-xs">
                    <li><a href="<?php echo G5_SHOP_URL ?>"><?php echo _t('Home'); ?></a></li>
                    <li class="active"><?php echo !empty($shop_breadcrumb_label) ? $shop_breadcrumb_label : _t($g5['title']); ?></li>
                </ul>
            </div>
	</div>
	</div>
    <?php } ?>



    <main class="basic-body <?php if (!defined("_INDEX_")) echo 'sub-basic-body'?>">
        <?php if (!defined("_INDEX_")) { ?>
        <div class="container">
        <?php } ?>
            <div class="basic-body-main">
