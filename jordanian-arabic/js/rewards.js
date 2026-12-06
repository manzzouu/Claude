/* ---------- rewards: the loop that brings you back ----------
   1. Daily login calendar: 7 days of growing rewards, day 7 is a chest. Miss a day and it starts again at day 1.
   2. Coins burst out of whatever paid them and fly into the coin counter.
   3. A level bar under the XP counter shows how close the next rank is.
   4. Lucky drops: finishing a lesson or mission sometimes drops a mystery gift (up to 3 a day).
   5. The streak flame grows at 3 and 7 days. */
var LOGIN_REW = [10, 15, 20, 25, 30, 40, 100];

function loginState() {
  var t = today(), L = S.login || { day: 0, last: "" };
  if (L.last === t) return { claimed: true, day: L.day };
  var gap = L.last ? dnum(t) - dnum(L.last) : 99;
  return { claimed: false, day: gap === 1 ? (L.day % 7) + 1 : 1 };
}
function untilMidnight() { var d = new Date(), m = new Date(d); m.setHours(24, 0, 0, 0); var s = Math.max(0, Math.round((m - d) / 60000)); return Math.floor(s / 60) + "h " + (s % 60) + "m"; }

function rwTiles(st, big) {
  return '<div class="rwt' + (big ? " big" : "") + '">' + LOGIN_REW.map(function (c, i) {
    var d = i + 1, cls = d < st.day || (st.claimed && d === st.day) ? "got" : d === st.day ? "now" : "soon";
    return '<div class="rwd ' + cls + (d === 7 ? " chest" : "") + '" data-rwd="' + d + '"><small>Day ' + d + '</small>' +
      (d === 7 ? '<span class="rwc">' + chestSVG(cls === "got") + '</span>' : '<span class="rwc">' + ic("coin") + '</span>') +
      '<b>' + (cls === "got" ? ic("check") : "+" + c) + '</b></div>';
  }).join("") + '</div>';
}
function dailyStrip() {
  var st = loginState();
  return '<div class="card rwstrip' + (st.claimed ? "" : " ready") + '" id="rwStrip"><div class="rwhd"><span class="ribbon">Daily rewards</span>' +
    (st.claimed ? '<span class="mut">Next: <b>+' + LOGIN_REW[st.day % 7] + ' coins</b> in ' + untilMidnight() + '</span>' : '<button class="btn grn sm" id="rwOpen">' + ic("gift") + 'Claim day ' + st.day + '</button>') + '</div>' +
    rwTiles(st) + '</div>';
}

var RW_SHOWN = false;
function dailyModal() {
  var st = loginState(); if (st.claimed) return;
  RW_SHOWN = true;
  var amt = LOGIN_REW[st.day - 1];
  var m = modal('<div class="rwmod"><span class="ribbon big">Daily reward</span><p class="rwsub">Day ' + st.day + ' of 7. Come back every day: the rewards grow, and day 7 is a chest. Miss a day and you start again from day 1.</p>' +
    rwTiles(st, true) + '<div class="row" style="justify-content:center"><button class="btn grn big" id="rwClaim">' + ic("gift") + 'Claim +' + amt + ' coins</button></div></div>');
  FX.play("pop");
  $("#rwClaim").onclick = function () {
    var b = this; b.classList.add("claimed"); b.innerHTML = ic("check") + "Claimed!";
    var tile = m.el.querySelector('[data-rwd="' + st.day + '"]');
    S.login = { day: st.day, last: today() };
    if (st.day === 7) {
      var c = tile.querySelector(".rwc"); c.innerHTML = chestSVG(true, "pop"); confetti(90); FX.play("level"); buzz(HAPT.chest);
      setTimeout(function () { addXP(30, "weekly chest"); }, 600);
    } else { FX.play("win"); buzz(HAPT.claim); }
    tile.classList.remove("now"); tile.classList.add("got", "just");
    coinBurst(tile, amt, function () { coins(amt, "daily reward"); });
    save();
    setTimeout(function () { m.close(); var s = $("#rwStrip"); if (s) s.outerHTML = dailyStrip(); }, 1500);
  };
}

