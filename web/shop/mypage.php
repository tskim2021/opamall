<?php
include_once('./_common.php');

if(defined('G5_USE_HOOK_CODE') && G5_USE_HOOK_CODE) { /// hook code

if (!$is_member)
    goto_url(G5_BBS_URL."/login.php?url=".urlencode(G5_SHOP_URL."/mypage.php"));

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/mypage.php');
    return;
}

// 테마에 mypage.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_mypage_file = G5_THEME_SHOP_PATH.'/mypage.php';
    if(is_file($theme_mypage_file)) {
        include_once($theme_mypage_file);
        return;
        unset($theme_mypage_file);
    }
}

$g5['title'] = _t('마이페이지');
include_once('./_head.php');

// 쿠폰
$cp_count = 0;
$sql = " select cp_id
            from {$g5['g5_shop_coupon_table']}
            where mb_id IN ( '{$member['mb_id']}', '전체회원' )
              and cp_start <= '".G5_TIME_YMD."'
              and cp_end >= '".G5_TIME_YMD."' ";
$res = sql_query($sql);

for($k=0; $cp=sql_fetch_array($res); $k++) {
    if(!is_used_coupon($member['mb_id'], $cp['cp_id']))
        $cp_count++;
}
?>

<!-- 마이페이지 시작 { -->
<div id="smb_my">

    <!-- 회원정보 개요 시작 { -->
    <section id="smb_my_ov">
        <h2><?php echo _t('회원정보 개요'); ?></h2>
        <strong class="my_ov_name"><img src="<?php echo G5_THEME_IMG_URL ;?>/no_profile.gif" alt="<?php echo _t('프로필이미지'); ?>"> <?php echo $member['mb_name']; ?></strong>
        <dl class="cou_pt">
            <dt><?php echo _t('보유포인트'); ?></dt>
            <dd><a href="<?php echo G5_BBS_URL; ?>/point.php" target="_blank" class="win_point"><?php echo number_format($member['mb_point']); ?></a> <?php echo _t('점'); ?></dd>
            <dt><?php echo _t('보유쿠폰'); ?></dt>
            <dd><a href="<?php echo G5_SHOP_URL; ?>/coupon.php" target="_blank" class="win_coupon"><?php echo number_format($cp_count); ?></a><?php echo _t('개'); ?></dd>
        </dl>
        <div id="smb_my_act">
            <ul>
                <?php if ($is_admin == 'super') { ?><li><a href="<?php echo G5_ADMIN_URL; ?>/" class="btn_admin"><?php echo _t('관리자'); ?></a></li><?php } ?>
                <li><a href="<?php echo G5_BBS_URL; ?>/memo.php" target="_blank" class="win_memo btn01"><?php echo _t('쪽지함'); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php" class="btn01"><?php echo _t('회원정보수정'); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=member_leave.php" onclick="return member_leave();" class="btn01"><?php echo _t('회원탈퇴'); ?></a></li>
            </ul>
        </div>

        <dl class="op_area">
            <dt><?php echo _t('연락처'); ?></dt>
            <dd><?php echo ($member['mb_tel'] ? $member['mb_tel'] : _t('미등록')); ?></dd>
            <dt><?php echo _t('E-Mail'); ?></dt>
            <dd><?php echo ($member['mb_email'] ? $member['mb_email'] : _t('미등록')); ?></dd>
            <dt><?php echo _t('최종접속일시'); ?></dt>
            <dd><?php echo $member['mb_today_login']; ?></dd>
            <dt><?php echo _t('회원가입일시'); ?></dt>
            <dd><?php echo $member['mb_datetime']; ?></dd>
            <dt id="smb_my_ovaddt"><?php echo _t('주소'); ?></dt>
            <dd id="smb_my_ovaddd"><?php echo sprintf("(%s%s)", $member['mb_zip1'], $member['mb_zip2']).' '.print_address($member['mb_addr1'], $member['mb_addr2'], $member['mb_addr3'], $member['mb_addr_jibeon']); ?></dd>
        </dl>
        <div class="my_ov_btn"><button type="button" class="btn_op_area"><i class="fa fa-caret-up" aria-hidden="true"></i><span class="sound_only"><?php echo _t('상세정보 보기'); ?></span></button></div>

    </section>
    <script>
    
        $(".btn_op_area").on("click", function() {
            $(".op_area").toggle();
            $(".fa-caret-up").toggleClass("fa-caret-down")
        });

    </script>
    <!-- } 회원정보 개요 끝 -->

    <!-- 최근 주문내역 시작 { -->
    <section id="smb_my_od">
        <h2><?php echo _t('최근 주문내역'); ?></h2>
        <?php
        // 최근 주문내역
        define("_ORDERINQUIRY_", true);

        $limit = " limit 0, 5 ";
        include G5_SHOP_PATH.'/orderinquiry.sub.php';
        ?>

        <div class="smb_my_more">
            <a href="./orderinquiry.php"><?php echo _t('더보기'); ?></a>
        </div>
    </section>
    <!-- } 최근 주문내역 끝 -->

    <!-- 최근 위시리스트 시작 { -->
    <section id="smb_my_wish">
        <h2><?php echo _t('최근 위시리스트'); ?></h2>

        <div class="list_02">
            <ul>

            <?php
            if($g5['is_db_trans']) 
                require $g5['locale_path'].'/include/ml/shop'.'/mypage.inc.3.php';
            else
                $sql = " select *
                       from {$g5['g5_shop_wish_table']} a,
                            {$g5['g5_shop_item_table']} b
                      where a.mb_id = '{$member['mb_id']}'
                        and a.it_id  = b.it_id
                      order by a.wi_id desc
                      limit 0, 8 ";
            $result = sql_query($sql);
            for ($i=0; $row = sql_fetch_array($result); $i++)
            {
                $image = get_it_image($row['it_id'], 230, 230, true);
            ?>

            <li>
                <div class="smb_my_img"><?php echo $image; ?></div>
                <div class="smb_my_tit"><a href="<?php echo shop_item_url($row['it_id']); ?>"><?php echo stripslashes(_t($row['it_name'])); ?></a></div>
                <div class="smb_my_date"><?php echo $row['wi_time']; ?></div>
            </li>

            <?php
            }

            if ($i == 0)
                echo '<li class="empty_li">'._t('보관 내역이 없습니다.').'</li>';
            ?>
            </ul>
        </div>

        <div class="smb_my_more">
            <a href="./wishlist.php"><?php echo _t('더보기'); ?></a>
        </div>
    </section>
    <!-- } 최근 위시리스트 끝 -->

</div>

<script>
function member_leave()
{
    return confirm('<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>')
}
</script>
<!-- } 마이페이지 끝 -->

