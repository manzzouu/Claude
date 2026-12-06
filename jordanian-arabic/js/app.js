/* APP PART 1: state, storage, mascot, effects, router, home, path, course, lesson, quiz, exam */
"use strict";
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var MAIN = $("#main");
var KEY = "nashmi-ammiyah-v1";
var INT = [0, 1, 2, 4, 8, 16, 32];
var CAP = { db: null, user: null, tts: null, dict: null, sample: null, uid: null };

/* ---------- dates ---------- */
function today() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function dnum(s) { return Math.floor(Date.parse((s || today()) + "T00:00:00Z") / 864e5); }
function dstr(n) { return new Date(n * 864e5).toISOString().slice(0, 10); }

/* ---------- state ---------- */
function fresh() {
  return { v: 1, t: 0, onb: 0, name: "", g: "", qaf: "g", tl: 1, fus: 1, en: 1, strict: 1, rate: 1, theme: "auto", lvl: 1,
    xp: 0, days: {}, done: {}, quiz: {}, exams: {}, srs: {}, daily: null, dailyDays: {}, stories: {}, plan: {}, badges: {}, notes: {},
    self30: {}, st: { listen: 0, speak: 0, ai: 0, writes: 0, reviews: 0, perfect: 0, dailyDone: 0 }, start: "", writesLog: [] };
}
var S = fresh();
function load() {
  try { var j = localStorage.getItem(KEY); if (j) S = Object.assign(fresh(), JSON.parse(j)); } catch (e) { }
  S.st = Object.assign(fresh().st, S.st || {});
  if (!S.vflow) { S.vflow = 1; if (S.rate < 1) S.rate = 1; } /* natural-speed voice is the new default */
  /* learners with progress from before the script course existed already read Arabic */
  if (S.reads == null && S.done && Object.keys(S.done).some(function (k) { return k.indexOf("abc") !== 0; })) S.reads = 1;
  if (!S.musOn2) { S.musOn2 = 1; S.mus = 1; S.hap = 1; S.snd = 1; } /* sound, music and vibration on by default (they never started on phones before) */
}
var saveTimer = null, cloudBusy = false, cloudAgain = false;
function save() {
  S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
  clearTimeout(saveTimer); saveTimer = setTimeout(cloudSave, 1500);
}
async function cloudSave() {
  if (!CAP.db || !CAP.uid) return;
  if (cloudBusy) { cloudAgain = true; return; }
  cloudBusy = true;
  try { await CAP.db.doc("data/users/" + CAP.uid + "/progress").set({ json: JSON.stringify(S), t: S.t }); } catch (e) { }
  cloudBusy = false;
  if (cloudAgain) { cloudAgain = false; cloudSave(); }
}
/* merge two progress objects: union of learning, max of counters */
function merge(a, b) {
  var o = (a.t || 0) >= (b.t || 0) ? JSON.parse(JSON.stringify(a)) : JSON.parse(JSON.stringify(b));
  var other = o.t === a.t ? b : a;
  ["done", "stories", "plan", "badges", "dailyDays", "notes"].forEach(function (k) { o[k] = Object.assign({}, other[k] || {}, o[k] || {}); });
  ["quiz", "exams"].forEach(function (k) { var x = other[k] || {}; o[k] = o[k] || {}; Object.keys(x).forEach(function (i) { o[k][i] = Math.max(o[k][i] || 0, x[i]); }); });
  var s = other.srs || {}; o.srs = o.srs || {}; Object.keys(s).forEach(function (i) { if (!o.srs[i] || (s[i].b || 0) > (o.srs[i].b || 0)) o.srs[i] = s[i]; });
  var d = other.days || {}; o.days = o.days || {}; Object.keys(d).forEach(function (i) { o.days[i] = Math.max(o.days[i] || 0, d[i]); });
  o.xp = Math.max(a.xp || 0, b.xp || 0);
  o.st = o.st || {}; var st = other.st || {}; Object.keys(st).forEach(function (i) { o.st[i] = Math.max(o.st[i] || 0, st[i]); });
  return Object.assign(fresh(), o);
}

/* ---------- capabilities ---------- */
function initCaps() {
  if (!window.claude || !window.claude.use) return;
  window.claude.use("tts").then(function (t) { CAP.tts = t; ttsLangInit(); }).catch(function () { });
  window.claude.use("dictation").then(function (d) {
    CAP.dict = d; if (!d) return;
    d.onPartial(function (e) { if (MIC.partial) MIC.partial(e.text); });
    d.onFinal(function (e) { if (MIC.final) MIC.final(e.text); });
    d.onState(function (e) { if (MIC.state) MIC.state(e.state, e.reason); });
  }).catch(function () { });
  window.claude.use("sample").then(function (s) { CAP.sample = s; if (s && location.hash.indexOf("ai") >= 0) route(); }).catch(function () { });
  Promise.all([window.claude.use("db"), window.claude.use("user")]).then(async function (r) {
    CAP.db = r[0]; CAP.user = r[1];
    if (!CAP.db || !CAP.user) return;
    try {
      CAP.uid = await CAP.user.id(); if (!CAP.uid) return;
      var snap = await CAP.db.doc("data/users/" + CAP.uid + "/progress").get();
      if (snap.exists) {
        var c = JSON.parse(snap.data().json || "{}");
        var before = JSON.stringify(S);
        S = merge(S, c);
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
        if (JSON.stringify(S) !== before) { applyPrefs(); route(); toast("Progress synced", "v"); }
        if ((c.t || 0) < S.t) cloudSave();
      } else if (S.t) cloudSave();
    } catch (e) { }
  }).catch(function () { });
}

/* ---------- audio ---------- */
/* Voices: S.voice is "auto", "claude:<voice>" or "device:<name>". Auto order:
   1) a natural Jordanian device voice (Edge: Microsoft Sana / Taim, Arabic Jordan): the closest thing to a local speaker;
   2) Claude's neural voice, asked for Jordanian Arabic (ar-JO);
   3) any natural Levantine/Arabic device voice, then whatever Arabic voice the device has. */
function arVoices() { try { return window.speechSynthesis ? speechSynthesis.getVoices().filter(function (v) { return /^ar/i.test(v.lang); }) : []; } catch (e) { return []; } }
function isNatural(v) { return /natural|online|neural|premium|enhanced|wavenet|siri/i.test(v.name); }
function rankVoice(v) {
  var s = 0;
  if (/JO/i.test(v.lang)) s += 50; else if (/LB|SY|PS/i.test(v.lang)) s += 30; else if (/SA|AE|KW|QA|BH|OM/i.test(v.lang)) s += 10;
  if (isNatural(v)) s += 40;
  if (!v.localService) s += 5;
  if (/hoda|naayf|zira|desktop|espeak/i.test(v.name)) s -= 30; /* old robotic engines */
  return s;
}
function bestDevice() { var vs = arVoices().slice().sort(function (a, b) { return rankVoice(b) - rankVoice(a); }); return vs[0] || null; }
function vMode() {
  var v = S.voice || "auto";
  if (v.indexOf("claude:") === 0 && CAP.tts) return { k: "claude", v: v.slice(7) };
  if (v.indexOf("device:") === 0) { var n = v.slice(7), d = arVoices().filter(function (x) { return x.name === n; })[0]; if (d) return { k: "device", dev: d }; }
  var b = bestDevice();
  if (b && /JO/i.test(b.lang) && isNatural(b)) return { k: "device", dev: b };
  if (CAP.tts) return { k: "claude", v: "" };
  return { k: "device", dev: b };
}
/* Claude's speech takes a region after the language when the platform knows the language */
var TTS_LANG = "ar";
function ttsLangInit() { try { if (CAP.tts && CAP.tts.languages) CAP.tts.languages().then(function (l) { if (l && l.indexOf("ar") >= 0) TTS_LANG = "ar-JO"; }).catch(function () { }); } catch (e) { } }

/* Prepare written dialect so a voice reads it as one connected, natural phrase with Jordanian sounds and stress:
   - drop the helper spellings in brackets and "a / b" alternatives;
   - dialect endings: ـِة is said -eh; هلّق is said halla';
   - Amman city ق is a glottal stop when chosen;
   - tatweel and stray symbols that make engines stop are removed, and line breaks become commas so the voice keeps flowing;
   - every phrase ends with punctuation, so the voice uses a falling statement tune or a rising question tune instead of
     the flat, clipped tune of an unpunctuated fragment. */
