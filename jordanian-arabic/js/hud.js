/* HUD: the XP, rank and streak counters open a progress panel.
   It shows your rank and how far the next one is, your week, and the road through Jordan: every place with its host,
   how many of its missions are done, and what opens it. Each place row expands to its mission list. */
"use strict";

/* the host you meet in each place doubles as that place's face: badges, panel rows, rewards */
function plHost(id) { var T = PL[id] && PL[id].talk; return T ? Object.assign({ pet: "none", bottom: "jeans", shoes: "sneakers" }, T.look) : AV0; }
function plFace(id, cls) { return avatarSVG(plHost(id), "idle", "headcrop " + (cls || "")); }
function plWho(id) { var T = PL[id] && PL[id].talk; return T ? T.who : ""; }

var HUD = { open: false, exp: null };

function hudWeek() {
  var out = [], d = new Date();
  for (var i = 6; i >= 0; i--) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i), k = x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
    out.push({ k: k, d: "SMTWTFS"[x.getDay()], v: (S.days && (S.days[k] || S.days[today && i === 0 ? today() : k])) || 0 });
  }
  return out;
}
function hudPlace(id, i) {
  var ci = chOf(id), L = misAll()[ci] || [], done = misCount(ci), tot = L.length, op = plOpen(id), got = S.stamps && S.stamps[id];
  var cur = plCur() === id, full = tot && done === tot, pct = tot ? Math.round(done / tot * 100) : 0;
  /* a place opens when the chapter before it is finished */
  var pv = ci > 0 ? ci - 1 : 0, pvL = (misAll()[pv] || []).length, pvD = misCount(pv), pvLeft = pvL - pvD;
  var st = !op ? "lock" : full ? "done" : done ? "go" : "new";
  var sub = !op ? ic("lock") + (pvD < pvL && chIdx() === pv ? "Opens after " + PL[CHAPTERS[pv].p].n + " · " + pvLeft + " mission" + (pvLeft === 1 ? "" : "s") + " to go" : "Opens after " + PL[CHAPTERS[pv].p].n)
    : full ? ic("check") + "All " + tot + " missions done" + (got ? " · stamped" : "")
    : done + " of " + tot + " missions" + (cur ? " · you are here" : "");
  var ex = HUD.exp === id;
  var rows = ex ? L.map(function (s) {
    var k = MK[s.k] || MK.lesson, ok = s.done();
    return '<li class="' + (ok ? "ok" : "") + '"><span class="xi" style="--c:' + k[2] + '">' + ic(ok ? "check" : k[1]) + '</span><span class="xt">' + esc(s.t) + '</span>' +
      (op && !ok ? '<button class="xgo" data-xmis="' + esc(s.key) + '" aria-label="Start: ' + esc(s.t) + '">' + ic("play") + '</button>' : '') + '</li>';
  }).join("") : "";
  return '<li class="xpl ' + st + (cur ? " cur" : "") + (ex ? " ex" : "") + '" style="--pc:' + PL[id].ink + '">' +
    '<button class="xph" data-xpl="' + id + '" aria-expanded="' + ex + '">' +
      '<span class="xf">' + plFace(id) + '<b>' + (i + 1) + '</b></span>' +
      '<span class="xn"><span class="xnt">' + esc(PL[id].n) + ' <span class="ar">' + PL[id].ar + '</span></span><small>' + sub + '</small>' +
      '<i class="xbar"><i style="width:' + (op ? pct : chIdx() === pv && pvL ? Math.round(pvD / pvL * 100) : 0) + '%"></i></i></span>' +
      '<span class="xch">' + ic("right") + '</span></button>' +
    (ex ? '<div class="xbody"><p class="xwho">' + esc(plWho(id)) + ' · ' + esc(CHAPTERS[ci].goal) + '</p><ol class="xsteps">' + rows + '</ol>' +
      '<div class="xact">' + (op ? '<button class="btn sm grn" data-xgo="' + id + '">' + ic("map") + (cur ? "Open the map" : "Travel here") + '</button>' : '<button class="btn sm vio" data-xpeek="' + id + '">' + ic("eye") + 'Preview</button>') + '</div></div>' : '') +
    '</li>';
}
function hudHTML() {
  var r = rankOf(S.xp), last = r >= RANKS.length - 1, into = S.xp - r * RANK_XP, pct = last ? 100 : Math.round(into / RANK_XP * 100);
  var wk = hudWeek(), mx = Math.max(20, Math.max.apply(null, wk.map(function (w) { return w.v; }))), tot = wk.reduce(function (a, w) { return a + w.v; }, 0);
  var all = misAll(), dn = all.reduce(function (a, L) { return a + L.filter(function (s) { return s.done(); }).length; }, 0), at = all.reduce(function (a, L) { return a + L.length; }, 0);
  var stamps = Object.keys(S.stamps || {}).length, nextP = PL_ORDER.filter(function (id) { return !plOpen(id); })[0], left = nextP ? misAll()[chIdx()].length - misCount(chIdx()) : 0;
  var s = misCur(), ci = chIdx(), nm = s >= 0 ? all[ci][s] : null;
  return '<div class="xhead"><span class="xrk">' + plFace(PL_ORDER[Math.min(r, PL_ORDER.length - 1)], "xbig") + '</span>' +
      '<div class="xrt"><span class="k">Rank ' + (r + 1) + ' of ' + RANKS.length + '</span><h3><span class="ar">' + esc(RANKS[r]) + '</span> ' + esc(RANKS_EN[r]) + '</h3>' +
      '<div class="xlvl"><i style="width:' + pct + '%"></i></div><small>' + (last ? S.xp + " XP · top rank reached" : into + " / " + RANK_XP + " XP · " + (RANK_XP - into) + " to " + esc(RANKS_EN[r + 1])) + '</small></div>' +
      '<button class="ibtn xclose" data-xclose aria-label="Close progress">' + ic("x") + '</button></div>' +
    '<div class="xstats"><span><b>' + S.xp + '</b><small>total XP</small></span><span><b>' + streak() + '</b><small>day streak</small></span><span><b>' + dn + '/' + at + '</b><small>missions</small></span><span><b>' + stamps + '/' + PL_ORDER.length + '</b><small>stamps</small></span></div>' +
    '<div class="xweek" aria-label="XP each day this week: ' + tot + ' in total">' + wk.map(function (w, i) { return '<span class="' + (i === 6 ? "td" : "") + '"><i style="height:' + Math.max(6, Math.round(w.v / mx * 100)) + '%" title="' + w.v + ' XP"></i><small>' + w.d + '</small></span>'; }).join("") + '<em>' + tot + ' XP this week</em></div>' +
    (nm ? '<button class="xnext" data-xmis="' + esc(nm.key) + '"><span class="xi" style="--c:' + (MK[nm.k] || MK.lesson)[2] + '">' + ic((MK[nm.k] || MK.lesson)[1]) + '</span><span><small>Next mission · ' + esc(PL[CHAPTERS[ci].p].n) + '</small><b>' + esc(nm.t) + '</b></span>' + ic("play") + '</button>' : '') +
    '<h4 class="xh4">Your road through Jordan' + (nextP ? '<small>' + left + ' mission' + (left === 1 ? '' : 's') + ' to ' + esc(PL[nextP].n) + '</small>' : '') + '</h4>' +
    '<ol class="xroad">' + PL_ORDER.map(hudPlace).join("") + '</ol>';
}
function hudEl() {
  var p = document.getElementById("xpPanel");
  if (!p) {
    p = document.createElement("div"); p.id = "xpPanel"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Your progress"); p.hidden = true;
    document.body.appendChild(p);
    p.addEventListener("click", function (e) {
      var t = e.target.closest("[data-xpl],[data-xmis],[data-xgo],[data-xpeek],[data-xclose]"); if (!t) return;
      if (t.hasAttribute("data-xclose")) return hudClose();
      if (t.hasAttribute("data-xpl")) { var id = t.getAttribute("data-xpl"); HUD.exp = HUD.exp === id ? null : id; hudFill(); if (window.FX) FX.play("press"); var r = p.querySelector('.xpl.ex'); if (r && r.scrollIntoView) r.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
      if (t.hasAttribute("data-xmis")) { var s = misFind(t.getAttribute("data-xmis")); hudClose(); if (s) misGo(s); return; }
      if (t.hasAttribute("data-xgo")) { var g = t.getAttribute("data-xgo"); hudClose(); if (g !== plCur()) { S.place = g; save(); applyPlace(); } go("journey"); return; }
      if (t.hasAttribute("data-xpeek")) { JPEEK = t.getAttribute("data-xpeek"); hudClose(); if ((location.hash || "") === "#journey") route(); else go("journey"); return; }
    });
  }
  return p;
}
function hudFill() { var p = hudEl(), y = p.scrollTop; p.innerHTML = hudHTML(); p.scrollTop = y; }
function hudOpen() {
  var p = hudEl(), tp = document.querySelector(".top"); if (tp) document.documentElement.style.setProperty("--toph", Math.round(tp.getBoundingClientRect().bottom) + "px");
  if (HUD.exp == null) HUD.exp = CHAPTERS[chIdx()].p;
  hudFill(); p.hidden = false; HUD.open = true;
  requestAnimationFrame(function () { p.classList.add("on"); });
  document.body.classList.add("xp-open"); hudAria();
  var c = p.querySelector(".xph[aria-expanded=true]") || p.querySelector("button"); if (c) c.focus({ preventScroll: true });
}
function hudClose() {
  var p = document.getElementById("xpPanel"); if (!p || !HUD.open) return;
  HUD.open = false; p.classList.remove("on"); document.body.classList.remove("xp-open"); hudAria();
  setTimeout(function () { if (!HUD.open) p.hidden = true; }, 200);
}
function hudToggle() { if (HUD.open) hudClose(); else { hudOpen(); if (window.FX) FX.play("open"); } }
function hudAria() { ["pXP", "pRank", "pStreak"].forEach(function (k) { var e = document.getElementById(k); if (e) e.setAttribute("aria-expanded", HUD.open ? "true" : "false"); }); }

(function () {
  ["pXP", "pRank", "pStreak"].forEach(function (k) {
    var e = document.getElementById(k); if (!e) return;
    e.setAttribute("role", "button"); e.setAttribute("tabindex", "0"); e.setAttribute("aria-haspopup", "dialog"); e.setAttribute("aria-controls", "xpPanel");
    e.addEventListener("click", function (ev) { ev.stopPropagation(); hudToggle(); });
    e.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); hudToggle(); } });
  });
  hudAria();
  document.addEventListener("click", function (e) { if (HUD.open && e.isTrusted && !e.target.closest("#xpPanel, #modalRoot")) hudClose(); }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && HUD.open) { hudClose(); var x = document.getElementById("pXP"); if (x) x.focus(); } });
  window.addEventListener("hashchange", hudClose);
  /* live: refresh an open panel when XP moves */
  var _barH = bar;
  bar = function () { var r = _barH.apply(this, arguments); if (HUD.open) hudFill(); return r; };
})();

