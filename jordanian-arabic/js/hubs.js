/* ONE CLEAR MENU.
   The side panel had 27 entries, several doing the same job. It now has 13, in four groups, and pages that belong
   together share one entry and switch with tabs at the top of the page:
     Journey  Missions · Jordan map · Word Run · Street talk          (the game: every mission lives here)
     Learn    Course (lessons, 30-day, 1-year) · Read and watch (stories, Deep end, scenes, media)
     Skills   Review (Daily 10, flashcards, gym) · Listening · Speaking (lab, live talk) · Writing
     Me       Profile (avatar, badges, report, guide) · Dictionary (words, phrases) · Settings (preferences, help, research)
   Every XP point is also filed under the skill it trained, so the panel can show this week's balance against a
   fair split and point to the skill that is furthest behind. Loaded after every file that adds menu entries. */
"use strict";

var HUBS = {
  course: { n: "Course", ic: "map", tabs: [["path", "Lessons"], ["plan30", "30-day plan"], ["plan365", "1-year plan"]] },
  read: { n: "Read and watch", ic: "book", tabs: [["stories", "Stories"], ["deep", "Deep end"], ["scenes", "Scenes"], ["media", "Media"]] },
  review: { n: "Review", ic: "cards", tabs: [["daily", "Daily 10"], ["cards", "Flashcards"], ["practice", "Gym"]] },
  listen: { n: "Listening", ic: "ear", tabs: [["listen", "Listening lab"]] },
  speak: { n: "Speaking", ic: "mic", tabs: [["speak", "Speaking lab"], ["ai", "Live talk"]] },
  write: { n: "Writing", ic: "pen", tabs: [["write", "Writing lab"]] },
  me: { n: "Profile", ic: "face", tabs: [["avatar", "Avatar"], ["badges", "Badges"], ["report", "Weekly report"], ["guide", "My guide"]] },
  dict: { n: "Dictionary", ic: "dict", tabs: [["words", "Words"], ["phrases", "Phrases"]] },
  set: { n: "Settings", ic: "gear", tabs: [["prefs", "Preferences"], ["help", "Help"], ["research", "Why this works"]] }
};
var HUB_OF = {}; Object.keys(HUBS).forEach(function (k) { HUBS[k].tabs.forEach(function (t) { HUB_OF[t[0]] = k; }); });
HUB_OF.gym = "review";

/* ---------- skills: where XP goes, and a fair weekly split ---------- */
var SKILLS = [
  ["course", "Grammar", "#2d8cff", 20], ["words", "Words", "#ff8a1f", 20], ["listen", "Listening", "#13a6bd", 20],
  ["speak", "Speaking", "#ff3d8b", 20], ["read", "Reading", "#7c5cff", 12], ["write", "Writing", "#19a35a", 8]
];
var SKILL_GO = { course: "path", words: "daily", listen: "listen", speak: "speak", read: "stories", write: "write" };
var WEEK_XP = 350;   /* about 50 XP a day */
function skillOfRoute(h) {
  h = h || (location.hash || "#home").slice(1) || "home";
  var b = h.split("-")[0];
  if (/^(c|l|q|exam|path|plan30|plan365)$/.test(b)) return "course";
  if (/^(daily|cards|practice|gym|words|phrases|run)$/.test(b)) return "words";
  if (b === "listen") return "listen";
  if (/^(speak|ai|talk)$/.test(b)) return "speak";
  if (b === "write") return "write";
  if (b === "deep") return typeof DP !== "undefined" ? (DP.tab === "listen" ? "listen" : DP.tab === "shadow" ? "speak" : "read") : "read";
  if (/^(s|stories|scenes|media)$/.test(b)) return "read";
  return null;
}
function skillWeek() {
  var o = {}, d = S.skd || {}, n = dnum();
  SKILLS.forEach(function (s) { o[s[0]] = 0; });
  for (var i = 0; i < 7; i++) { var x = d[dstr(n - i)]; if (x) Object.keys(x).forEach(function (k) { if (k in o) o[k] += x[k]; }); }
  return o;
}
function skillBehind() {
  var w = skillWeek(), best = null, bv = 2;
  SKILLS.forEach(function (s) { var r = w[s[0]] / (WEEK_XP * s[3] / 100); if (r < bv) { bv = r; best = s; } });
  return bv >= 1 ? null : best;
}
var _addXPh = addXP;
addXP = function (n, why) {
  try {
    var k = skillOfRoute(); if (k && n > 0) {
      S.skd = S.skd || {}; var d = today(); S.skd[d] = S.skd[d] || {}; S.skd[d][k] = (S.skd[d][k] || 0) + n;
      var keys = Object.keys(S.skd); if (keys.length > 21) keys.sort().slice(0, keys.length - 21).forEach(function (x) { delete S.skd[x]; });
    }
  } catch (e) { }
  return _addXPh.apply(this, arguments);
};