var Q_WORDS = /^(شو|ليش|وين|كيف|كيفك|مين|قديش|أديش|إمتى|امتى|أي|هل|بدك)$/;
/* Spellings that make a voice stumble, rewritten the way the word is actually said:
   - a word that starts with two consonants (كْتير, شْوَيّ, بْتِحْكي) has no vowel to start on, so a voice breaks it up with a
     stop ("ʔa-ktīr"); a short i on the first letter keeps it flowing (k(i)tīr, sh(i)wayy, b(i)tiħki), and a lone وْ is just w(a);
   - the dialect prefix + hamza (بِأْكُل, بْتآكُل, بِتْأَكُل) is said with a long ā and no glottal stop: bākul, btākul;
   - a hamza after the b-/t- prefix with a vowel (بِتْأَخَّر) is said softly: bitakhkhar. */
var AR_H = "ً-ْٰ";
function dialectFlow(t) {
  var H = "[" + AR_H + "]*";
  t = t.replace(new RegExp("(^|[\\s،.!?؟\"'«])(و)ْ", "g"), "$1$2");
  t = t.replace(new RegExp("(^|[\\s،.!?؟\"'«])([بتني]" + H + "(?:[تني]" + H + ")?)آ", "g"), function (m, a, pre) { return a + pre.replace(new RegExp("[" + AR_H + "]", "g"), "") + "ا"; });
  t = t.replace(new RegExp("(^|[\\s،.!?؟\"'«])([بتني]" + H + "(?:[تني]" + H + ")?)أْ", "g"), function (m, a, pre) { return a + pre.replace(new RegExp("[" + AR_H + "]", "g"), "") + "ا"; });
  t = t.replace(new RegExp("(^|[\\s،.!?؟\"'«])ب[\u0650\u0652]?([تن])[\u0650\u0652]?أ([\u064E\u064F\u0650])", "g"), "$1بِ$2$3");
  t = t.replace(new RegExp("(^|[\\s،.!?؟\"'«])([ب-ي])ْ", "g"), "$1$2ِ");
  return t;
}
function ttsText(t) {
  t = String(t || "").replace(/\([^)]*\)|\[[^\]]*\]/g, " ").replace(/\s*\/\s*[^\s\/،.!?؟]+/g, "");
  t = t.replace(/ـ/g, "").replace(/[*_#~|<>{}^=+]/g, " ").replace(/[–—]/g, "، ").replace(/\s*[\r\n]+\s*/g, "، ");
  t = t.replace(/\.{2,}|…/g, "، ");
  t = t.replace(/ِة(?=[\s،.!?؟:;"'»]|$)/g, "ِه");
  t = t.replace(/(^|\s)ه[\u064B-\u0652]*ل[\u064B-\u0652]*ق(?=[\s،.!?؟]|$)/g, "$1هَلّأ");
  t = dialectFlow(t);
  if (S.qaf === "a") t = t.replace(/ق/g, "ء");
  t = t.replace(/\s+([،,.!?؟:;])/g, "$1").replace(/\s+/g, " ").trim();
  if (!t) return t;
  if (!/[.!?؟،:]$/.test(t)) t += Q_WORDS.test(strip(t.split(" ")[0])) ? "؟" : ".";
  return t;
}
/* 0.7x on a synthetic voice stretches every sound: that is where the "stuck" robotic feel comes from. 0.82 is the slowest that still flows. */
function ttsRate(r) { r = r || S.rate || 1; return Math.max(0.8, Math.min(1.4, r * 0.95)); }
function speak(text, el, rate) {
  var r = ttsRate(rate), t = ttsText(text), m = vMode();
  $$(".say.speaking").forEach(function (x) { x.classList.remove("speaking"); });
  if (el) el.classList.add("speaking");
  var done = function () { if (el) el.classList.remove("speaking"); };
  if (!t) { done(); return Promise.resolve(); }
  if (window.VP && VP.has(t)) {
    return VP.play(t, rate || S.rate || 1).then(done).catch(function () { return webSpeak(t, r, bestDevice()).then(done); });
  }
  if (m.k === "claude") {
    var o = { language: TTS_LANG, rate: r }; if (m.v) o.voice = m.v;
    return CAP.tts.speak(t, o).then(done).catch(function (e) {
      if (e && e.code === "not_granted") { CAP.tts = null; toast("Claude's voice was switched off for this page"); return done(); }
      if (e && e.code === "stopped") return done();
      return webSpeak(t, r, bestDevice()).then(done);
    });
  }
  return webSpeak(t, r, m.dev).then(done);
}
/* Several lines as ONE reading: the next line is prepared while the current one plays, so there are no dead gaps between lines. */
var seqStop = false;
function speakLines(lines, onLine, rate) {
  seqStop = false;
  var r = ttsRate(rate), m = vMode();
  var L = lines.map(ttsText).filter(Boolean); if (!L.length) return Promise.resolve();
  if (window.VP && L.every(VP.has)) return (async function () { for (var i = 0; i < L.length && !seqStop; i++) { if (onLine) onLine(i); await VP.play(L[i], rate || S.rate || 1).catch(function () { }); if (S.vgap && i < L.length - 1 && !seqStop) await new Promise(function (r) { setTimeout(r, 1000 * VP.dur(L[i], rate) * S.vgap); }); } })();
  if (m.k === "claude" && CAP.tts) {
    var off = CAP.tts.onLine ? CAP.tts.onLine(function (e) { if (onLine) onLine(e.line); }) : null;
    var o = { language: TTS_LANG, rate: r }; if (m.v) o.voice = m.v;
    return CAP.tts.speak(L.map(function (x, i) { return { text: x, id: "l" + i }; }), o)
      .catch(function () { }).then(function () { if (off) off(); });
  }
  return (async function () { for (var i = 0; i < L.length && !seqStop; i++) { if (onLine) onLine(i); await webSpeak(L[i], r, m.dev); } })();
}
function webSpeak(text, rate, voice) {
  return new Promise(function (res) {
    try {
      if (!window.speechSynthesis) { toast("Audio isn't available in this browser"); return res(); }
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.voice = voice || bestDevice(); u.lang = (u.voice && u.voice.lang) || "ar-JO"; u.rate = rate; u.pitch = 1;
      var fin = false, end = function () { if (!fin) { fin = true; res(); } };
      u.onend = u.onerror = end;
      speechSynthesis.speak(u);
      setTimeout(end, 4000 + text.length * 160 / rate);
    } catch (e) { res(); }
  });
}
function stopSpeak() { seqStop = true; try { if (window.VP) VP.stop(); } catch (e) { } try { if (CAP.tts) CAP.tts.stop(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } }

/* ---------- microphone: dictation capability, else Web Speech, else null ---------- */
var MIC = { partial: null, final: null, state: null, rec: null, on: false };
/* Must be called straight from a click handler. Returns false if no speech input exists. */
function micStart(onPartial, onFinal, onEnd) {
  MIC.partial = onPartial; MIC.final = onFinal;
  MIC.state = function (st, reason) { if (st === "idle") { MIC.on = false; if (onEnd) onEnd(reason); } };
  if (CAP.dict) {
    MIC.on = true;
    CAP.dict.start().catch(function (e) { MIC.on = false; if (e && e.code === "not_granted") CAP.dict = null; if (onEnd) onEnd((e && e.code) || "error"); });
    return true;
  }
  var R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) return false;
  try {
    var r = new R(); r.lang = "ar-JO"; r.interimResults = true; r.continuous = false;
    r.onresult = function (ev) {
      var fin = "", par = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) { if (ev.results[i].isFinal) fin += ev.results[i][0].transcript; else par += ev.results[i][0].transcript; }
      if (par && onPartial) onPartial(par); if (fin && onFinal) onFinal(fin);
    };
    r.onerror = function (e) { MIC.on = false; if (onEnd) onEnd(e.error || "error"); onEnd = null; };
    r.onend = function () { MIC.on = false; if (onEnd) onEnd("stopped"); };
    MIC.rec = r; MIC.on = true; r.start(); return true;
  } catch (e) { return false; }
}
function micStop() { if (CAP.dict && MIC.on) { CAP.dict.stop().catch(function () { }); } else if (MIC.rec) { try { MIC.rec.stop(); } catch (e) { } } }
function hasMic() { return !!(CAP.dict || window.SpeechRecognition || window.webkitSpeechRecognition); }

/* ---------- Claude helper ---------- */
async function askJSON(prompt) {
  if (!CAP.sample) throw { code: "not_granted" };
  if (CAP.sample.json) {
    try { return await CAP.sample.json(prompt, { cache: false }); }
    catch (e) { if (e && (e.code === "not_granted" || e.code === "rate_limited")) throw e; }
  }
  var r = await CAP.sample(prompt, { cache: false });
  var m = String(r.text || "").match(/\{[\s\S]*\}/);
  if (!m) throw { code: "bad_reply" };
  return JSON.parse(m[0]);
}
function aiErr(e) {
  if (e && e.code === "not_granted") { CAP.sample = null; return "Nashmi's AI brain was switched off for this page."; }
  if (e && e.code === "rate_limited") return "Nashmi needs a short break (too many requests). Try again in a minute.";
  return "Nashmi couldn't answer that time. Try again.";
}

/* ---------- icons ---------- */
var ICONS = {
  home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z", map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15",
  cal: "M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4", year: "M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M8 14h2 M12 14h2 M16 14h0 M8 17h2 M12 17h2",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  cards: "M3 8h12v13H3z M7 4h14v13", dict: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l5 5", quote: "M4 5h16v11h-6l-4 4v-4H4z M8 9h8 M8 12h5",
  ear: "M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0 M10 9a2 2 0 0 1 4 0", mic: "M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11a7 7 0 0 0 14 0 M12 18v3",
  chat: "M4 5h16v11H9l-5 4z M8 9h8 M8 12h6", pen: "M4 20l4-1 11-11-3-3L5 16z M14 6l3 3", book: "M2 5c3-1 6-1 10 1 4-2 7-2 10-1v14c-3-1-6-1-10 1-4-2-7-2-10-1z M12 6v14",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20a6 6 0 0 1 12 0 M16 5a3 3 0 0 1 0 6 M21 20a6 6 0 0 0-4-5.6", film: "M4 4h16v16H4z M8 4v16 M16 4v16 M4 9h4 M4 15h4 M16 9h4 M16 15h4",
  trophy: "M7 4h10v5a5 5 0 0 1-10 0z M7 6H4a3 3 0 0 0 3 4 M17 6h3a3 3 0 0 1-3 4 M12 14v4 M8 21h8", flask: "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3 M7 15h10",
  gear: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2",
  fire: "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3 2-1-3 0-5 0-7z", bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  speaker: "M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6 M18.5 6.5a8 8 0 0 1 0 11", play: "M7 4l13 8-13 8z", check: "M4 12l5 5L20 6", x: "M5 5l14 14 M19 5L5 19",
  menu: "M4 6h16 M4 12h16 M4 18h16", lock: "M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4", moon: "M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z",
  star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z", left: "M15 5l-7 7 7 7", right: "M9 5l7 7-7 7",
  spark: "M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z", branch: "M6 3v12 M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M18 6a3 3 0 1 0 0-6 M18 6c0 6-12 3-12 9",
  brief: "M3 7h18v13H3z M8 7V4h8v3 M3 12h18", chain: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 3", coin: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9 9h4.5a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15 M12 7v2 M12 15v2",
  grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z", heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
  link: "M10 14l4-4 M8 11l-2 2a3 3 0 0 0 5 5l2-2 M16 13l2-2a3 3 0 0 0-5-5l-2 2", loop: "M4 12a8 8 0 0 1 14-5l2 2 M20 4v5h-5 M20 12a8 8 0 0 1-14 5l-2-2 M4 20v-5h5",
  rocket: "M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2z M8 15l-3 4h4 M16 15l3 4h-4 M12 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", shapes: "M7 3l4 7H3z M17 14a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M14 3h7v7h-7z M3 14h7v7H3z",
  copy: "M8 8h12v12H8z M4 16V4h12", flame: "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3 2-1-3 0-5 0-7z"
};
function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (ICONS[n] || ICONS.book) + '"/></svg>'; }

/* ---------- mascot: Nashmi (original chibi) ---------- */
var mid = 0;
function nashmi(mood, cls) {
  mood = mood || "happy"; var k = "m" + (++mid);
  var eyes, mouth, brows = "", arms, extra = "";
  var eye = function (x) {
    return '<g class="blink"><ellipse cx="' + x + '" cy="118" rx="12" ry="15" fill="#2b1d3a"/><ellipse cx="' + x + '" cy="122" rx="8" ry="10" fill="url(#ir' + k + ')"/>' +
      '<circle cx="' + (x - 4) + '" cy="112" r="4.5" fill="#fff"/><circle cx="' + (x + 4) + '" cy="126" r="2" fill="#fff"/></g>';
  };
  eyes = eye(78) + eye(122);
  if (mood === "think") { eyes = '<path d="M66 118q12-8 24 0" stroke="#2b1d3a" stroke-width="5" fill="none" stroke-linecap="round"/>' + eye(122); }
  if (mood === "sad") { brows = '<path d="M66 100l20 6 M134 100l-20 6" stroke="#2b1d3a" stroke-width="4" stroke-linecap="round"/>'; }
  if (mood === "wow") { brows = '<path d="M66 96q12-8 22 0 M112 96q12-8 22 0" stroke="#2b1d3a" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  mouth = {
    happy: '<path d="M90 140q10 10 20 0" stroke="#2b1d3a" stroke-width="4.5" fill="#ff7aa8" stroke-linecap="round"/>',
    wow: '<ellipse cx="100" cy="144" rx="7" ry="9" fill="#2b1d3a"/><ellipse cx="100" cy="148" rx="4" ry="3" fill="#ff7aa8"/>',
    think: '<path d="M90 144q5-4 10 0t10 0" stroke="#2b1d3a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    sad: '<path d="M90 148q10-9 20 0" stroke="#2b1d3a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M134 128q4 8 0 12q-4-4 0-12z" fill="#7fd6ff" stroke="#2b1d3a" stroke-width="2"/>',
    cheer: '<path d="M86 138q14 22 28 0z" fill="#2b1d3a" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/><path d="M93 146q7 6 14 0" fill="#ff7aa8"/>'
  }[mood] || "";
  arms = mood === "cheer" || mood === "wow"
    ? '<path d="M58 178q-22-14-24-40" stroke="#2b1d3a" stroke-width="16" stroke-linecap="round"/><path d="M58 178q-22-14-24-40" stroke="#19a35a" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="134" r="9" fill="#ffd9b8" stroke="#2b1d3a" stroke-width="3"/>' +
      '<path d="M142 178q22-14 24-40" stroke="#2b1d3a" stroke-width="16" stroke-linecap="round"/><path d="M142 178q22-14 24-40" stroke="#19a35a" stroke-width="10" stroke-linecap="round"/><circle cx="166" cy="134" r="9" fill="#ffd9b8" stroke="#2b1d3a" stroke-width="3"/>'
    : '<path d="M60 182q-12 10-8 26" stroke="#2b1d3a" stroke-width="16" stroke-linecap="round"/><path d="M60 182q-12 10-8 26" stroke="#19a35a" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M140 182q12 10 8 26" stroke="#2b1d3a" stroke-width="16" stroke-linecap="round"/><path d="M140 182q12 10 8 26" stroke="#19a35a" stroke-width="10" stroke-linecap="round"/>';
  if (mood === "cheer" || mood === "wow") extra = '<path d="M24 60l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#ffd23f" stroke="#2b1d3a" stroke-width="2.5"/><path d="M176 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#1fd1c1" stroke="#2b1d3a" stroke-width="2.5"/>';
  if (mood === "think") extra = '<circle cx="160" cy="60" r="6" fill="#fff" stroke="#2b1d3a" stroke-width="2.5"/><circle cx="172" cy="40" r="9" fill="#fff" stroke="#2b1d3a" stroke-width="2.5"/>';
  return '<svg class="mascot ' + (cls || "") + '" viewBox="0 0 200 230" role="img" aria-label="Nashmi the mascot, feeling ' + mood + '"><defs>' +
    '<pattern id="ck' + k + '" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#fff"/><rect width="7" height="7" fill="#e0312b"/><rect x="7" y="7" width="7" height="7" fill="#e0312b"/></pattern>' +
    '<radialGradient id="ir' + k + '" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#b9f6ff"/><stop offset=".6" stop-color="#7b5cff"/><stop offset="1" stop-color="#3b1d8f"/></radialGradient></defs>' +
    arms +
    '<path d="M52 228q-2-50 48-56q50 6 48 56z" fill="#19a35a" stroke="#2b1d3a" stroke-width="4"/><path d="M84 176l16 18 16-18" fill="none" stroke="#2b1d3a" stroke-width="3.5"/><circle cx="92" cy="206" r="3" fill="#2b1d3a"/><circle cx="108" cy="206" r="3" fill="#2b1d3a"/>' +
    '<path d="M30 120q-2-84 70-90q72 6 70 90q2 34-14 62q-10-40-56-40t-56 40q-16-28-14-62z" fill="url(#ck' + k + ')" stroke="#2b1d3a" stroke-width="4"/>' +
    '<path d="M164 150q14 22 2 52l-14-6q8-22-2-40z" fill="url(#ck' + k + ')" stroke="#2b1d3a" stroke-width="4"/>' +
    '<ellipse cx="100" cy="120" rx="54" ry="50" fill="#ffd9b8" stroke="#2b1d3a" stroke-width="4"/>' +
    '<path d="M48 104q52-30 104 0" fill="url(#ck' + k + ')" stroke="#2b1d3a" stroke-width="4"/>' +
    '<ellipse cx="100" cy="56" rx="64" ry="14" fill="none" stroke="#1a1326" stroke-width="9"/><ellipse cx="100" cy="68" rx="66" ry="14" fill="none" stroke="#1a1326" stroke-width="9"/>' +
    '<ellipse cx="100" cy="54" rx="60" ry="10" fill="none" stroke="#5a4a6e" stroke-width="2"/>' +
    brows + eyes +
    '<ellipse cx="66" cy="138" rx="10" ry="6" fill="#ff7aa8" opacity=".55"/><ellipse cx="134" cy="138" rx="10" ry="6" fill="#ff7aa8" opacity=".55"/>' +
    mouth + extra + '</svg>';
}
/* Sawsana: black-iris flower fairy (Jordan's national flower) */
function sawsana(cls) {
  return '<svg class="mascot ' + (cls || "") + '" viewBox="0 0 120 130" role="img" aria-label="Sawsana the iris fairy">' +
    '<path d="M60 128V80" stroke="#19a35a" stroke-width="6" stroke-linecap="round"/><path d="M60 110q-20-6-26-22q18 2 26 16" fill="#33cc77" stroke="#2b1d3a" stroke-width="3"/>' +
    '<ellipse cx="30" cy="58" rx="18" ry="10" fill="#bff5ef" opacity=".8" stroke="#2b1d3a" stroke-width="2.5" transform="rotate(-30 30 58)"/><ellipse cx="90" cy="58" rx="18" ry="10" fill="#bff5ef" opacity=".8" stroke="#2b1d3a" stroke-width="2.5" transform="rotate(30 90 58)"/>' +
    '<path d="M60 10q16 18 6 40h-12q-10-22 6-40z" fill="#3b1458" stroke="#2b1d3a" stroke-width="3"/>' +
    '<path d="M38 26q18 6 20 26l-8 6q-18-10-12-32z" fill="#4c1a70" stroke="#2b1d3a" stroke-width="3"/><path d="M82 26q-18 6-20 26l8 6q18-10 12-32z" fill="#4c1a70" stroke="#2b1d3a" stroke-width="3"/>' +
    '<path d="M40 66q-18 10-16 26q16-2 26-18z" fill="#2a0d40" stroke="#2b1d3a" stroke-width="3"/><path d="M80 66q18 10 16 26q-16-2-26-18z" fill="#2a0d40" stroke="#2b1d3a" stroke-width="3"/>' +
    '<circle cx="60" cy="64" r="20" fill="#ffe0c4" stroke="#2b1d3a" stroke-width="3"/>' +
    '<g class="blink"><ellipse cx="52" cy="63" rx="4" ry="5.5" fill="#2b1d3a"/><ellipse cx="68" cy="63" rx="4" ry="5.5" fill="#2b1d3a"/><circle cx="50.5" cy="61" r="1.6" fill="#fff"/><circle cx="66.5" cy="61" r="1.6" fill="#fff"/></g>' +
    '<path d="M55 72q5 5 10 0" stroke="#2b1d3a" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="70" rx="4" ry="2.5" fill="#ff7aa8" opacity=".6"/><ellipse cx="74" cy="70" rx="4" ry="2.5" fill="#ff7aa8" opacity=".6"/>' +
    '<path d="M60 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd23f"/></svg>';
}

/* ---------- effects ---------- */
var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function sparkle(x, y) {
  if (RM) return;
  var cols = ["#ff3d8b", "#ffd23f", "#1fd1c1", "#7b5cff"];
  for (var i = 0; i < 7; i++) {
    var s = document.createElement("span"); s.className = "spark";
    var a = Math.PI * 2 * i / 7, d = 30 + Math.random() * 24;
    s.style.left = (x - 7) + "px"; s.style.top = (y - 7) + "px";
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d + "px");
    s.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + ICONS.spark + '" fill="' + cols[i % 4] + '"/></svg>';
    document.body.appendChild(s); setTimeout(s.remove.bind(s), 650);
  }
}
function confetti(n) {
  if (RM) return;
  var cols = ["#ff3d8b", "#ffd23f", "#1fd1c1", "#7b5cff", "#e0312b", "#19a35a"];
  for (var i = 0; i < (n || 90); i++) {
    var c = document.createElement("span"); c.className = "conf";
    c.style.left = Math.random() * 100 + "vw"; c.style.background = cols[i % cols.length];
    c.style.setProperty("--dx", (Math.random() * 200 - 100) + "px"); c.style.setProperty("--rot", (Math.random() * 1080 - 540) + "deg");
    c.style.setProperty("--t", (1.6 + Math.random() * 1.6) + "s"); c.style.animationDelay = Math.random() * .4 + "s";
    document.body.appendChild(c); setTimeout(c.remove.bind(c), 3800);
  }
}
function toast(msg, cls) {
  var t = document.createElement("div"); t.className = "toast " + (cls || ""); t.textContent = msg;
  var box = $("#toasts"); box.appendChild(t);
  while (box.children.length > 3) box.removeChild(box.firstChild);
  setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
}
var buddyT = null;
function buddy(mood, text) {
  $("#buddyArt").innerHTML = nashmi(mood || "happy", mood === "cheer" ? "jump" : "");
  if (!text) { clearTimeout(buddyT); buddyT = setTimeout(function () { $("#buddyArt").innerHTML = nashmi("happy"); }, 2200); }
  if (text) {
    $("#buddySay").textContent = text; $("#buddy").classList.add("talk");
    clearTimeout(buddyT); buddyT = setTimeout(function () { $("#buddy").classList.remove("talk"); $("#buddyArt").innerHTML = nashmi("happy"); }, 3200);
  }
}
function modal(html, onClose) {
  var root = $("#modalRoot");
  root.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><div class="card">' + html + '</div></div>';
  var m = root.firstChild;
  var closed = false;
  var close = function () {
    if (closed) return; closed = true;
    if (RM) { root.innerHTML = ""; if (onClose) onClose(); return; }
    m.classList.add("out");
    setTimeout(function () { if (root.firstChild === m) root.innerHTML = ""; if (onClose) onClose(); }, 160);
  };
  m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("[data-close]")) close(); });
  var f = m.querySelector("button, input, a"); if (f) f.focus();
  return { el: m, close: close };
}

