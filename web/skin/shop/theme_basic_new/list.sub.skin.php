<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.G5_SHOP_CSS_URL.'/style.css">', 0);
?>

<ul id="sct_lst">
    <li><button type="button" class="sct_lst_view sct_lst_list"><i class="fa fa-th-list" aria-hidden="true"></i><span class="sound_only"><?php echo _t('리스트뷰'); ?></span></button></li>
    <li><button type="button" class="sct_lst_view sct_lst_gallery"><i class="fa fa-th-large" aria-hidden="true"></i><span class="sound_only"><?php echo _t('갤러리뷰'); ?></span></button></li>
</ul>
<script>
document.addEventListener('DOMContentLoaded', function() {
    var grid = document.querySelector('.product-main-10');
    var listBtn = document.querySelector('#sct_lst .sct_lst_list');
    var galleryBtn = document.querySelector('#sct_lst .sct_lst_gallery');
    if (!grid || !listBtn || !galleryBtn) return;

    var STORAGE_KEY = 'opamall_pdt_view_type';

    function applyView(type) {
        if (type === 'list') {
            grid.classList.add('pdt-list-view');
            listBtn.classList.add('sct_lst_on');
            galleryBtn.classList.remove('sct_lst_on');
        } else {
            grid.classList.remove('pdt-list-view');
            galleryBtn.classList.add('sct_lst_on');
            listBtn.classList.remove('sct_lst_on');
        }
    }

    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch(e) {}
    applyView(saved === 'list' ? 'list' : 'gallery');

    listBtn.addEventListener('click', function() {
        applyView('list');
        try { localStorage.setItem(STORAGE_KEY, 'list'); } catch(e) {}
    });
    galleryBtn.addEventListener('click', function() {
        applyView('gallery');
        try { localStorage.setItem(STORAGE_KEY, 'gallery'); } catch(e) {}
    });
});
</script>
