# Recorded native voices

The app plays a real recording for every phrase that has one and falls back to the browser or Claude voice for the
rest. Recordings ship with the app as packs in `audio/`; the page never holds a key.

Two providers are supported:

- **OpenAI `gpt-4o-mini-tts`** (default). It is told to speak as a young native of Amman in everyday Ammiya, read ق
  as a hard g, and join words in one natural breath (بتاكل as *bitākul*, never *bi-tā-kul*). Vowel marks are removed
  before sending, which sounds more fluent, so phrases that differ only in marks share one clip. The shipped voices
  are Lina (`marin`) and Omar (`cedar`); `coral`, `nova`, `shimmer`, `ash`, `echo` and `onyx` also work.
- **Azure** Jordanian neural voices, Sana (`sana`) and Taim (`taim`).

## Make or refresh the recordings

1. Get a key: an OpenAI API key (starts with `sk-`), or an Azure **Speech** resource key and its region.
   In a Claude cloud session, save it as the environment's network secret for `api.openai.com`
   (Authorization: Bearer) or `<region>.tts.speech.microsoft.com` (Ocp-Apim-Subscription-Key) instead of an
   environment variable.
2. Collect the phrases while the app is served on port 8765:
   `python3 -m http.server 8765 &` then `node tools/voicepack/collect.js > tools/voicepack/strings.json`
3. Record and pack:
   `OPENAI_API_KEY=... python3 tools/voicepack/build.py --provider openai --voices marin,cedar`
   or `AZURE_SPEECH_KEY=... python3 tools/voicepack/build.py --provider azure --region southeastasia --voices sana,taim`
   Try `--limit 20` first to hear a sample. Clips are cached, so later runs only record new phrases, and voices from
   both providers can sit side by side in `audio/manifest.json`.
4. Publish `audio/manifest.json` and everything under `audio/` with the app.

The course is about 3,500 phrases (3,300 once vowel marks are ignored), about 50,000 characters and two hours of
speech per voice; with OpenAI that cost about $2.30 a voice. Before packing, each clip has its silent ends trimmed
and is re-encoded as 32 kbps mono (`--kbps`, needs ffmpeg), so a voice ships in about 32 MB. If credit runs out the
tool stops, packs what it has, and a later run records only the missing phrases.
