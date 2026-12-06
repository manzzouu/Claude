/* PXSPRITE: pixel sprites. The avatar, the guide and every townsperson are 30x41-pixel chibi sprites with
   eight poses (idle, walk, run, wave, cheer, jump, sad, think). Pets are 28x23, cars sit on the street.
   Each sprite sheet is drawn once per look, then shown as an SVG <image> stepped frame by frame in CSS. */
"use strict";

var FW = 30, FH = 41, AVS_POSES = ["idle", "walk", "run", "wave", "cheer", "jump", "sad", "think"], AVS_N = [2, 4, 4, 2, 2, 1, 1, 1];
var PXINK = "#2a1c22";

/* where the limbs go for each pose and frame: bob, legs [front foot x,y][back foot x,y], hands [front][back], lift */
function avsPose(pose, f) {
  var P = { bob: 0, dy: 0, lean: 0, fl: [17, 40], bl: [12, 40], fh: [21, 28], bh: [9, 28], eyes: null, mouth: null, headDy: 0 };
  if (pose === "idle") { P.bob = f; }
  else if (pose === "walk") { var W4 = [[[20, 40], [10, 40], [18, 28], [12, 28], 0], [[17, 39], [13, 40], [20, 28], [10, 28], 1], [[11, 40], [19, 40], [22, 27], [8, 27], 0], [[15, 40], [15, 39], [20, 28], [10, 28], 1]][f]; P.fl = W4[0]; P.bl = W4[1]; P.fh = W4[2]; P.bh = W4[3]; P.bob = W4[4]; }
  else if (pose === "run") { var R4 = [[[22, 38], [8, 39], [16, 26], [13, 25], 0], [[19, 36], [13, 40], [20, 25], [8, 27], 1], [[9, 39], [21, 37], [24, 24], [6, 27], 0], [[13, 40], [18, 36], [20, 25], [9, 26], 1]][f]; P.fl = R4[0]; P.bl = R4[1]; P.fh = R4[2]; P.bh = R4[3]; P.bob = R4[4]; P.lean = 1; P.mouth = "open"; }
  else if (pose === "wave") { P.fh = f ? [25, 11] : [23, 10]; P.mouth = "grin"; }
  else if (pose === "cheer") { P.fh = [24, 10]; P.bh = [6, 10]; P.dy = f ? -2 : 0; P.mouth = "open"; P.eyes = "happy"; if (f) { P.fl = [17, 39]; P.bl = [12, 39]; } }
  else if (pose === "jump") { P.dy = -2; P.fl = [19, 37]; P.bl = [11, 38]; P.fh = [24, 13]; P.bh = [6, 14]; P.mouth = "open"; }
  else if (pose === "sad") { P.bob = 1; P.headDy = 1; P.fh = [20, 29]; P.bh = [10, 29]; P.mouth = "sad"; P.eyes = "sad"; }
  else if (pose === "think") { P.fh = [18, 18]; P.mouth = "flat"; P.eyes = "up"; }
  return P;
}
function avsLeg(g, hx, hy, fx, fy, c, cs, w) {
  w = w || 3;
  for (var y = hy; y <= fy - 2; y++) { var t = (y - hy) / Math.max(1, fy - 2 - hy), x = Math.round(hx + (fx - hx) * t) - 1; g.r(x, y, w, 1, c); g.p(x + w - 1, y, cs); }
}
function avsShoe(g, fx, fy, A) {
  var s = A.shoes, c = A.shoesC || "#f4f1ea";
  if (s === "sandals") { g.r(fx - 1, fy - 2, 4, 1, SKIN6[A.skin] || SKIN6[1]); g.r(fx - 1, fy - 1, 5, 1, "#8a5a3b"); g.p(fx, fy - 2, "#8a5a3b"); return; }
  if (s === "boots") { g.r(fx - 1, fy - 4, 4, 3, "#c9a26b"); g.r(fx - 1, fy - 2, 5, 1, "#b08a55"); g.r(fx - 1, fy - 1, 5, 1, "#5a3e28"); return; }
  if (s === "plain") { g.r(fx - 1, fy - 2, 4, 1, c); g.r(fx - 1, fy - 1, 5, 1, dk(c, 0.3)); return; }
  g.r(fx - 1, fy - 2, 4, 1, c); g.p(fx + 1, fy - 2, dk(c, 0.35)); g.r(fx - 1, fy - 1, 5, 1, "#ffffff"); g.p(fx + 3, fy - 1, "#d6d3cc");
}
function avsArm(g, sx, sy, hx, hy, sleeve, sleeveS, skin, shortS) {
  var n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy)), mid = shortS ? 0.4 : 1;
  for (var i = 0; i <= n; i++) { var t = i / Math.max(1, n), x = Math.round(sx + (hx - sx) * t), y = Math.round(sy + (hy - sy) * t), c = t <= mid ? sleeve : skin; g.r(x, y, 2, 2, c); g.p(x + 1, y + 1, t <= mid ? sleeveS : dk(skin, 0.15)); }
  g.r(hx, hy, 2, 2, skin); g.p(hx, hy, lt(skin, 0.2));
}
var AVS_LONG = { thobe: 38, abaya: 38, farwa: 34, robe: 34 };
var AVS_FIX = { thobe: "#f6f4ef", robe: "#f6f4ef", abaya: "#2b2d3a", jersey: "#e0312b", farwa: "#8a5a3b", wetsuit: "#23262f", armor: "#d9a441", space: "#2b2d6e", explorer: "#c9a26b" };
function avsDraw(g, A, pose, f) {
  var P = avsPose(pose, f), sk = SKIN6[A.skin] || SKIN6[1], skS = dk(sk, 0.14), skD = dk(sk, 0.3), skH = lt(sk, 0.35);
  var top = A.top, tc = A.topC || "#19a35a"; if (AVS_FIX[top] && (top === "jersey" || top === "farwa" || top === "wetsuit" || top === "armor" || top === "space" || top === "explorer" || tc === AV0.topC)) tc = AVS_FIX[top];
  if (top === "abaya" && tc === AV0.topC) tc = "#2b2d3a";
  var tS = dk(tc, 0.2), tH = lt(tc, 0.25), bc = A.bottomC || "#2b4fa8", bS = dk(bc, 0.22), hr = A.hairC || "#1f1622", hS = dk(hr, 0.3), hH = lt(hr, 0.3);
  if (top === "wetsuit") { bc = "#23262f"; bS = "#15171d"; }
  var dy = P.dy, ub = dy + P.bob, hd = A.head || "none", long = AVS_LONG[top], cover = { hatta: 1, shemagh: 1, hijab: 1, bedouin: 1 }[hd];
  var shortS = { tshirt: 1, jersey: 1, armor: 1, explorer: 0, plain: 0 }[top], skirt = A.bottom === "skirt";
  /* hair behind */
  if (!cover && (A.hair === "long" || A.hair === "ponytail")) {
    if (A.hair === "long") { g.r(6, 8 + ub, 4, 17, hr); g.r(21, 8 + ub, 4, 15, hS); g.dith(6, 20 + ub, 4, 5, hS); }
    else { g.r(4, 7 + ub, 4, 3, hr); g.r(3, 9 + ub, 3, 9, hr); g.r(3, 16 + ub, 2, 2, hS); }
  }
  if (cover && hd !== "hijab") { g.r(6, 12 + ub, 4, 14, A.head === "hatta" ? "#efe6e6" : "#e9e6de"); }
  /* backpack behind */
  if (A.acc === "backpack") { var bp = A.bagC || "#e0312b"; g.r(6, 21 + ub, 5, 9, bp); g.r(6, 21 + ub, 5, 1, lt(bp, 0.3)); g.r(6, 26 + ub, 5, 1, dk(bp, 0.3)); }
  /* back arm */
  var sleeve = top === "wetsuit" ? "#23262f" : tc;
  avsArm(g, 10, 21 + ub, P.bh[0], P.bh[1] + ub, dk(sleeve, 0.12), dk(sleeve, 0.3), skS, shortS);
  /* back leg then front leg */
  var legC = long || skirt ? sk : bc, legS = long || skirt ? skS : bS;
  var shorts = A.bottom === "shorts" && !long;
  var drawLeg = function (foot, hipx, back) {
    var fx = foot[0], fy = foot[1] + dy;
    if (shorts) { avsLeg(g, hipx, 29 + ub, fx, fy, back ? skS : sk, back ? skD : skS); g.r(hipx - 2, 29 + ub, 4, 3, back ? bS : bc); }
    else if (A.bottom === "sirwal" && !long) { avsLeg(g, hipx, 29 + ub, fx, fy, back ? bS : bc, dk(bc, 0.35), 4); g.r(fx - 1, fy - 3, 3, 1, back ? bS : bc); }
    else avsLeg(g, hipx, 29 + ub, fx, fy, back ? dk(legC, 0.12) : legC, back ? dk(legS, 0.15) : legS);
    avsShoe(g, fx, fy, A);
  };
  drawLeg(P.bl, 12, 1); drawLeg(P.fl, 17, 0);
  /* torso */
  var ty = 20 + ub;
  if (long) {
    var ly = long + dy;
    for (var y = ty; y <= ly - 2; y++) { var sp = Math.floor((y - ty) / 5), x1 = 10 - sp, x2 = 20 + sp; g.r(x1, y, x2 - x1 + 1, 1, tc); g.p(x1, y, tH); g.r(x2 - 1, y, 2, 1, tS); }
    if (top === "thobe") { g.vl(15, ty + 1, ty + 7, "#d8d4ca"); g.p(15, ty + 3, "#c6c1b5"); }
    if (top === "abaya") { g.vl(15, ty + 1, ly - 3, "#454860"); g.r(10, ty, 11, 1, "#7b5cff"); }
    if (top === "farwa") { g.r(14, ty, 3, ly - ty - 1, "#f1e2c2"); g.r(7, ly - 3, 17, 1, "#f1e2c2"); g.dith(14, ty, 3, ly - ty - 1, "#d8c49c"); }
    if (top === "robe") { g.r(10, ty + 6, 11, 1, "#9fd6e8"); g.line(13, ty, 17, ty + 6, "#d8d4ca"); }
  } else if (skirt) {
    for (var y2 = 28 + ub; y2 <= 37 + dy; y2++) { var sp2 = Math.floor((y2 - 28 - ub) / 3); g.r(10 - sp2, y2, 11 + sp2 * 2, 1, bc); g.r(19 + sp2, y2, 2, 1, bS); }
  }
  g.r(10, ty, 11, 10, tc); g.r(10, ty, 1, 10, tH); g.r(19, ty, 2, 10, tS);
  if (top === "hoodie" || top === "yu" || top === "space") { g.r(10, ty, 11, 2, tS); g.p(14, ty + 2, "#ffffff"); g.p(16, ty + 2, "#ffffff"); g.p(14, ty + 3, "#ffffff"); g.p(16, ty + 3, "#ffffff"); g.r(12, ty + 6, 7, 2, tS); g.r(10, ty + 9, 11, 1, tS); }
  if (top === "yu") { g.p(12, ty + 4, "#ffffff"); g.p(13, ty + 5, "#ffffff"); g.p(14, ty + 4, "#ffffff"); g.p(13, ty + 6, "#ffffff"); g.vl(16, ty + 4, ty + 6, "#ffffff"); g.vl(18, ty + 4, ty + 6, "#ffffff"); g.p(17, ty + 6, "#ffffff"); }
  if (top === "space") { [[12, ty + 4], [17, ty + 5], [14, ty + 8], [19, ty + 3]].forEach(function (q) { g.p(q[0], q[1], "#ffd23f"); }); }
  if (top === "tshirt" || top === "plain") { g.r(14, ty, 3, 1, sk); g.p(15, ty + 1, sk); }
  if (top === "jacket") { g.r(14, ty, 3, 10, "#f4f1ea"); g.p(15, ty, sk); g.vl(13, ty, ty + 9, tS); g.vl(17, ty, ty + 9, tS); g.p(13, ty + 5, "#e7c03a"); }
  if (top === "jersey") { g.r(10, ty, 11, 1, "#ffffff"); g.r(14, ty + 3, 3, 1, "#ffffff"); g.r(16, ty + 3, 1, 5, "#ffffff"); g.r(14, ty + 7, 4, 1, "#ffffff"); g.r(10, ty + 8, 11, 1, "#14121a"); }
  if (top === "armor") { g.r(10, ty + 3, 11, 1, "#a87a2a"); g.r(10, ty + 6, 11, 1, "#a87a2a"); g.p(12, ty + 1, "#fff0a0"); g.r(9, ty + 9, 13, 3, "#c0392b"); for (var px0 = 10; px0 < 21; px0 += 2) g.vl(px0, ty + 10, ty + 11, "#8a2a20"); }
  if (top === "wetsuit") { g.vl(11, ty, ty + 9, "#2b8ad8"); g.vl(19, ty, ty + 9, "#2b8ad8"); }
  if (top === "explorer") { g.r(14, ty, 3, 10, "#f4f1ea"); g.r(11, ty + 3, 3, 2, tS); g.r(17, ty + 3, 3, 2, tS); g.p(12, ty + 3, "#e7c03a"); }
  if (top === "thobe") { g.r(13, ty, 5, 1, "#e6e2d8"); }
  if (!long && !skirt && !shorts && A.bottom !== "sirwal") { g.r(10, ty + 9, 11, 1, top === "armor" ? "#c0392b" : bS); g.p(15, ty + 9, "#e7c03a"); }
  /* accessories on the body */
  if (A.acc === "backpack") { g.vl(12, ty, ty + 6, dk(A.bagC || "#e0312b", 0.3)); }
  if (A.acc === "camera") { g.line(11, ty, 18, ty + 5, "#2b2d33"); g.r(15, ty + 5, 4, 3, "#2b2d33"); g.p(17, ty + 6, "#6fc6ff"); g.p(15, ty + 5, "#5a5d66"); }
  if (A.acc === "medal") { g.line(13, ty, 15, ty + 4, "#d8262c"); g.line(17, ty, 15, ty + 4, "#1e8a4a"); g.disc(15, ty + 6, 1, "#e7c03a"); g.p(15, ty + 6, "#fff0a0"); }
  /* head */
  var hy = 0 + ub + P.headDy, hx = P.lean;
  var rows = [[9, 21], [8, 22], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [7, 23], [8, 22], [9, 21]];
  rows.forEach(function (q, i) { var y = 5 + i + hy; g.r(q[0] + hx, y, q[1] - q[0] + 1, 1, sk); g.p(q[0] + hx, y, i > 2 && i < 12 ? skH : sk); g.r(q[1] - 1 + hx, y, 2, 1, skS); });
  g.r(11 + hx, 20 + hy, 8, 1, skD);
  if (!cover && hd !== "space" && hd !== "roman") { g.r(6 + hx, 12 + hy, 2, 3, sk); g.p(6 + hx, 12 + hy, skS); g.p(7 + hx, 13 + hy, skS); }
  /* face */
  var ex1 = 13 + hx, ex2 = 19 + hx, ey = 12 + hy, eye = P.eyes || A.eyes || "round", ec = A.eyeC || "#4a2c20";
  var drawEye = function (x, kind) {
    if (kind === "happy") { g.p(x - 1, ey + 1, PXINK); g.p(x, ey, PXINK); g.p(x + 1, ey, PXINK); g.p(x + 2, ey + 1, PXINK); return; }
    if (kind === "sad") { g.r(x, ey + 1, 2, 2, PXINK); g.p(x + 1, ey + 1, "#ffffff"); g.p(x - 1, ey - 1, PXINK); return; }
    if (kind === "cool") { g.r(x - 1, ey, 4, 1, PXINK); g.r(x, ey + 1, 2, 1, ec); g.p(x, ey + 2, PXINK); return; }
    if (kind === "up") { g.r(x, ey, 2, 3, PXINK); g.p(x + 1, ey, "#ffffff"); g.p(x, ey, ec); return; }
    g.r(x, ey, 2, 3, PXINK); g.p(x + 1, ey, "#ffffff"); g.p(x + 1, ey + 1, ec);
    if (kind === "sparkle") { g.p(x, ey + 1, "#ffffff"); g.p(x + 1, ey + 2, ec); }
  };
  drawEye(ex1, eye === "wink" ? "round" : eye); drawEye(ex2, eye === "wink" ? "happy" : eye);
  var bc2 = A.brows === "bold" ? PXINK : hS;
  if (A.brows === "arched") { g.p(ex1 - 1, ey - 2, bc2); g.p(ex1, ey - 3, bc2); g.p(ex1 + 1, ey - 3, bc2); g.p(ex2, ey - 3, bc2); g.p(ex2 + 1, ey - 3, bc2); g.p(ex2 + 2, ey - 2, bc2); }
  else { g.r(ex1 - 1, ey - 2, 3, A.brows === "bold" ? 1 : 1, bc2); g.r(ex2, ey - 2, 3, 1, bc2); }
  g.p(17 + hx, 15 + hy, skS);
  g.r(10 + hx, 15 + hy, 2, 1, "#f39a9a"); g.p(22 + hx, 15 + hy, "#f39a9a");
  var my = 17 + hy, mx = 16 + hx, mo = P.mouth || A.mouth || "smile", mc = "#7a2a32";
  if (mo === "grin") { g.r(mx - 1, my - 1, 4, 2, mc); g.r(mx - 1, my - 1, 4, 1, "#ffffff"); }
  else if (mo === "open") { g.r(mx, my - 1, 2, 2, mc); g.p(mx, my, "#ff7a8a"); }
  else if (mo === "sad") { g.p(mx - 1, my, mc); g.r(mx, my - 1, 2, 1, mc); g.p(mx + 2, my, mc); }
  else if (mo === "flat") { g.r(mx - 1, my - 1, 3, 1, mc); }
  else if (mo === "smirk") { g.r(mx - 1, my, 2, 1, mc); g.p(mx + 1, my - 1, mc); }
  else { g.p(mx - 1, my - 1, mc); g.r(mx, my, 2, 1, mc); g.p(mx + 2, my - 1, mc); if (mo === "tongue") g.p(mx + 1, my + 1, "#ff7a8a"); }
  if (A.fh === "stubble") g.dith(10 + hx, 16 + hy, 12, 4, skS);
  if (A.fh === "mustache" || A.fh === "beard") g.r(mx - 1, my - 2, 4, 1, hr);
  if (A.fh === "beard") { g.r(9 + hx, 16 + hy, 2, 3, hr); g.r(21 + hx, 16 + hy, 2, 3, hr); g.r(10 + hx, 19 + hy, 12, 1, hr); g.r(mx - 2, my + 1, 6, 1, hr); g.p(mx - 3, my, hr); g.p(mx + 3, my, hr); }
  if (A.fh === "goatee") { g.r(mx - 1, my + 1, 3, 2, hr); }
  /* hair on top */
  var hairTop = function () {
    var h = A.hair;
    if (h === "bald") { g.p(11 + hx, 7 + hy, skH); g.p(12 + hx, 6 + hy, skH); return; }
    g.r(10 + hx, 3 + hy, 11, 1, hr); g.r(8 + hx, 4 + hy, 15, 2, hr); g.r(7 + hx, 6 + hy, 17, 3, hr);
    g.r(7 + hx, 9 + hy, 2, 3, hr); g.r(22 + hx, 9 + hy, 2, 2, hS);
    g.r(9 + hx, 9 + hy, 3, 1, hr); g.p(12 + hx, 9 + hy, hr); g.p(16 + hx, 9 + hy, hr); g.p(19 + hx, 9 + hy, hr); g.p(20 + hx, 9 + hy, hr);
    g.r(11 + hx, 4 + hy, 4, 1, hH); g.p(9 + hx, 6 + hy, hH); g.r(20 + hx, 5 + hy, 3, 3, hS);
    if (h === "sidepart") { g.p(12 + hx, 3 + hy, hH); g.r(14 + hx, 9 + hy, 6, 1, hr); g.r(17 + hx, 10 + hy, 4, 1, hr); }
    if (h === "spiky") { [[9, 1], [13, 0], [17, 0], [21, 2]].forEach(function (q) { g.r(q[0] + hx, q[1] + hy, 2, 3, hr); g.p(q[0] + hx, q[1] + hy, hH); }); }
    if (h === "curly") { [[8, 3], [12, 2], [16, 2], [20, 3], [23, 6], [6, 6]].forEach(function (q) { g.disc(q[0] + hx, q[1] + hy + 1, 2, hr); }); g.dith4(8 + hx, 3 + hy, 14, 5, hH, 1); g.r(6 + hx, 8 + hy, 2, 4, hr); }
    if (h === "long") { g.r(7 + hx, 9 + hy, 2, 9, hr); g.r(22 + hx, 9 + hy, 2, 7, hS); }
    if (h === "bun") { g.disc(15 + hx, 1 + hy, 3, hr); g.p(14 + hx, 0 + hy, hH); }
    if (h === "ponytail") { g.r(5 + hx, 5 + hy, 3, 3, hr); }
  };
  var hc = A.headC || "#e0312b";
  if (hd === "hatta" || hd === "shemagh" || hd === "bedouin") {
    var cloth = hd === "bedouin" ? "#9a3a30" : "#fbfaf6";
    for (var yy = 2; yy <= 25; yy++) {
      var a1 = yy < 4 ? 10 : yy < 6 ? 8 : yy < 9 ? 6 : 5, a2 = yy < 4 ? 20 : yy < 6 ? 22 : yy < 9 ? 24 : 25;
      if (yy > 21) { a1 = 6; a2 = 24; }
      for (var xx = a1; xx <= a2; xx++) {
        if (yy >= 9 && yy <= 20 && xx >= 10 && xx <= 21) continue;
        if (yy > 21 && xx >= 9 && xx <= 21) continue;
        var cc = cloth;
        if (hd === "hatta") cc = (((xx >> 1) + (yy >> 1)) & 1) ? hc : "#fbfaf6";
        else if (hd === "shemagh") cc = (xx % 3 === 0 || yy % 3 === 0) ? "#e2ddd2" : "#fbfaf6";
        else cc = (yy % 4 === 0) ? "#c8574a" : cloth;
        if (xx >= a2 - 1) cc = dk(cc, 0.18);
        g.p(xx + hx, yy + hy, cc);
      }
    }
    if (hd !== "bedouin") { g.r(7 + hx, 6 + hy, 17, 1, "#1c1a1f"); g.r(7 + hx, 8 + hy, 17, 1, "#1c1a1f"); g.p(9 + hx, 6 + hy, "#55505a"); g.p(9 + hx, 8 + hy, "#55505a"); }
    else { g.r(6 + hx, 7 + hy, 19, 2, "#7a4a2a"); g.p(8 + hx, 7 + hy, "#a87a4a"); }
  } else if (hd === "hijab") {
    var hS2 = dk(hc, 0.2), hH2 = lt(hc, 0.25);
    for (var y3 = 2; y3 <= 26; y3++) {
      var b1 = y3 < 4 ? 10 : y3 < 6 ? 8 : y3 < 21 ? 6 : 7, b2 = y3 < 4 ? 20 : y3 < 6 ? 22 : y3 < 21 ? 24 : 23;
      for (var x3 = b1; x3 <= b2; x3++) {
        var inFace = y3 >= 9 && y3 <= 19 && x3 >= 10 && x3 <= 21 && !((y3 === 9 || y3 === 19) && (x3 === 10 || x3 === 21));
        if (inFace) continue;
        g.p(x3 + hx, y3 + hy, x3 >= b2 - 1 ? hS2 : x3 <= b1 + 1 && y3 < 12 ? hH2 : hc);
      }
    }
    g.line(9 + hx, 21 + hy, 13 + hx, 25 + hy, hS2); g.r(11 + hx, 4 + hy, 4, 1, hH2);
  } else hairTop();
  if (hd === "cap") { g.r(9 + hx, 2 + hy, 13, 2, hc); g.r(8 + hx, 4 + hy, 15, 4, hc); g.r(20 + hx, 4 + hy, 3, 4, dk(hc, 0.2)); g.r(17 + hx, 8 + hy, 10, 2, dk(hc, 0.15)); g.r(17 + hx, 9 + hy, 10, 1, dk(hc, 0.35)); g.p(15 + hx, 2 + hy, lt(hc, 0.4)); g.r(10 + hx, 4 + hy, 3, 1, lt(hc, 0.3)); }
  if (hd === "beanie") { g.r(9 + hx, 1 + hy, 13, 2, hc); g.r(8 + hx, 3 + hy, 15, 4, hc); g.r(7 + hx, 7 + hy, 17, 3, lt(hc, 0.2)); for (var bx1 = 8; bx1 < 24; bx1 += 2) g.vl(bx1 + hx, 7 + hy, 9 + hy, dk(hc, 0.1)); g.disc(15 + hx, 0 + hy, 2, "#ffffff"); g.r(20 + hx, 3 + hy, 3, 4, dk(hc, 0.2)); }
  if (hd === "kufi") { g.r(9 + hx, 3 + hy, 13, 4, "#f6f4ef"); g.r(9 + hx, 6 + hy, 13, 1, "#d8d4ca"); g.dith(10 + hx, 4 + hy, 11, 2, "#e2ddd2"); }
  if (hd === "roman") { var gd = "#d9a441"; g.r(9 + hx, 2 + hy, 13, 2, gd); g.r(7 + hx, 4 + hy, 17, 6, gd); g.r(7 + hx, 10 + hy, 3, 7, gd); g.r(21 + hx, 10 + hy, 3, 7, dk(gd, 0.2)); g.r(21 + hx, 4 + hy, 3, 6, dk(gd, 0.2)); g.r(9 + hx, 4 + hy, 4, 1, "#fff0a0"); g.r(7 + hx, 9 + hy, 17, 1, "#a87a2a"); g.r(10 + hx, -1 + hy, 11, 3, "#c0392b"); g.dith(10 + hx, -1 + hy, 11, 2, "#e05a4a"); }
  if (hd === "mask") { g.r(10 + hx, 10 + hy, 14, 6, "#2b8ad8"); g.r(11 + hx, 11 + hy, 12, 4, "#bfe8f8"); g.p(12 + hx, 11 + hy, "#ffffff"); drawEye(ex1, "round"); drawEye(ex2, "round"); g.r(24 + hx, 4 + hy, 2, 11, "#ffd23f"); g.r(24 + hx, 3 + hy, 2, 1, "#ff8a1f"); }
  if (hd === "grad") { g.r(9 + hx, 4 + hy, 13, 4, "#2b2d33"); g.poly([[4 + hx, 3 + hy], [15 + hx, 0 + hy], [27 + hx, 3 + hy], [15 + hx, 6 + hy]], "#1c1d22"); g.p(15 + hx, 3 + hy, "#e7c03a"); g.line(15 + hx, 3 + hy, 24 + hx, 4 + hy, "#e7c03a"); g.r(24 + hx, 4 + hy, 1, 5, "#e7c03a"); g.r(23 + hx, 9 + hy, 3, 2, "#e7c03a"); }
  if (hd === "sunhat") { g.r(9 + hx, 1 + hy, 13, 6, "#c9a26b"); g.r(9 + hx, 5 + hy, 13, 2, "#6e4c33"); g.r(3 + hx, 7 + hy, 25, 2, "#b8915c"); g.r(3 + hx, 8 + hy, 25, 1, "#8a6a40"); g.r(10 + hx, 2 + hy, 4, 1, "#e0c08a"); }
  if (hd === "iris") { [[10, 2], [15, 0], [20, 2]].forEach(function (q) { g.r(q[0] - 1 + hx, q[1] + hy, 3, 3, "#3a1f5a"); g.p(q[0] + hx, q[1] - 1 + hy, "#5a3a8a"); g.p(q[0] + hx, q[1] + 1 + hy, "#e7c03a"); }); g.r(8 + hx, 5 + hy, 15, 1, "#2f6b3a"); }
  if (hd === "crown") { g.r(9 + hx, 2 + hy, 13, 3, "#e7c03a"); [9, 13, 17, 21].forEach(function (x) { g.r(x + hx, hy, 1, 2, "#e7c03a"); }); g.p(15 + hx, 0 + hy, "#e7c03a"); g.p(15 + hx, 3 + hy, "#d8262c"); g.p(11 + hx, 3 + hy, "#2b6fd8"); g.p(19 + hx, 3 + hy, "#1e8a4a"); g.r(9 + hx, 4 + hy, 13, 1, "#b8901f"); }
  if (A.acc === "glasses") { g.r(ex1 - 2, ey - 1, 5, 1, PXINK); g.r(ex2 - 1, ey - 1, 5, 1, PXINK); g.vl(ex1 - 2, ey - 1, ey + 2, PXINK); g.vl(ex1 + 2, ey - 1, ey + 2, PXINK); g.vl(ex2 - 1, ey - 1, ey + 2, PXINK); g.vl(ex2 + 3, ey - 1, ey + 2, PXINK); g.r(ex1 - 2, ey + 3, 5, 1, PXINK); g.r(ex2 - 1, ey + 3, 5, 1, PXINK); }
  if (A.acc === "sunglasses") { g.r(ex1 - 2, ey - 1, 5, 4, "#16161c"); g.r(ex2 - 1, ey - 1, 5, 4, "#16161c"); g.r(ex1 + 3, ey, 2, 1, "#16161c"); g.p(ex1 - 1, ey, "#6a6a80"); g.p(ex2, ey, "#6a6a80"); }
  if (A.acc === "headphones") { g.r(8 + hx, 2 + hy, 15, 1, "#2b2d33"); g.vl(7 + hx, 3 + hy, 10 + hy, "#2b2d33"); g.r(5 + hx, 10 + hy, 4, 5, "#2b2d33"); g.r(6 + hx, 11 + hy, 2, 3, "#ff3d8b"); }
  if (A.acc === "scarf") { var cs = ["#14121a", "#ffffff", "#1e8a4a", "#d8262c"]; for (var sx = 9; sx <= 21; sx++) g.r(sx + hx, 19 + ub + P.headDy, 1, 2, cs[(sx >> 1) % 4]); g.r(18, 21 + ub, 2, 6, "#d8262c"); g.r(18, 23 + ub, 2, 1, "#ffffff"); g.r(18, 25 + ub, 2, 1, "#1e8a4a"); }
  if (hd === "space") { var gl = "rgba(190,230,255,.28)"; g.disc(15 + hx, 12 + hy, 13, gl); g.g.globalCompositeOperation = "source-over"; for (var a = 0; a < 64; a++) { var an = a / 64 * Math.PI * 2; g.p(Math.round(15 + hx + Math.cos(an) * 13), Math.round(12 + hy + Math.sin(an) * 13), "#d6eefc"); } g.p(8 + hx, 5 + hy, "#ffffff"); g.p(9 + hx, 4 + hy, "#ffffff"); g.p(7 + hx, 7 + hy, "#ffffff"); g.r(9 + hx, 24 + hy, 13, 2, "#c9ccd8"); }
  /* front arm and what it holds */
  avsArm(g, 19, 21 + ub, P.fh[0], P.fh[1] + ub, sleeve, dk(sleeve, 0.2), sk, shortS);
  var h = A.hold, hx2 = P.fh[0], hy2 = P.fh[1] + ub;
  if (h === "coffee") { g.r(hx2 + 1, hy2 - 3, 3, 4, "#ffffff"); g.r(hx2 + 1, hy2 - 2, 3, 1, "#c0392b"); g.p(hx2 + 4, hy2 - 2, "#d6d3cc"); }
  if (h === "books") { g.r(hx2 - 2, hy2 - 3, 6, 2, "#7b5cff"); g.r(hx2 - 1, hy2 - 1, 6, 2, "#ffd23f"); }
  if (h === "phone") { g.r(hx2 + 1, hy2 - 3, 2, 4, "#1a1b28"); g.p(hx2 + 1, hy2 - 2, "#6fc6ff"); }
  if (h === "bag") { g.r(hx2 - 1, hy2 + 2, 5, 4, "#ff8fb0"); g.r(hx2, hy2 + 1, 3, 1, "#d06a8a"); }
  if (h === "tray") { g.r(hx2 - 4, hy2 - 1, 9, 1, "#d9a441"); g.r(hx2 - 3, hy2 - 3, 2, 2, "#ffffff"); g.r(hx2 + 1, hy2 - 3, 2, 2, "#ffffff"); g.p(hx2 - 3, hy2 - 3, "#c0392b"); g.p(hx2 + 1, hy2 - 3, "#c0392b"); }
  if (h === "dallah") { g.r(hx2, hy2 - 5, 4, 5, "#d9a441"); g.r(hx2 + 1, hy2 - 6, 2, 1, "#d9a441"); g.line(hx2 + 4, hy2 - 3, hx2 + 6, hy2 - 6, "#d9a441"); g.p(hx2, hy2 - 4, "#fff0a0"); }
}
/* the sheet: rows are poses, columns are frames */
var AVSHEET = {};
function avsKey(A) { return ["skin", "eyes", "eyeC", "brows", "mouth", "fh", "hair", "hairC", "head", "headC", "top", "topC", "bottom", "bottomC", "shoes", "shoesC", "acc", "hold", "bagC"].map(function (k) { return A[k] || ""; }).join("|"); }
function avsFrame(A, pose, f) {
  var g = new PX(FW, FH);
  avsDraw(g, A, pose, f);
  pxOutline(g, 0.6);
  return g;
}
function avsSheet(A) {
  var key = avsKey(A); if (AVSHEET[key]) return AVSHEET[key];
  var sh = new PX(FW * 4, FH * AVS_POSES.length);
  AVS_POSES.forEach(function (pose, row) { for (var f = 0; f < 4; f++) { var fr = avsFrame(A, pose, f % AVS_N[row]); sh.g.drawImage(fr.c, f * FW, row * FH); } });
  return AVSHEET[key] = sh.url();
}
/* one still frame, for thumbnails and portraits: much cheaper than a whole sheet */
var AVONE = {};
function avsOne(A, pose) { var key = avsKey(A) + "|" + pose; if (AVONE[key]) return AVONE[key]; var fr = avsFrame(A, pose, 0); return AVONE[key] = fr.url(); }
/* draw one frame straight into a scene tile (static townspeople) */
function pxPersonAt(g, x, by, o, pose) {
  var A = Object.assign({}, AV0, npcSpec(o)), fr = avsFrame(A, pose || "idle", 0);
  g.dith(x - 6, by - 1, 12, 1, "rgba(40,28,30,.35)");
  g.g.drawImage(fr.c, Math.round(x - 15), Math.round(by - 40));
}
var pxN = 0;
avatarSVG = function (A, pose, cls) {
  A = Object.assign({}, AV0, A || {}); pose = pose || "idle"; if (pose === "stand") pose = "idle";
  var head = /headcrop/.test(cls || ""), vb = head ? "12 -20 100 100" : "0 -4 120 164", id = "pxc" + (++pxN);
  var clip = head ? '<rect x="12" y="-20" width="100" height="100"/>' : '<rect x="0" y="-4" width="120" height="164"/>';
  return '<svg class="av2 pxav ' + (cls || "") + '" viewBox="' + vb + '" data-pose="' + pose + '" role="img" aria-label="' + esc(A.label || "Avatar") + '"><clipPath id="' + id + '">' + clip + '</clipPath>' +
    (head ? "" : '<rect class="avsh" x="38" y="151" width="48" height="5" rx="2.5" fill="rgba(40,28,40,.2)"/>') +
    (/headcrop|still/.test(cls || "") ? '<image class="pxi one" href="' + avsOne(A, pose) + '" x="0" y="-4" width="' + (FW * 4) + '" height="' + (FH * 4) + '" preserveAspectRatio="none"/></svg>' :
    '<g clip-path="url(#' + id + ')"><g class="pxr"><image class="pxi" href="' + avsSheet(A) + '" x="0" y="-4" width="' + (FW * 4 * 4) + '" height="' + (FH * 8 * 4) + '" preserveAspectRatio="none"/></g></g></svg>');
};
npcWalkSVG = function (o) { return avatarSVG(Object.assign({}, AV0, npcSpec(o)), "walk", "npcw"); };
npcSVG = function (o, walk, cls) { return avatarSVG(Object.assign({}, AV0, npcSpec(o)), walk ? "walk" : "idle", "npc " + (cls || "")); };

