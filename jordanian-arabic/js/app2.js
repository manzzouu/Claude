/* APP PART 2: daily 10, SRS, dictionary, phrasebook, stories, scenes, labs, live talk, plans, badges, prefs, boot */
"use strict";

/* ---------- DAILY 10 ---------- */
function dailyOrder() {
  var v = ITEMS.filter(function (x) { return x.k === "v"; }).sort(function (a, b) { return a.lv - b.lv || a.i - b.i; });
  var p = ITEMS.filter(function (x) { return x.k === "p"; }).sort(function (a, b) { return a.lv - b.lv || a.i - b.i; });
  return { v: v, p: p };
}
function ensureDaily() {
  if (S.daily && S.daily.date === today()) return S.daily;
  var o = dailyOrder(), ids = [];
  var nv = o.v.filter(function (x) { return !S.srs[x.id]; }), np = o.p.filter(function (x) { return !S.srs[x.id]; });
  ids = nv.slice(0, 7).map(function (x) { return x.id; }).concat(np.slice(0, 3).map(function (x) { return x.id; }));
  var extra = nv.slice(7).concat(np.slice(3));
  while (ids.length < 10 && extra.length) ids.push(extra.shift().id);
  if (ids.length < 10) ids = ids.concat(pick(ITEMS, 10 - ids.length).map(function (x) { return x.id; }));
  S.daily = { date: today(), ids: ids, got: [], done: false }; save();
  return S.daily;
}
function itemCard(it, big) {
  return '<div class="ar ' + (big ? "big" : "") + '"><span class="say" data-say="' + esc(it.a) + '">' + esc(it.a) + '</span></div><i class="tl" data-tlof="' + esc(it.a) + '"></i>' +
    '<p class="fus ar" style="margin:4px 0;font-size:1.1rem">Fuṣḥā: ' + esc(it.f) + '</p><p class="en" style="margin:0;font-size:1.15rem;font-weight:700">' + esc(it.e) + '</p>' +
    (it.n ? '<p class="mut" style="margin:4px 0 0">' + esc(it.n) + '</p>' : '') +
    '<p style="margin:6px 0 0"><span class="tag l' + it.lv + '">' + (it.k === "v" ? esc(VCATS[it.c] || "") : esc(PSITS[it.c] || "")) + '</span> ' + (it.only ? '<span class="tag" style="background:var(--yel);color:#2b1d3a">dialect-only</span>' : '') + '</p>';
}
var dailyIx = 0;
VIEWS.daily = function () {
  var D = ensureDaily();
  if (D.done) return '<h1>Daily 10</h1><div class="card t-grn empty"><div style="width:150px;margin:0 auto">' + nashmi("cheer") + '</div><h2>Today\'s 10 are done. Mabrook!</h2><p>Your new items are now in <b>Flashcards</b> and will come back on a spaced schedule.</p><div class="row" style="justify-content:center"><a class="btn pink" href="#cards">Review flashcards</a><button class="btn ghost" id="more10">Learn 10 more (bonus)</button></div></div>' + dailyList(D);
  dailyIx = Math.min(D.got.length, 9);
  return '<h1>Daily 10 <span class="ar" style="font-size:1.2rem">العَشَرَة اليَوْمِيِّة</span></h1><p>Ten new words and phrases every day: listen, say it out loud twice, then tap <b>Got it</b>. A mini quiz locks them in.</p>' +
    '<div class="card t-yel"><div class="qhead"><span>Item <span id="dN"></span> of 10</span><span>' + ringSVG(D.got.length / 10, "var(--pink)", D.got.length + "/10").replace('class="ring"', 'class="ring" style="width:64px;height:64px"') + '</span></div><div class="card" id="dCard" style="text-align:center;min-height:230px"></div>' +
    '<div class="row" style="justify-content:center"><button class="btn ghost" id="dPrev">' + ic("left") + 'Back</button><button class="btn tq" id="dSay">' + ic("speaker") + 'Listen</button><button class="btn pink" id="dGot">' + ic("check") + 'Got it</button></div></div>' + dailyList(D);
};
function dailyList(D) {
  return '<div class="card"><h3 style="margin-top:0">Today\'s list</h3><ul class="lst">' + D.ids.map(function (id) { var it = ITEM[id]; return it ? '<li><span class="ck' + (D.got.indexOf(id) >= 0 ? " on" : "") + '">' + (D.got.indexOf(id) >= 0 ? ic("check") : "") + '</span>' + A(it.a) + '<span class="en">' + esc(it.e) + '</span></li>' : ""; }).join("") + '</ul></div>';
}
VIEWS.daily.after = function () {
  var D = S.daily;
  var m = $("#more10"); if (m) m.onclick = function () { S.daily = null; ensureDaily(); route(); };
  if (D.done) return;
  if (D.got.length >= 10) { dailyQuiz(); return; }
  function show() {
    var it = ITEM[D.ids[dailyIx]]; $("#dN").textContent = dailyIx + 1;
    var c = $("#dCard"); c.innerHTML = itemCard(it, true); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop");
    $$(".tl", c).forEach(function (el) { el.textContent = tl(el.getAttribute("data-tlof")); }); fillTL(c);
    $("#dGot").innerHTML = ic("check") + (D.got.indexOf(it.id) >= 0 ? "Next" : "Got it");
  }
  $("#dSay").onclick = function () { speak(ITEM[D.ids[dailyIx]].a, null, 0.8); };
  $("#dPrev").onclick = function () { if (dailyIx > 0) { dailyIx--; show(); } };
  $("#dGot").onclick = function (e) {
    var id = D.ids[dailyIx];
    if (D.got.indexOf(id) < 0) { D.got.push(id); if (!S.srs[id]) S.srs[id] = { b: 1, due: dnum() + 1 }; addXP(2); sparkle(e.clientX, e.clientY); }
    if (D.got.length >= 10) { save(); dailyQuiz(); return; }
    dailyIx = D.ids.findIndex(function (x) { return D.got.indexOf(x) < 0; }); if (dailyIx < 0) dailyIx = 0;
    save(); show();
  };
  show();
};
function dailyQuiz() {
  var D = S.daily;
  var items = D.ids.map(function (id) { return ITEM[id]; }).filter(Boolean).map(function (it, i) { return i % 3 === 2 ? listenQ(it) : meaningQ(it); });
  quizRun({ title: "Daily 10 check", crumb: '<a href="#daily">Daily 10</a> › Check', items: shuffle(items), pass: 70,
    after: function (sc, pass) { return pass ? '<a class="btn pink" href="#home">Home</a><a class="btn ghost" href="#cards">Flashcards</a>' : '<button class="btn pink" onclick="dailyQuiz()">Try the check again</button>'; },
    onEnd: function (sc, pass) {
      if (!pass) return;
      D.done = true; S.dailyDays[today()] = 1; S.st.dailyDone++; addXP(20, "Daily 10");
    } });
}

/* ---------- FLASHCARDS (Leitner) ---------- */
var cardQ = [];
VIEWS.cards = function () {
  cardQ = shuffle(dueItems());
  var all = Object.keys(S.srs).length;
  var boxes = [0, 0, 0, 0, 0, 0, 0]; Object.keys(S.srs).forEach(function (k) { boxes[Math.min(6, S.srs[k].b || 1)]++; });
  var head = '<h1>Flashcards</h1><p>Spaced repetition: each item comes back after 1, 2, 4, 8, 16, then 32 days. <b>Again</b> sends it back to box 1.</p>' +
    '<div class="card"><span class="k">Your boxes</span><div class="row" style="margin-top:6px">' + boxes.slice(1).map(function (n, i) { return '<span class="pill" style="background:var(--' + ["pinkT", "yelT", "tqT", "vioT", "grnT", "redT"][i] + ')">Box ' + (i + 1) + ': ' + n + '</span>'; }).join("") + '</div></div>';
  if (!all) return head + '<div class="card empty">' + sawsana() + '<h2>No cards yet</h2><p>Learn your first words in the Daily 10 and they will appear here.</p><a class="btn pink" href="#daily">Daily 10</a></div>';
  if (!cardQ.length) return head + '<div class="card t-grn empty"><div style="width:130px;margin:0 auto">' + nashmi("cheer") + '</div><h2>All caught up!</h2><p>No cards due today. Come back tomorrow, or practise in the labs.</p><div class="row" style="justify-content:center"><a class="btn pink" href="#listen">Listening lab</a><button class="btn ghost" id="cramBtn">Cram 10 random cards</button></div></div>';
  return head + fcHTML();
};
function fcHTML() {
  return '<p class="k" id="cLeft"></p><div class="fc" id="fc" tabindex="0" role="button" aria-label="Flip the card. After flipping: right arrow Good, left arrow Again, up arrow Hard"><span class="sw-lab sw-r">Good</span><span class="sw-lab sw-l">Again</span><span class="sw-lab sw-u">Hard</span><div class="fc-in"><div class="fc-f" id="fcF"></div><div class="fc-b" id="fcB"></div></div></div>' +
    '<p class="swhint">Tap to flip, then swipe: right = Good, left = Again, up = Hard</p>' +
    '<div class="row" style="justify-content:center" id="fcBtns"><button class="btn tq" id="fcSay">' + ic("speaker") + 'Listen</button><button class="btn" id="fcFlip">Flip</button></div>' +
    '<div class="row" style="justify-content:center;display:none" id="fcRate"><button class="btn red" data-r="0">Again</button><button class="btn" data-r="1">Hard</button><button class="btn grn" data-r="2">Good</button></div>';
}
VIEWS.cards.after = function () {
  var cram = $("#cramBtn"); if (cram) cram.onclick = function () { cardQ = pick(Object.keys(S.srs).filter(function (k) { return ITEM[k]; }), 10); MAIN.innerHTML = '<div class="page"><h1>Cram</h1>' + fcHTML() + '</div>'; run(true); };
  if ($("#fc")) run(false);
  function run(isCram) {
    var cur = null, n0 = cardQ.length;
    function show() {
      if (!cardQ.length) { confetti(60); buddy("cheer", "Reviews done!"); route(); return; }
      cur = ITEM[cardQ[0]]; $("#cLeft").textContent = cardQ.length + " left";
      var fin = $("#fc .fc-in"); fin.style.transition = "none"; $("#fc").classList.remove("flip"); void fin.offsetWidth; fin.style.transition = "";
      $("#fcRate").style.display = "none"; $("#fcBtns").style.display = "";
      var front = (S.srs[cur.id].b || 1) % 2 === 0 && cur.k === "v";
      $("#fcF").innerHTML = front ? '<span class="k">Say it in Ammiyah</span><p style="font-size:1.4rem;font-weight:800">' + esc(cur.e) + '</p><p class="ar fus">' + esc(cur.f) + '</p>' : '<span class="k">What does it mean?</span><div class="ar big">' + A(cur.a) + '</div>';
      $("#fcB").innerHTML = itemCard(cur, true);
      $$(".tl", $("#fcB")).forEach(function (el) { el.textContent = tl(el.getAttribute("data-tlof")); }); fillTL($("#fc"));
    }
    function flip() { $("#fc").classList.toggle("flip"); $("#fcRate").style.display = ""; FX.play("flip"); }
    var flipped = function () { return $("#fc").classList.contains("flip"); };
    FX.swipeable($("#fc"), { can: flipped, onTap: flip, onSwipe: function (dir, x, y) { rate({ right: 2, left: 0, up: 1 }[dir], x, y); } });
    $("#fc").onkeydown = function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); return; }
      var r = { ArrowRight: 2, ArrowLeft: 0, ArrowUp: 1 }[e.key];
      if (r !== undefined && flipped()) { e.preventDefault(); FX.play("swipe"); rate(r); }
    };
    $("#fcFlip").onclick = flip;
    $("#fcSay").onclick = function () { speak(cur.a); };
    $("#fcRate").onclick = function (e) {
      var b = e.target.closest("[data-r]"); if (!b) return;
      rate(+b.getAttribute("data-r"), e.clientX, e.clientY);
    };
    function rate(r, x, y) {
      var s = S.srs[cur.id], n = dnum();
      if (r === 0) { S.miss[cur.id] = (S.miss[cur.id] || 0) + 1; FX.play("bad"); } else if (r === 2) FX.play("ok");
      if (!isCram) {
        if (r === 0) { s.b = 1; s.due = n; cardQ.push(cardQ.shift()); }
        else { if (r === 2) s.b = Math.min(6, (s.b || 1) + 1); s.due = n + INT[s.b]; cardQ.shift(); }
        S.st.reviews++; if (r) { S.xp += 1; S.days[today()] = (S.days[today()] || 0) + 1; }
        checkBadges(); save(); bar();
      } else { if (r === 0) cardQ.push(cardQ.shift()); else cardQ.shift(); }
      if (r === 2 && x) sparkle(x, y);
      show();
    }
    show();
  }
};

