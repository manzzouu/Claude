/* FX: sound effects, maqam background music, haptics, page transitions, swipe gestures, combo meter, daily quests.
   Everything is synthesised with the Web Audio API: no audio files, nothing downloaded.
   Audio only starts after the first tap (browser autoplay rules) and every channel has its own switch. */
"use strict";
var FX = { ac: null, out: null, sfxG: null, musG: null, verb: null, combo: 0, noiseBuf: null, duckT: null };

/* ---------- extra icons ---------- */
Object.assign(ICONS, {
  gift: "M3 9h18v4H3z M5 13h14v8H5z M12 9v12 M12 9c-2-4-6-4-6-1.5S10 9 12 9z M12 9c2-4 6-4 6-1.5S14 9 12 9z",
  note: "M9 18V5l11-2v13 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  mute: "M4 9h4l5-4v14l-5-4H4z M17 9l5 6 M22 9l-5 6",
  camera: "M3 8h4l2-3h6l2 3h4v12H3z M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z M12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  gym: "M3 10v4 M6 7v10 M18 7v10 M21 10v4 M6 12h12",
  puzzle: "M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z",
  swap: "M4 8h14l-4-4 M20 16H6l4 4",
  layers: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5",
  bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c1 1 1.5 2 1.5 3.5h5c0-1.5.5-2.5 1.5-3.5A6 6 0 0 0 12 3z",
  bolt2: "M13 2L4 14h7l-1 8 9-12h-7z",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
});

/* ---------- new state defaults ---------- */
var _freshBase = fresh;
fresh = function () {
  var o = _freshBase();
  o.snd = 1; o.mus = 1; o.hap = 1; o.mvol = 0.5; o.track = "hijaz"; o.qd = null; o.miss = {}; o.memo = []; o.gymBest = {};
  o.st.gym = 0; o.st.combo = 0; o.st.snaps = 0;
  return o;
};
S = fresh();

/* ---------- audio graph ---------- */
function acInit() {
  if (FX.ac) { if (FX.ac.state === "suspended") FX.ac.resume().catch(function () { }); return FX.ac; }
  var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  try { FX.ac = new C(); } catch (e) { return null; }
  var ac = FX.ac;
  FX.out = ac.createDynamicsCompressor(); FX.out.threshold.value = -14; FX.out.ratio.value = 4; FX.out.connect(ac.destination);
  FX.sfxG = ac.createGain(); FX.sfxG.gain.value = 0.55; FX.sfxG.connect(FX.out);
  FX.musG = ac.createGain(); FX.musG.gain.value = 0; FX.musG.connect(FX.out);
  /* a small "room": two feedback delays give the music some air */
  var d1 = ac.createDelay(), d2 = ac.createDelay(), fb = ac.createGain(), wet = ac.createGain(), lp = ac.createBiquadFilter();
  d1.delayTime.value = 0.23; d2.delayTime.value = 0.37; fb.gain.value = 0.28; wet.gain.value = 0.22; lp.type = "lowpass"; lp.frequency.value = 2600;
  FX.verb = ac.createGain(); FX.verb.connect(d1); FX.verb.connect(d2); d1.connect(lp); d2.connect(lp); lp.connect(fb); fb.connect(d1); lp.connect(wet); wet.connect(FX.musG);
  var len = ac.sampleRate * 0.5, buf = ac.createBuffer(1, len, ac.sampleRate), ch = buf.getChannelData(0);
  for (var i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
  FX.noiseBuf = buf;
  return ac;
}
function tone(f, t, d, type, v, dest, f2, atk) {
  var ac = FX.ac, o = ac.createOscillator(), g = ac.createGain();
  o.type = type || "sine"; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d * 0.9);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (atk || 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(dest || FX.sfxG); o.start(t); o.stop(t + d + 0.03);
  return g;
}
function noise(t, d, v, ftype, freq, dest, f2) {
  var ac = FX.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = FX.noiseBuf; f.type = ftype || "bandpass"; f.frequency.setValueAtTime(freq || 1500, t);
  if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + d);
  f.Q.value = ftype === "bandpass" ? 1.2 : 0.7;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f); f.connect(g); g.connect(dest || FX.sfxG); s.start(t, Math.random() * 0.3); s.stop(t + d + 0.02);
}

