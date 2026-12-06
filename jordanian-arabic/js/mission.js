/* MISSION JOURNEY: the whole app as one game.
   9 chapters, one per place. Each chapter is a chain of missions built from the syllabus that already exists:
   arrive (hear the place's words) → lessons → course quiz → street talk → story → Word Run → boss (level exam).
   Finishing a chapter stamps your passport and moves you to the next place. Home shows one thing: your next mission.
   Loaded after world.js and before guide.js. */
"use strict";

var CHAPTERS = [
  { p: "amman", lv: 1, c: ["abc", "snd", "prn"], st: ["s1"], goal: "Greet people, say who you are and read the street signs." },
  { p: "irbid", lv: 1, c: ["pres", "past"], st: ["s2"], goal: "Talk about your day at Yarmouk: what you do and what you did." },
  { p: "jerash", lv: 1, c: ["fut", "num"], st: [], ex: 1, goal: "Make plans, count, tell the time and pay. Then beat the Level 1 exam." },
  { p: "deadsea", lv: 2, c: ["nouns", "prep"], st: ["s3", "s5"], goal: "Describe and compare things, and say where everything is." },
  { p: "aqaba", lv: 2, c: ["conn"], st: ["s4", "s6"], ex: 2, goal: "Link your ideas into real conversations. Then beat the Level 2 exam." },
  { p: "rum", lv: 3, c: ["forms", "kan"], st: ["s13", "s14"], goal: "Unlock verb patterns and talk about the past the way locals do." },
  { p: "stars", lv: 3, c: ["cond"], st: ["s7", "s8", "s9"], ex: 3, goal: "Say if, wish and report what people said. Then beat the Level 3 exam." },
  { p: "petra", lv: 4, c: ["disc", "soc", "reg", "idi"], st: ["s10", "s11", "s15"], ex: 4, goal: "Sound like an insider: fillers, manners, accents and proverbs." },
  { p: "petranight", lv: 5, c: ["media", "pro", "story"], st: ["s12", "s16"], ex: 5, goal: "Follow real media, talk at work and tell a story. The final boss." }
];
var MK = { hear: ["Arrive", "ear", "var(--sky, #1fb5c9)"], lesson: ["Lesson", "book", "var(--vio, #7b5cff)"], quiz: ["Quiz", "target", "var(--pink, #ff3d8b)"], story: ["Story", "quote", "#ff8a1f"], talk: ["Street talk", "chat", "#19a35a"], run: ["Word Run", "rocket", "#e0312b"], exam: ["Boss", "trophy", "#d9a441"] };

function storyById(id) { return STORIES.filter(function (s) { return s.id === id; })[0]; }
function chSteps(ci) {
  var ch = CHAPTERS[ci], id = ch.p, P = PL[id], out = [], talk = 0, st = ch.st.slice();
  var add = function (k, key, t, h, sub, done, extra) { out.push(Object.assign({ k: k, key: key, t: t, h: h, sub: sub, done: done, place: id }, extra || {})); };
  add("hear", id + ":hear", "Arrive in " + P.n + ": hear its " + P.words.length + " words", "journey", "Tap the scene. Your guide says each word: " + P.words.slice(0, 3).map(function (w) { return w[1]; }).join(", ") + "…", function () { return stampP(id).w.length >= P.words.length; });
  ch.c.forEach(function (c, i) {
    var C = COURSES[c];
    C.lessons.forEach(function (l, j) { add("lesson", "l:" + l.id, l.title, "l-" + l.id, C.title + " · lesson " + (j + 1) + " of " + C.lessons.length, function () { return !!S.done[l.id] || (c === "abc" && !!S.reads); }, { sec: j === 0 ? C.title : null }); });
    if (BANK[c]) add("quiz", "q:" + c, "Quiz: " + C.title, "q-" + c, "Score 80% or more to pass", function () { return (S.quiz[c] || 0) >= 80 || (c === "abc" && !!S.reads); });
    if (i === 0) { talk = 1; add("talk", id + ":talk", "Street talk: " + P.talk.who, "talk", "Answer like a local in " + P.n, function () { return !!stampP(id).t; }, { sec: "Out in " + P.n }); }
    if (i === 1 || (i === ch.c.length - 1 && st.length)) { while (st.length) { var s = storyById(st.shift()); if (s) add("story", "s:" + s.id, s.title, "s-" + s.id, s.kind + " · read it and tap the words you don't know", function (sid) { return function () { return !!S.stories[sid]; }; }(s.id)); } }
  });
  if (!talk) add("talk", id + ":talk", "Street talk: " + P.talk.who, "talk", "Answer like a local in " + P.n, function () { return !!stampP(id).t; });
  add("run", id + ":run", "Word Run: score 100 in " + P.n, "run", "Run into the right words, jump the wrong ones", function () { return (stampP(id).r || 0) >= 100; });
  if (ch.ex) add("exam", "exam:" + ch.ex, "Boss: the Level " + ch.ex + " exam", "exam-" + ch.ex, "Pass with 80% to finish " + LEVELS[ch.ex - 1].name, function () { return (S.exams[ch.ex] || 0) >= 80; }, { sec: "Boss fight" });
  return out;
}
var MIS_CACHE = null;
function misAll() { if (!MIS_CACHE) MIS_CACHE = CHAPTERS.map(function (c, i) { return chSteps(i); }); return MIS_CACHE; }
function chDone(ci) { return misAll()[ci].every(function (s) { return s.done(); }); }
function chIdx() { for (var i = 0; i < CHAPTERS.length; i++) if (!chDone(i)) return i; return CHAPTERS.length - 1; }
function chOf(place) { for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].p === place) return i; return 0; }
function misCur(ci) { var L = misAll()[ci == null ? chIdx() : ci]; for (var i = 0; i < L.length; i++) if (!L[i].done()) return i; return -1; }
function misCount(ci) { return misAll()[ci].filter(function (s) { return s.done(); }).length; }
function allDone() { return CHAPTERS.every(function (c, i) { return chDone(i); }); }

