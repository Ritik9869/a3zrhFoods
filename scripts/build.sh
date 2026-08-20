#!/usr/bin/env bash
# Production build: always from a clean cache (never mix with running dev server).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PORT="${PORT:-3001}"

if lsof -ti:"${PORT}" >/dev/null 2>&1; then
  echo "ERROR: Dev server is running on port ${PORT}."
  echo "Stop it first (Ctrl+C in that terminal), then run: npm run build"
  exit 1
fi

echo "→ Clearing .next cache..."
rm -rf .next

echo "→ Running production build..."
exec npx next build