/* ---------- sound effects ---------- */
var D4 = 293.66;
function semi(n) { return Math.pow(2, n / 12); }
var SFX = {
  /* UI kit: loud enough for a phone speaker, short enough to play on every press */
  tap: function (t) { tone(620, t, 0.07, "sine", 0.26, null, 980); noise(t, 0.025, 0.06, "highpass", 3200); },
  tapq: function (t) { SFX.tap(t); },
  press: function (t) { tone(420, t, 0.06, "triangle", 0.28, null, 640); tone(840, t + 0.045, 0.09, "sine", 0.2, null, 1260); noise(t, 0.02, 0.07, "bandpass", 2400); },
  chip: function (t) { tone(1320, t, 0.04, "triangle", 0.2); noise(t, 0.018, 0.08, "bandpass", 4200); },
  nav: function (t) { noise(t, 0.12, 0.09, "bandpass", 900, null, 2600); tone(523, t + 0.02, 0.09, "triangle", 0.16, null, 784); },
  back: function (t) { noise(t, 0.12, 0.08, "bandpass", 2600, null, 800); tone(784, t + 0.02, 0.09, "triangle", 0.14, null, 523); },
  open: function (t) { tone(392, t, 0.12, "sine", 0.22, null, 880); tone(1175, t + 0.08, 0.14, "sine", 0.1); },
  close: function (t) { tone(880, t, 0.1, "sine", 0.18, null, 392); },
  on: function (t) { tone(880, t, 0.05, "square", 0.06); tone(1320, t + 0.05, 0.07, "square", 0.06); },
  off: function (t) { tone(1320, t, 0.05, "square", 0.06); tone(880, t + 0.05, 0.07, "square", 0.06); },
  scene: function (t) { tone(988, t, 0.05, "triangle", 0.18); tone(1480, t + 0.04, 0.12, "sine", 0.12); },
  pop: function (t) { tone(520, t, 0.09, "sine", 0.18, null, 1250); },
  ok: function (t, c) { var k = semi(Math.min(c || 0, 10)); tone(784 * k, t, 0.14, "triangle", 0.28); tone(1175 * k, t + 0.07, 0.24, "triangle", 0.24); tone(2350 * k, t + 0.07, 0.18, "sine", 0.05); },
  bad: function (t) { tone(233, t, 0.16, "triangle", 0.3, null, 196); tone(185, t + 0.1, 0.26, "triangle", 0.28, null, 147); },
  coin: function (t) { tone(988, t, 0.07, "square", 0.07); tone(1319, t + 0.07, 0.26, "square", 0.07); },
  flip: function (t) { noise(t, 0.14, 0.12, "bandpass", 900, null, 3200); },
  swipe: function (t) { noise(t, 0.2, 0.14, "bandpass", 2400, null, 600); },
  mic: function (t) { tone(660, t, 0.08, "sine", 0.16); tone(990, t + 0.07, 0.1, "sine", 0.14); },
  micoff: function (t) { tone(990, t, 0.08, "sine", 0.14); tone(660, t + 0.07, 0.1, "sine", 0.12); },
  tick: function (t) { tone(1500, t, 0.035, "square", 0.07); },
  combo: function (t, c) { var k = semi(Math.min(c, 12)); [0, 4, 7, 12].forEach(function (s, i) { tone(D4 * 2 * k * semi(s), t + i * 0.05, 0.16, "triangle", 0.16); }); },
  /* Hijaz arpeggio on D, the sound of the region */
  level: function (t) {
    [0, 1, 4, 5, 7, 8, 12].forEach(function (s, i) { tone(D4 * semi(s), t + i * 0.075, 0.32, "triangle", 0.2); });
    [0, 4, 7, 12].forEach(function (s) { tone(D4 * 2 * semi(s), t + 0.6, 0.9, "triangle", 0.12); });
    noise(t + 0.6, 0.5, 0.05, "highpass", 6000);
  },
  badge: function (t) { tone(1568, t, 0.7, "sine", 0.16); tone(2093, t + 0.12, 0.7, "sine", 0.12); tone(2637, t + 0.24, 0.8, "sine", 0.09); },
  win: function (t) { [0, 4, 7, 12, 16].forEach(function (s, i) { tone(523 * semi(s), t + i * 0.06, 0.4, "triangle", 0.16); }); }
};
var HAPT = { ok: 12, bad: [30, 50, 30], coin: 10, level: [20, 60, 20, 60, 90], badge: [15, 40, 15], combo: [10, 30, 10], flip: 6, swipe: 14, win: [20, 40, 60], mic: 8 };
HAPT.tap = 8; HAPT.pop = 10; HAPT.chest = [20, 50, 20, 50, 120]; HAPT.claim = [12, 30, 25];
/* iPhone has no vibration API; Safari 18+ plays a light haptic tick when a switch control is toggled, so a hidden
   switch is toggled once per pulse instead. */