/* ================= PETS (28 x 23) ================= */
var PETW = 28, PETH = 23;
function pLegs(g, xs, top, f, c, cs, len) {
  len = len || 5;
  xs.forEach(function (x, i) { var ph = (f + (i % 2 ? 2 : 0)) % 4, off = ph === 0 ? -1 : ph === 2 ? 1 : 0, lift = ph === 1 ? 1 : 0; var col = i < 2 ? cs : c; g.r(x + off, top, 2, len - lift, col); g.p(x + off, top + len - 1 - lift, dk(col, 0.35)); });
}
var PETDRAW = {
  cat: function (g, f, w, c) { c = c || "#f0a04b"; var s = dk(c, 0.2), b = f === null ? 0 : 0; pLegs(g, [8, 17, 10, 19], 16, w ? f : 0, c, s, 5); g.ell(13, 14, 8, 4, c); g.r(7, 15, 13, 2, lt(c, 0.25)); [9, 12, 15].forEach(function (x) { g.vl(x, 11, 13, s); }); g.disc(21, 9, 4, c); g.poly([[17, 7], [18, 2], [21, 6]], c); g.poly([[21, 6], [24, 2], [25, 7]], s); g.p(18, 5, "#ff9fb0"); g.p(20, 9, PXINK); g.p(23, 9, PXINK); g.p(20, 8, "#7fd87a"); g.p(23, 8, "#7fd87a"); g.p(22, 11, "#ff7a8a"); g.r(18, 11, 2, 1, lt(c, 0.4)); var tw = w ? (f % 2) : f; g.line(5, 14, 3, 8 - tw, c); g.line(4, 14, 2, 8 - tw, s); },
  hedgehog: function (g, f, w) { pLegs(g, [9, 17, 11, 19], 17, w ? f : 0, "#6e4c33", "#4f3524", 3); g.ell(13, 14, 9, 6, "#7a5a3e"); for (var i = 0; i < 26; i++) { var x = 5 + (i * 7) % 17, y = 9 + (i * 5) % 8; g.p(x, y, i % 2 ? "#4f3524" : "#a07a52"); } g.ell(21, 15, 4, 3, "#e9d2b0"); g.p(25, 15, PXINK); g.p(21, 13, PXINK); g.dith(5, 8, 14, 2, "#a07a52"); g.p(20, 16, "#ff9fb0"); },
  sheep: function (g, f, w) { pLegs(g, [9, 17, 11, 19], 16, w ? f : 0, "#3a3438", "#2a2428", 5); [[8, 12], [12, 10], [16, 11], [18, 14], [10, 15], [14, 15]].forEach(function (q) { g.disc(q[0], q[1], 4, "#f4f1ea"); }); g.dith(6, 9, 14, 3, "#ffffff"); g.dith(7, 16, 13, 2, "#d8d4ca"); g.ell(22, 11, 3, 4, "#3a3438"); g.r(19, 8, 3, 2, "#f4f1ea"); g.p(23, 10, "#ffffff"); g.r(20, 11, 2, 1, "#2a2428"); },
  ibex: function (g, f, w) { var c = "#c9955a"; pLegs(g, [8, 17, 10, 19], 15, w ? f : 0, c, dk(c, 0.25), 6); g.ell(13, 13, 8, 4, c); g.r(7, 15, 13, 1, "#e9cfa0"); g.r(19, 6, 3, 7, c); g.ell(22, 6, 3, 2, c); g.p(23, 6, PXINK); g.r(24, 7, 1, 3, "#7a5a3e"); g.line(20, 4, 15, 0, "#7a5a3e"); g.line(21, 4, 16, 1, "#9a7a5e"); g.p(5, 11, c); },
  turtle: function (g, f, w) { var lg = w ? f % 2 : 0; g.r(6 + lg, 17, 4, 2, "#7cc160"); g.r(17 - lg, 17, 4, 2, "#7cc160"); g.dome(13, 17, 9, 7, "#3f8a45"); [[9, 13], [14, 12], [11, 16], [16, 15], [19, 16], [7, 16]].forEach(function (q) { g.r(q[0], q[1], 3, 2, "#2d6a35"); g.p(q[0], q[1], "#64b057"); }); g.r(4, 17, 19, 1, "#2d6a35"); g.ell(24, 15, 3, 2, "#7cc160"); g.p(25, 14, PXINK); g.p(4, 17, "#7cc160"); },
  camel: function (g, f, w) { var c = "#d9aa62"; pLegs(g, [8, 16, 10, 18], 13, w ? f : 0, c, dk(c, 0.22), 8); g.ell(13, 11, 8, 4, c); g.dome(12, 8, 4, 4, c); g.p(11, 4, lt(c, 0.3)); g.r(19, 4, 3, 8, c); g.ell(23, 4, 3, 2, c); g.p(24, 3, PXINK); g.p(26, 5, dk(c, 0.3)); g.r(21, 1, 1, 2, c); g.line(5, 10, 4, 15, dk(c, 0.3)); },
  fox: function (g, f, w) { var c = "#e8743a"; pLegs(g, [9, 17, 11, 19], 16, w ? f : 0, "#4a2c20", "#3a2018", 5); g.ell(14, 13, 7, 4, c); g.r(9, 15, 10, 1, "#ffffff"); g.ell(21, 10, 4, 3, c); g.poly([[18, 8], [19, 2], [22, 7]], c); g.poly([[21, 7], [24, 2], [25, 8]], dk(c, 0.2)); g.r(22, 12, 4, 1, "#ffffff"); g.p(26, 11, PXINK); g.p(21, 9, PXINK); var tw = w ? f % 2 : f; g.ell(5, 12 - tw, 4, 3, c); g.r(1, 11 - tw, 3, 2, "#ffffff"); },
  finch: function (g, f, w) { var c = "#e86f8f", hop = w ? (f % 2 ? 2 : 0) : 0; g.ell(13, 14 - hop, 6, 4, c); g.ell(18, 10 - hop, 3, 3, c); g.ell(12, 14 - hop, 4, 2, dk(c, 0.2)); g.p(19, 9 - hop, PXINK); g.r(21, 10 - hop, 2, 1, "#e7c03a"); g.r(5, 12 - hop, 3, 2, dk(c, 0.3)); g.r(12, 18 - hop, 1, 3, "#7a5a3e"); g.r(15, 18 - hop, 1, 3, "#7a5a3e"); g.dith(10, 15 - hop, 6, 2, "#f6c0d0"); },
  oryx: function (g, f, w) { var c = "#f4f1ea"; pLegs(g, [8, 17, 10, 19], 15, w ? f : 0, c, "#2b2d33", 6); g.ell(13, 13, 8, 4, c); g.r(6, 14, 15, 1, "#7a5a3e"); g.r(19, 6, 3, 7, c); g.ell(22, 6, 3, 2, c); g.r(21, 6, 3, 1, "#2b2d33"); g.p(24, 6, "#2b2d33"); g.line(20, 4, 14, -1, "#2b2d33"); g.line(21, 4, 16, -1, "#55505a"); g.r(5, 11, 2, 4, "#2b2d33"); },
  falcon: function (g, f, w) { var c = "#8a6a4a", up = w ? f % 2 : 0; g.ell(13, 13, 5, 6, c); g.ell(13, 15, 3, 4, "#e9dcc0"); for (var y = 12; y < 19; y += 2) g.hl(12, 14, y, "#8a6a4a"); g.disc(15, 6, 3, c); g.r(14, 6, 3, 2, "#e9dcc0"); g.p(16, 5, PXINK); g.r(18, 6, 2, 2, "#e7c03a"); g.p(18, 7, PXINK); if (up) { g.poly([[9, 10], [2, 4], [4, 12]], dk(c, 0.15)); g.poly([[17, 10], [24, 4], [22, 12]], dk(c, 0.15)); } else { g.poly([[8, 10], [6, 18], [11, 16]], dk(c, 0.2)); } g.r(10, 19, 7, 2, dk(c, 0.3)); g.r(12, 20, 1, 2, "#e7c03a"); g.r(15, 20, 1, 2, "#e7c03a"); },
  horse: function (g, f, w) { var c = "#a0623a"; pLegs(g, [8, 17, 10, 19], 13, w ? f : 0, c, dk(c, 0.25), 8); g.ell(13, 11, 8, 4, c); g.r(19, 3, 3, 9, c); g.poly([[20, 2], [26, 4], [26, 7], [21, 7]], c); g.p(23, 4, PXINK); g.p(26, 6, dk(c, 0.4)); g.r(18, 2, 2, 8, "#3a2418"); g.r(20, 1, 1, 2, c); g.line(5, 10, 3, 16, "#3a2418"); g.line(4, 10, 2, 15, "#3a2418"); g.dith(7, 9, 12, 2, lt(c, 0.2)); }
};
var PETSHEET = {};
function petSheet(id, col) {
  var key = id + (col || ""); if (PETSHEET[key]) return PETSHEET[key];
  var sh = new PX(PETW * 4, PETH * 2), dr = PETDRAW[id] || PETDRAW.cat;
  for (var row = 0; row < 2; row++) for (var f = 0; f < 4; f++) { var g = new PX(PETW, PETH); dr(g, row ? f : f % 2, row === 1, col); pxOutline(g, 0.6); sh.g.drawImage(g.c, f * PETW, row * PETH); }
  return PETSHEET[key] = sh.url();
}
petSVG = function (id, cls) {
  if (!PETDRAW[id]) return '<svg class="pet" viewBox="0 -4 70 58"></svg>';
  var cid = "pxp" + (++pxN);
  return '<svg class="pet pxpet pet-' + id + ' ' + (cls || "") + '" viewBox="0 -4 70 58" role="img" aria-label="' + id + '"><clipPath id="' + cid + '"><rect x="0" y="-4" width="70" height="57.5"/></clipPath><rect x="16" y="51" width="38" height="3" rx="1.5" fill="rgba(40,28,40,.2)"/><g clip-path="url(#' + cid + ')"><g class="pxr"><image class="pxi" href="' + petSheet(id) + '" x="0" y="-4" width="' + (PETW * 4 * PXU) + '" height="' + (PETH * 2 * PXU) + '" preserveAspectRatio="none"/></g></g></svg>';
};
function pxCatAt(g, x, by, c) { var p = new PX(PETW, PETH); PETDRAW.cat(p, 0, false, c); pxOutline(p, 0.6); g.g.drawImage(p.c, Math.round(x - 14), Math.round(by - 22)); }
petArt = function (id) { return '<svg x="0" y="-4" width="70" height="57.5" viewBox="0 0 ' + PETW + ' ' + PETH + '" overflow="hidden"><image href="' + petSheet(id) + '" width="' + PETW * 4 + '" height="' + PETH * 2 + '" style="image-rendering:pixelated"/></svg>'; };

