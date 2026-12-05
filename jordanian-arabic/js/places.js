/* PLACES: each place is drawn as three looping layers (far, skyline, street) in the vector-street style.
   Each layer function returns SVG markup for a tile of the given width and 300 units tall; the street
   tile also carries the sidewalk and road. Landmarks are drawn from their real shapes, simplified. */
"use strict";

/* ---------- shared scenery ---------- */
function hillHouses(W, base, waves, rows, seed, pal, sc) {
  var r = rng(seed), o = "", sc2 = sc || 1;
  for (var row = 0; row < rows; row++) {
    for (var x = 8 + row * 7; x < W - 30; x += (16 + r() * 10) * sc2) {
      var y = wv(x, base, waves, W) + 8 + row * 17 * sc2 + r() * 4, w = (12 + r() * 12) * sc2, h = (10 + r() * 12) * sc2;
      if (y > 262) continue;
      var c = rpick(r, pal);
      o += R(x, y - h, w, h, c, 1.6) + R(x + w - 3, y - h + 1, 2.5, h - 1, shade(c, -0.15), 0);
      for (var wx = x + 3; wx < x + w - 4; wx += 5 * sc2) o += R(wx, y - h + 3 * sc2, 2.4 * sc2, 3 * sc2, r() < 0.2 ? "#ffd98a" : "#8fa6c8", 0);
      if (r() < 0.5) o += R(x + 2, y - h - 5 * sc2, 5 * sc2, 5 * sc2, "#2d2f45", 1);
      if (r() < 0.15) o += P("M" + n1(x + w - 4) + " " + n1(y - h - 1) + "a4 4 0 0 1 6 -5", "#eef0f5", 1);
    }
  }
  return o;
}
function towers(x, b, list) { var o = ""; list.forEach(function (t) { var tx = x + t[0], w = t[1], h = t[2], c = t[3] || "#9fc4e8"; o += R(tx, b - h, w, h, c, 2.2); for (var yy = b - h + 6; yy < b - 4; yy += 7) o += Ln("M" + (tx + 3) + " " + yy + "H" + (tx + w - 3), shade(c, -0.18), 1.4); o += R(tx + w - 6, b - h + 2, 4, h - 3, shade(c, 0.3), 0, 0, ' opacity=".6"'); }); return o; }
function cityCubes(x0, x1, b, seed, pal, hMax) {
  var r = rng(seed), o = "";
  for (var x = x0; x < x1 - 20;) { var w = 26 + r() * 34, h = 30 + r() * (hMax || 70), c = rpick(r, pal); o += R(x, b - h, w, h, c, 2) + R(x + w - 6, b - h + 1, 5, h - 1, shade(c, -0.14), 0); for (var yy = b - h + 6; yy < b - 8; yy += 11) for (var xx = x + 4; xx < x + w - 8; xx += 8) o += R(xx, yy, 4, 5, r() < 0.15 ? "#ffd98a" : "#8fa6c8", 0); if (r() < 0.6) o += R(x + 4, b - h - 6, 7, 6, "#2d2f45", 1.2); if (r() < 0.3) o += R(x + w - 14, b - h - 5, 10, 5, "#3f6fc0", 1.2); x += w + 2 + r() * 6; }
  return o;
}
function minaret(x, b, h, c, top) { c = c || "#f4ecd8"; return R(x - 6, b - h, 12, h, c, 2.4) + R(x - 10, b - h * 0.72, 20, 6, shade(c, -0.1), 2.2) + R(x - 9, b - h - 10, 18, 10, c, 2.2) + P("M" + (x - 9) + " " + (b - h - 10) + "q9 -16 18 0z", top || "#3d6fd6", 2.2) + Ln("M" + x + " " + (b - h - 18) + "v-8", K, 2) + C(x, b - h - 28, 2.2, "#ffd23f", 1.2) + glass(x - 2, b - h * 0.5, 4, 10, { cross: false, sill: null }); }
function domeMosque(cx, b, w, dome, c) { c = c || "#f4ecd8"; var o = R(cx - w / 2, b - 56, w, 56, c, 2.6) + stoneLines(cx - w / 2, b - 56, w, 56, shade(c, -0.07), 10); for (var i = 0; i < 4; i++) o += glass(cx - w / 2 + 12 + i * (w - 24) / 4, b - 44, 12, 26, { arch: 1, cross: false, sill: null }); o += R(cx - w * 0.32, b - 66, w * 0.64, 12, shade(c, -0.08), 2.4) + P("M" + n1(cx - w * 0.3) + " " + (b - 66) + "Q" + n1(cx - w * 0.3) + " " + n1(b - 66 - w * 0.5) + " " + cx + " " + n1(b - 66 - w * 0.52) + "Q" + n1(cx + w * 0.3) + " " + n1(b - 66 - w * 0.5) + " " + n1(cx + w * 0.3) + " " + (b - 66) + "Z", dome, 2.8) + Ln("M" + n1(cx - w * 0.18) + " " + (b - 72) + "Q" + n1(cx - w * 0.16) + " " + n1(b - 66 - w * 0.42) + " " + cx + " " + n1(b - 66 - w * 0.46), shade(dome, 0.35), 3, ' opacity=".8"') + Ln("M" + n1(cx - w * 0.28) + " " + (b - 76) + "H" + n1(cx + w * 0.28), "#ffd23f", 2.2) + Ln("M" + cx + " " + n1(b - 66 - w * 0.52) + "v-10", K, 2) + P("M" + (cx + 3) + " " + n1(b - 66 - w * 0.52 - 18) + "a6 6 0 1 0 0 9a4.5 4.5 0 1 1 0 -9z", "#ffd23f", 1.4); return o; }
function tableSet(x, y) { return R(x - 16, y - 18, 32, 4, "#f4f1ea", 2) + Ln("M" + x + " " + (y - 14) + "v14", K, 2.4) + R(x - 10, y - 26, 20, 8, "#8a5a3b", 1.8, 1) + C(x - 4, y - 22, 1.6, "#fff", 0) + C(x + 4, y - 22, 1.6, "#fff", 0) + R(x - 30, y - 14, 10, 14, "#e0312b", 2, 2) + R(x + 20, y - 14, 10, 14, "#e0312b", 2, 2) + R(x - 8, y - 23, 4, 5, "#c9783a", 1.2) + R(x + 6, y - 23, 4, 5, "#c9783a", 1.2); }
function bench(x, y) { return R(x - 22, y - 14, 44, 5, "#a0673d", 2) + R(x - 22, y - 26, 44, 5, "#a0673d", 2) + Ln("M" + (x - 18) + " " + (y - 9) + "v9M" + (x + 18) + " " + (y - 9) + "v9", K, 2.4); }
function kaakCart(x, y) { var o = R(x - 30, y - 40, 60, 26, "#ffd23f", 2.4, 3) + R(x - 34, y - 46, 68, 7, "#e0312b", 2.2, 2) + Ln("M" + (x - 30) + " " + (y - 46) + "v-30M" + (x + 30) + " " + (y - 46) + "v-30", K, 2.2) + P("M" + (x - 40) + " " + (y - 74) + "h80l-6 -10h-68z", "#2f9a4a", 2.2); [-18, 0, 18].forEach(function (d) { o += E(x + d, y - 52, 9, 4, "none", 0, ' stroke="' + K + '" stroke-width="5"') + E(x + d, y - 52, 9, 4, "none", 0, ' stroke="#d99a4a" stroke-width="3"'); }); o += Tx(x, y - 22, "كَعِك", 10, "#fff") + wheel(x - 18, y - 8, 8) + wheel(x + 18, y - 8, 8); return o; }
function fountain(x, y) { return E(x, y - 6, 46, 8, "#cfd3de", 2.4) + R(x - 46, y - 12, 92, 8, "#cfd3de", 2.4) + E(x, y - 12, 40, 6, "#7fd0f0", 1.6) + R(x - 8, y - 46, 16, 34, "#e9e4da", 2.2) + E(x, y - 46, 18, 5, "#cfd3de", 2.2) + '<g class="spray">' + Ln("M" + x + " " + (y - 50) + "q-14 -24 -26 10M" + x + " " + (y - 50) + "q14 -24 26 10M" + x + " " + (y - 50) + "v-20", "#bff0ff", 3) + '</g>'; }
function people(list) { return list.map(function (q) { return npcAt(q[0], q[1], q[2], q[3]); }).join(""); }
function roadWires(W, xs) { return poles(W, xs); }

