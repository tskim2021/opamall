# 현재 유지보수 기준: 소스 빌드 배포

2026-11-30에 `admin-web/`의 소스를 통합하고 격리 검증 후 운영에 배포했습니다. **현재 절차·검증 결과는 [SOURCE-RELEASE.md](SOURCE-RELEASE.md)를 사용합니다.** 아래 내용과 기존 `release-lock.json`은 이전 바이너리 복구 시점의 보존 기록입니다. 현재 소스 배포 상태로 해석하지 마세요.

---

# OPAmall 웹 관리자 배포 기준 — 2026-11-30

현재 운영 중인 11월 관리자를 보존하고 구버전 재배포를 차단하기 위한 기록과 도구입니다. `apps/admin/`은 별도의 네이티브 앱입니다.

## 현재 판정

| 항목 | 확인 결과 |
| --- | --- |
| 현재 운영 파일 | `approved-runtime.json`의 1,422개 파일과 SHA256 일치 |
| 전체 React/TypeScript 원본 | **운영본과 불일치. 재빌드하여 운영에 배포하면 안 됨** |
| 기존 소스의 격리 빌드 | `client/src/pages/Login.tsx:165` JSX 문법 오류로 실패 |
| 방문자 통계 원본 | `AdminAnalytics.tsx`에 운영본의 브라우저 세션/기존 방문 기록/봇 구분이 없음 |
| 인증 백엔드 원본 | 기존 `server/routers.ts`에는 운영의 `opamallLogin`이 없음 |
| 새 로그인 눈 아이콘 소스 | 이 폴더의 `AdminLogin.jsx`를 esbuild 0.25.12로 빌드하면 현재 운영 자산과 SHA256 일치 |
| 운영 DB | 복원하거나 초기화하지 않음 |

11월 변경 일부가 `.opamall-stage`에서 빌드 JS를 직접 수정하는 방식으로 만들어졌습니다. 단일 최신 원본 프로젝트가 복구됐다고 볼 수 없습니다. 이름, 색상, 파일 날짜 또는 성공한 빌드만으로 최신 기능 보존을 판정하지 마세요.

## 백업

비공개 서버 백업: `/root/opamall-deploy-backups/november-verified-20261130T061425Z`

- `runtime-config.tar.gz`: 현재 dist, 유지보수 컴포넌트, 환경설정, nginx 설정, 패키지 파일.
- `legacy-source-private.tar.gz`: 기존 원본 보존용. 배포 가능한 최신 원본이 아닙니다.
- `november-maintenance-private.tar.gz`: 11월 stage 변경 스크립트와 작업본.
- `database.sql.gz`, `pm2-private.json`: DB와 프로세스 설정. 비밀값/개인정보가 포함될 수 있으므로 Git 금지.
- `runtime-manifest.json`, `backup-verification.json`: 파일별/압축파일별 SHA256.

서버와 별도 로컬 사본을 보관하고 압축파일 해시를 대조했습니다. 기존 9월 백업도 유지합니다. 이 공개 저장소에는 백업 내용 대신 해시, 검사 도구, 유지보수 소스와 작업 기록만 저장합니다.

## 검사 및 유지보수 컴포넌트 재빌드

```sh
cd ops/admin-release
npm ci
npm test
npm run verify:login
python3 verify_release.py /var/www/opamall-admin/api/dist
```

`verify:login`은 로그인 컴포넌트만 빌드하고 현재 운영 JS와 정확히 비교합니다. 전체 앱을 빌드하지 않으며 배포도 하지 않습니다. 다른 디렉터리에서 출력물을 운영 dist로 복사하지 마세요.

## 복원 후보 준비와 검증

```sh
python3 stage_release.py \
  /root/opamall-deploy-backups/november-verified-20261130T061425Z/runtime-config.tar.gz \
  /root/opamall-november-restore-candidate
python3 deploy_verified.py /root/opamall-november-restore-candidate
```