/* ---------- places now open by chapter, not by XP ---------- */
plOpen = function (id) { return allDone() || PL_ORDER.indexOf(id) <= chIdx(); };
plLatest = function () { return CHAPTERS[chIdx()].p; };
plNext = function () { var i = chIdx(); return i + 1 < CHAPTERS.length ? CHAPTERS[i + 1].p : null; };
var _ruleM = ruleOk;
ruleOk = function (rule, st) { var p = rule.split(" "); if (p[0] === "place") return allDone() || chIdx() >= chOf(p[1]); return _ruleM(rule, st); };
var _ruleTM = ruleText;
ruleText = function (rule) { var p = rule.split(" "); if (p[0] === "place") return "Reach chapter " + (chOf(p[1]) + 1) + ": " + PLACE_NAME[p[1]]; return _ruleTM(rule); };
/* ranking up is still celebrated, but travelling happens when you finish a chapter */
levelUp = function (r) { _lvW(r); };

/* ---------- starting a mission ---------- */
function misGo(s) { if (!s) return; if (s.place && (s.k === "hear" || s.k === "talk" || s.k === "run")) { S.place = s.place; save(); applyPlace(); } S.misOn = s.key; save(); go(s.h); }
function misFind(key) { var A = misAll(); for (var i = 0; i < A.length; i++) for (var j = 0; j < A[i].length; j++) if (A[i][j].key === key) return A[i][j]; return null; }

