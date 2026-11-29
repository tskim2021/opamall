<?php
$sub_menu = '100920';
include_once('./_common.php');

if ($is_admin != 'super')
    alert(_t('최고관리자만 접근 가능합니다.'), G5_URL);

$g5['title'] = _t('썸네일 일괄삭제');
include_once('./admin.head.php');
?>

<div class="local_desc02 local_desc">
    <p>
        <?php echo _t('완료 메세지가 나오기 전에 프로그램의 실행을 중지하지 마십시오.'); ?>
    </p>
</div>

<?php
$directory = array();
$dl = array('file', 'editor');

if( defined('G5_YOUNGCART_VER') ){
    $dl[] = 'item';
}

foreach($dl as $val) {
    if($handle = opendir(G5_DATA_PATH.'/'.$val)) {
        while(false !== ($entry = readdir($handle))) {
            if($entry == '.' || $entry == '..')
                continue;

            $path = G5_DATA_PATH.'/'.$val.'/'.$entry;

            if(is_dir($path))
                $directory[] = $path;
        }
    }
}

flush();

if (empty($directory)) {
    echo '<p>'._t('썸네일디렉토리를 열지못했습니다.').'</p>';
}

$cnt=0;
echo '<ul>'.PHP_EOL;

foreach($directory as $dir) {
    $files = glob($dir.'/thumb-*');
    if (is_array($files)) {
        foreach($files as $thumbnail) {
            $cnt++;
            @unlink($thumbnail);

            echo '<li>'.$thumbnail.'</li>'.PHP_EOL;

            flush();

            if ($cnt%10==0)
                echo PHP_EOL;
        }
    }
}

echo '<li>'._t('완료됨').'</li></ul>'.PHP_EOL;
echo '<div class="local_desc01 local_desc"><p><strong>'._t('썸네일').' '.$cnt._t('건의 삭제 완료됐습니다.').'</strong><br>'._t('프로그램의 실행을 끝마치셔도 좋습니다.').'</p></div>'.PHP_EOL;
?>

<?php
include_once('./admin.tail.php');
?>
