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
function Tx(x, y, t, size, f, ex) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="middle" font-family="Baloo Bhaijaan 2,Noto Naskh Arabic,sans-serif" font-weight="800" font-size="' + size + '" fill="' + f + '" stroke="' + K + '" stroke-width="' + n1(size * 0.16) + '" paint-order="stroke" stroke-linejoin="round"' + (ex || "") + '>' + t + '</text>'; }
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
var NSKINS = ["#ffe0c4", "#f6c79e", "#e2a877", "#c98a5a", "#9a6038", "#6f4226"];
/* a small townsperson, 3/4 view facing right, about 46 units tall; o: skin, top, bottom, head (shemagh|hatta|hijab|cap|kufi|hair|long|bedouin|helmet|bald), hc, hair, bag, item, robe */
function npc(o, walk) {
  o = o || {};
  var sk = NSKINS[o.skin == null ? 2 : o.skin], tc = o.top || "#2b4fa8", bc = o.bottom || "#3a3d5c", hc = o.hc || "#e0312b", hair = o.hair || "#2a1c16", s = "";
  var leg = function (x, cls) { return '<g class="' + cls + '">' + Ln("M" + x + " 30v12", K, 6.5) + Ln("M" + x + " 30v12", o.robe ? sk : bc, 3.6) + P("M" + (x - 3) + " 41h8q2 0 2 3h-10z", o.shoe || "#2d2f45", 1.6) + '</g>'; };
  s += '<ellipse cx="13" cy="46" rx="11" ry="2.2" fill="rgba(38,40,68,.25)"/>';
  if (o.bag === "back") s += R(2, 18, 9, 13, o.bagC || "#ff8a1f", 2, 3);
  if (o.head === "hijab" || o.head === "shemagh" || o.head === "hatta" || o.head === "bedouin") s += P("M5 12q0 -12 9 -12t9 12l1 10q-10 4 -20 0z", o.head === "hatta" ? "url(#gck)" : o.head === "hijab" ? hc : "#f4f1ea", 2);
  s += leg(10, walk ? "lgA" : "") + leg(16, walk ? "lgB" : "");
  s += P(o.robe ? "M6 18q7 -3 14 0l3 24h-20z" : "M6 18q7 -3 14 0l1 13h-16z", tc, 2.2);
  s += P(o.robe ? "M16 18q4 1 4 3l3 21h-5z" : "M16 18q4 1 4 3l1 10h-4z", shade(tc, -0.2), 0);
  s += '<g class="' + (walk ? "amA" : "") + '">' + Ln("M8 20q-3 6 -2 11", K, 5.6) + Ln("M8 20q-3 6 -2 11", tc, 3) + C(6, 32, 2.2, sk, 1.4) + '</g>';
  s += C(14, 10, 8.5, sk, 2.2) + C(18.5, 10, 1.3, K, 0) + Ln("M16 14q2 1.5 4 0", K, 1.1) + C(21, 12, 1.4, "#ff8fa8", 0, ' opacity=".6"');
  if (o.head === "shemagh" || o.head === "hatta") s += P("M5 9q1 -10 10 -10t9 9q-9 -4 -19 1z", o.head === "hatta" ? "url(#gck)" : "#f4f1ea", 2) + E(14.5, 2.5, 8.5, 2.2, "none", 0, ' stroke="#14121a" stroke-width="2"');
  else if (o.head === "hijab") s += P("M5 12q-1 -13 9.5 -13t9.5 11q-4 -6 -9 -6q-6 0 -10 8z", hc, 2);
  else if (o.head === "cap") s += P("M6 7q0 -8 8.5 -8t8.5 7z", hc, 2) + P("M17 6l9 1-1 2-9 0z", shade(hc, -0.2), 1.6);
  else if (o.head === "kufi") s += P("M6 6q0 -7 8.5 -7t8.5 6z", "#f4f1ea", 2);
  else if (o.head === "bedouin") s += P("M5 9q1 -10 10 -10t9 9q-9 -4 -19 1z", "#f4f1ea", 2) + E(14.5, 2.5, 8.5, 2.2, "none", 0, ' stroke="#14121a" stroke-width="2"');
  else if (o.head === "helmet") s += P("M4 9q0 -11 10 -11t10 11z", "#d9a441", 2) + P("M8 -2q6 -8 12 0", "#e0312b", 2.4);
  else if (o.head === "long") s += P("M5 13q-1 -15 10 -15t9 12q-4 -6 -10 -6q-5 0 -9 9z", hair, 2) + P("M5 9q-3 10 2 16l3 -2q-3 -6 -1 -12z", hair, 1.8);
  else if (o.head !== "bald") s += P("M5.5 9q0 -10 9 -10t9 8q-5 -4 -9 -3q-4 -1 -9 5z", hair, 2);
  if (o.item === "coffee") s += R(23, 22, 5, 6, "#fff", 1.4, 1) + Ln("M21 24l2 2", K, 1.4);
  if (o.item === "books") s += R(19, 20, 8, 10, "#7b5cff", 1.6, 1) + R(20, 23, 8, 8, "#ffd23f", 1.4, 1);
  if (o.item === "phone") s += R(20, 18, 5, 8, "#1a1b28", 1.4, 1);
  if (o.item === "bag") s += P("M20 26h9l-1 10h-7z", "#ff8fb0", 1.6) + Ln("M22 26q2.5 -5 5 0", K, 1.2);
  return s;
}
function npcSVG(o, walk, cls) { return '<svg class="npc ' + (cls || "") + '" viewBox="-2 -6 32 56" width="32" height="56">' + npc(o, walk) + '</svg>'; }
function npcAt(x, y, o, sc) { return '<g transform="translate(' + n1(x - 14 * (sc || 1)) + ' ' + n1(y - 48 * (sc || 1)) + ') scale(' + (sc || 1) + ')">' + npc(o) + '</g>'; }

