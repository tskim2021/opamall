<?php
$sub_menu = "700100";
include_once('./_common.php');

$sql_common = " from g5_write_notice ";
$sql_search = " where (1) ";
$select_type=$_GET['select_type'];

if($select_type=='매칭중'){
  $sql_search.= " AND status='매칭중' ";
}else if($select_type=='예약취소'){
  $sql_search.= " AND status='취소' ";
}else if($select_type=='매칭완료'){
  $sql_search.= " AND match_date <> '' ";
}

if($select_type)

if ($stx) {
    $sql_search .= " and ( ";
    //$sql_search .= " (wr_1 like '%{$stx}%' or wr_subject like '%{$stx}%' or wr_content like '%{$stx}%' ) ";
	$sql_search .= " ( address_detail like '%{$stx}%') or ( phone like '%{$stx}%') or ( kind like '%{$stx}%')  ";
    $sql_search .= " ) ";
}

if (!$sst) {
    $sst = "wr_id "; 
    $sod = "desc"; 
}

$sql_order = " order by {$sst} {$sod} ";

$count_sql = " select count(*) as cnt {$sql_common} {$sql_search} {$sql_order} ";
$count_row = sql_fetch($count_sql);
$total_count = $count_row['cnt'];


$rows = 100;//$config['cf_page_rows'];
$total_page  = ceil($total_count / $rows);  // 전체 페이지 계산
if ($page < 1) $page = 1; // 페이지가 없으면 첫 페이지 (1 페이지)
$from_record = ($page - 1) * $rows; // 시작 열을 구함

$g5['title'] = '공지사항관리';
include_once('./admin.head.php');

$sql = " select * {$sql_common} {$sql_search} {$sql_order} limit {$from_record}, {$rows} ";
//echo $sql;

$result = sql_query($sql);

$colspan = 11;
$listall = '<a href="'.$_SERVER['SCRIPT_NAME'].'" class="ov_listall">전체목록</a>';

?>
<style>
    .admin_custom_btn {
        padding: 10px;
        border: 1px solid #ccc;
        background: #f0f0f0;
        text-decoration: none;
        cursor: pointer;
    }

    .notice_content {
        background: #e3e3e3; padding: 10px 0;
        display: none;
    }
</style>
<!--     <div class="local_ov01 local_ov" style="margin: 0 0 10px 0">
        <?php echo $listall ?>
    		<a href="?stx=국내비자" class="ov_listall">국내비자</a>
    		<a href="?stx=외국인 초청" class="ov_listall">외국인 초청</a>
    		<a href="?stx=기간연장" class="ov_listall">기간연장</a>
    		<a href="?stx=각종 신고" class="ov_listall">각종 신고</a>
    		<a href="?stx=출입국 범죄" class="ov_listall">출입국 범죄</a>
    		<a href="?stx=그밖에 업무" class="ov_listall">그밖에 업무</a>
    </div> -->

	<div class="top_add_wrap" style="margin: 30px 0 10px;float:right">
		<!-- <a href="#" id="setOrder">정렬 적용</a> -->
    <form method="get">
      <select name="select_type" onchange="this.form.submit()">>
        <option value="" <? if($select_type=='') echo "selected"; ?>>전체</option>
        <option value="매칭중" <? if($select_type=='매칭중') echo "selected"; ?>>매칭중</option>
        <option value="예약취소" <? if($select_type=='예약취소') echo "selected"; ?>>예약취소</option>
        <option value="매칭완료" <? if($select_type=='매칭완료') echo "selected"; ?>>매칭완료</option>
      </select>
    </form>
	</div>

    <form id="fsearch" name="fsearch" class="local_sch01 local_sch" method="get">
        <label for="stx" class="sound_only">검색어<strong class="sound_only"> 필수</strong></label>
        <input type="text" name="stx" value="<?php echo $stx ?>" id="stx" required class="required frm_input">
        <input type="submit" class="btn_submit" value="검색">
    </form>

	<script src="https://cdnjs.cloudflare.com/ajax/libs/TableDnD/0.9.1/jquery.tablednd.js"></script>

    <form name="fcolumn_list" class="member_list_custom" id="fcolumn_list" action="./board_notice_delete.php" onsubmit="return company_list_submit(this);" method="post">
        <input type="hidden" name="sst" value="<?php echo $sst ?>">
        <input type="hidden" name="sod" value="<?php echo $sod ?>">
        <input type="hidden" name="stx" value="<?php echo $stx ?>">
        <input type="hidden" name="page" value="<?php echo $page ?>">
        <input type="hidden" name="token" value="">

        <div class="tbl_head01 tbl_wrap">
            <table id="table_1">
                <caption><?php echo $g5['title']; ?> 목록</caption>
                <thead>
                <tr>
                    <th scope="col" id="mb_list_chk" style="width: 80px">
                        <input type="checkbox" name="chkall" value="1" id="chkall" onclick="check_all(this.form)">
                    </th>
                    <th scope="col" style="width: 40px">번호</th>
					<th scope="col" style="width: 260px">제목</th>
                    <th scope="col" style="width: 100px">조회수</th>
                    <th scope="col" style="width: 100px">작성자</th>
                    <th scope="col" style="width: 100px">등록일</th>
                    <th scope="col" style="width: 100px">관리</th>
                </tr>
                </thead>
                <tbody>
                <?php
                for ($i=0; $row=sql_fetch_array($result); $i++) {?>
				<tr id="<?php echo $row['id'];?>" class="tr1">
					<td class="td_chk">
						<input type="checkbox" name="chk[]" value="<?php echo $row['id'] ?>" id="chk_<?php echo $i ?>">
					</td>
					<td>
						<?=$row['wr_id']?>
					</td>
					<td>
						<!-- <a href="./board_notice_detail.php?wr_id=<?=$row['wr_id']?>">								 -->
						<?=$row['wr_subject']?>
						<!-- </a> -->
					</td>							
					<td>
						<input type="text" id="wr_hit<?=$row['wr_id']?>" name="wr_hit<?=$row['wr_id']?>" value="<?=$row['wr_hit']?>" style="padding:5px 5px;font-size:14px;font-weiht:bold;">
					</td>							
					<td>
						<?=$row['mb_id']?>
					</td>
					<td>
						<input type="text" id="wr_datetime<?=$row['wr_id']?>" name="wr_datetime<?=$row['wr_id']?>" value="<?=$row['wr_datetime']?>" style="padding:5px 5px;font-size:14px;font-weiht:bold;" >
					</td>
					<td>
						<input type="button" value="수정" style="padding:5px 5px;" onclick="javascript:update('<?php echo $row['wr_id'];?>');" >
					</td>
				</tr>
                    <?php
                }
                if ($i == 0)
                    echo "<tr><td colspan=\"".$colspan."\" class=\"empty_table\">자료가 없습니다.</td></tr>";
                ?>
                </tbody>
            </table>
        </div>

        <div class="btn_add01 btn_add">
            <input type="submit" name="act_button" value="선택삭제" onclick="document.pressed=this.value" class="admin_custom_btn" style="font-size: 15px">
        </div>


    </form>

