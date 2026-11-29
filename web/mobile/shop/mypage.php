<?php
include_once('./_common.php');

if(defined('G5_USE_HOOK_CODE') && G5_USE_HOOK_CODE) { /// hook code

// 테마에 mypage.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_mypage_file = G5_THEME_MSHOP_PATH.'/mypage.php';
    if(is_file($theme_mypage_file)) {
        include_once($theme_mypage_file);
        return;
        unset($theme_mypage_file);
    }
}

$g5['title'] = _t('마이페이지');
include_once(G5_MSHOP_PATH.'/_head.php');

// 쿠폰
$cp_count = get_shop_member_coupon_count($member['mb_id'], true);
?>

<div id="smb_my">

    <section id="smb_my_ov">
        <h2><?php echo _t('회원정보 개요'); ?></h2>
        <div class="my_name">
            <?php echo get_member_profile_img($member['mb_id']); ?> <strong><?php echo $member['mb_id'] ? $member['mb_name'] : _t('비회원'); ?></strong><?php echo _t('님'); ?>
            <?php include G5_PATH.'/skin/shop/theme_basic_new/member-tier-badge.skin.php'; ?>
            <ul class="smb_my_act">
                <?php if ($is_admin == 'super') { ?><li><a href="<?php echo G5_ADMIN_URL; ?>/" class="btn_admin"><?php echo _t('관리자'); ?></a></li><?php } ?>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php" class="btn01"><?php echo _t('정보수정'); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=member_leave.php" onclick="return member_leave();" class="btn01"><?php echo _t('회원탈퇴'); ?></a></li>
            </ul>
        </div>
        <ul class="my_pocou">
            <li  class="my_cou">
                <?php echo _t('보유쿠폰'); ?>
                <a href="<?php echo G5_SHOP_URL; ?>/coupon.php" target="_blank" class="win_coupon"><?php echo number_format($cp_count); ?></a>
            </li>
            <li class="my_point">
                <?php echo _t('보유포인트'); ?>
                <a href="<?php echo G5_BBS_URL; ?>/point.php" target="_blank" class="win_point"><?php echo number_format($member['mb_point']); ?><?php echo _t('점'); ?></a>
            </li>
        </ul>
        <div class="my_info">
            <div class="my_info_wr">
                <strong><?php echo _t('연락처'); ?></strong>
                <span><?php echo ($member['mb_tel'] ? $member['mb_tel'] : _t('미등록')); ?></span>
            </div>
            <div class="my_info_wr">
                <strong><?php echo _t('E-Mail'); ?></strong>
                <span><?php echo ($member['mb_email'] ? $member['mb_email'] : _t('미등록')); ?></span>
            </div>
            <div class="my_info_wr">
                <strong><?php echo _t('최종접속일시'); ?></strong>
                <span><?php echo $member['mb_today_login']; ?></span>
             </div>
            <div class="my_info_wr">
            <strong><?php echo _t('회원가입일시'); ?></strong>
                <span><?php echo $member['mb_datetime']; ?></span>
            </div>
            <div class="my_info_wr ov_addr">
                <strong><?php echo _t('주소'); ?></strong>
                <span><?php echo sprintf("(%s%s)", $member['mb_zip1'], $member['mb_zip2']).' '.print_address($member['mb_addr1'], $member['mb_addr2'], $member['mb_addr3'], $member['mb_addr_jibeon']); ?></span>
            </div>
        </div>
        <div class="my_ov_btn"><button type="button" class="btn_op_area"><i class="fa fa-caret-down" aria-hidden="true"></i><span class="sound_only"><?php echo _t('상세정보 보기'); ?></span></button></div>

    </section>

    <script>
    
        $(".btn_op_area").on("click", function() {
            $(".my_info").toggle();
            $(".fa-caret-down").toggleClass("fa-caret-up")
        });

    </script>

    <section id="smb_my_od">
        <h2><a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php"><?php echo _t('최근 주문내역'); ?></a></h2>
        <?php
        // 최근 주문내역
        define("_ORDERINQUIRY_", true);

        $limit = " limit 0, 5 ";
        include G5_MSHOP_PATH.'/orderinquiry.sub.php';
        ?>
        <a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php" class="btn_more"><?php echo _t('더보기'); ?></a>
    </section>

    <section id="smb_my_wish" class="wishlist">
        <h2><a href="<?php echo G5_SHOP_URL; ?>/wishlist.php"><?php echo _t('최근 위시리스트'); ?></a></h2>

        <ul>
            <?php
            if($g5['is_db_trans']) 
                require $g5['locale_path'].'/include/ml/mobile/shop'.'/mypage.inc.1.php';
            else
                $sql = " select *
                       from {$g5['g5_shop_wish_table']} a,
                            {$g5['g5_shop_item_table']} b
                      where a.mb_id = '{$member['mb_id']}'
                        and a.it_id  = b.it_id
                      order by a.wi_id desc
                      limit 0, 6 ";
            $result = sql_query($sql);
            for ($i=0; $row = sql_fetch_array($result); $i++)
            {
                $image_w = 250;
                $image_h = 250;
                $image = get_it_image($row['it_id'], $image_w, $image_h, true);
                $list_left_pad = $image_w + 10;
            ?>

            <li>
                <div class="wish_img"><?php echo $image; ?></div>
                <div class="wish_info">
                    <a href="<?php echo get_shop_item($row['it_id'], true); ?>" class="info_link"><?php echo stripslashes(_t($row['it_name'])); ?></a>
                     <span class="info_date"><?php echo substr($row['wi_time'], 2, 8); ?></span>
                </div>
            </li>

            <?php
            }

            if ($i == 0)
                echo '<li class="empty_list">'._t('보관 내역이 없습니다.').'</li>';
            ?>
        </ul>
         <a href="<?php echo G5_SHOP_URL; ?>/wishlist.php" class="btn_more"><?php echo _t('더보기'); ?></a>
    </section>