/* ---------- animals ---------- */
function catArt(x, y, c) { c = c || "#f0a04b"; return '<g class="cat">' + Ln("M" + (x - 10) + " " + (y - 6) + "q-10 -2 -8 -14", K, 4.6) + Ln("M" + (x - 10) + " " + (y - 6) + "q-10 -2 -8 -14", c, 2.4) + P("M" + (x - 12) + " " + y + "q-2 -12 10 -13q11 1 10 13z", c, 2) + P("M" + (x - 2) + " " + (y - 13) + "l1 -8 4 4h5l4 -4 1 8q0 8 -7.5 8t-7.5 -8z", c, 2) + C(x + 3, y - 14, 1.2, K, 0) + C(x + 8, y - 14, 1.2, K, 0) + Ln("M" + (x - 6) + " " + (y - 9) + "l4 2", shade(c, -0.25), 1.4) + '</g>'; }
function pigeons(x, y) { var o = ""; [[0, 0], [12, 2], [24, -1]].forEach(function (q) { var px = x + q[0], py = y + q[1]; o += P("M" + (px - 5) + " " + py + "q1 -7 7 -7q5 0 6 4l3 1 -3 1q-1 4 -7 4z", "#9aa0b8", 1.6) + C(px + 4, py - 5, 0.9, K, 0) + Ln("M" + px + " " + py + "v3", "#ff7a6a", 1.2); }); return o; }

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
var COVER_HAIR = { hatta: 1, shemagh: 1, hijab: 1, bedouin: 1, roman: 1, space: 1, mask: 0 };
function cap2(x1, y1, x2, y2, w, fill) { return Ln("M" + x1 + " " + y1 + "L" + x2 + " " + y2, K, w + 5) + Ln("M" + x1 + " " + y1 + "L" + x2 + " " + y2, fill, w); }
function avatarSVG(A, pose, cls) {
  A = Object.assign({}, typeof AV0 !== "undefined" ? AV0 : {}, A || {}); pose = pose || "idle";
  if (pose === "stand") pose = "idle";
  var id = "a" + (++avN), sk = SKIN6[A.skin] || SKIN6[1], skS = shade(sk, -0.13), skH = shade(sk, 0.35);
  var tc = A.topC, bc = A.bottomC, long = !!LONG_TOPS[A.top], top = A.top;
  var fixed = { thobe: ["#f6f4ef", 0], robe: ["#f6f4ef", 0], abaya: ["#2b2d3a", 0], jersey: ["#e0312b", 1], farwa: ["#8a5a3b", 1], wetsuit: ["#23262f", 1], armor: ["#d9a441", 1], space: ["#2b2d6e", 1], explorer: ["#c9a26b", 1] };
  if (fixed[top] && (fixed[top][1] || tc === AV0.topC)) tc = fixed[top][0];
  if (top === "wetsuit") bc = "#23262f";
  var tS = shade(tc, -0.22), tH = shade(tc, 0.25), bS = shade(bc, -0.22);
  var head = /headcrop/.test(cls || ""), still = head || /still/.test(cls || "");
  var vb = head ? "22 -6 84 84" : "0 -4 120 164";
  var o = '<svg class="av2 ' + (cls || "") + '" viewBox="' + vb + '" data-pose="' + pose + '"' + (still ? "" : ' data-anim="1"') + ' role="img" aria-label="Avatar"><defs>' +
    '<radialGradient id="' + id + 'sk" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="' + skH + '"/><stop offset=".55" stop-color="' + sk + '"/><stop offset="1" stop-color="' + skS + '"/></radialGradient>' +
    '<linearGradient id="' + id + 'hr" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="' + shade(A.hairC, 0.3) + '"/><stop offset=".6" stop-color="' + A.hairC + '"/><stop offset="1" stop-color="' + shade(A.hairC, -0.3) + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'tp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + tH + '"/><stop offset=".5" stop-color="' + tc + '"/><stop offset="1" stop-color="' + tS + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'ir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(A.eyeC, -0.45) + '"/><stop offset=".6" stop-color="' + A.eyeC + '"/><stop offset="1" stop-color="' + shade(A.eyeC, 0.55) + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'hw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(A.headC, 0.3) + '"/><stop offset="1" stop-color="' + shade(A.headC, -0.2) + '"/></linearGradient>' +
    '<pattern id="' + id + 'ck" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="3" fill="' + A.headC + '"/><rect x="3" y="3" width="3" height="3" fill="' + A.headC + '"/></pattern>' +
    '<pattern id="' + id + 'sh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fbfaf6"/><path d="M0 3h6M3 0v6" stroke="#dcd6ca" stroke-width="1"/></pattern></defs>';
  if (!head) o += '<ellipse class="avsh" cx="60" cy="154" rx="26" ry="4" fill="rgba(38,40,68,.22)"/>';
  o += '<g data-j="root" transform="translate(0 0)">';
  /* limb builders: shoulder/hip joints, nested elbow/knee */
  var sleeveShort = top === "tshirt" || top === "jersey" || top === "armor" || top === "explorer";
  var arm = function (side, sx, sy) {
    var col = side === "B" ? shade(tc, -0.12) : tc, skc = side === "B" ? skS : sk;
    var upper = sleeveShort ? cap2(0, 0, 0, 7, 10, col) + cap2(0, 7, 0, 14, 7.5, skc) : cap2(0, 0, 0, 14, 9.5, col);
    var fore = long && !sleeveShort || !sleeveShort ? cap2(0, 0, 0, 12, 8.5, col) + C(0, 15, 5.2, skc, 2.4) : cap2(0, 0, 0, 12, 7, skc) + C(0, 15, 5.2, skc, 2.4);
    if (!sleeveShort) fore = cap2(0, 0, 0, 11, 8.5, col) + R(-5, 9, 10, 3.5, shade(col, -0.25), 1.6, 1.5) + C(0, 15.5, 5.2, skc, 2.4);
    return '<g transform="translate(' + sx + ' ' + sy + ')"><g data-j="ua' + side + '">' + upper + '<g transform="translate(0 14)"><g data-j="fa' + side + '">' + fore + (side === "F" && A.acc === "camera" ? "" : "") + '</g></g></g></g>';
  };
  var shoe = function (back) {
    var c = A.shoes === "boots" ? "#a0673d" : A.shoes === "sandals" ? "#8a5a3b" : A.shoesC;
    if (back) c = shade(c, -0.12);
    var s = P("M-6 -1q0 -6 6 -6h4q8 0 11 5q2 4 -2 5h-17q-3 0 -2 -4z", c, 2.4);
    if (A.shoes === "sneakers") s += P("M-7 2h20q1 0 0 2h-19z", "#fff", 1.6) + Ln("M2 -5l3 2M5 -6l3 2", K, 1.1);
    if (A.shoes === "boots") s = R(-6, -14, 12, 12, c, 2.4, 2) + s;
    if (A.shoes === "sandals") s = P("M-6 2h20v2h-20z", c, 1.6) + Ln("M-2 -4q6 -4 12 0", c, 3) + Ln("M-2 -4q6 -4 12 0", K, 0.8);
    return s;
  };
  var leg = function (side, hx, hy) {
    var col = side === "B" ? bS : bc, skc = side === "B" ? skS : sk;
    var pants = long ? skc : A.bottom === "shorts" ? skc : A.bottom === "skirt" ? skc : col, wd = A.bottom === "sirwal" ? 12 : 10.5;
    var th = long ? cap2(0, 0, 0, 17, 9, skc) : A.bottom === "shorts" ? cap2(0, 0, 0, 9, 11.5, col) + cap2(0, 9, 0, 17, 9, skc) : cap2(0, 0, 0, 17, wd, pants);
    var sh2 = long || A.bottom === "shorts" || A.bottom === "skirt" ? cap2(0, 0, 0, 16, 8.5, skc) : cap2(0, 0, 0, 16, wd - 0.5, pants);
    return '<g transform="translate(' + hx + ' ' + hy + ')"><g data-j="th' + side + '">' + th + '<g transform="translate(0 17)"><g data-j="sh' + side + '">' + sh2 + '<g transform="translate(0 19)">' + shoe(side === "B") + '</g></g></g></g></g>';
  };
  /* back accessories and long hair behind */
  o += '<g data-j="bodyB">';
  if (A.acc === "backpack") o += R(36, 82, 20, 28, "#ff8a1f", 2.6, 5) + R(38, 92, 16, 10, "#ffb15c", 2, 3);
  if (!COVER_HAIR[A.head]) {
    if (A.hair === "long") o += P("M34 40q-6 30 2 66q10 6 18 0l2 -40z", "url(#" + id + "hr)", 2.8);
    if (A.hair === "ponytail") o += P("M38 30q-22 8 -18 36q2 14 10 18q-4 -18 8 -34z", "url(#" + id + "hr)", 2.8);
    if (A.hair === "bun") o += C(46, 12, 11, "url(#" + id + "hr)", 2.8) + Ln("M40 8q6 -4 12 0", "rgba(255,255,255,.4)", 2);
  }
  if (A.head === "hatta" || A.head === "shemagh") o += P("M36 36q-8 30 -4 60l18 6q-4 -26 4 -50z", A.head === "hatta" ? "url(#" + id + "ck)" : "url(#" + id + "sh)", 2.6);
  if (A.head === "hijab") o += P("M34 40q-8 34 4 58q14 8 30 4l6 -30z", "url(#" + id + "hw)", 2.8);
  if (A.head === "bedouin") o += P("M36 36q-12 24 -6 48l14 2q-4 -24 6 -40z", A.headC === AV0.headC ? "#f4f1ea" : A.headC, 2.6);
  o += '</g>';
  var under = long || A.bottom === "skirt";
  o += arm("B", 52, 86) + leg("B", 55, 116) + (under ? leg("F", 65, 116) : "");
  /* torso */
  o += '<g data-j="torso">';
  var T = long ? "M46 82q14 -6 28 0l10 64q-24 8 -48 0z" : "M46 82q14 -6 28 0l4 38q-18 5 -36 0z";
  o += P(T, "url(#" + id + "tp)", 2.8);
  if (!long && A.bottom === "skirt") o += P("M43 114h34l8 30q-25 6 -50 0z", bc, 2.6) + Ln("M52 118l-3 24M66 118l3 24", shade(bc, -0.2), 1.6);
  else if (!long) o += P("M43 114q17 4 34 0v6q-17 4 -34 0z", bc, 2.2) + Ln("M48 117h24", shade(bc, -0.3), 1.2);
  if (top === "yu") o += P("M48 80q12 10 24 0q-2 -6 -12 -6t-12 6z", tS, 2.2) + Ln("M56 84v8M64 84v8", "#fff", 1.8) + Tx(61, 106, "YU", 11, "#fff") + Ln("M46 112h32", "#fff", 2.4);
  if (top === "hoodie") o += P("M48 80q12 10 24 0q-2 -6 -12 -6t-12 6z", tS, 2.2) + Ln("M56 84v10M64 84v10", "#fff", 1.8) + P("M50 100h20l-2 10h-16z", tS, 2);
  if (top === "tshirt") o += Ln("M51 81q9 6 18 0", K, 2.2) + P("M54 92l6 6 6 -6", "none", 0) + Tx(60, 104, "ع", 12, "#fff");
  if (top === "jacket") o += P("M57 80l3 40 3 -40z", "#f4f1ea", 2) + Ln("M57 80l-6 14 5 3M63 80l6 14 -5 3", K, 2.2) + Ln("M60 84v34", "#c9ccd8", 1.4) + R(66, 100, 8, 6, tS, 1.6, 1);
  if (top === "jersey") o += Ln("M46 96h32", "#fff", 4) + Ln("M46 96h32", "#1f8a4c", 1.6) + Tx(61, 116, "10", 13, "#fff") + Ln("M51 81q9 6 18 0", "#fff", 3);
  if (top === "thobe" || top === "robe") o += Ln("M58 80v24", K, 1.8) + C(58, 88, 1.3, K, 0) + C(58, 95, 1.3, K, 0) + Ln("M51 81q8 5 15 0", K, 2) + Ln("M48 140q14 4 28 0", "rgba(38,40,68,.15)", 3) + (top === "robe" ? Ln("M40 104h40", "#1fd1c1", 3.5) : "");
  if (top === "abaya") o += Ln("M60 82v64", "#d9a441", 2.4) + Ln("M38 140q22 8 46 0", "#d9a441", 2.4);
  if (top === "farwa") o += P("M46 82q14 10 28 0l-2 8q-12 8 -24 0z", "#f1e3c8", 2.2) + Ln("M58 88v58", "#f1e3c8", 6) + Ln("M38 140q22 8 46 0", "#f1e3c8", 5);
  if (top === "wetsuit") o += Ln("M46 92l2 28M74 92l-2 28", "#1fb5c9", 3.5) + Ln("M60 82v24", "#9aa0b8", 2);
  if (top === "armor") o += Ln("M48 92q12 7 24 0M48 102q12 7 24 0", K, 1.8) + C(60, 97, 3, "#e0312b", 1.6) + [44, 51, 58, 65, 72].map(function (x) { return R(x, 114, 7, 13, "#c0392b", 2, 1); }).join("");
  if (top === "space") o += [[52, 94], [66, 104], [56, 110], [68, 90]].map(function (q) { return P("M" + q[0] + " " + (q[1] - 3) + "l1 2 2 1-2 1-1 2-1-2-2-1 2-1z", "#ffd23f", 0); }).join("") + P("M48 80q12 10 24 0q-2 -6 -12 -6t-12 6z", tS, 2.2);
  if (top === "explorer") o += R(47, 84, 9, 32, "#6f8f3a", 2) + R(64, 84, 9, 32, "#6f8f3a", 2) + R(49, 96, 5, 6, "#5a7a2e", 1.4) + R(66, 96, 5, 6, "#5a7a2e", 1.4);
  if (A.acc === "scarf") o += P("M47 80q13 10 26 0l-1 7q-12 8 -24 0z", "#e0312b", 2.2) + P("M66 86l6 18-6 2-4-16z", "#1f8a4c", 2) + Ln("M50 83h20", "#fff", 1.4);
  if (A.acc === "medal") o += Ln("M54 80l6 16 6-16", "#1f6fd1", 3) + C(60, 99, 5.5, "#ffd23f", 2.4) + P("M60 96l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2-.3z", "#fff", 0);
  if (A.acc === "camera") o += Ln("M48 80L70 108", K, 1.8) + R(62, 104, 16, 11, "#2b2d3a", 2.2, 2) + C(70, 109.5, 3.5, "#7fc8e8", 1.4);
  o += '</g>';
  if (!under) o += leg("F", 65, 116);
  /* head */
  o += '<g transform="translate(60 80)"><g data-j="head"><g transform="translate(-60 -80)">';
  o += R(55, 70, 10, 12, skS, 0);
  if (A.head !== "hijab" && A.head !== "hatta" && A.head !== "shemagh" && A.head !== "space") o += E(36, 50, 6, 7.5, sk, 2.6) + Ln("M35 47q3 2 2 6", skS, 1.6);
  o += P("M34 44q0 -32 30 -32q28 0 30 30q2 22 -14 32q-8 6 -18 5q-28 -2 -28 -35z", "url(#" + id + "sk)", 3);
  /* facial hair */
  if (A.fh === "stubble") o += P("M44 60q6 16 24 16q14 -2 20 -14q-8 8 -22 8q-14 0 -22 -10z", A.hairC, 0, ' opacity=".22"');
  if (A.fh === "beard") o += P("M40 52q2 26 26 26q20 -2 24 -20q-6 8 -14 8q-6 -4 -12 -3q-6 1 -12 -2q-8 -2 -12 -9z", "url(#" + id + "hr)", 2.4);
  if (A.fh === "goatee") o += P("M66 70q6 -2 10 0q0 8 -5 9t-5 -9z", A.hairC, 2);
  /* eyes: anime style, the far eye narrower */
  var eye = function (x, sx) {
    if (A.eyes === "happy") return Ln("M" + (x - 6 * sx) + " 50q" + 6 * sx + " -8 " + 12 * sx + " 0", K, 3.4);
    if (A.eyes === "cool") return Ln("M" + (x - 6 * sx) + " 46h" + 12 * sx, K, 3.2) + P("M" + (x - 5 * sx) + " 47q" + 5 * sx + " 6 " + 10 * sx + " 0z", "url(#" + id + "ir)", 1.6);
    var rw = 6.2 * sx, s2 = '<g data-blink="1" style="transform-origin:' + x + 'px 50px">' + E(x, 50, rw, 8.2, "#fff", 2.2) + E(x + 0.6 * sx, 51.5, rw * 0.8, 6.6, "url(#" + id + "ir)", 0) + E(x + 0.8 * sx, 52, rw * 0.38, 3.4, "#1a1220", 0) + C(x - 1.6 * sx, 47.5, 2.3, "#fff", 0) + C(x + 2.2 * sx, 55, 1.1, "#fff", 0);
    s2 += P("M" + n1(x - rw - 1) + " 46q" + n1(rw + 1) + " -7 " + n1(rw * 2 + 2) + " 0q-" + n1(rw) + " -3 -" + n1(rw * 2 + 2) + " 0z", K, 1.6);
    if (A.eyes === "sparkle") s2 += P("M" + (x + 2 * sx) + " 47l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z", "#fff", 0);
    return s2 + '</g>';
  };
  o += A.eyes === "wink" ? eye(60, 1) + Ln("M74 51q5 -6 10 0", K, 3.2) : eye(60, 1) + eye(79, 0.78);
  if (A.acc === "glasses") o += C(60, 51, 9.5, "rgba(255,255,255,.16)", 2.4) + E(80, 51, 7.5, 9, "rgba(255,255,255,.16)", 2.4) + Ln("M69.5 50q1.5 -2 3 0M50 50l-12 -3", K, 2.2);
  if (A.acc === "sunglasses") o += P("M50 45h20l-2 9q-1 4 -7 4h-4q-6 0 -7 -5zM73 45h14l-1 8q-1 4 -5 4h-3q-5 0 -5 -4z", "#14121a", 2.4) + Ln("M70 46h3M50 46l-12 -3", K, 2.2) + Ln("M54 47l3 5", "#fff", 1.4, ' opacity=".7"');
  var bw = A.brows === "bold" ? 3.6 : 2.4, by = A.brows === "arched" ? -5 : -2.5, brc = A.head === "space" ? K : shade(A.hairC, A.hairC === "#d9a441" || A.hairC === "#c9c3c0" ? -0.45 : -0.1);
  if (A.eyes !== "cool") o += Ln("M53 39q7 " + by + " 14 0M74 39q5 " + by + " 10 0", brc, bw);
  o += E(52, 62, 6, 3.4, "#ff7aa0", 0, ' opacity=".42"') + E(86, 61, 4, 3, "#ff7aa0", 0, ' opacity=".42"');
  o += Ln("M84 56q3 2 1 4", skS, 1.8);
  if (A.fh === "mustache" || A.fh === "beard") o += P("M66 64q5 -4 10 -1q5 -3 9 1q-5 3 -9 1q-5 3 -10 -1z", A.hairC, 1.8);
  o += {
    smile: Ln("M68 67q6 5 12 -1", K, 2.6),
    grin: P("M66 65q8 10 16 -1z", "#5a1f2a", 2.2) + P("M68 66h12l-1 2h-10z", "#fff", 0),
    open: E(74, 68, 4.6, 5.2, "#5a1f2a", 2) + E(74, 71, 2.8, 1.8, "#ff7a8a", 0),
    smirk: Ln("M68 68q7 2 11 -4", K, 2.6),
    tongue: P("M67 65q7 8 14 -1z", "#5a1f2a", 2) + P("M72 68q3 6 6 0z", "#ff7a8a", 1.4)
  }[A.mouth] || "";
  /* hair front with anime shine */
  if (!COVER_HAIR[A.head]) {
    var hf = {
      short: "M33 46q-4 -34 30 -36q30 -1 32 26q-6 -10 -16 -12q-2 8 -10 10q4 -8 0 -12q-10 10 -24 10q-4 6 -12 14z",
      sidepart: "M33 48q-6 -36 30 -38q32 0 32 30q-10 -16 -26 -18q-18 0 -28 12q-4 6 -8 14z",
      spiky: "M33 48l-6 -14 8 -2 -2 -14 12 6 6 -16 10 12 10 -10 4 14 14 -2 -2 12 8 6q-10 -6 -22 -6q-10 6 -24 4q-8 4 -16 10z",
      long: "M32 52q-6 -40 32 -42q30 0 32 30q-6 -12 -18 -14q-10 10 -24 10q-8 2 -14 16q-4 -2 -8 0z",
      bun: "M33 46q-4 -32 30 -34q30 -1 32 26q-8 -12 -22 -12q-14 0 -26 8q-8 4 -14 12z",
      ponytail: "M33 46q-4 -32 30 -34q30 -1 32 26q-8 -12 -22 -12q-14 0 -26 8q-8 4 -14 12z",
      bald: ""
    }[A.hair];
    if (A.hair === "curly") {
      var cs = [[38, 34, 9], [44, 22, 10], [56, 15, 11], [70, 14, 11], [83, 20, 10], [91, 31, 8], [34, 46, 7]];
      o += cs.map(function (q) { return C(q[0], q[1], q[2] + 1.5, K, 0); }).join("") + cs.map(function (q) { return C(q[0], q[1], q[2] - 1.5, "url(#" + id + "hr)", 0); }).join("") + cs.slice(1, 5).map(function (q) { return Ln("M" + (q[0] - 4) + " " + (q[1] - 3) + "q3 -3 6 -2", "rgba(255,255,255,.45)", 1.8); }).join("");
    } else if (hf) o += P(hf, "url(#" + id + "hr)", 3) + Ln("M46 22q10 -6 22 -6", "rgba(255,255,255,.5)", 3) + Ln("M74 18q6 1 10 4", "rgba(255,255,255,.35)", 2);
    if (A.hair === "bald") o += Ln("M48 20q8 -6 18 -6", "rgba(255,255,255,.55)", 3.5);
  }
  /* headwear */
  var hc = A.headC;
  if (A.head === "hatta" || A.head === "shemagh") {
    var pat = A.head === "hatta" ? "url(#" + id + "ck)" : "url(#" + id + "sh)";
    o += P("M30 52q-4 -42 34 -42q32 0 34 34q-8 -18 -32 -18q-22 0 -32 18q-2 4 -4 8z", pat, 2.8) + P("M30 52q2 14 6 22l6 -4q-4 -10 -4 -22z", pat, 2.4);
    o += E(63, 15, 31, 7, "none", 0, ' stroke="#14121a" stroke-width="4.5"') + E(64, 22, 32.5, 7, "none", 0, ' stroke="#14121a" stroke-width="4.5"') + Ln("M40 12q20 -6 44 0", "rgba(255,255,255,.35)", 1.4);
  }
  if (A.head === "hijab") o += P("M32 52q-6 -42 32 -42q32 0 34 34q-6 -16 -32 -16q-24 0 -30 16z", "url(#" + id + "hw)", 2.8) + P("M36 66q14 22 40 16l6 6q-26 12 -50 -8z", "url(#" + id + "hw)", 2.6) + Ln("M44 18q16 -8 34 -2", "rgba(255,255,255,.4)", 2.4);
  if (A.head === "bedouin") { var bwc = hc === AV0.headC ? "#f4f1ea" : hc; o += P("M32 42q-2 -32 32 -32q30 0 32 26q-14 -10 -32 -10t-32 16z", bwc, 2.8) + Ln("M36 30q26 -16 56 -2M36 36q26 -12 56 0", shade(bwc, -0.2), 2); }
  if (A.head === "cap") o += P("M33 38q0 -28 30 -28q28 0 30 26q-30 -8 -60 2z", "url(#" + id + "hw)", 2.8) + P("M80 32q16 -2 26 4q-10 6 -28 4z", shade(hc, -0.2), 2.6) + C(63, 10, 2.6, K, 0) + Tx(60, 30, "J", 11, "#fff");
  if (A.head === "beanie") o += P("M32 40q0 -32 32 -32t32 30z", "url(#" + id + "hw)", 2.8) + R(30, 32, 68, 9, shade(hc, -0.15), 2.6, 4) + C(63, 6, 6, "#fff", 2.4);
  if (A.head === "sunhat") o += E(64, 30, 46, 8, "#c9a26b", 3) + P("M38 30q2 -24 26 -24t26 24z", "#c9a26b", 2.8) + Ln("M39 25q25 6 50 0", "#8a5a3b", 4);
  if (A.head === "grad") o += P("M36 30q0 -14 28 -14t28 14v6q-28 -8 -56 0z", "#2b2d3a", 2.6) + P("M24 18l40 -14 42 12 -40 14z", "#2b2d3a", 2.6) + Ln("M32 16l34 -10", "#5a5e80", 1.6) + C(64, 16, 2.4, "#ffd23f", 1.2) + Ln("M64 16q22 2 30 14v12", "#ffd23f", 2.4) + R(90, 40, 7, 9, "#ffd23f", 1.6, 2);
  if (A.head === "crown") o += P("M40 24l4 -18 9 11 10 -15 10 15 9 -11 4 18z", "#ffd23f", 2.6) + C(63, 15, 2.8, "#e0312b", 1.4) + C(50, 19, 2.2, "#1fd1c1", 1.2) + C(76, 19, 2.2, "#1fd1c1", 1.2);
  if (A.head === "roman") o += P("M30 48q-4 -40 34 -40t34 40l-6 0q-2 -22 -28 -22t-28 22z", "#d9a441", 2.8) + P("M44 8q20 -18 40 0q-10 -2 -20 4q-10 -6 -20 -4z", "#e0312b", 2.4) + P("M32 46l-2 16 9 4 2 -18z", "#d9a441", 2.2);
  if (A.head === "mask") o += Ln("M32 38h62", "#1f8fff", 4) + P("M50 30h36q5 0 5 5v8q0 5 -5 5h-36q-5 0 -5 -5v-8q0 -5 5 -5z", "rgba(160,220,255,.6)", 2.6) + Ln("M92 30v-18q0 -4 4 -4h3", K, 4) + Ln("M92 30v-18q0 -4 4 -4h3", "#ff8a1f", 2);
  if (A.head === "iris") o += [38, 50, 63, 76, 88].map(function (x, i) { var y = i === 2 ? 8 : i % 4 === 0 ? 22 : 13; return '<g transform="translate(' + x + ' ' + y + ')">' + P("M0 -7q5 5 2 9h-4q-3 -4 2 -9z", "#3b1458", 1.4) + P("M-6 -1q5 0 5 5l-2 2q-5 -2 -3 -7zM6 -1q-5 0 -5 5l2 2q5 -2 3 -7z", "#5c2390", 1.4) + '</g>'; }).join("");
  if (A.head === "space") o += C(64, 44, 40, "rgba(190,230,255,.25)", 3) + Ln("M40 24q12 -12 26 -12", "#fff", 4.5, ' opacity=".8"') + P("M34 76q30 14 60 0l2 8q-32 14 -64 0z", "#f4f1ea", 2.6);
  if (A.acc === "headphones") o += Ln("M34 46q-2 -40 30 -40t30 38", K, 6) + Ln("M34 46q-2 -40 30 -40t30 38", "#ff3d8b", 3) + R(28, 40, 12, 20, "#ff3d8b", 2.6, 5);
  o += '</g></g></g>';
  o += arm("F", 70, 86);
  o += '</g></svg>';
  var a0 = rigAngles(pose, 0.3);
  o = o.replace('data-j="root" transform="translate(0 0)"', 'data-j="root" transform="translate(0 ' + n1(a0.y) + ') rotate(' + n1(a0.r) + ' 60 116)"');
  ["uaF", "faF", "uaB", "faB", "thF", "shF", "thB", "shB", "head"].forEach(function (k) { o = o.replace('data-j="' + k + '"', 'data-j="' + k + '" transform="rotate(' + n1(a0[k]) + ')"'); });
  return o;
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
    a.y = Math.sin(t * 2) * 0.8; a.uaF = -150 + Math.sin(t * 7) * 6; a.faF = -25 + Math.sin(t * 7) * 28; a.uaB = 12; a.faB = -14; a.head = 4 + Math.sin(t * 1.5) * 3;
  } else if (pose === "cheer") {
    var j = Math.abs(Math.sin(t * 4.4)); a.y = -j * 10; a.uaF = -155 + j * 10; a.uaB = 155 - j * 10; a.faF = -10; a.faB = 10; a.thF = -10 * j; a.shF = 25 * j; a.thB = 10 * j; a.shB = 25 * j; a.head = -6;
  } else if (pose === "jump") {
    a.y = -2; a.thF = -55; a.shF = 80; a.thB = 20; a.shB = 70; a.uaF = -120; a.uaB = 60; a.faF = -30; a.faB = -40; a.r = -6;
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

/* ---------- pets 2.0 (side view, facing right) ---------- */
function petSVG(id, cls) {
  var o = '<svg class="pet pet-' + id + ' ' + (cls || "") + '" viewBox="0 -4 70 58" role="img" aria-label="' + id + '"><ellipse cx="34" cy="51" rx="20" ry="3" fill="rgba(38,40,68,.22)"/>';
  var eye = function (x, y, r) { r = r || 3.2; return C(x, y, r, "#1a1220", 0) + C(x - r * 0.3, y - r * 0.35, r * 0.38, "#fff", 0) + C(x + r * 0.35, y + r * 0.3, r * 0.18, "#fff", 0); };
  var legs = function (xs, c, y1, y2) { return xs.map(function (x, i) { return '<g class="' + (i % 2 ? "plB" : "plA") + '">' + Ln("M" + x + " " + y1 + "V" + y2, K, 6.4) + Ln("M" + x + " " + y1 + "V" + y2, c, 3.6) + '</g>'; }).join(""); };
  if (id === "cat") o += '<g class="tail">' + Ln("M14 34q-12 -2 -10 -18", K, 7) + Ln("M14 34q-12 -2 -10 -18", "#f0a04b", 4) + Ln("M6 20q-1 -3 0 -5", "#fff6e6", 3) + '</g>' + legs([18, 24, 38, 44], "#f0a04b", 40, 49) + P("M12 42q-2 -14 14 -15h14q12 1 10 15z", "#f0a04b", 2.6) + Ln("M20 30q2 8 0 12M28 28q2 8 0 14", "#d98030", 2) + P("M36 30l2 -16 8 7q4 -2 8 0l8 -7 2 16q2 14 -14 14t-14 -14z", "#f0a04b", 2.6) + P("M40 18l1 -2 4 4zM62 18l-1 -2 -4 4z", "#ff9aa8", 0) + P("M42 36q8 8 16 0q-2 6 -8 6t-8 -6z", "#fff6e6", 0) + eye(45, 30) + eye(56, 30) + P("M50 35l1.5 1.5 1.5 -1.5z", "#ff7a8a", 1) + Ln("M40 36h-7M41 38l-6 2M60 36h7M59 38l6 2", K, 1);
  if (id === "hedgehog") o += P("M8 46q-4 -26 22 -30q22 -2 28 16l2 14z", "#7a4f32", 2.6) + [[12, 30], [18, 22], [26, 17], [34, 16], [42, 18], [10, 40], [16, 38]].map(function (q) { return P("M" + q[0] + " " + q[1] + "l-4 -8 8 3z", "#5a3825", 1.6); }).join("") + P("M44 30q16 2 18 12q-8 6 -18 2z", "#f1d2b0", 2.4) + eye(52, 35, 2.6) + C(62, 41, 2.4, "#1a1220", 0) + legs([22, 42], "#5a3825", 44, 50);
  if (id === "ibex") o += legs([18, 24, 40, 46], "#c9a26b", 34, 50) + P("M12 36v-8q0 -10 12 -10h18q10 0 10 10v8q-20 4 -40 0z", "#c9a26b", 2.6) + Ln("M14 24h34", "#e0c48e", 3) + P("M46 22q-2 -12 8 -14h4q8 2 6 12l-6 8z", "#c9a26b", 2.6) + Ln("M54 8Q48 -6 36 -4M58 8Q58 -6 50 -8", K, 5) + Ln("M54 8Q48 -6 36 -4M58 8Q58 -6 50 -8", "#a0673d", 2.6) + eye(58, 15, 2.6) + P("M64 22q2 6 -2 8l-2 6", "#8a6a4a", 2);
  if (id === "turtle") o += '<g class="plA">' + P("M10 34q-8 4 -6 10q8 0 10 -6z", "#8fd07f", 2.2) + '</g><g class="plB">' + P("M50 36q8 4 10 10q-8 2 -12 -6z", "#8fd07f", 2.2) + '</g>' + P("M10 38q2 -24 26 -24q22 0 26 24z", "#3a9a5a", 2.8) + P("M22 28l14 -10 14 10 -6 10h-16z", "#2c7a46", 1.6) + Ln("M16 32h12M44 32h12", "#2c7a46", 1.6) + P("M58 30q14 -6 14 4t-12 6z", "#8fd07f", 2.4) + eye(64, 31, 2.4);
  if (id === "camel") o += legs([16, 22, 38, 44], "#d9a96a", 36, 50) + P("M10 38q-2 -14 10 -16q8 -16 18 -4q10 -12 20 4q6 4 4 16z", "#d9a96a", 2.6) + R(16, 26, 28, 7, "#e0312b", 2, 3) + Ln("M18 29h24", "#ffd23f", 1.6) + P("M58 34q10 -20 6 -32q10 -4 14 4l-4 8q-6 8 -8 22z", "#d9a96a", 2.6) + eye(70, 6, 2.4) + Ln("M74 12l2 1", K, 1.4);
  if (id === "fox") o += '<g class="tail">' + P("M14 36q-14 -4 -10 -20q10 0 16 14z", "#e8742c", 2.4) + P("M6 18q1 4 4 6l-4 0z", "#fff", 0) + '</g>' + legs([22, 28, 40, 46], "#c45a1f", 40, 50) + P("M16 44q0 -14 16 -14h8q12 0 12 14z", "#e8742c", 2.6) + P("M40 30l-2 -22 10 9h8l10 -9 -2 22q-2 12 -12 12t-12 -12z", "#e8742c", 2.6) + P("M42 32q8 10 16 0q-2 8 -8 8t-8 -8z", "#fff", 1.6) + eye(45, 26) + eye(55, 26) + C(50, 33, 1.8, "#1a1220", 0);
  if (id === "finch") o += '<g class="flap">' + P("M24 22q-12 -14 -20 -10q8 10 20 14z", "#d94f78", 2) + '</g>' + P("M16 28q0 -14 18 -14q14 0 14 14q0 12 -16 12t-16 -12z", "#ef7fa0", 2.6) + P("M24 30q8 6 18 0q-2 8 -9 8t-9 -8z", "#ffc3d4", 0) + P("M47 24l9 3 -9 3z", "#d9a441", 1.6) + eye(40, 22, 2.6) + Ln("M26 40l-2 8M34 40l1 8", K, 2) + P("M10 28l-9 5 9 3z", "#b23e64", 2);
  if (id === "oryx") o += legs([16, 22, 38, 44], "#f4f1ea", 34, 50) + P("M10 36v-8q0 -6 8 -6h22q8 0 8 6v8q-20 4 -38 0z", "#f4f1ea", 2.6) + Ln("M14 30h30", "#8a5a3b", 2.4) + P("M44 26q0 -12 10 -12q8 0 8 10l-6 10z", "#f4f1ea", 2.6) + Ln("M52 14L44 -4M56 14L54 -4", K, 3) + P("M50 22q4 6 10 4", "none", 2.2) + eye(55, 19, 2.4) + Ln("M48 20h-6", K, 2);
  if (id === "falcon") o += '<g class="flap">' + P("M22 26Q4 14 2 28q10 4 20 4z", "#8a6a4a", 2.4) + '</g>' + P("M18 36Q18 14 34 14q14 0 14 14q0 16 -16 18z", "#a07e5a", 2.8) + P("M24 34q8 10 16 2", "#f1e3c8", 1.8) + Ln("M28 30l2 2M34 32l2 2M30 38l2 2", "#8a6a4a", 1.4) + P("M46 22l10 4 -8 4z", "#d9a441", 2) + eye(41, 22, 2.8) + Ln("M38 25l-4 4", "#3a2a1a", 2) + Ln("M28 46l-2 6M34 46l2 6", "#d9a441", 2.6);
  if (id === "horse") o += legs([14, 20, 38, 44], "#a0673d", 34, 50) + P("M8 36q0 -10 12 -10h18q10 0 10 10v4H8z", "#a0673d", 2.6) + P("M44 30q0 -18 12 -20q10 0 10 10l-8 8 -4 8z", "#a0673d", 2.6) + Ln("M46 14q-8 8 -4 18", "#3a2418", 5) + Ln("M8 32q-8 6 -4 16", "#3a2418", 5) + eye(58, 18, 2.6) + C(64, 24, 1.2, K, 0);
  if (id === "sheep") o += legs([20, 26, 38, 44], "#3a3d5c", 38, 50) + blob([[18, 30, 9], [28, 26, 10], [38, 27, 10], [46, 32, 8], [24, 36, 9], [40, 37, 9]], "#fbf8f0") + P("M48 26q4 -6 12 -2q4 6 0 12q-8 4 -12 -2z", "#3a3d5c", 2.4) + E(50, 25, 4, 2, "#3a3d5c", 1.6) + eye(56, 29, 2.2);
  return o + '</svg>';
}