/* ---------- rewards: every mission +5 coins once, every chapter +100 coins, a stamp and the next place ---------- */
var misBusy = false, misPrevCh = null;
function misCheck(quiet) {
  if (misBusy || !S.onb) return; misBusy = true;
  try {
    S.misDone = S.misDone || {};
    var fresh1 = [], first = !S.misInit;
    misAll().forEach(function (L) { L.forEach(function (s) { if (s.done() && !S.misDone[s.key]) { S.misDone[s.key] = Date.now(); fresh1.push(s); } }); });
    S.chDone = S.chDone || {};
    var newCh = [];
    CHAPTERS.forEach(function (c, i) { if (chDone(i) && !S.chDone[c.p]) { S.chDone[c.p] = Date.now(); newCh.push(i); } });
    if (first) { S.misInit = 1; save(); return; }
    if (fresh1.length) {
      if (fresh1.some(function (x) { return x.key === S.misOn; })) S.misJust = Date.now();
      save(); coins(5 * fresh1.length, "mission");
      if (!quiet) { var s = fresh1[fresh1.length - 1]; misToast(s); }
    }
    if (newCh.length && !quiet) setTimeout(function () { chapterWin(newCh[newCh.length - 1]); }, 900);
  } finally { misBusy = false; }
}
function misToast(s) {
  FX.play("combo");
  var b = $("#misBar"); if (b) { b.classList.remove("win"); void b.offsetWidth; b.classList.add("win"); }
  if (typeof gameCele === "function") gameCele("Mission complete!", "+5 coins", "green"); else toast("Mission complete: " + s.t, "v");
}
function chapterWin(ci) {
  var ch = CHAPTERS[ci], P = PL[ch.p], nx = CHAPTERS[ci + 1];
  coins(100, "chapter"); confetti(150); FX.play("win");
  modal('<div class="chwin"><div class="chwin-a">' + avatarSVG(S.av, "cheer") + '</div><span class="gtitle" style="font-size:2.2rem;margin:6px 0 4px"><b>Chapter ' + (ci + 1) + ' clear!</b><i>Chapter ' + (ci + 1) + ' clear!</i></span><h2>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2>' + chestSVG(true, "chwin-c") +
    '<p>Every lesson, quiz, story and challenge in ' + esc(P.n) + ' is finished. <b>+100 coins</b>' + (S.stamps && S.stamps[ch.p] ? ' and a passport stamp' : '') + '.</p>' +
    (nx ? '<p>Next chapter: <b>' + esc(PL[nx.p].n) + '</b> <span class="ar">' + PL[nx.p].ar + '</span>. ' + esc(nx.goal) + '</p><button class="btn pink big" id="chGo" data-close>' + ic("map") + 'Travel to ' + esc(PL[nx.p].n) + '</button>' :
      '<p><b>You finished the whole journey. Ya nashmi!</b> Keep your streak alive with Daily 10 and the Practice Gym.</p><button class="btn pink" data-close>Yalla!</button>') + '</div>');
  var g = $("#chGo"); if (g) g.onclick = function () { S.place = "auto"; save(); travelShow(nx.p, null, function () { go("home"); route(); }); };
}

