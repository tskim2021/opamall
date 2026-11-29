<?php
$sub_menu = '700100';
include_once('./_common.php');
include_once(G5_EDITOR_LIB);
include_once(G5_LIB_PATH.'/get_data.lib.php');

$w = $_GET['w'];
$wr_id = '';

if($w == 'u'){
    $sub_title = " 수정";
    $wr_id = $_GET['wr_id'];
} else {
    $sub_title = " 작성";
}

$g5['title'] = "비자정보 ".$sub_title;

if ($w == "u")
{
    $sql = " select * from g5_write_notice where wr_id = '$wr_id' ";
    $wr = sql_fetch($sql);
}

include_once (G5_ADMIN_PATH.'/admin.head.php');
?>
<style>
    .va_pl30 th {
        padding-left: 30px;
    }
</style>
    <link rel="stylesheet" href="//code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>

    <form name="ipo_column_form" action="./board_notice_form_update.php" onsubmit="return frmcontentform_check(this);" method="post" enctype="MULTIPART/FORM-DATA" >
        <input type="hidden" name="w" value="<?php echo $w; ?>">
		<input type="hidden" name="wr_1" value="<?php echo $wr['wr_1']; ?>">
        <input type="hidden" name="wr_id" value="<?=$_GET['wr_id']?>">
        <input type="hidden" name="token" value="">

        <div class="tbl_frm01 tbl_wrap va_pl30">
            <table>
                <caption><?php echo $g5['title']; ?> 목록</caption>
                <colgroup>
                    <col class="grid_4">
                    <col>
                </colgroup>
                <tbody>
                    <tr>
                        <th scope="row">카테고리</th>
                        <td>
                            <?php
                            $board = get_board_db("notice", true);
                            $board_category = explode("|",$board['bo_category_list']);

                            for($i=0; $i<count($board_category); $i++){
                                ?>
                                <label style="margin-right: 20px"> <input type="radio" name="ca_name" value="<?=$board_category[$i]?>" style="margin-right: 5px" <?php echo $wr['ca_name'] == $board_category[$i] || ($w != 'u' && $i==0) ? 'checked' : '' ?>><?=$board_category[$i]?></label>
                                <?php
                            }
                            ?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">새창여부</th>
                        <td>
                            <input type="checkbox" value="1" name="wr_1" id="wr_1" <?php echo $wr['wr_1'] ? 'checked' : ''?>> <label for="wr_1"><span style="color: #5b747e; margin-left:5px ">※체크시 새창으로 열립니다.</span></label>
                        </td>
                    </tr>

					<tr>
                        <th scope="row">링크</th>
                        <td>
                            <input type="text" name="wr_2" id="wr_2" value="<?php echo $wr['wr_2'];?>" class="frm_input " size="90"> 
							<label for="wr_2"><span style="color: #5b747e; margin-left:5px ">※체크시 새창으로 열립니다.</span></label>
                        </td>
                    </tr>


                    <tr>
                        <th scope="row"><label for="wr_subject">제목</label></th>
                        <td><input type="text" name="wr_subject" value="<?php echo htmlspecialchars2($wr['wr_subject']); ?>" id="wr_subject" required class="frm_input required" size="90"></td>
                    </tr>

					<tr>
                        <th scope="row"><label for="wr_3">부제목</label></th>
                        <td><input type="text" name="wr_3" value="<?php echo htmlspecialchars2($wr['wr_3']); ?>" id="wr_3" required class="frm_input required" size="90"></td>
                    </tr>


                    <tr>
                        <th scope="row">내용</th>
                        <td><?php echo editor_html('wr_content', get_text(html_purifier($wr['wr_content']), 0)); ?></td>
                    </tr>
                    <?php
                    $file_sql = "select * from g5_board_file where wr_id = '{$wr['wr_id']}' order by bf_no";
                    $file_result = sql_query($file_sql);

                    $file = [];

                    for($i=0; $file_row = sql_fetch_array($file_result); $i++){
                        $file[$i] = $file_row['bf_source'];
						$fileA[$i] = $file_row['bf_file'];
                    }

                    ?>
                    <tr>
                        <th scope="row">파일첨부 1</th>
                        <td>
                            <input type="file" name="bf_file[]" id="bf_file_1" class="frm_file ">
                            <?php
                            if($file[0]){
                            ?>
                            <label for="bf_file_1"><?=$file[0]?>&nbsp;&nbsp;&nbsp;&nbsp;<input type="checkbox" name="bf_file_del[]" >삭제</label>
                            <?php } ?>

							<img src='/data/file/notice/<?=$fileA[0]?>' style="width:200px;height:160px">
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">파일첨부 2</th>
                        <td>
                            <input type="file" name="bf_file[]" id="bf_file_2" class="frm_file ">
                            <?php
                            if($file[1]){
                            ?>
                            <label for="bf_file_2"><?=$file[1]?>&nbsp;&nbsp;&nbsp;&nbsp;<input type="checkbox" name="bf_file_del[]" >삭제</label>
                            <?php } ?>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="btn_fixed_top" style="display: flex; justify-content: center; ">
            <a href="./board_notice.php" class="new_va_btn2" style="margin-right: 15px">목록</a>
            <input type="submit" value="확인" class="btn btn_submit" accesskey="s">
        </div>

    </form>

    <script>

        function frmcontentform_check(f)
        {
            <?php echo get_editor_js("wr_content"); ?>
            <?php echo chk_editor_js("wr_content"); ?>
            return true;
        }
    </script>

<?php
include_once (G5_ADMIN_PATH.'/admin.tail.php');