# OPAmall

OPAmall 웹 서비스와 네이티브 앱 소스 저장소입니다.

## 구성

- `web/`: 운영 웹 소스. DB 설정, 회원/주문 데이터, 세션, 로그, 업로드 APK 같은 운영 런타임 데이터는 제외했습니다.
- `apps/customer/`: 고객용 OPAmall Expo/React Native 앱
- `apps/admin/`: 주문 알림용 OPAmall 관리자 Expo/React Native 앱

## 앱 실행

각 앱 디렉터리에서 `npm install` 후 README의 실행 명령을 사용합니다. `node_modules`, 빌드 결과물, 서명키와 배포 자격증명은 저장소에 포함하지 않습니다.

## 운영 주의

웹의 DB 설정과 결제·푸시 자격증명은 서버의 비공개 설정으로만 관리해야 합니다. 이 저장소에는 비밀값을 커밋하지 않습니다.
