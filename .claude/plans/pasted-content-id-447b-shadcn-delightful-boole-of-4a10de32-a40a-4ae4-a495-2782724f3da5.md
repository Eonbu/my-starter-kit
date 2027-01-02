# 로그인 페이지 보완 계획

## Context
shadcn UI 로그인 페이지 요청. `/login`이 이미 있고 이메일·비밀번호 필드, 카드, 중앙 정렬
(`src/app/(auth)/layout.tsx`의 `max-w-sm`, `p-4`)은 충족한다. 빠진 것은 "로그인하기" 버튼 문구와
"회원가입" 링크뿐이므로 새로 만들지 않고 보완한다. 링크 대상은 `/signup` 안내 페이지로 정했다.

shadcn MCP로 `@shadcn/login-01` 블록을 확인했다. 현재 구성(Card + Field)과 같아서 블록을 설치하지 않고,
"카드 안 하단에 가입 링크" 배치만 따른다. 새 컴포넌트와 의존성은 없다.

## 변경
1. `src/app/(auth)/login/login-form.tsx`: 버튼 문구 `로그인` → `로그인하기`.
2. `src/app/(auth)/login/page.tsx`: `CardFooter`(`@/components/ui/card`)를 추가해
   "계정이 없으신가요? 회원가입"을 가운데 정렬로 표시. `next/link`로 `/signup` 연결.
3. `src/app/(auth)/signup/page.tsx` (신규): `metadata` 제목 "회원가입", 로그인과 같은 Card 구성.
   "회원가입 기능은 준비 중입니다." 안내와 `/login`으로 돌아가는 링크. `(auth)` 레이아웃을 그대로 쓴다.

메뉴에는 추가하지 않으므로 `src/config/site.ts`의 `NavItem`은 그대로 둔다.
폼 검증(`src/lib/schemas/auth.ts`)과 Server Action은 바꾸지 않는다.

코드를 쓰기 전에 `node_modules/next/dist/docs/`의 `Link` 문서를 확인한다 (`AGENTS.md` 지침).
변경 이유 주석과 설명은 한국어로 작성한다.

## 검증
- `npm run lint`, `npx tsc --noEmit`, `npm test`
- Playwright MCP (실행 중인 dev server가 있으면 사용):
  - `/login`을 375px, 1280px 너비에서 캡처해 중앙 정렬과 가로 넘침 확인
  - 빈 값 제출 시 오류 메시지, 올바른 값 제출 시 성공 토스트 확인
  - "회원가입" → `/signup` → 로그인 링크 → `/login` 이동 확인