</div>

<script>
function member_leave()
{
    return confirm('<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>')
}
</script>

<?php
} else if(defined('G5_USE_NEW_CODE') && G5_USE_NEW_CODE) { /// new code

// 테마에 mypage.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_mypage_file = G5_THEME_MSHOP_PATH.'/mypage.php';
    if(is_file($theme_mypage_file)) {
        include_once($theme_mypage_file);
        return;
        unset($theme_mypage_file);
    }
}

$g5['title'] = _t('마이페이지');
include_once(G5_MSHOP_PATH.'/_head.php');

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

<div id="smb_my">

    <section id="smb_my_ov">
        <h2><?php echo _t('회원정보 개요'); ?></h2>
        <div class="my_name">
            <img src="<?php echo G5_THEME_IMG_URL ;?>/no_profile.gif" alt="<?php echo _t('프로필이미지'); ?>" width="20"> <strong><?php echo $member['mb_id'] ? $member['mb_name'] : _t('비회원'); ?></strong><?php echo _t('님'); ?>
            <?php include G5_PATH.'/skin/shop/theme_basic_new/member-tier-badge.skin.php'; ?>
            <ul class="smb_my_act">
                <?php if ($is_admin == 'super') { ?><li><a href="<?php echo G5_ADMIN_URL; ?>/" class="btn_admin"><?php echo _t('관리자'); ?></a></li><?php } ?>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=register_form.php" class="btn01"><?php echo _t('정보수정'); ?></a></li>
                <li><a href="<?php echo G5_BBS_URL; ?>/member_confirm.php?url=member_leave.php" onclick="return member_leave();" class="btn01"><?php echo _t('회원탈퇴'); ?></a></li>
            </ul>
        </div>
        <ul class="my_pocou">
            <li  class="my_cou"><?php echo _t('보유쿠폰'); ?><a href="<?php echo G5_SHOP_URL; ?>/coupon.php" target="_blank" class="win_coupon"><?php echo number_format($cp_count); ?></a></li>
            <li class="my_point"><?php echo _t('보유포인트'); ?>
            <a href="<?php echo G5_BBS_URL; ?>/point.php" target="_blank" class="win_point"><?php echo number_format($member['mb_point']); ?><?php echo _t('점'); ?></a></li>

        </ul>
        <div class="my_info">
            <div class="my_info_wr">
                <strong><?php echo _t('연락처'); ?></strong>
                <span><?php echo ($member['mb_tel'] ? $member['mb_tel'] : _t('미등록')); ?></span>
            </div>
            <div class="my_info_wr">
                <strong><?php echo _t('E-Mail'); ?></strong>
                <span><?php echo ($member['mb_email'] ? $member['mb_email'] : _t('미등록')); ?></span>
            </div>
            <div class="my_info_wr">
                <strong><?php echo _t('최종접속일시'); ?></strong>
                <span><?php echo $member['mb_today_login']; ?></span>
             </div>
            <div class="my_info_wr">
            <strong><?php echo _t('회원가입일시'); ?></strong>
                <span><?php echo $member['mb_datetime']; ?></span>
            </div>
            <div class="my_info_wr ov_addr">
                <strong><?php echo _t('주소'); ?></strong>
                <span><?php echo sprintf("(%s%s)", $member['mb_zip1'], $member['mb_zip2']).' '.print_address($member['mb_addr1'], $member['mb_addr2'], $member['mb_addr3'], $member['mb_addr_jibeon']); ?></span>
            </div>
        </div>
        <div class="my_ov_btn"><button type="button" class="btn_op_area"><i class="fa fa-caret-down" aria-hidden="true"></i><span class="sound_only"><?php echo _t('상세정보 보기'); ?></span></button></div>

    </section>

    <script>
    
        $(".btn_op_area").on("click", function() {
            $(".my_info").toggle();
            $(".fa-caret-down").toggleClass("fa-caret-up")
        });

    </script>

    <section id="smb_my_od">
        <h2><a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php"><?php echo _t('최근 주문내역'); ?></a></h2>
        <?php
        // 최근 주문내역
        define("_ORDERINQUIRY_", true);

        $limit = " limit 0, 5 ";
        include G5_MSHOP_PATH.'/orderinquiry.sub.php';
        ?>
        <a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php" class="btn_more"><?php echo _t('더보기'); ?></a>
    </section>

    <section id="smb_my_wish" class="wishlist">
        <h2><a href="<?php echo G5_SHOP_URL; ?>/wishlist.php"><?php echo _t('최근 위시리스트'); ?></a></h2>

        <ul>
            <?php
            if($g5['is_db_trans']) 
                require $g5['locale_path'].'/include/ml/mobile/shop'.'/mypage.inc.2.php';
            else
                $sql = " select *
                       from {$g5['g5_shop_wish_table']} a,
                            {$g5['g5_shop_item_table']} b
                      where a.mb_id = '{$member['mb_id']}'
                        and a.it_id  = b.it_id
                      order by a.wi_id desc
                      limit 0, 6 ";
            $result = sql_query($sql);
            for ($i=0; $row = sql_fetch_array($result); $i++)
            {
                $image_w = 250;
                $image_h = 250;
                $image = get_it_image($row['it_id'], $image_w, $image_h, true);
                $list_left_pad = $image_w + 10;
            ?>

            <li>
                <div class="wish_img"><?php echo $image; ?></div>
                <div class="wish_info">
                    <a href="./item.php?it_id=<?php echo $row['it_id']; ?>" class="info_link"><?php echo stripslashes(_t($row['it_name'])); ?></a>
                     <span class="info_date"><?php echo substr($row['wi_time'], 2, 8); ?></span>
                </div>
            </li>

            <?php
            }

            if ($i == 0)
                echo '<li class="empty_list">'._t('보관 내역이 없습니다.').'</li>';
            ?>
        </ul>
         <a href="<?php echo G5_SHOP_URL; ?>/wishlist.php" class="btn_more"><?php echo _t('더보기'); ?></a>
    </section>

