# Recorded native voices

The app plays a real recording for every phrase that has one and falls back to the browser or Claude voice for the
rest. Recordings ship with the app as packs in `audio/`; the page never holds a key.

Two providers are supported:

- **OpenAI `gpt-4o-mini-tts`** (default). It is told to speak as a native of Amman in everyday Ammiya, to read the
  dialect spelling exactly as written and to join words in one natural breath (بتآكل as *bita'kul*, never
  *bi-ta-a-kul*). Voices: `coral`, `nova`, `shimmer` (female) and `ash`, `echo`, `onyx` (male).
- **Azure** Jordanian neural voices, Sana (`sana`) and Taim (`taim`).

## Make or refresh the recordings

1. Get a key: an OpenAI API key (starts with `sk-`), or an Azure **Speech** resource key and its region.
   In a Claude cloud session, save it as the environment's network secret for `api.openai.com`
   (Authorization: Bearer) or `<region>.tts.speech.microsoft.com` (Ocp-Apim-Subscription-Key) instead of an
   environment variable.
2. Collect the phrases while the app is served on port 8765:
   `python3 -m http.server 8765 &` then `node tools/voicepack/collect.js > tools/voicepack/strings.json`
3. Record and pack:
   `OPENAI_API_KEY=... python3 tools/voicepack/build.py --provider openai --voices coral,ash`
   or `AZURE_SPEECH_KEY=... python3 tools/voicepack/build.py --provider azure --region southeastasia --voices sana,taim`
   Try `--limit 20` first to hear a sample. Clips are cached, so later runs only record new phrases, and voices from
   both providers can sit side by side in `audio/manifest.json`.
4. Publish `audio/manifest.json` and everything under `audio/` with the app.

The course is about 3,500 phrases and 70,000 characters per voice. Each voice adds roughly 30 MB of audio.
