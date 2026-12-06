/* PXPLACES: the other eight places in pixel art, plus their moving extras (carts, camels, boats, fish). */
"use strict";

/* ---------- shared landscape parts ---------- */
function pxColumn(g, x, top, by, pal, broken) {
  g.r(x - 3, by - 2, 7, 2, pal[2]); g.r(x - 3, by - 2, 7, 1, pal[0]);
  var t = broken ? top + broken : top;
  g.r(x - 2, t + 3, 5, by - t - 5, pal[1]); g.vl(x - 2, t + 3, by - 3, pal[0]); g.vl(x + 1, t + 3, by - 3, pal[2]); g.vl(x + 2, t + 3, by - 3, pal[3]); g.vl(x, t + 3, by - 3, lt(pal[1], 0.1));
  if (broken) { g.r(x - 2, t + 2, 5, 1, pal[2]); g.p(x - 1, t + 1, pal[1]); g.p(x + 1, t + 2, pal[3]); return; }
  g.r(x - 3, t, 7, 3, pal[1]); g.p(x - 3, t, pal[0]); g.p(x - 1, t + 1, pal[3]); g.p(x + 1, t + 1, pal[3]); g.p(x + 3, t, pal[2]); g.r(x - 4, t - 1, 9, 1, pal[0]);
}
function pxJebel(g, x0, w, top, by, c, r, o) {
  o = o || {}; var hi = lt(c, 0.18), sh = dk(c, 0.2), dd = dk(c, 0.38);
  var prof = []; for (var i = 0; i <= w; i++) { var t = i / w, e = Math.pow(Math.sin(t * Math.PI), 0.35); prof.push(Math.round(by - (by - top) * e - Math.sin(i * 0.7 + x0) * 1.5 - (r() < 0.04 ? 3 : 0))); }
  for (i = 0; i <= w; i++) {
    var x = x0 + i, y = prof[i]; g.r(x, y, 1, by - y + PXH, c);
    if (i < w * 0.3) g.r(x, y, 1, by - y, hi);
    if (i > w * 0.72) g.r(x, y, 1, by - y, sh);
    g.p(x, y, i < w / 2 ? lt(c, 0.3) : sh);
  }
  for (var k = 0; k < w / 4; k++) { var sx = x0 + 3 + Math.floor(r() * (w - 6)), sy = prof[Math.max(0, Math.min(w, sx - x0))] + 3, len = 6 + Math.floor(r() * (by - sy) * 0.8); g.vl(sx, sy, Math.min(by, sy + len), r() < 0.5 ? sh : dd); if (r() < 0.5) g.vl(sx + 1, sy + 2, Math.min(by, sy + len - 3), lt(c, 0.1)); }
  if (o.strata) for (var yy = top + 8; yy < by; yy += o.strata) for (i = 0; i <= w; i++) if (prof[i] < yy && (i + yy) % 7 > 1) g.p(x0 + i, yy, sh);
}
function pxDunes(g, W, base, amp, seed, c, o) {
  o = o || {}; var r = rng(seed), ph = r() * 6, hi = lt(c, 0.16), sh = dk(c, 0.12);
  for (var x = 0; x < W; x++) {
    var y = Math.round(base - amp * Math.abs(Math.sin(x / W * Math.PI * (o.n || 4) + ph)) - amp * 0.3 * Math.sin(x / 13 + ph));
    g.r(x, y, 1, PXH - y, c); g.p(x, y, hi);
    if (Math.cos(x / W * Math.PI * (o.n || 4) + ph) < 0) g.dith(x, y + 1, 1, 6, sh, x);
  }
  for (var i = 0; i < W / 6; i++) g.p(Math.floor(r() * W), base + Math.floor(r() * (PXH - base)), r() < 0.5 ? hi : sh);
}
function pxSea(g, W, y0, y1, cols, r) {
  var n = cols.length, bh = (y1 - y0) / n;
  for (var i = 0; i < n; i++) g.r(0, Math.round(y0 + i * bh), W, Math.ceil(bh) + 1, cols[i]);
  for (i = 0; i < W * (y1 - y0) / 40; i++) { var x = Math.floor(r() * W), y = Math.floor(y0 + 1 + r() * (y1 - y0 - 2)), l = 2 + Math.floor(r() * 5); g.r(x, y, l, 1, r() < 0.6 ? lt(cols[Math.min(n - 1, Math.floor((y - y0) / bh))], 0.35) : "#ffffff"); }
  g.r(0, y0, W, 1, lt(cols[0], 0.3));
}
function pxTent(g, x, by, w, lit) {
  var h = 16;
  g.poly([[x, by - h + 4], [x + w * 0.25, by - h], [x + w * 0.5, by - h + 3], [x + w * 0.75, by - h], [x + w, by - h + 4], [x + w + 2, by - h + 7], [x - 2, by - h + 7]], "#2d2526");
  for (var sx = x; sx < x + w; sx += 3) g.vl(sx, by - h + 5, by - h + 6, "#4a3d3c");
  g.r(x, by - h + 7, w, h - 7, "#3a302f");
  g.r(x + 3, by - h + 8, w - 6, h - 8, lit ? "#5a3a2a" : "#1f1a1a");
  for (var i = 0; i < w - 6; i += 2) g.r(x + 3 + i, by - 4, 2, 4, i % 4 ? "#c8322f" : "#f2c230");
  g.r(x + 3, by - 5, w - 6, 1, "#e9dcc0");
  [x + 1, x + Math.round(w / 2), x + w - 2].forEach(function (px0) { g.vl(px0, by - h + 4, by, "#6e4c33"); });
  if (lit) g.light(function (G) { G.r(x + 4, by - h + 9, w - 8, h - 14, "#c86a2a"); G.dith(x + 4, by - h + 9, w - 8, h - 14, "#f2a24a"); });
}
function pxFire(g, x, by) {
  g.r(x - 5, by - 2, 10, 2, "#5a3a24"); g.line(x - 5, by - 1, x + 4, by - 3, "#7a4e30"); g.r(x - 6, by - 1, 12, 1, "#8a8580");
  g.light(function (G) { G.dith(x - 10, by - 10, 20, 10, "rgba(255,160,70,.35)"); G.poly([[x - 4, by - 2], [x - 1, by - 12], [x + 1, by - 7], [x + 3, by - 10], [x + 4, by - 2]], "#ff8a1f"); G.poly([[x - 2, by - 2], [x, by - 8], [x + 2, by - 2]], "#ffd23f"); G.p(x, by - 4, "#fff6c8"); G.p(x + 3, by - 14, "#ffb347"); G.p(x - 3, by - 15, "#ff8a1f"); });
}
function pxRock(g, x, by, w, h, c) { g.dome(x, by, w, h, c); g.dome(x - 1, by - 1, Math.round(w * 0.6), Math.round(h * 0.6), lt(c, 0.15)); g.r(x - w, by, w * 2 + 1, 1, dk(c, 0.3)); }
function pxShrub(g, x, by) { var c = SZK === "winter" ? "#7a8a6a" : "#8a9a52"; for (var i = 0; i < 6; i++) g.line(x, by, x - 4 + i * 1.6, by - 3 - (i % 3), c); g.p(x - 1, by - 3, lt(c, 0.25)); g.p(x + 2, by - 4, lt(c, 0.25)); }
function pxUmbrella(g, x, by, c) { g.vl(x, by - 16, by, "#8a6a4a"); g.poly([[x - 9, by - 13], [x, by - 19], [x + 9, by - 13]], c || "#d9b46a"); for (var i = -8; i <= 8; i += 2) g.p(x + i, by - 12, dk(c || "#d9b46a", 0.25)); }
function pxLounger(g, x, by) { g.r(x, by - 3, 14, 1, "#f4f1ea"); g.line(x + 13, by - 3, x + 17, by - 7, "#f4f1ea"); g.p(x + 1, by - 2, "#8a8580"); g.p(x + 12, by - 2, "#8a8580"); g.r(x + 2, by - 4, 10, 1, "#2b6fd8"); }
function pxCandle(g, x, by) { g.r(x, by - 4, 3, 4, "#e9d6a8"); g.light(function (G) { G.r(x, by - 4, 3, 4, "#f2b24a"); G.r(x, by - 4, 3, 1, "#ffe7a0"); G.p(x + 1, by - 3, "#fff6d0"); G.p(x - 1, by, "rgba(255,180,90,.6)"); G.p(x + 3, by, "rgba(255,180,90,.6)"); }); }
function pxLantern(g, x, y) { g.vl(x, y - 3, y, "#3a3438"); g.r(x - 1, y, 3, 3, "#c9a26b"); g.light(function (G) { G.r(x - 1, y, 3, 3, "#ffd27a"); G.dith(x - 3, y - 1, 7, 5, "rgba(255,200,110,.5)"); }); }

