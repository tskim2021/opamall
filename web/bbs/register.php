<?php
include_once('./_common.php');

// 로그인중인 경우 회원가입 할 수 없습니다.
if ($is_member) {
    goto_url(G5_URL);
}

// 세션을 지웁니다.
set_session("ss_mb_reg", "");

// 약관 동의 단계는 생략하고 바로 가입 폼으로 이동합니다.
// 최종 동의(이용약관·개인정보처리방침)는 가입 폼 하단의 체크박스에서 받습니다.
goto_url(G5_BBS_URL.'/register_form.php');
