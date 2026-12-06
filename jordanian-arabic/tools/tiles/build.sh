#!/bin/sh
# Redraw the shipped street tiles after any change to place art (and after raising PXR_VER in js/pxraster.js).
# Needs node + playwright and python3 + Pillow. Run from anywhere.
set -e
APP=$(cd "$(dirname "$0")/../.." && pwd); TMP=$(mktemp -d)
(cd "$APP" && python3 -m http.server 8799 >/dev/null 2>&1 & echo $! > "$TMP/pid")
for i in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null http://localhost:8799/index.html && break; sleep 1; done
trap 'kill $(cat "$TMP/pid") 2>/dev/null; rm -rf "$TMP"' EXIT
node "$APP/tools/tiles/prerender.js" http://localhost:8799/index.html "$TMP/png"
python3 "$APP/tools/tiles/towebp.py" "$TMP/png" "$APP"
