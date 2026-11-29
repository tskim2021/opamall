<?php // 굿빌더 ?>
<?php
$sub_menu = "350705";
include_once("./_common.php");

auth_check($auth[$sub_menu], "r");

if ($is_admin != "super")
    alert(_t("최고관리자만 접근 가능합니다."));

$g5['title'] = _t("모바일 템플릿 설정 정보");
include_once (G5_ADMIN_PATH."/admin.head.php");

echo '<link rel="stylesheet" href="'.G5_ADMIN_URL.'/builder/style.css">'.PHP_EOL;
?>
<form name="fconfigform" id="fconfigform" method="post" action="./basic_tmpl_setupfile_save.php" onsubmit="return fconfigform_submit(this);">

<div class="btn_confirm01 btn_confirm">
    <input type="submit" value="<?php echo _t('설정 DB에 저장'); ?>" class="btn_submit" accesskey="s">
    <a href="./basic_tmpl_setupinfo.php"><?php echo _t('설정 DB 보기'); ?> &gt;&gt;</a>
</div>

<section class="cbox">
<div style="float:right"><?php if($g5['mobile_work_tmpl']) echo "<span class='work_templete'>"._t("작업 템플릿").": ".$g5['mobile_work_tmpl']."</span> | "; ?><?php echo _t('현재 템플릿'); ?>: <?php echo $config2w_m_def['cf_mobile_templete']?></div>
<h2><?php echo _t('템플릿 설정 정보'); ?></h2>
<table class="frm_tbl">
<colgroup width=150>
<colgroup width=''>
<tr class='ht2'>
    <td valign=top style="padding:10px 5px 5px 5px"><?php echo _t('템플릿 설정 화일'); ?>
    <br/><br/><br/><font color=gray> * <?php echo _t('도움말'); ?>
    <br/><br/><?php echo _t('템플릿 설정 화일 "local_setup.php"를 수정한 후 템플릿 DB 설정 정보를 업데이트하려면 "설정 DB에 저장" 버튼을 눌러 주십시요.'); ?>
    </td>
    <td valign=top style="padding:12px 5px 5px 10px">
    <textarea style="width:100%; height:500px" readonly><?php
    $local_file = "$g5[mobile_tmpl_path]/local_setup.php";
    echo file_get_contents($local_file);
    ?></textarea>
    </td>
</tr>
</table>
</section>

<div class="btn_confirm01 btn_confirm">
    <input type="submit" value="<?php echo _t('설정 DB에 저장'); ?>" class="btn_submit" accesskey="s">
    <a href="./basic_tmpl_setupinfo.php"><?php echo _t('설정 DB 보기'); ?> &gt;&gt;</a>
</div>

</form>

<script language="javascript">
function fconfigform_submit(f)
{
    f.action = "./basic_tmpl_setupfile_save.php";
    f.submit();
}
</script>

<?php
include_once (G5_ADMIN_PATH."/admin.tail.php");
?>
