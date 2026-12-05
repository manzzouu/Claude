/* AVATAR: your own full-body chibi (Bitmoji-style), pets that follow you, unlockable outfits and pets, and the Avatar studio.
   Drawing rules (from the paper pop-up and mid-century cartoon style guides): one warm dark-brown ink, thick outline,
   one hard crescent shade per big shape, flat saturated colour, round joins. Everything is original art. */
"use strict";
var AINK = "#3a2418";
var SKIN6 = ["#ffe6cf", "#ffd5b0", "#f1c27d", "#d39a62", "#a8683c", "#7a4a2a"];
var HAIRC = ["#2a1c16", "#5a3825", "#9a5b2e", "#d9a441", "#b8b0a8", "#e05a8a", "#4a6fd9"];
var CLOTH = ["#e0312b", "#19a35a", "#2b4fa8", "#ffd23f", "#ff8a1f", "#7b5cff", "#ff3d8b", "#1fd1c1", "#2b2d3a", "#f4f1ea", "#8a5a3b", "#c9a26b"];
var EYEC = ["#3b2a20", "#2a6f3a", "#2b5fb8", "#7b5cff", "#8b5a2b"];

/* item catalogue: [id, label, unlock rule] ; rule kinds: free | rank n | place id | streak n | badge id | lessons n | stories n | gym n | speak n | exam n | sessions n */
var AV_ITEMS = {
  eyes: [["round", "Big round", "free"], ["happy", "Happy", "free"], ["sparkle", "Sparkle", "free"], ["cool", "Chill", "free"], ["wink", "Wink", "rank 1"]],
  brows: [["soft", "Soft", "free"], ["bold", "Bold", "free"], ["arched", "Arched", "free"]],
  mouth: [["smile", "Smile", "free"], ["grin", "Big grin", "free"], ["open", "Excited", "free"], ["smirk", "Smirk", "free"], ["tongue", "Cheeky", "streak 3"]],
  fh: [["none", "None", "free"], ["stubble", "Stubble", "free"], ["mustache", "Mustache", "free"], ["beard", "Beard", "free"], ["goatee", "Goatee", "free"]],
  hair: [["short", "Short", "free"], ["sidepart", "Side part", "free"], ["spiky", "Spiky", "free"], ["curly", "Curly", "free"], ["long", "Long", "free"], ["bun", "Bun", "free"], ["ponytail", "Ponytail", "free"], ["bald", "Bald", "free"]],
  head: [["none", "Nothing", "free"], ["hatta", "Hatta and agal", "free"], ["shemagh", "White shemagh", "free"], ["hijab", "Hijab", "free"], ["cap", "Cap", "free"], ["beanie", "Beanie", "streak 3"],
    ["roman", "Roman helmet", "place jerash"], ["mask", "Snorkel mask", "place aqaba"], ["bedouin", "Bedouin wrap", "place rum"], ["space", "Space helmet", "place stars"], ["sunhat", "Explorer hat", "place petra"], ["iris", "Black-iris crown", "stories 3"], ["crown", "Golden crown", "rank 8"]],
  top: [["hoodie", "Hoodie", "free"], ["tshirt", "T-shirt", "free"], ["jacket", "Jacket", "free"], ["thobe", "Thobe", "free"], ["abaya", "Abaya", "free"], ["jersey", "Nashama jersey", "streak 7"],
    ["armor", "Roman armour", "place jerash"], ["robe", "Dead Sea robe", "place deadsea"], ["wetsuit", "Wetsuit", "place aqaba"], ["farwa", "Bedouin farwa", "place rum"], ["space", "Star hoodie", "place stars"], ["explorer", "Explorer vest", "place petra"]],
  bottom: [["jeans", "Jeans", "free"], ["shorts", "Shorts", "free"], ["skirt", "Long skirt", "free"], ["sirwal", "Sirwal", "free"]],
  shoes: [["sneakers", "Sneakers", "free"], ["sandals", "Sandals", "free"], ["boots", "Desert boots", "place rum"]],
  acc: [["none", "Nothing", "free"], ["glasses", "Glasses", "free"], ["sunglasses", "Sunglasses", "lessons 3"], ["backpack", "Backpack", "lessons 1"], ["headphones", "Headphones", "speak 5"], ["camera", "Camera", "gym 5"], ["scarf", "Jordan scarf", "sessions 1"], ["medal", "Level medal", "exam 1"]],
  pet: [["none", "No pet", "free"], ["cat", "Amman street cat", "free"], ["hedgehog", "Hedgehog", "streak 3"], ["ibex", "Nubian ibex kid", "place deadsea"], ["turtle", "Sea turtle", "place aqaba"], ["camel", "Camel calf", "place rum"],
    ["fox", "Desert fox", "place stars"], ["finch", "Sinai rosefinch", "place petra"], ["oryx", "Arabian oryx", "badges 6"], ["falcon", "Falcon", "rank 7"], ["horse", "Arabian foal", "streak 30"]]
};
var AV_CAT = [["look", "Face", ["eyes", "brows", "mouth", "fh"]], ["hair", "Hair", ["hair"]], ["head", "Head", ["head"]], ["outfit", "Outfit", ["top", "bottom", "shoes"]], ["acc", "Extras", ["acc"]], ["pet", "Pet", ["pet"]]];
var AV_LABEL = { eyes: "Eyes", brows: "Brows", mouth: "Mouth", fh: "Facial hair", hair: "Hair style", head: "Headwear", top: "Top", bottom: "Bottoms", shoes: "Shoes", acc: "Extra", pet: "Pet" };
var AV0 = { skin: 1, eyes: "round", eyeC: "#3b2a20", brows: "soft", mouth: "smile", fh: "none", hair: "short", hairC: "#2a1c16", head: "none", headC: "#e0312b",
  top: "hoodie", topC: "#19a35a", bottom: "jeans", bottomC: "#2b4fa8", shoes: "sneakers", shoesC: "#f4f1ea", acc: "none", pet: "cat" };

