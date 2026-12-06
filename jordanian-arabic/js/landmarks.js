/* ---------- famous places around Jordan you can travel to from the map ----------
   Facts are short and checked against the sites' own descriptions (UNESCO, the Royal Society for the Conservation of
   Nature, the Jordan Tourism Board). Each landmark has a pixel drawing, the vehicle you arrive by, four words to hear
   for its explorer stamp, and the people and animals you meet around it on the map. */
var LMX = {
  umqais: { n: "Umm Qais", ar: "أُمّ قَيْس", ll: [35.68, 32.655], v: "bus", near: "irbid", sky: "#bfe3f2", gr: "#9cb860",
    f: ["The Greco-Roman city of Gadara, one of the ten cities of the Decapolis, with a theatre built of black basalt.", "From the hilltop you look over Lake Tiberias, the Golan Heights and the Yarmouk valley."],
    w: [["أُمّ قَيْس", "Umm Qais"], ["مَسْرَح", "theatre"], ["شو هالمَنْظَر!", "What a view!"], ["آثار", "ruins, antiquities"]] },
  ajloun: { n: "Ajloun Castle", ar: "قَلْعَة عَجْلون", ll: [35.727, 32.326], v: "taxi", near: "jerash", sky: "#cfe8f4", gr: "#7fa050",
    f: ["A hilltop fortress built in 1184 to 1185 by one of Saladin's commanders, to guard the roads and the iron mines of the hills.", "Around it grow some of Jordan's last oak and pine forests."],
    w: [["قَلْعَة", "castle"], ["غابِة", "forest"], ["سَنْدِيان", "oak trees"], ["بُرْج", "tower"]] },
  umjimal: { n: "Umm al-Jimal", ar: "أُمّ الجِمال", ll: [36.37, 32.33], v: "van", near: "amman", sky: "#dde8ee", gr: "#b8a888",
    f: ["A town built almost entirely of black basalt, lived in from Roman times into the early Islamic period.", "It became a UNESCO World Heritage Site in 2024."],
    w: [["أُمّ الجِمال", "Umm al-Jimal"], ["حَجَر أَسْوَد", "black stone"], ["بيوت قَديمِة", "old houses"], ["آثار", "ruins, antiquities"]] },
  baptism: { n: "Baptism Site", ar: "المَغْطَس", ll: [35.553, 31.837], v: "van", near: "deadsea", sky: "#d4ecf4", gr: "#8fc06a",
    f: ["Bethany beyond the Jordan, on the east bank of the Jordan River, is believed to be where John the Baptist baptised Jesus.", "It has been a UNESCO World Heritage Site since 2015."],
    w: [["المَغْطَس", "the Baptism Site"], ["نَهِر الأُرْدُن", "the Jordan River"], ["مَيّ", "water"], ["هادي", "calm, quiet"]] },
  nebo: { n: "Mount Nebo", ar: "جَبَل نيبو", ll: [35.725, 31.768], v: "bike", near: "amman", sky: "#cfe6f2", gr: "#c9a26a",
    f: ["Tradition says Moses looked out over the Promised Land from this summit. A church with Byzantine mosaics stands at the top.", "On a clear day you can see the Dead Sea, the Jordan Valley, Jericho and Jerusalem."],
    w: [["جَبَل نيبو", "Mount Nebo"], ["فُسَيْفِسا", "mosaic"], ["إِطْلالِة", "viewpoint"], ["شو هالمَنْظَر!", "What a view!"]] },
  madaba: { n: "Madaba", ar: "مادَبا", ll: [35.795, 31.716], v: "taxi", near: "amman", sky: "#d8eaf2", gr: "#d6b070",
    f: ["Known as the City of Mosaics.", "The floor of St George's Church holds the Madaba Map, a 6th-century mosaic map of the Holy Land and the oldest surviving map of Jerusalem."],
    w: [["مادَبا", "Madaba"], ["خَريطَة", "map"], ["فُسَيْفِسا", "mosaic"], ["كَنيسِة", "church"]] },
  main: { n: "Ma'in Hot Springs", ar: "حَمّامات ماعين", ll: [35.62, 31.61], v: "bus", near: "deadsea", sky: "#e4eef0", gr: "#b07a4a",
    f: ["Hot mineral springs and waterfalls in a canyon below sea level, between Madaba and the Dead Sea.", "People have bathed in them since Roman times."],
    w: [["مَيّ سُخْنِة", "hot water"], ["شَلّال", "waterfall"], ["بُخار", "steam"], ["مُريح", "relaxing"]] },
  mujib: { n: "Wadi Mujib", ar: "وادي المُوجِب", ll: [35.6, 31.44], v: "walk", near: "deadsea", sky: "#cfe8f4", gr: "#c8643a",
    f: ["The Mujib Biosphere Reserve is the lowest nature reserve in the world, about 400 metres below sea level.", "In the warm months you can wade up its river through a narrow sandstone canyon."],
    w: [["وادي", "valley, canyon"], ["نَهِر", "river"], ["بِدْنا نِتْسَلَّق", "We need to climb"], ["دير بالَك!", "Watch out!"]] },
  karak: { n: "Karak Castle", ar: "قَلْعَة الكَرَك", ll: [35.705, 31.181], v: "bus", near: "deadsea", sky: "#d6e6ee", gr: "#a88458",
    f: ["A huge Crusader castle begun in the 1140s on a ridge above the town. Saladin's forces took it in 1188.", "Karak is also famous for mansaf, Jordan's national dish."],
    w: [["قَلْعَة الكَرَك", "Karak Castle"], ["مَنْسَف", "mansaf"], ["سور", "wall"], ["كْبيرِة كْتير", "very big"]] },
  dana: { n: "Dana Reserve", ar: "مَحْمِيِّة ضانا", ll: [35.61, 30.675], v: "jeep", near: "petra", sky: "#cfe6f2", gr: "#b88a5a",
    f: ["Jordan's largest nature reserve, dropping from about 1,500 metres in the mountains to the desert of Wadi Araba.", "Above it sits Dana village, an old stone village on the cliff edge."],
    w: [["مَحْمِيِّة", "nature reserve"], ["جْبال", "mountains"], ["قَرْيِة", "village"], ["ماعِز جَبَلي", "ibex, mountain goat"]] },
  shobak: { n: "Shobak Castle", ar: "قَلْعَة الشّوبَك", ll: [35.53, 30.53], v: "taxi", near: "petra", sky: "#d6eaf4", gr: "#c9a26a",
    f: ["One of the first Crusader castles in the region, built in 1115 and named Montreal, the royal mountain.", "The Shobak area is known for its apple orchards."],
    w: [["الشّوبَك", "Shobak"], ["تُفّاح", "apples"], ["تَلّة", "hill"], ["عالي", "high"]] },
  littlepetra: { n: "Little Petra", ar: "سيق البارِد", ll: [35.47, 30.4], v: "horse", near: "petra", sky: "#f0dcd2", gr: "#d99a86",
    f: ["Siq al-Barid, a Nabataean suburb a few kilometres north of Petra where trading caravans may have stopped.", "One room still has paintings of vines and birds on its ceiling, about two thousand years old."],
    w: [["سيق", "narrow canyon"], ["حْصان", "horse"], ["رْسومات", "paintings"], ["صَخِر", "rock"]] },
  azraq: { n: "Azraq Oasis", ar: "واحِة الأَزْرَق", ll: [36.82, 31.83], v: "jeep", near: "amman", sky: "#d2e8f0", gr: "#9a8a7a",
    f: ["A desert oasis where migrating birds stop to rest. Its black basalt fort was T. E. Lawrence's base in the winter of 1917 to 1918.", "The nearby Shaumari reserve brought the Arabian oryx back to Jordan."],
    w: [["واحَة", "oasis"], ["طُيور", "birds"], ["مَها", "Arabian oryx"], ["صَحْرا", "desert"]] },
  amra: { n: "Qusayr Amra", ar: "قُصَيْر عَمْرَة", ll: [36.58, 31.8], v: "camel", near: "amman", sky: "#e6eef2", gr: "#d8bb84",
    f: ["A small desert castle with a bathhouse, built by the Umayyads in the early 8th century.", "Its walls are covered in paintings, and its dome shows the night sky with the signs of the zodiac. A UNESCO World Heritage Site since 1985."],
    w: [["قَصِر", "palace, castle"], ["قُبِّة", "dome"], ["رْسومات", "paintings"], ["نُجوم", "stars"]] }
};
var LMX_ORDER = ["umqais", "ajloun", "umjimal", "baptism", "nebo", "madaba", "main", "mujib", "karak", "dana", "shobak", "littlepetra", "azraq", "amra"];

