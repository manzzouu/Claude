/* THE JORDAN MAP, the centre of the journey.
   A pixel-art board of Jordan, tilted in 3D like a diorama, drawn with the same pixel engine as the streets:
   desert, the green north, the Jordan Valley, the Dead Sea, Wadi Rum's red mountains, roads and towns.
   - Drag to look around, pinch / wheel / + and - to zoom, 3D button to lay it flat.
   - Zooming in reveals more: landmarks and names, then castles, palms, camels, a balloon over Wadi Rum,
     and finally a live window into the street of the stop you are looking at.
   - Every stop is reached by its own vehicle with your avatar on board: bus, taxi, shared van, plane,
     the old Hejaz train, camel, jeep, and on foot with the candles. Each one teaches its Arabic word.
   - Finishing a chapter plays the trip to the next stop the next time you open the map. */
"use strict";

var ATL = { Q: 3, CK: 1.5, UP: 3, OX: -8, OY: -6, UW: 300, UH: 318, cv: null, spr: {}, cam: null, keep: null, seen: 0, raf: 0, trav: null };
ATL.PW = ATL.UW * ATL.Q; ATL.PH = ATL.UH * ATL.Q;
ICONS.plus = "M12 5v14M5 12h14"; ICONS.minus = "M5 12h14"; ICONS.fit = "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"; ICONS.cube = "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5";
function atP(ll) { var u = jxy(ll); return [(u[0] - ATL.OX) * ATL.Q, (u[1] - ATL.OY) * ATL.Q]; }
function atC(ll) { var u = jxy(ll); return [(u[0] - ATL.OX) * ATL.CK, (u[1] - ATL.OY) * ATL.CK]; }
function atRnd(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function atIn(pt, poly) { var x = pt[0], y = pt[1], c = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function atReduced() { try { return moReduced(); } catch (e) { return false; } }

/* ---------- the stops and the legs between them ---------- */
var ATL_V = {
  bus: { n: "Bus", ar: "باص", say: ["يَلّا عَالباص!", "Let's take the bus!"], z: 2.1, sp: 150 },
  taxi: { n: "Taxi", ar: "تاكْسي", say: ["تاكْسي، لَوْ سَمَحِت!", "Taxi, please!"], z: 2.6, sp: 110 },
  van: { n: "Shared van", ar: "سِرْفيس", say: ["بِالسِّرْفيس لَلْبَحِر المَيِّت", "By shared van to the Dead Sea"], z: 2.0, sp: 150 },
  plane: { n: "Plane", ar: "طَيّارَة", say: ["طايْرين عَالعَقَبَة!", "Flying to Aqaba!"], z: 1.25, sp: 330, fly: 1 },
  train: { n: "Train", ar: "قِطار", say: ["القِطار وِصِل!", "The train is here!"], z: 2.2, sp: 120 },
  camel: { n: "Camel", ar: "جَمَل", say: ["عَالجَمَل، شْوَيّ شْوَيّ", "By camel, nice and slow"], z: 2.6, sp: 70 },
  jeep: { n: "Jeep", ar: "جيب", say: ["الجيب جاهِز، يَلّا!", "The jeep is ready, let's go!"], z: 1.9, sp: 160 },
  walk: { n: "On foot", ar: "مَشي", say: ["بِنِمْشي مَعَ الشُّموع", "We walk with the candles"], z: 3, sp: 55 },
  bike: { n: "Bicycle", ar: "بِسِكْليت", say: ["عَالبِسِكْليت، يَلّا!", "By bike, let's go!"], z: 2.6, sp: 90 },
  horse: { n: "Horse", ar: "حْصان", say: ["عَالحْصان، شْوَيّ شْوَيّ", "On horseback, nice and easy"], z: 2.8, sp: 80 }
};
/* one colour per kind of transport, used for its route line and its tag */
var ATL_VC = { bus: "#2f9a54", taxi: "#e0a800", van: "#ff7a1f", plane: "#3d7bff", train: "#8a4a2a", camel: "#c8843a", jeep: "#e0312b", walk: "#ff3d8b", bike: "#7b5cff", horse: "#a0603a" };
var ATL_LEGS = [
  { v: "bus", w: [[35.93, 31.95], [35.9, 32.12], [35.84, 32.38], [35.85, 32.55]] },
  { v: "taxi", w: [[35.85, 32.55], [35.9, 32.44], [35.89, 32.28]] },
  { v: "van", w: [[35.89, 32.28], [35.77, 32.12], [35.66, 31.92], [35.58, 31.7], [35.5, 31.5]] },
  { v: "plane", w: [[35.5, 31.5], [35.42, 31.0], [35.2, 30.3], [35.0, 29.53]] },
  { v: "train", w: [[35.0, 29.53], [35.12, 29.7], [35.3, 29.66], [35.42, 29.58]] },
  { v: "camel", w: [[35.42, 29.58], [35.55, 29.47], [35.75, 29.45]] },
  { v: "jeep", w: [[35.75, 29.45], [35.73, 29.75], [35.56, 30.08], [35.44, 30.33]] },
  { v: "walk", w: [[35.44, 30.33], [35.6, 30.36], [35.75, 30.3]] }
];
function atPath(w) {
  var P = w.map(atP), out = [];
  for (var k = 0; k < P.length - 1; k++) {
    var p0 = P[Math.max(0, k - 1)], p1 = P[k], p2 = P[k + 1], p3 = P[Math.min(P.length - 1, k + 2)];
    for (var t = 0; t < 1; t += 0.05) {
      var t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(function (j) { return 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3); }));
    }
  }
  out.push(P[P.length - 1]);
  var cum = [0]; for (var q = 1; q < out.length; q++) cum.push(cum[q - 1] + Math.hypot(out[q][0] - out[q - 1][0], out[q][1] - out[q - 1][1]));
  return { pts: out, cum: cum, len: cum[cum.length - 1] };
}
function atLegPts(i) { var L = ATL_LEGS[i]; if (!L.pts) { var q = atPath(L.w); L.pts = q.pts; L.cum = q.cum; L.len = q.len; } return L; }
/* a gentle curve between any two points, for trips off the main route */
function atArc(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], k = 0.14; return atPath([a, [(a[0] + b[0]) / 2 - dy * k, (a[1] + b[1]) / 2 + dx * k], b]); }
function atKm(a, b) { return Math.hypot((a[0] - b[0]) * 94.6, (a[1] - b[1]) * 111); }
function atAt(L, d, rev) {
  if (rev) d = L.len - d;
  d = Math.max(0, Math.min(L.len, d));
  var c = L.cum, lo = 0, hi = c.length - 1;
  while (hi - lo > 1) { var m = (lo + hi) >> 1; if (c[m] <= d) lo = m; else hi = m; }
  var a = L.pts[lo], b = L.pts[hi], f = (d - c[lo]) / Math.max(0.001, c[hi] - c[lo]);
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, (b[0] - a[0]) * (rev ? -1 : 1)];
}

