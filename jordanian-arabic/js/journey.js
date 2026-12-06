/* ---------- the Journey page: one map, the place you are in, your passport ----------
   Travel is free: you can go to any stop or landmark at any time. What opens with each chapter is the lesson content of
   a place (its Word Run, street talk and stamp). Choosing, travelling and arriving all update the page where it is,
   so it never jumps back to the top. */
plCur = function () { return S.place && S.place !== "auto" && PL[S.place] ? S.place : plLatest(); };

/* Word Run and Street talk of a place whose chapter is still ahead */
function jLockHTML(k) {
  var id = plCur(), P = PL[id], ci = PL_ORDER.indexOf(id), L = plLatest();
  return '<h1>' + (k === "run" ? 'Word Run <span class="ar" style="font-size:1.2rem">سِباق الكَلِمات</span>' : 'Street talk <span class="ar" style="font-size:1.2rem">حَكي الشّارِع</span>') + '</h1>' +
    '<div class="card jlock"><div class="jlsc">' + sceneHTML(id, window.innerWidth < 560 ? 170 : 220, { noRun: 1, amb: 1 }) + '</div><h2>' + ic("lock") + ' ' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2>' +
    '<p>You can visit ' + esc(P.n) + ' and hear its words now. Its ' + (k === "run" ? "Word Run" : "street talk") + ' opens when you reach chapter ' + (ci + 1) + '.</p>' +
    '<div class="row"><button class="btn pink" data-jl="' + L + '">' + ic("rocket") + 'Play in ' + esc(PL[L].n) + '</button><a class="btn ghost" href="#journey">' + ic("map") + 'Back to the map</a></div></div>';
}
["run", "talk"].forEach(function (k) {
  var v = VIEWS[k], a = v.after;
  VIEWS[k] = function () { return plOpen(plCur()) ? v.apply(this, arguments) : jLockHTML(k); };
  VIEWS[k].after = function () {
    if (plOpen(plCur())) return a.apply(this, arguments);
    var b = $("[data-jl]"); if (b) b.onclick = function () { S.place = "auto"; S.at = ""; save(); applyPlace(); route(); };
    try { wWatch(MAIN); } catch (e) { }
  };
});