</div>

<script>
function member_leave()
{
    return confirm('<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>')
}
</script>

<?php
} else { /// 5.2

// 테마에 mypage.php 있으면 include
if(defined('G5_THEME_SHOP_PATH')) {
    $theme_mypage_file = G5_THEME_MSHOP_PATH.'/mypage.php';
    if(is_file($theme_mypage_file)) {
        include_once($theme_mypage_file);
        return;
        unset($theme_mypage_file);
    }
}

$g5['title'] = _t('마이페이지');
include_once(G5_MSHOP_PATH.'/_head.php');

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

<div id="smb_my">

    <section id="smb_my_ov">
        <h2><?php echo _t('회원정보 개요'); ?></h2>
        <ul>
            <li  class="my_cou"><?php echo _t('보유쿠폰'); ?><a href="<?php echo G5_SHOP_URL; ?>/coupon.php" target="_blank" class="win_coupon"><?php echo number_format($cp_count); ?></a></li>
            <li class="my_point"><?php echo _t('보유포인트'); ?>
            <a href="<?php echo G5_BBS_URL; ?>/point.php" target="_blank" class="win_point"><?php echo number_format($member['mb_point']); ?><?php echo _t('점'); ?></a></li>

        </ul>
        <dl>
            <dt><?php echo _t('연락처'); ?></dt>
            <dd><?php echo ($member['mb_tel'] ? $member['mb_tel'] : _t('미등록')); ?></dd>
            <dt><?php echo _t('E-Mail'); ?></dt>
            <dd><?php echo ($member['mb_email'] ? $member['mb_email'] : _t('미등록')); ?></dd>
            <dt><?php echo _t('최종접속일시'); ?></dt>
            <dd><?php echo $member['mb_today_login']; ?></dd>
            <dt><?php echo _t('회원가입일시'); ?></dt>
            <dd><?php echo $member['mb_datetime']; ?></dd>
            <dt class="ov_addr"><?php echo _t('주소'); ?></dt>
            <dd class="ov_addr"><?php echo sprintf("(%s%s)", $member['mb_zip1'], $member['mb_zip2']).' '.print_address($member['mb_addr1'], $member['mb_addr2'], $member['mb_addr3'], $member['mb_addr_jibeon']); ?></dd>
        </dl>
    </section>

    <section id="smb_my_od">
        <h2><a href="<?php echo G5_SHOP_URL; ?>/orderinquiry.php"><?php echo _t('최근 주문내역'); ?></a></h2>
        <?php
        // 최근 주문내역
        define("_ORDERINQUIRY_", true);

        $limit = " limit 0, 5 ";
        include G5_MSHOP_PATH.'/orderinquiry.sub.php';
        ?>
    </section>

    <section id="smb_my_wish">
        <h2><a href="<?php echo G5_SHOP_URL; ?>/wishlist.php"><?php echo _t('최근 위시리스트'); ?></a></h2>

        <ul>
            <?php
            if($g5['is_db_trans']) 
                require $g5['locale_path'].'/include/ml/mobile/shop'.'/mypage.inc.3.php';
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
                $image_w = 50;
                $image_h = 50;
                $image = get_it_image($row['it_id'], $image_w, $image_h, true);
                $list_left_pad = $image_w + 10;
            ?>

            <li style="padding-left:<?php echo $list_left_pad + 10; ?>px">
                <div class="wish_img"><?php echo $image; ?></div>
                <div class="wish_info">
                    <a href="./item.php?it_id=<?php echo $row['it_id']; ?>" class="info_link"><?php echo stripslashes(_t($row['it_name'])); ?></a>
                    <span class="info_date"><?php echo substr($row['wi_time'], 2, 8); ?></span>
                </div>
            </li>

            <?php
            }

            if ($i == 0)
                echo '<li class="empty_list">'._t('보관 내역이 없습니다.').'</list>';
            ?>
        </ul>
    </section>

</div>

<script>
function member_leave()
{
    return confirm('<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>')
}
</script>

<?php
} /// 5.2
?>
<?php
include_once(G5_MSHOP_PATH.'/_tail.php');
?>
