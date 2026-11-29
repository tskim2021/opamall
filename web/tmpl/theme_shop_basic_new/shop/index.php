<?php
include_once('./_common.php');

if (G5_IS_MOBILE) {
    include_once(G5_THEME_MSHOP_PATH.'/index.php');
    return;
}

define("_INDEX_", TRUE);

//echo "<BR>";
//echo G5_THEME_SHOP_PATH.'/shop.head.php';


include_once(G5_THEME_SHOP_PATH.'/shop.head.php');
?>
<style>
.imgFit > p > img { max-width:100% }
</style>

<div class="page-loader">
    <div class="logo-loader">
        <?php if (file_exists($top_logo) && !is_dir($top_logo)) { ?>
            <img src="<?php echo $logo_src['top']; ?>" alt="<?php echo $config['cf_title']; ?>">
        <?php } else { ?>
            <!--<img src="<?php echo EYOOM_THEME_URL; ?>/image/site_logo.svg" alt="<?php echo $config['cf_title']; ?>">-->
            <img src="<?php echo G5_THEME_IMG_URL; ?>/shop_logo.png?v=<?php echo @filemtime(G5_THEME_PATH."/".G5_IMG_DIR."/shop_logo.png"); ?>" alt="<?php echo $config['cf_title']; ?>">
        <?php } ?>
    </div>
</div>
<script>
    $(window).on('load', function() {
        $('.page-loader').fadeOut(800);
    });
</script>

<section class="section section-1">
    <div class="main-slider">
        <?php
        $banner_response = @file_get_contents('http://127.0.0.1:4002/api/trpc/banner.list', false, stream_context_create(array('http' => array('timeout' => 1.5))));
        $banner_payload = $banner_response !== false ? json_decode($banner_response, true) : null;
        $managed_banners = $banner_payload['result']['data']['json'] ?? null;
        ?>
        <?php if (is_array($managed_banners)) { ?>
        <div class="swiper-wrapper">
            <?php foreach ($managed_banners as $banner_index => $banner) {
                $banner_image = htmlspecialchars($banner['imageUrl'] ?? '', ENT_QUOTES, 'UTF-8');
                $banner_title = htmlspecialchars($banner['titleJa'] ?? $banner['title'] ?? '', ENT_QUOTES, 'UTF-8');
                $raw_link = $banner['linkUrl'] ?? '';
                $banner_link = (preg_match('~^https?://~i', $raw_link) || (substr($raw_link, 0, 1) === '/' && substr($raw_link, 0, 2) !== '//')) ? htmlspecialchars($raw_link, ENT_QUOTES, 'UTF-8') : '';
                if (!$banner_image) continue;
            ?>
            <div class="swiper-slide" data-managed-banner="<?php echo (int)$banner['id']; ?>">
                <div class="item item-<?php echo $banner_index + 1; ?>">
                    <div class="item-image">
                        <?php if ($banner_link) { ?><a href="<?php echo $banner_link; ?>"><?php } ?>
                        <img src="<?php echo $banner_image; ?>" alt="<?php echo $banner_title; ?>" class="lt-desktop img-responsive visible-xs">
                        <img src="<?php echo $banner_image; ?>" alt="<?php echo $banner_title; ?>" class="lt-mobile img-responsive visible-xs">
                        <?php if ($banner_link) { ?></a><?php } ?>
                    </div>
                </div>
            </div>
            <?php } ?>
        </div>
        <?php } else { ?>
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <div class="item item-1">
                    <div class="item-image">
                        <img src="<?php echo G5_THEME_URL ?>/img/main/52.jpg" class="lt-desktop img-responsive visible-xs"> <!-- PC 이미지 -->
                        <img src="<?php echo G5_THEME_URL ?>/img/main/52.jpg" class="lt-mobile img-responsive visible-xs"> <!-- MO 이미지 -->
                    </div>
                </div>
            </div>
            <div class="swiper-slide">
                <div class="item item-2">
                    <div class="item-image">
                        <img src="<?php echo G5_THEME_URL ?>/img/main/53.jpg" class="lt-desktop img-responsive visible-xs"> <!-- PC 이미지 -->
                        <img src="<?php echo G5_THEME_URL ?>/img/main/53.jpg" class="lt-mobile img-responsive visible-xs"> <!-- MO 이미지 -->
                    </div>
                </div>
            </div>
            <div class="swiper-slide">
                <div class="item item-3">
                    <div class="item-image">
                        <img src="<?php echo G5_THEME_URL ?>/img/main/54.jpg" class="lt-desktop img-responsive visible-xs"> <!-- PC 이미지 -->
                        <img src="<?php echo G5_THEME_URL ?>/img/main/54.jpg" class="lt-mobile img-responsive visible-xs"> <!-- MO 이미지 -->
                    </div>
                </div>
            </div>
        </div>
        <?php } ?>
        <!--<button class="swiper-main-prev swiper-arrow">Previous</button>
        <button class="swiper-main-next swiper-arrow">Next</button>-->
    </div>
    <script>
    //<![CDATA[
    var swiper = new Swiper('.main-slider', {
        slidesPerView: 'auto',
        centeredSlides: true,
        loop: true,
        loopedSlides: 2,
        spaceBetween: 0,
        navigation: {
            nextEl: '.swiper-main-next',
            prevEl: '.swiper-main-prev',
        },
        pagination: false,
        speed : 600,
        autoplay : {
            delay : 3000,
            disableOnInteraction : false,
        },
    })
    //]]>
    </script>
