/* GUIDE: your own guide character, the guided tour, first-visit page tips, help on every page, the Help manual,
   Today's session (adaptive daily chain), daily XP goal, streak freezes, weekly race and report,
   "Why? Ask your guide" on wrong answers, the lesson map, and the voice picker.
   Loaded last: it patches the earlier files, then boots the app. */
"use strict";

Object.assign(ICONS, {
  help: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8v.5 M12 17v.01",
  face: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M9 10v.01 M15 10v.01 M8.5 14.5q3.5 3 7 0",
  snow: "M12 2v20 M3.5 7l17 10 M20.5 7l-17 10 M9 4l3 2 3-2 M9 20l3-2 3 2",
  chart: "M4 20V11 M10 20V5 M16 20v-6 M21 20H3",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M6 15V9a4 4 0 0 1 4-4h6 M18 9v6a4 4 0 0 1-4 4H8",
  wand: "M4 20L15 9 M13 7l4 4 M18 2v3 M21 5h-3 M18 8v0 M15 3h0"
});

/* ---------- new state ---------- */
var GUIDE0 = { name: "Nashmi", look: "hatta", skin: 1, outfit: "#19a35a", scarf: "#e0312b", hair: "#2b1d3a", iris: "#7b5cff", acc: "none" };
var _freshGd = fresh;
fresh = function () {
  var o = _freshGd();
  o.guide = Object.assign({}, GUIDE0); o.seen = {}; o.tourAsk = 0; o.voice = "auto"; o.rate = 1;
  o.goal = 50; o.goalHit = {}; o.fz = 0; o.fzDays = {}; o.fzGot = {}; o.sess = null;
  return o;
};
S = fresh();
function gName() { return (S.guide && S.guide.name) || "Nashmi"; }

/* ---------- 1. the guide character (parametric version of the mascot) ---------- */
var SKINS = ["#ffe6cf", "#ffd9b8", "#f1c27d", "#c68642", "#8d5524"];
var LOOKS = [["hatta", "Hatta and agal"], ["shemagh", "Shemagh"], ["hijab", "Hijab"], ["short", "Short hair"], ["long", "Long hair"], ["cap", "Cap"]];
var OUTFITS = ["#19a35a", "#7b5cff", "#ff3d8b", "#1fd1c1", "#ff8a1f", "#2b2d6e", "#e0312b"];
var SCARVES = ["#e0312b", "#2b1d3a", "#ff3d8b", "#7b5cff", "#1fd1c1", "#ffd23f", "#f3ece0"];
var HAIRS = ["#2b1d3a", "#5a3825", "#a0522d", "#e8b04a", "#ff7aa8"];
var IRISES = ["#7b5cff", "#19a35a", "#8b5a2b", "#1f8fff", "#ff3d8b", "#e8a33a"];
var ACCS = [["none", "Nothing"], ["glasses", "Glasses"], ["star", "Star clip"], ["iris", "Black iris flower"], ["phones", "Headphones"]];
var gid = 0;
function guideArt(mood, cls, G) {
  G = Object.assign({}, GUIDE0, G || {});
  mood = mood || "happy"; var k = "g" + (++gid), skin = SKINS[G.skin] || SKINS[1], ink = "#2b1d3a";
  var eye = function (x) {
    return '<g class="blink"><ellipse cx="' + x + '" cy="118" rx="12" ry="15" fill="' + ink + '"/><ellipse cx="' + x + '" cy="122" rx="8" ry="10" fill="url(#ir' + k + ')"/>' +
      '<circle cx="' + (x - 4) + '" cy="112" r="4.5" fill="#fff"/><circle cx="' + (x + 4) + '" cy="126" r="2" fill="#fff"/></g>';
  };
  var eyes = eye(78) + eye(122), brows = "", extra = "", acc = "";
  if (mood === "think") eyes = '<path d="M66 118q12-8 24 0" stroke="' + ink + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + eye(122);
  if (mood === "sad") brows = '<path d="M66 100l20 6 M134 100l-20 6" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
  if (mood === "wow") brows = '<path d="M66 98q12-8 22 0 M112 98q12-8 22 0" stroke="' + ink + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  var mouth = {
    happy: '<path d="M90 140q10 10 20 0" stroke="' + ink + '" stroke-width="4.5" fill="#ff7aa8" stroke-linecap="round"/>',
    wow: '<ellipse cx="100" cy="144" rx="7" ry="9" fill="' + ink + '"/><ellipse cx="100" cy="148" rx="4" ry="3" fill="#ff7aa8"/>',
    think: '<path d="M90 144q5-4 10 0t10 0" stroke="' + ink + '" stroke-width="4" fill="none" stroke-linecap="round"/>',
    sad: '<path d="M90 148q10-9 20 0" stroke="' + ink + '" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M134 128q4 8 0 12q-4-4 0-12z" fill="#7fd6ff" stroke="' + ink + '" stroke-width="2"/>',
    cheer: '<path d="M86 138q14 22 28 0z" fill="' + ink + '" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"/><path d="M93 146q7 6 14 0" fill="#ff7aa8"/>'
  }[mood] || "";
  var up = mood === "cheer" || mood === "wow";
  var arm = function (d, hx, hy) {
    return '<path d="' + d + '" stroke="' + ink + '" stroke-width="16" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="' + G.outfit + '" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      (hx ? '<circle cx="' + hx + '" cy="' + hy + '" r="9" fill="' + skin + '" stroke="' + ink + '" stroke-width="3"/>' : "");
  };
  var arms = up ? arm("M58 178q-22-14-24-40", 34, 134) + arm("M142 178q22-14 24-40", 166, 134) : arm("M60 182q-12 10-8 26") + arm("M140 182q12 10 8 26");
  if (up) extra = '<path d="M24 60l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#ffd23f" stroke="' + ink + '" stroke-width="2.5"/><path d="M176 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#1fd1c1" stroke="' + ink + '" stroke-width="2.5"/>';
  if (mood === "think") extra = '<circle cx="160" cy="60" r="6" fill="#fff" stroke="' + ink + '" stroke-width="2.5"/><circle cx="172" cy="40" r="9" fill="#fff" stroke="' + ink + '" stroke-width="2.5"/>';
  var check = G.scarf === "#f3ece0" ? "#f3ece0" : G.scarf;
  var fillS = (G.look === "hatta" || G.look === "shemagh") ? "url(#ck" + k + ")" : G.scarf;
  var body = '<path d="M52 228q-2-50 48-56q50 6 48 56z" fill="' + G.outfit + '" stroke="' + ink + '" stroke-width="4"/>' +
    '<path d="M84 176l16 18 16-18" fill="none" stroke="' + ink + '" stroke-width="3.5"/><circle cx="92" cy="206" r="3" fill="' + ink + '"/><circle cx="108" cy="206" r="3" fill="' + ink + '"/>';
  var back = "", front = "", face = '<ellipse cx="100" cy="120" rx="54" ry="50" fill="' + skin + '" stroke="' + ink + '" stroke-width="4"/>';
  var fringe = '<path d="M44 122Q38 42 100 40Q162 42 156 122Q152 94 134 86Q120 100 100 90Q80 102 66 86Q48 94 44 122z" fill="' + G.hair + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/>';
  if (G.look === "hatta" || G.look === "shemagh") {
    back = '<path d="M30 120q-2-84 70-90q72 6 70 90q2 34-14 62q-10-40-56-40t-56 40q-16-28-14-62z" fill="' + fillS + '" stroke="' + ink + '" stroke-width="4"/>' +
      '<path d="M164 150q14 22 2 52l-14-6q8-22-2-40z" fill="' + fillS + '" stroke="' + ink + '" stroke-width="4"/>';
    front = '<path d="M48 104q52-30 104 0" fill="' + fillS + '" stroke="' + ink + '" stroke-width="4"/>';
    if (G.look === "hatta") front += '<ellipse cx="100" cy="56" rx="64" ry="14" fill="none" stroke="#1a1326" stroke-width="9"/><ellipse cx="100" cy="68" rx="66" ry="14" fill="none" stroke="#1a1326" stroke-width="9"/><ellipse cx="100" cy="54" rx="60" ry="10" fill="none" stroke="#5a4a6e" stroke-width="2"/>';
    else front = '<path d="M46 110Q100 30 154 110Q100 66 46 110z" fill="' + fillS + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/>';
  } else if (G.look === "hijab") {
    back = '<path d="M30 124q-4-92 70-96q74 4 70 96q2 36-14 62q-12-34-56-36q-44 2-56 36q-16-26-14-62z" fill="' + G.scarf + '" stroke="' + ink + '" stroke-width="4"/>' +
      '<path d="M60 168q40 26 80 0l6 14q-46 30-92 0z" fill="' + G.scarf + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/>';
    front = '<path d="M44 118Q100 18 156 118Q100 70 44 118z" fill="' + G.scarf + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/><path d="M70 74q30-14 60 0" stroke="rgba(255,255,255,.45)" stroke-width="4" fill="none" stroke-linecap="round"/>';
  } else if (G.look === "long") {
    back = '<path d="M38 122Q32 38 100 36Q168 38 162 122L168 198Q148 210 132 198L128 152H72L68 198Q52 210 32 198Z" fill="' + G.hair + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/>';
    front = fringe;
  } else if (G.look === "cap") {
    front = fringe + '<path d="M46 96Q48 40 100 38Q152 40 154 96Q100 80 46 96z" fill="' + G.scarf + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/><path d="M120 92q34-6 56 6q-26 10-58 4z" fill="' + G.scarf + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="40" r="5" fill="' + ink + '"/>';
  } else { front = fringe; }
  if (G.look !== "hatta" && G.look !== "shemagh" && G.look !== "hijab") body += '<path d="M76 178q24 16 48 0" fill="none" stroke="' + G.scarf + '" stroke-width="7" stroke-linecap="round"/>';
  if (G.acc === "glasses") acc = '<circle cx="78" cy="120" r="18" fill="rgba(255,255,255,.18)" stroke="' + ink + '" stroke-width="4"/><circle cx="122" cy="120" r="18" fill="rgba(255,255,255,.18)" stroke="' + ink + '" stroke-width="4"/><path d="M96 118q4-4 8 0" stroke="' + ink + '" stroke-width="4" fill="none"/>';
  if (G.acc === "star") acc = '<path d="M150 84l4 9 9 3-9 3-4 9-4-9-9-3 9-3z" fill="#ffd23f" stroke="' + ink + '" stroke-width="2.5"/>';
  if (G.acc === "iris") acc = '<g transform="translate(150 92)"><path d="M0-14q8 8 3 16h-6q-5-8 3-16z" fill="#3b1458" stroke="' + ink + '" stroke-width="2"/><path d="M-12-4q8 0 9 9l-5 4q-8-4-4-13z" fill="#4c1a70" stroke="' + ink + '" stroke-width="2"/><path d="M12-4q-8 0-9 9l5 4q8-4 4-13z" fill="#4c1a70" stroke="' + ink + '" stroke-width="2"/><circle r="2.5" fill="#ffd23f"/></g>';
  if (G.acc === "phones") acc = '<path d="M44 116Q44 52 100 50Q156 52 156 116" fill="none" stroke="' + ink + '" stroke-width="7"/><rect x="34" y="106" width="16" height="28" rx="7" fill="' + G.outfit + '" stroke="' + ink + '" stroke-width="4"/><rect x="150" y="106" width="16" height="28" rx="7" fill="' + G.outfit + '" stroke="' + ink + '" stroke-width="4"/>';
  return '<svg class="mascot ' + (cls || "") + '" viewBox="0 0 200 230" role="img" aria-label="' + esc(G.name || "Nashmi") + ', your guide, feeling ' + mood + '"><defs>' +
    '<pattern id="ck' + k + '" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#fff"/><rect width="7" height="7" fill="' + check + '"/><rect x="7" y="7" width="7" height="7" fill="' + check + '"/></pattern>' +
    '<radialGradient id="ir' + k + '" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#d8fbff"/><stop offset=".6" stop-color="' + G.iris + '"/><stop offset="1" stop-color="#1a1030"/></radialGradient></defs>' +
    arms + body + back + face + front + brows + eyes +
    '<ellipse cx="66" cy="138" rx="10" ry="6" fill="#ff7aa8" opacity=".55"/><ellipse cx="134" cy="138" rx="10" ry="6" fill="#ff7aa8" opacity=".55"/>' +
    mouth + acc + extra + '</svg>';
}
nashmi = function (mood, cls) { return guideArt(mood, cls, S.guide); };
var artSig = "";
function refreshArt() {
  var sig = JSON.stringify(S.guide); if (sig === artSig) return; artSig = sig;
  var lg = $("#logo"); if (lg) lg.innerHTML = nashmi("happy") + '<span class="t">Nashmi Academy<small>أَكاديمِيِّة نَشْمي</small></span>';
  $("#buddyArt").innerHTML = nashmi("happy");
  $("#buddy").setAttribute("aria-label", gName() + ", your guide: tap for help on this page");
}

