"""Turns the PNG tiles from prerender.js into lossless WebP files (same pixels, about a sixth of the size),
shares one file between seasons that look identical, and writes js/tilemap.js.
Usage: python3 towebp.py <png dir> <app dir>"""
import os, sys, re, hashlib, json
from PIL import Image
src, app = sys.argv[1], sys.argv[2]
dst = os.path.join(app, "tiles"); os.makedirs(dst, exist_ok=True)
for f in os.listdir(dst):
    if f.endswith(".webp"): os.remove(os.path.join(dst, f))
ver = re.search(r'var PXR_VER = "([^"]+)"', open(os.path.join(app, "js/pxraster.js")).read()).group(1)
man, seen = {}, {}
for f in sorted(os.listdir(src)):
    if not f.endswith(".png"): continue
    im = Image.open(os.path.join(src, f)); h = hashlib.sha1(im.tobytes()).hexdigest()[:10]
    if h not in seen:
        im.save(os.path.join(dst, h + ".webp"), "WEBP", lossless=True, method=6, quality=100); seen[h] = h + ".webp"
    man[f[:-4]] = "tiles/" + seen[h]
open(os.path.join(app, "js/tilemap.js"), "w").write(
    "/* pre-drawn street tiles shipped with the app (made by tools/tiles). Keys are place-layer-season. */\n"
    "var PXR_FILES = { v: \"%s\", m: %s };\n" % (ver, json.dumps(man, separators=(",", ":"), sort_keys=True)))
print(len(man), "tiles,", len(seen), "files")
