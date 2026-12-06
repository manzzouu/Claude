/* ---------- swipe back: drag from the left edge to go to the previous page ----------
   Works like the iPhone back gesture: put a finger on the left edge and pull right. The page follows the finger,
   the previous page slides in underneath with a slight parallax and shade, and letting go past the halfway point
   (or with a quick flick) completes the move; otherwise the page springs back. Normal Back also restores the
   scroll position of the page you return to. */
(function () {
  var STK = [], CUR = location.hash || "#home", AFTER = null, MAXS = 15;
  var baseRoute = _routeBase;
  _routeBase = function () {
    var h = location.hash || "#home", from = CUR, back = false, snap = null;
    if (h !== from) {
      back = STK.length > 0 && STK[STK.length - 1].h === h;
      if (back) snap = STK.pop();
      else if (MAIN.firstElementChild) {
        STK.push({ h: from, node: MAIN.firstElementChild.cloneNode(true), y: window.scrollY });
        if (STK.length > MAXS) STK.shift();
      }
    }
    CUR = h;
    if (window.SWIPEBACK) SWIPEBACK.wasBack = back;
    var r = baseRoute.apply(this, arguments);
    if (back && snap && snap.y) window.scrollTo(0, snap.y);
    if (AFTER) { var f = AFTER; AFTER = null; f(); }
    return r;
  };

  var EDGE = 26, D = null, U = null, SH = null, W = 0, busy = false, ROOT = document.documentElement;
  function blocked(t) {
    if (!STK.length || busy) return true;
    if (document.body.classList.contains("nav-open")) return true;
    var mr = document.getElementById("modalRoot"); if (mr && mr.childElementCount) return true;
    if (document.getElementById("tour")) return true;
    var pop = document.getElementById("pop"); if (pop && pop.style.display && pop.style.display !== "none") return true;
    if (t && t.closest && t.closest("input[type=range], textarea, [data-noswipe], canvas")) return true;
    return false;
  }
  function begin() {
    var top = STK[STK.length - 1], r = MAIN.getBoundingClientRect(), mainTop = r.top + window.scrollY;
    W = Math.max(1, window.innerWidth);
    U = document.createElement("div"); U.className = "sbU"; U.setAttribute("aria-hidden", "true");
    U.style.left = r.left + "px"; U.style.width = r.width + "px";
    var inner = document.createElement("div"); inner.className = "sbIn";
    inner.style.transform = "translate3d(0," + Math.round(mainTop - top.y) + "px,0)";
    inner.appendChild(top.node);
    SH = document.createElement("i"); SH.className = "sbShade";
    U.appendChild(inner); U.appendChild(SH);
    document.body.appendChild(U);
    ROOT.classList.add("sbDrag");
    MAIN.classList.add("sbTop");
  }
  function paint(dx) {
    var p = Math.max(0, Math.min(1, dx / W));
    MAIN.style.transform = "translate3d(" + Math.round(dx) + "px,0,0)";
    U.style.transform = "translate3d(" + Math.round(-0.3 * W * (1 - p)) + "px,0,0)";
    SH.style.opacity = String(0.28 * (1 - p));
  }
  function clear() {
    MAIN.style.transition = MAIN.style.transform = "";
    MAIN.classList.remove("sbTop"); ROOT.classList.remove("sbDrag");
    if (U && U.parentNode) U.parentNode.removeChild(U);
    U = SH = null; busy = false;
  }
  function finish(ok, v) {
    busy = true;
    var ms = Math.round(Math.max(160, Math.min(320, ok && v > 0.6 ? 220 : 300)));
    var ease = "transform " + ms + "ms cubic-bezier(.2,.8,.2,1)";
    MAIN.style.transition = ease; U.style.transition = ease; SH.style.transition = "opacity " + ms + "ms linear";
    requestAnimationFrame(function () {
      paint(ok ? W : 0);
      setTimeout(function () {
        if (!ok) return clear();
        var target = STK[STK.length - 1].h, before = location.hash || "#home";
        var vt = window.VT_OK; window.VT_OK = false;
        AFTER = function () { clear(); window.VT_OK = vt; };
        history.back();
        /* if there was no matching history entry, go there directly */
        setTimeout(function () { if (AFTER && (location.hash || "#home") === before) location.hash = target; }, 280);
        setTimeout(function () { if (AFTER) { AFTER(); AFTER = null; } }, 1200);
      }, ms + 10);
    });
  }

  document.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { D = null; return; }
    var t = e.touches[0];
    if (t.clientX > EDGE || blocked(e.target)) { D = null; return; }
    D = { x0: t.clientX, y0: t.clientY, lock: 0, dx: 0, hist: [[t.clientX, e.timeStamp || performance.now()]] };
  }, { passive: true });

  document.addEventListener("touchmove", function (e) {
    if (!D) return;
    var t = e.touches[0], dx = t.clientX - D.x0, dy = t.clientY - D.y0;
    if (!D.lock) {
      if (Math.abs(dx) > 10 && dx > 0 && Math.abs(dx) > 1.2 * Math.abs(dy)) { D.lock = 1; D.x0 = t.clientX - 1; begin(); }
      else if (Math.abs(dy) > 10 || dx < -10) { D = null; return; }
      else return;
    }
    if (e.cancelable) e.preventDefault();
    D.dx = Math.max(0, t.clientX - D.x0);
    D.hist.push([t.clientX, e.timeStamp || performance.now()]); if (D.hist.length > 5) D.hist.shift();
    paint(D.dx);
  }, { passive: false });

  function end() {
    if (!D) return;
    var d = D; D = null;
    if (!d.lock) return;
    var h = d.hist, a = h[0], b = h[h.length - 1], dt = Math.max(1, b[1] - a[1]), v = (b[0] - a[0]) / dt;
    var ok = d.dx > W * 0.5 || (v > 0.35 && d.dx > 24);
    if (v < -0.2) ok = false;
    finish(ok, v);
  }
  document.addEventListener("touchend", end);
  document.addEventListener("touchcancel", function () { if (D && D.lock) { D = null; finish(false, 0); } else D = null; });

  window.SWIPEBACK = { depth: function () { return STK.length; }, isBack: function (h) { return STK.length > 0 && STK[STK.length - 1].h === h; } };
})();
