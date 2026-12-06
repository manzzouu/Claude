/* PXRASTER: the detailed scene art, turned into fine pixel art.
   Each place layer is still drawn by its vector code (so every shop, sign, tank, tent and palm stays), then:
   1. rendered at 3x and reduced to one art pixel per 1.25 scene units by majority vote (clean edges, no blur);
   2. ink outlines are recoloured as darker shades of whatever they wrap, like hand-made pixel art;
   3. every flat shape gets light at its top edge, shade at its bottom and cast shadows under ledges, signs and awnings;
   4. materials get texture: stone blocks with mortar and cracks, rock strata, asphalt grain, leaf clumps, water glints;
   5. sign text is drawn last with a connected Arabic web font at double resolution, so words stay joined and readable.
   Work runs in small slices between frames and the result is cached as an image per place, layer and season. */
"use strict";
var PXR_U = 1.25, PXR_SS = 3, PXR_T = 2;
var PXR = { url: {}, q: [], qk: {}, run: false, fonts: null };
var PXR_BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
var PXR_FONT = '"Readex Pro","Noto Kufi Arabic","Noto Naskh Arabic",sans-serif';

function pxrKey(id, li, sk) { return id + "-" + li + "-" + sk; }
function pxrNow() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
function pxrYield() { return new Promise(function (r) { setTimeout(r, 0); }); }
function pxrHash(x, y) { var h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function pxrFonts() {
  if (PXR.fonts) return PXR.fonts;
  var p = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load("700 20px \"Readex Pro\"", "عمّان كنافة"), document.fonts.load("700 20px \"Readex Pro\"", "Amman")]) : Promise.resolve();
  return PXR.fonts = Promise.race([p.catch(function () { }), new Promise(function (r) { setTimeout(r, 2500); })]);
}

/* ---------- 1. the vector layer, with its sign text lifted out ---------- */
function pxrVector(id, li, sk) {
  artDefs();
  var P = PL[id], w = P.tw[li], keep = SZ, keepK = SZK, g = "";
  SZ = seasonPal(id, sk); SZK = sk;
  try { g = P.L[li](w); } catch (e) { if (window.console) console.warn("tile", id, li, e); }
  SZ = keep; SZK = keepK;
  var defs = document.querySelector("#artdefs defs"), host = document.createElement("div");
  host.style.cssText = "position:absolute;left:-30000px;top:0;width:10px;height:10px;overflow:hidden;visibility:hidden";
  host.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + WH + '" width="' + w + '" height="' + WH + '"><defs>' + (defs ? defs.innerHTML : "") + '</defs>' + g + '</svg>';
  document.body.appendChild(host);
  var svg = host.firstChild, texts = [];
  Array.prototype.slice.call(svg.querySelectorAll("text")).forEach(function (t) {
    var m = t.getCTM(), op = 1, n = t;
    while (n && n !== svg) { var o = n.getAttribute && n.getAttribute("opacity"); if (o) op *= +o; n = n.parentNode; }
    if (m && op > 0.3) texts.push({ m: [m.a, m.b, m.c, m.d, m.e, m.f], x: parseFloat(t.getAttribute("x")) || 0, y: parseFloat(t.getAttribute("y")) || 0,
      s: parseFloat(t.getAttribute("font-size")) || 10, w: t.getAttribute("font-weight") || "700", f: t.getAttribute("fill") || "#fff",
      k: t.getAttribute("stroke"), sw: parseFloat(t.getAttribute("stroke-width")) || 0, a: t.getAttribute("text-anchor") || "start", t: t.textContent });
    t.parentNode.removeChild(t);
  });
  var str = new XMLSerializer().serializeToString(svg);
  document.body.removeChild(host);
  return { w: w, svg: str, texts: texts };
}

