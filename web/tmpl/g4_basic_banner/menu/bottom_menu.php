<?php // 굿빌더 ?>
<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가
?>
<!-- bottom menu -->
<table width=100% border=0 cellspacing=0 cellpadding=0 height=25><tr><td id=bottomLink>
   <a href="<?php echo $g5[url]?>/etc/agree.php"><?php echo _t('서비스이용약관'); ?></a> |
   <a href="<?php echo $g5[url]?>/etc/priv.php"><?php echo _t('개인정보취급방침'); ?></a> |
   <a href="<?php echo $g5[bbs_url]?>/board.php?bo_table=callcenter"><?php echo _t('고객센타'); ?></a>
</td></tr></table>
<!-- end of bottom menu -->

<!-- site info -->
<table width=100% border=0 cellspacing=0 cellpadding=0><tr><td id=bottom valign=top>
   <div id="siteInfo">
   <center><?php echo $config['cf_title']?>, <?php echo $config2w['cf_site_addr']?><br>
   <?php echo $config2w['cf_copyright']?></center>
   </div>
</td></tr></table>
<!-- end of site info -->
