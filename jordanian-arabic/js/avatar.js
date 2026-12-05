/* AVATAR: the item catalogue, unlock rules, coins and the Avatar studio. The character itself (a rigged 3/4-view chibi)
   and the pets are drawn in art.js. Everything is original art. */
"use strict";

/* item catalogue: [id, label, unlock rule] ; rule kinds: free | rank n | place id | streak n | badge id | lessons n | stories n | gym n | speak n | exam n | sessions n */
var AV_ITEMS = {
  eyes: [["round", "Big round", "free"], ["happy", "Happy", "free"], ["sparkle", "Sparkle", "free"], ["cool", "Chill", "free"], ["wink", "Wink", "rank 1"]],
  brows: [["soft", "Soft", "free"], ["bold", "Bold", "free"], ["arched", "Arched", "free"]],
  mouth: [["smile", "Smile", "free"], ["grin", "Big grin", "free"], ["open", "Excited", "free"], ["smirk", "Smirk", "free"], ["tongue", "Cheeky", "streak 3"]],
  fh: [["none", "None", "free"], ["stubble", "Stubble", "free"], ["mustache", "Mustache", "free"], ["beard", "Beard", "free"], ["goatee", "Goatee", "free"]],
  hair: [["short", "Short", "free"], ["sidepart", "Side part", "free"], ["spiky", "Spiky", "free"], ["curly", "Curly", "free"], ["long", "Long", "free"], ["bun", "Bun", "free"], ["ponytail", "Ponytail", "free"], ["bald", "Bald", "free"]],
  head: [["none", "Nothing", "free"], ["hatta", "Hatta and agal", "free"], ["shemagh", "White shemagh", "free"], ["hijab", "Hijab", "free"], ["cap", "Cap", "free"], ["beanie", "Beanie", "streak 3"],
    ["roman", "Roman helmet", "place jerash"], ["mask", "Snorkel mask", "place aqaba"], ["grad", "Graduation cap", "place irbid"], ["bedouin", "Bedouin wrap", "place rum"], ["space", "Space helmet", "place stars"], ["sunhat", "Explorer hat", "place petra"], ["iris", "Black-iris crown", "stories 3"], ["crown", "Golden crown", "stamps 9"]],
  top: [["hoodie", "Hoodie", "free"], ["tshirt", "T-shirt", "free"], ["jacket", "Jacket", "free"], ["thobe", "Thobe", "free"], ["abaya", "Abaya", "free"], ["jersey", "Nashama jersey", "streak 7"],
    ["yu", "University hoodie", "place irbid"], ["armor", "Roman armour", "place jerash"], ["robe", "Dead Sea robe", "place deadsea"], ["wetsuit", "Wetsuit", "place aqaba"], ["farwa", "Bedouin farwa", "place rum"], ["space", "Star hoodie", "place stars"], ["explorer", "Explorer vest", "place petra"]],
  bottom: [["jeans", "Jeans", "free"], ["shorts", "Shorts", "free"], ["skirt", "Long skirt", "free"], ["sirwal", "Sirwal", "free"]],
  shoes: [["sneakers", "Sneakers", "free"], ["sandals", "Sandals", "free"], ["boots", "Desert boots", "place rum"]],
  acc: [["none", "Nothing", "free"], ["glasses", "Glasses", "free"], ["sunglasses", "Sunglasses", "lessons 3"], ["backpack", "Backpack", "lessons 1"], ["headphones", "Headphones", "speak 5"], ["camera", "Camera", "gym 5"], ["scarf", "Jordan scarf", "sessions 1"], ["medal", "Level medal", "exam 1"]],
  pet: [["none", "No pet", "free"], ["cat", "Amman street cat", "free"], ["hedgehog", "Hedgehog", "streak 3"], ["sheep", "Lamb from Irbid", "place irbid"], ["ibex", "Nubian ibex kid", "place deadsea"], ["turtle", "Sea turtle", "place aqaba"], ["camel", "Camel calf", "place rum"],
    ["fox", "Desert fox", "place stars"], ["finch", "Sinai rosefinch", "place petra"], ["oryx", "Arabian oryx", "badges 6"], ["falcon", "Falcon", "streak 14"], ["horse", "Arabian foal", "streak 30"]]
};
var AV_CAT = [["look", "Face", ["eyes", "brows", "mouth", "fh"]], ["hair", "Hair", ["hair"]], ["head", "Head", ["head"]], ["outfit", "Outfit", ["top", "bottom", "shoes"]], ["acc", "Extras", ["acc"]], ["pet", "Pet", ["pet"]]];
var AV_LABEL = { eyes: "Eyes", brows: "Brows", mouth: "Mouth", fh: "Facial hair", hair: "Hair style", head: "Headwear", top: "Top", bottom: "Bottoms", shoes: "Shoes", acc: "Extra", pet: "Pet" };
var AV0 = { skin: 1, eyes: "round", eyeC: "#4a2c20", brows: "soft", mouth: "smile", fh: "none", hair: "short", hairC: "#1f1622", head: "none", headC: "#e0312b",
  top: "hoodie", topC: "#19a35a", bottom: "jeans", bottomC: "#2b4fa8", shoes: "sneakers", shoesC: "#f4f1ea", acc: "none", pet: "cat" };