</section>

<section class="section section-m-tb">
    <div class="container">

        <?php if($default['de_type1_list_use']) { ?>
            <div class="main-heading">
                <h2>
                    <strong class="en-font">MEGAHIT GOODS</strong>
                    <small>メガヒット商品</small>
                </h2>
            </div>

            <?php
                $list = new item_list();
                $list->set_type(1);
                $list->set_list_mod(5);
                $list->set_list_row(2);
                $list->set_view('it_img', true);
                $list->set_view('it_id', false);
                $list->set_view('it_name', true);
                $list->set_view('it_basic', true);
                $list->set_view('it_cust_price', true);
                $list->set_view('it_price', true);
                $list->set_view('it_icon', true);
                $list->set_view('sns', true);
                echo $list->run();
            ?>

        <?php } ?>
        <div class="btn-more en-font m-t-30 text-center"><a href="<?php echo shop_type_url(1); ?>">More view</a></div>

    </div>
</section>

<section class="section">
    <div class="section-inner section-p-tb section-bgc-gray">
        <div class="container">
            <?php if($default['de_type2_list_use']) { ?>
                <div class="main-heading">
                    <h2><strong class="en-font">RECOMMEND GOODS</strong><small>おすすめの商品</small></h2>
                </div>
                <?php
                $list = new item_list();
                $list->set_type(2);
                $list->set_list_mod(5);
                $list->set_list_row(2);
                $list->set_view('it_img', true);
                $list->set_view('it_id', false);
                $list->set_view('it_name', true);
                $list->set_view('it_basic', true);
                $list->set_view('it_cust_price', true);
                $list->set_view('it_price', true);
                $list->set_view('it_icon', true);
                $list->set_view('sns', true);
                echo $list->run();
                ?>
            <?php } ?>
            <div class="btn-more en-font m-t-30 text-center"><a href="<?php echo shop_type_url(2); ?>">More view</a></div>
        </div>
    </div>
</section>

