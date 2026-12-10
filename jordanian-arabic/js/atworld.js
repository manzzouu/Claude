/* ATWORLD: the region around Jordan, so the board sits inside a real map instead of empty sky.
   It draws, in the same board coordinates as Jordan, the neighbours with their borders (Syria, Lebanon, Palestine,
   Israel, Egypt and Sinai, Saudi Arabia, Iraq, the edge of Turkey and Cyprus), the Mediterranean, the Gulfs of Aqaba
   and Suez and the Red Sea, rivers (Euphrates, Orontes, Litani, the Nile delta, the Suez Canal), mountains, the Nafud
   sands, farm circles around Tabuk and al-Jawf, roads, the old Hejaz line, and the main cities.
   The same drawing fills the board's own table (inside atbDraw) and a wide, softer canvas underneath it. */
"use strict";
var ATW = { L0: 31.2, L1: 42.8, B0: 25.6, B1: 38.2, cv: null };
function atwRect() { var a = atP([ATW.L0, ATW.B1]), b = atP([ATW.L1, ATW.B0]); return [a[0], a[1], b[0], b[1]]; }

var ATW_G = {
  turkey: [[35.92, 35.92], [36.2, 35.93], [36.35, 36.2], [36.55, 36.5], [36.65, 36.83], [37.4, 36.65], [38.5, 36.86], [40, 36.82], [41.0, 37.08], [42.36, 37.1], [42.9, 37.3], [42.9, 38.4], [31.0, 38.4], [31.0, 36.4]],
  syria: [[35.92, 35.92], [35.85, 35.85], [35.78, 35.52], [35.92, 35.36], [35.94, 35.18], [35.88, 34.89], [35.97, 34.64], [36.4, 34.63], [36.6, 34.2], [36.2, 33.85], [35.95, 33.55], [35.82, 33.35], [35.62, 33.25], [35.65, 32.95], [35.63, 32.69],
    [35.93, 32.72], [36.39, 32.38], [36.84, 32.31], [38.79, 33.37], [40.9, 34.38], [41.2, 34.8], [41.3, 35.6], [41.38, 36.5], [42.36, 37.1], [41.0, 37.08], [40, 36.82], [38.5, 36.86], [37.4, 36.65], [36.65, 36.83], [36.55, 36.5], [36.35, 36.2], [36.2, 35.93]],
  lebanon: [[35.97, 34.64], [35.8, 34.47], [35.66, 34.25], [35.62, 33.98], [35.48, 33.9], [35.36, 33.56], [35.19, 33.27], [35.1, 33.09], [35.5, 33.1], [35.57, 33.28], [35.62, 33.25], [35.82, 33.35], [35.95, 33.55], [36.2, 33.85], [36.6, 34.2], [36.4, 34.63]],
  israel: [[35.1, 33.09], [35.05, 32.82], [34.89, 32.5], [34.75, 32.06], [34.54, 31.67], [34.43, 31.52], [34.22, 31.32], [34.27, 31.22], [34.9, 29.49], [34.97, 29.55], [35.15, 30.15], [35.33, 30.9], [35.4, 31.2], [35.5, 31.5], [35.55, 31.75], [35.57, 32.3], [35.63, 32.69], [35.65, 32.95], [35.62, 33.25], [35.57, 33.28], [35.5, 33.1]],
  westbank: [[35.55, 32.39], [35.4, 32.52], [35.2, 32.53], [35.08, 32.45], [35.0, 32.25], [34.97, 32.05], [35.02, 31.88], [34.98, 31.78], [34.95, 31.6], [34.88, 31.42], [35.05, 31.36], [35.25, 31.37], [35.47, 31.4], [35.5, 31.5], [35.55, 31.75], [35.57, 32.3]],
  gaza: [[34.22, 31.32], [34.27, 31.22], [34.38, 31.33], [34.49, 31.45], [34.57, 31.55], [34.49, 31.6], [34.43, 31.52]],
  egypt: [[34.22, 31.32], [33.8, 31.13], [33.1, 31.18], [32.3, 31.27], [31.0, 31.6], [31.0, 25.4], [34.6, 25.4], [34.9, 29.49], [34.27, 31.22]],
  saudi: [[34.96, 29.36], [36.07, 29.19], [36.5, 29.5], [36.75, 29.87], [37.5, 30.0], [37.67, 30.33], [37.98, 30.5], [37.0, 31.5], [39.3, 32.23], [40.4, 31.95], [41.4, 31.4], [42.1, 31.1], [43.0, 30.85], [43.0, 25.4], [34.6, 25.4]],
  iraq: [[38.79, 33.37], [39.3, 32.23], [40.4, 31.95], [41.4, 31.4], [42.1, 31.1], [43.0, 30.85], [43.0, 37.3], [42.36, 37.1], [41.38, 36.5], [41.3, 35.6], [41.2, 34.8], [40.9, 34.38]],
  cyprus: [[32.27, 35.1], [32.4, 34.75], [32.9, 34.65], [33.3, 34.7], [33.7, 34.95], [34.08, 34.98], [33.9, 35.25], [34.58, 35.69], [34.2, 35.55], [33.6, 35.36], [33.0, 35.4], [32.7, 35.18]],
  med: [[31.0, 36.7], [32.0, 36.55], [32.83, 36.02], [33.5, 36.15], [33.93, 36.38], [34.64, 36.8], [35.3, 36.55], [35.6, 36.6], [35.95, 36.75], [36.17, 36.59], [35.88, 36.41], [35.93, 36.08], [35.85, 35.85], [35.78, 35.52], [35.92, 35.36], [35.94, 35.18],
    [35.88, 34.89], [35.97, 34.64], [35.8, 34.47], [35.66, 34.25], [35.64, 34.12], [35.62, 33.98], [35.48, 33.9], [35.45, 33.73], [35.36, 33.56], [35.19, 33.27], [35.1, 33.09], [35.07, 32.93], [35.05, 32.82], [34.96, 32.83], [34.94, 32.7], [34.89, 32.5],
    [34.85, 32.33], [34.79, 32.17], [34.75, 32.06], [34.63, 31.8], [34.54, 31.67], [34.43, 31.52], [34.22, 31.32], [33.8, 31.13], [33.1, 31.18], [32.3, 31.27], [32.0, 31.45], [31.8, 31.52], [31.0, 31.62]],
  redsea: [[32.55, 29.97], [32.62, 29.85], [32.75, 29.55], [32.95, 29.2], [33.2, 28.85], [33.45, 28.45], [33.7, 28.1], [34.0, 27.85], [34.25, 27.73], [34.32, 27.88], [34.45, 28.1], [34.5, 28.45], [34.62, 28.85], [34.7, 29.05], [34.82, 29.35], [34.9, 29.49], [34.96, 29.55],
    [35.0, 29.53], [34.99, 29.4], [34.94, 29.25], [34.82, 28.85], [34.72, 28.45], [34.64, 28.1], [35.0, 27.95], [35.5, 27.6], [35.85, 27.1], [36.2, 26.6], [36.4, 26.1], [36.6, 25.4], [34.3, 25.4], [34.28, 26.1], [33.94, 26.75], [33.83, 27.25], [33.55, 27.75], [33.1, 28.36], [32.65, 29.12], [32.35, 29.6]],
  galilee: [[35.54, 32.9], [35.62, 32.9], [35.65, 32.82], [35.62, 32.71], [35.57, 32.71], [35.53, 32.8]],
  assad: [[38.05, 36.0], [38.3, 35.95], [38.6, 35.88], [38.62, 35.95], [38.35, 36.05], [38.15, 36.12]],
  bardawil: [[32.95, 31.15], [33.15, 31.08], [33.45, 31.05], [33.55, 31.12], [33.2, 31.17]],
  bitter: [[32.33, 30.42], [32.38, 30.33], [32.48, 30.22], [32.55, 30.25], [32.42, 30.38]]
};
var ATW_BORDERS = [
  [[35.97, 34.64], [36.4, 34.63], [36.6, 34.2], [36.2, 33.85], [35.95, 33.55], [35.82, 33.35], [35.62, 33.25]],
  [[35.62, 33.25], [35.57, 33.28], [35.5, 33.1], [35.1, 33.09]],
  [[35.62, 33.25], [35.65, 32.95], [35.63, 32.69]],
  [[38.79, 33.37], [40.9, 34.38], [41.2, 34.8], [41.3, 35.6], [41.38, 36.5], [42.36, 37.1]],
  [[35.92, 35.92], [36.2, 35.93], [36.35, 36.2], [36.55, 36.5], [36.65, 36.83], [37.4, 36.65], [38.5, 36.86], [40, 36.82], [41.0, 37.08], [42.36, 37.1], [42.9, 37.3]],
  [[39.3, 32.23], [40.4, 31.95], [41.4, 31.4], [42.1, 31.1], [43.0, 30.85]],
  [[34.22, 31.32], [34.27, 31.22], [34.9, 29.49]]
];
var ATW_LINES = [ATW_G.westbank.concat([ATW_G.westbank[0]]), [[34.27, 31.22], [34.38, 31.33], [34.49, 31.45], [34.57, 31.55], [34.49, 31.6]]];
var ATW_RIVERS = [
  [[38.0, 36.9], [38.05, 36.5], [38.2, 36.0], [38.6, 35.9], [39.0, 35.95], [39.6, 35.7], [40.14, 35.33], [40.5, 34.9], [40.92, 34.45], [41.5, 34.42], [41.98, 34.37], [42.36, 34.13], [42.6, 33.85], [42.82, 33.64], [43.1, 33.4]],
  [[40.75, 37.0], [40.6, 36.5], [40.4, 35.9], [40.43, 35.15]],
  [[36.35, 34.0], [36.55, 34.4], [36.72, 34.73], [36.75, 35.13], [36.4, 35.6], [36.35, 36.2], [36.05, 36.18], [35.95, 36.05]],
  [[36.2, 33.95], [35.85, 33.55], [35.55, 33.35], [35.25, 33.35]],
  [[35.62, 33.25], [35.61, 33.05], [35.6, 32.9]],
  [[31.8, 31.5], [31.5, 30.9], [31.3, 30.4], [31.2, 30.0]],
  [[31.2, 31.55], [31.15, 31.0], [31.1, 30.4]]
];
var ATW_ROADS = [
  [[36.29, 33.51], [36.25, 33.1], [36.1, 32.62], [36.0, 32.56]],
  [[36.29, 33.51], [36.6, 34.2], [36.72, 34.73], [36.75, 35.13], [36.9, 35.6], [37.16, 36.2]],
  [[36.29, 33.51], [35.9, 33.75], [35.5, 33.89]],
  [[35.5, 33.89], [35.36, 33.56], [35.19, 33.27], [35.07, 32.93], [34.99, 32.8], [34.78, 32.08], [34.55, 31.67], [34.45, 31.5]],
  [[35.82, 34.44], [35.5, 33.89]], [[35.82, 34.44], [35.88, 34.89], [35.78, 35.52]], [[36.72, 34.73], [35.82, 34.44]],
  [[35.22, 31.78], [34.78, 32.08]], [[35.22, 31.78], [35.45, 31.86]],
  [[38.6, 33.2], [38.79, 33.37], [39.5, 33.15], [40.28, 33.04], [41.5, 33.3], [43.0, 33.4]],
  [[36.72, 34.73], [37.6, 34.6], [38.28, 34.55], [39.2, 34.9], [40.14, 35.33]],
  [[36.07, 29.19], [36.4, 28.8], [36.57, 28.38], [36.9, 27.8], [37.2, 27.0]],
  [[35.0, 29.4], [34.93, 29.0], [35.2, 28.2], [35.7, 27.35]],
  [[37.5, 31.4], [37.34, 31.33], [38.0, 30.8], [38.23, 30.5], [39.2, 30.2], [40.2, 29.97]],
  [[34.9, 29.49], [34.68, 29.0], [34.52, 28.5], [34.33, 27.91]],
  [[32.55, 29.97], [32.3, 30.6], [32.3, 31.27]], [[32.55, 29.97], [31.2, 30.05]],
  [[34.27, 31.22], [33.8, 31.13], [32.3, 31.27]]
];
var ATW_RAIL = [[[36.1, 32.62], [36.2, 33.0], [36.29, 33.51]], [[36.05, 29.3], [36.3, 28.9], [36.57, 28.38], [36.85, 27.8], [37.1, 27.0]]];
/* name, Arabic, [lon, lat], capital */
var ATW_CITIES = [
  ["Damascus", "دمشق", [36.29, 33.51], 1], ["Beirut", "بيروت", [35.5, 33.89], 1], ["Jerusalem", "القدس", [35.23, 31.78]], ["Gaza", "غزة", [34.46, 31.5]],
  ["Haifa", "حيفا", [34.99, 32.8]], ["Tel Aviv", "تل أبيب", [34.78, 32.08]], ["Homs", "حمص", [36.72, 34.73]], ["Aleppo", "حلب", [37.16, 36.2]], ["Tripoli", "طرابلس", [35.84, 34.44]],
  ["Latakia", "اللاذقية", [35.78, 35.52]], ["Daraa", "درعا", [36.1, 32.62]], ["Deir ez-Zor", "دير الزور", [40.14, 35.33]], ["Palmyra", "تدمر", [38.28, 34.55]], ["Rutba", "الرطبة", [40.28, 33.04]],
  ["Tabuk", "تبوك", [36.57, 28.38]], ["Sakaka", "سكاكا", [40.2, 29.97]], ["Qurayyat", "القريات", [37.34, 31.33]], ["Port Said", "بورسعيد", [32.3, 31.26]], ["Suez", "السويس", [32.55, 29.97]],
  ["Sharm el-Sheikh", "شرم الشيخ", [34.33, 27.91]], ["Eilat", "إيلات", [34.95, 29.56]], ["Nicosia", "نيقوسيا", [33.36, 35.17], 1]
];
var ATW_LABELS = [
  [[38.1, 34.95], "Syria", "سوريا", "nb"], [[41.9, 32.4], "Iraq", "العراق", "nb"], [[39.0, 28.3], "Saudi Arabia", "السعودية", "nb"], [[32.3, 28.4], "Egypt", "مصر", "nb"],
  [[36.0, 34.15], "Lebanon", "لبنان", "nb sm"], [[35.25, 32.05], "Palestine", "فلسطين", "nb sm"], [[34.78, 30.75], "Israel", "إسرائيل", "nb sm"], [[38.6, 37.55], "Turkey", "تركيا", "nb sm"], [[33.15, 35.0], "Cyprus", "قبرص", "nb sm"],
  [[33.0, 33.2], "Mediterranean Sea", "البَحْر المُتَوَسِّط", "sea"], [[35.3, 26.6], "Red Sea", "البَحِر الأَحْمَر", "sea"], [[40.8, 28.75], "An Nafud", "النفود", "ft z2"], [[39.4, 33.9], "Syrian Desert", "بادية الشام", "ft z2"],
  [[33.75, 29.35], "Sinai", "سيناء", "ft"], [[40.55, 34.95], "Euphrates", "الفرات", "ft z2"], [[35.95, 33.43], "Mount Hermon", "جبل الشيخ", "ft z2"], [[32.95, 29.6], "Gulf of Suez", "خليج السويس", "ft z2"]
];

