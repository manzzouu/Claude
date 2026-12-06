/* READING ORDER FOR MIXED ENGLISH AND ARABIC.
   English explanations run left to right; Arabic runs right to left. Two things made mixed lines hard to read:
   1. Arabic chains such as  بـ + أَ → بَـ : أَكْتِب → بَكْتِب  were laid out left to right with a right-pointing arrow,
      so the eye had to read each word right to left but the chain left to right.
      Now every chain made only of Arabic is set as one right-to-left unit with arrows pointing left (←),
      so it reads the Arabic way from start to finish, inside the English sentence around it.
   2. A long Arabic phrase inside an English sentence could break across two lines, which scrambles both orders.
      Now an Arabic phrase of three or more words never splits across English lines: it moves to the next line as one
      block, and wraps inside itself right to left. Short ones stay on one line.
   Runs after isoAr (which isolates bare Arabic) on every page. */
"use strict";

var BD_AR = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/, BD_LAT = /[A-Za-z]/;
var BD_SEP = /^[\s+→=\/:,،]*$/;
function bdItem(n) {
  if (n.nodeType !== 1 || !n.matches("bdi.ari, .ar, b, i, strong, em")) return false;
  var t = n.textContent; return BD_AR.test(t) && !BD_LAT.test(t);
}
function bdSplitEdges(p) {
  /* split text nodes so that leading and trailing separators (" → ", " + ", ": ") stand on their own */
  Array.prototype.slice.call(p.childNodes).forEach(function (t) {
    if (t.nodeType !== 3 || BD_SEP.test(t.nodeValue)) return;
    var s = t.nodeValue, a = s.match(/^[\s+→=\/:,،]*/)[0].length, b = s.length - s.match(/[\s+→=\/:,،]*$/)[0].length;
    if (b <= a) return;
    var parts = [s.slice(0, a), s.slice(a, b), s.slice(b)], frag = document.createDocumentFragment();
    parts.forEach(function (x) { if (x) frag.appendChild(document.createTextNode(x)); });
    p.replaceChild(frag, t);
  });
}
function bdChains(p) {
  bdSplitEdges(p);
  var ns = Array.prototype.slice.call(p.childNodes), i = 0;
  while (i < ns.length) {
    if (!bdItem(ns[i])) { i++; continue; }
    var j = i, arrow = false;
    while (j + 2 < ns.length && ns[j + 1].nodeType === 3 && BD_SEP.test(ns[j + 1].nodeValue) && bdItem(ns[j + 2])) {
      if (ns[j + 1].nodeValue.indexOf("→") >= 0) arrow = true;
      j += 2;
    }
    if (j > i && arrow) {
      var w = document.createElement("span"); w.className = "archain"; w.setAttribute("dir", "rtl");
      p.insertBefore(w, ns[i]);
      for (var k = i; k <= j; k++) {
        var n = ns[k];
        if (n.nodeType === 3 && n.nodeValue.indexOf("→") >= 0) {
          var f = document.createDocumentFragment();
          n.nodeValue.split("→").forEach(function (x, q) { if (q) { var a = document.createElement("span"); a.className = "arw"; a.textContent = "←"; f.appendChild(a); } if (x) f.appendChild(document.createTextNode(x)); });
          w.appendChild(f); p.removeChild(n);
        } else { if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/,/g, "،"); w.appendChild(n); }
      }
    }
    i = j + 1;
  }
}
function bidiTidy(root) {
  if (!root || !root.querySelectorAll) return;
  /* 1. Arabic chains with arrows */
  var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, parents = [];
  while ((n = tw.nextNode())) {
    if (n.nodeValue.indexOf("→") < 0) continue;
    var p = n.parentElement; if (!p || p.closest(".archain, textarea, input, script, style, svg, button, [dir=rtl]")) continue;
    if (parents.indexOf(p) < 0) parents.push(p);
  }
  parents.forEach(function (p) { try { bdChains(p); } catch (e) { } });
  /* 2. Arabic phrases inside English text keep together */
  $$("span.ar, bdi.ari", root).forEach(function (a) {
    if (a.classList.contains("arib") || a.classList.contains("arnw") || a.closest(".archain")) return;
    var p = a.parentElement; if (!p || p.closest("button, .opt, .tile, .chipb, h1, h2, h3, .dlg, .tline") ) return;
    if (!BD_LAT.test(p.textContent)) return;
    var words = a.textContent.trim().split(/\s+/).length;
    a.classList.add(words >= 3 ? "arib" : "arnw");
  });
}
(function () {
  var _f = fillTL;
  fillTL = function (root) { var r = _f.apply(this, arguments); try { bidiTidy(root || MAIN); } catch (e) { } return r; };
})();
