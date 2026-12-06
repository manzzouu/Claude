/* ATBOARD: the Jordan board, drawn as a clean, high-resolution illustration instead of a small pixel drawing that gets
   magnified. Everything is drawn in board coordinates with smooth shapes, so zooming in shows real detail:
   - a muted map table around Jordan (Syria, Iraq, Saudi Arabia, the land west of the river, the Mediterranean edge,
     the Sea of Galilee and the Gulf of Aqaba) with a fine grid and a compass rose, so the board never floats in empty sky;
   - the raised board itself: soft shadow, layered earth on its sides, a clean border;
   - terrain drawn from the real geography: the green north and the Ajloun forest, Jordan Valley farms, the escarpment,
     Wadi Araba, the rose mountains of Petra, Wadi Rum's sandstone mesas, the black basalt desert, Wadi Sirhan,
     dry wadis and dune ripples, the Dead Sea with its southern evaporation ponds, Azraq, rivers and dams;
   - the Desert Highway, the King's Highway and the Dead Sea road, the old Hejaz railway, and every town as small blocks. */
"use strict";

/* draw the whole board into any context at R canvas pixels per board pixel, with (ox, oy) as the top-left board point */
function atbDraw(x, R, ox, oy) {
  var PW = ATL.PW, PH = ATL.PH, D = 13, EXTRA = D + 24;
  x.setTransform(R, 0, 0, R, -ox * R, -oy * R); x.lineJoin = "round"; x.lineCap = "round";
  var rnd = atRnd(23), P = atP, PS = function (a) { return a.map(atP); };
  var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  var line = function (pts) { x.beginPath(); pts.forEach(function (p, i) { x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); };
  var poly = function (pts) { line(pts); x.closePath(); };
  /* a smooth curve through the points (for coasts, rivers and natural zones) */
  var smooth = function (pts, closed) {
    var n = pts.length; x.beginPath();
    if (closed) { var m0 = mid(pts[n - 1], pts[0]); x.moveTo(m0[0], m0[1]); for (var i = 0; i < n; i++) { var m = mid(pts[i], pts[(i + 1) % n]); x.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); } x.closePath(); }
    else { x.moveTo(pts[0][0], pts[0][1]); for (var j = 1; j < n - 1; j++) { var q = mid(pts[j], pts[j + 1]); x.quadraticCurveTo(pts[j][0], pts[j][1], q[0], q[1]); } x.lineTo(pts[n - 1][0], pts[n - 1][1]); }
  };
  var shift = function (pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); };
  var bbox = function (pts) { var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }); return [Math.min.apply(0, xs), Math.min.apply(0, ys), Math.max.apply(0, xs), Math.max.apply(0, ys)]; };
  /* scatter n points inside a polygon */
  var scatter = function (pts, n, fn) { var b = bbox(pts), k = 0, g = 0; while (k < n && g++ < n * 40) { var p = [b[0] + rnd() * (b[2] - b[0]), b[1] + rnd() * (b[3] - b[1])]; if (atIn(p, pts)) { fn(p[0], p[1], k); k++; } } };
  /* a zone with feathered edges: fill, then two soft strokes of the same colour */
  var zone = function (ll, col, soft) {
    var pts = PS(ll); smooth(pts, true); x.fillStyle = col; x.fill();
    if (soft !== 0) { x.save(); x.shadowColor = col; x.shadowBlur = (soft || 7) * R * 0.9; smooth(pts, true); x.fill(); x.restore(); }
    return pts;
  };
  /* soft mottling: a small random field drawn large and smooth, like hillshade */
  var mottle = function (cw, chh, a, cols, seed) {
    var n = document.createElement("canvas"); n.width = cw; n.height = chh; var g = n.getContext("2d"), r2 = atRnd(seed);
    for (var i = 0; i < cw * chh * 0.5; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.25 + r2() * 0.6; g.fillRect(Math.floor(r2() * cw), Math.floor(r2() * chh), 1, 1); }
    x.save(); x.globalAlpha = a; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(n, 0, 0, PW, PH); x.restore();
  };

  var J = PS(JORDAN);

  /* ================= the map table around Jordan ================= */
  var tg = x.createLinearGradient(0, 0, 0, PH); tg.addColorStop(0, "#e6e3d2"); tg.addColorStop(0.55, "#ebe1c8"); tg.addColorStop(1, "#eedcbc");
  x.fillStyle = tg; x.fillRect(0, 0, PW, PH + EXTRA);
  mottle(90, 96, 0.22, ["#d9cfb2", "#f7f1e0", "#d2c7a8"], 5);
  /* gentle hints of the neighbours: the Hauran plain in Syria, the hills west of the river, the Saudi sands */
  x.save(); x.globalAlpha = 0.55;
  zone([[35.7, 33.6], [36.9, 33.6], [36.8, 32.9], [36.3, 32.55], [35.85, 32.8]], "#d8dcb8", 18);
  zone([[34.95, 33.4], [35.5, 33.3], [35.5, 32.4], [35.35, 31.6], [35.0, 31.4], [34.85, 32.2]], "#d5dbb4", 18);
  zone([[36.2, 29.04], [39.5, 29.04], [39.5, 30.6], [38.2, 30.2], [37.2, 29.6]], "#efdcb4", 24);
  x.restore();
  x.save(); x.strokeStyle = "rgba(170,140,90,.28)"; x.lineWidth = 0.8;
  scatter([[36.2, 29.1], [39.4, 29.1], [39.4, 30.4], [37.4, 29.6]].map(P), 140, function (a, b) { x.beginPath(); x.arc(a, b + 6, 6, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); });
  x.restore();
  /* the Mediterranean edge, the Sea of Galilee and the Gulf of Aqaba */
  var sea = function (pts, deep, light) {
    var b = bbox(pts), g = x.createLinearGradient(b[0], b[1], b[2], b[3]); g.addColorStop(0, light); g.addColorStop(1, deep);
    smooth(pts, true); x.fillStyle = g; x.fill(); x.save(); x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = 1.4; x.stroke(); x.restore();
    x.save(); smooth(pts, true); x.clip(); x.strokeStyle = "rgba(255,255,255,.38)"; x.lineWidth = 0.7;
    for (var i = 0; i < 26; i++) { var wx = b[0] + rnd() * (b[2] - b[0]), wy = b[1] + rnd() * (b[3] - b[1]); x.beginPath(); x.moveTo(wx, wy); x.quadraticCurveTo(wx + 3, wy - 1.6, wx + 6, wy); x.quadraticCurveTo(wx + 9, wy + 1.6, wx + 12, wy); x.stroke(); }
    x.restore();
  };
  sea(PS([[34.5, 33.7], [35.13, 33.7], [35.1, 33.1], [35.04, 32.86], [34.95, 32.6], [34.86, 32.3], [34.77, 32.0], [34.67, 31.78], [34.55, 31.6], [34.4, 31.4], [34.4, 33.7]]), "#7cc3db", "#b9e2ee");
  sea(PS([[35.54, 32.9], [35.62, 32.9], [35.65, 32.82], [35.62, 32.71], [35.57, 32.71], [35.53, 32.8]]), "#4fb2cf", "#8fd6e8");
  sea(PS([[35.02, 29.6], [34.98, 29.4], [34.95, 29.2], [34.92, 28.95], [34.66, 28.95], [34.72, 29.2], [34.8, 29.4], [34.9, 29.56]]), "#3fa6c6", "#8bd3e6");
  /* a fine grid every half degree */
  x.save(); x.strokeStyle = "rgba(120,96,60,.13)"; x.lineWidth = 0.6; x.setLineDash([3, 3]);
  for (var lo = 35; lo <= 39.5; lo += 0.5) { var a1 = P([lo, 33.6]), b1 = P([lo, 29.0]); x.beginPath(); x.moveTo(a1[0], a1[1]); x.lineTo(b1[0], b1[1]); x.stroke(); }
  for (var la = 29.5; la <= 33.5; la += 0.5) { var a2 = P([34.67, la]), b2 = P([39.6, la]); x.beginPath(); x.moveTo(a2[0], a2[1]); x.lineTo(b2[0], b2[1]); x.stroke(); }
  x.restore();
  /* compass rose in the open desert of the table */
  (function () {
    var c = P([38.95, 29.55]), r = 22; x.save(); x.translate(c[0], c[1]);
    x.strokeStyle = "rgba(90,64,40,.55)"; x.lineWidth = 0.8; x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(0, 0, r - 3, 0, Math.PI * 2); x.stroke();
    for (var i = 0; i < 8; i++) { var an = i * Math.PI / 4, L = i % 2 ? r * 0.62 : r * 1.05, w = i % 2 ? 2.6 : 4;
      x.save(); x.rotate(an); x.beginPath(); x.moveTo(0, -L); x.lineTo(w, 0); x.lineTo(0, 0); x.closePath(); x.fillStyle = i === 0 ? "#c8322f" : "rgba(90,64,40,.75)"; x.fill();
      x.beginPath(); x.moveTo(0, -L); x.lineTo(-w, 0); x.lineTo(0, 0); x.closePath(); x.fillStyle = i === 0 ? "#e8574f" : "rgba(150,120,80,.55)"; x.fill(); x.restore(); }
    x.fillStyle = "rgba(90,64,40,.8)"; x.font = "700 7px Readex Pro, system-ui, sans-serif"; x.textAlign = "center"; x.fillText("N", 0, -r - 3);
    x.restore();
  })();

  /* ================= the raised board ================= */
  x.save(); x.shadowColor = "rgba(46,34,62,.42)"; x.shadowBlur = 7 * R; x.shadowOffsetY = (D + 8) * R; poly(J); x.fillStyle = "#6b4a2e"; x.fill(); x.restore();
  /* layered earth on the sides, darkest at the bottom, with two faint strata lines */
  for (var d = D; d >= 1; d--) { var t = d / D; poly(shift(J, 0, d)); x.fillStyle = "rgb(" + Math.round(184 - 92 * t) + "," + Math.round(132 - 70 * t) + "," + Math.round(79 - 44 * t) + ")"; x.fill(); }
  [4.5, 9].forEach(function (d2) { line(shift(J, 0, d2).concat([shift(J, 0, d2)[0]])); x.strokeStyle = "rgba(255,228,180,.22)"; x.lineWidth = 0.6; x.stroke(); });

  x.save(); poly(J); x.clip();
  var bg = x.createLinearGradient(0, P([35, 33.4])[1], 0, P([35, 29.2])[1]); bg.addColorStop(0, "#efdcaa"); bg.addColorStop(0.5, "#f1d9a2"); bg.addColorStop(1, "#f2d49a");
  x.fillStyle = bg; x.fillRect(0, 0, PW, PH);
  mottle(110, 118, 0.3, ["#e0bf82", "#fbecc4", "#dcb676", "#f6e2b0"], 9);

  /* the escarpment east of the Rift: warm highlands with hachures down the slope */
  zone([[35.6, 32.3], [35.8, 32.1], [35.85, 31.6], [35.82, 31.0], [35.76, 30.4], [35.62, 29.9], [35.45, 29.95], [35.52, 30.6], [35.6, 31.2], [35.62, 31.8]], "#e6c08a", 10);
  x.save(); x.strokeStyle = "rgba(140,92,52,.35)"; x.lineWidth = 0.7;
  for (var hy = 32.25; hy > 29.95; hy -= 0.03) { var ex = 35.58 + (32.3 - hy) * 0.02 + (hy < 31 ? (31 - hy) * 0.07 : 0); var h0 = P([ex, hy]); x.beginPath(); x.moveTo(h0[0], h0[1]); x.lineTo(h0[0] + 3.5 + rnd() * 2, h0[1] + 0.6); x.stroke(); }
  x.restore();
  /* Wadi Araba, pale sand along the rift */
  zone([[35.13, 30.0], [35.28, 30.5], [35.44, 31.0], [35.47, 31.2], [35.4, 31.1], [35.25, 30.5], [35.08, 30.0], [35.0, 29.62]], "#f7e8bf", 6);
  /* the eastern desert: dune ripples */
  x.save(); x.lineWidth = 0.8;
  scatter(PS([[36.3, 29.6], [37.5, 29.9], [38.0, 30.5], [37.1, 31.4], [36.4, 31.6], [36.2, 30.6]]), 260, function (a, b) { var w = 4 + rnd() * 5;
    x.strokeStyle = "rgba(255,246,222,.85)"; x.beginPath(); x.arc(a, b + w, w, Math.PI * 1.2, Math.PI * 1.8); x.stroke();
    x.strokeStyle = "rgba(196,150,92,.45)"; x.beginPath(); x.arc(a, b + w + 0.9, w, Math.PI * 1.25, Math.PI * 1.75); x.stroke(); });
  x.restore();
  /* Qa' al-Jafr mudflat and Wadi Sirhan's long depression */
  smooth(PS([[36.1, 30.38], [36.38, 30.4], [36.45, 30.28], [36.25, 30.18], [36.08, 30.25]]), true); x.fillStyle = "rgba(250,244,228,.9)"; x.fill();
  zone([[36.8, 31.75], [37.25, 31.5], [37.85, 31.05], [38.05, 30.85], [37.95, 30.75], [37.6, 30.98], [37.05, 31.38], [36.72, 31.62]], "#e8cb93", 6);
  x.save(); x.fillStyle = "rgba(122,140,74,.55)";
  scatter(PS([[36.8, 31.7], [37.85, 31.02], [37.95, 30.8], [36.75, 31.6]]), 70, function (a, b) { x.beginPath(); x.arc(a, b, 0.7 + rnd() * 0.6, 0, Math.PI * 2); x.fill(); });
  x.restore();
  /* dry wadis branching across the plateau */
  [[[36.2, 31.75], [36.5, 31.55], [36.75, 31.45], [37.0, 31.2]], [[36.0, 30.9], [36.3, 30.95], [36.6, 30.8], [36.9, 30.85]], [[36.1, 29.95], [36.4, 30.05], [36.7, 29.95], [37.0, 30.05]], [[37.3, 30.4], [37.55, 30.55], [37.8, 30.5]], [[36.95, 32.05], [37.2, 31.9], [37.5, 31.8]]].forEach(function (w) {
    var p = PS(w); smooth(p); x.strokeStyle = "rgba(200,160,104,.5)"; x.lineWidth = 2.4; x.stroke(); smooth(p); x.strokeStyle = "rgba(255,248,228,.9)"; x.lineWidth = 1.1; x.stroke();
  });
  /* the black basalt desert (al-Harra) */
  var har = zone([[36.85, 32.3], [37.4, 32.6], [38.3, 33.15], [38.75, 32.7], [38.0, 32.25], [37.2, 32.0], [36.7, 32.05]], "#8f877c", 8);
  x.save(); smooth(har, true); x.clip();
  scatter(har, 900, function (a, b, k) { x.fillStyle = k % 3 ? "#5f574f" : "#b3aa9d"; x.beginPath(); x.ellipse(a, b, 0.5 + rnd() * 0.9, 0.4 + rnd() * 0.6, 0, 0, Math.PI * 2); x.fill(); });
  x.restore();
  /* Petra's rose sandstone mountains: soft rounded massifs */
  var pt = zone([[35.32, 30.05], [35.5, 30.15], [35.6, 30.55], [35.5, 30.62], [35.36, 30.45]], "#dca08b", 6);
  scatter(pt, 34, function (a, b) { var r = 2.4 + rnd() * 2.6, g = x.createRadialGradient(a - r * 0.35, b - r * 0.45, 0.3, a, b, r);
    g.addColorStop(0, "#f2c2ae"); g.addColorStop(0.6, "#c97f69"); g.addColorStop(1, "rgba(160,90,70,0)"); x.fillStyle = g; x.beginPath(); x.ellipse(a, b, r, r * 0.8, 0, 0, Math.PI * 2); x.fill(); });
  /* Wadi Rum: red sand and sandstone mesas with lit tops and shaded flanks */
  var rum = zone([[35.25, 29.48], [35.62, 29.42], [35.68, 29.72], [35.5, 29.85], [35.28, 29.75]], "#e9a76c", 7);
  var mesas = []; scatter(rum, 20, function (a, b) { mesas.push([a, b, 2.6 + rnd() * 3.4, 2.2 + rnd() * 2]); });
  mesas.sort(function (m, n) { return m[1] - n[1]; }).forEach(function (m) {
    var a = m[0], b = m[1], w = m[2], h = m[3];
    x.fillStyle = "rgba(120,50,30,.25)"; x.beginPath(); x.ellipse(a + 1.2, b + 0.8, w * 1.05, 1.4, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = "#b85a35"; x.beginPath(); x.moveTo(a - w, b); x.lineTo(a - w * 0.82, b - h); x.lineTo(a + w * 0.82, b - h); x.lineTo(a + w, b); x.closePath(); x.fill();
    x.fillStyle = "#94442a"; x.beginPath(); x.moveTo(a + w * 0.2, b); x.lineTo(a + w * 0.3, b - h); x.lineTo(a + w * 0.82, b - h); x.lineTo(a + w, b); x.closePath(); x.fill();
    x.fillStyle = "#f2ab78"; x.beginPath(); x.ellipse(a, b - h, w * 0.82, 0.9, 0, 0, Math.PI * 2); x.fill();
  });
  /* the green north: olive hills, the Ajloun forest, and the Jordan Valley farms */
  var hi = zone([[35.66, 32.66], [36.1, 32.55], [36.2, 32.2], [36.0, 31.9], [35.75, 31.75], [35.62, 31.9], [35.62, 32.2]], "#c4d68c", 10);
  var gv = zone([[35.55, 32.68], [35.66, 32.66], [35.62, 32.2], [35.6, 31.85], [35.53, 31.82], [35.55, 32.3]], "#a7d27a", 4);
  x.save(); smooth(gv, true); x.clip();
  scatter(gv, 260, function (a, b) { x.save(); x.translate(a, b); x.rotate((rnd() - 0.5) * 0.5); x.fillStyle = ["#8cc464", "#b7dc84", "#d8e49a", "#74b257", "#c9d97c"][Math.floor(rnd() * 5)]; x.fillRect(-1.6, -1.1, 3.2, 2.2); x.restore(); });
  x.restore();
  x.save(); smooth(hi, true); x.clip();
  scatter(hi, 520, function (a, b) { x.fillStyle = "rgba(96,130,70,.75)"; x.beginPath(); x.arc(a, b, 0.65, 0, Math.PI * 2); x.fill(); x.fillStyle = "rgba(255,255,230,.5)"; x.beginPath(); x.arc(a - 0.2, b - 0.25, 0.25, 0, Math.PI * 2); x.fill(); });
  x.restore();
  var aj = zone([[35.66, 32.42], [35.8, 32.44], [35.86, 32.3], [35.78, 32.2], [35.66, 32.24]], "#9cc56f", 5);
  scatter(aj, 150, function (a, b) { x.fillStyle = "rgba(40,70,40,.25)"; x.beginPath(); x.ellipse(a + 0.6, b + 0.7, 1.4, 0.8, 0, 0, Math.PI * 2); x.fill();
    var g = x.createRadialGradient(a - 0.4, b - 0.5, 0.2, a, b, 1.5); g.addColorStop(0, "#6aa85a"); g.addColorStop(1, "#2f6a3c"); x.fillStyle = g; x.beginPath(); x.arc(a, b, 1.4, 0, Math.PI * 2); x.fill(); });
  /* Azraq oasis wetland */
  var az = P([36.82, 31.84]); x.fillStyle = "#a9cf78"; x.beginPath(); x.ellipse(az[0], az[1], 9, 6.5, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#5cc0d6"; [[0, 0, 3.2, 2.2], [3.6, 1.4, 1.6, 1.1], [-3.4, 1.2, 1.4, 1]].forEach(function (o) { x.beginPath(); x.ellipse(az[0] + o[0], az[1] + o[1], o[2], o[3], 0, 0, Math.PI * 2); x.fill(); });

  /* ================= water ================= */
  var river = function (ll, w) { var p = PS(ll); smooth(p); x.strokeStyle = "#3a98c4"; x.lineWidth = w; x.stroke(); smooth(p); x.strokeStyle = "rgba(170,228,244,.9)"; x.lineWidth = w * 0.35; x.stroke(); };
  river([[35.57, 32.7], [35.59, 32.5], [35.555, 32.35], [35.58, 32.15], [35.55, 31.98], [35.56, 31.8]], 1.7);
  river([[35.58, 32.7], [35.7, 32.71], [35.85, 32.72]], 1.2);
  river([[35.6, 32.15], [35.72, 32.18], [35.85, 32.17], [35.97, 32.1], [36.08, 32.07]], 1.0);
  river([[35.56, 31.47], [35.68, 31.48], [35.8, 31.44], [35.9, 31.46]], 1.1);
  river([[35.55, 31.08], [35.62, 31.05], [35.72, 31.0]], 1.0);
  var kt = P([35.8, 32.19]); x.fillStyle = "#4fb4d2"; x.beginPath(); x.ellipse(kt[0], kt[1], 2.6, 1.3, -0.3, 0, Math.PI * 2); x.fill();
  /* the Dead Sea: a deep north basin with a white salt shore, and the turquoise evaporation ponds in the south */
  var dsN = PS([[35.5, 31.78], [35.56, 31.77], [35.585, 31.6], [35.57, 31.4], [35.545, 31.22], [35.47, 31.22], [35.45, 31.4], [35.47, 31.62]]);
  smooth(dsN, true); x.strokeStyle = "#fbfaf4"; x.lineWidth = 2.6; x.stroke();
  var dg = x.createLinearGradient(0, dsN[0][1], 0, dsN[5][1]); dg.addColorStop(0, "#2d98bb"); dg.addColorStop(1, "#58c3d8"); smooth(dsN, true); x.fillStyle = dg; x.fill();
  x.save(); smooth(dsN, true); x.clip(); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 0.6; for (var wv = 0; wv < 14; wv++) { var w0 = [dsN[7][0] + rnd() * 16, dsN[0][1] + 4 + rnd() * 60]; x.beginPath(); x.moveTo(w0[0], w0[1]); x.quadraticCurveTo(w0[0] + 2, w0[1] - 1, w0[0] + 4, w0[1]); x.stroke(); } x.restore();
  var pondA = P([35.44, 31.2]), pondB = P([35.56, 31.0]);
  for (var py = pondA[1]; py < pondB[1] - 2; py += 4.2) for (var px2 = pondA[0]; px2 < pondB[0] - 2; px2 += 5.6) {
    if (rnd() < 0.12) continue; x.fillStyle = ["#7fd8d8", "#a6e6e0", "#e9f6f2", "#5ec9cf"][Math.floor(rnd() * 4)]; x.fillRect(px2, py, 5, 3.6);
    x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 0.5; x.strokeRect(px2, py, 5, 3.6);
  }

  /* ================= roads and the railway ================= */
  var road = function (ll, w, fill) { var p = PS(ll); line(p); x.strokeStyle = "rgba(70,60,80,.65)"; x.lineWidth = w + 1; x.stroke(); line(p); x.strokeStyle = fill; x.lineWidth = w; x.stroke(); line(p); x.save(); x.setLineDash([2, 3]); x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = 0.35; x.stroke(); x.restore(); };
  road([[35.93, 31.95], [35.99, 31.5], [36.0, 31.0], [35.85, 30.6], [35.73, 30.19], [35.5, 29.9], [35.2, 29.68], [35.0, 29.53]], 1.5, "#9a95a6");
  road([[35.93, 31.95], [35.8, 31.72], [35.7, 31.18], [35.6, 30.84], [35.53, 30.53], [35.44, 30.33]], 1.1, "#b2a48e");
  road([[35.56, 31.8], [35.53, 31.3], [35.42, 30.9], [35.2, 30.4], [35.05, 29.8], [35.0, 29.53]], 1.1, "#a49e94");
  road([[35.93, 31.95], [35.9, 32.12], [35.89, 32.28], [35.85, 32.55]], 1.3, "#9a95a6");
  road([[35.93, 31.95], [36.09, 32.07], [36.21, 32.34], [36.85, 32.32], [37.6, 32.6], [38.6, 33.2]], 1.2, "#9a95a6");
  road([[36.09, 32.07], [36.5, 31.95], [36.82, 31.84], [37.5, 31.4]], 1.1, "#9a95a6");
  (function () { var p = PS([[35.95, 31.93], [36.02, 31.6], [36.06, 31.2], [35.98, 30.8], [35.8, 30.25], [35.62, 29.92], [35.32, 29.62], [35.06, 29.56]]); smooth(p);
    x.strokeStyle = "#6a5848"; x.lineWidth = 0.7; x.stroke(); smooth(p); x.save(); x.setLineDash([0.4, 1.6]); x.strokeStyle = "#6a5848"; x.lineWidth = 2; x.stroke(); x.restore(); })();

  /* ================= towns: little white blocks on the hills ================= */
  var town = function (ll, n, r) { var c = P(ll); for (var k = 0; k < n; k++) {
    var ang = rnd() * Math.PI * 2, dd = Math.sqrt(rnd()) * r, a = c[0] + Math.cos(ang) * dd, b = c[1] + Math.sin(ang) * dd * 0.8, w = 1.2 + rnd() * 1.4, h = 1 + rnd() * 1.1;
    x.fillStyle = "rgba(120,100,80,.35)"; x.fillRect(a + 0.4, b + 0.5, w, h);
    x.fillStyle = rnd() < 0.08 ? "#f3c76a" : rnd() < 0.5 ? "#fbf8ef" : "#efe6d4"; x.fillRect(a, b, w, h); } };
  town([35.93, 31.95], 330, 19); town([36.09, 32.07], 120, 10); town([35.85, 32.55], 150, 12); town([35.89, 32.28], 50, 7); town([35.73, 32.04], 40, 6); town([35.8, 31.72], 44, 6);
  town([35.7, 31.18], 40, 6); town([35.6, 30.84], 24, 5); town([35.73, 30.19], 50, 8); town([35.0, 29.53], 90, 9); town([36.21, 32.34], 40, 6); town([35.44, 30.33], 20, 4); town([35.6, 30.98], 18, 4);
  x.restore();

  /* a clean border with a soft light edge just inside it */
  poly(J); x.strokeStyle = "#3b2f45"; x.lineWidth = 1.3; x.stroke();
  x.save(); poly(J); x.clip(); poly(J); x.strokeStyle = "rgba(255,255,255,.45)"; x.lineWidth = 2.2; x.stroke(); x.restore();

}
var ATB = { dt: null, t: 0, key: "" };
atBoard = function () {
  if (ATL.cv) return ATL.cv;
  var PW = ATL.PW, PH = ATL.PH, EXTRA = 37, R = Math.min(2.6, Math.sqrt(6.2e6 / (PW * (PH + EXTRA))));
  var cv = document.createElement("canvas"); cv.width = Math.round(PW * R); cv.height = Math.round((PH + EXTRA) * R);
  atbDraw(cv.getContext("2d"), R, 0, 0); ATB.R0 = R;
  cv.className = "atl-cv smooth"; cv.style.width = PW + "px"; cv.style.height = (PH + EXTRA) + "px";
  return ATL.cv = cv;
};
/* level of detail: once the camera rests zoomed in, redraw just the part of the board in view at screen sharpness */
function atbDetail() {
  ATB.t = 0; var E = ATL.el, c = ATL.cam; if (!E || !c || !ATL.cv) return;
  if (ATL.trav) { ATB.t = setTimeout(atbDetail, 500); return; }
  var dpr = Math.min(3, window.devicePixelRatio || 1), Rd = Math.min(c.s * dpr, 16), host = E.pl.querySelector(".atl-cvh");
  if (Rd < ATB.R0 * 1.35) { if (ATB.dt) ATB.dt.hidden = true; return; }
  var cos = Math.max(0.35, Math.cos(c.t * Math.PI / 180)), hw = E.vw / 2 / c.s * 1.3, hh = E.vh / 2 / (c.s * cos) * 1.45;
  var x0 = Math.max(0, c.cx - hw), y0 = Math.max(0, c.cy - hh), x1 = Math.min(ATL.PW, c.cx + hw), y1 = Math.min(ATL.PH + 37, c.cy + hh);
  if (x1 <= x0 || y1 <= y0) return;
  var px = (x1 - x0) * (y1 - y0) * Rd * Rd; if (px > 4.2e6) Rd = Math.sqrt(4.2e6 / ((x1 - x0) * (y1 - y0)));
  if (Rd < ATB.R0 * 1.35) { if (ATB.dt) ATB.dt.hidden = true; return; }
  var d = ATB.dt, k = ATB.key;
  /* the current patch still covers the view, sharp enough: keep it */
  if (d && !d.hidden && k && k[0] <= x0 && k[1] <= y0 && k[2] >= x1 && k[3] >= y1 && k[4] >= Rd * 0.85) return;
  var cv = document.createElement("canvas"); cv.width = Math.ceil((x1 - x0) * Rd); cv.height = Math.ceil((y1 - y0) * Rd);
  atbDraw(cv.getContext("2d"), Rd, x0, y0);
  cv.className = "atl-cv smooth atl-dt"; cv.style.left = x0 + "px"; cv.style.top = y0 + "px"; cv.style.width = (x1 - x0) + "px"; cv.style.height = (y1 - y0) + "px";
  if (d) d.remove(); host.appendChild(cv); ATB.dt = cv; ATB.key = [x0, y0, x1, y1, Rd];
}
/* zooming deep eases the 3D tilt toward a clearer, more top-down view (only while the 3D view is on) */
var _atApplyB = atApply;
atApply = function () {
  var c = ATL.cam; if (c && ATL.fitS && c.t > 12) { var zr = c.s / ATL.fitS, want = zr <= 3 ? 90 : Math.max(26, 50 - (zr - 3) * 2.6); if (c.t > want) c.t = want; }
  _atApplyB.apply(this, arguments); clearTimeout(ATB.t); ATB.t = setTimeout(atbDetail, 220);
};
var _atKillB = typeof atKill === "function" ? atKill : null;
if (_atKillB) atKill = function () { clearTimeout(ATB.t); if (ATB.dt) ATB.dt.remove(); ATB.dt = null; ATB.key = ""; return _atKillB.apply(this, arguments); };
