<?php
include_once('./_common.php');

include_once(G5_PATH.'/head.sub.php');

if ($is_guest) {
    $href = './login.php?'.$qstr.'&amp;url='.urlencode(get_pretty_url($bo_table, $wr_id));
    $href2 = str_replace('&amp;', '&', $href);
    $msg = _t('회원만 접근 가능합니다.');
    $link = _t('로그인하기');
    echo <<<HEREDOC
    <script>
        alert('$msg');
        opener.location.href = '$href2';
        window.close();
    </script>
    <noscript>
    <p>$msg</p>
    <a href="$href">$link</a>
    </noscript>
HEREDOC;
    exit;
}

$msg = _t('올바른 방법으로 사용해 주십시오.');
echo <<<HEREDOC
<script>
    if (window.name != 'win_scrap') {
        alert('$msg');
        window.close();
    }
</script>
HEREDOC;

if ($write['wr_is_comment'])
    alert_close(_t('코멘트는 스크랩 할 수 없습니다.'));

$sql = " select count(*) as cnt from {$g5['scrap_table']}
            where mb_id = '{$member['mb_id']}'
            and bo_table = '$bo_table'
            and wr_id = '$wr_id' ";
$row = sql_fetch($sql);
$msg1 = _t('이미 스크랩하신 글 입니다.');
$msg2 = _t('지금 스크랩을 확인하시겠습니까?');
$link1 = _t('스크랩 확인하기');
$link2 = _t('돌아가기');
if ($row['cnt']) {

    $back_url = get_pretty_url($bo_table, $wr_id);

    echo <<<HEREDOC
    <script>
    if (confirm({'$msg1\\n\\n$msg2')
        document.location.href = './scrap.php';
    else
        window.close();
    </script>
    <noscript>
    <p>$msg1</p>
    <a href="./scrap.php">$link1</a>
    <a href="{$back_url}">$link2</a>
    </noscript>
HEREDOC;
    exit;
}

include_once($member_skin_path.'/scrap_popin.skin.php');

include_once(G5_PATH.'/tail.sub.php');
?>
