/* PRACTICE GYM: active production drills. Every drill makes you produce Ammiyah (choose, type or say it),
   gives instant feedback, and feeds the combo meter, quests, XP and the mistakes list. */
"use strict";
var GY = { tense: "mix", lv: 0, mode: "choose", pm: null, where: null };
function gymPM() { if (!GY.pm) GY.pm = hasMic() ? "say" : "type"; return GY.pm; }

/* ---------- shared bits ---------- */
function gHead(t, i, n) { return '<div class="qhead"><span>' + esc(t) + '</span><span>' + (i + 1) + ' / ' + n + '</span></div><div class="bar" style="margin:8px 0 14px"><i style="width:' + (i / n * 100) + '%"></i></div>'; }
function gPage(crumb, title, sub) { return '<p class="crumb"><a href="#practice">Practice Gym</a> › ' + esc(crumb) + '</p><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : ''); }
function gEnd(box, name, right, n, again, extra) {
  var sc = n ? Math.round(right / n * 100) : 0;
  S.st.gym++; S.gymBest[name] = Math.max(S.gymBest[name] || 0, sc);
  box.innerHTML = '<div style="text-align:center"><div style="width:150px;margin:0 auto">' + nashmi(sc >= 80 ? "cheer" : sc >= 50 ? "happy" : "think", sc >= 80 ? "jump" : "") + '</div>' +
    '<h2>' + (sc >= 80 ? "Mumtaz! Round cleared" : sc >= 50 ? "Good round, keep pushing" : "Tough one. Again?") + '</h2><p class="bigscore">' + sc + '%</p><p>' + right + ' of ' + n + ' right.' + (extra || "") + '</p>' +
    '<div class="row" style="justify-content:center"><a class="btn pink" href="#' + again + '">' + ic("loop") + 'Another round</a><a class="btn ghost" href="#practice">Back to the Gym</a></div></div>';
  box.classList.remove("qin"); void box.offsetWidth; box.classList.add("qin");
  if (sc >= 80) { confetti(70); FX.play("win"); }
  addXP(Math.max(4, Math.round(sc / 10)), "gym round");
}
function shell(id) { return '<div class="card" id="' + id + '"></div>'; }
function swapIn(box, html) { box.innerHTML = html; box.classList.remove("qin"); void box.offsetWidth; box.classList.add("qin"); fillTL(box); }
function chipRow(id, list, cur) { return '<div class="chips" id="' + id + '">' + list.map(function (x) { return '<button class="chipb' + (x[0] === cur ? " on" : "") + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join("") + '</div>'; }

/* produce(): the learner says or types Ammiyah for a prompt; graded with simAr against the model answer(s). */
function produce(box, o) {
  /* o: {head, prompt (html), target, en, alts, th, onDone(ok)} */
  var done = false, pm = gymPM();
  box.innerHTML = o.head + o.prompt +
    '<div class="chips" id="pmTabs" style="margin-top:10px">' + (hasMic() ? '<button class="chipb' + (pm === "say" ? " on" : "") + '" data-pm="say">' + 'Say it</button>' : '') + '<button class="chipb' + (pm === "type" ? " on" : "") + '" data-pm="type">Type it</button></div>' +
    '<div id="pmArea"></div><div id="pmFb"></div>';
  box.classList.remove("qin"); void box.offsetWidth; box.classList.add("qin");
  fillTL(box);
  function area() {
    if (GY.pm === "say" && hasMic()) { $("#pmArea").innerHTML = micUI(o.target); bindMic(o.target, grade); }
    else {
      $("#pmArea").innerHTML = '<input type="text" id="pmIn" dir="rtl" lang="ar" autocomplete="off" placeholder="اُكْتُب هون (harakat not needed)" style="margin-top:10px"><div class="row" style="margin-top:10px"><button class="btn pink" id="pmGo">Check</button><button class="btn ghost" id="pmShow">Show answer</button></div>';
      $("#pmGo").onclick = function () { var v = $("#pmIn").value.trim(); if (v) grade(v); };
      $("#pmIn").onkeydown = function (e) { if (e.key === "Enter") $("#pmGo").click(); };
      $("#pmShow").onclick = function () { grade(""); };
      try { $("#pmIn").focus({ preventScroll: true }); } catch (e) { }
    }
  }
  function grade(said, selfOk) {
    if (done) return; done = true;
    $$("#pmGo, #pmShow, #pmTabs .chipb", box).forEach(function (b) { b.disabled = true; });
    var ts = [o.target].concat(o.alts || []), sim = 0;
    if (said) ts.forEach(function (t) { sim = Math.max(sim, simAr(said, t)); });
    var ok = selfOk !== undefined ? selfOk : sim >= (o.th || 0.72);
    FX.answer(ok, o.item);
    if (ok) buddy("cheer"); else buddy("think");
    if (said && GY.pm === "say") S.st.speak++;
    var flags = said ? fushaCheck(said) : [];
    $("#pmFb").innerHTML = '<div class="fb ' + (ok ? "ok" : "bad") + '">' + (said ? '<b>' + Math.round(sim * 100) + '% match.</b> ' : '') + (ok ? "Nice!" : said ? "Compare with the model:" : "Here's the model:") +
      '<div style="margin-top:6px">' + A(o.target) + '<i class="tl"></i>' + (o.en ? '<small class="en">' + esc(o.en) + '</small>' : '') + '</div>' +
      (o.extra || '') + (flags.length ? '<p style="margin:6px 0 0"><b>Fuṣḥā alert:</b> ' + flags.map(function (f) { return '<span class="ar">' + esc(f[0]) + '</span> → ' + A(f[1]); }).join(", ") + '</p>' : '') + '</div>' +
      '<div class="row end">' + (!ok && said ? '<button class="btn ghost sm" id="pmMine">Mine was right too</button>' : '') + '<button class="btn tq sm" id="pmHear">' + ic("speaker") + 'Hear it</button><button class="btn pink" id="pmNext">Next' + ic("right") + '</button></div>';
    fillTL($("#pmFb"));
    speak(o.target);
    $("#pmHear").onclick = function () { speak(o.target); };
    var mine = $("#pmMine"); if (mine) mine.onclick = function () { mine.remove(); ok = true; FX.play("ok"); toast("Counted as right"); };
    $("#pmNext").onclick = function () { o.onDone(ok); };
    try { $("#pmNext").focus({ preventScroll: true }); } catch (e) { }
  }
  box.onclick = function (e) {
    var t = e.target.closest("[data-pm]"); if (t && !done) { GY.pm = t.getAttribute("data-pm"); $$("#pmTabs .chipb").forEach(function (x) { x.classList.toggle("on", x === t); }); if (MIC.on) micStop(); area(); }
    var sr = e.target.closest("[data-self]"); if (sr && !done) grade("", +sr.getAttribute("data-self") === 2);
  };
  area();
}

/* ---------- HUB ---------- */
var GYMS = [
  ["gym-verbs", "Verb dojo", "دوجو الأَفْعال", "bolt", "--pink", "Conjugate 31 core verbs in every person: b-present, past, رَح future, negative. Choose, type or say."],
  ["gym-chunks", "Sentence frames", "قَوالِب جُمَل", "layers", "--vio", "40 frames natives build sentences with: I want…, It's been… since, If only… Hear them, then produce your own."],
  ["gym-build", "Sentence builder", "رَكِّب الجُّمْلِة", "puzzle", "--tq", "Put the word tiles in Jordanian order. Trains word order and chunks."],
  ["gym-match", "Speed match", "سِباق الكَلِمات", "clock", "--org", "60 seconds. Match Ammiyah to English as fast as you can. Combos count."],
  ["gym-convert", "Fuṣḥā to Ammiyah", "مِن الفُصْحى لَلعامِّيِّة", "swap", "--grn", "Read a Fuṣḥā sentence, say it like a Jordanian. Your fastest route to range."],
  ["gym-where", "Where am I?", "وين أَنا؟", "pin", "--red", "Pick where you are now and get the phrases for it, a quick drill, and a role-play."],
  ["gym-snap", "Snap and learn", "صَوِّر وتْعَلَّم", "camera", "--yel", "Take a photo of anything around you. Nashmi names it in Ammiyah and gives you a sentence."],
  ["gym-miss", "Mistakes gym", "مَلْعَب الأَغْلاط", "target", "--pink", "Everything you got wrong comes back here until you get it right."],
  ["gym-coach", "Nashmi's coach", "المُدَرِّب", "bulb", "--vio", "AI drills built from your own Live talk mistakes and weak words."],
  ["gym-table", "Verb tables", "جَداوِل الأَفْعال", "grid", "--tq", "Full conjugation tables with audio, and the formula behind each form."]
];
VIEWS.practice = function () {
  var nm = Object.keys(S.miss || {}).filter(function (k) { return ITEM[k]; }).length;
  return '<div class="card t-pink"><div class="hero"><div class="m">' + nashmi("cheer") + '</div><div class="bubble" style="flex:1"><p class="k" style="margin:0">Practice Gym</p><p style="margin:.2em 0">' + A("اللُّغَة بْتِتْعَلَّم بِالحَكي، مِش بِالقْرايِة بَسّ!") + '<i class="tl"></i><span class="en">You learn a language by speaking it, not just reading it!</span></p></div></div></div>' +
    '<p>Every drill here makes you <b>produce</b> Ammiyah, out loud when you can. Right answers in a row build a <b>combo</b>; misses go to the Mistakes gym. One round takes 2 to 4 minutes.</p>' +
    '<div class="gymg">' + GYMS.map(function (g) {
      var best = S.gymBest[g[0]], badge = g[0] === "gym-miss" ? (nm ? nm + " to fix" : "Nothing to fix") : g[0] === "gym-match" ? (best ? "Best: " + best + " pairs" : "") : best !== undefined ? "Best: " + best + "%" : "";
      return '<a class="card cc" href="#' + g[0] + '" style="--c:var(' + g[4] + ')"><span class="ic">' + ic(g[3]) + '</span><h3 style="margin-top:0">' + g[1] + '</h3><p class="ar" style="margin:0;font-size:1.05rem">' + g[2] + '</p><p class="mut" style="margin:.3em 0 0">' + g[5] + '</p>' + (badge ? '<small>' + badge + '</small>' : '') + '</a>';
    }).join("") + '</div>';
};

/* ---------- VERB DOJO ---------- */
function verbPool() { return VERBS.filter(function (v) { return !GY.lv || v[6] <= GY.lv; }); }
function pickTense() { if (GY.tense !== "mix") return GY.tense; var r = Math.random(); return r < 0.4 ? "pres" : r < 0.7 ? "past" : r < 0.9 ? "fut" : "neg"; }
function formulaHTML(c) { return '<span class="formula">' + (c.parts[0] ? '<span class="pre">' + esc(c.parts[0].trim()) + '</span>+' : '') + '<span class="stm">' + esc(c.parts[1]) + '</span>' + (c.parts[2] ? '+<span class="suf">' + esc(c.parts[2]) + '</span>' : '') + '</span>'; }
VIEWS["gym-verbs"] = function () {
  return gPage("Verb dojo", "Verb dojo <span class=\"ar\" style=\"font-size:1.2rem\">دوجو الأَفْعال</span>", "Get the person + verb + tense, give the Ammiyah form. Tip: use <b>Say it</b> mode. Speed under pressure is the goal.") +
    '<div class="card"><span class="k">Tense</span>' + chipRow("gvT", [["mix", "Mix all"], ["pres", "b-present"], ["past", "Past"], ["fut", "رَح future"], ["neg", "Negative"]], GY.tense) +
    '<span class="k">Verbs</span>' + chipRow("gvL", [[0, "All 31"], [1, "Level 1 core"], [2, "Up to level 2"]], GY.lv) +
    '<span class="k">Answer by</span>' + chipRow("gvM", [["choose", "Choosing"], ["type", "Typing"], ["say", "Speaking"]], GY.mode) + '</div>' + shell("gv");
};
VIEWS["gym-verbs"].after = function () {
  var box = $("#gv"), i = 0, n = 10, right = 0;
  MAIN.onclick = function (e) {
    var b = e.target.closest("#gvT [data-v], #gvL [data-v], #gvM [data-v]"); if (!b) return;
    var grp = b.parentNode.id, v = b.getAttribute("data-v");
    if (grp === "gvT") GY.tense = v; else if (grp === "gvL") GY.lv = +v; else { GY.mode = v; if (v !== "choose") GY.pm = v; }
    route();
  };
  cleanup = function () { MAIN.onclick = null; };
  function next() {
    if (i >= n) { gEnd(box, "gym-verbs", right, n, "gym-verbs"); return; }
    var pool = verbPool(), v = pool[Math.floor(Math.random() * pool.length)], t = pickTense(), p = Math.floor(Math.random() * 8), c = conj(v, t, p);
    var head = gHead("Verb dojo", i, n), cue = '<p class="k" style="margin:0">' + esc(TENSES[t][0]) + ' · ' + esc(TENSES[t][2]) + '</p>' +
      '<p class="prompt"><span class="ar" style="font-size:1.6rem">' + esc(PRON[p][0]) + '</span> + <span class="ar" style="font-size:1.6rem">' + esc(v[0]) + '</span></p><p style="margin:0" class="mut">' + esc(PRON[p][1]) + ' · ' + esc(v[1]) + '</p>';
    var fb = function (ok) {
      return '<div class="fb ' + (ok ? "ok" : "bad") + '">' + (ok ? "Correct! " : "The answer: ") + A(c.w) + '<i class="tl"></i><div style="margin-top:6px"><span class="k">Formula</span> ' + formulaHTML(c) + '</div>' + (v[9] ? '<small>' + esc(v[9]) + '</small>' : '') + '</div>';
    };
    var after = function (ok) {
      if (ok) right++;
      speak(c.w);
      $("#gvFb").insertAdjacentHTML("beforeend", '<div class="row end"><a class="btn ghost sm" href="#gym-table" data-verb="' + VERBS.indexOf(v) + '">Full table</a><button class="btn pink" id="gvNext">Next' + ic("right") + '</button></div>');
      $("#gvNext").onclick = function () { i++; next(); };
      try { $("#gvNext").focus({ preventScroll: true }); } catch (e) { }
    };
    if (GY.mode === "choose") {
      var seen = {}, opts = [c.w]; seen[norm(c.w)] = 1;
      shuffle([0, 1, 2, 3, 4, 5, 6, 7]).forEach(function (q) { var w = conj(v, t, q).w; if (opts.length < 4 && !seen[norm(w)]) { seen[norm(w)] = 1; opts.push(w); } });
      opts = shuffle(opts);
      swapIn(box, head + cue + '<div class="opts">' + opts.map(function (o, j) { return '<button class="opt" data-i="' + j + '"><span class="n">' + (j + 1) + '</span><span class="ar" style="font-size:1.3rem">' + esc(o) + '</span></button>'; }).join("") + '</div><div id="gvFb"></div>');
      box.onclick = function (e) {
        var b = e.target.closest(".opt"); if (!b || b.disabled) return;
        var ok = opts[+b.getAttribute("data-i")] === c.w;
        $$(".opt", box).forEach(function (o) { o.disabled = true; if (opts[+o.getAttribute("data-i")] === c.w) o.classList.add("ok"); });
        b.classList.add(ok ? "ok-anim" : "bad"); if (!ok) b.classList.add("bad-anim");
        FX.answer(ok); $("#gvFb").innerHTML = fb(ok); fillTL($("#gvFb")); after(ok);
      };
    } else {
      GY.pm = GY.mode === "say" && hasMic() ? "say" : "type";
      produce(box, { head: head, prompt: cue, target: c.w, en: PRON[p][1] + " · " + v[1] + " · " + TENSES[t][0], th: 0.8, extra: '<div style="margin-top:6px"><span class="k">Formula</span> ' + formulaHTML(c) + '</div>' + (v[9] ? '<small>' + esc(v[9]) + '</small>' : ''), onDone: function (ok) { if (ok) right++; i++; next(); } });
    }
  }
  next();
};

/* ---------- VERB TABLES ---------- */
var VT_SEL = 0;
VIEWS["gym-table"] = function () {
  var v = VERBS[VT_SEL] || VERBS[0];
  return gPage("Verb tables", "Verb tables <span class=\"ar\" style=\"font-size:1.2rem\">جَداوِل الأَفْعال</span>", "Tap any form to hear it. Colours show the formula: <span class=\"formula\"><span class=\"pre\">prefix</span><span class=\"stm\">stem</span><span class=\"suf\">ending</span></span>") +
    '<div class="card"><label for="vtSel">Verb</label><select id="vtSel">' + VERBS.map(function (x, k) { return '<option value="' + k + '"' + (k === VT_SEL ? " selected" : "") + '>' + esc(x[0]) + ' (' + esc(x[1]) + ')</option>'; }).join("") + '</select>' +
    '<div style="overflow-x:auto"><table class="ctab"><tr><th>Person</th><th class="ar">بـ present</th><th class="ar">ماضي</th><th class="ar">رَح</th></tr>' +
    PRON.map(function (p, k) { return '<tr><td><span class="ar">' + esc(p[0]) + '</span><br><small class="mut">' + esc(p[1]) + '</small></td>' + ["pres", "past", "fut"].map(function (t) { var c = conj(v, t, k); return '<td class="ar">' + A(c.w) + '</td>'; }).join("") + '</tr>'; }).join("") + '</table></div>' +
    (v[9] ? '<p class="fb">' + esc(v[9]) + '</p>' : '') +
    '<div class="lesson"><h3>The rule for this verb type</h3><p>' + ({ s: "Sound verb: أَنا بَـ, هُوِّ بِـ, إِنْتَ / هِيِّ بْتِـ, إِحْنا بْنِـ. The endings ـي (إِنْتِ) and ـوا (إِنْتو، هُمِّ) pull the stem vowel forward: بْتِكْتُب → بْتِكِتْبي.", h: "Hollow or doubled verb: the stem starts with a vowel sound, so the prefixes shrink: بِتْـ and بِنْـ (بِتْروح، بِنْروح). Endings attach straight on.", d: "Defective verb (ends in a vowel): same prefixes as sound verbs, but the final vowel drops before ـي / ـوا: بِحْكي → بِحْكوا.", f: "Form II or III verb: two syllables before the last consonant. أَنا بْـ (no vowel), then بِتْـ / بِنْـ. Before endings the middle vowel drops: بِتْسافِر → بِتْسافْري.", x: "Irregular verb: learn the forms as a set. They are so frequent you will hear them every day." })[v[2]] + '</p><p>Future: رَح + the same form without بـ. Negative: ما before the بـ form (ما بَعْرِف) or مِش (مِش بَعْرِف, a bit stronger).</p></div>' +
    '<div class="row"><a class="btn pink" href="#gym-verbs">' + ic("bolt") + 'Drill in the dojo</a></div></div>';
};
VIEWS["gym-table"].after = function () { $("#vtSel").onchange = function (e) { VT_SEL = +e.target.value; route(); }; };
document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("[data-verb]"); if (a) VT_SEL = +a.getAttribute("data-verb"); }, true);

/* ---------- SENTENCE FRAMES ---------- */
function chunkPool() { var lv = Math.max(2, (S.lvl || 1) + 1); return CHUNKS.filter(function (c) { return c[3] <= lv; }); }
VIEWS["gym-chunks"] = function () {
  return gPage("Sentence frames", "Sentence frames <span class=\"ar\" style=\"font-size:1.2rem\">قَوالِب</span>", "Natives don't build sentences word by word: they reuse frames. Each round: study the frame, then produce new sentences with it.") + shell("gc") +
    '<details class="card"><summary><b>All ' + CHUNKS.length + ' frames</b> (tap any sentence to hear it)</summary>' + CHUNKS.map(function (c) { return '<div class="storyl"><b class="ar" style="font-size:1.2rem">' + esc(c[0]) + '</b> <span class="mut">' + esc(c[1]) + ' · level ' + c[3] + '</span>' + c[2].map(function (x) { return '<div>' + A(x[0]) + ' <small>' + esc(x[1]) + '</small></div>'; }).join("") + '</div>'; }).join("") + '</details>';
};
VIEWS["gym-chunks"].after = function () {
  var box = $("#gc"), frames = pick(chunkPool(), 3), steps = [], i = 0, right = 0;
  frames.forEach(function (f) { steps.push({ learn: f }); pick(f[2], 2).forEach(function (x) { steps.push({ f: f, x: x }); }); });
  var n = steps.filter(function (s) { return !s.learn; }).length, k = 0;
  function next() {
    if (i >= steps.length) { gEnd(box, "gym-chunks", right, n, "gym-chunks"); return; }
    var s = steps[i];
    if (s.learn) {
      swapIn(box, gHead("Sentence frames", k, n) + '<span class="k">New frame</span><p class="prompt ar" style="font-size:1.8rem">' + esc(s.learn[0]) + '</p><p><b>' + esc(s.learn[1]) + '</b></p>' +
        s.learn[2].map(function (x) { return '<div class="storyl">' + A(x[0]) + '<i class="tl"></i><small class="en">' + esc(x[1]) + '</small></div>'; }).join("") +
        '<div class="row end"><button class="btn tq" id="gcPlay">' + ic("speaker") + 'Hear all</button><button class="btn pink" id="gcGo">I\'m ready' + ic("right") + '</button></div>');
      $("#gcPlay").onclick = function () { playSeq(s.learn[2].map(function (x) { return x[0]; }), function () { }); };
      $("#gcGo").onclick = function () { i++; next(); };
      return;
    }
    produce(box, { head: gHead("Sentence frames", k, n), prompt: '<span class="k">Frame: <span class="ar">' + esc(s.f[0]) + '</span></span><p class="prompt">Say in Ammiyah: "' + esc(s.x[1]) + '"</p>', target: s.x[0], en: s.x[1], th: 0.7,
      onDone: function (ok) { if (ok) right++; i++; k++; next(); } });
  }
  next();
};

/* ---------- SENTENCE BUILDER ---------- */
function cleanW(t) { return String(t).replace(/[؟?!،,.:«»"]/g, "").trim(); }
function buildPool() {
  var lv = Math.max(2, (S.lvl || 1) + 1), out = [];
  CHUNKS.forEach(function (c) { if (c[3] <= lv) c[2].forEach(function (x) { out.push({ a: x[0], e: x[1] }); }); });
  PHRASES.forEach(function (p) { var w = cleanW(p[0]).split(/\s+/); if (w.length >= 3 && w.length <= 7 && p[0].indexOf("/") < 0) out.push({ a: p[0], e: p[2], f: p[1] }); });
  return out;
}
VIEWS["gym-build"] = function () { return gPage("Sentence builder", "Sentence builder <span class=\"ar\" style=\"font-size:1.2rem\">رَكِّب الجُّمْلِة</span>", "Tap the tiles in the right order to say the English sentence in Jordanian Arabic. Tap a placed tile to send it back.") + shell("gb"); };
VIEWS["gym-build"].after = function () {
  var box = $("#gb"), pool = pick(buildPool(), 8), i = 0, right = 0, n = pool.length;
  function next() {
    if (i >= n) { gEnd(box, "gym-build", right, n, "gym-build"); return; }
    var it = pool[i], words = cleanW(it.a).split(/\s+/), extra = [];
    if ((S.lvl || 1) >= 2) { var other = buildPool()[Math.floor(Math.random() * 50)]; if (other) extra = cleanW(other.a).split(/\s+/).filter(function (w) { return words.indexOf(w) < 0; }).slice(0, 2); }
    var tiles = shuffle(words.concat(extra).map(function (w, k) { return { w: w, k: k } })), placed = [];
    swapIn(box, gHead("Sentence builder", i, n) + '<p class="prompt">' + esc(it.e) + '</p>' + (it.f && S.fus ? '<p class="ar fus" style="margin:0">' + esc(it.f) + '</p>' : '') +
      '<div class="tiles ans" id="gbAns" aria-label="Your sentence"></div><div class="tiles" id="gbBank">' + tiles.map(function (t, k) { return '<button class="tile" data-k="' + k + '">' + esc(t.w) + '</button>'; }).join("") + '</div>' +
      '<div class="row end"><button class="btn ghost" id="gbClr">Clear</button><button class="btn pink" id="gbChk">Check</button></div><div id="gbFb"></div>');
    function drawAns() { $("#gbAns").innerHTML = placed.map(function (k, j) { return '<button class="tile" data-j="' + j + '">' + esc(tiles[k].w) + '</button>'; }).join(""); }
    var checked = false;
    box.onclick = function (e) {
      if (checked) return;
      var b = e.target.closest("#gbBank .tile"); if (b) { placed.push(+b.getAttribute("data-k")); b.classList.add("used"); drawAns(); return; }
      var a = e.target.closest("#gbAns .tile"); if (a) { var k = placed.splice(+a.getAttribute("data-j"), 1)[0]; $('#gbBank [data-k="' + k + '"]').classList.remove("used"); drawAns(); return; }
      if (e.target.closest("#gbClr")) { placed = []; $$("#gbBank .tile").forEach(function (t) { t.classList.remove("used"); }); drawAns(); return; }
      if (e.target.closest("#gbChk")) {
        if (!placed.length) return;
        checked = true;
        var said = placed.map(function (k) { return tiles[k].w; }).join(" "), ok = norm(said) === norm(cleanW(it.a));
        $$("#gbAns .tile").forEach(function (t) { t.classList.add(ok ? "ok" : "bad"); });
        if (ok) right++;
        FX.answer(ok);
        $("#gbFb").innerHTML = '<div class="fb ' + (ok ? "ok" : "bad") + '">' + (ok ? "Perfect order!" : "The natural order:") + '<div style="margin-top:6px">' + A(it.a) + '<i class="tl"></i></div></div><div class="row end"><button class="btn pink" id="gbNext">Next' + ic("right") + '</button></div>';
        fillTL($("#gbFb")); speak(it.a);
        $("#gbNext").onclick = function () { i++; next(); };
      }
    };
  }
  next();
};

/* ---------- SPEED MATCH ---------- */
VIEWS["gym-match"] = function () { return gPage("Speed match", "Speed match <span class=\"ar\" style=\"font-size:1.2rem\">سِباق</span>", "60 seconds. Tap an Arabic tile, then its English meaning. Keep a combo going.") + '<div class="card" id="gm"><div style="text-align:center"><p class="bigscore">60s</p><p>Best: ' + (S.gymBest["gym-match"] || 0) + ' pairs</p><button class="btn pink" id="gmGo">' + ic("play") + 'Start</button></div></div>'; };
VIEWS["gym-match"].after = function () {
  var box = $("#gm"), score = 0, misses = 0, over = false, set = [], selA = null, selE = null, tick = null, t0 = 0, D = 60000;
  $("#gmGo").onclick = start;
  function pool() { var lv = Math.min(5, (S.lvl || 1) + 1); return ITEMS.filter(function (x) { return x.k === "v" && x.lv <= lv && x.a.length < 22 && x.e.length < 28; }); }
  function deal() {
    set = pick(pool(), 5);
    var en = shuffle(set.slice());
    $("#gmBoard").innerHTML = '<div style="display:grid;gap:10px">' + set.map(function (x) { return '<button class="tile" data-a="' + x.id + '">' + esc(x.a) + '</button>'; }).join("") + '</div><div style="display:grid;gap:10px">' + en.map(function (x) { return '<button class="tile en" data-e="' + x.id + '">' + esc(x.e) + '</button>'; }).join("") + '</div>';
  }
  function start() {
    box.innerHTML = '<div class="qhead"><span>Pairs: <b id="gmS">0</b></span><span id="gmT">60</span></div><div class="timerbar" style="margin:8px 0 14px"><i id="gmBar"></i></div><div class="match" id="gmBoard"></div>';
    deal(); t0 = Date.now();
    var bar = $("#gmBar"); bar.style.transition = "transform " + D / 1000 + "s linear"; requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.transform = "scaleX(0)"; }); });
    tick = setInterval(function () { var s = Math.max(0, Math.ceil((D - (Date.now() - t0)) / 1000)); var el = $("#gmT"); if (el) el.textContent = s + "s"; if (s <= 5 && s > 0) FX.play("tick"); if (s <= 0) end(); }, 1000);
    cleanup = function () { clearInterval(tick); };
    box.onclick = function (e) {
      if (over) return;
      var a = e.target.closest("[data-a]"), en = e.target.closest("[data-e]");
      if (a) { $$("#gmBoard [data-a]").forEach(function (x) { x.classList.toggle("sel", x === a); }); selA = a; }
      if (en) { $$("#gmBoard [data-e]").forEach(function (x) { x.classList.toggle("sel", x === en); }); selE = en; }
      if (selA && selE) {
        var A1 = selA, E1 = selE; selA = selE = null;
        if (A1.getAttribute("data-a") === E1.getAttribute("data-e")) {
          score++; $("#gmS").textContent = score; A1.classList.add("gone"); E1.classList.add("gone"); FX.answer(true);
          if (!$$("#gmBoard [data-a]:not(.gone)").length) setTimeout(deal, 180);
        } else {
          misses++; FX.answer(false, ITEM[A1.getAttribute("data-a")]);
          [A1, E1].forEach(function (x) { x.classList.remove("sel"); x.classList.add("bad", "bad-anim"); setTimeout(function () { x.classList.remove("bad", "bad-anim"); }, 450); });
        }
      }
    };
  }
  function end() {
    if (over) return; over = true; clearInterval(tick);
    var best = S.gymBest["gym-match"] || 0, rec = score > best;
    S.gymBest["gym-match"] = Math.max(best, score); S.st.gym++;
    box.innerHTML = '<div style="text-align:center"><div style="width:140px;margin:0 auto">' + nashmi(rec ? "cheer" : "happy", rec ? "jump" : "") + '</div><h2>' + (rec ? "New record!" : "Time!") + '</h2><p class="bigscore">' + score + ' pairs</p><p>' + misses + ' misses. Best: ' + S.gymBest["gym-match"] + '.</p><div class="row" style="justify-content:center"><a class="btn pink" href="#gym-match">' + ic("loop") + 'Again</a><a class="btn ghost" href="#practice">Back to the Gym</a></div></div>';
    if (rec) { confetti(80); FX.play("win"); }
    addXP(Math.max(4, Math.min(30, score * 2)), "speed match");
  }
};

