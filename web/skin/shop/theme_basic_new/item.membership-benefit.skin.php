<?php
if (!defined('_GNUBOARD_')) exit;
if (empty($config['cf_use_point']) || !$is_orderable) return;
$pdp_benefit_guest = empty($member['mb_id']);
$pdp_benefit_tier = $pdp_benefit_guest
    ? sql_fetch("SELECT tier_id,tier_name,point_rate FROM ".G5_TABLE_PREFIX."opamall_signup_tier_policy WHERE is_active=1 ORDER BY point_rate ASC,min_amount ASC LIMIT 1")
    : opamall_membership_current_tier($member['mb_id']);
if (empty($pdp_benefit_tier['tier_id'])) return;
$pdp_benefit_max_tier = $pdp_benefit_guest
    ? sql_fetch("SELECT tier_id,tier_name,point_rate FROM ".G5_TABLE_PREFIX."opamall_signup_tier_policy WHERE is_active=1 ORDER BY point_rate DESC,min_amount DESC LIMIT 1")
    : $pdp_benefit_tier;
$pdp_benefit_appearance = sql_fetch("SELECT color FROM ".G5_TABLE_PREFIX."opamall_signup_tier_policy WHERE tier_id=".(int)$pdp_benefit_tier['tier_id']." AND is_active=1");
$pdp_benefit_color = isset($pdp_benefit_appearance['color']) ? (string)$pdp_benefit_appearance['color'] : '';
if (!preg_match('/\A#[0-9a-fA-F]{6}\z/', $pdp_benefit_color)) $pdp_benefit_color = '#6B7280';
$pdp_benefit_brightness = (hexdec(substr($pdp_benefit_color, 1, 2))*299 + hexdec(substr($pdp_benefit_color, 3, 2))*587 + hexdec(substr($pdp_benefit_color, 5, 2))*114)/1000;
$pdp_benefit_foreground = $pdp_benefit_brightness >= 170 ? '#1f2937' : '#ffffff';
$pdp_benefit_names = array('BRONZE'=>'ブロンズ', 'SILVER'=>'シルバー', 'GOLD'=>'ゴールド', 'PLATINUM'=>'プラチナ', 'DIAMOND'=>'ダイヤモンド');
$pdp_benefit_name = (string)$pdp_benefit_tier['tier_name'];
$pdp_benefit_label = isset($pdp_benefit_names[$pdp_benefit_name]) ? $pdp_benefit_names[$pdp_benefit_name].'（'.$pdp_benefit_name.'）' : $pdp_benefit_name;
$pdp_benefit_max_name = (string)$pdp_benefit_max_tier['tier_name'];
$pdp_benefit_max_label = isset($pdp_benefit_names[$pdp_benefit_max_name]) ? $pdp_benefit_names[$pdp_benefit_max_name] : $pdp_benefit_max_name;
if ($pdp_benefit_guest) {
    $pdp_benefit_label = (isset($pdp_benefit_names[$pdp_benefit_name]) ? $pdp_benefit_names[$pdp_benefit_name] : $pdp_benefit_name).'〜'.$pdp_benefit_max_label;
    $pdp_benefit_color = '#e6eef7';
    $pdp_benefit_foreground = '#334155';
}
$pdp_benefit_rate = rtrim(rtrim(number_format((float)$pdp_benefit_tier['point_rate'], 2, '.', ''), '0'), '.');
$pdp_benefit_bps = (int)round((float)$pdp_benefit_tier['point_rate'] * 100);
$pdp_benefit_max_rate = rtrim(rtrim(number_format((float)$pdp_benefit_max_tier['point_rate'], 2, '.', ''), '0'), '.');
$pdp_benefit_max_bps = (int)round((float)$pdp_benefit_max_tier['point_rate'] * 100);
$pdp_benefit_base = (int)get_price($it);
$pdp_benefit_options = array();
$pdp_benefit_item_id = sql_real_escape_string($it['it_id']);
$pdp_benefit_result = sql_query("SELECT io_id,io_price FROM {$g5['g5_shop_item_option_table']} WHERE it_id='$pdp_benefit_item_id' AND io_type='0' AND io_use='1'");
while ($pdp_benefit_option = sql_fetch_array($pdp_benefit_result)) {
    $pdp_benefit_options[$pdp_benefit_option['io_id']] = max(0, (int)$it['it_price'] + (int)$pdp_benefit_option['io_price']);
}
$pdp_benefit_initial = intdiv(max(0, $pdp_benefit_base) * max(1, (int)$it['it_buy_min_qty']) * $pdp_benefit_bps, 10000);
$pdp_benefit_max_initial = intdiv(max(0, $pdp_benefit_base) * max(1, (int)$it['it_buy_min_qty']) * $pdp_benefit_max_bps, 10000);
add_stylesheet('<style>
.pdp-membership-benefit{margin:16px 0;padding:18px;border:1px solid #dce9f4;border-radius:16px;background:#f5faff;color:#334155;box-sizing:border-box}
.pdp-membership-benefit .pdp-member-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:13px;font-weight:600}
.pdp-membership-benefit .pdp-member-rank{display:inline-flex;padding:5px 11px;border-radius:999px;background:#6B7280;color:#fff;font-size:12px;line-height:1.5}
.pdp-membership-benefit .pdp-member-values{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:14px}
.pdp-membership-benefit .pdp-member-values>div{flex:1;min-width:115px}
.pdp-membership-benefit .pdp-member-caption{display:block;margin-bottom:4px;color:#64748b;font-size:12px;line-height:1.5}
.pdp-membership-benefit .pdp-member-value{color:#195889;font-size:14px;line-height:1.5}
.pdp-membership-benefit .pdp-member-value strong{font-size:22px;font-weight:700}
.pdp-membership-benefit .pdp-member-note{margin:12px 0 0;font-size:11px;line-height:1.7;color:#64748b;overflow-wrap:anywhere}
</style>', 5);
?>
<aside id="pdp_membership_benefit" class="pdp-membership-benefit" aria-label="あなたの会員特典">
    <div class="pdp-member-top">
        <span><?php echo $pdp_benefit_guest ? '会員ランク別ポイント還元' : 'あなたの会員ランク'; ?></span>
        <span class="pdp-member-rank" style="background-color:<?php echo $pdp_benefit_color; ?>;color:<?php echo $pdp_benefit_foreground; ?>"><?php echo htmlspecialchars($pdp_benefit_label, ENT_QUOTES, 'UTF-8'); ?></span>
    </div>
    <div class="pdp-member-values">
        <div><span class="pdp-member-caption">会員ランク還元率</span><span class="pdp-member-value"><strong><?php echo $pdp_benefit_rate; ?><?php if ($pdp_benefit_guest) echo '〜'.$pdp_benefit_max_rate; ?></strong>％</span></div>
        <div aria-live="polite" aria-atomic="true"><span class="pdp-member-caption"><?php echo $pdp_benefit_guest ? 'ブロンズ（最小）〜ダイヤモンド（最大）の目安' : '選択中の商品で獲得予定'; ?></span><span class="pdp-member-value"><strong id="pdp_member_expected_points"><?php echo number_format($pdp_benefit_initial); ?></strong><?php if ($pdp_benefit_guest) { ?>〜<strong id="pdp_member_max_points"><?php echo number_format($pdp_benefit_max_initial); ?></strong><?php } ?> ポイント</span></div>
    </div>
    <p class="pdp-member-note">※獲得予定ポイントは目安です。送料・クーポン割引分・利用ポイント分は還元対象外です。ポイントは決済・配送など所定の条件を満たした後に付与されます。</p>
    <?php if ($pdp_benefit_guest) { ?><p class="pdp-member-note">会員登録・ログインすると、ご自身の会員ランクに応じた還元率が適用されます。</p><?php } ?>
</aside>
<script>
(function(){
    var box = document.getElementById('pdp_membership_benefit');
    var form = box.closest('form');
    var target = document.getElementById('pdp_member_expected_points');
    var maxTarget = document.getElementById('pdp_member_max_points');
    var options = <?php echo json_encode((object)$pdp_benefit_options, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT); ?>;
    var basisPoints = <?php echo $pdp_benefit_bps; ?>;
    var maxBasisPoints = <?php echo $pdp_benefit_max_bps; ?>;
    var basePrice = <?php echo $pdp_benefit_base; ?>;
    function updateMemberBenefit(){
        var radio = form.querySelector('.it_opt_radio:checked');
        var total = radio && Object.prototype.hasOwnProperty.call(options, radio.value) ? options[radio.value] : 0;
        var baseInput = form.querySelector('#it_price');
        var base = baseInput ? Number(baseInput.value) : basePrice;
        form.querySelectorAll('.sit_opt_list').forEach(function(row){
            var qtyInput = row.querySelector('input[name^="ct_qty["]');
            var priceInput = row.querySelector('.io_price');
            var typeInput = row.querySelector('input[name^="io_type["]');
            var qty = qtyInput ? Number(qtyInput.value) : 0;
            var price = priceInput ? Number(priceInput.value) : 0;
            var extra = typeInput && typeInput.value === '1';
            if (!Number.isFinite(qty) || qty < 1 || !Number.isFinite(price)) return;
            if (extra) total += price * qty;
            else if (!radio && Number.isFinite(base)) total += (base + price) * qty;
        });
        target.textContent = Math.floor(Math.max(0, total) * basisPoints / 10000).toLocaleString('ja-JP');
        if (maxTarget) maxTarget.textContent = Math.floor(Math.max(0, total) * maxBasisPoints / 10000).toLocaleString('ja-JP');
    }
    form.addEventListener('change', updateMemberBenefit);
    form.addEventListener('input', updateMemberBenefit);
    form.addEventListener('click', function(event){
        if (event.target.closest('.sit_qty_plus,.sit_qty_minus,.sit_opt_del')) setTimeout(updateMemberBenefit, 0);
    });
    if (window.jQuery) jQuery(form).find('#sit_tot_price').on('price_calculate.opamallMemberBenefits', updateMemberBenefit);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateMemberBenefit);
    else updateMemberBenefit();
})();
</script>