/* ---------- DICTIONARY ---------- */
var DQ = { q: "", c: "", lv: 0, only: 0, n: 60 };
VIEWS.words = function () {
  return '<h1>Dictionary <span class="ar" style="font-size:1.2rem">القاموس</span></h1><p>' + VOCAB.length + ' Jordanian words with Fuṣḥā and English. Search in Arabic (with or without harakat) or English. Tap the star to add a word to your flashcards.</p>' +
    '<div class="card"><div class="grid2"><div><label for="dq">Search</label><input type="search" id="dq" value="' + esc(DQ.q) + '" placeholder="e.g. بدي, now, هسا"></div><div><label for="dc">Category</label><select id="dc"><option value="">All categories</option>' +
    Object.keys(VCATS).map(function (k) { return '<option value="' + k + '"' + (DQ.c === k ? " selected" : "") + '>' + esc(VCATS[k]) + '</option>'; }).join("") + '</select></div></div>' +
    '<div class="chips" style="margin-top:10px" id="dlv">' + [0, 1, 2, 3, 4, 5].map(function (n) { return '<button class="chipb' + (DQ.lv === n ? " on" : "") + '" data-lv="' + n + '">' + (n ? "Level " + n : "All levels") + '</button>'; }).join("") +
    '<button class="chipb' + (DQ.only ? " on" : "") + '" id="donly">Dialect-only words</button></div></div><div class="card" id="dres"></div>';
};
VIEWS.words.after = function () {
  function draw() {
    var q = norm(DQ.q), qe = DQ.q.trim().toLowerCase();
    var r = ITEMS.filter(function (it) {
      if (it.k !== "v") return false;
      if (DQ.c && it.c !== DQ.c) return false; if (DQ.lv && it.lv !== DQ.lv) return false; if (DQ.only && !it.only) return false;
      if (!qe) return true;
      return (q && (norm(it.a).indexOf(q) >= 0 || norm(it.f).indexOf(q) >= 0)) || it.e.toLowerCase().indexOf(qe) >= 0;
    });
    $("#dres").innerHTML = '<p class="k">' + r.length + ' results</p>' + r.slice(0, DQ.n).map(wordRow).join("") + (r.length > DQ.n ? '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" id="dmore">Show more</button></div>' : "");
    fillTL($("#dres"));
  }
  var t; $("#dq").addEventListener("input", function (e) { clearTimeout(t); DQ.q = e.target.value; DQ.n = 60; t = setTimeout(draw, 200); });
  $("#dc").onchange = function (e) { DQ.c = e.target.value; DQ.n = 60; draw(); };
  $("#dlv").onclick = function (e) {
    var b = e.target.closest("[data-lv]"); if (b) { DQ.lv = +b.getAttribute("data-lv"); $$("#dlv [data-lv]").forEach(function (x) { x.classList.toggle("on", x === b); }); }
    if (e.target.closest("#donly")) { DQ.only = DQ.only ? 0 : 1; $("#donly").classList.toggle("on", !!DQ.only); }
    DQ.n = 60; draw();
  };
  $("#dres").onclick = function (e) { if (e.target.closest("#dmore")) { DQ.n += 60; draw(); } };
  draw();
};
function wordRow(it) {
  var on = !!S.srs[it.id];
  return '<div class="wrow"><div>' + A(it.a) + '<i class="tl"></i>' + (it.only ? '<span class="tag" style="font-size:.7rem">dialect</span>' : "") + (it.n ? '<small class="mut" style="display:block">' + esc(it.n) + '</small>' : '') + '</div><div class="ar fus" style="font-size:1.1rem">' + esc(it.f) + '</div><div class="en">' + esc(it.e) + '</div>' +
    '<button class="star' + (on ? " on" : "") + '" data-star="' + it.id + '" aria-label="' + (on ? "In your flashcards" : "Add to flashcards") + '" aria-pressed="' + on + '">' + (on ? '<svg viewBox="0 0 24 24"><path d="' + ICONS.star + '" fill="currentColor" stroke="var(--line)" stroke-width="1.5"/></svg>' : ic("star")) + '</button></div>';
}

/* ---------- PHRASEBOOK ---------- */
var PS = "greet";
VIEWS.phrases = function () {
  return '<h1>Phrasebook <span class="ar" style="font-size:1.2rem">جُمَل كُلّ يوم</span></h1><p>' + PHRASES.length + ' phrases locals really use, by situation. Notes tell you the reply or when to use it.</p>' +
    '<div class="chips" id="pst">' + Object.keys(PSITS).map(function (k) { return '<button class="chipb' + (PS === k ? " on" : "") + '" data-s="' + k + '">' + esc(PSITS[k]) + '</button>'; }).join("") + '</div>' +
    '<div class="card" id="pres"></div>';
};
VIEWS.phrases.after = function () {
  function draw() {
    $("#pres").innerHTML = '<div class="row" style="justify-content:space-between"><h2 style="margin:0">' + esc(PSITS[PS]) + '</h2><button class="btn tq sm" id="pAll">' + ic("play") + 'Play all</button></div>' + ITEMS.filter(function (it) { return it.k === "p" && it.c === PS; }).map(wordRow).join("");
    fillTL($("#pres"));
    $("#pAll").onclick = function () { playSeq(ITEMS.filter(function (it) { return it.k === "p" && it.c === PS; }).map(function (x) { return x.a; })); };
  }
  $("#pst").onclick = function (e) { var b = e.target.closest("[data-s]"); if (!b) return; PS = b.getAttribute("data-s"); $$("#pst .chipb").forEach(function (x) { x.classList.toggle("on", x === b); }); draw(); };
  draw();
};
var seqStop = false;
async function playSeq(lines, onLine) {
  seqStop = false;
  for (var i = 0; i < lines.length && !seqStop; i++) { if (onLine) onLine(i); await speak(lines[i]); await new Promise(function (r) { setTimeout(r, 350); }); }
  if (onLine) onLine(-1);
}

