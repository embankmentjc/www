#!/usr/bin/env bash
# Re-render pages and rewrite their section registries (`pages/sections/sync.test.tsx`).
# Usage: pnpm sections:sync <key|path>… (or `all`)
set -euo pipefail
[ $# -gt 0 ] || { echo "Usage: $0 <key|path>… (or all)" >&2; exit 1; }
SECTIONS_SYNC="$*" exec npx vitest run pages/sections/sync.test.tsx
