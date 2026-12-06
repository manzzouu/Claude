/* PLACESY: living streets.
   The pixel tiles are still pictures, so everything that moves sits on top of them as small pixel sprite sheets:
   each sprite is drawn frame by frame with the same vector helpers, turned into pixels the same way as the tiles
   (3x render, majority vote per art pixel), and played with CSS steps(). Lights are soft glows blended on top.
   Places register sprites with xsAnim/xsGlow in tile units; new street segments are added with xsSeg. */
"use strict";

/* ================= 1. engine ================= */
var PXA = { def: {}, url: {}, cls: {}, n: 0, q: [], run: false, an: {}, gl: {} };

/* a sprite kind: w and h in scene units (multiples of 5), n frames, t seconds per loop, f(i, params) draws frame i */
function xsKind(name, w, h, n, t, f) { PXA.def[name] = { w: w, h: h, n: n, t: t, f: f }; }
/* a moving thing at x (left edge) standing on b, on layer li of place id. o: flip, mv (drive|stroll|bob|sway), d, mt, dl, lit */
function xsAnim(id, li, x, b, key, o) { (PXA.an[id] = PXA.an[id] || []).push({ li: li, x: x, b: b, key: key, o: o || {} }); }
/* a glow: c colour, kind flick|pulse|cyc|strip|still, s strip spacing */
function xsGlow(id, li, x, b, w, h, c, kind, s) { (PXA.gl[id] = PXA.gl[id] || []).push({ li: li, x: x, b: b, w: w, h: h, c: c, k: kind || "still", s: s || 0 }); }
/* append a street (or sky) segment of width W and register its sprites and glows at local x */
function xsSeg(id, li, W, fn, an, gl) {
  if (!PL[id]) return;
  var x0 = PL[id].tw[li];
  plExtend(id, li, W, fn);
  (an || []).forEach(function (a) { xsAnim(id, li, x0 + a[0], a[1], a[2], a[3]); });
  (gl || []).forEach(function (g) { xsGlow(id, li, x0 + g[0], g[1], g[2], g[3], g[4], g[5], g[6]); });
  return x0;
}
function pxaClass(key) { if (!PXA.cls[key]) PXA.cls[key] = "pk" + (++PXA.n); return PXA.cls[key]; }
function pxaKind(key) { return PXA.def[key.split(":")[0]]; }

function pxaStyle(key, url) {
  var st = document.getElementById("pxastyle");
  if (!st) { st = document.createElement("style"); st.id = "pxastyle"; document.head.appendChild(st); }
  st.appendChild(document.createTextNode("." + pxaClass(key) + "{background-image:url(" + url + ")}"));
}
function pxaWant(key) {
  if (PXA.url[key] || PXA.q.indexOf(key) >= 0 || !pxaKind(key)) return;
  PXA.q.push(key);
  if (!PXA.run) { PXA.run = true; setTimeout(pxaPump, 60); }
}
async function pxaPump() {
  while (PXA.q.length) {
    var key = PXA.q[0];
    try { PXA.url[key] = await pxaBuild(key); pxaStyle(key, PXA.url[key]); } catch (e) { PXA.url[key] = PXR_BLANK; if (window.console) console.warn("sprite", key, e); }
    PXA.q.shift();
    await pxrYield();
  }
  PXA.run = false;
}
async function pxaBuild(key) {
  artDefs();
  var A = pxaKind(key), p = key.split(":").slice(1), W = A.w, H = A.h, n = A.n, body = "";
  for (var i = 0; i < n; i++) body += '<g transform="translate(' + (i * W) + ' 0)">' + A.f(i, p) + '</g>';
  var defs = document.querySelector("#artdefs defs");
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (W * n) + ' ' + H + '" width="' + (W * n) + '" height="' + H + '"><defs>' + (defs ? defs.innerHTML : "") + '</defs>' + body + '</svg>';
  var AW = Math.round(W / PXR_U) * n, AH = Math.round(H / PXR_U), S = PXR_SS, SW = AW * S, SH = AH * S;
  var im = await pxrImage(svg), big = pxrCanvas(SW, SH), bx2 = big.getContext("2d", { willReadFrequently: true });
  bx2.drawImage(im, 0, 0, SW, SH);
  var src = new Uint32Array(bx2.getImageData(0, 0, SW, SH).data.buffer), px = new Uint32Array(AW * AH), vals = new Uint32Array(S * S);
  for (var y = 0; y < AH; y++) for (var x = 0; x < AW; x++) {
    var m = 0, base = y * S * SW + x * S;
    for (var j = 0; j < S; j++) for (var k = 0; k < S; k++) { var c = src[base + j * SW + k]; if ((c >>> 24) >= 140) vals[m++] = c; }
    if (m * 2 < S * S) continue;
    var best = vals[0], bc = 0;
    for (var a = 0; a < m; a++) { var cnt = 0; for (var b2 = 0; b2 < m; b2++) if (vals[b2] === vals[a]) cnt++; if (cnt > bc) { bc = cnt; best = vals[a]; } }
    /* ink outlines become a deep shade, as in the tiles */
    if (pxrIsInk(best)) best = 0xff2a1c1a;
    px[y * AW + x] = (best | 0xff000000) >>> 0;
  }
  var c1 = pxrCanvas(AW, AH), x1 = c1.getContext("2d"), id = x1.createImageData(AW, AH);
  id.data.set(new Uint8ClampedArray(px.buffer)); x1.putImageData(id, 0, 0);
  var c2 = pxrCanvas(AW * PXR_T, AH * PXR_T), x2 = c2.getContext("2d");
  x2.imageSmoothingEnabled = false; x2.drawImage(c1, 0, 0, AW * PXR_T, AH * PXR_T);
  return await new Promise(function (ok) { if (c2.toBlob) c2.toBlob(function (bl) { ok(bl ? URL.createObjectURL(bl) : c2.toDataURL()); }, "image/png"); else ok(c2.toDataURL()); });
}

