/* ---------- recorded Jordanian voice packs ----------
   Every phrase of the course can be pre-recorded once with Azure's Jordanian neural voices (ar-JO Sana and Taim) by
   tools/voicepack (see its README). The recordings ship with the app as a few binary packs plus an index, so no key and
   no network service is needed to play them. When a phrase has a recording, it is played instead of a synthetic voice;
   anything not recorded (for example a live chat reply) falls back to the voices in app.js.
   Layout: audio/manifest.json  {"voices":{"sana":{"label":"Sana","g":"f"}, ...}}
           audio/<voice>/index.json  {"<key>":[pack, offset, length], ...}
           audio/<voice>/p<pack>.mp3  concatenated MP3 clips */
var VP = { man: null, idx: {}, packs: {}, cur: null, ready: false };
/* FNV-1a 32-bit over UTF-16 code units: the same function is used by the build tool */
function vpKey(t) { var h = 0x811c9dc5; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
VP.voice = function () {
  if (!VP.man) return null;
  var v = (S.voice || "auto"), vs = VP.man.voices || {};
  if (v.indexOf("rec:") === 0 && vs[v.slice(4)]) return v.slice(4);
  if (v === "auto") { var ks = Object.keys(vs); if (!ks.length) return null; return vs[S.recv] ? S.recv : ks[0]; }
  return null;
};
VP.load = function () {
  return fetch("audio/manifest.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (m) {
    if (!m || !m.voices) return;
    VP.man = m;
    return Promise.all(Object.keys(m.voices).map(function (v) {
      return fetch("audio/" + v + "/index.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) VP.idx[v] = j; });
    })).then(function () { VP.ready = true; var vc = document.getElementById("voiceCard"); if (vc && window.voiceCard) vc.outerHTML = voiceCard(); });
  }).catch(function () { });
};
VP.has = function (t) { var v = VP.voice(); return !!(v && VP.idx[v] && VP.idx[v][vpKey(t)]); };
function vpPack(v, n) {
  var k = v + "/" + n;
  if (!VP.packs[k]) VP.packs[k] = fetch("audio/" + v + "/p" + n + ".mp3").then(function (r) { if (!r.ok) throw new Error("pack"); return r.arrayBuffer(); }).catch(function (e) { delete VP.packs[k]; throw e; });
  return VP.packs[k];
}
VP.stop = function () { if (VP.cur) { try { VP.cur.a.pause(); } catch (e) { } var c = VP.cur; VP.cur = null; c.done(); } };
/* Every clip carries its measured pace (Arabic letters a second, x10). Playing each one at VP.T letters a second makes
   all phrases sound equally fast; the learner's speed setting then scales that one steady pace. A clip that the other
   voice recorded better carries that voice's name in place 5. */
VP.T = 6.3;
VP.entry = function (t) { var v = VP.voice(); return v && VP.idx[v] && VP.idx[v][vpKey(t)]; };
VP.pace = function (e) { if (!e || !e[3]) return 0.94; return Math.max(0.8, Math.min(1.22, VP.T / (e[3] / 10))); };
VP.dur = function (t, rate) { var e = VP.entry(t); if (!e) return 0; return (e[2] * 8 / 32000) / (VP.pace(e) * (rate || S.rate || 1)); };
VP.play = function (t, rate) {
  var v = VP.voice(), e = v && VP.idx[v] && VP.idx[v][vpKey(t)];
  if (!e) return Promise.reject(new Error("none"));
  VP.stop();
  return vpPack(e[4] || v, e[0]).then(function (buf) {
    return new Promise(function (res) {
      var url = URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], { type: "audio/mpeg" }));
      var a = new Audio(url), fin = false;
      var done = function () { if (fin) return; fin = true; URL.revokeObjectURL(url); if (VP.cur && VP.cur.a === a) VP.cur = null; res(); };
      VP.cur = { a: a, done: done };
      a.preservesPitch = a.mozPreservesPitch = a.webkitPreservesPitch = true;
      a.playbackRate = Math.max(0.55, Math.min(1.7, VP.pace(e) * (rate || 1)));
      a.onended = a.onerror = done;
      a.play().catch(done);
    });
  });
};
/* preload the first pack after the page settles, so the first tap plays at once */
setTimeout(function () { VP.load().then(function () { var v = VP.voice(); if (v) vpPack(v, 0).catch(function () { }); }); }, 1500);