/* ---------- unlock rules ---------- */
var PLACE_RANK = { amman: 0, jerash: 1, deadsea: 2, aqaba: 3, rum: 4, stars: 5, petra: 6, petranight: 8 };
var PLACE_NAME = { amman: "Amman", jerash: "Jerash", deadsea: "the Dead Sea", aqaba: "Aqaba", rum: "Wadi Rum", stars: "Wadi Rum by night", petra: "Petra", petranight: "Petra by Night" };
function ruleOk(rule, st) {
  var p = rule.split(" "), k = p[0], v = p[1];
  st = st || stats();
  switch (k) {
    case "free": return true;
    case "rank": return rankOf(S.xp) >= +v;
    case "place": return rankOf(S.xp) >= PLACE_RANK[v];
    case "streak": return st.streak >= +v || (S.bestStreak || 0) >= +v;
    case "lessons": return st.lessons >= +v;
    case "stories": return st.stories >= +v;
    case "gym": return (S.st.gym || 0) >= +v;
    case "speak": return (st.speak + st.ai) >= +v;
    case "exam": return st.exams >= +v;
    case "badges": return Object.keys(S.badges).length >= +v;
    case "sessions": return Object.keys(S.sessDays || {}).length >= +v;
  }
  return false;
}
function ruleText(rule) {
  var p = rule.split(" "), k = p[0], v = p[1];
  return { free: "Free", rank: "Reach rank " + (+v + 1) + " (" + (RANKS_EN[+v] || "") + ")", place: "Travel to " + PLACE_NAME[v] + " (rank " + (PLACE_RANK[v] + 1) + ")", streak: v + "-day streak", lessons: v + " lesson" + (v > 1 ? "s" : "") + " done",
    stories: v + " stories read", gym: v + " Practice Gym rounds", speak: v + " speaking or Live talk tasks", exam: "Pass a level exam", badges: v + " badges", sessions: "Finish a Today's session" }[k] || rule;
}
function r1a(n) { return Math.round(n * 10) / 10; }
function avOwned(cat, id) { var it = (AV_ITEMS[cat] || []).filter(function (x) { return x[0] === id; })[0]; return !it || it[2] === "free" || !!(S.avGot && S.avGot[cat + ":" + id]); }
var avBusy = false;
function avCheckUnlocks(quiet) {
  if (avBusy || !S.onb) return; avBusy = true;
  var st = stats(), fresh1 = [];
  S.avGot = S.avGot || {};
  S.bestStreak = Math.max(S.bestStreak || 0, st.streak);
  if (S.sess && S.sess.fin) { S.sessDays = S.sessDays || {}; S.sessDays[S.sess.date] = 1; }
  Object.keys(AV_ITEMS).forEach(function (cat) {
    AV_ITEMS[cat].forEach(function (it) { var key = cat + ":" + it[0]; if (it[2] !== "free" && !S.avGot[key] && ruleOk(it[2], st)) { S.avGot[key] = Date.now(); fresh1.push([cat, it]); } });
  });
  avBusy = false;
  if (!fresh1.length) return;
  save();
  if (quiet) return;
  setTimeout(function () { avUnlockPop(fresh1); }, 1400);
}
function avUnlockPop(list) {
  if ($("#modalRoot").innerHTML || $("#travel")) { setTimeout(function () { avUnlockPop(list); }, 2500); return; }
  FX.play("badge"); confetti(60);
  var m = modal('<div style="text-align:center"><span class="k">New for your avatar</span><h2 style="margin:.2em 0">Unlocked!</h2><div class="unl">' + list.slice(0, 6).map(function (x) {
    var cat = x[0], it = x[1], o = {}; o[cat] = it[0];
    return '<div class="unl-i"><div class="unl-a">' + (cat === "pet" ? petSVG(it[0]) : avatarSVG(Object.assign({}, S.av, o), "wave")) + '</div><b>' + esc(it[1]) + '</b><small>' + esc(AV_LABEL[cat]) + '</small></div>';
  }).join("") + '</div><div class="row" style="justify-content:center"><button class="btn pink" id="unlTry">Try it on</button><button class="btn ghost" data-close>Later</button></div></div>');
  $("#unlTry").onclick = function () { var x = list[0]; S.av[x[0]] = x[1][0]; save(); m.close(); go("avatar"); };
}

