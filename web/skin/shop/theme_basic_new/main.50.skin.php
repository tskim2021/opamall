<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_SKIN_URL.'/style.css">', 0);
?>


<div class="product-main-10 row g-2 g-lg-4">
    <?php
    for ($i=1; $row=sql_fetch_array($result); $i++) {

		//var_dump($row); 

		//echo $row['it_id'];
		$sqlA="SELECT io_id,io_price FROM g5_shop_item_option where it_id='".$row['it_id']."' ORDER BY io_no DESC LIMIT 0,1 ";
		$resultA=sql_fetch($sqlA);

//		echo "1234--".$row['it_price'];
//		echo "<BR>";
//		echo "5678--".$row['io_price'];
//		echo "<BR>";
//		echo "9999--".$row['io_id'];
//		echo "<BR>";
		
		if( isset($resultA['io_id']) ){
			$viewPrice = intval(($row['it_price']+$resultA['io_price'])/$resultA['io_id']);	
		}else{
			$viewPrice = intval($row['it_price']);
		}
		
		$sqlB="select avg(is_score) as is_score,count(*) as CNT from g5_shop_item_use where it_id='".$row['it_id']."'";	
		//echo $sqlB;
		//echo "<BR>";
		$resultB=sql_fetch($sqlB);
		


        $row['it_name'] = _t($row['it_name']); /// 2018.03.15
        $row['it_basic'] = _t($row['it_basic']); /// 2018.03.15
        if ($this->list_mod >= 2) { // 1줄 이미지 : 2개 이상
            if ($i%$this->list_mod == 0) $sct_last = 'sct_last'; // 줄 마지막
            else if ($i%$this->list_mod == 1) $sct_last = 'sct_clear'; // 줄 첫번째
            else $sct_last = '';
        } else { // 1줄 이미지 : 1개
            $sct_last = 'sct_clear';
        }

//        if ($i == 1) {
//            if ($this->css) {
//                echo "<ul class=\"{$this->css}\">\n";
//            } else {
//                echo "<ul class=\"sct sct_10\">\n";
//            }
//        }

        echo "<div class=\"col-6 col-lg-6 col-xl-3\">\n";
        echo "<div class=\"item-main-10\">\n";
            echo "<div class=\"product-img b-tl-br-radius-m\">\n";
                echo "<a href=\"javascript:void(0);\" class=\"wish-badge\" onclick=\"item_wish_for_list('{$row['it_id']}');\" title=\"wishlist\"><svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/></svg></a>\n";

                if ($this->href) {
                    echo "<a href='".shop_item_url($row['it_id'])."'>\n";
                        echo "<div class=\"product-img-in\">\n";
                            echo "<div class=\"hvr-img\"></div>\n";
                }

                            if ($this->view_it_img) {
                                //echo get_it_image($row['it_id'], $this->img_width, $this->img_height, '', '', stripslashes($row['it_name']))."\n";
								echo get_it_image($row['it_id'], 600, 600, '', '', stripslashes($row['it_name']), false)."\n";
                            }
                            if ($this->view_it_icon) {
                                echo "<div class=\"rgba-banner-area\">".item_icon($row)."</div>\n";
                            }

                if ($this->href) {
                            echo "\n";
                        echo "</div>\n";
                    echo "</a>\n";
                }



        echo "</div>\n";

        echo "<div class=\"product-description\">\n";

            echo "<div class=\"product-description-in\">\n";

                if ($this->view_it_id) {
                    echo "<div class=\"sct_id\">&lt;".stripslashes($row['it_id'])."&gt;</div>\n";
                }

                echo "<div class=\"product-ratings\">\n";
                echo "<ul>";
$score = (int)$resultB['is_score'];         // 별점 점수 (0~5)
$count = (int)$resultB['CNT'];   // 별점 개수 (예: 15)
for ($s = 1; $s <= 5; $s++) {
    if ($score > 0 && $s <= $score) {
        echo "<li><i class=\"rating-selected fa fa-star on\"></i></li>";
    } else {
        echo "<li><i class=\"rating fa fa-star\"></i></li>";
    }
}
echo " <span style=\"margin-left: 5px; color: #555;\">($count)</span>"; // 별점 개수 표시
                echo "</ul>\n";
                echo "</div>\n";

                if ($this->href) {
                    echo "<div class=\"product-name en-font\"><a href='".shop_item_url($row['it_id'])."'>\n";
                }

                if ($this->view_it_name) {
                    echo stripslashes($row['it_name'])."\n";
                }

                if ($this->href) {
                    echo "</a></div>\n";
                }

                if ($this->view_it_basic && $row['it_basic']) {
                    echo "<div class=\"sct_basic\">".stripslashes($row['it_basic'])."</div>\n";
                }

                if ($this->view_it_cust_price || $this->view_it_price) {

                    echo "<div class=\"product-price\">\n";

                    if ($this->view_it_cust_price && $row['it_cust_price']) {
                        echo "<div class=\"cust-price\">".display_price($viewPrice)."</div>\n"; //$row['it_cust_price']
                    }

                    if ($this->view_it_price) {
                        echo "<div class=\"cust-price\">".display_price($viewPrice)."</div>\n";
                        //echo "<div class=\"title-price\">".display_price(get_price($row), $row['it_tel_inq'])."</div>\n";
                    }

                    echo "</div>\n";

                }
            echo "</div>\n";
        echo "</div>\n";

        echo "</div>\n";
        echo "</div>\n";
    }

    //if ($i > 1) echo "</ul>\n";

    if($i == 1) echo "<p class=\"sct_noitem\">"._t("등록된 상품이 없습니다.")."</p>\n";
    ?>
</div>