/* ---------- 2. render big, then vote each art pixel down ---------- */
function pxrImage(str) {
  return new Promise(function (ok, bad) {
    var im = new Image();
    im.onload = function () { ok(im); }; im.onerror = bad;
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
  });
}
function pxrCanvas(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }

/* long strips are drawn in slices so a phone never holds one giant canvas */
var PXR_CHUNK = 800;
function pxrSlice(str, w, x0, cw) {
  return str.replace(/<svg([^>]*?)viewBox="[^"]*"([^>]*?)width="[^"]*"([^>]*?)height="[^"]*"/, function (m, a, b2, c) {
    return '<svg' + a + 'viewBox="' + x0 + ' 0 ' + cw + ' ' + WH + '"' + b2 + 'width="' + cw + '"' + c + 'height="' + WH + '"';
  });
}
/* one art pixel = the colour most of its 3x3 big pixels agree on (rows y0..y1 of one slice) */
function pxrVote(src, SW, CW, S, px, W, AX, y0, y1) {
  var vals = new Uint32Array(S * S);
  for (var y = y0; y < y1; y++) {
    for (var x = 0; x < CW; x++) {
      var n = 0, base = y * S * SW + x * S;
      for (var j = 0; j < S; j++) for (var i = 0; i < S; i++) { var c = src[base + j * SW + i]; if ((c >>> 24) >= 140) vals[n++] = c; }
      if (n * 2 < S * S) { px[y * W + AX + x] = 0; continue; }
      var best = vals[0], bc = 0;
      for (var a = 0; a < n; a++) { var cnt = 0, va = vals[a]; for (var b = 0; b < n; b++) if (vals[b] === va) cnt++; if (cnt > bc) { bc = cnt; best = va; } }
      px[y * W + AX + x] = (best | 0xff000000) >>> 0;
    }
  }
}
async function pxrBuild(id, li, sk) {
  var v = pxrVector(id, li, sk), W = Math.round(v.w / PXR_U), H = Math.round(WH / PXR_U), S = PXR_SS, SH = H * S;
  var wk = await pxrWorkerReady(), jid = 0, px = null, t0 = pxrNow();
  if (wk) { jid = ++PXR_WN; wk.postMessage({ t: "new", id: jid, W: W, H: H }); } else px = new Uint32Array(W * H);
  for (var x0 = 0; x0 < v.w; x0 += PXR_CHUNK) {
    var cw = Math.min(PXR_CHUNK, v.w - x0), CW = Math.round(cw / PXR_U), AX = Math.round(x0 / PXR_U), SW = CW * S;
    var im = await pxrImage(v.w <= PXR_CHUNK ? v.svg : pxrSlice(v.svg, v.w, x0, cw));
    await pxrYield();
    var big = pxrCanvas(SW, SH), bx = big.getContext("2d", { willReadFrequently: true });
    bx.drawImage(im, 0, 0, SW, SH);
    await pxrYield();
    var data = bx.getImageData(0, 0, SW, SH).data; big.width = big.height = 1;
    if (wk) { wk.postMessage({ t: "vote", id: jid, buf: data.buffer, SW: SW, CW: CW, S: S, AX: AX }, [data.buffer]); continue; }
    var src = new Uint32Array(data.buffer);
    for (var y = 0; y < H; y += 8) { pxrVote(src, SW, CW, S, px, W, AX, y, Math.min(H, y + 8)); if (pxrNow() - t0 > 12) { await pxrYield(); t0 = pxrNow(); } }
    src = data = null;
  }
  if (wk) { px = await new Promise(function (ok) { PXR_WJ[jid] = ok; wk.postMessage({ t: "style", id: jid, pid: id, li: li }); }); if (!px) throw new Error("worker"); }
  else await pxrStyle(px, W, H, id, li);
  var c1 = pxrCanvas(W, H), x1 = c1.getContext("2d");
  var idata = x1.createImageData(W, H); idata.data.set(new Uint8ClampedArray(px.buffer)); x1.putImageData(idata, 0, 0);
  var c2 = pxrCanvas(W * PXR_T, H * PXR_T), x2 = c2.getContext("2d");
  x2.imageSmoothingEnabled = false; x2.drawImage(c1, 0, 0, W * PXR_T, H * PXR_T);
  if (v.texts.length) { await pxrFonts(); await pxrYield(); pxrTexts(x2, v.texts, W * PXR_T, H * PXR_T, (W * PXR_T) / v.w); }
  return await new Promise(function (ok) {
    if (c2.toBlob) c2.toBlob(function (b) { ok(b || c2.toDataURL()); }, "image/png");
    else ok(c2.toDataURL());
  });
}

