#!/usr/bin/env python3
"""Clean the recorded clips and pack them again, without recording anything.

    python3 tools/voicepack/fix.py                 # all voices in audio/manifest.json
    python3 tools/voicepack/fix.py --report bad.txt

The speech model sometimes says a phrase, pauses, then says it again two or three times, so a three-letter word could
last six seconds. For every clip this tool:
  1. finds the stretches of speech (ffmpeg silencedetect);
  2. if the clip is far longer than the phrase needs and the first take already covers the phrase, keeps only that take;
  3. drops a clip that is still far too long or far too short, and lets the other voice's good clip stand in for it;
  4. measures the speaking pace (Arabic letters per second) and stores it in the index, so the app can play every
     clip at the same comfortable pace (js/voicepack.js).
Index entries become [pack, offset, length, pace*10] or, for a stand-in, [pack, offset, length, pace*10, "voice"].
"""
import argparse, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from build import vp_key, DIAC, TRIM, PACK  # noqa: E402

AR = re.compile("[ء-ي]")


def letters(t):
    return len(AR.findall(t))


def expected(t):
    """Seconds a phrase needs at a relaxed native pace, with room for commas."""
    return 0.35 + letters(t) / 6.4 + 0.25 * len(re.findall("[،,.!?؟:]", t[:-1]))


def probe(path):
    """Speech stretches [(start, end)] and total length, after the silent ends are trimmed."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", TRIM + ",silencedetect=n=-40dB:d=0.28", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    dur = 0.0
    for m in re.finditer(r"time=(\d+):(\d+):([\d.]+)", r):
        dur = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    sil, cur = [], None
    for line in r.splitlines():
        m = re.search(r"silence_start: ([\d.]+)", line)
        if m:
            cur = float(m.group(1))
        m = re.search(r"silence_end: ([\d.]+)", line)
        if m and cur is not None:
            sil.append((cur, float(m.group(1)))); cur = None
    if cur is not None:
        sil.append((cur, dur))
    segs, t = [], 0.0
    for a, b in sil:
        if a > t:
            segs.append((t, a))
        t = b
    if t < dur - 0.05:
        segs.append((t, dur))
    return segs, dur


def decide(t, segs, dur):
    """(cut_at or None, verdict) for one clip."""
    E = expected(t)
    multi = bool(re.search("[،,.!?؟:]", t.strip()[:-1]))
    if dur <= max((1.8 if multi else 1.45) * E, E + 0.6) or len(segs) < 2:
        return None, "ok" if dur <= 2.4 * E + 0.6 else "long"
    # keep takes until they cover most of what the phrase needs, then stop at the next pause
    need = (0.6 if multi else 0.42) * E
    for i, (a, b) in enumerate(segs[:-1]):
        if b >= need:
            gap = segs[i + 1][0] - b
            if gap >= 0.3 and b <= 1.8 * E + 0.4:
                return b + 0.08, "cut"
            break
    return None, "long"


def clean(src, dst, cut, kbps):
    af = TRIM + (",atrim=0:%.3f,afade=t=out:st=%.3f:d=0.06" % (cut, max(0, cut - 0.06)) if cut else "")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-af", af, "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame",
                    "-b:a", "%dk" % kbps, dst + ".tmp.mp3"], check=True)
    os.replace(dst + ".tmp.mp3", dst)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--strings", default=os.path.join(HERE, "strings.json"))
    ap.add_argument("--cache", default=os.path.join(HERE, "cache"))
    ap.add_argument("--out", default=os.path.join(APP, "audio"))
    ap.add_argument("--kbps", type=int, default=32)
    ap.add_argument("--report", default="")
    a = ap.parse_args()
    texts = json.load(open(a.strings, encoding="utf-8"))
    mp = os.path.join(a.out, "manifest.json")
    man = json.load(open(mp))
    voices = list(man["voices"])
    res = {}
    for v in voices:
        cdir, fdir = os.path.join(a.cache, v), os.path.join(a.cache, v + "-fix")
        os.makedirs(fdir, exist_ok=True)
        jobs = [t for t in texts if os.path.exists(os.path.join(cdir, vp_key(t) + ".mp3"))]

        def one(t):
            src = os.path.join(cdir, vp_key(t) + ".mp3")
            segs, dur = probe(src)
            cut, verdict = decide(t, segs, dur)
            dst = os.path.join(fdir, vp_key(t) + ".mp3")
            clean(src, dst, cut, a.kbps)
            d = min(cut, dur) if cut else dur
            if verdict == "cut" and d > 2.4 * expected(t) + 0.6:
                verdict = "long"
            if d < 0.22 * letters(t) / 6.4:
                verdict = "short"
            return t, verdict, d
        with ThreadPoolExecutor(os.cpu_count() or 4) as ex:
            res[v] = {t: (vd, d) for t, vd, d in ex.map(one, jobs)}
        c = {}
        for vd, _ in res[v].values():
            c[vd] = c.get(vd, 0) + 1
        print(v, c, flush=True)
    # pack, with the other voice standing in for a bad clip
    good = lambda v, t: t in res[v] and res[v][t][0] in ("ok", "cut")
    packed = {}
    for v in voices:
        fdir, odir = os.path.join(a.cache, v + "-fix"), os.path.join(a.out, v)
        for f in os.listdir(odir):
            if f.endswith(".mp3"):
                os.unlink(os.path.join(odir, f))
        idx, seen, n, off, cur = {}, {}, 0, 0, open(os.path.join(odir, "p0.mp3"), "wb")
        for t in texts:
            k = vp_key(t)
            if k in idx or not good(v, t):
                continue
            data = open(os.path.join(fdir, k + ".mp3"), "rb").read()
            pace = int(round(10 * letters(t) / max(0.3, res[v][t][1]))) if letters(t) >= 6 else 0
            h = hash(data)
            if h in seen:
                idx[k] = seen[h][:3] + [pace]
                continue
            if off and off + len(data) > PACK:
                cur.close(); n += 1; off = 0
                cur = open(os.path.join(odir, "p%d.mp3" % n), "wb")
            cur.write(data)
            idx[k] = seen[h] = [n, off, len(data), pace]
            off += len(data)
        cur.close()
        packed[v] = idx
        print("  %s: packed %d good clips into %d packs" % (v, len(idx), n + 1), flush=True)
    bad = []
    for v in voices:
        for t in texts:
            k = vp_key(t)
            if k in packed[v]:
                continue
            for o in voices:
                if o != v and k in packed[o] and len(packed[o][k]) == 4:
                    packed[v][k] = packed[o][k] + [o]
                    break
            else:
                if t in res[v]:
                    bad.append("%s\t%s\t%.1fs\t%s" % (v, res[v][t][0], res[v][t][1], t))
        json.dump(packed[v], open(os.path.join(a.out, v, "index.json"), "w"), separators=(",", ":"))
        man["voices"][v]["n"] = len(packed[v])
    json.dump(man, open(mp, "w"), indent=1)
    print("no usable clip in any voice: %d" % len(bad))
    if a.report:
        open(a.report, "w", encoding="utf-8").write("\n".join(bad))


if __name__ == "__main__":
    main()