/* ================= AMMAN ================= */
function ammanFar(W) {
  var w1 = [[14, 2, 0.4], [8, 5, 1.1]], w2 = [[16, 1, 2.1], [9, 3, 0.4], [5, 7, 1.7]];
  var o = ridge(W, 130, w1, "#e8c8c8", { hi: "#f6e2df" }) + hillHouses(W, 130, w1, 3, 3, ["#fbf1ea", "#f3e4e0", "#ffffff", "#f6eadf"], 0.75);
  o += towers(W - 260, 150, [[0, 24, 118, "#b8cde8"], [32, 24, 112, "#b8cde8"], [80, 30, 90, "#c9d6ea"], [120, 18, 70, "#d6dfee"]]);
  o += ridge(W, 168, w2, "#e7c4a6", { hi: "#f7dfc6", snow: 12 }) + hillHouses(W, 168, w2, 5, 9, ["#fff6ec", "#fbeedd", "#f6e6d0", "#ffffff", "#efe2d8"]);
  return o;
}
function ammanSky(W) {
  var o = "", by = 236;
  /* Citadel hill with the Temple of Hercules and the Umayyad palace dome */
  o += P("M20 " + by + "C60 150 120 120 210 118C300 118 350 160 380 " + by + "Z", "#e3c39a", 3) + Ln("M60 180q60 -50 150 -54", "#f2dcb8", 6, ' opacity=".8"');
  o += R(110, 112, 130, 8, "#efd9b0", 2.4);
  [124, 150, 176].forEach(function (x, i) { var h = i === 2 ? 64 : 92; o += R(x, 112 - h, 14, h, "#f6e6c6", 2.4) + Ln("M" + (x + 4) + " " + (116 - h) + "v" + (h - 8) + "M" + (x + 9) + " " + (116 - h) + "v" + (h - 8), "#d9bd8e", 1.4) + R(x - 4, 104 - h, 22, 8, "#f6e6c6", 2.2) + C(x - 2, 108 - h, 3, "#f6e6c6", 1.6) + C(x + 16, 108 - h, 3, "#f6e6c6", 1.6); });
  o += R(118, 6, 66, 10, "#f6e6c6", 2.4) + R(118, 16, 66, 4, "#e2c79a", 1.6) + R(200, 102, 18, 10, "#f6e6c6", 2) + R(220, 106, 14, 6, "#f6e6c6", 2);
  o += R(268, 92, 56, 30, "#e9d3a8", 2.4) + P("M272 92q24 -34 48 0z", "#d9bd8e", 2.4) + glass(290, 100, 12, 16, { arch: 1, dark: 1, cross: false, sill: null });
  /* Roman theatre */
  var cx = 560;
  for (var i = 8; i >= 0; i--) { var w = 130 + i * 24, y = by - 10 - i * 11; o += P("M" + (cx - w / 2) + " " + (y + 11) + "L" + (cx - w / 2 + 6) + " " + y + "H" + (cx + w / 2 - 6) + "L" + (cx + w / 2) + " " + (y + 11) + "Z", i % 2 ? "#ead0a0" : "#f4ddb2", 1.8); }
  for (var a = -3; a <= 3; a++) o += Ln("M" + (cx + a * 14) + " " + (by - 10) + "L" + (cx + a * 44) + " " + (by - 106), "#c9a26b", 2);
  for (var k = 0; k < 11; k++) o += P("M" + (cx - 160 + k * 32) + " " + (by - 108) + "v-12a6 6 0 0 1 12 0v12z", "#b8895a", 1.6);
  o += R(cx - 92, by - 14, 184, 14, "#e4bd86", 2.4);
  /* Raghadan flagpole */
  o += R(760, 20, 5, by - 20, "#d9dbe6", 1.8) + C(762.5, 18, 4, "#ffd23f", 1.4) + flagJO(766, 22, 86);
  /* King Abdullah I Mosque: blue dome and minaret */
  o += domeMosque(980, by, 140, "#2f63d0") + minaret(1076, by, 150, "#f4ecd8", "#2f63d0");
  o += cityCubes(1120, W - 10, by, 21, ["#fbf3e6", "#f3e6d2", "#ffffff"], 90);
  o += cityCubes(400, 470, by, 5, ["#fbf3e6", "#f3e6d2"], 60) + cityCubes(800, 900, by, 8, ["#fbf3e6", "#f3e6d2", "#ffffff"], 80);
  return o;
}
function ammanStreet(W) {
  var r = rng(77), o = streetBase(W);
  o += bld({ x: 14, w: 170, h: 158, c: "#f3e4c6", stone: 1, arch: 1, shut: "#2f8f5a", ww: 20, cols: 3, tanks: 1, vine: 1, shop: { t: "كْنافِة", c: "#d8262c", goods: GOODS.knafeh } }, r);
  o += bld({ x: 222, w: 152, h: 214, c: "#efe6d6", stone: 2, bal: 1, ac: 1, tanks: 2, dish: 1, solar: 1, shop: { t: "فَلافِل وْحُمُّص", c: "#1f8a4c", goods: GOODS.falafel } }, r);
  /* rainbow stairs alley */
  ["#e0312b", "#ff8a1f", "#ffd23f", "#19a35a", "#1fd1c1", "#2b6fd8", "#7b5cff", "#ff3d8b"].forEach(function (c, i) { o += R(392 + i * 8, SGY - 10 - i * 11, 80 - i * 8, 11, c, 2); });
  o += potPlant(470, SGY) + potPlant(384, SGY, "#2f6fd1") + catArt(430, SGY - 56, "#f0a04b");
  o += bld({ x: 486, w: 168, h: 150, c: "#e9dcc6", stone: 1, arch: 1, ww: 22, tanks: 1, roofPlants: 1, shop: { t: "قَهْوِة", c: "#7a4a2a", goods: GOODS.coffee } }, r);
  o += tableSet(690, SGY) + people([[674, SGY, { head: "shemagh", skin: 3, top: "#5a4a3a", item: "coffee" }, 0.9]]);
  o += kaakCart(760, SGY) + people([[800, SGY, { head: "hatta", skin: 2, top: "#2b4fa8", robe: 1 }]]);
  o += trafficLight(830, SGY);
  o += bld({ x: 846, w: 158, h: 176, c: "#f6eadb", stone: 2, bal: 1, ac: 1, tanks: 1, dish: 1, shop: { t: "حَلَوِيّات", c: "#2b4fa8", goods: GOODS.sweets } }, r) + bunting(846, 1004, 70);
  o += bld({ x: 1016, w: 128, h: 124, c: "#fdf0d8", stone: 1, ww: 26, cols: 2, roofPlants: 1, shop: { t: "عَصير", c: "#ff8a1f", goods: GOODS.juice } }, r);
  o += tree(1172, SGY, 1.05) + bench(1214, SGY) + people([[1206, SGY, { head: "hijab", hc: "#ff8fb0", skin: 1, top: "#7b5cff", item: "phone" }, 0.9]]) + bins(1240, SGY);
  o += bld({ x: 1306, w: 150, h: 196, c: "#eef0f5", bal: 1, ac: 1, tanks: 2, ant: 1, shop: { t: "صَيْدَلِيِّة", c: "#2f9a4a", goods: GOODS.pharmacy } }, r);
  o += fountain(1520, SGY) + pigeons(1480, SGY - 2);
  o += bld({ x: 1600, w: 150, h: 166, c: "#f3e4c6", stone: 1, arch: 1, shut: "#2b6fd8", cols: 3, ww: 20, tanks: 1, shop: { t: "مَكْتَبِة", c: "#7b5cff", goods: GOODS.books } }, r);
  o += bld({ x: 1766, w: 150, h: 236, c: "#efe3d0", stone: 2, bal: 1, ac: 1, tanks: 2, dish: 1, solar: 1, shop: { t: "مَخْبَز", c: "#c0603a", goods: GOODS.sweets } }, r);
  o += people([[600, SGY, { head: "hair", skin: 2, top: "#e0312b", bag: "back" }], [1110, SGY, { head: "long", hair: "#5a3825", skin: 1, top: "#19a35a", item: "bag" }]]);
  o += poles(W, [206, 486, 1290, 1590]);
  return o;
}