/* ---------- the menu ---------- */
(function () {
  var all = {}; NAV.forEach(function (g) { g[1].forEach(function (n) { all[n[0]] = n; }); });
  var H = function (k, route) { return [route, HUBS[k].n, HUBS[k].ic, k]; };
  var out = [
    ["Journey", [["home", "Missions", "home"], ["journey", "Jordan map", "map"], ["run", "Word Run", "rocket"], ["talk", "Street talk", "chat"]]],
    ["Learn", [H("course", "path"), H("read", "stories")]],
    ["Skills", [H("review", "daily"), H("listen", "listen"), H("speak", "speak"), H("write", "write")]],
    ["Me", [H("me", "avatar"), H("dict", "words"), H("set", "prefs")]]
  ];
  NAV.length = 0; out.forEach(function (g) { NAV.push(g); });
  if (typeof NAV_TC !== "undefined") { NAV_TC.Learn = "#2d8cff"; NAV_TC.Skills = "#ff3d8b"; NAV_TC.Me = "#7c5cff"; }
})();
var NAV_SKILL = { course: "course", read: "read", review: "words", listen: "listen", speak: "speak", write: "write" };

function skillPanel() {
  var w = skillWeek(), tot = 0; SKILLS.forEach(function (s) { tot += w[s[0]]; });
  var lag = skillBehind();
  return '<a class="skw" href="#' + (lag ? SKILL_GO[lag[0]] : "home") + '" data-nav="__skw" aria-label="This week\'s skill balance">' +
    '<span class="skh"><b>This week</b><small>' + tot + ' / ' + WEEK_XP + ' XP</small></span>' +
    '<span class="skbar">' + SKILLS.map(function (s) { var f = Math.min(1, w[s[0]] / (WEEK_XP * s[3] / 100)); return '<i style="flex:' + s[3] + ';--c:' + s[2] + '"><u style="width:' + Math.round(f * 100) + '%"></u></i>'; }).join("") + '</span>' +
    '<span class="skn">' + (lag ? 'Next: <b style="color:' + lag[2] + '">' + lag[1] + '</b>, ' + w[lag[0]] + ' of ' + Math.round(WEEK_XP * lag[3] / 100) + ' XP' : '<b>Balanced week.</b> Every skill hit its share.') + '</span></a>';
}
navHTML = function () {
  var due = dueItems().length, dl = dailyToday(), w = skillWeek(), lag = skillBehind();
  return skillPanel() + NAV.map(function (g) {
    return '<h4>' + g[0] + '</h4>' + g[1].map(function (n) {
      var b = "";
      if (n[0] === "daily" && (due || !dl)) b = '<span class="bdg">' + (due || "!") + '</span>';
      var sk = n[3] && NAV_SKILL[n[3]], meter = "";
      if (sk) {
        var S6 = SKILLS.filter(function (s) { return s[0] === sk; })[0], f = Math.min(1, w[sk] / (WEEK_XP * S6[3] / 100));
        meter = '<span class="skm" title="' + S6[1] + ' this week: ' + w[sk] + ' XP" style="--c:' + S6[2] + ';--f:' + Math.round(f * 100) + '%"></span>';
        if (lag && lag[0] === sk && !b) b = '<span class="bdg nx">Next</span>';
      }
      return '<a href="#' + n[0] + '" data-nav="' + n[0] + '"' + (n[3] ? ' data-hub="' + n[3] + '"' : "") + '>' + ic(n[2]) + '<span>' + n[1] + '</span>' + b + meter + '</a>';
    }).join("");
  }).join("");
};
var _barH = bar;
bar = function () {
  _barH.apply(this, arguments);
  var h = (location.hash || "#home").slice(1) || "home", b = h.split("-")[0];
  var hub = HUB_OF[b] || ({ c: "course", l: "course", q: "course", exam: "course", s: "read" })[b];
  $$("#nav a[data-nav]").forEach(function (a) { a.classList.toggle("on", hub ? a.getAttribute("data-hub") === hub : a.getAttribute("data-nav") === b); });
  hdrUpdate(h);
};

