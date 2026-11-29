# OPAmall 관리자 앱

주문 목록을 확인하고 새 주문 푸시 알림을 받는 관리자 전용 React Native 앱입니다.

## 현재 구현

- OPAmall 관리자 계정 로그인
- 최근 주문 100건 조회 및 주문 상세
- 기기 푸시 토큰 등록/해제
- 주문 저장 성공 후 중복 방지 푸시 이벤트 큐 기록
- Android 주문 알림 채널과 테스트 푸시 큐 버튼

## 검증된 파일

- Android release APK: `android/app/build/outputs/apk/release/app-release.apk`
- 서버 API: `https://opamall.net/native-admin/api.php`
- 주문 훅: `/var/www/opamall/shop/orderformupdate.php`
- 서버 큐 테이블: `g5_opamall_admin_push_*`

## 실제 휴대폰 알림을 켜는 마지막 설정

Apple APNs `.p8` 또는 Google FCM HTTP v1 서비스 계정을 `/etc/opamall-admin-push/config.php`에 등록한 뒤 `opamall-admin-push.timer`를 enable/start 해야 합니다. 자격증명 없이도 주문 이벤트 큐와 앱 토큰 등록은 동작하지만, 휴대폰까지 실제 발송되지는 않습니다.