/* ---------- XP, ranks, streak, badges ---------- */
function rankOf(xp) { return Math.min(RANKS.length - 1, Math.floor(xp / RANK_XP)); }
function addXP(n, why) {
  var r0 = rankOf(S.xp);
  S.xp += n; var d = today(); S.days[d] = (S.days[d] || 0) + n;
  toast("+" + n + " XP" + (why ? "  " + why : ""));
  var r1 = rankOf(S.xp);
  if (r1 > r0) setTimeout(function () { levelUp(r1); }, 500);
  checkBadges(); save(); bar();
}
function levelUp(r) {
  confetti(120);
  modal('<div style="text-align:center"><div style="width:170px;margin:0 auto">' + nashmi("cheer", "jump") + '</div><h2>Rank up!</h2><p class="ar big">' + esc(RANKS[r]) + '</p><p><b>' + esc(RANKS_EN[r]) + '</b></p><p>Nashmi says: ' + A(S.g === "f" ? "عَفْيَة عَلَيْكِ! كَمّْلي هيك!" : "عَفْيَة عَلَيْك! كَمِّل هيك!") + '</p><button class="btn pink" data-close>Yalla, keep going</button></div>');
  fillTL($("#modalRoot"));
}
function streak() {
  var n = 0, d = dnum();
  if (!S.days[dstr(d)]) d--;
  while (S.days[dstr(d)]) { n++; d--; }
  return n;
}
function stats() {
  var passedEx = Object.keys(S.exams).filter(function (k) { return S.exams[k] >= 80; }).length;
  return { lessons: Object.keys(S.done).length, dailyDone: S.st.dailyDone, streak: streak(), words: Object.keys(S.srs).length,
    quizzes: Object.keys(S.quiz).filter(function (k) { return S.quiz[k] >= 80; }).length, perfect: S.st.perfect, stories: Object.keys(S.stories).length,
    listen: S.st.listen, speak: S.st.speak, ai: S.st.ai, writes: S.st.writes, exams: passedEx, reviews: S.st.reviews, plan: Object.keys(S.plan).length };
}
function checkBadges() {
  var s = stats(), got = [];
  BADGES.forEach(function (b) { if (!S.badges[b.id] && b.f(s)) { S.badges[b.id] = Date.now(); got.push(b); } });
  got.forEach(function (b, i) {
    setTimeout(function () {
      confetti(60);
      modal('<div style="text-align:center" class="badge"><div class="med spin-in" style="background:var(--yel)">' + ic("trophy") + '</div><h2>New badge!</h2><p class="ar big">' + esc(b.ar) + '</p><p><b>' + esc(b.t) + '</b>: ' + esc(b.d) + '</p><button class="btn pink" data-close>Awesome</button></div>');
    }, 900 + i * 2500);
  });
}