/* ---------- pixel sprites (drawn once, upscaled so they stay crisp under the 3D camera) ---------- */
function atSpr(key, w, h, fn, noOut) {
  if (ATL.spr[key]) return ATL.spr[key];
  var g = new PX(w, h); fn(g); if (!noOut) pxOutline(g, 0.6);
  var U = 4, big = new PX(w * U, h * U); big.g.imageSmoothingEnabled = false; big.g.drawImage(g.c, 0, 0, w * U, h * U);
  return ATL.spr[key] = { u: big.url(), w: w, h: h };
}
function atImg(s, k, cls) { k = k || 2; return '<img class="' + (cls || "") + '" src="' + s.u + '" width="' + s.w * k + '" height="' + s.h * k + '" alt="" draggable="false">'; }
function atFlag(g, x, y) { g.vl(x, y, y + 14, "#8a8494"); g.r(x + 1, y, 8, 2, "#1d1d22"); g.r(x + 1, y + 2, 8, 2, "#ffffff"); g.r(x + 1, y + 4, 8, 2, "#1f8a4a"); g.poly([[x + 1, y], [x + 5, y + 3], [x + 1, y + 6]], "#d8262c"); g.p(x + 2, y + 3, "#ffffff"); }
var ATL_LM = {
  amman: [34, 30, function (g) { g.dome(17, 29, 16, 9, "#c9a26a"); g.dith(3, 22, 28, 7, "#b48d58"); g.r(7, 18, 20, 3, "#efe3c6"); g.r(7, 20, 20, 1, "#cdbb94");
    [10, 20].forEach(function (x) { g.r(x, 6, 4, 12, "#f6ecd6"); g.vl(x + 3, 6, 17, "#d8c8a4"); g.r(x - 1, 4, 6, 2, "#e6d6b2"); }); g.r(9, 2, 16, 2, "#efe3c6"); g.r(16, 13, 2, 5, "#e6d6b2"); atFlag(g, 28, 4); }],
  irbid: [34, 26, function (g) { g.disc(6, 13, 5, "#7f9a4a"); g.dith(2, 9, 9, 8, "#9cb860"); g.r(5, 17, 2, 8, "#6b4a30");
    [[11, 11, 8, 14, "#f4ead2"], [19, 6, 7, 19, "#efe0c0"], [26, 13, 7, 12, "#f8f0dc"]].forEach(function (b) { g.r(b[0], b[1], b[2], b[3], b[4]); for (var y = b[1] + 2; y < b[1] + b[3] - 3; y += 4) for (var x = b[0] + 1; x < b[0] + b[2] - 1; x += 3) g.r(x, y, 2, 2, "#5f8aa6"); g.r(b[0] + 1, b[1] - 2, 3, 2, "#2b2d3a"); });
    g.dome(22, 6, 3, 3, "#2f9a54"); g.vl(22, 1, 3, "#e7c03a"); g.r(0, 25, 34, 1, "#b48d58"); }],
  jerash: [36, 26, function (g) { g.r(3, 8, 30, 18, "#e9cf9c"); g.dith(3, 9, 30, 16, "#dcbd86"); g.r(2, 6, 32, 2, "#f4e2b8"); g.r(2, 4, 32, 2, "#e9cf9c");
    g.r(15, 14, 6, 12, "#6b4a30"); g.dome(18, 14, 3, 3, "#6b4a30"); g.r(5, 17, 4, 9, "#6b4a30"); g.dome(7, 17, 2, 2, "#6b4a30"); g.r(27, 17, 4, 9, "#6b4a30"); g.dome(29, 17, 2, 2, "#6b4a30");
    [11, 24].forEach(function (x) { g.r(x, 8, 2, 18, "#f6e6c0"); }); g.r(0, 25, 36, 1, "#b48d58"); }],
  deadsea: [36, 22, function (g) { g.ell(18, 15, 17, 6, "#4fbad0"); g.dith(4, 12, 28, 6, "#7fd6e4"); g.r(12, 12, 10, 3, "#f1c27d"); g.disc(24, 12, 2, "#f1c27d"); g.r(23, 10, 3, 1, "#3a2418"); g.r(13, 11, 6, 1, "#ff3d8b"); g.r(8, 13, 4, 1, "#f1c27d");
    g.vl(4, 1, 14, "#8a8494"); g.dome(4, 4, 6, 3, "#ff3d8b"); g.r(1, 3, 2, 2, "#ffffff"); g.r(6, 3, 2, 2, "#ffffff"); g.dome(31, 17, 4, 4, "#ffffff"); g.dith(28, 14, 6, 3, "#dfe8ea"); }],
  aqaba: [34, 28, function (g) { g.r(0, 22, 34, 6, "#38b6d6"); g.dith(0, 23, 34, 4, "#7fd6e4"); g.r(0, 21, 34, 2, "#f2dcaa");
    [[7, 4], [16, 8]].forEach(function (p) { g.line(p[0], 21, p[0] + 2, p[1] + 2, "#8a5a2b"); g.line(p[0] + 1, 21, p[0] + 3, p[1] + 2, "#a0703a"); var x = p[0] + 2, y = p[1]; g.line(x, y, x - 6, y + 4, "#2f9a54"); g.line(x, y, x + 6, y + 4, "#2f9a54"); g.line(x, y, x - 4, y - 3, "#4cc25a"); g.line(x, y, x + 5, y - 2, "#4cc25a"); g.p(x, y + 1, "#7a3a1e"); });
    g.r(23, 13, 9, 8, "#ffd23f"); g.poly([[22, 13], [27, 8], [33, 13]], "#e0312b"); g.r(26, 16, 3, 5, "#8a5a2b"); }],
  rum: [36, 30, function (g) { g.poly([[1, 29], [5, 8], [12, 5], [26, 4], [32, 9], [35, 29]], "#d0683a"); g.dith(3, 10, 30, 18, "#bb5630"); for (var x = 7; x < 32; x += 4) g.vl(x, 8, 27, "#a84a2a"); g.r(9, 5, 18, 2, "#ea8c56");
    g.r(3, 24, 13, 5, "#2b2d33"); g.poly([[3, 24], [9, 20], [16, 24]], "#3a3d44"); g.r(5, 25, 2, 1, "#f4f1ea"); g.r(10, 25, 2, 1, "#f4f1ea"); g.r(0, 29, 36, 1, "#c98a4a"); }],
  stars: [34, 28, function (g) { [[3, 3], [11, 1], [20, 4], [29, 2], [25, 9], [6, 9]].forEach(function (s, i) { g.p(s[0], s[1], i % 2 ? "#ffd23f" : "#ffffff"); }); g.r(2, 16, 18, 10, "#2b2d33"); g.poly([[1, 16], [11, 10], [21, 16]], "#3a3d44"); for (var x = 3; x < 20; x += 4) g.r(x, 18, 2, 1, "#c8322f");
    g.r(9, 20, 4, 6, "#ffb347"); g.line(25, 26, 27, 18, "#8a8494"); g.line(31, 26, 27, 18, "#8a8494"); g.line(24, 14, 31, 18, "#e6e8ee"); g.r(29, 16, 3, 3, "#9aa0ae"); g.disc(25, 25, 2, "#ff8a1f"); g.p(25, 22, "#ffd23f"); }],
  petra: [32, 32, function (g) { g.r(0, 0, 32, 32, "#d99a86"); g.dith(0, 0, 32, 32, "#c77f6c"); g.r(5, 17, 22, 15, "#e8b4a0"); g.poly([[4, 17], [16, 11], [28, 17]], "#e8b4a0"); g.poly([[7, 16], [16, 12], [25, 16]], "#d08a76");
    [7, 12, 19, 24].forEach(function (x) { g.r(x, 18, 2, 13, "#f3cdbb"); }); g.r(14, 21, 4, 10, "#7a3a2e"); g.r(10, 2, 12, 9, "#e8b4a0"); g.dome(16, 4, 3, 3, "#f3cdbb"); [11, 15, 19].forEach(function (x) { g.r(x, 5, 2, 6, "#f3cdbb"); }); g.r(0, 31, 32, 1, "#b06a58"); }],
  petranight: [34, 22, function (g) { g.r(6, 0, 22, 14, "#3c2a5e"); g.dith(6, 0, 22, 14, "#4a3670"); g.poly([[5, 6], [17, 1], [29, 6]], "#4a3670"); g.r(14, 8, 6, 6, "#1d1a3e");
    for (var r = 0; r < 3; r++) for (var x = 1 + r; x < 34; x += 4) { g.r(x, 15 + r * 2, 2, 2, "#ffcf6a"); g.p(x, 14 + r * 2, "#fff3c0"); } }, 1]
};
function atLm(id) { var d = ATL_LM[id]; return atSpr("lm-" + id, d[0], d[1], d[2]); }
var ATL_DEC = {
  castle: [26, 16, function (g) { g.dome(13, 16, 13, 5, "#b48d58"); g.r(4, 5, 18, 9, "#d8c29a"); g.dith(4, 6, 18, 8, "#c8b088"); for (var x = 4; x < 22; x += 3) g.r(x, 3, 2, 2, "#d8c29a"); g.r(2, 2, 5, 12, "#cdb68c"); g.r(19, 2, 5, 12, "#cdb68c"); g.r(11, 9, 4, 5, "#5a4030"); g.p(6, 7, "#5a4030"); g.p(21, 7, "#5a4030"); }],
  pine: [9, 14, function (g) { g.poly([[4.5, 0], [9, 11], [0, 11]], "#3f7a45"); g.dith(1, 4, 7, 6, "#5a9a58"); g.r(4, 11, 2, 3, "#6b4a30"); }],
  palm: [13, 18, function (g) { g.line(6, 17, 7, 5, "#8a5a2b"); g.line(7, 17, 8, 5, "#a0703a"); g.line(7, 4, 1, 8, "#2f9a54"); g.line(7, 4, 13, 8, "#2f9a54"); g.line(7, 4, 3, 0, "#4cc25a"); g.line(7, 4, 12, 1, "#4cc25a"); g.p(7, 5, "#7a3a1e"); }],
  boat: [24, 18, function (g) { g.poly([[1, 12], [23, 12], [19, 17], [5, 17]], "#f4f1ea"); g.r(5, 14, 15, 1, "#e0312b"); g.vl(12, 1, 12, "#8a5a2b"); g.poly([[13, 1], [21, 11], [13, 11]], "#ffffff"); g.poly([[11, 3], [11, 11], [5, 11]], "#ffd23f"); }],
  balloon: [20, 30, function (g) { g.disc(10, 9, 9, "#ff3d8b"); [[3, "#ffd23f"], [10, "#7b5cff"], [16, "#ffd23f"]].forEach(function (s) { g.ell(s[0], 9, 2, 8, s[1]); }); g.dith(2, 2, 16, 4, "#ff7ab0"); g.poly([[3, 14], [17, 14], [12, 20], [8, 20]], "#ff3d8b"); g.line(8, 20, 8, 24, "#5a4030"); g.line(12, 20, 12, 24, "#5a4030"); g.r(7, 24, 6, 5, "#a0703a"); g.r(8, 23, 2, 1, "#f1c27d"); }],
  cloud: [40, 16, function (g) { g.dome(12, 14, 10, 7, "#ffffff"); g.dome(24, 14, 12, 11, "#ffffff"); g.dome(33, 14, 7, 5, "#ffffff"); g.r(2, 13, 36, 2, "#e6eef8"); }],
  plane: [44, 20, function (g) { g.ell(22, 11, 19, 4, "#f4f1ea"); g.r(4, 11, 36, 1, "#d8dadf"); g.r(6, 12, 32, 1, "#e0312b"); g.poly([[3, 10], [1, 2], [7, 2], [10, 9]], "#e0312b"); g.r(1, 2, 6, 1, "#1d1d22"); g.poly([[16, 12], [28, 12], [22, 19], [18, 19]], "#d8dadf");
    for (var x = 13; x < 34; x += 3) g.p(x, 9, "#5f8aa6"); g.r(36, 8, 3, 2, "#9ccbe0"); g.ell(41, 11, 1, 5, "#c9ccd8"); }],
  train: [70, 24, function (g) { var wh = function (x) { g.disc(x, 19, 3, "#c8322f"); g.disc(x, 19, 1, "#2a2430"); };
    g.r(1, 6, 28, 11, "#7a4a2a"); g.r(1, 5, 28, 2, "#5a3420"); for (var x = 3; x < 27; x += 5) g.r(x, 8, 3, 4, "#ffd27a"); g.r(1, 15, 28, 2, "#3a2418"); wh(7); wh(23);
    g.r(31, 15, 2, 2, "#3a3d44"); g.r(34, 9, 24, 8, "#2f5a3a"); g.r(34, 9, 24, 1, "#4a8a5a"); g.r(56, 3, 12, 14, "#2f5a3a"); g.r(58, 5, 7, 5, "#ffd27a"); g.r(55, 2, 14, 2, "#1d1d22"); g.r(38, 2, 4, 7, "#1d1d22"); g.r(37, 1, 6, 2, "#3a3d44"); g.dome(48, 9, 3, 2, "#c8a23a");
    g.r(34, 15, 34, 2, "#1d1d22"); wh(40); wh(48); wh(62); g.poly([[33, 17], [30, 21], [36, 21]], "#c8322f"); }],
  bike: [22, 16, function (g) { [4, 17].forEach(function (x) { g.disc(x, 11, 4, "#2a2430"); g.disc(x, 11, 3, "#f4f1ea"); g.disc(x, 11, 1, "#8a8494"); }); g.line(4, 11, 9, 5, "#e0312b"); g.line(9, 5, 15, 5, "#e0312b"); g.line(15, 5, 17, 11, "#e0312b"); g.line(9, 5, 11, 11, "#e0312b"); g.line(11, 11, 4, 11, "#e0312b"); g.line(15, 5, 15, 2, "#2a2430"); g.hl(14, 17, 2, "#2a2430"); g.hl(8, 11, 4, "#2a2430"); }],
  tent: [20, 12, function (g) { g.r(1, 4, 18, 8, "#2b2d33"); g.poly([[0, 4], [10, 0], [20, 4]], "#3a3d44"); for (var x = 2; x < 18; x += 4) g.r(x, 6, 2, 1, "#c8322f"); g.r(8, 7, 4, 5, "#ffb347"); }]
};
function atDec(k) { var d = ATL_DEC[k]; return atSpr("dec-" + k, d[0], d[1], d[2]); }

