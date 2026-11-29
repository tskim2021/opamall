<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$member_skin_url.'/style.css">', 0);
?>

<!-- 회원가입약관 동의 시작 { -->
<div class="reg_wrap reg_step1">

    <div class="reg_intro">
        <h1 class="reg_title"><?php echo _t('会員登録'); ?></h1>
        <p class="reg_subtitle"><?php echo _t('利用規約とプライバシーポリシーへの同意が必要です。'); ?></p>
    </div>

    <?php
    // 소셜로그인 사용시 소셜로그인 버튼
    @include_once(get_social_skin_path().'/social_register.skin.php');
    ?>

    <form  name="fregister" id="fregister" action="<?php echo $register_action_url ?>" onsubmit="return fregister_submit(this);" method="POST" autocomplete="off">

    <div class="reg_card">

        <label class="reg_check_row reg_agree_all" for="chk_all">
            <input type="checkbox" name="chk_all"  value="1"  id="chk_all">
            <span class="reg_checkbox"></span>
            <span class="reg_check_label"><?php echo _t('全体同意'); ?></span>
        </label>

        <div class="reg_terms_list">
            <section id="fregister_term" class="reg_term_box">
                <div class="reg_term_head">
                    <label class="reg_check_row" for="agree11">
                        <input type="checkbox" name="agree" value="1" id="agree11">
                        <span class="reg_checkbox"></span>
                        <span class="reg_check_label"><?php echo _t('利用規約に同意します'); ?><em><?php echo _t('必須'); ?></em></span>
                    </label>
                </div>
                <textarea readonly class="reg_term_text"><?php echo get_text($config['cf_stipulation']) ?></textarea>
            </section>

            <section id="fregister_private" class="reg_term_box">
                <div class="reg_term_head">
                    <label class="reg_check_row" for="agree21">
                        <input type="checkbox" name="agree2" value="1" id="agree21">
                        <span class="reg_checkbox"></span>
                        <span class="reg_check_label"><?php echo _t('個人情報処理方針に同意します'); ?><em><?php echo _t('必須'); ?></em></span>
                    </label>
                </div>
                <textarea readonly class="reg_term_text"><?php echo get_text($config['cf_privacy']) ?></textarea>
            </section>
        </div>

        <div class="reg_btn_row">
            <a href="<?php echo G5_URL ?>" class="reg_btn reg_btn_cancel"><?php echo _t('キャンセル'); ?></a>
            <input type="submit" class="reg_btn reg_btn_submit" value="<?php echo _t('同意して次へ'); ?>">
        </div>

    </div>

    </form>

    <script>
    function fregister_submit(f)
    {
        if (!f.agree.checked) {
            alert("<?php echo _t('회원가입약관의 내용에 동의하셔야 회원가입 하실 수 있습니다.'); ?>");
            f.agree.focus();
            return false;
        }

        if (!f.agree2.checked) {
            alert("<?php echo _t('개인정보처리방침안내의 내용에 동의하셔야 회원가입 하실 수 있습니다.'); ?>");
            f.agree2.focus();
            return false;
        }

        return true;
    }

    jQuery(function($){
        // 모두선택
        $("input[name=chk_all]").click(function() {
            if ($(this).prop('checked')) {
                $("input[name^=agree]").prop('checked', true);
            } else {
                $("input[name^=agree]").prop("checked", false);
            }
        });
    });

    </script>
</div>
<!-- } 회원가입 약관 동의 끝 -->