/* ---------- home: one chapter, one next mission ---------- */
function misNode(s, i, cur, ci) {
  var dn = s.done(), st = dn ? "dn" : i === cur ? "cur" : "up", m = MK[s.k];
  return (s.sec ? '<li class="msec"><span>' + esc(s.sec) + '</span></li>' : "") +
    '<li class="mnode ' + st + ' mk-' + s.k + '"><button class="mdot" data-mis="' + esc(s.key) + '" style="--mc:' + m[2] + '"' + (st === "up" ? ' aria-disabled="true"' : "") + ' aria-label="' + esc(m[0] + ": " + s.t + (dn ? ", done" : st === "cur" ? ", your next mission" : ", locked")) + '">' + ic(dn ? "check" : st === "up" ? "lock" : m[1]) + '</button>' +
    '<span class="mlab"><small>' + m[0] + '</small><span>' + esc(s.t) + '</span></span></li>';
}
function chStrip(ci) {
  return '<div class="chstrip" role="list" aria-label="Chapters">' + CHAPTERS.map(function (c, i) {
    var dn = chDone(i), st = dn ? "dn" : i === ci ? "cur" : i < ci ? "dn" : "up";
    return '<a role="listitem" class="chs ' + st + '" href="#journey" title="Chapter ' + (i + 1) + ': ' + esc(PL[c.p].n) + '"><span>' + (dn ? ic("check") : i + 1) + '</span><small>' + esc(PL[c.p].n) + '</small></a>';
  }).join("") + '</div>';
}
function sideQuests() {
  var due = dueItems().length, q = [];
  if (!dailyToday()) q.push(['daily', 'target', 'Daily 10', 'Keep your streak']);
  if (due) q.push(['cards', 'cards', due + ' flashcard' + (due > 1 ? 's' : '') + ' due', 'Two-minute review']);
  q.push(['practice', 'gym', 'Practice Gym', 'Drill what you missed']);
  return '<div class="sideq"><h3>' + ic("star") + 'Side quests</h3><div class="sqrow">' + q.map(function (x) { return '<a class="sq" href="#' + x[0] + '">' + ic(x[1]) + '<span><b>' + esc(x[2]) + '</b><small>' + esc(x[3]) + '</small></span></a>'; }).join("") +
    '<span class="sq flame">' + ic("fire") + '<span><b>' + streak() + '-day streak</b><small>' + (S.coins || 0) + ' coins</small></span></span></div></div>';
}
VIEWS.home = function () {
  var ci = S.viewCh != null && S.viewCh <= chIdx() ? S.viewCh : chIdx(), ch = CHAPTERS[ci], P = PL[ch.p], L = misAll()[ci], cur = misCur(ci), n = misCount(ci), lv = LEVELS[ch.lv - 1], mob = window.innerWidth < 560;
  var s = cur >= 0 ? L[cur] : null, m = s ? MK[s.k] : null, fin = allDone() && ci === CHAPTERS.length - 1 && !s;
  var hello = S.name ? "Ahlan " + esc(S.name) + "!" : "Ahlan!";
  var next = s ? '<div class="card mnext" style="--mc:' + m[2] + '"><div class="mn-ic">' + ic(m[1]) + '</div><div class="mn-t"><span class="k">' + (s.k === "exam" ? "Boss fight" : "Next mission") + ' · ' + (cur + 1) + ' of ' + L.length + '</span><h2>' + esc(s.t) + '</h2><p>' + esc(s.sub) + '</p>' +
    '<div class="mn-rw"><span class="pill">' + ic("coin") + '+5 coins</span><span class="pill">' + ic("bolt") + 'XP</span>' + (s.k === "exam" ? '<span class="pill">' + ic("trophy") + 'Unlocks the next level</span>' : '') + '</div></div>' +
    '<button class="btn grn big mn-go" data-mis="' + esc(s.key) + '">' + ic("play") + (n ? "Play" : "Start") + '</button></div>' :
    '<div class="card mnext done"><div class="mn-ic">' + ic("check") + '</div><div class="mn-t"><span class="k">Chapter ' + (ci + 1) + ' complete</span><h2>' + (fin ? "You finished the whole journey!" : esc(P.n) + " is done") + '</h2><p>' + (fin ? "Replay any mission, or keep sharp with the side quests." : "Head to the next chapter.") + '</p></div>' + (!fin && ci < chIdx() ? '<button class="btn pink big" data-viewch="' + chIdx() + '">' + ic("right") + 'Chapter ' + (chIdx() + 1) + '</button>' : "") + '</div>';
  return '<div class="mhome">' +
    '<div class="card mhero"><div class="mh-top"><div class="mh-badge" aria-label="Chapter ' + (ci + 1) + '"><small>Ch</small>' + (ci + 1) + '</div><div class="mh-tt"><span class="mh-hi">' + hello + ' Level ' + lv.n + ': ' + esc(lv.name) + '</span><h1>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h1><p class="mh-goal">' + esc(ch.goal) + '</p></div>' +
    '<div class="mh-prog"><b>' + n + '/' + L.length + '</b><small>missions</small></div></div>' +
    '<div class="bar mh-bar"><i style="width:' + Math.max(3, n / L.length * 100).toFixed(0) + '%"></i></div>' +
    '<div class="mh-scene">' + sceneHTML(ch.p, mob ? 170 : 230, { amb: 1 }) + '</div></div>' +
    next +
    '<div class="card mtrail"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">' + ic("route") + 'Chapter ' + (ci + 1) + ' missions</h2>' + (ci > 0 ? '<button class="btn sm ghost" data-viewch="' + (ci - 1) + '">' + ic("left") + 'Chapter ' + ci + '</button>' : '') + (ci < chIdx() ? '<button class="btn sm ghost" data-viewch="' + (ci + 1) + '">Chapter ' + (ci + 2) + ic("right") + '</button>' : '') + '</div>' +
    '<ol class="mlist">' + L.map(function (x, i) { return misNode(x, i, cur, ci); }).join("") + '</ol>' +
    '<div class="mchest' + (n === L.length ? ' open' : '') + '">' + chestSVG(n === L.length) + '<p class="mrew"><span><b>Chapter chest.</b> Finish every mission: <b>+100 coins</b>, the ' + esc(P.n) + ' passport stamp' + (CHAPTERS[ci + 1] ? ', and travel to <b>' + esc(PL[CHAPTERS[ci + 1].p].n) + '</b>' : '') + (unlocksFor(CHAPTERS[ci + 1] ? CHAPTERS[ci + 1].p : "x").length ? ' with new outfits to unlock' : '') + '.</span></p></div></div>' +
    '<div class="card mjour"><h3>' + ic("map") + 'Your journey across Jordan</h3>' + chStrip(chIdx()) + '</div>' +
    sideQuests() + '</div>';
};
VIEWS.home.after = function () {
  wWatch(MAIN);
  MAIN.onclick = function (e) {
    var v = e.target.closest("[data-viewch]"); if (v) { S.viewCh = +v.getAttribute("data-viewch"); if (S.viewCh === chIdx()) S.viewCh = null; route(); return; }
    var b = e.target.closest("[data-mis]"); if (!b) return;
    if (b.getAttribute("aria-disabled") === "true") { toast("\uD83D\uDD12 Finish the missions before this one first"); FX.play("bad"); return; }
    misGo(misFind(b.getAttribute("data-mis")));
  };
  cleanup = function () { MAIN.onclick = null; };
};