/* ---------- STORIES ---------- */
VIEWS.stories = function () {
  return '<h1>Stories and essays <span class="ar" style="font-size:1.2rem">قِصَص ومَقالات</span></h1><p>Graded readings from level 1 to 5: daily life, chats, folk tales and opinion pieces. Every line has harakat, transliteration, Fuṣḥā and English (toggle them to test yourself).</p>' +
    '<div class="grid">' + STORIES.map(function (s) {
      return '<a class="card cc" href="#s-' + s.id + '" style="--c:' + LEVELS[s.level - 1].color + '"><span class="ic">' + ic(S.stories[s.id] ? "check" : "book") + '</span><span class="tag l' + s.level + '">Level ' + s.level + ' · ' + esc(s.kind) + '</span><h3>' + esc(s.title) + '</h3><p class="ar" style="margin:0;font-size:1.1rem">' + esc(s.ar) + '</p><p class="mut" style="margin:6px 0 0">' + esc(s.intro) + '</p></a>';
    }).join("") + '</div>';
};
function toggles() {
  return '<div class="row" id="tgl"><span class="k">Show:</span>' + [["tl", "Transliteration"], ["fus", "Fuṣḥā"], ["en", "English"]].map(function (t) { return '<button class="chipb' + (S[t[0]] ? " on" : "") + '" data-t="' + t[0] + '" aria-pressed="' + !!S[t[0]] + '">' + t[1] + '</button>'; }).join("") + '</div>';
}
function bindToggles() {
  var g = $("#tgl"); if (!g) return;
  g.onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b) return; var k = b.getAttribute("data-t"); S[k] = S[k] ? 0 : 1; b.classList.toggle("on", !!S[k]); b.setAttribute("aria-pressed", !!S[k]); applyPrefs(); save(); };
}
VIEWS.s = function (id) {
  var s = STORIES.filter(function (x) { return x.id === id; })[0]; if (!s) return VIEWS.stories();
  return '<p class="crumb"><a href="#stories">Stories</a> › Level ' + s.level + '</p><div class="card" style="border-top:12px solid ' + LEVELS[s.level - 1].color + '"><span class="tag l' + s.level + '">' + esc(s.kind) + '</span><h1 style="margin:.2em 0">' + esc(s.title) + '</h1><p class="ar big" style="margin:0">' + esc(s.ar) + '</p><p>' + esc(s.intro) + '</p>' +
    toggles() + '<div class="row" style="margin-top:10px"><button class="btn tq" id="sPlay">' + ic("play") + 'Read it to me</button><button class="btn ghost" id="sStop">Stop</button></div></div>' +
    '<div class="card">' + s.lines.map(function (l, i) {
      return '<div class="storyl" data-l="' + i + '"><div style="display:flex;gap:8px;align-items:flex-start;flex-direction:row-reverse"><span class="num">' + (i + 1) + '</span><div style="flex:1;text-align:right">' + A(l[0]) + '<i class="tl" style="text-align:left"></i></div></div><p class="ar fus" style="margin:2px 0;font-size:1.05rem;text-align:right">' + esc(l[1]) + '</p><p class="en" style="margin:2px 0">' + esc(l[2]) + '</p></div>';
    }).join("") + '</div>' +
    '<div class="card t-vio" id="sQ"><h2 style="margin-top:0">Did you get it?</h2>' + s.qs.map(function (q, i) {
      return '<div data-q="' + i + '"><p><b>' + (i + 1) + '. ' + esc(q.q) + '</b></p><div class="opts">' + q.o.map(function (o, j) { return '<button class="opt" data-j="' + j + '"><span class="n">' + (j + 1) + '</span><span>' + esc(o) + '</span></button>'; }).join("") + '</div></div>';
    }).join("") + '<div class="row end"><button class="btn grn" id="sDone">' + ic("check") + (S.stories[id] ? "Read again: done" : "I've read it (+15 XP)") + '</button></div></div>' +
    '<div class="card t-yel"><b>Now use it:</b> retell this ' + esc(s.kind.toLowerCase()) + ' out loud in 4–6 sentences in your own words, then write it in the <a href="#write">Writing lab</a>.</div>';
};
VIEWS.s.after = function (id) {
  var s = STORIES.filter(function (x) { return x.id === id; })[0]; if (!s) return;
  bindToggles();
  $("#sPlay").onclick = function () {
    playSeq(s.lines.map(function (l) { return l[0]; }), function (i) { $$(".storyl").forEach(function (el, j) { el.style.background = i === j ? "var(--yelT)" : ""; }); if (i >= 0) { var el = $$(".storyl")[i]; if (el) el.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" }); } });
  };
  $("#sStop").onclick = function () { seqStop = true; stopSpeak(); };
  $("#sQ").onclick = function (e) {
    var b = e.target.closest(".opt"); if (b && !b.disabled) {
      var w = b.closest("[data-q]"), q = s.qs[+w.getAttribute("data-q")], j = +b.getAttribute("data-j");
      $$(".opt", w).forEach(function (o, k) { o.disabled = true; if (k === q.a) o.classList.add("ok"); });
      FX.answer(j === q.a);
      if (j === q.a) { b.classList.add("ok-anim"); buddy("cheer"); } else { b.classList.add("bad", "bad-anim"); buddy("sad"); }
    }
    if (e.target.closest("#sDone")) { if (!S.stories[id]) { S.stories[id] = Date.now(); confetti(50); addXP(15, "story read"); } go("stories"); }
  };
};

/* ---------- SCENES ---------- */
var SCENE_ROLE = { "sc-cafe": "cafe", "sc-landlord": "landlord", "sc-doctor": "doctor", "sc-neighbour": "aunt", "sc-bank": "boss", "sc-wedding": "free" };
var pendingRole = null;
VIEWS.scenes = function () {
  return '<h1>Real-life scenes <span class="ar" style="font-size:1.2rem">مَواقِف مِن الحَياة</span></h1><p>Model conversations for situations you will meet in Jordan. Listen, read both parts aloud, then role-play the scene with Nashmi in <b>Live talk</b>.</p>' + toggles() +
    SCENES.map(function (sc) {
      return '<div class="card"><span class="tag">' + esc(PSITS[sc.sit] || sc.sit) + '</span><h2 style="margin:.3em 0">' + esc(sc.title) + '</h2><p class="mut" style="margin:0">Goal: ' + esc(sc.goal) + '</p>' +
        DLG(sc.lines.map(function (l) { return [l[0], l[1], l[2]]; })).replace(/<small>/g, '<small class="en">') +
        '<div class="row"><button class="btn tq sm" data-play="' + sc.id + '">' + ic("play") + 'Play scene</button><button class="btn vio sm" data-role="' + sc.id + '">' + ic("chat") + 'Role-play it with Nashmi</button></div></div>';
    }).join("");
};
VIEWS.scenes.after = function () {
  bindToggles();
  MAIN.onclick = function (e) {
    var p = e.target.closest("[data-play]"); if (p) { var sc = SCENES.filter(function (x) { return x.id === p.getAttribute("data-play"); })[0]; playSeq(sc.lines.map(function (l) { return l[1]; })); }
    var r = e.target.closest("[data-role]"); if (r) { pendingRole = SCENE_ROLE[r.getAttribute("data-role")] || "free"; go("ai"); }
  };
  cleanup = function () { MAIN.onclick = null; };
};

/* ---------- LISTENING LAB ---------- */
var LM = { mode: "meaning" };
VIEWS.listen = function () {
  return '<h1>Listening lab <span class="ar" style="font-size:1.2rem">مُخْتَبَر الاِسْتِماع</span></h1><p>Ten items per round. Items you have learned come first, then new ones from your level. Slow the speed down if you need to.</p>' +
    '<div class="card"><div class="chips" id="lmode">' + [["meaning", "Hear it, pick the meaning"], ["arabic", "Hear it, pick the Arabic"], ["type", "Dictation: type what you hear"]].map(function (m) { return '<button class="chipb' + (LM.mode === m[0] ? " on" : "") + '" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join("") + '</div>' +
    '<div class="row" style="margin-top:12px"><label for="lrate">Speed</label><input type="range" id="lrate" min="0.7" max="1.2" step="0.05" value="' + S.rate + '" style="width:200px"><span id="lrv">' + S.rate + '×</span></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn pink" id="lgo">' + ic("play") + 'Start a round</button></div></div><div class="card t-tq"><b>Real-accent practice:</b> this lab uses synthetic audio. For real Jordanian voices, use the podcasts and shows in the <a href="#media">Media library</a> with the three-pass method (gist, detail, shadow).</div>';
};
function lpool() {
  var learned = Object.keys(S.srs).map(function (k) { return ITEM[k]; }).filter(Boolean);
  var lv = Math.max(1, S.lvl || 1);
  var more = ITEMS.filter(function (it) { return it.lv <= lv && !S.srs[it.id]; });
  return shuffle(learned).slice(0, 7).concat(pick(more, 10)).slice(0, 10);
}
VIEWS.listen.after = function () {
  $("#lmode").onclick = function (e) { var b = e.target.closest("[data-m]"); if (!b) return; LM.mode = b.getAttribute("data-m"); $$("#lmode .chipb").forEach(function (x) { x.classList.toggle("on", x === b); }); };
  $("#lrate").oninput = function (e) { S.rate = +e.target.value; $("#lrv").textContent = S.rate + "×"; save(); };
  $("#lgo").onclick = function () {
    var pool = lpool();
    if (LM.mode === "type") return dictation(pool);
    var items = pool.map(function (it) {
      if (LM.mode === "meaning") return listenQ(it);
      var o = shuffle([it].concat(distract(it, 3, "a")));
      return { q: "Listen. Which one did you hear?", say: it.a, o: o.map(function (x) { return A(x.a); }), oh: 1, a: o.indexOf(it), eh: A(it.a) + " = " + esc(it.e) };
    });
    quizRun({ title: "Listening round", crumb: '<a href="#listen">Listening lab</a> › Round', items: items, pass: 70,
      after: function () { return '<a class="btn pink" href="#listen">Another round</a>'; },
      onEnd: function (sc) { S.st.listen += Math.round(sc / 10); addXP(10, "listening"); } });
  };
};
function dictation(pool) {
  var i = 0, right = 0;
  MAIN.innerHTML = '<div class="page"><p class="crumb"><a href="#listen">Listening lab</a> › Dictation</p><div class="card" id="dx"></div></div>';
  function show() {
    var it = pool[i];
    $("#dx").innerHTML = '<div class="qhead"><span>Dictation</span><span>' + (i + 1) + ' / ' + pool.length + '</span></div><div class="bar" style="margin:8px 0 14px"><i style="width:' + (i / pool.length * 100) + '%"></i></div>' +
      '<div class="row"><button class="btn tq" id="dxs">' + ic("speaker") + 'Play</button><button class="btn ghost" id="dxslow">Slow</button></div>' +
      '<label for="dxi" style="display:block;margin-top:12px">Type it in Arabic letters (harakat not needed)</label><input type="text" id="dxi" dir="rtl" lang="ar" autocomplete="off">' +
      '<div class="row" style="margin-top:10px"><button class="btn pink" id="dxc">Check</button></div><div id="dxf"></div>';
    $("#dxs").onclick = function () { speak(it.a); }; $("#dxslow").onclick = function () { speak(it.a, null, 0.7); };
    setTimeout(function () { speak(it.a); }, 300);
    $("#dxi").onkeydown = function (e) { if (e.key === "Enter") $("#dxc").click(); };
    $("#dxc").onclick = function () {
      if ($("#dxn")) return;
      var sim = simAr($("#dxi").value, it.a), ok = sim >= 0.8;
      FX.answer(ok, it);
      if (ok) { right++; buddy("cheer"); } else buddy("sad");
      $("#dxf").innerHTML = '<div class="fb ' + (ok ? "ok" : "bad") + '">' + Math.round(sim * 100) + '% match. Answer: ' + A(it.a) + ' = ' + esc(it.e) + '</div><div class="row end"><button class="btn pink" id="dxn">Next</button></div>';
      fillTL($("#dxf"));
      $("#dxn").onclick = function () { i++; if (i < pool.length) show(); else end(); };
    };
    $("#dxi").focus();
  }
  function end() {
    var sc = Math.round(right / pool.length * 100);
    $("#dx").innerHTML = '<div style="text-align:center"><div style="width:140px;margin:0 auto">' + nashmi(sc >= 70 ? "cheer" : "think") + '</div><h2>' + sc + '% right</h2><a class="btn pink" href="#listen">Back to the lab</a></div>';
    if (sc >= 70) confetti(50);
    S.st.listen += right; addXP(10, "dictation");
  }
  show();
}

/* ---------- SPEAKING LAB ---------- */
var SP = { tab: "shadow", lv: 0 };
VIEWS.speak = function () {
  var mic = hasMic();
  return '<h1>Speaking lab <span class="ar" style="font-size:1.2rem">مُخْتَبَر الحَكي</span></h1><p>Speak out loud every day. ' + (mic ? 'Press the pink mic, speak, and Nashmi checks how close you were.' : 'Speech recognition isn\'t available here, so say it out loud and rate yourself honestly.') + '</p>' +
    '<div class="chips" id="sptab">' + [["shadow", "Shadowing"], ["oral", "Answer by mouth"], ["say", "Say it in Ammiyah"]].map(function (t) { return '<button class="chipb' + (SP.tab === t[0] ? " on" : "") + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join("") + '</div><div id="spBox"></div>' +
    '<div class="card t-yel"><b>Tip:</b> record yourself on your phone once a week answering the same 3 questions. Comparing week 1 with week 4 is the best proof of progress.</div>';
};
VIEWS.speak.after = function () {
  $("#sptab").onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b) return; SP.tab = b.getAttribute("data-t"); $$("#sptab .chipb").forEach(function (x) { x.classList.toggle("on", x === b); }); draw(); };
  function draw() { ({ shadow: spShadow, oral: spOral, say: spSay })[SP.tab](); }
  draw();
};
function micUI(target, onDone) {
  /* returns html; binds after insert via bindMic */
  return '<div class="row" style="margin-top:12px"><button class="mic" id="micB" aria-label="Start speaking">' + ic("mic") + '</button><div class="heard" id="heard" style="flex:1" dir="rtl" lang="ar"><span class="mut" dir="ltr">' + (hasMic() ? "Press the mic and speak..." : "No speech recognition here: say it aloud, then rate yourself.") + '</span></div></div><div id="micRes"></div>';
}
function bindMic(target, onResult) {
  var b = $("#micB"), heard = $("#heard"), finals = "";
  b.onclick = function () {
    if (MIC.on) { micStop(); return; }
    finals = "";
    var ok = micStart(function (p) { heard.textContent = finals + " " + p; }, function (f) { finals += " " + f; heard.textContent = finals; },
      function (reason) {
        b.classList.remove("live"); b.setAttribute("aria-label", "Start speaking");
        var said = finals.trim() || heard.textContent.trim();
        if (said && said.indexOf("Press") !== 0) onResult(said); else if (reason && reason !== "stopped" && reason !== "viewer_stopped") $("#micRes").innerHTML = '<p class="fb bad">The mic didn\'t work (' + esc(reason) + '). Say it aloud and rate yourself below.</p>' + selfRate();
      });
    if (!ok) { $("#micRes").innerHTML = selfRate(); return; }
    heard.textContent = ""; b.classList.add("live"); b.setAttribute("aria-label", "Stop");
  };
}
function selfRate() { return '<div class="row" style="margin-top:10px"><span class="k">How did it go?</span><button class="btn grn sm" data-self="2">Nailed it</button><button class="btn sm" data-self="1">Close</button><button class="btn red sm" data-self="0">Not yet</button></div>'; }
function scoreSay(said, target) {
  var sim = simAr(said, target), st = sim >= 0.85 ? 3 : sim >= 0.7 ? 2 : sim >= 0.5 ? 1 : 0;
  if (st >= 2) { buddy("cheer", you("بْتِحْكي زَيّ أَهِل البَلَد!", "بْتِحْكي زَيّ بَنات البَلَد!")); sparkleCenter(); } else buddy("think", "Again, slower!");
  S.st.speak++; if (st >= 2) addXP(5, "speaking"); else { checkBadges(); save(); }
  return '<div class="fb ' + (st >= 2 ? "ok" : "bad") + '"><span class="stars">' + "★★★".slice(0, st) + "☆☆☆".slice(0, 3 - st) + '</span> ' + Math.round(sim * 100) + '% match.' + (st < 2 ? " Listen again and repeat slowly." : " Excellent!") + '<br><small>Speech recognition is tuned to standard Arabic, so treat this as a hint.</small></div>';
}
function sparkleCenter() { var b = $("#micB"); if (b) { var r = b.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top + r.height / 2); } }
function bindSelf() {
  $("#spBox").onclick = function (e) { var b = e.target.closest("[data-self]"); if (!b) return; var v = +b.getAttribute("data-self"); S.st.speak++; if (v === 2) { addXP(5, "speaking"); buddy("cheer"); } else { buddy("think", "Keep at it!"); save(); } $$("[data-self]").forEach(function (x) { x.disabled = true; }); };
}
function spShadow() {
  var src = Object.keys(S.srs).map(function (k) { return ITEM[k]; }).filter(function (x) { return x && x.k === "p"; });
  var it = (src.length > 5 && Math.random() < .6) ? src[Math.floor(Math.random() * src.length)] : ITEMS.filter(function (x) { return x.k === "p"; })[Math.floor(Math.random() * PHRASES.length)];
  $("#spBox").innerHTML = '<div class="card"><span class="k">Shadowing: listen, then say it exactly the same way</span><div class="ar big" style="text-align:center">' + A(it.a) + '<i class="tl"></i></div><p class="en" style="text-align:center">' + esc(it.e) + '</p>' +
    '<div class="row" style="justify-content:center"><button class="btn tq" id="shL">' + ic("speaker") + 'Listen</button><button class="btn ghost" id="shS">Slow</button><button class="btn" id="shN">Next phrase</button></div>' + micUI() + '</div>';
  fillTL($("#spBox"));
  $("#shL").onclick = function () { speak(it.a); }; $("#shS").onclick = function () { speak(it.a, null, 0.7); }; $("#shN").onclick = spShadow;
  bindMic(it.a, function (said) { $("#micRes").innerHTML = scoreSay(said, it.a); });
  bindSelf();
}
function spOral() {
  var lv = SP.lv || 0, pool = ORAL.filter(function (o) { return !lv || o[3] === lv; }), o = pool[Math.floor(Math.random() * pool.length)];
  $("#spBox").innerHTML = '<div class="card"><div class="chips" id="olv">' + [0, 1, 2, 3, 4, 5].map(function (n) { return '<button class="chipb' + (lv === n ? " on" : "") + '" data-lv="' + n + '">' + (n ? "Level " + n : "Any level") + '</button>'; }).join("") + '</div>' +
    '<div class="hero" style="margin-top:12px"><div class="m" style="width:90px">' + nashmi("think") + '</div><div class="bubble" style="flex:1"><span class="k">Nashmi asks</span><div class="ar" style="font-size:1.5rem">' + A(o[0]) + '<i class="tl"></i></div><p class="en" style="margin:0">' + esc(o[1]) + '</p></div></div>' +
    '<div class="row" style="margin-top:10px"><button class="btn tq" id="oL">' + ic("speaker") + 'Hear the question</button><button class="btn" id="oN">Another question</button></div>' +
    '<p class="mut">Answer out loud in 2–4 sentences. Then compare with the model answer.</p>' + micUI() +
    '<div class="row" style="margin-top:10px"><button class="btn ghost" id="oM">Show model answer</button>' + (CAP.sample ? '<button class="btn vio" id="oAI" disabled>' + ic("spark") + 'Ask Nashmi to check my answer</button>' : '') + '</div><div id="oOut"></div>' + selfRate() + '</div>';
  fillTL($("#spBox"));
  var said = "";
  $("#olv").onclick = function (e) { var b = e.target.closest("[data-lv]"); if (!b) return; SP.lv = +b.getAttribute("data-lv"); spOral(); };
  $("#oL").onclick = function () { speak(o[0]); }; $("#oN").onclick = spOral;
  $("#oM").onclick = function () { $("#oOut").insertAdjacentHTML("beforeend", '<div class="fb ok"><span class="k">Model answer</span><br>' + A(o[2]) + '<i class="tl"></i></div>'); fillTL($("#oOut")); };
  bindMic(o[0], function (s) { said = s; $("#micRes").innerHTML = '<p class="mut">Got your answer. Compare it with the model, or ask Nashmi.</p>'; if ($("#oAI")) $("#oAI").disabled = false; S.st.speak++; addXP(5, "answer by mouth"); });
  var ai = $("#oAI");
  if (ai) ai.onclick = async function () {
    var txt = said || ($("#heard").textContent || "").trim(); if (!txt) return;
    ai.disabled = true; $("#oOut").innerHTML = '<div class="typing" aria-label="Nashmi is thinking"><span></span><span></span><span></span></div>';
    try {
      var r = await askJSON('You are a friendly Jordanian Arabic (Amman Ammiyah) tutor. The learner was asked: "' + o[0] + '" (' + o[1] + '). Their spoken answer (speech-to-text, may contain recognition errors) was: "' + txt + '". Judge whether it answers the question in natural Jordanian dialect. Return ONLY JSON: {"ok": true or false, "better": "a natural Jordanian version of what they meant, FULLY vocalised with harakat", "english": "English meaning of better", "note": "one or two short sentences of feedback in English, mention any Fusha words they used and the dialect word instead"}');
      $("#oOut").innerHTML = '<div class="fb ' + (r.ok ? "ok" : "bad") + '"><b>' + esc(r.note || "") + '</b><br>' + (r.better ? A(String(r.better)) + '<i class="tl"></i><small class="en">' + esc(r.english || "") + '</small>' : "") + '</div>';
      fillTL($("#oOut"));
    } catch (e) { $("#oOut").innerHTML = '<p class="fb bad">' + esc(aiErr(e)) + '</p>'; }
  };
  bindSelf();
}
function spSay() {
  var it = ITEMS.filter(function (x) { return x.k === "p"; })[Math.floor(Math.random() * PHRASES.length)];
  $("#spBox").innerHTML = '<div class="card"><span class="k">How would a Jordanian say this?</span><p style="font-size:1.4rem;font-weight:800;margin:.3em 0">' + esc(it.e) + '</p><p class="ar fus">Fuṣḥā: ' + esc(it.f) + '</p>' + micUI() +
    '<div class="row" style="margin-top:10px"><button class="btn ghost" id="ssR">Reveal</button><button class="btn" id="ssN">Next</button></div><div id="ssOut"></div>' + selfRate() + '</div>';
  $("#ssN").onclick = spSay;
  $("#ssR").onclick = function () { $("#ssOut").innerHTML = '<div class="fb ok">' + A(it.a) + '<i class="tl"></i>' + (it.n ? '<small>' + esc(it.n) + '</small>' : '') + '</div>'; fillTL($("#ssOut")); speak(it.a); };
  bindMic(it.a, function (said) { $("#micRes").innerHTML = scoreSay(said, it.a); $("#ssR").click(); });
  bindSelf();
}

/* ---------- LIVE TALK (AI) ---------- */
var CHAT = { role: null, msgs: [] };
VIEWS.ai = function () {
  if (pendingRole) { CHAT.role = pendingRole; CHAT.msgs = []; pendingRole = null; }
  var head = '<h1>Live talk <span class="ar" style="font-size:1.2rem">اِحْكي مَع نَشْمي</span></h1>';
  if (!CAP.sample) return head + '<div class="card t-pink"><div class="hero"><div class="m" style="width:110px">' + nashmi("sad") + '</div><div><h2 style="margin-top:0">Live talk needs Claude</h2><p>The AI role-play partner works when this page is open in Claude and you allow it to ask Claude. Meanwhile, practise with the scripted <a href="#scenes">Real-life scenes</a> and the <a href="#speak">Speaking lab</a>.</p></div></div></div>';
  if (!CHAT.role) return head + '<p>Pick a character. Nashmi plays the role in Jordanian Ammiyah with harakat, corrects your mistakes gently, and suggests replies when you are stuck. Type in Arabic, Arabizi or even English, or use the mic.</p><div class="grid">' +
    ROLES.map(function (r) { return '<button class="card cc" data-role="' + r.id + '" style="--c:' + LEVELS[r.lv - 1].color + ';text-align:left;cursor:pointer;font:inherit"><span class="tag l' + r.lv + '">Level ' + r.lv + '+</span><h3>' + esc(r.t) + '</h3><p class="mut" style="margin:0">' + esc(r.sit) + '</p></button>'; }).join("") + '</div>';
  var R = ROLES.filter(function (r) { return r.id === CHAT.role; })[0];
  return head + '<div class="card"><div class="row" style="justify-content:space-between"><div><span class="k">Role-play</span><h2 style="margin:0">' + esc(R.t) + '</h2><p class="mut" style="margin:0">' + esc(R.sit) + '</p></div><button class="btn ghost sm" id="aiBack">Change role</button></div>' + toggles() + '</div>' +
    '<div class="card"><div class="chat" id="chat" aria-live="polite"></div><div class="chips" id="hints" style="margin:10px 0"></div>' +
    '<div class="row" style="align-items:flex-end"><button class="mic" id="aiMic" aria-label="Speak your message">' + ic("mic") + '</button><textarea id="aiIn" dir="auto" style="flex:1;min-height:56px" placeholder="اِكْتِب هون... (Arabic, Arabizi or English)"></textarea><button class="btn pink" id="aiSend">Send</button></div></div>';
};
function roleObj() { return ROLES.filter(function (r) { return r.id === CHAT.role; })[0]; }
function drawChat() {
  var c = $("#chat"); if (!c) return;
  c.innerHTML = CHAT.msgs.map(function (m) {
    if (m.me) return '<div class="msg me" dir="auto">' + esc(m.text) + (m.corr && m.corr.needed ? '<div class="corr"><b>Better:</b> ' + A(String(m.corr.better || "")) + '<i class="tl"></i><small>' + esc(m.corr.note || "") + '</small></div>' : "") + '</div>';
    if (m.wait) return '<div class="msg ai"><div class="typing" aria-label="Nashmi is typing"><span></span><span></span><span></span></div></div>';
    if (m.err) return '<div class="msg ai">' + esc(m.err) + '</div>';
    return '<div class="msg ai pop">' + A(String(m.reply || "")) + '<i class="tl"></i><p class="ar fus" style="margin:0;font-size:1rem">' + esc(m.fusha || "") + '</p><p class="en" style="margin:0">' + esc(m.english || "") + '</p></div>';
  }).join("");
  fillTL(c); c.scrollTop = c.scrollHeight;
  var last = CHAT.msgs.filter(function (m) { return m.reply; }).slice(-1)[0];
  $("#hints").innerHTML = last && last.hints && last.hints.length ? '<span class="k">Ideas:</span>' + last.hints.slice(0, 3).map(function (h) { return '<button class="chipb" data-h="' + esc(String(h)) + '"><span class="ar" style="font-size:1rem">' + esc(String(h)) + '</span></button>'; }).join("") : "";
}
async function aiTurn(text) {
  var R = roleObj(); if (!R) return;
  if (text) CHAT.msgs.push({ me: 1, text: text });
  CHAT.msgs.push({ wait: 1 }); drawChat();
  var hist = CHAT.msgs.filter(function (m) { return !m.wait && !m.err; }).slice(-14).map(function (m) { return (m.me ? "Learner: " + m.text : R.who + ": " + m.reply); }).join("\n");
  var prompt = 'You are role-playing to help a learner practise JORDANIAN ARABIC (Amman Ammiyah, Levantine), never Fusha.\nYour character: ' + R.who + '.\nSituation: ' + R.sit + '\nLearner level: ' + (S.lvl || 1) + ' of 5 (1 = keep sentences very short and simple; 5 = natural native speed and idioms).\nAddress the learner as ' + (S.g === "f" ? "a woman (إِنْتِ, feminine verb forms)" : S.g === "m" ? "a man (إِنْتَ, masculine verb forms)" : "a man (إِنْتَ)") + (S.name ? ', named ' + S.name : '') + '.\n' +
    'Rules: reply in 1 to 3 short sentences of natural Jordanian Ammiyah, FULLY VOCALISED with harakat on every word as it is pronounced in the dialect (e.g. بِكْتِب، كيفَك، شو بِدَّك، هَسّا). Stay in character and end with a question or prompt that keeps the conversation going. Use real Jordanian expressions where natural.\n' +
    'If the learner\'s last message was in English, Fusha, Arabizi or had mistakes, still answer in character, and give a correction.\n' +
    'Return ONLY JSON with this shape: {"reply": "your vocalised Ammiyah reply", "fusha": "the same meaning in Fusha with harakat", "english": "English translation", "correction": {"needed": true or false, "better": "how a Jordanian would say the learner\'s last message, vocalised", "note": "one short English explanation"}, "hints": ["two or three short possible learner replies in vocalised Ammiyah"]}\n\n' +
    (S.memo && S.memo.length ? 'This learner\'s recent mistakes (remember them like a personal tutor; model the correct forms naturally in your replies and praise them if they now get it right): ' + S.memo.slice(-5).map(function (m) { return m.note || m.better; }).join("; ") + '\n' : '') +
    (hist ? 'Conversation so far:\n' + hist + '\n\n' : '') + (text ? 'Respond to the learner\'s last message.' : 'The learner has not spoken yet: open the scene with a greeting. correction.needed must be false.');
  try {
    var r = await askJSON(prompt);
    CHAT.msgs = CHAT.msgs.filter(function (m) { return !m.wait; });
    if (text && r.correction) {
      var me = CHAT.msgs.filter(function (m) { return m.me; }).slice(-1)[0]; if (me) me.corr = r.correction;
      if (r.correction.needed && r.correction.better) { S.memo = (S.memo || []).concat([{ said: text.slice(0, 120), better: String(r.correction.better).slice(0, 160), note: String(r.correction.note || "").slice(0, 160) }]).slice(-20); save(); }
    }
    CHAT.msgs.push({ reply: r.reply, fusha: r.fusha, english: r.english, hints: Array.isArray(r.hints) ? r.hints : [] });
    if (text) { S.st.ai++; addXP(3); }
    drawChat(); speak(String(r.reply || ""));
  } catch (e) {
    CHAT.msgs = CHAT.msgs.filter(function (m) { return !m.wait; }); CHAT.msgs.push({ err: aiErr(e) }); drawChat();
  }
}
VIEWS.ai.after = function () {
  bindToggles();
  MAIN.onclick = function (e) { var b = e.target.closest("[data-role]"); if (b && !$("#chat")) { CHAT.role = b.getAttribute("data-role"); CHAT.msgs = []; route(); } };
  cleanup = function () { MAIN.onclick = null; };
  if (!$("#chat")) return;
  $("#aiBack").onclick = function () { CHAT.role = null; CHAT.msgs = []; route(); };
  var send = function () { var v = $("#aiIn").value.trim(); if (!v || CHAT.msgs.some(function (m) { return m.wait; })) return; $("#aiIn").value = ""; aiTurn(v); };
  $("#aiSend").onclick = send;
  $("#aiIn").onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } };
  $("#hints").onclick = function (e) { var b = e.target.closest("[data-h]"); if (b) { $("#aiIn").value = b.getAttribute("data-h"); $("#aiIn").focus(); } };
  var mb = $("#aiMic");
  if (!hasMic()) mb.style.display = "none";
  mb.onclick = function () {
    if (MIC.on) { micStop(); return; }
    var base = $("#aiIn").value;
    var ok = micStart(function (p) { $("#aiIn").value = base + " " + p; }, function (f) { base = (base + " " + f).trim(); $("#aiIn").value = base; }, function () { mb.classList.remove("live"); });
    if (ok) mb.classList.add("live"); else mb.style.display = "none";
  };
  if (!CHAT.msgs.length) aiTurn(""); else drawChat();
};

/* ---------- WRITING LAB ---------- */
var FUSHA_FLAGS = [["سوف", "رَح"], ["لماذا", "ليش"], ["الان", "هَسّا"], ["اريد", "بِدّي"], ["ماذا", "شو"], ["هذا", "هاد"], ["هذه", "هادي"], ["ذلك", "هَداك"], ["لكن", "بَس"], ["جدا", "كْتير"], ["اين", "وين"], ["متى", "إيمْتى"], ["ليس", "مِش"], ["يوجد", "في"], ["ايضا", "كَمان"], ["فقط", "بَس"], ["الذي", "إِلّي"], ["التي", "إِلّي"], ["شيء", "إِشي"], ["لن", "مِش رَح"], ["نعم", "آه"], ["كيف حالك", "كيفَك"], ["ذهبت", "رُحِت"], ["اذهب", "بَروح"], ["هنا", "هون"], ["هناك", "هُناك / هْناك"], ["قليلا", "شْوَيّ"], ["جيد", "مْنيح"], ["ثم", "بَعْدين"], ["لا يوجد", "ما في"]];
function fushaCheck(t) {
  var words = " " + norm(t) + " ", out = [];
  FUSHA_FLAGS.forEach(function (f) { if (words.indexOf(" " + norm(f[0]) + " ") >= 0) out.push(f); });
  return out;
}
var WR = { i: 0 };
VIEWS.write = function () {
  var p = WRITE_PROMPTS[WR.i];
  return '<h1>Writing lab <span class="ar" style="font-size:1.2rem">مُخْتَبَر الكِتابَة</span></h1><p>Write the way people text in Jordan (Arabic letters; harakat optional). Nashmi flags Fuṣḥā words automatically' + (CAP.sample ? ' and can give full AI feedback.' : '.') + '</p>' +
    '<div class="card"><label for="wp">Prompt</label><select id="wp">' + WRITE_PROMPTS.map(function (w, i) { return '<option value="' + i + '"' + (i === WR.i ? " selected" : "") + '>Level ' + w[0] + ': ' + esc(w[1]) + '</option>'; }).join("") + '</select>' +
    '<p style="margin:10px 0 4px"><b>' + esc(p[1]) + '</b></p><textarea id="wt" dir="rtl" lang="ar" placeholder="اِكْتِب هون...">' + esc(S.draft || "") + '</textarea><div class="row" style="justify-content:space-between"><span class="mut" id="wc"></span><span></span></div>' +
    '<div class="row"><button class="btn tq" id="wf">Check for Fuṣḥā words</button>' + (CAP.sample ? '<button class="btn vio" id="wai">' + ic("spark") + 'Get feedback from Nashmi</button>' : '') + '<button class="btn grn" id="ws">' + ic("check") + 'Submit (+10 XP)</button></div><div id="wout"></div></div>' +
    '<div class="card t-yel"><h3 style="margin-top:0">Self-check list</h3><ul><li>Present habits use <b>بـ</b>: بَشْتِغِل، بْنِرْوح.</li><li>Future uses <b>رَح</b>, not سوف.</li><li>Negation: <b>ما ... ـش</b> or <b>مِش</b>, not لا / ليس / لم.</li><li>Dialect words: شو، ليش، وين، هَسّا، بِدّي، كْتير، إِشي، هيك.</li><li>Connectors: إِنّو، إِلّي، لَمّا، عَشان، بَس.</li></ul></div>' +
    (S.writesLog.length ? '<div class="card"><h3 style="margin-top:0">My past writing</h3>' + S.writesLog.slice(-5).reverse().map(function (w) { return '<details><summary>' + esc(w.d) + ': ' + esc(WRITE_PROMPTS[w.p] ? WRITE_PROMPTS[w.p][1].slice(0, 60) : "") + '...</summary><p class="ar" dir="rtl" style="white-space:pre-wrap">' + esc(w.t) + '</p></details>'; }).join("") + '</div>' : "");
};
VIEWS.write.after = function () {
  var wt = $("#wt");
  function cnt() { var n = wt.value.trim() ? wt.value.trim().split(/\s+/).length : 0; $("#wc").textContent = n + " words"; }
  var dt; wt.oninput = function () { cnt(); clearTimeout(dt); dt = setTimeout(function () { S.draft = wt.value.slice(0, 6000); save(); }, 800); }; cnt();
  $("#wp").onchange = function (e) { WR.i = +e.target.value; route(); };
  $("#wf").onclick = function () {
    var f = fushaCheck(wt.value);
    $("#wout").innerHTML = f.length ? '<div class="fb bad"><b>Fuṣḥā spotted:</b><ul>' + f.map(function (x) { return '<li><span class="ar">' + esc(x[0]) + '</span> → ' + A(x[1]) + '</li>'; }).join("") + '</ul></div>' : '<div class="fb ok">No common Fuṣḥā words found. Sounds Jordanian!</div>';
    fillTL($("#wout")); buddy(f.length ? "think" : "cheer");
  };
  $("#ws").onclick = function () {
    if (wt.value.trim().split(/\s+/).length < 5) { toast("Write at least a few sentences first"); return; }
    S.writesLog.push({ d: today(), p: WR.i, t: wt.value.slice(0, 3000) }); if (S.writesLog.length > 30) S.writesLog.shift();
    S.st.writes++; S.draft = ""; confetti(40); addXP(10, "writing"); route();
  };
  var ai = $("#wai");
  if (ai) ai.onclick = async function () {
    if (wt.value.trim().length < 10) { toast("Write something first"); return; }
    ai.disabled = true; $("#wout").innerHTML = '<div class="typing" aria-label="Nashmi is reading"><span></span><span></span><span></span></div>';
    try {
      var r = await askJSON('You are a warm but precise teacher of JORDANIAN ARABIC (Amman Ammiyah). The learner (aiming for native-like Jordanian) wrote this for the task "' + WRITE_PROMPTS[WR.i][1] + '":\n"""' + wt.value.slice(0, 3000) + '"""\nCorrect it into natural Jordanian dialect as a Jordanian would write or say it. Return ONLY JSON: {"score": 1-10, "level": "CEFR estimate like A2 or B1", "praise": "one short sentence", "corrected": "the full corrected text in Jordanian Ammiyah, FULLY vocalised with harakat", "mistakes": [{"wrong": "learner text", "right": "dialect fix, vocalised", "why": "short English reason"}], "fusha_slips": ["Fusha word → Jordanian word"], "next": "one tip for next time"}');
      $("#wout").innerHTML = '<div class="card t-tq"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Nashmi\'s feedback</h3><span class="pill">' + esc(String(r.score || "?")) + '/10 · ' + esc(String(r.level || "")) + '</span></div><p>' + esc(r.praise || "") + '</p>' +
        '<span class="k">Corrected version</span><p class="ar" dir="rtl" style="white-space:pre-wrap">' + esc(r.corrected || "") + '</p>' +
        (Array.isArray(r.mistakes) && r.mistakes.length ? '<span class="k">Fixes</span><ul>' + r.mistakes.slice(0, 12).map(function (m) { return '<li><span class="ar">' + esc(m.wrong || "") + '</span> → ' + A(String(m.right || "")) + ': ' + esc(m.why || "") + '</li>'; }).join("") + '</ul>' : '') +
        (Array.isArray(r.fusha_slips) && r.fusha_slips.length ? '<span class="k">Fuṣḥā slips</span><ul>' + r.fusha_slips.slice(0, 10).map(function (s) { return '<li>' + esc(String(s)) + '</li>'; }).join("") + '</ul>' : '') +
        '<p><b>Next time:</b> ' + esc(r.next || "") + '</p></div>';
      fillTL($("#wout")); buddy("cheer");
    } catch (e) { $("#wout").innerHTML = '<p class="fb bad">' + esc(aiErr(e)) + '</p>'; }
    ai.disabled = false;
  };
};

/* ---------- MEDIA ---------- */
var MT = "";
VIEWS.media = function () {
  var month = Math.max(1, Math.min(12, Math.floor((dnum() - dnum(S.start || today())) / 30) + 1));
  return '<h1>Media library <span class="ar" style="font-size:1.2rem">مَكْتَبِة الإِعْلام</span></h1><p>Real Jordanian voices: podcasts, series, films, songs, books and dictionaries, each with when to start and how to use it. You are in <b>month ' + month + '</b> of your year.</p>' +
    '<div class="card t-vio"><h3 style="margin-top:0">The three-pass method (use it on everything)</h3><ol><li><b>Gist:</b> watch or listen once with no pausing. What happened?</li><li><b>Detail:</b> again with Arabic subtitles or a transcript; pause, look up 5–10 words, add them to your notes.</li><li><b>Shadow:</b> pick a 1-minute part and repeat each line out loud right after the speaker.</li></ol></div>' +
    '<div class="chips" id="mt"><button class="chipb' + (!MT ? " on" : "") + '" data-t="">All</button>' + Object.keys(RTYPES).map(function (k) { return '<button class="chipb' + (MT === k ? " on" : "") + '" data-t="' + k + '">' + RTYPES[k] + '</button>'; }).join("") + '</div>' +
    '<div class="grid" style="margin-top:14px">' + RESOURCES.filter(function (r) { return !MT || r.type === MT; }).sort(function (a, b) { return a.m - b.m; }).map(function (r) {
      return '<div class="card' + (r.m <= month ? " t-yel" : "") + '"><span class="tag">' + RTYPES[r.type] + '</span> <span class="tag">' + esc(r.lv) + '</span> <span class="tag">from month ' + r.m + '</span><h3>' + esc(r.n) + '</h3><p class="mut">' + esc(r.how) + '</p><a class="btn sm ghost" href="' + esc(r.url) + '">Open ' + ic("right") + '</a></div>';
    }).join("") + '</div>';
};
VIEWS.media.after = function () { $("#mt").onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b) return; MT = b.getAttribute("data-t"); route(); }; };