/* ================= IRBID ================= */
function ajlounCastle(cx, b) {
  var c = "#d8c098", o = P("M" + (cx - 70) + " " + b + "L" + (cx - 60) + " " + (b - 40) + "H" + (cx + 60) + "L" + (cx + 70) + " " + b + "Z", "#c9ad80", 2.4);
  o += R(cx - 56, b - 82, 112, 44, c, 2.6) + stoneLines(cx - 56, b - 82, 112, 44, shade(c, -0.1), 8);
  [[-62, 24, 70], [40, 24, 76], [-14, 28, 96]].forEach(function (t) { o += R(cx + t[0], b - t[2], t[1], t[2] - 38, c, 2.6) + stoneLines(cx + t[0], b - t[2], t[1], t[2] - 38, shade(c, -0.1), 8); for (var i = 0; i < 3; i++) o += R(cx + t[0] + 1 + i * (t[1] / 3), b - t[2] - 6, t[1] / 3 - 3, 6, c, 1.8); o += glass(cx + t[0] + t[1] / 2 - 3, b - t[2] + 14, 6, 12, { arch: 1, dark: 1, cross: false, sill: null }); });
  for (var j = 0; j < 9; j++) o += R(cx - 56 + j * 12.5, b - 88, 8, 6, c, 1.6);
  return o;
}
function irbidFar(W) {
  var w1 = [[18, 1, 0.3], [9, 3, 1.4]], hc = SZ.hill, o = ridge(W, 120, w1, shade(hc, 0.25), { gully: 3, snow: 10 });
  var r = rng(4);
  for (var x = 20; x < W; x += 22 + r() * 30) { var y = wv(x, 120, w1, W) + 20 + r() * 50; o += pine(x, y, 0.42 + r() * 0.2); }
  /* Ajloun Castle on its hill and the cable car climbing to it */
  var cx = 380, ct = wv(cx, 120, w1, W);
  o += ajlounCastle(cx, ct + 18);
  var w2 = [[10, 2, 2.2], [6, 5, 0.6]];
  o += ridge(W, 196, w2, hc, { gully: 9 });
  for (x = 10; x < W; x += 30 + r() * 30) o += pine(x, wv(x, 196, w2, W) + 26 + r() * 30, 0.5 + r() * 0.2);
  var p0 = [760, wv(760, 196, w2, W) + 10], p1 = [cx + 70, ct + 10], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + 26;
  var path = "M" + n1(p0[0]) + " " + n1(p0[1]) + "Q" + n1(mx) + " " + n1(my) + " " + n1(p1[0]) + " " + n1(p1[1]);
  o += Ln(path, K, 1.6) + Ln(path, K, 1.6, ' transform="translate(0 6)"');
  [0.3, 0.62].forEach(function (t) { var px = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * mx + t * t * p1[0], py = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * my + t * t * p1[1]; o += R(px - 3, py, 6, 60, "#9aa0b8", 2) + R(px - 10, py - 2, 20, 4, "#7f8499", 1.6); });
  o += R(p0[0] - 18, p0[1] - 4, 36, 26, "#eef0f5", 2.4) + P("M" + (p0[0] - 22) + " " + (p0[1] - 4) + "h44l-6 -8h-32z", "#e0312b", 2.2);
  [0, 3.5].forEach(function (d) { o += '<g>' + R(-9, 4, 18, 14, "#e0312b", 2, 3) + R(-6, 7, 12, 6, "#a6dcf7", 1.2) + Ln("M0 0v4", K, 1.6) + '<animateMotion dur="9s" begin="-' + d + 's" repeatCount="indefinite" path="' + path + '"/></g>'; });
  return o;
}
function stadium(cx, b) {
  var o = E(cx, b - 30, 120, 30, "#d6d8e5", 2.8) + E(cx, b - 34, 100, 20, "#2f9a4a", 2.4) + Ln("M" + cx + " " + (b - 54) + "v40", "#fff", 1.6) + E(cx, b - 34, 10, 5, "none", 0, ' stroke="#fff" stroke-width="1.4"');
  for (var i = -100; i <= 100; i += 12) o += Ln("M" + (cx + i) + " " + n1(b - 30 + Math.sqrt(Math.max(0, 1 - (i * i) / 14400)) * 30) + "v-8", "#9aa0b8", 1.4);
  [-130, 130].forEach(function (d) { o += R(cx + d - 2, b - 110, 4, 84, "#9aa0b8", 1.8) + R(cx + d - 12, b - 120, 24, 12, "#eef0f5", 2) + [0, 1, 2].map(function (k) { return C(cx + d - 7 + k * 7, b - 114, 2.4, "#fff6a8", 0, ' class="lampg"'); }).join(""); });
  return o + Tx(cx, b - 66, "مَدينِة الحَسَن", 12, "#fff");
}
function irbidSky(W) {
  var b = 236, o = cityCubes(10, 260, b, 13, ["#efe6d6", "#f6efe2", "#e6dcc8", "#ffffff"], 110);
  o += stadium(400, b);
  o += cityCubes(540, 760, b, 17, ["#efe6d6", "#f6efe2", "#e6dcc8"], 90) + minaret(780, b, 140, "#f4ecd8", "#2f9a7a");
  /* Aydoun: square blocks stacked up a hill */
  o += P("M840 " + b + "Q1000 120 1180 " + b + "Z", "#d9c8a8", 2.6);
  var r = rng(19);
  for (var row = 0; row < 5; row++) for (var x = 870 + row * 22; x < 1150 - row * 22; x += 26 + r() * 8) { var y = b - 16 - row * 18 - (row ? r() * 6 : 0), c = rpick(r, ["#f6efe2", "#efe6d6", "#ffffff", "#e9dcc4"]); o += R(x, y - 20, 22, 20, c, 1.8) + R(x + 4, y - 15, 4, 5, "#8fa6c8", 0) + R(x + 13, y - 15, 4, 5, r() < 0.3 ? "#ffd98a" : "#8fa6c8", 0) + (r() < 0.6 ? R(x + 3, y - 25, 6, 5, "#2d2f45", 1) : ""); }
  o += Tx(1010, 112, "إيدون", 12, "#fff") + cityCubes(1190, W - 10, b, 31, ["#efe6d6", "#f6efe2", "#e6dcc8", "#ffffff"], 100);
  return o;
}
function classroom(x, y, w, h) { return R(x, y, w, h, "#fff6d8", 2) + R(x + 4, y + 3, w * 0.45, h * 0.45, "#2f6b4a", 1.6) + Ln("M" + (x + 7) + " " + (y + 8) + "h" + n1(w * 0.3), "#fff", 1.2) + C(x + w * 0.7, y + h - 6, 3.4, "#f1c27d", 1.2) + C(x + w * 0.86, y + h - 6, 3.4, "#c98a5a", 1.2) + R(x + w * 0.6, y + h - 3, w * 0.36, 3, "#8a5a3b", 0); }
function irbidStreet(W) {
  var r = rng(91), o = streetBase(W, { walk: "#dcdfe9" }), b = SGY;
  /* Yarmouk University main gate */
  var gc = "#e9dcc0";
  o += R(20, b - 150, 34, 150, gc, 3) + stoneLines(20, b - 150, 34, 150, shade(gc, -0.08), 9) + R(214, b - 150, 34, 150, gc, 3) + stoneLines(214, b - 150, 34, 150, shade(gc, -0.08), 9);
  o += R(10, b - 186, 248, 40, "#f4ecd8", 3) + R(10, b - 150, 248, 6, "#c9ad80", 2) + Tx(134, b - 160, "جامِعَة اليَرْموك", 19, "#2f6b4a", ' stroke="#fff" stroke-width="3"');
  o += C(134, b - 196, 13, "#2f6b4a", 2.6) + C(134, b - 196, 7, "#ffd23f", 1.6) + flagJO(30, b - 232, 40) + Ln("M28 " + (b - 186) + "v-48", K, 2.4);
  for (var gx = 60; gx < 210; gx += 9) o += Ln("M" + gx + " " + b + "v-62", "#7f8499", 2);
  o += Ln("M56 " + (b - 62) + "H210M56 " + (b - 40) + "H210", "#7f8499", 3) + R(110, b - 60, 46, 60, "rgba(0,0,0,0)", 0);
  o += people([[110, b, { head: "hair", skin: 2, top: "#2b4fa8", bag: "back", bagC: "#ff3d8b", item: "books" }], [150, b, { head: "hijab", hc: "#1fd1c1", skin: 1, top: "#2b2d3a", item: "books" }]]);
  /* the library */
  var lx = 280, lw = 270, lc = "#ece2cf";
  o += R(lx, b - 196, lw, 196, lc, 3) + stoneLines(lx, b - 196, lw, 196, shade(lc, -0.07), 12) + R(lx + 70, b - 186, 130, 150, "#7cc2ec", 2.6);
  for (var gy = b - 180; gy < b - 40; gy += 22) o += Ln("M" + (lx + 72) + " " + gy + "H" + (lx + 198), "#f4f1ea", 2.4);
  for (var vx = lx + 96; vx < lx + 200; vx += 26) o += Ln("M" + vx + " " + (b - 186) + "V" + (b - 36), "#f4f1ea", 2.4);
  o += Ln("M" + (lx + 90) + " " + (b - 120) + "l40 -50M" + (lx + 140) + " " + (b - 70) + "l50 -60", "#fff", 3, ' opacity=".6"');
  [lx + 12, lx + 212].forEach(function (x0) { for (var f = 0; f < 4; f++) for (var c = 0; c < 2; c++) o += glass(x0 + c * 26, b - 182 + f * 36, 18, 22, { sill: "#fff", cur: r() < 0.2 ? "#ffd23f" : null }); });
  o += R(lx - 6, b - 204, lw + 12, 12, "#f4ecd8", 2.6) + signH(lx + 80, b - 34, 110, 22, "#2f6b4a", "المَكْتَبِة", 14) + R(lx + 60, b - 10, 150, 10, "#d6d8e5", 2);
  o += people([[lx + 40, b, { head: "cap", hc: "#ff8a1f", skin: 3, top: "#19a35a", bag: "back" }], [lx + 232, b, { head: "long", hair: "#2a1c16", skin: 1, top: "#ff3d8b", item: "books" }]]);
  o += tree(574, b, 0.95) + bench(612, b);
  /* faculties with classrooms */
  o += R(640, b - 176, 210, 176, "#f1e8d6", 3) + stoneLines(640, b - 176, 210, 176, "#e2d6bf", 11);
  for (var fl = 0; fl < 3; fl++) for (var cc = 0; cc < 3; cc++) o += classroom(652 + cc * 66, b - 160 + fl * 44, 52, 30);
  o += R(634, b - 184, 222, 10, "#f4ecd8", 2.6) + signH(660, b - 30, 170, 22, "#2b4fa8", "كُلِّيَّة الحِجّاوي", 13) + door(730, b - 8, 30, 8, "#8a5a3b");
  o += R(866, b - 132, 150, 132, "#efe6d4", 3) + stoneLines(866, b - 132, 150, 132, "#e0d4bc", 11);
  for (fl = 0; fl < 2; fl++) for (cc = 0; cc < 2; cc++) o += classroom(878 + cc * 68, b - 120 + fl * 44, 56, 30);
  o += R(860, b - 140, 162, 10, "#f4ecd8", 2.6) + signH(878, b - 32, 126, 22, "#7b5cff", "كُلِّيَّة الآداب", 13);
  /* the university mosque */
  o += domeMosque(1104, b, 130, "#2f9a7a", "#f4ecd8") + minaret(1190, b, 196, "#f4ecd8", "#2f9a7a") + pine(1036, b, 0.9);
  /* PHU: Prince Hussein Bin Abdullah building */
  var px = 1226, pw = 250;
  o += R(px, b - 186, pw, 186, "#eae4da", 3) + R(px + 10, b - 176, pw - 20, 120, "#6fb4e6", 2.6);
  for (var yy = b - 172; yy < b - 60; yy += 20) o += Ln("M" + (px + 12) + " " + yy + "H" + (px + pw - 12), "#dfe8f2", 2);
  for (var xx = px + 40; xx < px + pw - 10; xx += 34) o += Ln("M" + xx + " " + (b - 176) + "V" + (b - 56), "#dfe8f2", 2);
  o += Ln("M" + (px + 30) + " " + (b - 70) + "l60 -90M" + (px + 120) + " " + (b - 70) + "l50 -80", "#fff", 3, ' opacity=".55"');
  o += R(px + 70, b - 200, 110, 22, "#2b2d3a", 2.6, 4) + Tx(px + 125, b - 184, "PHU", 15, "#ffd23f") + signH(px + 20, b - 46, pw - 40, 20, "#c0392b", "مَبْنى الأَمير الحُسَيْن بِن عَبْدالله", 11);
  o += people([[px + 60, b, { head: "hair", skin: 4, top: "#2b2d3a", item: "phone" }], [px + 200, b, { head: "hijab", hc: "#ff8a1f", skin: 2, top: "#2b4fa8", bag: "back", bagC: "#7b5cff" }]]);
  /* gym */
  o += R(1500, b - 120, 170, 120, "#3a3d5c", 3) + signH(1514, b - 112, 142, 22, "#ff3d8b", "جيم", 16);
  [0, 1, 2].forEach(function (i) { var gx2 = 1512 + i * 52; o += R(gx2, b - 82, 44, 50, "#7cc2ec", 2.2) + R(gx2 + 6, b - 46, 30, 6, "#2d2f45", 1.4) + C(gx2 + 22, b - 64, 4.5, "#f1c27d", 1.4) + Ln("M" + (gx2 + 22) + " " + (b - 60) + "v8l-6 8M" + (gx2 + 22) + " " + (b - 52) + "l6 6", K, 2) + (i === 1 ? Ln("M" + (gx2 + 12) + " " + (b - 70) + "h20", K, 2.4) + R(gx2 + 8, b - 74, 4, 8, "#ff3d8b", 1) + R(gx2 + 32, b - 74, 4, 8, "#ff3d8b", 1) : ""); });
  o += door(1576, b - 26, 20, 26, "#ff3d8b");
  /* University Street */
  o += R(1694, b - 140, 4, 140, "#7f8499", 2) + R(1660, b - 160, 74, 22, "#2f6fd1", 2.4, 3) + Tx(1697, b - 144, "شارِع الجامْعَة", 10, "#fff");
  o += bld({ x: 1744, w: 150, h: 190, c: "#efe6d6", stone: 2, bal: 1, ac: 1, tanks: 2, dish: 1, shop: { t: "شاوَرْما", c: "#d8262c", goods: GOODS.shawarma } }, r);
  o += bld({ x: 1906, w: 140, h: 156, c: "#f6efe2", ac: 1, tanks: 1, shop: { t: "كوفي شوب", c: "#5a3825", goods: GOODS.coffee } }, r) + tableSet(2070, b) + people([[2056, b, { head: "hair", skin: 1, top: "#19a35a", item: "phone" }, 0.9]]);
  o += bld({ x: 2100, w: 136, h: 170, c: "#e9dcc4", stone: 1, ac: 1, tanks: 1, solar: 1, shop: { t: "مَكْتَبِة وْتَصْوير", c: "#7b5cff", goods: GOODS.books } }, r);
  o += bld({ x: 2248, w: 120, h: 142, c: "#f3e8d4", tanks: 1, shop: { t: "فَلافِل", c: "#1f8a4c", goods: GOODS.falafel } }, r);
  /* old town: black basalt houses */
  var bx = 2390, bc2 = "#4a4c5e";
  o += R(bx, b - 132, 220, 132, bc2, 3) + stoneLines(bx, b - 132, 220, 132, "#c9b48a", 11);
  for (var i2 = 0; i2 < 3; i2++) o += glass(bx + 24 + i2 * 64, b - 112, 28, 40, { arch: 1, frame: "#d9c8a0", cross: true, sill: "#d9c8a0", shut: i2 === 1 ? "#2f8f5a" : null });
  o += P("M" + (bx + 90) + " " + b + "v-46a20 20 0 0 1 40 0v46z", "#8a5a3b", 2.6) + Ln("M" + (bx + 110) + " " + (b - 66) + "v66", K, 1.6);
  for (var t = 0; t < 11; t++) o += R(bx + t * 20, b - 140, 14, 8, bc2, 2);
  o += R(bx + 150, b - 54, 56, 18, "#2f6fd1", 2, 3) + Tx(bx + 178, b - 41, "وَسَط البَلَد", 9, "#fff") + vine(bx + 8, b - 120, 100);
  /* Aydoun square building */
  o += bld({ x: 2624, w: 150, h: 220, c: "#f6efe2", bal: 1, ac: 1, tanks: 3, dish: 1, solar: 1, shop: { t: "مُوبايْلات", c: "#2b2d3a", goods: GOODS.phones } }, r);
  o += people([[1720, b, { head: "cap", hc: "#2b4fa8", skin: 2, top: "#ffd23f", bag: "back" }], [2380, b, { head: "shemagh", skin: 3, top: "#5a4a3a", robe: 1 }]]);
  o += poles(W, [266, 1490, 1736, 2384]);
  return o;
}