/* coins fly from a source element into the coin counter */
function coinBurst(from, n, done) {
  var to = $("#pCoin") || $("#pXP");
  if (!from || !to || RM) { if (done) done(); return; }
  var a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  var x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + 16, y1 = b.top + b.height / 2;
  var k = Math.min(12, 4 + Math.round(n / 6)), arrived = 0;
  for (var i = 0; i < k; i++) (function (i) {
    var c = document.createElement("span"); c.className = "cfp"; c.innerHTML = ic("coin");
    c.style.left = x0 + "px"; c.style.top = y0 + "px"; document.body.appendChild(c);
    var ang = Math.random() * Math.PI * 2, r = 30 + Math.random() * 50, mx = Math.cos(ang) * r, my = Math.sin(ang) * r - 20;
    var an = c.animate([
      { transform: "translate(-50%,-50%) scale(.4)", opacity: 0 },
      { transform: "translate(calc(-50% + " + mx + "px),calc(-50% + " + my + "px)) scale(1.1)", opacity: 1, offset: 0.3 },
      { transform: "translate(calc(-50% + " + (x1 - x0) + "px),calc(-50% + " + (y1 - y0) + "px)) scale(.6)", opacity: 1 }
    ], { duration: 650 + i * 45, delay: i * 35, easing: "cubic-bezier(.5,0,.75,.4)", fill: "forwards" });
    an.onfinish = function () {
      c.remove(); arrived++;
      if (arrived === 1 || arrived % 3 === 0) FX.play("tick");
      to.classList.remove("bump"); void to.offsetWidth; to.classList.add("bump");
      if (arrived === k && done) done();
    };
  })(i);
}

/* lucky drop: a mystery gift after a lesson or mission, at most 3 a day */
var LUCK = [5, 5, 10, 10, 10, 15, 15, 25, 25, 50];
function luckyDrop() {
  var t = today(); S.lucky = S.lucky && S.lucky.d === t ? S.lucky : { d: t, n: 0 };
  if (S.lucky.n >= 3 || $("#lucky")) return;
  S.lucky.n++; save();
  var g = document.createElement("button"); g.id = "lucky"; g.className = "lucky"; g.setAttribute("aria-label", "Lucky drop: tap to open");
  g.innerHTML = '<span class="lk-ic">' + ic("gift") + '</span><span class="lk-t"><b>Lucky drop!</b><small>Tap to open</small></span>';
  document.body.appendChild(g);
  FX.play("badge"); buzz(HAPT.badge);
  var gone = setTimeout(function () { g.classList.add("out"); setTimeout(function () { g.remove(); }, 300); }, 25000);
  g.onclick = function () {
    clearTimeout(gone); g.disabled = true;
    var n = LUCK[Math.floor(Math.random() * LUCK.length)];
    g.classList.add("open"); g.querySelector(".lk-t").innerHTML = '<b>+' + n + ' coins</b><small>' + (n >= 25 ? "Jackpot!" : "Nice!") + '</small>';
    FX.play(n >= 25 ? "level" : "win"); buzz(HAPT.claim); if (n >= 25) confetti(60);
    coinBurst(g, n, function () { coins(n, "lucky drop"); });
    setTimeout(function () { g.classList.add("out"); setTimeout(function () { g.remove(); }, 300); }, 1600);
  };
}
var _addXPRw = addXP;
addXP = function (n, why) {
  var r = _addXPRw.apply(this, arguments);
  if (n >= 15 && S.onb && Math.random() < 0.3) setTimeout(luckyDrop, 1400);
  return r;
};

/* HUD: level bar under XP, flame tiers */
var _barRw = bar;
bar = function () {
  _barRw.apply(this, arguments);
  try {
    var x = $("#pXP"); if (x && !x.querySelector(".xpb")) { var p = (S.xp % RANK_XP) / RANK_XP * 100; x.insertAdjacentHTML("beforeend", '<i class="xpb" aria-hidden="true"><i style="width:' + Math.max(4, p).toFixed(0) + '%"></i></i>'); x.title = (RANK_XP - S.xp % RANK_XP) + " XP to the next rank"; }
    var f = $("#pStreak"), sk = streak(); if (f) { f.classList.toggle("hot", sk >= 3); f.classList.toggle("blaze", sk >= 7); }
  } catch (e) { }
};

/* home: daily strip under the hero, and the calendar pops up once a day */
var _homeRw = VIEWS.home, _homeRwA = VIEWS.home.after;
VIEWS.home = function () {
  var h = _homeRw.apply(this, arguments), cut = h.indexOf('<div class="card mnext');
  return cut > 0 ? h.slice(0, cut) + dailyStrip() + h.slice(cut) : h + dailyStrip();
};
VIEWS.home.after = function () {
  if (_homeRwA) _homeRwA.apply(this, arguments);
  if (S.onb && !RW_SHOWN && !loginState().claimed) setTimeout(function () { if (!$("#modalRoot").innerHTML && !document.getElementById("tour") && (location.hash || "#home") === "#home") dailyModal(); }, 900);
};
document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#rwOpen")) dailyModal(); });