/* ---------- 30-DAY PLAN ---------- */
var P30 = 0;
VIEWS.plan30 = function () {
  var cur = currentDay(), d = P30 || cur, P = PLAN30[d - 1];
  return '<h1>30-day reboot <span class="ar" style="font-size:1.2rem">خُطَّة الشَّهِر</span></h1><p>About 60–90 minutes a day. Each day mixes a grammar lesson, your Daily 10, listening, speaking and writing. Tick the day off when you have done it.</p>' +
    '<div class="card"><div class="dayg">' + PLAN30.map(function (p) { return '<a href="#plan30" data-d="' + p.d + '" class="' + (S.plan[p.d] ? "done" : p.d === cur ? "now" : "") + '" aria-label="Day ' + p.d + '">' + p.d + '</a>'; }).join("") + '</div></div>' +
    '<div class="card t-tq pop" id="dayCard"><span class="k">Day ' + d + ' of 30</span><h2 style="margin:.2em 0">' + esc(P.t) + '</h2>' + planChecklist(P) +
    '<div class="row"><button class="btn ' + (S.plan[d] ? "ghost" : "grn") + '" id="dayDone">' + ic("check") + (S.plan[d] ? "Done (tap to undo)" : "Mark day " + d + " done (+15 XP)") + '</button></div></div>' +
    '<div class="card t-yel"><h2 style="margin-top:0">After 30 days you should be able to</h2><ul>' + OUTCOMES30.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join("") + '</ul></div>' +
    '<div class="card"><h2 style="margin-top:0">Self-assessment</h2><p>Rate yourself 1 (not at all) to 5 (easily) on day 1 and again on day 30. The difference is your progress.</p><div class="tw"><table class="ex"><thead><tr><th>Can-do</th><th>Day 1</th><th>Day 30</th></tr></thead><tbody>' +
    OUTCOMES30.map(function (o, i) { return '<tr><td>' + esc(o) + '</td>' + ["a", "b"].map(function (c) { var v = (S.self30[i + c] || 0); return '<td><select data-sa="' + i + c + '" aria-label="' + (c === "a" ? "Day 1" : "Day 30") + ' rating">' + [0, 1, 2, 3, 4, 5].map(function (n) { return '<option value="' + n + '"' + (n === v ? " selected" : "") + '>' + (n || "–") + '</option>'; }).join("") + '</select></td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div></div>';
};
VIEWS.plan30.after = function () {
  $(".dayg").onclick = function (e) { var a = e.target.closest("[data-d]"); if (!a) return; e.preventDefault(); P30 = +a.getAttribute("data-d"); route(); };
  $("#dayDone").onclick = function (e) {
    var d = P30 || currentDay();
    if (S.plan[d]) { delete S.plan[d]; save(); route(); return; }
    S.plan[d] = Date.now(); sparkle(e.clientX, e.clientY); confetti(d === 30 ? 150 : 40); addXP(15, "day " + d); P30 = 0; route();
  };
  $$("[data-sa]").forEach(function (s) { s.onchange = function () { S.self30[s.getAttribute("data-sa")] = +s.value; save(); }; });
  cleanup = function () { P30 = 0; };
};

/* ---------- 1-YEAR PLAN ---------- */
VIEWS.plan365 = function () {
  return '<h1>One-year plan <span class="ar" style="font-size:1.2rem">خُطَّة السَّنِة</span></h1><p>Twelve months, five levels, from reboot to native-like. Each month has a grammar focus, a media diet, an output habit and a milestone that earns a badge.</p>' +
    '<div class="grid">' + LEVELS.map(function (L) { return '<div class="card" style="border-top:12px solid ' + L.color + '"><span class="lvnum" style="background:' + L.color + ';width:44px;height:44px;font-size:1.2rem">' + L.n + '</span><h3>' + esc(L.name) + ' <span class="tag">' + esc(L.cefr) + '</span></h3><p class="mut" style="margin:0">' + esc(L.when) + '</p><ul style="padding-left:18px">' + L.can.slice(0, 3).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></div>'; }).join("") + '</div>' +
    PLAN12.map(function (M) {
      var L = LEVELS[M.lv - 1];
      return '<div class="card month" style="--c:' + L.color + '"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Month ' + M.m + ': ' + esc(M.t) + '</h2><span class="tag l' + M.lv + '">Level ' + M.lv + ' · ' + esc(L.cefr) + '</span></div>' +
        '<p><b>Goal:</b> ' + esc(M.goal) + '</p><div class="grid2"><div><span class="k">Weeks</span><ol>' + M.w.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join("") + '</ol></div><div><p><b>Media diet:</b> ' + esc(M.media) + '</p><p><b>Output habit:</b> ' + esc(M.output) + '</p><p><b>Milestone:</b> ' + esc(M.ms) + '</p></div></div></div>';
    }).join("") +
    '<div class="card t-yel"><h3 style="margin-top:0">Daily rhythm all year</h3><ul><li>Daily 10 + flashcards (15 min)</li><li>One lesson or reading (20 min)</li><li>Listening from the media list (15–20 min)</li><li>Speaking: shadowing or answer by mouth (10 min)</li><li>Once a week: Live talk role-play and a writing task</li></ul></div>';
};

/* ---------- BADGES ---------- */
VIEWS.badges = function () {
  var s = stats(), n = Object.keys(S.badges).length;
  return '<h1>Badges</h1><p>' + n + ' of ' + BADGES.length + ' earned. Rank: <span class="ar">' + esc(RANKS[rankOf(S.xp)]) + '</span> (' + esc(RANKS_EN[rankOf(S.xp)]) + ').</p>' +
    '<div class="card"><span class="k">Ranks (every ' + RANK_XP + ' XP)</span><div class="row" style="margin-top:8px">' + RANKS.map(function (r, i) { return '<span class="pill" style="' + (i <= rankOf(S.xp) ? "background:var(--yel);color:#2b1d3a" : "opacity:.5") + '"><span class="ar" style="font-size:1rem;line-height:1.2">' + esc(r) + '</span></span>'; }).join("") + '</div></div>' +
    '<div class="grid">' + BADGES.map(function (b, i) {
      var on = !!S.badges[b.id], cols = ["--pink", "--yel", "--tq", "--vio", "--grn", "--org"];
      return '<div class="card badge' + (on ? "" : " off") + '"><div class="med' + (on ? " spin-in" : "") + '" style="background:var(' + cols[i % 6] + ');animation-delay:' + (i * 0.05) + 's">' + ic(on ? "trophy" : "lock") + '</div><p class="ar" style="margin:0">' + esc(b.ar) + '</p><b>' + esc(b.t) + '</b><p class="mut" style="margin:0">' + esc(b.d) + '</p></div>';
    }).join("") + '</div>' +
    '<div class="card"><h3 style="margin-top:0">Your numbers</h3><div class="grid">' + [["Lessons", s.lessons], ["Words and phrases", s.words], ["Quizzes passed", s.quizzes], ["Stories read", s.stories], ["Listening right", s.listen], ["Speaking turns", s.speak], ["Live talk turns", s.ai], ["Writings", s.writes], ["Reviews", s.reviews], ["Plan days", s.plan]].map(function (x) { return '<div class="stat"><b>' + x[1] + '</b><span class="mut">' + x[0] + '</span></div>'; }).join("") + '</div></div>';
};

/* ---------- RESEARCH ---------- */
VIEWS.research = function () { return '<div class="card lesson">' + RESEARCH + '</div>'; };

/* ---------- PREFERENCES ---------- */
VIEWS.prefs = function () {
  var chip = function (k, v, label) { return '<button class="chipb' + (S[k] === v ? " on" : "") + '" data-k="' + k + '" data-v="' + v + '">' + label + '</button>'; };
  return '<h1>Preferences</h1><div class="card"><label for="pn">Your name (Nashmi uses it)</label><input type="text" id="pn" maxlength="30" value="' + esc(S.name) + '">' +
    '<p><b>Address me as</b></p><div class="chips">' + chip("g", "m", "إِنْتَ: male") + chip("g", "f", "إِنْتِ: female") + '</div>' +
    '<p><b>Pronounce ق as</b></p><div class="chips">' + chip("qaf", "g", "g (Jordanian)") + chip("qaf", "a", "ʔ (Amman city)") + '</div>' +
    '<p><b>My current level</b> (Live talk difficulty and listening pool)</p><div class="chips">' + [1, 2, 3, 4, 5].map(function (n) { return chip("lvl", n, "Level " + n); }).join("") + '</div>' +
    '<p><b>Show under Arabic</b></p><div class="chips">' + chip("tl", S.tl ? S.tl : -1, "Transliteration").replace('data-v="-1"', 'data-v="1"') + chip("fus", S.fus ? S.fus : -1, "Fuṣḥā").replace('data-v="-1"', 'data-v="1"') + chip("en", S.en ? S.en : -1, "English").replace('data-v="-1"', 'data-v="1"') + '</div>' +
    '<p><b>Strict mode</b> (quizzes and exams need today\'s Daily 10)</p><div class="chips">' + chip("strict", 1, "On") + chip("strict", 0, "Off") + '</div>' +
    '<p><b>Theme</b></p><div class="chips">' + chip("theme", "auto", "Auto") + chip("theme", "light", "Day") + chip("theme", "dark", "Night") + '</div>' +
    '<p><b>Sound effects</b></p><div class="chips">' + chip("snd", 1, "On") + chip("snd", 0, "Off") + '</div>' +
    '<p><b>Background music</b> (Arabic maqam loops, made live in your browser; pick the style from the note button at the top)</p><div class="chips">' + chip("mus", 1, "On") + chip("mus", 0, "Off") + '</div>' +
    '<p><b>Vibration</b> (phones that allow it)</p><div class="chips">' + chip("hap", 1, "On") + chip("hap", 0, "Off") + '</div>' +
    '<p><label for="prate">Audio speed</label> <input type="range" id="prate" min="0.7" max="1.2" step="0.05" value="' + S.rate + '" style="width:200px"> <span id="prv">' + S.rate + '×</span></p></div>' +
    '<div class="card"><h2 style="margin-top:0">Your progress</h2><p>' + (CAP.uid ? "Your progress is saved to your account and syncs between devices." : "Your progress is saved in this browser.") + ' You can also copy a backup code and paste it on another device.</p>' +
    '<div class="row"><button class="btn" id="pexp">' + ic("copy") + 'Show backup code</button><button class="btn ghost" id="pimp">Import a code</button><button class="btn red" id="preset">Reset everything</button></div><div id="pbox"></div></div>';
};
VIEWS.prefs.after = function () {
  MAIN.onclick = function (e) {
    var b = e.target.closest("[data-k]"); if (b) {
      var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
      if (k === "tl" || k === "fus" || k === "en") S[k] = S[k] ? 0 : 1;
      else S[k] = /^\d+$/.test(v) ? +v : v;
      tlCache = {}; applyPrefs(); save(); route(); return;
    }
    if (e.target.closest("#pexp")) { var code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $("#pbox").innerHTML = '<textarea id="pcode" readonly style="margin-top:10px;font-family:monospace;font-size:.75rem">' + esc(code) + '</textarea><button class="btn sm" id="pcopy">Copy</button>'; }
    if (e.target.closest("#pcopy")) { var t = $("#pcode"); t.select(); try { navigator.clipboard.writeText(t.value).then(function () { toast("Copied"); }, function () { toast("Select and copy the text"); }); } catch (x) { toast("Select and copy the text"); } }
    if (e.target.closest("#pimp")) { $("#pbox").innerHTML = '<textarea id="pin" style="margin-top:10px" placeholder="Paste your backup code"></textarea><button class="btn sm pink" id="pload">Import and merge</button>'; }
    if (e.target.closest("#pload")) { try { var o = JSON.parse(decodeURIComponent(escape(atob($("#pin").value.trim())))); S = merge(S, o); save(); applyPrefs(); toast("Imported", "v"); route(); } catch (x) { toast("That code didn't work"); } }
    if (e.target.closest("#preset")) { $("#pbox").innerHTML = '<p class="fb bad">This deletes all XP, words and progress. Are you sure?</p><button class="btn red sm" id="preset2">Yes, reset</button>'; }
    if (e.target.closest("#preset2")) { S = fresh(); save(); applyPrefs(); route(); }
  };
  $("#pn").oninput = function (e) { S.name = e.target.value.slice(0, 30); save(); };
  $("#prate").oninput = function (e) { S.rate = +e.target.value; $("#prv").textContent = S.rate + "×"; save(); };
  cleanup = function () { MAIN.onclick = null; };
};

/* ---------- lookup popup ---------- */
function lookup(sel, rect) {
  var q = norm(sel); if (!q || q.length < 2) return;
  var hits = ITEMS.filter(function (it) { return norm(it.a).split(/ \/ | – /).some(function (p) { return p === q; }) || norm(it.a) === q; });
  if (hits.length < 4) hits = hits.concat(ITEMS.filter(function (it) { return hits.indexOf(it) < 0 && norm(it.a).indexOf(q) >= 0; }).slice(0, 4 - hits.length));
  var w = strip(sel).trim(), enc = encodeURIComponent(w);
  var pop = $("#pop");
  pop.innerHTML = '<div class="card"><div class="row" style="justify-content:space-between"><b class="ar">' + esc(sel) + '</b><button class="ibtn" id="popX" aria-label="Close" style="width:36px;height:36px">' + ic("x") + '</button></div>' +
    (hits.length ? hits.map(function (it) { return '<div style="border-top:2px dashed var(--dot);padding:4px 0">' + A(it.a) + '<i class="tl"></i><small class="fus ar" style="display:block;font-size:1rem">' + esc(it.f) + '</small><small>' + esc(it.e) + '</small></div>'; }).join("") : '<p class="mut" style="margin:4px 0">Not in this dictionary yet.</p>') +
    '<div class="row" style="margin-top:6px"><button class="btn sm tq" id="popSay">' + ic("speaker") + 'Hear</button><a class="btn sm ghost" href="https://www.almaany.com/ar/dict/ar-en/' + enc + '/">Almaany</a><a class="btn sm ghost" href="https://translate.google.com/?sl=ar&tl=en&op=translate&text=' + enc + '">Translate</a></div></div>';
  fillTL(pop);
  pop.style.display = "block";
  var x = Math.min(window.innerWidth - 340, Math.max(8, rect.left)), y = rect.bottom + 8;
  if (y + 260 > window.innerHeight) y = Math.max(70, rect.top - 270);
  pop.style.left = x + "px"; pop.style.top = y + "px";
  $("#popSay").onclick = function () { speak(sel); };
  $("#popX").onclick = function () { pop.style.display = "none"; };
}

/* ---------- global events + boot ---------- */
document.addEventListener("click", function (e) {
  if (!e.target.closest) return;
  var ln = e.target.closest('a[href^="#"]');
  if (ln && !e.defaultPrevented && ln.getAttribute("href") === (location.hash || "#home")) { e.preventDefault(); route(); }
  var s = e.target.closest(".say");
  if (s && !window.getSelection().toString()) { speak(s.getAttribute("data-say") || s.textContent, s); }
  var st = e.target.closest("[data-star]");
  if (st) {
    var id = st.getAttribute("data-star");
    if (S.srs[id]) { delete S.srs[id]; toast("Removed from flashcards"); }
    else { S.srs[id] = { b: 1, due: dnum() + 1 }; sparkle(e.clientX, e.clientY); toast("Added to flashcards", "v"); }
    save(); bar();
    st.outerHTML = wordRow(ITEM[id]).match(/<button class="star[\s\S]*<\/button>/)[0];
  }
  if (e.target.closest(".btn, .chipb, .opt, .cc, nav.side a") && e.clientX) sparkle(e.clientX, e.clientY);
  var pop = $("#pop"); if (pop.style.display === "block" && !e.target.closest("#pop") && !window.getSelection().toString()) pop.style.display = "none";
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") { $("#pop").style.display = "none"; if ($("#modalRoot").innerHTML && S.onb) $("#modalRoot").innerHTML = ""; document.body.classList.remove("nav-open"); }
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("say")) { e.preventDefault(); speak(e.target.getAttribute("data-say"), e.target); }
});
document.addEventListener("mouseup", function (e) {
  if (e.target.closest && (e.target.closest("#pop") || e.target.closest("textarea, input"))) return;
  setTimeout(function () {
    var sel = window.getSelection(), t = sel.toString().trim();
    if (!t || t.length > 40 || !/[؀-ۿ]/.test(t)) return;
    lookup(t, sel.getRangeAt(0).getBoundingClientRect());
  }, 10);
});
$("#menuBtn").innerHTML = ic("menu");
$("#menuBtn").onclick = function () { document.body.classList.toggle("nav-open"); };
$("#scrim").onclick = function () { document.body.classList.remove("nav-open"); };
$("#logo").innerHTML = nashmi("happy") + '<span class="t">Nashmi Academy<small>أَكاديمِيِّة نَشْمي</small></span>';
$("#buddy").onclick = function () {
  var tips = [["الصُّبُح بِنْقول: صَباح الخير، والرَّد: صَباح النّور", "Morning: sabāḥ il-khēr, reply sabāḥ in-nūr"], ["بِدّي = I want. Never say أُريد in the street!", "bidd-i, bidd-ak, bidd-ik"], ["هَسّا = now", "Ammani say hallaʔ too"], ["يِعْطيك العافْيِة: say it to anyone working", "Reply: الله يْعافيك"], ["ما في مُشْكِلِة = no problem", ""], ["Select any Arabic word to look it up", ""]];
  var t = tips[Math.floor(Math.random() * tips.length)]; buddy("wow", t[0] + (t[1] ? " (" + t[1] + ")" : ""));
};
window.addEventListener("hashchange", route);
/* boot happens at the end of js/guide.js, after every patch is in place */
