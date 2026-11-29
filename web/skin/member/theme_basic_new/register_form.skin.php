<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$member_skin_url.'/style.css">', 0);
?>

<!-- 회원정보 입력/수정 시작 { -->

<script src="<?php echo G5_JS_URL ?>/jquery.register_form.js"></script>
<?php if($config['cf_cert_use'] && ($config['cf_cert_ipin'] || $config['cf_cert_hp'])) { ?>
<script src="<?php echo G5_JS_URL ?>/certify.js?v=<?php echo G5_JS_VER; ?>"></script>
<?php } ?>

<div class="reg_wrap reg_step2">

    <div class="reg_intro">
        <h1 class="reg_title"><?php echo $w==''?_t('会員登録'):_t('情報修正'); ?></h1>
        <p class="reg_subtitle"><?php echo _t('サイトご利用のための情報を入力してください。'); ?></p>
    </div>

<form id="fregisterform" name="fregisterform" action="<?php echo $register_action_url ?>" onsubmit="return fregisterform_submit(this);" method="post" enctype="multipart/form-data" autocomplete="off">
<input type="hidden" name="w" value="<?php echo $w ?>">
<input type="hidden" name="url" value="<?php echo $urlencode ?>">
<input type="hidden" name="agree" value="<?php echo $agree ?>">
<input type="hidden" name="agree2" value="<?php echo $agree2 ?>">
<input type="hidden" name="cert_type" value="<?php echo $member['mb_certify']; ?>">
<input type="hidden" name="cert_no" value="">

<input type="hidden" name="mb_name" id="mb_name" value="">

<?php if (isset($member['mb_sex'])) {  ?><input type="hidden" name="mb_sex" value="<?php echo $member['mb_sex'] ?>"><?php }  ?>

<?php if (isset($member['mb_nick_date']) && $member['mb_nick_date'] > date("Y-m-d", G5_SERVER_TIME - ($config['cf_nick_modify'] * 86400))) { // 닉네임수정일이 지나지 않았다면  ?>
<!-- <input type="hidden" name="mb_nick_default" value="<?php echo get_text($member['mb_nick']) ?>"> -->
<!-- <input type="hidden" name="mb_nick" value="<?php echo get_text($member['mb_nick']) ?>"> -->
<?php }  ?>

 <div id="register_form" class="form_01">

    <div class="reg_card reg_section">
        <h2 class="reg_section_title"><?php echo _t('サイト利用情報入力'); ?></h2>
        <ul class="reg_field_list">
            <li class="reg_field">
                <label for="reg_mb_id" class="reg_field_label"><?php echo _t('ID'); ?><em><?php echo _t('必須'); ?></em></label>
                <div class="reg_field_row">
                    <div class="input_shell">
                        <input type="text" name="mb_id" value="<?php echo $member['mb_id'] ?>" id="reg_mb_id" <?php echo $required ?> <?php echo $readonly ?> class="frm_input reg_input <?php echo $required ?> <?php echo $readonly ?>" minlength="3" maxlength="20" placeholder="<?php echo _t('半角英小文字・数字 4〜16文字'); ?>">
                    </div>
                    <?php if (empty($readonly)) { ?>
                    <button type="button" class="reg_btn_check" id="btn_mb_id_check"><?php echo _t('重複確認'); ?></button>
                    <?php } ?>
                </div>
                <span id="msg_mb_id" class="reg_msg"></span>
            </li>
            <li class="reg_field">
                <div class="reg_name_row">
                    <div>
                        <label for="reg_mb_password" class="reg_field_label"><?php echo _t('비밀번호'); ?><em><?php echo _t('必須'); ?></em></label>
                        <div class="input_shell">
                            <input type="password" name="mb_password" id="reg_mb_password" <?php echo $required ?> class="frm_input reg_input <?php echo $required ?>" minlength="3" maxlength="20" placeholder="<?php echo _t('英字・数字・記号を組み合わせて8〜20文字'); ?>">
                        </div>
                    </div>
                    <div>
                        <label for="reg_mb_password_re" class="reg_field_label"><?php echo _t('パスワード再入力'); ?><em><?php echo _t('必須'); ?></em></label>
                        <div class="input_shell">
                            <input type="password" name="mb_password_re" id="reg_mb_password_re" <?php echo $required ?> class="frm_input reg_input <?php echo $required ?>" minlength="3" maxlength="20" placeholder="<?php echo _t('パスワードをもう一度入力してください'); ?>">
                        </div>
                    </div>
                </div>
            </li>
        </ul>
    </div>

    <div class="reg_card reg_section">
        <h2 class="reg_section_title"><?php echo _t('個人情報入力'); ?></h2>

        <ul class="reg_field_list">
            <li class="reg_field">
                <label for="reg_mb_name3" class="reg_field_label"><?php echo _t('お名前（カタカナ）'); ?><em><?php echo _t('必須'); ?></em></label>
                <div class="input_shell">
                    <input type="text" id="reg_mb_name3" name="mb_name3" value="<?php echo get_text($member['mb_name3']) ?>" <?php echo $required ?> <?php echo $readonly ?> class="frm_input reg_input <?php echo $required ?> <?php echo $readonly ?>" size="30" maxlength="50" placeholder="<?php echo _t('ヤマダ タロウ'); ?>">
                </div>
            </li>
            <?php if ($req_nick) {  ?>

<!--             <li style="display:none"> -->
<!--                 <label for="reg_mb_nick" class="sound_only"><?php echo _t('닉네임'); ?><strong><?php echo _t('필수'); ?></strong></label> -->
<!--                  -->
<!--                     <input type="hidden" name="mb_nick_default" value="<?php echo isset($member['mb_nick'])?get_text($member['mb_nick']):''; ?>"> -->
<!--                     <input type="text" name="mb_nick" value="<?php echo isset($member['mb_nick'])?get_text($member['mb_nick']):''; ?>" id="reg_mb_nick" required class="frm_input required nospace  half_input" size="10" maxlength="20" placeholder="<?php echo _t('닉네임'); ?>"> -->
<!--                     <span id="msg_mb_nick"></span> -->
<!--                     <span class="frm_info"> -->
<!--                         <?php echo _t('공백없이 한글,영문,숫자만 입력 가능 (한글2자, 영문4자 이상)'); ?><br> -->
<!--                         <?php echo _t('닉네임을 바꾸시면 앞으로'); ?> <?php echo (int)$config['cf_nick_modify'] ?><?php echo _t('일 이내에는 변경 할 수 없습니다.'); ?> -->
<!--                     </span> -->
<!--                  -->
<!--             </li> -->
            <?php }  ?>

            <?php if ($config['cf_use_tel']) {  ?>
            <li class="reg_field">
                <label for="reg_mb_tel" class="reg_field_label"><?php echo _t('電話番号'); ?><?php if ($config['cf_req_tel']) { ?><em><?php echo _t('必須'); ?></em><?php } ?></label>
                <div class="input_shell">
                    <input type="text" name="mb_tel" value="<?php echo get_text($member['mb_tel']) ?>" id="reg_mb_tel" <?php echo $config['cf_req_tel']?"required":""; ?> class="frm_input reg_input <?php echo $config['cf_req_tel']?"required":""; ?>" maxlength="20" placeholder="<?php echo _t('09012345678'); ?>">
                </div>
            </li>
            <?php }  ?>

            <li class="reg_field">
                <label for="reg_mb_email" class="reg_field_label"><?php echo _t('メールアドレス'); ?><em><?php echo _t('必須'); ?></em></label>

                <input type="hidden" name="old_email" value="<?php echo $member['mb_email'] ?>">
                <div class="reg_field_row">
                    <div class="input_shell">
                        <input type="text" name="mb_email" value="<?php echo isset($member['mb_email'])?$member['mb_email']:''; ?>" id="reg_mb_email" required class="email frm_input reg_input" size="70" maxlength="100" placeholder="example@gmail.com">
                    </div>
                    <button type="button" class="reg_btn_check" id="btn_mb_email_check"><?php echo _t('確認'); ?></button>
                </div>
                <span id="msg_mb_email" class="reg_msg"></span>
                <?php if ($config['cf_use_email_certify']) {  ?>
                <span class="reg_field_hint">
                    <?php if ($w=='') { echo _t("E-mail 로 발송된 내용을 확인한 후 인증하셔야 회원가입이 완료됩니다."); }  ?>
                    <?php if ($w=='u') { echo _t("E-mail 주소를 변경하시면 다시 인증하셔야 합니다."); }  ?>
                </span>
                <?php }  ?>
            </li>

            <?php if ($config['cf_use_homepage']) {  ?>
            <li class="reg_field">
                <label for="reg_mb_homepage" class="reg_field_label"><?php echo _t('홈페이지'); ?><?php if ($config['cf_req_homepage']){ ?><em><?php echo _t('必須'); ?></em><?php } ?></label>
                <div class="input_shell">
                    <input type="text" name="mb_homepage" value="<?php echo get_text($member['mb_homepage']) ?>" id="reg_mb_homepage" <?php echo $config['cf_req_homepage']?"required":""; ?> class="frm_input reg_input <?php echo $config['cf_req_homepage']?"required":""; ?>" size="70" maxlength="255" placeholder="<?php echo _t('홈페이지'); ?>">
                </div>
            </li>
            <?php }  ?>

            <?php if ($config['cf_use_hp'] || $config['cf_cert_hp']) {  ?>
            <li class="reg_field">
                <label for="reg_mb_hp" class="reg_field_label"><?php echo _t('휴대폰번호'); ?><?php if ($config['cf_req_hp']) { ?><em><?php echo _t('必須'); ?></em><?php } ?></label>
                <div class="input_shell">
                    <input type="text" name="mb_hp" value="<?php echo get_text($member['mb_hp']) ?>" id="reg_mb_hp" <?php echo ($config['cf_req_hp'])?"required":""; ?> class="frm_input reg_input" size="20" <?php echo ($config['cf_req_hp'])?"required":""; ?>" maxlength="20" placeholder="<?php echo _t('휴대폰번호'); ?>">
                </div>
                <?php if ($config['cf_cert_use'] && $config['cf_cert_hp']) { ?>
                <input type="hidden" name="old_mb_hp" value="<?php echo get_text($member['mb_hp']) ?>">
                <?php } ?>
            </li>
            <?php }  ?>

            <?php if ($config['cf_use_addr']) { ?>
            <li class="reg_field">
                <label for="reg_mb_zip" class="reg_field_label"><?php echo _t('우편번호'); ?><?php echo $config['cf_req_addr']?'<em>'._t('必須').'</em>':''; ?></label>
                <div class="reg_field_row">
                    <div class="input_shell">
                        <input type="text" name="mb_zip" value="<?php echo $member['mb_zip1'].$member['mb_zip2']; ?>" id="reg_mb_zip" <?php echo $config['cf_req_addr']?"required":""; ?> class="frm_input reg_input <?php echo $config['cf_req_addr']?"required":""; ?>" size="5" maxlength="6"  placeholder="<?php echo _t('우편번호'); ?>">
                    </div>
                    <button type="button" class="reg_btn_check" onclick="win_zip('fregisterform', 'mb_zip', 'mb_addr1', 'mb_addr2', 'mb_addr3', 'mb_addr_jibeon');"><?php echo _t('주소 검색'); ?></button>
                </div>
                <div class="input_shell reg_addr_row">
                    <input type="text" name="mb_addr1" value="<?php echo get_text($member['mb_addr1']) ?>" id="reg_mb_addr1" <?php echo $config['cf_req_addr']?"required":""; ?> class="frm_input reg_input frm_address <?php echo $config['cf_req_addr']?"required":""; ?>" size="50"  placeholder="<?php echo _t('기본주소'); ?>">
                    <label for="reg_mb_addr1" class="sound_only"><?php echo _t('기본주소'); ?><?php echo $config['cf_req_addr']?'<strong> '._t('필수').'</strong>':''; ?></label>
                </div>
                <div class="input_shell reg_addr_row">
                    <input type="text" name="mb_addr2" value="<?php echo get_text($member['mb_addr2']) ?>" id="reg_mb_addr2" class="frm_input reg_input frm_address" size="50"  placeholder="<?php echo _t('상세주소'); ?>">
                    <label for="reg_mb_addr2" class="sound_only"><?php echo _t('상세주소'); ?></label>
                </div>
                <div class="input_shell reg_addr_row">
                    <input type="text" name="mb_addr3" value="<?php echo get_text($member['mb_addr3']) ?>" id="reg_mb_addr3" class="frm_input reg_input frm_address" size="50" readonly="readonly"  placeholder="<?php echo _t('참고항목'); ?>">
                    <label for="reg_mb_addr3" class="sound_only"><?php echo _t('참고항목'); ?></label>
                </div>
                <input type="hidden" name="mb_addr_jibeon" value="<?php echo get_text($member['mb_addr_jibeon']); ?>">
            </li>
            <?php }  ?>
        </ul>
    </div>

    <?php if ($w == 'u') { ?>
    <div class="reg_card reg_section">
        <h2 class="reg_section_title"><?php echo _t('기타 개인설정'); ?></h2>
        <ul class="reg_field_list">

            <li class="reg_field">
                <label class="reg_check_plain" for="reg_mb_mailling">
                    <input type="checkbox" name="mb_mailling" value="1" id="reg_mb_mailling" <?php echo ($w=='' || $member['mb_mailling'])?'checked':''; ?>>
                    <span class="reg_checkbox"></span>
                    <span><?php echo _t('정보 메일을 받겠습니다.'); ?></span>
                </label>
            </li>

            <?php if ($config['cf_use_hp']) {  ?>
            <li class="reg_field">
                <label class="reg_check_plain" for="reg_mb_sms">
                    <input type="checkbox" name="mb_sms" value="1" id="reg_mb_sms" <?php echo ($w=='' || $member['mb_sms'])?'checked':''; ?>>
                    <span class="reg_checkbox"></span>
                    <span><?php echo _t('휴대폰 문자메세지를 받겠습니다.'); ?></span>
                </label>
            </li>
            <?php }  ?>

            <?php
            //회원정보 수정인 경우 소셜 계정 출력
            if( $w == 'u' && function_exists('social_member_provider_manage') ){
                social_member_provider_manage();
            }
            ?>

            <?php if ($w == "" && $config['cf_use_recommend']) {  ?>
            <li class="reg_field">
                <label for="reg_mb_recommend" class="reg_field_label"><?php echo _t('추천인아이디'); ?></label>
                <div class="input_shell">
                    <input type="text" name="mb_recommend" id="reg_mb_recommend" class="frm_input reg_input" placeholder="<?php echo _t('추천인아이디'); ?>">
                </div>
            </li>
            <?php }  ?>

        </ul>
    </div>
    <?php } else { ?>
    <input type="hidden" name="mb_mailling" value="1">
    <?php } ?>

</div>
<?php if ($w == '') { ?>
<div class="reg_card reg_section">
    <h2 class="reg_section_title"><?php echo _t('자동등록방지'); ?></h2>
    <?php echo captcha_html(); ?>
</div>
<label class="reg_check_row reg_final_agree" for="reg_final_agree">
    <input type="checkbox" id="reg_final_agree" <?php echo ($agree && $agree2) ? 'checked' : ''; ?>>
    <span class="reg_checkbox"></span>
    <span class="reg_check_label"><?php echo _t('利用規約及び個人情報処理方針に同意の上、会員登録します'); ?><em><?php echo _t('必須'); ?></em></span>
</label>
<?php } ?>
<div class="reg_btn_row">
    <a href="<?php echo G5_URL ?>" class="reg_btn reg_btn_cancel"><?php echo _t('취소') ;?></a>
    <input type="submit" value="<?php echo $w==''?_t('회원가입'):_t('정보수정'); ?>" id="btn_submit" class="reg_btn reg_btn_submit" accesskey="s">
</div>
</form>

</div>

    <script>
    $(function() {
        // mb_name(hidden)가 fregisterform_submit를 통하지 않고도(wrest.js의 onsubmit 체이닝 이슈 등) 항상 채워져 있도록 실시간 동기화
        function syncMbName() {
            $("#mb_name").val($.trim($("#reg_mb_name3").val()));
        }
        $("#reg_mb_name3").on("input change keyup", syncMbName);
        syncMbName();

        $("#reg_zip_find").css("display", "inline-block");

        // 최종 동의 체크박스와 agree/agree2 히든필드 동기화
        $("#reg_final_agree").on("change", function() {
            var v = $(this).prop("checked") ? "1" : "0";
            $("input[name=agree]").val(v);
            $("input[name=agree2]").val(v);
        }).trigger("change");

        // ID 중복확인
        $("#btn_mb_id_check").click(function() {
            var msg = reg_mb_id_check();
            var $m = $("#msg_mb_id");
            if (msg.replace(/^\s+|\s+$/g, "")) {
                $m.text(msg).removeClass("ok").addClass("err");
            } else {
                $m.text("<?php echo _t('使用可能なIDです。'); ?>").removeClass("err").addClass("ok");
            }
        });

        // E-mail 확인
        $("#btn_mb_email_check").click(function() {
            var msg = reg_mb_email_check();
            var $m = $("#msg_mb_email");
            if (msg.replace(/^\s+|\s+$/g, "")) {
                $m.text(msg).removeClass("ok").addClass("err");
            } else {
                $m.text("<?php echo _t('使用可能なメールアドレスです。'); ?>").removeClass("err").addClass("ok");
            }
        });

        <?php if($config['cf_cert_use'] && $config['cf_cert_ipin']) { ?>
        // 아이핀인증
        $("#win_ipin_cert").click(function() {
            if(!cert_confirm())
                return false;

            var url = "<?php echo G5_OKNAME_URL; ?>/ipin1.php";
            certify_win_open('kcb-ipin', url);
            return;
        });

        <?php } ?>
        <?php if($config['cf_cert_use'] && $config['cf_cert_hp']) { ?>
        // 휴대폰인증
        $("#win_hp_cert").click(function() {
            if(!cert_confirm())
                return false;

            <?php
            switch($config['cf_cert_hp']) {
                case 'kcb':
                    $cert_url = G5_OKNAME_URL.'/hpcert1.php';
                    $cert_type = 'kcb-hp';
                    break;
                case 'kcp':
                    $cert_url = G5_KCPCERT_URL.'/kcpcert_form.php';
                    $cert_type = 'kcp-hp';
                    break;
                case 'lg':
                    $cert_url = G5_LGXPAY_URL.'/AuthOnlyReq.php';
                    $cert_type = 'lg-hp';
                    break;
                default:
                    echo 'alert("'._t('기본환경설정에서 휴대폰 본인확인 설정을 해주십시오').'");';
                    echo 'return false;';
                    break;
            }
            ?>

            certify_win_open("<?php echo $cert_type; ?>", "<?php echo $cert_url; ?>");
            return;
        });
        <?php } ?>
    });

    // submit 최종 폼체크
    function fregisterform_submit(f)
    {

		var mb_name = $("#reg_mb_name3").val();
		$("#mb_name").val(mb_name);

		//alert($("#mb_name").val());
		//return false;

        // 이용약관 및 개인정보처리방침 동의 검사
        if (f.w.value == "" && !$("#reg_final_agree").prop("checked")) {
            alert("<?php echo _t('利用規約及び個人情報処理方針に同意していただく必要があります。'); ?>");
            $("#reg_final_agree").focus();
            return false;
        }

        // 회원아이디 검사
        if (f.w.value == "") {
            var msg = reg_mb_id_check();
            if (msg.replace(/^\s+|\s+$/g, "")) {
                alert(msg);
                f.mb_id.select();
                return false;
            }else{

			}
        }

        if (f.w.value == "") {
            if (f.mb_password.value.length < 3) {
                alert("<?php echo _t('비밀번호를 3글자 이상 입력하십시오.'); ?>");
                f.mb_password.focus();
                return false;
            }
        }

        if (f.mb_password.value != f.mb_password_re.value) {
            alert("<?php echo _t('비밀번호가 같지 않습니다.'); ?>");
            f.mb_password_re.focus();
            return false;
        }

        if (f.mb_password.value.length > 0) {
            if (f.mb_password_re.value.length < 3) {
                alert("<?php echo _t('비밀번호를 3글자 이상 입력하십시오.'); ?>");
                f.mb_password_re.focus();
                return false;
            }
        }

        // 이름 검사
        if (f.w.value=="") {

            if (f.mb_name3.value.length < 1) {
                alert("<?php echo _t('이름을 입력하십시오.'); ?>");
                f.mb_name3.focus();
                return false;
            }
        }

        <?php if($w == '' && $config['cf_cert_use'] && $config['cf_cert_req']) { ?>
        // 본인확인 체크
        if(f.cert_no.value=="") {
            alert("<?php echo _t('회원가입을 위해서는 본인확인을 해주셔야 합니다.'); ?>");
            return false;
        }
        <?php } ?>

        // 닉네임 검사
//        if ((f.w.value == "") || (f.w.value == "u" && f.mb_nick.defaultValue != f.mb_nick.value)) {
//            var msg = reg_mb_nick_check();
//            if (msg.replace(/^\s+|\s+$/g, "")) {
//                alert(msg);
//                f.reg_mb_nick.select();
//                return false;
//            }
//        }

        // E-mail 검사
        if ((f.w.value == "") || (f.w.value == "u" && f.mb_email.defaultValue != f.mb_email.value)) {
            var msg = reg_mb_email_check();
            if (msg.replace(/^\s+|\s+$/g, "")) {
                alert(msg);
                f.reg_mb_email.select();
                return false;
            }
        }

        <?php if (($config['cf_use_hp'] || $config['cf_cert_hp']) && $config['cf_req_hp']) {  ?>
        // 휴대폰번호 체크
        var msg = reg_mb_hp_check();
        if (msg.replace(/^\s+|\s+$/g, "")) {
            alert(msg);
            f.reg_mb_hp.select();
            return false;
        }
        <?php } ?>

        if (typeof f.mb_icon != "undefined") {
            if (f.mb_icon.value) {
                if (!f.mb_icon.value.toLowerCase().match(/.(gif|jpe?g|png)$/i)) {
                    alert("<?php echo _t('회원아이콘이 이미지 파일이 아닙니다.'); ?>");
                    f.mb_icon.focus();
                    return false;
                }
            }
        }

        if (typeof f.mb_img != "undefined") {
            if (f.mb_img.value) {
                if (!f.mb_img.value.toLowerCase().match(/.(gif|jpe?g|png)$/i)) {
                    alert("<?php echo _t('회원이미지가 이미지 파일이 아닙니다.'); ?>");
                    f.mb_img.focus();
                    return false;
                }
            }
        }

        if (typeof(f.mb_recommend) != "undefined" && f.mb_recommend.value) {
            if (f.mb_id.value == f.mb_recommend.value) {
                alert("<?php echo _t('본인을 추천할 수 없습니다.'); ?>");
                f.mb_recommend.focus();
                return false;
            }

            var msg = reg_mb_recommend_check();
            if (msg.replace(/^\s+|\s+$/g, "")) {
                alert(msg);
                f.mb_recommend.select();
                return false;
            }
        }

        <?php if ($w == '') echo chk_captcha_js(); ?>

        document.getElementById("btn_submit").disabled = "disabled";

        return true;
    }
    </script>

<!-- } 회원정보 입력/수정 끝 -->
