/* BOLD MOTION, built from the avatar and the places.
   1. Moving between sections: a band in the current place's colour sweeps across the screen with the place name in
      big Arabic letters, and your own avatar sprints along its edge. It runs on the compositor (transform only), never
      delays the page, and is skipped for tab switches inside one group and for quick repeat taps.
   2. Earning XP: a star flies from where you are to the XP counter, which bumps, and the mascot in the top bar hops.
   3. Page titles land with a bounce and a place-coloured underline sweeps under them (CSS).
   Everything is off for people who ask their device for reduced motion. */
"use strict";

var MO = { el: null, last: 0, hub: null, avKey: "" };
function moReduced() { return RM || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
function moGroup(h) {
  var b = (h || "home").split("-")[0];
  if (typeof HUB_OF !== "undefined" && HUB_OF[b]) return HUB_OF[b];
  return ({ c: "course", l: "course", q: "course", exam: "course", s: "read" })[b] || b;
}
function moBuild() {
  if (MO.el) return MO.el;
  var d = document.createElement("div"); d.id = "swoosh"; d.setAttribute("aria-hidden", "true");
  d.innerHTML = '<div class="swb"><span class="swn"></span><span class="swa"></span></div>';
  document.body.appendChild(d); MO.el = d; return d;
}
function moSwoosh() {
  if (moReduced()) return;
  var d = moBuild(), id = plCur(), P = PL[id] || {}, A = S.av || AV0, k = JSON.stringify(A);
  d.style.setProperty("--swc", P.ink || "#7b5cff");
  d.querySelector(".swn").textContent = P.ar || "";
  if (MO.avKey !== k) { MO.avKey = k; d.querySelector(".swa").innerHTML = avatarSVG(Object.assign({}, A, { pet: "none" }), "run"); }
  /* Web Animations: starts on the compositor with no forced layout of the page that was just drawn */
  var band = d.querySelector(".swb");
  if (MO.anim) try { MO.anim.cancel(); } catch (e) { }
  d.classList.add("go");
  if (band.animate) {
    MO.anim = band.animate([{ transform: "translate3d(-110%,0,0) skewX(-14deg)" }, { transform: "translate3d(" + Math.round(innerWidth * 1.1) + "px,0,0) skewX(-14deg)" }], { duration: 620, easing: "cubic-bezier(.55,.05,.35,1)" });
    MO.anim.onfinish = function () { d.classList.remove("go"); };
  } else { clearTimeout(MO.t); MO.t = setTimeout(function () { d.classList.remove("go"); }, 700); }
}
window.addEventListener("hashchange", function () {
  var h = (location.hash || "#home").slice(1) || "home", g = moGroup(h), now = Date.now();
  var same = g === MO.hub; MO.hub = g;
  if (same || now - MO.last < 900 || document.body.classList.contains("modal-open")) { MO.last = now; return; }
  MO.last = now; requestAnimationFrame(moSwoosh);
});
MO.hub = moGroup((location.hash || "#home").slice(1) || "home");

/* XP: a star flies to the counter */
(function () {
  var _ax = addXP, lastTap = { x: innerWidth / 2, y: innerHeight * 0.6 };
  document.addEventListener("pointerdown", function (e) { lastTap = { x: e.clientX, y: e.clientY }; }, true);
  addXP = function (n, why) {
    var r = _ax.apply(this, arguments);
    try {
      if (moReduced() || !(n > 0)) return r;
      var pill = document.getElementById("pXP"), lg = document.getElementById("logo"); if (!pill) return r;
      var to = pill.getBoundingClientRect(), tx = to.left + to.width * 0.25, ty = to.top + to.height / 2;
      var s = document.createElement("div"); s.className = "xpfly"; s.innerHTML = ic("star") + '<b>+' + n + '</b>';
      s.style.left = lastTap.x + "px"; s.style.top = lastTap.y + "px";
      s.style.setProperty("--dx", (tx - lastTap.x) + "px"); s.style.setProperty("--dy", (ty - lastTap.y) + "px");
      document.body.appendChild(s);
      setTimeout(function () { s.parentNode && s.parentNode.removeChild(s); if (pill.animate) pill.animate([{ transform: "scale(1)" }, { transform: "scale(1.22)", offset: .35 }, { transform: "scale(1)" }], { duration: 450, easing: "cubic-bezier(.3,1.8,.5,1)" }); }, 720);
      var la = lg && lg.firstElementChild; if (la && la.animate) la.animate([{ transform: "none" }, { transform: "translateY(-10px) rotate(-6deg)", offset: .3 }, { transform: "scale(1.08,.92)", offset: .6 }, { transform: "none" }], { duration: 600, easing: "ease-out" });
    } catch (e) { }
    return r;
  };
})();
/* draw the sprinting avatar once while the app is idle, so the first sweep costs nothing */
(window.requestIdleCallback || function (f) { return setTimeout(f, 1200); })(function () {
  try { var d = moBuild(), A = S.av || AV0; MO.avKey = JSON.stringify(A); d.querySelector(".swa").innerHTML = avatarSVG(Object.assign({}, A, { pet: "none" }), "run"); } catch (e) { }
});
