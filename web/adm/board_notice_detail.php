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

$sql = " select * from g5_write_notice where wr_id = '$id' ";
$wr = sql_fetch($sql);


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
        <input type="hidden" name="id" value="<?=$_GET['id']?>">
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
                        <th scope="row">위치</th>
                        <td>
							<?=$wr['address']?>
							<br>
							<?=$wr['address_detail']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">사용언어</th>
                        <td>
							<?=$wr['country']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">요일</th>
                        <td>
							<?=$wr['period']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">시간</th>
                        <td>
							<?=$wr['time_start']?>~<?=$wr['time_end']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">서비스 시간</th>
                        <td>
							<?=$wr['timer']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">예약 날짜</th>
                        <td>
							<?=$wr['date']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">진료</th>
                        <td>
							<?=$wr['kind']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">전화번호</th>
                        <td>
							<?=$wr['phone']?>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">번역사</th>
                        <td>
							<select>
								<option>번역사1</option>
								<option>번역사2</option>
							</select>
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