/* ---------- transliteration fill + prefs ---------- */
var tlCache = {};
function tl(t) { var k = TL_QAF + "|" + t; if (!(k in tlCache)) tlCache[k] = translit(t); return tlCache[k]; }
function fillTL(root) {
  $$(".tl", root).forEach(function (el) {
    var p = el.previousElementSibling;
    if (p && p.getAttribute("data-say") != null) el.textContent = tl(p.getAttribute("data-say") || p.textContent);
  });
  $$(".say", root).forEach(function (el) { if (!el.title) el.title = tl(el.getAttribute("data-say") || el.textContent) + "  (click to hear)"; el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); });
  if (root) isoAr(root);
}
/* isolate bare Arabic runs inside English text so mixed formulas keep their written order */
var AR_RUN = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \u060C]+[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;
function isoAr(root) {
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
  while ((n = w.nextNode())) {
    if (!n.nodeValue || !/[\u0600-\u06FF]/.test(n.nodeValue)) continue;
    var p = n.parentElement; if (!p || p.closest(".ar, [dir=rtl], textarea, input, select, option, script, style, bdi, svg")) continue;
    list.push(n);
  }
  list.forEach(function (t) {
    var frag = document.createDocumentFragment(), s = t.nodeValue, last = 0;
    s.replace(AR_RUN, function (m, i) {
      if (i > last) frag.appendChild(document.createTextNode(s.slice(last, i)));
      var b = document.createElement("bdi"); b.className = "ari"; b.textContent = m; frag.appendChild(b); last = i + m.length; return m;
    });
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    t.parentNode.replaceChild(frag, t);
  });
}
function applyPrefs() {
  TL_QAF = S.qaf === "a" ? "'" : "g";
  document.body.classList.toggle("hide-tl", !S.tl); document.body.classList.toggle("hide-fus", !S.fus); document.body.classList.toggle("hide-en", !S.en);
  if (S.theme === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", S.theme);
}
function you(m, f) { return S.g === "f" ? f : m; }

/* ---------- content indexes ---------- */
var CIDS = Object.keys(COURSES);
var LESSONS = {}; CIDS.forEach(function (c) { COURSES[c].lessons.forEach(function (l, i) { LESSONS[l.id] = { c: c, i: i, l: l }; }); });
function byLevel(n) { return CIDS.filter(function (c) { return COURSES[c].level === n; }); }
function courseDone(c) { return COURSES[c].lessons.filter(function (l) { return S.done[l.id]; }).length; }
var PSIT_LV = { greet: 1, taxi: 1, shop: 1, food: 1, home: 2, phone: 2, health: 2, help: 2, work: 3, emo: 3, life: 3 };
var ITEMS = [], ITEM = {};
VOCAB.forEach(function (v, i) { var it = { k: "v", i: i, a: v[0], f: v[1], e: v[2], c: v[3], lv: v[4], only: v[5] }; it.id = "v" + hid(v[0]); ITEMS.push(it); });
PHRASES.forEach(function (p, i) { var it = { k: "p", i: i, a: p[0], f: p[1], e: p[2], c: p[3], n: p[4] || "", lv: PSIT_LV[p[3]] || 2 }; it.id = "p" + hid(p[0]); ITEMS.push(it); });
ITEMS.forEach(function (it) { ITEM[it.id] = it; });
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a, n) { return shuffle(a).slice(0, n); }
function dailyToday() { return !!S.dailyDays[today()] || !!(S.daily && S.daily.date === today() && S.daily.done); }
function dueItems() { var n = dnum(); return Object.keys(S.srs).filter(function (k) { return ITEM[k] && S.srs[k].due <= n; }); }
function currentDay() { for (var d = 1; d <= 30; d++) if (!S.plan[d]) return d; return 30; }

/* ---------- shell ---------- */
var NAV = [
  ["Learn", [["home", "Home", "home"], ["path", "Learning path", "map"], ["plan30", "30-day plan", "cal"], ["plan365", "1-year plan", "year"]]],
  ["Every day", [["daily", "Daily 10", "target"], ["cards", "Flashcards", "cards"], ["words", "Dictionary", "dict"], ["phrases", "Phrasebook", "quote"]]],
  ["Practise", [["practice", "Practice Gym", "gym"], ["listen", "Listening lab", "ear"], ["speak", "Speaking lab", "mic"], ["ai", "Live talk", "chat"], ["write", "Writing lab", "pen"]]],
  ["Read and watch", [["stories", "Stories and essays", "book"], ["scenes", "Real-life scenes", "people"], ["media", "Media library", "film"]]],
  ["You", [["badges", "Badges", "trophy"], ["research", "Why this works", "flask"], ["prefs", "Preferences", "gear"]]]
];
function navHTML() {
  var due = dueItems().length, dl = dailyToday();
  return NAV.map(function (g) {
    return '<h4>' + g[0] + '</h4>' + g[1].map(function (n) {
      var b = n[0] === "cards" && due ? '<span class="bdg">' + due + '</span>' : n[0] === "daily" && !dl ? '<span class="bdg">!</span>' : "";
      return '<a href="#' + n[0] + '" data-nav="' + n[0] + '">' + ic(n[2]) + '<span>' + n[1] + '</span>' + b + '</a>';
    }).join("");
  }).join("");
}
function bar() {
  $("#pStreak").innerHTML = ic("fire") + streak();
  $("#pXP").innerHTML = ic("bolt") + S.xp + " XP";
  var r = rankOf(S.xp); $("#pRank").innerHTML = '<span class="ar" style="font-size:1rem;line-height:1">' + esc(RANKS[r]) + '</span>';
  $("#nav").innerHTML = navHTML();
  var h = (location.hash || "#home").slice(1).split("-")[0];
  var map = { c: "path", l: "path", q: "path", exam: "path", s: "stories", gym: "practice" };
  $$("#nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-nav") === (map[h] || h)); });
}