/* ================= IRBID: student city at sunset ================= */
function irFar(g, W, r) {
  pxRidge(g, W, 56, 9, 3, mix(pxLeaf()[1], g.hz, 0.45), { f1: 2, f2: 5 });
  g.haze = [g.hz, 0.35];
  for (var x = 4; x < W; x += 5 + Math.floor(r() * 6)) pxTree(g, x, 66 + Math.floor(r() * 8), 0.45, r() < 0.5 ? "cypress" : "", r);
  /* Ajloun castle on its hill and the cable car */
  var cx = 420; g.r(cx - 12, 40, 24, 10, "#b9a27c"); g.r(cx - 16, 44, 6, 8, "#ad9670"); g.r(cx + 10, 42, 7, 10, "#ad9670"); for (var t = cx - 16; t < cx + 17; t += 3) g.p(t, 39 + (t > cx - 12 && t < cx + 12 ? 0 : 4), "#ad9670"); g.r(cx - 3, 45, 2, 3, "#5a4a3a");
  g.line(cx + 16, 44, W, 70, "#55505a"); g.line(0, 74, 150, 86, "#55505a"); g.r(520, 52, 4, 3, "#e0312b"); g.r(80, 78, 4, 3, "#e0312b");
  g.haze = null;
  pxRidge(g, W, 74, 7, 8, mix(pxLeaf()[1], g.hz, 0.25), { f1: 3, f2: 8 });
  for (x = 2; x < W; x += 4 + Math.floor(r() * 5)) { var y = 80 + Math.floor(r() * 10); if (r() < 0.6) pxTree(g, x, y, 0.5, r() < 0.4 ? "olive" : "cypress", r); else { g.r(x, y - 3, 5, 4, mix("#f1e6d2", g.hz, 0.2)); g.r(x + 4, y - 3, 1, 4, mix("#cbbca2", g.hz, 0.2)); } }
}
function irMid(g, W, r) {
  g.haze = [g.hz, 0.15];
  pxHillCity(g, W, 74, 6, 41, STONE.cream, null, { f1: 2, f2: 4, trees: 0.16, big: 7, minarets: [70, 520] });
  /* Yarmouk university: the library block, the clock tower and the university mosque */
  g.r(140, 50, 60, 44, "#e9dcc6"); g.r(140, 50, 1, 44, "#f8f0e2"); g.r(197, 50, 3, 44, "#c9b89a"); for (var y = 54; y < 92; y += 6) for (var x = 144; x < 194; x += 6) g.r(x, y, 4, 4, "#4f6a82");
  g.r(140, 48, 60, 2, "#d0bf9f"); g.text("جامعة اليرموك", 170, 44, 9, "#2f6b4a");
  g.r(214, 26, 8, 68, "#efe3cc"); g.r(220, 26, 2, 68, "#cbb998"); g.disc(218, 34, 3, "#ffffff"); g.p(218, 33, "#2a2430"); g.p(219, 34, "#2a2430"); g.r(213, 22, 10, 4, "#2f6b4a");
  g.r(250, 64, 34, 30, "#efe6d4"); g.dome(267, 64, 11, 11, "#2f8a6a"); g.dome(265, 63, 6, 8, "#4fb08a"); g.r(286, 34, 4, 60, "#f1e9da"); g.r(285, 30, 6, 4, "#2f8a6a"); g.vl(288, 26, 29, "#55524e");
  /* the Hussein building, a tall modern block */
  g.r(330, 22, 26, 72, "#d8dee6"); for (y = 26; y < 92; y += 4) g.r(332, y, 22, 2, "#6f8aa6"); g.r(352, 22, 4, 72, "#aab6c4"); g.r(330, 20, 26, 2, "#eef2f6");
  /* stadium lights and stand */
  g.r(390, 76, 60, 18, "#c9ccd2"); for (x = 392; x < 448; x += 3) g.vl(x, 78, 92, ["#e0312b", "#ffffff", "#2f6b4a"][Math.floor(x / 3) % 3]); g.vl(394, 50, 76, "#5a5d66"); g.r(390, 47, 9, 4, "#eef2f6"); g.vl(446, 50, 76, "#5a5d66"); g.r(442, 47, 9, 4, "#eef2f6");
  /* black basalt old houses of the old town */
  [[470, 24, 24], [496, 30, 30], [528, 26, 22], [556, 22, 28], [580, 30, 20], [612, 26, 26]].forEach(function (b) { pxStone(g, b[0], 94 - b[2], b[1], b[2], STONE.basalt, r, { bh: 3, bw: 5, noGrime: 1 }); g.r(b[0] + 4, 94 - b[2] + 6, 4, 6, "#1f2228"); g.r(b[0] + b[1] - 9, 94 - b[2] + 6, 4, 6, "#1f2228"); g.r(b[0] - 1, 93 - b[2], b[1] + 2, 1, "#8a8784"); });
  for (x = 10; x < W; x += 60) pxTree(g, x + Math.floor(r() * 20), 96, 0.9, r() < 0.5 ? "cypress" : "", r);
  g.haze = null;
}
function irStreet(g, W, r) {
  pxStreet(g, W);
  var B = [
    { x: 4, w: 64, h: 74, st: "cream", ac: 1, bal: 1, roof: { tanks: 2, dish: 1 }, shop: { t: "شاورما", c: "#c8322f", goods: "shawarma", awn: "#c8322f", lit: 1 } },
    { x: 70, w: 58, h: 86, st: "sand", ac: 1, bars: 1, roof: { tanks: 2, solar: 1 }, shop: { t: "مكتبة الطالب", c: "#2f6b4a", goods: "books", ts: 10, lit: 1 } },
    { x: 130, w: 56, h: 62, st: "white", arch: 1, roof: { plants: 1, tanks: 1 }, shop: { t: "قهوة", c: "#7a4a2a", goods: "coffee", awn: "#f2c230", lit: 1 } },
    { x: 290, w: 60, h: 80, st: "cream", ac: 1, bal: 1, vine: 1, roof: { tanks: 2, dish: 1 }, shop: { t: "موبايلات", c: "#2e6db4", goods: "phone", lit: 1 } },
    { x: 352, w: 54, h: 58, st: "basalt", bh: 3, roof: { tanks: 1 }, shop: { t: "فلافل", c: "#2f9a54", goods: "falafel", fridge: 1, lit: 1 } },
    { x: 470, w: 62, h: 92, st: "sand", ac: 1, bars: 1, roof: { tanks: 3, black: 1, dish: 1 }, shop: { t: "ملابس", c: "#d8327a", goods: "clothes", lit: 1 } },
    { x: 534, w: 58, h: 70, st: "pink", arch: 1, roof: { room: 1, plants: 1 }, shop: { t: "حلويات", c: "#e07a2a", goods: "sweets", lit: 1 } },
    { x: 650, w: 62, h: 66, st: "cream", ac: 1, roof: { tanks: 2, solar: 1 }, shop: { t: "مطعم", c: "#b8582f", goods: "shawarma", awn: "#2f6b4a", lit: 1 } },
    { x: 714, w: 58, h: 84, st: "white", bal: 1, ac: 1, roof: { tanks: 2, dish: 1, ant: 1 }, shop: { t: "قرطاسية", c: "#6a4fd8", goods: "books", lit: 1 } },
    { x: 840, w: 64, h: 60, st: "basalt", bh: 3, roof: { tanks: 1, plants: 1 }, shop: { t: "عصير", c: "#e07a2a", goods: "juice", fridge: 1, lit: 1 } },
    { x: 906, w: 60, h: 90, st: "sand", ac: 1, bal: 1, roof: { tanks: 2, dish: 1 }, shop: { t: "سوبرماركت", c: "#c8322f", goods: "market", ts: 10, lit: 1 } },
    { x: 1030, w: 86, h: 70, st: "cream", ac: 1, bars: 1, roof: { tanks: 3, solar: 1 }, shop: { t: "كافيه", c: "#2b2d3a", goods: "coffee", awn: "#ff8a1f", lit: 1 } }];
  B.forEach(function (b) { pxBld(g, b, r); });
  /* the university gate */
  var gx = 196; g.r(gx, PXG - 52, 86, 6, "#e6d8bc"); g.r(gx, PXG - 52, 86, 1, "#f6ecd6"); g.r(gx + 4, PXG - 46, 78, 2, "#c4ad86");
  g.text("جامعة اليرموك", gx + 43, PXG - 49, 10, "#2f6b4a");
  [gx + 2, gx + 26, gx + 54, gx + 78].forEach(function (px0) { g.r(px0, PXG - 44, 6, 44, "#ecdfc4"); g.r(px0, PXG - 44, 1, 44, "#faf2e0"); g.r(px0 + 5, PXG - 44, 1, 44, "#c4ad86"); });
  g.r(gx + 8, PXG - 44, 18, 44, "rgba(30,40,40,.15)"); pxTree(g, gx + 40, PXG - 6, 1.1, "", r); pxTree(g, gx + 68, PXG - 8, 0.9, "cypress", r);
  pxFlag(g, gx + 86, PXG - 70, 14); g.vl(gx + 85, PXG - 72, PXG - 52, "#d9dbe2");
  /* trees and benches along University Street */
  pxTree(g, 418, PXG, 1.2, "", r); pxBench(g, 428, PXG); pxTree(g, 450, PXG, 1, "cypress", r);
  pxTree(g, 612, PXG, 1.3, "", r); pxStreetLamp(g, 600, PXG, 46);
  pxTree(g, 790, PXG, 1.15, "olive", r); pxBench(g, 800, PXG); pxStreetLamp(g, 826, PXG, 46);
  pxTree(g, 984, PXG, 1.2, "", r); pxTree(g, 1006, PXG, 0.9, "cypress", r); pxStreetLamp(g, 120, PXG, 46);
  var poles = [128, 466, 646, 902], top = PXG - 74;
  poles.forEach(function (px0) { pxPole(g, px0, PXG + 4, 78); });
  [top + 3, top + 6].forEach(function (yy, k) { g.wire(0, yy + 2, poles[0] - 4 + k * 9, yy, 4, PXC.wire); for (var i = 0; i < poles.length - 1; i++) g.wire(poles[i] - 4 + k * 9, yy, poles[i + 1] - 4 + k * 9, yy, 10, PXC.wire); g.wire(poles[3] - 4 + k * 9, yy, W, yy + 2, 4, PXC.wire); });
  pxPersonAt(g, 260, PXG + 1, { head: "hijab", hc: "#2f6b4a", skin: 1, top: "#2b4fa8", item: "books" }, "idle");
  pxPersonAt(g, 560, PXG + 1, { head: "hair", skin: 3, top: "#ff8a1f", item: "phone", bag: "back" }, "idle");
  pxPersonAt(g, 760, PXG + 1, { head: "cap", hc: "#2b6fd8", skin: 2, top: "#e0312b", item: "coffee" }, "idle");
}
PXL.irbid = [irFar, irMid, irStreet];

