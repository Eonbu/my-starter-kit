# Starter Kit

Next.js 16(App Router), TypeScript, Tailwind CSS 4, shadcn/ui, lucide-react 기반 웹 스타터킷입니다.

## 시작하기

```bash
npm install
npm run dev      # http://localhost:3000
```

| 명령어 | 설명 |
|---|---|
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |
| `npm test` | Vitest 테스트 |

## 화면

| 경로 | 레이아웃 | 내용 |
|---|---|---|
| `/` | Header + Footer | 랜딩 페이지 |
| `/components` | Header + Footer | 컴포넌트 쇼케이스 |
| `/login` | 중앙 정렬 | 로그인 폼 예시 (실제 인증 없음) |
| `/dashboard` | 사이드바 | 통계 카드, 데이터 테이블 (예시 데이터) |

## 컴포넌트 계층

의존 방향은 위에서 아래로만 둡니다.

| 계층 | 위치 | 역할 |
|---|---|---|
| L4 pages | `src/app` | 라우트 조합. 한 화면에서만 쓰는 컴포넌트는 라우트 폴더에 둠 |
| L3 layout | `src/components/layout` | Header, Footer, MainNav, MobileNav, AppSidebar, DashboardHeader |
| L2 common | `src/components/common` | Container, PageHeader, Logo, ThemeToggle, EmptyState, FeatureCard, StatCard, DataTable |
| L1 ui | `src/components/ui` | shadcn/ui 원자 컴포넌트. CLI 생성 코드이므로 가급적 수정하지 않음 |
| L0 기반 | `providers.tsx`, `config`, `lib`, `hooks` | 전역 설정, 유틸리티 |

## 자주 하는 작업

- **사이트 이름과 메뉴 변경**: `src/config/site.ts`
- **색상과 폰트 변경**: `src/app/globals.css`, `src/app/layout.tsx`
- **컴포넌트 추가**: `npx shadcn add <이름>`
- **폼 추가**: `src/lib/schemas`에 zod 스키마를 만들고, `react-hook-form`과 Server Action에서 함께 사용 (`src/app/(auth)/login` 참고)
- **테이블 추가**: `DataTable`에 컬럼 정의와 데이터를 전달 (`orders-table.tsx` 참고)

## 사용 라이브러리

유틸리티 기능은 직접 만들기 전에 아래 라이브러리를 먼저 확인합니다.

| 기능 | 라이브러리 |
|---|---|
| 범용 훅 | `usehooks-ts` |
| 폼, 검증 | `react-hook-form`, `zod`, `@hookform/resolvers` |
| 다크모드 | `next-themes` |
| 토스트 | `sonner` |
| 날짜 | `date-fns` |
| 데이터 테이블 | `@tanstack/react-table` (v9) |
| 테스트 | `vitest` |

서버 데이터 캐싱이나 전역 상태가 필요해지면 `@tanstack/react-query`, `zustand`를 검토하세요. 현재는 포함하지 않았습니다.

## 주의할 점

`next.config.ts`에서 `cacheComponents`를 사용합니다.

- Server Component에서 `new Date()`를 직접 읽으면 오류가 납니다. `"use cache"` 함수 안에서 읽으세요 (`footer.tsx` 참고).
- 화면을 이동해도 컴포넌트 상태가 유지될 수 있습니다. 메뉴처럼 닫혀야 하는 UI는 직접 닫으세요.
- `generateStaticParams`로 미리 만들지 않는 동적 라우트를 추가하면, `usePathname`을 쓰는 `MainNav`와 `AppSidebar`를 `Suspense`로 감싸야 합니다.

대시보드와 로그인은 화면 예시입니다. 실제 서비스에서는 인증과 접근 제어를 추가해야 합니다.
