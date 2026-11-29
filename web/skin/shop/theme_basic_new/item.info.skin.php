<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_CSS_URL.'/style.css">', 0);
add_stylesheet('<style>
#sit_inf #sit_inf_explan { white-space:normal; word-break:normal; overflow-wrap:anywhere; overflow-x:auto; }
#sit_inf #sit_inf_explan h1,
#sit_inf #sit_inf_explan h2,
#sit_inf #sit_inf_explan h3,
#sit_inf #sit_inf_explan h4,
#sit_inf #sit_inf_explan h5,
#sit_inf #sit_inf_explan h6 { position:static; width:auto; height:auto; overflow:visible; line-height:1.5; margin:1.2em 0 .6em; font-weight:700; }
#sit_inf #sit_inf_explan h1 { font-size:1.75em; }
#sit_inf #sit_inf_explan h2 { font-size:1.5em; }
#sit_inf #sit_inf_explan h3 { font-size:1.25em; }
#sit_inf #sit_inf_explan h4,
#sit_inf #sit_inf_explan h5,
#sit_inf #sit_inf_explan h6 { font-size:1.1em; }
#sit_inf #sit_inf_explan p { margin:0 0 .8em; word-break:normal; overflow-wrap:anywhere; }
#sit_inf #sit_inf_explan ul { list-style:disc outside; padding-left:1.5em; margin:.8em 0; }
#sit_inf #sit_inf_explan ol { list-style:decimal outside; padding-left:1.5em; margin:.8em 0; }
#sit_inf #sit_inf_explan li { display:list-item; margin:.3em 0; word-break:normal; overflow-wrap:anywhere; }
#sit_inf #sit_inf_explan strong,
#sit_inf #sit_inf_explan b { font-weight:700; }
#sit_inf #sit_inf_explan img { max-width:100%; height:auto; }
</style>', 99);

//echo "<BR>";
//echo "it works 22222222222222222222222222";
//echo "<BR>";

?>

<script src="<?php echo G5_JS_URL; ?>/viewimageresize.js"></script>

<?php echo pg_anchor('inf'); ?>

<?php if ($default['de_rel_list_use']) { ?>
<!-- 관련상품 시작 { -->
<section id="sit_rel" class="pdp-info-section">

    <h2 class="pdp-info-title"><i class="fa fa-th-large" aria-hidden="true"></i><?php echo _t('관련상품'); ?></h2>
    <?php
    $rel_skin_file = $skin_dir.'/'.$default['de_rel_list_skin'];
    if(!is_file($rel_skin_file))
        $rel_skin_file = G5_SHOP_SKIN_PATH.'/'.$default['de_rel_list_skin'];

    $sql = " select b.* from {$g5['g5_shop_item_relation_table']} a left join {$g5['g5_shop_item_table']} b on (a.it_id2=b.it_id) where a.it_id = '{$it['it_id']}' and b.it_use='1' ";

	$default['de_rel_img_width']   = "600";
	$default['de_rel_img_height']  = "600";

    $list = new item_list($rel_skin_file, $default['de_rel_list_mod'], 0, $default['de_rel_img_width'], $default['de_rel_img_height']);
	$list->set_query($sql);

    echo $list->run();

    ?>
</section>
<!-- } 관련상품 끝 -->
<?php } ?>

<!-- 상품 정보 시작 { -->
<section id="sit_inf" class="pdp-info-section">
    <h2 class="pdp-info-title"><i class="fa fa-file-text-o" aria-hidden="true"></i><?php echo _t('상품 정보'); ?></h2>

    <?php if ($it['it_basic']) { // 상품 기본설명 ?>
    <h3><?php echo _t('상품 기본설명'); ?></h3>
    <div id="sit_inf_basic">
         <?php echo _t($it['it_basic']); ?>
    </div>
    <?php } ?>

    <?php if ($it['it_explan']) { // 상품 상세설명 ?>
    <h3><?php echo _t('상품 상세설명'); ?></h3>
    <div id="sit_inf_explan">
        <?php echo conv_content(_t($it['it_explan']), 1); ?>
    </div>
    <?php } ?>


    <!--mihee<?php
    if ($it['it_info_value']) { // 상품 정보 고시
        $info_data = unserialize(stripslashes($it['it_info_value']));
        if(is_array($info_data)) {
            $gubun = $it['it_info_gubun'];
            $info_array = $item_info[$gubun]['article'];
    ?>
    <h3><?php echo _t('상품 정보 고시'); ?></h3>
    <table id="sit_inf_open">
    <colgroup>
        <col class="grid_4">
        <col>
    </colgroup>
    <tbody>
    <?php
    foreach($info_data as $key=>$val) {
        $ii_title = $info_array[$key][0];
        $ii_value = $val;
    ?>
    <tr>
        <th scope="row"><?php echo _t($ii_title); ?></th>
        <td><?php echo _t($ii_value); ?></td>
    </tr>
    <?php } //foreach?>
    </tbody>
    </table>-->
    <!-- 상품정보고시 end -->
    <?php
        } else {
            if($is_admin) {
                echo '<p>'._t('상품 정보 고시 정보가 올바르게 저장되지 않았습니다.').'<br>'._t('config.php 파일의 G5_ESCAPE_FUNCTION 설정을 addslashes 로 변경하신 후').'<br>'._t('관리자 &gt; 상품정보 수정에서 상품 정보를 다시 저장해주세요.').' </p>';
            }
        }
    } //if
    ?>

</section>
<!-- } 상품 정보 끝 -->

<!-- 사용후기 시작 { -->
<section id="sit_use" class="pdp-info-section">
    <h2 class="pdp-info-title"><i class="fa fa-star-o" aria-hidden="true"></i><?php echo _t('사용후기'); ?></h2>

    <div id="itemuse">
	<?php 
		//echo G5_SHOP_PATH.'/itemuse.php';
		include_once(G5_SHOP_PATH.'/itemuse.php'); ?>
	</div>
</section>
<!-- } 사용후기 끝 -->

<!-- 상품문의 시작 { -->
<section id="sit_qa" class="pdp-info-section">
    <h2 class="pdp-info-title"><i class="fa fa-comments-o" aria-hidden="true"></i><?php echo _t('상품문의'); ?></h2>

    <div id="itemqa"><?php include_once(G5_SHOP_PATH.'/itemqa.php'); ?></div>
</section>
<!-- } 상품문의 끝 -->

<?php if ($default['de_baesong_content']) { // 배송정보 내용이 있다면 ?>
<!-- 배송정보 시작 { -->
<section id="sit_dvr" class="pdp-info-section">
    <h2 class="pdp-info-title"><i class="fa fa-truck" aria-hidden="true"></i><?php echo _t('배송정보'); ?></h2>

    <?php echo conv_content($default['de_baesong_content'], 1); ?>
</section>
<!-- } 배송정보 끝 -->
<?php } ?>


<?php if ($default['de_change_content']) { // 교환/반품 내용이 있다면 ?>
<!-- 교환/반품 시작 { -->
<section id="sit_ex" class="pdp-info-section">
    <h2 class="pdp-info-title"><i class="fa fa-exchange" aria-hidden="true"></i><?php echo _t('교환/반품'); ?></h2>

    <?php echo conv_content($default['de_change_content'], 1); ?>
</section>
<!-- } 교환/반품 끝 -->
<?php } ?>


<script>
$(window).on("load", function() {
    $("#sit_inf_explan").viewimageresize2();
});
</script>