<?php
} else if(defined('G5_USE_NEW_CODE') && G5_USE_NEW_CODE) { /// new code



if (!$is_member)
    goto_url(G5_BBS_URL."/login.php?url=".urlencode(G5_SHOP_URL."/mypage.php"));

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/mypage.php');
    return;
}

// 테마에 mypage.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_mypage_file = G5_THEME_SHOP_PATH.'/mypage.php';
    if(is_file($theme_mypage_file)) {
        include_once($theme_mypage_file);
        return;
        unset($theme_mypage_file);
    }
}

$g5['title'] = _t('마이페이지');
$shop_list_page = true;
include_once('./_head.php');

// 쿠폰
$cp_count = 0;
$sql = " select cp_id
            from {$g5['g5_shop_coupon_table']}
            where mb_id IN ( '{$member['mb_id']}', '전체회원' )
              and cp_start <= '".G5_TIME_YMD."'
              and cp_end >= '".G5_TIME_YMD."' ";
$res = sql_query($sql);

for($k=0; $cp=sql_fetch_array($res); $k++) {
    if(!is_used_coupon($member['mb_id'], $cp['cp_id']))
        $cp_count++;
}

// 쪽지(안읽은 쪽지) / 스크랩
$memo_count = 0;
$sql = " select count(*) as cnt from {$g5['memo_table']}
            where me_recv_mb_id = '{$member['mb_id']}' and me_type = 'recv' and me_read_datetime = '0000-00-00 00:00:00' ";
$row_memo = sql_fetch($sql);
$memo_count = (int)$row_memo['cnt'];

