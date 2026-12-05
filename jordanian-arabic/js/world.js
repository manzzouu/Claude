/* WORLD: the Jordan Journey. Living side-scrolling scenes of real Jordanian places, drawn as cut-paper layers
   that pop up like a picture book. Your avatar runs through them with your pet, your guide stands by to teach
   the words of each place, and each rank takes you to a new place (and changes the app's background).
   All drawing is original SVG made in code. Art direction: thick warm-brown ink, flat colour, one hue family per place,
   paper edge + drop shadow on each layer, grain on top, back-to-front pop-up with an overshoot. */
"use strict";
var WI = "#3a2418", WW = 800, WH = 300, GY = 262;

/* ---------- tiny drawing kit ---------- */
function wS(sw) { return sw === 0 ? "" : ' stroke="' + WI + '" stroke-width="' + (sw == null ? 3 : sw) + '" stroke-linejoin="round" stroke-linecap="round"'; }
function wP(d, f, sw, x) { return '<path d="' + d + '" fill="' + f + '"' + wS(sw) + (x || "") + '/>'; }
function wR(x, y, w, h, f, sw, rx, ex) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + f + '"' + wS(sw == null ? 2.5 : sw) + (ex || "") + '/>'; }
function wC(cx, cy, r, f, sw, ex) { return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + f + '"' + wS(sw == null ? 2.5 : sw) + (ex || "") + '/>'; }
function wE(cx, cy, rx, ry, f, sw, ex) { return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + f + '"' + wS(sw == null ? 2.5 : sw) + (ex || "") + '/>'; }
function wL(d, c, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function wTx(x, y, t, size, f, ex) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Baloo Bhaijaan 2,Noto Naskh Arabic,sans-serif" font-weight="800" font-size="' + size + '" fill="' + f + '" direction="rtl"' + (ex || "") + '>' + t + '</text>'; }
function r1(n) { return Math.round(n * 10) / 10; }
function wRng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function wY(x, base, wv) { var y = base; for (var i = 0; i < wv.length; i++) y -= wv[i][0] * Math.sin(2 * Math.PI * wv[i][1] * x / WW + wv[i][2]); return y; }
/* a hill that loops seamlessly over the tile width; ink only on the ridge so tile seams never show */
function wHill(base, wv, fill, rim, sw) {
  var d = "M0 312", r = "", x;
  for (x = 0; x <= WW; x += 8) d += " L" + x + " " + r1(wY(x, base, wv));
  d += " L" + WW + " 312Z";
  for (x = 0; x <= WW; x += 8) r += (x ? " L" : "M") + x + " " + r1(wY(x, base, wv));
  var o = wP(d, fill, 0) + wL(r, WI, sw || 3);
  if (rim) { var q = ""; for (x = 0; x <= WW; x += 8) q += (x ? " L" : "M") + x + " " + r1(wY(x, base, wv) + 5); o += wL(q, rim, 3.5, ' opacity=".75"'); }
  return o;
}
function wStar7(cx, cy, R, r, f) { var d = ""; for (var i = 0; i < 14; i++) { var a = -Math.PI / 2 + i * Math.PI / 7, rr = i % 2 ? r : R; d += (i ? "L" : "M") + r1(cx + rr * Math.cos(a)) + " " + r1(cy + rr * Math.sin(a)); } return '<path d="' + d + 'Z" fill="' + f + '"/>'; }
function wFlag(x, y, w) {
  var h = w / 2;
  return '<g class="wflag" style="transform-origin:' + x + 'px ' + y + 'px">' + wR(x, y, w, h / 3, "#1a1412", 0) + wR(x, y + h / 3, w, h / 3, "#fff", 0) + wR(x, y + 2 * h / 3, w, h / 3, "#1f8a4c", 0) +
    wP("M" + x + " " + y + "L" + (x + w * 0.5) + " " + (y + h / 2) + "L" + x + " " + (y + h) + "Z", "#d8262c", 0) + wStar7(x + w * 0.16, y + h / 2, h * 0.15, h * 0.07, "#fff") + wR(x, y, w, h, "none", 2.4) + '</g>';
}
function palm(x, y, h, lean) {
  var tx = x + (lean || 8), ty = y - h, o = wL("M" + x + " " + y + "Q" + (x + lean * 0.2) + " " + (y - h * 0.5) + " " + tx + " " + ty, WI, 11) + wL("M" + x + " " + y + "Q" + (x + lean * 0.2) + " " + (y - h * 0.5) + " " + tx + " " + ty, "#a0673d", 6);
  for (var i = 0; i < 4; i++) o += wL("M" + (x + 2) + " " + (y - h * (0.2 + i * 0.18)) + "h7", "#7a4a2a", 2);
  [[-38, 10], [-26, -14], [0, -20], [26, -14], [38, 12], [-14, 18], [16, 18]].forEach(function (f) { o += wP("M" + tx + " " + ty + "Q" + (tx + f[0] * 0.5) + " " + (ty + f[1] - 16) + " " + (tx + f[0]) + " " + (ty + f[1]) + "Q" + (tx + f[0] * 0.45) + " " + (ty + f[1] * 0.3 - 4) + " " + tx + " " + ty + "Z", f[1] > 12 ? "#2f8f4e" : "#3fae5c", 2.2); });
  return o + wC(tx - 4, ty + 5, 4, "#8a5a1f", 1.8) + wC(tx + 4, ty + 6, 4, "#8a5a1f", 1.8);
}
function olive(x, y, s) { return wL("M" + x + " " + y + "q-2 -" + 14 * s + " 3 -" + 22 * s, WI, 6 * s) + wL("M" + x + " " + y + "q-2 -" + 14 * s + " 3 -" + 22 * s, "#8a6a4a", 3 * s) + wC(x - 6 * s, y - 26 * s, 11 * s, "#7f9a4a", 2.2) + wC(x + 8 * s, y - 28 * s, 12 * s, "#8fae55", 2.2) + wC(x + 1 * s, y - 36 * s, 11 * s, "#9cbb60", 2.2); }
function shrub(x, y, c) { return wP("M" + (x - 12) + " " + y + "q-2-12 6-14q2-8 10-4q8-2 8 8q4 6-2 10z", c || "#9a9a4a", 2.2); }

/* ---------- AMMAN ---------- */
var AM_W = [[16, 1, 0.6], [9, 3, 1.9], [5, 5, 0.3]];
function ammanFar() {
  var o = wHill(112, [[14, 2, 2.1], [7, 4, 0.2]], "#e6c4d6", "#f7e4ee", 2.4), r = wRng(11);
  o += wHill(132, AM_W, "#d6a9c4", "#f2d6e6");
  var cols = ["#fff6ee", "#fbeadf", "#fdefd6", "#f4e6f2", "#ffffff"];
  for (var row = 0; row < 5; row++) {
    for (var x = 12 + row * 9; x < 780; x += 19 + r() * 9) {
      if (row < 2 && x > 175 && x < 265) continue;
      if (x > 590 && x < 640 && row < 1) continue;
      var y = wY(x, 132, AM_W) + 10 + row * 21 + r() * 5, w = 13 + r() * 10, h = 10 + r() * 11;
      if (y > 250 || x + w > 792) continue;
      o += wR(x, y - h, w, h, cols[Math.floor(r() * cols.length)], 1.5);
      o += wR(x + 3, y - h + 3, 3, 3, "#a487b8", 0) + (w > 17 ? wR(x + w - 6, y - h + 3, 3, 3, "#a487b8", 0) : "");
      if (r() < 0.45) o += wR(x + 2, y - h - 4, 5, 4, "#2b2234", 1) ;
      if (r() < 0.2) o += wP("M" + (x + w - 5) + " " + (y - h - 1) + "a4 4 0 0 1 6 -5", "#fff", 1.2);
    }
  }
  /* the Citadel: columns of the old temple on Citadel Hill */
  var cy = wY(220, 132, AM_W);
  o += wR(178, cy - 6, 86, 10, "#efd4a6", 2.4);
  [190, 210, 230].forEach(function (x, i) { o += wR(x, cy - 66 + (i === 2 ? 14 : 0), 11, 60 - (i === 2 ? 14 : 0), "#f3dcb3", 2.2) + wL("M" + (x + 4) + " " + (cy - 60 + (i === 2 ? 14 : 0)) + "v52", "#d4b483", 1.5); });
  o += wR(186, cy - 74, 37, 9, "#f3dcb3", 2.2) + wR(186, cy - 66, 37, 4, "#e2c08b", 1.4);
  o += wR(244, cy - 22, 14, 16, "#f3dcb3", 2) + wR(240, cy - 26, 22, 5, "#f3dcb3", 2);
  /* the giant flag on its pole */
  var fy = wY(615, 132, AM_W);
  o += wR(613, fy - 120, 4, 122, "#ddd", 1.6) + wC(615, fy - 122, 3.5, "#ffd23f", 1.4) + wFlag(617, fy - 118, 58);
  return o;
}
function theatre(cx, by) {
  var o = "", n = 9;
  for (var i = n - 1; i >= 0; i--) {
    var w = 110 + i * 22, y = by - 12 - i * 11;
    o += wP("M" + (cx - w / 2) + " " + (y + 11) + "L" + (cx - w / 2 + 6) + " " + y + "H" + (cx + w / 2 - 6) + "L" + (cx + w / 2) + " " + (y + 11) + "Z", i % 2 ? "#e9c896" : "#f2d6a8", 1.8);
  }
  for (var a = -3; a <= 3; a++) o += wL("M" + (cx + a * 12) + " " + (by - 12) + "L" + (cx + a * 40) + " " + (by - 110), "#c9a26b", 2);
  var tw = 110 + 8 * 22;
  for (var k = 0; k < 9; k++) { var ax = cx - tw / 2 + 18 + k * (tw - 36) / 8; o += wP("M" + (ax - 6) + " " + (by - 110) + "v-10a6 6 0 0 1 12 0v10z", "#b8895a", 1.6); }
  o += wR(cx - 80, by - 14, 160, 16, "#e4bd86", 2.4);
  [-64, -40, 40, 64].forEach(function (d) { o += wR(cx + d - 4, by - 40, 8, 26, "#f6e2bd", 1.8); });
  o += wR(cx - 70, by - 46, 140, 6, "#f6e2bd", 1.8);
  return o;
}
function block(x, y, w, h, c, r) {
  var o = wR(x, y, w, h, c, 2.4);
  o += wR(x + w - 10, y + 2, 8, h - 2, "rgba(58,36,24,.08)", 0);
  for (var fy = y + 10; fy < y + h - 12; fy += 22) for (var fx = x + 7; fx < x + w - 12; fx += 18) {
    o += wR(fx, fy, 10, 12, r() < 0.3 ? "#ffd98a" : "#8fb6d8", 1.4);
    if (r() < 0.35) o += wR(fx - 2, fy + 10, 14, 4, "#c9a26b", 1.2);
  }
  o += wR(x + 6, y - 7, 8, 7, "#2b2234", 1.3) + (w > 60 ? wP("M" + (x + w - 18) + " " + y + "l6 -9 10 0", "none", 1.6) + wR(x + w - 24, y - 4, 16, 4, "#6f8fb8", 1.2) : "");
  return o;
}
function mosque(cx, by) {
  var o = wR(cx - 46, by - 60, 92, 60, "#f4e6c8", 2.6);
  o += wR(cx - 30, by - 70, 60, 12, "#efdcb4", 2.4);
  o += wP("M" + (cx - 34) + " " + (by - 70) + "Q" + (cx - 34) + " " + (by - 122) + " " + cx + " " + (by - 126) + "Q" + (cx + 34) + " " + (by - 122) + " " + (cx + 34) + " " + (by - 70) + "Z", "#3d6fd6", 2.8);
  o += wL("M" + (cx - 20) + " " + (by - 74) + "Q" + (cx - 18) + " " + (by - 112) + " " + cx + " " + (by - 120), "#7fa6ff", 3, ' opacity=".7"');
  o += wL("M" + (cx - 30) + " " + (by - 86) + "h60", "#ffd23f", 2.4) + wL("M" + cx + " " + (by - 126) + "v-12", WI, 2.4) + wP("M" + (cx + 3) + " " + (by - 146) + "a6 6 0 1 0 0 9a4.5 4.5 0 1 1 0 -9z", "#ffd23f", 1.6);
  [-30, -12, 6, 24].forEach(function (d) { o += wP("M" + (cx + d) + " " + (by - 4) + "v-26a6 6 0 0 1 12 0v26z", "#8fb6d8", 1.6); });
  var mx = cx + 70;
  o += wR(mx - 7, by - 150, 14, 150, "#f4e6c8", 2.4) + wR(mx - 11, by - 112, 22, 8, "#efdcb4", 2.2) + wP("M" + (mx - 7) + " " + (by - 150) + "L" + mx + " " + (by - 172) + "L" + (mx + 7) + " " + (by - 150) + "Z", "#3d6fd6", 2.2);
  return o;
}
function ammanMid() {
  var r = wRng(5), o = "";
  o += theatre(190, 254);
  o += block(330, 120, 70, 140, "#f1e2c4", r) + block(404, 150, 56, 110, "#eedcbc", r) + block(700, 136, 66, 124, "#f3e7cc", r);
  o += mosque(560, 254);
  return o;
}
var SHOPS = [["كْنافِة", "#e0312b", "knafeh"], ["فَلافِل", "#1f8a4c", "falafel"], ["قَهْوِة", "#7a4a2a", "coffee"], ["حَلَوِيّات", "#2b4fa8", "sweets"]];
function shopFront(x, w, s) {
  var top = 160, o = wR(x, top, w, GY - top + 4, "#f5e4c3", 2.6);
  for (var yy = top + 12; yy < GY; yy += 14) o += wL("M" + (x + 3) + " " + yy + "h" + (w - 6), "#e0c99f", 1.4);
  o += wR(x + 10, top + 8, w - 20, 24, s[1], 2.4, 6) + wTx(x + w / 2, top + 26, s[0], 17, "#fff");
  var aw = "", n = Math.floor((w - 8) / 16);
  for (var i = 0; i < n; i++) aw += wP("M" + (x + 4 + i * 16) + " " + (top + 36) + "h16v12a8 6 0 0 1 -16 0z", i % 2 ? "#fff6ea" : s[1], 1.8);
  o += aw;
  o += wR(x + 12, top + 56, w - 24, GY - top - 56, "#bfe0ef", 2.4) + wL("M" + (x + 18) + " " + (top + 62) + "l14 0", "#fff", 3, ' opacity=".8"');
  var cx = x + w / 2, by = GY - 18;
  o += wR(x + 10, by, w - 20, 18, "#c08a5a", 2.4);
  if (s[2] === "knafeh") { o += wE(cx, by - 6, 34, 9, "#d9a441", 2.4) + wE(cx, by - 9, 30, 7, "#ff7a2a", 2.2); for (var k = 0; k < 9; k++) o += wC(cx - 22 + k * 5.5, by - 9 + (k % 2 ? 2 : -1), 1.6, "#4caf50", 0); o += wP("M" + (cx + 14) + " " + (by - 10) + "l12 -4 4 8z", "#ff9a4a", 1.6); }
  if (s[2] === "falafel") { o += wP("M" + (cx - 30) + " " + (by - 2) + "q30 -22 60 0z", "#f4f1ea", 2.4); [[-14, -10], [-4, -14], [6, -10], [16, -12], [-9, -18], [10, -19], [1, -22]].forEach(function (q) { o += wC(cx + q[0], by + q[1], 5, "#8a5a2b", 1.8); }); }
  if (s[2] === "coffee") { o += wP("M" + (cx - 8) + " " + (by - 2) + "v-14q0-8 8-8t8 8v14z", "#e3b43c", 2.2) + wP("M" + (cx + 8) + " " + (by - 14) + "q10-4 14-14", "none", 2.4) + wP("M" + (cx - 6) + " " + (by - 24) + "q6-10 12 0", "#e3b43c", 2) + wC(cx - 26, by - 4, 4, "#fff", 1.6) + wC(cx + 26, by - 4, 4, "#fff", 1.6); }
  if (s[2] === "sweets") { [[-22, 0], [-8, -2], [8, 0], [22, -1]].forEach(function (q, i) { o += i % 2 ? wP("M" + (cx + q[0] - 7) + " " + (by + q[1]) + "a7 7 0 0 1 14 0z", "#f0c27a", 1.8) + wL("M" + (cx + q[0] - 3) + " " + (by + q[1] - 3) + "l6 0", "#c9883a", 1.2) : wP("M" + (cx + q[0] - 7) + " " + (by + q[1]) + "q7 -14 14 0z", "#f7d9a0", 1.8) + wC(cx + q[0], by + q[1] - 3, 1.5, "#4caf50", 0); }); }
  return o;
}
function lamp(x) { return wR(x - 2.5, 170, 5, GY - 170, "#2f6b4a", 1.8) + wP("M" + (x - 9) + " 170l4 -16h10l4 16z", "#ffd98a", 2.2) + wP("M" + (x - 11) + " 154h22l-11 -8z", "#2f6b4a", 2); }
function cat(x, y, c) { return wP("M" + (x + 8) + " " + y + "q14 0 12 -12", "none", 3) + wP("M" + (x - 8) + " " + y + "q-2 -14 8 -16q10 2 8 16z", c || "#f0a04b", 2) + wP("M" + (x - 6) + " " + (y - 14) + "l1 -9 4 5h4l4 -5 1 9q0 8 -7 8t-7 -8z", c || "#f0a04b", 2) + wC(x - 2.5, y - 16, 1.2, WI, 0) + wC(x + 3.5, y - 16, 1.2, WI, 0); }
function ammanNear() {
  var o = "";
  o += shopFront(14, 150, SHOPS[0]);
  var cols = ["#e0312b", "#ff8a1f", "#ffd23f", "#19a35a", "#1fd1c1", "#2b4fa8", "#7b5cff"];
  for (var i = 0; i < 7; i++) o += wR(196 + i * 9, GY - 10 - i * 12, 74 - i * 9, 12, cols[i], 2);
  o += wR(190, 176, 6, GY - 176, "#c9a26b", 1.6) + cat(250, GY - 72, "#f0a04b");
  o += shopFront(300, 140, SHOPS[1]) + lamp(470);
  o += shopFront(500, 140, SHOPS[2]);
  o += wP("M656 " + GY + "v-30h22v30z", "#c08a5a", 2.2) + wC(667, GY - 44, 16, "#3fae5c", 2.2) + wC(660, GY - 52, 5, "#fff", 1.2) + wC(673, GY - 40, 4, "#fff", 1.2) + wC(669, GY - 56, 3.5, "#fff", 1.2);
  o += shopFront(692, 100, SHOPS[3]);
  return o;
}
function ammanRoad() {
  var o = wR(-2, GY, WW + 4, 10, "#ead6c0", 0) + wL("M0 " + GY + "H" + WW, WI, 3) + wR(-2, GY + 10, WW + 4, 40, "#4b3f5a", 0) + wL("M0 " + (GY + 10) + "H" + WW, WI, 2.6);
  for (var x = 0; x < WW; x += 40) o += wL("M" + (x + 4) + " " + (GY + 1) + "v8", "#cdb59a", 1.4);
  for (x = 10; x < WW; x += 80) o += wR(x, GY + 24, 40, 4, "#fff6d6", 0, 2);
  return o;
}

/* ---------- JERASH ---------- */
function column(x, top, by, w, c, broken) {
  var o = "";
  if (broken) top += 20 + (x % 30);
  o += wR(x - w / 2, top, w, by - top, c, 2.2);
  o += wL("M" + (x - w / 6) + " " + (top + 6) + "V" + (by - 4) + "M" + (x + w / 6) + " " + (top + 6) + "V" + (by - 4), "rgba(58,36,24,.25)", 1.4);
  if (!broken) o += wR(x - w / 2 - 4, top - 8, w + 8, 8, c, 2) + wC(x - w / 2 - 2, top - 4, 3, c, 1.6) + wC(x + w / 2 + 2, top - 4, 3, c, 1.6);
  else o += wP("M" + (x - w / 2) + " " + top + "l4 -5 5 4 4 -6 " + (w - 13) + " 7z", c, 2);
  return o + wR(x - w / 2 - 3, by - 6, w + 6, 6, c, 2);
}
function jerashFar() {
  var o = wHill(158, [[10, 2, 0.4], [6, 5, 1.2]], "#c9cf8e", "#e6ebb5", 2.4) + wHill(190, [[14, 1, 2.2], [7, 3, 0.7]], "#a9bb6a", "#cbd98e");
  var r = wRng(3);
  for (var x = 20; x < 780; x += 26 + r() * 20) { var y = wY(x, 190, [[14, 1, 2.2], [7, 3, 0.7]]) + 12 + r() * 30; o += olive(x, y, 0.55 + r() * 0.2); }
  return o;
}
function jerashMid() {
  var o = "", c = "#f0c987", by = 254;
  /* Hadrian's Arch: three arches */
  o += wR(60, 120, 230, by - 120, c, 2.8) + wR(54, 112, 242, 12, "#f6d9a3", 2.4) + wR(64, 100, 222, 14, c, 2.4);
  o += wP("M150 " + by + "V178a25 25 0 0 1 50 0V" + by + "z", "#8a5a3b", 2.6) + wP("M84 " + by + "V196a15 15 0 0 1 30 0V" + by + "z", "#8a5a3b", 2.4) + wP("M236 " + by + "V196a15 15 0 0 1 30 0V" + by + "z", "#8a5a3b", 2.4);
  [74, 124, 226, 276].forEach(function (x) { o += wR(x - 5, 132, 10, by - 132, "#f6d9a3", 1.8) + wR(x - 8, 126, 16, 6, "#f6d9a3", 1.6); });
  o += wP("M142 160a33 33 0 0 1 66 0", "none", 2) + wP("M80 160a19 19 0 0 1 38 0M232 160a19 19 0 0 1 38 0", "none", 2);
  o += wR(160, 144, 30, 8, "rgba(58,36,24,.2)", 0);
  /* Oval Plaza colonnade on a curve */
  for (var i = 0; i < 12; i++) { var a = i / 11, x = 360 + a * 300, sc = 0.7 + Math.sin(a * Math.PI) * 0.3; o += column(x, by - 100 * sc, by - 6 * (1 - sc), 12 * sc + 4, i % 3 === 1 ? "#f3d49d" : c, i === 7); }
  o += wL("M352 " + (by - 100 * 0.7 - 10) + "Q510 " + (by - 118) + " 668 " + (by - 100 * 0.7 - 10), WI, 2.2);
  /* Temple of Artemis on its rise */
  o += wP("M690 " + by + "l10 -40h80l10 40z", "#e3c38a", 2.4);
  [708, 728, 748, 768].forEach(function (x) { o += column(x, 100, by - 40, 12, c); });
  return o;
}
function jerashNear() {
  var o = "", by = GY + 2;
  [40, 180, 330, 560, 720].forEach(function (x, i) { o += column(x, 96 + (i % 2) * 8, by, 20, i % 2 ? "#f3d49d" : "#f0c987", i === 2); });
  o += olive(110, by, 1.2) + olive(460, by, 1.1);
  [[250, 6], [270, 4], [610, 5], [640, 7]].forEach(function (p) { o += wL("M" + p[0] + " " + by + "v-" + (14 + p[1]), "#4c8a3a", 2) + wC(p[0], by - 16 - p[1], 4.5, "#e0312b", 1.6) + wC(p[0], by - 16 - p[1], 1.4, WI, 0); });
  o += wR(500, by - 18, 36, 18, "#e3c38a", 2.2) + wR(504, by - 26, 28, 8, "#f0c987", 2);
  return o;
}
function jerashRoad() {
  var o = wR(-2, GY, WW + 4, 40, "#e4cd9e", 0) + wL("M0 " + GY + "H" + WW, WI, 3), r = wRng(9);
  for (var row = 0; row < 3; row++) for (var x = (row % 2) * 16; x < WW - 20; x += 32) o += wR(x + 2, GY + 3 + row * 12, 28, 10, row % 2 ? "#d8bd88" : "#ead6aa", 1.4, 4);
  return o;
}

/* ---------- DEAD SEA ---------- */
function floater(x, y) { return '<g class="wbob">' + wE(x, y, 22, 5, "rgba(255,255,255,.55)", 0) + wP("M" + (x - 18) + " " + (y - 2) + "q18 -8 34 -2", "none", 9) + wP("M" + (x - 18) + " " + (y - 2) + "q18 -8 34 -2", "none", 0) + wL("M" + (x - 18) + " " + (y - 2) + "q18 -8 34 -2", "#e0312b", 6) + wC(x - 22, y - 7, 6, "#f1c27d", 2) + wL("M" + (x + 14) + " " + (y - 4) + "l8 -8", "#f1c27d", 4) + wR(x - 14, y - 22, 16, 12, "#fff", 1.8) + wL("M" + (x - 11) + " " + (y - 17) + "h10M" + (x - 11) + " " + (y - 14) + "h8", "#888", 1) + '</g>'; }
function deadFar() { return wHill(150, [[12, 1, 1.4], [8, 3, 0.4], [4, 7, 2]], "#c5a3d6", "#e7d2f0", 2.4) + wHill(176, [[8, 2, 0.2], [5, 5, 1.1]], "#b08ac6", "#d7bde6"); }
function deadMid() {
  var o = wR(-2, 196, WW + 4, 80, "#7fd6de", 0) + wL("M0 196H" + WW, WI, 2.6), r = wRng(21);
  for (var i = 0; i < 26; i++) { var x = 14 + r() * 770, y = 204 + r() * 50; o += wL("M" + r1(x) + " " + r1(y) + "h" + r1(8 + r() * 14), "#e8fbff", 2, ' opacity=".8"'); }
  [[120, 214], [420, 230], [660, 212]].forEach(function (p) { o += floater(p[0], p[1]); });
  [[260, 1], [560, 0.8]].forEach(function (p) { var x = p[0], s = p[1]; o += wP("M" + (x - 26 * s) + " 236q4 -26 " + 26 * s + " -30q" + 22 * s + " 4 " + 26 * s + " 30z", "#f7f3ea", 2.2) + wP("M" + (x - 10 * s) + " 210q10 -16 " + 20 * s + " 0z", "#ffffff", 2); });
  return o;
}
function deadNear() {
  var o = "";
  o += wP("M20 " + GY + "q10 -40 40 -46q30 4 36 46z", "#efe8dc", 2.4) + wP("M40 " + (GY - 40) + "l6 -10 6 8 8 -6 4 10", "#fff", 1.8);
  [[170, "#e0312b"], [430, "#ffd23f"], [690, "#1fd1c1"]].forEach(function (u) { var x = u[0]; o += wL("M" + x + " " + GY + "V" + (GY - 70), WI, 3) + wP("M" + (x - 42) + " " + (GY - 66) + "Q" + x + " " + (GY - 104) + " " + (x + 42) + " " + (GY - 66) + "Z", "#e2b86a", 2.4); for (var k = -36; k <= 36; k += 9) o += wL("M" + (x + k) + " " + (GY - 66) + "l-2 8", "#c9934a", 2); o += wR(x - 30, GY - 14, 60, 8, u[1], 2, 3); });
  /* ibex on a rock */
  o += wP("M540 " + GY + "q6 -56 40 -60q34 6 40 60z", "#d4a483", 2.6);
  var ix = 578, iy = GY - 60;
  o += wP("M" + (ix - 16) + " " + iy + "v-18q0 -8 10 -8h18q8 0 8 8v18", "#c9a26b", 2.4) + wL("M" + (ix - 12) + " " + iy + "v10M" + (ix - 6) + " " + iy + "v10M" + (ix + 12) + " " + iy + "v10M" + (ix + 16) + " " + iy + "v10", WI, 3);
  o += wP("M" + (ix + 14) + " " + (iy - 24) + "q0 -12 10 -12q8 2 6 12l-6 6z", "#c9a26b", 2.2) + wL("M" + (ix + 22) + " " + (iy - 36) + "q-8 -20 -24 -18", WI, 4) + wL("M" + (ix + 22) + " " + (iy - 36) + "q-8 -20 -24 -18", "#a0673d", 2);
  o += wP("M300 " + GY + "v-26q0 -8 8 -8h20q8 0 8 8v26z", "#8a5a3b", 2.4) + wE(318, GY - 34, 14, 4, "#6a4128", 2);
  return o;
}
function deadRoad() {
  var o = wR(-2, GY, WW + 4, 40, "#f4efe6", 0) + wL("M0 " + GY + "H" + WW, WI, 3), r = wRng(4);
  for (var i = 0; i < 34; i++) { var x = 8 + r() * 780, y = GY + 6 + r() * 28, s = 3 + r() * 5; o += wP("M" + r1(x) + " " + r1(y) + "l" + r1(s) + " " + r1(-s) + "l" + r1(s) + " " + r1(s) + "l" + r1(-s) + " " + r1(s * 0.6) + "z", "#ffffff", 1.2); }
  return o;
}

/* ---------- AQABA ---------- */
function aqabaFar() {
  var o = "", d = "M0 312", x;
  for (x = 0; x <= WW; x += 20) d += " L" + x + " " + r1(wY(x, 150, [[18, 2, 0.5], [10, 5, 1.3], [6, 11, 0.2]]));
  o += wP(d + " L" + WW + " 312Z", "#e7978a", 0);
  var q = ""; for (x = 0; x <= WW; x += 20) q += (x ? " L" : "M") + x + " " + r1(wY(x, 150, [[18, 2, 0.5], [10, 5, 1.3], [6, 11, 0.2]]));
  o += wL(q, WI, 2.6);
  for (x = 30; x < 780; x += 46) o += wL("M" + x + " " + r1(wY(x, 150, [[18, 2, 0.5], [10, 5, 1.3], [6, 11, 0.2]]) + 6) + "l-10 40", "#c9766a", 2.4);
  return o;
}
function boat(x, y, c) { return wP("M" + (x - 30) + " " + y + "h60l-10 14h-40z", c, 2.4) + wR(x - 14, y - 14, 26, 14, "#fff", 2) + wR(x - 10, y - 10, 6, 5, "#7fc8e8", 1.2) + wR(x + 1, y - 10, 6, 5, "#7fc8e8", 1.2); }
function aqabaMid() {
  var o = wR(-2, 190, WW + 4, 90, "#1fb5c9", 0) + wL("M0 190H" + WW, WI, 2.6), r = wRng(8);
  for (var i = 0; i < 22; i++) o += wL("M" + r1(10 + r() * 770) + " " + r1(198 + r() * 50) + "h" + r1(10 + r() * 12), "#bff4fb", 2, ' opacity=".8"');
  o += wL("M60 190V60", WI, 4) + wL("M60 190V60", "#ddd", 2) + wFlag(62, 62, 64);
  o += wP("M520 236v-40l8 -4v-8h10v6h20v-6h10v6h20v-6h10v8l8 4v40z", "#d8b98a", 2.4) + wP("M560 236v-24a12 12 0 0 1 24 0v24z", "#6a4128", 2.2);
  o += boat(320, 212, "#ffd23f");
  return o;
}
function coral(x, y, c, s) { return wP("M" + x + " " + y + "c-" + 8 * s + " -" + 8 * s + " -" + 10 * s + " -" + 20 * s + " -" + 4 * s + " -" + 22 * s + "M" + x + " " + y + "c" + 2 * s + " -" + 12 * s + " " + 8 * s + " -" + 16 * s + " " + 6 * s + " -" + 26 * s + "M" + x + " " + y + "c" + 10 * s + " -" + 4 * s + " " + 14 * s + " -" + 12 * s + " " + 16 * s + " -" + 18 * s, "none", 7 * s) + wL("M" + x + " " + y + "c-" + 8 * s + " -" + 8 * s + " -" + 10 * s + " -" + 20 * s + " -" + 4 * s + " -" + 22 * s + "M" + x + " " + y + "c" + 2 * s + " -" + 12 * s + " " + 8 * s + " -" + 16 * s + " " + 6 * s + " -" + 26 * s + "M" + x + " " + y + "c" + 10 * s + " -" + 4 * s + " " + 14 * s + " -" + 12 * s + " " + 16 * s + " -" + 18 * s, c, 4 * s); }
function aqabaNear() {
  var o = "";
  o += palm(90, GY, 120, 14) + palm(330, GY, 100, -10) + palm(610, GY, 130, 12);
  [[200, "#ff3d8b"], [470, "#ff8a1f"], [720, "#7b5cff"]].forEach(function (u) { var x = u[0]; o += wL("M" + x + " " + GY + "V" + (GY - 64), WI, 3) + wP("M" + (x - 38) + " " + (GY - 60) + "Q" + x + " " + (GY - 98) + " " + (x + 38) + " " + (GY - 60) + "Z", u[1], 2.4) + wP("M" + (x - 13) + " " + (GY - 60) + "Q" + x + " " + (GY - 96) + " " + (x + 13) + " " + (GY - 60) + "Z", "#fff", 1.8); });
  return o;
}
function aqabaRoad() {
  var o = wR(-2, GY, WW + 4, 9, "#c08a5a", 0) + wL("M0 " + GY + "H" + WW + "M0 " + (GY + 9) + "H" + WW, WI, 2.4);
  for (var x = 0; x < WW; x += 20) o += wL("M" + x + " " + GY + "v9", "#8a5a3b", 1.6);
  o += wR(-2, GY + 9, WW + 4, 40, "#1595b0", 0);
  var r = wRng(13), cs = ["#ff7a8a", "#ffb347", "#c77dff", "#ff5fa2", "#ffd23f"];
  for (var i = 0; i < 14; i++) o += coral(20 + i * 56 + r() * 12, 304, cs[i % cs.length], 0.6 + r() * 0.35);
  for (i = 0; i < 10; i++) o += wC(10 + r() * 780, GY + 14 + r() * 18, 1.6 + r() * 1.5, "rgba(255,255,255,.7)", 0);
  return o;
}

/* ---------- WADI RUM ---------- */
function jebel(x0, w, top, c, r) {
  var n = 3 + Math.floor(r() * 3), bw = w / n, d = "M" + x0 + " 312L" + r1(x0 + bw * 0.12) + " " + r1(top + 70), pts = [], i;
  for (i = 0; i <= n; i++) pts.push([x0 + bw * 0.12 + i * (w - bw * 0.24) / n, top + 26 + r() * 30 + (i === 0 || i === n ? 40 : 0)]);
  for (i = 1; i < pts.length; i++) { var cx = (pts[i - 1][0] + pts[i][0]) / 2, cy = Math.min(pts[i - 1][1], pts[i][1]) - 34 - r() * 22; d += "L" + r1(pts[i - 1][0]) + " " + r1(pts[i - 1][1]) + "Q" + r1(cx) + " " + r1(cy) + " " + r1(pts[i][0]) + " " + r1(pts[i][1]); }
  d += "L" + r1(x0 + w) + " 312Z";
  var sh = shadeHex(c, -0.2), hi = shadeHex(c, 0.25), o = wP(d, c, 2.8);
  for (var x = x0 + bw * 0.4; x < x0 + w - bw * 0.3; x += 11 + r() * 8) { var y = top + 64 + r() * 40, L = 40 + r() * 110; o += wL("M" + r1(x) + " " + r1(y) + "q" + r1(-3 + r() * 6) + " " + r1(L / 2) + " 0 " + r1(L), r() < 0.25 ? hi : sh, 2 + r() * 1.5, ' opacity=".85"'); }
  o += wL("M" + r1(x0 + w - bw * 0.25) + " " + (top + 90) + "q-6 80 0 180", sh, 9, ' opacity=".5"');
  return o;
}
function rumFar() {
  var r = wRng(31), o = "";
  o += wHill(170, [[12, 2, 0.3], [6, 5, 1.1]], "#f3c4a6", "#fbe0cc", 2.2);
  o += jebel(10, 260, 46, "#e8946f", r) + jebel(330, 180, 80, "#eea283", r) + jebel(536, 250, 36, "#e8946f", r);
  return o;
}
function tent(x, by) {
  var o = wP("M" + x + " " + by + "V" + (by - 40) + "L" + (x + 30) + " " + (by - 54) + "L" + (x + 60) + " " + (by - 44) + "L" + (x + 90) + " " + (by - 56) + "L" + (x + 120) + " " + (by - 44) + "L" + (x + 150) + " " + (by - 52) + "V" + by + "z", "#2b2220", 2.6);
  for (var k = 0; k < 9; k++) o += wP("M" + (x + 8 + k * 15) + " " + (by - 36) + "l7 -8 7 8z", k % 2 ? "#e0312b" : "#f4f1ea", 1.2);
  o += wR(x + 8, by - 28, 134, 28, "#3a2c28", 2) + wR(x + 54, by - 26, 40, 26, "#c0392b", 1.8);
  for (k = 0; k < 4; k++) o += wL("M" + (x + 58 + k * 10) + " " + (by - 22) + "v18", "#ffd23f", 1.4);
  return o;
}
function rumMid() {
  var o = "";
  o += wP("M40 254C40 160 70 110 140 104C220 98 260 150 262 254H208C206 214 190 186 152 186C116 186 98 214 96 254Z", "#e07a52", 2.8);
  o += wP("M60 250C62 180 84 132 132 120", "none", 0) + wL("M58 240C60 180 82 134 136 120", "#f2a07a", 4, ' opacity=".8"');
  o += wL("M90 150q20 -6 40 0M160 132q20 4 40 18", "#b85a3a", 2);
  o += wP("M420 254c-4 -30 -16 -40 -12 -60c-30 -6 -40 -30 -20 -46c20 -14 70 -14 90 0c20 16 10 40 -20 46c4 20 -8 30 -12 60z", "#e8865a", 2.6);
  o += tent(600, 254) + wP("M560 254l8 -14 8 14z", "#ff8a1f", 1.8) + '<g class="wsmoke">' + wC(568, 228, 6, "rgba(255,255,255,.7)", 0) + wC(572, 212, 8, "rgba(255,255,255,.5)", 0) + '</g>';
  return o;
}
function rumNear() {
  var o = wHill(232, [[10, 2, 1.1], [6, 3, 0.4]], "#f08a52", "#ffb27a"), r = wRng(17);
  for (var i = 0; i < 7; i++) { var x = 40 + i * 110 + r() * 30; o += shrub(x, wY(x, 232, [[10, 2, 1.1], [6, 3, 0.4]]) + 8, i % 2 ? "#a7a55a" : "#8f9a4c"); }
  var cx = 300, cy = 236;
  o += wP("M" + (cx - 30) + " " + cy + "q0 -20 20 -22q8 -14 22 -4q12 0 18 14q8 4 6 12z", "#d9a96a", 2.4) + wP("M" + (cx + 32) + " " + (cy - 6) + "q8 -26 0 -36q10 -6 16 2l-4 8q-4 10 -4 26z", "#d9a96a", 2.2) + wC(cx + 43, cy - 38, 1.6, WI, 0) + wL("M" + (cx - 16) + " " + (cy - 22) + "h26", "#e0312b", 3);
  return o;
}
function rumRoad() {
  var o = wR(-2, GY, WW + 4, 40, "#e8703a", 0) + wL("M0 " + GY + "H" + WW, WI, 3), r = wRng(6);
  for (var i = 0; i < 26; i++) { var x = r() * 760, y = GY + 8 + r() * 26; o += wL("M" + r1(x) + " " + r1(y) + "q10 -4 20 0", "#c95a2a", 2); }
  return o;
}

/* ---------- WADI RUM BY NIGHT ---------- */
function starsFar() { var r = wRng(41), o = ""; o += jebel(10, 290, 70, "#3a2a5e", r) + jebel(360, 160, 96, "#40306a", r) + jebel(560, 226, 60, "#3a2a5e", r); return o.replace(/stroke="#3a2418"/g, 'stroke="#15102a"'); }
function bubbleTent(x, by, s) { return wP("M" + (x - 26 * s) + " " + by + "a" + 26 * s + " " + 26 * s + " 0 0 1 " + 52 * s + " 0z", "#ffe7a8", 2.4) + wP("M" + (x - 26 * s) + " " + by + "a" + 26 * s + " " + 26 * s + " 0 0 1 " + 52 * s + " 0", "none", 0) + wL("M" + (x - 18 * s) + " " + (by - 18 * s) + "q8 -8 18 -8", "#fff", 2.4, ' opacity=".9"') + wR(x - 6 * s, by - 16 * s, 12 * s, 16 * s, "#ffb84a", 1.8); }
function starsMid() {
  var o = tent(80, 254).replace(/#2b2220/, "#1c1530") + wP("M250 254l10 -16 10 16z", "#ff8a1f", 1.8);
  o += '<g class="wfire">' + wP("M252 250q8 -26 8 -34q8 12 8 34z", "#ffd23f", 0) + wP("M256 250q4 -14 4 -20q6 8 4 20z", "#fff3c4", 0) + '</g>' + wE(260, 254, 40, 6, "rgba(255,190,90,.35)", 0);
  o += bubbleTent(420, 254, 1.1) + bubbleTent(500, 254, 0.9) + bubbleTent(570, 254, 1);
  var d = "M380 200"; for (var i = 1; i <= 10; i++) d += " Q" + (380 + i * 24 - 12) + " " + (210 + (i % 2) * 4) + " " + (380 + i * 24) + " 200";
  o += wL(d, "#15102a", 1.4);
  for (i = 0; i < 10; i++) o += wC(392 + i * 24, 207, 2.6, i % 3 ? "#ffd98a" : "#ff9ad5", 0, ' class="wtw" style="animation-delay:' + (i * 0.3) + 's"');
  return o.replace(/stroke="#3a2418"/g, 'stroke="#15102a"');
}
function starsNear() {
  var o = wHill(248, [[7, 2, 0.7], [4, 3, 2.2]], "#2b2350", "#7d6fc8");
  o += wL("M620 230l-12 30M620 230l12 30M620 230v30", "#c9c3e8", 2.4) + wP("M600 214l40 -16 4 8 -40 16z", "#4a3f80", 2.2) + wC(642, 202, 5, "#9fd8ff", 1.6);
  o += wP("M180 238q4 -10 14 -10h14l8 -8 2 10q6 4 2 8z", "#c46a2a", 2) + wC(212, 226, 1.6, "#ffe36a", 0) + wP("M180 236q-14 -2 -20 -14q10 0 20 8", "#c46a2a", 2);
  return o.replace(/stroke="#3a2418"/g, 'stroke="#15102a"');
}
function starsRoad() { return (wR(-2, GY, WW + 4, 40, "#221c40", 0) + wL("M0 " + GY + "H" + WW, "#15102a", 3) + wL("M0 " + (GY + 4) + "H" + WW, "#5e52a0", 2, ' opacity=".6"')); }

/* ---------- PETRA ---------- */
function petraFar() {
  var o = "", wv = [[16, 1, 0.9], [9, 3, 2.4], [5, 6, 0.4]];
  o += wHill(120, wv, "#e9a08a", "#f7c3b0", 2.4);
  ["#d9826e", "#f0b29a", "#c97a72", "#e9a08a", "#d9826e"].forEach(function (c, i) { var b = 140 + i * 22, q = "M0 312"; for (var x = 0; x <= WW; x += 8) q += " L" + x + " " + r1(wY(x, b, wv) + Math.sin(x / 37 + i) * 4); o += wP(q + " L" + WW + " 312Z", c, 0); });
  return o;
}
function tholos(cx, y, w, h, c) {
  var o = wR(cx - w / 2, y, w, h, c, 2.2);
  for (var i = 0; i < 4; i++) o += wR(cx - w / 2 + 4 + i * (w - 12) / 3, y + 3, 4, h - 6, "rgba(58,36,24,.15)", 0);
  return o + wP("M" + (cx - w / 2 - 3) + " " + y + "Q" + cx + " " + (y - h * 0.6) + " " + (cx + w / 2 + 3) + " " + y + "Z", c, 2.2) + wR(cx - 4, y - h * 0.5 - 12, 8, 10, c, 1.8) + wE(cx, y - h * 0.5 - 15, 6, 5, c, 1.8);
}
function treasury(cx, by) {
  var c = "#f2a48c", s = "#d9826e", o = "";
  o += wP("M" + (cx - 150) + " " + by + "V60Q" + (cx - 140) + " 10 " + (cx - 80) + " 16Q" + cx + " -4 " + (cx + 90) + " 14Q" + (cx + 150) + " 16 " + (cx + 152) + " 70V" + by + "Z", "#e58f78", 2.8);
  o += wR(cx - 96, 30, 192, by - 30, s, 2.4);
  /* upper order */
  o += tholos(cx, 70, 46, 46, c);
  o += wR(cx - 90, 82, 40, 34, c, 2.2) + wR(cx + 50, 82, 40, 34, c, 2.2) + wP("M" + (cx - 90) + " 82h40v-16z", c, 2.2) + wP("M" + (cx + 90) + " 82h-40v-16z", c, 2.2);
  [-84, -64, 58, 78].forEach(function (d) { o += wR(cx + d, 88, 6, 26, "rgba(58,36,24,.18)", 0); });
  o += wR(cx - 96, 116, 192, 10, c, 2.2);
  /* pediment + entablature */
  o += wP("M" + (cx - 52) + " 140L" + cx + " 120L" + (cx + 52) + " 140Z", c, 2.2) + wR(cx - 96, 140, 192, 14, c, 2.2);
  for (var k = 0; k < 12; k++) o += wC(cx - 86 + k * 15.6, 147, 2.2, s, 0);
  /* six columns and the door */
  [-84, -60, -30, 22, 52, 76].forEach(function (d) { o += wR(cx + d, 162, 12, by - 170, c, 2) + wR(cx + d - 3, 154, 18, 8, c, 1.8); });
  o += wP("M" + (cx - 12) + " " + (by - 8) + "V186h24V" + (by - 8) + "z", "#4a1e22", 2.4);
  o += wR(cx - 100, by - 8, 200, 8, c, 2.2);
  return o;
}
function monastery(cx, by) {
  var c = "#ecb38c", o = wP("M" + (cx - 130) + " " + by + "V80Q" + (cx - 120) + " 36 " + (cx - 60) + " 40Q" + cx + " 24 " + (cx + 70) + " 38Q" + (cx + 130) + " 40 " + (cx + 130) + " 90V" + by + "Z", "#dd9a74", 2.8);
  o += wR(cx - 90, 62, 180, by - 62, c, 2.4) + tholos(cx, 92, 50, 40, c);
  o += wP("M" + (cx - 90) + " 100h50v-16zM" + (cx + 90) + " 100h-50v-16z", c, 2.2) + wR(cx - 90, 132, 180, 10, c, 2.2);
  [-80, -50, 40, 70].forEach(function (d) { o += wR(cx + d, 148, 10, by - 150, "rgba(58,36,24,.16)", 0); });
  o += wP("M" + (cx - 14) + " " + by + "V172h28V" + by + "z", "#4a1e22", 2.4);
  return o;
}
function petraMid() { return treasury(200, 254) + monastery(590, 254); }
function petraNear() {
  var o = "";
  o += wP("M0 " + (GY + 2) + "V80Q20 60 30 90L44 " + (GY + 2) + "Z", "#c46a5e", 2.6) + wP("M800 " + (GY + 2) + "V70Q780 56 768 92L752 " + (GY + 2) + "Z", "#c46a5e", 2.6);
  o += wL("M10 120q10 6 22 2M6 170q12 6 26 0", "#e8957f", 3) + wL("M790 120q-10 6 -22 2M794 180q-12 6 -26 0", "#e8957f", 3);
  o += wR(300, GY - 46, 90, 46, "#c08a5a", 2.4) + wP("M292 " + (GY - 46) + "h106l-8 -16h-90z", "#e0312b", 2.2);
  [["#e0312b", "#ffd23f", "#1fd1c1"], ["#2b4fa8", "#ff8a1f", "#fff6ea"], ["#7b5cff", "#ff3d8b", "#ffd23f"], ["#19a35a", "#f4f1ea", "#e0312b"]].forEach(function (b, i) {
    var x = 314 + i * 18, y = GY - 46;
    o += wR(x, y - 30, 12, 30, "#f4f1ea", 1.8, 3) + wR(x + 1.5, y - 10, 9, 8, b[0], 0) + wR(x + 1.5, y - 18, 9, 8, b[1], 0) + wR(x + 1.5, y - 26, 9, 8, b[2], 0) + wR(x + 3, y - 36, 6, 6, "#8a5a3b", 1.4);
  });
  var dx = 560, dy = GY;
  o += wP("M" + (dx - 22) + " " + (dy - 16) + "q0 -14 14 -14h22q10 0 10 12v6z", "#9a8a80", 2.2) + wL("M" + (dx - 16) + " " + (dy - 12) + "v12M" + (dx - 8) + " " + (dy - 12) + "v12M" + (dx + 12) + " " + (dy - 12) + "v12M" + (dx + 18) + " " + (dy - 12) + "v12", WI, 3);
  o += wP("M" + (dx + 18) + " " + (dy - 26) + "l8 -14 4 2 -2 10 10 6 -4 8z", "#9a8a80", 2.2) + wP("M" + (dx + 22) + " " + (dy - 40) + "l-2 -10 4 8M" + (dx + 26) + " " + (dy - 40) + "l2 -10 0 10", "none", 2) + wR(dx - 14, dy - 32, 24, 6, "#e0312b", 1.6);
  return o;
}
function petraRoad() {
  var o = wR(-2, GY, WW + 4, 40, "#efc0a6", 0) + wL("M0 " + GY + "H" + WW, WI, 3), r = wRng(12);
  for (var i = 0; i < 30; i++) o += wE(r() * 790 + 5, GY + 8 + r() * 26, 2 + r() * 4, 1.5 + r() * 2, "#d99a82", 1.2);
  return o;
}
function petraNightNear() {
  var o = "";
  for (var row = 0; row < 3; row++) for (var x = 20 + row * 14; x < 790; x += 30) { var y = GY - 4 - row * 4; o += wR(x - 5, y - 10, 10, 11, "#ffe2a8", 1.4) + wE(x, y - 7, 3, 3.5, "#ffb84a", 0, ' class="wcand" style="animation-delay:' + ((x * 7 + row * 13) % 17) / 10 + 's"'); }
  return o;
}

/* ---------- actors that move across a scene ---------- */
function taxiSVG(c) { return '<svg viewBox="0 0 120 56" width="120" height="56">' + wP("M8 40v-12q0-6 6-7l14-2 12-12h40l14 13 14 3q6 1 6 7v10z", c || "#ffd23f", 2.8) + wP("M44 18l8-9h24l10 10z", "#bfe6f5", 2.2) + wR(54, 2, 18, 7, "#fff", 2, 2) + wTx(63, 8, "تاكْسي", 6, WI) + wR(8, 26, 106, 4, "#2b2234", 0) + '<g class="wwheel">' + wC(32, 42, 10, "#2b2234", 2.6) + wC(32, 42, 4, "#ccc", 1.6) + wL("M32 34v16", "#888", 1.4) + '</g><g class="wwheel">' + wC(92, 42, 10, "#2b2234", 2.6) + wC(92, 42, 4, "#ccc", 1.6) + wL("M92 34v16", "#888", 1.4) + '</g>' + wC(112, 30, 3, "#fff6a8", 1.4) + '</svg>'; }
function busSVG() { return '<svg viewBox="0 0 150 64" width="150" height="64">' + wP("M6 50V12q0-6 6-6h118q10 0 14 12l2 32z", "#f4f1ea", 2.8) + wR(6, 30, 140, 5, "#1f8a4c", 0) + [14, 38, 62, 86, 110].map(function (x) { return wR(x, 12, 20, 14, "#9fd0ec", 2, 2); }).join("") + wP("M134 12h6q4 0 6 10v6h-12z", "#9fd0ec", 2) + '<g class="wwheel">' + wC(34, 52, 10, "#2b2234", 2.6) + wC(34, 52, 4, "#ccc", 1.6) + '</g><g class="wwheel">' + wC(118, 52, 10, "#2b2234", 2.6) + wC(118, 52, 4, "#ccc", 1.6) + '</g></svg>'; }
function birdsSVG(c) { return '<svg viewBox="0 0 90 40" width="90" height="40">' + [[10, 20], [34, 10], [58, 24], [76, 12]].map(function (p, i) { return '<g class="wflap" style="animation-delay:' + i * 0.12 + 's">' + wL("M" + (p[0] - 8) + " " + p[1] + "q4 -6 8 0q4 -6 8 0", c || WI, 2.6) + '</g>'; }).join("") + '</svg>'; }
function chariotSVG() { return '<svg viewBox="0 0 150 70" width="150" height="70">' + wP("M18 46q-6 -18 10 -26h24q10 -12 20 -6l-6 10 4 6q-2 6 -10 6l-6 10z", "#f4f1ea", 2.4) + wL("M24 46l-8 18M34 46l4 18M52 46l8 18M60 44l-4 20", WI, 3.4) + wL("M66 28l40 12", WI, 2.4) + wP("M96 30h30v16h-30z", "#c0392b", 2.4) + wP("M104 30v-18h10v18", "#f1c27d", 2.2) + wC(109, 8, 6, "#f1c27d", 2) + wP("M102 4q7 -8 14 0z", "#d9a441", 1.8) + '<g class="wwheel">' + wC(112, 52, 13, "#8a5a3b", 2.6) + wL("M99 52h26M112 39v26", WI, 1.8) + '</g></svg>'; }
function fishSVG() { var o = '<svg viewBox="0 0 120 40" width="120" height="40">'; [[14, 14, "#ffd23f"], [44, 26, "#ff8a1f"], [70, 12, "#1fd1c1"], [96, 24, "#ff3d8b"]].forEach(function (f) { o += wP("M" + (f[0] - 10) + " " + f[1] + "q10 -9 20 0q-10 9 -20 0z", f[2], 1.8) + wP("M" + (f[0] - 10) + " " + f[1] + "l-6 -5v10z", f[2], 1.6) + wC(f[0] + 5, f[1] - 1, 1.2, WI, 0); }); return o + '</svg>'; }
function turtleSVG() { return '<svg viewBox="0 0 70 40" width="70" height="40">' + wP("M18 28l-10 6M50 28l10 6M18 14l-10 -6M50 14l12 -4", "none", 5) + wL("M18 28l-10 6M50 28l10 6M18 14l-10 -6M50 14l12 -4", "#8fd07f", 3) + wE(34, 21, 18, 12, "#3a9a5a", 2.4) + wP("M26 21l8 -7 8 7 -8 7z", "#2c7a46", 1.4) + wE(56, 20, 6, 5, "#8fd07f", 2) + wC(58, 18, 1.2, WI, 0) + '</svg>'; }
function sailSVG() { return '<svg viewBox="0 0 80 70" width="80" height="70">' + wP("M10 54h60l-8 10h-44z", "#f4f1ea", 2.4) + wL("M40 54V6", WI, 2.4) + wP("M42 8l26 42h-26z", "#ff3d8b", 2.2) + wP("M38 14l-22 36h22z", "#fff6ea", 2.2) + '</svg>'; }
function camelSVG() {
  var leg = function (x, cls) { return '<g class="' + cls + '">' + wL("M" + x + " 44v22", WI, 5) + wL("M" + x + " 44v22", "#d9a96a", 2.6) + '</g>'; };
  return '<svg viewBox="0 0 90 72" width="90" height="72">' + leg(22, "wlegA") + leg(30, "wlegB") + leg(54, "wlegA") + leg(62, "wlegB") + wP("M14 46q-4 -20 14 -22q6 -14 18 -6q10 -10 22 4q8 4 6 24z", "#d9a96a", 2.6) + wP("M70 34q10 -20 6 -30q10 -4 14 4l-4 6q-4 8 -8 24z", "#d9a96a", 2.4) + wC(83, 7, 1.4, WI, 0) + wR(28, 22, 30, 8, "#e0312b", 2, 3) + wP("M32 22v-14q0 -4 6 -4h4q6 0 6 4v14", "#f4f1ea", 2) + wC(42, 0, 5, "#a8683c", 1.8) + wP("M36 -2q6 -6 12 0v4h-12z", "url(#wck)", 1.4) + '</svg>';
}
function jeepSVG() { return '<svg viewBox="0 0 130 64" width="130" height="64">' + wP("M6 48v-16q0-4 4-4h40l10 -16h30l10 16h18q6 0 6 6v14z", "#f4f1ea", 2.8) + wP("M62 14l-8 14h34l-6 -14z", "#bfe6f5", 2) + wR(10, 32, 40, 4, "#c0392b", 0) + wC(24, 22, 6, "#f1c27d", 2) + wC(40, 20, 6, "#a8683c", 2) + wP("M18 18q6 -8 12 0zM34 16q6 -8 12 0z", "#e0312b", 1.6) + '<g class="wwheel">' + wC(30, 50, 11, "#2b2234", 2.6) + wC(30, 50, 4, "#ccc", 1.4) + wL("M30 41v18", "#777", 1.2) + '</g><g class="wwheel">' + wC(102, 50, 11, "#2b2234", 2.6) + wC(102, 50, 4, "#ccc", 1.4) + wL("M102 41v18", "#777", 1.2) + '</g></svg>'; }
function dustSVG() { return '<svg viewBox="0 0 60 40" width="60" height="40" class="wdust">' + wC(46, 26, 10, "rgba(255,200,160,.8)", 0) + wC(30, 22, 12, "rgba(255,200,160,.6)", 0) + wC(12, 26, 9, "rgba(255,200,160,.4)", 0) + '</svg>'; }
function carriageSVG() { return '<svg viewBox="0 0 150 70" width="150" height="70">' + wP("M96 46q-4 -18 10 -24h20q10 -12 18 -4l-4 10q-4 6 -10 6l-6 12z", "#5a3825", 2.4) + wL("M104 46l-4 18M114 46l2 18M126 44l4 20M134 44l-2 20", WI, 3.2) + wL("M60 34l40 4", WI, 2.4) + wP("M14 22h50v22h-50z", "#e0312b", 2.4) + wP("M10 22q30 -20 58 0z", "#ffd23f", 2.2) + wC(36, 16, 6, "#f1c27d", 2) + '<g class="wwheel">' + wC(26, 50, 12, "#8a5a3b", 2.4) + wL("M14 50h24M26 38v24", WI, 1.6) + '</g><g class="wwheel">' + wC(54, 52, 10, "#8a5a3b", 2.4) + wL("M44 52h20M54 42v20", WI, 1.6) + '</g></svg>'; }
function shootSVG() { return '<svg viewBox="0 0 120 60" width="120" height="60" class="wshoot">' + '<path d="M4 4L110 54" stroke="url(#wsh)" stroke-width="3" stroke-linecap="round"/>' + wC(110, 54, 3, "#fff", 0) + '</svg>'; }
function finchSVG() { return '<svg viewBox="0 0 40 30" width="40" height="30">' + '<g class="wflap">' + wP("M16 14q-10 -12 -16 -8q6 8 16 12z", "#e86a8e", 1.8) + '</g>' + wE(20, 16, 10, 7, "#ef7fa0", 2) + wP("M29 14l7 2 -7 2z", "#d9a441", 1.4) + wC(25, 14, 1.4, WI, 0) + '</svg>'; }

/* ---------- places ---------- */
var PL = {
  amman: { n: "Amman", ar: "عَمّان", ic: "home", sky: "linear-gradient(180deg,#6f86ef 0%,#b98ae0 38%,#ff9fa0 66%,#ffd3a0 100%)", sun: "sun", tint: "#fff3ee", bg: "#d6a9c4",
    L: [ammanFar, ammanMid, ammanNear, ammanRoad], A: [[taxiSVG(), "ltr", 9, 0, 0.03], [busSVG(), "rtl", 13, 3, 0.07], [birdsSVG("#5b3d6e"), "ltr", 24, 2, 0.7]],
    say: "Amman is built on hills, so streets climb and houses stack like boxes. Downtown has the Roman theatre, the Citadel above it, and sweet shops everywhere.",
    words: [["عَمّان", "Amman"], ["تاكْسي", "taxi"], ["كْنافِة", "knafeh"], ["فَلافِل", "falafel"], ["قَهْوِة", "coffee"], ["المُدَرَّج", "the (Roman) theatre"], ["جَبَل القَلْعَة", "Citadel Hill"], ["بَسِّة", "cat"], ["عَلَم", "flag"]] },
  jerash: { n: "Jerash", ar: "جَرَش", ic: "flag", sky: "linear-gradient(180deg,#ffb35c 0%,#ffd88f 45%,#fff1cf 100%)", sun: "sun", tint: "#fdf6e4", bg: "#a9bb6a",
    L: [jerashFar, jerashMid, jerashNear, jerashRoad], A: [[chariotSVG(), "ltr", 8, 1, 0.03], [birdsSVG("#6a4128"), "rtl", 26, 4, 0.72]],
    say: "Jerash is one of the best-kept Roman cities anywhere: Hadrian's Arch, the oval plaza and a long street of columns among olive groves.",
    words: [["جَرَش", "Jerash"], ["قَوْس", "arch"], ["عَواميد", "columns"], ["زيتون", "olives"], ["حْصان", "horse"], ["شارِع", "street"], ["حِجارَة", "stones"], ["قَديم", "old"]] },
  deadsea: { n: "Dead Sea", ar: "البَحِر المَيِّت", ic: "drop", sky: "linear-gradient(180deg,#a99ae6 0%,#e8b6d2 50%,#ffe1bd 100%)", sun: "sun", tint: "#f2f1fb", bg: "#b08ac6",
    L: [deadFar, deadMid, deadNear, deadRoad], A: [[birdsSVG("#6a4f80"), "ltr", 30, 0, 0.75]],
    say: "The lowest place on land. The water is so salty that you float without trying, and people cover themselves in its mud.",
    words: [["البَحِر المَيِّت", "the Dead Sea"], ["مِلِح", "salt"], ["طين", "mud"], ["بِعوم", "he floats"], ["مَيِّة", "water"], ["وَعِل", "ibex"], ["شَمْسِيِّة", "umbrella"], ["شوب", "hot (weather)"]] },
  aqaba: { n: "Aqaba", ar: "العَقَبَة", ic: "sun", sky: "linear-gradient(180deg,#3fb6f0 0%,#8fd9ff 55%,#d9f6ff 100%)", sun: "sun", tint: "#ecfbfa", bg: "#e7978a",
    L: [aqabaFar, aqabaMid, aqabaNear, aqabaRoad], A: [[fishSVG(), "ltr", 12, 0, -0.02], [turtleSVG(), "rtl", 18, 5, -0.03], [sailSVG(), "rtl", 34, 2, 0.24], [birdsSVG("#fff"), "ltr", 22, 6, 0.74]],
    say: "Jordan's only city on the sea. The Red Sea here has coral reefs full of fish, right off the beach.",
    words: [["العَقَبَة", "Aqaba"], ["بَحِر", "sea"], ["سَمَك", "fish"], ["مَرْجان", "coral"], ["فْلوكِة", "small boat"], ["سَلَحْفِة", "turtle"], ["نَخْلِة", "palm tree"], ["بِسْبَح", "he swims"]] },
  rum: { n: "Wadi Rum", ar: "وادي رَم", ic: "map", sky: "linear-gradient(180deg,#4aa8e8 0%,#9fd0f0 40%,#ffd2a0 80%,#ffb27a 100%)", sun: "sun", tint: "#fff1e8", bg: "#e07a52",
    L: [rumFar, rumMid, rumNear, rumRoad], A: [[camelSVG(), "rtl", 30, 0, 0.03], [camelSVG(), "rtl", 30, 1.6, 0.03], [jeepSVG() , "ltr", 9, 4, 0.02], [birdsSVG("#7a3a20"), "ltr", 32, 1, 0.8]],
    say: "A desert valley of red sand and huge sandstone mountains. Bedouin families host visitors in goat-hair tents with sweet tea.",
    words: [["وادي رَم", "Wadi Rum"], ["جَمَل", "camel"], ["رَمِل", "sand"], ["جَبَل", "mountain"], ["بيت شَعَر", "Bedouin tent"], ["شاي", "tea"], ["مَها", "oryx"], ["صَحْرا", "desert"]] },
  stars: { n: "Wadi Rum by night", ar: "رَم بِاللّيل", ic: "moon", sky: "linear-gradient(180deg,#07082a 0%,#1b1650 45%,#4a2f74 85%,#7a4a7a 100%)", sun: "moon", night: 1, tint: "#efeefb", bg: "#3a2a5e",
    L: [starsFar, starsMid, starsNear, starsRoad], A: [[shootSVG(), "shoot", 6, 1, 0.62], [shootSVG(), "shoot", 9, 4, 0.7]],
    say: "With no city lights, the desert sky is full of stars and the Milky Way. Camps light fires and people stay up to watch shooting stars.",
    words: [["نُجوم", "stars"], ["قَمَر", "moon"], ["سَما", "sky"], ["نار", "fire"], ["شِهاب", "shooting star"], ["ليل", "night"], ["حُصْني", "fox"], ["بَرْد", "cold"]] },
  petra: { n: "Petra", ar: "البَتْرا", ic: "star", sky: "linear-gradient(180deg,#ff9f8a 0%,#ffc9b3 50%,#fff0e2 100%)", sun: "sun", tint: "#fdf0ef", bg: "#d9826e",
    L: [petraFar, petraMid, petraNear, petraRoad], A: [[carriageSVG(), "rtl", 14, 0, 0.03], [finchSVG(), "ltr", 16, 3, 0.66], [finchSVG(), "ltr", 19, 7, 0.58]],
    say: "The rose-red city, carved into the cliffs by the Nabataeans more than 2,000 years ago. A wonder of the world.",
    words: [["البَتْرا", "Petra"], ["الخَزْنِة", "the Treasury"], ["الدّير", "the Monastery"], ["السّيق", "the Siq (canyon)"], ["حْمار", "donkey"], ["صَخِر", "rock"], ["قَنّينِة رَمِل", "sand bottle"], ["حِلْو", "beautiful"]] },
  petranight: { n: "Petra by Night", ar: "البَتْرا بِاللّيل", ic: "moon", sky: "linear-gradient(180deg,#090b2a 0%,#1d1a4e 60%,#3c2a5e 100%)", sun: "moon", night: 1, dim: 1, tint: "#efeefb", bg: "#5a3a4a",
    L: [petraFar, petraMid, petraNightNear, petraRoad], A: [[shootSVG(), "shoot", 8, 2, 0.66]],
    say: "On some nights the path to the Treasury is lit by hundreds of candles in paper bags, and music plays in the dark.",
    words: [["شَمْعَة", "candle"], ["ضَوّ", "light"], ["ليل", "night"], ["هادي", "quiet"], ["موسيقى", "music"], ["عَتْمِة", "darkness"], ["نُجوم", "stars"]] }
};
var PL_ORDER = ["amman", "jerash", "deadsea", "aqaba", "rum", "stars", "petra", "petranight"];
function plOpen(id) { return rankOf(S.xp) >= PLACE_RANK[id]; }
function plLatest() { var r = rankOf(S.xp), best = "amman"; PL_ORDER.forEach(function (id) { if (PLACE_RANK[id] <= r) best = id; }); return best; }
function plCur() { return S.place && S.place !== "auto" && PL[S.place] && plOpen(S.place) ? S.place : plLatest(); }
function plNext() { var r = rankOf(S.xp); for (var i = 0; i < PL_ORDER.length; i++) if (PLACE_RANK[PL_ORDER[i]] > r) return PL_ORDER[i]; return null; }

/* ---------- scene builder ---------- */
var WCACHE = {};
function wTile(id, li) {
  var key = id + li; if (WCACHE[key]) return WCACHE[key];
  return (WCACHE[key] = PL[id].L[li]());
}
function wDefs() {
  if ($("#wdefs")) return;
  var d = document.createElement("div");
  d.innerHTML = '<svg id="wdefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<filter id="wpaper" x="-2%" y="-6%" width="104%" height="114%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d"/><feFlood flood-color="#fff8ec"/><feComposite in2="d" operator="in" result="edge"/><feOffset in="d" dy="4" result="o"/><feFlood flood-color="#3a2418" flood-opacity=".3"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="edge"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<linearGradient id="wsh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
    '<pattern id="wck" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><rect width="2" height="2" fill="#e0312b"/><rect x="2" y="2" width="2" height="2" fill="#e0312b"/></pattern>' +
    '<radialGradient id="wglow"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs></svg>';
  document.body.appendChild(d.firstChild);
}
function wSky(P, k) {
  var o = "";
  if (P.night) {
    var r = wRng(77), st = "";
    for (var i = 0; i < 90; i++) { var x = r() * 100, y = r() * 62, s = r() < 0.12 ? 2.2 : 1 + r(); st += '<circle cx="' + r1(x) + '%" cy="' + r1(y) + '%" r="' + r1(s) + '" fill="#fff" class="' + (i % 3 ? "" : "wtw") + '" style="animation-delay:' + r1(r() * 3) + 's"/>'; }
    o += '<svg class="wstars" width="100%" height="100%" aria-hidden="true">' + (P.dim ? "" : '<ellipse cx="55%" cy="30%" rx="62%" ry="9%" fill="rgba(190,170,255,.18)" transform="rotate(-18 500 90)"/><ellipse cx="55%" cy="30%" rx="40%" ry="4%" fill="rgba(255,230,255,.16)" transform="rotate(-18 500 90)"/>') + st + '</svg>';
    o += '<svg class="wcel moon" viewBox="0 0 60 60" style="width:' + 54 * k + 'px"><path d="M34 8a22 22 0 1 0 18 30a18 18 0 1 1 -18 -30z" fill="#fff6d8" stroke="#3a2418" stroke-width="2.5"/></svg>';
  } else {
    o += '<svg class="wcel sun" viewBox="0 0 100 100" style="width:' + 110 * k + 'px"><circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.22)"/><circle cx="50" cy="50" r="34" fill="rgba(255,255,255,.3)"/><circle cx="50" cy="50" r="24" fill="#fff4c2" stroke="' + WI + '" stroke-width="3"/></svg>';
    var cl = '<svg viewBox="0 0 800 120" width="' + 800 * k + '" height="' + 120 * k + '">' + [[90, 50, 1], [330, 30, 0.8], [560, 64, 1.1], [720, 26, 0.7]].map(function (c) { var x = c[0], y = c[1], s = c[2]; return '<g filter="url(#wpaper)">' + wP("M" + (x - 40 * s) + " " + (y + 14 * s) + "a14 14 0 0 1 10 -22a20 20 0 0 1 36 -8a16 16 0 0 1 30 10a12 12 0 0 1 4 20z", "#fff", 2.4) + '</g>'; }).join("") + '</svg>';
    o += '<div class="wclouds"><div class="ws" style="animation-duration:220s">' + cl + cl + cl + '</div></div>';
  }
  return o;
}
function sceneHTML(id, h, opt) {
  wDefs(); opt = opt || {};
  var P = PL[id], k = h / WH, tw = WW * k, sp = [170, 90, 44, 16];
  var o = '<div class="wscene w-' + id + (P.night ? " wnight" : "") + (P.dim ? " wdim" : "") + (opt.pop ? " wpop" : "") + '" data-place="' + id + '" style="height:' + h + 'px;--k:' + k.toFixed(3) + ';background:' + P.sky + '" role="img" aria-label="' + esc(P.n) + ' scene">';
  o += wSky(P, k);
  P.L.forEach(function (fn, i) {
    var t = '<svg viewBox="0 0 ' + WW + ' ' + WH + '" width="' + r1(tw) + '" height="' + h + '" aria-hidden="true"><g filter="url(#wpaper)">' + wTile(id, i) + '</g></svg>';
    o += '<div class="wl wl' + i + '" style="animation-delay:' + (i * 0.12) + 's"><div class="ws" style="animation-duration:' + sp[i] + 's">' + t + t + t + '</div></div>';
    if (i === 2 && !opt.noRun) o += runnerHTML(k, id);
  });
  if (P.dim) o += '<div class="wglowc"></div>';
  P.A.forEach(function (a) {
    var y = a[4], cls = a[1];
    o += '<div class="wa ' + cls + '" style="animation-duration:' + a[2] + 's;animation-delay:-' + a[3] + 's;bottom:' + (cls === "shoot" ? "auto" : (y * 100).toFixed(1) + "%") + ';' + (cls === "shoot" ? "top:" + ((1 - y) * 60).toFixed(0) + "%;" : "") + '"><div class="wai" style="transform:scale(' + (k * (y > 0.5 ? 0.55 : 1)).toFixed(2) + ')">' + a[0] + (a[0].indexOf("jeep") >= 0 ? "" : "") + '</div></div>';
  });
  o += '<div class="wgrain"></div>';
  if (!opt.noTag) o += '<div class="wtag"><b>' + esc(P.n) + '</b> <span class="ar">' + P.ar + '</span></div>';
  return o + '</div>';
}
function runnerHTML(k, id) {
  var A = S.av || AV0, ah = 92 * k, pet = A.pet && A.pet !== "none" ? '<div class="wpet" style="width:' + r1(46 * k) + 'px">' + petSVG(A.pet) + '</div>' : "";
  var gd = (typeof guideArt === "function") ? '<div class="wguide" style="width:' + r1(64 * k) + 'px">' + guideArt("happy", "", S.guide) + '</div>' : "";
  return '<div class="wrunner" style="bottom:' + r1((WH - GY - 6) * k) + 'px;height:' + r1(ah) + 'px">' + pet + '<div class="wbody" style="width:' + r1(ah / 1.5) + 'px">' + avatarSVG(A, "run") + '</div></div>' + gd + '<div class="wbub" hidden></div>';
}

/* ---------- interaction: tap the scene for words, avatar jumps ---------- */
var WSTATE = { i: {} };
function wTap(sc) {
  var id = sc.getAttribute("data-place"), P = PL[id]; if (!P) return;
  var i = WSTATE.i[id] = ((WSTATE.i[id] == null ? -1 : WSTATE.i[id]) + 1) % P.words.length, w = P.words[i];
  var b = sc.querySelector(".wbub"), body = sc.querySelector(".wbody");
  if (body) { body.classList.remove("wjump"); void body.offsetWidth; body.classList.add("wjump"); }
  if (b) { b.hidden = false; b.innerHTML = '<span class="ar">' + w[0] + '</span><small>' + esc(w[1]) + '</small>'; b.classList.remove("in"); void b.offsetWidth; b.classList.add("in"); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove("in"); }, 2600); }
  FX.play("pop");
  try { speak(w[0]); } catch (e) { }
}
document.addEventListener("click", function (e) { var sc = e.target.closest && e.target.closest(".wscene"); if (sc && !e.target.closest("a,button")) wTap(sc); });
var WIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) { es.forEach(function (en) { en.target.classList.toggle("paused", !en.isIntersecting); }); }) : null;
function wWatch(root) { if (!WIO) return; $$(".wscene", root || document).forEach(function (s) { WIO.observe(s); }); }