var HX = null;
function iosTick() {
  try {
    if (!HX) { HX = document.createElement("label"); HX.setAttribute("aria-hidden", "true"); HX.style.cssText = "position:fixed;left:-200px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none"; var i = document.createElement("input"); i.type = "checkbox"; i.setAttribute("switch", ""); i.tabIndex = -1; HX.appendChild(i); document.body.appendChild(HX); }
    HX.click();
  } catch (e) { }
}
var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function buzz(p) {
  if (!S.hap || !p) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  var done = false;
  try { if (navigator.vibrate && !IOS) done = navigator.vibrate(p); } catch (e) { }
  if (!done && IOS) { var n = Array.isArray(p) ? Math.min(3, Math.ceil(p.length / 2)) : 1; iosTick(); for (var k = 1; k < n; k++) setTimeout(iosTick, k * 90); }
}
FX.play = function (name, arg) {
  buzz(HAPT[name]);
  if (!S.snd || !SFX[name]) return;
  var ac = acInit(); if (!ac || ac.state !== "running") return;
  try { SFX[name](ac.currentTime + 0.005, arg); } catch (e) { }
};

/* ---------- background music: generative maqam with oud-like plucks, drone and darbuka ---------- */
var TRACKS = {
  hijaz: { n: "Souq morning", ar: "حِجاز", bpm: 100, root: D4, sc: [0, 1, 4, 5, 7, 8, 10], rh: "maqsum" },
  bayati: { n: "Café on Rainbow Street", ar: "بَياتي", bpm: 84, root: D4, sc: [0, 1.5, 3, 5, 7, 8, 10], rh: "baladi" },
  nahawand: { n: "Amman at night", ar: "نَهاوَنْد", bpm: 72, root: D4, sc: [0, 2, 3, 5, 7, 8, 11], rh: "wahda" },
  rast: { n: "Desert road to Wadi Rum", ar: "راسْت", bpm: 92, root: D4 * semi(-2), sc: [0, 2, 3.5, 5, 7, 9, 10.5], rh: "saidi" }
};
/* eight eighth-notes per bar. D = doum (low), T = tak (high), k = soft ka */
var RHY = { maqsum: "DT.TD.T.", baladi: "DD.TD.T.", wahda: "D..kT.k.", saidi: "DT.DD.T." };
var MZ = { on: false, step: 0, next: 0, timer: null, motifA: null, motifB: null };
function degFreq(tr, d) { var n = tr.sc.length, o = Math.floor(d / n), i = ((d % n) + n) % n; return tr.root * Math.pow(2, o + tr.sc[i] / 12); }
function makeMotif() {
  var pats = ["x.xx.x..", "x.x.xxx.", "xx.x.x..", "x..xx.x.", "x.xxx...", ".xx.x.x."], p = pats[Math.floor(Math.random() * pats.length)];
  var d = 4 + Math.floor(Math.random() * 3), notes = [];
  for (var i = 0; i < 8; i++) { if (p[i] === "x") { d += [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]; d = Math.max(0, Math.min(10, d)); notes.push(d); } else notes.push(null); }
  return notes;
}
function pluck(f, t, v, dur) {
  var ac = FX.ac, o1 = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
  o1.type = "sawtooth"; o2.type = "triangle"; o1.frequency.value = f; o2.frequency.value = f * 1.004;
  lp.type = "lowpass"; lp.Q.value = 3; lp.frequency.setValueAtTime(f * 6, t); lp.frequency.exponentialRampToValueAtTime(f * 1.2, t + 0.25);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(FX.musG); g.connect(FX.verb);
  o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}
