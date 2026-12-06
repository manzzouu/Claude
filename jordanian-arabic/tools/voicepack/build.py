#!/usr/bin/env python3
"""Record every phrase in strings.json with a natural voice and pack the clips for the app.

    python3 tools/voicepack/build.py --provider openai --voices coral,ash      # OpenAI gpt-4o-mini-tts, told to speak like a native of Amman
    python3 tools/voicepack/build.py --provider azure --region southeastasia --voices sana,taim   # Azure's ar-JO neural voices

Keys: OPENAI_API_KEY or AZURE_SPEECH_KEY. In a Claude cloud session either can instead be saved as a network secret for
api.openai.com (Authorization: Bearer) or <region>.tts.speech.microsoft.com (Ocp-Apim-Subscription-Key); the proxy adds it. Clips are cached in
tools/voicepack/cache, so a run can be stopped and resumed, and only new phrases are recorded after content changes.
Output: audio/manifest.json, audio/<voice>/index.json, audio/<voice>/p<N>.bin (each pack about 1.5 MB).
The free F0 tier allows 0.5 million characters a month; the whole course is roughly 70,000 characters per voice.
"""
import argparse, json, os, sys, time, threading, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from xml.sax.saxutils import escape

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(os.path.dirname(HERE))
VOICES = {"sana": ("ar-JO-SanaNeural", "Sana", "f"), "taim": ("ar-JO-TaimNeural", "Taim", "m"),
          "coral": ("coral", "Lina", "f"), "nova": ("nova", "Rania", "f"), "shimmer": ("shimmer", "Dana", "f"),
          "ash": ("ash", "Omar", "m"), "echo": ("echo", "Zaid", "m"), "onyx": ("onyx", "Hamzeh", "m")}
OPENAI_URL = "https://api.openai.com/v1/audio/speech"
OPENAI_MODEL = "gpt-4o-mini-tts"
OPENAI_SAY = ("You are a native speaker from Amman, Jordan, talking in everyday Jordanian Ammiya (Levantine), never Modern Standard "
              "Arabic. The text is already spelled the way people in Amman say it, with short vowels marked: read every letter and "
              "vowel exactly as written and do not 'correct' it to Fusha. Join the words smoothly as one natural breath, with the "
              "stress and intonation a Jordanian would use; a hamza or long a after a prefix like bi- or li- flows straight on "
              "(bita'kul, not bi-ta-a-kul). Speak warmly, clearly and a little slowly, like a friendly teacher talking to a learner. "
              "Say only the text.")
PACK = 1_500_000


def vp_key(t):
    """FNV-1a 32-bit over UTF-16 code units, identical to vpKey() in js/voicepack.js."""
    h = 0x811C9DC5
    b = t.encode("utf-16-le")
    for i in range(0, len(b), 2):
        h ^= b[i] | (b[i + 1] << 8)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return "%08x" % h


def ssml(text, voice, rate):
    return ('<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="ar-JO">'
            '<voice name="%s"><prosody rate="%s">%s</prosody></voice></speak>' % (voice, rate, escape(text))).encode("utf-8")


def request(prov, url, key, text, voice, rate):
    if prov == "openai":
        sp = 0.94 if rate == "-4%" else max(0.25, min(4.0, 1 + float(rate.rstrip("%")) / 100))
        body = json.dumps({"model": OPENAI_MODEL, "voice": voice, "input": text, "instructions": OPENAI_SAY,
                           "response_format": "mp3", "speed": sp}).encode("utf-8")
        req = urllib.request.Request(url, data=body, method="POST")
        req.add_header("Content-Type", "application/json")
        req.add_header("Authorization", "Bearer " + (key or "proxy-injected"))
    else:
        req = urllib.request.Request(url, data=ssml(text, voice, rate), method="POST")
        req.add_header("Content-Type", "application/ssml+xml")
        req.add_header("X-Microsoft-OutputFormat", "audio-24khz-48kbitrate-mono-mp3")
        if key:
            req.add_header("Ocp-Apim-Subscription-Key", key)
    req.add_header("User-Agent", "voicepack-builder")
    return req