/* ---------- the pixel maths runs in a worker, so the page never stalls while a place is drawn ---------- */
var PXR_W = null, PXR_WP = null, PXR_WJ = {}, PXR_WN = 0;
function pxrWorkerReady() {
  if (PXR_WP) return PXR_WP;
  return PXR_WP = new Promise(function (ok) {
    var w, done = function (v) { if (done.d) return; done.d = 1; PXR_W = v; ok(v); };
    try {
      var code = [pxrHash, pxrIsInk, pxrHSL, pxrMul, pxrStyle, pxrVote].map(String).join("\n") +
        "\nfunction pxrNow(){return 0}function pxrYield(){return Promise.resolve()}var J={};" +
        "onmessage=function(e){var m=e.data,j=J[m.id];try{" +
        "if(m.t==='ping'){postMessage({t:'pong'});return}" +
        "if(m.t==='new'){J[m.id]={px:new Uint32Array(m.W*m.H),W:m.W,H:m.H};return}" +
        "if(m.t==='vote'){pxrVote(new Uint32Array(m.buf),m.SW,m.CW,m.S,j.px,j.W,m.AX,0,j.H);return}" +
        "if(m.t==='style'){pxrStyle(j.px,j.W,j.H,m.pid,m.li).then(function(){delete J[m.id];postMessage({id:m.id,buf:j.px.buffer},[j.px.buffer])})}" +
        "}catch(err){delete J[m.id];postMessage({id:m.id,err:1})}};";
      w = new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
      w.onmessage = function (e) {
        if (e.data.t === "pong") return done(w);
        var r = PXR_WJ[e.data.id]; delete PXR_WJ[e.data.id]; if (r) r(e.data.buf ? new Uint32Array(e.data.buf) : null);
      };
      w.onerror = function () { done(false); Object.keys(PXR_WJ).forEach(function (k) { var r = PXR_WJ[k]; delete PXR_WJ[k]; r(null); }); PXR_WP = Promise.resolve(false); };
      w.postMessage({ t: "ping" });
      setTimeout(function () { done(false); }, 1500);
    } catch (e) { done(false); }
  });
}

/* ---------- finished tiles are kept on the device, so a place is only ever drawn once ---------- */
var PXR_VER = "15";   /* raise this whenever any place art changes, so saved tiles are drawn again */
var PXR_DB = null;
/* the tiles shipped as files (js/tilemap.js) are used first; drawing on the device is only the fallback */
var PXR_OK = window.PXR_FILES && PXR_FILES.v === "15" && !/[?&]nofiles/.test(location.search);
function pxrFile(key) { return PXR_OK && PXR_FILES.m[key] && !PXR_FILES.bad ? PXR_FILES.m[key] : null; }
function pxrDataURL(b) { return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.onerror = no; f.readAsDataURL(b); }); }
function pxrDB() {
  if (PXR_DB) return PXR_DB;
  return PXR_DB = new Promise(function (ok) {
    try {
      var r = indexedDB.open("nashmi-tiles", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("t"); };
      r.onsuccess = function () {
        var db = r.result;
        try {
          var st = db.transaction("t", "readwrite").objectStore("t"), g = st.get("ver");
          g.onsuccess = function () { if (g.result !== PXR_VER) { st.clear(); st.put(PXR_VER, "ver"); } ok(db); };
          g.onerror = function () { ok(null); };
        } catch (e) { ok(null); }
      };
      r.onerror = r.onblocked = function () { ok(null); };
      setTimeout(function () { ok(null); }, 2000);
    } catch (e) { ok(null); }
  });
}
function pxrGet(k) {
  return pxrDB().then(function (db) {
    if (!db) return null;
    return new Promise(function (ok) { try { var q = db.transaction("t").objectStore("t").get(k); q.onsuccess = function () { ok(q.result || null); }; q.onerror = function () { ok(null); }; } catch (e) { ok(null); } });
  });
}
function pxrPut(k, b) { pxrDB().then(function (db) { if (db) try { db.transaction("t", "readwrite").objectStore("t").put(b, k); } catch (e) { } }); }