/* ---------- the panel under the map ---------- */
function jNear(ll, n) { return LMX_ORDER.map(function (id) { return [id, atKm(ll, LMX[id].ll)]; }).sort(function (a, b) { return a[1] - b[1]; }).slice(0, n || 3); }
function jPlaceHTML(id) {
  var P = PL[id], op = plOpen(id), mob = window.innerWidth < 560, i = PL_ORDER.indexOf(id), sp = stampP(id);
  return '<div class="card jtop jpanel" id="jPanel"><div class="jph"><div><span class="k">You are here · stop ' + (i + 1) + '</span><h2>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2></div>' +
    (S.stamps && S.stamps[id] ? '<span class="pill ok">' + ic("check") + 'Stamped</span>' : op ? '<span class="pill">' + ic("star") + 'Stamp ' + stampTasks(id).filter(function (t) { return t[3]; }).length + '/3</span>' : '<span class="pill">' + ic("lock") + 'Lessons in chapter ' + (i + 1) + '</span>') + '</div>' +
    '<div id="jScene">' + sceneHTML(id, mob ? 220 : 320, { pop: true, amb: 1 }) + '</div>' + seasonPicker() +
    '<p class="wtip">' + ic("speaker") + 'Tap the scene or a word to hear it.' + (op ? ' Each word you hear counts toward the stamp.' : '') + '</p>' +
    '<div class="jwords">' + P.words.map(function (w, k) { return '<button class="chipb' + (sp.w.indexOf(k) >= 0 ? " on" : "") + '" data-w="' + k + '"><span class="ar">' + w[0] + '</span> <small>' + esc(w[1]) + '</small></button>'; }).join("") + '</div>' +
    (op ? '<div class="row jplay"><a class="btn pink" href="#run">' + ic("rocket") + 'Word Run in ' + esc(P.n) + '</a><a class="btn" href="#talk">' + ic("chat") + 'Street talk</a></div>'
      : '<div class="jlocked">' + ic("lock") + '<span>Word Run and street talk here open with chapter ' + (i + 1) + '. You are on chapter ' + (PL_ORDER.indexOf(plLatest()) + 1) + ' in ' + esc(PL[plLatest()].n) + '.</span><button class="btn sm" data-jgo="' + plLatest() + '">' + ic("rocket") + 'Go to ' + esc(PL[plLatest()].n) + '</button></div>') +
    '<div class="jnear"><span class="k">Landmarks nearby</span><div class="chips">' + jNear(JPOS[id]).map(function (n) { var L = LMX[n[0]]; return '<button class="chipb jlxc" data-jgo="lm:' + n[0] + '">' + atImg(atLmx(n[0]), 1) + esc(L.n) + ' <small>' + Math.round(n[1]) + ' km</small></button>'; }).join("") + '</div></div></div>';
}
function jLmHTML(id) {
  var L = LMX[id], got = S.lmx && S.lmx[id], heard = (S.lmw && S.lmw[id]) || [], mob = window.innerWidth < 560, back = plCur();
  var folk = ATL_FOLK.map(function (f) { return [f, atKm(L.ll, [f[0], f[1]])]; }).sort(function (a, b) { return a[1] - b[1]; })[0][0];
  var A = Object.assign({}, AV0, { pet: "none", acc: "none", hair: "short" }, folk[2]);
  var fauna = ATL_FAUNA.map(function (f) { return [f, atKm(L.ll, [f[0], f[1]])]; }).sort(function (a, b) { return a[1] - b[1]; })[0];
  return '<div class="card jpanel jlx" id="jPanel" style="--sky:' + L.sky + ';--gr:' + L.gr + '">' +
    '<div class="jph"><div><span class="k">Landmark · near ' + esc(PL[L.near].n) + '</span><h2>' + esc(L.n) + ' <span class="ar">' + L.ar + '</span></h2></div>' + (got ? '<span class="pill ok">' + ic("check") + 'Explorer stamp</span>' : '<span class="pill">' + ic("star") + 'Hear ' + (L.w.length - heard.length) + ' more</span>') + '</div>' +
    '<div class="jlxart"><div class="jlxsky"><i></i><i></i></div><div class="jlxsun"></div>' + atImg(atLmx(id), mob ? 4 : 5, "jlxlm") +
    '<span class="jlxme">' + atSheetSpr(avsSheet(Object.assign({}, S.av || AV0, { pet: "none" })), FW, FH, 4, 0, mob ? 1.7 : 2.1) + '</span>' +
    '<span class="jlxfolk">' + atSheetSpr(avsSheet(A), FW, FH, 4, 1, mob ? 1.5 : 1.8) + '</span>' +
    (fauna[1] < 60 ? '<span class="jlxpet">' + atSheetSpr(petSheet(fauna[0][2]), PETW, PETH, 4, 1, mob ? 2 : 2.4) + '</span>' : "") + '<div class="jlxgr"></div></div>' +
    L.f.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") +
    '<p class="wtip">' + ic("speaker") + 'Hear all ' + L.w.length + ' words to earn the explorer stamp.</p>' +
    '<div class="jwords">' + L.w.map(function (w, k) { return '<button class="chipb' + (heard.indexOf(k) >= 0 ? " on" : "") + '" data-lw="' + k + '"><span class="ar">' + w[0] + '</span> <small>' + esc(w[1]) + '</small></button>'; }).join("") + '</div>' +
    '<div class="row"><button class="btn" data-jgo="' + back + '">' + ic("left") + 'Back to ' + esc(PL[back].n) + '</button>' +
    jNear(L.ll, 3).filter(function (n) { return n[0] !== id; }).slice(0, 1).map(function (n) { return '<button class="btn ghost" data-jgo="lm:' + n[0] + '">' + ic("rocket") + 'Next: ' + esc(LMX[n[0]].n) + '</button>'; }).join("") + '</div></div>';
}
function jPanelHTML() { var h = atHere(); return h.lm ? jLmHTML(h.lm) : jPlaceHTML(h.id); }

