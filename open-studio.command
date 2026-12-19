#!/bin/bash
cd "$(dirname "$0")" || exit 1
PORT=8000
echo "Starting Grill & Chill Instagram Studio at http://localhost:$PORT/"
echo "Close this window when you are done."
(sleep 1 && open "http://localhost:$PORT/") &
python3 -m http.server "$PORT"