function pxaEl(a, off, k) {
  var A = pxaKind(a.key); if (!A) return "";
  pxaWant(a.key);
  var o = a.o, s = o.s || 1, w = Math.max(1, Math.round(A.w * k * s)), h = Math.max(1, Math.round(A.h * k * s)), mv = o.mv ? " mv-" + o.mv : "";
  var st = "left:" + n1((off + a.x) * k) + "px;bottom:" + n1((WH - a.b) * k) + "px;width:" + w + "px;height:" + h + "px";
  if (o.mv) st += ";--d:" + n1((o.d || 0) * k) + "px;animation-duration:" + (o.mt || 10) + "s;animation-delay:-" + n1(o.dl || 0) + "s";
  /* the frames sit side by side in one strip that slides under a window: a transform, so the GPU plays it */
  return '<b class="pxa-w' + mv + (o.lit ? " lit" : "") + '" style="' + st + '"><s class="pxa-c' + (o.flip ? " flip" : "") + '"><i class="pxa ' + pxaClass(a.key) + '" style="width:' + (w * A.n) +
    'px;animation-duration:' + n1((o.t || A.t)) + 's;animation-timing-function:steps(' + A.n + ');animation-delay:-' + n1(((a.x * 7) % 13) / 10) + 's"></i></s></b>';
}
function pxgEl(g, off, k) {
  var st = "left:" + n1((off + g.x) * k) + "px;bottom:" + n1((WH - g.b) * k) + "px;width:" + n1(g.w * k) + "px;height:" + n1(g.h * k) + "px;--c:" + g.c;
  if (g.k === "strip") st += ";background-size:" + n1(g.s * k) + "px 100%";
  return '<b class="pxg g-' + g.k + '" style="' + st + ';animation-delay:-' + n1(((g.x * 3) % 17) / 10) + 's"></b>';
}
var _layerHTMLy = layerHTML;
layerHTML = function (id, li, sk, k, js) {
  var h = _layerHTMLy(id, li, sk, k, js);
  var an = (PXA.an[id] || []).filter(function (a) { return a.li === li; }), gl = (PXA.gl[id] || []).filter(function (g) { return g.li === li; });
  if ((!an.length && !gl.length) || k < 0.45) return h;
  var w = Math.round(PL[id].tw[li] * k), n = Math.max(2, Math.ceil(1500 / w) + 1), o = '<div class="pxal" style="width:' + (w * n) + 'px">';
  for (var i = 0; i < n; i++) { gl.forEach(function (g) { o += pxgEl(g, PL[id].tw[li] * i, k); }); an.forEach(function (a) { o += pxaEl(a, PL[id].tw[li] * i, k); }); }
  return h.replace(/<\/div><\/div>$/, o + '</div></div></div>');
};

/* ---------- the sky can turn: sunrise, day, sunset, blue hour ---------- */
var _skyHTMLy = skyHTML;
skyHTML = function (id, k, sk) {
  var o = _skyHTMLy(id, k, sk);
  if (!PL[id].cycle) return o;
  return o + '<div class="wcyc" aria-hidden="true"><i class="cy-dawn"></i><i class="cy-dusk"></i><i class="cy-blue"></i><b class="cy-sunx"><b class="cy-suny" style="width:' + n1(64 * k) + 'px;height:' + n1(64 * k) + 'px"></b></b></div>';
};
var _sceneHTMLy = sceneHTML;
sceneHTML = function (id, h, opt) {
  var o = _sceneHTMLy(id, h, opt);
  if (PL[id] && PL[id].cycle) o = o.replace(/(<div class="wl wl2">)/, '<div class="cy-tint" aria-hidden="true"></div>$1');
  if (PL[id] && PL[id].lightup) o = o.replace('class="wscene ', 'class="wscene wlit ');
  return o;
};

/* ================= 2. figures ================= */
/* a small blocky person facing right, feet on (x, b). o: skin 0-5, top, bot, head (shemagh|hair|cap|hijab|kufi|chef|helmet|bare), hc,
   aL/aR arm angles from straight down (90 = forward), lL/lR leg angles, robe, apron, vest, kilt, dy (bob), s (scale) */