/* guide builder page */
var GB = null;
VIEWS.guide = function () {
  GB = Object.assign({}, GUIDE0, S.guide);
  var sw = function (key, list) { return '<div class="gsw">' + list.map(function (c, i) { var v = key === "skin" ? i : c; return '<button class="gs' + (GB[key] === v ? " on" : "") + '" data-gk="' + key + '" data-gv="' + v + '" style="background:' + c + '" aria-label="' + key + ' ' + (i + 1) + '"></button>'; }).join("") + '</div>'; };
  var chips = function (key, list) { return '<div class="chips">' + list.map(function (o) { return '<button class="chipb' + (GB[key] === o[0] ? " on" : "") + '" data-gk="' + key + '" data-gv="' + o[0] + '">' + o[1] + '</button>'; }).join("") + '</div>'; };
  return '<h1>Your guide <span class="ar" style="font-size:1.2rem">دَليلَك</span></h1><p>Design the character who walks you through the academy. Your guide appears in every lesson, celebration and help bubble.</p>' +
    '<div class="gbuild"><div class="card gprev"><div id="gArt">' + guideArt("happy", "", GB) + '</div><p class="ar" id="gHi" style="text-align:center;margin:.2em 0">' + A("أَهْلا! أَنا دَليلَك.") + '</p>' +
    '<div class="row" style="justify-content:center"><button class="btn sm ghost" data-mood="cheer">Cheer</button><button class="btn sm ghost" data-mood="wow">Wow</button><button class="btn sm ghost" data-mood="think">Think</button><button class="btn sm ghost" data-mood="sad">Oops</button></div></div>' +
    '<div class="card"><label for="gName">Name</label><input type="text" id="gName" maxlength="18" value="' + esc(GB.name) + '">' +
    '<p class="mut" style="margin:.3em 0 0">Ideas: نَشْمي Nashmi, سوسَن Sawsan, لَيْلى Layla, زَيْد Zaid, عَبّود Abboud, نور Noor</p>' +
    '<h3>Look</h3>' + chips("look", LOOKS) + '<h3>Skin</h3>' + sw("skin", SKINS) + '<h3>Hoodie</h3>' + sw("outfit", OUTFITS) +
    '<h3>Scarf, hijab or cap</h3>' + sw("scarf", SCARVES) + '<h3>Hair</h3>' + sw("hair", HAIRS) + '<h3>Eyes</h3>' + sw("iris", IRISES) +
    '<h3>Extra</h3>' + chips("acc", ACCS) +
    '<div class="row" style="margin-top:14px"><button class="btn pink" id="gSave">' + ic("check") + 'Save my guide</button><button class="btn ghost" id="gRand">' + ic("wand") + 'Surprise me</button><button class="btn ghost" id="gReset">Reset</button></div></div></div>';
};
VIEWS.guide.after = function () {
  var draw = function (mood) { $("#gArt").innerHTML = guideArt(mood || "happy", mood === "cheer" ? "jump" : "", GB); };
  var mark = function () { $$("[data-gk]").forEach(function (b) { var k = b.getAttribute("data-gk"), v = b.getAttribute("data-gv"); b.classList.toggle("on", String(GB[k]) === v); }); };
  MAIN.onclick = function (e) {
    var b = e.target.closest("[data-gk]");
    if (b) { var k = b.getAttribute("data-gk"), v = b.getAttribute("data-gv"); GB[k] = k === "skin" ? +v : v; mark(); draw(); FX.play("pop"); return; }
    var m = e.target.closest("[data-mood]"); if (m) { draw(m.getAttribute("data-mood")); return; }
    if (e.target.closest("#gRand")) {
      var r = function (a) { return a[Math.floor(Math.random() * a.length)]; };
      GB.look = r(LOOKS)[0]; GB.skin = Math.floor(Math.random() * SKINS.length); GB.outfit = r(OUTFITS); GB.scarf = r(SCARVES); GB.hair = r(HAIRS); GB.iris = r(IRISES); GB.acc = r(ACCS)[0];
      mark(); draw("wow"); FX.play("flip"); return;
    }
    if (e.target.closest("#gReset")) { GB = Object.assign({}, GUIDE0, { name: GB.name }); mark(); draw(); return; }
    if (e.target.closest("#gSave")) {
      GB.name = ($("#gName").value || "").trim().slice(0, 18) || "Nashmi";
      S.guide = Object.assign({}, GB); S.seen.guide = 1; save(); refreshArt(); draw("cheer"); confetti(50); FX.play("badge");
      buddy("cheer", "يَلّا نِتْعَلَّم سَوا!");
      if (TR.after) { var f = TR.after; TR.after = null; setTimeout(f, 900); }
    }
  };
  $("#gName").oninput = function (e) { GB.name = e.target.value.slice(0, 18); };
  cleanup = function () { MAIN.onclick = null; };
};