<?php echo get_paging(G5_IS_MOBILE ? $config['cf_mobile_pages'] : $config['cf_write_pages'], $page, $total_page, '?'.$qstr.'&amp;page='); ?>


<style>
body {font-family: "맑은 고딕";}
table,td,th {border: 1px solid #000;border-collapse:collapse;padding:5px;}
/*사용자 정의 스타일 */
.dragRow {background-color: #fee;}

td.dragHandle {}

td.showDragHandle {
    background-image: url(images/updown2.gif);
    background-repeat: no-repeat;
    background-position: center left;
    cursor: move;
}

table td {padding:5px;}
</style>

<script type="text/javascript">

  $(document).ready(function() {

	// Initialise the first table (as before)
	$(function() {

		var ordered_items;
		$('#table_1').tableDnD({
			onDragClass: "dragRow",
			onDrop: function(table, row) {

					ordered_items = $.tableDnD.serialize('id');

					//alert(ordered_items);
			}
		});




		$('#btn_order').css("cursor","pointer").click(function() {
			alert("order");
	//        $.ajax ({
	//            type:"POST",
	//            url:"./order_process.php",
	//            data:ordered_items,
	//            success:function(data) {
	//                alert ("서열순서를 DB에 반영했습니다.");
	//            }
	//        });

		});

		// class td1 중에서 짝수번째 요소만 선택해서 배경색을 지정색으로 표시
		// $(".tr1:odd").css("background-color","#F4F9FF");


	$("#setOrder").click(function()
{

	$.ajax ({
		type:"POST",
		url:"order_process.php",
		data:ordered_items,
		success:function(data) {

			alert("순서가 변경되었습니다.");
			location.reload();
		}
	});
});


	}); // ready
});

</script>

    <script>
        function show_content(num){
            $("#notice_content"+num).toggle();
        }

        function delete_notice(wr_id){
            var result = confirm("정말 삭제하시겠습니까?");
            if(result) {
                location.href = "./board_notice_delete.php?wr_id=" + wr_id;
            }
        }

        function company_list_submit(f)
        {
            if (!is_checked("chk[]")) {
                alert(document.pressed+" 하실 항목을 하나 이상 선택하세요.");
                return false;
            }

            if(document.pressed == "선택삭제") {
                if(!confirm("선택한 자료를 정말 삭제하시겠습니까?")) {
                    return false;
                }
            }

            return true;
        }

		function update(wr_id)
		{
			if(confirm("수정하시겠습니까?")){ 
				$.post("ajax_notice_update.php",{
					wr_id  : wr_id,
					wr_hit : $("#wr_hit"+wr_id).val() ,
					wr_datetime: $("#wr_datetime"+wr_id).val() ,
				},function(data,status){ 						
					alert("수정되었습니다."); 
					location.reload(); 
				});
			}
		}
    </script>
<?php

include_once ('./admin.tail.php');