/* ================= JERASH: Roman city among olive groves ================= */
function jeFar(g, W, r) {
  pxRidge(g, W, 54, 10, 12, mix("#8fae6a", g.hz, 0.45), { f1: 2, f2: 6 });
  g.haze = [g.hz, 0.4]; for (var x = 3; x < W; x += 4 + Math.floor(r() * 5)) pxTree(g, x, 62 + Math.floor(r() * 10), 0.42, "olive", r); g.haze = null;
  pxRidge(g, W, 72, 8, 19, mix("#9cb36e", g.hz, 0.2), { f1: 3, f2: 7 });
  for (x = 2; x < W; x += 5 + Math.floor(r() * 5)) pxTree(g, x, 80 + Math.floor(r() * 10), 0.55, "olive", r);
}
function jeMid(g, W, r) {
  var pal = STONE.ochre, L = pxLeaf();
  g.haze = [g.hz, 0.12];
  g.r(0, 88, W, PXH, mix("#cdb07a", g.hz, 0.1));
  /* the Oval Plaza: a curved colonnade */
  for (var i = 0; i < 26; i++) { var a = i / 25 * Math.PI, x = Math.round(120 + Math.cos(a) * 100), by = Math.round(90 - Math.sin(a) * 8); pxColumn(g, x, by - 24, by, pal, i % 7 === 3 ? 10 : 0); }
  g.r(20, 88, 200, 2, "#e8c27e");
  /* Temple of Artemis: tall columns on a podium */
  g.r(270, 70, 70, 20, "#d9aa62"); g.r(270, 70, 70, 1, "#f0d29a"); for (var s = 0; s < 4; s++) g.r(276 + s * 4, 86 - s * 3, 58 - s * 8, 3, s % 2 ? "#e8c27e" : "#d9aa62");
  [282, 296, 310, 324].forEach(function (x2, k) { pxColumn(g, x2, 22 + (k === 2 ? 12 : 0), 70, pal, k === 3 ? 18 : 0); });
  g.r(278, 20, 36, 3, "#e8c27e"); g.r(278, 23, 36, 1, "#a5743a");
  /* south theatre on the hill */
  for (var t = 0; t < 10; t++) { var tw = 40 + t * 7; g.r(450 - tw / 2, 88 - t * 4, tw, 3, t % 2 ? "#e8c27e" : "#d9aa62"); g.r(450 - tw / 2, 91 - t * 4, tw, 1, "#a5743a"); }
  g.r(420, 84, 60, 6, "#c5904b"); for (x = 422; x < 478; x += 6) g.r(x, 85, 3, 5, "#7a542a");
  /* hippodrome walls */
  g.r(520, 76, 110, 14, "#d9aa62"); for (x = 522; x < 628; x += 8) { g.r(x, 79, 5, 8, "#7a542a"); g.p(x, 78, "#7a542a"); g.p(x + 4, 78, "#7a542a"); }
  g.r(520, 75, 110, 1, "#f0d29a");
  for (x = 8; x < W; x += 30 + Math.floor(r() * 20)) pxTree(g, x, 92, 0.8, r() < 0.3 ? "cypress" : "olive", r);
  g.haze = null;
}
function jeStreet(g, W, r) {
  var pal = STONE.ochre;
  /* the colonnaded street: flagstones and wheel ruts */
  g.r(0, PXG, W, PXH - PXG, "#c9a46a");
  for (var y = PXG; y < PXH; y += 4) { g.r(0, y, W, 1, "#a8854f"); for (var x = (y / 4 % 2) * 5; x < W; x += 10) g.r(x, y, 1, 4, "#a8854f"); }
  for (var i = 0; i < W; i += 3) { g.p(i, PXG + 9 + (i % 2), "#8f6f40"); g.p(i, PXG + 15 + (i % 2), "#8f6f40"); }
  g.r(0, PXG, W, 1, "#e6c88e"); g.dith(0, PXG + 1, W, 2, "#e6c88e");
  /* back wall with shop niches */
  for (x = 0; x < W; x += 40) { pxStone(g, x, PXG - 26, 40, 26, pal, r, { bh: 5, bw: 9 }); g.r(x + 12, PXG - 18, 14, 18, "#5a3e22"); g.r(x + 12, PXG - 20, 14, 2, "#7a542a"); g.r(x + 13, PXG - 21, 12, 1, "#7a542a"); }
  /* columns in a long row with an architrave */
  for (x = 6; x < W; x += 22) { var br = (x === 182 || x === 446) ? 30 : (x === 336 ? 12 : 0); pxColumn(g, x, PXG - 58, PXG, pal, br); }
  for (x = 0; x < W; x += 66) { if (x === 132 || x === 396) continue; g.r(x, PXG - 62, 66, 4, "#e8c27e"); g.r(x, PXG - 62, 66, 1, "#f6dfa8"); g.r(x, PXG - 58, 66, 1, "#a5743a"); }
  /* Hadrian's Arch */
  var ax = 520, aw = 120, ah = 84, top = PXG - ah;
  pxStone(g, ax - aw / 2, top, aw, ah, pal, r, { bh: 5, bw: 10 });
  g.r(ax - aw / 2 - 2, top - 3, aw + 4, 3, "#f0d29a"); g.r(ax - aw / 2 - 2, top, aw + 4, 1, "#a5743a"); g.r(ax - aw / 2 - 2, top + 14, aw + 4, 2, "#e8c27e");
  var arch = function (cx, w, h) { var hb = PXG - h; g.r(cx - w / 2, hb, w, h, "#3a2a1e"); g.dome(cx, hb, w / 2, Math.round(w / 2.2), "#3a2a1e"); g.dome(cx, hb - 1, w / 2 + 1, Math.round(w / 2.2) + 1, "rgba(0,0,0,0)"); for (var a = 0; a <= 20; a++) { var an = Math.PI * a / 20; g.p(Math.round(cx - Math.cos(an) * (w / 2 + 1)), Math.round(hb - Math.sin(an) * (w / 2.2 + 1)), "#f0d29a"); } g.r(cx - w / 2, hb, w, h, "#3a2a1e"); g.dith(cx - w / 2, PXG - 8, w, 8, "#5a4028"); };
  arch(ax, 30, 40); arch(ax - 40, 14, 22); arch(ax + 40, 14, 22);
  [ax - 52, ax - 28, ax + 26, ax + 50].forEach(function (px0) { g.r(px0, top + 18, 4, ah - 20, "#e8c27e"); g.r(px0 + 3, top + 18, 1, ah - 20, "#a5743a"); g.r(px0 - 1, top + 16, 6, 2, "#f0d29a"); });
  [ax - 40, ax + 40].forEach(function (cx) { g.r(cx - 5, top + 26, 10, 10, "#3a2a1e"); g.dome(cx, top + 26, 5, 4, "#3a2a1e"); });
  /* olive trees and fallen drums */
  pxTree(g, 120, PXG + 2, 1.1, "olive", r); pxTree(g, 360, PXG + 2, 1.2, "olive", r); pxTree(g, 640, PXG + 2, 1, "olive", r);
  [[196, 0], [204, 1], [458, 0]].forEach(function (q) { g.r(q[0], PXG + 3 - q[1] * 4, 7, 4, "#e8c27e"); g.r(q[0], PXG + 3 - q[1] * 4, 7, 1, "#f6dfa8"); g.r(q[0] + 6, PXG + 3 - q[1] * 4, 1, 4, "#a5743a"); });
  pxPersonAt(g, 300, PXG + 1, { head: "shemagh", skin: 2, fh: "beard", top: "#2f6b4a" }, "idle");
}
PXL.jerash = [jeFar, jeMid, jeStreet];