/* ================= JERASH ================= */
function corinth(x, top, b, w, c, broken) {
  c = c || "#f0d29a"; var o = "";
  if (broken) top += 30 + (x % 40);
  o += R(x - w / 2, top, w, b - top - 8, c, 2.4);
  for (var i = -1; i <= 1; i++) o += Ln("M" + n1(x + i * w / 4) + " " + (top + 6) + "V" + (b - 12), shade(c, -0.16), 1.4);
  o += R(x - w / 2 + 2, top + 2, 4, b - top - 12, shade(c, 0.3), 0, 0, ' opacity=".7"');
  if (!broken) o += P("M" + n1(x - w / 2 - 6) + " " + top + "q" + n1(w / 2 + 6) + " -6 " + n1(w + 12) + " 0l-4 -10h" + n1(-w - 4) + "z", c, 2.2) + blob([[x - w / 2 - 2, top - 6, 4], [x, top - 8, 4], [x + w / 2 + 2, top - 6, 4]], shade(c, -0.05), 1.6) + R(x - w / 2 - 7, top - 18, w + 14, 7, c, 2);
  else o += P("M" + n1(x - w / 2) + " " + top + "l5 -7 6 5 5 -8 " + n1(w - 16) + " 10z", c, 2);
  return o + R(x - w / 2 - 5, b - 10, w + 10, 10, shade(c, -0.08), 2.2);
}
function jerashFar(W) { var w1 = [[12, 2, 0.6], [7, 5, 1.6]], o = ridge(W, 140, w1, shade(SZ.hill, 0.2), { snow: 8 }), r = rng(3); for (var x = 20; x < W; x += 30 + r() * 30) o += tree(x, wv(x, 140, w1, W) + 30 + r() * 40, 0.35 + r() * 0.15, "olive"); var w2 = [[9, 1, 2.2], [5, 4, 0.8]]; o += ridge(W, 186, w2, SZ.hill, {}); for (x = 10; x < W; x += 34 + r() * 30) o += tree(x, wv(x, 186, w2, W) + 26 + r() * 30, 0.42 + r() * 0.15, "olive"); return o; }
function jerashSky(W) {
  var b = 238, o = "";
  /* Temple of Artemis on its rise */
  o += P("M40 " + b + "L70 150H330L360 " + b + "Z", "#e3c38a", 2.6) + R(70, 140, 260, 12, "#f0d29a", 2.4);
  [96, 132, 168, 204, 240, 276, 306].forEach(function (x, i) { o += corinth(x, 30 + (i % 3) * 4, 142, 16, "#f3d8a4", i === 5); });
  /* the Oval Plaza colonnade: a sweeping curve of columns */
  for (var i = 0; i < 18; i++) { var t = i / 17, x = 430 + t * 560, sc = 0.62 + Math.sin(t * Math.PI) * 0.38; o += corinth(x, b - 112 * sc, b - 10 * (1 - sc), 10 * sc + 5, i % 3 ? "#f0d29a" : "#f6dfb0", i === 11); }
  o += Ln("M424 " + (b - 82) + "Q710 " + (b - 128) + " 996 " + (b - 82), K, 2.2) + Ln("M424 " + (b - 76) + "Q710 " + (b - 122) + " 996 " + (b - 76), "#f6dfb0", 4);
  /* the South Theatre */
  var cx = 1200;
  for (var k = 7; k >= 0; k--) { var w = 120 + k * 24, y = b - 8 - k * 11; o += P("M" + (cx - w / 2) + " " + (y + 11) + "L" + (cx - w / 2 + 6) + " " + y + "H" + (cx + w / 2 - 6) + "L" + (cx + w / 2) + " " + (y + 11) + "Z", k % 2 ? "#ead0a0" : "#f4ddb2", 1.8); }
  for (var a = -3; a <= 3; a++) o += Ln("M" + (cx + a * 12) + " " + (b - 8) + "L" + (cx + a * 38) + " " + (b - 92), "#c9a26b", 2);
  return o + cityCubes(1380, W - 10, b, 7, ["#f3ead8", "#e9dcc4", "#fff"], 50);
}
function jerashStreet(W) {
  var b = SGY, o = R(-2, b, W + 4, 50, "#e6d2a6", 0) + Ln("M0 " + b + "H" + W, K, 3);
  for (var row = 0; row < 4; row++) for (var x = (row % 2) * 18; x < W - 10; x += 36) o += R(x + 2, b + 3 + row * 12, 32, 10, row % 2 ? "#dcc38f" : "#eedcb2", 1.4, 4);
  o += Ln("M0 " + (b + 22) + "H" + W + "M0 " + (b + 30) + "H" + W, "#c9a26b", 2, ' opacity=".7"');
  /* Hadrian's Arch */
  var c = "#f0cf92", ax = 60;
  o += R(ax, b - 170, 300, 170, c, 3) + stoneLines(ax, b - 170, 300, 170, shade(c, -0.1), 12);
  o += R(ax - 8, b - 182, 316, 14, "#f6dcaa", 2.6) + R(ax + 4, b - 196, 292, 16, c, 2.6) + R(ax + 20, b - 210, 260, 14, "#f6dcaa", 2.6);
  o += P("M" + (ax + 120) + " " + b + "V" + (b - 96) + "a30 30 0 0 1 60 0V" + b + "z", "#7a5238", 2.8) + P("M" + (ax + 36) + " " + b + "V" + (b - 66) + "a18 18 0 0 1 36 0V" + b + "z", "#7a5238", 2.6) + P("M" + (ax + 228) + " " + b + "V" + (b - 66) + "a18 18 0 0 1 36 0V" + b + "z", "#7a5238", 2.6);
  [ax + 20, ax + 96, ax + 204, ax + 280].forEach(function (x) { o += R(x - 7, b - 160, 14, 150, "#f6dcaa", 2) + blob([[x - 6, b - 162, 4], [x, b - 164, 4], [x + 6, b - 162, 4]], "#f6dcaa", 1.6); });
  o += blob([[ax + 150, b - 128, 10], [ax + 138, b - 124, 6], [ax + 162, b - 124, 6]], "#dfbf86", 2) + P("M" + (ax + 40) + " " + (b - 100) + "a14 14 0 0 1 28 0z", "#e0bd80", 2) + P("M" + (ax + 232) + " " + (b - 100) + "a14 14 0 0 1 28 0z", "#e0bd80", 2);
  /* the Cardo colonnade */
  for (var i = 0; i < 12; i++) o += corinth(420 + i * 64, 64 + (i % 2) * 8, b, 18, i % 2 ? "#f3d8a4" : "#f0cf92", i === 4 || i === 9);
  o += R(416, 44, 300, 10, "#f0cf92", 2.4) + R(860, 44, 200, 10, "#f0cf92", 2.4);
  o += tree(1220, b, 1, "olive") + tree(1320, b, 0.9, "olive");
  if (SZ.bloom) [1250, 1268, 1290, 1300].forEach(function (x, j) { o += Ln("M" + x + " " + b + "v-14", "#3f8a3a", 1.6) + C(x, b - 16 - j % 2 * 2, 4, "#e0312b", 1.4) + C(x, b - 16 - j % 2 * 2, 1.3, K, 0); });
  /* souvenir stall and the reenactment */
  o += R(1380, b - 56, 100, 56, "#c08a5a", 2.6) + P("M1372 " + (b - 56) + "h116l-10 -18h-96z", "#e0312b", 2.4) + [0, 1, 2, 3].map(function (k) { return R(1392 + k * 20, b - 50, 14, 18, ["#2f6fd1", "#ffd23f", "#e0312b", "#19a35a"][k], 1.6, 2); }).join("") + signH(1392, b - 26, 76, 16, "#2f6b4a", "تِذْكارات", 10);
  o += people([[1520, b, { head: "helmet", skin: 2, top: "#c0392b" }], [1556, b, { head: "helmet", skin: 3, top: "#c0392b" }], [1600, b, { head: "shemagh", skin: 2, top: "#2f6b4a" }]]);
  o += R(1603, b - 40, 14, 10, "#2f6b4a", 1.6, 3) + Ln("M1608 " + (b - 40) + "l6 -14M1612 " + (b - 40) + "l8 -12M1616 " + (b - 38) + "l10 -8", K, 1.8);
  return o;
}

