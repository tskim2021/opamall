<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$faq_skin_url.'/style.css">', 0);
add_stylesheet('<style>
#faq_con a.opamall-faq-inquiry-link{display:inline-flex;align-items:center;justify-content:center;position:static;box-sizing:border-box;max-width:100%;margin:12px 0 4px;padding:10px 18px;border-radius:6px;background:#176ca4!important;color:#fff!important;line-height:1.5;text-decoration:none;font-weight:bold;white-space:normal}
#faq_con a.opamall-faq-inquiry-link:hover{background:#12547f!important}
#faq_con a.opamall-faq-inquiry-link:focus-visible{outline:2px solid #12547f;outline-offset:3px}
#bo_cate.opamall-faq-categories #bo_cate_ul{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:14px 0;list-style:none}
#bo_cate.opamall-faq-categories #bo_cate_ul li{float:none;margin:0;padding:0;list-style:none}
#bo_cate.opamall-faq-categories #bo_cate_ul a{display:block;padding:9px 15px;border:1px solid #dce5ed;border-radius:999px;background:#fff;color:#4b5563;line-height:1.5;text-decoration:none;white-space:nowrap}
#bo_cate.opamall-faq-categories #bo_cate_ul a:hover{border-color:#176ca4;color:#176ca4}
#bo_cate.opamall-faq-categories #bo_cate_ul a#bo_cate_on{border-color:#176ca4;background:#176ca4;color:#fff;font-weight:700}
#bo_cate.opamall-faq-categories #bo_cate_ul a:focus-visible{outline:2px solid #176ca4;outline-offset:3px}
</style>', 1);
?>

<!-- FAQ 시작 { -->
<?php
if ($himg_src)
    echo '<div id="faq_himg" class="faq_img"><img src="'.$himg_src.'" alt=""></div>';

// 상단 HTML
echo '<div id="faq_hhtml">'.conv_content($fm['fm_head_html'], 1).'</div>';
?>

<div id="sct">
<div class="sct-header-card">
    <div class="sct-card-title-row">
        <h2 class="sct-card-title">
            <span><?php echo $fm['fm_subject']; ?></span>
            <span class="sct-title-right">
                <span class="sct-total-count">全<?php echo number_format($total_count); ?>件</span>
                <?php if ($admin_href) { ?><a href="<?php echo $admin_href ?>" class="sct-admin-btn" title="<?php echo _t('FAQ 수정'); ?>"><i class="fa fa-cog" aria-hidden="true"></i><span class="sound_only"><?php echo _t('FAQ 수정'); ?></span></a><?php } ?>
            </span>
        </h2>
    </div>

    <?php if( count($faq_master_list) ){ ?>
    <nav id="bo_cate" class="opamall-faq-categories" aria-label="FAQカテゴリー">
        <h2><?php echo _t('자주하시는질문 분류'); ?></h2>
        <ul id="bo_cate_ul">
            <?php
            foreach( $faq_master_list as $v ){
                $category_msg = '';
                $category_option = '';
                if($v['fm_id'] == $fm_id){ // 현재 선택된 카테고리라면
                    $category_option = ' id="bo_cate_on" aria-current="page"';
                    $category_msg = '<span class="sound_only">열린 분류 </span>';
                }
            ?>
            <li><a href="<?php echo $category_href;?>?fm_id=<?php echo $v['fm_id'];?>" <?php echo $category_option;?> ><?php echo $category_msg.((int)$v['fm_id'] === 1 ? 'すべて' : $v['fm_subject']);?></a></li>
            <?php
            }
            ?>
        </ul>
    </nav>
    <?php } ?>

    <div id="sct_sortlst">
        <form name="faq_search_form" method="get" class="sqa-search-form">
        <input type="hidden" name="fm_id" value="<?php echo $fm_id;?>">
        <div class="sqa-search-controls" style="justify-content:flex-end;width:100%">
        <label for="stx" class="sound_only"><?php echo _t('검색어'); ?><strong class="sound_only"> <?php echo _t('필수'); ?></strong></label>
        <input type="text" name="stx" value="<?php echo $stx;?>" required id="stx" class="sqa-search-input" size="15" maxlength="15" placeholder="<?php echo _t('FAQ 검색'); ?>">
        <button type="submit" value="검색" class="sqa-search-btn"><i class="fa fa-search" aria-hidden="true"></i><span class="sound_only"><?php echo _t('검색'); ?></span></button>
        </div>
        </form>
    </div>
</div>
<!-- .sct-header-card -->

<div id="faq_wrap" class="faq_<?php echo $fm_id; ?>">
    <?php // FAQ 내용
    if( count($faq_list) ){
    ?>
    <section id="faq_con">
        <h2><?php echo $g5['title']; ?> <?php echo _t('목록'); ?></h2>
        <ol>
            <?php
            foreach($faq_list as $key=>$v){
                if(empty($v))
                    continue;
            ?>
            <li>
                <h3><span class="tit_bg">Q</span><a href="#none" onclick="return faq_open(this);"><?php echo conv_content($v['fa_subject'], 1); ?></a></h3>
                <div class="con_inner">
                    <span class="tit_bg">A</span>
                    <?php echo conv_content($v['fa_content'], 1); ?>
                    <div class="con_closer"><button type="button" class="closer_btn btn_b03"><?php echo _t('닫기'); ?></button></div>
                </div>
            </li>
            <?php
            }
            ?>
        </ol>
    </section>
    <?php

    } else {
        if($stx){
            echo '<p class="empty_list">'._t('검색된 게시물이 없습니다.').'</p>';
        } else {
            echo '<div class="empty_list">'._t('등록된 FAQ가 없습니다.');
            if($is_admin)
                echo '<br><a href="'.G5_ADMIN_URL.'/faqmasterlist.php">'._t('FAQ를 새로 등록하시려면').' '._t('FAQ관리').'</a> '._t('메뉴를 이용하십시오.');
            echo '</div>';
        }
    }
    ?>
</div>

<?php echo get_paging($page_rows, $page, $total_page, $_SERVER['SCRIPT_NAME'].'?'.$qstr.'&amp;page='); ?>
</div>
<!-- .sct -->

<?php
// 하단 HTML
echo '<div id="faq_thtml">'.conv_content($fm['fm_tail_html'], 1).'</div>';

if ($timg_src)
    echo '<div id="faq_timg" class="faq_img"><img src="'.$timg_src.'" alt=""></div>';
?>


<!-- } FAQ 끝 -->

<?php
if ($admin_href)
    echo '<div class="faq_admin"><a href="'.$admin_href.'" class="btn_admin btn">'._t('FAQ 수정').'</a></div>';
?>

<script src="<?php echo G5_JS_URL; ?>/viewimageresize.js"></script>
<script>
$(function() {
    $(".closer_btn").on("click", function() {
        $(this).closest(".con_inner").slideToggle();
    });
});

function faq_open(el)
{
    var $con = $(el).closest("li").find(".con_inner");

    if($con.is(":visible")) {
        $con.slideUp();

    } else {
        $("#faq_con .con_inner:visible").css("display", "none");

        $con.slideDown(
            function() {
                // 이미지 리사이즈
                $con.viewimageresize2();
            }
        );
    }

    return false;
}
</script>