/* ================= DEAD SEA ================= */
function dsFar(g, W, r) {
  pxRidge(g, W, 52, 12, 5, "#c7a7d6", { f1: 2, f2: 7, hi: "#e3cdea", sh: "#b496c8" });
  pxRidge(g, W, 68, 9, 15, "#b98fb8", { f1: 3, f2: 9, hi: "#d6b2d0", sh: "#a07aa4", strata: 5 });
}
function dsMid(g, W, r) {
  pxSea(g, W, 74, PXH, ["#7fc8d8", "#6ab8cf", "#58a8c6", "#4c9cbf"], r);
  /* salt rings along the shore and people floating */
  for (var x = 0; x < W; x += 3) g.dith(x, 74 + (x % 7 === 0 ? 1 : 0), 3, 1, "#ffffff");
  [[120, 86, "#e0312b"], [300, 92, "#ffd23f"], [470, 84, "#2b6fd8"]].forEach(function (f) {
    var fx = f[0], fy = f[1]; g.r(fx - 8, fy + 1, 18, 1, "#9fdcea"); g.r(fx - 6, fy - 1, 12, 2, f[2]); g.disc(fx - 8, fy - 2, 2, "#f1c27d"); g.r(fx - 10, fy - 4, 3, 1, "#2a1c16"); g.r(fx - 3, fy - 6, 6, 4, "#ffffff"); g.r(fx - 2, fy - 5, 4, 1, "#9aa0b8"); g.r(fx + 6, fy - 2, 3, 1, "#f1c27d");
  });
  /* resort palms and a salt tower */
  for (x = 20; x < W; x += 70 + Math.floor(r() * 30)) pxPalm(g, x, 76, 22 + Math.floor(r() * 8), r);
}
function dsStreet(g, W, r) {
  /* the beach: pebbles, sand and black mud */
  g.r(0, PXG - 2, W, PXH, "#e9d6b4"); g.dith(0, PXG - 2, W, 2, "#f4e6c8");
  for (var i = 0; i < W * 3; i++) g.p(Math.floor(r() * W), PXG + Math.floor(r() * 20), r() < 0.5 ? "#d4bf98" : "#f6ead0");
  for (var x = 30; x < W; x += 140) { g.ell(x, PXG + 12, 18, 3, "#3a2e2a"); g.ell(x - 3, PXG + 11, 10, 1, "#5a4a42"); }
  /* white salt towers */
  [[90, 22], [100, 14], [380, 26], [392, 18], [600, 20]].forEach(function (s) { var x0 = s[0], h = s[1]; for (var k = 0; k < h; k++) { var w = Math.max(2, Math.round((h - k) / 2.4)) + (k % 3 === 0 ? 1 : 0); g.r(x0 - w, PXG - k, w * 2, 1, k % 4 === 0 ? "#e2e8ec" : "#ffffff"); g.p(x0 + w - 1, PXG - k, "#c9d2d8"); } });
  pxUmbrella(g, 170, PXG + 2, "#d9b46a"); pxLounger(g, 160, PXG + 4); pxUmbrella(g, 250, PXG + 2, "#e07a2a"); pxLounger(g, 240, PXG + 4);
  pxUmbrella(g, 470, PXG + 2, "#d9b46a"); pxLounger(g, 460, PXG + 4); pxPalm(g, 540, PXG, 40, r); pxPalm(g, 320, PXG, 34, r);
  /* a mud pot and a sign */
  g.r(520, PXG - 6, 8, 6, "#5a4a42"); g.r(520, PXG - 6, 8, 1, "#7a6a60"); g.r(640, PXG - 22, 2, 22, "#8a6a4a"); g.r(630, PXG - 30, 24, 10, "#ffffff"); g.text("-430م", 642, PXG - 25, 8, "#2b6fd8", { font: "Handjet, sans-serif" });
  pxPersonAt(g, 210, PXG + 1, { head: "hijab", hc: "#f4f1ea", skin: 2, top: "#f4f1ea", robe: 1 }, "idle");
}
PXL.deadsea = [dsFar, dsMid, dsStreet];