/* ---------- FUSHA TO AMMIYAH ---------- */
VIEWS["gym-convert"] = function () { return gPage("Fuṣḥā to Ammiyah", "Fuṣḥā → Ammiyah <span class=\"ar\" style=\"font-size:1.2rem\">حَوِّلْها</span>", "Read the Fuṣḥā sentence and say it the way a Jordanian would. There are many right answers: about 70% similarity to the model already means you got it, and you can mark your own version right.") + shell("gx"); };
VIEWS["gym-convert"].after = function () {
  var lv = Math.max(2, (S.lvl || 1) + 1), lines = [];
  STORIES.forEach(function (s) { if (s.level <= lv) s.lines.forEach(function (l) { if (l[0].length < 95 && l[1]) lines.push(l); }); });
  var box = $("#gx"), set = pick(lines, 6), i = 0, right = 0;
  function next() {
    if (i >= set.length) { gEnd(box, "gym-convert", right, set.length, "gym-convert"); return; }
    var l = set[i];
    produce(box, { head: gHead("Fuṣḥā → Ammiyah", i, set.length), prompt: '<span class="k">Fuṣḥā</span><p class="ar" style="font-size:1.4rem;margin:.2em 0">' + esc(l[1]) + '</p><p class="mut" style="margin:0">' + esc(l[2]) + '</p>', target: l[0], en: l[2], th: 0.62,
      onDone: function (ok) { if (ok) right++; i++; next(); } });
  }
  next();
};