/* ================= DEAD SEA ================= */
function floater(x, y, c) { return '<g class="wbob">' + E(x, y, 26, 5, "rgba(255,255,255,.5)", 0) + Ln("M" + (x - 20) + " " + (y - 3) + "q20 -8 38 -2", K, 10) + Ln("M" + (x - 20) + " " + (y - 3) + "q20 -8 38 -2", c || "#e0312b", 7) + C(x - 25, y - 8, 7, "#f1c27d", 2) + P("M" + (x - 31) + " " + (y - 10) + "q6 -9 12 -2", "#2a1c16", 1.6) + Ln("M" + (x + 16) + " " + (y - 5) + "l9 -9", "#f1c27d", 5) + R(x - 16, y - 26, 18, 14, "#fff", 2) + Ln("M" + (x - 13) + " " + (y - 21) + "h12M" + (x - 13) + " " + (y - 17) + "h9", "#9aa0b8", 1.2) + '</g>'; }
function deadFar(W) { var w1 = [[14, 1, 1.4], [8, 3, 0.4], [4, 7, 2]]; return ridge(W, 138, w1, "#c9a8d8", { hi: "#e8d6f0", gully: 5 }) + ridge(W, 168, [[8, 2, 0.2], [5, 5, 1.1]], "#b796c8", { hi: "#d8c2e6" }); }
function deadSky(W) {
  var o = R(-2, 176, W + 4, 80, "#7fdbe0", 0) + Ln("M0 176H" + W, K, 2.6), r = rng(21);
  for (var i = 0; i < 40; i++) o += Ln("M" + n1(10 + r() * (W - 30)) + " " + n1(184 + r() * 50) + "h" + n1(8 + r() * 14), "#eafcff", 2, ' opacity=".8"');
  [[160, 200, "#e0312b"], [520, 214, "#2b4fa8"], [900, 196, "#19a35a"], [1240, 218, "#ff8a1f"]].forEach(function (p) { o += floater(p[0], p[1], p[2]); });
  [[340, 1], [720, 0.8], [1080, 1.1]].forEach(function (p) { var x = p[0], s = p[1]; o += P("M" + n1(x - 30 * s) + " 228q4 -30 " + n1(30 * s) + " -34q" + n1(26 * s) + " 4 " + n1(30 * s) + " 34z", "#f7f3ea", 2.4) + P("M" + n1(x - 12 * s) + " 198q12 -18 " + n1(24 * s) + " 0z", "#fff", 2) + Ln("M" + n1(x - 14 * s) + " 214l6 -6 6 4 6 -8", "#d6d0c4", 1.6); });
  return o;
}
function deadStreet(W) {
  var b = SGY, o = R(-2, b, W + 4, 50, "#f2ede3", 0) + Ln("M0 " + b + "H" + W, K, 3), r = rng(4);
  for (var i = 0; i < 60; i++) { var x = 8 + r() * (W - 20), y = b + 6 + r() * 36, s = 3 + r() * 5; o += P("M" + n1(x) + " " + n1(y) + "l" + n1(s) + " " + n1(-s) + "l" + n1(s) + " " + n1(s) + "l" + n1(-s) + " " + n1(s * 0.6) + "z", "#fff", 1.2); }
  [[120, "#e0312b"], [520, "#ffd23f"], [980, "#1fd1c1"], [1380, "#7b5cff"]].forEach(function (u) { var x = u[0]; o += Ln("M" + x + " " + b + "V" + (b - 78), K, 3.4) + P("M" + (x - 48) + " " + (b - 74) + "Q" + x + " " + (b - 116) + " " + (x + 48) + " " + (b - 74) + "Z", "#e2b86a", 2.6); for (var k = -42; k <= 42; k += 8) o += Ln("M" + (x + k) + " " + (b - 74) + "l-2 9", "#c9934a", 2); o += R(x - 34, b - 16, 68, 9, u[1], 2.2, 3) + R(x - 30, b - 22, 60, 7, "#fff", 1.8, 3); });
  o += palm(300, b, 150, 10) + palm(780, b, 170, -12) + palm(1200, b, 150, 12);
  o += R(620, b - 120, 40, 120, "#eef0f5", 2.6) + R(612, b - 136, 56, 20, "#e0312b", 2.4) + Tx(640, b - 121, "SOS", 10, "#fff") + Ln("M620 " + (b - 60) + "h40M620 " + (b - 90) + "h40", K, 2) + people([[640, b - 136, { head: "cap", hc: "#e0312b", skin: 3, top: "#e0312b" }, 0.8]]);
  /* mud pots and a mud-covered visitor */
  o += P("M860 " + b + "v-30q0 -10 10 -10h24q10 0 10 10v30z", "#7a4a2a", 2.6) + E(882, b - 40, 18, 5, "#5a3420", 2) + people([[920, b, { head: "bald", skin: 4, top: "#5a3420", bottom: "#5a3420" }]]);
  /* ibex on a rocky outcrop */
  o += P("M1500 " + b + "q8 -96 70 -104q60 8 70 104z", "#d4a483", 3) + Ln("M1520 " + (b - 40) + "q30 -40 60 -52", "#e8c2a4", 5) + '<g transform="translate(1546 ' + (b - 150) + ') scale(.9)">' + petArt("ibex") + '</g>';
  o += people([[400, b, { head: "hijab", hc: "#1fd1c1", skin: 2, top: "#f4f1ea", robe: 1 }], [1060, b, { head: "hair", skin: 1, top: "#ff8a1f", item: "phone" }]]);
  return o;
}

