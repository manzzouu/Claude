/* DEEP END: one hub for advanced practice.
   Long stories (c-adv.js), long hard sentences (LONGP), long-sentence listening and long-line shadowing. */
"use strict";
var DP = { tab: "read", top: "past", mode: "gist", src: "p", pick: -1 };
LONGP.forEach(function (p) { p.id = "lp" + hid(p[0]); });
function dpS() { if (!S.deep) S.deep = { seen: {}, sh: 0, best: {} }; return S.deep; }
function advStories() { return STORIES.filter(function (s) { return s.adv; }); }
function dpLines() { var o = []; advStories().forEach(function (s) { s.lines.forEach(function (l) { if (l[0].split(/\s+/).length >= 9) o.push([l[0], l[1], l[2], s.id, s.title]); }); }); return o; }
function dpWords(a) { return a.split(/\s+/).filter(Boolean); }
/* chunks of 2 to 4 words: the unit you hear, rebuild and shadow */
function dpChunks(a) {
  var w = dpWords(a), n = w.length <= 12 ? 2 : 3, out = [];
  for (var i = 0; i < w.length; i += n) out.push(w.slice(i, i + n).join(" "));
  if (out.length > 1 && out[out.length - 1].split(" ").length === 1) { var t = out.pop(); out[out.length - 1] += " " + t; }
  return out;
}

VIEWS.deep = function () {
  var d = dpS(), st = advStories(), read = st.filter(function (s) { return S.stories[s.id]; }).length, seen = Object.keys(d.seen).length;
  return '<h1>Deep end <span class="ar" style="font-size:1.2rem">عَ الغَميق</span></h1>' +
    '<p class="dpintro">For when the basics feel easy: long stories, long multi-clause sentences, fast listening and long-line shadowing. The basics are all still here, inside harder sentences.</p>' +
    '<div class="dpstats"><div><b>' + read + '/' + st.length + '</b><span>long stories read</span></div><div><b>' + seen + '/' + LONGP.length + '</b><span>hard sentences heard</span></div><div><b>' + (d.sh || 0) + '</b><span>long lines shadowed</span></div></div>' +
    '<div class="chips" id="dpTab">' + [["read", "book", "Long stories"], ["phr", "quote", "Hard sentences"], ["listen", "ear", "Listening"], ["shadow", "mic", "Shadowing"]].map(function (t) { return '<button class="chipb' + (DP.tab === t[0] ? " on" : "") + '" data-t="' + t[0] + '">' + ic(t[1]) + t[2] + '</button>'; }).join("") + '</div>' +
    '<div id="dpBox"></div>';
};
VIEWS.deep.after = function () {
  $("#dpTab").onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b) return; DP.tab = b.getAttribute("data-t"); $$("#dpTab .chipb").forEach(function (x) { x.classList.toggle("on", x === b); }); dpDraw(); };
  cleanup = function () { seqStop = true; };
  dpDraw();
};
function dpDraw() {
  stopSpeak(); if (MIC.on) micStop(); $("#dpBox").onclick = null;
  ({ read: dpRead, phr: dpPhr, listen: dpListen, shadow: dpShadow })[DP.tab]();
  fillTL($("#dpBox"));
}

/* ---------- long stories ---------- */
function dpRead() {
  $("#dpBox").innerHTML = '<div class="grid">' + advStories().map(function (s) {
    var words = s.lines.reduce(function (n, l) { return n + dpWords(l[0]).length; }, 0);
    return '<a class="card cc" href="#s-' + s.id + '" style="--c:' + LEVELS[4].color + '"><span class="ic">' + ic(S.stories[s.id] ? "check" : "book") + '</span><span class="tag l5">' + esc(s.kind) + ' · ' + s.lines.length + ' lines · ' + words + ' words</span><h3>' + esc(s.title) + '</h3><p class="ar" style="margin:0;font-size:1.1rem">' + esc(s.ar) + '</p><p class="mut" style="margin:6px 0 0">' + esc(s.intro) + '</p></a>';
  }).join("") + '</div>' +
  '<div class="card t-yel"><b>How to use a long story:</b> 1) listen once with the text hidden (switch off Fuṣḥā and English), 2) read along, 3) answer the questions, 4) shadow 3 lines you found hard, 5) retell it out loud in one minute.</div>';
}