<?php include_once(G5_LIB_PATH.'/opamall.best-collection.lib.php'); ?>
<section id="best-collection" class="section section-p-tb">
    <div class="container">
        <?php if($default['de_type3_list_use']) { ?>
            <div class="main-heading">
                <h2><strong class="en-font">BEST COLLECTION</strong></h2>
            </div>
            <div class="nav-slider">
                <ul class="nav-tabs swiper-wrapper">
                    <?php
                    $best_initial_category = '';
                    $sql="select * from g5_shop_category where ca_use='1' order by ca_order, ca_id";
                    $result=sql_query($sql);
                    for($k=0;$row=sql_fetch_array($result);$k++){
                    ?>
                    <?php if ($k === 0) $best_initial_category = $row['ca_id']; ?>
                    <li class="swiper-slide"><a href="#best-collection" data-category="<?php echo htmlspecialchars($row['ca_id'], ENT_QUOTES, 'UTF-8'); ?>" onclick="setView(this.dataset.category);return false;" id="tab<?php echo htmlspecialchars($row['ca_id'], ENT_QUOTES, 'UTF-8'); ?>" class="tabs <?php echo $k === 0 ? 'active ' : ''; ?>cursor-pointer"><?php echo $row['ca_name'];?></a></li>
                    <?php } ?>
    <!--                 <li><a href="javascript:setView(20)" id="tab20" class="tabs cursor-pointer">脱毛髪</a></li> -->
    <!--                 <li><a href="javascript:setView(30)" id="tab30" class="tabs cursor-pointer">マンケア</a></li> -->
    <!--                 <li><a href="javascript:setView(40)" id="tab40" class="tabs cursor-pointer">ウーマンケア</a></li> -->
    <!--                 <li><a href="javascript:setView(50)" id="tab50" class="tabs cursor-pointer">ダイエット</a></li> -->
    <!--                 <li><a href="javascript:setView(60)" id="tab60" class="tabs cursor-pointer">学習ケア</a></li> -->
    <!--                 <li><a href="javascript:setView(70)" id="tab70" class="tabs cursor-pointer">抗生物質</a></li> -->
    <!--                 <li><a href="javascript:setView(90)" id="tab90" class="tabs last">その他商品</a></li> -->

                </ul>
                <script>
                    var ww = $(window).width();
                    var mySwiper = undefined;

                    function initSwiper() {

                        if (ww < 991 && mySwiper == undefined) {
                            mySwiper = new Swiper(".nav-slider", {
                                slidesPerView: 'auto',
                                spaceBetween: 0,
                                simulateTouch: true,
                            });
                        } else if (ww >= 1280 && mySwiper != undefined) {
                            mySwiper.destroy();
                            mySwiper = undefined;
                        }
                    }

                    initSwiper();

                    $(window).on('resize', function () {
                        ww = $(window).width();
                        initSwiper();
                    });
                </script>
            </div>
			<div id="bestView" aria-live="polite">
            <?php
            $list = opamall_best_collection_list($best_initial_category);
            echo $list->run();            
			} 
			?>
			</div>
        <!--<div class="btn-more en-font m-t-30 text-center"><a href="<?php echo shop_type_url(2); ?>">More view</a></div>-->
    </div>
</section>

<section class="section section-p-tb">
    <div class="container">
        <div class="main-heading">
            <h2><strong class="en-font">REVIEW</strong></h2>
        </div>
        <div class="review-list">
            <ul id="grid">
				<?php
					$sql = " select a.mb_id,a.is_name,a.is_score,a.is_id,a.is_time, a.is_subject, a.is_content, a.it_id, b.it_name
							from `{$g5['g5_shop_item_use_table']}` a join `{$g5['g5_shop_item_table']}` b on (a.it_id=b.it_id)
							where a.is_confirm = '1'
							order by a.is_time desc, a.is_id desc
							limit 0,12 ";

				//echo $sql;
				$result = sql_query($sql);

				for($idx=0; $row=sql_fetch_array($result); $idx++) {

					$review_href = G5_SHOP_URL.'/item.php?it_id='.$row['it_id'].'#sit_use';
					$score = (int)$row['is_score'];

										$name_src = $row['mb_id'];
										$masked_name = opamall_public_author($name_src);

					// 상품 썸네일
					$thumb_html = get_it_image($row['it_id'], 96, 96, false, '', htmlspecialchars($row['it_name'], ENT_QUOTES));

					// 고객이 리뷰 작성시 첨부한 사진(있을 경우)
					$content_imgs = get_editor_image($row['is_content'], false);
					$photo_src = '';
					if (!empty($content_imgs[1][0])) {
						$photo_path = parse_url($content_imgs[1][0], PHP_URL_PATH);
						$photo_src = $photo_path ? G5_URL.$photo_path : $content_imgs[1][0];
					}

					// 사진 태그를 뺀 순수 텍스트 미리보기
$clean_text = get_text(cut_str(strip_tags(opamall_review_body($row['is_content'])), 90));
				?>
                <li onclick="javascript:location.href='<?php echo $review_href;?>';">
                    <div class="inner rv-card">
                        <div class="rv-rating">
<?php
for ($s = 1; $s <= 5; $s++) {
    if ($s <= $score) {
        echo '<i class="star on"></i>';
    } else {
        echo '<i class="star off"></i>';
    }
}
?>
                            <span class="rv-score"><?php echo $score;?></span>
                        </div>
                        <div class="rv-text"><?php echo $clean_text; ?></div>
						<?php if($photo_src): ?>
                        <div class="rv-photo"><img src="<?php echo htmlspecialchars($photo_src, ENT_QUOTES);?>" alt="" loading="lazy"></div>
						<?php endif; ?>
                        <div class="rv-bottom">
							<?php if($thumb_html): ?>
                            <div class="rv-thumb"><?php echo $thumb_html;?></div>
							<?php endif; ?>
                            <div class="rv-bottom-info">
                                <div class="rv-product"><?php echo get_text(cut_str($row['it_name'], 40)); ?></div>
                            </div>
                        </div>
                        <div class="rv-author-row">
                            <span class="rv-author"><?php echo $masked_name;?></span>
                            <span class="rv-date"><?php echo substr($row['is_time'],0,10);?></span>
                        </div>
                        <?php echo opamall_review_badge($row['is_content']); ?>
                    </div>
                </li>
				<?php } ?>
            </ul>
        </div>
        <div class="rv-more-wrap">
            <a href="/shop/itemuselist.php" class="rv-more-btn">レビューをもっと見る</a>
        </div>
    </div>