/* ---------- 3 and 4. outlines, light, shadow and texture ---------- */
var PXR_INK = [38, 40, 68];
function pxrIsInk(c) { var r = c & 255, g = c >>> 8 & 255, b = c >>> 16 & 255; return (c >>> 24) > 0 && Math.abs(r - 38) < 14 && Math.abs(g - 40) < 14 && Math.abs(b - 68) < 16; }
function pxrHSL(c) {
  var r = (c & 255) / 255, g = (c >>> 8 & 255) / 255, b = (c >>> 16 & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
  if (d > 0.0001) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l];
}
function pxrMul(c, f, cool) {
  var r = c & 255, g = c >>> 8 & 255, b = c >>> 16 & 255;
  if (f < 1 && cool) { r = r * f; g = g * f; b = b * f + (1 - f) * 40; }
  else if (f < 1) { r *= f; g *= f; b *= f; }
  else { r = r + (255 - r) * (f - 1); g = g + (255 - g) * (f - 1); b = b + (255 - b) * (f - 1); }
  return ((255 << 24) | (Math.max(0, Math.min(255, b | 0)) << 16) | (Math.max(0, Math.min(255, g | 0)) << 8) | Math.max(0, Math.min(255, r | 0))) >>> 0;
}
async function pxrStyle(px, W, H, id, li) {
  var N = W * H, edge = new Uint8Array(N), out = new Uint32Array(px), t0 = pxrNow(), x, y, p, q, i;
  /* outlines take a dark shade of their neighbour */
  for (y = 0; y < H; y++) {
    for (x = 0; x < W; x++) {
      p = y * W + x; var c = px[p]; if (!pxrIsInk(c)) continue;
      var border = false;
      for (i = 0; i < 8 && !border; i++) { var dx = [-1, 1, 0, 0, -1, 1, -1, 1][i], dy = [0, 0, -1, 1, -1, -1, 1, 1][i], nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; if (!pxrIsInk(px[ny * W + nx])) border = true; }
      edge[p] = 1;
      if (!border) { out[p] = 0xff3a2c34 >>> 0; continue; }
      var bestC = 0, bestN = 0, cand = [], cn = [];
      for (var oy = -2; oy <= 2; oy++) for (var ox = -2; ox <= 2; ox++) {
        var X = x + ox, Y = y + oy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
        var v = px[Y * W + X]; if (!(v >>> 24) || pxrIsInk(v)) continue;
        var k = cand.indexOf(v); if (k < 0) { cand.push(v); cn.push(1); } else cn[k]++;
      }
      for (i = 0; i < cand.length; i++) if (cn[i] > bestN) { bestN = cn[i]; bestC = cand[i]; }
      out[p] = bestN ? pxrMul(bestC, 0.52, 1) : (0xff3a2c34 >>> 0);
    }
    if (pxrNow() - t0 > 12) { await pxrYield(); t0 = pxrNow(); }
  }
  /* regions: 4-connected runs of one colour (outline pixels excluded) */
  var lab = new Int32Array(N), par = [0], nl = 0;
  function find(a) { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; }
  for (y = 0; y < H; y++) {
    for (x = 0; x < W; x++) {
      p = y * W + x; if (edge[p] || !(out[p] >>> 24)) continue;
      var c0 = out[p], L = 0;
      if (x > 0 && lab[p - 1] && out[p - 1] === c0) L = lab[p - 1];
      if (y > 0 && lab[p - W] && out[p - W] === c0) { var U = lab[p - W]; if (!L) L = U; else if (U !== L) { var ra = find(L), rb = find(U); if (ra !== rb) par[Math.max(ra, rb)] = Math.min(ra, rb); } }
      if (!L) { L = ++nl; par[L] = L; }
      lab[p] = L;
    }
  }
  var area = new Int32Array(nl + 1), minY = new Int32Array(nl + 1).fill(1e9), maxY = new Int32Array(nl + 1), minX = new Int32Array(nl + 1).fill(1e9), maxX = new Int32Array(nl + 1);
  for (p = 0; p < N; p++) if (lab[p]) { var r0 = lab[p] = find(lab[p]); y = (p / W) | 0; x = p - y * W; area[r0]++; if (y < minY[r0]) minY[r0] = y; if (y > maxY[r0]) maxY[r0] = y; if (x < minX[r0]) minX[r0] = x; if (x > maxX[r0]) maxX[r0] = x; }
  await pxrYield(); t0 = pxrNow();
  /* distance to the region's top and bottom in each column */
  var dt = new Int16Array(N), db = new Int16Array(N);
  for (y = 1; y < H; y++) for (x = 0; x < W; x++) { p = y * W + x; if (lab[p] && lab[p - W] === lab[p]) dt[p] = dt[p - W] + 1; }
  for (y = H - 2; y >= 0; y--) for (x = 0; x < W; x++) { p = y * W + x; if (lab[p] && lab[p + W] === lab[p]) db[p] = db[p + W] + 1; }
  /* material of each region */
  var mat = new Uint8Array(nl + 1), seen = new Uint8Array(nl + 1);
  for (p = 0; p < N; p++) {
    var R1 = lab[p]; if (!R1 || seen[R1]) continue; seen[R1] = 1;
    var hsl = pxrHSL(out[p]), h = hsl[0], s = hsl[1], l = hsl[2], ar = area[R1], rw = maxX[R1] - minX[R1] + 1, rh = maxY[R1] - minY[R1] + 1, ground = maxY[R1] >= H - 3 && rw > W * 0.35, fill = ar / (rw * rh);
    var m = 0;
    if (h >= 175 && h <= 215 && s > 0.3 && l > 0.35 && ar > 600 && rw > 60) m = 6;                                   /* water */
    else if (h >= 62 && h <= 165 && s > 0.18 && ar > 24 && fill < 0.8) m = 5;                                           /* leaves, grass */
    else if (ground && s < 0.16 && l < 0.55) m = 4;                                                        /* asphalt */
    else if (ground) m = 3;                                                                                /* sand, paving */
    else if (ar > 260 && rh > 26 && h < 34 && s > 0.38 && l < 0.74 && l > 0.28) m = 2;                     /* rock */
    else if (ar > 160 && rh >= 10 && rw >= 8 && ((h >= 14 && h <= 58 && s > 0.08 && l > 0.5 && l < 0.94) || (s < 0.13 && l > 0.74 && l < 0.97) || ((h < 16 || h > 340) && s > 0.15 && l > 0.55 && l < 0.88))) m = 1; /* stone walls */
    else if (ar > 120 && li === 0) m = 7;                                                                  /* distant hills */
    mat[R1] = m;
  }
  await pxrYield(); t0 = pxrNow();
  var seedP = id.length * 131 + li * 17;
  for (y = 0; y < H; y++) {
    for (x = 0; x < W; x++) {
      p = y * W + x; var R2 = lab[p]; if (!R2) continue;
      var f = 1, T = dt[p], B = db[p], hh = T + B + 1, a2 = area[R2], mm = mat[R2], cool = false;
      /* light from above: a bright top lip, a shaded foot, a soft fall-off in tall shapes */
      if (a2 > 30 && hh > 3) { if (T === 0) f *= 1.13; else if (B === 0) { f *= 0.86; cool = true; } else if (B === 1 && hh > 10) { f *= 0.93; cool = true; } }
      if (hh > 18 && mm !== 3 && mm !== 4) f *= 1.04 - 0.1 * (T / hh);
      /* cast shadows: a ledge, sign or awning sitting on this shape darkens the pixels just under it */
      if (T < 4 && a2 > 120 && mm !== 4) {
        q = p - (T + 1) * W;
        if (q >= 0 && edge[q]) {
          var q2 = q - W; if (q2 >= 0 && edge[q2]) q2 -= W;
          if (q2 >= 0 && (out[q2] >>> 24) && lab[q2] !== R2) { f *= [0.7, 0.76, 0.84, 0.92][T]; cool = true; }
        }
      }
      var hx = pxrHash(x + seedP, y), XX, YY, row, col;
      if (mm === 1) {                                     /* stone blocks with mortar, grain and the odd crack */
        YY = y - minY[R2]; row = (YY / 5) | 0; XX = x - minX[R2] + (row & 1) * 5 + ((pxrHash(row, R2) * 3) | 0); col = (XX / 10) | 0;
        if (YY % 5 === 4) f *= 0.87; else if (XX % 10 === 0) f *= 0.9;
        else {
          var bh2 = pxrHash(col + R2 * 7, row + seedP); f *= 0.93 + 0.11 * bh2; if (YY % 5 === 0) f *= 1.04;
          if (bh2 < 0.07 && (XX % 10) === (YY % 5) + 3) f *= 0.8;
          if (hx < 0.05) f *= 0.93; else if (hx > 0.975) f *= 1.05;
        }
      } else if (mm === 2) {                              /* rock: strata, vertical runnels, grit */
        f *= 1 + 0.045 * Math.sin(y * 0.8 + 2.4 * Math.sin(x * 0.045 + R2));
        if (pxrHash(x >> 1, (y >> 3) + seedP) < 0.12) f *= 0.91;
        if (hx < 0.07) f *= 0.92; else if (hx > 0.97) f *= 1.06;
      } else if (mm === 3) {                              /* ground: grain and a few pebbles */
        if (hx < 0.06) f *= 0.92; else if (hx > 0.988) f *= 0.78; else if (hx > 0.96) f *= 1.06;
      } else if (mm === 4) {                              /* asphalt grain and patches */
        f *= 0.95 + 0.09 * hx; if (pxrHash(x >> 3, (y >> 2) + 9) < 0.06) f *= 0.92;
      } else if (mm === 5) {                              /* leaf clumps */
        var cl2 = pxrHash((x + (y & 2)) >> 1, y >> 1); if (cl2 < 0.28) { f *= 0.84; cool = true; } else if (cl2 > 0.82) f *= 1.1;
      } else if (mm === 6) {                              /* glints on water */
        if (pxrHash(x >> 2, y) < 0.07) f *= 1.16; else if (hx < 0.05) f *= 0.94;
      } else if (mm === 7) {
        if (hx < 0.05) f *= 0.95; else if (hx > 0.97) f *= 1.04;
      }
      if (f !== 1) out[p] = pxrMul(out[p], f, cool);
    }
    if (pxrNow() - t0 > 12) { await pxrYield(); t0 = pxrNow(); }
  }
  px.set(out);
}