/* ================= AQABA ================= */
function aqFar(g, W, r) {
  pxRidge(g, W, 48, 14, 7, "#e3a090", { f1: 2, f2: 7, hi: "#f4c0b0", sh: "#c98676", strata: 6 });
  pxRidge(g, W, 64, 10, 17, "#d48c7c", { f1: 3, f2: 10, hi: "#eaaa98", sh: "#b87062" });
}
function aqMid(g, W, r) {
  pxSea(g, W, 70, PXH, ["#4ab0d6", "#3aa0cc", "#2f90c2", "#2a82b8"], r);
  /* the port with cranes and a ship, the giant flag and the Mamluk fort */
  [[60, 1], [86, 0]].forEach(function (c) { g.vl(c[0], 40, 70, "#e0602a"); g.vl(c[0] + 1, 40, 70, "#c8501f"); g.r(c[0] - 12, 40, 30, 2, "#e0602a"); g.vl(c[0] - 10, 42, 54, "#55505a"); });
  g.r(120, 62, 70, 6, "#2b4fa8"); [0, 1, 2, 3, 4].forEach(function (i) { g.r(124 + i * 10, 55, 9, 7, ["#e0312b", "#ffd23f", "#2fae5a", "#ff8a1f", "#ffffff"][i]); }); g.r(176, 48, 10, 14, "#f4f1ea"); g.r(178, 50, 6, 2, "#7cc2ec");
  g.r(270, 8, 1, 62, "#d9dbe2"); pxFlag(g, 271, 9, 30);
  var fx = 400; g.r(fx - 26, 50, 52, 20, "#d9b98a"); g.r(fx - 26, 50, 1, 20, "#ecd2a6"); g.r(fx - 32, 44, 12, 26, "#ccab7a"); g.r(fx + 20, 44, 12, 26, "#ccab7a"); for (var t = fx - 32; t < fx + 32; t += 3) g.r(t, t < fx - 20 || t >= fx + 20 ? 42 : 48, 2, 2, "#ccab7a"); g.r(fx - 5, 58, 10, 12, "#3a2a1e"); g.dome(fx, 58, 5, 4, "#3a2a1e");
  for (var x = 300; x < W; x += 26) pxPalm(g, x + Math.floor(r() * 10), 72, 22 + Math.floor(r() * 10), r);
  g.r(0, 70, W, 2, "#e9d6b4");
}
function aqStreet(g, W, r) {
  /* sand, then shallow water with coral at the front */
  g.r(0, PXG - 2, W, 10, "#ecd9b2"); g.dith(0, PXG - 2, W, 2, "#f6e8c8");
  for (var i = 0; i < W * 2; i++) g.p(Math.floor(r() * W), PXG + Math.floor(r() * 8), r() < 0.5 ? "#d9c294" : "#fff3d8");
  pxSea(g, W, PXG + 8, PXH, ["#7ad8e0", "#5cc6dc", "#47b2d4"], r);
  g.dith(0, PXG + 8, W, 1, "#ffffff");
  for (var x = 6; x < W; x += 18 + Math.floor(r() * 14)) { var c = ["#ff7a8a", "#ffb347", "#c77dff", "#ff5f6d"][Math.floor(r() * 4)]; for (var k = 0; k < 3; k++) g.line(x, PXH - 1, x - 3 + k * 3, PXH - 5 - Math.floor(r() * 4), c); g.p(x - 3, PXH - 7, lt(c, 0.3)); }
  /* palms, umbrellas and a glass-bottom boat at the jetty */
  pxPalm(g, 40, PXG, 44, r); pxPalm(g, 210, PXG, 38, r); pxPalm(g, 420, PXG, 46, r);
  pxUmbrella(g, 110, PXG + 2, "#2b6fd8"); pxLounger(g, 100, PXG + 4); pxUmbrella(g, 300, PXG + 2, "#ff3d8b"); pxLounger(g, 290, PXG + 4); pxUmbrella(g, 500, PXG + 2, "#ffd23f");
  g.r(330, PXG + 6, 50, 2, "#8a6a4a"); for (x = 332; x < 380; x += 8) g.vl(x, PXG + 8, PXG + 14, "#6e4c33");
  g.r(384, PXG + 4, 34, 6, "#ffffff"); g.r(384, PXG + 8, 34, 2, "#2b6fd8"); g.r(392, PXG, 16, 4, "#ffd23f"); g.p(386, PXG + 5, "#7cc2ec");
  g.r(160, PXG - 4, 10, 4, "#e07a2a"); g.r(160, PXG - 4, 10, 1, "#ffb347");
  pxPersonAt(g, 260, PXG + 1, { head: "cap", hc: "#ffd23f", skin: 4, top: "#1fd1c1", shades: 1 }, "idle");
}
PXL.aqaba = [aqFar, aqMid, aqStreet];

