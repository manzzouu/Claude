/* Core helpers shared by the content files and the app.
   Content files call these at load time to build lesson HTML. */
"use strict";
var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); };

/* Arabic inline: clickable to hear it. */
function A(t) { return '<span class="ar say" lang="ar" dir="rtl" data-say="' + esc(t) + '">' + esc(t) + '</span>'; }
/* Arabic + English gloss chip */
function W(t, en) { return '<span class="chip">' + A(t) + '<i class="tl"></i>' + (en ? '<small>' + esc(en) + '</small>' : '') + '</span>'; }
/* Example table: rows of [ammiyah, fusha, english, note?] */
function X(rows, heads) {
  heads = heads || ["Ammiyah (Jordanian)", "Fuṣḥā", "English"];
  return '<div class="tw"><table class="ex stack"><thead><tr>' + heads.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") + '</tr></thead><tbody>' +
    rows.map(function (r) {
      return '<tr><td>' + A(r[0]) + '<i class="tl"></i>' + (r[3] ? '<small class="nt">' + r[3] + '</small>' : '') + '</td><td><span class="ar fus" lang="ar" dir="rtl">' + esc(r[1]) + '</span></td><td>' + esc(r[2]) + '</td></tr>';
    }).join("") + '</tbody></table></div>';
}
/* Conjugation table: rows of [pronoun, ammiyah form, fusha form, english] */
function CJ(rows, cap) {
  return (cap ? '<p class="cap">' + cap + '</p>' : '') + '<div class="tw"><table class="ex cj stack"><thead><tr><th>Pronoun</th><th>Ammiyah</th><th>Fuṣḥā</th><th>English</th></tr></thead><tbody>' +
    rows.map(function (r) {
      return '<tr><td><span class="ar" lang="ar" dir="rtl">' + esc(r[0]) + '</span></td><td>' + A(r[1]) + '<i class="tl"></i></td><td><span class="ar fus" lang="ar" dir="rtl">' + esc(r[2]) + '</span></td><td>' + esc(r[3]) + '</td></tr>';
    }).join("") + '</tbody></table></div>';
}
/* Formula box */
function F(title, html) { return '<div class="formula"><b>' + esc(title) + '</b><div>' + html + '</div></div>'; }
/* Tip / culture / warning boxes */
function TIP(html) { return '<div class="box tip"><b>Nashmi\'s tip</b><div>' + html + '</div></div>'; }
function CUL(html) { return '<div class="box cul"><b>Culture corner</b><div>' + html + '</div></div>'; }
function WARN(html) { return '<div class="box warn"><b>Watch out</b><div>' + html + '</div></div>'; }
function USE(html) { return '<div class="box use"><b>Use it today</b><div>' + html + '</div></div>'; }
/* Dialogue: lines of [speaker, ammiyah, english, fusha?] */
function DLG(lines, title) {
  return '<div class="dlg">' + (title ? '<p class="dlg-t">' + esc(title) + '</p>' : '') + lines.map(function (l, i) {
    return '<div class="dl ' + (i % 2 ? 'r' : 'l') + '"><span class="who">' + esc(l[0]) + '</span><div class="bub">' + A(l[1]) + '<i class="tl"></i><small>' + esc(l[2]) + '</small>' + (l[3] ? '<small class="fusl"><span class="ar" lang="ar" dir="rtl">' + esc(l[3]) + '</span></small>' : '') + '</div></div>';
  }).join("") + '</div>';
}