/* ---------- WHERE AM I ---------- */
VIEWS["gym-where"] = function () {
  var w = WHERE.filter(function (x) { return x[0] === GY.where; })[0];
  var head = gPage("Where am I?", "Where am I? <span class=\"ar\" style=\"font-size:1.2rem\">وين أَنا؟</span>", "This page can't read your location (the browser blocks it here), so tell Nashmi where you are and get the phrases you need right now.");
  var grid = '<div class="gymg">' + WHERE.map(function (x, k) { return '<button class="card cc" data-where="' + x[0] + '" style="--c:var(' + ["--pink", "--tq", "--yel", "--vio", "--grn", "--red", "--org", "--pink"][k] + ');text-align:left;cursor:pointer;width:100%;font:inherit' + (GY.where === x[0] ? ";outline:4px solid var(--pink)" : "") + '"><span class="ic">' + ic(x[3]) + '</span><h3 style="margin-top:0">' + esc(x[1]) + '</h3><p class="ar" style="margin:0">' + esc(x[2]) + '</p><p class="mut" style="margin:.2em 0 0">' + esc(x[6]) + '</p></button>'; }).join("") + '</div>';
  if (!w) return head + grid;
  var ph = PHRASES.filter(function (p) { return w[4].indexOf(p[3]) >= 0; }).slice(0, 14);
  return head + '<div class="card t-yel" id="whereBox"><div class="row" style="justify-content:space-between"><h2 style="margin:0">' + ic(w[3]).replace("<svg", '<svg style="width:26px;vertical-align:-5px"') + ' ' + esc(w[1]) + '</h2><button class="btn ghost sm" data-where="">Change place</button></div>' +
    '<p>Tap to hear. Then drill them, or jump into a role-play set right here.</p>' +
    ph.map(function (p) { return '<div class="storyl">' + A(p[0]) + '<i class="tl"></i><small class="en">' + esc(p[2]) + '</small>' + (p[4] ? '<small class="mut" style="display:block">' + esc(p[4]) + '</small>' : '') + '</div>'; }).join("") +
    '<div class="row" style="margin-top:12px"><button class="btn pink" id="whDrill">' + ic("mic") + 'Drill these (5)</button><button class="btn vio" id="whRole">' + ic("chat") + 'Role-play here</button></div></div><div id="whD"></div>' + grid;
};
VIEWS["gym-where"].after = function () {
  MAIN.onclick = function (e) {
    var b = e.target.closest("[data-where]"); if (b) { GY.where = b.getAttribute("data-where") || null; route(); window.scrollTo(0, 0); return; }
    if (e.target.closest("#whRole")) { var w = WHERE.filter(function (x) { return x[0] === GY.where; })[0]; pendingRole = w ? w[5] : "free"; go("ai"); return; }
    if (e.target.closest("#whDrill")) {
      var w2 = WHERE.filter(function (x) { return x[0] === GY.where; })[0];
      var set = pick(PHRASES.filter(function (p) { return w2[4].indexOf(p[3]) >= 0; }), 5), i = 0, right = 0;
      var holder = $("#whD"); holder.innerHTML = '<div class="card" id="whBox"></div>'; var box = $("#whBox"); box.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      var nx = function () {
        if (i >= set.length) { gEnd(box, "gym-where", right, set.length, "gym-where"); return; }
        var p = set[i];
        produce(box, { head: gHead(w2[1], i, set.length), prompt: '<p class="prompt">Say: "' + esc(p[2]) + '"</p>', target: p[0], en: p[2], th: 0.7, item: ITEM["p" + hid(p[0])], onDone: function (ok) { if (ok) right++; i++; nx(); } });
      };
      nx();
    }
  };
  cleanup = function () { MAIN.onclick = null; };
};