/* pixel drawings, in the same style and palette as the city landmarks (js/atlas.js) */
var LMX_ART = {
  umqais: [34, 24, function (g) { g.r(0, 0, 12, 3, "#7fd6e4"); g.dith(0, 0, 12, 3, "#4fbad0");
    g.dome(17, 22, 16, 11, "#4a4a55"); [15, 12, 9, 6].forEach(function (r, i) { for (var x = -r; x <= r; x++) { var y = Math.round(Math.sqrt(1 - (x / r) * (x / r)) * r * 0.68); g.p(17 + x, 22 - y, i % 2 ? "#6a6a78" : "#7c7c8a"); } });
    g.r(5, 20, 24, 3, "#8a8a96"); g.r(5, 20, 24, 1, "#a2a2ae"); [1, 31].forEach(function (x, i) { g.r(x, 6 + i * 3, 2, 17 - i * 3, "#55555f"); g.r(x - 1, 5 + i * 3, 4, 1, "#6a6a78"); }); g.r(0, 23, 34, 1, "#2a2a32"); }],
  ajloun: [36, 28, function (g) { g.dome(18, 28, 18, 9, "#7fa050"); g.dith(2, 21, 32, 7, "#6a8f42");
    [[3, 22], [7, 24], [29, 23], [33, 25], [12, 25]].forEach(function (t) { g.disc(t[0], t[1], 2, "#3f7a45"); g.p(t[0], t[1] - 2, "#5a9a58"); });
    g.r(9, 8, 18, 12, "#c8b088"); g.dith(9, 9, 18, 11, "#b89c74"); for (var x = 9; x < 27; x += 3) g.r(x, 6, 2, 2, "#c8b088");
    g.r(6, 4, 6, 16, "#d1bb92"); g.r(24, 5, 6, 15, "#d1bb92"); [6, 24].forEach(function (x) { for (var k = 0; k < 6; k += 2) g.r(x + k, 2 + (x > 10 ? 1 : 0), 1, 2, "#d1bb92"); });
    g.r(16, 13, 4, 7, "#5a4030"); g.dome(18, 13, 2, 2, "#5a4030"); g.r(8, 9, 1, 3, "#3a2a20"); g.r(27, 10, 1, 3, "#3a2a20"); atFlag(g, 30, 0); }],
  umjimal: [34, 24, function (g) { g.r(0, 22, 34, 2, "#9a8a7a");
    var blk = function (x, y, w, h) { g.r(x, y, w, h, "#3d3d46"); for (var yy = y + 2; yy < y + h; yy += 3) g.hl(x, x + w - 1, yy, "#2c2c34"); g.r(x, y, w, 1, "#55555f"); };
    blk(1, 11, 10, 11); blk(13, 3, 8, 19); blk(23, 9, 10, 13);
    g.r(15, 6, 4, 4, "#cfe6f2"); g.dome(17, 6, 2, 2, "#cfe6f2"); g.r(15, 13, 4, 5, "#cfe6f2"); g.dome(17, 13, 2, 2, "#cfe6f2");
    g.r(4, 14, 3, 5, "#cfe6f2"); g.dome(5, 14, 1, 1, "#cfe6f2"); g.r(26, 13, 4, 9, "#2c2c34"); g.dome(28, 13, 2, 2, "#2c2c34"); g.r(0, 23, 34, 1, "#2a2a32"); }],
  baptism: [34, 26, function (g) { g.r(0, 18, 34, 8, "#8fc06a"); g.poly([[0, 22], [12, 19], [34, 23], [34, 26], [0, 26]], "#4fa6c8"); g.dith(0, 22, 34, 4, "#7fd0e4");
    for (var x = 1; x < 14; x += 2) g.vl(x, 13 + (x % 3), 20, x % 4 ? "#5a9a3a" : "#7fbf52");
    g.r(18, 10, 13, 10, "#f1e6cc"); g.dith(18, 11, 13, 9, "#e6d6b2"); g.dome(24, 10, 5, 4, "#e7c03a"); g.p(23, 7, "#fff3a0"); g.vl(24, 2, 5, "#e7c03a"); g.hl(23, 25, 3, "#e7c03a");
    g.r(23, 14, 3, 6, "#8a5a2b"); g.dome(24, 14, 1, 1, "#8a5a2b"); g.r(19, 12, 2, 3, "#5f8aa6"); g.r(28, 12, 2, 3, "#5f8aa6"); }],
  nebo: [30, 30, function (g) { g.dome(15, 30, 15, 9, "#c9a26a"); g.dith(1, 23, 28, 7, "#b48d58");
    g.r(19, 19, 10, 6, "#e9dcc0"); g.r(19, 19, 10, 1, "#f6ecd6"); g.poly([[18, 19], [24, 15], [30, 19]], "#d8c8a4"); g.r(22, 21, 2, 4, "#8a5a2b");
    g.vl(10, 2, 24, "#8a8a96"); g.vl(11, 2, 24, "#6a6a78"); g.hl(6, 15, 6, "#8a8a96");
    [[8, 9], [12, 11], [8, 13], [12, 15], [8, 17], [12, 19]].forEach(function (p, i, a) { if (i) g.line(a[i - 1][0], a[i - 1][1], p[0], p[1], "#c08a3a"); }); g.p(7, 8, "#c08a3a"); g.p(6, 8, "#7a4a1a"); }],
  madaba: [32, 26, function (g) { g.r(1, 6, 30, 19, "#e9dcc0"); for (var x = 1; x < 31; x += 2) { g.p(x, 6, ["#c8322f", "#2f5a8a", "#e7c03a"][x % 3]); g.p(x + 1, 24, ["#2f9a54", "#c8322f", "#2f5a8a"][x % 3]); } for (var y = 6; y < 25; y += 2) { g.p(1, y, "#c8322f"); g.p(30, y, "#2f5a8a"); }
    g.dith(3, 8, 26, 15, "#d8c8a4"); g.line(18, 8, 19, 15, "#3f8fb0"); g.line(19, 15, 18, 19, "#3f8fb0"); g.ell(23, 18, 3, 4, "#4fbad0");
    g.ell(9, 16, 5, 3, "#d8a64a"); g.p(7, 15, "#c8322f"); g.p(10, 16, "#c8322f"); g.p(9, 14, "#c8322f"); g.p(12, 17, "#2f5a8a"); g.r(5, 20, 4, 1, "#2f9a54"); g.r(25, 10, 3, 1, "#2f9a54");
    g.r(11, 0, 10, 6, "#f1e6cc"); g.poly([[10, 1], [16, -3], [22, 1]], "#c8a06a"); g.r(15, 3, 2, 3, "#8a5a2b"); }],
  main: [30, 30, function (g) { g.r(0, 0, 30, 30, "#b07a4a"); g.dith(0, 0, 30, 30, "#9a6a3e"); for (var k = 0; k < 6; k++) g.vl(3 + k * 5, 2 + k % 3 * 3, 24, "#e3a44a");
    g.r(11, 2, 8, 23, "#bfeff6"); for (var y = 3; y < 25; y += 3) g.hl(11, 18, y, "#ffffff"); g.vl(12, 2, 25, "#8fdcea"); g.vl(17, 2, 25, "#8fdcea");
    g.ell(15, 27, 13, 3, "#6fd0e0"); g.dith(3, 25, 24, 4, "#9fe4ee"); [[9, 20], [21, 18], [14, 23]].forEach(function (p) { g.disc(p[0], p[1], 2, "#f4fbfc"); g.p(p[0] + 1, p[1] - 3, "#f4fbfc"); }); }],
  mujib: [28, 32, function (g) { g.r(0, 0, 28, 32, "#bfe3f2"); g.poly([[0, 0], [11, 0], [9, 12], [12, 22], [9, 32], [0, 32]], "#c8643a"); g.poly([[28, 0], [17, 0], [19, 10], [16, 22], [19, 32], [28, 32]], "#b4552e");
    for (var y = 2; y < 32; y += 3) { g.hl(0, 7 + (y % 5), y, "#d97a48"); g.hl(21 - (y % 4), 27, y, "#9a4426"); }
    g.poly([[9, 32], [12, 22], [16, 22], [19, 32]], "#4fbad0"); g.dith(10, 24, 8, 8, "#8fdcea"); g.vl(14, 12, 21, "#fff3c0"); }],
  karak: [40, 26, function (g) { g.dome(20, 26, 20, 7, "#a88458"); g.dith(1, 20, 38, 6, "#957248");
    g.r(3, 9, 34, 12, "#b89a6a"); g.dith(3, 10, 34, 11, "#a88a5a"); for (var x = 3; x < 37; x += 3) g.r(x, 7, 2, 2, "#b89a6a");
    g.r(1, 4, 7, 17, "#c2a474"); g.r(32, 6, 7, 15, "#c2a474"); g.r(16, 5, 8, 4, "#c2a474"); for (var a = 6; a < 32; a += 5) { g.r(a, 15, 3, 6, "#4a3424"); g.dome(a + 1, 15, 1, 1, "#4a3424"); }
    g.r(3, 7, 1, 3, "#3a2a20"); g.r(35, 9, 1, 3, "#3a2a20"); g.r(19, 6, 2, 2, "#3a2a20"); }],
  dana: [34, 28, function (g) { g.poly([[0, 28], [0, 12], [8, 6], [14, 10], [22, 3], [34, 11], [34, 28]], "#b88a5a"); g.poly([[0, 28], [0, 18], [10, 14], [20, 17], [34, 15], [34, 28]], "#c9703a"); g.dith(0, 18, 34, 10, "#b45e30");
    [[4, 14, 6, 5], [11, 12, 5, 6], [17, 14, 6, 5], [24, 12, 5, 6]].forEach(function (b) { g.r(b[0], b[1], b[2], b[3], "#e6d2aa"); g.r(b[0], b[1], b[2], 1, "#f4e6c4"); g.r(b[0] + 1, b[1] + 2, 1, 2, "#5a4030"); });
    g.r(0, 26, 34, 2, "#8fc06a"); g.p(29, 21, "#7a6a5a"); g.p(30, 21, "#7a6a5a"); g.vl(29, 22, 23, "#7a6a5a"); }],
  shobak: [30, 30, function (g) { g.poly([[0, 30], [15, 11], [30, 30]], "#c9a26a"); g.dith(4, 18, 22, 12, "#b48d58");
    g.r(8, 5, 14, 9, "#d8c29a"); for (var x = 8; x < 22; x += 3) g.r(x, 3, 2, 2, "#d8c29a"); g.r(17, 1, 5, 13, "#e2cea6"); g.r(12, 9, 3, 5, "#5a4030"); g.r(19, 4, 1, 2, "#3a2a20");
    [[4, 25], [25, 26]].forEach(function (t) { g.disc(t[0], t[1], 3, "#4f8f45"); g.p(t[0] - 1, t[1] - 1, "#e0312b"); g.p(t[0] + 1, t[1], "#e0312b"); g.vl(t[0], t[1] + 2, t[1] + 4, "#6b4a30"); }); }],
  littlepetra: [30, 26, function (g) { g.r(0, 0, 30, 26, "#d99a86"); g.dith(0, 0, 30, 26, "#c77f6c"); for (var y = 1; y < 26; y += 4) g.hl(0, 29, y, "#e2a894");
    g.r(8, 6, 14, 14, "#e8b4a0"); g.poly([[7, 7], [15, 2], [23, 7]], "#e8b4a0"); [9, 13, 17, 20].forEach(function (x) { g.r(x, 8, 1, 11, "#f3cdbb"); }); g.r(13, 12, 4, 8, "#7a3a2e");
    for (var s = 0; s < 4; s++) g.r(11 - s, 20 + s, 8 + s * 2, 1, "#f3cdbb"); }],
  azraq: [36, 24, function (g) { g.r(0, 18, 36, 6, "#9a8a7a"); g.ell(13, 19, 11, 3, "#4fbad0"); g.dith(4, 18, 18, 3, "#8fdcea");
    for (var x = 2; x < 25; x += 3) g.vl(x, 14 + (x % 2), 17, "#5a9a3a");
    [[6, 4], [18, 6]].forEach(function (p) { g.line(p[0], 17, p[0] + 1, p[1] + 2, "#8a5a2b"); var X = p[0] + 1, Y = p[1]; g.line(X, Y, X - 5, Y + 3, "#2f9a54"); g.line(X, Y, X + 5, Y + 3, "#2f9a54"); g.line(X, Y, X - 3, Y - 3, "#4cc25a"); g.line(X, Y, X + 4, Y - 2, "#4cc25a"); });
    g.r(25, 9, 10, 10, "#3d3d46"); for (var y = 11; y < 19; y += 3) g.hl(25, 34, y, "#2c2c34"); g.r(25, 9, 10, 1, "#55555f"); g.r(28, 14, 3, 5, "#1d1d22"); }],
  amra: [32, 22, function (g) { g.r(0, 20, 32, 2, "#d8bb84");
    g.r(3, 10, 24, 10, "#e2c896"); g.dith(3, 11, 24, 9, "#d4b680"); g.dome(8, 10, 5, 4, "#d8bc8a"); g.dome(15, 10, 5, 4, "#cfb07c"); g.dome(22, 10, 5, 4, "#d8bc8a"); g.dome(25, 6, 2, 2, "#cfb07c");
    g.r(13, 14, 4, 6, "#6b4a30"); g.dome(15, 14, 2, 2, "#6b4a30"); g.r(6, 13, 2, 3, "#6b4a30"); g.r(22, 13, 2, 3, "#6b4a30");
    g.disc(29, 13, 3, "#6a8f42"); g.p(28, 12, "#8ab05a"); g.vl(29, 16, 19, "#6b4a30"); }]
};
function atLmx(id) { var d = LMX_ART[id]; return atSpr("lx-" + id, d[0], d[1], d[2]); }

