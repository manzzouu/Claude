/* PLACESZ: new street segments with real landmarks, and where their moving people stand.
   Names come from the places themselves: Yarmouk University's faculties, library and heritage museum, Irbid's clock
   roundabout and old souq, Amman's Grand Husseini Mosque and Souq al-Sukkar, Jerash's South Theatre pipers and chariot
   races, Petra's royal tombs and Petra by Night, Wadi Rum's dome camps, Bedouin tents and zarb. */
"use strict";

/* ---------- shared pieces ---------- */
function xzPlaque(x, b, w, t, c) { return R(x - w / 2 + 6, b - 26, 4, 26, "#6a5a4a", 1.4) + R(x + w / 2 - 10, b - 26, 4, 26, "#6a5a4a", 1.4) + signH(x - w / 2, b - 46, w, 20, c || "#5a3825", t, 11); }
function xzCliff(x, w, top, c, b) { b = b || SGY; var r = rng(x), d = "M" + x + " " + b + "V" + (top + 34) + "Q" + n1(x + w * 0.18) + " " + (top - 6) + " " + n1(x + w * 0.42) + " " + (top + 10) + "Q" + n1(x + w * 0.7) + " " + (top - 16) + " " + (x + w) + " " + (top + 26) + "V" + b + "Z", o = P(d, c, 3); for (var k = 0; k < w / 40; k++) { var yy = top + 40 + r() * (b - top - 60); o += Ln("M" + n1(x + 8 + r() * (w - 30)) + " " + n1(yy) + "q14 4 30 0", shade(c, r() < 0.5 ? 0.14 : -0.12), 3, ' opacity=".8"'); } return o; }
function xzSeats(cx, b, rx, ry, rows, c) { var o = P("M" + (cx - rx) + " " + b + "A" + rx + " " + ry + " 0 0 1 " + (cx + rx) + " " + b + "Z", shade(c, -0.12), 2.6); for (var k = 0; k < rows; k++) { var t = 1 - k / rows, a = rx * t, e = ry * t; o += Ln("M" + n1(cx - a) + " " + b + "A" + n1(a) + " " + n1(e) + " 0 0 1 " + n1(cx + a) + " " + b, k % 2 ? shade(c, 0.2) : c, 3.2); } for (k = -3; k <= 3; k++) { var an = k * 0.4; o += Ln("M" + n1(cx + Math.sin(an) * rx * 0.25) + " " + n1(b - Math.cos(an) * ry * 0.25) + "L" + n1(cx + Math.sin(an) * rx) + " " + n1(b - Math.cos(an) * ry), shade(c, -0.25), 1.6); } return o; }
function xzMats(x0, x1, b) { var o = ""; for (var x = x0; x < x1; x += 44) o += R(x, b - 4, 38, 5, x % 88 ? "#c0392b" : "#2b2d6a", 1.4, 1) + Ln("M" + (x + 4) + " " + (b - 2) + "h30", "#ffd23f", 0.8, ' stroke-dasharray="3 3"'); return o; }
function xzCushions(x0, x1, b) { var o = ""; for (var x = x0; x < x1; x += 30) o += R(x, b - 12, 28, 12, x % 60 ? "#c0392b" : "#8a2a3a", 1.8, 3) + Ln("M" + (x + 4) + " " + (b - 6) + "h20", "#ffd23f", 1, ' stroke-dasharray="2 3"'); return o; }
function xzFlagpole(x, b, h) { return R(x - 2, b - h, 4, h, "#c9ccd8", 1.4) + C(x, b - h - 2, 3, "#ffd23f", 1.2) + R(x - 8, b - 6, 16, 6, "#9aa0b8", 1.6); }