/* ---------- 2. help for every page ---------- */
var PH = {
  home: { t: "Home", what: "Your daily dashboard: today's session, daily goal, streak, quests and shortcuts.", how: ["Press <b>Start today's session</b>: it chains the right activities for you.", "Fill the goal ring with XP. Change the goal size under the ring.", "Finish all 3 quests for a treasure chest."], why: "One clear next step every day beats choosing from 20 options (that is how habits stick).", tip: false },
  session: { t: "Today's session", what: "A short, adaptive chain of activities picked from your due reviews, new words, next lesson, weak spots, speaking and reading.", how: ["Choose how much time you have.", "Press <b>Start</b>. A bar at the bottom shows your step and a button to the next one.", "Steps tick themselves when you finish them. You can skip any step."], why: "It mixes review, new input and speaking every day: spaced, interleaved and output-heavy practice." },
  path: { t: "Learning path", what: "Five levels from a 30-day reboot to native-like, each made of courses.", how: ["Open a course to see its lesson map.", "Do lessons in order, then the course quiz (80% to pass).", "Pass the level exam to earn the level."], why: "Grammar comes in small chunks right before you need it, then gets practised in the Gym." },
  c: { t: "Course and lesson map", what: "Every lesson of this course as a path. Your guide stands on the next one.", how: ["Tap the glowing node to continue.", "Green nodes are done; you can replay them.", "The chest at the end is the course quiz."], why: "Seeing the whole route keeps you oriented and motivated." },
  l: { t: "Lesson", what: "A short grammar or usage lesson with fully vowelled Arabic, Fuṣḥā and English.", how: ["Tap any Arabic to hear it. Select a word to look it up.", "Answer <b>Check yourself</b>. If you miss it, press <b>Why?</b> for an explanation.", "Press <b>Complete and continue</b> for +20 XP."], why: "Explicit rules plus immediate retrieval make grammar stick faster than reading alone." },
  q: { t: "Quiz", what: "12 questions from this course. Pass with 80%.", how: ["Pick an answer, read the feedback, press Next.", "Wrong? Press <b>Why?</b> and your guide explains."], why: "Testing yourself is one of the strongest ways to remember (the testing effect)." },
  exam: { t: "Level exam", what: "25 timed questions covering the whole level, including listening.", how: ["You have 20 minutes. 80% passes.", "Do it once all the level's lessons are done."], why: "A checkpoint that proves you can use the level, not just recognise it." },
  daily: { t: "Daily 10", what: "Ten new words or phrases every day, then a quick check.", how: ["Read and hear each card, then press <b>Got it</b>.", "Take the 10-question check at the end.", "The words go into your Flashcards automatically."], why: "Ten a day is about 3,600 a year: enough to understand most everyday talk." },
  cards: { t: "Flashcards", what: "Spaced-repetition review of everything you have learned.", how: ["Tap the card to flip it.", "Swipe right = easy, up = hard, left = again (or use the arrow keys).", "Do all due cards every day."], why: "Reviewing just before you forget is the most efficient way to keep words long term." },
  words: { t: "Dictionary", what: "All the dialect words with Fuṣḥā and English, searchable.", how: ["Search in Arabic, transliteration or English.", "Star a word to add it to your flashcards."], why: "Seeing the Fuṣḥā next to the dialect word links what you already know." },
  phrases: { t: "Phrasebook", what: "Ready-made everyday phrases by situation.", how: ["Tap to hear, star to review.", "Say each phrase out loud three times."], why: "Fixed chunks are how native speakers talk fast." },
  practice: { t: "Practice Gym", what: "Drills where you produce Arabic yourself: verbs, sentence frames, building, converting, matching, real situations and photos.", how: ["Pick any drill. Each round is 2–5 minutes.", "Use <b>Say it</b> to answer by voice when you can.", "The Mistakes gym re-tests what you got wrong."], why: "You learn to speak by speaking: production practice builds fluency that reading cannot." },
  gym: { t: "Gym drill", what: "A short production drill.", how: ["Answer by voice (Say it) or typing.", "Read the feedback, then hear the model answer.", "Finish the round for XP."], why: "Retrieving and producing forms under light time pressure builds automatic speech." },
  listen: { t: "Listening lab", what: "Listen-first exercises at your level.", how: ["Listen before you read.", "Replay as often as you need, then answer."], why: "Your ear has to learn dialect sounds before your mouth can copy them." },
  speak: { t: "Speaking lab", what: "Shadowing and answering out loud.", how: ["Press the mic and speak (allow microphone access).", "Compare with the model and try again."], why: "Shadowing trains rhythm and pronunciation; oral answers train recall." },
  ai: { t: "Live talk", what: "Role-play conversations with your guide (Claude's AI).", how: ["Pick a scene and reply by voice or typing.", "Corrections are remembered and drilled later in the Coach."], why: "Real conversation with feedback is the closest thing to living in Amman." },
  write: { t: "Writing lab", what: "Short writing tasks with AI feedback.", how: ["Write in Arabic letters or transliteration.", "Read the corrections and rewrite once."], why: "Writing slows you down enough to notice grammar." },
  stories: { t: "Stories and essays", what: "Graded readings with audio and questions.", how: ["Pick one at your level.", "Listen first, then read, then answer."], why: "Lots of understandable input is the engine of language growth." },
  s: { t: "Story", what: "A graded reading.", how: ["Tap lines to hear them.", "Answer the questions at the end for XP."], why: "Reading with audio links the written and spoken forms." },
  scenes: { t: "Real-life scenes", what: "Dialogues from taxis, shops, homes and offices.", how: ["Play the whole scene, then each line.", "Act it out loud with the roles swapped."], why: "Scenes teach what people actually say in context." },
  media: { t: "Media library", what: "Podcasts, series, songs and channels with real Jordanian speakers.", how: ["Pick one at your level and watch or listen 15 minutes a day.", "Note 3 phrases you hear and add them to your notes."], why: "Only real native media gives you real native sound: use it alongside the app's voice." },
  badges: { t: "Badges", what: "Achievements for lessons, streaks, speaking and more.", how: ["Open to see what each badge needs."], why: "Clear milestones keep long goals feeling close." },
  research: { t: "Why this works", what: "The research behind each method in the app.", how: ["Read when you want to know why the app asks you to do something."], why: "Knowing the reason makes it easier to keep going." },
  prefs: { t: "Preferences", what: "Your name, ق pronunciation, level, display, voice, sound and backups.", how: ["Pick the voice that sounds best on your device under <b>Voice</b>.", "Copy a backup code to move to another device."], why: "" },
  plan30: { t: "30-day plan", what: "A day-by-day reboot plan.", how: ["Do each day's checklist and tick the day off."], why: "A fixed plan removes daily decisions." },
  plan365: { t: "1-year plan", what: "Twelve months, five levels, with monthly milestones.", how: ["Read your current month's focus and media diet."], why: "Long goals need monthly checkpoints." },
  report: { t: "Weekly report", what: "Your last 7 days compared with the 7 before.", how: ["Beat last week's XP.", "Use the Mistakes gym link to fix your weakest words."], why: "Racing your past self is motivating without the pressure of others." },
  guide: { t: "My guide", what: "Design your guide's name and look.", how: ["Pick options, then press Save my guide."], why: "", tip: false },
  help: { t: "Help", what: "How every part of the academy works.", how: ["Use the contents to jump to a section."], why: "", tip: false }
};
function pageKey() {
  var h = (location.hash || "#home").slice(1) || "home", m = h.match(/^(c|l|q|s|exam)-/);
  if (m) return m[1]; if (/^gym-/.test(h)) return "gym"; return PH[h] ? h : "home";
}
function helpBody(p) {
  return '<p>' + p.what + '</p><h3 style="margin-bottom:.2em">How to use it</h3><ol class="hsteps">' + p.how.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ol>' + (p.why ? '<p class="mut"><b>Why:</b> ' + p.why + '</p>' : "");
}
function helpHere() {
  var p = PH[pageKey()] || PH.home;
  FX.play("pop");
  var m = modal('<div class="hero" style="align-items:flex-start"><div class="m" style="width:96px">' + nashmi("wow") + '</div><div style="flex:1"><span class="k">' + esc(gName()) + ' explains</span><h2 style="margin:.1em 0">' + esc(p.t) + '</h2></div></div>' + helpBody(p) +
    '<div class="row"><a class="btn pink" href="#help" data-close>' + ic("help") + 'Full guide</a><button class="btn ghost" id="hTour">' + ic("route") + 'Take the tour</button><button class="btn ghost" data-close>Got it</button></div>');
  $("#hTour").onclick = function () { m.close(); setTimeout(tourStart, 200); };
}
function pageTip() {
  if (!S.onb || TR.on || S.seen.alltips) return;
  var k = pageKey(), p = PH[k]; if (!p || p.tip === false || S.seen[k]) return;
  var pg = $("#main .page"); if (!pg || $(".ptip", pg)) return;
  var d = document.createElement("div"); d.className = "card ptip";
  d.innerHTML = '<div class="pt-art">' + nashmi("happy") + '</div><div style="flex:1"><b>' + esc(gName()) + ':</b> ' + p.what + ' <span class="mut">' + p.how[0] + '</span>' +
    '<div class="row" style="margin-top:6px"><button class="btn sm pink" data-tip="ok">Got it</button><button class="btn sm ghost" data-tip="more">How it works</button><button class="btn sm ghost" data-tip="off">Hide all tips</button></div></div>';
  pg.insertBefore(d, pg.firstChild);
  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-tip]"); if (!b) return;
    var v = b.getAttribute("data-tip"); S.seen[k] = 1; if (v === "off") S.seen.alltips = 1; save();
    d.classList.add("gone"); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, RM ? 0 : 180);
    if (v === "more") helpHere();
  });
}

