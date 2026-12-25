#!/usr/bin/env bash
# Serve the study hub locally. Usage: ./serve.sh [port]
port="${1:-8000}"
echo "Serving at http://localhost:${port}  (Ctrl+C to stop)"
exec python3 -m http.server "${port}"
