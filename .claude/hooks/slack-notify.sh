#!/usr/bin/env bash
# Claude Code hook 입력(stdin JSON)을 받아 Slack 웹훅으로 알림을 보낸다.
#
# 환경 변수
#   SLACK_WEBHOOK_URL  (필수) Slack Incoming Webhook URL
#   SLACK_NOTIFY_ENABLED (선택) "false"이면 알림을 보내지 않는다
#   SLACK_MENTION_ID   (선택) 멘션할 Slack 멤버 ID (U로 시작). 모바일 푸시를 확실히 받고 싶을 때 사용
#
# 알림 실패가 Claude Code 작업에 영향을 주지 않도록 항상 exit 0으로 끝낸다.
# 작업 완료 알림에는 마지막 응답의 첫 줄(최대 100자)이 요약으로 전송된다.
# 코드 블록은 건너뛰고 URL과 흔한 토큰 형식은 가리지만, 모든 비밀값을 걸러내지는 못한다.

input=$(cat)

# 설정을 지우지 않고 알림만 끌 수 있도록 하는 스위치. 값이 없으면 켜진 것으로 본다.
[[ "${SLACK_NOTIFY_ENABLED:-}" == "false" ]] && exit 0

if [[ -z "${SLACK_WEBHOOK_URL:-}" ]]; then
  echo "slack-notify: SLACK_WEBHOOK_URL이 설정되지 않아 알림을 건너뜁니다." >&2
  exit 0
fi

# 웹훅 URL 오타로 다른 곳에 전송되는 것을 막는다.
if [[ "$SLACK_WEBHOOK_URL" != https://hooks.slack.com/* ]]; then
  echo "slack-notify: SLACK_WEBHOOK_URL이 https://hooks.slack.com/ 으로 시작하지 않습니다." >&2
  exit 0
fi

# jq가 없으면 아무 표시 없이 알림이 빠지므로 원인을 알린다.
if ! command -v jq >/dev/null; then
  echo "slack-notify: jq를 찾을 수 없어 알림을 건너뜁니다. jq를 설치하거나 PATH를 확인하세요." >&2
  exit 0
fi

project=$(basename "${CLAUDE_PROJECT_DIR:-$PWD}")

payload=$(jq -c \
  --arg project "$project" \
  --arg mention "${SLACK_MENTION_ID:-}" \
  --arg time "$(date '+%Y-%m-%d %H:%M')" '
  # Slack 제어 문자 이스케이프
  def esc: gsub("&"; "&amp;") | gsub("<"; "&lt;") | gsub(">"; "&gt;");

  # 마크다운 기호를 걷어내고 민감할 수 있는 값은 가린다.
  def clean:
    gsub("\\[(?<t>[^\\]]*)\\]\\([^)]*\\)"; .t)
    | gsub("https?://\\S+"; "(링크)")
    | gsub("(sk-|ghp_|github_pat_|xox[a-z]-|AKIA)[A-Za-z0-9_-]+"; "(비밀값)")
    | sub("^\\s*(#{1,6}|>|[-*+]|[0-9]+\\.)\\s+"; "")
    | gsub("\\*\\*|`"; "")
    | sub("^\\s+"; "") | sub("\\s+$"; "");

  # 코드 블록·표·구분선을 제외한 첫 번째 줄을 100자까지 사용한다.
  def summary:
    reduce ((. // "") | split("\n")[]) as $line ({code: false, text: ""};
      if ($line | test("^\\s*```")) then .code |= not
      elif .code or .text != "" or ($line | test("^\\s*(\\||---)")) then .
      else .text = ($line | clean) end)
    | .text
    | if length > 100 then .[0:100] + "…" else . end;

  (if .hook_event_name == "Stop" then
     {icon: ":white_check_mark:",
      detail: (.last_assistant_message | summary | if . == "" then "" else "\n요약: " + esc end),
      status: ("작업 완료"
        + (if ([.background_tasks[]? | select(.status == "running")] | length) > 0
           then " (백그라운드 작업 실행 중)" else "" end))}
   elif .notification_type == "permission_prompt" then
     {icon: ":lock:", status: "권한 요청",
      detail: ("\n내용: " + ((.message // "Claude가 권한을 기다리고 있습니다.") | esc))}
   else empty end) as $e
  # 읽기 쉽도록 상태·프로젝트·시간을 한 줄씩 나눈다.
  | {text: (
      (if $mention != "" then "<@" + $mention + "> " else "" end)
      + $e.icon + " *상태: " + $e.status + "*\n프로젝트: " + ($project | esc)
      + "\n시간: " + $time + $e.detail
    )}
' <<<"$input" 2>/dev/null)

# 대상이 아닌 이벤트이거나 입력을 해석할 수 없으면 아무것도 보내지 않는다.
[[ -z "$payload" ]] && exit 0

# URL이 프로세스 목록에 남지 않도록 curl 설정을 stdin으로 전달한다.
# 잘못된 URL은 302로 응답하는데 curl은 이를 실패로 보지 않으므로 상태 코드를 직접 확인한다.
status=$(printf 'url = "%s"\n' "$SLACK_WEBHOOK_URL" |
  curl --config - --silent --max-time 5 \
    --header 'Content-Type: application/json' \
    --data "$payload" --output /dev/null --write-out '%{http_code}')

if [[ "$status" != 200 ]]; then
  echo "slack-notify: Slack 전송에 실패했습니다 (HTTP $status). 웹훅 URL과 네트워크를 확인하세요." >&2
fi

exit 0
