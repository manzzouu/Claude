/* PXWORLD: the places drawn in pixel art. Each place still has three looping layers (far hills, the middle
   distance with its landmarks, and the street) plus a pixel sky; they replace the vector tiles. */
"use strict";

/* ---------- skies: colour bands from top to horizon ---------- */
var PXSKY = {
  day: ["#4b8fd6", "#5b9ddc", "#6daae2", "#80b8e8", "#94c6ec", "#a9d3f0", "#bfdff2", "#d4e9f3"],
  warm: ["#4a8ad2", "#5f9cdb", "#7bb0e3", "#98c3ea", "#b5d3ec", "#d2dfe6", "#ecdfcf", "#f8d6b4"],
  sunset: ["#34428f", "#4c4aa0", "#6b52ac", "#9459ad", "#c063a4", "#e77594", "#f8907f", "#ffad74", "#ffcb78"],
  winter: ["#7b8fae", "#8799b5", "#95a5bf", "#a4b2c8", "#b4c0d1", "#c4cdda", "#d3dae3", "#e2e7ec"],
  autumn: ["#5b85c7", "#6e95cd", "#86a6d2", "#a1b6d6", "#bcc4d4", "#d6cbc4", "#efc9a2", "#ffc58c"],
  lilac: ["#6f86d8", "#8090dc", "#9a9fe0", "#b3ade3", "#c8b8e6", "#dcc4e4", "#efcfd8", "#ffd8c4"],
  desert: ["#3f86d4", "#5397da", "#6aa8df", "#86b9e3", "#a5c9e4", "#c5d6e0", "#e6dccf", "#f7d8b4"],
  dusk: ["#2f4a9a", "#4a62ad", "#6a7cbd", "#9393c6", "#c2a4c4", "#e7b2ad", "#f7c09a", "#ffd08e"],
  night: ["#0b0d26", "#0e1230", "#12173a", "#161d45", "#1b2350", "#202a5a", "#263263", "#2d3a6b"],
  candle: ["#0a0a1f", "#0d0d26", "#110f2d", "#151234", "#1a153a", "#201840", "#271c44", "#2f2048"]
};
function pxSkyKey(id, sk) {
  var P = PL[id];
  if (id === "stars") return "night"; if (id === "petranight") return "candle";
  if (P.sunset) return "sunset";
  if (sk === "winter" && P.snowy) return "winter";
  if (sk === "autumn" && P.leafy) return "autumn";
  if (id === "deadsea") return "lilac"; if (id === "rum" || id === "petra") return "desert"; if (id === "aqaba") return "warm";
  return "day";
}
function pxHaze(id, sk) { var b = PXSKY[pxSkyKey(id, sk)]; return b[b.length - 2]; }
var PXCACHE = {};
function pxSkyURL(key) {
  var ck = "sky-" + key; if (PXCACHE[ck]) return PXCACHE[ck];
  var b = PXSKY[key], g = new PX(64, PXH), bh = Math.ceil(PXH * 0.86 / b.length);
  for (var i = 0; i < b.length; i++) g.r(0, i * bh, 64, bh + 1, b[i]);
  g.r(0, b.length * bh, 64, PXH, b[b.length - 1]);
  for (i = 1; i < b.length; i++) { g.dith(0, i * bh - 2, 64, 1, b[i]); g.dith(0, i * bh, 64, 1, b[i - 1], 1); g.dith4(0, i * bh + 1, 64, 1, b[i - 1]); }
  if (key === "night" || key === "candle") {
    var r = rng(key.length * 7);
    for (i = 0; i < 70; i++) g.p(Math.floor(r() * 64), Math.floor(r() * 80), r() < 0.25 ? "#ffe6b0" : r() < 0.5 ? "#9fb0ff" : "#ffffff");
    for (i = 0; i < 6; i++) { var sx = Math.floor(r() * 62) + 1, sy = Math.floor(r() * 60) + 1; g.p(sx, sy, "#ffffff"); g.p(sx - 1, sy, "#7f8ad0"); g.p(sx + 1, sy, "#7f8ad0"); g.p(sx, sy - 1, "#7f8ad0"); g.p(sx, sy + 1, "#7f8ad0"); }
  }
  return PXCACHE[ck] = g.url();
}
function pxSunURL(low) {
  var ck = "sun" + (low ? 1 : 0); if (PXCACHE[ck]) return PXCACHE[ck];
  var g = new PX(30, 30), c = low ? ["#ffe6a0", "#ffc870", "#ffa860"] : ["#fffbe6", "#fff1b8", "#ffe28a"];
  g.disc(15, 15, 14, low ? "rgba(255,190,120,.25)" : "rgba(255,255,230,.22)"); g.disc(15, 15, 11, low ? "rgba(255,200,140,.35)" : "rgba(255,255,230,.35)");
  g.disc(15, 15, 8, c[2]); g.disc(14, 14, 7, c[1]); g.disc(13, 13, 4, c[0]);
  return PXCACHE[ck] = g.url();
}
function pxMoonURL() {
  if (PXCACHE.moon) return PXCACHE.moon;
  var g = new PX(24, 24); g.disc(12, 12, 11, "rgba(255,240,200,.18)"); g.disc(12, 12, 8, "#fff3cc"); g.disc(15, 10, 7, "rgba(0,0,0,0)");
  g.g.globalCompositeOperation = "destination-out"; g.disc(16, 10, 7, "#000"); g.g.globalCompositeOperation = "source-over";
  g.p(8, 14, "#e6d9a8"); g.p(9, 17, "#e6d9a8"); g.p(7, 11, "#e6d9a8");
  return PXCACHE.moon = g.url();
}
function pxCloudsURL(key) {
  var ck = "cl-" + key; if (PXCACHE[ck]) return PXCACHE[ck];
  var g = new PX(640, 44), c = key === "sunset" ? ["#ffe2cc", "#f9b8b4", "#d98aa8"] : key === "winter" ? ["#eef1f5", "#d2d9e2", "#b3bdca"] : key === "dusk" ? ["#ffe6d2", "#e9c0c8", "#b9a0c8"] : ["#ffffff", "#e3f0f8", "#bcd6ea"];
  [[40, 22, 1], [190, 14, 0.8], [330, 26, 1.15], [500, 16, 0.9], [610, 30, 0.6]].forEach(function (q) { pxCloud(g, q[0], q[1], q[2], c[0], c[1], c[2]); });
  return PXCACHE[ck] = g.url();
}