/* ---------- 3. the tour ---------- */
var TR = { on: false, i: 0, el: null, after: null };
var TOUR = [
  { h: "home", sel: "", t: "Ahlan! I'm your guide", d: "This 1-minute tour shows every part of the academy, so you never miss a step. Use the arrows or the buttons. You can replay it from Help." },
  { h: "home", sel: "#pStreak", t: "Streak, XP and rank", d: "Practise any amount each day to keep the flame alive. Every 7-day streak earns a <b>streak freeze</b> that protects one missed day." },
  { h: "home", sel: "#sessCard", t: "Today's session: your main button", d: "Pick your time and press Start. I chain the right steps for you: due reviews, 10 new words, your next lesson, a drill on your weak spots, speaking, and a story." },
  { h: "home", sel: "#goalCard", t: "Daily goal and weekly race", d: "Fill the ring with XP every day. Below it you race <b>last week's you</b>. The weekly report shows what to fix." },
  { h: "home", sel: ".quests", t: "Daily quests", d: "Three small challenges a day. Finish all three for a treasure chest of bonus XP." },
  { h: "path", sel: ".lvhead", t: "The learning path", d: "Five levels, each with courses. Open a course to see its lesson map; pass the level exam to move up." },
  { h: "daily", sel: "#main .card", t: "Daily 10", d: "Ten new words or phrases every day, with audio. They go straight into your flashcards." },
  { h: "cards", sel: "#fc, #main .card", t: "Flashcards", d: "Spaced repetition: tap to flip, then swipe <b>right</b> (easy), <b>up</b> (hard) or <b>left</b> (again)." },
  { h: "practice", sel: ".gymg, #main .card", t: "The Practice Gym", d: "Where you actually speak: verb dojo, sentence frames, builder, Fuṣḥā→Ammiyah converter, situations, photo talk and a coach that drills your own mistakes." },
  { h: "ai", sel: "#main .card", t: "Live talk", d: "Role-play real situations with me. I correct you gently and remember your mistakes for later drills." },
  { h: "stories", sel: "#main .grid, #main .card", t: "Stories and media", d: "Graded stories with audio, plus a media library of real Jordanian podcasts, series and songs for native sound." },
  { h: "home", sel: "#fxBtn", t: "Sound and music", d: "Switch sound effects, maqam background music and vibration on or off here." },
  { h: "home", sel: "#buddy", t: "Stuck? Tap me", d: "On any page, tap me for help about that page. The full <b>Help</b> manual and <b>My guide</b> designer are in the menu under <b>You</b>." }
];
function tourStart() {
  if (TR.on) return; TR.on = true; TR.i = 0;
  var L = document.createElement("div"); L.id = "tour"; L.innerHTML = '<div class="tspot"></div><div class="tcard card" role="dialog" aria-modal="true" aria-live="polite"></div>';
  document.body.appendChild(L); $("#pop").style.display = "none"; $("#modalRoot").innerHTML = "";
  L.addEventListener("click", function (e) {
    var b = e.target.closest("[data-t]"); if (!b) return; var v = b.getAttribute("data-t");
    if (v === "next") tourGo(1); else if (v === "back") tourGo(-1); else tourEnd(v === "done");
  });
  tourShow();
}
function tourGo(d) { var n = TR.i + d; if (n < 0) return; if (n >= TOUR.length) return tourEnd(true); TR.i = n; FX.play("swipe"); tourShow(); }
function tourEnd(done) {
  TR.on = false; var L = $("#tour"); if (L) L.parentNode.removeChild(L);
  S.seen.tour = 1; save();
  if (done) { confetti(70); FX.play("win"); buddy("cheer", "يَلّا! " + you("إِنْتَ", "إِنْتِ") + " جاهِز" + you("", "ة") + "."); if (!S.sess || S.sess.date !== today()) setTimeout(function () { go("home"); }, 400); }
}
function firstVis(list) {
  var ss = String(list || "").split(","); for (var i = 0; i < ss.length; i++) { var s = ss[i].trim(); if (!s) continue; var el = $(s); if (el && el.getClientRects().length) return el; }
  return null;
}
function tourShow() {
  var st = TOUR[TR.i], h = (location.hash || "#home").slice(1) || "home";
  if (h !== st.h) { location.hash = st.h; setTimeout(tourPlace, RM ? 120 : 420); } else tourPlace();
}
function tourPlace() {
  if (!TR.on) return;
  var st = TOUR[TR.i], el = firstVis(st.sel), L = $("#tour"); TR.el = el;
  var c = $(".tcard", L);
  c.innerHTML = '<div class="hero" style="align-items:flex-start;gap:10px"><div class="tart">' + nashmi(TR.i === 0 ? "wow" : TR.i === TOUR.length - 1 ? "cheer" : "happy") + '</div><div style="flex:1"><span class="k">' + esc(gName()) + ' · ' + (TR.i + 1) + ' of ' + TOUR.length + '</span><h3 style="margin:.1em 0 .3em">' + esc(st.t) + '</h3><p style="margin:0">' + st.d + '</p></div></div>' +
    '<div class="tdots">' + TOUR.map(function (_, i) { return '<i class="' + (i === TR.i ? "on" : i < TR.i ? "dn" : "") + '"></i>'; }).join("") + '</div>' +
    '<div class="row" style="justify-content:space-between"><button class="btn sm ghost" data-t="skip">Skip tour</button><span class="row" style="gap:8px">' + (TR.i ? '<button class="btn sm ghost" data-t="back">' + ic("left") + 'Back</button>' : "") +
    '<button class="btn sm pink" data-t="' + (TR.i === TOUR.length - 1 ? "done" : "next") + '">' + (TR.i === TOUR.length - 1 ? "Finish" : "Next") + ic("right") + '</button></span></div>';
  c.classList.remove("tin"); void c.offsetWidth; c.classList.add("tin");
  if (el) { try { el.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" }); } catch (e) { el.scrollIntoView(); } }
  setTimeout(tourPos, el && !RM ? 380 : 0);
  var nb = $('[data-t="next"], [data-t="done"]', c); if (nb) nb.focus({ preventScroll: true });
}
function tourPos() {
  var L = $("#tour"); if (!L) return; var sp = $(".tspot", L), c = $(".tcard", L), el = TR.el;
  if (!el || !el.getClientRects().length) { L.classList.add("nospot"); c.style.top = ""; c.style.bottom = ""; L.classList.add("mid"); return; }
  L.classList.remove("nospot", "mid");
  var r = el.getBoundingClientRect(), pad = 8, vh = window.innerHeight;
  var top = Math.max(4, r.top - pad), hgt = Math.min(vh - 8, r.height + pad * 2);
  sp.style.transform = "translate(" + Math.max(4, r.left - pad) + "px," + top + "px)"; sp.style.width = Math.min(window.innerWidth - 8, r.width + pad * 2) + "px"; sp.style.height = hgt + "px";
  if (r.top + r.height / 2 > vh / 2) { c.style.top = "12px"; c.style.bottom = "auto"; } else { c.style.top = "auto"; c.style.bottom = "12px"; }
}
window.addEventListener("resize", function () { if (TR.on) tourPos(); });
window.addEventListener("scroll", function () { if (TR.on) tourPos(); }, { passive: true });
document.addEventListener("keydown", function (e) {
  if (!TR.on) return;
  if (e.key === "Escape") { e.stopPropagation(); tourEnd(false); } else if (e.key === "ArrowRight") tourGo(1); else if (e.key === "ArrowLeft") tourGo(-1);
}, true);
function offerTour() {
  if ($("#modalRoot").innerHTML || TR.on) return;
  var m = modal('<div style="text-align:center"><div style="width:140px;margin:0 auto">' + nashmi("wow", "jump") + '</div><h2>Meet your guide!</h2><p>I\'m <b>' + esc(gName()) + '</b>. I can show you every part of the academy in about a minute, so you don\'t miss anything. You can also design how I look first.</p>' +
    '<div class="row" style="justify-content:center"><button class="btn pink" id="oTour">' + ic("route") + 'Take the tour</button><button class="btn vio" id="oGuide">' + ic("face") + 'Design my guide first</button><button class="btn ghost" data-close>Later</button></div></div>');
  $("#oTour").onclick = function () { m.close(); setTimeout(tourStart, 220); };
  $("#oGuide").onclick = function () { m.close(); TR.after = tourStart; go("guide"); };
}

/* ---------- 4. daily goal, streak freeze, weekly race ---------- */
var GOALS = [[20, "Casual"], [50, "Regular"], [100, "Serious"], [150, "Intense"]];
function xpOn(n) { return S.days[dstr(n)] || 0; }
function hasDay(n) { var s = dstr(n); return !!(S.days[s] || (S.fzDays && S.fzDays[s])); }
streak = function () { var n = 0, d = dnum(); if (!hasDay(d)) d--; while (hasDay(d)) { n++; d--; } return n; };
function applyFreeze() {
  var y = dnum() - 1; if (hasDay(y) || !S.fz) return;
  var last = 0; for (var d = y - 1; d > y - 30; d--) if (hasDay(d)) { last = d; break; }
  if (!last) return; var gap = y - last;
  if (gap > S.fz) return;
  for (var x = last + 1; x <= y; x++) S.fzDays[dstr(x)] = 1;
  S.fz -= gap; save();
  setTimeout(function () { toast(gap + " streak freeze" + (gap > 1 ? "s" : "") + " saved your streak!", "v"); FX.play("coin"); }, 1200);
}
function weekXP(off) { var n = dnum() - off * 7, t = 0; for (var i = 0; i < 7; i++) t += xpOn(n - i); return t; }
var _addXPg = addXP;
addXP = function (n, why) {
  var before = xpOn(dnum());
  _addXPg.apply(this, arguments);
  var after = xpOn(dnum()), g = S.goal || 50;
  if (before < g && after >= g && !S.goalHit[today()]) { S.goalHit[today()] = 1; save(); setTimeout(goalBurst, 700); }
  var s = streak();
  if (s >= 7 && s % 7 === 0 && !S.fzGot[today()] && (S.fz || 0) < 2) { S.fzGot[today()] = 1; S.fz = (S.fz || 0) + 1; save(); setTimeout(function () { toast("7-day streak! You earned a streak freeze", "v"); FX.play("badge"); }, 1600); }
};
function goalBurst() {
  FX.play("win"); confetti(80);
  var d = document.createElement("div"); d.className = "gburst";
  d.innerHTML = '<div class="card"><div style="width:90px">' + nashmi("cheer", "jump") + '</div><div><b>Daily goal reached!</b><br><span class="ar">' + esc(you("عاش يا بَطَل!", "عاشَت البَطَلَة!")) + '</span><br><small>' + (S.goal || 50) + ' XP today. ' + (weekXP(0) > weekXP(1) ? "You're ahead of last week." : "Keep going to beat last week.") + '</small></div></div>';
  document.body.appendChild(d); setTimeout(function () { d.classList.add("out"); }, 2800); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 3200);
}
function goalCard() {
  var g = S.goal || 50, x = xpOn(dnum()), p = Math.min(1, x / g), tw = weekXP(0), lw = weekXP(1), mx = Math.max(tw, lw, 1);
  return '<div class="card goalc" id="goalCard"><div class="gc-ring">' + ringSVG(p, p >= 1 ? "var(--grn)" : "var(--yel)", x + "/" + g) + '<small class="k">Daily XP goal</small></div>' +
    '<div class="gc-side"><div class="chips gchips">' + GOALS.map(function (o) { return '<button class="chipb' + (g === o[0] ? " on" : "") + '" data-goal="' + o[0] + '">' + o[1] + ' ' + o[0] + '</button>'; }).join("") + '</div>' +
    '<div class="frz" title="Streak freezes protect your streak if you miss a day">' + ic("snow") + '<b>' + (S.fz || 0) + '/2</b> streak freezes <small class="mut">(earn one every 7 days)</small></div>' +
    '<div class="race"><span class="k">Weekly race</span><div class="rl"><span>This week</span><div class="bar"><i style="width:' + (tw / mx * 100) + '%"></i></div><b>' + tw + '</b></div>' +
    '<div class="rl ghost"><span>Last week</span><div class="bar"><i style="width:' + (lw / mx * 100) + '%"></i></div><b>' + lw + '</b></div>' +
    '<p style="margin:.3em 0 0">' + (tw > lw ? '<b>You\'re winning</b> by ' + (tw - lw) + ' XP. ' : lw ? (lw - tw) + ' XP to beat last week. ' : 'Your first week: set the pace! ') + '<a href="#report">Weekly report</a></p></div></div></div>';
}
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-goal]"); if (!b) return;
  S.goal = +b.getAttribute("data-goal"); if (xpOn(dnum()) >= S.goal) S.goalHit[today()] = 1; save(); FX.play("pop");
  var gc = $("#goalCard"); if (gc) { gc.outerHTML = goalCard(); }
});