/* ================= VEHICLES ================= */
var VEH = {};
function vehURL(o) {
  var key = JSON.stringify(o); if (VEH[key]) return VEH[key];
  var w = o.w || (o.kind ? 120 : 150), W = Math.round((w + 8) / PXU), g = new PX(W, 24), c = o.c || "#c8322f", cS = dk(c, 0.22), cD = dk(c, 0.4), cH = lt(c, 0.3), gl = "#9ccbe0", glD = "#5f8aa6";
  var wheel = function (x) { g.disc(x, 19, 3, "#24252b"); g.disc(x, 19, 1, "#b8bcc6"); g.p(x - 1, 18, "#e6e8ee"); };
  if (o.kind === "van" || o.kind === "bus") {
    var L = W - 3, top = o.kind === "bus" ? 2 : 4;
    g.r(2, top, L - 2, 16 - top, c); g.r(2, top, L - 2, 1, cH); g.r(2, 14, L - 2, 3, cS); g.r(L - 1, top + 2, 2, 13, c);
    g.r(2, 11, L, 2, o.stripe || "#2f9a54");
    for (var x = 4; x < L - 8; x += 7) { g.r(x, top + 2, 6, 5, gl); g.p(x + 1, top + 3, "#e6f6fc"); g.r(x, top + 6, 6, 1, glD); }
    g.r(L - 6, top + 2, 6, 6, gl); g.p(L - 5, top + 3, "#e6f6fc"); g.r(L, 13, 1, 2, "#fff3a0");
    g.r(1, 16, L + 1, 1, "#3a3d44");
    
    wheel(8); wheel(L - 7); if (o.kind === "bus") wheel(L - 15);
  } else if (o.kind === "pickup") {
    g.r(2, 10, 26, 6, c); g.r(2, 10, 26, 1, cH); g.r(26, 4, 12, 12, c); g.r(28, 5, 8, 5, gl); g.p(29, 6, "#e6f6fc"); g.r(38, 10, 9, 6, c); g.r(2, 14, 45, 2, cS); g.r(46, 11, 1, 2, "#fff3a0");
    if (o.riders) { g.r(8, 5, 4, 5, "#f1c27d"); g.r(8, 4, 4, 2, "#d8262c"); g.r(16, 5, 4, 5, "#ffd5b0"); g.r(16, 4, 4, 2, "#ff8a1f"); }
    wheel(9); wheel(39);
  } else {
    /* a boxy old saloon: long bonnet, upright glass, chrome bumpers */
    var Lc = W - 3, c1 = Math.round(W * 0.27), c2 = Math.round(W * 0.33), c3 = Math.round(W * 0.68), c4 = Math.round(W * 0.77), mid = Math.round(W * 0.5);
    g.r(3, 10, Lc - 3, 6, c); g.r(3, 10, Lc - 3, 1, cH); g.r(3, 14, Lc - 3, 2, cS);
    g.poly([[c1, 10], [c2, 3], [c3, 3], [c4, 10]], c); g.r(c2, 3, c3 - c2, 1, cH);
    g.poly([[c1 + 2, 10], [c2 + 1, 4], [mid - 1, 4], [mid - 1, 10]], gl); g.poly([[mid + 1, 10], [mid + 1, 4], [c3 - 1, 4], [c4 - 2, 10]], gl); g.p(c2 + 2, 5, "#e6f6fc"); g.p(mid + 2, 5, "#e6f6fc"); g.r(c1 + 2, 9, c4 - c1 - 3, 1, glD);
    g.vl(mid, 4, 14, cS); g.r(mid - 6, 11, 2, 1, cD); g.r(mid + 4, 11, 2, 1, cD); g.r(3, 12, Lc - 3, 1, cS);
    g.r(2, 15, 3, 2, "#d8dadf"); g.r(Lc - 1, 15, 3, 2, "#d8dadf"); g.r(Lc, 11, 2, 2, "#fff3a0"); g.r(3, 11, 1, 2, "#d8262c");
    if (o.taxi) { g.r(mid - 5, 0, 10, 3, "#ffffff"); g.r(mid - 5, 2, 10, 1, "#d6d3cc"); g.text("تاكسي", mid, 1.5, 6, "#2a2420", { cut: 150 }); g.r(3, 12, Lc - 3, 1, "#2a2420"); for (var tx = 4; tx < Lc - 2; tx += 2) g.p(tx, 12, "#ffffff"); }
    wheel(Math.round(W * 0.2)); wheel(Math.round(W * 0.8));
  }
  pxOutline(g, 0.6);
  g.dith(4, 23, W - 8, 1, "rgba(30,25,30,.4)");
  return VEH[key] = g.url();
}
car = function (o) { var w = o.w || (o.kind ? 120 : 150); return '<svg viewBox="0 0 ' + (w + 8) + ' 60" width="' + (w + 8) + '" height="60"><image href="' + vehURL(o) + '" x="0" y="0" width="' + (w + 8) + '" height="60" preserveAspectRatio="none" style="image-rendering:pixelated"/></svg>'; };