/* ---------- router ---------- */
var VIEWS = {};
var cleanup = null;
/* Scroll memory: a page drawn again in place (same address) keeps its scroll, going back returns to where you were,
   and only a new page starts at the top. */
var RNAV = { h: null, stk: [], y: {} };
function route() {
  var h0 = (location.hash || "#home").slice(1) || "home", same = h0 === RNAV.h, keepY = window.scrollY, back = false;
  if (RNAV.h != null) RNAV.y[RNAV.h] = window.scrollY;
  if (!same) { var k = RNAV.stk.lastIndexOf(h0); if (k >= 0 && k === RNAV.stk.length - 2) { back = true; RNAV.stk.length = k + 1; } else { RNAV.stk.push(h0); if (RNAV.stk.length > 40) RNAV.stk.shift(); } }
  RNAV.h = h0;
  if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
  stopSpeak(); if (MIC.on) micStop();
  var h = (location.hash || "#home").slice(1) || "home";
  var m = h.match(/^(c|l|q|s|exam)-(.+)$/), fn, arg;
  if (m) { fn = VIEWS[m[1]]; arg = m[2]; } else fn = VIEWS[h];
  if (!fn) { fn = VIEWS.home; }
  document.body.classList.remove("nav-open");
  var html = fn(arg);
  if (typeof html === "string") { MAIN.innerHTML = '<div class="page">' + html + '</div>'; }
  fillTL(MAIN); bar();
  if (fn.after) fn.after(arg);
  var ty = same ? keepY : back ? (RNAV.y[h0] || 0) : 0;
  if (ty) { var html2 = document.documentElement, sb = html2.style.scrollBehavior; html2.style.scrollBehavior = "auto"; window.scrollTo(0, ty); html2.style.scrollBehavior = sb; requestAnimationFrame(function () { if (Math.abs(window.scrollY - ty) > 4 && RNAV.h === h0) window.scrollTo(0, ty); }); }
  else window.scrollTo(0, 0);
  if (!S.onb) onboarding();
}
function go(h) { if (location.hash === "#" + h) route(); else location.hash = h; }