/* ---------- 5. sign text, joined and crisp ---------- */
function pxrTexts(ctx, texts, CW, CH, sc) {
  /* each word is drawn on its own small canvas sized to its box, hard-edged there, then stamped onto the strip:
     reading and writing pixels on a canvas as wide as the whole street was the slowest step of a tile */
  var tc = pxrCanvas(8, 8), t = tc.getContext("2d", { willReadFrequently: true });
  texts.forEach(function (o) {
    var m = o.m, r = o.s * 1.4 + (o.sw || 0) * 2, wd = o.t.length * o.s * 0.9 + r;
    var lx = o.a === "middle" ? o.x - wd / 2 : o.a === "end" ? o.x - wd : o.x, pts = [[lx - r, o.y - r * 1.4], [lx + wd + r, o.y - r * 1.4], [lx - r, o.y + r], [lx + wd + r, o.y + r]];
    var xs = pts.map(function (q) { return (m[0] * q[0] + m[2] * q[1] + m[4]) * sc; }), ys = pts.map(function (q) { return (m[1] * q[0] + m[3] * q[1] + m[5]) * sc; });
    var x0 = Math.max(0, Math.floor(Math.min.apply(null, xs))), y0 = Math.max(0, Math.floor(Math.min.apply(null, ys))), x1 = Math.min(CW, Math.ceil(Math.max.apply(null, xs))), y1 = Math.min(CH, Math.ceil(Math.max.apply(null, ys)));
    var w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return;
    tc.width = w; tc.height = h;
    t.setTransform(m[0] * sc, m[1] * sc, m[2] * sc, m[3] * sc, m[4] * sc - x0, m[5] * sc - y0);
    t.font = (o.w || 700) + " " + o.s + "px " + PXR_FONT;
    t.textAlign = o.a === "middle" ? "center" : o.a === "end" ? "right" : "left"; t.textBaseline = "alphabetic";
    if (o.k && o.k !== "none" && o.sw) { t.lineJoin = "round"; t.lineWidth = o.sw * 1.6; t.strokeStyle = o.k === K ? "#2a2238" : o.k; t.strokeText(o.t, o.x, o.y); }
    t.fillStyle = o.f; t.fillText(o.t, o.x, o.y);
    var d = t.getImageData(0, 0, w, h), a = d.data;
    for (var i = 3; i < a.length; i += 4) a[i] = a[i] >= 96 ? 255 : 0;
    t.putImageData(d, 0, 0);
    ctx.drawImage(tc, x0, y0);
  });
}