/* ================= AQABA ================= */
function aqabaFar(W) { var w1 = [[20, 2, 0.5], [12, 5, 1.3], [6, 11, 0.2]]; return ridge(W, 138, w1, "#e79a8a", { hi: "#f6c0b2", gully: 7 }); }
function ship(x, y) { return P("M" + (x - 60) + " " + y + "h120l-12 18h-96z", "#2b4fa8", 2.6) + [0, 1, 2, 3].map(function (i) { return R(x - 44 + i * 22, y - 18, 20, 18, ["#e0312b", "#ffd23f", "#19a35a", "#ff8a1f"][i], 2, 1); }).join("") + R(x + 40, y - 34, 18, 34, "#f4f1ea", 2) + R(x + 44, y - 30, 10, 6, "#7cc2ec", 1.2); }
function aqabaSky(W) {
  var o = R(-2, 170, W + 4, 90, "#1fb5c9", 0) + Ln("M0 170H" + W, K, 2.6), r = rng(8);
  for (var i = 0; i < 40; i++) o += Ln("M" + n1(10 + r() * (W - 30)) + " " + n1(178 + r() * 60) + "h" + n1(10 + r() * 12), "#c6f6fb", 2, ' opacity=".8"');
  /* port cranes and a container ship */
  [80, 150].forEach(function (x) { o += Ln("M" + x + " 170V60M" + (x + 20) + " 170V60M" + x + " 60h80M" + x + " 100l20 -40", K, 4) + Ln("M" + x + " 170V60M" + (x + 20) + " 170V60M" + x + " 60h80", "#ff8a1f", 2.2); });
  o += ship(300, 184);
  /* Aqaba's giant flag and the Mamluk fort */
  o += R(560, 10, 5, 170, "#d9dbe6", 1.8) + flagJO(565, 14, 96);
  var fx = 760, fc = "#dcc49a";
  o += R(fx, 120, 160, 70, fc, 2.6) + stoneLines(fx, 120, 160, 70, shade(fc, -0.1), 9) + R(fx - 10, 100, 40, 90, fc, 2.6) + R(fx + 130, 100, 40, 90, fc, 2.6) + P("M" + (fx + 60) + " 190v-34a20 20 0 0 1 40 0v34z", "#6a4128", 2.4);
  for (var k = 0; k < 4; k++) o += R(fx - 10 + k * 10, 94, 7, 7, fc, 1.6) + R(fx + 130 + k * 10, 94, 7, 7, fc, 1.6);
  o += palm(1000, 176, 110, 10) + palm(1080, 176, 130, -8) + cityCubes(1120, W - 20, 176, 11, ["#f6efe2", "#fff", "#f0e4cc"], 70);
  return o;
}
function coral(x, y, c, s) { var d = "M" + x + " " + y + "c" + n1(-8 * s) + " " + n1(-8 * s) + " " + n1(-10 * s) + " " + n1(-20 * s) + " " + n1(-4 * s) + " " + n1(-22 * s) + "M" + x + " " + y + "c" + n1(2 * s) + " " + n1(-12 * s) + " " + n1(8 * s) + " " + n1(-16 * s) + " " + n1(6 * s) + " " + n1(-26 * s) + "M" + x + " " + y + "c" + n1(10 * s) + " " + n1(-4 * s) + " " + n1(14 * s) + " " + n1(-12 * s) + " " + n1(16 * s) + " " + n1(-18 * s); return Ln(d, K, 9 * s) + Ln(d, c, 5.5 * s); }
function aqabaStreet(W) {
  var b = SGY, o = R(-2, b, W + 4, 9, "#c08a5a", 0) + Ln("M0 " + b + "H" + W + "M0 " + (b + 9) + "H" + W, K, 2.4);
  for (var x = 0; x < W; x += 20) o += Ln("M" + x + " " + b + "v9", "#8a5a3b", 1.6);
  o += R(-2, b + 9, W + 4, 44, "#1597b4", 0);
  var r = rng(13), cs = ["#ff7a8a", "#ffb347", "#c77dff", "#ff5fa2", "#ffd23f", "#5fd0c0"];
  for (var i = 0; i < Math.floor(W / 52); i++) o += coral(20 + i * 52 + r() * 12, 306, cs[i % cs.length], 0.6 + r() * 0.35);
  for (i = 0; i < 18; i++) o += C(10 + r() * (W - 20), b + 14 + r() * 24, 1.6 + r() * 1.5, "rgba(255,255,255,.7)", 0);
  o += palm(80, b, 150, 14) + palm(520, b, 130, -10) + palm(1060, b, 160, 12);
  o += bld({ x: 160, w: 170, h: 150, c: "#f6efe2", ww: 26, ac: 1, roofPlants: 1, shop: { t: "مَطْعَم سَمَك", c: "#2b6fd8", goods: GOODS.fish } }, r);
  [[380, "#ff3d8b"], [640, "#ff8a1f"], [1180, "#7b5cff"]].forEach(function (u) { var x2 = u[0]; o += Ln("M" + x2 + " " + b + "V" + (b - 70), K, 3.4) + P("M" + (x2 - 44) + " " + (b - 66) + "Q" + x2 + " " + (b - 106) + " " + (x2 + 44) + " " + (b - 66) + "Z", u[1], 2.6) + P("M" + (x2 - 15) + " " + (b - 66) + "Q" + x2 + " " + (b - 104) + " " + (x2 + 15) + " " + (b - 66) + "Z", "#fff", 2); });
  o += bld({ x: 720, w: 140, h: 120, c: "#e9f4f2", ww: 26, cols: 2, shop: { t: "عَصير", c: "#ff8a1f", goods: GOODS.juice } }, r);
  o += R(900, b - 60, 110, 60, "#1fb5c9", 2.6, 4) + signH(906, b - 56, 98, 18, "#ffd23f", "قارِب زُجاجي", 11, K) + R(916, b - 30, 78, 22, "#a6dcf7", 2) + Ln("M920 " + (b - 26) + "l20 18M950 " + (b - 26) + "l20 18", "#fff", 2, ' opacity=".7"');
  o += people([[440, b, { head: "cap", hc: "#ffd23f", skin: 3, top: "#1fd1c1" }], [600, b, { head: "hijab", hc: "#ff3d8b", skin: 1, top: "#f4f1ea", item: "bag" }], [1120, b, { head: "hair", skin: 4, top: "#ff8a1f", bottom: "#2b4fa8" }]]);
  o += bins(1260, b);
  return o;
}

