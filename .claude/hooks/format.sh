#!/usr/bin/env bash
# Claude Code가 파일을 저장(Edit/Write)한 뒤, 해당 파일만 .prettierrc 기준으로 포맷한다.

root="${CLAUDE_PROJECT_DIR:-$PWD}"

if ! command -v jq >/dev/null; then
  echo "format: jq를 찾을 수 없어 포맷팅을 건너뜁니다." >&2
  exit 1
fi

file=$(jq -r '.tool_input.file_path // empty')

# 프로젝트 안의 코드 파일만 대상으로 한다.
[[ -f "$file" && "$file" == "$root"/* && "$file" != */node_modules/* ]] || exit 0
case "$file" in
  *.ts | *.tsx | *.js | *.jsx | *.mjs | *.cjs | *.css) ;;
  *) exit 0 ;;
esac

prettier="$root/node_modules/.bin/prettier"
if [[ ! -x "$prettier" ]]; then
  echo "format: Prettier가 설치되어 있지 않습니다. npm install을 실행하세요." >&2
  exit 1
fi

# exit 2로 끝내면 오류 내용(문법 오류 등)이 Claude에게 전달된다.
cd "$root" && "$prettier" --write --log-level warn "$file" >&2 || exit 2
