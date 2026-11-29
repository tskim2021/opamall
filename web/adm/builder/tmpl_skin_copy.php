<?php // 굿빌더 ?>
<?php
$sub_menu = "350913";
include_once("./_common.php");

function delTree($dir) {
    $files = array_diff(scandir($dir), array('.','..'));
    foreach ($files as $file) {
        (is_dir("$dir/$file")) ? delTree("$dir/$file") : unlink("$dir/$file");
    }
    return rmdir($dir);
}

function rcopy($src, $dst) {
    ///if (file_exists($dst)) delTree($dst);
    if (is_dir($src)) {
        @mkdir($dst);
        $files = scandir($src);
        foreach ($files as $file)
        if ($file != "." && $file != "..") rcopy("$src/$file", "$dst/$file");
    }
    else if (file_exists($src)) copy($src, $dst);
}

auth_check($auth[$sub_menu], "w");

if ($is_admin != "super")
    alert(_t("최고관리자만 접근 가능합니다."));

$local_file = "$g5[tmpl_path]/local_skin.php";
$lines = file($local_file);

foreach ($lines as $line) {

    $line = trim($line);

    if($line == '') continue;
    if(substr($line, 0, 1) == '#') continue; /// 코멘트 표시 라인 제외

    $src_line = $line;
    $dst_line = $line;
    $dir = explode('/', $dst_line);

    if(is_array($dir)) {
        @mkdir($g5['tmpl_path'].'/'.$dir[0]);
        @mkdir($g5['tmpl_path'].'/'.$dir[0].'/'.$dir[1]);
        @mkdir($g5['tmpl_path'].'/'.$dir[0].'/'.$dir[1].'/'.$dir[2]);
        if($dir[3]) @mkdir($g5['tmpl_path'].'/'.$dir[0].'/'.$dir[1].'/'.$dir[2].'/'.$dir[3]);
    
        $src = $g5['path'].'/'.$src_line;
        $dst = $g5['tmpl_path'].'/'.$dst_line;
        ///echo $src.'<br>';
        ///echo '&nbsp; => '.$dst.'<br>';
        rcopy($src, $dst);
    }
}

///goto_url("./tmpl_skin_info.php");
alert(_t("복사되었습니다."), "./tmpl_skin_info.php");
///echo "<script>alert('"._t("복사되었습니다.")."');history.go(-1);</script>";
?>