function fgArm(sx, sy, a, len, c, sk, item) {
  var r = a * Math.PI / 180, ex = sx + Math.sin(r) * len, ey = sy + Math.cos(r) * len, d = "M" + n1(sx) + " " + n1(sy) + "L" + n1(ex) + " " + n1(ey);
  return Ln(d, K, 5.6) + Ln(d, c, 3.4) + (item ? item(ex, ey, a) : "") + C(ex, ey, 2.3, c === "#fff" ? "#f1c9a0" : sk, 1.3);
}
function fgLeg(hx, hy, a, len, c, sh) {
  var r = a * Math.PI / 180, ex = hx + Math.sin(r) * len, ey = hy + Math.cos(r) * len, d = "M" + n1(hx) + " " + n1(hy) + "L" + n1(ex) + " " + n1(ey);
  return Ln(d, K, 6) + Ln(d, c, 3.8) + R(ex - 2.5, ey - 1.5, 7, 3.4, sh || "#3a2a22", 1.2, 1.5);
}
function fg(x, b, o) {
  o = o || {};
  var s = o.s || 1, sk = o.skinC || NSKINS[o.skin == null ? 2 : o.skin], top = o.top || "#2b6fd8", bot = o.bot || "#2d2f45", dy = o.dy || 0, g = "";
  var hip = -15 + dy, sh = -31 + dy;
  if (!o.seat) {
    if (o.robe) { g += fgLeg(-3, hip + 6, o.lL || 0, 10, sk, "#5a3a2a") + fgLeg(3, hip + 6, o.lR || 0, 10, sk, "#5a3a2a"); }
    else { g += fgLeg(-3, hip, o.lL || 0, 14, bot) + fgLeg(3, hip, o.lR || 0, 14, bot); }
  } else {
    g += Ln("M-3 " + (hip + 1) + "h12v10", K, 6) + Ln("M-3 " + (hip + 1) + "h12v10", bot, 3.8) + R(8, hip + 9, 7, 3.4, "#3a2a22", 1.2, 1.5);
  }
  g += fgArm(-6, sh + 2, o.aL == null ? 8 : o.aL, 12, o.robe ? top : top, sk, o.iL);
  if (o.robe) g += P("M-8 " + sh + "h16l3 " + (o.seat ? 16 : 25) + "h-22z", top, 2);
  else g += R(-8, sh, 16, 17, top, 2, 3);
  if (o.kilt) g += P("M-8 " + (hip) + "h16l2 9h-20z", o.kilt, 1.8) + Ln("M-6 " + (hip + 3) + "h12M-4 " + hip + "v9M2 " + hip + "v9", "#e0312b", 1, ' opacity=".7"');
  if (o.vest) g += P("M-8 " + sh + "h5v17h-5zM3 " + sh + "h5v17h-5z", o.vest, 1.4);
  if (o.apron) g += R(-6, sh + 6, 12, o.robe ? 18 : 13, o.apron, 1.4, 2);
  if (o.belt) g += R(-8, hip - 3, 16, 3, o.belt, 1);
  /* head */
  var hy = sh - 15, hd = o.head || "hair", hc = o.hc || "#3a2a22";
  g += R(-7, hy, 14, 14, sk, 2, 4) + R(3, hy + 5, 2, 2.6, K, 0) + (o.mouth ? R(2, hy + 10, 4, 1.8, "#8a2a2a", 0) : Ln("M2 " + (hy + 10.5) + "h3", K, 1.1));
  if (o.beard) g += P("M-3 " + (hy + 9) + "h10v5h-10z", o.beard, 1);
  if (hd === "shemagh") g += P("M-9 " + (hy + 12) + "v-9q0 -6 9 -6t9 6v3h-4v-1h-11v8z", "#fff", 2) + C(-4, hy + 1, 0.9, "#e0312b", 0) + C(1, hy - 1, 0.9, "#e0312b", 0) + C(5, hy + 1, 0.9, "#e0312b", 0) + C(-6, hy + 6, 0.9, "#e0312b", 0) + C(-6, hy + 10, 0.9, "#e0312b", 0) + R(-8, hy - 1, 16, 2.6, "#22232e", 0.8, 1);
  else if (hd === "white") g += P("M-9 " + (hy + 12) + "v-9q0 -6 9 -6t9 6v3h-4v-1h-11v8z", "#f4f4f4", 2) + R(-8, hy - 1, 16, 2.6, "#22232e", 0.8, 1);
  else if (hd === "hair") g += P("M-7 " + (hy + 5) + "v-3q0 -4 5 -4h8q2 0 2 3v2h-9v2z", hc, 1.6);
  else if (hd === "cap") g += P("M-7 " + (hy + 3) + "q0 -6 7 -6t7 6zM5 " + (hy + 1) + "h6v2.4h-6z", hc, 1.6);
  else if (hd === "hijab") g += P("M-9 " + (hy + 15) + "v-10q0 -9 9 -9t9 9v-1h-3q-1 -4 -6 -4t-5 5v10z", hc, 2);
  else if (hd === "kufi") g += P("M-6 " + (hy + 1) + "q0 -5 6 -5t6 5z", "#f4f1ea", 1.6);
  else if (hd === "chef") g += R(-6, hy - 6, 12, 7, "#fff", 1.6, 1) + E(0, hy - 7, 8, 4, "#fff", 1.6);
  else if (hd === "tarbush") g += P("M-5 " + (hy + 1) + "l1 -7h8l1 7z", "#c0262b", 1.6) + Ln("M3 " + (hy - 6) + "q4 2 3 7", "#22232e", 1.2);
  else if (hd === "helmet") g += P("M-8 " + (hy + 4) + "q0 -9 8 -9t8 9z", "#c9a24a", 1.8) + P("M-3 " + (hy - 4) + "q3 -9 9 -4q-3 1 -4 5z", "#e0312b", 1.4);
  if (o.cloth) g += o.cloth;
  g += fgArm(6, sh + 2, o.aR == null ? -8 : o.aR, 12, top, sk, o.iR);
  if (o.front) g += o.front;
  return '<g transform="translate(' + n1(x) + ' ' + n1(b) + ')' + (s !== 1 ? ' scale(' + s + ')' : '') + (o.flip ? ' scale(-1 1)' : '') + '">' + E(0, 1, 11, 2, "rgba(38,40,68,.22)", 0) + g + '</g>';
}
function fgSteam(x, y, i, n, c) { var o = ""; for (var k = 0; k < 3; k++) { var t = ((i / n) + k / 3) % 1, yy = y - t * 26, r = 3 + t * 4; o += C(x + Math.sin(t * 6 + k) * 4, yy, r, c || "rgba(255,255,255,.85)", 0, ' opacity="' + n1(1 - t * 0.8) + '"'); } return o; }
var SW4 = [0, 1, 0, -1];

