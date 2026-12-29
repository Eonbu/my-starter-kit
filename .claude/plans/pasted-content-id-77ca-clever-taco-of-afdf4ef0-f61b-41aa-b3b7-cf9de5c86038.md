# 모던 웹 스타터킷 구축 계획

## Context
현재 프로젝트는 `create-next-app` 기본 화면과 shadcn `Button` 하나만 있는 상태다. 어떤 웹앱에서도 바로 쓸 수 있도록 필요한 컴포넌트와 레이아웃을 정리하고, 계층으로 분류한 뒤, 우선순위에 따라 설치·개발한다.

## 확인한 전제
- Next 16.5.3, React 19.3.1, Tailwind 4.3.3(`@tailwindcss/turbopack`), React Compiler
- `next.config.ts`: `cacheComponents`, `partialPrefetching` 활성화. Server Component에서 `new Date()`를 바로 쓰면 오류가 나고, 화면 이동 후에도 컴포넌트 상태가 보존된다(모바일 메뉴는 링크 클릭 시 직접 닫아야 함)
- shadcn 스타일 `base-lyra`(Base UI 기반). `form`은 빈 항목이라 `field`를 사용
- `error.tsx`의 복구 prop은 `retry`
- `components.json`의 아이콘이 `phosphor`로 되어 있음 → 요청 스택에 맞춰 `lucide`로 변경하고 `@phosphor-icons/react` 제거(현재 사용처 없음)

## 원칙: 바퀴를 재발명하지 않기
유틸리티 기능은 직접 만들지 않고 검증된 라이브러리를 쓴다. 실제로 사용하는 화면이 있는 것만 설치한다.

| 기능 | 라이브러리 | 사용처 |
|---|---|---|
| 폼 상태 | `react-hook-form` | 로그인 폼 |
| 스키마 검증 | `zod` + `@hookform/resolvers` | 클라이언트·Server Action이 스키마 공유 |
| 다크모드 | `next-themes` | ThemeProvider, ThemeToggle |
| 토스트 | `sonner` | 전역 Toaster |
| 범용 훅 | `usehooks-ts` | 아래 '`usehooks-ts`로 대체하는 항목' 참고 |
| 날짜 | `date-fns` | 대시보드 날짜 표시 |
| 데이터 테이블 | `@tanstack/react-table` | DataTable(정렬·필터·페이지) |
| 테스트 | `vitest` | 스키마 테스트 |
| 클래스 병합 | `cn`, `class-variance-authority` (설치됨) | 전체 |

전역 상태·데이터 페칭 라이브러리는 지금 필요한 화면이 없어 넣지 않고, README에 추천만 적는다.

### `usehooks-ts`로 대체하는 항목 (3.1.1의 export 목록 확인)
| 직접 작성하게 될 코드 | 대체 훅 |
|---|---|
| shadcn sidebar가 생성하는 `src/hooks/use-mobile.ts`의 `matchMedia` 구독 | `useMediaQuery(..., { initializeWithValue: false })`. `useIsMobile` 이름은 유지해 `sidebar.tsx`는 수정하지 않음 |
| ThemeToggle의 `mounted` 상태 + `useEffect` | `useIsClient` |
| 모바일 메뉴 열림 상태 | `useBoolean` |
| 쇼케이스의 복사 버튼 | `useCopyToClipboard` |

대체하지 않는 항목:
- 다크모드: `useDarkMode`/`useTernaryDarkMode`는 첫 화면이 그려지기 전에 테마를 적용하는 스크립트가 없어 깜빡임이 생길 수 있으므로 `next-themes` 유지
- `sidebar.tsx` 내부의 단축키 리스너와 쿠키 저장: CLI 생성 코드는 수정하지 않음

## 1. 컴포넌트 계층
```
L4 pages      src/app/**              라우트 조합
L3 layout     src/components/layout   Header, Footer, MainNav, MobileNav, AppSidebar, DashboardHeader
L2 common     src/components/common   Container, PageHeader, Logo, ThemeToggle, EmptyState, FeatureCard, StatCard
L1 ui         src/components/ui       shadcn 원자 컴포넌트
L0 기반       providers, config, lib, hooks, globals.css
```
의존 방향은 위에서 아래로만 둔다. `ui`는 CLI 생성 코드로 두고, 커스텀은 `common` 이상에서 한다.

## 2. 우선순위별 목록