/* ================= WADI RUM ================= */
function rumFarPx(g, W, r) {
  g.haze = [g.hz, 0.4];
  [[0, 90, 36], [100, 70, 44], [190, 110, 30], [320, 80, 40], [420, 100, 34]].forEach(function (j) { pxJebel(g, j[0], j[1], j[2], 80, "#e6a58a", r); });
  g.haze = null;
  pxDunes(g, W, 82, 4, 3, mix("#eab08a", g.hz, 0.25), { n: 5 });
}
function rumMid(g, W, r) {
  [[0, 130, 14], [150, 100, 26], [270, 150, 8], [440, 120, 20]].forEach(function (j) { pxJebel(g, j[0], j[1], j[2], 92, "#cf7350", r, { strata: 9 }); });
  /* the seven pillars cut into a cliff */
  for (var i = 0; i < 7; i++) { g.r(300 + i * 12, 24, 4, 60, "#b8603f"); g.vl(300 + i * 12, 24, 84, "#e08a64"); }
  pxDunes(g, W, 94, 3, 9, "#e8955e", { n: 6 });
}
function rumStreetPx(g, W, r) {
  pxDunes(g, W, PXG + 1, 3, 21, "#f0a46a", { n: 7 });
  g.r(0, PXG + 8, W, PXH, "#e8955e"); for (var i = 0; i < W * 2; i++) g.p(Math.floor(r() * W), PXG + 8 + Math.floor(r() * 12), r() < 0.5 ? "#d47f4c" : "#f6b47e");
  for (var x = 0; x < W; x += 2) g.p(x, PXG + 14 + Math.round(Math.sin(x / 9)), "#d47f4c");
  pxTent(g, 60, PXG, 70); pxFire(g, 150, PXG + 2);
  g.r(140, PXG - 4, 6, 4, "#d9a441"); g.r(141, PXG - 6, 3, 2, "#d9a441"); g.line(146, PXG - 3, 148, PXG - 6, "#d9a441");
  pxRock(g, 230, PXG + 2, 14, 10, "#c56a46"); pxRock(g, 252, PXG + 2, 8, 6, "#d27a52");
  [300, 340, 420, 470, 560, 600].forEach(function (sx) { pxShrub(g, sx, PXG + 3); });
  pxTent(g, 480, PXG, 56);
  /* a sitting camel */
  var cx = 380; g.ell(cx, PXG - 3, 10, 4, "#d9aa62"); g.dome(cx - 2, PXG - 6, 4, 4, "#d9aa62"); g.r(cx + 8, PXG - 14, 3, 10, "#d9aa62"); g.ell(cx + 12, PXG - 15, 3, 2, "#d9aa62"); g.p(cx + 13, PXG - 16, "#2a2430"); g.r(cx - 10, PXG - 2, 20, 2, "#b8894a"); g.r(cx - 6, PXG - 9, 8, 2, "#c8322f"); g.dith(cx - 6, PXG - 9, 8, 2, "#f2c230");
  pxPersonAt(g, 196, PXG + 1, { head: "bedouin", skin: 3, top: "#5a4a3a", robe: 1, item: "dallah" }, "idle");
}
PXL.rum = [rumFarPx, rumMid, rumStreetPx];