/* ================= WADI RUM ================= */
function jebel(x0, w, top, c, r) {
  var n = 3 + Math.floor(r() * 3), bw = w / n, d = "M" + x0 + " 320L" + n1(x0 + bw * 0.12) + " " + n1(top + 70), pts = [], i;
  for (i = 0; i <= n; i++) pts.push([x0 + bw * 0.12 + i * (w - bw * 0.24) / n, top + 26 + r() * 30 + (i === 0 || i === n ? 40 : 0)]);
  for (i = 1; i < pts.length; i++) { var cx = (pts[i - 1][0] + pts[i][0]) / 2, cy = Math.min(pts[i - 1][1], pts[i][1]) - 34 - r() * 22; d += "L" + n1(pts[i - 1][0]) + " " + n1(pts[i - 1][1]) + "Q" + n1(cx) + " " + n1(cy) + " " + n1(pts[i][0]) + " " + n1(pts[i][1]); }
  d += "L" + n1(x0 + w) + " 320Z";
  var sh = shade(c, -0.18), hi = shade(c, 0.28), o = P(d, c, 3);
  for (var x = x0 + bw * 0.35; x < x0 + w - bw * 0.3; x += 10 + r() * 8) { var y = top + 64 + r() * 40, L = 40 + r() * 120; o += Ln("M" + n1(x) + " " + n1(y) + "q" + n1(-3 + r() * 6) + " " + n1(L / 2) + " 0 " + n1(L), r() < 0.3 ? hi : sh, 2 + r() * 1.8, ' opacity=".85"'); }
  o += Ln("M" + n1(x0 + w - bw * 0.25) + " " + (top + 90) + "q-6 80 0 200", sh, 12, ' opacity=".45"') + Ln("M" + n1(x0 + bw * 0.3) + " " + (top + 70) + "q4 60 -2 160", hi, 6, ' opacity=".5"');
  return o;
}
function rumFar(W) { var r = rng(31); return ridge(W, 168, [[12, 2, 0.3], [6, 5, 1.1]], "#f3c4a6", { hi: "#fbe0cc" }) + jebel(20, 300, 40, "#e8946f", r) + jebel(380, 220, 74, "#eea283", r) + jebel(640, 300, 30, "#e8946f", r) + jebel(980, 200, 60, "#eea283", r); }
function bedTent(x, b, w) {
  var o = P("M" + x + " " + b + "V" + (b - 42) + "L" + (x + w * 0.2) + " " + (b - 58) + "L" + (x + w * 0.4) + " " + (b - 46) + "L" + (x + w * 0.6) + " " + (b - 60) + "L" + (x + w * 0.8) + " " + (b - 46) + "L" + (x + w) + " " + (b - 56) + "V" + b + "z", "#2b2220", 2.8);
  for (var k = 0; k < Math.floor(w / 15); k++) o += P("M" + (x + 6 + k * 15) + " " + (b - 38) + "l7 -8 7 8z", k % 2 ? "#e0312b" : "#f4f1ea", 1.2);
  o += R(x + 8, b - 30, w - 16, 30, "#3a2c28", 2) + R(x + w * 0.35, b - 28, w * 0.3, 28, "#c0392b", 1.8);
  for (k = 0; k < 4; k++) o += Ln("M" + n1(x + w * 0.38 + k * w * 0.07) + " " + (b - 24) + "v18", "#ffd23f", 1.4);
  return o;
}
function rumSky(W) {
  var b = 240, o = "";
  o += P("M60 " + b + "C60 140 100 90 180 86C270 82 320 140 324 " + b + "H262C258 196 240 170 196 170C154 170 130 196 126 " + b + "Z", "#e07a52", 3) + Ln("M80 220C82 160 110 112 170 102", "#f2a07a", 5, ' opacity=".8"');
  /* Seven Pillars: a cliff with vertical columns */
  o += P("M420 " + b + "V110q60 -30 200 -6V" + b + "z", "#e8865a", 3);
  for (var x = 434; x < 610; x += 24) o += R(x, 120, 14, b - 128, "#f09a6e", 2, 7) + Ln("M" + (x + 4) + " 128v100", "#ffb48a", 2);
  o += P("M760 " + b + "c-4 -30 -16 -40 -12 -60c-34 -6 -44 -32 -22 -50c22 -16 80 -16 100 0c22 18 12 44 -22 50c4 20 -8 30 -12 60z", "#e8865a", 2.8);
  o += bedTent(900, b, 170) + '<g class="wsmoke">' + C(880, 210, 7, "rgba(255,255,255,.7)", 0) + C(886, 192, 9, "rgba(255,255,255,.5)", 0) + '</g>' + P("M872 " + b + "l8 -14 8 14z", "#ff8a1f", 1.8);
  [1150, 1220, 1290].forEach(function (x2) { o += P("M" + (x2 - 26) + " " + b + "a26 26 0 0 1 52 0z", "#f4f1ea", 2.6) + Ln("M" + (x2 - 16) + " " + (b - 18) + "q8 -8 18 -8", "#fff", 2.4) + R(x2 - 6, b - 16, 12, 16, "#ffcf7a", 1.8); });
  return o;
}
function rumStreet(W) {
  var b = SGY, w1 = [[6, 2, 1.1], [4, 3, 0.4]], o = ridge(W, b - 4, w1, "#f08a52", { hi: "#ffb27a" }), r = rng(17);
  o += R(-2, b + 6, W + 4, 50, "#e8703a", 0);
  for (var i = 0; i < 40; i++) { var x = r() * (W - 20), y = b + 12 + r() * 34; o += Ln("M" + n1(x) + " " + n1(y) + "q10 -4 20 0", "#c95a2a", 2); }
  /* acacia trees */
  [200, 900, 1500].forEach(function (x2) { o += Ln("M" + x2 + " " + b + "q-2 -30 -14 -50M" + x2 + " " + (b - 20) + "q8 -20 20 -34", K, 6) + Ln("M" + x2 + " " + b + "q-2 -30 -14 -50M" + x2 + " " + (b - 20) + "q8 -20 20 -34", "#8a5a3b", 3) + blob([[x2 - 30, b - 54, 12], [x2 - 8, b - 60, 16], [x2 + 18, b - 58, 14], [x2 + 34, b - 54, 10]], SZ.snow ? "#9aa88a" : "#7f9a3a"); });
  for (i = 0; i < 8; i++) o += bush(60 + i * 200 + r() * 40, b + 2, 0.7, "#8f9a4c");
  /* visitor centre and a Bedouin majlis */
  o += R(320, b - 120, 220, 120, "#e8b88a", 3) + stoneLines(320, b - 120, 220, 120, "#d9a070", 12) + signH(350, b - 112, 160, 22, "#8a3a1a", "مَرْكَز الزُّوّار", 13);
  for (i = 0; i < 4; i++) o += glass(340 + i * 50, b - 76, 28, 40, { arch: 1, frame: "#f4e0c4", cross: false, sill: null });
  o += bedTent(620, b, 210) + R(650, b - 10, 150, 10, "#c0392b", 2) + Ln("M656 " + (b - 5) + "h138", "#ffd23f", 2);
  o += P("M700 " + (b - 16) + "v-12q0 -8 7 -8t7 8v12z", "#e3b43c", 2) + P("M742 " + (b - 16) + "v-10q0 -6 6 -6t6 6v10z", "#7f8499", 2);
  o += people([[680, b - 6, { head: "bedouin", skin: 3, top: "#f4f1ea", robe: 1, item: "coffee" }], [780, b - 6, { head: "hatta", skin: 2, top: "#5a4a3a", robe: 1 }]]);
  /* zarb: Bedouin barbecue cooked under the sand */
  o += E(1080, b + 2, 40, 8, "#c95a2a", 2.4) + E(1080, b - 2, 30, 6, "#8a3a1a", 2) + '<g class="wsmoke">' + C(1072, b - 20, 6, "rgba(255,255,255,.6)", 0) + C(1086, b - 34, 8, "rgba(255,255,255,.45)", 0) + '</g>' + signH(1040, b - 64, 80, 18, "#5a3825", "زَرْب", 12);
  o += '<g transform="translate(1260 ' + (b - 56) + ') scale(1.1)">' + petArt("camel") + '</g>' + '<g transform="translate(1340 ' + (b - 50) + ')">' + petArt("camel") + '</g>';
  return o;
}

