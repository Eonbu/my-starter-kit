# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

```bash
npm run dev      # http://localhost:3000 (한 프로젝트에 dev server는 하나만 뜬다. 이미 실행 중이면 그 서버를 사용)
npm run build
npm run lint
npx tsc --noEmit # 타입 검사 (npm 스크립트 없음)
npm test         # vitest run

npx vitest run src/lib/schemas/auth.test.ts   # 테스트 파일 하나
npx vitest run -t "text 값은"                  # 이름으로 테스트 하나

npx shadcn add <이름>                          # UI 컴포넌트 추가
```

테스트 환경은 DOM이 없는 Node이며, React 컴포넌트를 렌더링하는 도구는 설치되어 있지 않다. 브라우저 동작은 Playwright MCP(`.mcp.json`)로 확인한다.

## 구조

Next.js 16 App Router 스타터킷. 의존 방향은 위에서 아래로만 둔다.

| 계층 | 위치 | 역할 |
|---|---|---|
| L4 | `src/app` | 라우트 조합. 한 화면에서만 쓰는 컴포넌트는 라우트 폴더에 둔다 |
| L3 | `src/components/layout` | Header, Footer, 내비게이션, 사이드바 |
| L2 | `src/components/common` | 여러 화면에서 쓰는 조합 컴포넌트 |
| L1 | `src/components/ui` | shadcn CLI 생성 코드. 가급적 수정하지 않는다 |
| L0 | `src/components/providers.tsx`, `src/config`, `src/lib`, `src/hooks` | 전역 설정, 유틸리티 |

- 라우트 그룹마다 레이아웃이 다르다: `(marketing)`은 Header + Footer, `(auth)`는 중앙 정렬, `(dashboard)`는 사이드바.
- 사이트 이름과 메뉴는 `src/config/site.ts`에서 관리한다. `NavItem.href`가 리터럴 유니언이므로 라우트를 메뉴에 추가하려면 이 타입도 넓혀야 한다.
- 폼은 `src/lib/schemas`의 zod 스키마 하나를 `react-hook-form`(클라이언트)과 Server Action(서버 재검증)이 함께 쓴다. `src/app/(auth)/login` 참고.
- 로그인과 대시보드는 예시 화면이다. 인증과 접근 제어가 없고 데이터는 하드코딩되어 있다.

## 주의할 점

- **`cacheComponents`** (`next.config.ts`)
  - Server Component에서 `new Date()`를 직접 읽으면 오류가 난다. `"use cache"` 함수 안에서 읽는다 (`footer.tsx`).
  - 화면을 이동해도 컴포넌트 상태가 유지될 수 있다. 메뉴처럼 닫혀야 하는 UI는 직접 닫는다.
  - `generateStaticParams`가 없는 동적 라우트를 추가하면 `usePathname`을 쓰는 `MainNav`, `AppSidebar`를 `Suspense`로 감싸야 한다.
- **React Compiler**와 TanStack Table은 맞지 않는다. 테이블 인스턴스를 직접 다루는 컴포넌트에는 `"use no memo"`를 둔다. 폼 값 구독은 `watch()` 대신 `useWatch`를 쓴다.
- **TanStack Table v9**는 v8과 API가 다르다. 기능과 정렬·필터 함수를 `tableFeatures`에 직접 등록해야 한다. 정렬 함수는 값에 따라 자동 선택되며, 등록이 빠지면 개발 모드에서 경고를 내고 `basic`으로 대체한다 (`data-table.tsx`).
- **shadcn 스타일 `base-lyra`**는 Radix가 아니라 Base UI 기반이다. `form` 컴포넌트 대신 `field`를 쓴다.
- `error.tsx`의 복구 prop은 `retry`다.

## 라이브러리

유틸리티 기능은 직접 만들기 전에 설치된 라이브러리를 먼저 확인한다: 범용 훅 `usehooks-ts`, 폼 `react-hook-form` + `zod`, 테마 `next-themes`, 토스트 `sonner`, 날짜 `date-fns`, 테이블 `@tanstack/react-table`. 다크모드는 첫 화면 깜빡임 때문에 `usehooks-ts`의 훅이 아닌 `next-themes`를 쓴다.
