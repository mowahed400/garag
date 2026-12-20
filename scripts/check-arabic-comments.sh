#!/usr/bin/env bash
# Fail if any code comment contains Arabic text. Comments must be English.
# Arabic inside strings, i18n files and templates' visible text is fine.
#   scripts/check-arabic-comments.sh           scan the whole source tree
#   scripts/check-arabic-comments.sh --staged  scan only lines added in the index (pre-commit)
set -uo pipefail
export LC_ALL=C.UTF-8
AR='[\x{0600}-\x{06FF}\x{0750}-\x{077F}\x{08A0}-\x{08FF}\x{FB50}-\x{FDFF}\x{FE70}-\x{FEFF}]'
# Comment markers: // /* * (docblock line) <!-- {{-- # (line start)
RE="(//|/\*|<!--|\{\{--|^\s*\*|^\s*#).*$AR"
EXT='[.](php|ts|tsx|js|vue|css|sh)$'

if [[ "${1:-}" == "--staged" ]]; then
  hits=$(git diff --cached -U0 --diff-filter=ACM --no-color | awk -v re="$EXT" '
    /^\+\+\+ b\// { f = substr($0, 7); next }
    /^@@/ { split($3, a, ","); n = substr(a[1], 2) + 0; next }
    /^\+/ { if (f ~ re) print f ":" n ":" substr($0, 2); n++ }
  ' | grep -P "^[^:]+:[0-9]+:.*$RE")
else
  hits=$(git ls-files -co --exclude-standard | grep -E "$EXT" | grep -vE '^(vendor|node_modules|public/build)/' \
    | xargs -d '\n' grep -nP "$RE" 2>/dev/null)
fi

if [[ -n "$hits" ]]; then
  echo "Arabic text found in code comments (comments must be English):" >&2
  echo "$hits" >&2
  echo "$(echo "$hits" | wc -l) line(s)." >&2
  exit 1
fi
