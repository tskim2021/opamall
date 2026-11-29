<?php // 굿빌더 ?>
<?php
$sub_menu = "350605";
include_once("./_common.php");

auth_check($auth[$sub_menu], "r");

if ($is_admin != "super")
    alert(_t("최고관리자만 접근 가능합니다."));

/// config2w_theme_config 테이블이 없을 경우 생성
if(!sql_query(" DESC {$g5['g5_config2w_theme_config_table']} ", false)) {
    sql_query(" CREATE TABLE IF NOT EXISTS `{$g5['g5_config2w_theme_config_table']}` (
  `cf_id` varchar(255) NOT NULL DEFAULT '',
  `bo_gallery_cols` int(11) NOT NULL DEFAULT '0',
  `bo_gallery_width` int(11) NOT NULL DEFAULT '0',
  `bo_gallery_height` int(11) NOT NULL DEFAULT '0',
  `bo_mobile_gallery_cols` int(11) NOT NULL DEFAULT '0',
  `bo_mobile_gallery_width` int(11) NOT NULL DEFAULT '0',
  `bo_mobile_gallery_height` int(11) NOT NULL DEFAULT '0',
  `bo_image_width` int(11) NOT NULL DEFAULT '0',
  `de_type1_list_use` tinyint(4) NOT NULL default '0',
  `de_type1_list_skin` varchar(255) NOT NULL default '',
  `de_type1_list_mod` int(11) NOT NULL default '0',
  `de_type1_list_row` int(11) NOT NULL default '0',
  `de_type1_img_width` int(11) NOT NULL default '0',
  `de_type1_img_height` int(11) NOT NULL default '0',
  `de_type2_list_use` tinyint(4) NOT NULL default '0',
  `de_type2_list_skin` varchar(255) NOT NULL default '',
  `de_type2_list_mod` int(11) NOT NULL default '0',
  `de_type2_list_row` int(11) NOT NULL default '0',
  `de_type2_img_width` int(11) NOT NULL default '0',
  `de_type2_img_height` int(11) NOT NULL default '0',
  `de_type3_list_use` tinyint(4) NOT NULL default '0',
  `de_type3_list_skin` varchar(255) NOT NULL default '',
  `de_type3_list_mod` int(11) NOT NULL default '0',
  `de_type3_list_row` int(11) NOT NULL default '0',
  `de_type3_img_width` int(11) NOT NULL default '0',
  `de_type3_img_height` int(11) NOT NULL default '0',
  `de_type4_list_use` tinyint(4) NOT NULL default '0',
  `de_type4_list_skin` varchar(255) NOT NULL default '',
  `de_type4_list_mod` int(11) NOT NULL default '0',
  `de_type4_list_row` int(11) NOT NULL default '0',
  `de_type4_img_width` int(11) NOT NULL default '0',
  `de_type4_img_height` int(11) NOT NULL default '0',
  `de_type5_list_use` tinyint(4) NOT NULL default '0',
  `de_type5_list_skin` varchar(255) NOT NULL default '',
  `de_type5_list_mod` int(11) NOT NULL default '0',
  `de_type5_list_row` int(11) NOT NULL default '0',
  `de_type5_img_width` int(11) NOT NULL default '0',
  `de_type5_img_height` int(11) NOT NULL default '0',
  `de_mobile_type1_list_use` tinyint(4) NOT NULL default '0',
  `de_mobile_type1_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_type1_list_mod` int(11) NOT NULL default '0',
  `de_mobile_type1_list_row` int(11) NOT NULL default '0',
  `de_mobile_type1_img_width` int(11) NOT NULL default '0',
  `de_mobile_type1_img_height` int(11) NOT NULL default '0',
  `de_mobile_type2_list_use` tinyint(4) NOT NULL default '0',
  `de_mobile_type2_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_type2_list_mod` int(11) NOT NULL default '0',
  `de_mobile_type2_list_row` int(11) NOT NULL default '0',
  `de_mobile_type2_img_width` int(11) NOT NULL default '0',
  `de_mobile_type2_img_height` int(11) NOT NULL default '0',
  `de_mobile_type3_list_use` tinyint(4) NOT NULL default '0',
  `de_mobile_type3_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_type3_list_mod` int(11) NOT NULL default '0',
  `de_mobile_type3_list_row` int(11) NOT NULL default '0',
  `de_mobile_type3_img_width` int(11) NOT NULL default '0',
  `de_mobile_type3_img_height` int(11) NOT NULL default '0',
  `de_mobile_type4_list_use` tinyint(4) NOT NULL default '0',
  `de_mobile_type4_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_type4_list_mod` int(11) NOT NULL default '0',
  `de_mobile_type4_list_row` int(11) NOT NULL default '0',
  `de_mobile_type4_img_width` int(11) NOT NULL default '0',
  `de_mobile_type4_img_height` int(11) NOT NULL default '0',
  `de_mobile_type5_list_use` tinyint(4) NOT NULL default '0',
  `de_mobile_type5_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_type5_list_mod` int(11) NOT NULL default '0',
  `de_mobile_type5_list_row` int(11) NOT NULL default '0',
  `de_mobile_type5_img_width` int(11) NOT NULL default '0',
  `de_mobile_type5_img_height` int(11) NOT NULL default '0',
  `de_rel_list_use` tinyint(4) NOT NULL default '0',
  `de_rel_list_skin` varchar(255) NOT NULL default '',
  `de_rel_list_mod` int(11) NOT NULL default '0',
  `de_rel_img_width` int(11) NOT NULL default '0',
  `de_rel_img_height` int(11) NOT NULL default '0',
  `de_mobile_rel_list_use` tinyint(4) NOT NULL default '0',
  `de_mobile_rel_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_rel_list_mod` int(11) NOT NULL default '0',
  `de_mobile_rel_img_width` int(11) NOT NULL default '0',
  `de_mobile_rel_img_height` int(11) NOT NULL default '0',
  `de_search_list_skin` varchar(255) NOT NULL default '',
  `de_search_list_mod` int(11) NOT NULL default '0',
  `de_search_list_row` int(11) NOT NULL default '0',
  `de_search_img_width` int(11) NOT NULL default '0',
  `de_search_img_height` int(11) NOT NULL default '0',
  `de_mobile_search_list_skin` varchar(255) NOT NULL default '',
  `de_mobile_search_list_mod` int(11) NOT NULL default '0',
  `de_mobile_search_list_row` int(11) NOT NULL default '0',
  `de_mobile_search_img_width` int(11) NOT NULL default '0',
  `de_mobile_search_img_height` int(11) NOT NULL default '0',
  `de_listtype_list_skin` varchar(255) NOT NULL DEFAULT '',
  `de_listtype_list_mod` int(11) NOT NULL DEFAULT '0',
  `de_listtype_list_row` int(11) NOT NULL DEFAULT '0',
  `de_listtype_img_width` int(11) NOT NULL DEFAULT '0',
  `de_listtype_img_height` int(11) NOT NULL DEFAULT '0',
  `de_mobile_listtype_list_skin` varchar(255) NOT NULL DEFAULT '',
  `de_mobile_listtype_list_mod` int(11) NOT NULL DEFAULT '0',
  `de_mobile_listtype_list_row` int(11) NOT NULL DEFAULT '0',
  `de_mobile_listtype_img_width` int(11) NOT NULL DEFAULT '0',
  `de_mobile_listtype_img_height` int(11) NOT NULL DEFAULT '0',
  `de_simg_width` int(11) NOT NULL default '0',
  `de_simg_height` int(11) NOT NULL default '0',
  `de_mimg_width` int(11) NOT NULL default '0',
  `de_mimg_height` int(11) NOT NULL default '0',
  `ca_skin` varchar(255) NOT NULL default '',
  `ca_img_width` int(11) NOT NULL default '0',
  `ca_img_height` int(11) NOT NULL default '0',
  `ca_list_mod` int(11) NOT NULL default '0',
  `ca_list_row` int(11) NOT NULL default '0',
  `ca_mobile_skin` varchar(255) NOT NULL default '',
  `ca_mobile_img_width` int(11) NOT NULL default '0',
  `ca_mobile_img_height` int(11) NOT NULL default '0',
  `ca_mobile_list_mod` int(11) NOT NULL default '0',
  `ca_mobile_list_row` int(11) NOT NULL default '0',
  `ca_mobile_list_best_mod` int(11) NOT NULL default '0',
  `ca_mobile_list_best_row` int(11) NOT NULL default '0',
  `ev_skin` varchar(255) NOT NULL default '',
  `ev_img_width` int(11) NOT NULL default '0',
  `ev_img_height` int(11) NOT NULL default '0',
  `ev_list_mod` int(11) NOT NULL default '0',
  `ev_list_row` int(11) NOT NULL default '0',
  `ev_mobile_skin` varchar(255) NOT NULL default '',
  `ev_mobile_img_width` int(11) NOT NULL default '0',
  `ev_mobile_img_height` int(11) NOT NULL default '0',
  `ev_mobile_list_mod` int(11) NOT NULL default '0',
  `ev_mobile_list_row` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY  (`cf_id`) ) ", false);
}

