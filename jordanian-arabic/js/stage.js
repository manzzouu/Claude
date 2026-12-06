/* THE PLACE IS THE INTERIOR.
   The streets, people, pets and your avatar from the Jordan Journey now furnish the whole app, not only the map:
   - every page opens on a street-level window into the place you are in: its buildings, shops and walkers,
     your avatar and pet, and the local host, with the place and season on a sign (tap it to open the map);
   - the side panel opens on the same street, with your avatar standing in it;
   - the Me tab is your avatar's face; the skyline of the place sits behind every page;
   - buttons, tabs and accents take the colour of the place.
   The old floating mission strip is gone: missions live on the Missions tab.
   Loaded last. */
"use strict";

var STG = { cache: {}, side: null, sideKey: "", meKey: "" };
var STAGE_SKIP = /^(home|journey|run|talk|avatar)$/;
function stgKey() { var id = plCur(); return id + "|" + seasonFor(id) + "|" + JSON.stringify(S.av || AV0); }
function stgHTML(h) {
  var base = stgKey(), k = base + "|" + h;
  if (STG.base !== base) { STG.cache = {}; STG.base = base; }
  if (!STG.cache[k]) STG.cache[k] = sceneHTML(plCur(), h, { noTag: 1 });
  return STG.cache[k];
}
function stgSign() {
  var id = plCur(), P = PL[id], sk = seasonFor(id);
  return '<span class="stsign"><b>' + esc(P.n) + '</b><span class="ar">' + P.ar + '</span><i>' + esc(SEASONS[sk].n) + '</i></span>';
}
function stgPage() {
  var h = (location.hash || "#home").slice(1) || "home", b = h.split("-")[0];
  var page = MAIN.querySelector(".page"); if (!page || MAIN.__stagePage === page) return; MAIN.__stagePage = page;
  /* only on ordinary pages with a title; never inside a running quiz or drill, and not where a street is already shown */
  if (STAGE_SKIP.test(b) || !page.querySelector(":scope > h1") || page.querySelector(".wscene, .pstage")) return;
  var d = document.createElement("a"); d.className = "pstage"; d.href = "#journey"; d.setAttribute("aria-label", "You are in " + PL[plCur()].n + ". Open the Jordan map");
  d.innerHTML = '<div class="pstw">' + stgHTML(window.innerWidth < 560 ? 210 : 260) + '</div>' + stgSign();
  page.insertBefore(d, page.firstChild);
  try { wWatch(d); } catch (e) { }
}
function stgSide() {
  var nav = $("#nav"); if (!nav) return;
  var k = stgKey();
  if (!STG.side || STG.sideKey !== k) {
    STG.sideKey = k; STG.side = document.createElement("a"); STG.side.className = "nstage"; STG.side.href = "#journey";
    STG.side.setAttribute("aria-label", "Your place: " + PL[plCur()].n);
    STG.side.innerHTML = '<div class="pstw">' + stgHTML(190) + '</div>' + stgSign();
  }
  if (nav.firstChild !== STG.side) nav.insertBefore(STG.side, nav.firstChild);
}
function stgMeTab() {
  var a = document.querySelector('#tabbar a[data-tab="avatar"]'); if (!a) return;
  var A = S.av || AV0, k = JSON.stringify(A);
  if (STG.meKey === k && a.querySelector(".mehead")) return; STG.meKey = k;
  var old = a.querySelector("svg, .mehead"), s = document.createElement("span"); s.className = "mehead";
  s.innerHTML = avatarSVG(Object.assign({}, A, { pet: "none" }), "idle", "headcrop");
  if (old) a.replaceChild(s, old); else a.insertBefore(s, a.firstChild);
}

/* no floating mission strip over the page */
misBar = function () { var b = document.getElementById("misBar"); if (b) b.parentNode.removeChild(b); };

(function () {
  var _b = bar;
  bar = function () {
    var r = _b.apply(this, arguments);
    try { stgPage(); } catch (e) { }
    try { stgSide(); } catch (e) { }
    try { stgMeTab(); } catch (e) { }
    return r;
  };
})();