/* ---------- hard sentences ---------- */
function dpPhr() {
  var list = LONGP.filter(function (p) { return p[3] === DP.top; }), T = LTOP[DP.top];
  $("#dpBox").innerHTML = toggles() + '<div class="chips" id="dpTop" style="margin-top:10px">' + Object.keys(LTOP).map(function (k) { return '<button class="chipb' + (DP.top === k ? " on" : "") + '" data-k="' + k + '">' + esc(LTOP[k][0]) + '</button>'; }).join("") + '</div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><div><h2 style="margin:0">' + esc(T[0]) + '</h2><p class="mut" style="margin:2px 0 0">' + esc(T[1]) + '</p></div><button class="btn tq sm" id="dpAll">' + ic("play") + 'Play all</button></div>' +
    list.map(function (p, i) {
      var d = dpS().seen[p.id];
      return '<div class="lp storyl' + (d ? " seen" : "") + '" data-i="' + LONGP.indexOf(p) + '"><div style="text-align:right">' + A(p[0]) + '<i class="tl" style="text-align:left"></i></div><p class="ar fus" style="margin:2px 0;text-align:right">' + esc(p[1]) + '</p><p class="en" style="margin:2px 0">' + esc(p[2]) + '</p><p class="lpn">' + esc(p[4]) + '</p>' +
        '<div class="row" style="gap:6px"><button class="btn sm tq" data-a="play">' + ic("speaker") + 'Play</button><button class="btn sm ghost" data-a="slow">Slow</button><button class="btn sm ghost" data-a="chunk">In chunks</button><button class="btn sm vio" data-a="sh">' + ic("mic") + 'Shadow it</button></div></div>';
    }).join("") + '</div>';
  bindToggles();
  $("#dpTop").onclick = function (e) { var b = e.target.closest("[data-k]"); if (!b) return; DP.top = b.getAttribute("data-k"); dpPhr(); fillTL($("#dpBox")); };
  $("#dpAll").onclick = function () { var L = $$("#dpBox .lp"); playSeq(list.map(function (p) { return p[0]; }), function (i) { L.forEach(function (el, j) { el.classList.toggle("now", i === j); }); if (i >= 0) { dpMark(list[i]); if (L[i]) L[i].scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" }); } }); };
  $("#dpBox").onclick = function (e) {
    var b = e.target.closest("[data-a]"); if (!b) return;
    var p = LONGP[+b.closest("[data-i]").getAttribute("data-i")], a = b.getAttribute("data-a");
    dpMark(p);
    if (a === "play") speak(p[0]); else if (a === "slow") speak(p[0], null, 0.75);
    else if (a === "chunk") speakLines(dpChunks(p[0]), null, 0.85);
    else if (a === "sh") { DP.tab = "shadow"; DP.src = "p"; DP.pick = LONGP.indexOf(p); $$("#dpTab .chipb").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-t") === "shadow"); }); dpDraw(); window.scrollTo(0, 0); }
  };
}
function dpMark(p) { var d = dpS(); if (!d.seen[p.id]) { d.seen[p.id] = 1; save(); } }

/* ---------- listening ---------- */
function dpListen() {
  $("#dpBox").innerHTML = '<div class="card"><div class="chips" id="dpMode">' + [["gist", "Hear it, pick the meaning"], ["gap", "Catch the missing word"], ["build", "Rebuild the sentence"]].map(function (m) { return '<button class="chipb' + (DP.mode === m[0] ? " on" : "") + '" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join("") + '</div>' +
    '<p class="mut" id="dpMd">' + dpModeNote() + '</p>' +
    '<div class="row"><label for="dpRate">Speed</label><input type="range" id="dpRate" min="0.75" max="1.25" step="0.05" value="' + S.rate + '" style="width:200px"><span id="dpRv">' + S.rate + '×</span></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn pink" id="dpGo">' + ic("play") + 'Start a round of 8</button></div>' +
    (dpS().best[DP.mode] != null ? '<p class="mut" style="margin:8px 0 0">Your best in this mode: ' + dpS().best[DP.mode] + '%</p>' : '') + '</div>' +
    '<div class="card t-tq"><b>Why it\'s harder:</b> every item is a full sentence of 12 to 25 words from the hard-sentence bank and the long stories, and the wrong answers come from the same topic, so you have to catch the details, not just one key word.</div>';
  $("#dpMode").onclick = function (e) { var b = e.target.closest("[data-m]"); if (!b) return; DP.mode = b.getAttribute("data-m"); dpListen(); };
  $("#dpRate").oninput = function (e) { S.rate = +e.target.value; $("#dpRv").textContent = S.rate + "×"; save(); };
  $("#dpGo").onclick = dpRound;
}
function dpModeNote() {
  return { gist: "You hear a long sentence. Pick the English that matches all of it.", gap: "You see the sentence with one word missing. Listen and pick the word that was said.", build: "The sentence is cut into chunks and shuffled. Listen and tap the chunks in the right order." }[DP.mode];
}
function dpPool(n) {
  var L = dpLines().map(function (l) { return { a: l[0], f: l[1], e: l[2], t: "story" }; });
  var P = LONGP.map(function (p) { return { a: p[0], f: p[1], e: p[2], t: p[3] }; });
  return shuffle(pick(P, Math.ceil(n * 0.6)).concat(pick(L, n))).slice(0, n);
}
function dpRound() {
  var pool = dpPool(8), mode = DP.mode, done = function (sc) { var d = dpS(); d.best[mode] = Math.max(d.best[mode] || 0, sc); S.st.listen += Math.round(sc / 10); addXP(15, "deep listening"); };
  if (mode === "build") return dpBuild(pool, done);
  var all = LONGP.map(function (p) { return { a: p[0], e: p[2], t: p[3] }; }).concat(dpLines().map(function (l) { return { a: l[0], e: l[2], t: "story" }; }));
  var items = pool.map(function (it) {
    if (mode === "gist") {
      var same = all.filter(function (x) { return x.t === it.t && x.a !== it.a; }), o = shuffle([it].concat(pick(same.length >= 3 ? same : all.filter(function (x) { return x.a !== it.a; }), 3)));
      return { q: "Listen to the whole sentence. What does it mean?", say: it.a, o: o.map(function (x) { return x.e; }), a: o.indexOf(it), eh: A(it.a) + '<i class="tl"></i><br>' + esc(it.e) };
    }
    var w = dpWords(it.a), cand = w.map(function (x, i) { return i; }).filter(function (i) { return i > 0 && strip(w[i]).replace(/[^؀-ۿ]/g, "").length >= 3; }), k = cand[Math.floor(Math.random() * cand.length)] || 1;
    var clean = function (x) { return x.replace(/[،,.!?؟:]/g, ""); }, right = clean(w[k]);
    var others = shuffle([].concat.apply([], all.map(function (x) { return dpWords(x.a).map(clean); })).filter(function (x) { return strip(x).length >= 3 && strip(x) !== strip(right); }));
    var opts = [right], seen = {}; seen[strip(right)] = 1;
    for (var j = 0; j < others.length && opts.length < 4; j++) if (!seen[strip(others[j])]) { seen[strip(others[j])] = 1; opts.push(others[j]); }
    opts = shuffle(opts);
    var shown = w.map(function (x, i) { return i === k ? '<span class="gapw">' + (/[،,.!?؟:]$/.test(x) ? "_____" + x.slice(-1) : "_____") + '</span>' : esc(x); }).join(" ");
    return { q: "", qh: '<span class="ar dpgap" lang="ar" dir="rtl">' + shown + '</span>', say: it.a, o: opts.map(function (x) { return '<span class="ar" lang="ar" dir="rtl">' + esc(x) + '</span>'; }), oh: 1, a: opts.indexOf(right), eh: A(it.a) + '<i class="tl"></i><br>' + esc(it.e) };
  });
  quizRun({ title: mode === "gist" ? "Deep listening: meaning" : "Deep listening: missing word", crumb: '<a href="#deep">Deep end</a> › Listening', items: items, pass: 70,
    after: function () { return '<button class="btn pink" id="dpAgain">Another round</button><a class="btn ghost" href="#deep">Back to Deep end</a>'; },
    onEnd: function (sc) { done(sc); var b = $("#dpAgain"); if (b) b.onclick = dpRound; } });
}
function dpBuild(pool, done) {
  var i = 0, right = 0;
  MAIN.innerHTML = '<div class="page"><p class="crumb"><a href="#deep">Deep end</a> › Rebuild</p><div class="card" id="dpB"></div></div>';
  function show() {
    var it = pool[i], ch = dpChunks(it.a), order = [], sh = shuffle(ch.map(function (_, j) { return j; }));
    if (ch.length > 1 && sh.every(function (v, j) { return v === j; })) sh.reverse();
    $("#dpB").innerHTML = '<div class="qhead"><span>Rebuild the sentence</span><span>' + (i + 1) + ' / ' + pool.length + '</span></div><div class="bar" style="margin:8px 0 14px"><i style="width:' + (i / pool.length * 100) + '%"></i></div>' +
      '<div class="row"><button class="btn tq" id="bPl">' + ic("speaker") + 'Play</button><button class="btn ghost" id="bSl">Slow</button><button class="btn ghost" id="bUn">Undo</button></div>' +
      '<div class="dpline ar" dir="rtl" lang="ar" id="bLine"><span class="mut" dir="ltr">Tap the chunks in the order you hear them</span></div>' +
      '<div class="dpchunks" dir="rtl" id="bCh">' + sh.map(function (j) { return '<button class="chipb ar" lang="ar" data-j="' + j + '">' + esc(ch[j]) + '</button>'; }).join("") + '</div><div id="bFb"></div>';
    $("#bPl").onclick = function () { speak(it.a); }; $("#bSl").onclick = function () { speak(it.a, null, 0.75); };
    setTimeout(function () { speak(it.a); }, 300);
    function line() { $("#bLine").innerHTML = order.length ? order.map(function (j) { return '<span>' + esc(ch[j]) + '</span>'; }).join(" ") : '<span class="mut" dir="ltr">Tap the chunks in the order you hear them</span>'; }
    $("#bUn").onclick = function () { if ($("#bNx") || !order.length) return; var j = order.pop(); var b = $('#bCh [data-j="' + j + '"]'); if (b) b.disabled = false; line(); };
    $("#bCh").onclick = function (e) {
      var b = e.target.closest("[data-j]"); if (!b || b.disabled || $("#bNx")) return;
      order.push(+b.getAttribute("data-j")); b.disabled = true; line();
      if (order.length === ch.length) {
        var ok = order.every(function (v, j) { return ch[v] === ch[j]; });
        FX.answer(ok); if (ok) { right++; buddy("cheer"); } else buddy("sad");
        $("#bFb").innerHTML = '<div class="fb ' + (ok ? "ok" : "bad") + '">' + (ok ? "Spot on! " : "Not quite. The sentence was: ") + A(it.a) + '<i class="tl"></i><br>' + esc(it.e) + '</div><div class="row end"><button class="btn pink" id="bNx">' + (i + 1 < pool.length ? "Next" : "See result") + '</button></div>';
        fillTL($("#bFb"));
        $("#bNx").onclick = function () { i++; if (i < pool.length) show(); else end(); };
      }
    };
  }
  function end() {
    var sc = Math.round(right / pool.length * 100);
    $("#dpB").innerHTML = '<div style="text-align:center"><div style="width:140px;margin:0 auto">' + nashmi(sc >= 70 ? "cheer" : "think") + '</div><h2>' + sc + '% rebuilt</h2><div class="row" style="justify-content:center"><button class="btn pink" id="dpAgain">Another round</button><a class="btn ghost" href="#deep">Back to Deep end</a></div></div>';
    if (sc >= 70) confetti(60);
    done(sc); $("#dpAgain").onclick = dpRound;
  }
  show();
}

/* ---------- shadowing ---------- */
function dpShadow() {
  var it;
  if (DP.src === "p") { var p = LONGP[DP.pick >= 0 ? DP.pick : Math.floor(Math.random() * LONGP.length)]; it = { a: p[0], e: p[2], n: p[4], from: LTOP[p[3]][0] }; }
  else { var L = dpLines(), l = L[Math.floor(Math.random() * L.length)]; it = { a: l[0], e: l[2], n: "", from: l[4] }; }
  DP.pick = -1;
  var ch = dpChunks(it.a);
  $("#dpBox").innerHTML = '<div class="chips" id="dpSrc">' + [["p", "Hard sentences"], ["s", "Story lines"]].map(function (s) { return '<button class="chipb' + (DP.src === s[0] ? " on" : "") + '" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join("") + '</div>' +
    '<div id="spBox"><div class="card"><span class="k">Shadow a long line · ' + esc(it.from) + '</span>' +
    '<div class="ar big" style="text-align:center;font-size:1.5rem;line-height:1.9">' + A(it.a) + '<i class="tl"></i></div><p class="en" style="text-align:center">' + esc(it.e) + '</p>' + (it.n ? '<p class="lpn" style="text-align:center">' + esc(it.n) + '</p>' : '') +
    '<p class="mut" style="margin:10px 0 4px">Step 1: repeat each chunk after the voice. Step 2: say the whole line in one breath.</p>' +
    '<div class="dpchunks" dir="rtl">' + ch.map(function (c, i) { return '<button class="chipb ar" lang="ar" data-c="' + i + '">' + ic("speaker") + esc(c) + '</button>'; }).join("") + '</div>' +
    '<div class="row" style="justify-content:center;margin-top:10px"><button class="btn tq" id="dsW">' + ic("speaker") + 'Whole line</button><button class="btn ghost" id="dsS">Slow</button><button class="btn ghost" id="dsC">Chunk by chunk</button><button class="btn" id="dsN">Next line</button></div>' +
    micUI() + selfRate() + '</div></div>';
  $("#dpSrc").onclick = function (e) { var b = e.target.closest("[data-s]"); if (!b) return; DP.src = b.getAttribute("data-s"); dpShadow(); fillTL($("#dpBox")); };
  $$("#spBox [data-c]").forEach(function (b) { b.onclick = function () { speak(ch[+b.getAttribute("data-c")], null, 0.85); }; });
  $("#dsW").onclick = function () { speak(it.a); }; $("#dsS").onclick = function () { speak(it.a, null, 0.75); };
  $("#dsC").onclick = function () { var B = $$("#spBox [data-c]"); speakLines(ch, function (i) { B.forEach(function (x, j) { x.classList.toggle("on", i === j); }); }, 0.85).then(function () { B.forEach(function (x) { x.classList.remove("on"); }); }); };
  $("#dsN").onclick = function () { dpShadow(); fillTL($("#dpBox")); };
  bindMic(it.a, function (said) { var d = dpS(); d.sh = (d.sh || 0) + 1; $("#micRes").innerHTML = scoreSay(said, it.a); });
  bindSelf();
  $("#spBox").addEventListener("click", function (e) { if (e.target.closest("[data-self]")) { var d = dpS(); d.sh = (d.sh || 0) + 1; save(); } });
}

/* ---------- links from the rest of the app ---------- */
(function () {
  var g = NAV.filter(function (x) { return x[1].some(function (n) { return n[0] === "stories"; }); })[0];
  if (g) { var k = g[1].map(function (n) { return n[0]; }).indexOf("stories"); g[1].splice(k + 1, 0, ["deep", "Deep end", "flame"]); }
  var card = function (t) { return '<a class="card dplink" href="#deep"><span class="ic">' + ic("flame") + '</span><div><b>Deep end</b><p class="mut" style="margin:2px 0 0">' + t + '</p></div></a>'; };
  function wrap(name, t, top) {
    var o = VIEWS[name], n = function () { var h = o.apply(this, arguments); if (typeof h !== "string") return h; if (top) { var i = h.indexOf("</p>"); return i > 0 ? h.slice(0, i + 4) + card(t) + h.slice(i + 4) : card(t) + h; } return h + card(t); };
    n.after = o.after; VIEWS[name] = n;
  }
  wrap("stories", ADV_STORIES.length + " long stories (17 to 19 lines each) and " + LONGP.length + " long, hard sentences for when these feel easy.", true);
  wrap("listen", "Long-sentence rounds: pick the meaning, catch the missing word, rebuild the sentence.");
  wrap("speak", "Shadow long lines chunk by chunk, then in one breath.");
})();