$scrap_count = 0;
$sql = " select count(*) as cnt from {$g5['scrap_table']} where mb_id = '{$member['mb_id']}' ";
$row_scrap = sql_fetch($sql);
$scrap_count = (int)$row_scrap['cnt'];
?>

    <?php /* ---------- 마이페이지 시작 (claude code redesign v2 - Gnuboard 스타일) ---------- */ ?>
    <div id="smb_my" class="mypage-wrap mypage-v2">
        <div class="mypage-grid">

            <?php /* 좌측 사이드바 시작 */ ?>
            <aside class="mypage-sidebar">
                <div class="mypage-profile-card">
                    <div class="mypage-profile-topbar"></div>

                    <div class="mypage-avatar"><img src="<?php echo G5_THEME_IMG_URL; ?>/mascot_avatar.png" alt="<?php echo _t('마스코트'); ?>"></div>
                    <div class="mypage-name"><?php echo $member['mb_name']; ?><span><?php echo _t('様'); ?></span></div>
                    <div class="mypage-welcome"><?php echo $member['mb_name']; ?><?php echo _t('様、ご来店ありがとうございます。'); ?></div>
                    <?php include G5_PATH.'/skin/shop/theme_basic_new/member-tier-badge.skin.php'; ?>

                    <div class="mypage-profile-btns">
                        <a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php" class="mypage-pill-btn"><?php echo _t('情報修正'); ?></a>
                        <a href="<?php echo G5_BBS_URL; ?>/logout.php" class="mypage-pill-btn"><?php echo _t('ログアウト'); ?></a>
                    </div>

                    <div class="mypage-stat-grid">
                        <a href="<?php echo G5_BBS_URL; ?>/point.php" target="_blank" onclick="window.open(this.href, '_blank', 'width=600, height=600'); return false;" class="mypage-stat-box">
                            <i class="fa fa-diamond" aria-hidden="true"></i>
                            <span class="mypage-stat-box-label"><?php echo _t('ポイント'); ?></span>
                            <span class="mypage-stat-box-value"><?php echo number_format($member['mb_point']); ?></span>
                        </a>
                        <a href="<?php echo G5_SHOP_URL; ?>/coupon.php" target="_blank" onclick="window.open(this.href, '_blank', 'width=600, height=600'); return false;" class="mypage-stat-box">
                            <i class="fa fa-tag" aria-hidden="true"></i>
                            <span class="mypage-stat-box-label"><?php echo _t('クーポン'); ?></span>
                            <span class="mypage-stat-box-value"><?php echo number_format($cp_count); ?></span>
                        </a>
                        <a href="<?php echo G5_BBS_URL; ?>/memo.php" target="_blank" class="mypage-stat-box">
                            <i class="fa fa-envelope-o" aria-hidden="true"></i>
                            <span class="mypage-stat-box-label"><?php echo _t('メッセージ'); ?></span>
                            <span class="mypage-stat-box-value"><?php echo number_format($memo_count); ?></span>
                        </a>
                        <a href="<?php echo G5_BBS_URL; ?>/scrap.php" class="mypage-stat-box">
                            <i class="fa fa-thumb-tack" aria-hidden="true"></i>
                            <span class="mypage-stat-box-label"><?php echo _t('スクラップ'); ?></span>
                            <span class="mypage-stat-box-value"><?php echo number_format($scrap_count); ?></span>
                        </a>
                    </div>

                    <div class="mypage-myinfo">
                        <h3><?php echo _t('マイ情報'); ?></h3>
                        <dl>
                            <dt><?php echo _t('연락처'); ?></dt>
                            <dd><?php echo ($member['mb_tel'] ? $member['mb_tel'] : _t('미등록')); ?></dd>
                            <dt>E-Mail</dt>
                            <dd><?php echo ($member['mb_email'] ? $member['mb_email'] : _t('미등록')); ?></dd>
                            <dt><?php echo _t('최종접속일시'); ?></dt>
                            <dd><?php echo $member['mb_today_login']; ?></dd>
                            <dt><?php echo _t('회원가입일시'); ?></dt>
                            <dd><?php echo $member['mb_datetime']; ?></dd>
                        </dl>
                    </div>

                    <?php if ($is_admin == 'super') { ?>
                    <a href="<?php echo G5_ADMIN_URL; ?>/" class="mypage-admin-link"><i class="fa fa-cog" aria-hidden="true"></i><?php echo _t('관리자'); ?></a>
                    <?php } ?>
                    <a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=member_leave.php" onclick="return member_leave();" class="mypage-leave-link"><?php echo _t('회원탈퇴'); ?></a>
                </div>
            </aside>
            <?php /* 좌측 사이드바 끝 */ ?>

            <?php /* 우측 메인 시작 */ ?>
            <main class="mypage-main">

                <?php /* 최근 주문내역 시작 */ ?>
                <section class="mypage-panel">
                    <div class="mypage-panel-head">
                        <h2><?php echo _t('최근 주문내역'); ?></h2>
                        <a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php" class="mypage-more-btn"><?php echo _t('더보기'); ?></a>
                    </div>
                    <?php
                    // 최근 주문내역
                    define("_ORDERINQUIRY_", true);

                    $limit = " limit 0, 5 ";
                    include G5_SHOP_PATH.'/orderinquiry.sub.php';
                    ?>
                </section>
                <?php /* 최근 주문내역 끝 */ ?>

                <?php /* 최근 위시리스트 시작 */ ?>
                <section class="mypage-panel">
                    <div class="mypage-panel-head">
                        <h2><?php echo _t('최근 위시리스트'); ?></h2>
                        <a href="<?php echo G5_SHOP_URL; ?>/wishlist.php" class="mypage-more-btn"><?php echo _t('더보기'); ?></a>
                    </div>
                    <div class="mypage-wish-rows">
                        <?php
                        if($g5['is_db_trans'])
                            require $g5['locale_path'].'/include/ml/shop'.'/mypage.inc.3.php';
                        else
                            $sql = " select *
                           from {$g5['g5_shop_wish_table']} a,
                                {$g5['g5_shop_item_table']} b
                          where a.mb_id = '{$member['mb_id']}'
                            and a.it_id  = b.it_id
                          order by a.wi_id desc
                          limit 0, 5 ";
                        $result = sql_query($sql);
                        for ($i=0; $row = sql_fetch_array($result); $i++)
                        {
                            $image = get_it_image($row['it_id'], 100, 100);
                            ?>
                            <div class="mypage-wish-row">
                                <a class="mypage-wish-row-link" href="./item.php?it_id=<?php echo $row['it_id']; ?>">
                                    <div class="mypage-wish-row-img"><?php echo $image; ?></div>
                                    <div class="mypage-wish-row-info">
                                        <div class="mypage-wish-row-tit"><?php echo stripslashes(_t($row['it_name'])); ?></div>
                                        <div class="mypage-wish-row-price"><?php echo display_priceRecent($row['it_price']); ?></div>
                                        <div class="mypage-wish-row-date"><?php echo $row['wi_time']; ?></div>
                                    </div>
                                </a>
                                <a href="<?php echo G5_SHOP_URL; ?>/wishupdate.php?w=d&amp;wi_id=<?php echo $row['wi_id']; ?>" class="mypage-wish-row-del" onclick="return confirm('<?php echo _t('위시리스트에서 삭제하시겠습니까?'); ?>');" title="<?php echo _t('삭제'); ?>"><i class="fa fa-trash-o" aria-hidden="true"></i></a>
                            </div>
                            <?php
                        }

                        if ($i == 0)
                            echo '<div class="mypage-empty"><i class="fa fa-exclamation-circle" aria-hidden="true"></i>'._t('보관 내역이 없습니다.').'</div>';
                        ?>
                    </div>
                </section>
                <?php /* 최근 위시리스트 끝 */ ?>

            </main>
            <?php /* 우측 메인 끝 */ ?>

        </div>
    </div>
    <?php /* ---------- 마이페이지 끝 ---------- */ ?>