/* ================= place theme =================
   The place you are in tints the app: its sky washes the top of each page, its skyline runs along the top bar
   and the tab bar, its accent colours the XP panel, and its host cheers your missions. */
function pxrAbs(u) { if (/^(data|blob):/.test(u)) return u; var a = document.createElement("a"); a.href = u; return a.href || u; }
function plTheme() {
  var id = plCur(), P = PL[id], r = document.documentElement; if (!P) return;
  r.style.setProperty("--pl", P.ink); r.style.setProperty("--pl-sky", P.sky); r.setAttribute("data-pl", id);
  r.classList.toggle("pl-night", !!P.night);
  var k0 = pxrKey(id, 0, seasonFor(id)), u = (typeof pxrFile === "function" && pxrFile(k0)) || PXR.url[k0];
  if (u) r.style.setProperty("--pl-far", "url(\"" + pxrAbs(u) + "\")"); else r.style.removeProperty("--pl-far");
}
(function () {
  var _ap = applyPlace;
  applyPlace = function () { var x = _ap.apply(this, arguments); try { plTheme(); } catch (e) { } return x; };
  var _sh = pxrShow;
  pxrShow = function (key) { var x = _sh.apply(this, arguments); try { if (key === pxrKey(plCur(), 0, seasonFor(plCur()))) plTheme(); } catch (e) { } return x; };
  try { plTheme(); } catch (e) { }
})();

