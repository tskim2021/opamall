# OPAmall 소스 정합 및 운영 배포 — 2026-11-30

11월 운영 빌드에만 있던 변경을 기존 TS/TSX 모듈로 반영해 `admin-web/`에서 다시 빌드했습니다. 운영을 유지한 상태에서 별도 DB 복제본/프로세스로 검증한 다음 17:09 KST에 배포했습니다. 기존 DB, nginx 라우팅, 실제 주문 상태, 다른 사이트 프로세스는 변경하지 않았습니다.

## 현재 유지보수 경로

- Git 소스: `admin-web/` (네이티브 앱 `apps/admin`과 별개)
- 서버 소스/의존성/원본 빌드: `/root/opamall-admin-releases/c15d872f4759df74`
- 서버 현재 소스 포인터: `/root/opamall-admin-source-current`
- 실행 경로: `/var/www/opamall-admin/api/dist`, PM2 `opamall-admin`, 포트 4002
- 소스 SHA256: `c15d872f4759df74e665adb4cdd233af35ccba620fa92ce964adae3d6900f969`
- 빌드 manifest SHA256: `ae7cc181a0230582796a6d2e9ecc490fb571d9fe19a50249eb51ebb71e6dc18e`
- 배포 전 운영 백업: `/root/opamall-deploy-backups/source-release-20261130T080919Z`
- 이전 의존성: `/var/www/opamall-admin/api/.node_modules-before-20261130T080919Z`

기존 `/root/opamall-admin-src`는 계속 배포 금지입니다. 그 폴더에서 빌드하지 마세요. 이전 `release-lock.json`과 `verify_release.py`는 바이너리 복구 기록이며, 현재 소스용 배포 도구가 아닙니다.

## 검증 증거

| 검사 | 실제 결과 |
|---|---|
| 별도 소스 빌드 | macOS Node 24.15.0 / Linux Node 22.22.2 각각 성공 |
| 재현성 | 두 빌드 파일 840개와 소스 지문 전부 일치 |
| API 대조 | 53개 통과. 52개 정규화 응답 일치, 검색어 동률 순위 1개는 원본 SQL 수치·상위 순위 검증 |
| 새 로그인 | 격리 복제 DB의 관리자 계정으로 새 로그인 후 `/admin` 도착. pending 이동 없음 |
| 눈 아이콘 | text/password 전환 모두 확인 |
| 권한 경계 | 익명 주문/통계 API 401, 일반 회원의 관리자 로그인 403 |
| 통계 필터 | 오늘/7일/30일/90일 실제 집계와 화면 표시 대조 |
| 주문 | 전체 목록, 주문번호 검색 1건, 상세 페이지 확인. 대량관리 배송중 탭 렌더링 확인 |
| 운영 도메인 | 배포 소스 지문 일치, 기존 로그인 세션 유지, 대시보드/방문 통계/주문 검색/상세 표시 |
| 운영 브라우저 오류 | 최종 확인한 핵심 경로에서 런타임 오류 0 |
| 회귀 차단 | JSX import 충돌/컴파일된 자산 import 검사, 빌드 변조·누락·구소스·추가 파일 거부 5개 검사 통과 |
| 배포 복구 | HTTP 검사 실패 시 이전 dist와 의존성을 되돌리는 모의 테스트 등 3개 통과 |

정확한 운영 비밀번호를 입력하는 신규 로그인은 이번 배포 후 다시 수행하지 않았습니다. 새 비밀번호 인증은 운영 DB를 복제한 격리 환경에서 수행했고, 운영에서는 기존 세션의 인증과 관리자 접근을 검증했습니다. 실제 주문 변경·환불·결제·외부 이메일 발송은 테스트하지 않았습니다.

복구 과정에서 새 로그인 이후 세션 확인용 export 누락, 번들에 합쳐진 추적 CLI 자동 실행, 아이콘과 조회 데이터 변수 이름 충돌을 격리 검증 중 발견해 수정했습니다. 미검증 후보는 운영에 배포하지 않았습니다.

증거 JSON은 `evidence-source-20261130/`에 있습니다. 실제 고객정보·비밀번호·쿠키·DB 덤프는 포함하지 않습니다. 운영 통계 화면 캡처와 전체 백업은 로컬 비공개 작업 폴더에 보관합니다.

