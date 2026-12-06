/* The nine journey stops, redrawn at twice the detail and modelled on the real places.
   They replace the first-generation sprites in ATL_LM; the map shows them at half the old pixel scale, so they keep their size. */
(function () {
  var flagWave = function (g, x0, y0, w, h, rows, tri) {
    for (var i = 0; i < w; i++) {
      var off = Math.round(Math.sin(i / 3.2) * 1.2), y = y0 + off, sh = i % 6 < 3 ? 0 : 0.08;
      rows.forEach(function (r, k) { g.r(x0 + i, y + Math.round(k * h / rows.length), 1, Math.round(h / rows.length), sh ? dk(r, sh) : r); });
      if (i < tri) { var half = (h / 2) * (1 - i / tri); g.r(x0 + i, Math.round(y + h / 2 - half), 1, Math.max(1, Math.round(half * 2)), "#d8262c"); }
    }
  };
  /* a fluted round shaft: light edge, mid, shaded edge, thin flutes */
  var shaft = function (g, x, y0, y1, w, L, M, D) {
    g.r(x, y0, w, y1 - y0, M); g.r(x, y0, 1, y1 - y0, L); g.r(x + 1, y0, 1, y1 - y0, lt(M, 0.08));
    g.r(x + w - 2, y0, 2, y1 - y0, D); for (var i = x + 3; i < x + w - 2; i += 2) g.vl(i, y0 + 1, y1 - 2, dk(M, 0.07));
  };
  var palm = function (g, x, y, h, lean) {
    for (var k = 0; k <= h; k++) { var px = x + Math.round(lean * k * k / (h * h)); g.r(px, y - k, 2, 1, k % 3 ? "#8a5a2b" : "#6b4220"); g.p(px + 1, y - k, k % 3 ? "#a8743c" : "#80512a"); }
    var tx = x + lean + 1, ty = y - h;
    [[-9, 3], [-7, -2], [-3, -5], [3, -5], [8, -2], [10, 3], [-5, 5], [6, 5]].forEach(function (f, i) { var c = i % 2 ? "#2f8a4a" : "#47b05a"; g.line(tx, ty, tx + f[0], ty + f[1], c); g.line(tx, ty + 1, tx + f[0], ty + f[1] + 1, dk(c, 0.2)); });
    g.r(tx - 1, ty, 3, 2, "#7a3a1e"); g.p(tx, ty + 2, "#5a2a14");
  };
  var stars = function (g, pts) { pts.forEach(function (s, i) { var c = i % 3 === 0 ? "#ffe9a0" : "#ffffff"; g.p(s[0], s[1], c); if (s[2]) { g.p(s[0] - 1, s[1], "#9aa4d8"); g.p(s[0] + 1, s[1], "#9aa4d8"); g.p(s[0], s[1] - 1, "#9aa4d8"); g.p(s[0], s[1] + 1, "#9aa4d8"); } }); };
  /* Al-Khazneh, the Treasury: a two-storey Hellenistic facade cut into the cliff */
  var treasury = function (g, P, ox, oy) {
    var X = function (x) { return ox + x; }, Y = function (y) { return oy + y; };
    g.r(X(8), Y(2), 48, 58, P.face); g.dith(X(44), Y(2), 12, 58, P.shade, 1);
    /* upper storey: side pavilions with broken pediments and the round tholos */
    [[9, 22], [43, 56]].forEach(function (s, k) {
      var x0 = s[0], x1 = s[1];
      g.r(X(x0), Y(13), x1 - x0, 10, P.face); g.r(X(x0), Y(12), x1 - x0, 1, P.lite);
      [x0 + 1, x1 - 4].forEach(function (cx) { shaft(g, X(cx), Y(13), Y(22), 3, P.lite, P.col, P.shade); g.r(X(cx - 1), Y(12), 5, 1, P.lite); });
      g.r(X(x0 + 4), Y(15), x1 - x0 - 8, 6, P.deep); g.r(X(x0 + 5), Y(16), x1 - x0 - 10, 4, P.fig);
      var pts = k ? [[X(43), Y(12)], [X(57), Y(12)], [X(43), Y(6)]] : [[X(8), Y(12)], [X(22), Y(12)], [X(22), Y(6)]];
      g.poly(pts, P.face); g.line(pts[k ? 2 : 0][0], pts[k ? 2 : 0][1], pts[k ? 2 : 0][0], pts[k ? 2 : 0][1], P.lite); g.line(k ? X(43) : X(22), Y(6), k ? X(56) : X(9), Y(11), P.lite);
    });
    g.r(X(25), Y(9), 14, 14, P.col); g.r(X(25), Y(9), 1, 14, P.lite); g.r(X(37), Y(9), 2, 14, P.shade);
    [27, 31, 35].forEach(function (cx) { g.vl(X(cx), Y(10), Y(22), P.lite); g.vl(X(cx + 1), Y(10), Y(22), P.shade); });
    g.r(X(29), Y(13), 3, 6, P.fig);
    g.poly([[X(24), Y(9)], [X(32), Y(3)], [X(40), Y(9)]], P.face); g.line(X(24), Y(9), X(32), Y(3), P.lite);
    g.r(X(31), Y(0), 3, 3, P.col); g.r(X(30), Y(2), 5, 1, P.lite);
    /* attic band and entablature */
    g.r(X(8), Y(23), 48, 2, P.lite); g.r(X(8), Y(25), 48, 1, P.shade);
    g.r(X(8), Y(31), 48, 4, P.face); g.r(X(8), Y(31), 48, 1, P.lite); for (var dx = 9; dx < 56; dx += 2) g.p(X(dx), Y(34), P.shade);
    /* the pediment over the four middle columns */
    g.poly([[X(16), Y(31)], [X(32), Y(25)], [X(48), Y(31)]], P.face); g.poly([[X(20), Y(30)], [X(32), Y(26)], [X(44), Y(30)]], P.deep);
    g.line(X(16), Y(31), X(32), Y(25), P.lite); g.line(X(32), Y(25), X(48), Y(31), P.lite); g.p(X(32), Y(28), P.fig);
    /* lower portico: six Corinthian columns on a stepped base */
    g.r(X(10), Y(36), 44, 22, P.deep);
    g.r(X(29), Y(42), 6, 16, P.door); g.r(X(29), Y(41), 6, 1, P.lite);
    [[13, 46], [48, 46]].forEach(function (d) { g.r(X(d[0]), Y(d[1]), 3, 12, P.door); });
    [[15, 43], [44, 43]].forEach(function (f) { g.r(X(f[0]), Y(f[1]), 5, 3, P.fig); g.r(X(f[0] + 1), Y(f[1] - 2), 2, 2, P.fig); });
    [10, 18, 24, 36, 42, 50].forEach(function (cx) { shaft(g, X(cx), Y(37), Y(57), 4, P.lite, P.col, P.shade); g.r(X(cx - 1), Y(35), 6, 2, P.lite); g.dith(X(cx - 1), Y(35), 6, 2, P.shade); g.r(X(cx - 1), Y(56), 6, 1, P.lite); });
    g.r(X(6), Y(57), 52, 2, P.lite); g.r(X(4), Y(59), 56, 2, P.face); g.r(X(4), Y(60), 56, 1, P.shade);
  };
  var R = function (s) { return function () { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; }; };

  Object.assign(ATL_LM, {
    /* Amman: the Citadel's Temple of Hercules above white limestone houses, the Hand of Hercules, and the flag */
    amman: [74, 60, function (g) {
      g.dome(32, 60, 32, 15, "#c49a62"); g.dith(2, 47, 60, 13, "#b38858");
      [[3, 52, 7, 8], [11, 54, 6, 6], [18, 56, 7, 4], [43, 55, 7, 5], [51, 52, 8, 8], [27, 57, 6, 3], [35, 56, 7, 4]].forEach(function (b) {
        g.r(b[0], b[1], b[2], b[3], "#f4ecdc"); g.r(b[0] + b[2] - 2, b[1], 2, b[3], "#d9ccb0"); g.r(b[0], b[1], b[2], 1, "#fffaf0");
        g.p(b[0] + 1, b[1] + 2, "#5a6e86"); if (b[2] > 6) g.p(b[0] + 4, b[1] + 2, "#5a6e86");
      });
      g.r(7, 41, 44, 6, "#dccba4"); g.r(7, 41, 44, 1, "#f2e6c8"); g.hl(7, 50, 44, "#c8b48a"); for (var x = 11; x < 50; x += 6) g.vl(x, 42, 46, "#c8b48a"); g.r(5, 46, 48, 2, "#b8a27a");
      [12, 28].forEach(function (cx) {
        g.r(cx - 2, 37, 12, 4, "#efe3c6"); g.r(cx - 2, 40, 12, 1, "#cdbb94"); g.r(cx - 1, 36, 10, 1, "#e6d6b2");
        shaft(g, cx, 11, 36, 8, "#fffaf0", "#f0e4c8", "#cdbb94");
        g.r(cx - 2, 7, 12, 4, "#e9dbbb"); g.dith(cx - 2, 7, 12, 4, "#c9b58c"); g.r(cx - 3, 6, 14, 1, "#f6ecd6"); g.p(cx - 3, 8, "#e9dbbb"); g.p(cx + 10, 8, "#e9dbbb");
      });
      g.r(8, 2, 32, 4, "#efe3c6"); g.r(8, 2, 32, 1, "#fffaf0"); g.hl(8, 39, 4, "#d8c8a4"); g.r(38, 2, 2, 4, "#cdbb94");
      g.r(44, 26, 7, 15, "#ece0c2"); g.r(49, 26, 2, 15, "#cdbb94"); g.vl(46, 27, 40, "#dccca8"); g.poly([[44, 26], [46, 23], [48, 25], [51, 22], [51, 26]], "#ece0c2");
      g.r(0, 47, 10, 5, "#e6d6b2"); g.r(0, 51, 10, 1, "#c8b48a"); [[10, 47, 6], [10, 49, 7], [10, 51, 5]].forEach(function (f) { g.r(f[0], f[1], f[2], 1, "#efe3c6"); }); g.r(2, 45, 4, 2, "#e6d6b2");
      g.vl(58, 0, 52, "#9a96a4"); g.vl(59, 0, 52, "#6e6a78"); g.r(57, 51, 4, 2, "#6e6a78");
      flagWave(g, 60, 2, 14, 11, ["#1d1d22", "#ffffff", "#1f8a4a"], 7); g.p(62, 7, "#ffffff");
    }],
    /* Irbid: the black basalt Dar al-Saraya, a green-domed minaret, olive trees and the town behind */
    irbid: [68, 52, function (g) {
      [[30, 10, 13, 24], [44, 14, 12, 20], [56, 18, 10, 16]].forEach(function (b) {
        g.r(b[0], b[1], b[2], b[3], "#efe4cc"); g.r(b[0] + b[2] - 2, b[1], 2, b[3], "#d6c8a8");
        for (var y = b[1] + 2; y < b[1] + b[3] - 2; y += 4) for (var x = b[0] + 2; x < b[0] + b[2] - 3; x += 3) g.r(x, y, 2, 2, "#6a88a2");
        g.r(b[0] + 2, b[1] - 2, 3, 2, "#4a4e5c");
      });
      g.r(9, 6, 5, 34, "#f4ecdc"); g.r(12, 6, 2, 34, "#d8ccb0"); g.r(8, 14, 7, 2, "#e6dac0"); g.r(8, 24, 7, 2, "#e6dac0");
      g.dome(11, 6, 3, 3, "#2f9a54"); g.vl(11, 0, 2, "#e7c03a"); g.p(12, 0, "#e7c03a");
      g.r(2, 28, 24, 14, "#f0e6d0"); g.r(22, 28, 4, 14, "#d6c8a8"); g.dome(14, 28, 8, 6, "#2f9a54"); g.dith(16, 23, 6, 5, "#24804a"); g.vl(14, 20, 21, "#e7c03a");
      for (var a = 5; a < 22; a += 5) { g.r(a, 32, 3, 5, "#6a88a2"); g.dome(a + 1, 32, 1, 1, "#6a88a2"); }
      g.r(20, 30, 44, 20, "#3e3a42"); g.dith(20, 31, 44, 19, "#55505a");
      for (var r = 33; r < 50; r += 4) g.hl(20, 63, r, "#2c2a30");
      for (var c = 20; c < 64; c += 3) g.r(c, 28, 2, 2, "#3e3a42");
      g.r(18, 26, 8, 24, "#46424a"); g.r(58, 26, 8, 24, "#46424a"); g.r(18, 25, 8, 1, "#5e5862"); g.r(58, 25, 8, 1, "#5e5862");
      g.r(20, 35, 44, 1, "#efe6d0"); g.r(36, 36, 12, 14, "#efe6d0"); g.dome(42, 36, 6, 5, "#efe6d0"); g.r(38, 38, 8, 12, "#1d1a20"); g.dome(42, 38, 4, 3, "#1d1a20");
      [[24, 40], [30, 40], [52, 40], [58, 40]].forEach(function (w) { g.r(w[0], w[1], 3, 4, "#efe6d0"); g.r(w[0] + 1, w[1] + 1, 1, 3, "#1d1a20"); });
      [[5, 46], [64, 47]].forEach(function (t) { g.r(t[0], t[1], 2, 5, "#6b4a30"); g.p(t[0] - 1, t[1] + 1, "#6b4a30"); g.disc(t[0], t[1] - 2, 5, "#7f9068"); g.dith(t[0] - 4, t[1] - 6, 9, 6, "#a3b48a"); g.dith4(t[0] - 3, t[1] - 3, 7, 4, "#5c6e4a"); });
      g.r(0, 50, 68, 2, "#b48d58");
    }],
    /* Jerash: Hadrian's Arch, three arches with niches above the side ones and pilasters on acanthus-leaf bases */
    jerash: [68, 54, function (g) {
      g.r(4, 10, 60, 42, "#e6c995"); g.dith(44, 10, 20, 42, "#d8b680");
      g.r(2, 7, 64, 3, "#f2dcb0"); for (var x = 3; x < 66; x += 2) g.p(x, 9, "#b8935e"); g.r(6, 2, 56, 5, "#e2c48e"); g.r(6, 2, 56, 1, "#f2dcb0"); g.hl(6, 61, 5, "#c9a56e");
      var arch = function (cx, top, hw, ring) { g.dome(cx, top, hw + ring, hw + ring, "#f2dcb0"); g.r(cx - hw - ring, top, 2 * (hw + ring) + 1, 52 - top, "#f2dcb0"); g.dome(cx, top, hw, hw, "#4a3424"); g.r(cx - hw, top, 2 * hw + 1, 52 - top, "#4a3424"); g.dith(cx - hw, top - hw + 2, 3, 52 - top + hw - 2, "#6b4a30"); };
      arch(34, 28, 8, 2); arch(12, 36, 4, 1); arch(56, 36, 4, 1);
      g.r(27, 40, 15, 12, "#d8c89a"); g.dith(27, 40, 15, 12, "#c4b07e"); g.r(27, 38, 15, 2, "#a8c6d8");
      [[9, 20], [53, 20]].forEach(function (n) { g.r(n[0] - 1, n[1] + 9, 9, 1, "#f2dcb0"); g.r(n[0], n[1], 7, 9, "#c9a56e"); g.dome(n[0] + 3, n[1], 3, 3, "#c9a56e"); g.r(n[0] + 1, n[1] + 1, 5, 7, "#a8844e"); g.poly([[n[0] - 1, n[1] - 1], [n[0] + 3, n[1] - 5], [n[0] + 8, n[1] - 1]], "#f2dcb0"); });
      [4, 20, 45, 61].forEach(function (px) {
        g.r(px, 12, 3, 32, "#f4e2b8"); g.vl(px + 2, 12, 43, "#d0aa72"); g.r(px - 1, 10, 5, 2, "#f4e2b8"); g.dith(px - 1, 10, 5, 2, "#c9a56e");
        g.r(px - 1, 44, 5, 8, "#dcb87e"); for (var y = 44; y < 52; y += 2) { g.p(px - 1, y, "#b08a52"); g.p(px + 1, y + 1, "#b08a52"); g.p(px + 3, y, "#b08a52"); } g.r(px - 2, 43, 7, 1, "#f2dcb0");
      });
      g.r(0, 52, 68, 2, "#c9a56e"); g.dith(0, 52, 68, 2, "#b48d58");
    }],
    /* the Dead Sea: someone floating with a newspaper, salt on the shore, the hills of Moab behind */
    deadsea: [68, 46, function (g) {
      g.poly([[0, 14], [7, 8], [15, 11], [25, 4], [35, 9], [45, 5], [56, 10], [68, 7], [68, 20], [0, 20]], "#c99484"); g.dith(0, 10, 68, 10, "#b8806e");
      g.poly([[0, 17], [12, 13], [24, 16], [38, 12], [54, 15], [68, 13], [68, 20], [0, 20]], "#d8a898");
      g.r(0, 19, 68, 4, "#8fd6e2"); g.r(0, 23, 68, 6, "#5cc0d4"); g.r(0, 29, 68, 9, "#3aa6c2");
      [[4, 21, 8], [30, 22, 10], [52, 20, 9], [8, 32, 6], [50, 31, 7], [20, 35, 5]].forEach(function (s) { g.hl(s[0], s[0] + s[2], s[1], "#d6f4f8"); });
      g.ell(34, 29, 15, 3, "#7fd0e0");
      g.r(20, 27, 14, 3, "#f0c08a"); g.r(19, 28, 2, 1, "#f0c08a"); g.r(17, 26, 3, 2, "#f0c08a");
      g.r(26, 27, 7, 3, "#ff3d8b"); g.r(26, 27, 7, 1, "#ff7ab0");
      g.disc(39, 27, 3, "#f0c08a"); g.r(39, 24, 4, 3, "#3a2418"); g.p(38, 27, "#3a2418");
      g.line(34, 27, 35, 21, "#e8b07a"); g.line(36, 27, 37, 21, "#e8b07a");
      g.r(30, 15, 11, 7, "#f6f2ea"); g.r(35, 15, 1, 7, "#d8d2c4"); for (var y = 17; y < 21; y += 2) { g.hl(31, 33, y, "#9a96a4"); g.hl(37, 39, y, "#9a96a4"); }
      g.poly([[0, 40], [14, 37], [30, 39], [48, 36], [68, 38], [68, 46], [0, 46]], "#f6f3ec"); g.dith(0, 41, 68, 5, "#e2dccf");
      [[8, 38, 4, 3], [22, 39, 3, 2], [58, 37, 4, 3]].forEach(function (m) { g.dome(m[0], m[1], m[2], m[3], "#ffffff"); g.p(m[0] + 1, m[1] - 1, "#dfe8ea"); });
      g.vl(60, 26, 42, "#8a6a44"); g.dome(60, 28, 8, 4, "#d8a860"); g.dith(53, 25, 15, 3, "#b88a48"); for (var f = 52; f < 69; f += 2) g.p(f, 29, "#b88a48");
    }],
    /* Aqaba: the Mamluk fort with its round gate towers, the Arab Revolt flag on the great flagpole, palms on the gulf */
    aqaba: [68, 56, function (g) {
      g.poly([[0, 24], [9, 16], [20, 22], [32, 12], [46, 20], [58, 14], [68, 18], [68, 42], [0, 42]], "#b8664a"); g.dith(0, 16, 68, 26, "#a4553c");
      for (var k = 0; k < 6; k++) g.line(8 + k * 11, 22, 4 + k * 11, 40, "#94493a");
      g.r(0, 40, 68, 5, "#efd6a0"); g.dith(0, 43, 68, 2, "#e2c28a");
      g.r(0, 45, 68, 11, "#2a9ec4"); g.dith(0, 46, 68, 3, "#5ccbe2"); [[4, 49, 6], [22, 52, 8], [46, 50, 7], [58, 53, 6]].forEach(function (s) { g.hl(s[0], s[0] + s[2], s[1], "#c9f1f8"); });
      g.poly([[38, 49], [52, 49], [50, 52], [40, 52]], "#f4f1ea"); g.r(40, 50, 10, 1, "#e0312b"); g.r(42, 46, 6, 3, "#ffffff"); g.r(42, 46, 6, 1, "#38b6d6");
      g.r(24, 28, 30, 13, "#e2c48e"); g.dith(40, 28, 14, 13, "#d0ae76"); for (var y = 31; y < 41; y += 3) g.hl(24, 53, y, "#cda872");
      for (var c = 24; c < 54; c += 3) g.r(c, 26, 2, 2, "#e2c48e");
      [[22, 22], [47, 22]].forEach(function (t) { g.r(t[0], t[1] + 2, 9, 17, "#e8cc98"); g.r(t[0], t[1] + 2, 2, 17, "#f4e0b4"); g.r(t[0] + 6, t[1] + 2, 3, 17, "#c9a46c"); for (var cx = t[0]; cx < t[0] + 9; cx += 3) g.r(cx, t[1], 2, 2, "#e8cc98"); g.r(t[0] + 3, t[1] + 6, 2, 3, "#5a4030"); });
      g.r(34, 33, 7, 8, "#5a4030"); g.dome(37, 33, 3, 3, "#5a4030"); g.r(33, 29, 9, 2, "#f2dcaa");
      g.vl(6, 0, 42, "#a8a4b0"); g.vl(7, 0, 42, "#6e6a78"); g.r(5, 41, 4, 2, "#6e6a78");
      flagWave(g, 8, 1, 14, 12, ["#1d1d22", "#1f8a4a", "#ffffff"], 7);
      palm(g, 14, 43, 15, -2); palm(g, 61, 43, 17, 2);
    }],
    /* Wadi Rum: the Seven Pillars of Wisdom, granite base and pale domes, red dunes, a camel and a Bedouin tent */
    rum: [68, 58, function (g) {
      for (var i = 0; i < 7; i++) {
        var x = 2 + i * 9, top = 6 + [3, 0, 2, 1, 4, 2, 5][i];
        g.r(x, top + 4, 9, 46 - top, "#c8683e"); g.dome(x + 4, top + 4, 4, 4, "#c8683e");
        g.r(x, top + 4, 2, 46 - top, "#e08a5a"); g.r(x + 7, top + 4, 2, 46 - top, "#a84f2e"); g.dome(x + 4, top + 5, 4, 3, "#efc8a0"); g.dith(x + 1, top + 3, 7, 4, "#e0aa80");
        g.vl(x, top + 8, 48, "#7a3420");
        for (var y = top + 12; y < 44; y += 7) g.hl(x + 1, x + 7, y, "#b45a34");
      }
      g.r(1, 38, 66, 10, "#7a4a34"); g.dith(1, 38, 66, 10, "#8e5a40"); for (var v = 4; v < 66; v += 5) g.vl(v, 39, 47, "#5e3626");
      g.poly([[0, 50], [18, 45], [40, 48], [56, 44], [68, 47], [68, 58], [0, 58]], "#e07a48"); g.dith(0, 52, 68, 6, "#c8643a");
      [[6, 51, 10], [30, 53, 12], [50, 50, 10]].forEach(function (s) { g.hl(s[0], s[0] + s[2], s[1], "#f6a06a"); });
      g.r(3, 48, 20, 6, "#2b2d33"); g.poly([[2, 48], [7, 44], [12, 46], [17, 44], [24, 48]], "#3a3d44"); for (var s = 4; s < 22; s += 3) g.r(s, 50, 2, 1, "#c8322f"); g.r(10, 50, 5, 4, "#8a2a24"); g.r(11, 52, 3, 2, "#e8b070");
      g.ell(46, 44, 6, 3, "#b88050"); g.dome(45, 42, 3, 3, "#c8905a"); g.r(42, 42, 6, 2, "#c8322f"); g.line(52, 44, 55, 38, "#b88050"); g.line(53, 44, 56, 38, "#b88050"); g.r(55, 37, 4, 2, "#b88050"); g.p(58, 38, "#5a3420");
      [41, 43, 49, 51].forEach(function (lx) { g.vl(lx, 46, 51, "#8a5a34"); }); g.p(40, 44, "#8a5a34");
    }],
    /* Wadi Rum by night: bubble tents of the desert camp, a campfire, stars and the crescent moon over the rocks */
    stars: [68, 56, function (g) {
      stars(g, [[3, 4, 1], [12, 2], [20, 7], [28, 3], [36, 9, 1], [44, 4], [6, 14], [16, 12], [62, 16], [50, 12], [24, 15, 0], [40, 16], [66, 3]]);
      g.disc(56, 7, 5, "#fff3c0"); g.g.save(); g.g.globalCompositeOperation = "destination-out"; g.disc(58, 5, 5, "#000000"); g.g.restore();
      g.poly([[0, 32], [8, 20], [16, 24], [24, 18], [32, 26], [44, 22], [54, 28], [62, 22], [68, 26], [68, 46], [0, 46]], "#3a2a4a"); g.dith(0, 22, 68, 24, "#4a3658");
      g.r(0, 44, 68, 12, "#6a3a30"); g.dith(0, 44, 68, 12, "#7a4636");
      [[18, 46, 11, 10], [39, 46, 8, 7]].forEach(function (d) {
        g.dome(d[0], d[1], d[2], d[3], "#d8e2f2"); g.dome(d[0], d[1], d[2] - 2, d[3] - 2, "#ffd27a"); g.dith(d[0] - d[2] + 2, d[1] - d[3] + 3, 2 * d[2] - 3, d[3] - 3, "#ffe9b0");
        for (var y = d[1] - d[3] + 2; y < d[1]; y += 3) g.hl(d[0] - d[2] + 1, d[0] + d[2] - 1, y, "#b8c4d8");
        for (var x = d[0] - d[2] + 3; x < d[0] + d[2]; x += 4) g.vl(x, d[1] - d[3] + 2, d[1] - 1, "#b8c4d8");
        g.r(d[0] - 2, d[1] - 4, 4, 4, "#8a5a34");
      });
      g.dith(50, 46, 14, 6, "#b8642e"); g.line(52, 52, 60, 49, "#5a3420"); g.line(52, 49, 60, 52, "#5a3420");
      g.poly([[53, 50], [56, 41], [59, 50]], "#ff8a1f"); g.poly([[55, 50], [56, 44], [58, 50]], "#ffd23f"); g.p(56, 39, "#ffb347"); g.p(57, 37, "#ffd23f");
    }],
    /* Petra: the Treasury carved into the rose cliff */
    petra: [64, 64, function (g) {
      var r = R(31);
      g.r(0, 0, 64, 64, "#c98272"); g.dith(0, 0, 64, 64, "#b86e5e");
      for (var b = 0; b < 9; b++) { var y = 3 + b * 7; for (var x = 0; x < 64; x++) g.p(x, y + Math.round(Math.sin(x / 5 + b) * 1.5), b % 2 ? "#d8907a" : "#a85e52"); }
      for (var s = 0; s < 40; s++) g.vl(Math.floor(r() * 64), Math.floor(r() * 56), Math.floor(r() * 56) + 4, "#a8604f");
      treasury(g, { face: "#ecb29c", lite: "#fad4c2", col: "#f0bea8", shade: "#cf8e78", deep: "#c47e6a", fig: "#b06a58", door: "#5a2a24" }, 0, 2);
      g.r(0, 62, 64, 2, "#d8a070");
      g.r(4, 56, 2, 5, "#2a3a6a"); g.disc(5, 55, 1, "#f1c27d");
    }],
    /* Petra by Night: the Treasury lit by rows of candles in paper bags */
    petranight: [64, 74, function (g) {
      g.r(0, 0, 64, 62, "#241a3a"); g.dith(0, 0, 64, 62, "#2c2046");
      treasury(g, { face: "#3c2a5e", lite: "#5a4280", col: "#46326c", shade: "#2a1e46", deep: "#2e2250", fig: "#241a3a", door: "#120c22" }, 0, 0);
      g.r(29, 42, 6, 16, "#ffb347"); g.dith(29, 42, 6, 16, "#ff8a1f"); g.dith(8, 44, 48, 16, "#7a4a5e");
      g.r(0, 61, 64, 13, "#3a2440"); g.dith(0, 61, 64, 13, "#4a2c48");
      [[62, 4, 1], [65, 4, 2], [68, 5, 2], [71, 6, 3]].forEach(function (row, k) {
        for (var x = 1 + (k % 2) * 2; x < 64; x += row[1]) { g.r(x, row[0], row[2], row[2], "#ffcf6a"); g.p(x, row[0], "#fff3c0"); }
      });
    }]
  });
  /* the roughest of the landmark sprites, redrawn at twice the detail; atLmx reports them at their old size */
  var hi = function (w, h, fn) { var a = [w, h, fn]; a.hi = 1; return a; };
  Object.assign(LMX_ART, {
    /* Umm Qais: the black basalt West Theatre and colonnade of Gadara, with the Sea of Galilee below */
    umqais: hi(68, 48, function (g) {
      g.poly([[0, 8], [14, 4], [30, 7], [46, 2], [68, 6], [68, 14], [0, 14]], "#9aa8b8"); g.dith(0, 5, 68, 9, "#8a98aa");
      g.r(0, 12, 68, 6, "#6cc2dc"); g.dith(0, 12, 68, 2, "#9adcea"); g.hl(8, 16, 15, "#d6f4f8"); g.hl(40, 50, 14, "#d6f4f8");
      g.r(0, 18, 68, 30, "#a8b070"); g.dith(0, 18, 68, 8, "#8fa060");
      for (var k = 0; k < 8; k++) { var rx = 32 - k * 2.6, ry = 13 - k * 1.1; g.ell(34, 38, Math.round(rx), Math.round(ry), k % 2 ? "#3a383e" : "#4a474e"); }
      g.ell(34, 38, 10, 4, "#c8b890"); g.r(14, 38, 41, 6, "#c8b890"); g.r(14, 40, 41, 4, "#3a383e"); for (var x = 16; x < 54; x += 4) { g.r(x, 40, 2, 3, "#5a5760"); }
      g.r(0, 44, 68, 4, "#8a7a5a"); g.dith(0, 44, 68, 4, "#9a8a68");
      [[3, 22], [9, 24], [57, 22], [63, 25]].forEach(function (c) { g.r(c[0], c[1], 3, 44 - c[1], "#3e3c44"); g.vl(c[0], c[1], 43, "#5a5862"); g.r(c[0] - 1, c[1] - 2, 5, 2, "#e8dcc0"); g.r(c[0] - 1, 43, 5, 1, "#e8dcc0"); });
      g.r(2, 20, 11, 2, "#e8dcc0"); g.r(56, 20, 11, 2, "#e8dcc0");
    }),
    /* Umm al-Jimal: the black town of basalt houses, corbelled roofs and the tall barracks tower */
    umjimal: hi(68, 48, function (g) {
      var bas = "#3c3a40", hl = "#55525c", sh = "#2a282e";
      var wall = function (x, y, w, h) { g.r(x, y, w, h, bas); g.dith(x, y, w, h, hl); for (var r = y + 3; r < y + h; r += 3) g.hl(x, x + w - 1, r, sh); g.hl(x, x + w - 1, y, "#6a6672"); };
      wall(2, 26, 18, 18); wall(46, 24, 20, 20); wall(18, 30, 30, 14);
      g.r(26, 4, 12, 40, bas); g.dith(26, 4, 12, 40, hl); for (var r = 7; r < 44; r += 3) g.hl(26, 37, r, sh); g.r(36, 4, 2, 40, sh);
      for (var c = 26; c < 38; c += 3) g.r(c, 2, 2, 2, bas);
      [[29, 9], [29, 19]].forEach(function (w) { g.r(w[0], w[1], 6, 6, "#bfe0ee"); g.dome(w[0] + 3, w[1], 3, 2, "#bfe0ee"); g.vl(w[0] + 3, w[1] - 1, w[1] + 5, bas); });
      g.r(30, 34, 5, 10, "#1a181e"); g.dome(32, 34, 2, 2, "#1a181e");
      [[5, 31], [11, 31], [50, 29], [57, 29]].forEach(function (w) { g.r(w[0], w[1], 3, 5, "#bfe0ee"); g.hl(w[0] - 1, w[0] + 3, w[1] - 1, "#6a6672"); });
      g.r(8, 26, 1, 0, bas); g.r(48, 20, 6, 4, bas); g.r(56, 18, 3, 6, bas);
      [[18, 30, 8], [40, 30, 8]].forEach(function (a) { g.dome(a[0] + 4, a[1] + 6, 3, 3, "#bfe0ee"); g.r(a[0] + 1, a[1] + 6, 7, 8, "#1a181e"); });
      g.r(0, 44, 68, 4, "#9a8a7a"); g.dith(0, 44, 68, 4, "#8a7a6a");
      [[14, 44], [60, 45]].forEach(function (s) { g.r(s[0], s[1], 4, 2, "#4a474e"); });
    }),
    /* Little Petra: Siq al-Barid, a narrow canyon with a temple facade and steps cut into the rose rock */
    littlepetra: hi(60, 52, function (g) {
      g.r(0, 0, 60, 52, "#c98272"); g.dith(0, 0, 60, 52, "#b86e5e");
      for (var b = 0; b < 8; b++) { var y = 4 + b * 6; for (var x = 0; x < 60; x++) g.p(x, y + Math.round(Math.sin(x / 4 + b * 2) * 1.4), b % 2 ? "#dc9a82" : "#a85e52"); }
      g.r(14, 0, 32, 6, "#a8d8ec"); g.poly([[14, 0], [18, 8], [14, 16]], "#c98272"); g.poly([[46, 0], [42, 7], [46, 14]], "#c98272");
      g.r(14, 14, 32, 32, "#e8ae98"); g.dith(38, 14, 8, 32, "#d0927e");
      g.poly([[12, 14], [30, 6], [48, 14]], "#f0c0aa"); g.poly([[17, 13], [30, 8], [43, 13]], "#cf8e78"); g.line(12, 14, 30, 6, "#fad4c2"); g.line(30, 6, 48, 14, "#fad4c2");
      g.r(12, 14, 36, 3, "#f6cbb6"); for (var d = 13; d < 48; d += 2) g.p(d, 16, "#b8705e");
      [15, 21, 36, 42].forEach(function (cx) { g.r(cx, 17, 3, 25, "#f6cbb6"); g.vl(cx + 2, 17, 41, "#c88470"); g.r(cx - 1, 17, 5, 2, "#fad4c2"); });
      g.r(25, 24, 10, 18, "#5a2a24"); g.r(24, 22, 12, 2, "#fad4c2");
      for (var st = 0; st < 5; st++) g.r(20 - st * 2, 42 + st * 2, 20 + st * 4, 2, st % 2 ? "#d8a08a" : "#e8b8a2");
      g.r(0, 50, 60, 2, "#d8a070"); g.r(6, 44, 2, 6, "#2a3a6a"); g.disc(7, 43, 1, "#f1c27d");
    })
  });
  var lmx0 = atLmx;
  atLmx = function (id) { var d = LMX_ART[id]; if (!d.hi) return lmx0(id); var s = atSpr("lx-" + id, d[0], d[1], d[2]); return { u: s.u, w: d[0] / 2, h: d[1] / 2 }; };
})();