/* the people and animals you meet on the map: [lon, lat, look or animal, metres to wander, seconds per walk] */
var ATL_FOLK = [
  [36.02, 31.9, { head: "hatta", top: "thobe", topC: "#f4f1ea", bottom: "sirwal", fh: "mustache", skin: 2 }, 0.06, 18],
  [35.93, 32.6, { head: "grad", headC: "#262844", top: "yu", hair: "long", skin: 1 }, 0.05, 16],
  [35.96, 32.25, { head: "roman", top: "armor", bottom: "skirt", skin: 2 }, 0.05, 14],
  [35.06, 29.44, { head: "mask", top: "wetsuit", bottom: "shorts", skin: 3 }, 0.04, 15],
  [35.5, 29.63, { head: "bedouin", top: "farwa", bottom: "sirwal", fh: "beard", skin: 3 }, 0.05, 19],
  [35.52, 30.27, { head: "sunhat", top: "explorer", acc: "backpack", hair: "ponytail", skin: 1 }, 0.05, 17],
  [35.82, 29.52, { head: "space", top: "space", skin: 2 }, 0.04, 20],
  [35.78, 31.2, { head: "shemagh", top: "thobe", topC: "#e8e2d4", fh: "beard", skin: 3 }, 0.04, 16],
  [35.75, 31.73, { head: "cap", top: "tshirt", topC: "#ff8a1f", bottom: "shorts", acc: "camera", skin: 0 }, 0.04, 15],
  [35.65, 31.43, { head: "cap", headC: "#2f5a8a", top: "wetsuit", acc: "backpack", skin: 1 }, 0.04, 14],
  [35.67, 30.71, { head: "sunhat", top: "jacket", topC: "#2f9a54", acc: "backpack", skin: 2 }, 0.05, 18],
  [36.9, 31.77, { head: "cap", top: "jacket", topC: "#7a6a4a", acc: "camera", fh: "beard", skin: 1 }, 0.05, 17],
  [35.75, 32.67, { head: "hijab", headC: "#7b5cff", top: "abaya", topC: "#3a3d6e", skin: 1 }, 0.04, 16],
  [35.8, 32.36, { head: "hijab", headC: "#ff3d8b", top: "jacket", topC: "#ffd23f", acc: "backpack", skin: 2 }, 0.04, 15],
  [36.13, 32.43, { head: "hatta", top: "thobe", topC: "#c9b48a", fh: "mustache", skin: 3 }, 0.05, 22]
];
var ATL_FAUNA = [
  [35.63, 30.63, "ibex", 0.05, 16], [35.56, 31.39, "ibex", 0.04, 13], [36.95, 31.68, "oryx", 0.07, 20], [35.62, 29.7, "oryx", 0.05, 18],
  [35.36, 30.3, "horse", 0.05, 14], [35.52, 30.42, "horse", 0.03, 12], [36.2, 32.48, "sheep", 0.05, 20], [35.85, 29.38, "fox", 0.05, 15]
];