/* ---------- queue: one tile at a time, in the background ---------- */
function pxrWant(key, id, li, sk, front) {
  if (PXR.url[key] || PXR.qk[key]) { if (front && PXR.qk[key] === 1) { PXR.q = PXR.q.filter(function (j) { return j[0] !== key; }); PXR.q.unshift([key, id, li, sk]); } return; }
  PXR.qk[key] = 1; if (front) PXR.q.unshift([key, id, li, sk]); else PXR.q.push([key, id, li, sk]);
  if (!PXR.run) pxrPump();
}
async function pxrPump() {
  PXR.run = true;
  while (PXR.q.length) {
    var j = PXR.q.shift(), key = j[0], ck = key + "-" + PL[j[1]].tw[j[2]], r = null; PXR.qk[key] = 2;
    try {
      r = await pxrGet(ck);
      if (typeof r !== "string") {   /* only text is kept: some phones hand back saved Blobs that no longer display */
        r = await pxrBuild(j[1], j[2], j[3]);
        if (typeof r !== "string") r = await pxrDataURL(r);
        pxrPut(ck, r);
      }
      PXR.url[key] = r;
    } catch (e) { if (window.console) console.warn("pixel tile", key, e); PXR.url[key] = PXR_BLANK; }
    delete PXR.qk[key];
    pxrShow(key);
    await pxrYield();
  }
  PXR.run = false;
}
function pxrShow(key) {
  var u = PXR.url[key];
  Array.prototype.forEach.call(document.querySelectorAll('img[data-pxk="' + key + '"]'), function (im) { im.src = u; im.classList.add("in"); });
  var bg = document.getElementById("wbg");
  if (bg && bg.getAttribute("data-pk") === key) bg.style.backgroundImage = "url(" + u + ")";
}