/* weekly report */
VIEWS.report = function () {
  var n = dnum(), W = 26, H = 120, mx = 1, i;
  for (i = 0; i < 14; i++) mx = Math.max(mx, xpOn(n - i));
  var bars = "";
  for (i = 0; i < 7; i++) {
    var d = n - 6 + i, a = xpOn(d), b = xpOn(d - 7), x = 14 + i * (W * 2 + 8);
    var dn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(d * 864e5).getUTCDay()];
    bars += '<rect x="' + x + '" y="' + (H - b / mx * H) + '" width="' + W + '" height="' + (b / mx * H) + '" rx="5" fill="var(--dot)" stroke="var(--line)" stroke-width="2"/>' +
      '<rect x="' + (x + W) + '" y="' + (H - a / mx * H) + '" width="' + W + '" height="' + (a / mx * H) + '" rx="5" fill="var(--pink)" stroke="var(--line)" stroke-width="2"/>' +
      '<text x="' + (x + W) + '" y="' + (H + 18) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">' + dn + '</text>';
  }
  var tw = weekXP(0), lw = weekXP(1), act = 0, lact = 0; for (i = 0; i < 7; i++) { if (xpOn(n - i)) act++; if (xpOn(n - 7 - i)) lact++; }
  var since = Date.now() - 7 * 864e5, les = Object.keys(S.done).filter(function (k) { return S.done[k] >= since; }).length;
  var miss = Object.keys(S.miss || {}).filter(function (k) { return ITEM[k]; }).sort(function (a, b) { return S.miss[b] - S.miss[a]; }).slice(0, 6);
  var tips = [];
  if (act < 5) tips.push("Aim for 5+ active days: short daily sessions beat one long one.");
  if (dueItems().length > 20) tips.push("You have " + dueItems().length + " flashcards waiting. Start with <a href=\"#cards\">Flashcards</a> tomorrow.");
  if (miss.length >= 5) tips.push("Your weak words are piling up: run the <a href=\"#gym-miss\">Mistakes gym</a>.");
  if ((S.st.speak || 0) + (S.st.ai || 0) < 5) tips.push("Speak more: try <a href=\"#ai\">Live talk</a> or the <a href=\"#speak\">Speaking lab</a> twice this week.");
  if (!tips.length) tips.push("Great balance this week. Push your daily goal one level up.");
  return '<h1>Weekly report</h1><div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">You vs last-week you</h2><span class="pill">' + (tw >= lw ? "Ahead" : "Behind") + ' by ' + Math.abs(tw - lw) + ' XP</span></div>' +
    '<svg viewBox="0 0 ' + (14 + 7 * (W * 2 + 8)) + ' ' + (H + 26) + '" style="width:100%;max-width:520px;display:block;margin:12px auto" role="img" aria-label="XP per day this week (pink) and last week (grey)">' + bars + '</svg>' +
    '<p class="mut" style="text-align:center;margin:0">Grey: last week. Pink: this week.</p></div>' +
    '<div class="grid"><div class="card stat"><span class="k">XP</span><b>' + tw + '</b><span>last week ' + lw + '</span></div><div class="card stat"><span class="k">Active days</span><b>' + act + '/7</b><span>last week ' + lact + '</span></div><div class="card stat"><span class="k">Lessons done</span><b>' + les + '</b><span>in 7 days</span></div><div class="card stat"><span class="k">Streak</span><b>' + streak() + '</b><span>' + (S.fz || 0) + ' freezes saved</span></div></div>' +
    '<div class="card"><h2 style="margin-top:0">Weakest words</h2>' + (miss.length ? miss.map(function (k) { var it = ITEM[k]; return '<div class="storyl">' + A(it.a) + ' <small>' + esc(it.e) + '</small> <span class="pill" style="font-size:.8rem">missed ×' + S.miss[k] + '</span></div>'; }).join("") + '<p><a class="btn pink" href="#gym-miss">Fix them in the Mistakes gym</a></p>' : '<p class="mut">No repeated mistakes yet.</p>') + '</div>' +
    '<div class="card t-tq"><div class="hero" style="align-items:flex-start"><div class="m" style="width:90px">' + nashmi("think") + '</div><div><span class="k">' + esc(gName()) + '\'s advice for next week</span><ul>' + tips.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></div></div></div>';
};