/* ---------- onboarding ---------- */
function onboarding() {
  if ($("#modalRoot").innerHTML) return;
  var m = modal('<div class="hero"><div class="m" style="width:110px">' + nashmi("wow") + '</div><div><h2 style="margin-top:0">' + A("أَهْلا وسَهْلا!") + '</h2><p>I\'m <b>Nashmi</b>, your buddy from Amman. Let\'s set up your academy (you can change this later).</p></div></div>' +
    '<label for="obName">What should I call you? (optional)</label><input type="text" id="obName" maxlength="30" autocomplete="off">' +
    '<p><b>How should I address you?</b> Arabic changes with this (كيفَك / كيفِك).</p><div class="chips" id="obG"><button class="chipb" data-g="m">إِنْتَ: male</button><button class="chipb" data-g="f">إِنْتِ: female</button></div>' +
    '<p><b>Which ق do you want to use?</b></p><div class="chips" id="obQ"><button class="chipb on" data-q="g">g (gāl): Jordanian, common for men</button><button class="chipb" data-q="a">ʔ (ʔāl): Amman city</button></div>' +
    '<p class="mut">Strict mode is on: quizzes and exams unlock after your Daily 10. You can switch it off in Preferences.</p>' +
    '<div class="row end"><button class="btn pink" id="obGo" disabled>Yalla, let\'s start</button></div>');
  var g = "", q = "g";
  fillTL(m.el);
  m.el.addEventListener("click", function (e) {
    var b = e.target.closest("[data-g]"); if (b) { g = b.getAttribute("data-g"); $$("#obG .chipb").forEach(function (x) { x.classList.toggle("on", x === b); }); $("#obGo").disabled = false; }
    var c = e.target.closest("[data-q]"); if (c) { q = c.getAttribute("data-q"); $$("#obQ .chipb").forEach(function (x) { x.classList.toggle("on", x === c); }); }
    if (e.target.closest("#obGo")) {
      S.name = $("#obName").value.trim().slice(0, 30); S.g = g; S.qaf = q; S.onb = 1; if (!S.start) S.start = today();
      save(); m.close(); applyPrefs(); confetti(70); route();
    }
  });
}

/* ---------- HOME ---------- */
var GREET = [
  ["صَباح الخير! جاهِز/جاهْزِة نِتْعَلَّم؟", "Good morning! Ready to learn?"],
  ["يَلّا، عَشِر كَلِمات اليوم وبَس!", "Come on, just ten words today!"],
  ["شو؟ مِشْتاق/مِشْتاقَة لَعَمّان؟", "Missing Amman?"],
  ["كُلّ يوم شْوَيّ، وبِتْصير نَشْمي!", "A little every day and you'll be a nashmi!"],
  ["اِسْمَع، اِحْكي، اِكْتِب، وكَرِّر!", "Listen, speak, write, repeat!"]
];
function greetLine() {
  var g = GREET[dnum() % GREET.length];
  var t = g[0].replace(/جاهِز\/جاهْزِة/, you("جاهِز", "جاهْزِة")).replace(/مِشْتاق\/مِشْتاقَة/, you("مِشْتاق", "مِشْتاقَة"));
  return [t, g[1]];
}
function ringSVG(p, col, label) {
  var r = 46, c = 2 * Math.PI * r;
  return '<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="' + esc(label) + '"><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--dot)" stroke-width="14"/>' +
    '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (c * p) + ' ' + c + '" transform="rotate(-90 60 60)"/>' +
    '<circle cx="60" cy="60" r="' + (r + 9) + '" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="60" cy="60" r="' + (r - 9) + '" fill="none" stroke="var(--line)" stroke-width="3"/>' +
    '<text x="60" y="68" text-anchor="middle" font-family="Unbounded,Readex Pro,sans-serif" font-weight="800" font-size="24" fill="var(--ink)">' + esc(label) + '</text></svg>';
}
function nextLesson() {
  for (var i = 0; i < CIDS.length; i++) { var c = COURSES[CIDS[i]]; for (var j = 0; j < c.lessons.length; j++) if (!S.done[c.lessons[j].id]) return c.lessons[j].id; }
  return null;
}
VIEWS.home = function () {
  var g = greetLine(), r = rankOf(S.xp), into = S.xp % RANK_XP, dn = S.daily && S.daily.date === today() ? (S.daily.got || []).length : 0;
  var day = currentDay(), P = PLAN30[day - 1], nl = nextLesson(), due = dueItems().length;
  var hi = S.name ? esc(S.name) : you("صاحْبي", "صاحْبْتي");
  return '<div class="card t-yel"><div class="hero"><div class="m">' + nashmi(streak() ? "cheer" : "happy") + '</div><div class="bubble" style="flex:1"><p style="margin:0" class="k">Nashmi says</p>' +
    '<p style="margin:.2em 0" dir="rtl">' + A("أَهْلَيْن يا " + (S.name ? "" : hi)) + (S.name ? " <b dir=\"auto\">" + hi + "</b>" : "") + '</p><p style="margin:0">' + A(g[0]) + '<i class="tl"></i><span class="en">' + esc(g[1]) + '</span></p></div></div></div>' +
    '<div class="grid">' +
    '<a class="card stat" href="#daily" style="text-decoration:none;color:inherit"><span class="k">Daily 10</span>' + ringSVG(dn / 10, "var(--pink)", dn + "/10") + '<span>' + (dailyToday() ? "Done today. Mabrook!" : dn >= 10 ? "Take the quick check" : "New words waiting") + '</span></a>' +
    '<div class="card stat"><span class="k">Streak</span><b>' + streak() + '</b><span>days in a row</span><div style="margin-top:10px"><span class="k">Rank</span><p class="ar" style="margin:0">' + esc(RANKS[r]) + '</p><div class="bar"><i style="width:' + (into / RANK_XP * 100) + '%"></i></div><small>' + into + ' / ' + RANK_XP + ' XP to next rank</small></div></div>' +
    '<a class="card stat" href="#cards" style="text-decoration:none;color:inherit"><span class="k">Flashcards due</span><b>' + due + '</b><span>' + Object.keys(S.srs).length + ' items learned</span></a>' +
    '</div>' +
    '<div class="card t-tq"><span class="k">30-day plan: day ' + day + ' of 30</span><h2 style="margin:.2em 0">' + esc(P.t) + '</h2>' + planChecklist(P) + '<div class="row"><a class="btn pink" href="#plan30">Open today\'s plan</a>' + (nl ? '<a class="btn ghost" href="#l-' + nl + '">Continue: ' + esc(LESSONS[nl].l.title) + '</a>' : "") + '</div></div>' +
    '<h2>Where to go</h2><div class="grid">' +
    [["practice", "gym", "Practice Gym", "Speak, build, convert, match", "--tq"], ["path", "map", "Learning path", "5 levels, " + CIDS.length + " courses", "--pink"], ["daily", "target", "Daily 10", "10 new items every day", "--yel"], ["speak", "mic", "Speaking lab", "Shadow and answer by mouth", "--tq"], ["ai", "chat", "Live talk", "Role-play with Nashmi", "--vio"],
     ["stories", "book", "Stories", STORIES.length + " graded readings", "--red"], ["listen", "ear", "Listening lab", "Train your ear", "--grn"], ["media", "film", "Media library", RESOURCES.length + " podcasts, films, songs", "--org"], ["plan365", "year", "1-year plan", "12 months to native-like", "--pink"]]
      .map(function (t) { return '<a class="card cc" href="#' + t[0] + '" style="--c:var(' + t[4] + ')"><span class="ic">' + ic(t[1]) + '</span><h3 style="margin-top:0">' + t[2] + '</h3><p class="mut" style="margin:0">' + t[3] + '</p></a>'; }).join("") + '</div>';
};
function planChecklist(P) {
  var items = [];
  (P.l || []).forEach(function (id) { items.push([!!S.done[id], '<a href="#l-' + id + '">Lesson: ' + esc(LESSONS[id].l.title) + '</a>']); });
  if (P.q) items.push([(S.quiz[P.q] || 0) >= 80, '<a href="#q-' + P.q + '">Quiz: ' + esc(COURSES[P.q].title) + '</a>']);
  if (P.ex) items.push([(S.exams[P.ex] || 0) >= 80, '<a href="#exam-' + P.ex + '">Level ' + P.ex + ' exam</a>']);
  if (P.st) { var s = STORIES.filter(function (x) { return x.id === P.st; })[0]; items.push([!!S.stories[P.st], '<a href="#s-' + P.st + '">Story: ' + esc(s.title) + '</a>']); }
  items.push([dailyToday(), '<a href="#daily">Daily 10 (new words and phrases)</a>']);
  items.push([null, '<b>Listen:</b> ' + esc(P.listen)]); items.push([null, '<b>Speak:</b> ' + esc(P.speak)]); items.push([null, '<b>Write:</b> ' + esc(P.write)]);
  if (P.challenge) items.push([null, '<b>Challenge:</b> ' + esc(P.challenge)]);
  return '<ul class="lst">' + items.map(function (it) { return '<li><span class="ck' + (it[0] ? " on" : "") + '">' + (it[0] ? ic("check") : it[0] === null ? "" : "") + '</span><span>' + it[1] + '</span></li>'; }).join("") + '</ul>';
}