| 순위 | 목적 | shadcn (L1) | 직접 개발 |
|---|---|---|---|
| P0 골격 | 모든 화면에 필요 | button(기존), sheet, dropdown-menu, separator, sonner | ThemeProvider, ThemeToggle, Container, Logo, Header, Footer, MainNav, MobileNav, `not-found`, `error`, `loading` |
| P1 콘텐츠·입력 | 대부분의 화면에 필요 | card, input, textarea, field, label, checkbox, select, switch, badge, avatar, skeleton, spinner, alert, dialog, alert-dialog, tooltip | PageHeader, FeatureCard, EmptyState, 랜딩 페이지, 로그인 폼 |
| P2 앱 화면 | 관리자·대시보드형 | sidebar, breadcrumb, table, tabs, pagination | AppSidebar, DashboardHeader, StatCard, DataTable, 대시보드, 컴포넌트 쇼케이스 |

## 3. 라우트와 레이아웃
```
src/app
├ layout.tsx              lang="ko", 폰트, Providers, Toaster
├ not-found.tsx, error.tsx, loading.tsx
├ (marketing)/layout.tsx  Header + Footer
│   ├ page.tsx            랜딩(Hero, 기능 카드)
│   └ components/page.tsx 쇼케이스
├ (auth)/layout.tsx       중앙 정렬
│   └ login/              page.tsx, login-form.tsx, actions.ts
└ (dashboard)/layout.tsx  SidebarProvider + AppSidebar + DashboardHeader
    └ dashboard/page.tsx  StatCard, DataTable (예시 데이터)
```

## 4. 실행 단계
각 단계 전에 `node_modules/next/dist/docs/`의 관련 문서를 읽고(AGENTS.md), 단계가 끝날 때마다 `npm run lint`, `npx tsc --noEmit`, `npm run build`를 돌린다.

1. **기반 정리**: `components.json` → `lucide`, phosphor 제거. `layout.tsx`에서 `lang="ko"`, 메타데이터 수정, 미사용 Geist Mono 제거. `src/config/site.ts`(사이트명, 메뉴 정의)
2. **P0**: `npx shadcn add ...` 설치, `src/components/providers.tsx`(next-themes, `attribute="class"`), 헤더·푸터·모바일 메뉴, 상태 파일
3. **P1**: 설치 후 랜딩과 로그인. 로그인은 `react-hook-form` + `zodResolver` + `FieldError`, 스키마는 `src/lib/schemas/auth.ts`에 두고 Server Action에서도 같은 스키마로 재검증(실제 인증은 하지 않는 예시)
4. **P2**: 설치 후 대시보드와 쇼케이스
5. **문서**: `README.md`를 한국어로 다시 작성(구조, 계층 규칙, 컴포넌트 추가법, 메뉴 변경법)

코드 주석과 문서는 한국어, 식별자는 영어, 들여쓰기 2칸.

## 주의할 점
- 푸터 연도는 `"use cache"` 함수에서 구한다
- next-themes가 React 19에서 `<script>` 경고를 내면 `scriptProps`로 클라이언트에서 `type="text/plain"`을 지정한다(Next 문서의 InlineScript 방식)
- `usePathname`은 현재 라우트가 모두 정적이라 그대로 사용 가능. 동적 라우트를 추가하면 `Suspense`가 필요하므로 README에 적는다
- React Compiler와 `react-hook-form`의 `watch()`, TanStack Table은 호환 문제가 있음: 값 구독은 `useWatch`를 쓰고, 테이블 컴포넌트에는 필요하면 `"use no memo"`를 지정
- `@tanstack/react-table`은 v9로 API가 바뀌었으므로 설치된 패키지의 문서를 확인하고 작성
- `vitest` 5는 `@types/node` 22 또는 24 이상을 요구함 → `^20`에서 `^24`로 올림
- `globals.css`의 lyra 테마(모노 폰트, 각진 모서리)는 유지한다
- 커밋은 요청이 있을 때만 한다

## 검증
- `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과
- 스키마 테스트(`src/lib/schemas/auth.test.ts`, `vitest`): 동등분할·경계값분석 적용. 비밀번호 길이 7/8/64/65, 빈 값, 형식이 잘못된 이메일과 정상 이메일. `package.json`에 `"test": "vitest run"` 추가
- `npm test` 통과
- `npm run dev` 후 브라우저에서 `/`, `/components`, `/login`, `/dashboard`, 없는 경로를 확인: 다크모드 전환과 새로고침 유지, 모바일 폭 메뉴 열기·닫기, 콘솔·hydration 오류 없음
