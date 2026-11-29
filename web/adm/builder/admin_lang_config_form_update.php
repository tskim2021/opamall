<?php
$sub_menu = "350207";
include_once('./_common.php');

check_demo();

auth_check($auth[$sub_menu], 'w');

if ($is_admin != 'super')
    alert(_t('최고관리자만 접근 가능합니다.'));

check_token();

$row = sql_fetch(" select count(*) as cnt from {$g5['config2w_def_table']} ");

if($row['cnt'])
    $sql = " update {$g5['config2w_def_table']} set adm_lang='$adm_lang' ";
else
    $sql = " insert into {$g5['config2w_def_table']} set adm_lang='$adm_lang' ";

///echo $sql."<br/>";
sql_query($sql);

//sql_query(" OPTIMIZE TABLE `$g5[config2w_def_table]` ");

goto_url('./admin_lang_config_form.php', false);
?>
