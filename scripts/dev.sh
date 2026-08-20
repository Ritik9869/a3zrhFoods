#!/usr/bin/env bash
# Reliable dev startup: one server, clean .next cache (prevents vendor-chunk errors).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PORT="${PORT:-3001}"
HOST="${HOST:-127.0.0.1}"

echo "→ Stopping any existing dev server on port ${PORT}..."
lsof -ti:"${PORT}" 2>/dev/null | xargs kill -9 2>/dev/null || true

echo "→ Clearing .next cache..."
rm -rf .next

echo "→ Starting Next.js dev server at http://${HOST}:${PORT}"
exec npx next dev --hostname "${HOST}" --port "${PORT}"
