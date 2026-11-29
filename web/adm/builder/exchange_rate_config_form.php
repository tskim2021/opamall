<?php
$sub_menu = "350206";
include_once('./_common.php');

auth_check($auth[$sub_menu], 'r');

$token = get_token();

if ($is_admin != 'super')
    alert(_t('최고관리자만 접근 가능합니다.'));

$g5['title'] = _t('환율 설정');
include_once (G5_ADMIN_PATH.'/admin.head.php');

$frm_submit = '<div class="btn_confirm01 btn_confirm">
    <input type="submit" value="'._t('확인').'" class="btn_submit" accesskey="s">
    <a href="'.G5_URL.'/">'._t('메인으로').'</a>
</div>';
?>

<form name="fconfigform" id="fconfigform" method="post" onsubmit="return fconfigform_submit(this);">
<input type="hidden" name="token" value="<?php echo $token ?>" id="token">
<input type="hidden" name="<?php echo $g5['def_currency']; ?>" value="1">

<section id="anc_cf_basic">
    <h2 class="h2_frm"><?php echo _t('환율 설정'); ?></h2>
    <?php echo $pg_anchor ?>

    <div class="tbl_frm01 tbl_wrap">
        <table>
        <caption><?php echo _t('환율 설정'); ?></caption>
        <colgroup>
            <col class="grid_4">
            <col>
            <col class="grid_4">
            <col>
        </colgroup>
        <tbody>
        <?php if((defined('G5_USE_MULTI_LANG') and G5_USE_MULTI_LANG) && !(defined('G5_USE_MULTI_LANG_SINGLE') and G5_USE_MULTI_LANG_SINGLE)) { ?>
        <tr>
            <th scope="row" valign="top"><label for="support_currency"><?php echo _t('기본 통화'); ?> <?php echo $g5['def_currency']; ?> <?php echo _t('를 위한 환율'); ?><strong class="sound_only"><?php echo _t('필수'); ?></strong></label></th>
            <td colspan="3">
            <div style="width:100%">
            <?php $count = 0; ?>
            <?php for($i = 0; $i < count($g5['currency_list_all']); $i++) { $currency = $g5['currency_list_all'][$i]; if(0 && $currency == $g5['def_currency']) continue; if(!in_array($currency, $g5['currency_list'])) continue; $count++; ?>
            <?php if($g5['adm_lang'] == 'en_US') { ?>
            <div style="width:200px;height:30px;clear:both;float:left">
            <?php } else { ?>
            <div style="width:300px;height:30px;clear:both;float:left">
            <?php } ?>
            <?php echo '<b>'.$currency.'</b> ('.$g5['currency_name_list'][$currency].')'; ?> <?php if($g5['adm_lang'] != 'en_US') echo ' ('.$g5['currency_name_list_en'][$currency].')' ?>
            </div>
            <input style="float:left" type=text name="<?php echo $currency?>" value="<?php echo $g5['exchange_rate_list'][$currency]; ?>">
            <?php if($count % 5 == 0) echo '<div style="width:200px;height:15px;clear:both;float:left"></div>'.PHP_EOL; ?>
            <?php } ?>
            </div>
            </td>
        </tr>
        <?php } ?>
        </tbody>
        </table>
    </div>
</section>

<?php echo $frm_submit; ?>

</form>

<script>
$(function(){
    <?php
    if(!$config['cf_cert_use'])
        echo '$(".cf_cert_service").addClass("cf_cert_hide");';
    ?>
    $("#cf_cert_use").change(function(){
        switch($(this).val()) {
            case "0":
                $(".cf_cert_service").addClass("cf_cert_hide");
                break;
            default:
                $(".cf_cert_service").removeClass("cf_cert_hide");
                break;
        }
    });
});

function fconfigform_submit(f)
{
    f.action = "./exchange_rate_config_form_update.php";
    return true;
}
</script>

<?php
// 본인확인 모듈 실행권한 체크
if($config['cf_cert_use']) {
    // kcb일 때
    if($config['cf_cert_ipin'] == 'kcb' || $config['cf_cert_hp'] == 'kcb') {
        // 실행모듈
        if(strtoupper(substr(PHP_OS, 0, 3)) !== 'WIN') {
            if(PHP_INT_MAX == 2147483647) // 32-bit
                $exe = G5_OKNAME_PATH.'/bin/okname';
            else
                $exe = G5_OKNAME_PATH.'/bin/okname_x64';
        } else {
            if(PHP_INT_MAX == 2147483647) // 32-bit
                $exe = G5_OKNAME_PATH.'/bin/okname.exe';
            else
                $exe = G5_OKNAME_PATH.'/bin/oknamex64.exe';
        }

        echo module_exec_check($exe, 'okname');
    }

    // kcp일 때
    if($config['cf_cert_hp'] == 'kcp') {
        if(PHP_INT_MAX == 2147483647) // 32-bit
            $exe = G5_KCPCERT_PATH . '/bin/ct_cli';
        else
            $exe = G5_KCPCERT_PATH . '/bin/ct_cli_x64';

        echo module_exec_check($exe, 'ct_cli');
    }

    // LG의 경우 log 디렉토리 체크
    if($config['cf_cert_hp'] == 'lg') {
        $log_path = G5_LGXPAY_PATH.'/lgdacom/log';

        if(!is_dir($log_path)) {
            echo '<script>'.PHP_EOL;
            echo 'alert("'.str_replace(G5_PATH.'/', '', G5_LGXPAY_PATH).'/lgdacom '._t('폴더 안에 log 폴더를 생성하신 후 쓰기권한을 부여해 주십시오.').'\n> mkdir log\n> chmod 707 log");'.PHP_EOL;
            echo '</script>'.PHP_EOL;
        } else {
            if(!is_writable($log_path)) {
                echo '<script>'.PHP_EOL;
                echo 'alert("'.str_replace(G5_PATH.'/', '',$log_path).' '._t('폴더에 쓰기권한을 부여해 주십시오.').'\n> chmod 707 log");'.PHP_EOL;
                echo '</script>'.PHP_EOL;
            }
        }
    }
}

include_once (G5_ADMIN_PATH.'/admin.tail.php');
?>