function drum(ch, t) {
  if (ch === "D") { tone(120, t, 0.32, "sine", 0.55, FX.musG, 48); noise(t, 0.04, 0.08, "lowpass", 400, FX.musG); }
  else if (ch === "T") { noise(t, 0.07, 0.22, "highpass", 2800, FX.musG); tone(700, t, 0.03, "triangle", 0.06, FX.musG); }
  else if (ch === "k") { noise(t, 0.05, 0.1, "highpass", 3500, FX.musG); }
}
function musStep(tr, s, t, e) {
  var pos = s % 8, bar = Math.floor(s / 8) % 8;
  drum(RHY[tr.rh][pos], t);
  if (bar % 4 === 3 && pos >= 6) drum("k", t + e / 2); /* little roll at the end of a phrase */
  if (pos === 0) {
    if (bar === 0) { MZ.motifA = makeMotif(); MZ.motifB = makeMotif(); }
    tone(tr.root / 2, t, e * 8.2, "sine", 0.14, FX.musG, 0, 0.4);
    tone(tr.root * 0.75, t, e * 8.2, "sine", 0.05, FX.musG, 0, 0.6);
  }
  /* form A A' B cadence, played twice */
  var m = bar % 4 === 2 ? MZ.motifB : MZ.motifA, d = m && m[pos];
  if (bar % 4 === 3) d = [4, null, 3, 2, null, 1, 0, null][pos];
  if (bar % 4 === 1 && d !== null && d !== undefined && pos >= 5) d = Math.max(0, d - 1);
  if (d !== null && d !== undefined) pluck(degFreq(tr, d + 7), t, 0.16, e * 2.4);
  if (bar % 2 === 1 && pos === 4 && Math.random() < 0.5) pluck(degFreq(tr, 14 + Math.floor(Math.random() * 3)), t, 0.05, e * 3);
}
function musTick() {
  if (!MZ.on || !FX.ac) return;
  var tr = TRACKS[S.track] || TRACKS.hijaz, e = 60 / tr.bpm / 2;
  while (MZ.next < FX.ac.currentTime + 0.3) {
    var sw = MZ.step % 2 ? e * 0.08 : 0; /* a touch of swing */
    try { musStep(tr, MZ.step, MZ.next + sw, e); } catch (x) { }
    MZ.next += e; MZ.step++;
  }
}
function musLevel() { return MZ.on ? 0.55 * (S.mvol || 0.5) * (FX.ducked ? 0.25 : 1) : 0; }
function musRamp(sec) { if (!FX.ac) return; var g = FX.musG.gain, t = FX.ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(musLevel(), t + (sec || 0.4)); }
function musStart() {
  var ac = acInit(); if (!ac || MZ.on) return;
  MZ.on = true; MZ.step = 0; MZ.next = ac.currentTime + 0.12;
  musRamp(1.6); clearInterval(MZ.timer); MZ.timer = setInterval(musTick, 70); musTick();
}
function musStop() { if (!MZ.on) return; MZ.on = false; musRamp(0.5); var tm = MZ.timer; setTimeout(function () { if (!MZ.on) clearInterval(tm); }, 600); }
FX.duck = function (sec) {
  FX.ducked = true; musRamp(0.15);
  clearTimeout(FX.duckT); FX.duckT = setTimeout(function () { if (!MIC.on) { FX.ducked = false; musRamp(0.8); } }, (sec || 2) * 1000);
};
/* duck the music while Nashmi talks or the mic listens */
var _speakBase = speak;
speak = function (text, el, rate) { if (MZ.on) FX.duck(Math.max(1.6, String(text || "").length * 0.09)); return _speakBase.apply(this, arguments); };
var _micStartBase = micStart, _micStopBase = micStop;
micStart = function () { FX.play("mic"); if (MZ.on) { FX.ducked = true; musRamp(0.15); } return _micStartBase.apply(this, arguments); };
micStop = function () { FX.play("micoff"); var r = _micStopBase.apply(this, arguments); if (MZ.on) FX.duck(0.6); return r; };

/* Unlock audio. Phones only let a page start sound inside a real "activation" event (touchend, pointerup, click,
   keydown), not on pointerdown from a finger, and iOS mutes Web Audio while the ring switch is on silent unless the page
   says it plays media. So: listen on every activation event until the context is really running, play a silent buffer
   to wake iOS, and ask for the "playback" audio session. */