/* ---------- app background follows your place ---------- */
function wBgSVG(id) {
  var P = PL[id], c = P.bg;
  return '<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">' + wTile(id, 0).replace(/filter="[^"]*"/g, "") + '</svg>';
}
function applyPlace() {
  var id = plCur();
  document.body.setAttribute("data-place", id);
  var bg = $("#wbg");
  if (!bg) { bg = document.createElement("div"); bg.id = "wbg"; bg.setAttribute("aria-hidden", "true"); document.body.insertBefore(bg, document.body.firstChild); }
  if (bg.getAttribute("data-p") !== id) { bg.setAttribute("data-p", id); bg.innerHTML = '<div class="wbg-sky" style="background:' + PL[id].sky + '"></div>' + wBgSVG(id); }
  document.documentElement.style.setProperty("--ptint", PL[id].tint);
}

/* ---------- home banner ---------- */
function worldBanner() {
  var id = plCur(), P = PL[id], nx = plNext(), mob = window.innerWidth < 560;
  var prog = "";
  if (nx) { var need = PLACE_RANK[nx] * RANK_XP - S.xp, pc = Math.max(4, Math.min(100, 100 - need / ((PLACE_RANK[nx] - PLACE_RANK[plLatest()]) * RANK_XP) * 100)); prog = '<div class="wnext"><span>Next stop: <b>' + esc(PL[nx].n) + '</b> <span class="ar">' + PL[nx].ar + '</span></span><div class="bar"><i style="width:' + pc.toFixed(0) + '%"></i></div><small>' + need + ' XP to go</small></div>'; }
  else prog = '<div class="wnext"><span>You have travelled all of Jordan. <b>Ya nashmi!</b></span></div>';
  return '<div class="card wcard"><div class="wtop"><div><span class="k">Jordan Journey · stop ' + (PL_ORDER.indexOf(plLatest()) + 1) + ' of ' + PL_ORDER.length + '</span><h2>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2></div><div class="row"><a class="btn sm ghost" href="#avatar">' + ic("face") + 'Avatar</a><a class="btn sm" href="#journey">' + ic("map") + 'Map</a></div></div>' +
    sceneHTML(id, mob ? 200 : 250) + '<p class="wtip">' + ic("speaker") + 'Tap the scene to hear the words of ' + esc(P.n) + '.</p>' + prog + '</div>';
}

