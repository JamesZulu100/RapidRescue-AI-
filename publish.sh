#!/usr/bin/env bash
# Rebuild the site and (re)start the production server on port 3000.
# Uses npm/node instead of bun (bun has tempdir issues in this sandbox).
set -euo pipefail
cd "$(dirname "$0")"

umask 002
mkdir -p .run

# Install deps and build
npm install
npx vite build

# Kill any existing server on port 3000
for _ in $(seq 1 25); do
  pids=$(lsof -t -iTCP:3000 -sTCP:LISTEN 2>/dev/null || true)
  if [ -z "$pids" ]; then break; fi
  kill "$pids" 2>/dev/null || true
  sleep 0.2
done

# Start the node server
setsid nohup node node-serve.mjs > .run/server.log 2>&1 < /dev/null &

# Wait for the new server to answer
for _ in $(seq 1 50); do
  if curl -sf -o /dev/null http://localhost:3000; then
    echo "site published; serving on port 3000"
    exit 0
  fi
  sleep 0.2
done
echo "warning: published, but the server isn't responding — check .run/server.log" >&2
exit 1