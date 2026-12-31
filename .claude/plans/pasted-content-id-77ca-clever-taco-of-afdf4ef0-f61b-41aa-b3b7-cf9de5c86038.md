# Playwright MCP로 웹앱 오류 수집·분석·해결

## Context
현재 웹 애플리케이션에서 발생하는 오류를 Playwright MCP로 수집해 원인을 분석하고, 해결될 때까지 반복한다.
아직 오류 내용은 확인되지 않았다. 실행 중인 dev server가 없고, `.next/dev/logs/next-development.log`에는 `error`·`warn` 항목이 없다.
따라서 브라우저에서 직접 재현해 수집해야 한다.

## 절차 (오류가 0건이 될 때까지 1~4 반복)

### 1. 오류 정보 수집
- `npm run dev`를 백그라운드로 실행
- Playwright MCP로 `/`, `/components`, `/login`, `/dashboard`, 없는 경로를 방문
- 페이지마다 콘솔(`browser_console_messages`), 실패한 네트워크 요청, 화면 스냅샷, dev server 출력을 수집
- 상호작용: 다크모드 전환 후 새로고침, 로그인(빈 값·잘못된 값·정상 값), 테이블 정렬·검색·페이지 이동, 복사 버튼, dialog·select·tooltip, 모바일 폭(375px) 메뉴, 사이드바

### 2. 원인 분석
- 오류별로 재현 경로, 메시지, 원인 파일·줄을 정리
- Next 관련 오류는 `node_modules/next/dist/docs/`의 해당 문서를 확인(AGENTS.md)
- 없는 경로의 404처럼 의도된 메시지는 제외

### 3. 해결
- 원인 파일만 최소한으로 수정. 주석은 한국어, 들여쓰기 2칸
- shadcn 생성 코드(`src/components/ui`)는 원인이 그 안에 있을 때만 수정

### 4. 테스트
- Playwright MCP로 같은 경로를 다시 실행해 콘솔 오류가 사라졌는지 확인
- `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`
- 로직을 고쳤다면 동등분할·경계값분석 테스트 추가

## 마무리
- 오류별 원인, 수정 내용, 이유를 한국어로 보고. 오류가 하나도 재현되지 않으면 그대로 알리고 어떤 화면에서 보았는지 확인 요청
- 내가 띄운 dev server와 브라우저 종료
- Playwright가 만드는 `.playwright-mcp/` 산출물은 커밋 대상에서 제외하도록 안내
- 커밋·push는 하지 않음