/* ---------- passport: city stamps and explorer stamps ---------- */
var JP = { tab: "c" };
var STP_SHAPES = ["circle", "rect", "hex", "oval", "seal"], STP_INK = ["#c8322f", "#2f5a8a", "#2f8a5a", "#7b3fa0", "#b0601e", "#1f7a8a", "#a0306a"];
function stpGrain() {
  if (stpGrain.u) return stpGrain.u;
  var c = document.createElement("canvas"); c.width = c.height = 110; var g = c.getContext("2d"), d = g.createImageData(110, 110), r = 7;
  for (var i = 0; i < d.data.length; i += 4) { r = (r * 16807) % 2147483647; var k = r % 100; d.data[i + 3] = k < 9 ? 40 : k < 15 ? 150 : 255; }
  g.putImageData(d, 0, 0); return stpGrain.u = c.toDataURL();
}
/* the landmark as an engraving: dark lines and shading become ink, light paint and sky drop out */
var STP_INKC = {};
function stpInk(kind, id) {
  var key = kind + id; if (STP_INKC[key]) return STP_INKC[key];
  var d = kind === "l" ? LMX_ART[id] : ATL_LM[id], g = new PX(d[0], d[1]); d[2](g); pxOutline(g, 0.6);
  var w = d[0], h = d[1], im = g.g.getImageData(0, 0, w, h), D = im.data;
  for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
    var i = (y * w + x) * 4, L = (0.299 * D[i] + 0.587 * D[i + 1] + 0.114 * D[i + 2]) / 255, a = D[i + 3];
    var on = a > 60 && (L < 0.42 || (L < 0.62 && (x + y) % 2 === 0) || (L < 0.8 && x % 2 === 0 && y % 2 === 0));
    D[i] = D[i + 1] = D[i + 2] = 255; D[i + 3] = on ? 255 : 0;
  }
  g.g.putImageData(im, 0, 0);
  var U = 4, big = new PX(w * U, h * U); big.g.imageSmoothingEnabled = false; big.g.drawImage(g.c, 0, 0, w * U, h * U);
  return STP_INKC[key] = { u: big.url(), w: w, h: h };
}
function stpTxt(t, x, y, size, max, cls, ar) {
  var est = (ar ? 0.5 : 0.72) * size * strip(t).length, fit = est > max ? ' textLength="' + max + '" lengthAdjust="spacingAndGlyphs"' : "";
  return '<text class="' + cls + '" x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="middle"' + fit + (ar ? ' direction="rtl"' : "") + '>' + (ar ? t : esc(t.toUpperCase())) + '</text>';
}
function stpOnArc(t, id, size, max, cls, ar) {
  var est = (ar ? 0.5 : 0.72) * size * strip(t).length, fit = est > max ? ' textLength="' + max + '" lengthAdjust="spacingAndGlyphs"' : "";
  return '<text class="' + cls + '" font-size="' + size + '"' + (ar ? ' direction="rtl"' : "") + '><textPath href="#' + id + '" startOffset="50%" text-anchor="middle"' + fit + '>' + (ar ? t : esc(t.toUpperCase())) + '</textPath></text>';
}
/* every stamp is one SVG: the frame, the engraved landmark, the place name in Arabic and English, the date */
function stpSVG(k, c, got, ar, en, date, ink, uid) {
  var dash = got ? "" : ' stroke-dasharray="5 5"', F = ' fill="none" stroke="' + c + '"', o = '<svg viewBox="0 0 120 120" aria-hidden="true" style="color:' + c + '">';
  var img = function (x, y, w, h) { var s = Math.min(w / ink.w, h / ink.h), iw = ink.w * s, ih = ink.h * s; return '<rect x="' + (60 - iw / 2).toFixed(1) + '" y="' + (y + (h - ih) / 2).toFixed(1) + '" width="' + iw.toFixed(1) + '" height="' + ih.toFixed(1) + '" fill="' + c + '" mask="url(#m' + uid + ')"/>'; };
  var mask = function (x, y, w, h) { var s = Math.min(w / ink.w, h / ink.h), iw = ink.w * s, ih = ink.h * s; return '<mask id="m' + uid + '" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><image href="' + ink.u + '" x="' + (60 - iw / 2).toFixed(1) + '" y="' + (y + (h - ih) / 2).toFixed(1) + '" width="' + iw.toFixed(1) + '" height="' + ih.toFixed(1) + '" preserveAspectRatio="none" style="image-rendering:pixelated"/></mask>'; };
  var dt = got ? date : "";
  if (k === "circle" || k === "seal") {
    o += '<defs><path id="ta' + uid + '" d="M17 60A43 43 0 0 1 103 60"/><path id="tb' + uid + '" d="M10 60A50 50 0 0 0 110 60"/>' + mask(0, 36, 50, 36) + '</defs>';
    o += '<circle cx="60" cy="60" r="57"' + F + ' stroke-width="3"' + dash + '/><circle cx="60" cy="60" r="39"' + F + ' stroke-width="1.6"/>';
    if (k === "seal") for (var j = 0; j < 24; j++) { var an = j * Math.PI / 12; o += '<circle cx="' + (60 + 53.5 * Math.cos(an)).toFixed(1) + '" cy="' + (60 + 53.5 * Math.sin(an)).toFixed(1) + '" r="0.9" fill="' + c + '"/>'; }
    o += stpOnArc(ar, "ta" + uid, 12, 92, "sa", 1) + stpOnArc(en, "tb" + uid, 8.6, 106, "se") + '<circle cx="14" cy="60" r="1.8" fill="' + c + '"/><circle cx="106" cy="60" r="1.8" fill="' + c + '"/>';
    o += img(0, 36, 50, 36) + (dt ? stpTxt(dt, 60, 84, 6.5, 50, "sd") : "");
  } else if (k === "oval") {
    o += '<defs><path id="ta' + uid + '" d="M17 60A43 34 0 0 1 103 60"/><path id="tb' + uid + '" d="M10 60A50 41 0 0 0 110 60"/>' + mask(0, 42, 56, 30) + '</defs>';
    o += '<ellipse cx="60" cy="60" rx="57" ry="47"' + F + ' stroke-width="3"' + dash + '/><ellipse cx="60" cy="60" rx="40" ry="31"' + F + ' stroke-width="1.6"/>';
    o += stpOnArc(ar, "ta" + uid, 11.5, 86, "sa", 1) + stpOnArc(en, "tb" + uid, 8.2, 100, "se");
    o += img(0, 42, 56, 30) + (dt ? stpTxt(dt, 60, 83, 6, 44, "sd") : "");
  } else if (k === "rect") {
    o += '<defs>' + mask(0, 32, 76, 46) + '</defs><rect x="5" y="12" width="110" height="96" rx="6"' + F + ' stroke-width="3"' + dash + '/><rect x="11" y="18" width="98" height="84" rx="3"' + F + ' stroke-width="1.2"/>';
    o += '<path d="M11 31H109M11 84H109"' + F + ' stroke-width="1.2"/>' + stpTxt(ar, 60, 28.5, 11, 88, "sa", 1) + img(0, 34, 76, 46) + stpTxt(en, 60, 93, 8.4, 90, "se") + (dt ? stpTxt(dt, 60, 100.5, 6, 60, "sd") : "");
  } else {
    o += '<defs>' + mask(0, 34, 62, 44) + '</defs><path d="M33 6H87L115 60 87 114H33L5 60Z"' + F + ' stroke-width="3" stroke-linejoin="round"' + dash + '/><path d="M37 13H83L108 60 83 107H37L12 60Z"' + F + ' stroke-width="1.2" stroke-linejoin="round"/>';
    o += stpTxt(ar, 60, 29, 11, 56, "sa", 1) + img(0, 34, 62, 44) + stpTxt(en, 60, 90, 7.6, 66, "se") + (dt ? stpTxt(dt, 60, 99, 6, 40, "sd") : "");
  }
  return o + '</svg>';
}
var STP_UID = 0;
/* a rubber stamp: the landmark engraved in ink, worn ink, a slight tilt */
function stampArt2(kind, id, big) {
  var lm = kind === "l", d = lm ? LMX[id] : PL[id], i = lm ? LMX_ORDER.indexOf(id) : PL_ORDER.indexOf(id);
  var got = lm ? S.lmx && S.lmx[id] : S.stamps && S.stamps[id], c = got ? (lm ? STP_INK[i % STP_INK.length] : d.ink) : "#b9bccb";
  var shp = STP_SHAPES[(i + (lm ? 2 : 0)) % STP_SHAPES.length], r = big ? -4 : ((i * 37 + (lm ? 11 : 0)) % 17) - 8;
  var fx = got && !(S.stampFx && S.stampFx[kind + id]);
  var date = got ? String(got).replace(/^(\d{4})-(\d\d)-(\d\d)$/, "$3.$2.$1") : "";
  return '<div class="stp sh-' + shp + (got ? " got" : "") + (fx ? " thunk" : "") + '" data-stp="' + kind + id + '" style="--sc:' + c + ';--r:' + r + 'deg;--grain:url(' + stpGrain() + ')" role="img" aria-label="' + esc(d.n) + (got ? " stamp, " + got : " (not yet)") + '">' +
    '<div class="stpi">' + stpSVG(shp, c, got, d.ar, lm ? d.n.replace(/ Castle$| Hot Springs$| Reserve$| Oasis$/, "") : d.n, date, stpInk(kind, id), ++STP_UID) + (got ? "" : '<span class="stl">' + ic("lock") + '</span>') + '</div></div>';
}
stampArt = function (id, big) { return stampArt2("c", id, big); };
function passportHTML(focus) {
  var nc = Object.keys(S.stamps || {}).length, nl = Object.keys(S.lmx || {}).length, h = atHere(), id = focus || plCur();
  var page = JP.tab === "l" ? LMX_ORDER.map(function (k) { return '<button class="passs' + (h.lm === k ? " cur" : "") + '" data-jgo="lm:' + k + '" aria-label="' + esc(LMX[k].n) + '">' + stampArt2("l", k) + '</button>'; }).join("")
    : PL_ORDER.map(function (k) { return '<button class="passs' + (k === id && !h.lm ? " cur" : "") + '" data-jgo="' + k + '" aria-label="' + esc(PL[k].n) + '">' + stampArt2("c", k) + '</button>'; }).join("");
  var tasks = JP.tab === "l" ? (h.lm ? '<h3>Explorer stamp for ' + esc(LMX[h.lm].n) + '</h3><p class="k">Hear its ' + LMX[h.lm].w.length + ' words in the panel above.</p>' : '<p class="k">Travel to a landmark and hear its words to collect its explorer stamp.</p>')
    : '<h3>To stamp ' + esc(PL[id].n) + '</h3>' + (plOpen(id) ? '<ul class="ptask">' + stampTasks(id).map(function (t) { return '<li class="' + (t[3] ? "ok" : "") + '">' + ic(t[3] ? "check" : "clock") + '<span>' + esc(t[1]) + '</span><b>' + esc(t[2]) + '</b>' + (t[3] ? "" : t[0] === "r" ? '<a class="btn sm" href="#run">Play</a>' : t[0] === "t" ? '<a class="btn sm" href="#talk">Talk</a>' : "") + '</li>'; }).join("") + '</ul>' : '<p class="k">' + ic("lock") + ' Opens with chapter ' + (PL_ORDER.indexOf(id) + 1) + '.</p>');
  return '<div class="card pass2" id="jPass"><div class="pbook"><div class="pcover"><span class="pstar" aria-hidden="true"></span><div><b>Travel passport</b><span class="ar">جَواز السَّفَر</span><small>' + esc(S.name || "Nashmi traveller") + '</small></div></div>' +
    '<div class="chips ptabs"><button class="chipb' + (JP.tab === "c" ? " on" : "") + '" data-pt="c">Cities ' + nc + '/' + PL_ORDER.length + '</button><button class="chipb' + (JP.tab === "l" ? " on" : "") + '" data-pt="l">Landmarks ' + nl + '/' + LMX_ORDER.length + '</button></div>' +
    '<div class="ppage">' + page + '</div></div>' + tasks + '<p class="k">All ' + PL_ORDER.length + ' city stamps unlock the golden crown.</p></div>';
}
function jPassFx() {
  $$(".stp.thunk").forEach(function (el, i) { var k = el.getAttribute("data-stp"); S.stampFx = S.stampFx || {}; S.stampFx[k] = 1; setTimeout(function () { FX.play("badge"); }, 300 + i * 250); });
  save();
}

