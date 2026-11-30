# OPAmall 웹 관리자 소스

11월 운영 기능을 원본 모듈로 통합한 빌드 프로젝트입니다. 네이티브 주문 알림 앱 `apps/admin`과 다릅니다.

```sh
cd admin-web
PUPPETEER_SKIP_DOWNLOAD=true npm ci --ignore-scripts
npm run build
npm run verify:release
```

Node 22.12 이상 또는 24, npm lockfile을 사용합니다. 실제 검증은 Node 24.15.0/macOS와 Node 22.22.2/Linux에서 수행했습니다. 두 환경에서 빌드 파일 840개가 바이트 단위로 일치했습니다.

- `client/src/pages/AdminLogin.tsx`: 그누보드 관리자 로그인 및 비밀번호 보기.
- `client/src/pages/AdminAnalytics.tsx`: 봇 제외 방문 기록, 브라우저 세션, 유입 출처, 페이지뷰.
- `client/src/pages/admin/Orders.tsx`, `OrderDetail.tsx`, `AdminOrdersNew.tsx`: 주문 목록·상세·대량 관리.
- `server/opamallDb.ts`, `opamallAdminData.ts`, `server/native/`: OPAmall MySQL 연동 및 11월 집계/운영 로직.
- `scripts/build.mjs`: 소스 지문, lockfile, 전체 결과물 manifest 생성.
- `scripts/verify-release.mjs`: 현재 소스와 빌드의 일치, 파일 누락/변조, 필수 관리자 청크 검사.

출력물은 공개 Git에 올리지 않습니다. 소스를 변경하면 반드시 다시 빌드하고 격리 환경 검증을 거칩니다. `.env`, 고객 DB, 실제 주문 fixture, 인증정보를 Git에 넣지 마세요. DB migration이나 초기화는 배포 과정에 없습니다.

배포 절차와 증거: [`../ops/admin-release/SOURCE-RELEASE.md`](../ops/admin-release/SOURCE-RELEASE.md).

보존된 원본에는 엄격한 TypeScript 검사 오류와 의존성 보안 경고가 남아 있습니다. `npm run check` 전체 통과 또는 전체 기능/보안 감사 완료를 주장하지 않습니다. 이 소스 통합에서는 빌드, API 대조, 실제 관리자 핵심 경로와 배포 일치를 검증했습니다. 기존 테스트에는 DB/외부 발송 동작이 있으므로 운영 환경변수로 `npm test` 전체를 실행하지 마세요.
