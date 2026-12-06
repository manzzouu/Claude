/* BOLD MOTION, built from the avatar and the places.
   1. (removed: the sweep between sections)
   2. Earning XP: a star flies from where you are to the XP counter, which bumps, and the mascot in the top bar hops.
   3. Page titles land with a bounce and a place-coloured underline sweeps under them (CSS).
   Everything is off for people who ask their device for reduced motion. */
"use strict";

function moReduced() { return RM || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
/* the full-screen sweep between sections was removed at the user's request: pages change with no overlay */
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
