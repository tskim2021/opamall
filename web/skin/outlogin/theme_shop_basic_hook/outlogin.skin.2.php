<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$outlogin_skin_url.'/style.css">', 0);
?>


<button class="btn_member_mn">
	<span class="profile_img"><?php echo get_member_profile_img($member['mb_id'], 30, 30); ?></span>
    <span class="profile_name"><?php echo $nick ?></span><?php echo _t('님'); ?>
    <i class="fa fa-angle-down" aria-hidden="true"></i>
</button>

<!-- 로그인 후 아웃로그인 시작 { -->
<section id="ol_after" class="ol member_mn">
    <h2><?php echo _t('회원정보'); ?></h2>
    <ul id="ol_after_private">
    	<li><a href="<?php echo G5_BBS_URL ?>/member_confirm.php?url=register_form.php" ><?php echo _t('정보수정'); ?></a></li>
        <li><a href="<?php echo G5_BBS_URL ?>/point.php" target="_blank" class="win_point"><?php echo _t('포인트'); ?><strong><?php echo $point ?></strong></a></li>
        <li><a href="<?php echo G5_SHOP_URL ?>/coupon.php" target="_blank" class="win_coupon"><?php echo _t('쿠폰'); ?><strong><?php echo number_format(get_shop_member_coupon_count($member['mb_id'], true)); ?></strong></a></li>
        <li><a href="<?php echo G5_BBS_URL ?>/memo.php" target="_blank" class="win_memo"><span class="sound_only"><?php echo _t('안 읽은'); ?></span><?php echo _t('쪽지'); ?><strong><?php echo $memo_not_read ?></strong></a></li>
        <li><a href="<?php echo G5_SHOP_URL; ?>/mypage.php"><?php echo _t('마이페이지'); ?></a></li>
        <li>
            <?php if ($is_admin == 'super' || $is_auth) {  ?>
            <a href="<?php echo G5_ADMIN_URL ?>"><?php echo _t('관리자'); ?></a>
            <?php }  ?>
        </li>
        <li>
            <?php if ($is_admin == 'super' || $is_auth) {  ?>
            <a href="<?php echo G5_ADMIN_URL ?>/builder/basic_tmpl_config_form.php"><?php echo _t('빌더관리'); ?></a>
            <?php }  ?>
        </li>
    </ul>
    <footer id="ol_after_ft">
        <a href="<?php echo G5_BBS_URL ?>/logout.php" id="ol_after_logout"><?php echo _t('로그아웃'); ?></a>
    </footer>
</section>

<script>
// 탈퇴의 경우 아래 코드를 연동하시면 됩니다.
function member_leave()
{
    if (confirm("<?php echo _t('정말 회원에서 탈퇴 하시겠습니까?'); ?>"))
        location.href = "<?php echo G5_BBS_URL ?>/member_confirm.php?url=member_leave.php";
}
</script>
<!-- } 로그인 후 아웃로그인 끝 -->