function atwNoise() {
  if (ATW.nz) return ATW.nz;
  var c = document.createElement("canvas"); c.width = 90; c.height = 110; var g = c.getContext("2d"), d = g.createImageData(90, 110), r = atRnd(7);
  for (var i = 0; i < d.data.length; i += 4) { var v = r(); d.data[i] = v < 0.5 ? 205 : 255; d.data[i + 1] = v < 0.5 ? 190 : 250; d.data[i + 2] = v < 0.5 ? 150 : 236; d.data[i + 3] = Math.round(r() * 90); }
  g.putImageData(d, 0, 0); return ATW.nz = c;
}
/* draw the region into a context whose transform is already set to board coordinates; vw is the visible board rect */
function atwDraw(x, R, vw) {
  var rect = atwRect(), rnd = atRnd(71), P = atP, PS = function (a) { return a.map(atP); }, G = ATW_G;
  vw = vw || rect;
  var near = function (a, b, m) { m = m || 30; return a > vw[0] - m && a < vw[2] + m && b > vw[1] - m && b < vw[3] + m; };
  var line = function (pts) { x.beginPath(); pts.forEach(function (p, i) { x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); };
  var curve = function (pts, closed) {
    x.beginPath(); var n = pts.length; if (n < 3) { line(pts); return; }
    if (closed) { var m0 = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2]; x.moveTo(m0[0], m0[1]); for (var i = 0; i < n; i++) { var a = pts[i], b = pts[(i + 1) % n]; x.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } x.closePath(); }
    else { x.moveTo(pts[0][0], pts[0][1]); for (var j = 1; j < n - 1; j++) x.quadraticCurveTo(pts[j][0], pts[j][1], (pts[j][0] + pts[j + 1][0]) / 2, (pts[j][1] + pts[j + 1][1]) / 2); x.lineTo(pts[n - 1][0], pts[n - 1][1]); }
  };
  var fill = function (ll, col, soft) { var p = PS(ll); x.save(); if (soft) { x.shadowColor = col; x.shadowBlur = soft * 1.8 * R; } curve(p, true); x.fillStyle = col; x.fill(); x.restore(); return p; };
  var bbox = function (p) { var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; }); return [Math.min.apply(0, xs), Math.min.apply(0, ys), Math.max.apply(0, xs), Math.max.apply(0, ys)]; };
  /* n points inside a polygon; the random stream is always used the same way, so every canvas draws the same thing */
  var scatter = function (ll, n, fn) { var p = PS(ll), b = bbox(p), k = 0, g = 0; while (k < n && g++ < n * 30) { var q = [b[0] + rnd() * (b[2] - b[0]), b[1] + rnd() * (b[3] - b[1])], s1 = rnd(), s2 = rnd(); if (atIn(q, p)) { k++; if (near(q[0], q[1])) fn(q[0], q[1], s1, s2, k); } } };

  /* land, with a soft mottle like a printed relief map */
  var bg = x.createLinearGradient(0, rect[1], 0, rect[3]); bg.addColorStop(0, "#e4e2cc"); bg.addColorStop(0.5, "#ece2c6"); bg.addColorStop(1, "#f0dcb8");
  x.fillStyle = bg; x.fillRect(rect[0], rect[1], rect[2] - rect[0], rect[3] - rect[1]);
  x.save(); x.imageSmoothingEnabled = true; x.globalAlpha = 0.5; x.drawImage(atwNoise(), rect[0], rect[1], rect[2] - rect[0], rect[3] - rect[1]); x.restore();
  /* each country a slightly different tint */
  fill(G.turkey, "#dfe1c4"); fill(G.syria, "#e5e1c3"); fill(G.iraq, "#e9dec0"); fill(G.saudi, "#f1dcb4"); fill(G.egypt, "#efdeb9"); fill(G.israel, "#e3ddbf"); fill(G.lebanon, "#d6dfb8"); fill(G.westbank, "#e8dcba"); fill(G.gaza, "#e8dcba");
  /* landscapes, feathered softly into the land around them */
  x.save(); x.globalAlpha = 0.62;
  fill([[39.0, 29.3], [40.6, 29.15], [42.6, 28.9], [42.6, 27.4], [41.0, 27.35], [39.4, 27.7], [38.7, 28.3]], "#f3c992", 26);
  fill([[35.4, 29.25], [36.3, 29.0], [37.1, 28.5], [36.9, 27.6], [35.9, 27.8], [35.3, 28.5]], "#ecb788", 20);
  fill([[37.6, 33.3], [39.4, 33.8], [40.5, 34.3], [40.1, 35.0], [38.4, 34.9], [37.3, 34.2]], "#e6dcc2", 26);
  fill([[33.4, 29.1], [34.2, 29.0], [34.5, 28.4], [34.25, 27.85], [33.7, 28.2], [33.3, 28.7]], "#d9b994", 16);
  fill([[34.4, 30.6], [34.9, 30.3], [35.15, 29.7], [34.95, 29.6], [34.5, 30.0]], "#ecd3a6", 16);
  fill([[35.7, 33.9], [36.15, 34.15], [36.4, 34.55], [36.2, 34.65], [35.9, 34.35], [35.6, 34.0]], "#bfd3a0", 12);
  fill([[35.0, 33.05], [35.55, 33.05], [35.6, 32.7], [35.25, 32.6], [35.0, 32.75]], "#cddcae", 10);
  fill([[35.0, 32.4], [35.4, 32.4], [35.35, 31.45], [35.0, 31.5], [34.95, 31.9]], "#d6dcb2", 10);
  fill([[31.0, 31.6], [31.85, 31.5], [32.2, 31.25], [32.25, 30.6], [31.9, 30.1], [31.0, 30.0]], "#c7d9a2", 14);
  fill([[36.4, 33.1], [37.2, 33.0], [37.1, 32.35], [36.6, 32.4], [36.4, 32.7]], "#d6d0c2", 12);
  fill([[35.9, 33.7], [36.4, 33.75], [36.85, 34.25], [36.5, 34.4], [36.1, 34.0]], "#d2d6b0", 10);
  fill([[31.0, 37.0], [33.5, 36.9], [36.0, 37.05], [38.0, 37.4], [42.9, 37.6], [42.9, 38.4], [31.0, 38.4]], "#cfd6b0", 30);
  x.restore();
  /* Euphrates valley, green on both banks */
  x.save(); curve(PS(ATW_RIVERS[0])); x.strokeStyle = "rgba(150,190,110,.55)"; x.lineWidth = 16; x.stroke(); x.restore();
  /* sand dunes in the Nafud and across northern Arabia */
  x.save(); x.lineWidth = 0.9;
  scatter([[38.9, 29.2], [42.6, 28.9], [42.6, 27.4], [39.4, 27.7]], 420, function (a, b, s1) { x.strokeStyle = s1 < 0.5 ? "rgba(190,120,60,.35)" : "rgba(255,240,210,.6)"; x.beginPath(); x.arc(a, b + 6, 5 + s1 * 5, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); });
  scatter([[38.0, 30.4], [42.9, 30.9], [42.9, 29.2], [38.8, 29.4]], 160, function (a, b, s1) { x.strokeStyle = "rgba(180,130,80,.22)"; x.beginPath(); x.arc(a, b + 6, 5 + s1 * 4, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); });
  x.restore();
  /* gravel of the Syrian and Iraqi deserts, the black basalt of Jabal al-Arab */
  scatter([[37.6, 33.3], [42.9, 33.0], [42.9, 31.2], [39.4, 32.4]], 520, function (a, b, s1) { x.fillStyle = s1 < 0.5 ? "rgba(150,120,80,.32)" : "rgba(255,255,240,.5)"; x.beginPath(); x.arc(a, b, 0.7 + s1 * 0.6, 0, Math.PI * 2); x.fill(); });
  scatter([[36.4, 33.1], [37.2, 33.0], [37.1, 32.35], [36.6, 32.4]], 200, function (a, b, s1) { x.fillStyle = s1 < 0.6 ? "rgba(110,102,92,.6)" : "rgba(165,156,142,.6)"; x.beginPath(); x.ellipse(a, b, 0.8 + s1, 0.6 + s1 * 0.5, 0, 0, Math.PI * 2); x.fill(); });
  /* mountain ranges: little ridges, lit on the left, shaded on the right */
  var ridges = function (ll, n, sz, col) { scatter(ll, n, function (a, b, s1) { var h = sz * (0.6 + s1 * 0.7), w = h * 1.4; x.beginPath(); x.moveTo(a - w, b); x.lineTo(a, b - h); x.lineTo(a + w, b); x.closePath(); x.fillStyle = col[0]; x.fill(); x.beginPath(); x.moveTo(a, b - h); x.lineTo(a + w, b); x.lineTo(a + w * 0.2, b); x.closePath(); x.fillStyle = col[1]; x.fill(); }); };
  ridges([[35.7, 33.9], [36.15, 34.15], [36.4, 34.55], [36.2, 34.65], [35.9, 34.35], [35.6, 34.0]], 60, 6, ["rgba(140,160,110,.55)", "rgba(80,100,70,.45)"]);
  ridges([[35.9, 33.7], [36.4, 33.75], [36.85, 34.25], [36.5, 34.4], [36.1, 34.0]], 40, 6, ["rgba(170,160,120,.5)", "rgba(110,95,70,.45)"]);
  ridges([[33.4, 29.1], [34.2, 29.0], [34.5, 28.4], [34.25, 27.85], [33.7, 28.2], [33.3, 28.7]], 110, 7, ["rgba(190,140,100,.6)", "rgba(120,80,55,.5)"]);
  ridges([[35.4, 29.25], [36.3, 29.0], [37.1, 28.5], [36.9, 27.6], [35.9, 27.8], [35.3, 28.5]], 70, 6, ["rgba(200,120,80,.55)", "rgba(140,70,45,.5)"]);
  ridges([[31.2, 37.2], [36.0, 37.2], [38.0, 37.6], [42.8, 37.8], [42.8, 38.3], [31.2, 38.3]], 160, 8, ["rgba(150,160,120,.5)", "rgba(90,100,75,.45)"]);
  ridges([[32.6, 34.85], [33.2, 34.8], [33.3, 35.0], [32.8, 35.05]], 14, 4, ["rgba(150,160,110,.6)", "rgba(90,100,70,.5)"]);
  x.save(); var hm = P([35.86, 33.42]); x.fillStyle = "rgba(255,255,255,.9)"; x.beginPath(); x.ellipse(hm[0], hm[1], 7, 3.5, -0.3, 0, Math.PI * 2); x.fill(); x.restore();
  /* olive groves and orchards */
  scatter([[35.0, 33.05], [35.55, 33.05], [35.6, 32.5], [35.0, 32.4], [34.95, 31.6], [35.35, 31.45], [35.45, 32.4]], 260, function (a, b) { x.fillStyle = "rgba(110,140,80,.6)"; x.beginPath(); x.arc(a, b, 0.9, 0, Math.PI * 2); x.fill(); });
  scatter([[31.0, 31.6], [31.85, 31.5], [32.2, 31.25], [32.25, 30.6], [31.9, 30.1], [31.0, 30.0]], 140, function (a, b, s1) { x.fillStyle = s1 < 0.5 ? "rgba(120,160,80,.45)" : "rgba(200,210,140,.5)"; x.fillRect(a, b, 3 + s1 * 4, 2 + s1 * 2); });
  /* the green farm circles of Tabuk, al-Jawf and Wadi Sirhan, watered from deep wells */
  var pivots = function (c, n, sp) { var o = P(c); for (var i = 0; i < n; i++) { var a = o[0] + ((i % 4) - 1.5) * sp + (rnd() - 0.5) * 3, b = o[1] + (Math.floor(i / 4) - 1) * sp + (rnd() - 0.5) * 3; if (!near(a, b)) continue; x.fillStyle = rnd() < 0.7 ? "#8fbf5c" : "#c9b27a"; x.beginPath(); x.arc(a, b, sp * 0.42, 0, Math.PI * 2); x.fill(); x.strokeStyle = "rgba(60,90,40,.35)"; x.lineWidth = 0.5; x.stroke(); } };
  pivots([36.75, 28.55], 12, 9); pivots([40.0, 29.85], 8, 8); pivots([38.2, 30.55], 8, 7); pivots([37.6, 30.9], 4, 7);
  /* water */
  var sea = function (ll, a, b) {
    var p = PS(ll), bb = bbox(p), g = x.createLinearGradient(bb[0], bb[1], bb[2], bb[3]); g.addColorStop(0, a); g.addColorStop(1, b);
    curve(p, true); x.fillStyle = g; x.fill();
    x.save(); curve(p, true); x.clip(); curve(p, true); x.strokeStyle = "rgba(190,236,246,.7)"; x.lineWidth = 9; x.stroke(); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 2.4; x.stroke();
    x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 0.8;
    var n = Math.min(160, Math.round((bb[2] - bb[0]) * (bb[3] - bb[1]) / 2600));
    for (var i = 0; i < n; i++) { var wx = bb[0] + rnd() * (bb[2] - bb[0]), wy = bb[1] + rnd() * (bb[3] - bb[1]); if (!near(wx, wy)) continue; x.beginPath(); x.moveTo(wx, wy); x.quadraticCurveTo(wx + 4, wy - 2, wx + 8, wy); x.quadraticCurveTo(wx + 12, wy + 2, wx + 16, wy); x.stroke(); }
    x.restore(); curve(p, true); x.strokeStyle = "rgba(60,120,150,.35)"; x.lineWidth = 0.8; x.stroke();
  };
  sea(G.med, "#9fd3e6", "#5fb0d2"); sea(G.redsea, "#5cbad8", "#3d9cc4");
  fill(G.cyprus, "#dde0bf"); curve(PS(G.cyprus), true); x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 1.4; x.stroke();
  ridges([[32.6, 34.85], [33.2, 34.8], [33.3, 35.0], [32.8, 35.05]], 10, 4, ["rgba(150,160,110,.6)", "rgba(90,100,70,.5)"]);
  [G.galilee, G.assad, G.bardawil, G.bitter].forEach(function (l) { sea(l, "#8fd6e8", "#4fb2cf"); });
  x.save(); x.lineCap = "round"; x.lineJoin = "round";
  ATW_RIVERS.forEach(function (r, i) { var p = PS(r); curve(p); x.strokeStyle = "#4a9ec8"; x.lineWidth = i === 0 ? 2.6 : 1.6; x.stroke(); curve(p); x.strokeStyle = "rgba(190,236,246,.8)"; x.lineWidth = i === 0 ? 0.9 : 0.5; x.stroke(); });
  line(PS([[32.3, 31.27], [32.32, 30.6], [32.3, 30.45], [32.4, 30.3], [32.55, 30.15], [32.55, 29.97]])); x.strokeStyle = "#3d9cc4"; x.lineWidth = 2; x.stroke();
  x.restore();
  /* roads and the old Hejaz line */
  x.save(); x.lineCap = "round"; x.lineJoin = "round";
  ATW_ROADS.forEach(function (r) { var p = PS(r); curve(p); x.strokeStyle = "rgba(110,96,90,.38)"; x.lineWidth = 2.4; x.stroke(); curve(p); x.strokeStyle = "rgba(255,250,236,.85)"; x.lineWidth = 1.1; x.stroke(); });
  ATW_RAIL.forEach(function (r) { var p = PS(r); curve(p); x.strokeStyle = "rgba(90,60,40,.5)"; x.lineWidth = 1.2; x.stroke(); x.setLineDash([1, 3]); curve(p); x.lineWidth = 3; x.stroke(); x.setLineDash([]); });
  x.restore();
  /* borders: a soft light band with a dashed line on top */
  x.save(); x.lineCap = "round"; x.lineJoin = "round";
  ATW_BORDERS.forEach(function (b) { var p = PS(b); line(p); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 5; x.stroke(); line(p); x.strokeStyle = "rgba(120,70,80,.55)"; x.lineWidth = 1.4; x.setLineDash([6, 3, 1.5, 3]); x.stroke(); x.setLineDash([]); });
  ATW_LINES.forEach(function (b) { line(PS(b)); x.strokeStyle = "rgba(120,70,80,.4)"; x.lineWidth = 1; x.setLineDash([3, 3]); x.stroke(); x.setLineDash([]); });
  x.restore();
  /* cities: a white dot with a dark ring; capitals get a second ring */
  ATW_CITIES.forEach(function (c) { var p = P(c[2]); if (!near(p[0], p[1])) return; x.beginPath(); x.arc(p[0], p[1], c[3] ? 4.2 : 3, 0, Math.PI * 2); x.fillStyle = "#fff"; x.fill(); x.lineWidth = 1.3; x.strokeStyle = "rgba(60,50,70,.8)"; x.stroke(); if (c[3]) { x.beginPath(); x.arc(p[0], p[1], 1.6, 0, Math.PI * 2); x.fillStyle = "rgba(60,50,70,.85)"; x.fill(); } });
  /* a faint graticule every degree */
  x.save(); x.strokeStyle = "rgba(120,96,60,.12)"; x.lineWidth = 0.7; x.setLineDash([3, 4]);
  for (var lo = 32; lo <= 42; lo++) { var a1 = P([lo, ATW.B1]), b1 = P([lo, ATW.B0]); x.beginPath(); x.moveTo(a1[0], a1[1]); x.lineTo(b1[0], b1[1]); x.stroke(); }
  for (var la = 26; la <= 38; la++) { var a2 = P([ATW.L0, la]), b2 = P([ATW.L1, la]); x.beginPath(); x.moveTo(a2[0], a2[1]); x.lineTo(b2[0], b2[1]); x.stroke(); }
  x.restore();
  /* compass rose and a 100 km scale bar in the Arabian sands */
  (function () {
    var c = P([41.75, 26.75]), r = 34; if (!near(c[0], c[1], 80)) return; x.save(); x.translate(c[0], c[1]);
    x.strokeStyle = "rgba(90,64,40,.55)"; x.lineWidth = 1; x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(0, 0, r - 4, 0, Math.PI * 2); x.stroke();
    for (var i = 0; i < 8; i++) { var an = i * Math.PI / 4, L = i % 2 ? r * 0.62 : r * 1.05, w = i % 2 ? 3.5 : 6;
      x.save(); x.rotate(an); x.beginPath(); x.moveTo(0, -L); x.lineTo(w, 0); x.lineTo(0, 0); x.closePath(); x.fillStyle = i === 0 ? "#c8322f" : "rgba(90,64,40,.75)"; x.fill();
      x.beginPath(); x.moveTo(0, -L); x.lineTo(-w, 0); x.lineTo(0, 0); x.closePath(); x.fillStyle = i === 0 ? "#e8574f" : "rgba(150,120,80,.55)"; x.fill(); x.restore(); }
    x.fillStyle = "rgba(90,64,40,.85)"; x.font = "700 11px Readex Pro, system-ui, sans-serif"; x.textAlign = "center"; x.fillText("N", 0, -r - 5);
    var k100 = 100 / 94.6 * 186; x.translate(-k100 / 2, r + 26); x.fillStyle = "rgba(90,64,40,.8)"; x.fillRect(0, 0, k100 / 2, 3); x.strokeStyle = "rgba(90,64,40,.8)"; x.lineWidth = 1; x.strokeRect(0, 0, k100, 3);
    x.font = "600 9px Readex Pro, system-ui, sans-serif"; x.fillText("0", 0, -3); x.fillText("50", k100 / 2, -3); x.fillText("100 km", k100, -3);
    x.restore();
  })();
}