/* ---------- unlock rules ---------- */
var PLACE_RANK = { amman: 0, irbid: 1, jerash: 2, deadsea: 3, aqaba: 4, rum: 5, stars: 6, petra: 7, petranight: 8 };
var PLACE_NAME = { amman: "Amman", irbid: "Irbid", jerash: "Jerash", deadsea: "the Dead Sea", aqaba: "Aqaba", rum: "Wadi Rum", stars: "Wadi Rum by night", petra: "Petra", petranight: "Petra by Night" };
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
    case "stamps": return Object.keys(S.stamps || {}).length >= +v;
  }
  return false;
}
function ruleText(rule) {
  var p = rule.split(" "), k = p[0], v = p[1];
  return { free: "Free", rank: "Reach rank " + (+v + 1) + " (" + (RANKS_EN[+v] || "") + ")", place: "Travel to " + PLACE_NAME[v] + " (rank " + (PLACE_RANK[v] + 1) + ")", streak: v + "-day streak", lessons: v + " lesson" + (v > 1 ? "s" : "") + " done",
    stories: v + " stories read", gym: v + " Practice Gym rounds", speak: v + " speaking or Live talk tasks", exam: "Pass a level exam", badges: v + " badges", sessions: "Finish a Today's session", stamps: "Collect all " + v + " passport stamps" }[k] || rule;
}
function r1a(n) { return Math.round(n * 10) / 10; }
/* coins: items that are not travel rewards can also be bought */
function avPrice(rule) { var p = rule.split(" "), k = p[0], v = +p[1]; return { streak: 25 * v, lessons: 40 * v, stories: 50 * v, gym: 15 * v, speak: 15 * v, exam: 150, badges: 30 * v, sessions: 60 }[k] || 0; }
function coins(n, why) { S.coins = (S.coins || 0) + n; save(); coinPill(); if (n > 0) { coinFly(n); } }
function coinPill() { var x = $("#pXP"); if (!x) return; var c = $("#pCoin"); if (!c) { c = document.createElement("span"); c.id = "pCoin"; c.className = x.className; c.setAttribute("title", "Coins"); x.parentNode.insertBefore(c, x.nextSibling); c.onclick = function () { go("avatar"); }; } c.innerHTML = ic("coin") + (S.coins || 0); }
function coinFly(n) { var c = $("#pCoin"); if (!c) return; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); var f = document.createElement("div"); f.className = "coinfly"; f.textContent = "+" + n; c.appendChild(f); setTimeout(function () { f.remove(); }, 900); FX.play("coin"); }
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
    return '<div class="unl-i"><div class="unl-a">' + (cat === "pet" ? petSVG(it[0]) : avatarSVG(Object.assign({}, S.av, o), cat === "top" || cat === "bottom" || cat === "shoes" ? "wave" : "idle", cat === "top" || cat === "bottom" || cat === "shoes" ? "" : "headcrop")) + '</div><b>' + esc(it[1]) + '</b><small>' + esc(AV_LABEL[cat]) + '</small></div>';
  }).join("") + '</div><div class="row" style="justify-content:center"><button class="btn pink" id="unlTry">Try it on</button><button class="btn ghost" data-close>Later</button></div></div>');
  $("#unlTry").onclick = function () { var x = list[0]; S.av[x[0]] = x[1][0]; save(); m.close(); go("avatar"); };
}