/* the host of the place cheers each finished mission, in dialect */
var HOST_CHEER = [["عَفْيَة عَلَيْك!", "عَفْيَة عَلَيْكِ!", "Well done!"], ["كَفّو!", "كَفّو!", "Bravo!"], ["يا سَلام عَلَيْك", "يا سَلام عَلَيْكِ", "Wow, look at you"],
  ["والله إِنَّك نَشْمي", "والله إِنِّك نَشْمِيِّة", "You're a true nashmi"], ["إِشي بِرَفِّع الرّاس", "إِشي بِرَفِّع الرّاس", "That makes us proud"], ["هيك الشُّغُل وَلّا بلاش", "هيك الشُّغُل وَلّا بلاش", "Now that's how it's done"],
  ["تِسْلَم إيدَك", "تِسْلَمي إيدِك", "Bless your hands"], ["ما شاء الله عَلَيْك", "ما شاء الله عَلَيْكِ", "Amazing, mashallah"]];
function hostCheer(id) {
  id = id || plCur(); if (!PL[id]) return;
  var c = HOST_CHEER[Math.floor(Math.random() * HOST_CHEER.length)], f = S.g === "f", old = document.getElementById("hostc"); if (old) old.remove();
  var d = document.createElement("div"); d.id = "hostc"; d.setAttribute("role", "status");
  d.style.setProperty("--pc", PL[id].ink);
  d.innerHTML = '<span class="hf">' + plFace(id) + '</span><span class="hb"><small>' + esc(plWho(id).split(",")[0]) + '</small><b class="ar" dir="rtl" lang="ar">' + (f ? c[1] : c[0]) + '</b><i>' + esc(c[2]) + '</i></span>';
  document.body.appendChild(d);
  requestAnimationFrame(function () { d.classList.add("in"); });
  setTimeout(function () { d.classList.remove("in"); setTimeout(function () { d.remove(); }, 260); }, 2800);
}
(function () {
  if (typeof misToast === "function") { var _mt = misToast; misToast = function (s) { var r = _mt.apply(this, arguments); setTimeout(function () { hostCheer(s && s.place); }, 900); return r; }; }
  if (typeof chapterWin === "function") {
    var _cw = chapterWin;
    chapterWin = function (ci) {
      var r = _cw.apply(this, arguments), id = CHAPTERS[ci].p, T = PL[id].talk, w = document.querySelector(".chwin");
      if (w && T && T.end) {
        var b = w.querySelector("button"), h = document.createElement("div"); h.className = "hostbye"; h.style.setProperty("--pc", PL[id].ink);
        h.innerHTML = '<span class="hf">' + plFace(id) + '</span><span><small>' + esc(T.who) + ' · new host badge</small><b class="ar" dir="rtl" lang="ar">' + T.end[0] + '</b><i>' + esc(T.end[1]) + '</i></span>';
        if (b) b.parentNode.insertBefore(h, b); else w.appendChild(h);
        if (typeof fillTL === "function") fillTL(h);
      }
      return r;
    };
  }
})();

