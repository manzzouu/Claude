/* SOUQ ARCADE UI: the game shell around every page.
   Mobile bottom tab bar, coloured menu tiles per section, the big outlined "Mission complete!" moment and the chapter chest.
   Loaded after mission.js and before guide.js. */
"use strict";

var NAV_TC = { "Journey": "#22c55e", "Study": "#2d8cff", "Every day": "#ff8a1f", "Practise": "#ff3d8b", "You": "#7c5cff" };
var TABS = [["home", "Missions", "home", "#22c55e"], ["journey", "Map", "map", "#2d8cff"], ["run", "Play", "rocket", "#22c55e", "play"], ["practice", "Practise", "gym", "#ff3d8b"], ["avatar", "Me", "face", "#7c5cff"]];

function navTint() {
  var nav = $("#nav"); if (!nav) return;
  var c = null;
  for (var i = 0; i < nav.children.length; i++) {
    var el = nav.children[i];
    if (el.tagName === "H4") c = NAV_TC[el.textContent.trim()] || null;
    if (c) el.style.setProperty("--tc", c);
  }
}
function tabBar() {
  var t = $("#tabbar");
  if (!t) {
    t = document.createElement("nav"); t.id = "tabbar"; t.setAttribute("aria-label", "Main tabs");
    t.innerHTML = TABS.map(function (x) { return '<a href="#' + x[0] + '" data-tab="' + x[0] + '" class="' + (x[4] || "") + '" style="--tc:' + x[3] + '">' + ic(x[2]) + '<span>' + x[1] + '</span></a>'; }).join("");
    document.body.appendChild(t);
  }
  var h = (location.hash || "#home").slice(1) || "home", key = /^(l|q|c|exam)-/.test(h) || h === "path" ? "home" : h;
  $$("a", t).forEach(function (a) { var on = a.getAttribute("data-tab") === key; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
}

/* the one big moment: outlined game title with light rays */
function gameCele(title, sub, kind) {
  var old = $("#gcele"); if (old) old.remove();
  var d = document.createElement("div"); d.id = "gcele"; d.setAttribute("aria-hidden", "true");
  d.innerHTML = '<div class="rays"></div><div class="gc"><span class="gtitle ' + (kind || "") + '"><b>' + esc(title) + '</b><i>' + esc(title) + '</i></span>' + (sub ? '<span class="gsub">' + esc(sub) + '</span>' : "") + '</div>';
  document.body.appendChild(d);
  setTimeout(function () { d.classList.add("out"); setTimeout(function () { d.remove(); }, 320); }, 1700);
}

/* the chapter chest: wood, gold trim and a Jordan-red band; opens when the chapter is done */
function chestSVG(open, cls) {
  var lid = open ?
    P("M10 34L16 10Q18 4 26 4H74Q82 4 84 10L90 34Z", "#c4783a", 3) + P("M10 34L16 10Q18 4 26 4H32L26 34Z", "#a35f2b", 0) + R(44, 4, 12, 30, "#ffc21a", 3, 2) :
    P("M8 46Q8 22 30 22H70Q92 22 92 46Z", "#c4783a", 3) + P("M8 46Q8 22 30 22H36Q20 24 20 46Z", "#a35f2b", 0) + R(43, 22, 14, 24, "#ffc21a", 3, 2) + Ln("M20 34h60", "rgba(0,0,0,.15)", 2);
  var glow = open ? '<ellipse cx="50" cy="40" rx="40" ry="16" fill="#fff3a6" opacity=".9"/>' + [[30, 30], [50, 24], [68, 32]].map(function (q) { return P("M" + q[0] + " " + (q[1] - 8) + "l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z", "#ffd21f", 1.6); }).join("") : "";
  return '<svg class="gchest ' + (cls || "") + '" viewBox="0 -6 100 96" aria-hidden="true">' + '<ellipse cx="50" cy="86" rx="40" ry="5" fill="rgba(27,35,80,.18)"/>' +
    (open ? lid + glow : "") +
    P("M8 46H92V78Q92 84 86 84H14Q8 84 8 78Z", "#d98a45", 3) + P("M8 46H24V84H14Q8 84 8 78Z", "#b26a30", 0) + R(8, 54, 84, 9, "#e0312b", 3, 1) + Ln("M14 72h72", "rgba(0,0,0,.12)", 2) +
    R(42, 50, 16, 20, "#ffc21a", 3, 3) + C(50, 58, 3, "#1b2350", 0) + R(48.5, 59, 3, 6, "#1b2350", 0) + (open ? "" : lid) + P("M8 46H92V78Q92 84 86 84H14Q8 84 8 78Z", "none", 3) + '</svg>';
}

var _barU = bar;
bar = function () { _barU.apply(this, arguments); try { navTint(); tabBar(); } catch (e) { } };