var AVS = { tab: "look", sel: null, pose: "wave" };
function avPreview() { return '<div class="avp-stage">' + avatarSVG(AVS.sel, AVS.pose, "avp") + (AVS.sel.pet !== "none" ? '<div class="avp-pet">' + petSVG(AVS.sel.pet) + '</div>' : "") + '</div>'; }
function avItem(cat, it) {
  var own = avOwned(cat, it[0]), on = AVS.sel[cat] === it[0], o = {}; o[cat] = it[0];
  var art = cat === "pet" ? (it[0] === "none" ? '<svg viewBox="0 0 60 50"><path d="M20 15l20 20M40 15L20 35" stroke="#c9b9e2" stroke-width="4" stroke-linecap="round"/></svg>' : petSVG(it[0])) : avatarSVG(Object.assign({}, AVS.sel, o), "idle", cat === "top" || cat === "bottom" || cat === "shoes" ? "still" : "headcrop");
  return '<button class="avi' + (on ? " on" : "") + (own ? "" : " lock") + '" data-av="' + cat + '" data-v="' + it[0] + '" title="' + esc(own ? it[1] : it[1] + ": " + ruleText(it[2])) + '">' + art + '<span>' + esc(it[1]) + '</span>' + (own ? "" : '<em>' + ic("lock") + esc(ruleText(it[2])) + '</em>' + (avPrice(it[2]) ? '<i class="buy">' + ic("coin") + avPrice(it[2]) + '</i>' : "")) + '</button>';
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
  return '<h1>My avatar <span class="ar" style="font-size:1.2rem">شَخْصِيّْتي</span></h1><p>Make yourself! Your avatar travels the Jordan Journey with your pet and runs through every scene. <b>' + got + ' of ' + all + '</b> items unlocked. Travel further to unlock outfits and pets from each place; other items unlock with streaks and lessons, or buy them with coins from games (you have <b>' + (S.coins || 0) + '</b>).</p>' +
    '<div class="avb"><div class="card avprev"><div id="avArt">' + avPreview() + '</div><div class="chips" style="justify-content:center">' + [["wave", "Wave"], ["run", "Run"], ["walk", "Walk"], ["cheer", "Cheer"], ["idle", "Stand"]].map(function (p) { return '<button class="chipb' + (AVS.pose === p[0] ? " on" : "") + '" data-pose="' + p[0] + '">' + p[1] + '</button>'; }).join("") + '</div>' +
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
      if (!avOwned(cat, v)) {
        var it = AV_ITEMS[cat].filter(function (x) { return x[0] === v; })[0], pr = avPrice(it[2]);
        if (pr && (S.coins || 0) >= pr) { S.coins -= pr; S.avGot[cat + ":" + v] = Date.now(); save(); coinPill(); FX.play("badge"); confetti(40); toast("Bought: " + it[1], "v"); }
        else { toast(pr ? "Locked: " + ruleText(it[2]) + ", or buy for " + pr + " coins (you have " + (S.coins || 0) + ")" : "Locked: " + ruleText(it[2])); FX.play("bad"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
      }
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