/* ================= WADI RUM BY NIGHT ================= */
function stFar(g, W, r) { [[0, 120, 40], [130, 90, 30], [240, 140, 44], [400, 120, 36]].forEach(function (j) { pxJebel(g, j[0], j[1], j[2], 84, "#7a5a8a", r); }); pxDunes(g, W, 86, 3, 4, "#8a6a8a"); }
function stMid(g, W, r) {
  [[0, 110, 30], [120, 90, 18], [230, 130, 26]].forEach(function (j) { pxJebel(g, j[0], j[1], j[2], 94, "#a8645a", r); });
  /* the glowing dome tents of a desert camp */
  [[60, 1], [86, 0], [112, 1], [270, 0], [296, 1]].forEach(function (d) { var x = d[0]; g.dome(x, 96, 9, 8, "#f4ead8"); g.r(x - 2, 92, 4, 4, "#ffd27a"); g.light(function (G) { G.dome(x, 96, 9, 8, "#ffe7b0"); G.dome(x, 96, 6, 5, "#fff3d0"); G.dith(x - 11, 88, 22, 8, "rgba(255,210,140,.4)"); }); });
  pxDunes(g, W, 97, 2, 11, "#c27a5a", { n: 4 });
}
function stStreet(g, W, r) {
  pxDunes(g, W, PXG + 1, 3, 31, "#d48a5e", { n: 5 });
  g.r(0, PXG + 8, W, PXH, "#c97c50");
  pxTent(g, 40, PXG, 74, 1); pxFire(g, 160, PXG + 2); pxFire(g, 380, PXG + 2);
  /* rugs and cushions around the fire */
  g.r(130, PXG + 3, 60, 4, "#a82a2a"); for (var x = 130; x < 190; x += 4) g.r(x, PXG + 4, 2, 2, "#f2c230");
  pxLantern(g, 120, PXG - 40); pxLantern(g, 220, PXG - 34);
  g.r(260, PXG - 18, 1, 18, "#55505a"); g.line(260, PXG - 18, 268, PXG - 24, "#c9ccd8"); g.r(266, PXG - 26, 6, 3, "#c9ccd8");
  pxPersonAt(g, 196, PXG + 1, { head: "bedouin", skin: 3, top: "#3a3d5c", robe: 1 }, "idle");
  pxPersonAt(g, 330, PXG + 1, { head: "hair", skin: 1, top: "#2b2d6e" }, "think");
}
PXL.stars = [stFar, stMid, stStreet];

/* ================= PETRA ================= */
function peFar(g, W, r) {
  pxRidge(g, W, 40, 12, 33, "#e8a48c", { f1: 3, f2: 9, hi: "#f6c4b0", sh: "#d08a74", strata: 4 });
  pxRidge(g, W, 58, 10, 44, "#d98a74", { f1: 4, f2: 11, hi: "#eba890", sh: "#c07060", strata: 5 });
}
function peMid(g, W, r) {
  [[0, 110, 6], [110, 140, 0], [250, 120, 8], [370, 110, 4]].forEach(function (j) { pxJebel(g, j[0], j[1], j[2], 96, "#c8705e", r, { strata: 5 }); });
  /* royal tombs carved into the cliff */
  [[40, 30], [150, 36], [200, 26], [300, 34], [420, 30]].forEach(function (t) {
    var x = t[0], w = t[1], y = 46; g.r(x, y, w, 40, "#e09482"); g.r(x, y, 1, 40, "#f2b4a2"); g.r(x + w - 2, y, 2, 40, "#a85a4c");
    g.r(x + w / 2 - 4, y + 20, 8, 20, "#4a2420"); for (var c = 0; c < 4; c++) g.vl(x + 3 + c * (w - 6) / 3, y + 8, y + 40, "#c07060");
    g.r(x - 2, y - 2, w + 4, 2, "#f2b4a2"); g.r(x + 2, y - 6, w - 4, 4, "#e09482"); for (var s = x + 2; s < x + w - 2; s += 4) g.r(s, y - 9, 3, 3, "#e09482");
  });
}
function peStreet(g, W, r, night) {
  /* the Treasury, carved into the cliff */
  var cx = 280, by = PXG, pal = ["#f2b49a", "#e49a80", "#d08068", "#b0624e", "#8a4a3c"];
  pxJebel(g, 120, 330, 0, by, "#c8705e", r, { strata: 4 });
  g.r(0, PXG, W, PXH, "#e0a17a"); for (var i = 0; i < W * 2; i++) g.p(Math.floor(r() * W), PXG + Math.floor(r() * 20), r() < 0.5 ? "#c98a64" : "#efb890");
  g.r(0, PXG, W, 1, "#f2c09a"); g.dith(0, PXG + 1, W, 2, "#c98a64");
  var fw = 120, top = 4; g.r(cx - fw / 2, top + 6, fw, by - top - 6, pal[1]);
  g.r(cx - fw / 2, top + 6, 2, by - top - 6, pal[0]); g.r(cx + fw / 2 - 3, top + 6, 3, by - top - 6, pal[3]);
  /* lower storey: six columns, pediment, door */
  var ly = by - 50;
  g.r(cx - fw / 2 + 4, ly + 6, fw - 8, 44, pal[2]); g.dith(cx - fw / 2 + 4, ly + 6, fw - 8, 44, pal[3]);
  g.r(cx - 14, top + 14, 28, 34, pal[3]);
  for (var c = 0; c < 6; c++) { var x = cx - 52 + c * 20.5; g.r(x + 5, ly + 6, 2, 44, pal[4]); g.r(x, ly + 6, 5, 44, pal[0]); g.vl(x + 4, ly + 6, by, pal[2]); g.r(x - 1, ly + 3, 7, 3, pal[0]); g.p(x + 1, ly + 4, pal[3]); }
  g.r(cx - fw / 2, ly - 2, fw, 5, pal[0]); g.r(cx - fw / 2, ly + 3, fw, 2, pal[4]); g.r(cx - fw / 2, ly - 2, fw, 1, "#ffd2bc");
  g.poly([[cx - 38, ly - 2], [cx, ly - 16], [cx + 38, ly - 2]], pal[0]); g.poly([[cx - 32, ly - 3], [cx, ly - 13], [cx + 32, ly - 3]], pal[2]);
  g.r(cx - 7, by - 30, 14, 30, "#3a1a18"); g.r(cx - 8, by - 32, 16, 2, pal[0]);
  g.r(cx - 30, by - 22, 8, 22, "#5a2a26"); g.r(cx + 22, by - 22, 8, 22, "#5a2a26");
  /* upper storey: the round tholos between two half pediments, the urn on top */
  var uy = top + 10;
  g.r(cx - 12, uy + 8, 24, 30, pal[1]); for (c = 0; c < 4; c++) g.vl(cx - 10 + c * 7, uy + 8, uy + 38, pal[3]);
  g.dome(cx, uy + 8, 13, 6, pal[0]); g.r(cx - 2, uy - 4, 4, 6, pal[0]); g.disc(cx, uy - 5, 3, pal[0]);
  [cx - 46, cx + 26].forEach(function (x0) { g.r(x0, uy + 14, 20, 24, pal[1]); for (var k = 0; k < 3; k++) g.vl(x0 + 2 + k * 8, uy + 14, uy + 38, pal[3]); g.poly([[x0, uy + 14], [x0 + (x0 < cx ? 20 : 0), uy + 6], [x0 + 20, uy + 14]], pal[0]); });
  g.r(cx - fw / 2, uy + 38, fw, 3, pal[0]); g.r(cx - fw / 2, uy + 41, fw, 1, pal[3]);
  g.dith(cx - fw / 2, top + 6, fw, 8, pal[2]);
  /* weathering */
  for (i = 0; i < 80; i++) g.p(cx - fw / 2 + Math.floor(r() * fw), top + 6 + Math.floor(r() * (by - top - 6)), r() < 0.5 ? pal[2] : pal[0]);
  if (night) {
    for (var row = 0; row < 3; row++) for (var x2 = 4 + row * 5; x2 < W; x2 += 12 + Math.floor(r() * 6)) pxCandle(g, x2, PXG + 5 + row * 6);
    g.r(cx - 30, PXG + 2, 60, 3, "#7a2a2a"); g.light(function (G) { G.dith(cx - 50, by - 50, 100, 50, "rgba(255,180,90,.18)"); G.r(cx - 7, by - 30, 14, 30, "#5a2a18"); G.dith(cx - 7, by - 30, 14, 30, "#a85a2a"); });
    pxPersonAt(g, 120, PXG + 1, { head: "shemagh", skin: 2, top: "#3a3d5c", robe: 1 }, "idle");
  } else {
    /* camels resting, a souvenir stall with sand bottles */
    var kx = 470; g.ell(kx, PXG - 3, 10, 4, "#d9aa62"); g.dome(kx - 2, PXG - 6, 4, 4, "#d9aa62"); g.r(kx + 8, PXG - 14, 3, 10, "#d9aa62"); g.ell(kx + 12, PXG - 15, 3, 2, "#d9aa62"); g.p(kx + 13, PXG - 16, "#2a2430"); g.r(kx - 6, PXG - 9, 8, 2, "#c8322f");
    g.r(40, PXG - 22, 44, 3, "#c8322f"); g.dith(40, PXG - 22, 44, 3, "#f2c230"); g.vl(41, PXG - 19, PXG, "#6e4c33"); g.vl(82, PXG - 19, PXG, "#6e4c33"); g.r(40, PXG - 9, 44, 9, "#8a5a3b");
    for (x = 44; x < 82; x += 4) { g.r(x, PXG - 15, 2, 6, "#e9f3f6"); g.p(x, PXG - 13, ["#e0312b", "#ffd23f", "#2b6fd8", "#2fae5a"][(x / 4) % 4 | 0]); g.p(x + 1, PXG - 11, "#ff8a1f"); }
    pxPersonAt(g, 140, PXG + 1, { head: "bedouin", skin: 4, top: "#5a4a3a", robe: 1 }, "idle");
  }
}
function pnStreet(g, W, r) { peStreet(g, W, r, true); }
PXL.petra = [peFar, peMid, peStreet];
PXL.petranight = [peFar, peMid, pnStreet];