/* ---------- 5. today's session ---------- */
var GYM_ROT = [["gym-verbs", "Verb dojo: conjugate fast"], ["gym-chunks", "Sentence frames: say them your way"], ["gym-build", "Sentence builder"], ["gym-convert", "Fuṣḥā → Ammiyah converter"], ["gym-where", "Where am I? Real situations"], ["gym-match", "Speed match"]];
function nextStory() {
  var open = STORIES.filter(function (s) { return !S.stories[s.id]; });
  return open.filter(function (s) { return (s.level || 1) <= (S.lvl || 1) + 1; })[0] || open[0] || null;
}
function sessPlan(mins) {
  var steps = [], due = dueItems().length, nl = nextLesson(), miss = Object.keys(S.miss || {}).filter(function (k) { return ITEM[k]; }).length;
  if (due) steps.push({ k: "cards", t: "Review " + Math.min(due, 20) + " due flashcard" + (due > 1 ? "s" : ""), h: "cards", ic: "cards", need: Math.min(due, 20) });
  if (!dailyToday()) steps.push({ k: "daily", t: "Daily 10: new words and phrases", h: "daily", ic: "target" });
  if (nl && mins >= 20) steps.push({ k: "lesson", id: nl, t: "Lesson: " + LESSONS[nl].l.title, h: "l-" + nl, ic: "book" });
  var gp = GYM_ROT[dnum() % GYM_ROT.length];
  steps.push(miss >= 5 ? { k: "gym", t: "Mistakes gym: fix your " + miss + " weak items", h: "gym-miss", ic: "gym" } : { k: "gym", t: gp[1], h: gp[0], ic: "gym" });
  steps.push(dnum() % 2 && CAP.sample ? { k: "speak", t: "Live talk: a 5-turn chat with " + gName(), h: "ai", ic: "chat" } : { k: "speak", t: "Speaking lab: shadow and answer out loud", h: "speak", ic: "mic" });
  if (mins >= 40) { var st = nextStory(); steps.push(st ? { k: "story", id: st.id, t: "Story: " + st.title, h: "s-" + st.id, ic: "book" } : { k: "listen", t: "Listening lab", h: "listen", ic: "ear" }); }
  if (mins <= 10) steps = steps.slice(0, 3);
  return steps;
}
function sessOn() { return S.sess && S.sess.date === today(); }
function stepDone(s) {
  var b = S.sess.base;
  switch (s.k) {
    case "cards": return S.st.reviews - b.rev >= s.need || !dueItems().length;
    case "daily": return dailyToday();
    case "lesson": return !!S.done[s.id];
    case "gym": return S.st.gym > b.gym;
    case "speak": return S.st.speak > b.speak || S.st.ai > b.ai;
    case "story": return !!S.stories[s.id];
    case "listen": return S.st.listen > b.listen;
  }
  return false;
}
function sessStart(mins) {
  S.sess = { date: today(), mins: mins, t0: Date.now(), xp0: xpOn(dnum()), steps: sessPlan(mins), base: { rev: S.st.reviews, gym: S.st.gym, speak: S.st.speak, ai: S.st.ai, listen: S.st.listen }, fin: 0 };
  S.sess.steps.forEach(function (s) { s.done = 0; s.skip = 0; });
  save(); FX.play("level");
  go(S.sess.steps[0].h);
}
function sessCur() { if (!sessOn()) return -1; for (var i = 0; i < S.sess.steps.length; i++) { var s = S.sess.steps[i]; if (!s.done && !s.skip) return i; } return -1; }
var sessBusy = false;
function sessCheck() {
  if (!sessOn() || S.sess.fin || sessBusy) return;
  sessBusy = true; var newly = null;
  S.sess.steps.forEach(function (s) { if (!s.done && !s.skip && stepDone(s)) { s.done = Date.now(); newly = s; } });
  if (newly) { save(); FX.play("combo"); toast("Session step done: " + newly.t, "v"); var b = $("#sessBar"); if (b) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); } }
  if (sessCur() < 0) { S.sess.fin = Date.now(); save(); setTimeout(sessFinish, 900); }
  sessBusy = false;
}
function sessFinish() {
  var s = S.sess, mins = Math.max(1, Math.round((s.fin - s.t0) / 60000)), dn = s.steps.filter(function (x) { return x.done; }).length;
  addXP(20, "session complete");
  var xp = xpOn(dnum()) - s.xp0;
  confetti(130); FX.play("win");
  modal('<div style="text-align:center"><div style="width:150px;margin:0 auto">' + nashmi("cheer", "jump") + '</div><h2>Session complete!</h2><p class="ar big">' + A(you("يِسْلَمو إيدَيْك! شُغُل نَظيف.", "يِسْلَمو إيدَيْكِ! شُغُل نَظيف.")) + '</p>' +
    '<div class="sfin"><div><b>' + dn + '/' + s.steps.length + '</b><small>steps</small></div><div><b>+' + xp + '</b><small>XP today</small></div><div><b>' + mins + '</b><small>minutes</small></div><div class="flame">' + ic("fire") + '<b>' + streak() + '</b><small>day streak</small></div></div>' +
    '<p>Want more? The <a href="#practice" data-close>Practice Gym</a> and <a href="#ai" data-close>Live talk</a> are always open.</p><button class="btn pink" data-close>Yalla, see you tomorrow</button></div>');
  fillTL($("#modalRoot"));
}
function sessHTML(big) {
  if (sessOn() && S.sess.fin) {
    return '<div class="card sess dn" id="sessCard"><div class="hero"><div class="m" style="width:80px">' + nashmi("cheer") + '</div><div style="flex:1"><span class="k">Today\'s session</span><h2 style="margin:.1em 0">Done for today. Mabrook!</h2><p style="margin:0">Extra practice always helps: <a href="#practice">Practice Gym</a> · <a href="#ai">Live talk</a> · <a href="#stories">Stories</a></p></div></div></div>';
  }
  if (sessOn()) {
    var c = sessCur();
    return '<div class="card sess" id="sessCard"><div class="row" style="justify-content:space-between"><h2 style="margin:0">' + ic("play") + ' Today\'s session</h2><span class="k">' + S.sess.steps.filter(function (s) { return s.done || s.skip; }).length + ' / ' + S.sess.steps.length + '</span></div>' +
      '<ol class="steps">' + S.sess.steps.map(function (s, i) { return '<li class="' + (s.done ? "dn" : s.skip ? "sk" : i === c ? "cur" : "") + '"><span class="ck' + (s.done ? " on" : "") + '">' + (s.done ? ic("check") : ic(s.ic)) + '</span><a href="#' + s.h + '">' + esc(s.t) + '</a>' + (s.skip ? ' <small class="mut">skipped</small>' : "") + '</li>'; }).join("") + '</ol>' +
      (c >= 0 ? '<div class="row"><a class="btn pink" href="#' + S.sess.steps[c].h + '">' + ic("play") + 'Continue: step ' + (c + 1) + '</a><button class="btn ghost sm" data-sess="skip">Skip this step</button></div>' : "") + '</div>';
  }
  var m = S.sessMins || 20, pv = sessPlan(m);
  return '<div class="card sess t-pink" id="sessCard"><div class="hero"><div class="m" style="width:' + (big ? 120 : 86) + 'px">' + nashmi("wow") + '</div><div style="flex:1"><span class="k">' + esc(gName()) + ' planned your day</span><h2 style="margin:.1em 0">Today\'s session</h2>' +
    '<div class="chips" role="group" aria-label="How much time do you have?">' + [[10, "10 min"], [20, "20 min"], [40, "40 min"]].map(function (o) { return '<button class="chipb' + (m === o[0] ? " on" : "") + '" data-sm="' + o[0] + '">' + o[1] + '</button>'; }).join("") + '</div></div></div>' +
    '<ol class="steps">' + pv.map(function (s) { return '<li><span class="ck">' + ic(s.ic) + '</span><span>' + esc(s.t) + '</span></li>'; }).join("") + '</ol>' +
    '<button class="btn pink big" data-sess="start">' + ic("play") + 'Start today\'s session</button></div>';
}
VIEWS.session = function () {
  return '<h1>Today\'s session</h1><p>One button a day. ' + esc(gName()) + ' looks at what is due, what you keep missing and where you are on the path, then chains the steps in the order that works best: <b>review → new words → lesson → drill → speak → read</b>.</p>' + sessHTML(true) +
    '<div class="card"><h3 style="margin-top:0">How it adapts</h3><ul><li>Due flashcards always come first, so nothing slips.</li><li>If 5+ items keep tripping you up, the drill becomes the Mistakes gym.</li><li>The drill rotates daily so every skill gets practice.</li><li>Speaking alternates between the Speaking lab and Live talk.</li><li>10 minutes = the 3 most important steps; 40 minutes adds a story.</li></ul></div>';
};
document.addEventListener("click", function (e) {
  if (!e.target.closest) return;
  var m = e.target.closest("[data-sm]");
  if (m) { S.sessMins = +m.getAttribute("data-sm"); save(); var sc = $("#sessCard"); if (sc) { sc.outerHTML = sessHTML(pageKey() === "session"); fillTL(MAIN); } FX.play("pop"); return; }
  var b = e.target.closest("[data-sess]"); if (!b) return;
  var v = b.getAttribute("data-sess");
  if (v === "start") sessStart(S.sessMins || 20);
  if (v === "skip") { var c = sessCur(); if (c >= 0) { S.sess.steps[c].skip = 1; save(); sessCheck(); route(); } }
  if (v === "next") { var c2 = sessCur(); if (c2 >= 0) go(S.sess.steps[c2].h); }
  if (v === "home") go("home");
});
function sessBar() {
  var b = $("#sessBar"), c = sessCur(), h = pageKey();
  if (!sessOn() || S.sess.fin || c < 0 || h === "home" || h === "session" || TR.on) { if (b) b.classList.remove("on"); return; }
  if (!b) { b = document.createElement("div"); b.id = "sessBar"; document.body.appendChild(b); }
  var s = S.sess.steps[c], here = (location.hash || "").slice(1) === s.h;
  b.innerHTML = '<span class="sb-dots">' + S.sess.steps.map(function (x, i) { return '<i class="' + (x.done ? "dn" : x.skip ? "sk" : i === c ? "on" : "") + '"></i>'; }).join("") + '</span>' +
    '<span class="sb-t"><small>Step ' + (c + 1) + ' of ' + S.sess.steps.length + '</small><b>' + esc(s.t) + '</b></span>' +
    (here ? '<button class="btn sm ghost" data-sess="skip">Skip</button>' : '<button class="btn sm pink" data-sess="next">Go' + ic("right") + '</button>') + '<button class="ibtn sm" data-sess="home" aria-label="Session overview">' + ic("home") + '</button>';
  b.classList.add("on");
}