/* ---------- PATH ---------- */
VIEWS.path = function () {
  return '<h1>Learning path</h1><p>Five levels from a 30-day reboot to native-like. You can open any course, but the order is the recommended one.</p>' +
    LEVELS.map(function (L) {
      var cs = byLevel(L.n), tot = 0, dn = 0; cs.forEach(function (c) { tot += COURSES[c].lessons.length; dn += courseDone(c); });
      return '<section class="card" style="border-top:12px solid ' + L.color + '"><div class="lvhead"><span class="lvnum" style="background:' + L.color + '">' + L.n + '</span><div><h2 style="margin:0">Level ' + L.n + ': ' + esc(L.name) + ' <span class="ar" style="font-size:1rem">' + esc(L.ar) + '</span></h2><span class="mut">' + esc(L.when) + ' · target ' + esc(L.cefr) + ' · ' + dn + '/' + tot + ' lessons</span></div></div>' +
        '<details><summary><b>Can-do goals</b></summary><ul>' + L.can.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></details>' +
        '<div class="grid" style="margin-top:12px">' + cs.map(courseCard).join("") +
        '<a class="card cc" href="#exam-' + L.n + '" style="--c:var(--line)"><span class="ic">' + ic("trophy") + '</span><h3 style="margin-top:0">Level ' + L.n + ' exam</h3><p class="mut">' + (S.exams[L.n] ? "Best: " + S.exams[L.n] + "%" : "Pass with 80% to earn the level") + '</p></a></div></section>';
    }).join("");
};
function courseCard(c) {
  var C = COURSES[c], d = courseDone(c), n = C.lessons.length;
  return '<a class="card cc" href="#c-' + c + '" style="--c:' + C.color + '"><span class="ic">' + ic(C.icon) + '</span><h3 style="margin-top:0">' + esc(C.title) + '</h3><p class="ar" style="margin:0;font-size:1.05rem">' + esc(C.ar) + '</p>' +
    '<div class="bar tq" style="margin:8px 0"><i style="width:' + (d / n * 100) + '%"></i></div><small>' + d + '/' + n + ' lessons' + (S.quiz[c] ? ' · quiz ' + S.quiz[c] + '%' : '') + '</small></a>';
}

/* ---------- COURSE ---------- */
VIEWS.c = function (c) {
  var C = COURSES[c]; if (!C) return VIEWS.path();
  var first = C.lessons.filter(function (l) { return !S.done[l.id]; })[0] || C.lessons[0];
  return '<p class="crumb"><a href="#path">Path</a> › Level ' + C.level + '</p><div class="card" style="border-top:14px solid ' + C.color + '"><div class="lvhead"><span class="lvnum" style="background:' + C.color + '">' + ic(C.icon) + '</span><div><h1 style="margin:0">' + esc(C.title) + '</h1><p class="ar" style="margin:0">' + esc(C.ar) + '</p></div></div>' +
    '<p>' + esc(C.blurb) + '</p><h3>By the end you can</h3><ul>' + C.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join("") + '</ul>' +
    '<div class="row"><a class="btn pink" href="#l-' + first.id + '">' + ic("play") + (courseDone(c) ? "Continue" : "Start") + '</a>' + (BANK[c] ? '<a class="btn vio" href="#q-' + c + '">' + ic("star") + 'Course quiz' + (S.quiz[c] ? " (" + S.quiz[c] + "%)" : "") + '</a>' : "") + '</div></div>' +
    '<div class="card"><h2 style="margin-top:0">Lessons</h2><ul class="lst">' + C.lessons.map(function (l, i) {
      return '<li><span class="ck' + (S.done[l.id] ? " on" : "") + '">' + (S.done[l.id] ? ic("check") : (i + 1)) + '</span><a href="#l-' + l.id + '">' + esc(l.title) + '</a></li>';
    }).join("") + '</ul></div>';
};

/* ---------- LESSON ---------- */
VIEWS.l = function (id) {
  var x = LESSONS[id]; if (!x) return VIEWS.path();
  var C = COURSES[x.c], L = x.l, prev = C.lessons[x.i - 1], next = C.lessons[x.i + 1];
  return '<p class="crumb"><a href="#path">Path</a> › <a href="#c-' + x.c + '">' + esc(C.title) + '</a> › Lesson ' + (x.i + 1) + ' of ' + C.lessons.length + '</p>' +
    '<details class="card outline" style="padding:10px 16px"><summary><b>Course outline</b></summary>' + C.lessons.map(function (l) { return '<a href="#l-' + l.id + '" class="' + (l.id === id ? "on" : "") + '">' + (S.done[l.id] ? "✓ " : "") + esc(l.title) + '</a>'; }).join("") + '</details>' +
    '<article class="card lesson" style="border-top:12px solid ' + C.color + '"><h1 style="margin-top:0">' + esc(L.title) + '</h1><p class="mut">Tip: click any underlined Arabic to hear it. Select a word to look it up.</p>' + L.body + '</article>' +
    (L.task ? '<div class="card t-vio" id="task"><span class="k">Check yourself</span><h3 style="margin:.2em 0">' + esc(L.task.q) + '</h3><div class="opts">' + L.task.o.map(function (o, i) { return '<button class="opt" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>'; }).join("") + '</div><div id="taskFb"></div></div>' : "") +
    '<div class="card"><label for="note">My notes for this lesson</label><textarea id="note" placeholder="Write examples, questions, words you heard in real life...">' + esc(S.notes[id] || "") + '</textarea></div>' +
    '<div class="row" style="justify-content:space-between">' + (prev ? '<a class="btn ghost" href="#l-' + prev.id + '">' + ic("left") + 'Back</a>' : '<span></span>') +
    '<button class="btn grn" id="doneBtn">' + ic("check") + (S.done[id] ? "Done. Next" : "Complete and continue") + '</button></div>';
};
VIEWS.l.after = function (id) {
  var x = LESSONS[id]; if (!x) return;
  var C = COURSES[x.c], L = x.l, next = C.lessons[x.i + 1];
  var t = $("#task");
  if (t) t.addEventListener("click", function (e) {
    var b = e.target.closest(".opt"); if (!b || b.disabled) return;
    var i = +b.getAttribute("data-i"), ok = i === L.task.c;
    $$(".opt", t).forEach(function (o, j) { o.disabled = true; if (j === L.task.c) o.classList.add("ok"); });
    FX.answer(ok);
    if (!ok) { b.classList.add("bad", "bad-anim"); buddy("sad", you("مَعْلِش، حاوِل كَمان!", "مَعْلِش، حاوْلي كَمان!")); }
    else { b.classList.add("ok-anim"); buddy("cheer", "Yeah! " + you("صَحّ عَلَيْك!", "صَحّ عَلَيْكِ!")); }
    $("#taskFb").innerHTML = '<div class="fb ' + (ok ? "ok" : "bad") + '">' + (ok ? "Correct! " : "Not quite. ") + esc(L.task.a) + '</div>';
  });
  var nt; $("#note").addEventListener("input", function (e) { clearTimeout(nt); var v = e.target.value; nt = setTimeout(function () { S.notes[id] = v.slice(0, 4000); save(); }, 700); });
  $("#doneBtn").addEventListener("click", function () {
    if (!S.done[id]) { S.done[id] = Date.now(); confetti(50); buddy("cheer", you("عَفْيَة! دَرِس خَلَص!", "عَفْيَة! دَرِس خَلَص!")); addXP(20, "lesson done"); }
    if (next) go("l-" + next.id); else go("c-" + x.c);
  });
};

