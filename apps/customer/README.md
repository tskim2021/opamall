# OPAmall native

2026-12-02 build 3: iOS 앱에서 비회원·test1·일반회원 로그인/로그아웃 전환을 직접 검증했습니다. 로그아웃 복귀 URL과 개인정보처리방침 링크를 수정했습니다. TestFlight 내부 테스트 가능 상태이며 App Store 심사 초안만 저장했습니다. 현재 결과와 남은 제출 항목은 [RELEASE-2026-12-02.md](RELEASE-2026-12-02.md)를 참고하세요.

2026-11-30 build 2: 비회원·데모 회원용 화장품 샘플 10개, 일반 회원 기존 상품, 서버 세션 기준 계정 전환. 배포·검증·심사 공개 사항은 [SAMPLE-CATALOG.md](SAMPLE-CATALOG.md)를 참고하세요. 아래 build 1 기록은 이전 릴리스 기록입니다.

OPAmall 전용 React Native / Expo 앱. AMEYOKO의 Expo 54 기반 구조를 참고하되 독립 앱 식별자 `net.opamall.app`과 파랑 UI를 사용합니다.

## 화면

- 일본어 홈: 블루 에디토리얼 배너, 가로 카테고리, 실상품 2열 카드
- 네이티브 검색 / 카테고리 필터 / 가격 정렬 / 상품 상세
- 기기에 저장되는 즐겨찾기
- 카트 및 마이페이지 진입 화면
- 로그인, 회원가입, 옵션, 카트, 주문, 결제: 기존 OPAmall HTTPS 페이지를 앱 내부 WebView에서 이용

로그인/주문/결제가 별도 네이티브 API로 구현된 버전은 아닙니다. 주문이나 결제 성공을 앱에서 임의로 표시하지 않습니다. 계정 정보와 결제키는 앱에 포함하지 않습니다. 푸시 알림은 이 버전에 포함되지 않습니다.

## 실행

Node 20+, JDK 17, Android SDK 36, Xcode/CocoaPods.

```sh
npm ci
npm run typecheck
npm run android
npm run ios
```

build 2부터 독립 lockfile을 사용합니다. 이 앱 폴더에서 `npm ci`로 설치하며, 다른 프로젝트의 node_modules나 이전 연결형 lockfile을 복원하지 마세요.

```sh
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
```

현재 Android 패키지는 설치 검토용 debug 서명 release 빌드입니다. 스토어 배포용 서명키와 Apple 배포 서명은 별도 설정해야 합니다.

## 설치본 및 검증

- Android ARM64 검토용 APK: https://opamall.net/data/app/OPAmall-1.0.0-preview-20261124.apk
- SHA-256: `9c26b2e021bf94525181fc4a92c1cfa32ee16e3b76c40329a6b3c6341d9dbac1`
- TypeScript 검사, Android release 빌드, APK 서명 검사, 에뮬레이터 설치/실행 통과.
- 서버 공개 API: 상품 687개, 카테고리 12개, 상품 ID 중복 0개 확인.
- Android 화면에서 홈, 탐색, 마이페이지, 실제 카테고리 및 상품 카드 표시 확인.
- 검증 중 발견된 Modal 상단 상태 표시줄 겹침을 수정했고 최종 APK 번들에 반영됨을 확인.
- 초기 에뮬레이터에서 상품 요청 실패가 발생했으며 30초 제한을 적용한 수정본에서 상품 데이터 수신 확인. 실패 시 사용자 재시도 화면과 진단 로그를 제공.
- Android 전체 lint는 완료하지 않았으며 이번 패키지는 `lintVitalAnalyzeRelease`, `lintVitalReportRelease`, `lintVitalRelease`를 제외한 빌드임.
- iOS 실기기 실행, 로그인 성공, 즐겨찾기 재실행 유지, 실제 주문/결제, 푸시 및 일반 배포 완료를 의미하지 않음. 실제 카드 결제나 주문 생성은 수행하지 않음.

## iOS TestFlight

- App Store Connect 앱: OPAmall (`6838582639`), bundle ID `net.opamall.app`.
- 배포 버전: 1.0.0 (1). Apple Distribution 서명 및 archive/export/codesign 검사 통과.
- IPA: `artifacts/ios/export/OPAmall.ipa`.
- IPA SHA-256: `0a6045867972f593e4dc6f5a7a56f1fc98094230709d4c6e5520999cc4adab50`.
- 2026-11-24 13:43 KST Apple 업로드 성공. Delivery UUID: `3ec867f8-6262-4a03-a0d8-49c94151431b`.
- Apple 처리 완료 확인: `VALID`, 내부 `READY_FOR_BETA_TESTING`, 외부 `READY_FOR_BETA_SUBMISSION`. 일본어 테스트 안내 저장 완료. 이후 외부 그룹 및 테스터 배정 상태는 아래 기록 참조.
- 업로드 수신 로그: `artifacts/ios/upload.log`. 처리 상태 응답: `artifacts/ios/testflight-build-response.json`.
- TestFlight: https://appstoreconnect.apple.com/apps/6838582639/testflight/ios
- 테스트 안내: `artifacts/ios/what-to-test.txt`. 운영 사이트에 연결되는 기본 기능 미검증 테스트 버전.
- 2026-11-24 사용자 지시에 따라 외부 TestFlight 심사 취소 및 외부 그룹 삭제 완료. API에서 심사 리소스 404 및 외부 상태 `READY_FOR_BETA_SUBMISSION` 재조회 확인.
- `OPAmall Internal` 내부 그룹에 빌드 1 배정. 내부 상태 `READY_FOR_BETA_TESTING`.
- 김미희 님의 요청된 이메일로 App Store Connect 내부 사용자 초대 발송 완료. `MARKETING`, OPAmall만 접근, 인증서/프로비저닝 접근 없음. 초대 수락 및 내부 그룹 배정 확인. TestFlight 상태 `INVITED`, 기기/실제 설치는 아직 미확인. 최신 증빙: `artifacts/ios/testflight-internal-assignment.json`. 증빙: `artifacts/ios/internal-user-invitation.json`.
- 최신 증빙: `artifacts/ios/testflight-internal-verification.json`. 이전 외부 초대 검증 파일은 취소 전 기록이며 현재 상태가 아님. 일반 App Store 심사/배포는 수행하지 않음.

빌드 경로 주의: 한글 경로를 사용하는 환경에서는 `.xcode.env.local`의 `PROJECT_ROOT`와 `ENTRY_FILE`을 동일한 Unicode NFC 경로로 지정해야 합니다. Expo Constants 단계는 `ios/scripts/expo-constants.sh`로 공백 경로를 처리하며 Podfile post-install에도 반영했습니다.

## 서버

`server/catalog.php` → `/var/www/opamall/native-app/catalog.php`.
공개 상품과 카테고리만 SELECT하며 회원·주문·비밀키를 반환하지 않습니다. 앱 데이터 URL은 `https://opamall.net/native-app/catalog.php`입니다. 기존 PHP 공통 초기화 코드를 사용합니다.

롤백: 앱 전용 catalog.php를 비활성화하면 됩니다. 기존 테이블과 결제 설정은 수정하지 않았습니다.