/* home: session card, goal card, guide name */
var _homeG = VIEWS.home;
VIEWS.home = function () {
  var h = _homeG.apply(this, arguments).replace(">Nashmi says<", ">" + esc(gName()) + " says<");
  var add = sessHTML(false) + goalCard(), cut = h.indexOf('<div class="card quests">');
  if (cut < 0) cut = h.indexOf('<div class="grid">');
  return cut > 0 ? h.slice(0, cut) + add + h.slice(cut) : add + h;
};
if (_homeG.after) VIEWS.home.after = _homeG.after;

/* ---------- 6. "Why?" on wrong answers ---------- */
var _ansG = FX.answer;
FX.answer = function (ok) {
  var r = _ansG.apply(this, arguments);
  if (!ok) setTimeout(addWhy, 0);
  return r;
};
function addWhy() {
  var fb = $("#qFb .fb.bad") || $("#taskFb .fb.bad"); if (!fb || $(".whyb", fb.parentNode)) return;
  var box = fb.parentNode, b = document.createElement("div"); b.className = "whyb";
  b.innerHTML = '<button class="btn sm vio">' + ic("bulb") + 'Why? Ask ' + esc(gName()) + '</button><div class="whyout"></div>';
  box.insertBefore(b, fb.nextSibling);
  $("button", b).onclick = function () { explainWrong(b); };
}
async function explainWrong(b) {
  var out = $(".whyout", b), btn = $("button", b), scope = b.closest("#qz, #task") || MAIN;
  var q = (($("h2", scope) || $("h3", scope) || {}).innerText || "").trim();
  var mine = (($(".opt.bad", scope) || {}).innerText || "").replace(/^\d+\s*/, "").trim(), right = (($(".opt.ok", scope) || {}).innerText || "").replace(/^\d+\s*/, "").trim();
  var given = (($(".fb.bad", scope) || {}).innerText || "").trim();
  if (!CAP.sample) { out.innerHTML = '<div class="fb">' + esc(gName()) + '\'s AI explanations need Claude, which isn\'t available on this page. The rule: ' + esc(given) + ' <a href="#help">Help</a></div>'; return; }
  btn.disabled = true; out.innerHTML = '<p class="mut">' + esc(gName()) + ' is thinking…</p>';
  var prompt = "You are " + gName() + ", a warm tutor of Jordanian (Ammani) colloquial Arabic. A learner got a quiz question wrong.\n" +
    "Question: " + q + "\nThey chose: " + mine + "\nCorrect answer: " + right + "\nApp feedback: " + given + "\n" +
    "Reply in plain English (under 90 words) with exactly three lines starting with '- ': 1) why the correct answer is right, 2) why their choice is wrong or when it would be used, 3) one extra natural Jordanian example sentence in Arabic script WITH full harakat, then its English in brackets. Use Jordanian dialect, not Fuṣḥā, unless comparing. No markdown other than the dashes.";
  try {
    var r = await CAP.sample(prompt, { cache: false });
    var lines = String((r && r.text) || "").split(/\n+/).map(function (s) { return s.replace(/^[-•*]\s*/, "").trim(); }).filter(Boolean).slice(0, 4);
    out.innerHTML = '<div class="fb why">' + lines.map(function (l) { return '<p style="margin:.2em 0">' + esc(l).replace(/([؀-ۿ][؀-ۿ\sً-ْ،؟!.]*[؀-ۿً-ْ])/g, '<span class="ar say">$1</span>') + '</p>'; }).join("") + '</div>';
    fillTL(out); S.st.ai++; save();
  } catch (e) { out.innerHTML = '<div class="fb">' + esc(aiErr(e)) + '</div>'; btn.disabled = false; }
}

/* ---------- 7. lesson map in each course ---------- */
var _cG = VIEWS.c;
VIEWS.c = function (c) {
  var h = _cG.apply(this, arguments), C = COURSES[c]; if (!C) return h;
  var cut = h.indexOf('<div class="card"><h2 style="margin-top:0">Lessons</h2>'); if (cut < 0) return h;
  return h.slice(0, cut) + lessonMap(c);
};
if (_cG.after) VIEWS.c.after = _cG.after;
function lessonMap(c) {
  var C = COURSES[c], cur = -1;
  C.lessons.forEach(function (l, i) { if (cur < 0 && !S.done[l.id]) cur = i; });
  var row = function (i, inner) { return '<div class="lrow" style="--x:' + Math.round(Math.sin(i * 1.1) * 68) + 'px">' + inner + '</div>'; };
  var nodes = C.lessons.map(function (l, i) {
    var dn = !!S.done[l.id], st = dn ? "dn" : i === cur ? "cur" : "up";
    return row(i, '<a class="lnode ' + st + '" href="#l-' + l.id + '" style="--c:' + C.color + '" aria-label="Lesson ' + (i + 1) + ': ' + esc(l.title) + (dn ? ", done" : i === cur ? ", up next" : "") + '">' + (dn ? ic("check") : i === cur ? ic("play") : (i + 1)) + '</a>' +
      (i === cur ? '<span class="lguide">' + nashmi("happy") + '</span>' : "") + '<span class="lname">' + esc(l.title) + '</span>');
  });
  if (BANK[c]) { var qd = (S.quiz[c] || 0) >= 80; nodes.push(row(C.lessons.length, '<a class="lnode chestn' + (qd ? " dn" : cur < 0 ? " cur" : "") + '" href="#q-' + c + '" aria-label="Course quiz">' + ic(qd ? "trophy" : "gift") + '</a>' + (cur < 0 && !qd ? '<span class="lguide">' + nashmi("cheer") + '</span>' : "") + '<span class="lname">Course quiz' + (S.quiz[c] ? " · " + S.quiz[c] + "%" : "") + '</span>')); }
  return '<div class="card"><h2 style="margin-top:0">Lesson map</h2><p class="mut" style="margin-top:0">' + courseDone(c) + ' of ' + C.lessons.length + ' done. Tap the glowing node to continue; done lessons stay open for review.</p><div class="lmap">' + nodes.join("") + '</div></div>';
}