</section>
<style>
.rv-more-wrap {
    display: flex;
    justify-content: center;
    margin-top: 32px;
}
.rv-more-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 32px;
    border-radius: 999px;
    background: linear-gradient(135deg, #38a8ec, #1187cf);
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    box-shadow: 0 6px 16px rgba(17,135,207,.25);
    transition: background .2s ease, transform .2s ease, box-shadow .2s ease;
}
.rv-more-btn:hover {
    background: linear-gradient(135deg, #ffb85c, #fd9f28);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(253,159,40,.3);
}
#grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin: 0;
    padding: 0;
}
#grid li {
    width: auto;
    min-width: 0;
    padding: 0;
    list-style: none;
}
#grid li .inner.rv-card {
    display: flex;
    flex-direction: column;
    gap: 6px;
    height: 256px;
    min-width: 0;
    padding: 12px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(17,135,207,.07);
    cursor: pointer;
    overflow: hidden;
    transition: transform .25s ease, box-shadow .25s ease;
    box-sizing: border-box;
}
#grid li .inner.rv-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 22px rgba(253,159,40,.16);
}
.rv-bottom {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    min-width: 0;
    margin-top: auto;
    padding-top: 6px;
}
.rv-bottom-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
}
.rv-author-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-shrink: 0;
    margin-top: 4px;
}
.rv-author {
    font-size: 11.5px;
    color: #b5b5b5;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
}
.rv-thumb {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    background: #f4f6f8;
}
.rv-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
.rv-rating {
    display: flex;
    align-items: center;
    gap: 2px;
    flex-shrink: 0;
    margin-bottom: 6px;
}
.rv-rating .star {
    width: 15px;
    height: 15px;
    display: inline-block;
    background: url("<?php echo G5_THEME_URL ?>/img/icons/star.png") no-repeat 50% 50% / contain;
    filter: grayscale(1);
}
.rv-rating .star.on {
    filter: grayscale(0);
}
.rv-score {
    margin-left: 5px;
    font-size: 12px;
    font-weight: 700;
    color: #333;
}
.rv-date {
    font-size: 11px;
    color: #b5b5b5;
    flex-shrink: 0;
}
.rv-product {
    font-size: 11.5px;
    color: #8a8f96;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 0;
}
.rv-text {
    font-size: 12.5px;
    line-height: 1.55;
    color: #555;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1 1 auto;
    min-height: 0;
}
.rv-photo {
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    height: 90px;
}
.rv-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
@media screen and (max-width: 991px) {
    #grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
    }
}
@media screen and (max-width: 768px) {
    #grid li .inner.rv-card {
        height: 222px;
        padding: 10px;
        gap: 5px;
    }
    .rv-author {
        font-size: 10.5px;
    }
    .rv-thumb {
        width: 40px;
        height: 40px;
    }
    .rv-text {
        font-size: 11.5px;
        -webkit-line-clamp: 4;
    }
    .rv-photo {
        height: 70px;
    }
}
@media screen and (max-width: 480px) {
    #grid {
        grid-template-columns: 1fr;
        gap: 12px;
    }
    #grid li .inner.rv-card {
        height: 205px;
    }
}
</style>
<style>
.section-community {
    background: #f7f7f9;
    padding: 70px 0;
}
.section-community .main-heading h2 {
    letter-spacing: 2px;
}
.section-community .main-heading h2::after {
    content: "";
    display: block;
    width: 40px;
    height: 3px;
    background: linear-gradient(90deg, #38a8ec, #1187cf);
    margin: 14px auto 0;
    border-radius: 2px;
}

.main-comm {
    display: flex;
    gap: 24px;
    margin-bottom: 36px;
}
.main-comm .m-desc {
    flex: 1;
    background: #fff;
    border-radius: 16px;
    padding: 26px 28px;
    box-shadow: 0 4px 16px rgba(17,135,207,.07);
}
.m-desc .head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 14px;
    margin-bottom: 4px;
    border-bottom: 2px solid #f0f2f4;
}
.m-desc .head span {
    font-weight: 700;
    font-size: 18px;
    color: #222;
    position: relative;
    padding-left: 15px;
}
.m-desc .head span::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #1187cf;
}
.m-desc .head .more a {
    font-size: 13px;
    color: #9aa1a8;
    text-decoration: none;
    transition: color .2s;
}
.m-desc .head .more a:hover {
    color: #fd9f28;
}
.m-desc .cont ul {
    margin: 0;
    padding: 0;
}
.m-desc .cont ul li {
    list-style: none;
}
.m-desc .cont ul li a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 2px 4px;
    text-decoration: none;
    transition: background .2s, padding-left .2s;
}
.m-desc .cont ul li a:hover {
    background: #f7fbfe;
    padding-left: 10px;
}
.m-desc .cont ul li a:hover p {
    color: #1187cf;
}
.m-desc .cont ul li a p {
    margin: 0;
    font-size: 14.5px;
    color: #444;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color .2s;
}
.m-desc .cont ul li a span {
    flex-shrink: 0;
    font-size: 12.5px;
    color: #b5b5b5;
}
.m-desc .cont .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 44px 10px 30px;
    color: #b7bcc2;
    text-align: center;
}
.m-desc .cont .empty span {
    font-size: 13.5px;
}

