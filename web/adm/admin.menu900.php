<?php
$menu["menu900"] = array (
    array('900000', _t('SMS 관리'), ''.G5_SMS5_ADMIN_URL.'/config.php', 'sms5'),
    array('900100', _t('SMS 기본설정'), ''.G5_SMS5_ADMIN_URL.'/config.php', 'sms5_config'),
    array('900200', _t('회원정보업데이트'), ''.G5_SMS5_ADMIN_URL.'/member_update.php', 'sms5_mb_update'),
    array('900300', _t('문자 보내기'), ''.G5_SMS5_ADMIN_URL.'/sms_write.php', 'sms_write'),
    array('900400', _t('전송내역-건별'), ''.G5_SMS5_ADMIN_URL.'/history_list.php', 'sms_history' , 1),
    array('900410', _t('전송내역-번호별'), ''.G5_SMS5_ADMIN_URL.'/history_num.php', 'sms_history_num' , 1),
    array('900500', _t('이모티콘 그룹'), ''.G5_SMS5_ADMIN_URL.'/form_group.php' , 'emoticon_group'),
    array('900600', _t('이모티콘 관리'), ''.G5_SMS5_ADMIN_URL.'/form_list.php', 'emoticon_list'),
    array('900700', _t('휴대폰번호 그룹'), ''.G5_SMS5_ADMIN_URL.'/num_group.php' , 'hp_group', 1),
    array('900800', _t('휴대폰번호 관리'), ''.G5_SMS5_ADMIN_URL.'/num_book.php', 'hp_manage', 1),
    array('900900', _t('휴대폰번호 파일'), ''.G5_SMS5_ADMIN_URL.'/num_book_file.php' , 'hp_file', 1)
);
?>