/* ---------- the mission bar: while you are away from home, it keeps the one target in view ---------- */
function misBar() {
  var b = $("#misBar"), hh = (location.hash || "#home").slice(1) || "home", h = hh;
  var ci = chIdx(), cur = misCur(ci), L = misAll()[ci], s = cur >= 0 ? L[cur] : null;
  if (!S.onb || h === "home" || !s || ((h === "run" || h === "talk") && window.innerWidth < 760) || (typeof TR !== "undefined" && TR.on)) { if (b) b.classList.remove("on"); return; }
  if (!b) { b = document.createElement("div"); b.id = "misBar"; b.setAttribute("role", "status"); document.body.appendChild(b); b.onclick = function (e) { var g = e.target.closest("[data-mis]"); if (g) misGo(misFind(g.getAttribute("data-mis"))); if (e.target.closest("[data-mhome]")) go("home"); }; }
  var here = hh === s.h, m = MK[s.k], last = S.misOn ? misFind(S.misOn) : null, justDone = last && last.done() && last.key !== s.key && Date.now() - (S.misJust || 0) < 120000;
  b.style.setProperty("--mc", m[2]);
  b.innerHTML = '<span class="mb-ic">' + ic(justDone ? "check" : m[1]) + '</span><span class="mb-t"><small>' + (justDone ? "Mission complete! Next up" : "Chapter " + (ci + 1) + " · mission " + (cur + 1) + " of " + L.length) + '</small><b>' + esc(s.t) + '</b></span>' +
    (here ? '<span class="mb-on">' + ic("play") + 'You are on it</span>' : '<button class="btn sm grn" data-mis="' + esc(s.key) + '">' + (justDone ? "Next" : "Go") + ic("right") + '</button>') +
    '<button class="ibtn sm" data-mhome aria-label="Back to the mission map">' + ic("home") + '</button>';
  b.classList.add("on");
}
var _saveM = save;
save = function () { _saveM.apply(this, arguments); if (!misBusy) { clearTimeout(save._m); save._m = setTimeout(function () { misCheck(); misBar(); }, 250); } };
var _barM = bar;
bar = function () { _barM.apply(this, arguments); try { misCheck(true); misBar(); } catch (e) { } };

/* ---------- the journey map talks in chapters ---------- */
var _jM = VIEWS.journey, _jMa = VIEWS.journey.after;
VIEWS.journey = function () {
  var h = _jM.apply(this, arguments);
  h = h.replace("Every rank takes you somewhere new.", "Every chapter of your missions takes you somewhere new.").replace(/Pins pop up as you rank up\./, "Pins pop up as you finish chapters.");
  PL_ORDER.forEach(function (id) { var i = chOf(id); h = h.replace(new RegExp('Reach [^<]*?' + (PLACE_RANK[id] * RANK_XP) + ' XP'), "Finish chapter " + i).replace(new RegExp("Stop " + (PL_ORDER.indexOf(id) + 1) + " · rank [0-9]+ \\([^)]*\\)"), "Chapter " + (i + 1) + " · " + misCount(i) + "/" + misAll()[i].length + " missions"); });
  return h;
};
VIEWS.journey.after = _jMa;

/* ---------- one clear menu: Journey, Study, Every day, Practise, You ---------- */
(function () {
  var all = {}; NAV.forEach(function (g) { g[1].forEach(function (n) { all[n[0]] = n; }); });
  all.home = ["home", "Missions", "home"]; all.journey = ["journey", "Jordan map", "map"];
  all.help = all.help || ["help", "Help and how-to", "help"]; all.guide = all.guide || ["guide", "My guide", "face"]; all.report = all.report || ["report", "Weekly report", "chart"];
  var plan = [["Journey", ["home", "journey", "run", "talk"]], ["Study", ["path", "stories", "plan30", "plan365"]], ["Every day", ["daily", "cards", "words", "phrases"]],
    ["Practise", ["practice", "listen", "speak", "ai", "write", "scenes", "media"]], ["You", ["avatar", "badges", "guide", "report", "help", "research", "prefs"]]];
  var used = {}, out = plan.map(function (g) { return [g[0], g[1].filter(function (k) { return all[k]; }).map(function (k) { used[k] = 1; return all[k]; })]; });
  Object.keys(all).forEach(function (k) { if (!used[k] && k !== "session") out[4][1].push(all[k]); });
  NAV.length = 0; out.forEach(function (g) { NAV.push(g); });
})();