function fxUnlock() {
  if (FX.ac && FX.ac.state === "running" && (!S.mus || MZ.on)) return;
  var ac = acInit(); if (!ac) return;
  try { if (navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback"; } catch (e) { }
  try { var b = ac.createBuffer(1, 1, 22050), s0 = ac.createBufferSource(); s0.buffer = b; s0.connect(ac.destination); s0.start(0); } catch (e) { }
  var go = function () {
    if (ac.state !== "running") return;
    if (S.mus && !MZ.on) musStart();
  };
  if (ac.state === "running") go(); else ac.resume().then(go).catch(function () { });
}
["touchend", "pointerup", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, fxUnlock, true); });
document.addEventListener("visibilitychange", function () {
  if (!FX.ac) return;
  if (document.hidden) FX.ac.suspend().catch(function () { }); else FX.ac.resume().catch(function () { });
});
var TAPSEL = ".btn, .chipb, .opt, .tile, nav.side a, .cc, .ibtn, #tabbar a, .mn-go, .mnode, .vchip, .sq, .chs, .rwd, .jpin, [data-w], [data-mis], [role=switch], button, a[href^='#']";
/* every press makes a sound that fits what was pressed */
function pressSound(el) {
  if (el.matches("[role=switch], .sw")) return el.classList.contains("on") ? "off" : "on";
  if (el.matches("[data-close], .x, .mclose")) return "close";
  if (el.matches("#tabbar a, nav.side a, .chs, .jpin")) return "nav";
  if (el.matches(".chipb, .opt, .tile, .vchip, .rwd, [data-w]")) return "chip";
  if (el.matches(".btn, .mn-go, [data-mis], .lucky")) return "press";
  return "tap";
}
document.addEventListener("pointerdown", function (e) {
  if (!e.target.closest || e.button > 0) return;
  var el = e.target.closest(TAPSEL); if (!el || el.disabled) return;
  FX.play(pressSound(el)); fxPressT = Date.now();
}, true);
/* a whoosh on every page change; back sounds different */
var _routeFx = route, fxLastH = location.hash, fxPressT = 0;
route = function () {
  var h = location.hash || "#home";
  if (h !== fxLastH) { var bk = window.SWIPEBACK && (SWIPEBACK.isBack(h) || SWIPEBACK.wasBack); if (bk || Date.now() - fxPressT > 400) FX.play(bk ? "back" : "nav"); fxLastH = h; }
  return _routeFx.apply(this, arguments);
};
/* pop-ups open and close with a sound */
var _modalFx = modal;
modal = function () {
  FX.play("open");
  var m = _modalFx.apply(this, arguments);
  if (m && m.close) { var c = m.close; m.close = function () { FX.play("close"); return c.apply(this, arguments); }; }
  return m;
};
/* on iPhone the haptic tick only works inside a click */
document.addEventListener("click", function (e) { if (IOS && e.target.closest && e.target.closest(TAPSEL)) buzz(HAPT.tap); }, true);

/* ---------- hooks into existing moments ---------- */
var _addXPBase = addXP;
addXP = function (n) { FX.play("coin"); return _addXPBase.apply(this, arguments); };
var _levelUpBase = levelUp;
levelUp = function () { FX.play("level"); return _levelUpBase.apply(this, arguments); };
var _checkBadgesBase = checkBadges;
checkBadges = function () {
  var n0 = Object.keys(S.badges).length; var r = _checkBadgesBase.apply(this, arguments); var n1 = Object.keys(S.badges).length;
  for (var i = 0; i < n1 - n0; i++) setTimeout(function () { FX.play("badge"); }, 900 + i * 2500);
  return r;
};