/* ================= PETRA: Bab as-Siq to the city centre ================= */
function petraY(W) {
  var b = SGY, o = petraGround(W), r = rng(91);
  /* the Obelisk Tomb above the Bab as-Siq Triclinium */
  o += xzCliff(20, 300, 20, "#d98c78");
  [72, 112, 196, 236].forEach(function (x) { o += P("M" + (x - 8) + " 110L" + x + " 40L" + (x + 8) + " 110Z", "#e9a08a", 2) + Ln("M" + (x + 3) + " 104L" + x + " 50", "#f7c3b0", 1.4); });
  o += R(138, 58, 34, 52, "#a85a4e", 2.2) + fg(155, 106, { robe: 1, top: "#c97a62", head: "bare", skin: 3, s: 1.1 }) + R(44, 110, 252, 9, "#e9a08a", 2);
  o += R(52, 128, 236, b - 128, "#e7a088", 2.6) + P("M52 128l24 -14h28v14zM288 128l-24 -14h-28v14z", "#e9a08a", 2);
  [62, 96, 130, 200, 234, 268].forEach(function (x) { o += R(x, 140, 10, b - 142, "#f0b29a", 1.6); });
  o += P("M158 " + b + "v-70h24v70z", "#4a1e22", 2.2) + xzPlaque(170, b + 30, 132, "قَبِر المِسَلّات");
  /* the Djinn blocks */
  o += R(336, b - 74, 50, 74, "#e3a58a", 2.4) + P("M336 " + (b - 74) + "v-8h10v-6h30v6h10v8z", "#e3a58a", 2) + R(398, b - 58, 44, 58, "#d9957c", 2.4) + R(452, b - 86, 40, 86, "#e8ad94", 2.4) + Ln("M460 " + (b - 80) + "v76M484 " + (b - 80) + "v76", "#c97a62", 2);
  o += xzPlaque(414, b + 30, 100, "كُتَل الجِنّ");
  /* the theatre cut into the mountain */
  o += xzCliff(510, 470, 30, "#d47f6c") + xzSeats(745, b - 20, 190, 160, 13, "#e8a08a") + R(560, b - 40, 370, 40, "#e9a08a", 2.4);
  for (var x = 572; x < 925; x += 28) o += R(x, b - 52, 9, 52, "#f0b29a", 1.6);
  [560, 880].forEach(function (x2) { o += tombFacade(x2, 120, 60, 70, "#e0907a"); });
  o += xzPlaque(745, b + 30, 100, "المَسْرَح");
  /* the Royal Tombs: Urn, Silk, Corinthian and Palace */
  o += xzCliff(990, 1000, 6, "#d9826e");
  var ux = 1010;
  o += R(ux + 14, 36, 172, 132, "#e7a088", 2.6) + P("M" + (ux + 10) + " 40L" + (ux + 100) + " 6L" + (ux + 190) + " 40Z", "#e9a08a", 2.2) + P("M" + (ux + 92) + " 6q-2 -10 8 -12q10 2 8 12z", "#e7a088", 1.6);
  [ux + 26, ux + 66, ux + 126, ux + 166].forEach(function (x2) { o += R(x2, 48, 10, 118, "#f0b29a", 1.6); });
  o += P("M" + (ux + 88) + " 166v-56h24v56z", "#4a1e22", 2) + R(ux, 168, 200, 8, "#e9a08a", 2);
  for (var k = 0; k < 3; k++) o += P("M" + (ux + 22 + k * 58) + " " + (b - 2) + "v-46a20 20 0 0 1 40 0v46z", "#a85a4e", 2.2) + P("M" + (ux + 28 + k * 58) + " " + (b - 2) + "v-36a14 14 0 0 1 28 0v36z", "#5a2a2a", 1.4);
  o += xzPlaque(ux + 100, b + 30, 110, "قَبِر الجَرَّة");
  var sx = 1240, cs = ["#e86a5a", "#f2c27a", "#f4e8d8", "#c95a8a", "#f29a6a", "#e86a5a", "#f4e8d8", "#f2c27a"];
  o += R(sx, 80, 140, b - 80, "#e86a5a", 2.6);
  for (k = 0; k < 16; k++) { var y0 = 84 + k * 10.4; o += P("M" + (sx + 2) + " " + n1(y0) + "Q" + (sx + 50) + " " + n1(y0 - 7 + (k % 3) * 4) + " " + (sx + 90) + " " + n1(y0 + 2) + "T" + (sx + 138) + " " + n1(y0) + "V" + n1(y0 + 11) + "H" + (sx + 2) + "Z", cs[k % cs.length], 0); }
  o += R(sx, 80, 140, b - 80, "none", 2.6) + P("M" + (sx + 58) + " " + b + "v-60h24v60z", "#4a1e22", 2.2);
  for (k = 0; k < 4; k++) o += P("M" + (sx + 10 + k * 33) + " 80v-8h6v-6h6v6h6v8z", "#f2c27a", 1.6);
  o += xzPlaque(sx + 70, b + 30, 110, "قَبِر الحَرير");
  var cx = 1500;
  o += R(cx - 96, 120, 192, b - 120, "#e09a82", 2.6) + tholos(cx, 76, 46, 40, "#e7a890") + P("M" + (cx - 96) + " 90h50v-14zM" + (cx + 96) + " 90h-50v-14z", "#e7a890", 2) + R(cx - 96, 90, 192, 30, "#e7a890", 2.2);
  for (k = 0; k < 8; k++) o += R(cx - 88 + k * 24, 128, 8, b - 132, "#f0b29a", 1.4);
  o += P("M" + (cx - 12) + " " + b + "v-56h24v56zM" + (cx - 66) + " " + b + "v-40h18v40zM" + (cx + 48) + " " + b + "v-40h18v40z", "#4a1e22", 2);
  o += xzPlaque(cx, b + 30, 130, "القَبِر الكورِنْثي");
  var px = 1620;
  o += R(px, 30, 350, b - 30, "#e28f7a", 2.6);
  for (k = 0; k < 4; k++) { var dx = px + 30 + k * 82; o += P("M" + dx + " " + b + "v-70h40v70z", "#4a1e22", 2.2) + (k % 2 ? P("M" + (dx - 6) + " " + (b - 70) + "a26 14 0 0 1 52 0z", "#f0a890", 1.8) : P("M" + (dx - 6) + " " + (b - 70) + "l26 -16 26 16z", "#f0a890", 1.8)); }
  o += R(px, 140, 350, 10, "#f0a890", 2);
  for (k = 0; k < 18; k++) o += R(px + 8 + k * 19, 92, 7, 46, "#f4b8a2", 1.2);
  o += R(px, 84, 350, 8, "#f0a890", 1.8);
  for (k = 0; k < 6; k++) o += R(px + 230 + (k % 3) * 38, 34 + Math.floor(k / 3) * 22, 36, 20, "#d9826e", 1.6, 1);
  o += xzPlaque(px + 175, b + 30, 110, "قَبِر القَصِر");
  /* along the colonnaded street to Qasr al-Bint */
  for (x = 2000; x < 2060; x += 22) o += corinth(x, 120, b, 12, "#eec7a6", x % 3);
  var qx = 2080;
  o += R(qx - 20, b - 30, 330, 30, "#e6bc98", 2.4) + Ln("M" + (qx - 20) + " " + (b - 20) + "h330M" + (qx - 20) + " " + (b - 10) + "h330", "#c99a76", 1.6);
  o += R(qx + 10, b - 214, 270, 184, "#e9b08a", 2.8) + stoneLines(qx + 10, b - 214, 270, 184, "#d59a74", 11);
  o += R(qx + 70, b - 180, 150, 150, "#4a1e22", 2.4);
  [qx + 74, qx + 112, qx + 170, qx + 208].forEach(function (x2) { o += R(x2, b - 176, 12, 146, "#f2c9a6", 1.6) + R(x2 - 3, b - 182, 18, 7, "#f2c9a6", 1.4); });
  o += R(qx, b - 222, 290, 12, "#f2c9a6", 2.2);
  for (k = 0; k < 9; k++) o += C(qx + 22 + k * 31, b - 216, 3, "#d59a74", 0.8);
  o += R(qx + 120, b - 30, 50, 30, "#d9a07c", 2) + xzPlaque(qx + 145, b + 30, 100, "قَصِر البِنت");
  /* the Temple of the Winged Lions */
  o += R(2400, b - 20, 210, 20, "#e6bc98", 2.2);
  [2420, 2462, 2504, 2546, 2588].forEach(function (x2, i) { o += corinth(x2, b - 60 - (i % 3) * 30, b - 20, 14, "#eec7a6", 1); });
  o += P("M2470 " + (b - 22) + "l10 -16 16 2 6 -10 8 8 -4 16z", "#d59a74", 1.6) + xzPlaque(2505, b + 30, 170, "مَعْبَد الأُسود المُجَنَّحَة");
  /* the Byzantine Church under its shelter, mosaics on the floor */
  o += R(2660, b - 10, 300, 10, "#e6d2a6", 2);
  for (x = 2666; x < 2954; x += 8) for (var y = b - 9; y < b - 1; y += 4) o += R(x, y, 7, 3, rpick(r, ["#c0392b", "#f4e8d8", "#2b4fa8", "#e3b43c", "#4a7a3a"]), 0);
  o += Ln("M2670 " + (b - 10) + "V" + (b - 150) + "M2950 " + (b - 10) + "V" + (b - 150) + "M2810 " + (b - 10) + "V" + (b - 168), "#9aa0b8", 3) + P("M2650 " + (b - 146) + "L2810 " + (b - 186) + "L2970 " + (b - 146) + "Z", "rgba(245,245,240,.92)", 2.4);
  o += xzPlaque(2810, b + 30, 170, "الكَنيسِة البيزَنْطِيِّة");
  /* visitors */
  o += people([[520, b, { head: "cap", hc: "#f4f1ea", skin: 1, top: "#ff8a1f", item: "phone" }, 0.9], [1220, b, { head: "cap", hc: "#2b6fd8", skin: 2, top: "#7b5cff", bag: "back", bagC: "#19a35a" }, 0.9], [1985, b, { head: "bedouin", skin: 4, top: "#2b2d3a", robe: 1 }, 0.95], [2380, b, { head: "hair", skin: 0, top: "#1fd1c1", item: "phone" }, 0.9]]);
  o += '<g transform="translate(940 ' + (b - 46) + ') scale(.9)">' + petArt("horse").replace(/#a0673d/g, "#8a8f9a") + '</g>' + '<g transform="translate(2620 ' + (b - 50) + ')">' + petArt("camel") + '</g>';
  return o;
}
var PETRA_Y_AN = [[310, 262, "sandart"], [600, 262, "tea"], [1960, 262, "caller:shemagh:#fff:4:#2b2d3a"], [2240, 262, "pigeons"]];
function petraNightY(W) { var o = petraY(W); for (var row = 0; row < 2; row++) o += xsCandleRow(20 + row * 13, W - 20, SGY + 4 + row * 12); return o; }

/* the High Place of Sacrifice, high on the mountain */
function petraSkyY(W) {
  var b = 240, o = P("M0 " + b + "Q120 160 240 120Q330 70 420 84Q520 100 620 170Q700 210 " + W + " " + b + "Z", "#dd9a74", 3);
  o += R(300, 70, 12, 28, "#ecb38c", 2) + P("M300 70l6 -26 6 26z", "#ecb38c", 2) + R(380, 74, 12, 26, "#ecb38c", 2) + P("M380 74l6 -24 6 24z", "#ecb38c", 2);
  o += R(330, 76, 40, 10, "#e7a088", 2) + Ln("M200 140l20 -8 18 -6 18 -8 20 -10 22 -12", "#f7c3b0", 2.4, ' stroke-dasharray="4 3"');
  return o + Tx(340, 66, "المَذْبَح", 10, "#fff");
}

/* ================= WADI RUM: dome camp, Bedouin tents, zarb, campfire and jeeps ================= */
function xzDome(x, b, r, lit) {
  var o = R(x - r - 10, b - 6, 2 * r + 20, 8, "#8a6a4a", 2) + P("M" + (x - r) + " " + (b - 6) + "A" + r + " " + r + " 0 0 1 " + (x + r) + " " + (b - 6) + "Z", lit ? "rgba(255,214,140,.85)" : "rgba(214,236,250,.78)", 2.6);
  for (var k = 1; k < 5; k++) { var a = k * Math.PI / 5; o += Ln("M" + x + " " + (b - 6 - r) + "Q" + n1(x - Math.cos(a) * r * 1.1) + " " + n1(b - 6 - r * 0.6) + " " + n1(x - Math.cos(a) * r) + " " + (b - 6), "#fff", 1.4, ' opacity=".85"'); }
  for (k = 1; k < 3; k++) { var yy = b - 6 - r * k / 3, hw = Math.sqrt(r * r - (r * k / 3) * (r * k / 3)); o += Ln("M" + n1(x - hw) + " " + n1(yy) + "H" + n1(x + hw), "#fff", 1.2, ' opacity=".8"'); }
  o += R(x - r * 0.5, b - 22, r, 12, "#f4f1ea", 1.6, 2) + R(x - r * 0.5, b - 26, 14, 6, "#c0392b", 1, 2) + R(x + r * 0.2, b - 30, 4, 20, "#3a2a22", 1) + C(x + r * 0.2 + 2, b - 32, 3, lit ? "#fff2b0" : "#ffe9a8", 0.8);
  return o + P("M" + (x + r * 0.55) + " " + (b - 6) + "v-" + n1(r * 0.55) + "h12v" + n1(r * 0.55) + "z", lit ? "#ffcf7a" : "#9ab8cc", 1.6);
}
function rumY(W, night) {
  var b = SGY, o = night ? starsGround(W) : rumGround(W), r = rng(73);
  /* the dome camp (the "Martian" bubble domes) */
  o += xzPlaque(120, b - 8, 150, "قِبَب المِرّيخ", "#2b4fa8");
  [[230, 62], [400, 56], [560, 64], [730, 54]].forEach(function (d) { o += xzDome(d[0], b, d[1], night); });
  for (var x = 180; x < 820; x += 40) o += R(x, b - 6, 4, 8, "#5a4a3a", 1) + C(x + 2, b - 8, 2, night ? "#ffe9a8" : "#d9dbe6", 0.8);
  o += R(820, b - 40, 56, 30, "#2b4fa8", 1.8, 2) + Ln("M824 " + (b - 34) + "h48M824 " + (b - 26) + "h48M824 " + (b - 18) + "h48", "#8fd0ff", 1) + Ln("M848 " + (b - 10) + "v10", K, 2);
  /* the Bedouin tent camp: goat-hair tents, a majlis of cushions and a low table */
  o += xzPlaque(940, b - 8, 150, "مُخَيَّم بَدَوي");
  o += bedTent(990, b, 240) + bedTent(1250, b, 210) + xzCushions(1000, 1220, b + 16) + R(1080, b + 4, 50, 8, "#8a5a3b", 1.6, 1);
  for (var k = 0; k < 4; k++) o += R(1086 + k * 11, b - 2, 5, 6, "rgba(255,240,220,.9)", 1, 1);
  o += '<g transform="translate(1470 ' + (b - 34) + ') scale(.85)">' + petArt("camel") + '</g>';
  /* the zarb pit and the fire circle */
  o += xzCushions(1700, 1820, b + 18) + xzCushions(1960, 2260, b + 22) + Ln("M1930 " + (b + 8) + "q150 18 330 0", "#c95a2a", 2, ' stroke-dasharray="6 6"');
  o += people([[1880, b + 4, { head: "cap", hc: "#f4f1ea", skin: 0, top: "#ff8a1f", item: "phone" }, 0.85], [1915, b + 4, { head: "hair", skin: 2, top: "#7b5cff" }, 0.85], [2290, b + 6, { head: "cap", hc: "#2b6fd8", skin: 1, top: "#19a35a" }, 0.85]]);
  /* the jeep stand and a sign for the desert tour */
  o += xsCar(2420, b + 6, { kind: "pickup", c: "#e9e1cf", riders: 1 }) + xzPlaque(2620, b - 8, 120, "جولِة جيب");
  o += xsCactus(2720, b) + acacia(2820, b) + R(2900, b - 70, 70, 70, night ? "#3a2f5a" : "#e8865a", 2.6) + P("M2900 " + (b - 70) + "q35 -30 70 0", night ? "#3a2f5a" : "#e8865a", 2.6);
  return night ? nightify(o) : o;
}
var RUM_Y_AN = [[1730, 262, "zarb"], [2050, 254, "fire"], [2095, 260, "dabke"], [1990, 268, "tea"], [2240, 272, "rababa"], [100, 296, "jeep", { mv: "drive", d: 2600, mt: 26 }], [2380, 292, "jeep:#e0a060", { mv: "drive", d: 700, mt: 9, dl: 4 }], [1520, 256, "pigeons"]];
var STARS_Y_AN = [[1730, 262, "zarb", { lit: 1 }], [2050, 254, "fire", { lit: 1 }], [2095, 260, "dabke"], [1990, 268, "tea"], [2240, 272, "rababa"], [1060, 216, "lantern", { lit: 1 }], [1290, 214, "lantern", { lit: 1 }], [300, 296, "jeep", { mv: "drive", d: 2000, mt: 22 }]];
var STARS_Y_GL = [[160, 256, 150, 110, "rgba(255,200,120,.7)", "pulse"], [330, 252, 140, 100, "rgba(255,200,120,.7)", "pulse"], [490, 258, 150, 110, "rgba(255,200,120,.7)", "pulse"], [670, 250, 130, 100, "rgba(255,200,120,.7)", "pulse"], [1960, 290, 260, 150, "rgba(255,150,60,.75)", "flick"], [1690, 280, 140, 110, "rgba(255,170,90,.5)", "flick"], [1040, 250, 60, 60, "rgba(255,210,130,.8)", "flick"], [1270, 250, 60, 60, "rgba(255,210,130,.8)", "flick"]];

/* ================= IRBID: the Yarmouk logo roundabout, the campus, the clock roundabout and the souq ================= */
function irbidY(W) {
  var b = SGY, r = rng(401), o = "";
  /* the roundabout with the university's emblem sculpture: three tall pointed wings */
  o += R(90, b - 12, 480, 14, "#58a447", 2.4);
  for (var x = 92; x < 568; x += 16) o += R(x, b + 2, 16, 6, (x / 16) % 2 < 1 ? "#14121a" : "#f4f1ea", 0);
  o += Ln("M90 " + (b + 8) + "h480", K, 2);
  for (x = 110; x < 560; x += 22) o += bush(x, b - 10, 0.45, x % 44 ? "#4a9a3a" : "#6ab04a") + C(x + 8, b - 14, 2.4, x % 3 ? "#e0312b" : "#ffd23f", 0.8);
  o += palm(140, b - 10, 150, -12) + palm(520, b - 10, 160, 14) + palm(190, b - 10, 120, 8);
  o += E(330, b - 18, 64, 10, "#c9c2b0", 2.4) + R(276, b - 46, 108, 30, "#d9d2c0", 2.4, 3) + C(330, b - 31, 11, "#1f7a4a", 2) + C(330, b - 31, 6.5, "#f4f1ea", 1.4) + C(330, b - 31, 2.6, "#1f7a4a", 0);
  o += P("M312 " + (b - 46) + "Q290 " + (b - 120) + " 246 " + (b - 186) + "Q300 " + (b - 140) + " 326 " + (b - 46) + "Z", "#f4f1ea", 2.6) + P("M348 " + (b - 46) + "Q370 " + (b - 120) + " 414 " + (b - 186) + "Q360 " + (b - 140) + " 334 " + (b - 46) + "Z", "#e9e4d6", 2.6);
  o += P("M318 " + (b - 46) + "Q312 " + (b - 160) + " 330 " + (b - 252) + "Q348 " + (b - 160) + " 342 " + (b - 46) + "Z", "#fbfaf4", 2.8) + Ln("M330 " + (b - 240) + "Q334 " + (b - 150) + " 338 " + (b - 50), "#d9d4c4", 2.4);
  o += xzPlaque(470, b + 34, 150, "جامْعَة اليَرْموك ١٩٧٦", "#1f7a4a");
  o += xsCar(600, b + 34, { kind: "taxi", c: "#ffd23f", taxi: 1 }) + xsCar(20, b + 40, { c: "#2b6fd8" });
  /* the campus, in Jordanian limestone */
  var lx = 700;
  o += R(lx, b - 190, 300, 190, "#efe3c8", 3) + stoneLines(lx, b - 190, 300, 190, "#e0d2b2", 10) + R(lx - 6, b - 198, 312, 10, "#f6efe0", 2.4);
  for (var f = 0; f < 3; f++) for (var c2 = 0; c2 < 7; c2++) if (!(c2 === 3 && f < 3)) o += glass(lx + 14 + c2 * 40, b - 180 + f * 44, 26, 30, { frame: "#cbb98f", sill: "#cbb98f" });
  o += R(lx + 118, b - 176, 64, 150, "#8fc6e0", 2.4) + Ln("M" + (lx + 150) + " " + (b - 176) + "v150M" + (lx + 118) + " " + (b - 120) + "h64M" + (lx + 118) + " " + (b - 70) + "h64", "#5a8aa8", 1.6);
  o += R(lx + 90, b - 26, 120, 8, "#d9d2c0", 2) + R(lx + 80, b - 18, 140, 8, "#d9d2c0", 2) + R(lx + 70, b - 10, 160, 10, "#d9d2c0", 2);
  o += signH(lx + 40, b - 226, 220, 24, "#1f7a4a", "مَكْتَبِة الحُسَيْن بِن طَلال", 13) + xzFlagpole(lx + 330, b, 210);
  o += pine(lx + 360, b, 0.9) + tree(lx + 395, b, 0.8, "olive") + bench(lx + 430, b);
  var ix = 1150;
  o += bld({ x: ix, w: 220, h: 170, c: "#f0e6d0", stone: 1, ww: 30, wh: 26, sill: "#cbb98f", door: false }, r) + door(ix + 96, b - 34, 28, 34, "#2b4fa8") + signH(ix + 10, b - 206, 200, 22, "#2b4fa8", "كُلِّيِّة تِكْنولوجيا المَعْلومات", 11);
  o += bld({ x: 1390, w: 180, h: 150, c: "#efe3c8", stone: 1, ww: 26, wh: 24, door: false }, r) + door(1466, b - 34, 28, 34, "#19a35a") + signH(1410, b - 184, 140, 22, "#19a35a", "كُلِّيِّة العُلوم", 12);
  o += pine(1590, b, 0.8) + tree(1625, b, 0.85, "olive");
  /* the Museum of Jordanian Heritage, with its arches */
  var mx = 1660;
  o += R(mx, b - 120, 250, 120, "#e6d6b6", 2.8) + stoneLines(mx, b - 120, 250, 120, "#d2c09a", 10) + R(mx - 6, b - 128, 262, 10, "#f2e8d0", 2.2);
  for (k = 0; k < 5; k++) o += P("M" + (mx + 16 + k * 46) + " " + b + "v-62a17 17 0 0 1 34 0v62z", k === 2 ? "#5a3825" : "#7a6a5a", 2) + (k === 2 ? "" : P("M" + (mx + 20 + k * 46) + " " + (b - 10) + "h26v-10h-26z", "#c08a5a", 1.4));
  o += signH(mx + 20, b - 160, 210, 24, "#8a5a3b", "مَتْحَف التُّراث الأُرْدُني", 12) + R(mx + 60, b - 112, 130, 16, "#f6efe0", 1.6, 2) + Tx(mx + 125, b - 100, "كُلِّيِّة الآثار وِالأَنْثروبولوجْيا", 7.5, "#5a3825");
  for (var k = 0; k < 3; k++) o += R(mx + 270 + k * 22, b - 24 - k * 6, 18, 24 + k * 6, "#d9c8a0", 1.8, 2) + Ln("M" + (mx + 273 + k * 22) + " " + (b - 18 - k * 6) + "h12", "#a0673d", 1.2);
  o += bld({ x: 2010, w: 170, h: 140, c: "#f4ecd8", stone: 2, ww: 24, door: false }, r) + door(2082, b - 34, 26, 34, "#c0392b") + signH(2020, b - 174, 150, 22, "#c0392b", "كُلِّيِّة الفُنون الجَميلِة", 11);
  o += R(2196, b - 40, 26, 40, "#8a5a3b", 1.6) + R(2192, b - 74, 34, 34, "#fff", 1.8) + P("M2198 " + (b - 50) + "q8 -16 14 -4q6 -12 10 4z", "#1fd1c1", 1.2) + C(2204, b - 64, 4, "#ffd23f", 1);
  /* Yarmouk FM 105.7 */
  o += R(2250, b - 40, 60, 40, "#e9e4d8", 2) + signH(2236, b - 66, 88, 18, "#7b5cff", "يَرْموك ١٠٥.٧", 10);
  for (k = 0; k < 7; k++) o += P("M" + (2278 - (6 - k) * 2) + " " + (b - 40 - k * 24) + "l" + ((6 - k) * 2) + " -24l" + ((6 - k) * 2) + " 24z", "none", 1.4);
  o += Ln("M2266 " + (b - 40) + "L2280 " + (b - 210) + "L2294 " + (b - 40), K, 2) + C(2280, b - 212, 3, "#e0312b", 1);
  o += tree(2340, b, 0.9, "olive") + R(2370, b - 60, 60, 60, "#ffd23f", 2, 3) + signH(2366, b - 80, 68, 18, "#e0312b", "كافِتيريا", 9);
  /* the clock roundabout in the old town */
  o += xsSign(2470, b, "وَسَط البَلَد", "#2b4fa8", 90);
  o += R(2520, b - 12, 300, 14, "#58a447", 2.4);
  for (x = 2522; x < 2818; x += 16) o += R(x, b + 2, 16, 6, (x / 16) % 2 < 1 ? "#14121a" : "#f4f1ea", 0);
  for (x = 2534; x < 2810; x += 20) o += bush(x, b - 10, 0.4, "#4a9a3a") + C(x + 6, b - 14, 2.2, x % 3 ? "#ff5fa2" : "#ffd23f", 0.8);
  var tx = 2670;
  o += R(tx - 34, b - 30, 68, 20, "#d9cbb0", 2.4) + R(tx - 22, b - 176, 44, 150, "#efe3c8", 2.6) + stoneLines(tx - 22, b - 176, 44, 150, "#d9cbb0", 9);
  o += R(tx - 26, b - 190, 52, 16, "#e6d6b6", 2.4) + P("M" + (tx - 26) + " " + (b - 190) + "L" + tx + " " + (b - 226) + "L" + (tx + 26) + " " + (b - 190) + "Z", "#c9a26b", 2.4) + C(tx, b - 230, 3, "#ffd23f", 1.2);
  o += R(tx - 16, b - 172, 32, 32, "#c9b48a", 1.8, 2) + xzPlaque(tx + 110, b + 34, 120, "دَوّار السّاعَة");
  /* the souq: stalls, sweets, spices and fruit under old stone houses */
  var sx2 = 2860;
  o += bld({ x: sx2, w: 170, h: 200, c: "#e9dcc4", stone: 2, arch: 1, bal: 1, shop: { t: "حَلَوِيّات", c: "#d8262c", goods: GOODS.sweets } }, r);
  o += bld({ x: sx2 + 180, w: 150, h: 176, c: "#efe6d6", stone: 1, arch: 1, ac: 1, shop: { t: "بَهارات", c: "#b8582f", goods: GOODS.spices } }, r);
  o += bld({ x: sx2 + 340, w: 160, h: 214, c: "#e6dcc8", stone: 2, arch: 1, tanks: 2, shop: { t: "مَلابِس", c: "#7b5cff", goods: GOODS.clothes } }, r);
  o += bld({ x: sx2 + 510, w: 150, h: 186, c: "#f3e8d4", stone: 1, arch: 1, shop: { t: "قَهْوِة", c: "#5a3825", goods: GOODS.coffee } }, r);
  o += bunting(sx2, sx2 + 660, b - 150) + R(sx2 + 230, b - 168, 200, 22, "#2f6b4a", 2.4, 3) + Tx(sx2 + 330, b - 152, "سوق إرْبِد", 12, "#fff");
  o += xsStall(sx2 + 720, b, "خُضْرَة وْفَواكِه", "#19a35a") + xsCrates(sx2 + 690, b + 26, ["#ff8a1f", "#e0312b", "#7fd04a"]) + xsWatermelon(sx2 + 790, b + 24);
  return streetBase(W, { walk: "#dcdfe9" }) + '<g transform="translate(240 0)">' + o + '</g>' + poles(W, [266, 2690, W - 416]);
}
var IRBID_Y_AN = [[1032, 72, "flagjo", { s: 0.9 }], [2657.5, 106.5, "clock"], [2480, 266, "pigeons"], [2900, 262, "knafeh"], [3080, 262, "caller:hair:#2a1a14:3:#b8582f"], [3260, 262, "caller:hijab:#7b5cff:1:#f4ecd8:l"], [3390, 266, "coffee", { mv: "stroll", d: 160, mt: 14 }], [3540, 262, "fruit"], [3120, 290, "kaak", { mv: "stroll", d: 280, mt: 18 }], [2380, 262, "juice"], [1910, 262, "cat:#3a3a3a"], [860, 262, "pigeons"]];
/* University Street in the first Irbid tile: the shops already there come alive */
var IRBID_BASE_AN = [[1800, 266, "shawarma"], [2300, 266, "falafel"], [1960, 262, "caller:cap:#5a3825:2:#fff"], [1500, 290, "kaak", { mv: "stroll", d: 200, mt: 14 }], [2420, 266, "corn"]];

/* ================= AMMAN: the Grand Husseini Mosque and Souq al-Sukkar downtown ================= */
function ammanY(W) {
  var b = SGY, r = rng(211), o = streetBase(W);
  var mx = 300, c1 = "#f4ecd8", c2 = "#e6b8a6";
  o += R(mx - 220, b - 170, 440, 170, c1, 3);
  for (var k = 0; k < 17; k++) o += R(mx - 220, b - 170 + k * 10, 440, 5, k % 2 ? c2 : c1, 0);
  o += R(mx - 220, b - 170, 440, 170, "none", 3);
  for (k = 0; k < 7; k++) { var wx = mx - 196 + k * 58; if (k === 3) continue; o += P("M" + wx + " " + (b - 60) + "v-56a17 17 0 0 1 34 0v56z", "#2f6b8a", 2.2) + Ln("M" + (wx + 17) + " " + (b - 130) + "v70", "#8fd0ff", 1); }
  o += P("M" + (mx - 34) + " " + b + "v-110a34 34 0 0 1 68 0v110z", "#5a3825", 2.6) + P("M" + (mx - 44) + " " + (b - 110) + "a44 44 0 0 1 88 0", "none", 2.6) + R(mx - 226, b - 180, 452, 12, "#efe3c8", 2.4);
  [mx - 240, mx + 240].forEach(function (x) { o += R(x - 14, b - 196, 28, 196, c1, 2.6); for (var j = 0; j < 17; j++) o += R(x - 14, b - 196 + j * 11, 28, 5, j % 2 ? c2 : c1, 0); o += R(x - 14, b - 196, 28, 196, "none", 2.6) + R(x - 20, b - 160, 40, 8, "#efe3c8", 2) + R(x - 16, b - 206, 32, 12, c1, 2.2) + P("M" + (x - 12) + " " + (b - 206) + "L" + x + " " + (b - 236) + "L" + (x + 12) + " " + (b - 206) + "Z", "#2f8a6a", 2.2) + C(x, b - 240, 3, "#ffd23f", 1); });
  o += xzPlaque(mx + 140, b + 34, 140, "المَسْجِد الحُسَيْني");
  o += pigeons(mx - 120, b + 6) + pigeons(mx + 60, b + 8);
  var sx = 600;
  o += R(sx, b - 236, 4, 236, "#7f8499", 1.6) + R(sx + 1596, b - 236, 4, 236, "#7f8499", 1.6) + Ln("M" + sx + " " + (b - 230) + "Q" + (sx + 800) + " " + (b - 206) + " " + (sx + 1600) + " " + (b - 230), K, 1.4) + R(sx + 700, b - 226, 200, 26, "#d8262c", 2.6, 4) + Tx(sx + 800, b - 207, "سوق السُّكَّر", 14, "#fff");
  o += bld({ x: sx + 20, w: 150, h: 200, c: "#efe6d6", stone: 2, bal: 1, ac: 1, tanks: 2, shop: { t: "فَلافِل", c: "#1f8a4c", goods: GOODS.falafel } }, r);
  o += bld({ x: sx + 180, w: 140, h: 176, c: "#f3e8d4", stone: 1, ac: 1, tanks: 1, shop: { t: "كْنافِة", c: "#d8262c", goods: GOODS.knafeh } }, r);
  o += bld({ x: sx + 330, w: 160, h: 220, c: "#e9dcc4", stone: 2, bal: 1, ac: 1, dish: 1, shop: { t: "ذَهَب", c: "#c9a24a", goods: GOODS.gold } }, r);
  o += bld({ x: sx + 500, w: 140, h: 186, c: "#f6efe2", ac: 1, tanks: 2, shop: { t: "شاوَرْما", c: "#d8262c", goods: GOODS.shawarma } }, r);
  o += bld({ x: sx + 650, w: 150, h: 160, c: "#efe3c8", stone: 1, ac: 1, shop: { t: "عَصير", c: "#ff8a1f", goods: GOODS.juice } }, r);
  o += bld({ x: sx + 810, w: 160, h: 206, c: "#e6dcc8", stone: 2, bal: 1, tanks: 2, solar: 1, shop: { t: "بَهارات", c: "#b8582f", goods: GOODS.spices } }, r);
  o += bld({ x: sx + 980, w: 150, h: 190, c: "#f3e8d4", stone: 1, ac: 1, tanks: 1, shop: { t: "حَلَوِيّات", c: "#7b5cff", goods: GOODS.sweets } }, r);
  o += bld({ x: sx + 1140, w: 150, h: 176, c: "#efe6d6", stone: 2, ac: 1, shop: { t: "مَلابِس", c: "#2b4fa8", goods: GOODS.clothes } }, r);
  o += xsStall(sx + 1360, b, "خُضْرَة", "#19a35a") + xsCrates(sx + 1330, b + 26, ["#e0312b", "#ff8a1f", "#ffd23f"]);
  o += xsStall(sx + 1520, b, "فَواكِه", "#ff8a1f") + xsWatermelon(sx + 1500, b + 24) + xsLamp(sx + 1460, b) + xsLamp(sx + 1660, b);
  o += xzFlagpole(sx + 760, b - 160, 50);
  return o + poles(W, [206, 1220, W - 330]);
}
var AMMAN_Y_AN = [[600, 266, "falafel"], [780, 266, "knafeh"], [1125, 266, "shawarma"], [1270, 266, "juice"], [1460, 262, "caller:hair:#2a1a14:3:#b8582f"], [1620, 262, "caller:hijab:#2b4fa8:1:#f4ecd8:l"], [1880, 262, "fruit"], [700, 290, "coffee", { mv: "stroll", d: 300, mt: 20 }], [1300, 292, "kaak", { mv: "stroll", d: 360, mt: 22 }], [2240, 266, "corn"], [1362, 78, "flagjo"], [560, 262, "cat"]];

/* ================= JERASH: the South Theatre pipers and the chariot race ================= */
function jerashY(W) {
  var b = SGY, o = jerashGround(W);
  o += xzSeats(380, b - 10, 330, 200, 16, "#eedcb2") + R(80, b - 48, 600, 38, "#e6d2a6", 2.6) + R(80, b - 12, 600, 12, "#d9c08a", 2.2);
  for (var x = 96; x < 680; x += 46) o += corinth(x, b - 150, b - 48, 14, "#f2e2bc", x % 92 ? 0 : 1);
  o += R(76, b - 154, 608, 10, "#f2e2bc", 2.2) + xzPlaque(380, b + 34, 150, "المَسْرَح الجَنوبي");
  /* the hippodrome: stands, the central barrier and the turning posts */
  var hx = 800;
  o += R(hx, b - 120, 1200, 30, "#e6d2a6", 2.4) + R(hx, b - 90, 1200, 28, "#dcc38f", 2.4);
  for (x = hx + 10; x < hx + 1190; x += 24) o += P("M" + x + " " + (b - 120) + "v-12a10 10 0 0 1 20 0v12z", "#f2e2bc", 1.6);
  o += R(hx, b - 62, 1200, 62, "#f0d9a8", 2.2) + R(hx + 120, b - 40, 960, 12, "#d9c08a", 2.2);
  [hx + 120, hx + 1080].forEach(function (x2) { o += P("M" + (x2 - 10) + " " + (b - 40) + "L" + x2 + " " + (b - 96) + "L" + (x2 + 10) + " " + (b - 40) + "Z", "#e6d2a6", 2); });
  o += P("M" + (hx + 596) + " " + (b - 40) + "L" + (hx + 600) + " " + (b - 120) + "L" + (hx + 604) + " " + (b - 40) + "Z", "#d9c08a", 1.8);
  o += xzPlaque(hx + 1100, b + 34, 150, "سِباق العَرَبات");
  o += people([[hx + 40, b, { head: "helmet", skin: 3, top: "#c0262b" }, 0.9], [hx + 70, b, { head: "helmet", skin: 2, top: "#c0262b" }, 0.9]]);
  /* visitors' corner */
  o += xsStall(2200, b, "تَذْكارات", "#b8862a", GOODS.mosaic) + bunting(2050, 2560, b - 130) + tree(2500, b, 0.9, "olive");
  return o;
}
var JERASH_Y_AN = [[250, 206, "piper"], [300, 206, "piper"], [350, 206, "piper:drum"], [400, 206, "piper"], [450, 206, "piper:drum"], [820, 232, "chariot", { mv: "drive", d: 1060, mt: 6 }], [820, 244, "chariot", { mv: "drive", d: 1060, mt: 7.4, dl: 2.5 }], [2060, 266, "corn"], [2350, 266, "juice"], [2440, 262, "caller:shemagh:#fff:3:#2b2d3a"]];

/* ================= DEAD SEA: the beach, floating and mud ================= */
function deadY(W) {
  var b = SGY, o = R(-2, b, W + 4, 14, "#efe4cc", 0) + Ln("M0 " + b + "H" + W, K, 3) + R(-2, b + 14, W + 4, 6, "#fff", 0) + R(-2, b + 20, W + 4, 40, "#4fb0c8", 0);
  for (var x = 10; x < W; x += 60) o += Ln("M" + x + " " + (b + 30) + "q12 -4 24 0", "#a6e0f0", 1.6);
  o += xzPlaque(140, b + 10, 170, "شَطّ البَحِر المَيِّت");
  [[340, "#e0312b"], [620, "#2b6fd8"], [1080, "#ffd23f"]].forEach(function (u) { o += xsUmbrella(u[0], b + 8, u[1]) + xsLounger(u[0] + 50, b + 10, u[1]); });
  /* the mud pot: people covered in black mud, laughing */
  o += R(760, b - 30, 60, 34, "#4a3a30", 2.4, 4) + E(790, b - 30, 30, 5, "#2a1f1a", 2) + signH(752, b - 62, 76, 20, "#4a3a30", "طين", 12);
  o += fg(850, b + 8, { skinC: "#3f3a38", top: "#3f3a38", bot: "#2b6fd8", head: "bare", aR: 150, aL: 20, mouth: 1 }) + fg(880, b + 8, { skinC: "#4a4240", top: "#4a4240", bot: "#e0312b", head: "bare", aL: 140, aR: 30, flip: 1 });
  /* salt crust and a juice stand */
  for (x = 1200; x < 1500; x += 26) o += P("M" + x + " " + (b + 14) + "l6 -10 5 4 6 -8 7 14z", "#fff", 1.4);
  o += xsStall(1640, b, "عَصير", "#ff8a1f", GOODS.juice) + palm(1760, b, 150, 10) + palm(1880, b, 130, -8) + xsLamp(2000, b);
  return o;
}
var DEAD_Y_AN = [[220, 300, "float", { mv: "bob", d: 3, mt: 2.6 }], [520, 302, "float", { mv: "bob", d: 3, mt: 3.1, flip: 1 }], [980, 300, "float", { mv: "bob", d: 3, mt: 2.8 }], [1400, 302, "float", { mv: "bob", d: 3, mt: 3.3, flip: 1 }], [700, 262, "shower"], [1700, 266, "juice"], [1530, 262, "caller:cap:#2b6fd8:2:#fff"]];

/* ================= AQABA: the Arab Revolt flagpole, the pier, booza and fish ================= */
function aqabaY(W) {
  var b = SGY, o = aqabaGround(W);
  o += R(118, 10, 6, 240, "#d9dbe6", 1.6) + R(108, b - 10, 26, 10, "#9aa0b8", 1.8) + xzPlaque(210, b - 4, 150, "سارْيِة الثَّوْرَة العَرَبِيِّة");
  o += palm(320, b, 160, 10) + bench(400, b) + palm(470, b, 140, -10);
  o += xsStall(640, b, "بوظَة", "#ff5fa2", GOODS.ice) + xsStall(880, b, "سَمَك مَشْوي", "#1597b4", GOODS.fish);
  o += R(980, b - 40, 60, 40, "#4a4d66", 2) + Ln("M984 " + (b - 34) + "h52M984 " + (b - 26) + "h52", "#ff8a1f", 2);
  /* the pier and a glass-bottom boat */
  o += R(1200, b - 6, 520, 10, "#a0673d", 2.2);
  for (var x = 1210; x < 1720; x += 40) o += R(x, b, 8, 46, "#7a4a2a", 1.6);
  o += P("M1780 " + (b + 22) + "h170l-16 18h-140z", "#f4f1ea", 2.6) + R(1800, b + 4, 120, 18, "#1597b4", 2) + R(1806, b + 8, 26, 10, "#a6dcf7", 1.4) + R(1840, b + 8, 26, 10, "#a6dcf7", 1.4) + R(1874, b + 8, 26, 10, "#a6dcf7", 1.4) + P("M1790 " + (b + 4) + "h140l-10 -12h-120z", "#ffd23f", 2) + Tx(1865, b + 36, "قارِب زُجاجي", 8, "#fff");
  o += palm(2100, b, 150, 12) + xsLamp(2200, b) + bench(2280, b);
  return o;
}
var AQABA_Y_AN = [[124, 72, "flagjo:rev", { s: 1.5 }], [600, 266, "booza"], [930, 260, "steam"], [1000, 230, "steam"], [1240, 269, "fisher"], [1560, 269, "fisher"], [1350, 300, "bubbles"], [1690, 302, "bubbles"], [2160, 266, "corn"], [460, 262, "pigeons"], [2320, 262, "cat:#f4f1ea"]];

/* ================= Petra by Night: candles, lanterns, music and the Treasury in colour ================= */
var _petraNightStreetZ = petraNightStreet;
petraNightStreet = function (W) {
  var o = _petraNightStreetZ(W);
  return o + xzMats(400, 520, SGY + 44) + xzMats(560, 640, SGY + 44);
};

/* ---------- register everything ---------- */
(function () {
  if (!PL.petra) return;
  var P0 = PL.petra.tw[2], N0 = PL.petranight.tw[2];
  xsSeg("petra", 2, 3000, petraY, PETRA_Y_AN);
  xsSeg("petra", 1, 1000, petraSkyY);
  var pnx = xsSeg("petranight", 2, 3000, petraNightY, PETRA_Y_AN.concat([[160, 220, "lantern", { lit: 1 }], [1110, 180, "lantern", { lit: 1 }], [1500, 210, "lantern", { lit: 1 }], [2200, 200, "lantern", { lit: 1 }]]),
    [[20, 280, W2(2960), 40, "rgba(255,180,90,.9)", "strip", 26], [40, 260, 260, 240, "rgba(255,150,70,.55)", "pulse"], [520, 250, 460, 220, "rgba(255,150,70,.5)", "pulse"], [1000, 250, 220, 240, "rgba(255,160,80,.55)", "pulse"], [1230, 250, 160, 200, "rgba(255,120,150,.5)", "cyc"], [1390, 250, 220, 220, "rgba(255,160,80,.5)", "pulse"], [1610, 250, 370, 230, "rgba(255,150,70,.5)", "pulse"], [2070, 250, 300, 240, "rgba(255,160,80,.55)", "pulse"], [2650, 250, 320, 200, "rgba(255,190,110,.45)", "pulse"]]);
  xsSeg("petranight", 1, 1000, petraSkyY);
  /* the first tile: the Siq candles and the Treasury show */
  [[90, 292, 440, 36, "rgba(255,180,90,.95)", "strip", 26], [186, 254, 208, 228, "rgba(255,90,60,.6)", "cyc"], [110, 300, 360, 110, "rgba(255,170,80,.7)", "flick"], [0, 250, 90, 230, "rgba(255,150,70,.45)", "pulse"], [495, 250, 70, 230, "rgba(255,150,70,.45)", "pulse"], [1427, 272, W2(2310), 30, "rgba(255,180,90,.85)", "strip", 26]].forEach(function (g) { xsGlow("petranight", 2, g[0], g[1], g[2], g[3], g[4], g[5], g[6]); });
  [[56, 150, "lantern", { lit: 1 }], [520, 150, "lantern", { lit: 1 }], [420, 296, "rababa"], [560, 298, "tea"], [470, 294, "lantern", { lit: 1 }]].forEach(function (a) { xsAnim("petranight", 2, a[0], a[1], a[2], a[3]); });
  PL.petranight.lightup = 1;
  PL.petranight.say = "On Petra by Night evenings about two thousand candles in paper bags line the Siq, the Treasury glows in changing colours, and Bedouin musicians play while tea is poured.";

  xsSeg("rum", 2, 3000, function (W) { return rumY(W, false); }, RUM_Y_AN);
  PL.rum.cycle = 1;
  xsSeg("stars", 2, 3000, function (W) { return rumY(W, true); }, STARS_Y_AN, STARS_Y_GL);

  IRBID_BASE_AN.forEach(function (a) { xsAnim("irbid", 2, a[0], a[1], a[2], a[3]); });
  xsSeg("irbid", 2, 3840, irbidY, IRBID_Y_AN.map(function (a) { return [a[0] + 240, a[1], a[2], a[3]]; }));
  xsSeg("amman", 2, 2400, ammanY, AMMAN_Y_AN);
  xsSeg("jerash", 2, 2600, jerashY, JERASH_Y_AN);
  xsSeg("deadsea", 2, 2200, deadY, DEAD_Y_AN);
  xsSeg("aqaba", 2, 2400, aqabaY, AQABA_Y_AN);
  function W2(w) { return w; }
})();
