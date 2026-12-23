# Chapter10 — Vercel로 UMCine 배포하기

관련 이슈: https://github.com/SSUMC-11th-organization/PE_Web_C_FE/issues/68

## 프로젝트

Next.js로 이전한 UMCine를 `umcine-next/`에 정리했습니다. `sherry/main`에서 분기한 `sherry/#68`에서 작업하고 PR은 `sherry/main`으로 보냅니다.

## 실행 및 검사

```sh
cd sherry/Week10/umcine-next
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm lint
pnpm start
```

앱 내부의 `pnpm-workspace.yaml`로 상위 workspace 설정과 분리하여 이 프로젝트의 lock 파일을 사용합니다. `.env.example`을 참고해 로컬 환경 변수를 설정합니다. 실제 토큰은 Git에 올리지 않습니다.

## Vercel 설정

- 저장소: `SSUMC-11th-organization/PE_Web_C_FE`
- 제출용 소스 브랜치: `sherry/#68`
- 실제 배포용 개인 저장소: https://github.com/sik2-da/umcine-next
- 운영 브랜치: 개인 저장소 `main`
- Root Directory: 개인 저장소에서는 `./` (동일 앱을 저장소 최상위에 배치)
- Framework Preset: Next.js
- 빌드와 설치 명령: 프로젝트의 `vercel.json`에 정의
- 환경 변수: `TMDB_ACCESS_TOKEN`, `TMDB_API_BASE_URL`
- `TMDB_API_BASE_URL`: `https://api.themoviedb.org/3`
- TMDB 토큰은 서버에서만 읽으며 `NEXT_PUBLIC_` 접두사를 붙이지 않습니다.
- 스터디 승인 전에는 `sherry/main`으로 머지하지 않습니다.

## 필수 미션 진행 기록

- 이 브랜치의 Next.js 프로젝트에서 `pnpm build`, `pnpm typecheck`, `pnpm lint` 통과 (린트 경고 4개)
- GitHub 이슈 #68 생성
- 배포 주소: https://umcine-next-mauve.vercel.app/
- 운영 환경에서 영화 카드·포스터 20개, 인셉션 검색 결과 3편, 상세 페이지 및 새로고침, 북마크 토글, 없는 영화 안내 확인
- 개인 저장소 `main`의 홈 문구 변경 커밋 `01264be`가 자동 Production 배포를 생성하고 Ready가 된 뒤 동일 주소에 `지금 인기 있는 영화`가 표시되는 것 확인
- 조직 저장소 연결 권한 문제로 사용자의 승인 하에 개인 저장소를 연결했다. 기존 이슈·작업 브랜치·PR은 제출용으로 유지한다.
- 상세 확인 결과와 핵심 키워드는 [MISSION.md](./MISSION.md)에 기록했다.

북마크는 메모리 상태로 관리하므로 새로고침하면 초기화됩니다. 로그인과 내 정보는 표시 요소이며 인증 기능은 구현되어 있지 않습니다.