/* ---------- drawing helpers ---------- */
function ap(d, f, sw, x) { return '<path d="' + d + '" fill="' + f + '" stroke="' + AINK + '" stroke-width="' + (sw == null ? 3 : sw) + '" stroke-linejoin="round" stroke-linecap="round"' + (x || "") + '/>'; }
function limb(d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + AINK + '" stroke-width="' + (w + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
function shadeHex(h, f) {
  h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
  var n = parseInt(h, 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
  var m = function (x) { return Math.max(0, Math.min(255, Math.round(f < 0 ? x * (1 + f) : x + (255 - x) * f))); };
  return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
}
var avId = 0;
var LONG_TOPS = { thobe: 1, abaya: 1, farwa: 1, robe: 1 };
var COVER_HAIR = { hatta: 1, shemagh: 1, hijab: 1, bedouin: 1, roman: 1, space: 0 };

/* pose: stand | run | cheer | wave ; returns an <svg> */
function avatarSVG(A, pose, cls) {
  A = Object.assign({}, AV0, A || {}); pose = pose || "stand";
  var k = "av" + (++avId), skin = SKIN6[A.skin] || SKIN6[1], skS = shadeHex(skin, -0.14);
  var long = !!LONG_TOPS[A.top], tc = A.topC, tS = shadeHex(tc, -0.22), bc = A.bottomC;
  if (A.top === "thobe" && tc === AV0.topC) { tc = "#f4f1ea"; tS = "#d9d2c3"; }
  if (A.top === "abaya" && tc === AV0.topC) { tc = "#2b2d3a"; tS = "#1a1b24"; }
  if (A.top === "jersey") { tc = "#e0312b"; tS = "#b0201c"; }
  if (A.top === "farwa") { tc = "#8a5a3b"; tS = "#6a4128"; }
  if (A.top === "robe") { tc = "#f4f1ea"; tS = "#d9d2c3"; }
  if (A.top === "wetsuit") { tc = "#23262f"; tS = "#15171d"; bc = "#23262f"; }
  if (A.top === "armor") { tc = "#d9a441"; tS = "#b07f22"; }
  if (A.top === "space") { tc = "#2b2d6e"; tS = "#1d1f50"; }
  if (A.top === "explorer") { tc = "#c9a26b"; tS = "#a7834f"; }
  var o = '<svg class="avatar ' + (cls || "") + ' p-' + pose + '" viewBox="' + (/headcrop/.test(cls || "") ? "6 -6 88 88" : "0 0 100 150") + '" role="img" aria-label="Your avatar"><defs>' +
    '<pattern id="ck' + k + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff"/><rect width="4" height="4" fill="' + A.headC + '"/><rect x="4" y="4" width="4" height="4" fill="' + A.headC + '"/></pattern>' +
    '<pattern id="sh' + k + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#f7f4ee"/><path d="M0 4h8M4 0v8" stroke="#d8d2c6" stroke-width="1"/></pattern></defs>';
  /* ground shadow */
  o += '<ellipse cx="50" cy="146" rx="24" ry="3.5" fill="rgba(58,36,24,.18)"/>';
  /* behind: backpack, long hair, hijab/hatta drape, ponytail, bun */
  if (A.acc === "backpack") o += ap("M30 70h40v34q0 6-6 6H36q-6 0-6-6z", "#ff8a1f") + ap("M36 76h28v12H36z", "#ffb15c", 2.5);
  var hairBack = "";
  if (!COVER_HAIR[A.head]) {
    if (A.hair === "long") hairBack = ap("M22 42Q17 10 50 9Q83 10 78 42L82 94Q71 100 64 92L64 62H36L36 92Q29 100 18 94z", A.hairC);
    if (A.hair === "ponytail") hairBack = ap("M70 26Q92 34 88 62Q86 80 76 88Q80 66 70 50z", A.hairC);
    if (A.hair === "bun") hairBack = '<circle cx="50" cy="9" r="11" fill="' + A.hairC + '" stroke="' + AINK + '" stroke-width="3"/>';
  }
  o += hairBack;
  if (A.head === "hijab") o += ap("M19 46Q14 6 50 6Q86 6 81 46Q86 74 74 84Q62 90 50 90Q38 90 26 84Q14 74 19 46z", A.headC);
  if (A.head === "hatta" || A.head === "shemagh") o += ap("M21 44Q15 6 50 7Q85 6 79 44Q85 72 76 98L65 92Q69 72 66 62H34Q31 72 35 92L24 98Q15 72 21 44z", A.head === "hatta" ? "url(#ck" + k + ")" : "url(#sh" + k + ")");
  if (A.head === "bedouin") o += ap("M74 22Q92 30 88 64Q84 80 76 84Q80 60 70 40z", A.headC === AV0.headC ? "#f4f1ea" : A.headC);
  /* legs */
  var legs = function (L, R) {
    var s = "";
    if (long) { s += limb(L, skin, 7) + limb(R, skin, 7); }
    else if (A.bottom === "shorts") { s += limb(L, skin, 8) + limb(R, skin, 8); }
    else if (A.bottom === "skirt") { s += limb(L, skin, 7) + limb(R, skin, 7); }
    else s += limb(L, bc, A.bottom === "sirwal" ? 11 : 9) + limb(R, bc, A.bottom === "sirwal" ? 11 : 9);
    return s;
  };
  var shoe = function (x, y, flip) {
    var c = A.shoes === "boots" ? "#a0673d" : A.shoes === "sandals" ? "#8a5a3b" : A.shoesC;
    var w = flip ? -1 : 1;
    var s = '<path d="M' + (x - 6 * w) + ' ' + (y - 3) + 'q' + (2 * w) + ' -5 ' + (8 * w) + ' -4q' + (6 * w) + ' 2 ' + (7 * w) + ' 6q0 3 -4 3h' + (-9 * w) + 'q-3 0 -2 -5z" fill="' + c + '" stroke="' + AINK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    if (A.shoes === "boots") s += '<rect x="' + (x - 4) + '" y="' + (y - 11) + '" width="8" height="9" rx="2" fill="' + c + '" stroke="' + AINK + '" stroke-width="2.4"/>';
    if (A.shoes === "sneakers") s += '<path d="M' + (x - 5 * w) + ' ' + (y + 1) + 'h' + (12 * w) + '" stroke="' + shadeHex(c === "#f4f1ea" ? "#e0312b" : c, -.3) + '" stroke-width="1.6"/>';
    return s;
  };
  var legPart = "";
  if (pose === "run") {
    legPart = '<g class="fA">' + legs("M44 104Q38 114 33 124", "M56 104Q63 116 69 120") + shoe(33, 128, 0) + shoe(69, 124, 1) + '</g>' +
      '<g class="fB">' + legs("M44 104Q51 116 57 121", "M56 104Q52 114 46 125") + shoe(57, 125, 1) + shoe(46, 129, 0) + '</g>';
  } else if (pose === "cheer") {
    legPart = legs("M44 104L38 126", "M56 104L62 126") + shoe(38, 130, 0) + shoe(62, 130, 1);
  } else legPart = legs("M44 104L43 127", "M56 104L57 127") + shoe(43, 131, 0) + shoe(57, 131, 1);
  o += legPart;
  /* skirt / sirwal shaping */
  if (!long && A.bottom === "skirt") o += ap("M33 100h34l6 22q-23 6-46 0z", bc);
  if (!long && A.bottom === "shorts") o += ap("M33 100h34l2 12h-14l-5-5-5 5H31z", bc);
  if (!long && A.top === "armor") o += [32, 39, 46, 53, 60].map(function (x) { return ap("M" + x + " 100h7v13h-7z", "#c0392b", 2.2); }).join("");
  /* arms by pose */
  var sleeve = A.top === "tshirt" || A.top === "jersey" || A.top === "armor" || A.top === "explorer" ? "short" : "long";
  var arm = function (d, hx, hy, cls2) {
    var m = d.match(/M([\d.]+) ([\d.]+)Q([\d.]+) ([\d.]+)/), s;
    if (sleeve === "short" && m) { var sx = +m[1], sy = +m[2], qx = +m[3], qy = +m[4]; s = limb(d, skin, 7) + limb("M" + sx + " " + sy + "L" + r1a(sx + (qx - sx) * 0.55) + " " + r1a(sy + (qy - sy) * 0.55), tc, 10); }
    else s = limb(d, tc, 9);
    return '<g class="' + (cls2 || "") + '">' + s + '<circle cx="' + hx + '" cy="' + hy + '" r="4.8" fill="' + skin + '" stroke="' + AINK + '" stroke-width="2.6"/></g>';
  };
  var armsBack = "", armsFront = "";
  if (pose === "run") {
    armsBack = '<g class="fA">' + arm("M64 70Q74 78 76 88", 76, 89) + '</g><g class="fB">' + arm("M36 70Q26 78 24 88", 24, 89) + '</g>';
    armsFront = '<g class="fA">' + arm("M36 70Q27 74 31 86", 31, 87) + '</g><g class="fB">' + arm("M64 70Q73 74 69 86", 69, 87) + '</g>';
  } else if (pose === "cheer") { armsFront = arm("M36 70Q22 58 22 42", 22, 40) + arm("M64 70Q78 58 78 42", 78, 40); }
  else if (pose === "wave") { armsFront = arm("M36 70Q29 84 30 96", 30, 97) + arm("M64 70Q80 62 79 46", 79, 44, "waveA"); }
  else armsFront = arm("M36 70Q29 84 30 96", 30, 97) + arm("M64 70Q71 84 70 96", 70, 97);
  o += armsBack;
  /* torso */
  var T = long ? "M34 64Q50 60 66 64L74 128Q50 134 26 128z" : "M34 64Q50 60 66 64L69 104Q50 108 31 104z";
  o += ap(T, tc);
  o += '<path d="' + (long ? "M58 64Q66 66 68 70L74 128Q66 130 60 130Q66 100 58 64z" : "M58 64Q66 66 67 70L69 104Q64 106 60 106Q64 86 58 64z") + '" fill="' + tS + '" opacity=".55"/>';
  var top = A.top;
  if (top === "hoodie") o += '<path d="M38 64Q50 74 62 64" fill="none" stroke="' + AINK + '" stroke-width="2.6"/><path d="M46 70v8M54 70v8" stroke="' + AINK + '" stroke-width="2"/>' + ap("M41 88h18v9H41z", tS, 2.4);
  if (top === "tshirt") o += '<path d="M43 63q7 6 14 0" fill="none" stroke="' + AINK + '" stroke-width="2.4"/>';
  if (top === "jacket") o += ap("M45 63L50 104L55 63", "#f4f1ea", 2.4) + '<path d="M45 63l-4 12 6 4M55 63l4 12-6 4" fill="none" stroke="' + AINK + '" stroke-width="2.4"/>';
  if (top === "jersey") o += '<path d="M31 80h38" stroke="#fff" stroke-width="4"/><text x="50" y="100" text-anchor="middle" font-family="Baloo Bhaijaan 2,sans-serif" font-weight="800" font-size="14" fill="#fff" stroke="' + AINK + '" stroke-width=".8">10</text><path d="M43 63q7 6 14 0" fill="none" stroke="#fff" stroke-width="3"/>';
  if (top === "thobe" || top === "robe") o += '<path d="M46 63v20" stroke="' + AINK + '" stroke-width="2"/><circle cx="46" cy="70" r="1.2" fill="' + AINK + '"/><circle cx="46" cy="76" r="1.2" fill="' + AINK + '"/><path d="M43 63q7 5 14 0" fill="none" stroke="' + AINK + '" stroke-width="2.4"/>' + (top === "robe" ? '<path d="M30 92h40" stroke="#1fd1c1" stroke-width="3"/>' : "");
  if (top === "abaya") o += '<path d="M50 64v66" stroke="#d9a441" stroke-width="2.4"/><path d="M27 126q23 6 46 0" stroke="#d9a441" stroke-width="2.4" fill="none"/>';
  if (top === "farwa") o += ap("M36 63Q50 72 64 63L62 70Q50 78 38 70z", "#f1e3c8", 2.4) + '<path d="M49 70v58" stroke="#f1e3c8" stroke-width="5"/><path d="M27 126q23 6 46 0" stroke="#f1e3c8" stroke-width="4" fill="none"/>';
  if (top === "wetsuit") o += '<path d="M33 72l4 30M67 72l-4 30" stroke="#1f8fff" stroke-width="4"/><path d="M48 64v20" stroke="#888" stroke-width="2"/>';
  if (top === "armor") o += '<path d="M38 74q12 8 24 0M38 86q12 8 24 0" fill="none" stroke="' + AINK + '" stroke-width="2"/><circle cx="50" cy="80" r="3" fill="#e0312b" stroke="' + AINK + '" stroke-width="1.6"/>';
  if (top === "space") o += [[40, 76], [58, 88], [44, 96], [60, 72]].map(function (q) { return '<path d="M' + q[0] + ' ' + (q[1] - 3) + 'l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#ffd23f"/>'; }).join("") + '<path d="M38 64Q50 74 62 64" fill="none" stroke="' + AINK + '" stroke-width="2.6"/>';
  if (top === "explorer") o += ap("M35 66h10v38h-10zM55 66h10v38h-10z", "#6f8f3a", 2.4) + ap("M37 78h6v6h-6zM57 78h6v6h-6z", "#5a7a2e", 1.8);
  /* scarf / medal / camera on torso */
  if (A.acc === "scarf") o += ap("M36 62Q50 72 64 62L62 70Q50 78 38 70z", "#e0312b", 2.4) + ap("M56 68l6 18-6 2-4-16z", "#19a35a", 2.2) + '<path d="M40 66h20" stroke="#fff" stroke-width="1.6"/>';
  if (A.acc === "medal") o += '<path d="M44 63l6 14 6-14" fill="none" stroke="#1f6fd1" stroke-width="3"/><circle cx="50" cy="80" r="5.5" fill="#ffd23f" stroke="' + AINK + '" stroke-width="2.4"/><path d="M50 77l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2-.3z" fill="#fff"/>';
  if (A.acc === "camera") o += '<path d="M38 64L62 92" stroke="' + AINK + '" stroke-width="2"/>' + ap("M54 86h14v10H54z", "#2b2d3a", 2.4) + '<circle cx="61" cy="91" r="3" fill="#7fc8e8" stroke="#fff" stroke-width="1.2"/>';
  o += armsFront;
  /* neck + head */
  o += '<rect x="45" y="58" width="10" height="8" fill="' + skS + '"/>';
  if (A.head !== "hijab" && A.head !== "hatta" && A.head !== "shemagh") o += '<circle cx="24" cy="44" r="5" fill="' + skin + '" stroke="' + AINK + '" stroke-width="2.6"/><circle cx="76" cy="44" r="5" fill="' + skin + '" stroke="' + AINK + '" stroke-width="2.6"/>';
  o += '<ellipse cx="50" cy="40" rx="26" ry="25" fill="' + skin + '" stroke="' + AINK + '" stroke-width="3"/>';
  o += '<path d="M66 22Q78 34 74 52Q70 60 62 63Q72 48 66 22z" fill="' + skS + '" opacity=".5"/>';
  /* facial hair under features */
  if (A.fh === "stubble") o += '<path d="M28 46Q30 64 50 66Q70 64 72 46Q66 58 50 58Q34 58 28 46z" fill="' + A.hairC + '" opacity=".22"/>';
  if (A.fh === "beard") o += ap("M26 42Q26 68 50 70Q74 68 74 42Q70 56 62 56Q56 52 50 53Q44 52 38 56Q30 56 26 42z", A.hairC, 2.6);
  if (A.fh === "goatee") o += ap("M44 57Q50 54 56 57Q56 66 50 67Q44 66 44 57z", A.hairC, 2.2);
  /* eyes */
  var eye = function (x) {
    if (A.eyes === "happy") return '<path d="M' + (x - 6) + ' 45q6-8 12 0" fill="none" stroke="' + AINK + '" stroke-width="3.2" stroke-linecap="round"/>';
    if (A.eyes === "cool") return '<path d="M' + (x - 6) + ' 43h12" stroke="' + AINK + '" stroke-width="3" stroke-linecap="round"/><path d="M' + (x - 5) + ' 43q5 6 10 0" fill="' + A.eyeC + '" stroke="' + AINK + '" stroke-width="2"/>';
    var s = '<g class="blink"><ellipse cx="' + x + '" cy="44" rx="5.6" ry="7" fill="' + AINK + '"/><ellipse cx="' + x + '" cy="46" rx="3.8" ry="4.6" fill="' + A.eyeC + '"/><circle cx="' + (x - 1.8) + '" cy="41.5" r="2.1" fill="#fff"/><circle cx="' + (x + 1.8) + '" cy="48" r="1" fill="#fff"/>';
    if (A.eyes === "sparkle") s += '<path d="M' + (x + 1.5) + ' 40l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z" fill="#fff"/>';
    return s + '</g>';
  };
  o += A.eyes === "wink" ? eye(40) + '<path d="M54 45q6-6 12 0" fill="none" stroke="' + AINK + '" stroke-width="3.2" stroke-linecap="round"/>' : eye(40) + eye(60);
  if (A.acc === "glasses") o += '<circle cx="40" cy="45" r="8.5" fill="rgba(255,255,255,.18)" stroke="' + AINK + '" stroke-width="2.4"/><circle cx="60" cy="45" r="8.5" fill="rgba(255,255,255,.18)" stroke="' + AINK + '" stroke-width="2.4"/><path d="M48.5 44q1.5-2 3 0" stroke="' + AINK + '" stroke-width="2.4" fill="none"/>';
  if (A.acc === "sunglasses") o += ap("M30 40h18l-2 9q-1 3-6 3h-4q-5 0-6-4zM52 40h18l-1 8q-1 4-6 4h-4q-5 0-6-3z", "#1a1b24", 2.4) + '<path d="M48 42h4" stroke="' + AINK + '" stroke-width="2.4"/><path d="M34 42l3 4" stroke="#fff" stroke-width="1.4" opacity=".7"/>';
  /* brows */
  var bw = A.brows === "bold" ? 3.8 : 2.6, by = A.brows === "arched" ? "q6-6 12 0" : "q6-3 12 0";
  if (A.eyes !== "cool") o += '<path d="M34 34' + by + 'M54 34' + by + '" fill="none" stroke="' + (A.head === "space" ? AINK : A.hairC === "#d9a441" || A.hairC === "#b8b0a8" ? shadeHex(A.hairC, -.4) : A.hairC) + '" stroke-width="' + bw + '" stroke-linecap="round"/>';
  /* cheeks + mouth */
  o += '<ellipse cx="32" cy="53" rx="5" ry="3" fill="#ff7aa8" opacity=".45"/><ellipse cx="68" cy="53" rx="5" ry="3" fill="#ff7aa8" opacity=".45"/>';
  if (A.fh === "mustache" || A.fh === "beard") o += ap("M40 54Q45 50 50 53Q55 50 60 54Q55 57 50 55Q45 57 40 54z", A.hairC, 2);
  o += {
    smile: '<path d="M44 57q6 6 12 0" fill="none" stroke="' + AINK + '" stroke-width="2.8" stroke-linecap="round"/>',
    grin: '<path d="M42 56q8 10 16 0z" fill="' + AINK + '" stroke="' + AINK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M45 57h10" stroke="#fff" stroke-width="2"/>',
    open: '<ellipse cx="50" cy="59" rx="5" ry="5.5" fill="' + AINK + '"/><ellipse cx="50" cy="62" rx="3" ry="2" fill="#ff7aa8"/>',
    smirk: '<path d="M45 58q7 3 11-3" fill="none" stroke="' + AINK + '" stroke-width="2.8" stroke-linecap="round"/>',
    tongue: '<path d="M43 56q7 7 14 0z" fill="' + AINK + '"/><path d="M48 59q3 6 6 0z" fill="#ff7aa8" stroke="' + AINK + '" stroke-width="1.6"/>'
  }[A.mouth] || "";
  /* hair front */
  if (!COVER_HAIR[A.head] && A.head !== "space") {
    var hf = {
      short: "M24 40Q21 13 50 12Q79 13 76 40Q72 27 62 25Q56 31 48 27Q40 32 32 27Q26 31 24 40z",
      sidepart: "M24 42Q19 15 46 12Q78 11 77 38Q70 23 55 23Q40 25 30 33Q26 36 24 42z",
      spiky: "M24 42L21 26L30 22L31 11L42 17L50 6L58 17L69 11L70 22L79 26L76 42Q70 28 60 28Q50 34 40 28Q30 30 24 42z",
      long: "M23 46Q19 12 50 11Q81 12 77 46Q74 26 60 24Q52 32 44 26Q34 28 28 38Q25 42 23 46z",
      bun: "M24 40Q21 14 50 13Q79 14 76 40Q72 27 60 26Q50 30 40 26Q28 28 24 40z",
      ponytail: "M24 40Q21 14 50 13Q79 14 76 40Q72 27 60 26Q50 30 40 26Q28 28 24 40z",
      bald: ""
    }[A.hair];
    if (A.hair === "curly") {
      var cs = [[28, 30, 9], [36, 20, 10], [48, 15, 11], [61, 18, 10], [71, 27, 9], [76, 38, 7], [24, 38, 7]];
      o += cs.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="none" stroke="' + AINK + '" stroke-width="6"/>'; }).join("") + cs.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + A.hairC + '"/>'; }).join("");
    } else if (hf) o += ap(hf, A.hairC) + '<path d="M36 18q8-4 14-3" stroke="rgba(255,255,255,.35)" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    if (A.hair === "bald") o += '<path d="M36 22q8-6 16-5" stroke="rgba(255,255,255,.5)" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  /* headwear front */
  var hc = A.headC;
  if (A.head === "hatta" || A.head === "shemagh") {
    o += ap("M24 42Q22 16 50 15Q78 16 76 42Q66 26 50 26Q34 26 24 42z", A.head === "hatta" ? "url(#ck" + k + ")" : "url(#sh" + k + ")");
    o += '<ellipse cx="50" cy="15" rx="26" ry="5.5" fill="none" stroke="#14100d" stroke-width="4.2"/><ellipse cx="50" cy="21" rx="27.5" ry="5.5" fill="none" stroke="#14100d" stroke-width="4.2"/>';
  }
  if (A.head === "hijab") o += ap("M24 46Q22 15 50 14Q78 15 76 46Q72 26 50 24Q28 26 24 46z", hc) + ap("M27 60Q50 78 73 60L75 68Q50 88 25 68z", hc) + '<path d="M34 20q16-8 32 0" stroke="rgba(255,255,255,.35)" stroke-width="2.4" fill="none"/>';
  if (A.head === "bedouin") { var bwc = hc === AV0.headC ? "#f4f1ea" : hc; o += ap("M23 36Q22 10 50 10Q78 10 77 36Q64 26 50 27Q36 26 23 36z", bwc) + '<path d="M26 24q24-10 48 0M25 30q25-8 50 0" stroke="' + shadeHex(bwc, -.25) + '" stroke-width="2.4" fill="none"/>'; }
  if (A.head === "cap") o += ap("M23 33Q24 9 50 9Q76 9 77 33Q50 26 23 33z", hc) + ap("M48 30Q72 24 92 31Q74 39 50 35z", shadeHex(hc, -.18)) + '<circle cx="50" cy="9.5" r="2.5" fill="' + AINK + '"/>';
  if (A.head === "beanie") o += ap("M23 34Q23 5 50 5Q77 5 77 34z", hc) + ap("M21 28h58v8H21z", shadeHex(hc, -.2), 2.6) + '<circle cx="50" cy="4" r="5" fill="#fff" stroke="' + AINK + '" stroke-width="2.4"/>';
  if (A.head === "sunhat") o += '<ellipse cx="50" cy="27" rx="40" ry="8" fill="#c9a26b" stroke="' + AINK + '" stroke-width="3"/>' + ap("M28 27Q30 6 50 6Q70 6 72 27z", "#c9a26b") + '<path d="M29 22q21 5 42 0" stroke="#8a5a3b" stroke-width="4" fill="none"/>';
  if (A.head === "crown") o += ap("M30 22L34 6L42 16L50 2L58 16L66 6L70 22z", "#ffd23f") + '<circle cx="50" cy="15" r="2.5" fill="#e0312b"/><circle cx="38" cy="18" r="2" fill="#1fd1c1"/><circle cx="62" cy="18" r="2" fill="#1fd1c1"/>';
  if (A.head === "roman") o += ap("M22 40Q20 10 50 9Q80 10 78 40L72 40Q70 22 50 22Q30 22 28 40z", "#d9a441") + ap("M24 38l-2 14 8 4 2-16zM76 38l2 14-8 4-2-16z", "#d9a441", 2.4) + ap("M36 8Q50-6 64 8Q56 6 50 10Q44 6 36 8z", "#e0312b");
  if (A.head === "mask") o += '<path d="M24 30h52" stroke="#1f8fff" stroke-width="4"/>' + ap("M34 22h32q4 0 4 4v6q0 4-4 4H34q-4 0-4-4v-6q0-4 4-4z", "rgba(160,220,255,.7)") + ap("M74 20v-14q0-4 4-4h3", "none", 3.4) + '<path d="M74 20v-14q0-4 4-4h3" stroke="#ff8a1f" stroke-width="2" fill="none"/>';
  if (A.head === "iris") o += [26, 36, 50, 64, 74].map(function (x, i) { var y = i === 2 ? 10 : i % 4 === 0 ? 22 : 14; return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0-6q4 4 2 8h-4q-2-4 2-8z" fill="#3b1458" stroke="' + AINK + '" stroke-width="1.4"/><path d="M-5-1q4 0 4 4l-2 2q-4-2-2-6zM5-1q-4 0-4 4l2 2q4-2 2-6z" fill="#5c2390" stroke="' + AINK + '" stroke-width="1.4"/></g>'; }).join("");
  if (A.head === "space") o += '<circle cx="50" cy="40" r="34" fill="rgba(190,230,255,.28)" stroke="' + AINK + '" stroke-width="3"/><path d="M30 22q10-10 22-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>' + ap("M28 70Q50 80 72 70l2 6Q50 88 26 76z", "#f4f1ea", 2.6);
  if (A.acc === "headphones") o += '<path d="M24 40Q24 8 50 8Q76 8 76 40" fill="none" stroke="' + AINK + '" stroke-width="5"/>' + ap("M18 36h9v16h-9z", "#ff3d8b", 2.6) + ap("M73 36h9v16h-9z", "#ff3d8b", 2.6);
  return o + '</svg>';
}

/* ---------- pets ---------- */
function petSVG(id, cls) {
  var I = AINK, o = '<svg class="pet pet-' + id + ' ' + (cls || "") + '" viewBox="0 0 60 50" role="img" aria-label="' + id + '"><ellipse cx="30" cy="47" rx="16" ry="2.5" fill="rgba(58,36,24,.18)"/>';
  var eye = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.4" fill="' + I + '"/><circle cx="' + (x - .7) + '" cy="' + (y - .8) + '" r=".8" fill="#fff"/>'; };
  if (id === "cat") o += '<path class="tail" d="M44 36q12-2 10-16" fill="none" stroke="' + I + '" stroke-width="6" stroke-linecap="round"/><path class="tail" d="M44 36q12-2 10-16" fill="none" stroke="#f0a04b" stroke-width="3" stroke-linecap="round"/>' + ap("M16 44q-2-14 12-16h10q10 2 8 16z", "#f0a04b", 2.6) + ap("M14 26l2-12 7 7q4-2 8 0l7-7 2 12q2 12-13 12t-13-12z", "#f0a04b", 2.6) + '<path d="M22 16l-1 4M37 16l1 4M18 30h-6M42 30h6" stroke="' + I + '" stroke-width="1.4"/>' + eye(24, 27) + eye(34, 27) + '<path d="M28 31l1 1 1-1" stroke="' + I + '" stroke-width="1.4" fill="#ff7aa8"/><path d="M26 44v-4M36 44v-4" stroke="' + I + '" stroke-width="2"/>';
  if (id === "hedgehog") o += ap("M8 42Q6 22 26 18Q44 16 50 30L52 42z", "#8a5a3b", 2.6) + [[14, 24], [20, 18], [28, 15], [36, 16], [43, 21], [12, 32]].map(function (q) { return '<path d="M' + q[0] + ' ' + q[1] + 'l-3-6 6 2z" fill="#6a4128" stroke="' + I + '" stroke-width="1.6"/>'; }).join("") + ap("M40 30q12 2 14 10q-6 4-14 2z", "#f1d2b0", 2.4) + eye(46, 34) + '<circle cx="54" cy="39" r="2" fill="' + I + '"/>';
  if (id === "ibex") o += ap("M14 42V30q0-8 10-8h12q8 0 8 8v12", "#c9a26b", 2.6) + '<path d="M18 42v4M24 42v4M36 42v4M42 42v4" stroke="' + I + '" stroke-width="3"/>' + ap("M38 24q-2-12 8-12h4q6 2 4 10l-4 6z", "#c9a26b", 2.6) + '<path d="M44 12Q40 0 30 2M50 12Q50 0 42 0" fill="none" stroke="' + I + '" stroke-width="3.4" stroke-linecap="round"/><path d="M44 12Q40 0 30 2M50 12Q50 0 42 0" fill="none" stroke="#a0673d" stroke-width="1.6" stroke-linecap="round"/>' + eye(48, 18) + '<path d="M52 26q2 4 0 6" stroke="' + I + '" stroke-width="2" fill="#a0673d"/>';
  if (id === "turtle") o += ap("M8 36q4-4 8-2M44 34q6-4 8 0M12 42l-4 4M44 42l6 4", "#6bbf5f", 2.4) + ap("M10 38Q12 18 30 18Q48 18 50 38z", "#3a9a5a", 2.6) + '<path d="M20 30l10-8 10 8-4 8h-12z" fill="#2c7a46" stroke="' + I + '" stroke-width="1.8"/>' + ap("M48 30q10-4 10 4t-8 4z", "#8fd07f", 2.4) + eye(53, 32);
  if (id === "camel") o += ap("M10 30q0-10 8-10t8 6q4-12 10-6t2 12v6H12z", "#d9a96a", 2.6) + '<path d="M14 38v8M20 38v8M32 38v8M38 38v8" stroke="' + I + '" stroke-width="3.4" stroke-linecap="round"/><path d="M14 38v8M20 38v8M32 38v8M38 38v8" stroke="#d9a96a" stroke-width="1.6" stroke-linecap="round"/>' + ap("M38 32q4-14 8-20q8-2 10 4q-2 4-8 4l-4 14z", "#d9a96a", 2.6) + eye(50, 15) + '<path d="M22 26h14" stroke="#e0312b" stroke-width="3"/>';
  if (id === "fox") o += '<path d="M10 34q-8-4-6-14q8 2 12 12" fill="#e8742c" stroke="' + I + '" stroke-width="2.4"/><path d="M4 20q2 4 5 6" stroke="#fff" stroke-width="2.4"/>' + ap("M14 42q0-12 14-12h6q10 0 10 12z", "#e8742c", 2.6) + ap("M30 30l-2-18 8 8h8l8-8-2 18q-2 10-10 10t-10-10z", "#e8742c", 2.6) + ap("M34 34q6 8 12 0q-2 6-6 6t-6-6z", "#fff", 2) + eye(36, 27) + eye(44, 27) + '<circle cx="40" cy="34" r="1.6" fill="' + I + '"/>';
  if (id === "finch") o += '<g class="flap">' + ap("M22 26q-8-12-18-10q6 10 18 14z", "#e86a8e", 2.4) + '</g>' + ap("M16 30q0-12 16-12q12 0 12 12q0 10-14 10t-14-10z", "#ef7fa0", 2.6) + ap("M42 26l8 2-8 3z", "#d9a441", 2) + eye(38, 25) + '<path d="M22 40l-2 6M30 40l1 6" stroke="' + I + '" stroke-width="2"/>' + ap("M12 30l-8 4 8 2z", "#c0506e", 2);
  if (id === "oryx") o += ap("M12 30q0-6 8-6h18q6 0 6 6v8H12z", "#f4f1ea", 2.6) + '<path d="M16 38v8M22 38v8M34 38v8M40 38v8" stroke="' + I + '" stroke-width="3"/>' + ap("M40 26q0-10 8-10q6 0 6 8l-4 8z", "#f4f1ea", 2.6) + '<path d="M46 16L40 0M50 16L48 0" stroke="' + I + '" stroke-width="2.6" stroke-linecap="round"/><path d="M44 22q4 6 10 4" stroke="' + I + '" stroke-width="2.4" fill="none"/>' + eye(48, 21) + '<path d="M16 30h24" stroke="#8a5a3b" stroke-width="2"/>';
  if (id === "falcon") o += '<g class="flap">' + ap("M20 24Q4 14 2 26q10 4 18 4z", "#8a6a4a", 2.4) + '</g>' + ap("M18 32Q18 14 32 14q12 0 12 12q0 14-14 16z", "#a07e5a", 2.6) + ap("M24 30q6 8 14 2", "#f1e3c8", 2) + ap("M42 20l8 3-6 4z", "#d9a441", 2) + eye(38, 20) + '<path d="M26 42l-2 6M32 42l2 6" stroke="#d9a441" stroke-width="2.4"/>';
  if (id === "horse") o += ap("M10 30q0-8 10-8h16q8 0 8 8v6H10z", "#a0673d", 2.6) + '<path d="M14 36v10M20 36v10M34 36v10M40 36v10" stroke="' + I + '" stroke-width="3.4" stroke-linecap="round"/><path d="M14 36v10M20 36v10M34 36v10M40 36v10" stroke="#a0673d" stroke-width="1.6" stroke-linecap="round"/>' + ap("M38 26q0-14 10-16q8 0 8 8l-6 6-4 6z", "#a0673d", 2.6) + '<path d="M40 12q-6 6-4 14" stroke="#3a2418" stroke-width="4" fill="none"/><path d="M8 30q-6 4-4 12" stroke="#3a2418" stroke-width="4" fill="none" stroke-linecap="round"/>' + eye(49, 16);
  return o + '</svg>';
}

/* ---------- studio ---------- */
var AVS = { tab: "look", sel: null, pose: "wave" };
function avPreview() { return '<div class="avp-stage">' + avatarSVG(AVS.sel, AVS.pose, "avp") + (AVS.sel.pet !== "none" ? '<div class="avp-pet">' + petSVG(AVS.sel.pet) + '</div>' : "") + '</div>'; }
function avItem(cat, it) {
  var own = avOwned(cat, it[0]), on = AVS.sel[cat] === it[0], o = {}; o[cat] = it[0];
  var art = cat === "pet" ? (it[0] === "none" ? '<svg viewBox="0 0 60 50"><path d="M20 15l20 20M40 15L20 35" stroke="#c9b9e2" stroke-width="4" stroke-linecap="round"/></svg>' : petSVG(it[0])) : avatarSVG(Object.assign({}, AVS.sel, o), "stand", cat === "top" || cat === "bottom" || cat === "shoes" ? "" : "headcrop");
  return '<button class="avi' + (on ? " on" : "") + (own ? "" : " lock") + '" data-av="' + cat + '" data-v="' + it[0] + '" title="' + esc(own ? it[1] : it[1] + ": " + ruleText(it[2])) + '">' + art + '<span>' + esc(it[1]) + '</span>' + (own ? "" : '<em>' + ic("lock") + esc(ruleText(it[2])) + '</em>') + '</button>';
}
function avSwatches(key, list, label) {
  return '<div class="avsw"><span class="k">' + label + '</span>' + list.map(function (c, i) { var v = key === "skin" ? i : c; return '<button class="gs' + (AVS.sel[key] === v ? " on" : "") + '" data-avc="' + key + '" data-v="' + v + '" style="background:' + c + '" aria-label="' + label + ' ' + (i + 1) + '"></button>'; }).join("") + '</div>';
}
function avPanel() {
  var cat = AV_CAT.filter(function (c) { return c[0] === AVS.tab; })[0], h = "";
  if (AVS.tab === "look") h += avSwatches("skin", SKIN6, "Skin") + avSwatches("eyeC", EYEC, "Eye colour");
  if (AVS.tab === "hair") h += avSwatches("hairC", HAIRC, "Hair colour");
  if (AVS.tab === "head") h += avSwatches("headC", CLOTH, "Colour");
  cat[2].forEach(function (key) {
    if (key === "top") h += avSwatches("topC", CLOTH, "Top colour");
    if (key === "bottom") h += avSwatches("bottomC", CLOTH, "Bottoms colour");
    if (key === "shoes") h += avSwatches("shoesC", CLOTH, "Shoe colour");
    h += '<h3>' + AV_LABEL[key] + '</h3><div class="avgrid">' + AV_ITEMS[key].map(function (it) { return avItem(key, it); }).join("") + '</div>';
  });
  return h;
}
VIEWS.avatar = function () {
  AVS.sel = Object.assign({}, AV0, S.av);
  var got = 0, all = 0; Object.keys(AV_ITEMS).forEach(function (c) { AV_ITEMS[c].forEach(function (it) { all++; if (avOwned(c, it[0])) got++; }); });
  return '<h1>My avatar <span class="ar" style="font-size:1.2rem">شَخْصِيّْتي</span></h1><p>Make yourself! Your avatar travels the Jordan Journey with your pet and runs through every scene. <b>' + got + ' of ' + all + '</b> items unlocked: travel further, keep your streak and finish lessons to unlock outfits and pets.</p>' +
    '<div class="avb"><div class="card avprev"><div id="avArt">' + avPreview() + '</div><div class="chips" style="justify-content:center">' + [["wave", "Wave"], ["run", "Run"], ["cheer", "Cheer"], ["stand", "Stand"]].map(function (p) { return '<button class="chipb' + (AVS.pose === p[0] ? " on" : "") + '" data-pose="' + p[0] + '">' + p[1] + '</button>'; }).join("") + '</div>' +
    '<div class="row" style="justify-content:center;margin-top:10px"><button class="btn pink" id="avSave">' + ic("check") + 'Save</button><button class="btn ghost" id="avRand">' + ic("wand") + 'Shuffle</button></div></div>' +
    '<div class="card"><div class="avtabs" role="tablist">' + AV_CAT.map(function (c) { return '<button role="tab" class="avtab' + (AVS.tab === c[0] ? " on" : "") + '" data-tab="' + c[0] + '">' + c[1] + '</button>'; }).join("") + '</div><div id="avPanel">' + avPanel() + '</div></div></div>';
};
VIEWS.avatar.after = function () {
  var redraw = function () { $("#avArt").innerHTML = avPreview(); };
  var panel = function () { $("#avPanel").innerHTML = avPanel(); };
  MAIN.onclick = function (e) {
    var t = e.target.closest("[data-tab]"); if (t) { AVS.tab = t.getAttribute("data-tab"); $$(".avtab").forEach(function (x) { x.classList.toggle("on", x === t); }); panel(); FX.play("tap"); return; }
    var b = e.target.closest("[data-av]");
    if (b) {
      var cat = b.getAttribute("data-av"), v = b.getAttribute("data-v");
      if (!avOwned(cat, v)) { var it = AV_ITEMS[cat].filter(function (x) { return x[0] === v; })[0]; toast("Locked: " + ruleText(it[2])); FX.play("bad"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
      AVS.sel[cat] = v; if (cat === "head" && v === "hijab" && AVS.sel.headC === AV0.headC) AVS.sel.headC = "#7b5cff";
      redraw(); panel(); FX.play("pop"); return;
    }
    var c = e.target.closest("[data-avc]"); if (c) { var k = c.getAttribute("data-avc"), v2 = c.getAttribute("data-v"); AVS.sel[k] = k === "skin" ? +v2 : v2; redraw(); panel(); FX.play("tap"); return; }
    var p = e.target.closest("[data-pose]"); if (p) { AVS.pose = p.getAttribute("data-pose"); $$("[data-pose]").forEach(function (x) { x.classList.toggle("on", x === p); }); redraw(); return; }
    if (e.target.closest("#avRand")) {
      var r = function (a) { return a[Math.floor(Math.random() * a.length)]; };
      Object.keys(AV_ITEMS).forEach(function (cat2) { var own = AV_ITEMS[cat2].filter(function (it) { return avOwned(cat2, it[0]); }); AVS.sel[cat2] = r(own)[0]; });
      AVS.sel.skin = Math.floor(Math.random() * SKIN6.length); AVS.sel.hairC = r(HAIRC); AVS.sel.topC = r(CLOTH); AVS.sel.bottomC = r(CLOTH); AVS.sel.headC = r(CLOTH); AVS.sel.eyeC = r(EYEC);
      redraw(); panel(); FX.play("flip"); return;
    }
    if (e.target.closest("#avSave")) { S.av = Object.assign({}, AVS.sel); save(); confetti(50); FX.play("badge"); toast("Avatar saved", "v"); AVS.pose = "cheer"; redraw(); if (window.worldRefresh) worldRefresh(); }
  };
  cleanup = function () { MAIN.onclick = null; };
};