/* ---------- hooks into the scene builder ---------- */
tileSVG = function (id, li, sk, k) {
  var key = pxrKey(id, li, sk), f = !PXR.url[key] && pxrFile(key), w = Math.round(PL[id].tw[li] * k), h = Math.round(WH * k);
  if (f) return '<img class="pxt in" data-pxk="' + key + '" src="' + f + '" width="' + w + '" height="' + h + '" alt="" draggable="false" decoding="async"' + (k < 0.45 ? ' loading="lazy"' : "") + '>';
  var u = PXR.url[key], lazy = !u && k < 0.45;   /* small previews wait until they scroll near the screen */
  if (!u) { if (lazy) pxrLazySoon(); else pxrWant(key, id, li, sk, true); }
  return '<img class="pxt' + (u ? " in" : lazy ? " lazy" : "") + '" data-pxk="' + key + '" src="' + (u || PXR_BLANK) + '" width="' + w + '" height="' + h + '" alt="" draggable="false" decoding="async">';
};
applyPlace = function () {
  var id = plCur(), sk = seasonFor(id), key = pxrKey(id, 0, sk);
  document.body.setAttribute("data-place", id);
  var bg = $("#wbg");
  if (!bg) { bg = document.createElement("div"); bg.id = "wbg"; bg.setAttribute("aria-hidden", "true"); document.body.insertBefore(bg, document.body.firstChild); }
  if (bg.getAttribute("data-pk") !== key) {
    bg.setAttribute("data-pk", key); bg.innerHTML = "";
    var f = pxrFile(key) || PXR.url[key];
    if (f) bg.style.backgroundImage = "url(" + f + ")"; else { bg.style.backgroundImage = "none"; pxrWant(key, id, 0, sk); }
  }
};
var PXR_IO = null, PXR_LZ = 0;
function pxrLazySoon() { if (!PXR_LZ) PXR_LZ = setTimeout(pxrLazyScan, 0); }
function pxrLazyScan() {
  PXR_LZ = 0;
  var want = function (im) { var k = im.getAttribute("data-pxk"), p = k.split("-"); im.classList.remove("lazy"); if (!PXR.url[k]) pxrWant(k, p[0], +p[1], p.slice(2).join("-")); else pxrShow(k); };
  if (!PXR_IO && window.IntersectionObserver) PXR_IO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { PXR_IO.unobserve(e.target); want(e.target); } }); }, { rootMargin: "300px 0px" });
  Array.prototype.forEach.call(document.querySelectorAll("img.pxt.lazy"), function (im) { if (PXR_IO) PXR_IO.observe(im); else want(im); });
}
/* warm the next place quietly once the app is idle */
function pxrWarm(id) {
  if (!id || !PL[id]) return; var sk = seasonFor(id);
  for (var li = 0; li < 3; li++) { var key = pxrKey(id, li, sk), f = pxrFile(key); if (f) { var im = new Image(); im.decoding = "async"; im.src = f; } else pxrWant(key, id, li, sk); }
}
/* a shipped tile that fails to load (offline copy, old cache) is drawn on the device instead */
document.addEventListener("error", function (e) {
  var im = e.target; if (!im || im.tagName !== "IMG" || !im.classList.contains("pxt")) return;
  var k = im.getAttribute("data-pxk"), src = im.getAttribute("src") || ""; if (!k || src.indexOf("tiles/") !== 0) return;
  PXR_FILES.bad = true; var p = k.split("-"); im.classList.remove("in"); im.src = PXR_BLANK; pxrWant(k, p[0], +p[1], p.slice(2).join("-"), true);
}, true);
window.addEventListener("load", function () { setTimeout(function () { try { pxrWarm(plCur()); } catch (e) { } }, 30); });
