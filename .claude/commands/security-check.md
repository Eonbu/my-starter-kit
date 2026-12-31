---
description: '웹 애플리케이션 보안 취약점을 점검합니다 (OWASP Top 10, SAST, 코드 품질, 오픈소스)'
argument-hint: '[경로 | --diff | --owasp | --sast | --quality | --sca]'
allowed-tools: ['Read', 'Grep', 'Glob', 'Bash(git status:*)', 'Bash(git diff:*)', 'Bash(git ls-files:*)']
---

# Claude 명령어: Security Check

웹 애플리케이션의 보안 취약점을 점검하고 한국어로 보고합니다.

## 점검 범위

인자: `$ARGUMENTS`

| 인자 | 범위 |
|---|---|
| (없음) | 프로젝트 전체, 아래 1~5 모두 |
| `<경로>` | 해당 파일 또는 폴더 |
| `--diff` | 커밋하지 않은 변경사항 |
| `--owasp` / `--sast` / `--quality` / `--sca` | 1 / 2 / 3 / 4번 항목만 |

## 원칙

- **읽기 전용**으로 점검한다. 코드 수정, 패키지 설치·업데이트, 커밋은 보고 후 사용자가 요청할 때만 한다.
- `.env*`, `secrets/` 내용은 읽지 않는다. 비밀값을 발견하면 값은 출력하지 말고 파일과 줄, 종류만 알린다.
- 외부 서버로 코드나 의존성 목록을 보내는 명령(`npm audit`, 스캐너 업로드)은 **무엇이 어디로 전송되는지 알리고 승인을 받은 뒤** 실행한다.
- 코드에서 근거를 확인한 것만 취약점으로 보고한다. 추측은 `확인 필요`로 분류한다.
- 실행 중인 서비스를 공격하는 테스트는 하지 않는다.

## 0. 사전 파악

프레임워크, 진입점(API Route, Server Action, 폼, 업로드), 인증 방식, 데이터 저장소, 외부 연동을 먼저 정리한다.

## 1. OWASP Top 10 (2025)

| ID | 항목 | 확인할 내용 |
|---|---|---|
| A01 | 접근 제어 실패 | 서버 측 권한 검사 누락, IDOR, CORS 와일드카드, CSRF, SSRF |
| A02 | 보안 설정 오류 | CSP·HSTS·`X-Content-Type-Options`·`frame-ancestors`, 디버그 모드, 기본 계정, 불필요한 소스맵 공개 |
| A03 | 소프트웨어 공급망 | 4번 항목에서 점검 |
| A04 | 암호화 실패 | 평문 전송·저장, MD5/SHA1, 약한 비밀번호 해시, 하드코딩된 키, `Math.random()` 토큰 |
| A05 | 인젝션 | SQL/NoSQL/명령어/LDAP/템플릿 인젝션, XSS(`dangerouslySetInnerHTML`, `innerHTML`, `javascript:` URL), `eval` |
| A06 | 안전하지 않은 설계 | 요청 횟수 제한 없음, 클라이언트 값(가격, 권한) 신뢰, 업무 흐름 우회 |
| A07 | 인증 실패 | 세션 쿠키 속성(`HttpOnly`, `Secure`, `SameSite`), 토큰 만료·폐기, 계정 잠금, 계정 존재 노출 |
| A08 | 무결성 실패 | 안전하지 않은 역직렬화, SRI 없는 외부 스크립트, 서명 검증 없는 webhook |
| A09 | 로깅·경보 실패 | 인증 실패 미기록, 로그의 개인정보·토큰, 로그 인젝션 |
| A10 | 예외 처리 실패 | 오류 상세·스택 노출, 빈 `catch`, 실패 시 허용(fail-open) |

추가로 확인: 파일 업로드(형식·크기·경로 조작), 오픈 리다이렉트, ReDoS, Prototype Pollution, 개인정보 마스킹.

### Next.js 프로젝트인 경우

`node_modules/next/dist/docs/`의 해당 문서를 확인한 뒤 점검한다.

