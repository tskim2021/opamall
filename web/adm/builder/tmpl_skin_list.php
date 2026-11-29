<?php // 굿빌더 ?>
<?php
$sub_menu = "350913";
include_once("./_common.php");

auth_check($auth[$sub_menu], "r");

if ($is_admin != "super")
    alert(_t("최고관리자만 접근 가능합니다."));

$g5['title'] = _t("템플릿 스킨 정보");
include_once (G5_ADMIN_PATH."/admin.head.php");

echo '<link rel="stylesheet" href="'.G5_ADMIN_URL.'/builder/style.css">'.PHP_EOL;
?>
<form name="fconfigform" id="fconfigform" method="post" action="./tmpl_skin_save.php" onsubmit="return fconfigform_submit(this);">

<div class="btn_confirm01 btn_confirm">
    <a href="./tmpl_skin_info.php">&lt;&lt; <?php echo _t('스킨 목록'); ?></a>
</div>

<section class="cbox">
<div style="float:right"><?php if($g5['work_tmpl']) echo "<span class='work_templete'>"._t("작업 템플릿").": ".$g5['work_tmpl']."</span> | "; ?><?php echo _t('현재 템플릿'); ?>: <?php echo $config2w_def['cf_templete']?></div>
<h2><?php echo _t('템플릿 스킨 정보'); ?></h2>
<table class="frm_tbl">
<colgroup width=150>
<colgroup width=''>
<tr class='ht2'>
    <td valign=top style="padding:10px 5px 5px 5px"><?php echo _t('템플릿 스킨 정보'); ?>
    <br/><br/><br/><font color=gray> * <?php echo _t('도움말'); ?>
    <br/><br/><?php echo _t('템플릿 스킨 화일 "local_skin.php"에 적혀 있는 스킨들을 템플릿 안에 복사하려면 "스킨 복사" 버튼을 눌러 주십시요.'); ?>
    </font>
    </td>
    <td valign=top style="padding:12px 5px 5px 10px">
    <textarea style="width:100%; height:500px" readonly><?php
    $src = $g5['tmpl_path'].'/skin';
    $skin_root = 'tmpl/'.$g5['tmpl'].'/skin';
    $dir_prev = '';
    if (is_dir($src)) {
        $skin = $skin_root;
        ///echo $skin."\n";
        $dir1_list = scandir($src);
        foreach ($dir1_list as $dir1) {
            if ($dir1 != "." && $dir1 != "..") {
                if($dir1 != $dir_prev) echo "\n";
                $skin = $skin_root.'/'.$dir1;
                ///echo $skin."\n";
                $dir2_list = scandir($src.'/'.$dir1);
                foreach ($dir2_list as $dir2)
                {
                    if ($dir2 != "." && $dir2 != "..") {
                        $skin = $skin_root.'/'.$dir1.'/'.$dir2;
                        echo $skin."\n";
                    }
                }
                $dir_prev = $dir1;
            }
        }
    }

    $src = $g5['tmpl_path'].'/mobile/skin';
    $skin_root = 'tmpl/'.$g5['tmpl'].'/mobile/skin';
    $dir_prev = '';
    if (is_dir($src)) {
        $skin = $skin_root;
        ///echo $skin."\n";
        $dir1_list = scandir($src);
        foreach ($dir1_list as $dir1) {
            if ($dir1 != "." && $dir1 != "..") {
                if($dir1 != $dir_prev) echo "\n";
                $skin = $skin_root.'/'.$dir1;
                ///echo $skin."\n";
                $dir2_list = scandir($src.'/'.$dir1);
                foreach ($dir2_list as $dir2)
                {
                    if ($dir2 != "." && $dir2 != "..") {
                        $skin = $skin_root.'/'.$dir1.'/'.$dir2;
                        echo $skin."\n";
                    }
                }
                $dir_prev = $dir1;
            }
        }
    }
    ?></textarea>
    </td>
</tr>
</table>
</section>

<div class="btn_confirm01 btn_confirm">
    <a href="./tmpl_skin_info.php">&lt;&lt; <?php echo _t('스킨 목록'); ?></a>
</div>

</form>

<script language="javascript">
function fconfigform_submit(f)
{
    f.action = "./tmpl_skin_save.php";
    f.submit();
}
</script>

<?php
include_once (G5_ADMIN_PATH."/admin.tail.php");
?>