/* ---------- combo meter ---------- */
FX.answer = function (ok, item) {
  if (ok) {
    FX.combo++;
    if (FX.combo > (S.st.combo || 0)) S.st.combo = FX.combo;
    if (S.qd && S.qd.date === today()) S.qd.combo = Math.max(S.qd.combo || 0, FX.combo);
    if (item && item.id && S.miss[item.id]) { if (--S.miss[item.id] <= 0) delete S.miss[item.id]; }
    if (FX.combo >= 3 && FX.combo % 5 === 0) { FX.play("combo", FX.combo); confetti(24); } else FX.play("ok", FX.combo);
  } else {
    FX.combo = 0; FX.play("bad");
    if (item && item.id) { S.miss[item.id] = (S.miss[item.id] || 0) + 1; }
  }
  comboChip();
};
function comboChip() {
  var c = $("#combo"); if (!c) return;
  if (FX.combo >= 3) {
    c.innerHTML = ic("fire") + '<b>' + FX.combo + '</b><span>combo</span>';
    c.classList.add("on"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  } else c.classList.remove("on");
}

/* ---------- page transitions (View Transitions API with a plain fallback) ---------- */
var _routeBase = route, lastHash = null;
route = function () {
  var h = location.hash || "#home", same = h === lastHash; lastHash = h;
  document.documentElement.classList.toggle("same", same);
  if (!same && document.startViewTransition && !RM && MAIN.childElementCount && VT_OK) {
    try { var vt = document.startViewTransition(function () { _routeBase(); }); [vt.ready, vt.finished, vt.updateCallbackDone].forEach(function (pr) { if (pr && pr.catch) pr.catch(function () { }); }); return; } catch (e) { }
  }
  _routeBase();
};
var VT_OK = !!(window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches);
if (document.startViewTransition && VT_OK) document.documentElement.classList.add("vt");

/* ---------- swipe gesture (flashcards): 1:1 tracking, velocity-aware release, spring back ---------- */
FX.swipeable = function (el, o) {
  /* o: {can(): bool, onSwipe(dir, x, y), onTap()} ; dir = "right" | "left" | "up" */
  var st = null, lab = { right: $(".sw-r", el), left: $(".sw-l", el), up: $(".sw-u", el) };
  el.style.touchAction = "none";
  function setLab(dir, p) { Object.keys(lab).forEach(function (k) { if (lab[k]) lab[k].style.opacity = k === dir ? Math.min(1, p) : 0; }); }
  el.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 || e.target.closest("button, a")) return;
    st = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, moved: false, say: !!e.target.closest(".say"), hist: [[e.clientX, e.clientY, performance.now()]] };
    try { el.setPointerCapture(e.pointerId); } catch (x) { }
    el.style.transition = "none";
  });
  el.addEventListener("pointermove", function (e) {
    if (!st) return;
    st.dx = e.clientX - st.x; st.dy = e.clientY - st.y;
    if (!st.moved && Math.hypot(st.dx, st.dy) > 6) st.moved = true;
    if (!st.moved) return;
    st.hist.push([e.clientX, e.clientY, performance.now()]); if (st.hist.length > 5) st.hist.shift();
    var dy = st.dy < 0 ? st.dy : st.dy * 0.25; /* resist downward drags */
    el.style.transform = "translate(" + st.dx + "px," + dy + "px) rotate(" + (st.dx * 0.05) + "deg)";
    if (o.can()) {
      var w = el.offsetWidth, h = el.offsetHeight;
      if (Math.abs(st.dx) > -st.dy) setLab(st.dx > 0 ? "right" : "left", Math.abs(st.dx) / (w * 0.35));
      else setLab("up", -st.dy / (h * 0.3));
    }
  });
  function end(e) {
    if (!st) return;
    var s = st; st = null; setLab("", 0);
    if (!s.moved) { el.style.transition = ""; el.style.transform = ""; if (!s.say) o.onTap(); return; }
    el._drag = true; setTimeout(function () { el._drag = false; }, 0);
    var a = s.hist[0], b = s.hist[s.hist.length - 1], dt = Math.max(1, b[2] - a[2]);
    var vx = (b[0] - a[0]) / dt, vy = (b[1] - a[1]) / dt, w = el.offsetWidth, h = el.offsetHeight, dir = null;
    if (o.can()) {
      if (Math.abs(s.dx) >= -s.dy) { if (Math.abs(s.dx) > w * 0.35 || (Math.abs(vx) > 0.5 && Math.abs(s.dx) > 30)) dir = s.dx > 0 ? "right" : "left"; }
      else if (-s.dy > h * 0.3 || (vy < -0.5 && s.dy < -30)) dir = "up";
    }
    if (dir) {
      var tx = dir === "up" ? s.dx : (dir === "right" ? 1 : -1) * (window.innerWidth * 0.9), ty = dir === "up" ? -window.innerHeight * 0.8 : s.dy * 0.25 + vy * 120;
      el.style.transition = "transform .24s cubic-bezier(0.23,1,0.32,1), opacity .24s";
      el.style.transform = "translate(" + tx + "px," + ty + "px) rotate(" + (dir === "up" ? 0 : (dir === "right" ? 18 : -18)) + "deg)"; el.style.opacity = "0";
      FX.play("swipe");
      setTimeout(function () {
        o.onSwipe(dir, e.clientX, e.clientY);
        el.style.transition = "none"; el.style.transform = "translateY(14px) scale(.96)"; el.style.opacity = "0";
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          el.style.transition = "transform .26s cubic-bezier(0.23,1,0.32,1), opacity .2s"; el.style.transform = ""; el.style.opacity = "";
        }); });
      }, 200);
    } else {
      if (!o.can() && Math.hypot(s.dx, s.dy) > 40) toast("Flip the card first, then swipe");
      el.style.transition = "transform .42s cubic-bezier(0.34,1.56,0.64,1)"; el.style.transform = "";
    }
  }
  /* a drag must not also count as a click (which would speak the word) */
  el.addEventListener("click", function (e) { if (el._drag) { e.stopPropagation(); e.preventDefault(); el._drag = false; } }, true);
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
};