/* ---------- moving extras ---------- */
var XSPR = {};
function xURL(key, w, h, frames, draw) {
  if (XSPR[key]) return XSPR[key];
  var sh = new PX(w * frames, h);
  for (var f = 0; f < frames; f++) { var g = new PX(w, h); draw(g, f); pxOutline(g, 0.6); sh.g.drawImage(g.c, f * w, 0); }
  return XSPR[key] = sh.url();
}
fishSVG = function () { return sheetSVG(xURL("fish", 48, 16, 2, function (g, f) { [[8, 6, "#ffd23f"], [20, 11, "#ff8a1f"], [30, 5, "#1fd1c1"], [40, 10, "#ff3d8b"]].forEach(function (q) { var y = q[1] + ((f + q[0]) % 2); g.ell(q[0], y, 3, 2, q[2]); g.p(q[0] - 4, y - 1, q[2]); g.p(q[0] - 4, y + 1, q[2]); g.p(q[0] + 2, y - 1, PXINK); }); }), 120, 40, 2); };
sailSVG = function () { return sheetSVG(xURL("sail", 32, 28, 2, function (g, f) { g.poly([[3, 21], [29, 21], [25, 25], [7, 25]], "#f4f1ea"); g.r(3, 22, 26, 1, "#2b6fd8"); g.vl(16, 2, 21, PXINK); g.poly([[17, 3], [28, 19], [17, 19]], "#ff3d8b"); g.poly([[15, 5], [6, 19], [15, 19]], "#fff6ea"); g.dith(4, 26, 24, 1, "#ffffff", f); }), 80, 70, 2); };
cartSVG = function (c, rider) { return sheetSVG(xURL("cart" + c + (rider ? 1 : 0), 60, 28, 4, function (g, f) { PETDRAW.horse(g, f, true); g.r(26, 12, 0, 0, c); var cx = 40; g.r(cx, 12, 16, 8, c); g.r(cx, 12, 16, 1, lt(c, 0.3)); g.r(cx - 6, 14, 6, 1, "#6e4c33"); g.disc(cx + 9, 21, 5, "#5a3e28"); g.disc(cx + 9, 21, 3, "#8a6a4a"); g.p(cx + 9, 21, "#2a2420"); g.line(cx + 9 - 4, 21, cx + 9 + 4, 21, f % 2 ? "#3a2a1e" : "#8a6a4a"); g.line(cx + 9, 17, cx + 9, 25, f % 2 ? "#8a6a4a" : "#3a2a1e"); if (rider) { g.r(cx + 4, 4, 6, 8, rider.top || "#c0392b"); g.r(cx + 5, 0, 5, 4, "#f1c27d"); g.r(cx + 4, -1, 7, 2, "#d9a441"); } }), 150, 70, 4); };
caravanSVG = function () { return sheetSVG(xURL("caravan", 80, 41, 4, function (g, f) { var a = new PX(28, 23); PETDRAW.camel(a, f, true); g.g.drawImage(a.c, 0, 18); g.g.drawImage(a.c, 26, 18); var p = new PX(30, 41); avsDraw(p, Object.assign({}, AV0, npcSpec({ head: "bedouin", skin: 3, top: "#5a4a3a", robe: 1 })), "walk", f); g.g.drawImage(p.c, 50, 0); }), 200, 102.5, 4); };
shootSVG = function () { var cid = "pxsh" + (++pxN); return '<svg viewBox="0 0 120 60" class="wshoot pxsheet"><g>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<rect x="' + (110 - i * 10) + '" y="' + (54 - i * 5) + '" width="5" height="5" fill="' + (i < 2 ? "#ffffff" : i < 5 ? "#fff3b0" : "#9fb0ff") + '" opacity="' + (1 - i * 0.09) + '"/>'; }).join("") + '</g></svg>'; };
petWalk = function (id) { return petSVG(id, "walkpet"); };