/* ---------- tabs at the top of every page in a group ---------- */
function hubTabs(route) {
  var k = HUB_OF[route]; if (!k || HUBS[k].tabs.length < 2) return "";
  return '<nav class="hubt" aria-label="' + esc(HUBS[k].n) + '">' + HUBS[k].tabs.map(function (t) { return '<a href="#' + t[0] + '"' + (t[0] === route ? ' class="on" aria-current="page"' : "") + '>' + esc(t[1]) + '</a>'; }).join("") + '</nav>';
}
Object.keys(HUB_OF).forEach(function (r) {
  var o = VIEWS[r]; if (!o || o.__hub) return;
  var n = function () { var h = o.apply(this, arguments); if (typeof h !== "string") return h; var t = hubTabs(r); if (!t) return h; var i = h.indexOf("</h1>"); return i >= 0 ? h.slice(0, i + 5) + t + h.slice(i + 5) : t + h; };
  n.after = o.after; n.__hub = 1; VIEWS[r] = n;
});

/* ---------- header: back and day/night ---------- */
ICONS.sun = "M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z";
var HDR_STACK = [(location.hash || "#home").slice(1) || "home"];
function isDark() { return S.theme === "dark" || (S.theme !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches); }
function hdrSetup() {
  var top = $("header.top"); if (!top || $("#backBtn")) return;
  var bk = document.createElement("button"); bk.className = "ibtn"; bk.id = "backBtn"; bk.setAttribute("aria-label", "Back"); bk.innerHTML = ic("left");
  top.insertBefore(bk, $("#logo"));
  var th = document.createElement("button"); th.className = "ibtn"; th.id = "themeBtn";
  top.insertBefore(th, $("#fxBtn"));
  bk.onclick = function () { if (HDR_STACK.length > 1) history.back(); else go("home"); };
  th.onclick = function () {
    var dark = !isDark(); S.theme = dark ? "dark" : "light"; save();
    document.documentElement.classList.add("thx"); applyPrefs(); hdrUpdate();
    setTimeout(function () { document.documentElement.classList.remove("thx"); }, 450);
    try { FX.play("tap"); } catch (e) { }
  };
  window.addEventListener("hashchange", function () {
    var h = (location.hash || "#home").slice(1) || "home";
    if (HDR_STACK.length > 1 && HDR_STACK[HDR_STACK.length - 2] === h) HDR_STACK.pop();
    else if (HDR_STACK[HDR_STACK.length - 1] !== h) { HDR_STACK.push(h); if (HDR_STACK.length > 50) HDR_STACK.shift(); }
  });
}
function hdrUpdate(h) {
  hdrSetup();
  h = h || (location.hash || "#home").slice(1) || "home";
  var bk = $("#backBtn"), th = $("#themeBtn"), home = h === "home";
  if (bk) { bk.hidden = home; document.body.classList.toggle("has-back", !home); }
  document.body.classList.toggle("at-home", home);
  if (th) { var d = isDark(); th.innerHTML = ic(d ? "sun" : "moon"); th.setAttribute("aria-label", d ? "Switch to day mode" : "Switch to night mode"); th.setAttribute("aria-pressed", d ? "true" : "false"); }
}
