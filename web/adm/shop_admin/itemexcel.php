<?php
$sub_menu = '400300';
include_once('./_common.php');

auth_check($auth[$sub_menu], "w");

$g5['title'] = _t('엑셀파일로 상품 일괄 등록');
include_once(G5_PATH.'/head.sub.php');
?>

<div class="new_win">
    <h1><?php echo $g5['title']; ?></h1>

    <div class="local_desc01 local_desc">
        <p>
            <?php echo _t('엑셀파일을 이용하여 상품을 일괄등록할 수 있습니다.'); ?><br>
            <?php echo _t('형식은 상품일괄등록용 엑셀파일을 다운로드하여 상품 정보를 입력하시면 됩니다.'); ?><br>
            <?php echo _t('수정 완료 후 엑셀파일을 업로드하시면 상품이 일괄등록됩니다.'); ?><br>
            <?php echo _t('엑셀파일을 저장하실 때는 Excel 97 - 2003 통합문서 (*.xls) 로 저장하셔야 합니다.'); ?>
        </p>

        <p>
            <a href="<?php echo G5_URL; ?>/<?php echo G5_LIB_DIR; ?>/Excel/itemexcel.xls"><?php echo _t('상품일괄등록용 엑셀파일 다운로드'); ?></a>
        </p>
    </div>

    <form name="fitemexcel" method="post" action="./itemexcelupdate.php" enctype="MULTIPART/FORM-DATA" autocomplete="off">

    <div id="excelfile_upload">
        <label for="excelfile"><?php echo _t('파일선택'); ?></label>
        <input type="file" name="excelfile" id="excelfile">
    </div>

    <div class="win_btn btn_confirm">
        <input type="submit" value="<?php echo _t('상품 엑셀파일 등록'); ?>" class="btn_submit btn">
        <button type="button" onclick="window.close();" class="btn_close btn"><?php echo _t('닫기'); ?></button>
    </div>

    </form>

</div>

<?php
include_once(G5_PATH.'/tail.sub.php');
?>
