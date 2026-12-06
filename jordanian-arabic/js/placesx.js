/* PLACESX: longer walks. Every place's street (and its skyline) now carries on past the original view with new
   segments, so the walk travels through a neighbourhood instead of looping one block. The new segments also bring
   many small details that make each place feel lived in: lamps, drains, laundry, cats, stalls, signs, tools. */
"use strict";

/* ---------- small props ---------- */
function xsLamp(x, b, c) { c = c || "#3a3d5c"; return R(x - 2, b - 120, 4, 120, c, 1.6) + R(x - 6, b - 10, 12, 10, c, 1.6, 2) + Ln("M" + x + " " + (b - 112) + "q0 -14 16 -14", c, 3) + P("M" + (x + 9) + " " + (b - 128) + "h14l-3 9h-8z", "#2d2f45", 1.6) + E(x + 16, b - 117, 5, 2.4, "#ffe9a0", 0, ' class="lampg"'); }
function xsManhole(x) { var y = SGY + 42; return E(x, y, 15, 3.6, "#4a4d66", 1.6) + Ln("M" + (x - 9) + " " + (y - 1) + "h18M" + (x - 10) + " " + (y + 1) + "h20", "#2d2f45", 1); }
function xsDrain(x) { var o = R(x, SGY + 12, 16, 5, "#2d2f45", 1.2); for (var i = 3; i < 16; i += 4) o += Ln("M" + (x + i) + " " + (SGY + 13) + "v3", "#6a6d86", 1); return o; }
function xsHydrant(x, b) { return R(x - 5, b - 20, 10, 20, "#e0312b", 2, 3) + R(x - 9, b - 14, 18, 4, "#e0312b", 1.6, 1) + P("M" + (x - 6) + " " + (b - 20) + "a6 6 0 0 1 12 0z", "#c0262b", 1.6) + C(x, b - 27, 2, "#c0262b", 1.2); }
function xsBike(x, b, c) { c = c || "#2b6fd8"; return C(x - 14, b - 9, 9, "none", 2.4) + C(x + 14, b - 9, 9, "none", 2.4) + Ln("M" + (x - 14) + " " + (b - 9) + "l9 -14h14l5 14M" + (x - 5) + " " + (b - 23) + "l7 14l12 -14M" + (x + 9) + " " + (b - 23) + "l-2 -6h6", c, 2.4) + R(x - 9, b - 27, 9, 3, "#2d2f45", 1, 1); }
function xsScooter(x, b, c) { c = c || "#1fd1c1"; return C(x - 16, b - 7, 7, "#2d2f45", 2) + C(x + 16, b - 7, 7, "#2d2f45", 2) + P("M" + (x - 24) + " " + (b - 10) + "q0 -16 16 -16h10l4 16z", c, 2.2) + P("M" + (x + 8) + " " + (b - 10) + "l6 -26h6l-2 6", "none", 2.6) + Ln("M" + (x + 14) + " " + (b - 36) + "h10", K, 2.6) + R(x - 18, b - 30, 16, 5, "#2d2f45", 1.4, 2); }
function xsSign(x, b, t, c, w) { w = w || 92; c = c || "#2b6fd8"; return R(x - 2, b - 96, 4, 96, "#7f8499", 1.6) + R(x - w / 2, b - 118, w, 22, c, 2.2, 3) + R(x - w / 2 + 3, b - 115, w - 6, 16, "none", 1.2, 2, ' stroke="#fff"') + Tx(x, b - 102, t, 10, "#fff"); }
function xsBusStop(x, b, t) { return R(x - 40, b - 74, 80, 6, "#2d2f45", 2) + R(x - 38, b - 68, 3, 68, "#7f8499", 1.4) + R(x + 35, b - 68, 3, 68, "#7f8499", 1.4) + R(x - 30, b - 64, 56, 40, "rgba(166,220,247,.55)", 1.6) + R(x + 14, b - 98, 26, 24, "#19a35a", 2, 3) + Tx(x + 27, b - 82, "باص", 9, "#fff") + R(x - 28, b - 22, 50, 5, "#a0673d", 1.6) + Ln("M" + (x - 24) + " " + (b - 17) + "v17M" + (x + 18) + " " + (b - 17) + "v17", K, 2) + (t ? Tx(x - 2, b - 70, t, 7, "#fff") : ""); }
function xsLaundry(x1, x2, y) { var o = Ln("M" + x1 + " " + y + "Q" + ((x1 + x2) / 2) + " " + (y + 10) + " " + x2 + " " + y, K, 1.2), cs = ["#ff8fb0", "#2b6fd8", "#ffd23f", "#f4f1ea", "#19a35a", "#e0312b"], n = Math.floor((x2 - x1) / 16); for (var i = 1; i < n; i++) { var t = i / n, xx = x1 + (x2 - x1) * t, yy = y + 10 * 4 * t * (1 - t) * 0.5 + 1; o += i % 3 === 1 ? P("M" + n1(xx - 6) + " " + n1(yy) + "h12l2 6h-3v10h-10v-10h-3z", cs[i % cs.length], 1.2) : R(xx - 4, yy, 8, i % 2 ? 12 : 9, cs[i % cs.length], 1.2); } return o; }
function xsGas(x, b) { var o = ""; [0, 11, 22].forEach(function (d, i) { o += R(x + d, b - 22, 10, 22, i === 1 ? "#d9dbe6" : "#2b6fd8", 1.6, 4) + R(x + d + 3, b - 26, 4, 4, "#7f8499", 1); }); return o; }
function xsBarber(x, b) { var o = R(x - 4, b - 54, 8, 40, "#fff", 1.6, 3); for (var i = 0; i < 5; i++) o += Ln("M" + (x - 4) + " " + (b - 50 + i * 8) + "l8 -5", i % 2 ? "#2b6fd8" : "#e0312b", 2.2); return o + C(x, b - 57, 4, "#d9dbe6", 1.4) + R(x - 3, b - 14, 6, 14, "#7f8499", 1.2); }
function xsCrates(x, b, list) { var o = ""; (list || ["#ff8a1f", "#e0312b", "#7fd04a"]).forEach(function (c, i) { var cx = x + i * 26; o += R(cx, b - 16, 24, 16, "#c08a5a", 1.8, 1) + Ln("M" + cx + " " + (b - 8) + "h24", "#8a5a3b", 1.2); for (var k = 0; k < 4; k++) o += C(cx + 4 + k * 5.5, b - 18 - (k % 2) * 2, 3.2, c, 1); }); return o; }
function xsWatermelon(x, b) { return E(x, b - 8, 13, 8, "#2f8a3a", 2) + Ln("M" + (x - 8) + " " + (b - 12) + "q8 -3 16 0M" + (x - 10) + " " + (b - 7) + "q10 -3 20 0", "#7fd04a", 1.4) + E(x + 22, b - 6, 10, 6, "#2f8a3a", 2) + P("M" + (x - 26) + " " + b + "a10 10 0 0 1 20 0z", "#ff4d6a", 1.6) + C(x - 18, b - 4, 0.9, K, 0) + C(x - 14, b - 5, 0.9, K, 0); }
function xsStall(x, b, t, c, goods) { var o = R(x - 44, b - 34, 88, 34, "#c08a5a", 2.4) + Ln("M" + (x - 40) + " " + (b - 34) + "v-50M" + (x + 40) + " " + (b - 34) + "v-50", K, 2.2) + awning(x - 50, b - 92, 100, c || "#e0312b", "#fff"); if (t) o += signH(x - 34, b - 30, 68, 16, "#fff6e0", t, 10, K); return o + (goods ? goods(x, b - 34) : ""); }
function xsUmbrella(x, b, c) { return Ln("M" + x + " " + b + "V" + (b - 74), K, 3) + P("M" + (x - 44) + " " + (b - 70) + "Q" + x + " " + (b - 108) + " " + (x + 44) + " " + (b - 70) + "Z", c, 2.6) + Ln("M" + x + " " + (b - 100) + "L" + (x - 20) + " " + (b - 70) + "M" + x + " " + (b - 100) + "L" + (x + 20) + " " + (b - 70), "#fff", 1.6, ' opacity=".7"'); }
function xsLounger(x, b, c) { return Ln("M" + (x - 26) + " " + (b - 12) + "h34l14 -16", K, 4) + Ln("M" + (x - 26) + " " + (b - 12) + "h34l14 -16", "#f4f1ea", 2.4) + R(x - 22, b - 16, 30, 4, c || "#2b6fd8", 1.2, 2) + Ln("M" + (x - 22) + " " + (b - 12) + "v12M" + (x + 6) + " " + (b - 12) + "v12", K, 2); }
function xsDallah(x, y, s) { s = s || 1; return P("M" + n1(x - 7 * s) + " " + y + "q" + n1(-2 * s) + " " + n1(-12 * s) + " " + n1(3 * s) + " " + n1(-18 * s) + "q" + n1(-4 * s) + " " + n1(-6 * s) + " " + n1(4 * s) + " " + n1(-9 * s) + "q" + n1(8 * s) + " " + n1(3 * s) + " " + n1(4 * s) + " " + n1(9 * s) + "q" + n1(15 * s) + " " + n1(6 * s) + " " + n1(3 * s) + " " + n1(18 * s) + "z", "#e3b43c", 1.8) + Ln("M" + n1(x + 3 * s) + " " + n1(y - 14 * s) + "q" + n1(10 * s) + " " + n1(-6 * s) + " " + n1(14 * s) + " " + n1(-16 * s), K, 1.8); }
function xsCactus(x, b, s) { s = s || 1; var o = "", pads = [[0, -14, 9, 12], [-10, -30, 7, 10], [9, -32, 8, 10], [0, -46, 7, 9]]; pads.forEach(function (p) { o += E(x + p[0] * s, b + p[1] * s, p[2] * s, p[3] * s, "#5f9a4a", 1.8) + C(x + p[0] * s - 2, b + p[1] * s - 2, 0.8, "#e9f0c0", 0) + C(x + p[0] * s + 3, b + p[1] * s + 3, 0.8, "#e9f0c0", 0); }); return o + C(x - 6 * s, b - 56 * s, 3 * s, "#ff6a8a", 1.2) + C(x + 4 * s, b - 55 * s, 3 * s, "#ffb347", 1.2) + C(x + 15 * s, b - 42 * s, 3 * s, "#ff6a8a", 1.2); }
function xsPoppies(x0, x1, b) { if (!SZ.bloom && !SZ.leaf) return ""; var o = "", r = rng(x0); for (var x = x0; x < x1; x += 10 + r() * 14) o += Ln("M" + n1(x) + " " + b + "v-" + n1(8 + r() * 8), "#3f8a3a", 1.4) + C(x, b - 12 - r() * 6, 3.2, SZ.bloom ? rpick(r, ["#e0312b", "#ff5a3a", "#f4f1ea"]) : "#ffb347", 1.1); return o; }
function xsDrums(x, b, c) { c = c || "#f0cf92"; return E(x, b - 9, 22, 9, c, 2.2) + E(x - 22, b - 9, 4, 9, shade(c, -0.12), 1.6) + E(x + 36, b - 8, 16, 8, c, 2) + E(x + 22, b - 8, 3, 8, shade(c, -0.12), 1.4) + P("M" + (x + 58) + " " + b + "l6 -18h20l4 18z", shade(c, 0.06), 2); }
function xsGoat(x, b, c) { return '<g transform="translate(' + (x - 22) + ' ' + (b - 34) + ') scale(.62)">' + petArt("sheep").replace(/#f4f1ea|#fff6ea|#ffffff|#f6f1e6/g, c || "#4a3a30") + '</g>'; }
function xsCandleRow(x0, x1, b) { var o = ""; for (var x = x0; x < x1; x += 26) o += R(x - 5, b + 2, 10, 11, "#ffe2a8", 1.4) + E(x, b + 5, 3, 3.5, "#ffb84a", 0, ' class="wcand" style="animation-delay:' + ((x * 7) % 10) / 10 + 's"'); return o; }
function xsFire(x, b) { return E(x, b, 46, 7, "rgba(255,190,90,.3)", 0) + Ln("M" + (x - 16) + " " + b + "l32 -6M" + (x - 16) + " " + (b - 6) + "l32 6", "#5a3420", 4) + '<g class="wfire">' + P("M" + (x - 10) + " " + (b - 2) + "q6 -30 10 -38q8 16 10 38z", "#ff8a1f", 0) + P("M" + (x - 5) + " " + (b - 2) + "q4 -18 5 -24q6 12 5 24z", "#ffd23f", 0) + '</g>'; }
function xsLanterns(x1, x2, y) { var o = Ln("M" + x1 + " " + y + "Q" + ((x1 + x2) / 2) + " " + (y + 16) + " " + x2 + " " + y, K, 1.3); for (var x = x1 + 18; x < x2 - 8; x += 26) { var t = (x - x1) / (x2 - x1), yy = y + 16 * 4 * t * (1 - t) * 0.5; o += Ln("M" + n1(x) + " " + n1(yy) + "v5", K, 1) + R(x - 4, yy + 5, 8, 10, "#ffd98a", 1.2, 2, ' class="lampg"'); } return o; }
function xsMural(x, b, w, h, t) {
  var o = R(x, b - h, w, h, "#f4ecd8", 2.6), cs = ["#ff3d8b", "#ffd23f", "#1fd1c1", "#7b5cff", "#ff8a1f", "#19a35a"], r = rng(x);
  for (var i = 0; i < 7; i++) o += C(x + 16 + r() * (w - 32), b - h + 16 + r() * (h - 40), 10 + r() * 16, cs[i % cs.length], 0, ' opacity=".85"');
  o += P("M" + (x + 6) + " " + (b - 18) + "q" + n1(w * 0.25) + " -30 " + n1(w * 0.5) + " 0t" + n1(w * 0.5 - 12) + " 0", "none", 0, ' stroke="#2b6fd8" stroke-width="5" fill="none"');
  return o + Tx(x + w / 2, b - h / 2 + 8, t || "أَهْلا", 22, "#fff", ' stroke="' + K + '" stroke-width="3" paint-order="stroke"');
}
function xsKids(x, b) { return people([[x, b, { head: "hair", skin: 2, top: "#e0312b", bottom: "#2b4fa8" }, 0.7], [x + 54, b, { head: "cap", hc: "#2b6fd8", skin: 3, top: "#ffd23f" }, 0.7]]) + C(x + 26, b - 5, 5, "#fff", 1.6) + P("M" + (x + 23) + " " + (b - 7) + "l3 -2 3 2 -1 3h-4z", K, 0); }
function xsCar(x, b, o) { return '<g transform="translate(' + n1(x) + ' ' + n1(b - 58) + ')">' + car(o).replace(/<svg[^>]*>/, "").replace(/<\/svg>$/, "") + '</g>'; }

/* extra shop goods */
GOODS.spices = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#8a5a3b", 2.2); ["#e0312b", "#ffb300", "#6a8a2a", "#c9542a", "#f4d03f"].forEach(function (c, i) { var x = cx - 32 + i * 16; o += P("M" + (x - 7) + " " + (by - 12) + "q7 -18 14 0z", c, 1.6); }); return o; };
GOODS.gold = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#2d2f45", 2.2); [-26, -12, 2, 16].forEach(function (d) { o += E(cx + d, by - 22, 6, 8, "none", 0, ' stroke="#ffd23f" stroke-width="2.6"'); }); return o + C(cx + 30, by - 20, 4, "#ffd23f", 1.4); };
GOODS.clothes = function (cx, by) { var o = Ln("M" + (cx - 38) + " " + (by - 40) + "h76", K, 2); ["#e0312b", "#2b4fa8", "#ffd23f", "#19a35a"].forEach(function (c, i) { var x = cx - 30 + i * 20; o += P("M" + (x - 8) + " " + (by - 38) + "h16l3 6h-4v20h-14v-20h-4z", c, 1.6); }); return o; };
GOODS.bread = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#c08a5a", 2.2); [-24, -6, 12, 28].forEach(function (d, i) { o += E(cx + d, by - 16 - (i % 2) * 3, 10, 4, "#e3a65a", 1.6) + C(cx + d - 3, by - 17 - (i % 2) * 3, 0.9, "#8a5a2b", 0) + C(cx + d + 3, by - 16 - (i % 2) * 3, 0.9, "#8a5a2b", 0); }); return o; };
GOODS.dive = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#2d2f45", 2.2); [-24, -8].forEach(function (d) { o += R(cx + d, by - 40, 12, 28, "#ffd23f", 1.8, 6); }); return o + P("M" + (cx + 10) + " " + (by - 14) + "l8 -14h10l-2 14z", "#1fd1c1", 1.6) + E(cx + 30, by - 24, 7, 5, "#2b6fd8", 1.6); };
GOODS.ice = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#eef0f5", 2.2); ["#ff8fb0", "#fff6d0", "#7fd04a", "#8a5a3b"].forEach(function (c, i) { var x = cx - 28 + i * 18; o += P("M" + (x - 4) + " " + (by - 14) + "l4 10 4 -10z", "#e3a65a", 1.2) + C(x, by - 17, 5, c, 1.4); }); return o; };
GOODS.tea = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#8a5a3b", 2.2) + R(cx - 30, by - 30, 18, 18, "#d9dbe6", 1.8, 4) + Ln("M" + (cx - 12) + " " + (by - 24) + "q8 0 8 8", K, 1.8); [4, 14, 24].forEach(function (d) { o += R(cx + d, by - 20, 7, 8, "rgba(255,255,255,.7)", 1.2, 1) + R(cx + d + 1, by - 17, 5, 4, "#c9542a", 0); }); return o + '<g class="steam">' + Ln("M" + (cx - 22) + " " + (by - 32) + "q4 -6 0 -12", "#fff", 1.6) + '</g>'; };
GOODS.mosaic = function (cx, by) { var o = R(cx - 40, by - 12, 80, 12, "#c08a5a", 2.2), cs = ["#e0312b", "#2b4fa8", "#ffd23f", "#f4f1ea", "#19a35a"]; for (var i = 0; i < 3; i++) { var x = cx - 34 + i * 24; o += R(x, by - 36, 20, 22, "#f6efe2", 1.6); for (var k = 0; k < 9; k++) o += R(x + 2 + (k % 3) * 6, by - 34 + Math.floor(k / 3) * 7, 5, 5, cs[(k + i) % cs.length], 0); } return o; };

/* ---------- grounds that continue each place's own floor ---------- */
function jerashGround(W) { var b = SGY, o = R(-2, b, W + 4, 50, "#e6d2a6", 0) + Ln("M0 " + b + "H" + W, K, 3); for (var row = 0; row < 4; row++) for (var x = (row % 2) * 18; x < W - 10; x += 36) o += R(x + 2, b + 3 + row * 12, 32, 10, row % 2 ? "#dcc38f" : "#eedcb2", 1.4, 4); return o + Ln("M0 " + (b + 22) + "H" + W + "M0 " + (b + 30) + "H" + W, "#c9a26b", 2, ' opacity=".7"'); }
function deadGround(W) { var b = SGY, o = R(-2, b, W + 4, 50, "#f2ede3", 0) + Ln("M0 " + b + "H" + W, K, 3), r = rng(9); for (var i = 0; i < W / 28; i++) { var x = 8 + r() * (W - 20), y = b + 6 + r() * 36, s = 3 + r() * 5; o += P("M" + n1(x) + " " + n1(y) + "l" + n1(s) + " " + n1(-s) + "l" + n1(s) + " " + n1(s) + "l" + n1(-s) + " " + n1(s * 0.6) + "z", "#fff", 1.2); } return o; }
function aqabaGround(W) { var b = SGY, o = R(-2, b, W + 4, 9, "#c08a5a", 0) + Ln("M0 " + b + "H" + W + "M0 " + (b + 9) + "H" + W, K, 2.4); for (var x = 0; x < W; x += 20) o += Ln("M" + x + " " + b + "v9", "#8a5a3b", 1.6); o += R(-2, b + 9, W + 4, 44, "#1597b4", 0); var r = rng(23), cs = ["#ff7a8a", "#ffb347", "#c77dff", "#ff5fa2", "#ffd23f", "#5fd0c0"]; for (var i = 0; i < Math.floor(W / 52); i++) o += coral(20 + i * 52 + r() * 12, 306, cs[i % cs.length], 0.6 + r() * 0.35); for (i = 0; i < W / 70; i++) o += C(10 + r() * (W - 20), b + 14 + r() * 24, 1.6 + r() * 1.5, "rgba(255,255,255,.7)", 0); return o; }
function rumGround(W) { var b = SGY, o = ridge(W, b - 4, [[6, 2, 1.1], [4, 3, 0.4]], "#f08a52", { hi: "#ffb27a" }), r = rng(27); o += R(-2, b + 6, W + 4, 50, "#e8703a", 0); for (var i = 0; i < W / 40; i++) { var x = r() * (W - 20), y = b + 12 + r() * 34; o += Ln("M" + n1(x) + " " + n1(y) + "q10 -4 20 0", "#c95a2a", 2); } return o; }
function starsGround(W) { var b = SGY; return ridge(W, b + 2, [[5, 2, 0.7], [3, 3, 2.2]], "#2b2350", { hi: "#7d6fc8" }) + R(-2, b + 10, W + 4, 50, "#221c40", 0); }
function petraGround(W) { var b = SGY, o = R(-2, b, W + 4, 50, "#efc0a6", 0) + Ln("M0 " + b + "H" + W, K, 3), r = rng(22); for (var i = 0; i < W / 28; i++) o += E(r() * (W - 10) + 5, b + 8 + r() * 36, 2 + r() * 4, 1.5 + r() * 2, "#d99a82", 1.2); return o; }
function acacia(x2, b) { return Ln("M" + x2 + " " + b + "q-2 -30 -14 -50M" + x2 + " " + (b - 20) + "q8 -20 20 -34", K, 6) + Ln("M" + x2 + " " + b + "q-2 -30 -14 -50M" + x2 + " " + (b - 20) + "q8 -20 20 -34", "#8a5a3b", 3) + blob([[x2 - 30, b - 58, 14], [x2 - 8, b - 64, 18], [x2 + 20, b - 60, 16], [x2 + 34, b - 54, 10]], "#8f9a4c", 2.2); }

/* ================= AMMAN: downtown, then up into Jabal Weibdeh ================= */
function ammanStreetX(W) {
  var r = rng(301), b = SGY, o = streetBase(W);
  /* downtown souq */
  o += bld({ x: 30, w: 150, h: 170, c: "#efe3cc", stone: 2, bal: 1, ac: 1, tanks: 2, shop: { t: "فول وْفَلافِل", c: "#1f8a4c", goods: GOODS.falafel } }, r);
  o += bld({ x: 192, w: 140, h: 190, c: "#f3e4c6", stone: 1, arch: 1, shut: "#2b6fd8", tanks: 1, dish: 1, shop: { t: "بَهارات", c: "#c9542a", goods: GOODS.spices } }, r) + xsLaundry(196, 328, b - 120);
  o += bld({ x: 344, w: 130, h: 150, c: "#fbf1de", stone: 1, ac: 1, tanks: 1, ant: 1, shop: { t: "ذَهَب", c: "#b8862a", goods: GOODS.gold } }, r);
  o += xsStall(530, b, "بَسْطَة", "#19a35a", function (x, y) { return xsCrates(x - 38, y + 0) ; }) + xsWatermelon(600, b);
  o += people([[490, b, { head: "shemagh", skin: 3, top: "#5a4a3a", robe: 1 }], [640, b, { head: "hijab", hc: "#2b6fd8", skin: 1, top: "#f4f1ea", item: "bag" }, 0.95]]);
  o += xsLamp(660, b) + xsDrain(700) + xsManhole(760);
  o += bld({ x: 690, w: 160, h: 210, c: "#efe6d6", stone: 2, bal: 1, ac: 1, tanks: 2, solar: 1, shop: { t: "مَلابِس", c: "#7b5cff", goods: GOODS.clothes } }, r);
  o += bld({ x: 862, w: 140, h: 160, c: "#f6eadb", stone: 1, arch: 1, tanks: 1, roofPlants: 1, shop: { t: "خُبِز طابون", c: "#b8582f", goods: GOODS.bread } }, r) + xsGas(1010, b);
  o += xsBusStop(1080, b) + people([[1070, b, { head: "cap", hc: "#e0312b", skin: 2, top: "#2b4fa8", bag: "back" }, 0.9]]);
  o += xsSign(1150, b, "شارِع الرّينْبو", "#2b6fd8", 96) + xsHydrant(1180, b);
  o += bld({ x: 1196, w: 150, h: 180, c: "#fdf0d8", stone: 2, bal: 1, ac: 1, tanks: 2, dish: 1, shop: { t: "حَلّاق", c: "#2d2f45" } }, r) + xsBarber(1352, b);
  /* stairs up the hill: Jabal Weibdeh */
  for (var i = 0; i < 10; i++) o += R(1372 + i * 10, b - 8 - i * 10, 120 - i * 10, 10, i % 2 ? "#e6d3b2" : "#efdfc2", 1.8);
  o += Ln("M1372 " + (b - 20) + "l100 -100", "#7f8499", 2.4) + potPlant(1366, b, "#2f6fd1") + potPlant(1496, b) + catArt(1440, b - 64, "#d9dbe6");
  o += xsMural(1510, b, 170, 120, "عَمّان");
  o += xsKids(1700, b) + tree(1790, b, 1.1);
  o += bld({ x: 1830, w: 170, h: 150, c: "#f6eadb", stone: 1, arch: 1, shut: "#2f8f5a", ww: 20, cols: 3, tanks: 1, vine: 1, roofPlants: 1, door: true }, r);
  o += xsBike(2020, b) + xsLamp(2050, b);
  o += bld({ x: 2070, w: 150, h: 190, c: "#efe3cc", stone: 2, bal: 1, ac: 1, tanks: 2, vine: 1, shop: { t: "قَهْوِة", c: "#5a3825", goods: GOODS.coffee } }, r) + tableSet(2246, b) + people([[2232, b, { head: "hair", skin: 2, top: "#19a35a", item: "phone" }, 0.9]]);
  o += people([[2290, b, { head: "hatta", skin: 3, top: "#5a3825", robe: 1 }]]) + xsDallah(2305, b - 40, 1.2);
  o += tree(2340, b, 1, "olive") + bench(2390, b) + bins(2430, b) + catArt(2442, b - 30, "#2d2f45");
  o += bld({ x: 2470, w: 160, h: 220, c: "#f3e4c6", stone: 2, bal: 1, ac: 1, tanks: 3, dish: 1, solar: 1, shop: { t: "سوبَرْماركِت", c: "#c8322f", goods: GOODS.juice } }, r) + xsScooter(2660, b);
  o += bld({ x: 2690, w: 150, h: 156, c: "#fbf3e6", stone: 1, arch: 1, shut: "#c8322f", tanks: 1, roofPlants: 1, door: true }, r) + xsDrain(2860) + xsManhole(2400) + xsManhole(1300);
  o += poles(W, [206, 1060, 1820, W - 330]);
  return o;
}
function ammanSkyX(W) {
  var b = 236, o = "";
  /* Jabal Amman's white stone houses climbing a hill */
  o += P("M0 " + b + "Q300 120 700 " + b + "Z", "#e3c9a0", 2.8);
  var r = rng(51);
  for (var row = 0; row < 6; row++) for (var x = 40 + row * 30; x < 660 - row * 30; x += 24 + r() * 10) { var y = b - 10 - row * 18 - r() * 4, c = rpick(r, ["#fbf3e6", "#f3e6d2", "#ffffff", "#efe2cc"]); o += R(x, y - 18, 22, 18, c, 1.8) + R(x + 4, y - 13, 5, 6, r() < 0.2 ? "#ffd98a" : "#8fa6c8", 0) + R(x + 13, y - 13, 5, 6, "#8fa6c8", 0) + (r() < 0.4 ? R(x + 3, y - 23, 7, 5, "#2d2f45", 1) : ""); }
  o += minaret(360, b - 70, 70, "#f4ecd8", "#19a35a");
  /* Abdali towers */
  o += towers(780, b, [[0, 40, 190, "#9fc4e8"], [50, 34, 150, "#b8cde8"], [94, 46, 210, "#8fb6e0"], [150, 30, 120, "#c9d6ea"]]);
  o += cityCubes(960, 1260, b, 61, ["#fbf3e6", "#f3e6d2", "#ffffff"], 80) + minaret(1290, b, 130, "#f4ecd8", "#2f63d0") + cityCubes(1310, W - 10, b, 67, ["#fbf3e6", "#f3e6d2", "#ffffff"], 70);
  o += R(1420, b - 160, 4, 160, "#9aa0b8", 1.6) + Ln("M1406 " + (b - 150) + "h32M1410 " + (b - 130) + "h24", "#9aa0b8", 2.4);
  return o;
}

/* ================= IRBID: University Street nightlife and Dar Al-Saraya ================= */
function irbidStreetX(W) {
  var r = rng(311), b = SGY, o = streetBase(W, { walk: "#dcdfe9" });
  o += bld({ x: 30, w: 140, h: 170, c: "#f3e8d4", ac: 1, tanks: 2, dish: 1, shop: { t: "طِباعَة وْتَصْوير", c: "#2b6fd8", goods: GOODS.books } }, r);
  o += bld({ x: 182, w: 150, h: 196, c: "#efe6d6", stone: 2, bal: 1, ac: 1, tanks: 2, shop: { t: "كافيه", c: "#7b5cff", goods: GOODS.coffee } }, r) + tableSet(360, b) + people([[346, b, { head: "hair", skin: 2, top: "#ff8a1f", item: "phone" }, 0.9], [380, b, { head: "hijab", hc: "#ff8fb0", skin: 1, top: "#2b4fa8", item: "books" }, 0.9]]);
  o += xsLamp(410, b) + xsBike(440, b, "#e0312b");
  o += bld({ x: 470, w: 130, h: 150, c: "#f6efe2", tanks: 1, ant: 1, shop: { t: "عَصير", c: "#ff8a1f", goods: GOODS.juice } }, r);
  o += xsBusStop(650, b) + people([[640, b, { head: "cap", hc: "#19a35a", skin: 3, top: "#2b2d3a", bag: "back", bagC: "#ffd23f" }, 0.9]]);
  /* Dar Al-Saraya: the old Ottoman house of black basalt */
  var sx = 720, sc = "#4a4c5e";
  o += R(sx, b - 160, 300, 160, sc, 3) + stoneLines(sx, b - 160, 300, 160, "#c9b48a", 12);
  for (var i = 0; i < 5; i++) o += glass(sx + 22 + i * 56, b - 140, 26, 36, { arch: 1, frame: "#d9c8a0", cross: true, sill: "#d9c8a0" });
  o += P("M" + (sx + 128) + " " + b + "v-56a22 22 0 0 1 44 0v56z", "#8a5a3b", 2.6) + R(sx + 90, b - 96, 120, 20, "#2f6b4a", 2.2, 3) + Tx(sx + 150, b - 81, "دار السَّرايا", 12, "#fff");
  for (i = 0; i < 15; i++) o += R(sx + i * 20, b - 168, 14, 8, sc, 2);
  o += flagJO(sx + 6, b - 220, 40) + Ln("M" + (sx + 4) + " " + (b - 168) + "v-56", K, 2.4) + tree(sx + 330, b, 0.9, "olive") + xsCactus(sx + 372, b);
  o += xsSign(1150, b, "شارِع إرْبِد", "#2f6b4a", 86);
  o += bld({ x: 1180, w: 150, h: 186, c: "#efe6d6", stone: 2, bal: 1, ac: 1, tanks: 2, solar: 1, shop: { t: "كْنافِة", c: "#d8262c", goods: GOODS.knafeh } }, r) + xsLaundry(1186, 1326, b - 130);
  o += bld({ x: 1342, w: 130, h: 150, c: "#f6efe2", ac: 1, tanks: 1, shop: { t: "حَلّاق", c: "#2d2f45" } }, r) + xsBarber(1480, b);
  o += xsKids(1510, b) + tree(1610, b, 1.05) + bench(1650, b) + catArt(1660, b - 26, "#f0a04b");
  o += bld({ x: 1690, w: 150, h: 210, c: "#f3e8d4", stone: 1, bal: 1, ac: 1, tanks: 3, dish: 1, shop: { t: "مَخْبَز", c: "#b8582f", goods: GOODS.bread } }, r) + xsGas(1850, b) + xsScooter(1910, b, "#e0312b");
  o += xsDrain(500) + xsManhole(900) + xsManhole(1700) + xsHydrant(1100, b);
  o += poles(W, [266, 1140, W - 416]);
  return o;
}
function irbidSkyX(W) {
  var b = 236, r = rng(57), o = P("M0 " + b + "Q420 140 900 " + b + "Z", SZ.hill || "#cfd8a0", 2.6);
  for (var x = 40; x < 860; x += 26 + r() * 20) o += tree(x, b - 6 - Math.sin(x / 900 * Math.PI) * 70 * r(), 0.32 + r() * 0.12, "olive");
  o += R(600, b - 150, 40, 30, "#d9dbe6", 2.4) + R(612, b - 120, 4, 120, "#9aa0b8", 1.6) + R(624, b - 120, 4, 120, "#9aa0b8", 1.6) + Tx(620, b - 130, "مَيّ", 9, "#2b6fd8");
  o += cityCubes(920, 1300, b, 71, ["#efe6d6", "#f6efe2", "#e6dcc8", "#ffffff"], 100) + minaret(1330, b, 150, "#f4ecd8", "#2f9a7a") + cityCubes(1350, W - 10, b, 73, ["#efe6d6", "#f6efe2", "#ffffff"], 90);
  return o;
}

/* ================= JERASH: the North Tetrapylon, the Nymphaeum and the olive groves ================= */
function jerashStreetX(W) {
  var b = SGY, o = jerashGround(W), c = "#f0cf92";
  /* the Nymphaeum: a fountain wall with a half dome */
  var nx = 60;
  o += R(nx, b - 200, 280, 200, c, 3) + stoneLines(nx, b - 200, 280, 200, shade(c, -0.1), 12);
  o += P("M" + (nx + 100) + " " + (b - 40) + "V" + (b - 130) + "a40 40 0 0 1 80 0V" + (b - 40) + "z", "#e0bd80", 2.6);
  [nx + 30, nx + 230].forEach(function (x) { o += P("M" + x + " " + (b - 60) + "v-60a14 14 0 0 1 28 0v60z", "#e0bd80", 2.2); });
  [nx + 10, nx + 84, nx + 186, nx + 260].forEach(function (x) { o += corinth(x + 6, b - 196, b - 30, 12, "#f6dcaa"); });
  o += R(nx - 10, b - 30, 300, 30, "#e6c88e", 2.6) + R(nx + 10, b - 26, 260, 14, "#7fd0f0", 1.6) + '<g class="spray">' + Ln("M" + (nx + 140) + " " + (b - 40) + "q-10 -14 -20 2M" + (nx + 140) + " " + (b - 40) + "q10 -14 20 2", "#bff0ff", 2.6) + '</g>';
  o += signH(nx + 80, b - 228, 120, 20, "#8a5a3b", "السَّبيل", 12);
  /* columns lying where they fell */
  o += xsDrums(420, b) + xsPoppies(380, 560, b);
  /* the North Tetrapylon: four pedestals around a crossroads */
  var tx = 620;
  [0, 90].forEach(function (d) { o += R(tx + d, b - 120, 70, 120, c, 2.8) + stoneLines(tx + d, b - 120, 70, 120, shade(c, -0.1), 10) + R(tx + d - 6, b - 130, 82, 12, "#f6dcaa", 2.4); });
  o += P("M" + (tx + 70) + " " + b + "V" + (b - 80) + "a10 10 0 0 1 20 0V" + b + "z", "#7a5238", 2.2);
  o += people([[700, b, { head: "cap", hc: "#ffd23f", skin: 1, top: "#ff3d8b", item: "phone" }]]);
  /* the Cardo continues */
  for (var i = 0; i < 10; i++) o += corinth(860 + i * 64, 70 + (i % 3) * 6, b, 18, i % 2 ? "#f3d8a4" : "#f0cf92", i === 3 || i === 7);
  o += R(856, 50, 260, 10, "#f0cf92", 2.4) + R(1180, 50, 140, 10, "#f0cf92", 2.4);
  o += people([[960, b, { head: "hair", skin: 2, top: "#2b4fa8", bag: "back" }], [1150, b, { head: "hijab", hc: "#19a35a", skin: 2, top: "#f4f1ea" }, 0.95]]);
  o += xsSign(1520, b, "شارِع الأَعْمِدِة", "#8a5a3b", 100);
  /* a mosaic floor uncovered by the path */
  var mx = 1560, cs = ["#e0312b", "#2b4fa8", "#ffd23f", "#f4f1ea", "#19a35a", "#c9542a"];
  o += R(mx, b + 4, 150, 36, "#f6efe2", 2.2);
  for (i = 0; i < 48; i++) o += R(mx + 4 + (i % 16) * 9, b + 8 + Math.floor(i / 16) * 10, 7, 8, cs[(i * 7 + Math.floor(i / 16)) % cs.length], 0);
  /* stalls and the olive grove */
  o += xsStall(1800, b, "فُسَيْفِساء", "#2b6fd8", function (x, y) { return GOODS.mosaic(x, y + 34); });
  o += people([[1860, b, { head: "shemagh", skin: 3, top: "#5a4a3a", robe: 1 }]]);
  for (i = 0; i < 6; i++) o += tree(1920 + i * 64, b, 0.8 + (i % 2) * 0.15, "olive");
  o += xsCactus(2010, b, 0.9) + xsGoat(2110, b) + xsGoat(2160, b, "#f4f1ea") + xsPoppies(1920, 2300, b);
  /* hippodrome wall with its arches */
  var hx = 2340;
  o += R(hx, b - 110, 280, 110, c, 2.8) + stoneLines(hx, b - 110, 280, 110, shade(c, -0.1), 10);
  for (i = 0; i < 5; i++) o += P("M" + (hx + 14 + i * 54) + " " + b + "v-50a18 18 0 0 1 36 0v50z", "#7a5238", 2.2);
  o += signH(hx + 80, b - 136, 120, 20, "#c0392b", "مَيْدان سِباق الخَيْل", 10) + '<g transform="translate(' + (hx + 300) + ' ' + (b - 50) + ')">' + petArt("horse") + '</g>';
  o += people([[hx + 380, b, { head: "helmet", skin: 2, top: "#c0392b" }]]) + xsDrums(hx + 440, b, "#f3d8a4") + tree(hx + 560, b, 0.9, "olive");
  return o;
}
function jerashSkyX(W) {
  var b = 238, o = "";
  /* Temple of Zeus on its hill */
  o += P("M40 " + b + "Q200 120 420 " + b + "Z", "#e3c38a", 2.6) + R(140, 144, 160, 10, "#f0d29a", 2.4);
  [158, 194, 230, 266].forEach(function (x, i) { o += corinth(x, 70 + (i % 2) * 6, 146, 14, "#f3d8a4", i === 2); });
  /* modern Jerash town and a mosque */
  o += cityCubes(480, 900, b, 81, ["#f3ead8", "#e9dcc4", "#fff"], 70) + minaret(930, b, 140, "#f4ecd8", "#19a35a") + cityCubes(950, 1260, b, 83, ["#f3ead8", "#e9dcc4", "#fff"], 60);
  var r = rng(85); for (var x = 1280; x < W - 20; x += 24 + r() * 22) o += tree(x, b - r() * 20, 0.36 + r() * 0.1, "olive");
  return o;
}

/* ================= DEAD SEA: resort beach, mud and salt ================= */
function deadStreetX(W) {
  var b = SGY, o = deadGround(W);
  /* resort with a pool */
  var hx = 60;
  o += R(hx, b - 150, 320, 150, "#f6efe2", 3) + stoneLines(hx, b - 150, 320, 150, "#ebe0cc", 14);
  for (var f = 0; f < 3; f++) for (var c2 = 0; c2 < 6; c2++) o += glass(hx + 16 + c2 * 50, b - 140 + f * 34, 30, 20, { sill: "#fff", cross: false, cur: (f + c2) % 4 === 0 ? "#ff8fb0" : null });
  o += P("M" + (hx - 10) + " " + (b - 150) + "h340l-14 -16h-312z", "#c9a26b", 2.4) + signH(hx + 110, b - 40, 100, 20, "#1597b4", "مُنْتَجَع", 12);
  o += R(400, b - 6, 260, 16, "#7fd8f0", 2.4) + Ln("M410 " + (b - 1) + "h40M480 " + (b + 2) + "h50M570 " + (b - 1) + "h40", "#eafcff", 2);
  o += palm(390, b, 140, 8) + palm(680, b, 160, -10);
  [440, 520, 600].forEach(function (x, i) { o += xsLounger(x, b, ["#2b6fd8", "#ff3d8b", "#ffd23f"][i]); });
  o += xsUmbrella(480, b - 10, "#1fd1c1") + xsUmbrella(600, b - 10, "#ff8a1f");
  o += people([[560, b, { head: "cap", hc: "#2b6fd8", skin: 2, top: "#ffd23f", item: "phone" }, 0.9]]);
  /* beach shower and towels */
  o += R(740, b - 120, 6, 120, "#9aa0b8", 1.6) + Ln("M743 " + (b - 116) + "h22", "#9aa0b8", 3) + E(766, b - 112, 8, 3, "#9aa0b8", 1.4) + Ln("M762 " + (b - 106) + "v14M768 " + (b - 106) + "v16M772 " + (b - 106) + "v12", "#bff0ff", 1.6, ' class="steam"');
  o += R(800, b - 60, 80, 4, "#a0673d", 1.6) + Ln("M804 " + (b - 56) + "v56M876 " + (b - 56) + "v56", K, 2.4) + ["#ff3d8b", "#2b6fd8", "#ffd23f", "#19a35a"].map(function (c, i) { return R(808 + i * 17, b - 56, 14, 26, c, 1.4); }).join("");
  /* mud station */
  o += xsSign(940, b, "طين البَحِر", "#5a3420", 90) + P("M980 " + b + "v-26q0 -8 8 -8h36q8 0 8 8v26z", "#7a4a2a", 2.6) + E(1006, b - 34, 22, 4, "#5a3420", 1.8);
  o += people([[1060, b, { head: "bald", skin: 4, top: "#5a3420", bottom: "#5a3420" }], [1100, b, { head: "hair", skin: 4, top: "#5a3420", bottom: "#5a3420" }, 0.9]]);
  /* salt formations */
  [[1200, 40, 34], [1260, 26, 52], [1320, 34, 28], [1720, 30, 44], [1790, 44, 30]].forEach(function (s) { o += P("M" + (s[0] - s[1]) + " " + b + "q" + n1(s[1] * 0.4) + " -" + s[2] + " " + s[1] + " -" + s[2] + "q" + n1(s[1] * 0.6) + " 0 " + s[1] + " " + s[2] + "z", "#fbfaf4", 2.4) + Ln("M" + (s[0] - 8) + " " + (b - s[2] + 10) + "l6 6 6 -6", "#d9e8ee", 1.6); });
  o += xsStall(1480, b, "مَيّ بارْدِة", "#2b6fd8", GOODS.juice) + people([[1540, b, { head: "hijab", hc: "#1fd1c1", skin: 2, top: "#f4f1ea", robe: 1 }]]);
  o += palm(1620, b, 150, 12) + bush(1660, b, 0.8, "#8fa85a");
  /* the low rocky shore and an ibex looking down */
  o += P("M1880 " + b + "q20 -70 90 -80q70 10 90 80z", "#d4a483", 3) + '<g transform="translate(1930 ' + (b - 130) + ') scale(.8)">' + petArt("ibex") + '</g>';
  o += xsUmbrella(2140, b, "#e0312b") + xsLounger(2190, b, "#7b5cff") + palm(2260, b, 150, -10);
  return o;
}
function deadSkyX(W) {
  var o = R(-2, 176, W + 4, 80, "#7fdbe0", 0) + Ln("M0 176H" + W, K, 2.6), r = rng(29);
  for (var i = 0; i < W / 34; i++) o += Ln("M" + n1(10 + r() * (W - 30)) + " " + n1(184 + r() * 50) + "h" + n1(8 + r() * 14), "#eafcff", 2, ' opacity=".8"');
  [[200, 206, "#ffd23f"], [640, 200, "#7b5cff"], [1100, 214, "#e0312b"]].forEach(function (p) { o += floater(p[0], p[1], p[2]); });
  [[420, 0.9], [880, 1.2], [1260, 0.8]].forEach(function (p) { var x = p[0], s = p[1]; o += P("M" + n1(x - 30 * s) + " 228q4 -30 " + n1(30 * s) + " -34q" + n1(26 * s) + " 4 " + n1(30 * s) + " 34z", "#f7f3ea", 2.4); });
  return o;
}

/* ================= AQABA: the corniche, the dive shops and the fishing harbour ================= */
function aqabaStreetX(W) {
  var b = SGY, r = rng(331), o = aqabaGround(W);
  o += bld({ x: 40, w: 150, h: 140, c: "#e9f4f2", ww: 26, ac: 1, tanks: 1, shop: { t: "غَوْص", c: "#1597b4", goods: GOODS.dive } }, r);
  o += palm(220, b, 150, 10) + bench(270, b) + people([[262, b, { head: "cap", hc: "#ff3d8b", skin: 3, top: "#1fd1c1" }, 0.9]]);
  o += bld({ x: 310, w: 130, h: 120, c: "#fff6ea", ww: 26, cols: 2, roofPlants: 1, shop: { t: "بوظَة", c: "#ff8fb0", goods: GOODS.ice } }, r);
  /* fishermen on the boardwalk and boats in the water */
  o += people([[480, b, { head: "shemagh", skin: 4, top: "#2b4fa8" }], [560, b, { head: "cap", hc: "#ffd23f", skin: 3, top: "#e0312b" }]]);
  o += Ln("M494 " + (b - 30) + "q40 -30 60 6", K, 1.6) + Ln("M574 " + (b - 30) + "q30 -24 50 10", K, 1.6) + Ln("M554 " + (b - 24) + "v40M624 " + (b - 20) + "v36", "rgba(255,255,255,.7)", 1);
  [[700, "#e0312b"], [880, "#ffd23f"]].forEach(function (q) { var x = q[0]; o += '<g class="wbob">' + P("M" + (x - 60) + " " + (b + 18) + "h120l-14 18h-92z", q[1], 2.6) + R(x - 20, b - 4, 40, 22, "#f4f1ea", 2.2) + R(x - 14, b, 10, 8, "#a6dcf7", 1.4) + Ln("M" + (x + 30) + " " + (b + 18) + "V" + (b - 50), K, 2.4) + '</g>'; });
  o += P("M960 " + (b + 30) + "q30 -8 60 0q-30 8 -60 0z", "#ff8a1f", 2) + people([[990, b + 26, { head: "cap", hc: "#2b6fd8", skin: 2, top: "#ffd23f" }, 0.6]]);
  /* the seaside mosque */
  o += domeMosque(1180, b, 150, "#f4f1ea", "#fff6ea") + minaret(1280, b, 190, "#fff6ea", "#2b6fd8") + palm(1080, b, 140, -8);
  o += xsSign(1340, b, "الكورْنيش", "#1597b4", 88) + xsLamp(1380, b, "#2b4fa8");
  o += bld({ x: 1400, w: 150, h: 160, c: "#f6efe2", ww: 26, ac: 1, tanks: 2, dish: 1, shop: { t: "سوق السَّمَك", c: "#2b6fd8", goods: GOODS.fish } }, r) + catArt(1560, b - 26, "#f4f1ea");
  o += xsUmbrella(1640, b, "#ff3d8b") + xsLounger(1700, b, "#1fd1c1") + palm(1760, b, 160, 12);
  o += people([[1820, b, { head: "hijab", hc: "#7b5cff", skin: 1, top: "#f4f1ea", item: "bag" }], [1860, b, { head: "hair", skin: 2, top: "#19a35a", bag: "back" }, 0.75]]);
  o += xsLamp(1900, b, "#2b4fa8") + bins(1940, b) + palm(2020, b, 140, -10) + bench(2080, b) + xsLamp(2180, b, "#2b4fa8");
  return o;
}
function aqabaSkyX(W) {
  var o = R(-2, 170, W + 4, 90, "#1fb5c9", 0) + Ln("M0 170H" + W, K, 2.6), r = rng(37);
  for (var i = 0; i < W / 34; i++) o += Ln("M" + n1(10 + r() * (W - 30)) + " " + n1(178 + r() * 60) + "h" + n1(10 + r() * 12), "#c6f6fb", 2, ' opacity=".8"');
  /* sailing boats and the hotels along the bay */
  [[200, "#fff"], [520, "#ffd23f"], [980, "#ff8fb0"]].forEach(function (q) { var x = q[0]; o += '<g class="wbob">' + P("M" + (x - 30) + " 190h60l-8 10h-44z", "#2b4fa8", 2) + Ln("M" + x + " 190V130", K, 2) + P("M" + (x + 2) + " 134l30 50h-30z", q[1], 2) + '</g>'; });
  o += cityCubes(620, 900, 172, 41, ["#f6efe2", "#fff", "#f0e4cc"], 80) + palm(920, 176, 110, 8) + cityCubes(1100, W - 20, 172, 43, ["#f6efe2", "#fff", "#f0e4cc"], 90);
  return o;
}

/* ================= WADI RUM: the canyon, rock art and the camel road ================= */
function rumStreetX(W) {
  var b = SGY, r = rng(341), o = rumGround(W);
  o += acacia(120, b) + bush(220, b + 2, 0.7, "#8f9a4c");
  /* a rock bridge */
  o += P("M300 " + b + "V" + (b - 110) + "Q300 " + (b - 180) + " 420 " + (b - 180) + "Q540 " + (b - 180) + " 540 " + (b - 110) + "V" + b + "H500V" + (b - 100) + "Q500 " + (b - 140) + " 420 " + (b - 140) + "Q340 " + (b - 140) + " 340 " + (b - 100) + "V" + b + "Z", "#e07a52", 3);
  o += Ln("M310 " + (b - 120) + "q30 -50 110 -52", "#f2a07a", 4, ' opacity=".8"') + people([[420, b - 180, { head: "cap", hc: "#ff8a1f", skin: 2, top: "#2b4fa8" }, 0.7]]);
  /* a boulder with old rock carvings */
  var bx = 640;
  o += P("M" + (bx - 70) + " " + b + "q-6 -80 50 -96q70 -6 90 40q10 30 0 56z", "#d4703f", 3);
  o += Ln("M" + (bx - 40) + " " + (b - 50) + "h18v-6h6v18M" + (bx - 40) + " " + (b - 50) + "v12M" + (bx - 28) + " " + (b - 50) + "v12M" + (bx + 6) + " " + (b - 60) + "v20M" + (bx + 2) + " " + (b - 50) + "h8M" + (bx + 26) + " " + (b - 54) + "l8 -10 8 10", "#8a3a1a", 2.4);
  o += xsSign(780, b, "نُقوش قَديمِة", "#8a3a1a", 92);
  /* a jeep resting and a guide */
  o += xsCar(820, b + 4, { kind: "pickup", c: "#ece5d8", w: 120, riders: 1 }) + people([[980, b, { head: "bedouin", skin: 3, top: "#f4f1ea", robe: 1 }]]);
  o += acacia(1080, b) + xsGoat(1160, b) + xsGoat(1200, b, "#e9e0d0") + xsGoat(1238, b, "#7a5a3a");
  /* the camel caravan */
  [1340, 1440, 1540].forEach(function (x, i) { o += '<g transform="translate(' + x + ' ' + (b - 56) + ') scale(' + (1.1 - i * 0.05) + ')">' + petArt("camel") + '</g>'; });
  o += people([[1320, b, { head: "bedouin", skin: 4, top: "#5a3825", robe: 1 }]]) + Ln("M1336 " + (b - 30) + "q24 4 38 -6", K, 1.4);
  o += P("M1700 " + b + "q60 -50 140 -46q70 6 110 46z", "#f08a52", 2.6) + bush(1760, b - 30, 0.6, "#8f9a4c");
  o += '<g transform="translate(1900 ' + (b - 50) + ') scale(.9)">' + petArt("oryx") + '</g>';
  o += R(2040, b - 70, 6, 70, "#8a5a3b", 1.6) + '<g transform="translate(2020 ' + (b - 110) + ') scale(.6)">' + petArt("falcon") + '</g>';
  o += bedTent(2120, b, 200) + xsFire(2360, b) + people([[2400, b, { head: "hatta", skin: 3, top: "#5a4a3a", robe: 1, item: "coffee" }]]) + xsDallah(2340, b, 1.1);
  o += acacia(2520, b) + bush(2600, b + 2, 0.6, "#8f9a4c");
  return o;
}
function rumSkyX(W) {
  var b = 240, r = rng(91), o = "";
  o += jebel(40, 260, 70, "#e07a52", r) + jebel(360, 200, 110, "#e8865a", r);
  /* a mushroom rock */
  o += P("M640 " + b + "v-40q-30 -4 -34 -24q20 -30 74 -26q50 6 40 30q-6 16 -34 20v40z", "#e8865a", 2.8);
  o += jebel(760, 300, 60, "#e07a52", r) + jebel(1120, 200, 100, "#e8865a", r);
  return o;
}

/* ================= WADI RUM BY NIGHT: campfires, telescopes and a sleeping caravan ================= */
function starsStreetX(W) {
  var b = SGY, o = starsGround(W);
  o += bedTent(60, b, 200).replace(/#2b2220/, "#1c1530") + xsLanterns(60, 260, b - 70);
  o += xsFire(360, b) + people([[320, b, { head: "bedouin", skin: 3, top: "#3a2f6a", robe: 1 }, 0.9], [400, b, { head: "hijab", hc: "#7b5cff", skin: 2, top: "#2b2d3a" }, 0.9]]) + xsDallah(330, b - 2, 1);
  /* oud player on a rug */
  o += R(470, b - 6, 110, 8, "#8a2a3a", 1.8) + Ln("M476 " + (b - 2) + "h98", "#ffd23f", 1.4) + people([[520, b - 6, { head: "shemagh", skin: 3, top: "#2b2350" }, 0.9]]) + E(536, b - 22, 9, 7, "#8a5a3b", 1.6) + Ln("M540 " + (b - 26) + "l18 -12", "#5a3420", 2.4);
  /* camels resting */
  o += '<g transform="translate(640 ' + (b - 48) + ')">' + petArt("camel") + '</g>' + '<g transform="translate(730 ' + (b - 44) + ') scale(.9)">' + petArt("camel") + '</g>';
  /* the stargazers' telescope */
  o += Ln("M900 " + (b - 30) + "l-14 30M900 " + (b - 30) + "l14 30M900 " + (b - 30) + "v30", "#c9c3e8", 2.6) + P("M876 " + (b - 46) + "l46 -18 5 9 -46 18z", "#4a3f80", 2.4) + people([[940, b, { head: "beanie", skin: 1, top: "#ff3d8b" }]]);
  o += R(1010, b - 10, 80, 10, "#5e52a0", 1.6) + people([[1040, b - 6, { head: "hair", skin: 2, top: "#1fd1c1" }, 0.8]]);
  /* glowing domes of a desert camp */
  [1200, 1290, 1380].forEach(function (x) { o += P("M" + (x - 34) + " " + b + "a34 34 0 0 1 68 0z", "#ffe7a8", 2.6) + Ln("M" + (x - 22) + " " + (b - 22) + "q10 -10 22 -10", "#fff", 2.4) + R(x - 7, b - 18, 14, 18, "#ffb84a", 1.8); });
  o += xsLanterns(1160, 1420, b - 74);
  o += '<g transform="translate(1520 ' + (b - 50) + ')">' + petArt("fox") + '</g>' + acacia(1640, b).replace(/#8f9a4c/g, "#3a4a5a");
  o += xsCar(1760, b + 4, { kind: "pickup", c: "#4a3f80", w: 120 }) + E(1894, b - 28, 30, 6, "rgba(255,240,180,.35)", 0);
  o += bedTent(1960, b, 180).replace(/#2b2220/, "#1c1530") + xsFire(2200, b) + people([[2240, b, { head: "bedouin", skin: 4, top: "#3a2f6a", robe: 1, item: "coffee" }, 0.9]]);
  return nightify(o);
}
function starsSkyX(W) {
  var b = 240, r = rng(97), o = jebel(60, 260, 90, "#3a2a5e", r) + jebel(420, 200, 70, "#40306a", r);
  [760, 840].forEach(function (x) { o += P("M" + (x - 28) + " " + b + "a28 28 0 0 1 56 0z", "#ffe7a8", 2.6) + R(x - 6, b - 16, 12, 16, "#ffb84a", 1.8); });
  o += jebel(960, 280, 60, "#3a2a5e", r) + jebel(1360, 260, 100, "#40306a", r) + '<g class="wfire">' + P("M700 " + (b - 2) + "q6 -24 8 -32q6 12 8 32z", "#ffd23f", 0) + '</g>';
  return nightify(o);
}

/* ================= PETRA: the Street of Facades, the colonnade and a sage-tea stall ================= */
function tombFacade(x, b, w, h, c) {
  var o = R(x, b - h, w, h, c, 2.6);
  for (var s = 0; s < Math.floor(w / 30); s++) o += P("M" + (x + 6 + s * 30) + " " + (b - h) + "v-8h6v-6h6v6h6v8z", c, 1.8);
  o += R(x + 8, b - h + 16, w - 16, 6, shade(c, -0.08), 1.6) + P("M" + (x + w / 2 - 14) + " " + b + "v-" + n1(h * 0.5) + "h28v" + n1(h * 0.5) + "z", "#4a1e22", 2.4);
  return o + R(x + 10, b - h * 0.5 - 4, 6, h * 0.5 + 4, "rgba(38,40,68,.16)", 0) + R(x + w - 16, b - h * 0.5 - 4, 6, h * 0.5 + 4, "rgba(38,40,68,.16)", 0);
}
function petraStreetX(W) {
  var b = SGY, o = petraGround(W);
  /* the cliff of tombs */
  o += P("M0 " + b + "V60Q120 20 260 50Q420 10 600 60V" + b + "Z", "#d98c78", 3);
  [[30, 130, 150, "#e7a088"], [190, 110, 120, "#e9ab92"], [330, 150, 170, "#e7a088"], [500, 90, 110, "#e9ab92"]].forEach(function (t) { o += tombFacade(t[0], b, t[1], t[2], t[3]); });
  o += Ln("M40 70q30 10 60 0M300 60q30 10 70 -4M520 80q20 8 50 0", "#f2b39a", 3);
  o += people([[170, b, { head: "cap", hc: "#ff8a1f", skin: 1, top: "#19a35a", item: "phone" }], [470, b, { head: "hair", skin: 4, top: "#2b4fa8", bag: "back" }, 0.95]]);
  /* oleander bushes */
  [640, 700].forEach(function (x) { o += bush(x, b, 0.9, "#4f8a4a") + C(x - 10, b - 22, 3, "#ff8fc8", 1) + C(x + 6, b - 28, 3, "#ff6aa8", 1) + C(x + 14, b - 16, 3, "#ff8fc8", 1); });
  /* the sage-tea stall */
  o += xsStall(820, b, "شاي بِالمِرْمِيِّة", "#c0392b", GOODS.tea) + people([[880, b, { head: "bedouin", skin: 4, top: "#2b2d3a", robe: 1, item: "coffee" }]]);
  o += xsGoat(950, b, "#4a3a30") + xsSign(1000, b, "شارِع الواجِهات", "#8a3a1a", 104);
  /* the colonnaded street */
  for (var i = 0; i < 8; i++) o += corinth(1080 + i * 56, 90 + (i % 2) * 10, b, 16, i % 2 ? "#e9b49a" : "#f0c0a6", i === 2 || i === 6);
  o += R(1076, 72, 200, 10, "#f0c0a6", 2.4) + xsDrums(1520, b, "#f0c0a6");
  /* a horse carriage and a donkey */
  o += '<g transform="translate(1640 ' + (b - 50) + ')">' + petArt("horse") + '</g>' + R(1716, b - 44, 70, 30, "#5a3420", 2.4, 4) + C(1740, b - 10, 12, "none", 2.4) + C(1774, b - 10, 12, "none", 2.4) + people([[1752, b - 36, { head: "shemagh", skin: 3, top: "#2b4fa8" }, 0.75]]);
  o += '<g transform="translate(1840 ' + (b - 40) + ') scale(.75)">' + petArt("horse").replace(/#a0673d/g, "#8a8f9a") + '</g>';
  /* the Great Temple on its terrace */
  var gx = 1960;
  o += R(gx, b - 40, 360, 40, "#e9ab92", 2.6) + stoneLines(gx, b - 40, 360, 40, "#d98c78", 10);
  for (i = 0; i < 6; i++) o += corinth(gx + 30 + i * 60, b - 210, b - 40, 18, "#f0c0a6", i === 4);
  o += signH(gx + 110, b - 32, 140, 20, "#8a3a1a", "المَعْبَد الكَبير", 12);
  o += people([[gx + 400, b, { head: "hair", skin: 2, top: "#ff3d8b", item: "books" }, 0.7]]) + bush(gx + 460, b, 0.8, "#4f8a4a") + C(gx + 452, b - 20, 3, "#ff8fc8", 1);
  o += P("M" + (W - 220) + " " + b + "V80Q" + (W - 160) + " 40 " + (W - 80) + " 70Q" + (W - 30) + " 90 " + (W - 20) + " 120V" + b + "Z", "#c46a5e", 3) + P("M" + (W - 150) + " " + b + "v-50a20 20 0 0 1 40 0v50z", "#4a1e22", 2.4);
  return o;
}
function petraNightStreetX(W) { return petraStreetX(W) + xsCandleRow(40, W - 260, SGY); }
function petraSkyX(W) {
  var b = 240, o = P("M0 " + b + "V120Q200 70 420 100Q640 60 900 110Q1100 80 1300 120V" + b + "Z", "#dd9a74", 3), r = rng(93);
  for (var i = 0; i < 9; i++) { var x = 60 + i * 140 + r() * 40, h = 40 + r() * 30; o += R(x, b - 60 - h, 50, h, "#ecb38c", 2.2) + P("M" + (x + 18) + " " + (b - 60) + "v-" + n1(h * 0.5) + "h14v" + n1(h * 0.5) + "z", "#4a1e22", 1.8); }
  return o;
}

/* ---------- join each place's new segment after its original tile ---------- */
function plExtend(id, li, extW, fn) {
  var P = PL[id]; if (!P) return;
  var f0 = P.L[li], w0 = P.tw[li];
  P.L[li] = function () { return f0(w0) + '<g transform="translate(' + w0 + ' 0)">' + fn(extW) + '</g>'; };
  P.tw[li] = w0 + extW;
}
(function () {
  var X = {
    amman: [[2, 2880, ammanStreetX], [1, 1600, ammanSkyX]],
    irbid: [[2, 2000, irbidStreetX], [1, 1600, irbidSkyX]],
    jerash: [[2, 2700, jerashStreetX], [1, 1600, jerashSkyX]],
    deadsea: [[2, 2300, deadStreetX], [1, 1400, deadSkyX]],
    aqaba: [[2, 2200, aqabaStreetX], [1, 1600, aqabaSkyX]],
    rum: [[2, 2600, rumStreetX], [1, 1400, rumSkyX]],
    stars: [[2, 2400, starsStreetX], [1, 1200, starsSkyX]],
    petra: [[2, 2600, petraStreetX], [1, 1400, petraSkyX]],
    petranight: [[2, 2600, petraNightStreetX], [1, 1400, petraSkyX]]
  };
  Object.keys(X).forEach(function (id) { X[id].forEach(function (e) { plExtend(id, e[0], e[1], e[2]); }); });
})();
