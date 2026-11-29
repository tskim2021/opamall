<?php
if (!defined('_GNUBOARD_')) exit;
include_once(G5_LIB_PATH.'/opamall.qa-order.lib.php');
$qa_order_owner = ($w === 'u' && !empty($write['mb_id'])) ? $write['mb_id'] : $member['mb_id'];
$qa_order_options = opamall_qa_member_orders($qa_order_owner);
$qa_selected_order = isset($write['qa_order_id']) ? (string)$write['qa_order_id'] : '';
?>
<li class="qa_order_selection">
    <label for="qa_order_id" class="qa_field_label">お問い合わせ対象</label>
    <select name="qa_order_id" id="qa_order_id" class="frm_input full_input" aria-describedby="qa_order_help" style="width:100%;max-width:100%;height:auto;min-height:44px;padding:10px 12px;box-sizing:border-box">
        <option value="">一般のお問い合わせ（注文を選択しない）</option>
        <?php foreach ($qa_order_options as $qa_order) {
            $qa_order_label = substr($qa_order['od_time'], 0, 10).' ／ 注文番号 '.$qa_order['od_id'];
            if (!empty($qa_order['product_name'])) {
                $qa_order_label .= ' ／ '.mb_strimwidth(strip_tags($qa_order['product_name']), 0, 70, '…', 'UTF-8');
            }
        ?>
        <option value="<?php echo htmlspecialchars((string)$qa_order['od_id'], ENT_QUOTES, 'UTF-8'); ?>"<?php echo $qa_selected_order === (string)$qa_order['od_id'] ? ' selected' : ''; ?>><?php echo htmlspecialchars($qa_order_label, ENT_QUOTES, 'UTF-8'); ?></option>
        <?php } ?>
    </select>
    <p id="qa_order_help" style="font-size:12px;color:#667085;line-height:1.6;margin:8px 0 0">注文については該当するご注文を選択してください。それ以外は「一般のお問い合わせ」を選択してください。<?php if (!$qa_order_options) { ?> 現在、選択できるご注文はありません。<?php } ?></p>
</li>