/* ---------- the page ---------- */
VIEWS.journey = function () {
  return '<h1>Jordan Journey <span class="ar" style="font-size:1.2rem">رِحْلِة الأُرْدُن</span></h1>' + atHTML() + jPanelHTML() + passportHTML();
};
function jRefresh(scroll) {
  var pn = $("#jPanel"); if (pn) { var d = document.createElement("div"); d.innerHTML = jPanelHTML(); pn.replaceWith(d.firstChild); }
  var ps = $("#jPass"); if (ps) { var d2 = document.createElement("div"); d2.innerHTML = passportHTML(); ps.replaceWith(d2.firstChild); jPassFx(); }
  fillTL(MAIN); wWatch(MAIN); atRefresh();
}
/* called when a trip ends */
function jArrive(t, chapter) {
  var lm = String(t).indexOf("lm:") === 0;
  if (lm) { S.at = "lm:" + t.slice(3) + "@" + (S.place || "auto"); S.lmv = S.lmv || {}; if (!S.lmv[t.slice(3)]) S.lmv[t.slice(3)] = today(); }
  else { S.place = t === plLatest() ? "auto" : t; S.at = ""; }
  save(); applyPlace(); jRefresh();
  if (ATL.el && !chapter) atSheet(t);
}
VIEWS.journey.after = function () {
  wWatch(MAIN); jPassFx();
  MAIN.onclick = function (e) {
    var s = e.target.closest("button[data-season]"); if (s) { S.season = s.getAttribute("data-season"); save(); FX.play("flip"); applyPlace(); jRefresh(); return; }
    var pt = e.target.closest("[data-pt]"); if (pt) { JP.tab = pt.getAttribute("data-pt"); FX.play("tap"); var ps = $("#jPass"), d = document.createElement("div"); d.innerHTML = passportHTML(); ps.replaceWith(d.firstChild); fillTL($("#jPass")); jPassFx(); return; }
    var g = e.target.closest("[data-jgo]"); if (g) {
      var t = g.getAttribute("data-jgo"), h = atHere(), isHere = t.indexOf("lm:") === 0 ? h.lm === t.slice(3) : !h.lm && h.id === t; if (isHere) { FX.play("tap"); var pn = $("#jPanel"); if (pn) pn.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      var vp = ATL.el && ATL.el.vp; if (!vp) return;
      var r = vp.getBoundingClientRect(), vis = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (vis < r.height * 0.7) { vp.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(function () { atGoTo(t); }, 420); } else atGoTo(t);
      return;
    }
    var w = e.target.closest("[data-w]"); if (w) { var cur = plCur(), i = +w.getAttribute("data-w"); try { speak(PL[cur].words[i][0]); } catch (x) { } w.classList.add("on"); if (plOpen(cur)) { stampHeard(cur, i); var ps2 = $("#jPass"); if (ps2 && S.stamps && S.stamps[cur]) jRefresh(); } return; }
    var lw = e.target.closest("[data-lw]"); if (lw) {
      var h2 = atHere(); if (!h2.lm) return; var L = LMX[h2.lm], k = +lw.getAttribute("data-lw"); try { speak(L.w[k][0]); } catch (x) { } lw.classList.add("on");
      S.lmw = S.lmw || {}; var a = S.lmw[h2.lm] = S.lmw[h2.lm] || []; if (a.indexOf(k) < 0) { a.push(k); save(); }
      if (a.length >= L.w.length && !(S.lmx && S.lmx[h2.lm])) { S.lmx = S.lmx || {}; S.lmx[h2.lm] = today(); save(); coins(20, "explorer stamp"); FX.play("level"); try { confetti(60); } catch (x) { } JP.tab = "l"; setTimeout(jRefresh, 500); }
      return;
    }
  };
  try { atInit(); } catch (err) { console.error(err); }
  cleanup = function () { MAIN.onclick = null; atKill(); };
};