/* ================= SMALL ANIMATED SPRITES ================= */
function sheetSVG(url, vbW, vbH, frames, cls) {
  var cid = "pxs" + (++pxN);
  return '<svg class="pxsheet ' + (cls || "") + '" viewBox="0 0 ' + vbW + ' ' + vbH + '"><clipPath id="' + cid + '"><rect width="' + vbW + '" height="' + vbH + '"/></clipPath><g clip-path="url(#' + cid + ')"><image class="pxi f' + frames + '" href="' + url + '" width="' + vbW * frames + '" height="' + vbH + '" preserveAspectRatio="none" style="--fw:' + vbW + 'px"/></g></svg>';
}
var SPR = {};
function birdsURL(c) {
  var key = "birds" + c; if (SPR[key]) return SPR[key];
  var sh = new PX(36 * 2, 16);
  for (var f = 0; f < 2; f++) { var g = new PX(36, 16); [[4, 9], [13, 5], [23, 10], [30, 6]].forEach(function (p, i) { var up = (f + i) % 2; g.p(p[0], p[1], c); g.p(p[0] + 1, p[1] + 1, c); g.p(p[0] + 2, p[1], c); if (up) { g.p(p[0] - 1, p[1] - 1, c); g.p(p[0] + 3, p[1] - 1, c); } else { g.p(p[0] - 1, p[1] + 1, c); g.p(p[0] + 3, p[1] + 1, c); } }); sh.g.drawImage(g.c, f * 36, 0); }
  return SPR[key] = sh.url();
}
birdsSVG = function (c) { return sheetSVG(birdsURL(c && c !== K ? c : "#3a3438"), 90, 40, 2, "pxbirds"); };