/* ---------- daily quests ---------- */
var QPOOL = [
  { id: "daily", t: "Finish your Daily 10", ar: "عَشِر كَلِمات", n: 1, key: "dailyDone", href: "daily" },
  { id: "xp", t: "Earn 60 XP today", ar: "سِتّين نُقْطَة", n: 60, href: "practice" },
  { id: "rev", t: "Review 15 flashcards", ar: "راجِع البِطاقات", n: 15, key: "reviews", href: "cards" },
  { id: "speak", t: "Say 6 things out loud", ar: "اِحْكي بْصوت عالي", n: 6, key: "speak", href: "speak" },
  { id: "listen", t: "Get 10 listening answers", ar: "دَرِّب وِدْنَك", n: 10, key: "listen", href: "listen" },
  { id: "gym", t: "Finish 3 Practice Gym rounds", ar: "تْمَرَّن", n: 3, key: "gym", href: "practice" },
  { id: "ai", t: "Send 5 messages in Live talk", ar: "دَرْدِش مَع نَشْمي", n: 5, key: "ai", href: "ai" },
  { id: "combo", t: "Hit a combo of 8 right answers", ar: "ثَمانْيِة وَرا بَعِض", n: 8, href: "practice" },
  { id: "story", t: "Read one story to the end", ar: "اِقْرا قِصَّة", n: 1, key: "stories", href: "stories" },
  { id: "write", t: "Write one text in the Writing lab", ar: "اُكْتُب", n: 1, key: "writes", href: "write" }
];
function qSnapshot() { var b = Object.assign({}, S.st); b.stories = Object.keys(S.stories).length; return b; }
function ensureQuests() {
  var d = today();
  if (S.qd && S.qd.date === d) return S.qd;
  var seed = dnum(d), rest = QPOOL.slice(1), ids = ["daily"];
  while (ids.length < 3) { seed = (seed * 9301 + 49297) % 233280; var q = rest.splice(seed % rest.length, 1)[0]; ids.push(q.id); }
  S.qd = { date: d, ids: ids, base: qSnapshot(), done: {}, combo: 0, chest: 0 };
  return S.qd;
}
function qObj(id) { return QPOOL.filter(function (q) { return q.id === id; })[0]; }
function qProg(q) {
  var b = S.qd.base || {};
  if (q.id === "xp") return S.days[today()] || 0;
  if (q.id === "combo") return S.qd.combo || 0;
  if (q.id === "daily") return dailyToday() ? 1 : 0;
  if (q.key === "stories") return Object.keys(S.stories).length - (b.stories || 0);
  return (S.st[q.key] || 0) - (b[q.key] || 0);
}
var questBusy = false;
function checkQuests() {
  if (questBusy || !S.onb) return;
  var qd = ensureQuests(), fresh1 = [];
  qd.ids.forEach(function (id) { var q = qObj(id); if (q && !qd.done[id] && qProg(q) >= q.n) { qd.done[id] = Date.now(); fresh1.push(q); } });
  if (!fresh1.length) return;
  questBusy = true;
  fresh1.forEach(function (q) { toast("Quest done: " + q.t, "v"); });
  var all = qd.ids.every(function (id) { return qd.done[id]; });
  if (all && !qd.chest) {
    qd.chest = 1;
    setTimeout(function () {
      FX.play("win"); confetti(90);
      modal('<div style="text-align:center"><div class="chest">' + ic("gift") + '</div><h2>All 3 quests done!</h2><p class="ar big">' + A("يِعْطيك العافْيِة!") + '</p><p>Treasure chest: <b>+30 bonus XP</b>. Same time tomorrow?</p><button class="btn pink" data-close>Yalla</button></div>');
      fillTL($("#modalRoot")); addXP(30, "quest chest");
    }, 700);
  } else { FX.play("coin"); addXP(10, "quest"); }
  questBusy = false;
}
function questCard() {
  if (!S.onb) return "";
  var qd = ensureQuests();
  return '<div class="card quests"><div class="row" style="justify-content:space-between"><h2 style="margin:0">' + ic("target") + ' Today\'s quests</h2><span class="k">' + Object.keys(qd.done).length + ' / 3</span></div>' +
    qd.ids.map(function (id) {
      var q = qObj(id); if (!q) return ""; var p = Math.min(q.n, Math.max(0, qProg(q))), dn = !!qd.done[id];
      return '<a class="quest' + (dn ? " dn" : "") + '" href="#' + q.href + '"><span class="ck' + (dn ? " on" : "") + '">' + (dn ? ic("check") : "") + '</span><span class="qt"><b>' + esc(q.t) + '</b><span class="bar"><i style="width:' + (p / q.n * 100) + '%"></i></span></span><span class="qn">' + p + '/' + q.n + '</span></a>';
    }).join("") + '</div>';
}
var _barBase = bar;
bar = function () {
  _barBase.apply(this, arguments);
  try { checkQuests(); } catch (e) { }
  if (FX.ac) { if (S.mus && !MZ.on) musStart(); else if (!S.mus && MZ.on) musStop(); }
  fxIcon();
};
var _homeBase = VIEWS.home;
VIEWS.home = function () {
  var h = _homeBase.apply(this, arguments);
  var cut = h.indexOf('<div class="grid">');
  return cut > 0 ? h.slice(0, cut) + questCard() + h.slice(cut) : questCard() + h;
};
if (_homeBase.after) VIEWS.home.after = _homeBase.after;

