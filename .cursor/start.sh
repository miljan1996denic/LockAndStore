#!/usr/bin/env bash
# Serve the static site on every Cloud Agent boot.
# Idempotent: only launches a server if port 8000 is not already serving,
# then waits for readiness and returns so startup completes cleanly.
set -euo pipefail

PORT=8000
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOG=/tmp/static-server.log

if ! curl -sf -o /dev/null "http://localhost:${PORT}/" 2>/dev/null; then
  nohup python3 -m http.server "${PORT}" --bind 0.0.0.0 --directory "${ROOT}" > "${LOG}" 2>&1 &
fi

for _ in $(seq 1 15); do
  if curl -sf -o /dev/null "http://localhost:${PORT}/" 2>/dev/null; then
    echo "static-server ready on http://localhost:${PORT}/ (serving ${ROOT})"
    exit 0
  fi
  sleep 1
done

echo "static-server failed to become ready on port ${PORT}" >&2
cat "${LOG}" >&2 || true
exit 1
