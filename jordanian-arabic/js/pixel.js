/* PIXEL: the pixel-art engine. Everything in the places, the people, the pets and the cars is drawn here,
   pixel by pixel on small canvases, then shown scaled up with crisp edges. Original art in a warm
   hand-placed pixel style: sandstone blocks, water tanks, shop signs, cables and soft light from the left. */
"use strict";

var PXU = 2.5;               /* scene units per art pixel: a 300-unit scene layer is 120 pixels tall */
var PXH = WH / PXU;          /* 120 */
var PXG = 100;               /* ground line (top of the pavement) in pixels */

/* ---------- colour helpers ---------- */
function hx2(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join(""); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgbHex(a) { return "#" + ((1 << 24) + (Math.round(a[0]) << 16) + (Math.round(a[1]) << 8) + Math.round(a[2])).toString(16).slice(1); }
function mix(a, b, t) { var x = hx2(a), y = hx2(b); return rgbHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
function dk(c, f) { return shade(c, -(f == null ? 0.18 : f)); }
function lt(c, f) { return shade(c, f == null ? 0.18 : f); }

/* ---------- the pen: a small canvas with pixel tools ---------- */
function PX(w, h) {
  var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  this.c = c; this.g = c.getContext("2d", { willReadFrequently: true }); this.g.imageSmoothingEnabled = false; this.w = c.width; this.h = c.height; this.lights = []; this.haze = null;
}
PX.prototype.col = function (c) { if (this.haze && c.charAt(0) === "#") c = mix(c, this.haze[0], this.haze[1]); this.g.fillStyle = c; };
PX.prototype.r = function (x, y, w, h, c) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w <= 0 || h <= 0) return this; this.col(c); this.g.fillRect(x, y, w, h); return this; };
PX.prototype.p = function (x, y, c) { return this.r(x, y, 1, 1, c); };
PX.prototype.hl = function (x1, x2, y, c) { return this.r(Math.min(x1, x2), y, Math.abs(x2 - x1) + 1, 1, c); };
PX.prototype.vl = function (x, y1, y2, c) { return this.r(x, Math.min(y1, y2), 1, Math.abs(y2 - y1) + 1, c); };
/* checker dither: every other pixel */
PX.prototype.dith = function (x, y, w, h, c, ph) {
  x = Math.round(x); y = Math.round(y); this.col(c); ph = ph || 0;
  for (var j = 0; j < h; j++) for (var i = (j + ph) & 1; i < w; i += 2) this.g.fillRect(x + i, y + j, 1, 1);
  return this;
};
/* sparse dither: one pixel in four */
PX.prototype.dith4 = function (x, y, w, h, c, ph) {
  x = Math.round(x); y = Math.round(y); this.col(c); ph = ph || 0;
  for (var j = 0; j < h; j++) if ((j + ph) % 2 === 0) for (var i = ((j >> 1) + ph) & 1 ? 2 : 0; i < w; i += 4) this.g.fillRect(x + i, y + j, 1, 1);
  return this;
};
PX.prototype.disc = function (cx, cy, r, c) { cx = Math.round(cx); cy = Math.round(cy); for (var dy = -r; dy <= r; dy++) { var dx = Math.floor(Math.sqrt(r * r - dy * dy) + 0.35); this.r(cx - dx, cy + dy, 2 * dx + 1, 1, c); } return this; };
PX.prototype.ell = function (cx, cy, rx, ry, c) { cx = Math.round(cx); cy = Math.round(cy); for (var dy = -ry; dy <= ry; dy++) { var dx = Math.round(rx * Math.sqrt(Math.max(0, 1 - dy * dy / (ry * ry)))); this.r(cx - dx, cy + dy, 2 * dx + 1, 1, c); } return this; };
/* half ellipse (top half), for domes and bushes */
PX.prototype.dome = function (cx, by, rx, ry, c) { for (var dy = 0; dy <= ry; dy++) { var dx = Math.round(rx * Math.sqrt(Math.max(0, 1 - dy * dy / (ry * ry)))); this.r(cx - dx, by - dy, 2 * dx + 1, 1, c); } return this; };
PX.prototype.poly = function (pts, c) {
  var minY = Infinity, maxY = -Infinity, i;
  for (i = 0; i < pts.length; i++) { minY = Math.min(minY, pts[i][1]); maxY = Math.max(maxY, pts[i][1]); }
  for (var y = Math.floor(minY); y <= Math.ceil(maxY); y++) {
    var yc = y + 0.5, xs = [];
    for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + (yc - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
    xs.sort(function (p, q) { return p - q; });
    for (i = 0; i + 1 < xs.length; i += 2) { var x1 = Math.round(xs[i]), x2 = Math.round(xs[i + 1]); if (x2 > x1) this.r(x1, y, x2 - x1, 1, c); }
  }
  return this;
};
PX.prototype.line = function (x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy;
  this.col(c);
  for (var n = 0; n < 4000; n++) { this.g.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
  return this;
};
/* a sagging cable between two points */
PX.prototype.wire = function (x0, y0, x1, y1, sag, c) {
  var n = Math.max(2, Math.ceil(Math.abs(x1 - x0))), px = x0, py = y0;
  this.col(c);
  for (var i = 1; i <= n; i++) { var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + sag * 4 * t * (1 - t); this.line(px, py, x, y, c); px = x; py = y; }
  return this;
};
/* text, thresholded to hard pixels (shop signs, labels) */
var PXTC = null;
function noHarakat(t) { return t.replace(/[ً-ْٰ]/g, ""); }
PX.prototype.text = function (t, x, y, size, c, o) {
  o = o || {}; t = noHarakat(t);
  var cv = PXTC || (PXTC = document.createElement("canvas")), tg = cv.getContext("2d", { willReadFrequently: true });
  var font = (o.wt || 700) + " " + size + "px " + (o.font || "'Readex Pro', 'Noto Kufi Arabic', 'Noto Naskh Arabic', sans-serif");
  tg.font = font; var tw = Math.ceil(tg.measureText(t).width) + 4, th = Math.ceil(size * 1.8);
  cv.width = tw; cv.height = th; tg.font = font; tg.fillStyle = "#000"; tg.textBaseline = "middle"; tg.textAlign = "center";
  tg.fillText(t, tw / 2, th / 2);
  var d = tg.getImageData(0, 0, tw, th).data, ox = Math.round(x - tw / 2), oy = Math.round(y - th / 2), cut = o.cut || 120;
  var pts = [];
  for (var j = 0; j < th; j++) for (var i = 0; i < tw; i++) if (d[(j * tw + i) * 4 + 3] > cut) pts.push(i, j);
  if (o.sh) { this.col(o.sh); for (var k = 0; k < pts.length; k += 2) this.g.fillRect(ox + pts[k] + 1, oy + pts[k + 1] + 1, 1, 1); }
  this.col(c); for (k = 0; k < pts.length; k += 2) this.g.fillRect(ox + pts[k], oy + pts[k + 1], 1, 1);
  return this;
};
/* run a draw later, after grading (lights at night stay bright) */
PX.prototype.light = function (fn) { this.lights.push(fn); return this; };
PX.prototype.url = function () { return this.c.toDataURL("image/png"); };

/* auto outline: transparent pixels touching the art get a darkened copy of their neighbour */
function pxOutline(px, amt, only) {
  var g = px.g, w = px.w, h = px.h, im = g.getImageData(0, 0, w, h), d = im.data, out = new Uint8ClampedArray(d);
  for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
    var i = (y * w + x) * 4; if (d[i + 3] > 40) continue;
    var nb = -1, nbs = [[0, -1], [-1, 0], [1, 0], [0, 1]];
    for (var k = 0; k < 4; k++) { var xx = x + nbs[k][0], yy = y + nbs[k][1]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; var j = (yy * w + xx) * 4; if (d[j + 3] > 200) { nb = j; break; } }
    if (nb < 0) continue;
    var f = 1 - (amt == null ? 0.62 : amt);
    out[i] = d[nb] * f * 0.9 + 12; out[i + 1] = d[nb + 1] * f * 0.85 + 8; out[i + 2] = d[nb + 2] * f + 14; out[i + 3] = 255;
  }
  im.data.set(out); g.putImageData(im, 0, 0);
}
/* colour grading over the whole image */
function pxGrade(px, fn) {
  var im = px.g.getImageData(0, 0, px.w, px.h), d = im.data;
  for (var i = 0; i < d.length; i += 4) if (d[i + 3]) { var c = fn(d[i], d[i + 1], d[i + 2]); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
  px.g.putImageData(im, 0, 0);
}
/* snow on every top edge */
function pxSnow(px, seed) {
  var im = px.g.getImageData(0, 0, px.w, px.h), d = im.data, w = px.w, h = px.h, r = rng(seed || 9);
  for (var x = 0; x < w; x++) {
    for (var y = 1; y < h - 1; y++) {
      var i = (y * w + x) * 4, a = ((y - 1) * w + x) * 4;
      if (d[i + 3] > 200 && d[a + 3] < 40) {
        var depth = r() < 0.25 ? 1 : 2;
        for (var k = 0; k < depth; k++) { var j = ((y + k) * w + x) * 4; var v = k ? 226 : 250; d[j] = v; d[j + 1] = v + 2; d[j + 2] = 255; }
      }
    }
  }
  px.g.putImageData(im, 0, 0);
}

/* ---------- shared palettes ---------- */
var STONE = {
  sand: ["#efdcb6", "#e2c89c", "#d2b383", "#b9976a", "#8f7150"],
  cream: ["#f6ead2", "#ecdcbd", "#dcc7a2", "#c2a87f", "#957b58"],
  white: ["#f4f2ec", "#e6e2d8", "#d2cdc0", "#b3ad9f", "#888274"],
  pink: ["#f0d6c6", "#e3c0ac", "#d1a690", "#b4866f", "#8a6250"],
  basalt: ["#7d7a78", "#646260", "#52504f", "#3f3d3d", "#2c2a2b"],
  rose: ["#e9a68c", "#d98d74", "#c7765f", "#a85e4b", "#7d4337"],
  ochre: ["#e8c27e", "#d9aa62", "#c5904b", "#a5743a", "#7a542a"]
};
var PXC = { ink: "#2e2430", glass: "#2c3a4a", glass2: "#3f5871", glassHi: "#7f9fb8", metal: "#4a4d55", shut: "#c7c9cc", shut2: "#a7aaaf", road: "#5b5e66", road2: "#4d5058", road3: "#666a72",
  pave: "#d9c49c", pave2: "#c4ab80", pave3: "#e8d7b2", kerbA: "#2e2c2c", kerbB: "#e7c03a", trunk: "#6e4c33", trunk2: "#4f3524", wire: "#3a3438" };
/* leaves by season */
function pxLeaf() {
  if (SZK === "autumn") return ["#7a3f1e", "#b8612a", "#e0913a", "#f2c25a"];
  if (SZK === "winter") return ["#3c5a46", "#4f7059", "#6a8a70", "#8eaa90"];
  if (SZK === "spring") return ["#2f6b3a", "#3f8a45", "#64b057", "#9ad06a"];
  return ["#2d5f35", "#3a7a40", "#56a04c", "#86c25e"];
}

/* ---------- scenery parts ---------- */
/* stone block wall with mortar, light on the left */
function pxStone(g, x, y, w, h, pal, r, o) {
  o = o || {};
  g.r(x, y, w, h, pal[1]);
  var bh = o.bh || 4, row = 0;
  for (var yy = y + bh - 1; yy < y + h; yy += bh, row++) {
    g.r(x, yy, w, 1, pal[2]);
    var off = row % 2 ? 4 : 0, bw = o.bw || 8;
    for (var xx = x + off + bw - 1; xx < x + w - 1; xx += bw) g.r(xx, yy - bh + 1, 1, bh - 1, pal[2]);
  }
  /* some blocks lighter, some darker, a few stains */
  var n = Math.floor(w * h / 60);
  for (var i = 0; i < n; i++) {
    var bx0 = x + Math.floor(r() * (w - 6)), by0 = y + Math.floor(r() * (h / bh)) * bh, c = r() < 0.55 ? pal[0] : pal[2];
    g.r(bx0, by0, 3 + Math.floor(r() * 4), bh - 1, c);
  }
  g.r(x, y, 1, h, pal[0]);
  g.r(x + w - 2, y, 2, h, pal[3]);
  if (!o.noGrime) { g.dith(x + 1, y + h - 3, w - 3, 3, pal[2], 1); }
}
/* plain rendered wall */
function pxWall(g, x, y, w, h, c, r) {
  g.r(x, y, w, h, c);
  for (var i = 0; i < w * h / 90; i++) g.p(x + Math.floor(r() * w), y + Math.floor(r() * h), dk(c, 0.06));
  g.r(x, y, 1, h, lt(c, 0.25)); g.r(x + w - 2, y, 2, h, dk(c, 0.2));
}
function pxWin(g, x, y, w, h, o, r) {
  o = o || {};
  var fr = o.frame || "#efe2c4";
  g.r(x - 1, y - 1, w + 2, h + 2, dk(fr, 0.35));
  g.r(x, y, w, h, o.lit ? "#ffd27a" : PXC.glass);
  if (!o.lit) { g.r(x, y, w, Math.ceil(h / 3), PXC.glass2); g.p(x + 1, y + 1, PXC.glassHi); if (w > 4) g.p(x + 2, y + 1, PXC.glass2); }
  if (o.curtain) g.r(x, y, Math.ceil(w / 3), h, o.curtain);
  if (o.bars) { for (var bx0 = x + 1; bx0 < x + w; bx0 += 2) g.r(bx0, y, 1, h, "#2a2726"); g.r(x, y + Math.floor(h / 2), w, 1, "#2a2726"); }
  else if (w > 5) g.r(x + Math.floor(w / 2), y, 1, h, fr);
  g.r(x - 1, y + h, w + 2, 1, fr);
  g.r(x - 1, y + h + 1, w + 2, 1, dk(fr, 0.3));
  if (o.shut) { g.r(x - 3, y - 1, 2, h + 2, o.shut); g.r(x + w + 1, y - 1, 2, h + 2, o.shut); g.p(x - 3, y + 1, lt(o.shut, 0.3)); g.p(x + w + 1, y + 1, lt(o.shut, 0.3)); }
  if (o.arch) { g.r(x, y - 2, w, 2, PXC.glass); g.hl(x + 1, x + w - 2, y - 3, PXC.glass); g.hl(x, x + w - 1, y - 3, dk(fr, 0.35)); g.p(x - 1, y - 2, dk(fr, 0.35)); g.p(x + w, y - 2, dk(fr, 0.35)); }
  if (o.lit) { g.light(function (G) { G.r(x, y, w, h, "#ffd27a"); G.r(x, y, w, 1, "#fff0b8"); G.dith(x, y + h - 2, w, 2, "#e8a94a"); }); }
}
function pxAC(g, x, y) { g.r(x, y, 7, 5, "#eceae4"); g.r(x, y + 4, 7, 1, "#b9b6ae"); g.r(x + 6, y, 1, 5, "#c9c6be"); g.r(x + 1, y + 1, 3, 3, "#8d8b86"); g.p(x + 2, y + 2, "#c9c6be"); g.r(x + 5, y + 1, 1, 3, "#b9b6ae"); g.p(x + 3, y + 5, "#6c7a86"); }
function pxTank(g, x, y, c) {
  c = c || "#eeeeea";
  g.r(x + 1, y + 7, 1, 2, "#6b6460"); g.r(x + 5, y + 7, 1, 2, "#6b6460");
  g.r(x, y + 1, 7, 6, c); g.r(x, y + 1, 1, 6, lt(c, 0.3)); g.r(x + 5, y + 1, 2, 6, dk(c, 0.22)); g.r(x + 1, y, 5, 1, lt(c, 0.2)); g.r(x, y + 3, 7, 1, dk(c, 0.1)); g.p(x + 3, y - 1, dk(c, 0.3));
}
function pxDish(g, x, y) { g.r(x + 3, y + 4, 1, 4, "#77746f"); g.r(x, y, 5, 4, "#e9e7e2"); g.r(x, y + 3, 5, 1, "#bdbab3"); g.p(x, y, "#ffffff"); g.p(x + 4, y + 1, "#bdbab3"); g.p(x + 5, y + 1, "#55524e"); g.line(x + 2, y + 2, x + 5, y + 1, "#77746f"); }
function pxAnt(g, x, y, h) { g.vl(x, y - h, y, "#55524e"); g.hl(x - 3, x + 3, y - h + 2, "#55524e"); g.hl(x - 2, x + 2, y - h + 5, "#55524e"); }
function pxSolar(g, x, y) { g.poly([[x, y + 6], [x + 3, y], [x + 14, y], [x + 11, y + 6]], "#2f5f9e"); g.line(x + 4, y + 1, x + 12, y + 1, "#5f8fce"); g.line(x + 6, y, x + 4, y + 6, "#22487a"); g.line(x + 10, y, x + 8, y + 6, "#22487a"); g.r(x + 8, y - 4, 7, 3, "#e6e4de"); g.r(x + 8, y - 2, 7, 1, "#b6b3ab"); g.vl(x + 12, y + 1, y + 7, "#6b6460"); }
function pxPlant(g, x, y, pot) {
  var L = pxLeaf(); g.r(x - 2, y - 3, 5, 3, pot || "#b8582f"); g.r(x - 2, y - 3, 5, 1, lt(pot || "#b8582f", 0.25)); g.r(x + 2, y - 3, 1, 3, dk(pot || "#b8582f", 0.25));
  g.disc(x, y - 6, 3, L[1]); g.p(x - 1, y - 8, L[3]); g.p(x - 2, y - 6, L[2]); g.p(x + 1, y - 7, L[2]); g.p(x + 2, y - 5, L[0]);
}
function pxBougain(g, x, y, w, h, r) {
  var L = pxLeaf();
  for (var i = 0; i < w * h / 4; i++) { var px0 = x + Math.floor(r() * w), py0 = y + Math.floor(r() * h * (0.6 + 0.4 * r())); g.r(px0, py0, 2, 2, r() < 0.5 ? L[1] : L[0]); }
  if (SZK !== "winter") for (i = 0; i < w * h / 7; i++) { var px1 = x + Math.floor(r() * w), py1 = y + Math.floor(r() * h * 0.8); g.p(px1, py1, r() < 0.6 ? "#e0306f" : "#ff6f9a"); }
}
function pxTree(g, x, by, s, kind, r) {
  var L = pxLeaf(); s = s || 1;
  if (kind === "palm") return pxPalm(g, x, by, Math.round(38 * s), r);
  if (kind === "cypress") { g.r(x - 1, by - 4, 2, 4, PXC.trunk); g.ell(x, by - 4 - Math.round(14 * s), Math.round(4 * s), Math.round(14 * s), L[0]); g.ell(x - 1, by - 6 - Math.round(14 * s), Math.round(2 * s), Math.round(11 * s), L[1]); g.dith(x - 2, by - Math.round(26 * s), 2, Math.round(10 * s), L[2]); return; }
  var th = Math.round(12 * s), cr = Math.round(9 * s);
  g.r(x - 1, by - th, 3, th, PXC.trunk); g.r(x + 1, by - th, 1, th, PXC.trunk2); g.p(x - 2, by - 1, PXC.trunk); g.p(x + 2, by - 1, PXC.trunk2);
  if (kind === "olive") { L = SZK === "winter" ? L : ["#4c5a3a", "#66784c", "#879a62", "#aab884"]; }
  var cy = by - th - cr + 3;
  g.disc(x - cr * 0.55, cy + 2, Math.round(cr * 0.7), L[0]); g.disc(x + cr * 0.6, cy + 2, Math.round(cr * 0.72), L[0]); g.disc(x, cy, cr, L[0]);
  g.disc(x - 2, cy - 2, Math.round(cr * 0.75), L[1]); g.disc(x - cr * 0.5, cy, Math.round(cr * 0.5), L[1]);
  g.disc(x - 3, cy - 4, Math.round(cr * 0.4), L[2]); g.dith(x - cr + 2, cy - cr + 3, cr, cr - 2, L[2], 1);
  for (var i = 0; i < cr * 2; i++) g.p(x - cr + Math.floor(r() * cr * 1.6), cy - cr + 1 + Math.floor(r() * cr), L[3]);
  if (SZK === "spring" && kind !== "olive") for (i = 0; i < cr * 2; i++) g.p(x - cr + Math.floor(r() * cr * 2), cy - cr + Math.floor(r() * cr * 1.6), r() < 0.5 ? "#ffc4dc" : "#ffffff");
}
function pxPalm(g, x, by, h, r) {
  var L = pxLeaf(); if (SZK === "autumn") L = ["#2d5f35", "#3a7a40", "#56a04c", "#86c25e"];
  var lean = (r() - 0.5) * 6, tx = x, ty = by;
  for (var i = 0; i < h; i++) { var t = i / h, cx = Math.round(x + lean * t * t); g.r(cx - 1, by - i, 3, 1, i % 3 === 0 ? PXC.trunk2 : PXC.trunk); g.p(cx - 1, by - i, i % 3 === 0 ? PXC.trunk : "#8a6446"); tx = cx; ty = by - i; }
  var fr = [[-14, 4], [-11, -3], [-5, -7], [3, -8], [10, -4], [14, 3], [-8, 7], [8, 7]];
  fr.forEach(function (f, k) {
    var ex = tx + f[0], ey = ty + f[1] + 4, n = 14;
    for (var j = 0; j <= n; j++) { var t = j / n, px0 = tx + (ex - tx) * t, py0 = ty + (ey - ty) * t - Math.sin(t * Math.PI) * 4 + t * t * 3; g.r(px0, py0, 2, 1, L[k % 2 ? 0 : 1]); if (j % 2 === 0 && j > 2) { g.p(px0, py0 + 1, L[0]); g.p(px0 + (f[0] > 0 ? 1 : -1), py0 + 2, L[0]); } if (j < n - 2) g.p(px0, py0 - 1, L[2]); }
  });
  g.disc(tx, ty + 1, 2, PXC.trunk2); g.p(tx - 2, ty + 3, "#d98a2b"); g.p(tx + 2, ty + 3, "#e6a03a"); g.p(tx + 1, ty + 4, "#d98a2b");
}
function pxBush(g, x, by, w, r) { var L = pxLeaf(); g.dome(x, by, Math.round(w / 2), Math.round(w / 3), L[0]); g.dome(x - 1, by - 1, Math.round(w / 2.6), Math.round(w / 4), L[1]); g.dith(x - Math.round(w / 3), by - Math.round(w / 4), Math.round(w / 2), 2, L[2]); }
function pxPole(g, x, by, h) { g.r(x, by - h, 2, h, "#8b8378"); g.r(x + 1, by - h, 1, h, "#6b645b"); g.r(x - 5, by - h + 3, 12, 1, "#5a534b"); g.p(x - 4, by - h + 2, "#e6e2da"); g.p(x + 5, by - h + 2, "#e6e2da"); g.r(x + 2, by - h + 10, 3, 4, "#6b6d74"); }
function pxStreetLamp(g, x, by, h) { g.r(x, by - h, 2, h, "#4a4d55"); g.r(x, by - h, 8, 1, "#4a4d55"); g.r(x + 6, by - h + 1, 4, 2, "#3a3d44"); g.p(x + 7, by - h + 3, "#fff2b0"); g.p(x + 8, by - h + 3, "#fff2b0"); g.light(function (G) { G.r(x + 6, by - h + 3, 4, 1, "#fff2b0"); G.dith(x + 3, by - h + 4, 10, 3, "#ffe08a"); }); }
function pxBench(g, x, by) { g.r(x, by - 5, 14, 2, "#9a6236"); g.r(x, by - 5, 14, 1, "#bf8550"); g.r(x, by - 9, 14, 2, "#9a6236"); g.r(x + 1, by - 3, 1, 3, "#3a3d44"); g.r(x + 12, by - 3, 1, 3, "#3a3d44"); }
function pxTraffic(g, x, by) { g.r(x, by - 40, 2, 40, "#5d6068"); g.r(x - 2, by - 52, 6, 13, "#2b2d33"); g.disc(x + 1, by - 49, 1, "#ff4a3a"); g.disc(x + 1, by - 45, 1, "#5a4a2a"); g.disc(x + 1, by - 41, 1, "#2a5a3a"); }
function pxFlag(g, x, y, w) {
  var h = Math.round(w / 2), s = Math.round(h / 3);
  g.r(x, y, w, s, "#14121a"); g.r(x, y + s, w, s, "#ffffff"); g.r(x, y + 2 * s, w, h - 2 * s, "#1e8a4a");
  g.poly([[x, y], [x + Math.round(w * 0.45), y + h / 2], [x, y + h]], "#d8262c"); g.p(x + Math.round(w * 0.14), y + Math.round(h / 2), "#ffffff");
}
function pxBunting(g, x1, x2, y, r) { g.wire(x1, y, x2, y, 4, "#3a3438"); var cs = ["#14121a", "#ffffff", "#1e8a4a", "#d8262c"]; for (var x = x1 + 3, i = 0; x < x2 - 2; x += 5, i++) { var t = (x - x1) / (x2 - x1), yy = Math.round(y + 16 * t * (1 - t)); g.poly([[x - 2, yy + 1], [x + 2, yy + 1], [x, yy + 4]], cs[i % 4]); } }
/* the shop front at the bottom of a building */
var PX_GOODS = { knafeh: ["#ff8a1f", "#ffb347", "#e0602a"], falafel: ["#8a5a2b", "#c79a5a", "#3f8a45"], coffee: ["#6b3f22", "#c9a26b", "#e9dcc0"], sweets: ["#ffd23f", "#ff8fb0", "#ffffff", "#e0912a"], juice: ["#ff8a1f", "#ffd23f", "#e0312b", "#7cc160"],
  pharmacy: ["#ffffff", "#7fd0f0", "#3f8a45"], books: ["#7b5cff", "#e0312b", "#ffd23f", "#2b6fd8"], bakery: ["#d99a4a", "#f2d6a0", "#b8743a"], market: ["#e0312b", "#ffd23f", "#3f8a45", "#ff8a1f", "#2b6fd8"], phone: ["#2b2d3a", "#6fc6ff", "#ff3d8b"], clothes: ["#ff3d8b", "#2b6fd8", "#ffd23f", "#ffffff"], shawarma: ["#c0603a", "#f2d6a0", "#3f8a45"] };
function pxShop(g, x, by, w, o, r) {
  var sh = 18, sy = by - sh, sc = o.c || "#c8322f";
  /* sign board */
  var sgY = sy - 9;
  g.r(x + 1, sgY, w - 2, 9, sc); g.r(x + 1, sgY, w - 2, 1, lt(sc, 0.3)); g.r(x + 1, sgY + 8, w - 2, 1, dk(sc, 0.35)); g.r(x + 1, sgY, 1, 9, lt(sc, 0.15)); g.r(x + w - 2, sgY, 1, 9, dk(sc, 0.3));
  if (o.t) g.text(o.t, x + w / 2 + (o.tx || 0), sgY + 4.5, o.ts || 11, o.tc || "#ffffff", { sh: dk(sc, 0.45) });
  if (o.cross) { var cx = x + w - 8; g.r(cx - 1, sgY + 2, 3, 5, "#ffffff"); g.r(cx - 2, sgY + 3, 5, 3, "#ffffff"); g.r(cx - 1, sgY + 3, 3, 3, "#3fb54a"); g.r(cx, sgY + 3, 1, 3, "#ffffff"); g.r(cx - 1, sgY + 4, 3, 1, "#ffffff"); }
  if (o.lit) g.light(function (G) { G.r(x + 1, sgY, w - 2, 9, lt(sc, 0.1)); if (o.t) G.text(o.t, x + w / 2 + (o.tx || 0), sgY + 4.5, o.ts || 11, "#fff6c8", { sh: dk(sc, 0.4) }); });
  /* front */
  if (o.shutter) {
    g.r(x + 2, sy, w - 4, sh, PXC.shut); for (var yy = sy + 1; yy < by; yy += 2) g.r(x + 2, yy, w - 4, 1, PXC.shut2);
    g.r(x + 2, sy, w - 4, 1, "#e3e4e6"); g.r(x + 2, by - 2, w - 4, 2, "#8d9096"); g.r(x + Math.floor(w / 2) - 2, by - 3, 4, 1, "#6c6f75");
    if (o.graffiti) g.text(o.graffiti, x + w / 2, sy + 9, 9, "#4a8ad8", { font: "sans-serif", cut: 150 });
    return;
  }
  g.r(x + 2, sy, w - 4, sh, "#1d232c");
  g.r(x + 2, sy, w - 4, 2, "#2c3440");
  /* shelves with goods */
  var gc = PX_GOODS[o.goods] || PX_GOODS.market, doorW = 8, dx = o.doorLeft ? x + 3 : x + w - 3 - doorW;
  for (var s0 = 0; s0 < 3; s0++) {
    var shy = sy + 4 + s0 * 5; g.r(x + 3, shy + 3, w - 6, 1, "#59606b");
    for (var gx = x + 4; gx < x + w - 4; gx += 2) { if (gx >= dx - 1 && gx <= dx + doorW) continue; if (r() < 0.82) g.r(gx, shy + 1 + (r() < 0.3 ? 1 : 0), 1, 2 - (r() < 0.3 ? 1 : 0), gc[Math.floor(r() * gc.length)]); }
  }
  /* glass door */
  g.r(dx, sy + 1, doorW, sh - 1, "#7a8a96"); g.r(dx + 1, sy + 2, doorW - 2, sh - 2, "#2f3d4a"); g.r(dx + Math.floor(doorW / 2), sy + 2, 1, sh - 2, "#7a8a96"); g.p(dx + 2, sy + 3, "#9fb8c8"); g.p(dx + 2, sy + 4, "#6f8798");
  if (o.fridge) { var fx = o.doorLeft ? x + w - 9 : x + 3; g.r(fx, sy + 3, 6, sh - 3, "#d8262c"); g.r(fx + 1, sy + 4, 4, 9, "#9fd6e8"); g.r(fx + 1, sy + 5, 4, 1, "#ff8a1f"); g.r(fx + 1, sy + 8, 4, 1, "#3f8a45"); g.r(fx + 1, sy + 11, 4, 1, "#ffd23f"); }
  if (o.awn) { var ac = o.awn; for (var ax = x; ax < x + w; ax += 2) { g.r(ax, sy - 1, 2, 4, ((ax - x) >> 1) % 2 ? ac : "#f4efe6"); } g.r(x, sy + 3, w, 1, dk(ac, 0.3)); for (ax = x; ax < x + w; ax += 4) g.p(ax + 1, sy + 4, ((ax - x) >> 2) % 2 ? ac : "#f4efe6"); }
  if (o.crate) { g.r(x - 6, by - 5, 7, 5, "#b07a42"); g.r(x - 6, by - 5, 7, 1, "#d39a5a"); g.r(x - 5, by - 7, 2, 2, gc[0]); g.r(x - 3, by - 7, 2, 2, gc[1 % gc.length]); g.r(x - 1, by - 6, 1, 1, gc[2 % gc.length]); }
  if (o.lit) g.light(function (G) { G.r(x + 3, sy + 2, w - 6, 1, "#fff3c4"); G.dith(x + 3, sy + 3, w - 6, 4, "#e9c070"); });
}
/* a building: stone body, windows, balconies, AC units, roof tanks and dishes, and an optional shop */
function pxBld(g, o, r) {
  var x = o.x, w = o.w, h = o.h, by = o.by || PXG, top = by - h, pal = STONE[o.st || "sand"] || o.pal;
  /* roof clutter behind the parapet */
  var roof = o.roof || {};
  if (roof.solar) pxSolar(g, x + w - 18, top - 8);
  if (roof.tanks) for (var t = 0; t < roof.tanks; t++) pxTank(g, x + 4 + t * 9, top - 9, t % 2 && roof.black ? "#3a3c44" : null);
  if (roof.dish) pxDish(g, x + w - 10 - (roof.solar ? 16 : 0), top - 8);
  if (roof.ant) pxAnt(g, x + Math.floor(w / 2), top, 12);
  if (roof.room) { var rw = Math.min(18, w - 12); g.r(x + w - rw - 4, top - 9, rw, 9, pal[1]); g.r(x + w - rw - 4, top - 9, 1, 9, pal[0]); g.r(x + w - 6, top - 9, 2, 9, pal[3]); g.r(x + w - rw, top - 6, 4, 6, "#6e4c33"); }
  if (roof.plants) { pxPlant(g, x + 6, top, "#c8643a"); pxPlant(g, x + 12, top, "#4a7ad8"); }
  /* body */
  if (o.plain) pxWall(g, x, top, w, h, o.plain, r); else pxStone(g, x, top, w, h, pal, r, { bh: o.bh });
  /* parapet and cornice */
  g.r(x - 1, top - 2, w + 2, 2, pal[0]); g.r(x - 1, top - 2, w + 2, 1, lt(pal[0], 0.2)); g.r(x - 1, top, w + 2, 1, pal[3]);
  /* floors */
  var shopH = o.shop ? 28 : 6, fl = Math.max(1, Math.floor((h - shopH - 4) / 16)), cols = o.cols || Math.max(1, Math.floor((w - 6) / 14)), ww = o.ww || 7, wh = o.wh || 8;
  var gap = (w - cols * ww) / (cols + 1);
  for (var f = 0; f < fl; f++) {
    var wy = top + 5 + f * 16;
    if (o.band) g.r(x, wy + wh + 3, w, 1, pal[2]);
    for (var c = 0; c < cols; c++) {
      var wx = Math.round(x + gap + c * (ww + gap)), lit = o.lit && r() < 0.6;
      pxWin(g, wx, wy, ww, wh, { bars: o.bars ? r() < 0.7 : r() < 0.25, shut: o.shut && r() < 0.5 ? o.shut : null, arch: o.arch, lit: lit, curtain: !lit && r() < 0.25 ? (r() < 0.5 ? "#c94a4a" : "#e6d6b0") : null, frame: o.frame }, r);
      if (o.ac && r() < 0.45) pxAC(g, wx + ww + 2, wy + 2 + Math.floor(r() * 3));
    }
    if (o.bal && f % 2 === 0 && wy + wh + 2 < by - shopH) {
      var bly = wy + wh + 2; g.r(x + 2, bly, w - 4, 1, pal[0]); g.r(x + 2, bly + 1, w - 4, 1, pal[3]);
      for (var bx0 = x + 3; bx0 < x + w - 3; bx0 += 2) g.r(bx0, bly - 4, 1, 4, "#4b4744"); g.r(x + 2, bly - 5, w - 4, 1, "#4b4744");
      if (r() < 0.7) { pxPlant(g, x + 6, bly, "#c8643a"); }
      if (o.vine) pxBougain(g, x + w - 14, bly - 8, 12, 12, r);
      if (r() < 0.4) { /* laundry */ g.hl(x + 4, x + w - 5, bly - 7, "#8a8580"); [0, 4, 8].forEach(function (d, i) { if (x + 8 + d < x + w - 6) g.r(x + 8 + d, bly - 6, 3, 3, ["#ff8fb0", "#7fd0f0", "#ffffff"][i]); }); }
    }
  }
  if (o.vine && !o.bal) pxBougain(g, x - 2, top + 4, 10, h - shopH, r);
  if (o.shop) pxShop(g, x, by, w, o.shop, r);
  else { g.r(x + Math.floor(w / 2) - 4, by - 14, 8, 14, "#6e4c33"); g.r(x + Math.floor(w / 2) - 3, by - 13, 6, 6, "#7f5a3e"); g.p(x + Math.floor(w / 2) + 2, by - 6, "#e7c03a"); g.r(x + Math.floor(w / 2) - 5, by - 15, 10, 1, pal[0]); }
  /* a little cast shadow on the pavement */
  g.dith(x + w, by, 4, 2, "rgba(60,40,30,.35)");
}
/* pavement, kerb and road */
function pxStreet(g, W, o) {
  o = o || {}; var y = PXG;
  g.r(0, y, W, 5, o.pave || PXC.pave); g.r(0, y, W, 1, o.pave3 || PXC.pave3);
  for (var x = 0; x < W; x += 6) g.r(x, y + 1, 1, 4, o.pave2 || PXC.pave2);
  g.r(0, y + 3, W, 1, o.pave2 || PXC.pave2);
  /* kerb */
  for (x = 0; x < W; x += 6) g.r(x, y + 5, 6, 2, Math.floor(x / 6) % 2 ? (o.kerbB || PXC.kerbB) : (o.kerbA || PXC.kerbA));
  g.r(0, y + 7, W, 1, "#3d3f45");
  /* road */
  g.r(0, y + 8, W, PXH - y - 8, o.road || PXC.road);
  var r = rng(W);
  for (var i = 0; i < W * 2; i++) g.p(Math.floor(r() * W), y + 8 + Math.floor(r() * (PXH - y - 8)), r() < 0.5 ? PXC.road2 : PXC.road3);
  for (x = 4; x < W; x += 24) g.r(x, y + 13, 10, 1, "#e8e2d0");
  g.r(0, PXH - 1, W, 1, PXC.road2);
}
/* a hillside packed with little houses, fading into the haze */
function pxHillCity(g, W, base, amp, seed, pal, hz, o) {
  o = o || {}; var r = rng(seed), ph = r() * 6, ph2 = r() * 6;
  var ridge = function (x) { return base - amp * (0.55 * Math.sin(x / W * Math.PI * 2 * (o.f1 || 2) + ph) + 0.35 * Math.sin(x / W * Math.PI * 2 * (o.f2 || 5) + ph2)); };
  g.haze = hz || null;
  /* hill body */
  for (var x = 0; x < W; x++) g.r(x, ridge(x), 1, PXH, o.ground || pal[2]);
  /* houses row by row, top to bottom */
  var L = pxLeaf(), cs = o.houses || [pal[0], pal[1], "#f1e6d2", pal[0], "#e9d2b4", "#f6efe2"];
  var st = o.step || 4;
  for (var y = Math.floor(base - amp) - 6; y < PXH + 4; y += st) {
    for (x = -6 + ((y / st) % 2) * 3; x < W; ) {
      var gy = ridge(x); if (y < gy + 1) { x += 2; continue; }
      if (r() < (o.trees || 0.12)) { g.disc(x + 2, y - 2, 2, L[0]); g.p(x + 1, y - 3, L[1]); g.p(x + 2, y - 3, L[2]); x += 4 + Math.floor(r() * 2); continue; }
      var hw = 4 + Math.floor(r() * (o.big || 5)), hh = 3 + Math.floor(r() * 3), c = cs[Math.floor(r() * cs.length)];
      g.r(x, y - hh, hw, hh + st, c); g.r(x + hw - 1, y - hh, 1, hh + st, dk(c, 0.2)); g.r(x, y - hh, hw - 1, 1, lt(c, 0.25));
      for (var wx = x + 1; wx < x + hw - 2; wx += 2) if (r() < 0.55) g.p(wx, y - hh + 2, dk(c, 0.42));
      if (r() < 0.18) g.p(x + 1, y - hh - 1, "#ffffff");
      if (r() < 0.08) { g.p(x + hw - 3, y - hh - 1, "#3a3c44"); }
      x += hw + (r() < 0.3 ? 1 : 0);
    }
  }
  if (o.minarets) o.minarets.forEach(function (mx) { var my = ridge(mx) - 2; g.r(mx, my - 12, 2, 12, "#f1ebe0"); g.r(mx - 1, my - 9, 4, 1, "#d8cfc0"); g.r(mx, my - 14, 2, 2, "#4f8a5a"); g.p(mx, my - 15, "#e7c03a"); });
  g.haze = null;
}
/* a smooth ridge of hills or mountains */
function pxRidge(g, W, base, amp, seed, c, o) {
  o = o || {}; var r = rng(seed), ph = r() * 6, ph2 = r() * 6, ph3 = r() * 6;
  var hi = o.hi || lt(c, 0.15), sh = o.sh || dk(c, 0.12);
  for (var x = 0; x < W; x++) {
    var y = Math.round(base - amp * (0.55 * Math.sin(x / W * Math.PI * 2 * (o.f1 || 2) + ph) + 0.3 * Math.sin(x / W * Math.PI * 2 * (o.f2 || 6) + ph2) + 0.15 * Math.sin(x / W * Math.PI * 2 * (o.f3 || 13) + ph3)));
    g.r(x, y, 1, PXH - y, c);
    var y2 = Math.round(base - amp * (0.55 * Math.sin((x + 1) / W * Math.PI * 2 * (o.f1 || 2) + ph) + 0.3 * Math.sin((x + 1) / W * Math.PI * 2 * (o.f2 || 6) + ph2) + 0.15 * Math.sin((x + 1) / W * Math.PI * 2 * (o.f3 || 13) + ph3)));
    if (y2 > y) g.r(x, y, 1, 2, hi); else g.r(x, y + 1, 1, 3 + ((x >> 1) % 3), sh);
    if (o.strata) for (var s = y + 6; s < PXH; s += o.strata) if ((x + s) % 9 > 1) g.p(x, s + ((x >> 3) % 2), sh);
    if (o.snowcap && y < base - amp * 0.4) g.r(x, y, 1, 2, "#ffffff");
  }
}
/* fluffy pixel cloud */
function pxCloud(g, x, y, s, c1, c2, c3) {
  c1 = c1 || "#ffffff"; c2 = c2 || "#dcebf6"; c3 = c3 || "#b9d3e8";
  var b = [[0, 0, 7], [8, -4, 9], [18, -2, 8], [26, 1, 6], [-7, 2, 5]];
  b.forEach(function (q) { g.disc(x + q[0] * s, y + q[1] * s + 1, Math.round(q[2] * s), c3); });
  b.forEach(function (q) { g.disc(x + q[0] * s, y + q[1] * s, Math.round(q[2] * s), c2); });
  b.forEach(function (q) { g.disc(x + q[0] * s - 1, y + q[1] * s - 2, Math.round(q[2] * s * 0.8), c1); });
  g.r(x - 12 * s, y + 4 * s, 44 * s, 3, c3);
  g.r(x - 12 * s, y + 3 * s, 44 * s, 2, c2);
}