## 다음 수정/배포 절차

1. 이 저장소 최신 main을 pull하고 `admin-web/`만 유지보수 기준으로 사용합니다. 소스가 없는 이전 빌드 또는 `.opamall-stage` 산출물을 덮어쓰지 않습니다.
2. `cd admin-web && PUPPETEER_SKIP_DOWNLOAD=true npm ci --ignore-scripts && npm run build && npm run verify:release`
3. 저장소 루트에서 `node ops/admin-release/check_source.mjs`, `python3 ops/admin-release/test_source_gate.py`, `python3 ops/admin-release/test_source_deploy.py`를 실행합니다.
4. 별도 DB/포트에서 실제 로그인·통계·주문 화면을 검증하고 **그 후보의 sourceSha256와 releaseManifestSha256**을 QA JSON에 기록합니다. 다른 빌드에서 작성한 QA를 재사용하지 않습니다. 테스트용 `.env`와 DB는 운영에 복사하지 않습니다.
5. 서버 별도 소스 릴리스 폴더에서 빌드한 다음 `python3 deploy_source.py /root/새-소스-릴리스 --qa /root/해당-검증.json`으로 사전 검사합니다.
6. 검증된 후보만 같은 명령에 `--apply`를 붙여 배포합니다. 도구가 직전 dist/설정/의존성을 보존하고, 소스-빌드-검증 지문을 검사한 후 교체합니다. 공개 로그인 HTML·JS·CSS·캐시 헤더가 틀리면 이전 실행본으로 자동 복귀합니다.
7. 실제 도메인에서 관리자 인증·통계·주문을 다시 확인하고 커밋/push합니다. DB migration이나 운영 데이터 초기화 단계는 없습니다.

`source-provenance.json`은 모든 빌드 입력 파일 해시를, `release-manifest.json`은 빌드 결과 해시를 기록합니다. 파일 하나라도 수정/누락되면 검사가 실패합니다. `--deployment` 검사는 활성 소스 파일 외에 `deployment-compat.json`에 기록된 이전 해시 자산만 허용합니다. 이번에 보존한 867개 이전 자산은 이미 열린 브라우저 탭의 지연 로딩 호환용이며, 현재 HTML/라우터는 새 소스 빌드를 사용합니다.

## 수동 복구

실제 브라우저에서 운영 문제가 발견되면 배포 영수증 `/var/www/opamall-admin/api/source-release.json`의 `backup`과 `previousDependencies`를 사용합니다. 현재 dist/의존성 링크를 별도 실패 폴더로 보존한 뒤 백업 `dist`와 이전 `node_modules`를 원래 위치로 복귀시키고 `TZ=Asia/Seoul pm2 restart opamall-admin --update-env`를 실행합니다. DB는 복원하지 않습니다. 복귀 후 공개 HTML·자산·인증·통계를 다시 검사합니다. 이 작업의 자동 복귀 실패 분기는 모의 환경에서 검증했고, 정상 운영을 일부러 중단해 실험하지는 않았습니다.

## 남아 있는 범위와 한계

- 전체 레거시 TypeScript 엄격 검사에는 타입 오류가 남아 있습니다. 빌드 성공과 전체 타입 검사 통과를 구분합니다.
- 원래 의존성의 보안 경고가 남아 있습니다. 서버와 후보의 직접 의존성 버전은 모두 같으며, 이번 작업을 전체 보안 감사/취약점 해결로 보고하지 않습니다.
- 기존 11월 기능을 원본 모듈로 통합했으나 모든 관리자 수정·발송 버튼을 운영에서 실행한 것은 아닙니다. 실제 데이터 변경 동작은 별도 안전한 테스트가 필요합니다.
- GitHub Actions 설치 권한은 기존과 같이 없어 자동 CI는 미설치입니다. 이 checkout에는 pre-push 검사가 설치되어 있습니다. 다른 checkout은 `git config core.hooksPath .githooks`로 설치해야 합니다.
- root가 직접 복사하거나 검증기를 우회하면 배포 제한을 벗어날 수 있습니다. 정상 유지보수 절차에서는 구버전/다른 소스의 빌드를 거부하지만, 어떤 작업에도 절대로 문제가 없다는 보장은 하지 않습니다.