- Server Action은 누구나 직접 호출할 수 있다. 각 함수 안에서 입력 검증과 인증·권한 검사를 하는지 확인한다.
- 화면 숨김이나 `proxy.ts`(구 middleware)만으로 접근을 막지 않았는지 확인한다.
- `NEXT_PUBLIC_` 변수와 Client Component props에 비밀값이 넘어가지 않는지 확인한다.
- `"use cache"`에 사용자별 데이터가 섞여 다른 사용자에게 노출되지 않는지 확인한다.
- `next.config.ts`의 `headers`, `images.remotePatterns`를 확인한다.

## 2. SAST (Fortify 관점)

Source(사용자 입력)에서 Sink(DB, HTML, 파일, 명령, 외부 요청)까지 데이터 흐름을 추적한다.

- **입력 검증 및 표현**: 검증·인코딩 없이 Sink에 도달하는 경로, Path Manipulation, Header Injection
- **API 오용**: 위험하거나 폐기된 API 사용
- **보안 기능**: Password Management, Privacy Violation, Insecure Randomness
- **시간 및 상태**: Race Condition(TOCTOU), 세션 고정
- **에러 처리 / 캡슐화**: System Information Leak, 디버그 코드 잔존, 전역 변수를 통한 요청 간 데이터 공유
- **환경**: 설정 파일의 비밀번호, git에 추적되는 비밀 파일

## 3. 코드 품질·보안 (SonarQube 관점)

- **Vulnerability / Security Hotspot**: 검토가 필요한 민감 코드(정규식, 쿠키, CORS, 암호화, 동적 실행)
- **Bug**: null 참조, `await` 누락, 처리하지 않은 Promise, 리소스 미해제
- **Code Smell**: 높은 인지 복잡도(함수당 15 초과), 중복 코드, 죽은 코드, `any`와 무분별한 `eslint-disable`
- **Quality Gate**: 신규 코드의 커버리지 80% 이상, 중복 3% 이하, 신규 이슈 0건

## 4. 오픈소스 구성요소 (Black Duck 관점)

- **알려진 취약점(CVE)**: 직접·전이 의존성, 수정 버전과 업그레이드 경로
- **라이선스**: GPL, AGPL, LGPL, SSPL 등 의무가 있는 라이선스, 라이선스 미표기
- **운영 위험**: 유지보수 중단, deprecated, 잠금 파일 누락, 과도한 버전 범위
- **공급망**: 설치 스크립트(`postinstall`), 이름을 흉내 낸 패키지, `@latest`로 실행하는 도구

## 5. 스캐너 실행 (설치되어 있을 때만)

`command -v`로 확인하고, 설정 파일(`sonar-project.properties` 등)과 CI 설정도 확인한다. 스캐너를 내려받아 설치하지 않는다. 토큰은 환경 변수로만 쓰고 출력하지 않는다.

| 도구 | 실행 |
|---|---|
| 의존성 | `npm audit --json` |
| Fortify | `sourceanalyzer -b <id> <src>` 후 `sourceanalyzer -b <id> -scan -f <결과>.fpr` |
| SonarQube | `sonar-scanner` |
| Black Duck | 프로젝트에 설정된 Detect 또는 Bridge CLI |

실행하지 못한 도구는 보고서에 `미실행`과 이유를 적는다. 1~4번은 Claude의 코드 검토이며 **정식 도구의 스캔 결과나 인증을 대신하지 않는다.**

## 보고 형식

1. **요약**: 점검 범위, 심각도별 건수, 가장 먼저 고칠 항목
2. **발견 사항**(심각도순)

   | 심각도 | 분류 | 위치 | 문제 | 악용 시나리오 | 해결 방법 |
   |---|---|---|---|---|---|

   심각도: Critical / High / Medium / Low. 분류 예: `A01`, `SAST`, `Quality`, `SCA`
3. **확인 필요**: 코드만으로 판단할 수 없는 항목
4. **실행 결과**: 도구별 실행·미실행
5. **점검하지 못한 범위**

마지막에 어떤 항목을 수정할지 사용자에게 묻는다.