/* ---------- the board itself ---------- */
function atBoard() {
  if (ATL.cv) return ATL.cv;
  var W = Math.round(ATL.UW * ATL.CK), H = Math.round(ATL.UH * ATL.CK) + 16, g = new PX(W, H), x = g.g, R = atRnd(11);
  var C = function (a) { return a.map(atC); }, poly = C(JORDAN);
  var sea = C([[35.0, 29.6], [34.96, 29.36], [34.97, 29.18], [34.86, 29.08], [34.76, 29.32], [34.86, 29.64]]);
  var path = function (pts, dx, dy) { x.beginPath(); pts.forEach(function (p, i) { x[i ? "lineTo" : "moveTo"](p[0] + (dx || 0), p[1] + (dy || 0)); }); x.closePath(); };
  var shift = function (pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); };
  /* soft shadow on the table, then the thick earth sides, then the top */
  x.save(); x.filter = "blur(5px)"; x.fillStyle = "rgba(42,35,64,.32)"; path(poly, 6, 15); x.fill(); path(sea, 6, 15); x.fill(); x.restore();
  for (var d = 10; d >= 1; d--) { g.poly(shift(poly, 0, d), d > 7 ? "#6e4b2e" : d > 3 ? "#8c6340" : "#b07d4c"); g.poly(shift(sea, 0, d), d > 5 ? "#1d5f78" : "#2a7f9c"); }
  for (var s = 0; s < 40; s++) { var e = poly[Math.floor(R() * poly.length)]; g.p(e[0] + (R() - 0.5) * 6, e[1] + 4 + R() * 5, "#5a3c24"); }
  g.poly(sea, "#38b6d6");
  x.save(); path(sea); x.clip(); g.dith4(0, Math.round(sea[5][1]) - 4, 60, 120, "#5ccbe2"); for (var w = 0; w < 26; w++) { var wx = 2 + R() * 40, wy = sea[5][1] + R() * 110; g.hl(wx, wx + 3, wy, "#c9f1f8"); } x.restore();
  g.poly(poly, "#efd59d");
  x.save(); path(poly); x.clip();
  g.dith4(0, 0, W, H, "#e3c387");
  for (var i = 0; i < 2600; i++) g.p(R() * W, R() * H, ["#f7e4b5", "#dcb978", "#e9cf96", "#d6b070"][i % 4]);
  var zone = function (ll, base, dc, sp) { var pts = C(ll); x.save(); path(pts); x.clip(); var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys), x1 = Math.max.apply(0, xs), y1 = Math.max.apply(0, ys); g.r(x0, y0, x1 - x0 + 1, y1 - y0 + 1, base); g.dith(x0, y0, x1 - x0 + 1, y1 - y0 + 1, dc); if (sp) for (var k = 0; k < (x1 - x0) * (y1 - y0) / 18; k++) g.p(x0 + R() * (x1 - x0), y0 + R() * (y1 - y0), sp); x.restore(); return pts; };
  var inZone = function (pts, n, fn) { var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys), x1 = Math.max.apply(0, xs), y1 = Math.max.apply(0, ys), k = 0, guard = 0; while (k < n && guard++ < n * 30) { var p = [x0 + R() * (x1 - x0), y0 + R() * (y1 - y0)]; if (atIn(p, pts)) { fn(p[0], p[1]); k++; } } };
  /* eastern sand dunes */
  for (var dn = 0; dn < 160; dn++) { var dx = atC([36.4, 0])[0] + R() * (W - atC([36.4, 0])[0]), dy = R() * H; g.hl(dx, dx + 4, dy, "#d9b673"); g.hl(dx + 1, dx + 3, dy - 1, "#f8e6b8"); }
  /* black basalt desert in the northeast */
  var har = zone([[36.85, 32.3], [37.4, 32.6], [38.3, 33.15], [38.75, 32.7], [38.0, 32.25], [37.2, 32.0], [36.7, 32.05]], "#9a8a7a", "#7f6f62", "#4a3f3a");
  /* highlands, the south ridge, Wadi Araba, Wadi Rum, the Petra mountains */
  zone([[35.62, 31.4], [35.82, 31.42], [35.8, 30.9], [35.66, 30.5], [35.55, 30.2], [35.42, 30.25], [35.5, 30.8], [35.55, 31.2]], "#e2b57c", "#d4a066");
  zone([[35.13, 30.0], [35.28, 30.5], [35.44, 31.0], [35.47, 31.2], [35.4, 31.1], [35.25, 30.5], [35.08, 30.0], [35.0, 29.62]], "#f6e3b4", "#ecd29a");
  var sh = zone([[35.32, 30.05], [35.5, 30.15], [35.6, 30.55], [35.5, 30.62], [35.36, 30.45]], "#d99a86", "#c77f6c");
  inZone(sh, 16, function (a, b) { g.dome(a, b, 3, 3, "#b9685a"); g.p(a - 1, b - 2, "#efb4a0"); });
  var rum = zone([[35.25, 29.48], [35.62, 29.42], [35.68, 29.72], [35.5, 29.85], [35.28, 29.75]], "#e7a46a", "#d98a52");
  inZone(rum, 22, function (a, b) { var w2 = 2 + Math.round(R() * 3); g.r(a - w2, b - 4, w2 * 2, 4, "#c8643a"); g.r(a - w2, b - 4, w2 * 2, 1, "#f0a070"); g.r(a + w2 - 1, b - 3, 1, 3, "#a84a2a"); });
  /* the green north and the Jordan Valley */
  zone([[35.55, 32.68], [35.66, 32.66], [35.62, 32.2], [35.6, 31.85], [35.53, 31.82], [35.55, 32.3]], "#9fcf6a", "#86bd56");
  var hi = zone([[35.66, 32.66], [36.1, 32.55], [36.2, 32.2], [36.0, 31.9], [35.75, 31.75], [35.62, 31.9], [35.62, 32.2]], "#bcd47e", "#a3c466");
  inZone(hi, 70, function (a, b) { g.disc(a, b, 1, "#4f8f45"); g.p(a, b - 1, "#7fbf62"); g.p(a, b + 2, "#3c6e35"); });
  /* water: Jordan River, Yarmouk, Dead Sea, Mujib, Azraq oasis */
  var line = function (ll, c, wd) { var p = C(ll); for (var k = 0; k < p.length - 1; k++) { g.line(p[k][0], p[k][1], p[k + 1][0], p[k + 1][1], c); if (wd) g.line(p[k][0] + 1, p[k][1], p[k + 1][0] + 1, p[k + 1][1], c); } };
  line([[35.57, 32.68], [35.59, 32.5], [35.56, 32.35], [35.58, 32.15], [35.55, 31.98], [35.56, 31.8]], "#2f93c0", 1);
  line([[35.58, 32.69], [35.7, 32.7], [35.85, 32.72]], "#2f93c0");
  line([[35.56, 31.47], [35.68, 31.48], [35.8, 31.44], [35.9, 31.46]], "#3f8fb0");
  line([[35.55, 31.08], [35.62, 31.05], [35.72, 31.0]], "#3f8fb0");
  var ds = C([[35.5, 31.8], [35.56, 31.8], [35.58, 31.6], [35.56, 31.35], [35.52, 31.12], [35.45, 31.12], [35.44, 31.4], [35.47, 31.62]]);
  g.poly(shift(ds, 0, 1), "#f4f6f1"); g.poly(ds, "#4fbad0"); x.save(); path(ds); x.clip(); g.dith(0, ds[0][1], W, 90, "#6fcfe0"); x.restore();
  var az = atC([36.82, 31.84]); g.disc(az[0], az[1], 5, "#7fbf62"); g.disc(az[0], az[1], 3, "#4fbad0");
  /* roads */
  var road = function (ll) { var p = C(ll); for (var k = 0; k < p.length - 1; k++) { var a = p[k], b = p[k + 1]; g.line(a[0], a[1], b[0], b[1], "#8a8494"); g.line(a[0], a[1] + 1, b[0], b[1] + 1, "#6e6a78"); var n = Math.hypot(b[0] - a[0], b[1] - a[1]); for (var t = 2; t < n; t += 6) g.p(a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n, "#fff3c0"); } };
  road([[35.93, 31.95], [35.99, 31.5], [36.0, 31.0], [35.85, 30.6], [35.73, 30.19], [35.5, 29.9], [35.2, 29.68], [35.0, 29.53]]);
  road([[35.93, 31.95], [35.8, 31.72], [35.7, 31.18], [35.6, 30.84], [35.53, 30.53], [35.44, 30.33]]);
  road([[35.56, 31.8], [35.53, 31.3], [35.42, 30.9], [35.2, 30.4], [35.05, 29.8], [35.0, 29.53]]);
  road([[35.93, 31.95], [35.9, 32.12], [35.89, 32.28], [35.85, 32.55]]);
  road([[35.93, 31.95], [36.09, 32.07], [36.21, 32.34], [36.85, 32.32], [37.6, 32.6], [38.6, 33.2]]);
  road([[36.09, 32.07], [36.5, 31.95], [36.82, 31.84], [37.5, 31.4]]);
  /* towns */
  var town = function (ll, n, r) { var c = atC(ll); for (var k = 0; k < n; k++) { var a = c[0] + (R() - 0.5) * r * 2, b = c[1] + (R() - 0.5) * r * 1.6; g.r(a, b + 1, 3, 2, "#b9a98e"); g.r(a, b, 3, 2, R() < 0.15 ? "#ffd27a" : "#fbf6ea"); } };
  town([35.93, 31.95], 70, 9); town([36.09, 32.07], 26, 5); town([35.85, 32.55], 34, 6); town([35.89, 32.28], 14, 4); town([35.73, 32.04], 12, 3); town([35.8, 31.72], 12, 3);
  town([35.7, 31.18], 10, 3); town([35.6, 30.84], 7, 3); town([35.73, 30.19], 12, 4); town([35.0, 29.53], 22, 5); town([36.21, 32.34], 10, 3); town([35.44, 30.33], 6, 2);
  /* compass */
  var cp = atC([38.2, 30.95]); g.disc(cp[0], cp[1], 7, "#f8ecd0"); g.poly([[cp[0], cp[1] - 9], [cp[0] + 3, cp[1]], [cp[0] - 3, cp[1]]], "#e0312b"); g.poly([[cp[0], cp[1] + 9], [cp[0] + 3, cp[1]], [cp[0] - 3, cp[1]]], "#8a8494"); g.p(cp[0], cp[1], "#262844");
  x.restore();
  /* crisp ink outline around the land and the sea */
  [poly, sea].forEach(function (pts) { for (var k = 0; k < pts.length; k++) { var a = pts[k], b = pts[(k + 1) % pts.length]; g.line(a[0], a[1], b[0], b[1], "#262844"); g.line(a[0], a[1] + 10, b[0], b[1] + 10, "#3a2618"); } });
  /* upscale with hard pixels so the 3D camera keeps them sharp */
  var U = ATL.UP, big = document.createElement("canvas"); big.width = W * U; big.height = H * U; var bg = big.getContext("2d"); bg.imageSmoothingEnabled = false; bg.drawImage(g.c, 0, 0, W * U, H * U);
  big.className = "atl-cv"; big.style.width = (W / ATL.CK * ATL.Q) + "px"; big.style.height = (H / ATL.CK * ATL.Q) + "px";
  return ATL.cv = big;
}