/* ---------- 8. voice picker (preferences) + real-speaker links in the lookup popup ---------- */
var VTEST = "أَهْلا وسَهْلا! كيفَك اليوم؟ شو أَخْبارَك؟ يَلّا نِحْكي شْوَيّ عَرَبي.";
function voiceCard() {
  var dev = arVoices().slice().sort(function (a, b) { return rankVoice(b) - rankVoice(a); }), cur = S.voice || "auto";
  var chip = function (v, label, sub) { return '<button class="chipb vchip' + (cur === v ? " on" : "") + '" data-voice="' + esc(v) + '">' + label + (sub ? '<small>' + sub + '</small>' : "") + '</button>'; };
  var m = vMode();
  return '<div class="card" id="voiceCard"><h2 style="margin-top:0">' + ic("speaker") + ' Voice</h2>' +
    '<p>Now speaking: <b>' + esc(m.k === "claude" ? "Claude voice" + (m.v ? " (" + m.v + ")" : "") : m.dev ? m.dev.name + " · " + m.dev.lang : "your browser's default Arabic voice") + '</b></p>' +
    '<div class="chips">' + chip("auto", "Auto (best available)", "Jordanian device voice if you have one") +
    (CAP.tts ? ["buttery", "airy", "glassy", "rounded"].map(function (v) { return chip("claude:" + v, "Claude: " + v, "natural neural voice"); }).join("") : "") +
    dev.map(function (v) { return chip("device:" + v.name, (/JO/i.test(v.lang) ? "★ " : "") + v.name, v.lang + (/natural|online|neural|premium|enhanced/i.test(v.name) ? " · natural" : "")); }).join("") + '</div>' +
    '<div class="row"><button class="btn tq" id="vTest">' + ic("speaker") + 'Test this voice</button><span class="mut">Tip: speed 1.0× sounds most human. Slow speeds make every synthetic voice sound robotic.</span></div>' +
    '<details style="margin-top:10px"><summary><b>Why it may not sound fully Jordanian, and how to fix it</b></summary>' +
    '<p>No speech engine today has a true Jordanian <i>Ammiyah</i> voice: they read Arabic text with a standard (Fuṣḥā-like) accent. The app now helps them sound closer:</p>' +
    '<ul><li>Text is adapted before it is spoken: the dialect ending <span class="ar">ـِة</span> is read as <i>-eh</i>, extra spellings are dropped, and if you chose the Amman city ق, it is spoken as a glottal stop.</li>' +
    '<li><b>Best free upgrade:</b> open the academy in <b>Microsoft Edge</b> (Windows or Mac). It has natural Jordanian voices, <b>Sana</b> and <b>Taim (Arabic, Jordan)</b>; pick them above with the ★.</li>' +
    '<li>Android: install Google "Speech Services" and download the Arabic voice. iPhone/Mac: Settings → Accessibility → Spoken Content → Voices → Arabic → download an Enhanced voice.</li>' +
    '<li><b>For real native sound</b>, use real people: tap any word, then <b>Real speakers</b> (YouGlish video clips) or <b>Forvo</b> (native recordings), and spend 15 minutes a day in the <a href="#media">Media library</a> (Jordanian podcasts, series and songs).</li></ul></details></div>';
}
var _prefsG = VIEWS.prefs, _prefsGA = VIEWS.prefs.after;
VIEWS.prefs = function () {
  var h = _prefsG.apply(this, arguments), cut = h.indexOf('<div class="card"><h2 style="margin-top:0">Your progress</h2>');
  var extra = voiceCard() + '<div class="card"><h2 style="margin-top:0">' + ic("face") + ' Guide and help</h2><div class="row"><a class="btn vio" href="#guide">Design my guide</a><button class="btn ghost" id="pTour">' + ic("route") + 'Replay the tour</button><button class="btn ghost" id="pTips">Show page tips again</button></div></div>';
  return cut > 0 ? h.slice(0, cut) + extra + h.slice(cut) : h + extra;
};
VIEWS.prefs.after = function () {
  _prefsGA.apply(this, arguments);
  $("#pTour").onclick = tourStart;
  $("#pTips").onclick = function () { S.seen = { tour: 1, guide: S.seen.guide }; save(); toast("Page tips are back on", "v"); };
};
document.addEventListener("click", function (e) {
  if (!e.target.closest) return;
  var v = e.target.closest("[data-voice]");
  if (v) { S.voice = v.getAttribute("data-voice"); save(); $$("[data-voice]").forEach(function (x) { x.classList.toggle("on", x === v); }); speak(VTEST); var vc = $("#voiceCard"); setTimeout(function () { if (vc && vc.parentNode) { vc.outerHTML = voiceCard(); } }, 50); return; }
  if (e.target.closest("#vTest")) speak(VTEST);
});
try { if (window.speechSynthesis) speechSynthesis.addEventListener("voiceschanged", function () { var vc = $("#voiceCard"); if (vc) vc.outerHTML = voiceCard(); }); } catch (e) { }
var _lookupG = lookup;
lookup = function (sel) {
  _lookupG.apply(this, arguments);
  var row = $$("#pop .row"), last = row[row.length - 1]; if (!last) return;
  var w = encodeURIComponent(strip(sel).trim());
  last.insertAdjacentHTML("beforeend", '<a class="btn sm ghost" href="https://youglish.com/pronounce/' + w + '/arabic">Real speakers</a><a class="btn sm ghost" href="https://forvo.com/word/' + w + '/#ar">Forvo</a>');
};

/* ---------- 9. help manual ---------- */
var HELP_ORDER = ["session", "path", "c", "l", "daily", "cards", "words", "phrases", "practice", "listen", "speak", "ai", "write", "stories", "scenes", "media", "plan30", "plan365", "report", "badges", "prefs"];
var HELP_LINK = { c: "path", l: "path" };
VIEWS.help = function () {
  return '<h1>Help and how-to <span class="ar" style="font-size:1.2rem">كيف تِسْتَعْمِل الأَكاديمِيِّة</span></h1>' +
    '<div class="card t-yel"><div class="hero" style="align-items:flex-start"><div class="m" style="width:110px">' + nashmi("happy") + '</div><div><span class="k">' + esc(gName()) + ' says</span><p style="margin:.2em 0">This page explains every part of the academy. Short version: <b>press Start today\'s session every day</b>, speak out loud as much as you can, and tap me on any page if you are unsure what to do.</p>' +
    '<div class="row"><button class="btn pink" id="hlTour">' + ic("route") + 'Take the tour</button><a class="btn vio" href="#guide">' + ic("face") + 'Design my guide</a><a class="btn ghost" href="#session">' + ic("play") + 'Today\'s session</a></div></div></div></div>' +
    '<div class="card"><h2 style="margin-top:0">The daily learning loop</h2><div class="loop">' +
    [["cards", "Review", "Due flashcards"], ["target", "Learn", "Daily 10 + a lesson"], ["gym", "Drill", "Practice Gym"], ["mic", "Speak", "Speaking lab or Live talk"], ["book", "Absorb", "Story, listening, media"]].map(function (x, i) { return '<div class="lp"><span class="ic">' + ic(x[0]) + '</span><b>' + (i + 1) + '. ' + x[1] + '</b><small>' + x[2] + '</small></div>'; }).join('<span class="la">' + ic("right") + '</span>') +
    '</div><p class="mut" style="margin-bottom:0">Today\'s session runs this loop for you. Weekly: check your <a href="#report">report</a> and pass one quiz. Monthly: follow the <a href="#plan365">1-year plan</a> milestone.</p></div>' +
    '<div class="card"><h2 style="margin-top:0">Every feature</h2><div class="hgrid">' + HELP_ORDER.map(function (k) { var p = PH[k]; return '<details class="hitem"><summary><b>' + esc(p.t) + '</b></summary>' + helpBody(p) + '<a class="btn sm ghost" href="#' + (HELP_LINK[k] || k) + '">Open ' + esc(p.t) + '</a></details>'; }).join("") + '</div></div>' +
    '<div class="card"><h2 style="margin-top:0">Rewards</h2><ul><li><b>XP</b> for everything; ranks every few hundred XP.</li><li><b>Daily goal</b> ring (20/50/100/150 XP).</li><li><b>Streak</b>: any XP in a day keeps it. A <b>streak freeze</b> (earned every 7 days, max 2) is used automatically if you miss a day.</li><li><b>Combo</b> meter for answers in a row; <b>quests</b> with a chest; <b>badges</b> for milestones; <b>weekly race</b> against last week.</li></ul></div>' +
    '<div class="card"><h2 style="margin-top:0">Shortcuts</h2><ul><li>Tap any <span class="say ar" data-say="عَرَبي">underlined Arabic</span> to hear it; press Enter on it with the keyboard.</li><li>Select Arabic text to look it up (with links to real native speakers).</li><li>Flashcards: arrow keys ← ↑ → rate the card.</li><li>Tour: ← → move, Esc closes. Esc also closes pop-ups.</li></ul></div>' +
    '<div class="card"><h2 style="margin-top:0">Questions</h2>' +
    [["Why does the voice not sound exactly Jordanian?", "Speech engines read Arabic with a standard accent; none has a true Ammiyah voice yet. Choose the best voice in <a href=\"#prefs\">Preferences → Voice</a> (Edge's Sana or Taim, Arabic Jordan, are the closest), and use Real speakers, Forvo and the Media library for genuine native audio."],
     ["Do I need the microphone?", "No, but speaking out loud is the fastest way to fluency. Every speaking task also accepts typing."],
     ["Where is my progress saved?", "In this browser, and in your account when you're signed in. Preferences has a backup code for other devices."],
     ["What is strict mode?", "Quizzes and exams unlock after your Daily 10 each day. Turn it off in Preferences."],
     ["I missed a day!", "If you have a streak freeze it is used automatically. Otherwise just start again today: the streak is a tool, not a judge."]]
      .map(function (q) { return '<details class="hitem"><summary><b>' + q[0] + '</b></summary><p>' + q[1] + '</p></details>'; }).join("") + '</div>';
};
VIEWS.help.after = function () { $("#hlTour").onclick = tourStart; };

/* ---------- nav, bar hook, buddy ---------- */
NAV[0][1].splice(1, 0, ["session", "Today's session", "play"]);
NAV[4][1].unshift(["help", "Help and how-to", "help"], ["guide", "My guide", "face"], ["report", "Weekly report", "chart"]);
var _barG = bar;
bar = function () {
  _barG.apply(this, arguments);
  try { refreshArt(); sessCheck(); sessBar(); pageTip(); } catch (e) { }
  if (S.onb && !S.tourAsk && !TR.on) { S.tourAsk = 1; save(); setTimeout(offerTour, 900); }
};
$("#buddy").onclick = helpHere;

/* ---------- boot ---------- */
load();
S.guide = Object.assign({}, GUIDE0, S.guide || {}); S.seen = S.seen || {};
applyPrefs(); refreshArt(); buddy("happy"); initCaps(); applyFreeze(); route();