/* the wide, softer canvas under the board, fading into haze at its edges */
function atwCanvas() {
  if (ATW.cv) return ATW.cv;
  var r = atwRect(), W = r[2] - r[0], H = r[3] - r[1], R = Math.min(1, Math.sqrt(3.4e6 / (W * H)));
  var cv = document.createElement("canvas"); cv.width = Math.round(W * R); cv.height = Math.round(H * R); var x = cv.getContext("2d");
  x.setTransform(R, 0, 0, R, -r[0] * R, -r[1] * R); x.lineJoin = "round"; x.lineCap = "round";
  atwDraw(x, R);
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "destination-out";
  var fade = function (x0, y0, x1, y1) { var g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height); };
  var e = Math.round(Math.min(cv.width, cv.height) * 0.12);
  fade(0, 0, e, 0); fade(cv.width, 0, cv.width - e, 0); fade(0, 0, 0, e * 1.6); fade(0, cv.height, 0, cv.height - e);
  cv.className = "atl-cv smooth atl-wd"; cv.style.left = r[0] + "px"; cv.style.top = r[1] + "px"; cv.style.width = W + "px"; cv.style.height = H + "px";
  return ATW.cv = cv;
}
/* names of countries, seas, deserts and cities, flat on the map */
function atwLabels() {
  var o = ATW_LABELS.map(function (l) { return atFlatAt(l[0], "atl-rl " + l[3], esc(l[1]) + '<span class="ar">' + l[2] + '</span>'); }).join("");
  o += ATW_CITIES.map(function (c) { return atFlatAt([c[2][0], c[2][1] + 0.075], "atl-rl nc z2" + (c[3] ? " cap" : ""), esc(c[0]) + '<span class="ar">' + c[1] + '</span>'); }).join("");
  return o;
}
/* boats on the seas, cedars in Lebanon, palms at the oases, camels in the sands */
function atwDeco() {
  var bb = function (ll, k, sc, cls) { return atBB(ll, cls || "atl-dec z2", atImg(atDec(k), sc || 2)); };
  var o = [[33.9, 32.45], [33.1, 34.1], [32.5, 32.2], [34.6, 35.3]].map(function (p) { return bb(p, "boat", 2, "atl-boat"); }).join("");
  o += [[35.25, 27.25], [33.8, 27.0], [34.6, 28.6]].map(function (p) { return bb(p, "boat", 1.6, "atl-boat"); }).join("");
  o += [[36.0, 34.25], [36.06, 34.28], [35.95, 34.2], [35.82, 33.85]].map(function (p) { return bb(p, "pine"); }).join("");
  o += [[36.6, 28.45], [36.68, 28.4], [40.15, 29.95], [40.22, 29.92], [38.26, 34.57], [32.38, 31.2], [34.35, 27.95]].map(function (p) { return bb(p, "palm"); }).join("");
  var camel = petSheet("camel");
  o += [[40.3, 28.4], [39.6, 28.0], [37.9, 34.2]].map(function (p) { return atBB(p, "atl-dec z2", atSheetSpr(camel, PETW, PETH, 4, 1, 1.4)); }).join("");
  return o;
}