/* ---------- markup ---------- */
/* where you are: a stop, or a landmark you travelled to from that stop */
function atHere() { var a = S.at || "", m = a.match(/^lm:(\w+)@(\w+)$/); if (m && LMX[m[1]] && m[2] === (S.place || "auto")) return { lm: m[1], ll: LMX[m[1]].ll, n: LMX[m[1]].n }; var id = plCur(); return { id: id, ll: JPOS[id], n: PL[id].n }; }
function atState(id) { var h = atHere(); return !h.lm && id === h.id ? "cur" : !plOpen(id) ? "lock" : S.stamps && S.stamps[id] ? "got" : "open"; }
function atFace() { return '<span class="atl-face">' + avatarSVG(Object.assign({}, S.av || AV0, { pet: "none" }), "idle", "headcrop") + '</span>'; }
function atStopHTML(id, i) {
  var p = atP(JPOS[id]), st = atState(id), P = PL[id], lm = atLm(id);
  var face = st === "cur" ? atFace() : '<b>' + (st === "got" ? "✓" : i + 1) + '</b>';
  return '<div class="atl-b atl-stop st-' + st + '" data-ap="' + id + '" style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px;--d:' + (i * 0.07).toFixed(2) + 's"><div class="atl-bi">' +
    '<span class="atl-lb">' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></span>' +
    '<button class="atl-pin" aria-label="' + esc(P.n) + (st === "lock" ? ", lessons not open yet" : st === "cur" ? ", you are here" : "") + '">' + face + '</button>' +
    atImg(lm, 1, "atl-lm") + '</div></div>';
}
function atLxHTML(id, i) {
  var L = LMX[id], p = atP(L.ll), here = atHere().lm === id, got = S.lmx && S.lmx[id];
  return '<div class="atl-b atl-lx' + (here ? " lx-cur" : "") + (got ? " lx-got" : "") + '" data-lx="' + id + '" style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px;--d:' + (0.7 + i * 0.05).toFixed(2) + 's"><div class="atl-bi">' +
    '<span class="atl-lb">' + esc(L.n) + ' <span class="ar">' + L.ar + '</span></span>' + (here ? atFace() : "") +
    atImg(atLmx(id), 1.5, "atl-lxs") + '<button class="atl-lxp" aria-label="' + esc(L.n) + (here ? ", you are here" : "") + '">' + ic(got ? "check" : "star") + '</button></div></div>';
}
function atFlatAt(ll, cls, html, extra) { var p = atP(ll); return '<div class="atl-f ' + cls + '" style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px;' + (extra || "") + '">' + html + '</div>'; }
function atBB(ll, cls, html, extra) { var p = atP(ll); return '<div class="atl-b ' + cls + '" style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px;' + (extra || "") + '"><div class="atl-bi">' + html + '</div></div>'; }
function atSheetSpr(url, fw, fh, n, row, k, cls) { return '<span class="atl-sh ' + (cls || "") + '" style="width:' + fw * k + 'px;height:' + fh * k + 'px"><i style="width:' + fw * 4 * k + 'px;background-image:url(' + url + ');background-size:100% auto;background-position:0 ' + (-row * fh * k) + 'px"></i></span>'; }
function atRouteSVG() {
  var o = '<svg class="atl-rt" width="' + ATL.PW + '" height="' + ATL.PH + '" viewBox="0 0 ' + ATL.PW + ' ' + ATL.PH + '" aria-hidden="true">', li = PL_ORDER.indexOf(plLatest());
  ATL_LEGS.forEach(function (L, i) { L = atLegPts(i); var d = atD(L.pts);
    o += '<path class="atl-trk" d="' + d + '"/><path class="atl-leg' + (i < li ? " done" : "") + '" data-leg="' + i + '" d="' + d + '" style="stroke-dasharray:' + L.len.toFixed(1) + ';stroke-dashoffset:' + (i < li ? 0 : L.len).toFixed(1) + '"/>'; });
  return o + '</svg>';
}
function atD(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L"); }
/* people, animals, traffic, birds and wind turbines that live on the board */
var ATL_ROADS = [
  [[35.93, 31.95], [35.99, 31.5], [36.0, 31.0], [35.85, 30.6], [35.73, 30.19], [35.5, 29.9], [35.2, 29.68], [35.0, 29.53]],
  [[35.93, 31.95], [35.8, 31.72], [35.7, 31.18], [35.6, 30.84], [35.53, 30.53], [35.44, 30.33]],
  [[35.56, 31.8], [35.53, 31.3], [35.42, 30.9], [35.2, 30.4], [35.05, 29.8], [35.0, 29.53]],
  [[35.93, 31.95], [35.9, 32.12], [35.89, 32.28], [35.85, 32.55]],
  [[35.93, 31.95], [36.09, 32.07], [36.21, 32.34], [36.85, 32.32], [37.6, 32.6], [38.6, 33.2]],
  [[36.09, 32.07], [36.5, 31.95], [36.82, 31.84], [37.5, 31.4]]
];
function atCar(k) {
  var C = [["#e0312b", 7], ["#f5c518", 7], ["#f4f1ea", 7], ["#2f5a8a", 7], ["#f4f1ea", 12, "#2f9a54"], ["#c8322f", 10, "#e6e8ee"]][k];
  return atSpr("car" + k, C[1], 4, function (g) { var w = C[1]; g.r(0, 0, w, 4, C[0]); if (C[2]) { g.r(0, 0, w - 3, 4, C[2]); g.r(w - 3, 0, 3, 4, C[0]); } else { g.r(2, 0, 3, 4, dk(C[0], 0.25)); g.r(w - 2, 1, 1, 2, "#9ccbe0"); } g.p(w - 1, 0, "#fff3a0"); g.p(w - 1, 3, "#fff3a0"); });
}
function atLife() {
  var o = "", A0 = Object.assign({}, AV0, { pet: "none", acc: "none", hair: "short" });
  ATL_FOLK.forEach(function (f, i) {
    var a = atP([f[0] - f[3], f[1]]), b = atP([f[0] + f[3], f[1] + f[3] * 0.3]), A = Object.assign({}, A0, f[2]);
    o += '<div class="atl-mv z2m lf" data-lp="' + ((a[0] + b[0]) / 2).toFixed(0) + ',' + ((a[1] + b[1]) / 2).toFixed(0) + '" style="--x0:' + a[0].toFixed(0) + 'px;--y0:' + a[1].toFixed(0) + 'px;--x1:' + b[0].toFixed(0) + 'px;--y1:' + b[1].toFixed(0) + 'px;--dur:' + f[4] + 's;animation-delay:-' + (i * 3.7 % f[4]).toFixed(1) + 's"><div class="atl-b"><div class="atl-bi">' + atSheetSpr(avsSheet(A), FW, FH, 4, 1, 0.9) + '</div></div></div>';
  });
  ATL_FAUNA.forEach(function (f, i) {
    var a = atP([f[0] - f[3], f[1]]), b = atP([f[0] + f[3], f[1] - f[3] * 0.3]);
    o += '<div class="atl-mv z2m lf" data-lp="' + ((a[0] + b[0]) / 2).toFixed(0) + ',' + ((a[1] + b[1]) / 2).toFixed(0) + '" style="--x0:' + a[0].toFixed(0) + 'px;--y0:' + a[1].toFixed(0) + 'px;--x1:' + b[0].toFixed(0) + 'px;--y1:' + b[1].toFixed(0) + 'px;--dur:' + f[4] + 's;animation-delay:-' + (i * 2.3 % f[4]).toFixed(1) + 's"><div class="atl-b"><div class="atl-bi">' + atSheetSpr(petSheet(f[2]), PETW, PETH, 4, 1, 1.2) + '</div></div></div>';
  });
  /* traffic: little cars, buses and lorries seen from above, driving the real highways */
  ATL_ROADS.forEach(function (r, i) {
    var d = atD(r.map(atP)), n = i < 2 ? 2 : 1;
    for (var k = 0; k < n; k++) { var dur = 26 + i * 5 + k * 7, s = atCar((i * 2 + k) % 6);
      o += '<div class="atl-car' + (k ? " rev" : "") + '" style="offset-path:path(\'' + d + '\');animation-duration:' + dur + 's;animation-delay:-' + (k * dur / 2 + i * 3) + 's">' + atImg(s, 1.3) + '</div>'; }
  });
  /* birds over the Azraq wetland, the Dead Sea shore and the green north */
  [[36.82, 31.9, 0], [35.6, 31.75, 6], [35.8, 32.45, 11]].forEach(function (b) { var p = atP([b[0], b[1]]);
    o += '<div class="atl-flock lf" data-lp="' + p[0].toFixed(0) + ',' + p[1].toFixed(0) + '" style="left:' + p[0] + 'px;top:' + p[1] + 'px;animation-delay:-' + b[2] + 's"><div class="atl-b"><div class="atl-bi">' + [0, 1, 2].map(function (j) { return '<i class="atl-bird" style="--j:' + j + '"></i>'; }).join("") + '</div></div></div>'; });
  /* wind turbines at Tafila, fish jumping in the Gulf of Aqaba, a falcon over Wadi Rum */
  [[35.66, 30.98], [35.7, 30.95], [35.74, 30.97], [35.69, 31.01]].forEach(function (t, i) { o += atBB(t, "atl-wt z2 lf", '<span class="atl-wtb" style="animation-delay:-' + (i * 0.4) + 's"></span><span class="atl-wtt"></span>'); });
  [[34.9, 29.35], [34.86, 29.22]].forEach(function (f, i) { o += atBB(f, "atl-fish lf", atSheetSpr(petSheet("turtle"), PETW, PETH, 4, 1, 0.8), "animation-delay:-" + i * 2.1 + "s"); });
  o += '<div class="atl-fal lf" data-lp="' + atP([35.45, 29.75]).map(function (v) { return v.toFixed(0); }).join(",") + '" style="left:' + atP([35.45, 29.75])[0] + 'px;top:' + atP([35.45, 29.75])[1] + 'px"><div class="atl-b"><div class="atl-bi">' + atSheetSpr(petSheet("falcon"), PETW, PETH, 4, 1, 1) + '</div></div></div>';
  return o;
}
function atSub() {
  var h = atHere(), ci = PL_ORDER.indexOf(plLatest()), nx = plNext();
  return 'You are at <b>' + esc(h.n) + '</b>. Lessons: chapter ' + (ci + 1) + ' of ' + PL_ORDER.length + ' (' + esc(PL[plLatest()].n) + ')' + (nx ? '. Travel anywhere you like; each place\'s Word Run and street talk open with its chapter.' : '. Every place is open.');
}
function atStripHTML() {
  var h = atHere();
  var chip = function (key, img, name, ar, st, sub) { return '<button class="atl-chip ' + st + '" data-fo="' + key + '"><span class="atl-ci">' + img + '</span><span class="atl-ct"><b>' + esc(name) + '</b><span class="ar">' + ar + '</span><small>' + sub + '</small></span></button>'; };
  return '<div class="atl-strip" role="list" aria-label="Places and landmarks"><span class="atl-sl">Stops</span>' +
    PL_ORDER.map(function (id, i) { var st = atState(id); return chip(id, atImg(atLm(id), 0.5), PL[id].n, PL[id].ar, "c-" + st, st === "cur" ? "You are here" : st === "got" ? "Stamped" : st === "lock" ? "Visit · lessons in ch. " + (i + 1) : "Stop " + (i + 1)); }).join("") +
    '<span class="atl-sl">Landmarks</span>' +
    LMX_ORDER.map(function (id) { var L = LMX[id], here = h.lm === id, got = S.lmx && S.lmx[id]; return chip("lm:" + id, atImg(atLmx(id), 1), L.n, L.ar, here ? "c-cur" : got ? "c-got" : "c-lx", here ? "You are here" : got ? "Explorer stamp" : "By " + ATL_V[L.v].n.toLowerCase()); }).join("") + '</div>';
}
function atHTML() {
  atBoard();
  var stops = PL_ORDER.map(atStopHTML).join(""), lxs = LMX_ORDER.map(atLxHTML).join(""), here = atHere();
  var ip = function (ll, k, sc) { return atBB(ll, "atl-dec z2", atImg(atDec(k), sc || 2)); };
  var dec = [[[35.78, 32.38], "pine"], [[35.68, 32.3], "pine"], [[35.82, 32.42], "pine", 2], [[35.95, 32.43], "pine"], [[35.7, 32.4], "pine", 2], [[35.76, 32.22], "pine"], [[36.85, 31.86], "palm"], [[36.78, 31.82], "palm"], [[35.05, 29.6], "palm"], [[34.99, 29.58], "palm"], [[35.58, 29.62], "tent"], [[35.66, 29.55], "tent"], [[35.62, 31.55], "palm"], [[35.6, 32.05], "palm"], [[35.58, 31.9], "palm"]].map(function (d) { return ip(d[0], d[1], d[2]); }).join("");
  var camel = petSheet("camel"), sheep = petSheet("sheep");
  var anim = '<div class="atl-mv mv-car" style="--x0:' + atP([36.3, 30.45])[0] + 'px;--y0:' + atP([36.3, 30.45])[1] + 'px;--x1:' + atP([37.1, 30.85])[0] + 'px;--y1:' + atP([37.1, 30.85])[1] + 'px"><div class="atl-b z2"><div class="atl-bi">' + atSheetSpr(camel, PETW, PETH, 4, 1, 1.6) + atSheetSpr(camel, PETW, PETH, 4, 1, 1.6, "d2") + atSheetSpr(camel, PETW, PETH, 4, 1, 1.6, "d3") + '</div></div></div>' +
    atBB([36.05, 32.42], "atl-dec z2", atSheetSpr(sheep, PETW, PETH, 4, 0, 1.4) + atSheetSpr(sheep, PETW, PETH, 4, 0, 1.4, "d2")) +
    atBB([34.9, 29.4], "atl-boat", atImg(atDec("boat"), 2)) +
    '<div class="atl-b atl-ball" style="left:' + atP([35.36, 29.78])[0] + 'px;top:' + atP([35.36, 29.78])[1] + 'px"><div class="atl-bi">' + atImg(atDec("balloon"), 2) + '</div></div>' + atFlatAt([35.36, 29.78], "atl-bsh", "");
  var clouds = [[36.0, 32.9, 0], [37.4, 31.6, 7], [35.6, 30.8, 14], [36.6, 29.9, 21]].map(function (c, i) { var p = atP([c[0], c[1]]); return '<div class="atl-cl" style="left:' + p[0] + 'px;top:' + p[1] + 'px;animation-delay:-' + c[2] + 's"><div class="atl-csh"></div><div class="atl-b"><div class="atl-bi">' + atImg(atDec("cloud"), 3) + '</div></div></div>'; }).join("");
  var spark = [[35.5, 31.6], [35.52, 31.3], [35.48, 31.45], [34.88, 29.45], [34.84, 29.3], [34.92, 29.2]].map(function (p, i) { return atFlatAt(p, "atl-spk", "", "animation-delay:" + (i * 0.37).toFixed(2) + "s"); }).join("");
  var lights = [[35.93, 31.95], [36.09, 32.07], [35.85, 32.55], [35.0, 29.53], [35.73, 30.19], [35.7, 31.18], [35.89, 32.28], [35.8, 31.72], [35.73, 32.04], [36.21, 32.34]].map(function (p) { return atFlatAt(p, "atl-lt", ""); }).join("");
  var labels = [[[37.6, 31.0], "Eastern desert", "البادْيِة"], [[35.62, 32.5], "Jordan Valley", "الغور"], [[35.12, 30.55], "Wadi Araba", "وادي عَرَبَة"], [[34.78, 29.05], "Gulf of Aqaba", "خَليج العَقَبَة"], [[37.9, 32.55], "Black desert", "الحَرّة"], [[35.42, 31.3], "Dead Sea", "البَحِر المَيِّت"], [[36.05, 30.95], "King's Highway", "الطَّريق المَلَكي"]].map(function (l) { return atFlatAt(l[0], "atl-rl z2", esc(l[1]) + '<span class="ar">' + l[2] + '</span>'); }).join("");
  labels += atwLabels(); dec += atwDeco();
  var head = '<div class="atl-hd"><h2>' + ic("map") + 'Jordan map <span class="ar">خَريطِة الأُرْدُن</span></h2><p id="atlSub">' + atSub() + '</p></div>';
  return '<div class="card atl" id="atl">' + head + '<div class="atl-vp z1" tabindex="0" role="application" aria-label="3D map of Jordan. Drag to look around, use plus and minus to zoom.">' +
    '<div class="atl-sky"><i></i><i></i><i></i></div><div class="atl-cam"><div class="atl-pl" style="width:' + ATL.PW + 'px;height:' + ATL.PH + 'px">' +
    '<div class="atl-cvh"></div>' + atRouteSVG() + labels + spark + lights + '<div class="atl-ring" style="left:' + atP(here.ll)[0] + 'px;top:' + atP(here.ll)[1] + 'px"></div>' + dec + anim + atLife() + lxs + stops + clouds + '<div class="atl-b atl-peekb" hidden><div class="atl-bi"><div class="atl-peek"></div></div></div>' +
    '</div></div>' +
    '<div class="atl-ui"><button data-az="in" aria-label="Zoom in">' + ic("plus") + '</button><button data-az="out" aria-label="Zoom out">' + ic("minus") + '</button><button data-az="fit" aria-label="Show all of Jordan">' + ic("fit") + '</button><button data-az="tilt" class="on" aria-label="3D view" aria-pressed="true">' + ic("cube") + '</button></div>' +
    '<div class="atl-hud" hidden></div><div class="atl-sheet" hidden></div><div class="atl-hint">Drag to look around, pinch to zoom in</div></div>' +
    atStripHTML() +
    '<div class="atl-foot"><span class="atl-key"><i class="k-cur"></i>You</span><span class="atl-key"><i class="k-got"></i>Stamped</span><span class="atl-key"><i class="k-open"></i>Lessons open</span><span class="atl-key"><i class="k-lock"></i>Lessons later</span><span class="atl-key"><i class="k-lx"></i>Landmark</span><button class="btn sm ghost" data-az="replay">' + ic("play") + 'Replay my trip</button></div></div>';
}

/* ---------- camera ---------- */
function atEl() { return ATL.el; }
function atApply() {
  var E = ATL.el, c = ATL.cam; if (!E) return;
  var s = c.s, vw = E.vw, vh = E.vh;
  E.pl.style.transform = "translate3d(" + (vw / 2 - c.cx * s).toFixed(1) + "px," + (vh / 2 - c.cy * s).toFixed(1) + "px,0) scale3d(" + s.toFixed(4) + "," + s.toFixed(4) + "," + s.toFixed(4) + ")";
  /* custom properties restyle every board piece, so only touch them when they really change */
  if (E.tilt == null || Math.abs(c.t - E.tilt) > 0.25) { E.tilt = c.t; E.vp.style.setProperty("--tilt", c.t.toFixed(1) + "deg"); }
  var zr = s / ATL.fitS, bs = 0.6 * Math.pow(zr, 0.32) / s;
  if (!E.bs || Math.abs(bs - E.bs) / E.bs > 0.04) { E.bs = bs; E.pl.style.setProperty("--bs", bs.toFixed(4)); }
  var z = zr < 1.9 ? 1 : zr < 4.2 ? 2 : 3;
  if (z !== E.z) { E.z = z; E.vp.classList.remove("z1", "z2", "z3"); E.vp.classList.add("z" + z); if (z === 3) E.vp.classList.add("z2"); }
  if (z === 3) atPeek(); else if (E.peekId) { E.peekId = null; E.peek.hidden = true; }
  ATL.last = { cx: c.cx, cy: c.cy, s: c.s, t: c.t };
  if (!E.cullT) E.cullT = setTimeout(atCull, ATL.trav ? 400 : 160);
}
/* adaptive quality: if this device draws the living map below about 45 frames a second, thin out the traffic and crowds */
function atAdapt() {
  var E = ATL.el; if (!E || ATL.lite != null) { if (ATL.lite) E.vp.classList.add("lite"); return; }
  var win = 0, n = 0, t0 = 0, bad = 0;
  var f = function (t) {
    if (!ATL.el || ATL.el !== E || ATL.lite != null) return;
    var r = E.vp.getBoundingClientRect(), vis = r.bottom > 0 && r.top < innerHeight && !document.hidden;
    if (!vis || ATL.trav) { t0 = 0; n = 0; requestAnimationFrame(f); return; }
    if (!t0) t0 = t; n++;
    if (t - t0 > 2000) { var fps = n * 1000 / (t - t0); win++; if (fps < 45) bad++; t0 = 0; n = 0;
      if (bad >= 2) { ATL.lite = 1; E.vp.classList.add("lite"); return; }
      if (win >= 3) { ATL.lite = 0; return; } }
    requestAnimationFrame(f);
  };
  setTimeout(function () { requestAnimationFrame(f); }, 2500);
}
/* only the people, animals and birds near the camera move; the rest stop and hide, which keeps the map smooth */
function atCull() {
  var E = ATL.el; if (!E) return; E.cullT = 0;
  var c = ATL.cam, cos = Math.max(0.35, Math.cos(c.t * Math.PI / 180)), hw = E.vw / 2 / c.s * 1.5 + 40, hh = E.vh / 2 / (c.s * cos) * 1.5 + 60;
  if (!E.lf) E.lf = Array.prototype.map.call(E.pl.querySelectorAll(".lf"), function (el) { var p = (el.getAttribute("data-lp") || "").split(","); if (p.length < 2) { var b = el.style; p = [parseFloat(b.left), parseFloat(b.top)]; } return [el, +p[0], +p[1]]; });
  E.lf.forEach(function (L) { var off = Math.abs(L[1] - c.cx) > hw || Math.abs(L[2] - c.cy) > hh; if (off !== L[3]) { L[3] = off; L[0].classList.toggle("off", off); } });
}
function atFit() {
  var E = ATL.el; E.vw = E.vp.clientWidth; E.vh = E.vp.clientHeight;
  ATL.fitS = Math.min(E.vw / ATL.PW, E.vh / (ATL.PH * Math.cos(50 * Math.PI / 180) + 160)) * 0.98;
}
function atClamp() { var c = ATL.cam; c.s = Math.max(ATL.fitS * 0.85, Math.min(ATL.fitS * 16, c.s)); c.cx = Math.max(-ATL.PW * 0.25, Math.min(ATL.PW * 1.25, c.cx)); c.cy = Math.max(-ATL.PH * 0.2, Math.min(ATL.PH * 1.2, c.cy)); }
function atTween(to, ms, done) {
  cancelAnimationFrame(ATL.tw); var c = ATL.cam, from = { cx: c.cx, cy: c.cy, s: c.s, t: c.t }, t0 = performance.now();
  if (atReduced()) ms = 1;
  (function step(now) {
    var k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    ["cx", "cy", "t"].forEach(function (p) { if (to[p] != null) c[p] = from[p] + (to[p] - from[p]) * e; });
    if (to.s != null) c.s = Math.exp(Math.log(from.s) + (Math.log(to.s) - Math.log(from.s)) * e);
    atApply(); if (k < 1) ATL.tw = requestAnimationFrame(step); else if (done) done();
  })(t0);
}
function atLook(id, zr, ms, done, off) { var p = atP(atLL(id)), s = ATL.fitS * (zr || 3.2), cos = Math.max(0.35, Math.cos(ATL.cam.t * Math.PI / 180)); atTween({ cx: p[0], cy: p[1] - 10 + (off || 0) / (s * cos), s: s }, ms || 700, done); }
function atZoom(f, px, py) {
  var c = ATL.cam, E = ATL.el, cos = Math.max(0.35, Math.cos(c.t * Math.PI / 180));
  px = px == null ? 0 : px; py = py == null ? 0 : py;
  var X = c.cx + px / c.s, Y = c.cy + py / (c.s * cos), s2 = Math.max(ATL.fitS * 0.85, Math.min(ATL.fitS * 16, c.s * f));
  c.cx = X - px / s2; c.cy = Y - py / (s2 * cos); c.s = s2; atClamp(); atApply();
}
function atPeek() {
  var E = ATL.el, c = ATL.cam, best = null, bd = 1e9;
  PL_ORDER.forEach(function (id) { var p = atP(JPOS[id]), d = Math.hypot(p[0] - c.cx, p[1] - c.cy); if (d < bd) { bd = d; best = id; } });
  if (bd > 150) best = null;
  if (best === E.peekId) return; E.peekId = best;
  E.pl.querySelectorAll(".atl-stop.peeked").forEach(function (x) { x.classList.remove("peeked"); });
  if (!best) { E.peek.hidden = true; return; }
  var ps = E.pl.querySelector('[data-ap="' + best + '"]'); if (ps) ps.classList.add("peeked");
  var p = atP(JPOS[best]), here = atState(best) === "cur";
  E.peek.style.left = p[0] + "px"; E.peek.style.top = p[1] + "px"; E.peek.hidden = false;
  E.peek.querySelector(".atl-peek").innerHTML = '<div class="atl-pw">' + sceneHTML(best, 96, { noRun: true, noTag: true }) + '</div><b>' + esc(PL[best].n) + ' <span class="ar">' + PL[best].ar + '</span></b><button class="btn sm pink" data-at="' + (here ? "in" : "go") + '" data-id="' + best + '">' + ic(here ? "right" : "rocket") + (here ? "Step inside" : "Travel here") + '</button>';
  try { wWatch(E.peek); } catch (e) { }
}

/* ---------- gestures ---------- */
function atGestures() {
  var E = ATL.el, vp = E.vp, pts = {}, last = null, moved = 0, pinch = null, lastTap = 0;
  var rel = function (x, y) { var r = vp.getBoundingClientRect(); return [x - r.left - r.width / 2, y - r.top - r.height / 2]; };
  var down = function (e) {
    if (ATL.trav || e.target.closest(".atl-ui, .atl-sheet, .atl-hud, .atl-peek button")) return;
    pts[e.pointerId] = [e.clientX, e.clientY]; moved = 0; last = [e.clientX, e.clientY];
    var ids = Object.keys(pts); if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: rel((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }; }
    cancelAnimationFrame(ATL.tw); vp.classList.add("drag"); E.hint && E.hint.classList.add("gone");
  };
  var move = function (e) {
    if (!pts[e.pointerId]) return; pts[e.pointerId] = [e.clientX, e.clientY];
    var ids = Object.keys(pts), c = ATL.cam;
    if (ids.length >= 2 && pinch) { var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > 10) { atZoom(d / pinch.d, pinch.m[0], pinch.m[1]); pinch.d = d; } moved = 99; return; }
    var dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
    var cos = Math.max(0.35, Math.cos(c.t * Math.PI / 180)); c.cx -= dx / c.s; c.cy -= dy / (c.s * cos); atClamp(); atApply();
  };
  var up = function (e) {
    if (!pts[e.pointerId]) return; delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null;
    if (!Object.keys(pts).length) { vp.classList.remove("drag"); E.dragged = moved > 8; setTimeout(function () { E.dragged = false; }, 60);
      if (moved < 8 && e.pointerType !== "mouse") { var now = Date.now(); if (now - lastTap < 300 && !e.target.closest(".atl-stop, .atl-peekb")) { var r = rel(e.clientX, e.clientY); atZoomAnim(2, r[0], r[1]); } lastTap = now; } }
  };
  vp.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  vp.addEventListener("wheel", function (e) { if (ATL.trav) return; e.preventDefault(); var r = rel(e.clientX, e.clientY); atZoom(Math.exp(-e.deltaY * 0.0016), r[0], r[1]); }, { passive: false });
  vp.addEventListener("dblclick", function (e) { if (e.target.closest(".atl-ui, .atl-stop, .atl-sheet")) return; var r = rel(e.clientX, e.clientY); atZoomAnim(2, r[0], r[1]); });
  vp.addEventListener("keydown", function (e) { var c = ATL.cam, k = e.key, st = 40 / c.s; if (k === "+" || k === "=") atZoomAnim(1.6); else if (k === "-") atZoomAnim(1 / 1.6); else if (k === "ArrowLeft") c.cx -= st; else if (k === "ArrowRight") c.cx += st; else if (k === "ArrowUp") c.cy -= st; else if (k === "ArrowDown") c.cy += st; else return; e.preventDefault(); atClamp(); atApply(); });
  vp.addEventListener("click", function (e) { if (E.dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
  ATL.unbind = function () { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
}
function atZoomAnim(f, px, py) {
  var c = ATL.cam, cos = Math.max(0.35, Math.cos(c.t * Math.PI / 180)); px = px || 0; py = py || 0;
  var X = c.cx + px / c.s, Y = c.cy + py / (c.s * cos), s2 = Math.max(ATL.fitS * 0.85, Math.min(ATL.fitS * 16, c.s * f));
  atTween({ s: s2, cx: X - px / s2, cy: Y - py / (s2 * cos) }, 380);
}

/* ---------- the stop sheet ---------- */
/* a stop card or a landmark card, shown over the bottom of the map */
function atLL(t) { return Array.isArray(t) ? t : String(t).indexOf("lm:") === 0 ? LMX[t.slice(3)].ll : JPOS[t]; }
function atRide(t) {
  var h = atHere(), to = atLL(t);
  if (String(t).indexOf("lm:") === 0) return LMX[t.slice(3)].v;
  if (!h.lm) { var a = PL_ORDER.indexOf(h.id), b = PL_ORDER.indexOf(t); if (Math.abs(b - a) === 1) return ATL_LEGS[Math.min(a, b)].v; }
  var km = atKm(h.ll, to); return t === "aqaba" && km > 170 ? "plane" : km > 60 ? "bus" : "taxi";
}
function atSheet(t) {
  var E = ATL.el, sh = E.sheet;
  E.pl.querySelectorAll(".atl-stop.sel,.atl-lx.sel").forEach(function (x) { x.classList.remove("sel"); });
  $$(".atl-chip.on", E.root).forEach(function (x) { x.classList.remove("on"); });
  if (!t) { sh.hidden = true; return; }
  var lm = String(t).indexOf("lm:") === 0, id = lm ? t.slice(3) : t, h = atHere(), here = lm ? h.lm === id : !h.lm && h.id === id;
  var se = E.pl.querySelector(lm ? '[data-lx="' + id + '"]' : '[data-ap="' + id + '"]'); if (se) se.classList.add("sel");
  var ch = E.root.querySelector('[data-fo="' + t + '"]'); if (ch) { ch.classList.add("on"); try { ch.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); } catch (e) { } }
  var V = ATL_V[atRide(t)], by = here ? "" : '<button class="btn sm pink" data-at="go" data-id="' + t + '">' + ic("rocket") + 'Travel by ' + esc(V.n.toLowerCase()) + '</button>';
  var html;
  if (lm) {
    var L = LMX[id], got = S.lmx && S.lmx[id];
    html = '<div class="atl-sth lxth" style="--sky:' + L.sky + ';--gr:' + L.gr + '">' + atImg(atLmx(id), 2) + '</div><div class="atl-stx"><small>Landmark' + (got ? ", explorer stamp collected" : "") + (here ? ", you are here" : "") + '</small><h3>' + esc(L.n) + ' <span class="ar">' + L.ar + '</span></h3><p>' + esc(L.f[0]) + '</p><div class="row">' + (here ? '<button class="btn sm pink" data-at="in">' + ic("right") + 'Explore it</button>' : by) + '</div></div>';
  } else {
    var P = PL[id], i = PL_ORDER.indexOf(id), st = atState(id);
    var acts = here ? '<button class="btn sm pink" data-at="in">' + ic("right") + 'Step inside</button>' + (plOpen(id) ? '<a class="btn sm" href="#run">' + ic("rocket") + 'Word Run</a>' : "")
      : by + (st === "lock" ? '<span class="pill">' + ic("lock") + 'Lessons in chapter ' + (i + 1) + '</span>' : "");
    html = '<div class="atl-sth">' + sceneHTML(id, 84, { noRun: true, noTag: true }) + '</div><div class="atl-stx"><small>Stop ' + (i + 1) + (st === "got" ? ", stamped" : here ? ", you are here" : st === "lock" ? ", open to visit" : "") + '</small><h3>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h3><p>' + esc(P.say.split(". ")[0]) + '.</p><div class="row">' + acts + '</div></div>';
  }
  sh.innerHTML = '<button class="atl-x" data-at="x" aria-label="Close">' + ic("x") + '</button>' + html;
  sh.hidden = false; sh.classList.remove("in"); void sh.offsetWidth; sh.classList.add("in");
  try { wWatch(sh); } catch (e) { }
}
function atFocus(t) { if (ATL.trav) return; FX.play("pop"); atSheet(t); var zr = ATL.cam.s / ATL.fitS; atLook(t, Math.min(4, Math.max(zr, 2.8)), 550, null, ATL.el.vh * 0.22); }

/* ---------- travel ---------- */
function atVehHTML(v) {
  var A = Object.assign({}, S.av || AV0, { pet: "none" }), spr;
  if (v === "bus") spr = '<img src="' + vehURL({ kind: "bus", c: "#f4f1ea", stripe: "#2f9a54", w: 110 }) + '" width="70" height="36" alt="">';
  else if (v === "taxi") spr = '<img src="' + vehURL({ taxi: 1, c: "#f5c518", w: 100 }) + '" width="64" height="36" alt="">';
  else if (v === "van") spr = '<img src="' + vehURL({ kind: "van", c: "#f4f1ea", stripe: "#ffd23f", w: 96 }) + '" width="62" height="36" alt="">';
  else if (v === "jeep") spr = '<img src="' + vehURL({ kind: "pickup", c: "#c8322f", riders: 1 }) + '" width="66" height="36" alt="">';
  else if (v === "plane") spr = atImg(atDec("plane"), 2);
  else if (v === "train") spr = atImg(atDec("train"), 1.6);
  else if (v === "bike") spr = atImg(atDec("bike"), 2);
  else if (v === "camel" || v === "horse") spr = atSheetSpr(petSheet(v), PETW, PETH, 4, 1, 2.2);
  else spr = atSheetSpr(avsSheet(A), FW, FH, 4, 1, 1.3);
  return '<span class="atl-vs">' + spr + '</span>' + (v === "walk" ? "" : '<span class="atl-vh">' + avatarSVG(A, "idle", "headcrop") + '</span>') + '<span class="atl-say"></span>';
}
function atPuff(x, y, z, cls) {
  var E = ATL.el; if (!E || E.puffs > 26) return; E.puffs++;
  var d = document.createElement("div"); d.className = "atl-b atl-puff " + cls; d.style.left = x.toFixed(1) + "px"; d.style.top = y.toFixed(1) + "px"; if (z) d.style.setProperty("--z", z + "px");
  d.innerHTML = '<div class="atl-bi"><i></i></div>'; E.pl.appendChild(d);
  setTimeout(function () { d.remove(); E.puffs--; }, 900);
}
function atBurst(t) {
  var E = ATL.el, p = atP(atLL(t)), d = document.createElement("div"); d.className = "atl-b atl-burst"; d.style.left = p[0] + "px"; d.style.top = p[1] + "px";
  var h = ""; for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2; h += '<i style="--x:' + (Math.cos(a) * (40 + (i % 3) * 14)).toFixed(0) + 'px;--y:' + (Math.sin(a) * (30 + (i % 2) * 16) - 40).toFixed(0) + 'px;background:' + ["#ff3d8b", "#ffd23f", "#2fbf71", "#7b5cff"][i % 4] + '"></i>'; }
  d.innerHTML = '<div class="atl-bi">' + h + '</div>'; E.pl.appendChild(d); setTimeout(function () { d.remove(); }, 1300);
  var pin = E.pl.querySelector(String(t).indexOf("lm:") === 0 ? '[data-lx="' + t.slice(3) + '"]' : '[data-ap="' + t + '"]'); if (pin) { pin.classList.remove("hit"); void pin.offsetWidth; pin.classList.add("hit"); }
}
/* One trip is a list of legs: {L: path, v: vehicle, rev, k: index of a main-route leg or null, from, to, say}.
   The vehicle drives each path, the route draws itself behind it, the camera follows, and the HUD names the ride. */
function atTrip(steps, opt, done) {
  var E = ATL.el; if (!E || !steps.length) { if (done) done(); return; }
  opt = opt || {};
  var T = ATL.trav = { skip: false, alive: true }, veh = document.createElement("div"), sh = document.createElement("div"), svg = E.pl.querySelector(".atl-rt");
  veh.className = "atl-veh"; sh.className = "atl-vsh"; E.pl.appendChild(sh); E.pl.appendChild(veh);
  E.vp.classList.add("trav"); atSheet(null);
  var fast = opt.fast || steps.length > 2, li = 0, end = opt.end, hud = E.hud, tmp = [];
  /* a beacon on the destination, so you can see where the trip is heading */
  var tgt = document.createElement("div"), tll = end && atLL(end); tgt.className = "atl-b atl-tgt"; tgt.innerHTML = '<div class="atl-bi"><i></i><i></i><b></b></div>';
  if (tll) { var tp = atP(tll); tgt.style.left = tp[0].toFixed(1) + "px"; tgt.style.top = tp[1].toFixed(1) + "px"; E.pl.appendChild(tgt); }
  hud.hidden = false;
  /* every leg of the trip is laid out first as a dashed route, then drawn in solid colour as you travel it */
  var bb = [1e9, 1e9, -1e9, -1e9], ghosts = [];
  steps.forEach(function (st) {
    var L = st.L, d = atD(L.pts), col = ATL_VC[st.v] || "#ff3d8b";
    L.pts.forEach(function (q) { bb[0] = Math.min(bb[0], q[0]); bb[1] = Math.min(bb[1], q[1]); bb[2] = Math.max(bb[2], q[0]); bb[3] = Math.max(bb[3], q[1]); });
    var gh = document.createElementNS("http://www.w3.org/2000/svg", "path"); gh.setAttribute("class", "atl-ghost" + (ATL_V[st.v].fly ? " fly" : "")); gh.setAttribute("d", d); gh.style.setProperty("--vc", col); svg.appendChild(gh); ghosts.push(gh);
    if (st.k != null) st.el = E.pl.querySelector('.atl-leg[data-leg="' + st.k + '"]');
    else { var pe = document.createElementNS("http://www.w3.org/2000/svg", "path"); pe.setAttribute("class", "atl-leg tmp"); pe.setAttribute("d", d); pe.style.stroke = col; pe.style.strokeDasharray = L.len.toFixed(1); pe.style.strokeDashoffset = L.len.toFixed(1); svg.appendChild(pe); tmp.push(pe); st.el = pe; }
    if (st.el) svg.appendChild(st.el);
  });
  var overview = function (ms, then) {
    var cos = Math.cos(38 * Math.PI / 180), bw = bb[2] - bb[0] + 140, bh = (bb[3] - bb[1]) * cos + 220, s0 = Math.max(ATL.fitS * 0.95, Math.min(ATL.fitS * 3.2, Math.min(E.vw / bw, E.vh / bh)));
    atTween({ cx: (bb[0] + bb[2]) / 2, cy: (bb[1] + bb[3]) / 2 - 10, s: s0, t: 38 }, ms, then);
  };
  var finish = function () {
    if (!T.alive) return; T.alive = false; ATL.trav = null; cancelAnimationFrame(ATL.raf);
    veh.remove(); sh.remove(); tgt.classList.add("hit"); setTimeout(function () { tgt.remove(); }, 900); hud.hidden = true; E.vp.classList.remove("trav");
    steps.forEach(function (s) { if (s.el) { s.el.style.strokeDashoffset = 0; s.el.classList.add("done"); } });
    ghosts.forEach(function (g) { g.remove(); });
    tmp.forEach(function (p) { setTimeout(function () { p.classList.add("fade"); }, 2200); setTimeout(function () { p.remove(); }, 4800); });
    atBurst(end); FX.play(opt.chapter ? "level" : "ok"); try { speak("وْصِلْنا!"); } catch (e) { }
    /* look back over the whole route you took, then settle on where you arrived */
    var settle = function () { atLook(end, 3.4, 800, function () { if (done) setTimeout(done, opt.chapter ? 700 : 300); }); };
    if (atReduced() || T.skip) settle(); else setTimeout(function () { overview(800, function () { setTimeout(settle, 700); }); }, 350);
  };
  hud.innerHTML = '<div class="atl-hv"></div><div class="atl-ht"><b></b><small></small></div><div class="atl-hp">' + steps.map(function (st) { return '<i style="--vc:' + (ATL_VC[st.v] || "#ff3d8b") + '"></i>'; }).join("") + '</div><button class="btn sm ghost" data-at="skip">Skip</button><div class="atl-hbar"><i></i></div>';
  var bar = hud.querySelector(".atl-hbar i"), V0 = ATL_V[steps[0].v];
  hud.querySelector(".atl-hv").innerHTML = atVehHTML(steps[0].v).split('<span class="atl-vh">')[0];
  hud.querySelector(".atl-ht b").innerHTML = steps.length > 1 ? steps.length + " legs" : esc(V0.n) + ' <span class="ar">' + V0.ar + '</span>';
  hud.querySelector(".atl-ht small").textContent = steps[0].from + " to " + steps[steps.length - 1].to;
  hud.querySelector("[data-at=skip]").onclick = function () { T.skip = true; };
  var runLeg = function () {
    if (!T.alive) return;
    if (T.skip || li >= steps.length) { finish(); return; }
    var S1 = steps[li], L = S1.L, vk = S1.v, V = ATL_V[vk], rev = !!S1.rev;
    if (S1.el) { } else if (S1.k != null) S1.el = E.pl.querySelector('.atl-leg[data-leg="' + S1.k + '"]');
    else { var pe = document.createElementNS("http://www.w3.org/2000/svg", "path"); pe.setAttribute("class", "atl-leg tmp"); pe.setAttribute("d", atD(L.pts)); pe.style.strokeDasharray = L.len.toFixed(1); pe.style.strokeDashoffset = L.len.toFixed(1); svg.appendChild(pe); tmp.push(pe); S1.el = pe; }
    veh.className = "atl-veh dep v-" + vk; setTimeout(function () { veh.classList.remove("dep"); }, 650); veh.innerHTML = '<div class="atl-b"><div class="atl-bi">' + atVehHTML(vk) + '<span class="atl-vtag" style="--vc:' + (ATL_VC[vk] || "#262844") + '">' + esc(V.n) + ' <span class="ar">' + V.ar + '</span></span></div></div>';
    var say = veh.querySelector(".atl-say"), line = S1.say || V.say; say.innerHTML = '<span class="ar">' + line[0] + '</span><small>' + esc(line[1]) + '</small>'; say.classList.add("on");
    setTimeout(function () { say.classList.remove("on"); }, fast ? 1200 : 2200);
    hud.querySelector(".atl-hv").innerHTML = atVehHTML(vk).split('<span class="atl-vh">')[0];
    hud.querySelector(".atl-ht b").innerHTML = esc(V.n) + ' <span class="ar">' + V.ar + '</span>';
    hud.querySelector(".atl-ht small").textContent = S1.from + " to " + S1.to + " · " + Math.max(1, Math.round(L.len * 0.52)) + " km";
    hud.querySelectorAll(".atl-hp i").forEach(function (d, j) { d.className = j < li ? "d" : j === li ? "on" : ""; });
    try { speak(V.ar); } catch (e) { }
    FX.play(V.fly ? "swipe" : "nav");
    var path = S1.el, dur = Math.max(fast ? 1800 : 3000, Math.min(fast ? 3200 : 6000, L.len / V.sp * 1000 * (fast ? 0.7 : 1.15))), t0 = performance.now(), lastPuff = 0, c = ATL.cam;
    /* frame the leg so it spans about half the view: short hops get close-ups, long ones stay readable */
    var zt = Math.max(ATL.fitS * Math.max(V.z, 2.3) * (E.vw < 500 ? 1 : 1.15), Math.min(ATL.fitS * 6, 0.55 * Math.min(E.vw, E.vh) / Math.max(40, L.len)));
    var frame = function (now) {
      if (!T.alive) return;
      if (T.skip) { runLeg(); return; }
      var k1 = Math.min(1, (now - t0) / dur), e = k1 < 0.5 ? 4 * k1 * k1 * k1 : 1 - Math.pow(-2 * k1 + 2, 3) / 2, p = atAt(L, e * L.len, rev);
      var dt = Math.min(64, now - (T.last || now)); T.last = now; var sm = function (r) { return 1 - Math.pow(1 - r, dt / 16.7); };
      var ah = atAt(L, Math.min(L.len, e * L.len + 34), rev), speed = Math.sin(Math.PI * k1);
      var alt = V.fly ? Math.sin(Math.PI * e) * 110 : 0, bob = V.fly ? Math.sin(now / 160) * 3 : -Math.abs(Math.sin(now / (vk === "camel" || vk === "horse" ? 180 : 70))) * (vk === "train" ? 0.6 : 2.2);
      veh.style.transform = "translate3d(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px," + alt.toFixed(1) + "px)";
      veh.style.setProperty("--bob", bob.toFixed(2) + "px"); veh.classList.toggle("flip", p[2] < -0.05);
      var slope = (ah[1] - p[1]) / (Math.abs(ah[0] - p[0]) + 6), rk = V.fly ? Math.max(-14, Math.min(14, (k1 < 0.5 ? -1 : 1) * 10 * speed + slope * 6)) : Math.max(-8, Math.min(8, slope * 5)) * (p[2] < -0.05 ? -1 : 1);
      veh.style.setProperty("--rk", rk.toFixed(1) + "deg");
      sh.style.transform = "translate3d(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px,0) scale(" + (1 - alt / 260).toFixed(3) + ")"; sh.style.opacity = (0.55 - alt / 400).toFixed(2);
      if (path) path.style.strokeDashoffset = rev && S1.k != null ? 0 : (L.len * (1 - e)).toFixed(1);
      if (now - lastPuff > (V.fly ? 70 : 110)) { lastPuff = now; atPuff(p[0] - (p[2] < 0 ? -1 : 1) * 14, p[1], alt + (vk === "train" ? 30 : 4), vk === "train" ? "steam" : V.fly ? "trail" : vk === "walk" ? "glow" : vk === "camel" || vk === "horse" ? "step" : "dust"); }
      var f = sm(0.1), lx = p[0] + (ah[0] - p[0]) * 0.8, ly = p[1] + (ah[1] - p[1]) * 0.8, zz = Math.max(ATL.fitS * 1.6, zt * (1 - (L.len > 150 ? 0.16 : 0.06) * speed));
      if (bar) bar.style.width = ((li + k1) / steps.length * 100).toFixed(1) + "%";
      c.cx += (lx - c.cx) * f; c.cy += (ly - 18 - c.cy) * f; c.s += (zz - c.s) * sm(0.05); c.t += (54 - c.t) * sm(0.05); atApply();
      if (k1 < 1) ATL.raf = requestAnimationFrame(frame);
      else { if (path) { path.style.strokeDashoffset = 0; path.classList.add("done"); } li++; if (li < steps.length) { atBurst(steps[li - 1].stop || end); setTimeout(runLeg, fast ? 250 : 450); } else finish(); }
    };
    ATL.raf = requestAnimationFrame(frame);
  };
  if (atReduced()) T.skip = true;
  var a0 = atAt(steps[0].L, 0, steps[0].rev), go = function () { atTween({ cx: a0[0], cy: a0[1] - 10, s: ATL.fitS * Math.max(ATL_V[steps[0].v].z, 2.3), t: 54 }, 900, runLeg); };
  if (T.skip) go(); else overview(900, function () { setTimeout(go, 900); });
}
/* along the main route, stop by stop (the chapter trips and "replay my trip") */
function atTravel(a, b, opt, done) {
  if (a === b) { if (done) done(); return; }
  var dir = b > a ? 1 : -1, steps = [];
  for (var i = a; i !== b; i += dir) { var k = dir > 0 ? i : i - 1, L = atLegPts(k); steps.push({ L: L, v: L.v, k: k, rev: dir < 0, from: PL[PL_ORDER[i]].n, to: PL[PL_ORDER[i + dir]].n, stop: PL_ORDER[i + dir] }); }
  atTrip(steps, Object.assign({ end: PL_ORDER[b] }, opt), done);
}
/* from wherever you are to any stop or landmark */
function atGoTo(t) {
  if (ATL.trav || !ATL.el) return;
  var h = atHere(), lm = String(t).indexOf("lm:") === 0, to = atLL(t), name = lm ? LMX[t.slice(3)].n : PL[t].n;
  var arrive = function () { if (window.jArrive) jArrive(t); };
  if (!lm && !h.lm) { var a = PL_ORDER.indexOf(h.id), b = PL_ORDER.indexOf(t); if (a === b) { arrive(); return; } if (Math.abs(b - a) <= 2) { atTravel(a, b, {}, arrive); return; } }
  var v = atRide(t), say = lm ? ["يَلّا عَ" + LMX[t.slice(3)].ar + "!", "Off to " + name + "!"] : null;
  atTrip([{ L: atArc(h.ll, to), v: v, from: h.n, to: name, say: say }], { end: t }, arrive);
}

/* ---------- setup on the journey page ---------- */
function atInit() {
  var root = $("#atl"); if (!root) return;
  var vp = root.querySelector(".atl-vp");
  var E = ATL.el = { root: root, vp: vp, pl: vp.querySelector(".atl-pl"), hud: vp.querySelector(".atl-hud"), sheet: vp.querySelector(".atl-sheet"), peek: vp.querySelector(".atl-peekb"), hint: vp.querySelector(".atl-hint"), z: 0, puffs: 0 };
  var cvh = E.pl.querySelector(".atl-cvh"); cvh.appendChild(atwCanvas()); cvh.appendChild(atBoard());
  atFit();
  var li = PL_ORDER.indexOf(plLatest()), p = atP(atHere().ll);
  if (S.atl == null || S.atl > li) { S.atl = S.atl == null ? 0 : li; save(); }
  var pending = S.atl < li;
  if (ATL.keep) { ATL.cam = ATL.keep; ATL.keep = null; atClamp(); atApply(); }
  else {
    var whole = { cx: ATL.PW * 0.5, cy: ATL.PH * 0.56, s: ATL.fitS, t: 0 };
    ATL.cam = whole; atApply();
    if (!atReduced()) { vp.classList.add("pre"); requestAnimationFrame(function () { vp.classList.remove("pre"); vp.classList.add("drop"); }); }
    var after = function () {
      if (!pending) return;
      var from = S.atl, go = function () { if (!ATL.el || ATL.trav) return; atTravel(from, li, { chapter: li - from === 1, fast: li - from > 1 }, function () { S.atl = li; S.place = "auto"; S.at = ""; save(); if (window.jArrive) jArrive(PL_ORDER[li], 1); }); };
      /* the chapter trip waits until the map is on screen */
      var r = vp.getBoundingClientRect(); if (r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.3) go();
      else if (window.IntersectionObserver) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); go(); } }, { threshold: 0.6 }); io.observe(vp); E.io = io; }
    };
    atTween({ t: 50 }, ATL.seen ? 350 : 900, function () { setTimeout(function () { atTween({ cx: p[0], cy: p[1] - 10, s: ATL.fitS * (pending ? 2.2 : 3) }, ATL.seen ? 650 : 1200, after); }, ATL.seen ? 0 : 250); });
    ATL.seen = 1;
  }
  atGestures(); atAdapt();
  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-az]");
    if (b) { var k = b.getAttribute("data-az"); FX.play("tap");
      if (k === "in") atZoomAnim(1.7); else if (k === "out") atZoomAnim(1 / 1.7);
      else if (k === "fit") atTween({ cx: ATL.PW * 0.5, cy: ATL.PH * 0.56, s: ATL.fitS }, 600);
      else if (k === "tilt") { var on = ATL.cam.t < 20; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); atTween({ t: on ? 50 : 0 }, 600); }
      else if (k === "replay" && !ATL.trav) { var li2 = PL_ORDER.indexOf(plLatest()); if (li2 > 0) atTravel(0, li2, { fast: true }); else atTravel(0, 1, {}, function () { atLook(atHere().ll, 3, 700); }); }
      return; }
    var a = e.target.closest("[data-at]");
    if (a) { var act = a.getAttribute("data-at"), id = a.getAttribute("data-id");
      if (act === "x") { FX.play("close"); atSheet(null); }
      else if (act === "go") { atGoTo(id); }
      else if (act === "in") { var pn = $("#jPanel"); if (pn) pn.scrollIntoView({ behavior: "smooth", block: "start" }); }
      return; }
    var fo = e.target.closest("[data-fo]");
    if (fo) { atFocus(fo.getAttribute("data-fo")); return; }
    var st = e.target.closest("[data-ap]");
    if (st) { atFocus(st.getAttribute("data-ap")); return; }
    var lx = e.target.closest("[data-lx]");
    if (lx) { atFocus("lm:" + lx.getAttribute("data-lx")); return; }
  });
  E.onResize = function () { atFit(); atClamp(); atApply(); }; window.addEventListener("resize", E.onResize);
  setTimeout(function () { E.hint && E.hint.classList.add("gone"); }, 6000);
}
function atKill() {
  if (ATL.el && ATL.el.cullT) clearTimeout(ATL.el.cullT);
  if (ATL.trav) { ATL.trav.alive = false; ATL.trav = null; }
  cancelAnimationFrame(ATL.raf); cancelAnimationFrame(ATL.tw);
  if (ATL.unbind) ATL.unbind(); ATL.unbind = null;
  if (ATL.el && ATL.el.onResize) window.removeEventListener("resize", ATL.el.onResize);
  if (ATL.el && ATL.el.io) ATL.el.io.disconnect();
  ATL.el = null;
}
/* after a trip the map updates in place: pins, the ring, the place strip and the line under the title */
function atRefresh() {
  var E = ATL.el; if (!E) return;
  PL_ORDER.forEach(function (id, i) { var o = E.pl.querySelector('[data-ap="' + id + '"]'); if (o) { var d = document.createElement("div"); d.innerHTML = atStopHTML(id, i); o.replaceWith(d.firstChild); } });
  LMX_ORDER.forEach(function (id, i) { var o = E.pl.querySelector('[data-lx="' + id + '"]'); if (o) { var d = document.createElement("div"); d.innerHTML = atLxHTML(id, i); o.replaceWith(d.firstChild); } });
  var p = atP(atHere().ll), ring = E.pl.querySelector(".atl-ring"); if (ring) { ring.style.left = p[0] + "px"; ring.style.top = p[1] + "px"; }
  var strip = E.root.querySelector(".atl-strip"), sx = strip ? strip.scrollLeft : 0; if (strip) { var d2 = document.createElement("div"); d2.innerHTML = atStripHTML(); strip.replaceWith(d2.firstChild); E.root.querySelector(".atl-strip").scrollLeft = sx; }
  var sub = $("#atlSub"); if (sub) sub.innerHTML = atSub();
  E.peekId = null; atApply();
}

/* draw the board, the landmarks and the people in idle time after start-up, so opening the map is instant */
(function () {
  var warm = function () { try { atBoard(); PL_ORDER.forEach(atLm); LMX_ORDER.forEach(atLmx); Object.keys(ATL_DEC).forEach(atDec); for (var k = 0; k < 6; k++) atCar(k); } catch (e) { } };
  var warm2 = function () { try { var A0 = Object.assign({}, AV0, { pet: "none", acc: "none", hair: "short" }); ATL_FOLK.forEach(function (f) { avsSheet(Object.assign({}, A0, f[2])); }); ATL_FAUNA.forEach(function (f) { petSheet(f[2]); }); } catch (e) { } };
  var idle = function (fn, t) { setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 4000 }); else fn(); }, t); };
  idle(warm, 2500); idle(warm2, 4200);
})();