/* ---------- journey view: map + every place ---------- */
var JPOS = { amman: [35.93, 31.95], jerash: [35.89, 32.28], deadsea: [35.5, 31.5], aqaba: [35.0, 29.53], rum: [35.42, 29.58], stars: [35.75, 29.45], petra: [35.44, 30.33], petranight: [35.75, 30.3] };
function jxy(ll) { return [(ll[0] - 34.8) * 62, (33.5 - ll[1]) * 70]; }
var JORDAN = [[35.55, 32.68], [35.78, 32.74], [36.07, 32.52], [36.48, 32.38], [36.84, 32.31], [38.79, 33.37], [39.3, 32.23], [38.98, 32.0], [37.0, 31.5], [37.99, 30.5], [37.67, 30.34], [37.5, 29.99], [36.75, 29.86], [36.5, 29.5], [36.07, 29.19], [34.96, 29.36], [35.0, 29.6], [35.13, 30.0], [35.28, 30.5], [35.44, 31.0], [35.47, 31.3], [35.52, 31.8], [35.55, 32.3]];
function jMap() {
  var pts = JORDAN.map(function (p) { var q = jxy(p); return r1(q[0]) + "," + r1(q[1]); }).join(" ");
  var o = '<svg class="jmap" viewBox="-10 -10 310 320" role="img" aria-label="Map of Jordan with your journey"><polygon points="' + pts + '" fill="#f6e3c4" stroke="' + WI + '" stroke-width="3" stroke-linejoin="round" filter="url(#wpaper)"/>';
  o += '<path d="M' + jxy([35.5, 31.8]).map(r1).join(" ") + 'Q' + jxy([35.45, 31.55]).map(r1).join(" ") + ' ' + jxy([35.4, 31.15]).map(r1).join(" ") + 'L' + jxy([35.5, 31.15]).map(r1).join(" ") + 'Q' + jxy([35.6, 31.5]).map(r1).join(" ") + ' ' + jxy([35.56, 31.8]).map(r1).join(" ") + 'Z" fill="#7fd6de" stroke="' + WI + '" stroke-width="2"/>';
  o += '<path d="M' + jxy([34.9, 29.3]).map(r1).join(" ") + 'L' + jxy([35.0, 29.55]).map(r1).join(" ") + '" stroke="#1fb5c9" stroke-width="8" stroke-linecap="round"/>';
  var route = PL_ORDER.map(function (id) { return jxy(JPOS[id]).map(r1).join(" "); });
  o += '<path d="M' + route.join(" L") + '" fill="none" stroke="#e0312b" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" class="jroute"/>';
  var cur = plCur();
  PL_ORDER.forEach(function (id, i) {
    var q = jxy(JPOS[id]), op = plOpen(id);
    o += '<g class="jpin' + (op ? "" : " lock") + (id === cur ? " cur" : "") + '" data-jp="' + id + '" style="animation-delay:' + (0.2 + i * 0.08) + 's;transform-origin:' + r1(q[0]) + 'px ' + r1(q[1]) + 'px" tabindex="0" role="button" aria-label="' + esc(PL[id].n) + (op ? "" : " (locked)") + '">' +
      wP("M" + r1(q[0]) + " " + r1(q[1]) + "c-10 -12 -12 -18 -12 -22a12 12 0 0 1 24 0c0 4 -2 10 -12 22z", op ? (id === cur ? "#ff3d8b" : "#ffd23f") : "#c9b9c9", 2.4) + '<text x="' + r1(q[0]) + '" y="' + r1(q[1] - 18) + '" text-anchor="middle" font-size="11" font-weight="800" font-family="Baloo Bhaijaan 2,sans-serif" fill="' + WI + '">' + (i + 1) + '</text></g>';
  });
  return o + '</svg>';
}
VIEWS.journey = function () {
  var cur = plCur(), mob = window.innerWidth < 560;
  var cards = PL_ORDER.map(function (id, i) {
    var P = PL[id], op = plOpen(id), items = [];
    Object.keys(AV_ITEMS).forEach(function (c) { AV_ITEMS[c].forEach(function (it) { if (it[2] === "place " + id) items.push(it[1]); }); });
    return '<div class="card jcard' + (op ? "" : " lock") + (id === cur ? " cur" : "") + '" id="jc-' + id + '"><div class="jthumb" style="background:' + P.sky + '">' + (op ? sceneHTML(id, 96, { noRun: true, noTag: true }) : '<div class="jlock">' + ic("lock") + '</div>') + '</div><div class="jinfo"><span class="k">Stop ' + (i + 1) + ' · rank ' + (PLACE_RANK[id] + 1) + ' (' + esc(RANKS_EN[PLACE_RANK[id]]) + ')</span><h3>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h3><p>' + esc(P.say) + '</p>' +
      (items.length ? '<p class="jit">' + ic("gift") + 'Unlocks: ' + esc(items.join(", ")) + '</p>' : "") +
      (op ? (id === cur ? '<span class="pill">You are here</span>' : '<button class="btn sm" data-goto="' + id + '">' + ic("map") + 'Go here</button>') : '<span class="pill">' + ic("lock") + ' Reach ' + (PLACE_RANK[id] * RANK_XP) + ' XP</span>') + '</div></div>';
  }).join("");
  return '<h1>Jordan Journey <span class="ar" style="font-size:1.2rem">رِحْلِة الأُرْدُن</span></h1><p>Every rank takes you somewhere new. Each place has its own scene, words to learn, outfits and a pet to unlock, and it repaints the app around you.</p>' +
    '<div class="card jtop"><div id="jScene">' + sceneHTML(cur, mob ? 210 : 300, { pop: true }) + '</div><p class="wtip">' + ic("speaker") + 'Tap the scene: your guide says the words of the place.</p><div class="jwords">' + PL[cur].words.map(function (w) { return '<button class="chipb" data-w="' + esc(w[0]) + '"><span class="ar">' + w[0] + '</span> <small>' + esc(w[1]) + '</small></button>'; }).join("") + '</div></div>' +
    '<div class="jgrid"><div class="card jmapc"><h2>' + ic("route") + 'Your route</h2>' + jMap() + '<p class="k" style="text-align:center">Pins pop up as you rank up. Tap one to jump to it.</p></div><div class="jlist">' + cards + '</div></div>';
};
VIEWS.journey.after = function () {
  wWatch(MAIN);
  MAIN.onclick = function (e) {
    var g = e.target.closest("[data-goto]"); if (g) { S.place = g.getAttribute("data-goto"); save(); applyPlace(); FX.play("flip"); travelShow(S.place, null, function () { route(); }); return; }
    var p = e.target.closest("[data-jp]"); if (p) { var id = p.getAttribute("data-jp"), c = $("#jc-" + id); if (c) { c.scrollIntoView({ behavior: "smooth", block: "center" }); c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash"); } return; }
    var w = e.target.closest("[data-w]"); if (w) { try { speak(w.getAttribute("data-w")); } catch (x) { } FX.play("tap"); }
  };
  cleanup = function () { MAIN.onclick = null; };
};

/* ---------- travel: the pop-up book opens on your new place ---------- */
function travelShow(id, r, done) {
  wDefs();
  var P = PL[id], old = $("#travel"); if (old) old.remove();
  var items = [];
  Object.keys(AV_ITEMS).forEach(function (c) { AV_ITEMS[c].forEach(function (it) { if (it[2] === "place " + id) items.push([c, it]); }); });
  var t = document.createElement("div"); t.id = "travel"; t.setAttribute("role", "dialog"); t.setAttribute("aria-modal", "true");
  var w = Math.min(window.innerWidth - 24, 760), h = Math.round(Math.min(300, w * 0.42));
  t.innerHTML = '<div class="tbook"><div class="tcover"><span class="ar">' + P.ar + '</span></div><div class="tpage">' + sceneHTML(id, h, { pop: true }) + '</div>' +
    '<div class="ttxt">' + (r != null ? '<span class="k">Rank up! ' + esc(RANKS_EN[r]) + ' <span class="ar">' + esc(RANKS[r]) + '</span></span>' : '<span class="k">Travelling to</span>') +
    '<h2>' + (r != null ? "Welcome to " : "") + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2><p>' + esc(P.say) + '</p>' +
    (items.length ? '<div class="tun">' + items.map(function (x) { var o = {}; o[x[0]] = x[1][0]; return '<div class="unl-i"><div class="unl-a">' + (x[0] === "pet" ? petSVG(x[1][0]) : avatarSVG(Object.assign({}, S.av, o), "wave", "headcrop")) + '</div><small>' + esc(x[1][1]) + '</small></div>'; }).join("") + '</div>' : "") +
    '<button class="btn pink" id="tGo">' + (r != null ? "Yalla, explore!" : "Let's go") + '</button></div></div>';
  document.body.appendChild(t);
  FX.play("flip"); setTimeout(function () { FX.play(r != null ? "level" : "pop"); }, 700);
  if (r != null) setTimeout(function () { confetti(90); }, 900);
  var close = function () { t.classList.add("out"); setTimeout(function () { t.remove(); applyPlace(); if (done) done(); }, 320); };
  $("#tGo").onclick = close;
  t.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  setTimeout(function () { $("#tGo") && $("#tGo").focus(); }, 900);
}
var _lvW = levelUp;
levelUp = function (r) {
  var id = null; PL_ORDER.forEach(function (p) { if (PLACE_RANK[p] === r) id = p; });
  if (id && (!S.place || S.place === "auto" || true)) { S.place = "auto"; save(); travelShow(id, r, function () { if (location.hash === "#home" || !location.hash) route(); }); }
  else _lvW(r);
};

/* ---------- wiring into the app ---------- */
SFX.paper = function (t) { noise(t, 0.09, 0.1, "bandpass", 2600, null, 1200); noise(t + 0.06, 0.06, 0.06, "highpass", 5000); };
HAPT.paper = 8;
var _apW = applyPrefs;
applyPrefs = function () {
  _apW.apply(this, arguments);
  S.av = Object.assign({}, AV0, S.g === "f" && !S.av ? { hair: "long" } : {}, S.av || {});
  S.avGot = S.avGot || {};
  applyPlace();
};
var _homeW = VIEWS.home;
VIEWS.home = function () { return worldBanner() + _homeW.apply(this, arguments); };
VIEWS.home.after = function () { if (_homeW.after) _homeW.after.apply(this, arguments); wWatch(MAIN); };
var _barW = bar;
bar = function () { _barW.apply(this, arguments); avCheckUnlocks(); var p = plCur(); if (document.body.getAttribute("data-place") !== p) applyPlace(); };
if (typeof NAV !== "undefined") {
  try {
    NAV.forEach(function (g) {
      if (g[0] === "Learn" || g.t === "Learn") (g[1] || g.items).splice(1, 0, ["journey", "Jordan Journey", "map"]);
      if (g[0] === "You" || g.t === "You") (g[1] || g.items).splice(0, 0, ["avatar", "My avatar", "face"]);
    });
  } catch (e) { }
}