/* ================= 3. sprite kinds ================= */
/* shawarma: the spit turns, the cook shaves it */
xsKind("shawarma", 70, 100, 4, 0.7, function (i, p) {
  var o = R(4, 16, 22, 70, "#c9ccd8", 2, 2);
  for (var k = 0; k < 5; k++) o += R(7, 22 + k * 12, 16, 6, k % 2 === i % 2 ? "#ffb347" : "#ff7a1f", 1, 1);
  o += Ln("M38 8V90", "#8a8fa8", 2.4) + P("M28 18h20l-4 60h-12z", "#b0662e", 2.2);
  for (k = 0; k < 7; k++) { var y = 20 + ((k * 9 + i * 2.25) % 58); o += Ln("M" + n1(29 + (y - 18) / 15) + " " + n1(y) + "L" + n1(47 - (y - 18) / 15) + " " + n1(y + 2), k % 2 ? "#7a3f1a" : "#d98a4a", 2); }
  o += Ln("M31 22v52", "#f0b070", 1.6, ' opacity=".7"') + R(26, 86, 24, 4, "#8a8fa8", 1.6, 1) + C(38, 6, 3, "#8a8fa8", 1.4);
  return o + fg(60, 100, { flip: 1, head: "chef", skin: 3, top: "#fff", apron: "#e0312b", aR: [70, 95, 110, 85][i], iR: function (ex, ey) { return Ln("M" + n1(ex) + " " + n1(ey) + "l-9 -3", "#d9dbe6", 2.2); }, aL: 40 });
});
/* falafel: bubbling oil, a scoop dropping balls */
xsKind("falafel", 70, 90, 4, 0.6, function (i) {
  var o = R(8, 62, 40, 28, "#4a4d66", 2, 2) + E(28, 58, 22, 6, "#2d2f45", 2) + E(28, 58, 18, 4, "#e0a63a", 0);
  for (var k = 0; k < 6; k++) { var bx3 = 14 + ((k * 7 + i * 3) % 28); o += C(bx3, 57 + (k % 2), 1.4 + ((i + k) % 3) * 0.6, "#ffe7a0", 0.8); }
  [[18, 57], [27, 58], [36, 57]].forEach(function (q, k) { o += C(q[0], q[1] - (k === i % 3 ? 1.5 : 0), 3.2, "#7a4a1f", 1.2); });
  o += fgSteam(28, 48, i, 4);
  return o + fg(58, 90, { flip: 1, head: "cap", hc: "#19a35a", skin: 2, top: "#fff", apron: "#19a35a", aR: [80, 100, 120, 100][i], iR: function (ex, ey) { return Ln("M" + n1(ex) + " " + n1(ey) + "l-10 " + (i === 2 ? 6 : 2), "#9aa0b8", 2) + C(ex - 11, ey + (i === 2 ? 7 : 3), 2.8, "#7a4a1f", 1); }, aL: 30 });
});
/* knafeh: a slice lifts and the cheese stretches */
xsKind("knafeh", 70, 85, 6, 1.6, function (i) {
  var lift = [0, 4, 9, 14, 8, 2][i], o = R(4, 60, 62, 25, "#c08a5a", 2.2, 2) + E(30, 58, 24, 6, "#9aa0b8", 2) + E(30, 57, 21, 4.5, "#ff7a1f", 1.4);
  for (var k = 0; k < 9; k++) o += C(14 + k * 4, 56 + (k % 2), 0.9, "#7fd04a", 0);
  if (lift > 2) for (k = 0; k < 4; k++) o += Ln("M" + (36 + k * 2) + " 57Q" + (37 + k * 2) + " " + (57 - lift / 2) + " " + (38 + k * 2) + " " + (56 - lift), "#fff6dc", 1.3);
  o += P("M34 " + (56 - lift) + "h12l-2 -4h-8z", "#ff7a1f", 1.4) + Ln("M46 " + (54 - lift) + "l10 -2", "#c9ccd8", 2.2);
  return o + fg(60, 85, { flip: 1, head: "hair", hc: "#2a1a14", skin: 2, top: "#d8262c", apron: "#fff", aR: 95 + lift * 2, aL: 30, mouth: lift > 8 });
});
/* coffee seller in the old style: the dallah pours and the cups click */
xsKind("coffee", 50, 95, 6, 1.4, function (i) {
  var pour = i >= 2 && i <= 3, aR = [100, 130, 150, 150, 120, 95][i];
  var iR = function (ex, ey) { return '<g transform="translate(' + n1(ex) + ' ' + n1(ey) + ') rotate(' + (pour ? 60 : 10) + ')">' + xsDallah(0, 8, 0.7) + '</g>'; };
  var iL = function (ex, ey) { return R(ex - 1, ey - 5, 5, 5, "#fff6e0", 1.2, 1) + (i === 5 ? Ln("M" + n1(ex + 6) + " " + n1(ey - 8) + "l3 -3M" + n1(ex + 7) + " " + n1(ey - 4) + "l4 0", "#ffd23f", 1.2) : ""); };
  var o = fg(22, 95, { head: "tarbush", skin: 3, top: "#fff6e0", vest: "#2b2d6a", belt: "#e0312b", bot: "#2b2d3a", aR: aR, aL: 70, iR: iR, iL: iL, beard: "#3a2a22" });
  if (pour) o += Ln("M37 " + (56 + i) + "Q35 64 32 70", "#7a4a1f", 1.6);
  return o;
});
/* fresh juice: the blender spins, oranges wait */
xsKind("juice", 50, 75, 4, 0.4, function (i) {
  var o = R(2, 52, 46, 23, "#ff8a1f", 2.2, 2) + R(8, 34, 14, 18, "rgba(200,235,255,.7)", 1.8, 2) + R(9, 42, 12, 9, "#ffb347", 0);
  for (var k = 0; k < 3; k++) o += Ln("M" + (10 + ((k * 4 + i * 3) % 10)) + " 44l3 6", "#fff3c0", 1.2);
  o += R(6, 50, 18, 5, "#4a4d66", 1.6) + R(10, 30, 10, 4, "#4a4d66", 1.4);
  [30, 36, 42].forEach(function (x2, k) { o += C(x2, 48 - (k % 2) * 4, 3.4, "#ff9a1f", 1.2); });
  return o + fg(40, 75, { flip: 1, head: "cap", hc: "#ff8a1f", skin: 1, top: "#fff", aR: 140 + SW4[i] * 4, aL: 20, s: 0.95 });
});
/* sweet corn cart: steam rises, tongs move */
xsKind("corn", 60, 85, 4, 1, function (i) {
  var o = C(14, 78, 6, "#2d2f45", 2) + C(40, 78, 6, "#2d2f45", 2) + R(4, 52, 44, 22, "#2b6fd8", 2.2, 2) + R(10, 40, 32, 14, "#c9ccd8", 2, 2);
  for (var k = 0; k < 4; k++) o += P("M" + (14 + k * 7) + " 42l2 -12h3l2 12z", "#ffd23f", 1.2);
  o += fgSteam(26, 34, i, 4) + Ln("M48 56v-34M48 22h-40", K, 1.6) + R(6, 18, 44, 5, "#e0312b", 1.6, 1);
  return o + fg(54, 85, { flip: 1, head: "shemagh", skin: 4, top: "#6a4a3a", aR: 110 + SW4[i] * 10, aL: 15, s: 0.95 });
});
/* fruit seller: the scale pan bobs as he fills it */
xsKind("fruit", 75, 90, 4, 1.8, function (i) {
  var pan = [0, 2, 4, 1][i], o = "";
  o += Ln("M18 30v20", K, 1.4) + Ln("M10 " + (50 + pan) + "L18 30L26 " + (50 + pan), K, 1) + E(18, 51 + pan, 9, 2.5, "#c9ccd8", 1.4) + C(16, 48 + pan, 2.6, "#ff9a1f", 1) + (i > 0 ? C(20, 48 + pan, 2.6, "#ff9a1f", 1) : "");
  o += R(14, 20, 8, 10, "#9aa0b8", 1.4, 2) + R(17, 23, 2, 4, "#e0312b", 0);
  return o + fg(46, 90, { head: "white", skin: 3, top: "#5a6a8a", aL: [60, 85, 100, 70][i], aR: 20, iL: function (ex, ey) { return i < 2 ? C(ex + 2, ey, 2.6, "#ff9a1f", 1) : ""; }, flip: 1, mouth: i === 3 });
});
/* a shopkeeper calling customers: arm waves */
xsKind("caller", 35, 55, 2, 0.9, function (i, p) {
  return fg(18, 55, { head: p[0] || "hair", hc: p[1] || "#3a2a22", skin: +(p[2] || 2), top: p[3] || "#2b6fd8", aR: i ? 160 : 125, aL: 15, mouth: i, flip: p[4] === "l" });
});
/* pigeons pecking */
xsKind("pigeons", 45, 20, 4, 1.2, function (i) {
  var o = "";
  [[8, 0], [28, 1]].forEach(function (q, k) { var dn = (i + k * 2) % 4 === 1, x = q[0], y = 16 + q[1]; o += R(x - 6, y - 8, 13, 8, "#9aa0b8", 1.6, 4) + R(x + (dn ? 6 : 3), y - (dn ? 6 : 12), 6, 6, "#7d84a0", 1.6, 3) + P("M" + (x + (dn ? 12 : 9)) + " " + (y - (dn ? 3 : 9)) + "l3 1 -3 1z", "#ff9a6a", 0.8) + Ln("M" + x + " " + y + "v3M" + (x + 3) + " " + y + "v3", "#ff7a6a", 1.2); });
  return o;
});
/* the Jordanian flag waving */
xsKind("flagjo", 65, 40, 4, 0.8, function (i, p) {
  var W2 = 60, H2 = 30, top = 4, ph = i * Math.PI / 2, ys = function (x, y) { return y + Math.sin(x / 11 - ph) * 2.6 * (x / W2); };
  var band = function (y0, y1, c) { var d = "M2 " + n1(ys(0, y0)); for (var x = 0; x <= W2; x += 5) d += "L" + (2 + x) + " " + n1(ys(x, y0)); for (x = W2; x >= 0; x -= 5) d += "L" + (2 + x) + " " + n1(ys(x, y1)); return P(d + "Z", c, 0); };
  var rev = p[0] === "rev", o = band(top, top + 10, "#1b1b1f") + band(top + 10, top + 20, "#fff") + band(top + 20, top + 30, "#0d8a3e");
  o += P("M2 " + top + "L" + n1(2 + W2 * 0.5) + " " + n1(ys(W2 * 0.5, top + 15)) + "L2 " + (top + H2) + "Z", "#ce1126", 0);
  var sx = 12, sy = ys(10, top + 15), st = "";
  for (var k = 0; k < 14; k++) { var r = k % 2 ? 1.6 : 3.8, an = k * Math.PI / 7 - Math.PI / 2; st += (k ? "L" : "M") + n1(sx + Math.cos(an) * r) + " " + n1(sy + Math.sin(an) * r); }
  if (!rev) o += P(st + "Z", "#fff", 0);
  var out = "M2 " + n1(ys(0, top)); for (var x = 0; x <= W2; x += 5) out += "L" + (2 + x) + " " + n1(ys(x, top)); for (x = W2; x >= 0; x -= 5) out += "L" + (2 + x) + " " + n1(ys(x, top + H2));
  return o + P(out + "Z", "none", 1.6);
});
/* campfire */
xsKind("fire", 45, 50, 4, 0.5, function (i) {
  var o = Ln("M6 46l32 -6M6 40l32 6", "#5a3420", 4.4), f = [[0, 0], [2, -3], [-1, 2], [3, -1]][i];
  o += P("M10 44q" + (4 + f[0]) + " -24 " + (12 + f[1]) + " -36q" + (8 - f[0]) + " 14 " + (12 + f[0]) + " 36z", "#ff7a1f", 0);
  o += P("M15 44q" + (3 + f[1]) + " -14 " + (7 - f[0]) + " -22q" + (6 + f[1]) + " 10 " + (8 - f[1]) + " 22z", "#ffd23f", 0);
  o += C(14 + i * 5, 10 - i * 2, 1, "#ffd23f", 0) + C(30 - i * 3, 6 + i, 0.9, "#ff9a3a", 0);
  return o;
});
/* dabke: a line of dancers, arms linked, the leader waving a string of beads */
xsKind("dabke", 130, 80, 4, 0.9, function (i) {
  var o = "", legs = [[0, 0], [0, 40], [0, 0], [-25, 10]][i], dy = i === 2 ? 2 : 0, cs = ["#fff", "#2b2d6a", "#fff", "#5a3a2a"];
  for (var k = 3; k >= 0; k--) {
    var x = 16 + k * 30, lead = k === 0;
    o += fg(x, 80, { robe: 1, top: cs[k], head: k % 2 ? "shemagh" : "white", skin: 2 + (k % 3), lL: legs[0], lR: legs[1], dy: dy, aL: lead ? 170 + SW4[i] * 10 : 110, aR: 105,
      iL: lead ? function (ex, ey) { return Ln("M" + n1(ex) + " " + n1(ey) + "q" + (4 + SW4[i] * 4) + " -8 " + (2 + SW4[i] * 6) + " -14", "#e0312b", 1.6) + C(ex + 2 + SW4[i] * 6, ey - 14, 1.6, "#ffd23f", 0.8); } : null, beard: k === 2 ? "#3a2a22" : null });
  }
  return o;
});
/* zarb: the lid comes off the pit in the sand and the stacked trays rise in steam */
xsKind("zarb", 110, 90, 8, 5, function (i) {
  var up = [0, 0, 0, 6, 14, 24, 30, 30][i], lid = i >= 2, o = "";
  o += E(52, 82, 34, 6, "#c95a2a", 2) + E(52, 81, 22, 3.6, "#3a2018", 1.4);
  if (!lid) o += E(52, 78, 24, 5, "#9aa0b8", 2) + P("M28 78q24 -10 48 0", "#e8703a", 1.6) + R(48, 70, 8, 4, "#7f8499", 1.4, 1);
  if (up > 0) {
    o += Ln("M52 " + (80 - up - 22) + "v" + (up + 18), "#7f8499", 2);
    for (var k = 0; k < 3; k++) { var y = 80 - up + k * 8 - 16; if (y > 79) continue; o += E(52, y, 18, 3.4, "#c9ccd8", 1.6); for (var j = 0; j < 5; j++) o += C(40 + j * 6, y - 2.4, 2.2, ["#8a4a24", "#ff8a1f", "#f0d27a", "#8a4a24", "#7fd04a"][(j + k) % 5], 0.8); }
    o += fgSteam(46, 60 - up, i, 8) + fgSteam(58, 62 - up, (i + 3) % 8, 8);
  }
  var lift = i >= 3, hold = function (ex, ey) { return lid ? E(ex + (i >= 3 ? 4 : 2), ey + 2, 12, 3, "#9aa0b8", 1.6) : ""; };
  o += fg(14, 90, { robe: 1, top: "#fff", head: "shemagh", skin: 4, aR: lid ? 100 : [40, 70][i % 2], aL: lid ? 90 : 30, iR: hold, beard: "#2a1a14", iL: !lid ? function (ex, ey) { return Ln("M" + n1(ex) + " " + n1(ey) + "l8 14", "#8a5a3b", 2) + P("M" + n1(ex + 6) + " " + n1(ey + 12) + "l6 2 -2 5 -5 -2z", "#9aa0b8", 1); } : null });
  o += fg(94, 90, { robe: 1, top: "#6a4a3a", head: "white", skin: 3, flip: 1, aR: lift ? 120 : 60, aL: lift ? 115 : 40, mouth: i >= 5 });
  return o;
});
/* a desert 4x4 with visitors in the back */
xsKind("jeep", 125, 65, 2, 0.24, function (i, p) {
  var c = p[0] || "#f2ead8", o = "";
  o += C(12 - i * 3, 52, 4 + i, "rgba(220,150,100,.7)", 0) + C(4, 46 + i * 2, 3, "rgba(220,150,100,.5)", 0);
  o += P("M16 52v-16q0 -4 4 -4h44v-14h26l12 14h12q6 0 6 6v14z", c, 2.6) + P("M68 20v12h28l-10 -12z", "#a6dcf7", 2) + R(16, 40, 50, 3, "#c95a2a", 0);
  o += Ln("M20 32v-18h44v18M20 14h44", K, 2) + R(20, 12, 44, 4, "#e0312b", 1.4, 1);
  o += C(32, 26, 5, NSKINS[1], 1.6) + P("M26 24q6 -9 12 0", "#ffd23f", 1.4) + C(48, 25, 5, NSKINS[3], 1.6) + P("M42 23h12v-3h-12z", "#2b6fd8", 1.4) + C(80, 26, 4.5, NSKINS[4], 1.4) + P("M75 26q5 -9 10 0", "#fff", 1.4);
  [[34, 54], [96, 54]].forEach(function (w) { o += C(w[0], w[1], 9, "#22243a", 2.2) + C(w[0], w[1], 4, "#c9ccd8", 1.4); var a = i * Math.PI / 4; o += Ln("M" + n1(w[0] - Math.cos(a) * 4) + " " + n1(w[1] - Math.sin(a) * 4) + "L" + n1(w[0] + Math.cos(a) * 4) + " " + n1(w[1] + Math.sin(a) * 4), "#6a6d86", 1.4); });
  return o;
});
/* a seated Bedouin plays the rababa */
xsKind("rababa", 45, 55, 4, 0.8, function (i) {
  var o = fg(16, 55, { seat: 1, robe: 1, top: "#2b2d3a", head: "shemagh", skin: 4, beard: "#e9e4d8", aL: 120, aR: 95 + SW4[i] * 14, iR: function (ex, ey) { return Ln("M" + n1(ex - 10) + " " + n1(ey - 2) + "l20 4", "#c9a24a", 1.4); } });
  return o + R(26, 18, 6, 16, "#8a5a3b", 1.6, 2) + Ln("M29 18V4", "#5a3a2a", 1.8) + Ln("M29 6v26", "#e9e4d8", 0.6);
});
/* a seated man pours tea from a kettle */
xsKind("tea", 50, 55, 4, 1.6, function (i) {
  var pour = i === 1 || i === 2, o = R(30, 46, 16, 3, "#c9a24a", 1.4, 1) + R(34, 40, 4, 6, "rgba(255,240,220,.85)", 1, 1) + R(40, 40, 4, 6, "rgba(255,240,220,.85)", 1, 1) + R(35, 43, 2, 3, "#c0392b", 0) + R(41, 43, 2, 3, "#c0392b", 0);
  o += fg(16, 55, { seat: 1, robe: 1, top: "#fff", head: "shemagh", skin: 3, aL: 60, aR: pour ? 115 : 70, iR: function (ex, ey) { return '<g transform="translate(' + n1(ex) + ' ' + n1(ey) + ') rotate(' + (pour ? 35 : 0) + ')">' + E(4, 2, 6, 5, "#4a4d66", 1.4) + Ln("M9 0l5 -3", "#4a4d66", 1.8) + '</g>'; } });
  if (pour) o += Ln("M33 31q2 4 3 9", "#c0392b", 1.4);
  return o + (i === 3 ? fgSteam(38, 36, 1, 4) : "");
});
/* steam on its own */
xsKind("steam", 30, 40, 4, 1.2, function (i) { return fgSteam(15, 36, i, 4); });
/* a lantern that flickers */
xsKind("lantern", 15, 25, 3, 0.45, function (i) {
  return Ln("M7.5 0v4", K, 1) + P("M3 5h9l-1 3h-7z", "#3a2a22", 1.2) + R(3.5, 8, 8, 11, ["#ffd98a", "#ffe9b0", "#ffcc6a"][i], 1.3, 1) + E(7.5, 14 - (i % 2), 1.6, 2.6 + (i === 1 ? 0.6 : 0), "#ff9a2a", 0) + P("M3 19h9l-1 3h-7z", "#3a2a22", 1.2);
});
/* a paper bag with a candle inside */
xsKind("candlebag", 15, 20, 3, 0.5, function (i) {
  return R(2, 6, 11, 13, ["#ffe2a8", "#ffd88a", "#ffe8b8"][i], 1.2, 1) + E(7.5, 12 - (i === 1 ? 1 : 0), 2, 2.6 + (i === 2 ? 0.5 : 0), "#ff9a2a", 0) + E(7.5, 12.5, 0.8, 1.2, "#fff6c0", 0);
});
/* the Irbid clock: the hands go round */
xsKind("clock", 25, 25, 8, 16, function (i) {
  var o = C(12.5, 12.5, 11, "#fff6e0", 2.2);
  for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; o += Ln("M" + n1(12.5 + Math.sin(a) * 8.6) + " " + n1(12.5 - Math.cos(a) * 8.6) + "L" + n1(12.5 + Math.sin(a) * 10) + " " + n1(12.5 - Math.cos(a) * 10), K, k % 3 ? 0.8 : 1.6); }
  var am = i * Math.PI / 4, ah = 2.2 + i * Math.PI / 48;
  return o + Ln("M12.5 12.5l" + n1(Math.sin(ah) * 5) + " " + n1(-Math.cos(ah) * 5), K, 2) + Ln("M12.5 12.5l" + n1(Math.sin(am) * 8) + " " + n1(-Math.cos(am) * 8), K, 1.3) + C(12.5, 12.5, 1.2, "#c9a24a", 0);
});
/* a man pushing the ka'ak cart */
xsKind("kaak", 75, 75, 4, 0.6, function (i) {
  var o = C(16, 68, 5, "#2d2f45", 1.8) + C(44, 68, 5, "#2d2f45", 1.8) + R(6, 42, 46, 20, "#c08a5a", 2, 2) + R(4, 38, 50, 5, "#e8d2a8", 1.6, 1);
  for (var k = 0; k < 4; k++) o += E(12 + k * 11, 34, 5, 3.4, "#d99a4a", 1.4) + E(12 + k * 11, 34, 2, 1.2, "#c08a5a", 0);
  for (k = 0; k < 3; k++) o += E(16 + k * 11, 28, 5, 3.4, "#e0a85a", 1.4);
  o += R(40, 24, 10, 8, "#fff", 1.2, 2) + C(45, 28, 2.4, "#ffd23f", 0) + Ln("M52 44l10 -6", K, 2.4);
  return o + fg(66, 75, { head: "kufi", skin: 3, top: "#7a8a5a", bot: "#3a3a4a", lL: [-20, 0, 20, 0][i], lR: [20, 0, -20, 0][i], aL: 120, aR: 125, flip: 1, dy: i % 2 ? -1 : 0 });
});
/* sitting cat with a swishing tail */
xsKind("cat", 30, 25, 4, 1.6, function (i, p) {
  var c = p[0] || "#f0a04b", t = SW4[i];
  return Ln("M8 20q-6 " + (-4 - t * 3) + " " + (-2 + t * 3) + " -12", K, 4) + Ln("M8 20q-6 " + (-4 - t * 3) + " " + (-2 + t * 3) + " -12", c, 2.2) + E(14, 18, 8, 6, c, 1.8) + R(16, 6, 10, 9, c, 1.8, 3) + P("M17 7l1 -4 3 3zM24 7l1 -4 -3 1z", c, 1.2) + C(19.5, 10, 0.8, K, 0) + C(23, 10, 0.8, K, 0);
});
/* floating in the Dead Sea with a newspaper */
xsKind("float", 75, 30, 2, 2.4, function (i) {
  var o = E(36, 22, 34, 4, "rgba(255,255,255,.35)", 0);
  o += '<g transform="rotate(' + (i ? -2 : 2) + ' 36 18)">' + R(8, 14, 46, 8, "#2b6fd8", 1.8, 4) + C(60, 16, 6, NSKINS[2], 1.8) + P("M55 13q5 -5 10 0", "#3a2a22", 1.2) + Ln("M14 16l-8 -2M14 20l-9 2", NSKINS[2], 3) + R(26, 2, 18, 13, "#f4f1ea", 1.4, 1) + Ln("M29 6h12M29 9h10M29 12h12", "#9aa0b8", 0.8) + Ln("M44 14l-4 -4M52 14l-8 -4", NSKINS[2], 2.4) + '</g>';
  return o;
});
/* beach shower */
xsKind("shower", 30, 95, 3, 0.3, function (i) {
  var o = R(4, 6, 4, 89, "#c9ccd8", 1.6) + Ln("M6 8h16", "#c9ccd8", 3) + E(22, 10, 5, 2.4, "#9aa0b8", 1.4);
  for (var k = 0; k < 6; k++) { var y = 16 + ((k * 13 + i * 6) % 60); o += Ln("M" + (18 + (k % 3) * 3) + " " + y + "v4", "#a6dcf7", 1.2); }
  return o;
});
/* a fisherman's float bobs on the line */
xsKind("fisher", 85, 85, 4, 2.2, function (i) {
  var t = SW4[i], o = fg(14, 60, { seat: 1, head: "cap", hc: "#ff8a1f", skin: 4, top: "#2b4fa8", aR: 120, aL: 110, iR: function (ex, ey) { return Ln("M" + n1(ex) + " " + n1(ey) + "L" + n1(ex + 40) + " " + n1(ey - 28), "#5a3a2a", 1.6); } });
  return o + Ln("M64 13Q72 44 76 " + (78 + t * 2), "#e9e4d8", 0.7) + C(76, 78 + t * 2, 2, "#e0312b", 0.8) + E(76, 82, 6 + (i % 2) * 2, 1.2, "rgba(255,255,255,.6)", 0);
});
/* bubbles rising from a diver below */
xsKind("bubbles", 20, 50, 4, 1, function (i) { var o = ""; for (var k = 0; k < 4; k++) { var t = ((i / 4) + k / 4) % 1; o += C(10 + Math.sin(t * 9 + k) * 3, 46 - t * 40, 1.4 + t * 1.6, "rgba(230,250,255,.9)", 0.8); } return o; });
/* Arabic ice cream: the long paddle pounds and stretches the booza */
xsKind("booza", 60, 85, 4, 0.9, function (i) {
  var up = [0, 8, 14, 6][i], o = R(4, 58, 40, 27, "#f4f1ea", 2, 2) + R(8, 52, 32, 8, "#9aa0b8", 1.6, 1) + E(24, 52, 14, 3, "#fff6ec", 1.4);
  o += Ln("M24 " + (51 - up * 0.3) + "Q26 " + (40 - up) + " 34 " + (34 - up), "#fff6ec", 4) + Ln("M34 " + (34 - up) + "l10 -12", "#a0673d", 2.6);
  for (var k = 0; k < 6; k++) o += C(12 + k * 5, 52, 0.8, "#7fd04a", 0);
  return o + fg(48, 85, { flip: 1, head: "cap", hc: "#e0312b", skin: 2, top: "#fff", apron: "#e0312b", aR: 140 + up * 2, aL: 120 + up, mouth: i === 2 });
});
/* a bagpiper of the army pipe band, marching on the spot */
xsKind("piper", 40, 65, 4, 0.7, function (i, p) {
  var dr = p[0] === "drum", step = [[-14, 6], [0, 0], [6, -14], [0, 0]][i];
  var bag = function (ex, ey) { return dr ? "" : E(ex - 2, ey - 3, 6 + (i % 2), 4 + (i % 2), "#c0262b", 1.4) + Ln("M" + n1(ex - 4) + " " + n1(ey - 6) + "l-4 -14M" + n1(ex) + " " + n1(ey - 6) + "l-1 -16M" + n1(ex + 3) + " " + n1(ey - 5) + "l3 -12", "#22232e", 1.4) + Ln("M" + n1(ex + 2) + " " + n1(ey) + "l9 6", "#22232e", 1.6); };
  var o = fg(18, 65, { head: "shemagh", skin: 3, top: "#b5a57a", bot: "#b5a57a", kilt: "#2b3a2a", belt: "#5a3a2a", lL: step[0], lR: step[1], aL: dr ? 70 : 60, aR: dr ? [80, 140, 80, 140][i] : 92, iR: dr ? null : bag, mouth: 0 });
  if (dr) o += E(22, 45, 9, 6, "#e9e4d8", 1.6) + R(13, 45, 18, 8, "#c0262b", 1.6, 1);
  return o;
});
/* a chariot and its two horses at the gallop */
xsKind("chariot", 125, 65, 2, 0.24, function (i) {
  var o = "", leg = i ? 18 : -18;
  [[60, 0], [76, 6]].forEach(function (h) {
    var x = h[0] + 18, y = 40 + h[1] * 0.2, c = h[1] ? "#6a4a3a" : "#8a5a3b";
    o += Ln("M" + (x - 10) + " " + (y + 4) + "l" + n1(-6 - leg / 3) + " 18M" + (x - 4) + " " + (y + 4) + "l" + n1(6 + leg / 3) + " 18M" + (x + 12) + " " + (y + 4) + "l" + n1(-6 + leg / 3) + " 18M" + (x + 18) + " " + (y + 4) + "l" + n1(8 - leg / 3) + " 18", K, 3);
    o += E(x + 4, y, 18, 8, c, 2) + P("M" + (x + 18) + " " + (y - 4) + "l8 -14 9 3 -3 6 -6 0 -4 10z", c, 2) + Ln("M" + (x - 14) + " " + (y - 2) + "q-6 " + (i ? 4 : -2) + " -10 6", "#2a1a14", 2.4) + P("M" + (x + 22) + " " + (y - 18) + "l2 -6 2 6", "#2a1a14", 1);
  });
  o += Ln("M40 44L80 38", "#5a3a2a", 2) + C(26, 52, 11, "none", 2.4) + C(26, 52, 3, "#c9a24a", 1.2);
  for (var k = 0; k < 4; k++) { var a = k * Math.PI / 4 + i * Math.PI / 8; o += Ln("M" + n1(26 - Math.cos(a) * 10) + " " + n1(52 - Math.sin(a) * 10) + "L" + n1(26 + Math.cos(a) * 10) + " " + n1(52 + Math.sin(a) * 10), "#8a5a3b", 1.4); }
  o += P("M16 48v-16h22l4 16z", "#c0262b", 2) + R(18, 34, 18, 3, "#c9a24a", 0);
  o += fg(28, 36, { head: "helmet", skin: 3, top: "#c0262b", aR: i ? 150 : 120, aL: 100, iR: function (ex, ey) { return Ln("M" + n1(ex) + " " + n1(ey) + "q12 -8 22 " + (i ? -2 : 6), "#3a2a22", 1.1); }, s: 0.9 });
  return o;
});
/* sand bottles: the artist pours coloured sand into a glass */
xsKind("sandart", 45, 55, 4, 1.2, function (i) {
  var cs = ["#e0312b", "#ffd23f", "#1fd1c1", "#7b5cff"], o = R(24, 30, 10, 20, "rgba(230,245,255,.8)", 1.4, 2);
  for (var k = 0; k <= i; k++) o += R(25, 46 - k * 4, 8, 4, cs[k], 0);
  o += Ln("M28 18v" + (26 - i * 4), cs[i], 1);
  return o + fg(12, 55, { seat: 1, head: "shemagh", skin: 4, top: "#2b2d3a", aR: 105, aL: 70, iR: function (ex, ey) { return R(ex, ey - 6, 4, 8, "#c9ccd8", 1, 1); } });
});
/* the Treasury show: light washes slowly change colour (drawn as a glow, see CSS) */