/* ---------- SNAP AND LEARN (camera via the photo picker) ---------- */
var SNAP = { busy: false, last: null };
VIEWS["gym-snap"] = function () {
  return gPage("Snap and learn", "Snap and learn <span class=\"ar\" style=\"font-size:1.2rem\">صَوِّر وتْعَلَّم</span>", "Point your camera at your desk, your fridge, the street, a menu. Nashmi names what's in it in Jordanian Arabic, with a sentence you can say out loud.") +
    '<div class="card"><label class="btn pink" style="cursor:pointer">' + ic("camera") + 'Take or choose a photo<input type="file" id="snapIn" accept="image/*" capture="environment" class="sr"></label>' +
    '<p class="mut" style="margin-bottom:0"><small>On a phone this opens the camera. The photo is sent to Claude only to describe it; this page doesn\'t store it.</small></p><div id="snapOut"></div></div>';
};
VIEWS["gym-snap"].after = function () {
  if (SNAP.last) show(SNAP.last.url, SNAP.last.r);
  $("#snapIn").onchange = async function (e) {
    var f = e.target.files && e.target.files[0]; if (!f || SNAP.busy) return;
    if (!CAP.sample) { $("#snapOut").innerHTML = '<p class="fb bad">Nashmi\'s AI isn\'t available here, so photos can\'t be described. Everything else in the Gym works offline.</p>'; return; }
    SNAP.busy = true;
    var url = URL.createObjectURL(f);
    $("#snapOut").innerHTML = '<img class="snap" src="' + url + '" alt="Your photo"><div class="msg ai" style="max-width:none"><div class="typing" aria-label="Nashmi is looking"><span></span><span></span><span></span></div> Nashmi is looking…</div>';
    try {
      var lim = CAP.sample.limits ? await CAP.sample.limits() : null;
      if (lim && !lim.images) throw { code: "no_images" };
      var blob = await shrink(f);
      var prompt = 'You are a friendly Jordanian Arabic (Amman Ammiyah) tutor. Look at the photo. Name up to 6 clear, everyday things in it. For each give the Jordanian Ammiyah word FULLY VOCALISED with harakat as pronounced in Amman, its Fusha equivalent, the English, and one short natural example sentence in vocalised Jordanian Ammiyah with its English. Then write one sentence in vocalised Jordanian Ammiyah describing the whole scene, at learner level ' + (S.lvl || 1) + ' of 5. Return ONLY JSON: {"scene":{"amm":"","en":""},"items":[{"amm":"","fusha":"","en":"","ex":"","exEn":""}]}';
      var r = await CAP.sample(prompt, { images: [blob], cache: false });
      var m = String(r.text || "").match(/\{[\s\S]*\}/); if (!m) throw { code: "bad_reply" };
      var j = JSON.parse(m[0]);
      SNAP.last = { url: url, r: j }; S.st.snaps = (S.st.snaps || 0) + 1; addXP(8, "snap and learn");
      show(url, j);
    } catch (x) {
      $("#snapOut").innerHTML = '<img class="snap" src="' + url + '" alt="Your photo"><p class="fb bad">' + (x && x.code === "no_images" ? "Photos aren't enabled for Nashmi's AI on this page yet." : esc(aiErr(x))) + '</p>';
    }
    SNAP.busy = false; e.target.value = "";
  };
  function show(url, j) {
    var items = Array.isArray(j.items) ? j.items.slice(0, 6) : [], sc = j.scene || {};
    $("#snapOut").innerHTML = '<img class="snap" src="' + url + '" alt="Your photo">' +
      (sc.amm ? '<div class="card t-tq"><span class="k">The scene</span><p style="margin:.2em 0">' + A(String(sc.amm)) + '<i class="tl"></i><small class="en">' + esc(String(sc.en || "")) + '</small></p></div>' : '') +
      '<div class="grid2">' + items.map(function (it) { return '<div class="card" style="margin:0"><div class="ar big">' + A(String(it.amm || "")) + '</div><i class="tl"></i><p style="margin:.2em 0"><b>' + esc(String(it.en || "")) + '</b> · <span class="ar fus">' + esc(String(it.fusha || "")) + '</span></p>' + (it.ex ? '<p style="margin:0">' + A(String(it.ex)) + '<small class="en">' + esc(String(it.exEn || "")) + '</small></p>' : '') + '</div>'; }).join("") + '</div>' +
      (sc.amm ? '<div class="card" id="snapSay"></div>' : '');
    fillTL($("#snapOut"));
    if (sc.amm) produce($("#snapSay"), { head: '<span class="k">Now you: describe the photo</span>', prompt: '<p class="prompt">Say the scene sentence from memory</p>', target: String(sc.amm), en: String(sc.en || ""), th: 0.65, onDone: function () { $("#snapSay").innerHTML = '<p>Take another photo of something else around you.</p>'; } });
  }
};
function shrink(file) {
  return new Promise(function (res, rej) {
    var img = new Image(), u = URL.createObjectURL(file);
    img.onload = function () {
      var k = Math.min(1, 1024 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      c.toBlob(function (b) { b ? res(b) : rej({ code: "bad_image" }); }, "image/jpeg", 0.85);
    };
    img.onerror = function () { rej({ code: "bad_image" }); };
    img.src = u;
  });
}

/* ---------- MISTAKES GYM ---------- */
VIEWS["gym-miss"] = function () {
  var ids = Object.keys(S.miss || {}).filter(function (k) { return ITEM[k]; }).sort(function (a, b) { return S.miss[b] - S.miss[a]; });
  if (!ids.length) return gPage("Mistakes gym", "Mistakes gym", "") + '<div class="card t-grn empty"><div style="width:130px;margin:0 auto">' + nashmi("cheer") + '</div><h2>Nothing to fix right now</h2><p>Words you miss in quizzes, flashcards (Again) and drills land here.</p><a class="btn pink" href="#gym-match">Try Speed match</a></div>';
  return gPage("Mistakes gym", "Mistakes gym <span class=\"ar\" style=\"font-size:1.2rem\">مَلْعَب الأَغْلاط</span>", ids.length + " items to fix. Each right answer takes one strike off; at zero the item leaves the list.") +
    '<div class="card">' + ids.slice(0, 12).map(function (k) { var it = ITEM[k]; return '<div class="storyl">' + A(it.a) + ' <small>' + esc(it.e) + '</small> <span class="pill" style="font-size:.8rem">×' + S.miss[k] + '</span></div>'; }).join("") +
    '<div class="row" style="margin-top:12px"><button class="btn pink" id="gmsGo">' + ic("play") + 'Fix them now</button></div></div>';
};
VIEWS["gym-miss"].after = function () {
  var go1 = $("#gmsGo"); if (!go1) return;
  go1.onclick = function () {
    var ids = Object.keys(S.miss).filter(function (k) { return ITEM[k]; }).sort(function (a, b) { return S.miss[b] - S.miss[a]; }).slice(0, 10);
    var items = shuffle(ids).map(function (k, j) { return j % 2 ? listenQ(ITEM[k]) : meaningQ(ITEM[k]); });
    quizRun({ title: "Mistakes gym", crumb: '<a href="#practice">Practice Gym</a> › Mistakes gym', items: items, pass: 80,
      onEnd: function () { S.st.gym++; save(); },
      after: function () { return '<a class="btn pink" href="#gym-miss">Back to the list</a><a class="btn ghost" href="#practice">Gym</a>'; } });
  };
};

/* ---------- NASHMI'S COACH (AI drills from your own mistakes) ---------- */
var COACH = { set: null };
VIEWS["gym-coach"] = function () {
  return gPage("Nashmi's coach", "Nashmi's coach <span class=\"ar\" style=\"font-size:1.2rem\">المُدَرِّب</span>", "Like a tutor who remembers you: Nashmi reads the corrections from your Live talk chats and your weakest words, then builds a fresh drill just for you.") +
    '<div class="card" id="gco"><p>' + (S.memo && S.memo.length ? 'Nashmi remembers <b>' + S.memo.length + '</b> corrections from your chats.' : 'No chat corrections yet: Nashmi will use your level and weak words. Chat in <a href="#ai">Live talk</a> to make this smarter.') + '</p><button class="btn pink" id="gcoGo">' + ic("bulb") + 'Build my drill</button></div>';
};
VIEWS["gym-coach"].after = function () {
  $("#gcoGo").onclick = async function () {
    var box = $("#gco");
    if (!CAP.sample) { box.innerHTML = '<p class="fb bad">Nashmi\'s AI isn\'t available here. Try the Verb dojo or Sentence frames: they work offline.</p>'; return; }
    box.innerHTML = '<div class="msg ai" style="max-width:none"><div class="typing"><span></span><span></span><span></span></div> Nashmi is building your drill…</div>';
    var weak = Object.keys(S.miss || {}).filter(function (k) { return ITEM[k]; }).sort(function (a, b) { return S.miss[b] - S.miss[a]; }).slice(0, 8).map(function (k) { return ITEM[k].a + " (" + ITEM[k].e + ")"; });
    var memo = (S.memo || []).slice(-8).map(function (m) { return 'said "' + m.said + '", better "' + m.better + '" (' + m.note + ')'; });
    var prompt = 'You are a Jordanian Arabic (Amman Ammiyah) tutor building a personalised speaking drill. Learner level ' + (S.lvl || 1) + ' of 5, addressed as ' + (S.g === "f" ? "a woman" : "a man") + '.\n' +
      (memo.length ? 'Recent corrections from their conversations:\n- ' + memo.join("\n- ") + '\n' : '') + (weak.length ? 'Words they keep missing: ' + weak.join(", ") + '\n' : '') +
      'Make 6 short exercises that target exactly these weak points (if there are none, target common learner errors: b-prefix verbs, negation with ما/مِش, بِدّ + suffix, Fusha words that should be dialect). Each exercise: an English instruction the learner must answer by SAYING one Jordanian sentence. Give the model answer FULLY VOCALISED in Jordanian Ammiyah, and a one-line tip. Return ONLY JSON: {"items":[{"task":"English instruction, e.g. Tell your friend you haven\'t seen him for ages","answer":"vocalised Ammiyah","en":"English meaning of the answer","tip":"short tip"}]}';
    try {
      var r = await askJSON(prompt), items = (r && Array.isArray(r.items) ? r.items : []).filter(function (x) { return x && x.answer && x.task; }).slice(0, 6);
      if (!items.length) throw { code: "bad_reply" };
      var i = 0, right = 0;
      var nx = function () {
        if (i >= items.length) { gEnd(box, "gym-coach", right, items.length, "gym-coach"); return; }
        var it = items[i];
        produce(box, { head: gHead("Coach drill", i, items.length), prompt: '<p class="prompt">' + esc(String(it.task)) + '</p>' + (it.tip ? '<p class="mut" style="margin:0">' + ic("bulb").replace("<svg", '<svg style="width:18px;vertical-align:-3px"') + ' ' + esc(String(it.tip)) + '</p>' : ''), target: String(it.answer), en: String(it.en || ""), th: 0.65, onDone: function (ok) { if (ok) right++; i++; nx(); } });
      };
      nx();
    } catch (e) { box.innerHTML = '<p class="fb bad">' + esc(aiErr(e)) + '</p><button class="btn pink" id="gcoGo2">Try again</button>'; $("#gcoGo2").onclick = function () { route(); }; }
  };
};