/* badges: the hosts you have met, one per place */
function hostMet(id) { return chDone(chOf(id)) || !!(S.stamps && S.stamps[id]); }
function hostsCard() {
  var n = PL_ORDER.filter(hostMet).length;
  return '<div class="card hosts"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">Hosts of Jordan <span class="ar">أَهِل البَلَد</span></h2><span class="mut">' + n + ' of ' + PL_ORDER.length + '</span></div>' +
    '<p class="mut" style="margin:4px 0 10px">Finish a place to earn its host as a badge. Each one leaves you a line to remember.</p><div class="hgrid">' +
    PL_ORDER.map(function (id) {
      var T = PL[id].talk, ok = hostMet(id);
      return '<div class="hcard' + (ok ? "" : " lock") + '" style="--pc:' + PL[id].ink + '"><span class="hf">' + plFace(id) + '</span><b>' + esc(T.who.split(",")[0]) + '</b><small>' + esc(PL[id].n) + '</small>' +
        (ok ? '<span class="ar hl" dir="rtl" lang="ar">' + T.end[0] + '</span><i>' + esc(T.end[1]) + '</i>' : '<i>' + ic("lock") + ' Finish ' + esc(PL[id].n) + '</i>') + '</div>';
    }).join("") + '</div></div>';
}
(function () {
  if (!VIEWS.badges) return;
  var _vb = VIEWS.badges, _vba = VIEWS.badges.after;
  VIEWS.badges = function () { var h = _vb.apply(this, arguments), i = h.indexOf('<div class="card'); return i > 0 ? h.slice(0, i) + hostsCard() + h.slice(i) : h + hostsCard(); };
  if (_vba) VIEWS.badges.after = _vba;
})();