/* ---------- sound panel in the header ---------- */
function fxPanel() {
  var p = $("#fxPanel");
  if (p.classList.contains("open")) { p.classList.remove("open"); return; }
  var sw = function (k, label, sub) { return '<button class="sw' + (S[k] ? " on" : "") + '" data-fx="' + k + '" role="switch" aria-checked="' + (S[k] ? "true" : "false") + '"><span class="knob"></span><span><b>' + label + '</b><small>' + sub + '</small></span></button>'; };
  p.innerHTML = '<div class="card"><h3 style="margin-top:0">Sound and feel</h3>' +
    sw("snd", "Sound effects", "Pops, chimes, coins") + sw("mus", "Background music", "Generated live in Arabic maqams") +
    '<div class="tracks">' + Object.keys(TRACKS).map(function (k) { var t = TRACKS[k]; return '<button class="chipb' + (S.track === k ? " on" : "") + '" data-track="' + k + '"><span class="ar">' + t.ar + '</span> ' + t.n + '</button>'; }).join("") + '</div>' +
    '<label for="fxVol" class="k">Music volume</label><input type="range" id="fxVol" min="0.1" max="1" step="0.05" value="' + (S.mvol || 0.5) + '">' +
    sw("hap", "Vibration", "On phones that allow it") + '</div>';
  p.classList.add("open");
  $("#fxVol").oninput = function (e) { S.mvol = +e.target.value; musRamp(0.1); save(); };
}
document.addEventListener("click", function (e) {
  if (!e.target.closest) return;
  if (e.target.closest("#fxBtn")) { fxPanel(); return; }
  var p = $("#fxPanel"); if (!p) return;
  var b = e.target.closest("[data-fx]");
  if (b) {
    var k = b.getAttribute("data-fx"); S[k] = S[k] ? 0 : 1; save();
    b.classList.toggle("on", !!S[k]); b.setAttribute("aria-checked", S[k] ? "true" : "false");
    if (k === "mus") { if (S.mus) musStart(); else musStop(); }
    if (k === "snd" && S.snd) FX.play("pop");
    if (k === "hap" && S.hap) buzz([15, 40, 15]);
    fxIcon(); return;
  }
  var t = e.target.closest("[data-track]");
  if (t) { S.track = t.getAttribute("data-track"); save(); $$("#fxPanel [data-track]").forEach(function (x) { x.classList.toggle("on", x === t); }); if (!S.mus) { S.mus = 1; musStart(); var m = $('#fxPanel [data-fx="mus"]'); if (m) { m.classList.add("on"); m.setAttribute("aria-checked", "true"); } fxIcon(); } else { MZ.step = 0; } return; }
  if (p.classList.contains("open") && !e.target.closest("#fxPanel")) p.classList.remove("open");
});
function fxIcon() { var b = $("#fxBtn"); if (b) { b.innerHTML = ic(S.snd || S.mus ? "note" : "mute"); b.classList.toggle("live", !!S.mus); } }

fxIcon();