/* ---------- QUIZ engine (course quiz + exam) ---------- */
function quizRun(opts) {
  /* opts: {title, items:[{q,o,a,e,say?}], pass, onEnd(score), timer?} */
  var i = 0, right = 0, items = opts.items, tEnd = opts.timer ? Date.now() + opts.timer * 1000 : 0, tick = null, over = false;
  MAIN.innerHTML = '<div class="page"><p class="crumb">' + opts.crumb + '</p><div class="card" id="qz"></div></div>';
  var box = $("#qz");
  function show() {
    var it = items[i];
    box.classList.remove("qin"); void box.offsetWidth; box.classList.add("qin");
    box.innerHTML = '<div class="qhead"><span>' + esc(opts.title) + '</span><span>' + (i + 1) + ' / ' + items.length + (tEnd ? ' · <span class="timer" id="tm"></span>' : '') + '</span></div>' +
      '<div class="bar" style="margin:8px 0 14px"><i style="width:' + (i / items.length * 100) + '%"></i></div>' +
      (it.say ? '<button class="btn tq" id="qSay">' + ic("speaker") + 'Play audio</button>' : '') +
      '<h2>' + (it.qh || esc(it.q)) + '</h2><div class="opts">' + it.o.map(function (o, j) { return '<button class="opt" data-i="' + j + '"><span class="n">' + (j + 1) + '</span><span>' + (it.oh ? o : esc(o)) + '</span></button>'; }).join("") + '</div><div id="qFb"></div>';
    fillTL(box);
    if (it.say) { $("#qSay").onclick = function () { speak(it.say); }; setTimeout(function () { speak(it.say); }, 300); }
    updT();
  }
  function updT() { if (!tEnd) return; var s = Math.max(0, Math.round((tEnd - Date.now()) / 1000)); var el = $("#tm"); if (el) el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); if (s <= 0 && !over) finish(); }
  if (tEnd) { tick = setInterval(updT, 1000); cleanup = function () { clearInterval(tick); }; }
  box.addEventListener("click", function (e) {
    var b = e.target.closest(".opt"); if (!b || b.disabled || over) return;
    var it = items[i], j = +b.getAttribute("data-i"), ok = j === it.a;
    $$(".opt", box).forEach(function (o, k) { o.disabled = true; if (k === it.a) o.classList.add("ok"); });
    FX.answer(ok, it.item);
    if (ok) { right++; b.classList.add("ok-anim"); buddy("cheer"); } else { b.classList.add("bad", "bad-anim"); buddy("sad"); }
    $("#qFb").innerHTML = '<div class="fb ' + (ok ? "ok" : "bad") + '">' + (ok ? "Correct! " : "Not quite. ") + (it.eh || esc(it.e || "")) + '</div><div class="row end"><button class="btn pink" id="qNext">' + (i + 1 < items.length ? "Next" : "See result") + ic("right") + '</button></div>';
    fillTL($("#qFb")); $("#qNext").focus();
  });
  box.addEventListener("click", function (e) { if (e.target.closest("#qNext")) { i++; if (i < items.length) show(); else finish(); } });
  function finish() {
    over = true; if (tick) clearInterval(tick);
    var sc = Math.round(right / items.length * 100), pass = sc >= (opts.pass || 80);
    box.innerHTML = '<div style="text-align:center"><div style="width:160px;margin:0 auto">' + nashmi(pass ? "cheer" : "sad", pass ? "jump" : "") + '</div><h2>' + (pass ? "Mabrook! You passed" : "Almost! Try again") + '</h2>' +
      '<p class="stars">' + "★★★".slice(0, sc >= 100 ? 3 : sc >= 80 ? 2 : sc >= 50 ? 1 : 0) + "☆☆☆".slice(0, 3 - (sc >= 100 ? 3 : sc >= 80 ? 2 : sc >= 50 ? 1 : 0)) + '</p><p style="font-size:2rem;font-family:var(--f-h);font-weight:800;margin:0">' + sc + '%</p><p>' + right + ' of ' + items.length + ' correct. Pass mark ' + (opts.pass || 80) + '%.</p>' +
      '<div class="row" style="justify-content:center">' + opts.after(sc, pass) + '</div></div>';
    if (pass) { confetti(110); FX.play("win"); }
    opts.onEnd(sc, pass);
  }
  show();
}
function locked(what) {
  return '<div class="card t-pink empty"><div style="width:130px;margin:0 auto">' + nashmi("think") + '</div><h2>' + ic("lock").replace("<svg", '<svg style="width:26px;vertical-align:-4px"') + ' ' + esc(what) + ' is locked</h2><p>Strict mode: finish today\'s <b>Daily 10</b> first. Ten new words or phrases a day is the deal!</p><div class="row" style="justify-content:center"><a class="btn pink" href="#daily">Go to Daily 10</a><a class="btn ghost" href="#prefs">Change in Preferences</a></div></div>';
}
function bankItems(c) {
  var out = (BANK[c] || []).map(function (b) { return { q: b.q, o: b.o, a: b.a, e: b.e }; });
  COURSES[c].lessons.forEach(function (l) { if (l.task) out.push({ q: l.task.q, o: l.task.o, a: l.task.c, e: l.task.a }); });
  return out;
}
function shuffleOpts(it) {
  var idx = shuffle(it.o.map(function (_, i) { return i; }));
  return Object.assign({}, it, { o: idx.map(function (i) { return it.o[i]; }), a: idx.indexOf(it.a) });
}
VIEWS.q = function (c) {
  if (!COURSES[c]) return VIEWS.path();
  if (S.strict && !dailyToday()) return locked("The quiz");
  return "";
};
VIEWS.q.after = function (c) {
  if (!COURSES[c] || (S.strict && !dailyToday())) return;
  var items = shuffle(bankItems(c)).slice(0, 12).map(shuffleOpts);
  quizRun({ title: COURSES[c].title + " quiz", crumb: '<a href="#c-' + c + '">' + esc(COURSES[c].title) + '</a> › Quiz', items: items, pass: 80,
    after: function (sc, pass) { return '<button class="btn pink" onclick="route()">Try again</button><a class="btn ghost" href="#c-' + c + '">Back to course</a>' + (pass ? '<a class="btn grn" href="#path">Next course</a>' : ''); },
    onEnd: function (sc, pass) {
      var first = !(S.quiz[c] >= 80);
      S.quiz[c] = Math.max(S.quiz[c] || 0, sc);
      if (sc === 100) S.st.perfect++;
      if (pass && first) addXP(50, "quiz passed"); else { checkBadges(); save(); bar(); }
    } });
};

/* ---------- EXAM ---------- */
VIEWS.exam = function (n) {
  n = +n; var L = LEVELS[n - 1]; if (!L) return VIEWS.path();
  if (S.strict && !dailyToday()) return locked("The exam");
  var cs = byLevel(n), tot = 0, dn = 0; cs.forEach(function (c) { tot += COURSES[c].lessons.length; dn += courseDone(c); });
  return '<p class="crumb"><a href="#path">Path</a> › Level ' + n + ' exam</p><div class="card" style="border-top:14px solid ' + L.color + '"><div class="hero"><div class="m" style="width:120px">' + nashmi("think") + '</div><div><h1 style="margin:0">Level ' + n + ' exam: ' + esc(L.name) + '</h1>' +
    '<p>25 questions in 20 minutes: grammar from every Level ' + n + ' course, vocabulary meanings, and listening items. Pass mark: <b>80%</b>.</p>' +
    (dn < tot ? '<p class="fb bad">You have finished ' + dn + ' of ' + tot + ' lessons at this level. You can still try!</p>' : '') +
    (S.exams[n] ? '<p>Best score so far: <b>' + S.exams[n] + '%</b></p>' : '') + '<button class="btn pink" id="exGo">' + ic("play") + 'Start the exam</button></div></div></div>';
};
VIEWS.exam.after = function (n) {
  n = +n; var b = $("#exGo"); if (!b) return;
  b.onclick = function () {
    var g = []; byLevel(n).forEach(function (c) { g = g.concat(bankItems(c)); });
    var items = shuffle(g).slice(0, 17).map(shuffleOpts);
    var pool = ITEMS.filter(function (it) { return it.lv <= n && it.k === "v"; });
    pick(pool, 5).forEach(function (it) { items.push(meaningQ(it)); });
    pick(ITEMS.filter(function (it) { return it.lv <= n; }), 3).forEach(function (it) { items.push(listenQ(it)); });
    items = shuffle(items);
    quizRun({ title: "Level " + n + " exam", crumb: '<a href="#path">Path</a> › Level ' + n + ' exam', items: items, pass: 80, timer: 20 * 60,
      after: function () { return '<a class="btn pink" href="#exam-' + n + '">Try again</a><a class="btn ghost" href="#path">Back to path</a>'; },
      onEnd: function (sc, pass) {
        var first = !(S.exams[n] >= 80);
        S.exams[n] = Math.max(S.exams[n] || 0, sc);
        if (pass && first) { addXP(100, "level exam"); setTimeout(function () { modal('<div style="text-align:center"><div style="width:170px;margin:0 auto">' + nashmi("cheer", "jump") + '</div><h2>Level ' + n + ' complete!</h2><p>You are now at <b>' + esc(LEVELS[n - 1].cefr) + '</b> level: ' + esc(LEVELS[n - 1].name) + '.</p><button class="btn pink" data-close>Alf mabrook!</button></div>'); }, 1200); }
        else { checkBadges(); save(); bar(); }
      } });
  };
};
function distract(it, n, field) {
  var same = ITEMS.filter(function (x) { return x.k === it.k && x.id !== it.id && x[field] !== it[field]; });
  var near = same.filter(function (x) { return x.c === it.c; });
  return pick(near.length >= n ? near : same, n);
}
function meaningQ(it) {
  var o = shuffle([it].concat(distract(it, 3, "e")));
  return { item: it, qh: 'What does ' + A(it.a) + '<i class="tl"></i> mean?', q: "", o: o.map(function (x) { return x.e; }), a: o.indexOf(it), eh: A(it.a) + ' = ' + esc(it.e) + ' (Fuṣḥā: <span class="ar fus">' + esc(it.f) + '</span>)' };
}
function listenQ(it) {
  var o = shuffle([it].concat(distract(it, 3, "e")));
  return { item: it, q: "Listen. What did you hear?", say: it.a, o: o.map(function (x) { return x.e; }), a: o.indexOf(it), eh: "You heard " + A(it.a) + ' = ' + esc(it.e) };
}