/* 바로가기 shortcuts */
.main-baro {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 18px;
}
.main-baro a {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: auto;
    flex: none;
    background: #fff;
    border-radius: 16px;
    padding: 26px 10px;
    text-decoration: none;
    box-shadow: 0 4px 14px rgba(17,135,207,.05);
    transition: transform .25s ease, box-shadow .25s ease;
}
.main-baro a:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 24px rgba(253,159,40,.22);
}
.main-baro a .baro-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #38a8ec, #1187cf);
    transition: background .25s ease, transform .25s ease;
}
.main-baro a:hover .baro-icon {
    background: linear-gradient(135deg, #ffb85c, #fd9f28);
    transform: scale(1.08);
}
.main-baro a .baro-icon img {
    width: 26px;
    height: 26px;
    filter: brightness(0) invert(1);
}
.main-baro a p {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    text-align: center;
    line-height: 1.3;
}

@media screen and (max-width: 768px) {
    .section-community {
        padding: 44px 0;
    }
    .main-comm {
        flex-direction: column;
        gap: 16px;
        margin-bottom: 24px;
    }
    .main-comm .m-desc {
        width: 100%;
        padding: 20px 20px;
    }
    .main-baro {
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
    }
    .main-baro a {
        padding: 18px 6px;
        gap: 8px;
    }
    .main-baro a .baro-icon {
        width: 44px;
        height: 44px;
    }
    .main-baro a .baro-icon img {
        width: 20px;
        height: 20px;
    }
    .main-baro a p {
        font-size: 12.5px;
        line-height: 1.25;
    }
}
@media screen and (max-width: 480px) {
    .main-baro {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }
    .main-baro a {
        padding: 16px 6px;
    }
}
</style>
<section class="section section-p-tb section-community">
    <div class="container">
        <div class="main-heading">
            <h2><strong class="en-font">COMMUNITY</strong></h2>
        </div>
        <div class="main-comm">
            <div class="m-desc m-notice" >
                <div class="head">
					<span>Notice</span>
					<div class="more"><a href="/bbs/board.php?bo_table=notice">+ more</a></div>
				</div>
                <div class="cont">
                    <ul>
						<?php
							$sql="select * from g5_write_notice ";
$sql.="order by wr_id desc limit 5 ";
							$result=sql_query($sql);
							for($i=0;$row=sql_fetch_array($result);$i++){
						?>
                        <li>
                            <a href="/bbs/board.php?bo_table=notice&wr_id=<?php echo $row['wr_id'];?>"><p><?php echo $row['wr_subject'];?></p><span><?php echo substr($row['wr_datetime'],0,10);?></span></a>
                        </li>
						<?php } ?>
                    </ul>
                </div>

            </div>
            <div class="m-desc m-qna" >
				<div class="head">
					<span>Q&A</span>
					<div class="more"><a href="/shop/itemqalist.php">+ more</a></div>
				</div>
                <div class="cont">
                    <?php
                        $sql="select * from g5_shop_item_qa ";
                        $sql.="order by iq_id desc limit 5 ";
                        $result=sql_query($sql);
                        $qa_cnt = sql_num_rows($result);
                        if($qa_cnt > 0){
                    ?>
                    <ul>
						<?php
							for($i=0;$row=sql_fetch_array($result);$i++){
						?>
                        <li>
                            <a href="/shop/itemqalist.php?#qaList_<?php echo $row['iq_id'];?>">
								<p><?php echo strip_tags($row['iq_question']);?></p>
								<span><?php echo substr($row['iq_time'],0,10);?></span>
							</a>
                        </li>
                        <?php } ?>
                    </ul>
                    <?php } else { ?>
                    <div class="empty">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10a4 4 0 1 1 5.6 3.66c-.9.4-1.6 1.1-1.6 2.09"/><circle cx="12" cy="18.5" r=".6" fill="currentColor" stroke="none"/><rect x="3" y="3" width="18" height="18" rx="9"/></svg>
                        <span>まだ登録されたお問い合わせがありません</span>
                    </div>
                    <?php } ?>
                </div>
            </div>
        </div>
        <div class="main-baro">
            <a href="/shop/mypage.php">
                <div class="baro-icon"><img src="<?php echo G5_THEME_URL ?>/img/main/baro1.png"></div>
                <p>注文 / 配送確認</p>
            </a>
            <a href="/bbs/faq.php">
                <div class="baro-icon"><img src="<?php echo G5_THEME_URL ?>/img/main/baro2.png"></div>
                <p>FAQ</p>
            </a>
            <a href="/bbs/qalist.php">
                <div class="baro-icon"><img src="<?php echo G5_THEME_URL ?>/img/main/baro3.png"></div>
                <p>お問い合わせ</p>
            </a>
            <a href="/shop/mypage.php">
                <div class="baro-icon"><img src="<?php echo G5_THEME_URL ?>/img/main/baro4.png"></div>
                <p>マイページ</p>
            </a>
            <a href="/shop/itemuselist.php">
                <div class="baro-icon"><img src="<?php echo G5_THEME_URL ?>/img/main/baro5.png"></div>
                <p>商品レビュー</p>
            </a>
            <a href="#">
                <div class="baro-icon"><img src="<?php echo G5_THEME_URL ?>/img/main/baro6.png"></div>
                <p>イベント</p>
            </a>
        </div>
    </div>
</section>

<style type="text/css">
	#instafeed-container {width:1200px;margin:60px auto;/*height:320px;*/overflow:hidden;}
	#instafeed-container a img{ border:#ddd solid 1px;border-radius:4px;width: 15%;margin:5px;}
	.inst_tit {width:1200px;margin:0 auto;text-align:center;padding:10px 0 5px 0;font-size:26px;color:#b10f0f;font-weight:500;}
	.is_tt {width:1200px;margin:0 auto;text-align:center;font-size:18px;margin-bottom:20px;}

	@media (max-width: 991px) {
		#instafeed-container {width:100%;margin:60px auto;height:280px;overflow:hidden;}
		#instafeed-container a img{ border:#ddd solid 1px;width: 30%;border-radius:3px;margin:5px;}
		.inst_tit {width:100%;margin:0 auto;text-align:center;padding:20px 0 0px 0;font-size:24px;color:#b10f0f;font-weight:500;}
		.is_tt {width:100%;margin:0 auto;text-align:center;font-size:17px;margin-bottom:20px;}		
	}
</style>

<h1 class="inst_tit">Opamall</h1>
<p class="is_tt"><a href="https://www.instagram.com/opamall_insta/" target="_blank">@opamall_insta</a></p> <!-- 자신의 내용으로 -->

<!-- Instagram feed removed: the access token expired in Nov 2025 and the feed rendered as an empty block -->

<script>
	var bestCollectionRequest;
function setView(ca_id) {
    if (bestCollectionRequest) bestCollectionRequest.abort();
    $("#best-collection .tabs").removeClass("active");
    $("#tab"+ca_id).addClass("active");
    $("#bestView").attr("aria-busy", "true");
    bestCollectionRequest = $.post("/bbs/ajax_getbest.php", {ca_id:ca_id})
        .done(function(data) {
            $("#bestView").html(data).attr("aria-busy", "false");
        })
        .fail(function(xhr, status) {
            if (status !== "abort") $("#bestView").text("商品を読み込めませんでした。もう一度カテゴリーを選択してください。").attr("aria-busy", "false");
        });
}

</script>
<?php
include_once(G5_THEME_SHOP_PATH.'/shop.tail.php');
?>