/* ---------- Arabic text tools ---------- */
var HARAKAT = /[ً-ْٰـ]/g;
function strip(t) { return String(t).replace(HARAKAT, ""); }
function norm(t) {
  return strip(t).replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/[^ء-ي\s]/g, " ").replace(/\s+/g, " ").trim();
}
function lev(a, b) {
  var m = a.length, n = b.length, d = [], i, j;
  for (i = 0; i <= m; i++) { d[i] = [i]; }
  for (j = 1; j <= n; j++) { d[0][j] = j; }
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
/* similarity 0..1 between spoken text and target, word-aware and lenient */
function simAr(said, target) {
  var a = norm(said).replace(/\s/g, ""), b = norm(target).replace(/\s/g, "");
  if (!a || !b) return 0;
  return Math.max(0, 1 - lev(a, b) / Math.max(a.length, b.length));
}

/* ---------- Transliteration from fully vocalised Arabic ----------
   Approximate Jordanian reading. qafMode: "g" (gāf, common Jordanian) or "'" (Ammani hamza). */
var TL_QAF = "g";
function translit(t) {
  var C = { "ء": "ʔ", "أ": "ʔ", "إ": "ʔ", "ؤ": "ʔ", "ئ": "ʔ", "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "ḥ", "خ": "kh", "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s", "ش": "sh", "ص": "ṣ", "ض": "ḍ", "ط": "ṭ", "ظ": "ẓ", "ع": "ʿ", "غ": "gh", "ف": "f", "ق": TL_QAF === "g" ? "g" : "ʔ", "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h", "و": "w", "ي": "y", "ة": "a", "ى": "a", "ا": "ā", "آ": "ʔā", "ٱ": "" };
  var V = { "َ": "a", "ِ": "i", "ُ": "u", "ً": "an", "ٍ": "in", "ٌ": "un", "ٰ": "ā" };
  var heavy = "قعحخغصضطظر";
  t = String(t).replace(/([\u064B-\u0650\u0652])\u0651/g, "\u0651$1");
  return t.split(/(\s+)/).map(function (w) {
    if (/^\s+$/.test(w) || !/[ء-ي]/.test(w)) return w;
    var al = strip(w).match(/^([وبفل]?)(?:ا)?لل[ّ]?ه([؟!،.]*)$/);
    if (al) return ({ "و": "wallāh", "ب": "billāh", "ف": "fallāh", "ل": "lillāh" }[al[1]] || "allāh") + al[2];
    var out = "", chars = Array.from(w), i, c, nx, prev = "", prevV = "";
    /* article handling: (و|ب|ع|ف|ك|ل)?ال */
    var m = strip(w).match(/^([وبعفكل]?)ال/), start = 0, skipSh = false, HT = /[\u064B-\u0652\u0670]/;
    if (m && strip(w).length > m[0].length + 1) {
      var preMap = { "و": "wi", "ب": "bi", "ع": "ʿa", "ف": "fi", "ك": "ki", "ل": "li" };
      var k = 0, seen = 0;
      while (k < chars.length && seen < m[0].length) { if (!HT.test(chars[k])) seen++; k++; }
      while (k < chars.length && HT.test(chars[k])) k++;
      var first = chars[k], sun = first !== "ل" ? (chars[k + 1] === "\u0651" || chars[k + 2] === "\u0651") : "تثدذرزسشصضطظلن".indexOf(first) > -1 && (chars[k + 1] === "\u0651" || chars[k + 2] === "\u0651");
      out = (m[1] ? preMap[m[1]] : "i") + (sun ? C[first] : "l") + "-";
      if (m[1] === "ع") out = "ʿa" + (sun ? C[first] : "l") + "-";
      skipSh = sun; start = k;
    }
    for (i = start; i < chars.length; i++) {
      c = chars[i]; nx = chars[i + 1];
      if (V[c] !== undefined) {
        if (c === "َ" && (nx === "ا" || nx === "ى")) { out += "ā"; i++; prevV = "ā"; continue; }
        if (c === "َ" && nx === "ي" && chars[i + 2] === "ْ") { out += "ē"; i += 2; prevV = "ē"; continue; }
        if (c === "َ" && nx === "و" && chars[i + 2] === "ْ") { out += "ō"; i += 2; prevV = "ō"; continue; }
        if (c === "ِ" && nx === "ي" && !/[ً-ْ]/.test(chars[i + 2] || "")) { out += "ī"; i++; prevV = "ī"; continue; }
        if (c === "ُ" && nx === "و" && !/[ً-ْ]/.test(chars[i + 2] || "")) { out += "ū"; i++; prevV = "ū"; continue; }
        out += V[c]; prevV = V[c]; continue;
      }
      if (c === "ْ" || c === "ـ") continue;
      if (c === "ّ") { if (skipSh) { skipSh = false; continue; } out += C[prev] || ""; continue; }
      if (c === "ا") { if (i === 0) continue; out += prevV ? "" : "ā"; prevV = "ā"; continue; }
      if (c === "ى") { out += prevV ? "" : "a"; continue; }
      if (c === "ة") { if (prevV && prevV.length === 1 && /[aiu]/.test(prevV)) out = out.slice(0, -1); out += heavy.indexOf(prev) > -1 ? "a" : "e"; prevV = "a"; continue; }
      if ((c === "أ" || c === "إ") && i === 0) { prev = c; prevV = ""; continue; }
      if ((c === "و" || c === "ي") && !/[ً-ّْ]/.test(nx || "") && prev && !prevV && i > 0) {
        out += c === "و" ? "ū" : "ī"; prevV = "x"; prev = c; continue;
      }
      if (C[c] !== undefined) { out += C[c]; prev = c; prevV = ""; continue; }
      out += c;
    }
    return out.replace(/ʔ(?=[^aeiouāīūēō])/g, "ʔ");
  }).join("");
}

/* stable short id from text */
function hid(s) { var h = 5381, i; s = strip(s); for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

var COURSES = {};
var BANK = {};
