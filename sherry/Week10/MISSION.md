# UMCine Vercel 배포 미션 기록

## 제출 정보

- 운영 주소: https://umcine-next-mauve.vercel.app/
- 배포용 개인 저장소: https://github.com/sik2-da/umcine-next
- 과제 이슈: https://github.com/SSUMC-11th-organization/PE_Web_C_FE/issues/68
- 과제 PR: https://github.com/SSUMC-11th-organization/PE_Web_C_FE/pull/69
- 과제 브랜치: `sherry/#68` → PR 대상 `sherry/main`
- 과제 코드 위치: `sherry/Week10/umcine-next`

## 배포 구성

조직 저장소의 Vercel 연결 권한 문제로, 동일한 Next.js 앱을 개인 저장소에 올려 Vercel의 Git 연동으로 배포했다. 과제용 조직 저장소의 이슈·브랜치·PR은 유지했다.

- 플랜: Hobby
- Framework Preset: Next.js
- Root Directory: `./` (개인 저장소 최상위에 앱 배치)
- 운영 브랜치: `main`
- Install Command: `pnpm install --frozen-lockfile`
- Build Command: `pnpm build`
- Output Directory: Next.js 기본값
- `TMDB_API_BASE_URL`: `https://api.themoviedb.org/3`
- `TMDB_ACCESS_TOKEN`: Vercel에 민감한 환경 변수로 등록 (Production 및 Preview)
- 실제 `.env.local`과 `.vercel/`은 Git에서 제외했다.

## 필수 미션 — 실제 운영 주소 확인

| 항목 | 확인 결과 |
| --- | --- |
| 영화 목록 | 영화 카드 20개 표시 |
| 포스터 | 목록 이미지 20개 로딩 확인 |
| 검색 | `인셉션` 검색 시 결과 3편 표시 |
| 상세 페이지 | `/movies/1003596` 제목·개봉일·장르·상영시간·줄거리 표시 |
| 상세 새로고침 | 동일 주소 새로고침 후 상세 화면 유지 |
| 북마크 | 클릭 후 별 표시와 `aria-pressed=true` 확인 |
| 없는 영화 | `/movies/999999999`에서 찾을 수 없다는 안내 표시 |
| 첫 운영 배포 | Vercel Production `Ready`, 커밋 `8b6f872` |
| 푸시 후 자동 배포 | 커밋 `01264be` 푸시 후 자동 생성된 Production 배포 `Ready`. 기존 운영 주소에서 `지금 인기 있는 영화` 반영 확인 |

핵심 변경 코드는 `src/screens/movies/movie-list-page.tsx`의 홈 제목이다.

```tsx
<h1 className="mb-6 text-3xl font-extrabold text-gray-900">
  지금 인기 있는 영화
</h1>
```

첫 배포의 `영화 목록`을 `지금 인기 있는 영화`로 바꿔 개인 저장소 `main`에 커밋·푸시했다. Deploy 버튼으로 수동 재배포하지 않고 Git 푸시로 새 배포가 생성되는지 확인했다.

## 검증과 구현 범위

- 조직 저장소에 옮긴 Next.js 앱에서 `pnpm build`, `pnpm typecheck`, `pnpm lint` 통과 (린트 경고 4개).
- 로컬 HTTP 점검은 실행 환경의 연결 시간 초과로 완료하지 못했다. 위 기능 확인은 실제 운영 주소에서 수행했다.
- 북마크는 메모리 상태이므로 새로고침하면 초기화된다.
- 로그인·내 정보는 표시 요소이며 인증 기능은 구현되어 있지 않다.
- 선택 미션(별도 Preview 비교, 롤백, Analytics, 사용자 도메인)은 수행하지 않았다.

## 핵심 키워드

### 배포

작성한 코드를 다른 사람이 인터넷으로 이용할 수 있는 환경에서 제공하는 과정이다. `localhost`는 접속한 사람 자신의 컴퓨터를 가리키기 때문에 내 개발 서버 주소를 다른 사람에게 보내도 내 앱에 연결되지 않는다. 이번에는 Vercel이 제공한 HTTPS 주소로 다른 사람이 접속할 수 있게 했다.

직접 서버를 운영하면 실행 환경, 프로세스, 외부 네트워크 접근, 환경 변수, 도메인 DNS와 HTTPS 등을 관리해야 한다. Vercel은 앱의 빌드와 배포 환경, 기본 접속 주소와 HTTPS 관리를 도와준다.

### Vercel

Git 저장소와 연결해 웹 앱을 빌드하고 서비스하는 플랫폼이다. 운영 배포 외에 변경 사항을 미리 확인할 Preview 배포와 이전 배포로의 복구 기능 등을 제공한다. 이번에는 개인 저장소의 `main` 푸시가 운영 배포를 생성하는 흐름을 사용했다.

## 트러블 슈팅

### 조직 저장소 연결 권한

- 이슈: Vercel에서 조직 저장소를 직접 가져올 수 없었다.
- 원인: 로그인과 저장소에 대한 GitHub App 접근 허가는 별개이며, 사용 가능한 저장소 연결이 반영되지 않았다.
- 해결: 사용자의 승인으로 개인 `sik2-da/umcine-next` 저장소를 만들고 이 저장소 하나만 Vercel 앱 접근 대상으로 선택했다. 제출용 조직 이슈·브랜치·PR은 유지했다.
- 배운 점: 계정 로그인 완료 여부와 저장소 연결 권한을 따로 확인해야 한다.

### 상위 pnpm workspace 설정 간섭

- 이슈: 폴더를 옮긴 뒤 `frozen-lockfile` 설치에서 해당 경로의 importer가 없다는 오류가 발생했다.
- 원인: 상위 저장소 workspace 설정을 기준으로 앱 경로가 해석됐다.
- 해결: 앱 내부에 `pnpm-workspace.yaml`을 두어 자체 lock 파일을 사용하는 독립 workspace로 구성하고 설치·빌드를 다시 확인했다.
- 배운 점: 모노레포에서 Root Directory뿐 아니라 패키지 매니저의 workspace 경계도 확인해야 한다.

## 참고 문서

- https://vercel.com/docs/deployments
- https://vercel.com/docs/projects/deploy-from-cli
- https://nextjs.org/docs/app/guides/environment-variables

## 제출 전

이 기록을 개인 Notion 미션 페이지에 붙여넣고 실제 화면 인증 자료를 보완한 뒤, 해당 Notion 페이지 URL을 UMC 제출 사이트에 제출한다. Notion 페이지 작성·제출과 스터디 인증샷은 아직 수행하지 않았다.

