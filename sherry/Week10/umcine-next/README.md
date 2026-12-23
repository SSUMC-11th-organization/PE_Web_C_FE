# UMCine Next.js 마이그레이션

기존 영화 목록, 북마크 토글, 영화 검색과 상세 페이지를 Next.js 16.4.6 App Router로 이전했습니다.

## 실행

이 폴더를 VS Code로 열고 터미널에서 실행하세요.

```powershell
pnpm install
pnpm dev
```

개발 주소는 터미널에 표시됩니다. 프로덕션 확인은 `pnpm build` 후 `pnpm start`로 진행합니다.

원본 프로젝트의 환경 변수는 이 작업본의 `.env.local`로 옮겨 두었습니다. 새 환경에서는 `.env.example`을 `.env.local`로 복사하고 TMDB Read Access Token을 입력하세요. `.env.local`은 Git에 올리지 않습니다.

## 구조

- `src/app/layout.tsx`: 공통 헤더와 푸터, 메타데이터, Query Provider
- `src/app/page.tsx`: 영화 목록
- `src/app/search/page.tsx`: 검색 페이지와 Suspense 경계
- `src/app/movies/[movieId]/page.tsx`: 비동기 params를 읽는 상세 페이지
- `src/app/api/tmdb/[...path]/route.ts`: 목록·검색 API 중계
- `src/lib/tmdb.ts`: 서버 전용 TMDB 요청과 토큰
- `src/screens/movies`: 화면 컴포넌트

상세 화면은 Server Component에서 TMDB를 조회합니다. 목록과 검색은 Client Component에서 상태와 TanStack Query를 사용합니다. 토큰은 서버에서만 읽고 브라우저에는 전달하지 않습니다. 이미지는 `next/image`를 사용합니다.

기존 목록은 API 응답을 콘솔에만 출력하고 예제 영화 데이터를 표시했습니다. 현재 목록은 API 결과를 표시해 카드와 상세 영화 ID가 일치합니다. 북마크는 기존처럼 메모리 상태로 관리하므로 새로고침하면 초기화됩니다. 로그인과 내 정보는 원본의 표시 요소이며 인증 기능은 구현되어 있지 않습니다.

## 검증

`pnpm build`, `pnpm typecheck`, `pnpm lint`를 실행했습니다. 실제 TMDB 목록·검색 응답과 상세 HTML을 확인했고, 브라우저에서 북마크 토글·검색 제출·상세 이동을 확인했습니다. 상세 404는 `notFound()`로 처리하며 잘못된 ID에는 안내를 표시합니다.

빌드 결과는 `/`, `/search`가 `○`, 영화 상세와 API가 `ƒ`입니다. 목록과 검색의 정적 결과는 초기 화면이며 영화 데이터는 브라우저 요청으로 채웁니다. Cache Components와 PPR은 이 프로젝트에서 활성화하지 않았습니다.

참고: [Next.js Vite 이전 가이드](https://nextjs.org/docs/app/guides/migrating/from-vite)