대상 폴더가 이미 있으면 staging은 중단합니다. 압축파일 전체 해시와 dist의 모든 파일을 검사하며, 환경변수·DB·설정은 후보 dist에 추출하지 않습니다. 파일 하나라도 누락/변경/추가되거나 심볼릭 링크가 있으면 배포 검사가 실패합니다.

`deploy_verified.py`는 기본적으로 검사만 합니다. **실제 복원할 때만** 검증 후 같은 명령에 `--apply`를 추가합니다. 실제 배포는 기존 dist를 보존하고 후보로 교체하며, PM2 `opamall-admin`을 TZ=Asia/Seoul로 재시작합니다. 공개 로그인 HTML 해시와 캐시 헤더 검사에 실패하면 이전 dist를 다시 연결합니다. DB나 nginx 설정은 덮어쓰지 않습니다.

이 도구의 실제 운영 교체/자동 복귀 분기는 이번 작업에서 실행하지 않았습니다. 현재 운영을 그대로 유지하고 staging, 해시 검사 및 거부 동작을 검증했습니다. HTTP 검사는 로그인 후 사용자 여정 검증을 대신하지 않습니다.

## 구버전 방지 장치와 한계

- `/root/opamall-admin-src/package.json` 및 운영 API의 `package.json`에 `prebuild` 차단기를 설치합니다. 기존 잘못된 소스의 `npm run build`는 Vite 실행 전에 실패합니다.
- 승인 manifest는 별도 SHA256으로 잠갔고 누락/변경/추가 파일을 모두 거부합니다. 9월본도 실제로 검사하여 거부되는지 확인합니다.
- 로컬 pre-push 훅은 검사 테스트와 로그인 컴포넌트의 재빌드 일치를 확인합니다. 이 작업용 checkout에 설치했습니다. 다른 checkout에서는 저장소 루트에서 `git config core.hooksPath .githooks`를 실행하고 이 폴더에서 `npm ci`를 먼저 실행해야 합니다.
- GitHub Actions 자동검사는 **아직 등록되지 않았습니다**. Git 인증에는 workflow 쓰기 권한이 없고 연결된 GitHub 앱도 403으로 거부했습니다. `ci-workflow.example.yml`을 템플릿으로 보관했습니다. 권한이 확보되면 `.github/workflows/admin-release-check.yml`에 등록할 수 있습니다. 운영 자동 배포는 없습니다.
- 이 장치는 npm 빌드 및 제공한 검증 배포 경로에 적용됩니다. root 권한으로 직접 파일을 복사하거나 `npm --ignore-scripts`, Vite 직접 실행 등으로 우회하는 작업까지 막는 접근통제는 아닙니다.

## 향후 전체 소스 수정 배포 순서

1. 11월 stage/운영 변경분을 별도 소스 프로젝트에 통합합니다. 현재 소스를 고쳐 빌드만 통과시키는 것으로 끝내면 안 됩니다.
2. 로그인, 방문 통계 집계/유입 출처/봇 제외, 주문 검색/상세/대량관리, 회원등급 등 변경 기능의 원본 구현을 대조합니다.
3. 격리 환경에서 전체 빌드 및 API/브라우저 검증을 진행하고 누락 기능이 없는지 확인합니다. 실제 고객 주문 변경이나 환불은 QA를 위해 실행하지 않습니다.
4. 새 후보의 해시, 원본 커밋, 빌드 명령/의존성 버전, 사용자 여정 검증 결과를 함께 기록한 후 승인 baseline과 배포 도구를 갱신합니다.
5. 백업 후 배포하고 실제 URL에서 다시 로그인·통계·주문을 확인합니다. 관리자 HTML의 no-store/no-cache, 로그인 cache-only Clear-Site-Data, TZ=Asia/Seoul 설정을 유지합니다.

현재 `full_source_matches_runtime`은 **false**입니다. 소스 정합 복구를 완료했다거나 앞으로 임의의 소스를 바로 배포해도 안전하다고 보고하면 안 됩니다.