<script>
function member_leave()
{
    return confirm('<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>')
}
</script>
<!-- } 마이페이지 끝 -->

<?php
} else { /// 5.2

if (!$is_member)
    goto_url(G5_BBS_URL."/login.php?url=".urlencode(G5_SHOP_URL."/mypage.php"));

if (G5_IS_MOBILE) {
    include_once(G5_MSHOP_PATH.'/mypage.php');
    return;
}

// 테마에 mypage.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_mypage_file = G5_THEME_SHOP_PATH.'/mypage.php';
    if(is_file($theme_mypage_file)) {
        include_once($theme_mypage_file);
        return;
        unset($theme_mypage_file);
    }
}

$g5['title'] = $member['mb_name']._t('님 마이페이지');
include_once('./_head.php');

// 쿠폰
$cp_count = 0;
$sql = " select cp_id
            from {$g5['g5_shop_coupon_table']}
            where mb_id IN ( '{$member['mb_id']}', '전체회원' )
              and cp_start <= '".G5_TIME_YMD."'
              and cp_end >= '".G5_TIME_YMD."' ";
$res = sql_query($sql);

for($k=0; $cp=sql_fetch_array($res); $k++) {
    if(!is_used_coupon($member['mb_id'], $cp['cp_id']))
        $cp_count++;
}
?>