$g5['title'] = _t("템플릿 설정 정보");
include_once (G5_ADMIN_PATH."/admin.head.php");

echo '<link rel="stylesheet" href="'.G5_ADMIN_URL.'/builder/style.css">'.PHP_EOL;

$sql = " select * from $g5[config2w_board_table] where cf_id='$g5[tmpl]' ";
$res = sql_query($sql);
$config2w_board_all = array();
while($row = sql_fetch_array($res)) {
    $config2w_board_all[] = array_slice($row, 1);
}

$sql = " select * from $g5[config2w_theme_config_table] where cf_id='$g5[tmpl]' ";
$config2w_theme_config = sql_fetch($sql);
?>
<form name="fconfigform" id="fconfigform" method="post" action="./basic_tmpl_setupinfo_save.php" onsubmit="return fconfigform_submit(this);">

<div class="btn_confirm01 btn_confirm">
    <input type="submit" value="<?php echo _t('설정 화일에 저장'); ?>" class="btn_submit" accesskey="s">
    &nbsp;&nbsp; <a href="./basic_tmpl_setupfile.php"><?php echo _t('설정 화일 보기'); ?> &gt;&gt;</a>
</div>

<section class="cbox">
<div style="float:right"><?php if($g5['work_tmpl']) echo "<span class='work_templete'>"._t("작업 템플릿").": ".$g5['work_tmpl']."</span> | "; ?><?php echo _t('현재 템플릿'); ?>: <?php echo $config2w_def['cf_templete']?></div>
<h2><?php echo _t('템플릿 설정 정보'); ?></h2>
<table class="frm_tbl">
<colgroup width=150>
<colgroup width=''>
<tr class='ht2'>
    <td valign=top style="padding:10px 5px 5px 5px"><?php echo _t('템플릿 설정 DB'); ?>
    <br/><br/><br/><font color=gray> * <?php echo _t('도움말'); ?>
    <br/><br/><?php echo _t('템플릿을 개발하여 배포하는 경우에는 개발 완료시 이 템플릿 설정 정보를 "화일로 저장"해 주십시요.').' '._t('해당 템플릿의 디렉터리 안에 "local_setup.php" 라는 이름으로 저장됩니다.').' '._t('템플릿 이용자가 "템플릿 등록"을 하게 되면 이 정보가 템플릿의 설정 정보로 데이타베이스에 등록됩니다.'); ?>
    </font>
    </td>
    <td valign=top style="padding:12px 5px 5px 10px">
    <textarea style="width:100%; height:500px"><?php
    echo '$config2w = ';
    var_export(array_slice($config2w_org, 1));
    echo ';'.PHP_EOL;
    echo '$config2w_config = ';
    var_export(array_slice($config2w_config, 1));
    echo ';'.PHP_EOL;
    echo '$config2w_board_all = ';
    var_export(array_slice($config2w_board_all, 0));
    echo ';'.PHP_EOL;
    echo '$config2w_menu = ';
    var_export(array_slice($config2w_menu, 0));
    echo ';'.PHP_EOL;
    echo '$config2w_m_def = ';
    var_export(array_slice($config2w_m_def, 1));
    echo ';'.PHP_EOL;
    echo '$config2w_theme_config = ';
    var_export(array_slice($config2w_theme_config, 1));
    echo ';';
    ?></textarea>
    </td>
</tr>
</table>
</section>

<div class="btn_confirm01 btn_confirm">
    <input type="submit" value="<?php echo _t('설정 화일에 저장'); ?>" class="btn_submit" accesskey="s">
    &nbsp;&nbsp; <a href="./basic_tmpl_setupfile.php"><?php echo _t('설정 화일 보기'); ?> &gt;&gt;</a>
</div>

</form>

<script language="javascript">
function fconfigform_submit(f)
{
    f.action = "./basic_tmpl_setupinfo_save.php";
    f.submit();
}
</script>

<?php
include_once (G5_ADMIN_PATH."/admin.tail.php");
?>