/* ---------- tiles: one pixel image per place, layer and season ---------- */
var PXL = {};
function pxTile(id, li, sk) {
  var key = id + "-" + li + "-" + sk; if (PXCACHE[key]) return PXCACHE[key];
  var P = PL[id], W = Math.round(P.tw[li] / PXU), g = new PX(W, PXH), keep = SZK, keepSZ = SZ, r = rng(31 + li * 101 + id.length * 7);
  SZK = sk; SZ = seasonPal(id, sk);
  g.hz = pxHaze(id, sk);
  try { PXL[id][li](g, W, r); } catch (e) { if (window.console) console.warn("pixel tile", id, li, e); }
  if (sk === "winter" && P.snowy) pxSnow(g, li + 3);
  if (P.sunset) pxGrade(g, function (R, G, B) { return [Math.min(255, R * 0.92 + 22), G * 0.82 + 8, B * 0.8 + 18]; });
  if (P.night) pxGrade(g, P.dim ? function (R, G, B) { return [R * 0.46 + 12, G * 0.34 + 8, B * 0.4 + 24]; } : function (R, G, B) { return [R * 0.3 + 10, G * 0.32 + 14, B * 0.48 + 34]; });
  g.lights.forEach(function (fn) { try { fn(g); } catch (e) { } });
  SZK = keep; SZ = keepSZ;
  return PXCACHE[key] = g.url();
}
var _tileSVGv = tileSVG;
tileSVG = function (id, li, sk, k) {
  if (!PXL[id]) return _tileSVGv(id, li, sk, k);
  var w = Math.round(PL[id].tw[li] * k);
  return '<img class="pxt" src="' + pxTile(id, li, sk) + '" width="' + w + '" height="' + Math.round(WH * k) + '" alt="" draggable="false">';
};
layerHTML = function (id, li, sk, k, js) {
  var w = Math.round(PL[id].tw[li] * k), t = tileSVG(id, li, sk, k), n = Math.max(2, Math.ceil(1500 / w) + 1), o = "";
  for (var i = 0; i < n; i++) o += t;
  return '<div class="wl wl' + li + '"><div class="ws' + (js ? " jsx" : "") + '" style="animation-duration:' + n1(PL[id].tw[li] / SPD[li]) + 's;--tw:-' + w + 'px">' + o + '</div></div>';
};
var _skyHTMLv = skyHTML;
skyHTML = function (id, k, sk) {
  if (!PXL[id]) return _skyHTMLv(id, k, sk);
  var P = PL[id], key = pxSkyKey(id, sk), s = n1(PXU * k), o = '<div class="pxsky" style="background-image:url(' + pxSkyURL(key) + ');background-size:' + n1(64 * PXU * k) + 'px 100%"></div>';
  if (P.night) {
    o += '<img class="wcel moon pxcel" src="' + pxMoonURL() + '" style="width:' + n1(24 * PXU * k) + 'px" alt="">';
    var r = rng(5), tw = "";
    for (var i = 0; i < 14; i++) tw += '<i class="pxtw" style="left:' + n1(r() * 100) + '%;top:' + n1(r() * 55) + '%;width:' + s + 'px;height:' + s + 'px;animation-delay:' + n1(r() * 3) + 's"></i>';
    return o + tw;
  }
  o += '<img class="wcel sun pxcel' + (P.sunset ? " low" : "") + '" src="' + pxSunURL(P.sunset) + '" style="width:' + n1(30 * PXU * k) + 'px;top:' + (P.sunset ? "34%" : "6%") + '" alt="">';
  var cw = Math.round(1600 * k), cl = '<img class="pxt" src="' + pxCloudsURL(key) + '" width="' + cw + '" height="' + Math.round(110 * k) + '" alt="">';
  o += '<div class="wclouds"><div class="ws" style="animation-duration:180s;--tw:-' + cw + 'px">' + cl + cl + '</div></div>';
  return o;
};
var _applyPlaceV = applyPlace;
applyPlace = function () {
  var id = plCur(); if (!PXL[id]) return _applyPlaceV();
  var sk = seasonFor(id); document.body.setAttribute("data-place", id);
  var bg = $("#wbg");
  if (!bg) { bg = document.createElement("div"); bg.id = "wbg"; bg.setAttribute("aria-hidden", "true"); document.body.insertBefore(bg, document.body.firstChild); }
  var key = id + sk;
  if (bg.getAttribute("data-p") !== key) { bg.setAttribute("data-p", key); bg.innerHTML = ""; bg.style.backgroundImage = "url(" + pxTile(id, 0, sk) + ")"; }
};
/* people and cars at one art pixel per scene pixel */
var AVU = 75 / 120;   /* avatar viewBox units to scene units */
runnerHTML = function (k) {
  var A = S.av || AV0, ah = FH * PXU * k, pet = A.pet && A.pet !== "none" ? '<div class="wpet" style="width:' + n1(70 * k) + 'px">' + petSVG(A.pet) + '</div>' : "";
  return '<div class="wrunner" style="bottom:' + n1((WH - 258 - 1.5) * k) + 'px;height:' + n1(ah) + 'px">' + pet + '<div class="wbody" style="width:' + n1(FW * PXU * k) + 'px">' + avatarSVG(A, "run") + '</div></div>';
};
guideHTML = function (k) { return '<div class="wguide" style="width:' + n1(FW * PXU * k) + 'px;bottom:' + n1((WH - 258 - 1.5) * k) + 'px">' + avatarSVG(guideAv(), "idle") + '</div><div class="wbub" hidden></div>'; };
var _actorsV = actorsHTML;
actorsHTML = function (id, k) {
  if (!PXL[id]) return _actorsV(id, k);
  return PL[id].A().map(function (a) {
    var vb = a.s.match(/viewBox="([^"]+)"/), q = vb ? vb[1].split(/\s+/).map(Number) : [0, 0, 100, 50], u = /pxav/.test(a.s) ? AVU : 1, w = q[2] * u * k, h = q[3] * u * k;
    if ((/class="(pet|svgv)/.test(a.s) && !/pxpet|pxsheet/.test(a.s)) || (a.y < 240 && a.d !== "shoot" && !/pxbirds/.test(a.s))) { w = a.w * k; h = w * q[3] / q[2]; }
    if (a.d === "shoot") return '<div class="wa shoot" style="animation-duration:' + a.t + 's;animation-delay:-' + a.l + 's;top:' + (6 + a.l * 4) + '%"><div class="wai" style="width:' + n1(w) + 'px">' + a.s + '</div></div>';
    return '<div class="wa ' + a.d + '" style="animation-duration:' + a.t + 's;animation-delay:-' + a.l + 's;bottom:' + n1((WH - a.y) * k) + 'px"><div class="wai" style="width:' + n1(w) + 'px;height:' + n1(h) + 'px">' + a.s + '</div></div>';
  }).join("");
};
/* once the pixel fonts arrive, redraw anything drawn with the fallback font */
if (document.fonts && document.fonts.load) {
  Promise.all([document.fonts.load("700 11px Handjet", "كنافة"), document.fonts.load("700 11px Handjet", "Amman")]).then(function () {
    var had = Object.keys(PXCACHE).length; if (!had) return;
    Object.keys(PXCACHE).forEach(function (k) { if (/^[a-z]+-\d-/.test(k)) delete PXCACHE[k]; });
    try { var bg = $("#wbg"); if (bg) bg.removeAttribute("data-p"); applyPlace(); if (/^#?(home|journey|run|talk|)$/.test(location.hash.replace("#", ""))) route(); } catch (e) { }
  }).catch(function () { });
}

/* ================= AMMAN ================= */
function amFar(g, W, r) {
  pxHillCity(g, W, 58, 10, 11, STONE.cream, [g.hz, 0.5], { f1: 2, f2: 5, trees: 0.08, minarets: [120, 410] });
  /* the twin towers and a tall hotel on the far ridge */
  g.haze = [g.hz, 0.45];
  [[470, 7, 34], [480, 7, 31], [530, 9, 24]].forEach(function (t) { g.r(t[0], 54 - t[2], t[1], t[2], "#a9bcd2"); for (var y = 56 - t[2]; y < 54; y += 3) g.r(t[0] + 1, y, t[1] - 2, 1, "#8ea3bd"); g.r(t[0] + t[1] - 2, 54 - t[2], 2, t[2], "#93a7c0"); });
  g.haze = null;
  pxHillCity(g, W, 76, 9, 23, STONE.sand, [g.hz, 0.25], { f1: 3, f2: 7, trees: 0.12, minarets: [260, 580] });
}
function amMid(g, W, r) {
  var hz = [g.hz, 0.18], L = pxLeaf();
  g.haze = hz;
  /* Citadel hill with the Temple of Hercules */
  for (var x = 0; x < 170; x++) { var y = Math.round(40 + 0.0022 * Math.pow(x - 80, 2) * 1.6); g.r(x, y, 1, PXH, "#d7b98c"); if (x % 3 === 0) g.p(x, y + 1, "#e9d0a4"); }
  pxHillCity(g, 170, 64, 3, 5, STONE.sand, null, { trees: 0.18 });
  g.r(46, 36, 52, 3, "#ead6ae"); g.r(46, 39, 52, 1, "#b99a6c");
  [52, 64, 76].forEach(function (cx, i) { var h = i === 2 ? 14 : 22; g.r(cx, 36 - h, 5, h, "#f1e1bf"); g.r(cx + 3, 36 - h, 2, h, "#c9ad7f"); g.r(cx - 1, 36 - h - 2, 7, 2, "#e6d1a8"); });
  g.r(50, 12, 26, 3, "#efdcb6"); g.r(50, 15, 26, 1, "#c4a77a");
  g.r(108, 28, 18, 10, "#e3cba0"); g.dome(117, 28, 7, 6, "#cdb187"); g.r(115, 31, 3, 5, "#6b5a48");
  /* Roman theatre cut into the hill */
  var cx0 = 236;
  for (x = 170; x < 310; x++) { var yy = Math.round(46 + 0.0016 * Math.pow(x - 236, 2) * 2); g.r(x, yy, 1, PXH, "#d4b385"); }
  for (var t = 0; t < 12; t++) { var tw = 30 + t * 6, ty = 90 - t * 3.6; g.r(cx0 - tw / 2, ty, tw, 2, t % 2 ? "#ead2a4" : "#f3dfb6"); g.r(cx0 - tw / 2, ty + 2, tw, 1, "#c9a878"); }
  for (var a = -2; a <= 2; a++) g.line(cx0 + a * 4, 90, cx0 + a * 18, 50, "#b8956a");
  g.r(cx0 - 26, 88, 52, 6, "#e2c597"); for (x = cx0 - 24; x < cx0 + 24; x += 5) g.r(x, 89, 2, 4, "#b8956a");
  /* the giant flag on its pole */
  g.r(330, 6, 1, 90, "#d9dbe2"); g.p(330, 5, "#e7c03a"); pxFlag(g, 331, 7, 26);
  /* blue-domed mosque with a minaret */
  var mx = 440;
  g.r(mx - 22, 62, 44, 32, "#efe6d4"); g.r(mx - 22, 62, 1, 32, "#fbf6ea"); g.r(mx + 20, 62, 2, 32, "#cfc4ae");
  for (var k2 = 0; k2 < 4; k2++) { g.r(mx - 17 + k2 * 10, 70, 4, 9, "#3b5a8a"); g.r(mx - 17 + k2 * 10, 69, 4, 1, "#3b5a8a"); g.p(mx - 16 + k2 * 10, 68, "#3b5a8a"); }
  g.r(mx - 14, 58, 28, 4, "#e6dcc6");
  g.dome(mx, 58, 15, 15, "#2f63c8"); g.dome(mx - 3, 57, 9, 12, "#4a7ed8"); g.r(mx - 8, 50, 2, 6, "#7aa4ee"); g.r(mx - 15, 56, 30, 1, "#e7c03a"); g.vl(mx, 38, 43, "#55524e"); g.p(mx + 1, 38, "#e7c03a"); g.p(mx + 2, 39, "#e7c03a"); g.p(mx + 1, 40, "#e7c03a");
  g.r(mx + 30, 22, 5, 72, "#f1e9da"); g.r(mx + 33, 22, 2, 72, "#d3c8b2"); g.r(mx + 29, 40, 7, 2, "#ddd2bc"); g.r(mx + 29, 60, 7, 2, "#ddd2bc"); g.r(mx + 30, 16, 5, 6, "#2f63c8"); g.r(mx + 32, 12, 1, 4, "#55524e"); g.p(mx + 32, 11, "#e7c03a");
  /* apartment blocks in the middle distance */
  var blocks = [[150, 26, 40], [176, 18, 30], [296, 30, 46], [352, 26, 52], [378, 30, 38], [480, 26, 44], [506, 32, 58], [538, 24, 40], [562, 30, 50], [592, 26, 36], [616, 24, 46]];
  blocks.forEach(function (b, i) {
    var bx = b[0], bw = b[1], bh = b[2], top = 96 - bh, c = ["#f3e6cf", "#ecdcbf", "#f7efe0", "#e6d3b2"][i % 4];
    g.r(bx, top, bw, bh, c); g.r(bx, top, 1, bh, lt(c, 0.3)); g.r(bx + bw - 3, top, 3, bh, dk(c, 0.14));
    for (var wy = top + 3; wy < 94; wy += 5) for (var wx = bx + 2; wx < bx + bw - 4; wx += 4) if (r() < 0.85) { g.r(wx, wy, 2, 2, r() < 0.15 ? "#c3a77c" : "#5a6676"); }
    g.r(bx - 1, top - 1, bw + 2, 1, lt(c, 0.2));
    for (var q = 0; q < Math.floor(bw / 9); q++) { var qx = bx + 2 + q * 9; if (r() < 0.6) { g.r(qx, top - 4, 4, 3, "#e9e9e4"); g.r(qx + 3, top - 4, 1, 3, "#b9b6ae"); } else { g.r(qx + 1, top - 3, 3, 2, "#dcdad4"); g.vl(qx + 2, top - 6, top - 3, "#77746f"); } }
  });
  [[200, 96], [286, 96], [400, 96], [470, 96], [600, 96]].forEach(function (c) { pxTree(g, c[0], c[1], 1.1, "cypress", r); });
  g.haze = null;
}
function amStreet(g, W, r) {
  pxStreet(g, W);
  pxBld(g, { x: 4, w: 68, h: 70, st: "sand", bal: 1, vine: 1, ac: 1, roof: { tanks: 2, dish: 1 }, shop: { t: "كنافة", c: "#c8322f", goods: "knafeh", awn: "#c8322f", crate: 0 } }, r);
  pxBld(g, { x: 74, w: 60, h: 92, st: "cream", ac: 1, bars: 1, roof: { tanks: 2, solar: 1 }, shop: { t: "فلافل وحمص", c: "#2f9a54", goods: "falafel", fridge: 1, ts: 10 } }, r);
  /* the rainbow stairs between the houses */
  pxStone(g, 134, 44, 40, 56, STONE.pink, r); g.r(134, 44, 40, 56, "rgba(60,40,50,.28)");
  var stc = ["#e0312b", "#ff8a1f", "#ffd23f", "#2fae5a", "#1fc1b6", "#2b6fd8", "#7b5cff", "#ff3d8b", "#e0312b", "#ff8a1f", "#ffd23f", "#2fae5a", "#1fc1b6", "#2b6fd8"];
  stc.forEach(function (c, i) { var sx = 170 - 14 - i * 2, sy = PXG - 3 - i * 3; g.r(sx, sy, 14, 3, dk(c, 0.25)); g.r(sx, sy, 14, 1, lt(c, 0.3)); g.r(sx, sy + 1, 14, 1, c); });
  g.line(170, PXG - 10, 170 - 2 * stc.length, PXG - 10 - 3 * stc.length, "#3a3438"); g.vl(170, PXG - 10, PXG - 3, "#3a3438"); g.vl(170 - 2 * stc.length, PXG - 10 - 3 * stc.length, PXG - 3 * stc.length, "#3a3438");
  pxPlant(g, 133, PXG, "#c8643a"); pxPlant(g, 172, PXG, "#2f6fd1");
  pxBld(g, { x: 174, w: 64, h: 66, st: "pink", arch: 1, roof: { plants: 1, room: 1 }, shop: { t: "قهوة", c: "#7a4a2a", goods: "coffee", awn: "#7a4a2a", ts: 12 } }, r);
  /* coffee table */
  g.r(242, PXG - 7, 12, 1, "#f1ece2"); g.r(247, PXG - 6, 2, 6, "#3a3d44"); g.r(244, PXG - 9, 3, 2, "#ffffff"); g.r(250, PXG - 9, 2, 2, "#ffffff"); g.p(245, PXG - 9, "#7a4a2a");
  g.r(238, PXG - 5, 3, 5, "#c8322f"); g.r(256, PXG - 5, 3, 5, "#c8322f");
  /* kaak cart */
  var kx = 268; g.r(kx, PXG - 16, 22, 9, "#f2c230"); g.r(kx, PXG - 16, 22, 1, "#ffe07a"); g.r(kx + 21, PXG - 16, 1, 9, "#c8981f"); g.r(kx - 1, PXG - 18, 24, 2, "#c8322f");
  g.vl(kx + 1, PXG - 30, PXG - 18, "#4a4d55"); g.vl(kx + 20, PXG - 30, PXG - 18, "#4a4d55"); g.r(kx - 3, PXG - 32, 28, 3, "#2f8a4a"); g.r(kx - 3, PXG - 32, 28, 1, "#4fb06a");
  [kx + 5, kx + 11, kx + 17].forEach(function (cx) { g.ell(cx, PXG - 22, 3, 2, "#c98a3e"); g.ell(cx, PXG - 22, 1, 0, "#f2c230"); g.p(cx - 1, PXG - 24, "#fff3d0"); });
  g.text("كعك", kx + 11, PXG - 12, 9, "#7a4a1a"); g.disc(kx + 5, PXG - 3, 2, "#2b2d33"); g.disc(kx + 17, PXG - 3, 2, "#2b2d33"); g.p(kx + 5, PXG - 3, "#b8bcc6"); g.p(kx + 17, PXG - 3, "#b8bcc6");
  pxTraffic(g, 298, PXG);
  pxBld(g, { x: 304, w: 64, h: 78, st: "white", bal: 1, ac: 1, roof: { tanks: 1, dish: 1, ant: 1 }, shop: { t: "حلويات", c: "#2e6db4", goods: "sweets", ts: 12 } }, r);
  pxBunting(g, 304, 368, 40, r);
  pxBld(g, { x: 370, w: 52, h: 56, st: "cream", roof: { plants: 1, tanks: 1 }, shop: { t: "عصير", c: "#e07a2a", goods: "juice", fridge: 1, crate: 1, doorLeft: 1 } }, r);
  pxTree(g, 434, PXG, 1.25, "", r); pxBench(g, 442, PXG);
  pxBld(g, { x: 462, w: 60, h: 86, plain: "#eceef0", ac: 1, roof: { tanks: 2, dish: 1, ant: 1 }, shop: { t: "صيدلية", c: "#2f9a54", goods: "pharmacy", cross: 1, ts: 10, tx: -4 } }, r);
  /* a planter and pigeons */
  g.r(526, PXG - 4, 20, 4, "#bfa682"); g.r(526, PXG - 4, 20, 1, "#d8c4a0"); pxBush(g, 536, PXG - 4, 18, r);
  [[530, 0], [538, 1], [545, 0]].forEach(function (q) { var px0 = q[0], py0 = PXG + 2 + q[1]; g.r(px0, py0 - 2, 3, 2, "#8f95a8"); g.p(px0 + 2, py0 - 3, "#6a7084"); g.p(px0 + 3, py0 - 3, "#e7a03a"); g.p(px0, py0 - 2, "#b4b9c8"); });
  pxBld(g, { x: 550, w: 62, h: 70, st: "sand", arch: 1, shut: "#2f8f5a", roof: { tanks: 1, plants: 1 }, shop: { t: "مكتبة", c: "#6a4fd8", goods: "books", crate: 1 } }, r);
  pxBld(g, { x: 614, w: 62, h: 96, st: "cream", bal: 1, ac: 1, vine: 1, roof: { tanks: 2, solar: 1, dish: 1 }, shop: { t: "مخبز", c: "#b8582f", goods: "bakery", awn: "#e7c03a" } }, r);
  pxBld(g, { x: 678, w: 84, h: 60, st: "sand", ac: 1, bars: 1, roof: { tanks: 3, black: 1, dish: 1 }, shop: { t: "سوبرماركت", c: "#c8322f", goods: "market", shutter: 0, fridge: 1, ts: 10 } }, r);
  /* poles and cables */
  var poles = [72, 296, 458, 612], top = PXG - 74;
  poles.forEach(function (px0) { pxPole(g, px0, PXG + 4, 78); });
  var ys = [top + 3, top + 6];
  ys.forEach(function (yy, k) { g.wire(0, yy + 2, poles[0] - 4 + k * 9, yy, 4, PXC.wire); for (var i = 0; i < poles.length - 1; i++) g.wire(poles[i] - 4 + k * 9, yy, poles[i + 1] - 4 + k * 9, yy, 9, PXC.wire); g.wire(poles[poles.length - 1] - 4 + k * 9, yy, W, yy + 2, 4, PXC.wire); });
  g.wire(poles[1] + 3, top + 12, 330, 36, 3, PXC.wire); g.wire(poles[2] + 3, top + 12, 480, 20, 2, PXC.wire);
  if (typeof pxPersonAt === "function") {
    pxPersonAt(g, 246, PXG + 1, { head: "shemagh", skin: 3, top: "#5a4a3a", item: "tray" }, "idle");
    pxPersonAt(g, 292, PXG + 1, { head: "hatta", skin: 2, top: "#2b4fa8", robe: 1 }, "idle");
    pxPersonAt(g, 448, PXG, { head: "hijab", hc: "#ff8fb0", skin: 1, top: "#7b5cff", item: "phone" }, "idle");
    pxCatAt(g, 520, PXG + 3, "#f0a04b");
  }
}
PXL.amman = [amFar, amMid, amStreet];