<!-- 마이페이지 시작 { -->
<div id="smb_my">

    <!-- 회원정보 개요 시작 { -->
    <section id="smb_my_ov">
        <h2><?php echo _t('회원정보 개요'); ?></h2>

        <div id="smb_my_act">
            <ul>
                <?php if ($is_admin == 'super') { ?><li><a href="<?php echo G5_ADMIN_URL; ?>/" class="btn_admin"><?php echo _t('관리자'); ?></a></li><?php } ?>
                <li><a href="<?php echo G5_BBS_URL; ?>/memo.php" target="_blank" class="win_memo btn01">11<?php echo _t('쪽지함'); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php" class="btn01"><?php echo _t('회원정보수정'); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=member_leave.php" onclick="return member_leave();" class="btn02"><?php echo _t('회원탈퇴'); ?></a></li>
            </ul>
        </div>

        <dl>
            <dt><?php echo _t('보유포인트'); ?></dt>
            <dd><a href="<?php echo G5_BBS_URL; ?>/point.php" target="_blank" class="win_point"><?php echo number_format($member['mb_point']); ?><?php echo _t('점'); ?></a></dd>
            <dt><?php echo _t('보유쿠폰'); ?></dt>
            <dd><a href="<?php echo G5_SHOP_URL; ?>/coupon.php" target="_blank" class="win_coupon"><?php echo number_format($cp_count); ?></a></dd>
            <dt><?php echo _t('연락처'); ?></dt>
            <dd><?php echo ($member['mb_tel'] ? $member['mb_tel'] : _t('미등록')); ?></dd>
            <dt>E-Mail</dt>
            <dd><?php echo ($member['mb_email'] ? $member['mb_email'] : _t('미등록')); ?></dd>
            <dt><?php echo _t('최종접속일시'); ?></dt>
            <dd><?php echo $member['mb_today_login']; ?></dd>
            <dt><?php echo _t('회원가입일시'); ?></dt>
            <dd><?php echo $member['mb_datetime']; ?></dd>
            <dt id="smb_my_ovaddt"><?php echo _t('주소'); ?></dt>
            <dd id="smb_my_ovaddd"><?php echo sprintf("(%s%s)", $member['mb_zip1'], $member['mb_zip2']).' '.print_address($member['mb_addr1'], $member['mb_addr2'], $member['mb_addr3'], $member['mb_addr_jibeon']); ?></dd>
        </dl>
    </section>
    <!-- } 회원정보 개요 끝 -->

    <!-- 최근 주문내역 시작 { -->
    <section id="smb_my_od">
        <h2><?php echo _t('최근 주문내역'); ?></h2>
        <?php
        // 최근 주문내역
        define("_ORDERINQUIRY_", true);

        $limit = " limit 0, 5 ";
        include G5_SHOP_PATH.'/orderinquiry.sub.php';
        ?>

        <div class="smb_my_more">
            <a href="./orderinquiry.php" class="btn01"><?php echo _t('주문내역 더보기'); ?></a>
        </div>
    </section>
    <!-- } 최근 주문내역 끝 -->

    <!-- 최근 위시리스트 시작 { -->
    <section id="smb_my_wish">
        <h2><?php echo _t('최근 위시리스트'); ?></h2>

        <div class="tbl_head01 tbl_wrap">
            <table>
            <thead>
            <tr>
                <th scope="col"><?php echo _t('이미지'); ?></th>
                <th scope="col"><?php echo _t('상품명'); ?></th>
                <th scope="col"><?php echo _t('보관일시'); ?></th>
            </tr>
            </thead>
            <tbody>
            <?php
            if($g5['is_db_trans']) 
                require $g5['locale_path'].'/include/ml/shop'.'/mypage.inc.4.php';
            else
                $sql = " select *
                       from {$g5['g5_shop_wish_table']} a,
                            {$g5['g5_shop_item_table']} b
                      where a.mb_id = '{$member['mb_id']}'
                        and a.it_id  = b.it_id
                      order by a.wi_id desc
                      limit 0, 3 ";
            $result = sql_query($sql);
            for ($i=0; $row = sql_fetch_array($result); $i++)
            {
                $image = get_it_image($row['it_id'], 70, 70, true);
            ?>

            <tr>
                <td class="smb_my_img"><?php echo $image; ?></td>
                <td><a href="./item.php?it_id=<?php echo $row['it_id']; ?>"><?php echo stripslashes(_t($row['it_name'])); ?></a></td>
                <td class="td_datetime"><?php echo $row['wi_time']; ?></td>
            </tr>

            <?php
            }

            if ($i == 0)
                echo '<tr><td colspan="3" class="empty_table">'._t('보관 내역이 없습니다.').'</td></tr>';
            ?>
            </tbody>
            </table>
        </div>

        <div class="smb_my_more">
            <a href="./wishlist.php" class="btn01"><?php echo _t('위시리스트 더보기'); ?></a>
        </div>
    </section>
    <!-- } 최근 위시리스트 끝 -->

</div>

<script>
function member_leave()
{
    return confirm('<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>')
}
</script>
<!-- } 마이페이지 끝 -->

<?php
} /// 5.2
?>
<?php
include_once("./_tail.php");
?>
