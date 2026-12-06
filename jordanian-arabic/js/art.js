/* ART: the "vector street" drawing kit used by every scene, the people who live in them, and the new rigged avatar.
   Look: dark navy ink outline, flat colour in two or three tones (base, shade, highlight), glass with glare,
   lots of small props. Every drawing here is original code. */
"use strict";
var K = "#262844", SGY = 250;

/* ---------- primitives ---------- */
function n1(v) { return Math.round(v * 10) / 10; }
function stk(w) { return w === 0 ? "" : ' stroke="' + K + '" stroke-width="' + (w == null ? 3 : w) + '" stroke-linejoin="round" stroke-linecap="round"'; }
function P(d, f, w, x) { return '<path d="' + d + '" fill="' + f + '"' + stk(w) + (x || "") + '/>'; }
function R(x, y, w, h, f, sw, rx, ex) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(Math.max(0, w)) + '" height="' + n1(Math.max(0, h)) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + f + '"' + stk(sw == null ? 2.5 : sw) + (ex || "") + '/>'; }
function C(cx, cy, r, f, sw, ex) { return '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + n1(r) + '" fill="' + f + '"' + stk(sw == null ? 2.5 : sw) + (ex || "") + '/>'; }
function E(cx, cy, rx, ry, f, sw, ex) { return '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + f + '"' + stk(sw == null ? 2.5 : sw) + (ex || "") + '/>'; }
function Ln(d, c, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function Tx(x, y, t, size, f, ex) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="middle" font-family="Readex Pro,Noto Kufi Arabic,Noto Naskh Arabic,sans-serif" font-weight="800" font-size="' + size + '" fill="' + f + '" stroke="' + K + '" stroke-width="' + n1(size * 0.16) + '" paint-order="stroke" stroke-linejoin="round"' + (ex || "") + '>' + t + '</text>'; }
function rng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function shade(h, f) {
  h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
  var n = parseInt(h, 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
  var m = function (x) { return Math.max(0, Math.min(255, Math.round(f < 0 ? x * (1 + f) : x + (255 - x) * f))); };
  return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
}
var shadeHex = shade;
function rpick(r, a) { return a[Math.floor(r() * a.length)]; }
/* union outline: draw ink-stroked copies first, then the fills on top, so only the outer silhouette is inked */
function blob(circles, fill, w) {
  w = w || 3;
  return circles.map(function (c) { return C(c[0], c[1], c[2] + w / 2, K, 0); }).join("") + circles.map(function (c) { return C(c[0], c[1], c[2] - w / 2, fill, 0); }).join("");
}

/* ---------- seasons ---------- */
var SEASONS = {
  spring: { n: "Spring", ar: "الرَّبيع", leaf: ["#2f9a49", "#4cc25a", "#93e06a"], bloom: ["#ff9fc8", "#fff", "#ffd23f"], grass: "#7fd06a", hill: "#7cc46a" },
  summer: { n: "Summer", ar: "الصَّيْف", leaf: ["#2a7f3c", "#3fa64a", "#79c95a"], grass: "#c7c46a", hill: "#b8b46a" },
  autumn: { n: "Autumn", ar: "الخَريف", leaf: ["#b5421c", "#e07a26", "#f6bd3f"], grass: "#cfa560", hill: "#c49a62", fall: 1 },
  winter: { n: "Winter", ar: "الشِّتا", leaf: null, grass: "#e9f1f7", hill: "#9fb4a8", snow: 1 }
};
var SZ = SEASONS.summer, SZK = "summer";
function seasonNow() {
  var s = (typeof S !== "undefined" && S.season) || "auto";
  if (SEASONS[s]) return s;
  var m = new Date().getMonth();
  return m < 2 || m === 11 ? "winter" : m < 5 ? "spring" : m < 8 ? "summer" : "autumn";
}

/* ---------- nature ---------- */
function tree(x, y, s, kind) {
  s = s || 1; kind = kind || "round";
  var o = "", Z = SZ;
  var tr = "M" + n1(x - 5 * s) + " " + y + "q" + n1(3 * s) + " " + n1(-24 * s) + " " + n1(-1 * s) + " " + n1(-48 * s) + "l" + n1(12 * s) + " 0q" + n1(-6 * s) + " " + n1(24 * s) + " " + n1(-1 * s) + " " + n1(48 * s) + "z";
  o += P(tr, "#8a5a3b", 2.6) + Ln("M" + n1(x - 1 * s) + " " + n1(y - 6 * s) + "v" + n1(-30 * s), "#a8744c", 2 * s);
  if (!Z.leaf) {
    o += Ln("M" + n1(x) + " " + n1(y - 44 * s) + "l" + n1(-18 * s) + " " + n1(-20 * s) + "M" + n1(x + 2 * s) + " " + n1(y - 46 * s) + "l" + n1(14 * s) + " " + n1(-26 * s) + "M" + n1(x - 10 * s) + " " + n1(y - 54 * s) + "l" + n1(-6 * s) + " " + n1(-14 * s) + "M" + n1(x + 9 * s) + " " + n1(y - 60 * s) + "l" + n1(10 * s) + " " + n1(-8 * s), K, 6 * s) +
      Ln("M" + n1(x) + " " + n1(y - 44 * s) + "l" + n1(-18 * s) + " " + n1(-20 * s) + "M" + n1(x + 2 * s) + " " + n1(y - 46 * s) + "l" + n1(14 * s) + " " + n1(-26 * s) + "M" + n1(x - 10 * s) + " " + n1(y - 54 * s) + "l" + n1(-6 * s) + " " + n1(-14 * s) + "M" + n1(x + 9 * s) + " " + n1(y - 60 * s) + "l" + n1(10 * s) + " " + n1(-8 * s), "#8a5a3b", 3 * s);
    o += [[x - 18, y - 65], [x + 16, y - 73], [x - 16, y - 69], [x + 19, y - 69]].map(function (q, i) { return E(n1(q[0] * 1), n1(q[1] * 1), 5 * s, 2.4 * s, "#fff", 1.4); }).join("");
    return o;
  }
  var L = Z.leaf;
  if (kind === "olive") L = Z.snow ? L : ["#5f7a3c", "#7f9a4c", "#a9bd72"];
  var cs = [[x, y - 60 * s, 22 * s], [x - 20 * s, y - 48 * s, 17 * s], [x + 20 * s, y - 48 * s, 17 * s], [x - 9 * s, y - 76 * s, 15 * s], [x + 12 * s, y - 72 * s, 15 * s]];
  o += blob(cs, L[0]);
  o += blob([[x - 6 * s, y - 66 * s, 17 * s], [x - 20 * s, y - 52 * s, 11 * s], [x + 12 * s, y - 64 * s, 13 * s], [x - 6 * s, y - 80 * s, 10 * s]], L[1], 0.1);
  o += C(x - 12 * s, y - 76 * s, 6 * s, L[2], 0) + C(x - 24 * s, y - 56 * s, 4 * s, L[2], 0) + C(x + 4 * s, y - 70 * s, 4 * s, L[2], 0);
  if (Z.bloom) { var r = rng(Math.round(x * 13 + y)); for (var i = 0; i < 9; i++) o += C(x - 26 * s + r() * 52 * s, y - 86 * s + r() * 46 * s, 2.6 * s, rpick(r, Z.bloom), 1.2); }
  if (Z.fall) { var r2 = rng(Math.round(x * 7)); for (var j = 0; j < 4; j++) o += E(x - 30 * s + r2() * 60 * s, y - 2 - r2() * 4, 3, 1.6, rpick(r2, L), 1); }
  return o;
}
function pine(x, y, s) {
  s = s || 1;
  var o = R(x - 3 * s, y - 14 * s, 6 * s, 14 * s, "#7a4a2a", 2), g = SZ.snow ? ["#2c6a4a", "#3d8a5c"] : SZ.leaf ? ["#1f6b45", "#2f8f5a"] : ["#1f6b45", "#2f8f5a"];
  [[0, 34, 26], [0, 26, 34], [0, 18, 42]].forEach(function (t, i) {
    var top = y - 14 * s - (i * 16 + 24) * s, w = (30 - i * 7) * s, b = y - 10 * s - i * 16 * s;
    o += P("M" + n1(x) + " " + n1(top) + "L" + n1(x + w) + " " + n1(b) + "H" + n1(x - w) + "Z", g[0], 2.6) + P("M" + n1(x) + " " + n1(top) + "L" + n1(x - w) + " " + n1(b) + "H" + n1(x - w * 0.15) + "Z", g[1], 0);
    if (SZ.snow) o += P("M" + n1(x) + " " + n1(top) + "L" + n1(x + w * 0.45) + " " + n1(top + (b - top) * 0.45) + "q" + n1(-w * 0.2) + " 4 " + n1(-w * 0.45) + " 0q" + n1(-w * 0.25) + " 4 " + n1(-w * 0.45) + " 0Z", "#fff", 1.6);
  });
  return o;
}
function palm(x, y, h, lean) {
  lean = lean || 10;
  var tx = x + lean, ty = y - h, d = "M" + x + " " + y + "Q" + n1(x + lean * 0.1) + " " + n1(y - h * 0.55) + " " + tx + " " + ty;
  var o = Ln(d, K, 13) + Ln(d, "#a0673d", 8);
  for (var i = 1; i < 7; i++) { var t = i / 7, px = x + (tx - x) * t * t * 0.9, py = y - h * t; o += Ln("M" + n1(px - 4) + " " + n1(py) + "q4 3 8 0", "#6f4325", 2); }
  [[-46, 14], [-36, -12], [-12, -26], [16, -26], [40, -10], [48, 16], [-22, 22], [24, 24]].forEach(function (f, i) {
    var ex = tx + f[0], ey = ty + f[1];
    o += P("M" + tx + " " + ty + "Q" + n1(tx + f[0] * 0.55) + " " + n1(ty + f[1] * 0.3 - 22) + " " + n1(ex) + " " + n1(ey) + "Q" + n1(tx + f[0] * 0.5) + " " + n1(ty + f[1] * 0.3 - 6) + " " + tx + " " + ty + "Z", i % 2 ? "#2f9a4a" : "#3fb85a", 2.4);
    o += Ln("M" + tx + " " + ty + "Q" + n1(tx + f[0] * 0.55) + " " + n1(ty + f[1] * 0.3 - 16) + " " + n1(ex) + " " + n1(ey), "#1f7a3a", 1.4);
  });
  o += C(tx - 6, ty + 7, 5, "#d98a2a", 2) + C(tx + 4, ty + 8, 5, "#c0761f", 2) + C(tx - 1, ty + 12, 5, "#e09a3a", 2);
  return o;
}
function bush(x, y, s, c) { s = s || 1; var L = SZ.snow ? ["#7a9a7a", "#9ab89a", "#fff"] : c ? [c, shade(c, 0.2), shade(c, 0.45)] : SZ.leaf; var o = blob([[x - 12 * s, y - 8 * s, 10 * s], [x, y - 13 * s, 13 * s], [x + 13 * s, y - 8 * s, 10 * s]], L[0]) + C(x - 4 * s, y - 16 * s, 6 * s, L[1], 0) + C(x + 10 * s, y - 10 * s, 3 * s, L[2], 0); if (SZ.snow) o += P("M" + n1(x - 20 * s) + " " + n1(y - 12 * s) + "q8 -16 20 -14q12 -2 20 12q-20 -6 -40 2z", "#fff", 1.6); return o; }
function cloud(x, y, s) {
  var cs = [[x, y, 26 * s], [x - 30 * s, y + 10 * s, 18 * s], [x + 30 * s, y + 8 * s, 20 * s], [x - 12 * s, y - 14 * s, 18 * s], [x + 14 * s, y - 16 * s, 20 * s], [x - 46 * s, y + 18 * s, 10 * s], [x + 50 * s, y + 18 * s, 11 * s]];
  var o = cs.map(function (c) { return C(c[0], c[1], c[2] + 1.5, K, 0); }).join("") + cs.map(function (c) { return C(c[0], c[1], c[2] - 1.5, "#cfe0f5", 0); }).join("");
  o += cs.map(function (c) { return C(c[0] - 2 * s, c[1] - 4 * s, c[2] - 4.5 * s, "#fff", 0); }).join("");
  return o + E(x - 14 * s, y - 18 * s, 6 * s, 3 * s, "#fff", 0, ' opacity=".9"');
}
/* mountains that loop over a tile: base colour, a lit ridge band, shadow gullies, snow caps in winter */
function wv(x, base, w, W) { var y = base; for (var i = 0; i < w.length; i++) y -= w[i][0] * Math.sin(2 * Math.PI * w[i][1] * x / W + w[i][2]); return y; }
function ridge(W, base, waves, c, o2) {
  o2 = o2 || {};
  var d = "M0 320", r = "", hi = "", x, step = 10;
  for (x = 0; x <= W; x += step) { var y = n1(wv(x, base, waves, W)); d += " L" + x + " " + y; r += (x ? " L" : "M") + x + " " + y; }
  d += " L" + W + " 320Z";
  var o = P(d, c, 0);
  for (x = 0; x <= W; x += step) hi += (x ? " L" : "M") + x + " " + n1(wv(x, base, waves, W) + 7);
  o += Ln(hi, o2.hi || shade(c, 0.28), 9, ' opacity=".9"');
  if (o2.gully) { var g = rng(o2.gully); for (x = 20; x < W - 20; x += 26 + g() * 40) { var yy = wv(x, base, waves, W) + 14; o += Ln("M" + n1(x) + " " + n1(yy) + "q" + n1(-6 + g() * 12) + " 30 " + n1(-4 + g() * 8) + " " + n1(40 + g() * 50), shade(c, -0.14), 3, ' opacity=".8"'); } }
  if (SZ.snow && o2.snow) { var sn = ""; for (x = 0; x <= W; x += step) { var y2 = wv(x, base, waves, W); if (y2 < base - o2.snow) sn += (sn ? " L" : "M") + x + " " + n1(y2 + 1); else if (sn) { o += Ln(sn, "#fff", 9); sn = ""; } } if (sn) o += Ln(sn, "#fff", 9); }
  return o + Ln(r, K, 3);
}
function grassLine(W, y, c) { var o = R(-2, y, W + 4, 8, c || SZ.grass, 0), r = rng(5); for (var x = 6; x < W; x += 14 + r() * 10) o += Ln("M" + n1(x) + " " + (y + 2) + "l2 -6 2 6", shade(c || SZ.grass, -0.2), 1.6); return o; }

/* ---------- city kit ---------- */
function glass(x, y, w, h, o) {
  o = o || {};
  var s = R(x - 2.5, y - 2.5, w + 5, h + 5, o.frame || "#f4f1ea", 2.4, o.arch ? 0 : 1);
  if (o.arch) s = P("M" + n1(x - 2.5) + " " + n1(y + h + 2.5) + "V" + n1(y + w / 2) + "a" + n1(w / 2 + 2.5) + " " + n1(w / 2 + 2.5) + " 0 0 1 " + n1(w + 5) + " 0V" + n1(y + h + 2.5) + "Z", o.frame || "#f4f1ea", 2.4);
  var gc = o.lit ? "#ffd98a" : o.dark ? "#3a3d5c" : "#a6dcf7", gd = o.lit ? "#ffbf5a" : o.dark ? "#2a2c45" : "#7cc2ec";
  if (o.arch) s += P("M" + x + " " + n1(y + h) + "V" + n1(y + w / 2) + "a" + n1(w / 2) + " " + n1(w / 2) + " 0 0 1 " + w + " 0V" + n1(y + h) + "Z", gc, 1.6);
  else s += R(x, y, w, h, gc, 1.6);
  s += R(x + 1, y + (o.arch ? w * 0.5 : 1), w - 2, Math.min(h * 0.32, 8), gd, 0);
  if (!o.lit && !o.dark) s += Ln("M" + n1(x + w * 0.25) + " " + n1(y + h - 2) + "L" + n1(x + w * 0.6) + " " + n1(y + (o.arch ? w * 0.4 : 3)) + "M" + n1(x + w * 0.55) + " " + n1(y + h - 2) + "L" + n1(x + w * 0.8) + " " + n1(y + h * 0.45), "#fff", 2.2, ' opacity=".75"');
  if (o.cross && w > 14) s += Ln("M" + n1(x + w / 2) + " " + n1(y + (o.arch ? w / 2 : 0)) + "V" + n1(y + h) + (h > 22 ? "M" + x + " " + n1(y + h * 0.55) + "H" + n1(x + w) : ""), o.frame || "#f4f1ea", 2);
  if (o.cur) s += P("M" + n1(x + 1) + " " + n1(y + 1) + "h" + n1(w * 0.35) + "q-2 " + n1(h * 0.5) + " " + n1(-w * 0.35 + 1) + " " + n1(h - 2) + "z", o.cur, 1.2);
  if (o.who) s += C(x + w * 0.62, y + h - 9, 4, o.who, 1.4) + P("M" + n1(x + w * 0.62 - 7) + " " + n1(y + h) + "q7 -9 14 0", o.who2 || "#e0312b", 1.4);
  if (o.plant) s += R(x + 2, y + h - 5, w - 4, 5, "#c0603a", 1.4) + blob([[x + 6, y + h - 8, 4], [x + w / 2, y + h - 10, 5], [x + w - 6, y + h - 8, 4]], "#3fae4a", 1.4);
  if (o.shut) s += R(x - 2.5 - w * 0.42, y - 2.5, w * 0.42, h + 5, o.shut, 2) + R(x + w + 2.5, y - 2.5, w * 0.42, h + 5, o.shut, 2) + Ln("M" + n1(x - 2.5 - w * 0.36) + " " + n1(y + 3) + "h" + n1(w * 0.3) + "M" + n1(x - 2.5 - w * 0.36) + " " + n1(y + 9) + "h" + n1(w * 0.3) + "M" + n1(x + w + 4) + " " + n1(y + 3) + "h" + n1(w * 0.3) + "M" + n1(x + w + 4) + " " + n1(y + 9) + "h" + n1(w * 0.3), shade(o.shut, -0.25), 1.2);
  if (o.sill) s += R(x - 5, y + h + 2.5, w + 10, 4, o.sill, 2);
  return s;
}
function balcony(x, y, w, c) { var s = R(x, y, w, 4, c || "#e9e4da", 2); for (var i = 4; i < w; i += 5) s += Ln("M" + n1(x + i) + " " + (y + 4) + "v12", K, 1.4); return s + R(x, y + 15, w, 3, c || "#e9e4da", 1.6); }
function acUnit(x, y) { return R(x, y, 22, 15, "#eef0f5", 2.2, 2) + C(x + 14, y + 7.5, 5, "#cfd3de", 1.6) + Ln("M" + n1(x + 10) + " " + n1(y + 7.5) + "h8M" + (x + 14) + " " + n1(y + 3.5) + "v8", "#8a8fa8", 1.2) + Ln("M" + (x + 3) + " " + (y + 4) + "h4M" + (x + 3) + " " + (y + 7) + "h4M" + (x + 3) + " " + (y + 10) + "h4", "#8a8fa8", 1.2) + Ln("M" + (x + 4) + " " + (y + 15) + "v6q0 4 4 4", "#9aa0b8", 1.6); }
function tank(x, y) { return Ln("M" + (x + 3) + " " + y + "v-5M" + (x + 15) + " " + y + "v-5", K, 2) + R(x, y - 22, 18, 17, "#2d2f45", 2.2, 4) + E(x + 9, y - 22, 9, 3, "#43465f", 2) + Ln("M" + (x + 4) + " " + (y - 18) + "v10", "#5a5e80", 2); }
function dish(x, y) { return Ln("M" + x + " " + y + "l6 -8", K, 2) + P("M" + (x - 2) + " " + (y - 16) + "a10 10 0 0 0 16 12z", "#eef0f5", 2) + Ln("M" + (x + 4) + " " + (y - 8) + "l6 -6", K, 1.4); }
function solar(x, y) { return P("M" + x + " " + y + "l8 -20h26l-8 20z", "#2f5fae", 2.2) + Ln("M" + (x + 12) + " " + (y - 10) + "h18M" + (x + 15) + " " + y + "l8 -20M" + (x + 24) + " " + y + "l8 -20", "#7fa6e8", 1.2) + R(x + 6, y - 30, 28, 8, "#eef0f5", 2, 4) + Ln("M" + (x + 4) + " " + y + "v4M" + (x + 30) + " " + y + "v4", K, 2); }
function antenna(x, y) { return Ln("M" + x + " " + y + "v-24M" + (x - 8) + " " + (y - 18) + "h16M" + (x - 6) + " " + (y - 12) + "h12", K, 2); }
function potPlant(x, y, c) { return R(x - 6, y - 10, 12, 10, c || "#d9673a", 2, 2) + blob([[x - 5, y - 14, 5], [x + 4, y - 15, 6], [x, y - 20, 5]], SZ.snow ? "#7a9a7a" : "#3fae4a", 2); }
function bins(x, y) { var cs = ["#2f9a4a", "#2f6fd1", "#ff8a1f", "#ffd23f"], o = ""; cs.forEach(function (c, i) { o += R(x + i * 14, y - 22, 12, 22, c, 2, 2) + R(x + i * 14 - 1, y - 25, 14, 4, shade(c, -0.2), 1.8, 1); }); return o; }
function signV(x, y, w, h, c, t, sz) { var o = R(x, y, w, h, c, 2.4, 3) + R(x + 3, y + 3, w - 6, h - 6, "none", 1.4, 2, ' stroke="#fff"'); t.split("").forEach(function (ch, i) { o += Tx(x + w / 2, y + 16 + i * (sz || 14), ch, sz || 13, "#fff"); }); return o; }
function signH(x, y, w, h, c, t, sz, tc) { return R(x, y, w, h, c, 2.6, 4) + Tx(x + w / 2, y + h * 0.72, t, sz || h * 0.62, tc || "#fff"); }
function awning(x, y, w, c1, c2) { var o = "", n = Math.max(2, Math.round(w / 16)), sw = w / n; for (var i = 0; i < n; i++) o += P("M" + n1(x + i * sw) + " " + y + "h" + n1(sw) + "v14a" + n1(sw / 2) + " 5 0 0 1 " + n1(-sw) + " 0z", i % 2 ? c2 || "#fff" : c1, 2); return o + R(x - 2, y - 4, w + 4, 5, shade(c1, -0.25), 2); }
function door(x, y, w, h, c) { return R(x, y, w, h, c || "#8a5a3b", 2.4, 2) + R(x + 3, y + 4, w - 6, h * 0.42, shade(c || "#8a5a3b", 0.18), 1.4) + C(x + w - 5, y + h * 0.58, 1.8, "#ffd23f", 1); }
function stoneLines(x, y, w, h, c, sp) { var o = "", row = 0; sp = sp || 10; for (var yy = y + sp; yy < y + h - 2; yy += sp, row++) { o += Ln("M" + n1(x + 2) + " " + n1(yy) + "H" + n1(x + w - 2), c, 1.1); for (var xx = x + (row % 2 ? 9 : 18); xx < x + w - 4; xx += 18) o += Ln("M" + n1(xx) + " " + n1(yy) + "v" + n1(-sp), c, 1.1); } return o; }
function flagJO(x, y, w) {
  var h = w / 2, st = "", i;
  for (i = 0; i < 14; i++) { var a = -Math.PI / 2 + i * Math.PI / 7, rr = i % 2 ? h * 0.07 : h * 0.15; st += (i ? "L" : "M") + n1(x + w * 0.17 + rr * Math.cos(a)) + " " + n1(y + h / 2 + rr * Math.sin(a)); }
  return '<g class="wflag" style="transform-origin:' + x + 'px ' + y + 'px">' + R(x, y, w, h / 3, "#14121a", 0) + R(x, y + h / 3, w, h / 3, "#fff", 0) + R(x, y + 2 * h / 3, w, h / 3, "#1f8a4c", 0) + P("M" + x + " " + y + "L" + n1(x + w * 0.5) + " " + n1(y + h / 2) + "L" + x + " " + n1(y + h) + "Z", "#d8262c", 0) + '<path d="' + st + 'Z" fill="#fff"/>' + R(x, y, w, h, "none", 2.4) + '</g>';
}
function bunting(x1, x2, y) { var o = Ln("M" + x1 + " " + y + "Q" + ((x1 + x2) / 2) + " " + (y + 14) + " " + x2 + " " + y, K, 1.4), cs = ["#14121a", "#fff", "#1f8a4c", "#d8262c"], n = Math.floor((x2 - x1) / 16); for (var i = 1; i < n; i++) { var t = i / n, px = x1 + (x2 - x1) * t, py = y + 14 * 4 * t * (1 - t) * 0.5 * 2 * 0.5 * 2; o += P("M" + n1(px - 5) + " " + n1(py) + "h10l-5 9z", cs[i % 4], 1.2); } return o; }
/* utility poles + sagging wires that wrap seamlessly across the tile edge */
function poles(W, xs, h) {
  h = h || 165; var top = SGY - h, o = "", wires = [0, 7, 14];
  var seg = function (a, b) { wires.forEach(function (dy, k) { var y0 = top + 10 + dy, sag = 14 + k * 3, d = ""; for (var x = Math.max(0, a); x <= Math.min(W, b); x += 10) { var t = (x - a) / (b - a); d += (d ? " L" : "M") + n1(x) + " " + n1(y0 + sag * 4 * t * (1 - t)); } if (d) o += Ln(d, K, 1.3, ' opacity=".85"'); }); };
  for (var i = 0; i < xs.length; i++) { var a = xs[i], b = i + 1 < xs.length ? xs[i + 1] : xs[0] + W; seg(a, b); if (b > W) seg(a - W, b - W); }
  xs.forEach(function (x) {
    o += R(x - 4, top, 8, h, "#b9bccb", 2.4) + R(x - 1, top + 4, 2, h - 8, "#d9dbe6", 0) + R(x - 22, top + 6, 44, 5, "#8a8fa8", 2) + [-18, -6, 6, 18].map(function (d) { return R(x + d - 2, top, 4, 6, "#eef0f5", 1.2); }).join("");
    o += R(x + 4, top + 40, 14, 22, "#7f8499", 2, 3) + Ln("M" + (x + 11) + " " + (top + 40) + "v-26", K, 1.2);
    o += Ln("M" + (x - 4) + " " + (top + 70) + "q-24 -6 -30 2", K, 4) + Ln("M" + (x - 4) + " " + (top + 70) + "q-24 -6 -30 2", "#b9bccb", 2) + P("M" + (x - 42) + " " + (top + 72) + "h18l-3 6h-12z", "#eef0f5", 2) + E(x - 33, top + 79, 7, 2, "#ffe9a8", 0, ' class="lampg"');
  });
  return o;
}
function trafficLight(x, y) { return R(x - 2, y - 92, 4, 92, "#7f8499", 2) + R(x - 9, y - 124, 18, 36, "#2d2f45", 2.4, 4) + C(x, y - 116, 4, "#ff4d4d", 1.4) + C(x, y - 106, 4, "#6a5a30", 1.4) + C(x, y - 96, 4, "#2a5a3a", 1.4); }
function streetBase(W, o) {
  o = o || {};
  var s = R(-2, SGY, W + 4, 12, o.walk || "#d6d8e5", 0) + Ln("M0 " + SGY + "H" + W, K, 3);
  for (var x = 0; x < W; x += 24) s += Ln("M" + x + " " + (SGY + 1) + "v10", shade(o.walk || "#d6d8e5", -0.12), 1.2);
  s += R(-2, SGY + 12, W + 4, 5, o.curb || "#e0553f", 0) + Ln("M0 " + (SGY + 12) + "H" + W + "M0 " + (SGY + 17) + "H" + W, K, 2.4);
  s += R(-2, SGY + 17, W + 4, 40, o.road || "#33364f", 0);
  for (x = 20; x < W; x += 90) s += R(x, SGY + 33, 46, 4, "#f4f1ea", 0, 2);
  return s;
}
/* a building: body, stone, cornice, window grid, balconies, shop floor, roof clutter */
function bld(o, r) {
  r = r || rng(o.x + 7);
  var x = o.x, b = o.b || SGY, h = o.h, y = b - h, w = o.w, c = o.c || "#efe3c8", sh = shade(c, -0.16), tr = o.trim || shade(c, 0.4), s = "";
  s += R(x, y, w, h, c, 3);
  if (o.stone) s += stoneLines(x, y, w, h, shade(c, -0.09), o.stone === 2 ? 7 : 10);
  s += R(x + w - 10, y + 2, 8, h - 3, sh, 0, 0, ' opacity=".7"');
  s += R(x - 4, y - 7, w + 8, 9, tr, 2.6) + Ln("M" + n1(x - 2) + " " + n1(y - 4) + "H" + n1(x + w + 2), "#fff", 1.4, ' opacity=".7"');
  var shopH = o.shop ? 64 : 0, fl = o.fl || Math.max(1, Math.floor((h - shopH - 14) / 34)), fh = (h - shopH - 10) / fl;
  var ww = o.ww || 22, n = o.cols || Math.max(1, Math.floor((w - 12) / (ww + 16))), gap = (w - n * ww) / (n + 1);
  for (var f = 0; f < fl; f++) {
    var wy = y + 10 + f * fh, wh = Math.min(fh - 14, o.wh || 24);
    for (var i = 0; i < n; i++) {
      var wx = x + gap + i * (ww + gap), q = r();
      s += glass(wx, wy, ww, wh, { arch: o.arch, frame: o.frame, cross: o.cross !== false, shut: o.shut, sill: o.sill === false ? null : (o.sill || tr), lit: o.lit && q < 0.6, dark: o.dark, cur: q < 0.25 ? rpick(r, ["#ff8fb0", "#ffd23f", "#8fd0ff", "#c9a2ff"]) : null, who: q > 0.86 ? rpick(r, ["#f1c27d", "#c98a5a", "#ffd5b0"]) : null, who2: rpick(r, ["#e0312b", "#2b4fa8", "#19a35a", "#7b5cff"]), plant: q > 0.7 && q < 0.8 });
      if (o.ac && r() < 0.35 && f < fl) s += acUnit(wx + ww + 5, wy + wh - 6);
    }
    if (o.bal && f % 2 === 0) s += balcony(x + 6, wy + wh - 6, w - 12, o.balC);
  }
  if (o.shop) s += shopFloor(x, b, w, o.shop, r);
  else if (o.door !== false) s += door(x + w / 2 - 9, b - 30, 18, 30, o.doorC);
  /* roof */
  var rx = x + 6;
  if (o.tanks) for (var t = 0; t < o.tanks; t++) s += tank(x + 8 + t * 24, y - 7);
  if (o.dish) s += dish(x + w - 26, y - 7);
  if (o.solar) s += solar(x + w - 46, y - 7);
  if (o.ant) s += antenna(x + w - 10, y - 7);
  if (o.roofPlants) s += potPlant(x + w * 0.4, y - 7) + potPlant(x + w * 0.55, y - 7, "#c9a26b");
  if (o.tile) s += P("M" + (x - 10) + " " + (y - 7) + "L" + (x + 10) + " " + (y - 30) + "H" + (x + w - 10) + "L" + (x + w + 10) + " " + (y - 7) + "Z", o.tile, 2.8) + (function () { var q = ""; for (var xx = x; xx < x + w; xx += 12) q += Ln("M" + xx + " " + (y - 8) + "l8 -20", shade(o.tile, -0.2), 1.6); return q; })();
  if (o.vine) s += vine(x + 4, y + 14, h - 30);
  return s;
}
function vine(x, y, h) { var o = Ln("M" + x + " " + (y + h) + "q-6 " + n1(-h / 2) + " 8 " + n1(-h), "#3a7a2a", 3), r = rng(x); for (var i = 0; i < 14; i++) o += C(x - 6 + r() * 26, y + r() * h, 3 + r() * 2, rpick(r, ["#ff4fa0", "#e83a8a", "#ff8fc8"]), 1.2); return o; }
function shopFloor(x, b, w, sp, r) {
  var y = b - 64, s = R(x + 2, y, w - 4, 64, sp.wall || "#f6f1e6", 2.6);
  s += signH(x + 8, y + 4, w - 16, 20, sp.c, sp.t, 14);
  s += awning(x + 6, y + 30, w - 12, sp.c, "#fff");
  s += glass(x + 12, y + 50, w - 24, 12, { frame: "#f4f1ea", cross: false, sill: null });
  if (sp.goods) s += sp.goods(x + w / 2, b - 2, w);
  return s;
}

/* ---------- shop goods ---------- */
var GOODS = {
  knafeh: function (cx, by) { return R(cx - 40, by - 12, 80, 12, "#c08a5a", 2.2) + E(cx - 14, by - 15, 22, 6, "#d9a441", 2.2) + E(cx - 14, by - 17, 19, 4.5, "#ff7a2a", 1.8) + [-26, -20, -14, -8, -2].map(function (d, i) { return C(cx + d, by - 17 + (i % 2), 1.5, "#4caf50", 0); }).join("") + E(cx + 22, by - 15, 16, 5, "#d9a441", 2) + E(cx + 22, by - 17, 13, 3.5, "#ff9a3a", 1.6); },
  falafel: function (cx, by) { return R(cx - 40, by - 12, 80, 12, "#c08a5a", 2.2) + P("M" + (cx - 30) + " " + (by - 13) + "q16 -16 32 0z", "#f4f1ea", 2) + [[-22, -18], [-14, -20], [-6, -18], [-18, -24], [-10, -26]].map(function (q) { return C(cx + q[0], by + q[1], 4.2, "#8a5a2b", 1.6); }).join("") + R(cx + 8, by - 30, 24, 18, "#9aa0b8", 2, 3) + Ln("M" + (cx + 12) + " " + (by - 30) + "q4 -8 0 -14M" + (cx + 22) + " " + (by - 30) + "q4 -8 0 -14", "#fff", 1.8, ' opacity=".8" class="steam"'); },
  coffee: function (cx, by) { return R(cx - 40, by - 12, 80, 12, "#8a5a3b", 2.2) + P("M" + (cx - 8) + " " + (by - 13) + "v-14q0 -8 8 -8t8 8v14z", "#e3b43c", 2) + P("M" + (cx + 8) + " " + (by - 25) + "q10 -4 14 -14", "none", 2.2) + P("M" + (cx - 6) + " " + (by - 34) + "q6 -9 12 0", "#e3b43c", 1.8) + R(cx - 32, by - 19, 7, 6, "#fff", 1.6, 1) + R(cx - 22, by - 19, 7, 6, "#fff", 1.6, 1) + R(cx + 22, by - 19, 7, 6, "#fff", 1.6, 1); },
  sweets: function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#c08a5a", 2.2); [-28, -14, 0, 14, 28].forEach(function (d, i) { o += i % 2 ? P("M" + (cx + d - 6) + " " + (by - 13) + "a6 6 0 0 1 12 0z", "#f0c27a", 1.6) + Ln("M" + (cx + d - 3) + " " + (by - 16) + "l6 0", "#c9883a", 1) : P("M" + (cx + d - 6) + " " + (by - 13) + "q6 -12 12 0z", "#f7d9a0", 1.6) + C(cx + d, by - 16, 1.4, "#4caf50", 0); }); return o; },
  juice: function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#2f9a4a", 2.2); ["#ff8a1f", "#ff4d6a", "#ffd23f", "#7fd04a"].forEach(function (c, i) { o += P("M" + (cx - 30 + i * 18) + " " + (by - 30) + "h10l-2 17h-6z", c, 1.8); }); o += C(cx - 34, by - 46, 5, "#ff8a1f", 1.6) + C(cx - 22, by - 48, 5, "#ff8a1f", 1.6) + P("M" + (cx + 18) + " " + (by - 52) + "q6 10 14 6", "#ffd23f", 3) + C(cx + 2, by - 46, 5, "#7fd04a", 1.6); return o; },
  shawarma: function (cx, by) { return R(cx - 40, by - 12, 80, 12, "#9aa0b8", 2.2) + Ln("M" + (cx - 14) + " " + (by - 52) + "v40", K, 2.4) + '<g class="spin">' + P("M" + (cx - 24) + " " + (by - 48) + "q10 -6 20 0l2 32q-12 6 -24 0z", "#c9783a", 2.2) + Ln("M" + (cx - 22) + " " + (by - 40) + "q8 4 18 0M" + (cx - 22) + " " + (by - 30) + "q8 4 18 0", "#8a4a1f", 1.6) + '</g>' + R(cx + 2, by - 32, 30, 18, "#ff5a3a", 2, 3) + Ln("M" + (cx + 4) + " " + (by - 28) + "h26", "#ffd23f", 1.4); },
  books: function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#8a5a3b", 2.2); ["#e0312b", "#2b4fa8", "#19a35a", "#ffd23f", "#7b5cff", "#ff8a1f"].forEach(function (c, i) { o += R(cx - 34 + i * 11, by - 34 + (i % 3) * 2, 9, 22 - (i % 3) * 2, c, 1.6, 1); }); return o; },
  pharmacy: function (cx, by) { return R(cx - 40, by - 12, 80, 12, "#eef0f5", 2.2) + R(cx - 8, by - 38, 16, 16, "#2f9a4a", 2, 3) + R(cx - 2, by - 35, 4, 10, "#fff", 0) + R(cx - 5, by - 32, 10, 4, "#fff", 0); },
  fish: function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#8fd0ff", 2.2); [-26, -6, 14].forEach(function (d) { o += P("M" + (cx + d - 9) + " " + (by - 18) + "q9 -8 18 0q-9 8 -18 0z", "#b8c4d8", 1.6) + P("M" + (cx + d + 9) + " " + (by - 18) + "l6 -5v10z", "#b8c4d8", 1.4) + C(cx + d - 4, by - 19, 1.2, K, 0); }); return o; },
  phones: function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#2d2f45", 2.2); [-24, -6, 12].forEach(function (d, i) { o += R(cx + d, by - 34, 12, 20, "#1a1b28", 1.8, 2) + R(cx + d + 2, by - 32, 8, 15, ["#7fc8f8", "#ff8fc8", "#9fe0a0"][i], 0); }); return o; },
  gym: function (cx, by) { return R(cx - 40, by - 12, 80, 12, "#2d2f45", 2.2) + R(cx - 22, by - 26, 6, 14, "#ff3d8b", 2, 1) + R(cx + 16, by - 26, 6, 14, "#ff3d8b", 2, 1) + R(cx - 16, by - 21, 32, 4, "#9aa0b8", 1.6); }
};

/* ---------- people ---------- */
/* ---------- townspeople: the same chibi figure, scaled down, so every person in a scene matches your avatar ----------
   o: skin (0-5), top, bottom (colours), head (shemagh|hatta|hijab|cap|kufi|hair|long|bedouin|helmet|bald|bun|curly), hc, hair, bag, item, robe, shoe, face */
var NSKINS = ["#ffe0c4", "#f6c79e", "#e2a877", "#c98a5a", "#9a6038", "#6f4226"];
function npcSpec(o) {
  o = o || {};
  var hd = o.head, s = { skin: o.skin == null ? 2 : o.skin, hairC: o.hair || "#2a1c16", headC: o.hc || "#e0312b", topC: o.top || "#2b4fa8", bottomC: o.bottom || "#3a3d5c", shoes: "plain", shoesC: o.shoe || "#2d2f45", acc: o.bag === "back" ? "backpack" : "none", hold: o.item || "", eyes: "round", eyeC: "#3a2418", brows: "soft", mouth: o.mouth || "smile", fh: o.fh || "none", hair: "short", head: "none", top: o.robe ? "thobe" : (o.kind || "plain"), bottom: "jeans", label: "Person" };
  if (o.robe) s.topC = o.top || "#f6f4ef";
  if (hd === "shemagh" || hd === "hatta" || hd === "hijab" || hd === "cap" || hd === "kufi" || hd === "bedouin") s.head = hd;
  if (hd === "helmet") s.head = "roman";
  if (hd === "long" || hd === "bun" || hd === "curly" || hd === "bald" || hd === "ponytail") s.hair = hd;
  if (hd === "hatta" && !o.hc) s.headC = "#d8262c";
  if (hd === "hijab" && !o.hc) s.headC = "#7b5cff";
  if (o.robe && hd !== "hijab" && hd !== "long" && !o.fh && (o.skin || 0) % 2) s.fh = "mustache";
  if (o.robe && (hd === "hijab" || hd === "long") && (o.top || "").toLowerCase() < "#6") s.top = "abaya";
  if (o.shades) s.acc = "sunglasses";
  return s;
}
function npc(o, walk) { return '<g transform="translate(14 48) scale(.31) translate(-62 -153)"><ellipse cx="62" cy="153" rx="28" ry="4.5" fill="rgba(38,40,68,.22)"/>' + avBody(Object.assign({}, AV0, npcSpec(o)), walk ? "walk" : "idle", "n" + (++avN)) + '</g>'; }
function npcSVG(o, walk, cls) { return '<svg class="npc ' + (cls || "") + '" viewBox="-2 -6 32 56" width="32" height="56">' + npc(o, walk) + '</svg>'; }
function npcAt(x, y, o, sc) { return '<g transform="translate(' + n1(x - 14 * (sc || 1)) + ' ' + n1(y - 48 * (sc || 1)) + ') scale(' + (sc || 1) + ')">' + npc(o) + '</g>'; }
/* a walking townsperson for the moving actor layer: rig-animated */
function npcWalkSVG(o) { return avatarSVG(Object.assign({}, AV0, npcSpec(o)), "walk", "npcw"); }

/* ---------- animals ---------- */
function catArt(x, y, c) { return '<g class="cat" transform="translate(' + n1(x - 16) + ' ' + n1(y - 23) + ') scale(.46)">' + petInner("cat", c || "#f0a04b") + '</g>'; }
function pigeons(x, y) { var o = ""; [[0, 0], [13, 2], [26, -1]].forEach(function (q) { var px = x + q[0], py = y + q[1]; o += bx(px - 6, py - 9, 13, 9, "#9aa0b8", 1.8, 4) + bx(px + 3, py - 13, 7, 7, "#7d84a0", 1.8, 3) + R(px + 3, py - 7, 5, 2, "#5fb7a0", 0) + P("M" + (px + 10) + " " + (py - 11) + "l3 1.2 -3 1.2z", "#ff9a6a", 1) + C(px + 7, py - 10.5, 0.9, K, 0) + Ln("M" + px + " " + py + "v3M" + (px + 3) + " " + py + "v3", "#ff7a6a", 1.4); }); return o; }

/* ---------- vehicles (actors) ---------- */
function wheel(x, y, r) { return '<g class="wwheel" style="transform-origin:' + x + 'px ' + y + 'px">' + C(x, y, r, "#22243a", 2.4) + C(x, y, r * 0.45, "#c9ccd8", 1.6) + Ln("M" + x + " " + (y - r * 0.45) + "v" + n1(r * 0.9) + "M" + n1(x - r * 0.45) + " " + y + "h" + n1(r * 0.9), "#8a8fa8", 1.2) + '</g>'; }
function car(o) {
  var c = o.c || "#ffd23f", w = o.w || 120, s = '<svg viewBox="0 0 ' + (w + 8) + ' 60" width="' + (w + 8) + '" height="60">';
  s += '<ellipse cx="' + (w / 2 + 4) + '" cy="56" rx="' + (w / 2) + '" ry="3" fill="rgba(38,40,68,.25)"/>';
  if (o.kind === "van") {
    s += P("M6 48V16q0 -8 8 -8h" + (w - 30) + "q12 0 16 10l6 14v16z", c, 2.8) + R(12, 14, 24, 14, "#a6dcf7", 2, 2) + R(40, 14, 24, 14, "#a6dcf7", 2, 2) + R(68, 14, 22, 14, "#a6dcf7", 2, 2) + P("M" + (w - 16) + " 14h8l6 14h-14z", "#a6dcf7", 2) + R(6, 32, w - 2, 4, o.stripe || "#2f9a4a", 0);
  } else if (o.kind === "bus") {
    s += P("M6 50V10q0 -6 6 -6h" + (w - 18) + "q8 0 10 8l2 38z", c, 2.8); for (var i = 0; i < Math.floor((w - 30) / 22); i++) s += R(12 + i * 22, 12, 17, 15, "#a6dcf7", 2, 2) + Ln("M" + (14 + i * 22) + " 25l6 -10", "#fff", 1.6, ' opacity=".7"');
    s += P("M" + (w - 10) + " 12h6q3 0 4 8v8h-10z", "#a6dcf7", 2) + R(6, 32, w, 5, o.stripe || "#e0312b", 0) + (o.label ? Tx(w / 2, 46, o.label, 9, "#fff") : "");
  } else if (o.kind === "pickup") {
    s += P("M6 46v-14q0 -4 4 -4h44l10 -16h30l12 16h12q6 0 6 6v12z", c, 2.8) + P("M66 14l-8 14h36l-8 -14z", "#a6dcf7", 2) + R(10, 32, 44, 4, "#c0392b", 0);
    if (o.riders) s += C(24, 20, 6, "#f1c27d", 2) + P("M18 18q6 -9 12 0", "url(#gck)", 1.6) + C(40, 19, 6, "#ffd5b0", 2) + P("M34 16q6 -8 12 0", "#ff8a1f", 1.6);
  } else {
    s += P("M6 44v-12q0 -6 6 -7l16 -2 14 -13h40l16 13 16 3q6 1 6 7v11z", c, 2.8) + P("M46 12l-10 11h30v-11zM70 12v11h28l-12 -11z", "#a6dcf7", 2) + R(6, 30, w - 2, 4, shade(c, -0.25), 0) + C(w - 4, 30, 3, "#fff6a8", 1.4);
    if (o.taxi) s += R(58, 2, 20, 8, "#fff", 2, 2) + Tx(68, 9, "تاكْسي", 6, K, ' stroke-width="0"');
  }
  s += wheel(30, 48, 10) + wheel(w - 22, 48, 10);
  return s + '</svg>';
}

/* ---------- shared gradients and patterns (once per document) ---------- */
function artDefs() {
  if (document.getElementById("artdefs")) return;
  var d = document.createElement("div");
  d.innerHTML = '<svg id="artdefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<pattern id="gck" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#fff"/><rect width="2" height="2" fill="#d8262c"/><rect x="2" y="2" width="2" height="2" fill="#d8262c"/></pattern>' +
    '<linearGradient id="gshoot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
    '<radialGradient id="gglow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
    '</defs></svg>';
  document.body.appendChild(d.firstChild);
}

/* =====================================================================
   AVATAR 2.0: a rigged 3/4-view character. Joints are real SVG groups
   rotated every frame by RIG, so it runs, waves and cheers smoothly.
   ===================================================================== */
var AINK = K;
var SKIN6 = ["#ffe6d2", "#ffd2b0", "#f0bd8a", "#d39a66", "#a8683c", "#77462a"];
var HAIRC = ["#1f1622", "#4a2c20", "#8a4f2a", "#d9a441", "#c9c3c0", "#e05a8a", "#3f6fe0", "#2f9a7a"];
var CLOTH = ["#e0312b", "#19a35a", "#2b4fa8", "#ffd23f", "#ff8a1f", "#7b5cff", "#ff3d8b", "#1fd1c1", "#2b2d3a", "#f4f1ea", "#8a5a3b", "#c9a26b"];
var EYEC = ["#4a2c20", "#2a7f4a", "#2b6fd8", "#7b5cff", "#a8683c", "#1fb5c9"];
var avN = 0;
var LONG_TOPS = { thobe: 1, abaya: 1, farwa: 1, robe: 1 };
var COVER_HAIR = { hatta: 1, shemagh: 1, hijab: 1, bedouin: 1, roman: 1, space: 1 };
var NO_EAR = { hatta: 1, shemagh: 1, hijab: 1, bedouin: 1, space: 1, roman: 1 };
/* ---------- the blocky chibi: big rounded-cube head, flat two-plane shading, 3/4 view facing right ----------
   viewBox 0 -4 120 164, feet on y 152. Joints: neck (60 78), shoulders (46 86)/(76 86), hips (52 116)/(68 116). */
function bx(x, y, w, h, f, sw, rx) { return R(x, y, w, h, f, sw == null ? 2.6 : sw, rx == null ? 4 : rx); }
function avBody(A, pose, id) {
  var sk = SKIN6[A.skin] || SKIN6[1], skS = shade(sk, -0.16), skH = shade(sk, 0.4);
  var tc = A.topC, bc = A.bottomC, long = !!LONG_TOPS[A.top], top = A.top;
  var fixed = { thobe: ["#f6f4ef", 0], robe: ["#f6f4ef", 0], abaya: ["#2b2d3a", 0], jersey: ["#e0312b", 1], farwa: ["#8a5a3b", 1], wetsuit: ["#23262f", 1], armor: ["#d9a441", 1], space: ["#2b2d6e", 1], explorer: ["#c9a26b", 1] };
  if (fixed[top] && (fixed[top][1] || tc === AV0.topC)) tc = fixed[top][0];
  if (top === "wetsuit") bc = "#23262f";
  var tS = shade(tc, -0.2), tH = shade(tc, 0.28), bS = shade(bc, -0.2), hc = A.headC, hr = A.hairC, hS = shade(hr, -0.25), hH = shade(hr, 0.35);
  var ck = A.head === "hatta" ? "url(#" + id + "ck)" : A.head === "shemagh" ? "url(#" + id + "sh)" : "";
  var o = "";
  if (A.head === "hatta" || A.head === "shemagh") o += '<defs>' + (A.head === "hatta" ?
    '<pattern id="' + id + 'ck" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#fbfaf6"/><rect width="3.5" height="3.5" fill="' + hc + '"/><rect x="3.5" y="3.5" width="3.5" height="3.5" fill="' + hc + '"/></pattern>' :
    '<pattern id="' + id + 'sh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#fbfaf6"/><path d="M0 3.5h7M3.5 0v7" stroke="#ddd6c8" stroke-width="1.2"/></pattern>') + '</defs>';
  o += '<g data-j="root" transform="translate(0 0)">';
  /* limbs */
  var sleeveShort = top === "tshirt" || top === "jersey" || top === "armor" || top === "explorer" || top === "plain";
  var hold = function () {
    var h = A.hold;
    if (h === "coffee") return bx(3, 12, 9, 10, "#fff", 2.2, 2) + R(3, 12, 9, 3, "#c0392b", 0) + Ln("M12 15q4 1 0 5", K, 1.8);
    if (h === "books") return bx(-8, 8, 16, 6, "#7b5cff", 2.2, 1) + bx(-7, 13, 15, 6, "#ffd23f", 2.2, 1);
    if (h === "phone") return bx(2, 6, 8, 13, "#1a1b28", 2, 2) + R(3.5, 8, 5, 8, "#6fc6ff", 0, 1);
    if (h === "bag") return P("M-4 20h16l-2 15h-12z", "#ff8fb0", 2.2) + Ln("M0 20q4 -8 8 0", K, 1.8);
    if (h === "tray") return bx(-10, 10, 26, 3.5, "#d9a441", 2, 1) + bx(-6, 2, 6, 8, "#fff", 1.8, 1) + bx(4, 2, 6, 8, "#fff", 1.8, 1) + R(-5, 4, 4, 4, "#c0392b", 0, 1) + R(5, 4, 4, 4, "#c0392b", 0, 1);
    if (h === "dallah") return P("M0 4q8 -6 12 4l-2 14h-10z", "#d9a441", 2.2) + Ln("M11 10l8 -6", K, 4) + Ln("M11 10l8 -6", "#d9a441", 2) + C(6, 2, 2, "#d9a441", 1.6);
    return "";
  };
  var arm = function (side, sx, sy) {
    var col = side === "B" ? shade(tc, -0.14) : tc, skc = side === "B" ? skS : sk, cuff = shade(col, -0.25);
    var upper = sleeveShort ? bx(-6, -3, 12, 10, col, 2.6, 5) + bx(-5, 6, 10, 9, skc, 2.6, 4) : bx(-6, -3, 12, 18, col, 2.6, 5);
    var fore = (sleeveShort ? bx(-5, -1, 10, 12, skc, 2.6, 4) : bx(-5.5, -1, 11, 11, col, 2.6, 4) + bx(-6, 8, 12, 4, cuff, 2, 2)) + bx(-6, 11, 12, 11, skc, 2.6, 5) + Ln("M-2 14v5", side === "B" ? shade(skc, -0.15) : skS, 1.6);
    return '<g transform="translate(' + sx + ' ' + sy + ')"><g data-j="ua' + side + '">' + upper + '<g transform="translate(0 14)"><g data-j="fa' + side + '">' + fore + (side === "F" ? hold() : "") + '</g></g></g></g>';
  };
  var shoe = function (back) {
    var c = A.shoes === "boots" ? "#a0673d" : A.shoes === "sandals" ? "#8a5a3b" : A.shoesC || "#2d2f45";
    if (back) c = shade(c, -0.14);
    if (A.shoes === "sandals") return bx(-6, -2, 19, 4, c, 2, 2) + Ln("M-1 -2q5 -6 10 0", c, 3.2) + Ln("M-1 -2q5 -6 10 0", K, 0.9);
    var s = (A.shoes === "boots" ? bx(-6, -12, 13, 12, c, 2.6, 3) : "") + P("M-7 -6h11q10 0 11 7v3h-22z", c, 2.6);
    if (A.shoes === "sneakers") s += R(-7, 1.5, 22, 2.6, "#fff", 0) + Ln("M0 -5l2 3M4 -5l2 3", K, 1.2);
    return s;
  };
  var leg = function (side, hx, hy) {
    var col = side === "B" ? bS : bc, skc = side === "B" ? skS : sk;
    var bare = long || A.bottom === "shorts" || A.bottom === "skirt", wd = A.bottom === "sirwal" ? 14 : 12;
    var th = long ? bx(-5.5, -2, 11, 16, skc, 2.6, 4) : A.bottom === "shorts" ? bx(-6.5, -3, 13, 11, col, 2.6, 4) + bx(-5.5, 7, 11, 8, skc, 2.6, 3) : bx(-wd / 2, -3, wd, 18, bare ? skc : col, 2.6, 4);
    var sh2 = bare ? bx(-5, -1, 10, 14, skc, 2.6, 3) : bx(-(wd - 1) / 2, -1, wd - 1, 14, col, 2.6, 3) + (A.bottom === "sirwal" ? bx(-6, 9, 12, 4, shade(col, -0.2), 2, 2) : "");
    return '<g transform="translate(' + hx + ' ' + hy + ')"><g data-j="th' + side + '">' + th + '<g transform="translate(0 14)"><g data-j="sh' + side + '">' + sh2 + '<g transform="translate(0 20)">' + shoe(side === "B") + '</g></g></g></g></g>';
  };
  /* behind the body: backpack, long hair, scarf tails */
  o += '<g data-j="bodyB">';
  if (A.acc === "backpack") o += bx(30, 82, 18, 30, "#ff8a1f", 2.6, 5) + bx(32, 94, 14, 10, "#ffb15c", 2, 3);
  if (!COVER_HAIR[A.head]) {
    if (A.hair === "long") o += P("M24 40v58q12 8 26 2l2 -60z", hr, 2.8) + P("M24 40v58q5 3 10 4v-62z", hS, 0);
    if (A.hair === "ponytail") o += P("M28 24q-22 4 -20 34q2 16 12 22q-4 -22 14 -40z", hr, 2.8) + bx(22, 20, 10, 9, "#ff3d8b", 2.2, 3);
    if (A.hair === "bun") o += bx(42, -6, 30, 22, hr, 2.8, 9) + R(48, -3, 14, 4, hH, 0, 2);
  }
  if (ck) o += P("M26 40q-8 30 -2 58l20 4q-6 -28 2 -52z", ck, 2.6);
  if (A.head === "hijab") o += P("M22 44q-6 40 6 58q18 8 40 2l8 -36z", hc, 2.8) + P("M22 44q-6 40 6 58l8 2q-8 -26 -2 -58z", shade(hc, -0.2), 0);
  if (A.head === "bedouin") o += P("M26 40q-10 26 -4 50l16 2q-4 -24 6 -42z", hc === AV0.headC ? "#f4f1ea" : hc, 2.6);
  o += '</g>';
  var under = long || A.bottom === "skirt";
  o += arm("B", 46, 86) + leg("B", 52, 116) + (under ? leg("F", 68, 116) : "");
  /* torso: a box with a darker left side plane */
  o += '<g data-j="torso">';
  var T = long ? "M44 78H78Q85 78 86 88L94 144Q62 152 30 144L38 88Q39 78 44 78Z" : "M44 78H78Q85 78 85 86L86 120H38L39 86Q39 78 44 78Z";
  var TS = long ? "M44 78H50L46 147Q37 146 30 144L38 88Q39 78 44 78Z" : "M44 78H50L48 120H38L39 86Q39 78 44 78Z";
  o += P(T, tc, 0) + P(TS, tS, 0) + Ln("M52 81h24", tH, 2.4, ' opacity=".7"') + P(T, "none", 2.8);
  if (!long && A.bottom === "skirt") o += P("M38 110h48l9 32q-31 8 -66 0z", bc, 2.6) + P("M38 110h8l-6 34q-6 -1 -11 -2z", bS, 0) + Ln("M52 114l-3 26M68 114l3 26", bS, 1.8);
  else if (!long) o += bx(37.5, 110, 49, 11, bc, 2.6, 2) + R(39, 111.5, 8, 8, bS, 0) + Ln("M62 112v8", bS, 1.4) + (A.bottom === "sirwal" ? "" : bx(58, 112, 8, 5, "#d9a441", 1.4, 1));
  var collar = P("M50 78q11 9 22 0", "none", 2.4);
  if (top === "yu") o += P("M48 78q13 12 26 0z", tS, 2.2) + Ln("M57 84v9M66 84v9", "#fff", 2) + Tx(64, 106, "YU", 13, "#fff", ' font-weight="800"') + Ln("M40 108h44", "#fff", 2.6);
  if (top === "hoodie") o += P("M48 78q13 12 26 0z", tS, 2.2) + Ln("M57 84v11M66 84v11", "#fff", 2) + bx(52, 98, 24, 10, tS, 2, 3);
  if (top === "tshirt") o += collar + Tx(64, 104, "ع", 15, "#fff", ' font-weight="800"');
  if (top === "plain") o += collar;
  if (top === "jacket") o += P("M58 78l4 32 4 -32z", "#f4f1ea", 2) + Ln("M58 78l-7 14 6 3M66 78l7 14 -6 3", K, 2.2) + Ln("M62 86v24", "#c9ccd8", 1.6) + bx(70, 98, 9, 6, tS, 1.8, 1);
  if (top === "jersey") o += Ln("M39 96h46", "#fff", 5) + Ln("M39 96h46", "#1f8a4c", 2) + Tx(65, 114, "10", 14, "#fff", ' font-weight="800"') + Ln("M50 79q12 8 24 0", "#fff", 3.2) + P("M44 78l4 0 -2 16z", "#14121a", 0);
  if (top === "thobe" || top === "robe") o += Ln("M62 80v26", K, 2) + C(62, 88, 1.4, K, 0) + C(62, 96, 1.4, K, 0) + P("M54 78q8 6 16 0", "none", 2.2) + Ln("M36 136q26 6 54 0", "rgba(38,40,68,.12)", 4) + (top === "robe" ? bx(36, 104, 52, 6, "#1fd1c1", 2.2, 2) : "");
  if (top === "abaya") o += Ln("M62 80v66", "#d9a441", 2.6) + Ln("M32 141q30 8 60 0", "#d9a441", 2.6) + P("M54 78q8 6 16 0", "none", 2.2, ' stroke="#d9a441"');
  if (top === "farwa") o += P("M44 78q18 14 36 0l-2 9q-16 10 -32 0z", "#f1e3c8", 2.2) + Ln("M62 88v56", "#f1e3c8", 7) + Ln("M31 141q31 9 62 0", "#f1e3c8", 6);
  if (top === "wetsuit") o += Ln("M40 92l2 26M84 92l-2 26", "#1fb5c9", 4) + Ln("M62 80v26", "#9aa0b8", 2.2);
  if (top === "armor") o += bx(44, 84, 36, 22, shade(tc, 0.12), 2.2, 6) + Ln("M48 92h28M48 99h28", shade(tc, -0.3), 1.8) + C(62, 95, 3.2, "#e0312b", 1.6) + [38, 46, 54, 62, 70, 78].map(function (x) { return bx(x, 112, 8, 14, "#c0392b", 2, 1); }).join("");
  if (top === "space") o += [[50, 94], [72, 104], [58, 110], [74, 90]].map(function (q) { return P("M" + q[0] + " " + (q[1] - 3) + "l1 2 2 1-2 1-1 2-1-2-2-1 2-1z", "#ffd23f", 0); }).join("") + P("M48 78q13 12 26 0z", tS, 2.2) + bx(56, 96, 14, 9, "#9aa0b8", 2, 2);
  if (top === "explorer") o += bx(41, 82, 11, 30, "#6f8f3a", 2.2, 2) + bx(70, 82, 13, 30, "#6f8f3a", 2.2, 2) + bx(72, 94, 9, 7, "#5a7a2e", 1.6, 1);
  if (A.acc === "scarf") o += P("M44 78q18 12 36 0l-1 8q-17 10 -34 0z", "#e0312b", 2.2) + P("M72 84l7 20-7 2-4-18z", "#1f8a4c", 2) + Ln("M48 82h26", "#fff", 1.6);
  if (A.acc === "medal") o += Ln("M55 78l7 18 7-18", "#1f6fd1", 3.2) + C(62, 100, 6, "#ffd23f", 2.4) + P("M62 97l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2-.3z", "#fff", 0);
  if (A.acc === "camera") o += Ln("M46 78L76 106", K, 2) + bx(66, 100, 18, 12, "#2b2d3a", 2.2, 2) + C(75, 106, 3.8, "#7fc8e8", 1.6);
  o += '</g>';
  if (!under) o += leg("F", 68, 116);
  /* the head: a rounded cube, darker left plane, lighter top edge */
  o += '<g transform="translate(60 78)"><g data-j="head"><g transform="translate(-60 -78)">';
  o += R(53, 68, 16, 12, skS, 0);
  var HD = "M42 6H82Q100 6 100 24V56Q100 74 82 74H42Q24 74 24 56V24Q24 6 42 6Z";
  o += P(HD, skS, 0) + P("M40 6H82Q100 6 100 24V56Q100 74 82 74H40Q35 60 35 40Q35 20 40 6Z", sk, 0) + P("M44 9H82Q95 9 97 20Q90 13 80 13H46Z", skH, 0, ' opacity=".55"') + P(HD, "none", 3.2);
  if (!NO_EAR[A.head]) o += bx(25, 38, 11, 15, sk, 2.6, 5) + Ln("M29 42v7", skS, 2);
  /* facial hair */
  if (A.fh === "stubble") o += P("M38 54q4 20 30 20q26 0 30 -20q-6 14 -30 14q-24 0 -30 -14z", hr, 0, ' opacity=".22"');
  if (A.fh === "beard") o += P("M35 50Q36 78 66 79Q96 78 99 50Q94 66 86 64Q76 69 66 68Q56 69 46 64Q39 66 35 50Z", hr, 2.6) + P("M35 50Q36 70 44 76L46 64Q39 66 35 50Z", hS, 0);
  if (A.fh === "goatee") o += P("M63 66h12q0 9 -6 9t-6 -9z", hr, 2.2);
  /* eyes: tall beads with two highlights */
  var EY = 45, eye = function (x) {
    if (A.eyes === "happy") return Ln("M" + (x - 5) + " " + (EY + 2) + "q5 -8 10 0", K, 3.4);
    if (A.eyes === "cool") return Ln("M" + (x - 5.5) + " " + (EY - 1) + "h11", K, 3.2) + P("M" + (x - 4.5) + " " + EY + "q4.5 7 9 0z", K, 0);
    var s2 = '<g data-blink="1" style="transform-origin:' + x + 'px ' + EY + 'px">' + E(x, EY, 4.8, 6.6, K, 0) + E(x, EY + 2, 3.3, 4, A.eyeC, 0) + C(x - 1.5, EY - 2.6, 2.1, "#fff", 0) + C(x + 1.7, EY + 3.4, 0.9, "#fff", 0);
    if (A.eyes === "sparkle") s2 += P("M" + (x + 1.5) + " " + (EY - 3) + "l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z", "#fff", 0);
    return s2 + '</g>';
  };
  o += A.eyes === "wink" ? eye(56) + Ln("M77 46q5 -6 10 0", K, 3.2) : eye(56) + eye(82);
  if (A.acc === "glasses") o += bx(47, 38, 18, 15, "rgba(255,255,255,.18)", 2.6, 4) + bx(73, 38, 18, 15, "rgba(255,255,255,.18)", 2.6, 4) + Ln("M65 44h8M47 43l-12 -2", K, 2.4);
  if (A.acc === "sunglasses") o += P("M46 38h20v8q0 7 -8 7h-5q-7 0 -7 -7zM72 38h20v8q0 7 -8 7h-5q-7 0 -7 -7z", "#14121a", 2.4) + Ln("M66 40h6M46 40l-11 -2", K, 2.4) + Ln("M50 41l3 5M76 41l3 5", "#fff", 1.6, ' opacity=".6"');
  var bw = A.brows === "bold" ? 3.8 : 2.6, by = A.brows === "arched" ? -4 : -1.5, brc = shade(hr, hr === "#d9a441" || hr === "#c9c3c0" ? -0.45 : -0.05);
  if (A.eyes !== "cool" && A.head !== "space") o += Ln("M50 34q6 " + by + " 12 0M76 34q6 " + by + " 12 0", brc, bw);
  o += P("M69 49l3.5 6h-6z", skS, 0);
  o += E(47, 57, 5.5, 3.2, "#ff7aa0", 0, ' opacity=".5"') + E(91, 57, 4.5, 3, "#ff7aa0", 0, ' opacity=".5"');
  if (A.fh === "mustache" || A.fh === "beard") o += P("M60 59q5 -4 9 -1q4 -3 9 1q-4 4 -9 1q-5 3 -9 -1z", hr, 1.8);
  o += {
    smile: Ln("M63 61q6 5 12 0", K, 2.8),
    grin: P("M61 59h16q-1 9 -8 9t-8 -9z", "#5a1f2a", 2.2) + R(62.5, 60, 13, 2.6, "#fff", 0),
    open: bx(64, 59, 10, 9, "#5a1f2a", 2.2, 4) + R(66, 64, 6, 2.4, "#ff7a8a", 0, 1),
    smirk: Ln("M63 63q7 1 12 -4", K, 2.8),
    tongue: P("M62 59h14q-1 8 -7 8t-7 -8z", "#5a1f2a", 2.2) + P("M66 63q3 6 6 0z", "#ff7a8a", 1.4),
    flat: Ln("M64 62h10", K, 2.8),
    o: E(69, 63, 3.6, 4.2, "#5a1f2a", 2.2),
    sad: Ln("M63 64q6 -5 12 0", K, 2.8)
  }[A.mouth] || "";
  /* hair: chunky faceted blocks */
  if (!COVER_HAIR[A.head] && A.hair !== "bald") {
    var hf = {
      short: "M21 44V24Q21 1 46 1H78Q103 1 103 26V34L95 25L88 32L80 21L70 29L60 19L50 27L42 19L37 29V46Z",
      sidepart: "M21 46V24Q21 1 46 1H78Q103 1 103 28V38Q96 20 78 18Q62 18 52 26Q44 22 37 30V46Z",
      spiky: "M21 46V22L14 14L24 10L22 -2L36 4L44 -8L54 2L64 -9L72 2L84 -6L88 6L102 4L98 16L106 24L103 34L94 24L86 30L78 20L68 28L58 18L48 26L40 18L37 30V46Z",
      long: "M20 70V24Q20 0 46 0H78Q104 0 104 26V40Q98 22 82 18Q76 26 62 26Q50 26 42 20Q38 26 36 34V70Z",
      bun: "M21 44V24Q21 2 46 2H78Q103 2 103 26V32Q94 18 74 16Q56 16 44 22Q38 26 37 32V44Z",
      ponytail: "M21 44V24Q21 2 46 2H78Q103 2 103 26V32Q94 18 74 16Q56 16 44 22Q38 26 37 32V44Z"
    }[A.hair];
    if (A.hair === "curly") {
      var cq = [[18, 30], [18, 16], [28, 4], [42, -2], [56, -4], [70, -4], [84, -2], [96, 8], [100, 22], [30, 18], [46, 10], [62, 8], [78, 10], [18, 42]];
      o += cq.map(function (q) { return bx(q[0] - 1, q[1] - 1, 18, 18, K, 0, 7); }).join("") + cq.map(function (q, i) { return bx(q[0] + 1.5, q[1] + 1.5, 13, 13, i % 3 ? hr : hH, 0, 5); }).join("");
    } else if (hf) o += P(hf, hr, 3) + P("M21 26Q21 6 34 3L37 46H21Z", hS, 0) + P(hf, "none", 3) + P("M48 5H74L68 10H52Z", hH, 0, ' opacity=".8"');
  }
  if (A.hair === "bald" && !COVER_HAIR[A.head]) o += P("M46 10H76L72 14H50Z", "#fff", 0, ' opacity=".5"');
  /* headwear */
  if (ck) {
    o += P("M16 52Q12 14 40 2H84Q108 4 106 40L104 52Q98 24 72 22H48Q32 24 30 44L28 76L16 80Z", ck, 2.8) + P("M16 52L28 76L16 80Z", "rgba(38,40,68,.12)", 0);
    o += P("M24 16Q62 2 102 14V22Q62 10 24 24Z", "#14121a", 2) + P("M22 27Q62 13 104 25V32Q62 21 22 35Z", "#14121a", 2) + Ln("M34 15q24 -7 54 -3", "rgba(255,255,255,.35)", 1.6);
  }
  if (A.head === "hijab") {
    o += P("M16 50Q14 -2 62 -2Q110 -2 108 50Q108 76 98 86Q70 100 30 88Q16 76 16 50ZM40 22Q38 48 42 66Q48 76 70 76Q94 76 97 62Q100 44 96 26Q90 18 70 18Q48 18 40 22Z", hc, 2.8, ' fill-rule="evenodd"');
    o += P("M16 50Q14 10 40 2L40 22Q38 48 42 66L30 88Q16 76 16 50Z", shade(hc, -0.18), 0) + Ln("M46 6q24 -8 50 2", "rgba(255,255,255,.4)", 2.6) + P("M28 86Q60 104 100 84L104 94Q62 116 26 96Z", hc, 2.6);
  }
  if (A.head === "bedouin") { var bwc = hc === AV0.headC ? "#f4f1ea" : hc; o += P("M20 46Q16 4 62 2Q106 2 104 40Q92 24 62 24Q34 24 26 46Z", bwc, 2.8) + Ln("M24 30Q62 6 102 26M24 38Q62 16 104 34", shade(bwc, -0.22), 2.4) + P("M20 46L30 72L20 76Z", bwc, 2.2); }
  if (A.head === "kufi") o += P("M30 24Q30 2 62 2Q94 2 96 24Z", "#f4f1ea", 2.6) + Ln("M36 16h54M40 9h46", "#d8d2c4", 1.6);
  if (A.head === "cap") o += P("M20 32Q20 -2 62 -2Q102 -2 102 30Z", hc, 2.8) + P("M20 32Q20 4 40 0L42 30Z", shade(hc, -0.2), 0) + P("M86 26H116Q118 33 108 35H84Z", shade(hc, -0.25), 2.6) + C(62, -1, 2.8, K, 0) + Tx(64, 24, "J", 13, "#fff", ' font-weight="800"');
  if (A.head === "beanie") o += P("M20 36Q20 -6 62 -6Q104 -6 104 36Z", hc, 2.8) + bx(17, 26, 90, 12, shade(hc, -0.18), 2.8, 4) + bx(54, -16, 16, 14, "#fff", 2.4, 6) + Ln("M40 4v20M56 0v24M72 0v24M88 4v20", shade(hc, -0.12), 2);
  if (A.head === "sunhat") o += E(62, 26, 54, 9, "#c9a26b", 3) + P("M32 26Q32 -6 62 -6T92 26Z", "#c9a26b", 2.8) + Ln("M33 18q29 7 58 0", "#8a5a3b", 5);
  if (A.head === "grad") o += P("M30 26Q30 10 62 10T94 26V32Q62 22 30 32Z", "#2b2d3a", 2.6) + P("M14 12L62 -4L112 10L64 26Z", "#2b2d3a", 2.6) + Ln("M24 10l38 -12", "#5a5e80", 1.8) + C(62, 11, 2.6, "#ffd23f", 1.2) + Ln("M62 11q26 2 34 16v12", "#ffd23f", 2.6) + bx(92, 38, 8, 10, "#ffd23f", 1.6, 2);
  if (A.head === "crown") o += P("M34 16L36 -6L48 6L62 -10L76 6L88 -6L90 16Z", "#ffd23f", 2.8) + C(62, 6, 3, "#e0312b", 1.4) + C(47, 10, 2.4, "#1fd1c1", 1.2) + C(77, 10, 2.4, "#1fd1c1", 1.2);
  if (A.head === "roman") o += P("M18 50Q14 0 62 0T106 50H98Q96 20 62 20T26 50Z", "#d9a441", 2.8) + P("M18 50Q14 4 40 2L38 22Q28 30 26 50Z", "#b8862e", 0) + P("M42 2Q62 -24 84 2Q72 -2 62 4Q52 -2 42 2Z", "#e0312b", 2.4) + bx(20, 46, 10, 22, "#d9a441", 2.2, 3);
  if (A.head === "mask") o += Ln("M22 42h82", "#1f8fff", 4.5) + bx(44, 34, 52, 20, "rgba(160,220,255,.6)", 2.8, 7) + Ln("M100 36v-22q0 -5 5 -5h3", K, 4.4) + Ln("M100 36v-22q0 -5 5 -5h3", "#ff8a1f", 2.2);
  if (A.head === "iris") o += [26, 42, 62, 82, 98].map(function (x, i) { var y = i === 2 ? -2 : i % 4 === 0 ? 14 : 3; return '<g transform="translate(' + x + ' ' + y + ')">' + P("M0 -7q5 5 2 9h-4q-3 -4 2 -9z", "#3b1458", 1.4) + P("M-6 -1q5 0 5 5l-2 2q-5 -2 -3 -7zM6 -1q-5 0 -5 5l2 2q5 -2 3 -7z", "#5c2390", 1.4) + '</g>'; }).join("");
  if (A.head === "space") o += bx(12, -6, 100, 92, "rgba(190,230,255,.25)", 3.2, 30) + Ln("M26 12q14 -12 32 -12", "#fff", 5, ' opacity=".8"') + P("M22 80q40 16 80 0l2 9q-42 16 -84 0z", "#f4f1ea", 2.6);
  if (A.acc === "headphones") o += Ln("M24 44q-4 -46 38 -46t38 44", K, 7) + Ln("M24 44q-4 -46 38 -46t38 44", "#ff3d8b", 3.4) + bx(16, 36, 14, 22, "#ff3d8b", 2.6, 5);
  o += '</g></g></g>';
  o += arm("F", 76, 86);
  o += '</g>';
  var a0 = rigAngles(pose, 0.3);
  o = o.replace('data-j="root" transform="translate(0 0)"', 'data-j="root" transform="translate(0 ' + n1(a0.y) + ') rotate(' + n1(a0.r) + ' 60 116)"');
  ["uaF", "faF", "uaB", "faB", "thF", "shF", "thB", "shB", "head"].forEach(function (k) { o = o.replace('data-j="' + k + '"', 'data-j="' + k + '" transform="rotate(' + n1(a0[k]) + ')"'); });
  return o;
}
function avatarSVG(A, pose, cls) {
  A = Object.assign({}, typeof AV0 !== "undefined" ? AV0 : {}, A || {}); pose = pose || "idle";
  if (pose === "stand") pose = "idle";
  var head = /headcrop/.test(cls || ""), still = head || /still/.test(cls || "");
  var vb = head ? "12 -20 100 100" : "0 -4 120 164";
  return '<svg class="av2 ' + (cls || "") + '" viewBox="' + vb + '" data-pose="' + pose + '"' + (still ? "" : ' data-anim="1"') + ' role="img" aria-label="' + esc(A.label || "Avatar") + '">' +
    (head ? "" : '<ellipse class="avsh" cx="62" cy="153" rx="30" ry="4.5" fill="rgba(38,40,68,.22)"/>') + avBody(A, pose, "a" + (++avN)) + '</svg>';
}


/* ---------- the rig: poses as joint angles over time ---------- */
var RIG = { list: [], raf: 0, reduce: window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches };
function rigAngles(pose, t) {
  var a = { y: 0, r: 0, head: 0, uaF: 10, faF: -10, uaB: -10, faB: -10, thF: 0, shF: 0, thB: 0, shB: 0 };
  if (pose === "run") {
    var p = t * Math.PI * 2 / 0.62;
    a.y = -Math.abs(Math.cos(p)) * 4; a.r = 7; a.head = -5 + Math.sin(p * 2) * 2;
    a.thF = -40 * Math.sin(p); a.thB = 40 * Math.sin(p);
    a.shF = 20 + 45 * Math.max(0, Math.sin(p + 1.3)); a.shB = 20 + 45 * Math.max(0, Math.sin(p + 1.3 + Math.PI));
    a.uaF = 45 * Math.sin(p); a.uaB = -45 * Math.sin(p); a.faF = -75; a.faB = -75;
  } else if (pose === "walk") {
    var q = t * Math.PI * 2 / 1.0;
    a.y = -Math.abs(Math.cos(q)) * 1.6; a.thF = -22 * Math.sin(q); a.thB = 22 * Math.sin(q); a.shF = 6 + 16 * Math.max(0, Math.sin(q + 1.3)); a.shB = 6 + 16 * Math.max(0, Math.sin(q + 1.3 + Math.PI));
    a.uaF = 22 * Math.sin(q); a.uaB = -22 * Math.sin(q); a.faF = -25; a.faB = -25;
  } else if (pose === "wave") {
    a.y = Math.sin(t * 2) * 0.8; a.uaF = -100 + Math.sin(t * 7) * 5; a.faF = -50 + Math.sin(t * 7) * 26; a.uaB = 12; a.faB = -14; a.head = 4 + Math.sin(t * 1.5) * 3;
  } else if (pose === "cheer") {
    var j = Math.abs(Math.sin(t * 4.4)); a.y = -j * 10; a.uaF = -125 + j * 10; a.uaB = 125 - j * 10; a.faF = -30; a.faB = 30; a.thF = -10 * j; a.shF = 25 * j; a.thB = 10 * j; a.shB = 25 * j; a.head = -6;
  } else if (pose === "jump") {
    a.y = -2; a.thF = -55; a.shF = 80; a.thB = 20; a.shB = 70; a.uaF = -110; a.uaB = 60; a.faF = -40; a.faB = -40; a.r = -6;
  } else {
    a.y = Math.sin(t * 2.2) * 1.2; a.uaF = 8 + Math.sin(t * 2.2) * 3; a.uaB = -6 - Math.sin(t * 2.2) * 3; a.faF = -12; a.faB = -12; a.head = Math.sin(t * 0.9) * 3;
  }
  return a;
}
function rigApply(svg, t) {
  var j = svg._j; if (!j) { j = svg._j = {}; svg.querySelectorAll("[data-j]").forEach(function (g) { j[g.getAttribute("data-j")] = g; }); svg._b = svg.querySelectorAll("[data-blink]"); }
  var a = rigAngles(svg.getAttribute("data-pose"), t + (svg._ph || 0));
  if (j.root) j.root.setAttribute("transform", "translate(0 " + n1(a.y) + ") rotate(" + n1(a.r) + " 60 116)");
  ["uaF", "faF", "uaB", "faB", "thF", "shF", "thB", "shB", "head"].forEach(function (k) { if (j[k]) j[k].setAttribute("transform", "rotate(" + n1(a[k]) + ")"); });
  var bl = ((t + (svg._ph || 0)) % 4.2) > 4.05;
  if (svg._b) for (var i = 0; i < svg._b.length; i++) svg._b[i].style.transform = bl ? "scaleY(.12)" : "";
}
function rigScan(root) {
  var found = (root || document).querySelectorAll("svg.av2[data-anim]");
  for (var i = 0; i < found.length; i++) if (RIG.list.indexOf(found[i]) < 0) { found[i]._ph = Math.random() * 3; RIG.list.push(found[i]); rigApply(found[i], 0); }
  if (!RIG.raf && !RIG.reduce) RIG.raf = requestAnimationFrame(rigTick);
}
function rigTick(ts) {
  var t = ts / 1000;
  RIG.list = RIG.list.filter(function (s) { return s.isConnected; });
  for (var i = 0; i < RIG.list.length; i++) { var s = RIG.list[i]; if (s.closest(".paused")) continue; rigApply(s, t); }
  RIG.raf = RIG.list.length ? requestAnimationFrame(rigTick) : 0;
}
/* the static first frame is set as soon as the markup lands, so even thumbnails are posed */
if ("MutationObserver" in window) new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { rigScan(); break; } }).observe(document.documentElement, { childList: true, subtree: true });

/* ---------- pets 3.0: blocky toy animals, side view facing right, viewBox 0 -4 70 58, feet on y 50 ---------- */
function pbox(x, y, w, h, c, rx) { return R(x, y, w, h, c, 0, rx) + R(x + 1, y + h * 0.6, w - 2, h * 0.4 - 1, shade(c, -0.16), 0, Math.min(rx, 4)) + R(x + 4, y + 2, w * 0.5, 2.4, shade(c, 0.35), 0, 1.2, ' opacity=".7"') + R(x, y, w, h, "none", 2.6, rx); }
function phead(x, y, w, h, c, rx) { return R(x, y, w, h, shade(c, -0.17), 0, rx) + P("M" + (x + w * 0.26) + " " + y + "H" + (x + w - rx) + "Q" + (x + w) + " " + y + " " + (x + w) + " " + (y + rx) + "V" + (y + h - rx) + "Q" + (x + w) + " " + (y + h) + " " + (x + w - rx) + " " + (y + h) + "H" + (x + w * 0.26) + "Z", c, 0) + R(x, y, w, h, "none", 2.6, rx); }
function peye(x, y, r) { r = r || 2.6; return E(x, y, r * 0.8, r * 1.15, "#1a1220", 0) + C(x - r * 0.25, y - r * 0.45, r * 0.38, "#fff", 0); }
function plegs(xs, c, y1, y2, w) { w = w || 6; return xs.map(function (x, i) { return '<g class="' + (i % 2 ? "plB" : "plA") + '">' + R(x - w / 2, y1, w, y2 - y1, i < 2 ? shade(c, -0.15) : c, 2.4, 2) + R(x - w / 2 - 0.5, y2 - 2.5, w + 1, 2.5, shade(c, -0.4), 0, 1) + '</g>'; }).join(""); }
function petInner(id, col) {
  var o = "";
  if (id === "cat") {
    var c = col || "#f0a04b";
    o += '<g class="tail">' + P("M14 34Q2 32 4 16", "none", 0) + Ln("M15 34Q3 32 5 14", K, 8) + Ln("M15 34Q3 32 5 14", c, 4.6) + Ln("M5.5 18v-4", "#fff6e6", 4) + '</g>' + plegs([18, 24, 38, 44], c, 38, 50) + pbox(11, 26, 38, 16, c, 6) + Ln("M22 27v6M29 27v7", shade(c, -0.22), 2.4);
    o += P("M38 14L40 2L48 10ZM56 10L64 2L66 14Z", c, 2.4) + P("M41 6L46 10H41ZM59 10L63 6V10Z", "#ff9aa8", 0) + phead(35, 9, 32, 24, c, 8) + R(48, 22, 18, 10, "#fff6e6", 0, 4) + peye(50, 19) + peye(61, 19) + P("M55 23h4l-2 2.4z", "#ff7a8a", 1) + Ln("M48 25h-9M48 27l-8 3M66 25h6M66 27l5 2", K, 1.1);
  }
  if (id === "hedgehog") o += plegs([22, 42], "#5a3825", 44, 50, 5) + P("M8 46Q6 18 30 16Q50 16 56 30L58 46Z", "#7a4f32", 2.6) + [[10, 32], [14, 22], [22, 15], [31, 12], [40, 13], [48, 18], [9, 42]].map(function (q) { return P("M" + q[0] + " " + q[1] + "l-3 -9 9 4z", "#4a2c1c", 1.6); }).join("") + P("M10 38L52 34", "none", 0) + phead(42, 26, 22, 18, "#f1d2b0", 7) + bx(62, 32, 6, 6, "#1a1220", 0, 3) + peye(53, 32, 2.4) + E(50, 38, 3, 2, "#ff9aa8", 0, ' opacity=".6"');
  if (id === "ibex") o += plegs([18, 24, 40, 46], "#c9a26b", 34, 50, 5) + pbox(11, 20, 40, 16, "#c9a26b", 6) + Ln("M15 31h32", "#e9d2a6", 3) + Ln("M50 12Q42 -6 26 -2", K, 7.5) + Ln("M50 12Q42 -6 26 -2", "#8a5a3b", 4) + Ln("M44 4l-3 -3M38 0l-2 -4M32 -2l0 -4", K, 1.4) + phead(44, 8, 20, 20, "#c9a26b", 6) + P("M60 26q2 8 -4 10l-2 -6z", "#6a4a2a", 1.8) + peye(56, 15, 2.4) + C(63, 22, 1.2, K, 0);
  if (id === "turtle") o += '<g class="plA">' + bx(10, 38, 10, 8, "#8fd07f", 2.2, 3) + '</g><g class="plB">' + bx(44, 38, 10, 8, "#8fd07f", 2.2, 3) + '</g>' + P("M8 40L12 22L24 14H44L56 22L60 40Z", "#3a9a5a", 2.8) + P("M24 14L30 26H42L44 14ZM12 22L30 26L24 40H8ZM56 22L42 26L46 40H60Z", "#2c7a46", 1.6) + P("M30 26H42L46 40H24Z", "#4ab06a", 1.6) + bx(6, 38, 56, 5, "#e9d27a", 2.4, 2) + phead(56, 24, 16, 14, "#8fd07f", 5) + peye(66, 30, 2.2);
  if (id === "camel") o += plegs([16, 22, 38, 44], "#d9a96a", 34, 50, 5) + P("M8 38V28Q8 22 14 22Q18 6 30 10Q36 14 38 22H50Q56 22 56 28V38Z", "#d9a96a", 2.6) + P("M8 32H56V38H8Z", "#c08b4f", 0) + bx(14, 22, 30, 8, "#e0312b", 2.2, 2) + [17, 24, 31, 38].map(function (x) { return R(x, 30, 3, 5, "#ffd23f", 0, 1); }).join("") + P("M52 28L58 4H66L62 28Z", "#d9a96a", 2.6) + phead(56, -2, 18, 12, "#d9a96a", 4) + peye(66, 2, 2.2) + Ln("M72 7l2 1", K, 1.4);
  if (id === "fox") o += '<g class="tail">' + P("M16 34Q0 34 2 18Q12 16 20 28Z", "#e8742c", 2.4) + P("M2 18Q2 24 6 26L4 18Z", "#fff", 0) + '</g>' + plegs([22, 28, 40, 46], "#9a3f12", 40, 50, 5) + pbox(15, 28, 36, 14, "#e8742c", 6) + P("M38 14L38 -2L48 8ZM58 8L68 -2L68 14Z", "#e8742c", 2.4) + P("M40 2L45 8H40ZM61 8L66 2V8Z", "#3a1a0a", 0) + phead(36, 6, 32, 24, "#e8742c", 8) + P("M48 18H68V26Q68 30 60 30H52Q48 30 48 26Z", "#fff", 0) + peye(50, 16) + peye(61, 16) + bx(64, 19, 5, 4, "#1a1220", 0, 2);
  if (id === "finch") o += '<g class="flap">' + P("M24 22L6 10L4 18L22 28Z", "#c23e64", 2.2) + '</g>' + P("M8 26L0 30L8 34Z", "#b23e64", 2) + pbox(10, 16, 34, 22, "#ef7fa0", 9) + R(30, 26, 12, 10, "#ffc3d4", 0, 4) + P("M44 22L54 25L44 28Z", "#d9a441", 1.8) + peye(38, 22, 2.4) + Ln("M22 38l-1 10M30 38v10", K, 2.4);
  if (id === "oryx") o += plegs([16, 22, 38, 44], "#f4f1ea", 34, 50, 5) + pbox(10, 20, 40, 16, "#f4f1ea", 6) + Ln("M14 33h32", "#8a5a3b", 2.6) + Ln("M50 10L40 -10M54 10L48 -10", K, 3.2) + phead(44, 8, 20, 18, "#f4f1ea", 6) + R(54, 10, 4, 14, "#3a2a1e", 0, 2) + bx(46, 20, 18, 4, "#3a2a1e", 0, 2) + peye(56, 14, 2.3);
  if (id === "falcon") o += '<g class="flap">' + P("M22 24L2 14L4 30L22 32Z", "#7a5a3a", 2.4) + '</g>' + pbox(16, 14, 30, 30, "#a07e5a", 10) + P("M24 28H40V40Q32 44 24 40Z", "#f1e3c8", 0) + Ln("M27 32l2 2M33 34l2 2M29 38l2 2", "#8a6a4a", 1.6) + P("M46 20L56 24L48 30Z", "#d9a441", 2) + peye(40, 21, 2.8) + Ln("M38 25l-3 5", "#3a2a1a", 2.4) + Ln("M26 44l-2 6M36 44l2 6", "#d9a441", 3);
  if (id === "horse") o += plegs([14, 20, 40, 46], "#a0673d", 34, 50, 5) + P("M6 32Q-2 36 2 48", "none", 0) + Ln("M8 28Q-2 34 2 46", "#3a2418", 6) + pbox(7, 22, 44, 16, "#a0673d", 7) + P("M44 26L50 6L62 4L58 28Z", "#a0673d", 2.6) + phead(52, 2, 18, 14, "#a0673d", 5) + P("M48 6L44 26L50 24L54 6Z", "#3a2418", 2) + peye(60, 7, 2.4) + C(67, 12, 1.2, K, 0) + P("M52 2l2 -6 4 5z", "#a0673d", 2);
  if (id === "sheep") o += plegs([20, 26, 38, 44], "#3a3d5c", 38, 50, 5) + [[12, 22], [22, 18], [32, 18], [42, 22], [12, 30], [22, 30], [32, 30], [42, 30]].map(function (q) { return bx(q[0] - 1, q[1] - 1, 14, 14, K, 0, 5); }).join("") + [[12, 22], [22, 18], [32, 18], [42, 22], [12, 30], [22, 30], [32, 30], [42, 30]].map(function (q, i) { return bx(q[0] + 1, q[1] + 1, 10, 10, i % 3 ? "#fbf8f0" : "#e9e2d2", 0, 4); }).join("") + bx(4, 30, 12, 12, "#fbf8f0", 2.4, 5) + phead(46, 18, 18, 18, "#5a3a2a", 6) + bx(42, 20, 8, 5, "#5a3a2a", 2, 2) + peye(57, 25, 2.2);
  return o;
}
function petSVG(id, cls) { return '<svg class="pet pet-' + id + ' ' + (cls || "") + '" viewBox="0 -4 70 58" role="img" aria-label="' + id + '"><ellipse cx="34" cy="51" rx="22" ry="3" fill="rgba(38,40,68,.22)"/>' + petInner(id) + '</svg>'; }
