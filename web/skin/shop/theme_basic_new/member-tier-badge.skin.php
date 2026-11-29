<?php
if (!defined('_GNUBOARD_')) exit;
if (empty($member['mb_id'])) return;
include_once G5_LIB_PATH.'/opamall.membership-points.lib.php';
$mypage_member_tier = opamall_membership_current_tier($member['mb_id']);
if (empty($mypage_member_tier['tier_id'])) return;
$mypage_tier_appearance = sql_fetch("SELECT color FROM ".G5_TABLE_PREFIX."opamall_signup_tier_policy WHERE tier_id=".(int)$mypage_member_tier['tier_id']." AND is_active=1");
$mypage_tier_color = isset($mypage_tier_appearance['color']) ? (string)$mypage_tier_appearance['color'] : '';
if (!preg_match('/\A#[0-9a-fA-F]{6}\z/', $mypage_tier_color)) $mypage_tier_color = '#6B7280';
$mypage_tier_brightness = (hexdec(substr($mypage_tier_color, 1, 2))*299 + hexdec(substr($mypage_tier_color, 3, 2))*587 + hexdec(substr($mypage_tier_color, 5, 2))*114)/1000;
$mypage_tier_foreground = $mypage_tier_brightness >= 170 ? '#1f2937' : '#ffffff';
$mypage_tier_names = array('BRONZE'=>'ブロンズ', 'SILVER'=>'シルバー', 'GOLD'=>'ゴールド', 'PLATINUM'=>'プラチナ', 'DIAMOND'=>'ダイヤモンド');
$mypage_tier_name = (string)$mypage_member_tier['tier_name'];
$mypage_tier_label = isset($mypage_tier_names[$mypage_tier_name]) ? $mypage_tier_names[$mypage_tier_name].'（'.$mypage_tier_name.'）' : $mypage_tier_name;
add_stylesheet('<style>
.mypage-member-tier{margin:8px 0 0;text-align:center}
.mypage-member-tier .mypage-member-tier-badge{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;max-width:100%;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:600;line-height:1.5;white-space:normal;overflow-wrap:anywhere}
</style>', 5);
?>
<div class="mypage-member-tier" aria-label="現在の会員ランク">
    <span class="mypage-member-tier-badge" style="background-color:<?php echo $mypage_tier_color; ?>;color:<?php echo $mypage_tier_foreground; ?>"><?php echo htmlspecialchars($mypage_tier_label, ENT_QUOTES, 'UTF-8'); ?></span>
</div>
