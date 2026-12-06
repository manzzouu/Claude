# Recorded Jordanian voices

The app plays a real recording for every phrase that has one and falls back to the browser or Claude voice for the
rest. The recordings come from Azure's Jordanian neural voices, Sana (female) and Taim (male), and ship with the app
as packs in `audio/`. The page never holds the Azure key.

## Make or refresh the recordings

1. Create an Azure **Speech** resource (the free F0 tier is enough) and copy its key and region.
2. Collect the phrases while the app is served on port 8765:
   `python3 -m http.server 8765 &` then `node tools/voicepack/collect.js > tools/voicepack/strings.json`
3. Record and pack:
   `AZURE_SPEECH_KEY=... python3 tools/voicepack/build.py --region southeastasia --voices sana,taim`
   Try `--limit 20` first to hear a sample. Clips are cached, so later runs only record new phrases.
4. Publish `audio/manifest.json` and everything under `audio/` with the app.

The course is about 3,500 phrases and 70,000 characters per voice, well inside the free tier's 500,000 characters a
month. Each voice adds roughly 30 MB of audio.