def synth(prov, url, key, text, voice, rate, path, lock, stats):
    for attempt in range(8):
        req = request(prov, url, key, text, voice, rate)
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                data = r.read()
            if len(data) < 200:
                raise RuntimeError("short audio")
            with open(path + ".tmp", "wb") as f:
                f.write(data)
            os.replace(path + ".tmp", path)
            with lock:
                stats["ok"] += 1
            return
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                msg = e.read()[:300].decode("utf-8", "replace")
                print("%s refused the key (HTTP %d): %s" % (prov, e.code, msg), file=sys.stderr, flush=True)
                os._exit(2)
            wait = float(e.headers.get("Retry-After") or 0) or min(60, 2 ** attempt)
            time.sleep(wait)
        except Exception:
            time.sleep(min(30, 2 ** attempt))
    with lock:
        stats["fail"] += 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--provider", default="openai", choices=["openai", "azure"])
    ap.add_argument("--region", default="southeastasia", help="Azure region")
    ap.add_argument("--voices", default="", help="comma list; default coral,ash for openai and sana,taim for azure")
    ap.add_argument("--rate", default="-4%", help="SSML prosody rate; slightly slower suits learners")
    ap.add_argument("--workers", type=int, default=3)
    ap.add_argument("--strings", default=os.path.join(HERE, "strings.json"))
    ap.add_argument("--limit", type=int, default=0, help="record only the first N phrases (for a test run)")
    ap.add_argument("--cache", default=os.path.join(HERE, "cache"))
    ap.add_argument("--out", default=os.path.join(APP, "audio"))
    ap.add_argument("--pack-only", action="store_true", help="skip recording, only pack the cached clips")
    a = ap.parse_args()
    texts = json.load(open(a.strings, encoding="utf-8"))
    if a.limit:
        texts = texts[: a.limit]
    if a.provider == "openai":
        key, url, voices = os.environ.get("OPENAI_API_KEY", ""), OPENAI_URL, a.voices or "coral,ash"
    else:
        key, url, voices = os.environ.get("AZURE_SPEECH_KEY", ""), "https://%s.tts.speech.microsoft.com/cognitiveservices/v1" % a.region, a.voices or "sana,taim"
    mp = os.path.join(a.out, "manifest.json")
    man = json.load(open(mp)) if os.path.exists(mp) else {"voices": {}}
    man.setdefault("voices", {})
    for v in voices.split(","):
        vname, label, g = VOICES[v]
        cdir = os.path.join(a.cache, v)
        os.makedirs(cdir, exist_ok=True)
        todo = [t for t in texts if not os.path.exists(os.path.join(cdir, vp_key(t) + ".mp3"))]
        print("%s: %d phrases, %d to record" % (label, len(texts), len(todo)), flush=True)
        lock, stats = threading.Lock(), {"ok": 0, "fail": 0}
        if a.pack_only:
            todo = []
        with ThreadPoolExecutor(a.workers) as ex:
            for t in todo:
                ex.submit(synth, a.provider, url, key, t, vname, a.rate, os.path.join(cdir, vp_key(t) + ".mp3"), lock, stats)
        print("  recorded %d, failed %d" % (stats["ok"], stats["fail"]), flush=True)
        # pack
        odir = os.path.join(a.out, v)
        os.makedirs(odir, exist_ok=True)
        for f in os.listdir(odir):
            if f.endswith(".bin"):
                os.unlink(os.path.join(odir, f))
        idx, n, off, cur = {}, 0, 0, open(os.path.join(odir, "p0.bin"), "wb")
        for t in texts:
            k = vp_key(t)
            fp = os.path.join(cdir, k + ".mp3")
            if not os.path.exists(fp) or k in idx:
                continue
            data = open(fp, "rb").read()
            if off and off + len(data) > PACK:
                cur.close(); n += 1; off = 0
                cur = open(os.path.join(odir, "p%d.bin" % n), "wb")
            cur.write(data)
            idx[k] = [n, off, len(data)]
            off += len(data)
        cur.close()
        json.dump(idx, open(os.path.join(odir, "index.json"), "w"), separators=(",", ":"))
        man["voices"][v] = {"label": label, "g": g, "n": len(idx)}
        print("  packed %d clips into %d packs" % (len(idx), n + 1), flush=True)
    json.dump(man, open(mp, "w"), indent=1)


if __name__ == "__main__":
    main()
