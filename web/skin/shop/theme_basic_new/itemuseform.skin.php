<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_SKIN_URL.'/style.css">', 0);
?>

<!-- 사용후기 쓰기 시작 { -->
<div id="sit_use_write" class="new_win">
    <h1 id="win_title"><?php echo _t('사용후기 쓰기'); ?></h1>

    <p style="padding:12px 16px;margin:12px 0;background:#f5f3ff;border-radius:8px;font-size:13px;line-height:1.7">購入済みの注文1件につき、商品ごとの初回レビューに200ポイント（200円相当）を自動付与します。編集や再投稿による重複付与はありません。</p>
<form name="fitemuse" method="post" action="./itemuseformupdate.php" onsubmit="return fitemuse_submit(this);" autocomplete="off">
    <input type="hidden" name="w" value="<?php echo $w; ?>">
    <input type="hidden" name="it_id" value="<?php echo $it_id; ?>">
    <input type="hidden" name="is_id" value="<?php echo $is_id; ?>">

    <div class="new_win_con form_01">

        <ul>
            <li>
                <strong  class="sound_only"><?php echo _t('내용'); ?></strong>
                <?php echo $editor_html; ?>
            </li>
            <li>
                <span class="sound_only"><?php echo _t('평점'); ?></span>
                <ul id="sit_use_write_star">
                    <li>
                        <input type="radio" name="is_score" value="5" id="is_score5" <?php echo ($is_score==5)?'checked="checked"':''; ?>>
                        <label for="is_score5"><?php echo _t('매우만족'); ?></label>
                        <img src="<?php echo G5_URL; ?>/shop/img/s_star5.png" alt="<?php echo _t('매우만족'); ?>">
                    </li>
                    <li>
                        <input type="radio" name="is_score" value="4" id="is_score4" <?php echo ($is_score==4)?'checked="checked"':''; ?>>
                        <label for="is_score4"><?php echo _t('만족'); ?></label>
                        <img src="<?php echo G5_URL; ?>/shop/img/s_star4.png" alt="<?php echo _t('만족'); ?>">
                    </li>
                    <li>
                        <input type="radio" name="is_score" value="3" id="is_score3" <?php echo ($is_score==3)?'checked="checked"':''; ?>>
                        <label for="is_score3"><?php echo _t('보통'); ?></label>
                        <img src="<?php echo G5_URL; ?>/shop/img/s_star3.png" alt="<?php echo _t('보통'); ?>">
                    </li>
                    <li>
                        <input type="radio" name="is_score" value="2" id="is_score2" <?php echo ($is_score==2)?'checked="checked"':''; ?>>
                        <label for="is_score2"><?php echo _t('불만'); ?></label>
                        <img src="<?php echo G5_URL; ?>/shop/img/s_star2.png" alt="<?php echo _t('불만'); ?>">
                    </li>
                    <li>
                        <input type="radio" name="is_score" value="1" id="is_score1" <?php echo ($is_score==1)?'checked="checked"':''; ?>>
                        <label for="is_score1"><?php echo _t('매우불만'); ?></label>
                        <img src="<?php echo G5_URL; ?>/shop/img/s_star1.png" alt="<?php echo _t('매우불만'); ?>">
                    </li>
                </ul>
            </li>
        </ul>

        <div class="win_btn">
            <input type="submit" value="<?php echo _t('작성완료'); ?>" class="btn_submit">
            <button type="button" onclick="self.close();" class="btn_close"><?php echo _t('닫기'); ?></button>
        </div>
    </div>

    </form>
</div>

<script type="text/javascript">
function fitemuse_submit(f)
{
    <?php echo $editor_js; ?>

    return true;
}
</script>
<!-- } 사용후기 쓰기 끝 -->