/* ================= FOODS for Word Run ================= */
var FOODPX = {
  knafeh: function (g) { g.ell(12, 16, 10, 3, "#c9ccd8"); g.r(3, 9, 18, 6, "#e8742a"); g.r(3, 9, 18, 2, "#ffb347"); g.dith(4, 11, 16, 3, "#ff9a3a"); [6, 10, 14, 18].forEach(function (x) { g.p(x, 9, "#4cc25a"); }); },
  falafel: function (g) { g.poly([[5, 9], [19, 9], [12, 21]], "#f4efe6"); g.disc(9, 8, 3, "#8a5a2b"); g.disc(15, 8, 3, "#9a6a35"); g.disc(12, 4, 3, "#7a4a22"); g.p(11, 3, "#c79a5a"); g.p(8, 7, "#c79a5a"); g.p(12, 2, "#4cc25a"); },
  kaak: function (g) { g.ell(12, 11, 10, 7, "#c98a3e"); g.ell(12, 11, 5, 3, "rgba(0,0,0,0)"); g.g.globalCompositeOperation = "destination-out"; g.ell(12, 11, 5, 3, "#000"); g.g.globalCompositeOperation = "source-over"; [[5, 9], [9, 5], [15, 5], [19, 9], [16, 16], [8, 16]].forEach(function (q) { g.p(q[0], q[1], "#fff3d0"); }); g.dith(4, 6, 16, 2, "#e0a858"); },
  shawarma: function (g) { g.poly([[5, 18], [17, 4], [20, 7], [8, 21]], "#f2d6a0"); g.poly([[8, 15], [16, 6], [18, 8], [10, 17]], "#c0603a"); g.line(9, 15, 16, 8, "#4cc25a"); g.poly([[3, 17], [8, 22], [11, 19], [6, 14]], "#d8262c"); },
  tea: function (g) { g.poly([[7, 6], [17, 6], [15, 19], [9, 19]], "#b8641c"); g.r(8, 6, 8, 2, "#ffcf8a"); g.ell(12, 20, 7, 1, "#c9ccd8"); g.r(15, 2, 3, 3, "#4cc25a"); g.p(10, 3, "#ffffff"); g.p(11, 1, "#ffffff"); },
  dates: function (g) { g.ell(12, 17, 10, 3, "#e9dcc0"); [[7, 13], [12, 12], [17, 13], [9, 8], [15, 8]].forEach(function (q) { g.ell(q[0], q[1], 2, 3, "#7a3a1e"); g.p(q[0] - 1, q[1] - 1, "#b86a3e"); }); },
  juice: function (g) { g.poly([[7, 4], [17, 4], [16, 20], [8, 20]], "#ff8a1f"); g.r(8, 4, 8, 2, "#ffd23f"); g.line(14, 4, 17, 0, "#2a2430"); g.disc(17, 5, 2, "#ffd23f"); g.dith(9, 8, 6, 8, "#ffa84a"); },
  fish: function (g) { g.ell(12, 18, 10, 2, "#f4f1ea"); g.ell(11, 11, 8, 4, "#ff8a5a"); g.poly([[18, 11], [23, 7], [23, 15]], "#ff8a5a"); g.p(6, 10, "#2a2430"); g.vl(10, 9, 13, "#c95a2a"); g.vl(13, 8, 14, "#c95a2a"); },
  olives: function (g) { g.ell(12, 17, 10, 3, "#f4f1ea"); [[7, 13], [12, 12], [17, 13], [9, 9], [15, 9]].forEach(function (q, i) { g.ell(q[0], q[1], 2, 2, i % 2 ? "#3f6a2a" : "#2a2a3a"); g.p(q[0] - 1, q[1] - 1, "#ffffff"); }); },
  mansaf: function (g) { g.ell(12, 18, 11, 3, "#c9ccd8"); g.dome(12, 17, 10, 9, "#f6e7a8"); g.disc(12, 8, 3, "#b8743a"); g.disc(8, 11, 2, "#a0602a"); g.disc(16, 11, 2, "#a0602a"); g.p(6, 14, "#ffffff"); g.p(10, 13, "#ffffff"); g.p(15, 14, "#ffffff"); g.p(9, 15, "#4cc25a"); g.p(16, 15, "#4cc25a"); }
};
function foodURL(f) {
  var key = "food" + f; if (SPR[key]) return SPR[key];
  var g = new PX(24, 23); (FOODPX[f] || FOODPX.knafeh)(g); pxOutline(g, 0.6);
  return SPR[key] = g.url();
}
foodSVG = function (f) { return '<svg viewBox="0 -4 60 56"><image href="' + foodURL(f) + '" x="0" y="-4" width="60" height="57.5" preserveAspectRatio="none" style="image-rendering:pixelated"/></svg>'; };

