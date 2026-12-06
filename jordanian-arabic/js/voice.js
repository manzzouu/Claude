/* ---------- voice and listening controls ----------
   One steady learner pace for every recording (js/voicepack.js), and controls so each learner can practise at their level:
   - speed presets (Slow, Learner, Native, Fast) plus a fine slider, shared by every page that plays audio;
   - repeat: a tapped phrase plays 1, 2 or 3 times;
   - pause to repeat after me: a gap after each phrase and each line of a dialogue, sized to the phrase, for shadowing;
   - second tap slower: tapping the same phrase again within a few seconds plays it at 0.75 of the speed;
   - choice of the recorded voice (Lina or Omar) and of the backup voice for anything not recorded. */
var VOX = { tok: 0, tap: 0, last: "", at: 0, slow: false };
var VSPD = [[0.8, "Slow"], [1, "Learner"], [1.15, "Native"], [1.3, "Fast"]];
if (S.vrep == null) { S.vrep = 1; S.vgap = 0; S.vslow = 1; }
document.addEventListener("pointerdown", function () { VOX.tap = Date.now(); }, true);
document.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") VOX.tap = Date.now(); }, true);

var _speakV = speak;
speak = function (text, el, rate) {
  var user = Date.now() - VOX.tap < 700, my = ++VOX.tok, r = rate || S.rate || 1, now = Date.now();
  if (user) {
    var same = VOX.last === text && now - VOX.at < 5000;
    VOX.slow = same && S.vslow ? !VOX.slow : false;
    if (VOX.slow) r *= 0.75;
    VOX.last = text; VOX.at = now;
  }
  var n = user ? Math.max(1, Math.min(3, S.vrep || 1)) : 1;
  var t = ttsText(text);
  var gap = function () { var d = window.VP && VP.has(t) ? VP.dur(t, r) : 0.25 + String(t).length / 14; return new Promise(function (res) { setTimeout(res, 1000 * Math.max(0.5, d * (S.vgap || 0.35))); }); };
  var p = _speakV(text, el, r);
  if (n < 2) return p;
  return (async function () {
    await p;
    for (var i = 1; i < n && VOX.tok === my; i++) { await gap(); if (VOX.tok !== my) return; await _speakV(text, el, r); }
  })();
};
var _stopV = stopSpeak;
stopSpeak = function () { VOX.tok++; _stopV.apply(this, arguments); };

function spdLabel(r) { var m = VSPD.filter(function (s) { return Math.abs(s[0] - r) < 0.01; })[0]; return (m ? m[1] + " · " : "") + (+r).toFixed(2).replace(/0$/, "") + "×"; }
/* the shared speed control; id and lab keep the ids older page code expects */
function speedRow(id, lab) {
  var r = S.rate || 1;
  return '<div class="spdrow"><span class="spdt">' + ic("speaker") + 'Speed</span><div class="chips spdc">' + VSPD.map(function (s) { return '<button class="chipb' + (Math.abs(s[0] - r) < 0.01 ? " on" : "") + '" data-spd="' + s[0] + '">' + s[1] + '</button>'; }).join("") + '</div>' +
    '<input type="range" class="spdr" id="' + (id || "spd" + Math.random().toString(36).slice(2, 6)) + '" min="0.6" max="1.4" step="0.05" value="' + r + '" aria-label="Speed"><span class="spdv"' + (lab ? ' id="' + lab + '"' : "") + '>' + spdLabel(r) + '</span></div>';
}
function setRate(r) {
  S.rate = Math.round(Math.max(0.6, Math.min(1.4, r)) * 100) / 100; save();
  $$(".spdr").forEach(function (x) { x.value = S.rate; });
  $$(".spdv").forEach(function (x) { x.textContent = spdLabel(S.rate); });
  $$("[data-spd]").forEach(function (x) { x.classList.toggle("on", Math.abs(+x.getAttribute("data-spd") - S.rate) < 0.01); });
}
document.addEventListener("input", function (e) { if (e.target.classList && e.target.classList.contains("spdr")) { setRate(+e.target.value); } }, true);