/* ================= WADI RUM BY NIGHT ================= */
function nightify(s) { return s.replace(/stroke="#262844"/g, 'stroke="#120f28"'); }
function starsFar(W) { var r = rng(41); return nightify(jebel(10, 320, 60, "#3a2a5e", r) + jebel(400, 220, 90, "#40306a", r) + jebel(700, 300, 50, "#3a2a5e", r) + jebel(1040, 140, 80, "#40306a", r)); }
function starsSky(W) {
  var b = 240, o = bedTent(80, b, 180).replace(/#2b2220/, "#1c1530");
  o += '<g class="wfire">' + P("M300 " + (b - 2) + "q8 -30 10 -40q8 14 10 40z", "#ffd23f", 0) + P("M305 " + (b - 2) + "q4 -16 5 -24q6 10 4 24z", "#fff3c4", 0) + '</g>' + E(310, b, 50, 8, "rgba(255,190,90,.35)", 0);
  [480, 560, 640, 720].forEach(function (x) { o += P("M" + (x - 28) + " " + b + "a28 28 0 0 1 56 0z", "#ffe7a8", 2.6) + Ln("M" + (x - 18) + " " + (b - 18) + "q8 -8 18 -8", "#fff", 2.4) + R(x - 6, b - 16, 12, 16, "#ffb84a", 1.8); });
  var d = "M440 186"; for (var i = 1; i <= 14; i++) d += " Q" + (440 + i * 22 - 11) + " " + (196 + (i % 2) * 4) + " " + (440 + i * 22) + " 186";
  o += Ln(d, "#120f28", 1.4);
  for (i = 0; i < 14; i++) o += C(451 + i * 22, 193, 2.8, i % 3 ? "#ffd98a" : "#ff9ad5", 0, ' class="wtw" style="animation-delay:' + (i * 0.3) + 's"');
  return nightify(o);
}
function starsStreet(W) {
  var b = SGY, o = ridge(W, b + 2, [[5, 2, 0.7], [3, 3, 2.2]], "#2b2350", { hi: "#7d6fc8" }) + R(-2, b + 10, W + 4, 50, "#221c40", 0);
  o += Ln("M620 " + (b - 30) + "l-14 30M620 " + (b - 30) + "l14 30M620 " + (b - 30) + "v30", "#c9c3e8", 2.6) + P("M596 " + (b - 46) + "l46 -18 5 9 -46 18z", "#4a3f80", 2.4) + C(646, b - 60, 6, "#9fd8ff", 1.6);
  o += people([[660, b, { head: "beanie", skin: 2, top: "#7b5cff" }]]);
  o += '<g transform="translate(200 ' + (b - 50) + ')">' + petArt("fox") + '</g>';
  o += Ln("M900 " + (b - 4) + "h80", "#5e52a0", 3) + E(940, b - 6, 34, 5, "#3a2f6a", 2);
  return nightify(o);
}

/* ================= PETRA ================= */
function petraFar(W) { var wv1 = [[18, 1, 0.9], [9, 3, 2.4], [5, 6, 0.4]], o = ridge(W, 110, wv1, "#e9a08a", { hi: "#f7c3b0" }); ["#d9826e", "#f0b29a", "#c97a72", "#e9a08a", "#d9826e", "#c06a64"].forEach(function (c, i) { var b2 = 130 + i * 22, q = "M0 320"; for (var x = 0; x <= W; x += 10) q += " L" + x + " " + n1(wv(x, b2, wv1, W) + Math.sin(x / 37 + i) * 4); o += P(q + " L" + W + " 320Z", c, 0); }); return o; }
function tholos(cx, y, w, h, c) { var o = R(cx - w / 2, y, w, h, c, 2.2); for (var i = 0; i < 4; i++) o += R(cx - w / 2 + 4 + i * (w - 12) / 3, y + 3, 4, h - 6, "rgba(38,40,68,.15)", 0); return o + P("M" + (cx - w / 2 - 3) + " " + y + "Q" + cx + " " + (y - h * 0.6) + " " + (cx + w / 2 + 3) + " " + y + "Z", c, 2.2) + R(cx - 4, y - h * 0.5 - 12, 8, 10, c, 1.8) + E(cx, y - h * 0.5 - 15, 6, 5, c, 1.8); }
function treasury(cx, b, sc) {
  var c = "#f2a48c", s = "#d9826e", o = "";
  o += R(cx - 100, 30, 200, b - 30, s, 2.6);
  o += tholos(cx, 70, 48, 46, c);
  o += R(cx - 94, 82, 42, 34, c, 2.2) + R(cx + 52, 82, 42, 34, c, 2.2) + P("M" + (cx - 94) + " 82h42v-16z", c, 2.2) + P("M" + (cx + 94) + " 82h-42v-16z", c, 2.2);
  [-88, -66, 60, 82].forEach(function (d) { o += R(cx + d, 88, 6, 26, "rgba(38,40,68,.18)", 0); });
  o += R(cx - 100, 116, 200, 10, c, 2.2) + P("M" + (cx - 54) + " 140L" + cx + " 118L" + (cx + 54) + " 140Z", c, 2.2) + R(cx - 100, 140, 200, 14, c, 2.2);
  for (var k = 0; k < 13; k++) o += C(cx - 90 + k * 15, 147, 2.2, s, 0);
  [-88, -62, -32, 20, 50, 76].forEach(function (d) { o += R(cx + d, 162, 12, b - 170, c, 2) + R(cx + d - 3, 154, 18, 8, c, 1.8) + Ln("M" + (cx + d + 4) + " 166v" + (b - 180), "rgba(38,40,68,.15)", 1.4); });
  o += P("M" + (cx - 13) + " " + (b - 8) + "V186h26V" + (b - 8) + "z", "#4a1e22", 2.4) + R(cx - 104, b - 8, 208, 8, c, 2.2);
  return o;
}
function petraSky(W) {
  var o = "", b = 240;
  /* the Monastery high up */
  var cx = 300, c = "#ecb38c";
  o += P("M" + (cx - 150) + " " + b + "V90Q" + (cx - 130) + " 40 " + (cx - 60) + " 44Q" + cx + " 26 " + (cx + 80) + " 40Q" + (cx + 150) + " 44 " + (cx + 150) + " 100V" + b + "Z", "#dd9a74", 3);
  o += R(cx - 96, 66, 192, b - 66, c, 2.6) + tholos(cx, 96, 52, 42, c) + P("M" + (cx - 96) + " 104h52v-16zM" + (cx + 96) + " 104h-52v-16z", c, 2.2) + R(cx - 96, 136, 192, 10, c, 2.2);
  [-84, -54, 44, 74].forEach(function (d) { o += R(cx + d, 152, 10, b - 154, "rgba(38,40,68,.16)", 0); });
  o += P("M" + (cx - 15) + " " + b + "V176h30V" + b + "z", "#4a1e22", 2.4);
  /* Royal Tombs with crow-step tops */
  [640, 820, 1000].forEach(function (x, i) { o += R(x, b - 120 + i * 10, 140, 120 - i * 10, ["#e7a088", "#d98c78", "#e9ab92"][i], 2.6); for (var s2 = 0; s2 < 4; s2++) o += P("M" + (x + 12 + s2 * 32) + " " + (b - 120 + i * 10) + "v-8h6v-6h6v6h6v8z", "#d98c78", 1.6); o += P("M" + (x + 56) + " " + b + "v-50h28v50z", "#4a1e22", 2.2) + R(x + 20, b - 100 + i * 10, 6, 70, "rgba(38,40,68,.16)", 0) + R(x + 114, b - 100 + i * 10, 6, 70, "rgba(38,40,68,.16)", 0); });
  return o;
}
function petraStreet(W) {
  var b = SGY, o = R(-2, b, W + 4, 50, "#efc0a6", 0) + Ln("M0 " + b + "H" + W, K, 3), r = rng(12);
  for (var i = 0; i < 50; i++) o += E(r() * (W - 10) + 5, b + 8 + r() * 36, 2 + r() * 4, 1.5 + r() * 2, "#d99a82", 1.2);
  /* the Siq opens onto the Treasury */
  o += P("M0 " + b + "V40Q30 10 50 60L80 " + b + "Z", "#c46a5e", 3) + P("M560 " + b + "V30Q536 8 520 70L500 " + b + "Z", "#c46a5e", 3) + Ln("M14 100q14 6 30 2M10 170q16 6 36 0", "#e8957f", 3) + Ln("M548 110q-14 6 -30 2M552 180q-16 6 -36 0", "#e8957f", 3);
  o += P("M80 " + b + "V20H500V" + b + "Z", "#e58f78", 3) + treasury(290, b);
  o += people([[150, b, { head: "bedouin", skin: 4, top: "#2b2d3a", robe: 1 }], [420, b, { head: "cap", hc: "#ffd23f", skin: 1, top: "#2b4fa8", item: "phone" }]]);
  /* sand bottles stall */
  o += R(640, b - 56, 120, 56, "#c08a5a", 2.6) + P("M630 " + (b - 56) + "h140l-10 -18h-120z", "#e0312b", 2.4);
  [["#e0312b", "#ffd23f", "#1fd1c1"], ["#2b4fa8", "#ff8a1f", "#fff6ea"], ["#7b5cff", "#ff3d8b", "#ffd23f"], ["#19a35a", "#f4f1ea", "#e0312b"], ["#ff8a1f", "#7b5cff", "#fff"]].forEach(function (bt, k) { var x = 654 + k * 20, y = b - 56; o += R(x, y - 30, 12, 30, "#f4f1ea", 1.8, 3) + R(x + 1.5, y - 10, 9, 8, bt[0], 0) + R(x + 1.5, y - 18, 9, 8, bt[1], 0) + R(x + 1.5, y - 26, 9, 8, bt[2], 0) + R(x + 3, y - 36, 6, 6, "#8a5a3b", 1.4); });
  o += signH(652, b - 30, 96, 18, "#5a3825", "قَناني رَمِل", 11);
  o += '<g transform="translate(880 ' + (b - 50) + ')">' + petArt("camel") + '</g>' + '<g transform="translate(980 ' + (b - 50) + ') scale(.9)">' + petArt("horse").replace(/#a0673d/g, "#8a8f9a") + '</g>';
  o += P("M1100 " + b + "V60Q1140 20 1200 50Q1260 20 1300 70V" + b + "Z", "#d98c78", 3) + P("M1170 " + b + "v-60h60v60z", "#4a1e22", 2.4) + P("M1150 " + (b - 60) + "h100l-10 -14h-80z", "#e7a088", 2.2) + Ln("M1120 110q20 10 40 0M1250 120q20 10 40 0", "#f2b39a", 4);
  return o;
}
function petraNightStreet(W) {
  var o = petraStreet(W);
  for (var row = 0; row < 3; row++) for (var x = 90 + row * 14; x < 520; x += 26) { var y = SGY + 10 + row * 10; o += R(x - 5, y - 10, 10, 11, "#ffe2a8", 1.4) + E(x, y - 7, 3, 3.5, "#ffb84a", 0, ' class="wcand" style="animation-delay:' + ((x * 7 + row * 13) % 17) / 10 + 's"'); }
  return o;
}

/* pets used as scenery (no shadow ellipse) */
function petArt(id) { return petSVG(id).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""); }