var VSAMPLE2 = "شو أَخْبارَك؟";
function voiceCard() {
  var rec = window.VP && VP.ready && VP.man ? Object.keys(VP.man.voices) : [];
  var curRec = window.VP && VP.voice ? VP.voice() : null, cur = S.voice || "auto";
  var dev = arVoices().slice().sort(function (a, b) { return rankVoice(b) - rankVoice(a); });
  var opt = function (k, v, label, sub) { return '<button class="chipb' + (S[k] === v ? " on" : "") + '" data-vx="' + k + '" data-vv="' + v + '">' + label + (sub ? '<small>' + sub + '</small>' : "") + '</button>'; };
  var vcard = function (k) {
    var o = VP.man.voices[k];
    return '<button class="vxv' + (curRec === k ? " on" : "") + '" data-voice="rec:' + k + '"><span class="vxa vx' + o.g + '">' + esc(o.label.charAt(0)) + '</span><b>' + esc(o.label) + '</b><small>' + (o.g === "f" ? "Female" : "Male") + ', Amman accent</small><span class="vxp">' + ic(curRec === k ? "check" : "play") + '</span></button>';
  };
  var back = cur.indexOf("rec:") === 0 || cur === "auto" ? "auto" : cur;
  return '<div class="card vxcard" id="voiceCard"><h2 style="margin-top:0">' + ic("speaker") + ' Voice and listening</h2>' +
    (rec.length ? '<p class="mut" style="margin-top:0">Lesson phrases come with ready-made audio in an Amman accent (made with neural voices, not recorded by people), played at one steady pace so you can follow it.</p><div class="vxvs">' + rec.map(vcard).join("") + '</div>' :
      '<p class="mut" style="margin-top:0">Loading the recorded voices…</p>') +
    '<h3>Pace</h3>' + speedRow() +
    '<p class="mut vxhint"><b>Learner</b> is a calm native pace. <b>Native</b> is how people in Amman really talk. Try Learner first, then move up a step each week.</p>' +
    '<h3>Practice</h3>' +
    '<div class="vxrow"><span>Play each phrase</span><div class="chips">' + opt("vrep", 1, "Once") + opt("vrep", 2, "Twice") + opt("vrep", 3, "3 times") + '</div></div>' +
    '<div class="vxrow"><span>Pause so I can repeat</span><div class="chips">' + opt("vgap", 0, "Off") + opt("vgap", 0.8, "Short") + opt("vgap", 1.5, "Long") + '</div></div>' +
    '<div class="vxrow"><span>Tap again to hear it slower</span><div class="chips">' + opt("vslow", 1, "On") + opt("vslow", 0, "Off") + '</div></div>' +
    '<div class="vxrow"><span>Say ق as</span><div class="chips">' + opt("qaf", "g", "g", "most of Jordan") + opt("qaf", "a", "ʔ", "Amman city") + '</div></div>' +
    '<div class="row"><button class="btn tq" id="vTest">' + ic("play") + 'Try these settings</button></div>' +
    '<details class="vxmore"><summary>Backup voice for phrases that are not recorded yet</summary>' +
    '<p class="mut">A few newer lines (some long stories and the Fuṣḥā comparisons) have no recording yet. For those the app uses a voice on your device, which may sound less local. On Windows, Microsoft Edge has natural Jordanian voices (Sana and Taim).</p>' +
    '<div class="chips">' + '<button class="chipb' + (back === "auto" ? " on" : "") + '" data-voice="' + (curRec ? "rec:" + curRec : "auto") + '">Auto (best available)</button>' +
    (CAP.tts ? ["buttery", "airy", "glassy", "rounded"].map(function (v) { return '<button class="chipb' + (cur === "claude:" + v ? " on" : "") + '" data-voice="claude:' + v + '">Claude: ' + v + '</button>'; }).join("") : "") +
    dev.map(function (v) { return '<button class="chipb' + (cur === "device:" + v.name ? " on" : "") + '" data-voice="device:' + esc(v.name) + '">' + esc(v.name) + '<small>' + esc(v.lang) + '</small></button>'; }).join("") + '</div>' +
    '<p class="mut">Choosing a backup voice here stops the recordings. Pick Lina or Omar above to bring them back.</p></details></div>';
}
document.addEventListener("click", function (e) {
  if (!e.target.closest) return;
  var b = e.target.closest("[data-spd]");
  if (b) { setRate(+b.getAttribute("data-spd")); VOX.last = ""; speak(VSAMPLE2); return; }
  var x = e.target.closest("[data-vx]");
  if (x) {
    var k = x.getAttribute("data-vx"), v = x.getAttribute("data-vv"); S[k] = isNaN(+v) ? v : +v; save();
    $$('[data-vx="' + k + '"]').forEach(function (y) { y.classList.toggle("on", y === x); });
    if (k === "qaf" && window.TL_QAF !== undefined) TL_QAF = S.qaf === "a" ? "'" : "g";
    if (k === "vrep" || k === "qaf") { VOX.last = ""; speak(VSAMPLE2); }
    return;
  }
}, true);
