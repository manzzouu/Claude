/* WORLD: the Jordan Journey engine. Layered street scenes (drawn in art.js and places.js), seasons and weather,
   actors crossing the scene, place sounds and music, the journey map, travel cards, and the game modes:
   Word Run, Street Talk and the passport. */
"use strict";
var WH = 300;

/* ---------- actors that cross the scene ---------- */
function birdsSVG(c) { return '<svg viewBox="0 0 90 40">' + [[10, 20], [34, 10], [58, 24], [76, 12]].map(function (p, i) { return '<g class="wflap" style="animation-delay:' + i * 0.12 + 's">' + Ln("M" + (p[0] - 8) + " " + p[1] + "q4 -6 8 0q4 -6 8 0", c || K, 2.6) + '</g>'; }).join("") + '</svg>'; }
function shootSVG() { return '<svg viewBox="0 0 120 60" class="wshoot"><path d="M4 4L110 54" stroke="url(#gshoot)" stroke-width="3" stroke-linecap="round"/>' + C(110, 54, 3, "#fff", 0) + '</svg>'; }
function fishSVG() { var o = '<svg viewBox="0 0 120 40">'; [[14, 14, "#ffd23f"], [44, 26, "#ff8a1f"], [70, 12, "#1fd1c1"], [96, 24, "#ff3d8b"]].forEach(function (f) { o += P("M" + (f[0] - 10) + " " + f[1] + "q10 -9 20 0q-10 9 -20 0z", f[2], 1.8) + P("M" + (f[0] - 10) + " " + f[1] + "l-6 -5v10z", f[2], 1.6) + C(f[0] + 5, f[1] - 1, 1.2, K, 0); }); return o + '</svg>'; }
function sailSVG() { return '<svg viewBox="0 0 80 70">' + P("M10 54h60l-8 10h-44z", "#f4f1ea", 2.4) + Ln("M40 54V6", K, 2.4) + P("M42 8l26 42h-26z", "#ff3d8b", 2.2) + P("M38 14l-22 36h22z", "#fff6ea", 2.2) + '</svg>'; }
function petWalk(id) { return '<svg viewBox="0 -4 70 58">' + petArt(id) + '</svg>'; }
function cartSVG(c, rider) {
  return '<svg viewBox="0 0 170 74"><g transform="translate(92 14) scale(1.05)">' + petArt("horse") + '</g>' + Ln("M60 46l40 -6", K, 2.6) +
    P("M8 26h56v22h-56z", c, 2.6) + P("M4 26q32 -20 64 0z", "#ffd23f", 2.4) + (rider ? npcAt(36, 30, rider, 0.6) : "") + wheel(22, 54, 13) + wheel(52, 56, 10) + '</svg>';
}
function caravanSVG() { return '<svg viewBox="0 0 200 70"><g transform="translate(0 8)">' + petArt("camel") + '</g><g transform="translate(70 8)">' + petArt("camel") + '</g>' + npcAt(165, 66, { head: "bedouin", skin: 3, top: "#5a4a3a", robe: 1 }, 1.05) + '</svg>'; }
function walker(o) { return npcWalkSVG(o).replace('viewBox="0 -4 120 164"', 'viewBox="11 -4 98 164"'); }
/* svg, direction, seconds, delay, bottom y and width (design units) */
function A_(svg, dir, dur, del, y, w) { return { s: svg, d: dir, t: dur, l: del, y: y, w: w }; }

/* ---------- the places ---------- */
var PL = {
  amman: { n: "Amman", ar: "عَمّان", track: "bayati", snowy: 1, leafy: 1, tw: [1600, 1600, 1920], L: [ammanFar, ammanSky, ammanStreet], ink: "#d8262c",
    sky: "linear-gradient(180deg,#4f8fe8 0%,#8ec3f2 45%,#ffd1b0 82%,#ffb59a 100%)",
    A: function () { return [A_(car({ c: "#ffd23f", taxi: 1 }), "ltr", 8, 0, 292, 110), A_(car({ c: "#f4f1ea", kind: "van", stripe: "#2f9a4a" }), "rtl", 11, 4, 292, 110), A_(walker({ head: "hijab", hc: "#7b5cff", skin: 1, top: "#ff3d8b", item: "bag" }), "ltr", 34, 6, 258, 30), A_(walker({ head: "shemagh", skin: 3, top: "#5a4a3a", robe: 1, item: "coffee" }), "rtl", 22, 12, 258, 30), A_(birdsSVG(), "ltr", 24, 2, 80, 70)]; },
    say: "Amman is built on hills: limestone houses stack up like boxes, with water tanks and satellite dishes on every roof. Downtown has the Roman theatre, the Citadel above it, and knafeh and falafel shops on every corner.",
    words: [["عَمّان", "Amman"], ["تاكْسي", "taxi"], ["كْنافِة", "knafeh"], ["فَلافِل", "falafel"], ["قَهْوِة", "coffee"], ["كَعِك", "sesame bread ring"], ["المُدَرَّج", "the Roman theatre"], ["جَبَل القَلْعَة", "Citadel Hill"], ["بَسِّة", "cat"], ["عَلَم", "flag"]],
    food: ["knafeh", "falafel", "kaak"],
    talk: { who: "Abu Salem, knafeh seller", look: { skin: 2, fh: "mustache", hair: "short", top: "tshirt", topC: "#f4f1ea", acc: "none" },
      lines: [["أَهْلا وْسَهْلا! شو بِتْحِبّ؟", "Welcome! What would you like?", [["بِدّي صَحِن كْنافِة، لَوْ سَمَحِت", "A plate of knafeh, please", 1], ["وين الحَمّام؟", "Where's the bathroom?"], ["أَنا مِن عَمّان", "I'm from Amman"]]],
        ["ناعْمِة وَلّا خَشْنِة؟", "Smooth or crunchy (knafeh)?", [["ناعْمِة، يِسْلَمو", "Smooth, thanks", 1], ["بُكْرا", "Tomorrow"], ["شو اسْمَك؟", "What's your name?"]]],
        ["تْفَضَّل! صَحْتين.", "Here you go! Enjoy.", [["يِسْلَمو إيدَيْك! قَدّيش حَقّها؟", "Bless your hands! How much is it?", 1], ["صَباح الخير", "Good morning"], ["لا، شُكْرًا", "No, thanks"]]]],
      end: ["دينار بَسّ. نَوَّرِت!", "Just one dinar. You lit up the place!"] } },
  irbid: { n: "Irbid", ar: "إرْبِد", track: "dabke", snowy: 1, leafy: 1, tw: [1600, 1600, 2800], L: [irbidFar, irbidSky, irbidStreet], ink: "#2f6b4a",
    sky: "linear-gradient(180deg,#3a4fb0 0%,#7a6fd0 26%,#f27fa0 55%,#ffa766 78%,#ffd27a 100%)", sunset: 1,
    A: function () { return [A_(car({ c: "#f4f1ea", kind: "bus", w: 168, stripe: "#2f6b4a", label: "جامِعَة اليَرْموك" }), "ltr", 13, 0, 292, 160), A_(car({ c: "#ffd23f", taxi: 1 }), "rtl", 8, 3, 292, 110), A_(car({ c: "#f4f1ea", kind: "van", stripe: "#2b4fa8" }), "ltr", 10, 7, 292, 110), A_(walker({ head: "hijab", hc: "#1fd1c1", skin: 1, top: "#2b4fa8", item: "books", bag: "back", bagC: "#ff3d8b" }), "ltr", 30, 4, 258, 30), A_(walker({ head: "cap", hc: "#ff8a1f", skin: 3, top: "#19a35a", bag: "back" }), "rtl", 20, 10, 258, 30), A_(birdsSVG("#3a2a50"), "rtl", 26, 5, 70, 70)]; },
    say: "Irbid is Jordan's student city in the green north. Yarmouk University fills the middle of town: the library, the faculties, the university mosque and the PHU building. University Street is lined with shawarma and coffee shops, the old town has black basalt houses, Aydoun climbs the hill in square blocks, and the Ajloun cable car rises to the castle in the pine hills.",
    words: [["إرْبِد", "Irbid"], ["جامْعَة", "university"], ["مَكْتَبِة", "library"], ["مُحاضْرَة", "lecture"], ["طالِب / طالْبِة", "student (m / f)"], ["كُلِّيِّة", "faculty, college"], ["جامِع", "mosque"], ["شاوَرْما", "shawarma"], ["تِلِفْريك", "cable car"], ["غُروب", "sunset"]],
    food: ["shawarma", "tea", "kaak"],
    talk: { who: "Rama, a Yarmouk student", look: { skin: 1, head: "hijab", headC: "#2f6b4a", top: "yu", topC: "#2b4fa8", acc: "backpack", eyes: "sparkle" },
      lines: [["مَرْحَبا! إِنْتَ طالِب جْديد؟", "Hi! Are you a new student?", [["آه، أَوَّل يوم إِلي بِاليَرْموك", "Yes, it's my first day at Yarmouk", 1], ["لا، أَنا جوعان", "No, I'm hungry"], ["قَدّيش السّاعَة؟", "What time is it?"]]],
        ["أَهْلين! وين بِدَّك تْروح؟", "Welcome! Where do you want to go?", [["عَالمَكْتَبِة، وين هِيِّ؟", "To the library, where is it?", 1], ["بِدّي أَنام", "I want to sleep"], ["الجَوّ حِلو", "The weather is nice"]]],
        ["قَريبِة، جَنْب مَبْنى الحُسَيْن. بَعْدين يَلّا نِشْرَب شاي بِشارِع الجامْعَة؟", "It's close, next to the Hussein (PHU) building. Then shall we have tea on University Street?", [["أَكيد، يَلّا!", "Sure, let's go!", 1], ["ما بَعْرِف", "I don't know"], ["مَعَ السَّلامِة", "Goodbye"]]]],
      end: ["تَمام، بَسْتَنّاك عَالبَوّابِة السّاعَة أَرْبَعَة.", "Great, I'll wait for you at the gate at four."] } },
  jerash: { n: "Jerash", ar: "جَرَش", track: "hijaz", snowy: 1, leafy: 1, tw: [1600, 1600, 1700], L: [jerashFar, jerashSky, jerashStreet], ink: "#b8862a",
    sky: "linear-gradient(180deg,#5aa0e6 0%,#a8d4f4 50%,#ffe7b8 100%)",
    A: function () { return [A_(cartSVG("#c0392b", { head: "helmet", skin: 2, top: "#c0392b" }), "ltr", 14, 1, 290, 150), A_(walker({ head: "helmet", skin: 3, top: "#c0392b" }), "rtl", 24, 6, 262, 30), A_(birdsSVG(), "rtl", 26, 4, 70, 70)]; },
    say: "Jerash is one of the best-kept Roman cities anywhere: Hadrian's Arch, the oval plaza, the Temple of Artemis and a long street of columns among olive groves. Soldiers in Roman armour and bagpipers put on a show in the hippodrome.",
    words: [["جَرَش", "Jerash"], ["قَوْس", "arch"], ["عَواميد", "columns"], ["زيتون", "olives"], ["حْصان", "horse"], ["شارِع", "street"], ["حِجارَة", "stones"], ["قَديم", "old"], ["مَسْرَح", "theatre"]],
    food: ["olives", "falafel", "tea"],
    talk: { who: "Abu Fadi, a tour guide", look: { skin: 2, head: "shemagh", fh: "beard", top: "jacket", topC: "#2f6b4a" },
      lines: [["أَهْلا! أَوَّل مَرَّة بِجَرَش؟", "Hello! First time in Jerash?", [["آه، أَوَّل مَرَّة", "Yes, the first time", 1], ["لا، مِش جوعان", "No, I'm not hungry"], ["عَلى اليَمين", "On the right"]]],
        ["لازِم تْشوف القَوْس والشّارِع المُعَمَّد.", "You have to see the arch and the colonnaded street.", [["وين التَّذاكِر؟", "Where are the tickets?", 1], ["بَرْد كْتير", "It's very cold"], ["مَعَ السَّلامِة", "Goodbye"]]],
        ["هِناك، جَنْب البَوّابِة.", "Over there, by the gate.", [["شُكْرًا كْتير!", "Thanks a lot!", 1], ["قَدّيش عُمْرَك؟", "How old are you?"], ["بِدّي أَسْبَح", "I want to swim"]]]],
      end: ["العَفو! اسْتَمْتِع بِالجَوْلِة.", "You're welcome! Enjoy the tour."] } },
  deadsea: { n: "Dead Sea", ar: "البَحِر المَيِّت", track: "sea", snowy: 0, tw: [1600, 1400, 1700], L: [deadFar, deadSky, deadStreet], ink: "#7b5cff",
    sky: "linear-gradient(180deg,#7f9ae6 0%,#c7b6ec 45%,#ffd6c0 100%)",
    A: function () { return [A_(walker({ head: "hijab", hc: "#f4f1ea", skin: 2, top: "#f4f1ea", robe: 1 }), "ltr", 30, 3, 262, 30), A_(birdsSVG("#6a4f80"), "ltr", 30, 0, 66, 70)]; },
    say: "The lowest place on land, 430 metres below the sea. The water is so salty that you float without trying, and people cover themselves in its black mud. Salt crystals build white towers along the shore.",
    words: [["البَحِر المَيِّت", "the Dead Sea"], ["مِلِح", "salt"], ["طين", "mud"], ["بِعوم", "he floats"], ["مَيِّة", "water"], ["وَعِل", "ibex"], ["شَمْسِيِّة", "umbrella"], ["شوب", "hot (weather)"]],
    food: ["dates", "juice", "falafel"],
    talk: { who: "Khaled, the lifeguard", look: { skin: 3, head: "cap", headC: "#e0312b", top: "tshirt", topC: "#e0312b", bottom: "shorts", acc: "sunglasses" },
      lines: [["دير بالَك! لا تْغَطِّس راسَك بِالمَيِّة.", "Careful! Don't put your head under the water.", [["ليش؟ شو بِصير؟", "Why? What happens?", 1], ["بِدّي قَهْوِة", "I want coffee"], ["بَحِبّ السَّمَك", "I love fish"]]],
        ["المِلِح بِحْرِق العْيون. نام عَظَهْرَك وْبَسّ.", "The salt burns your eyes. Just lie on your back.", [["تَمام، فْهِمِت", "OK, I understand", 1], ["وين المَطْعَم؟", "Where's the restaurant?"], ["يَلّا نِغْطُس", "Let's dive"]]],
        ["وْلا تِنْسى تِشْرَب مَيِّة، الجَوّ شوب.", "And don't forget to drink water, it's hot.", [["يِسْلَمو، الله يِعْطيك العافْيِة", "Thanks, God give you strength", 1], ["بَرْد كْتير اليوم", "It's very cold today"], ["مِش مُهِمّ", "It doesn't matter"]]]],
      end: ["وْإِنْتَ كَمان. اسْتَمْتِع!", "You too. Enjoy!"] } },
  aqaba: { n: "Aqaba", ar: "العَقَبَة", track: "sea", snowy: 0, tw: [1600, 1600, 1400], L: [aqabaFar, aqabaSky, aqabaStreet], ink: "#1597b4",
    sky: "linear-gradient(180deg,#2f9fe8 0%,#7fd0fa 55%,#dff7ff 100%)",
    A: function () { return [A_(fishSVG(), "ltr", 13, 0, 298, 70), A_(petWalk("turtle"), "rtl", 22, 5, 300, 46), A_(sailSVG(), "rtl", 40, 2, 214, 40), A_(walker({ head: "cap", hc: "#ffd23f", skin: 4, top: "#1fd1c1" }), "ltr", 28, 8, 259, 30), A_(birdsSVG("#fff"), "ltr", 22, 6, 76, 70)]; },
    say: "Jordan's only city on the sea. The Red Sea here has coral reefs full of fish right off the beach, a giant flag over the port and a Mamluk fort by the palms. Try the sayadieh: spiced fish on rice.",
    words: [["العَقَبَة", "Aqaba"], ["بَحِر", "sea"], ["سَمَك", "fish"], ["مَرْجان", "coral"], ["فْلوكِة", "small boat"], ["سَلَحْفِة", "turtle"], ["نَخْلِة", "palm tree"], ["بِسْبَح", "he swims"], ["صَيّادِيِّة", "fish and rice dish"]],
    food: ["fish", "juice", "dates"],
    talk: { who: "Sami, a waiter at the fish place", look: { skin: 4, hair: "curly", fh: "stubble", top: "tshirt", topC: "#2b6fd8" },
      lines: [["أَهْلين! شو بِتْحِبّ تاكُل؟", "Hi! What would you like to eat?", [["بِدّي صَيّادِيِّة سَمَك", "I'd like fish sayadieh", 1], ["بِدّي أَسْبَح", "I want to swim"], ["وين الباص؟", "Where's the bus?"]]],
        ["مَعْ رُزّ وَلّا بَطاطا؟", "With rice or potatoes?", [["مَعْ رُزّ، لَوْ سَمَحِت", "With rice, please", 1], ["البَحِر أَحْمَر", "The sea is red"], ["أَنا تَعْبان", "I'm tired"]]],
        ["وْبِدَّك إِشي تِشْرَب؟", "Anything to drink?", [["لَيْمون بِالنَّعْنَع", "Lemon with mint", 1], ["صَباح النّور", "Good morning (reply)"], ["قَدّيش عُمْرَك؟", "How old are you?"]]]],
      end: ["عُيوني! خَمْس دَقايِق وْبِكون جاهِز.", "With pleasure! Five minutes and it's ready."] } },
  rum: { n: "Wadi Rum", ar: "وادي رَم", track: "rababa", snowy: 0, tw: [1300, 1400, 1600], L: [rumFar, rumSky, rumStreet], ink: "#c95a2a",
    sky: "linear-gradient(180deg,#3d8fe0 0%,#8cc8f0 40%,#ffd2a0 80%,#ffb27a 100%)",
    A: function () { return [A_(car({ c: "#f4f1ea", kind: "pickup", riders: 1 }), "ltr", 10, 4, 292, 120), A_(caravanSVG(), "rtl", 34, 0, 292, 200), A_(birdsSVG("#7a3a20"), "ltr", 32, 1, 70, 70)]; },
    say: "A desert valley of red sand and huge sandstone mountains. Bedouin families host visitors in black goat-hair tents with cardamom coffee and sweet tea, and cook zarb, a feast buried in the hot sand.",
    words: [["وادي رَم", "Wadi Rum"], ["جَمَل", "camel"], ["رَمِل", "sand"], ["جَبَل", "mountain"], ["بيت شَعَر", "Bedouin tent"], ["شاي", "tea"], ["قَهْوِة سادِة", "Arabic coffee"], ["صَحْرا", "desert"], ["زَرْب", "zarb (sand-oven feast)"]],
    food: ["mansaf", "tea", "dates"],
    talk: { who: "Abu Eid, a Bedouin host", look: { skin: 3, head: "bedouin", fh: "beard", top: "farwa" },
      lines: [["حَيّاك الله! تْفَضَّل اقْعُد.", "God greet you! Please, sit.", [["الله يْحَيّيك! يِسْلَمو", "God greet you too! Thanks", 1], ["وين الفُنْدُق؟", "Where's the hotel?"], ["لا، بَدّيش", "No, I don't want to"]]],
        ["بْتِشْرَب قَهْوِة سادِة؟", "Will you have Arabic coffee?", [["أَكيد، يِسْلَمو", "Of course, thanks", 1], ["بِدّي كولا", "I want a cola"], ["مِش هَلَّق", "Not now"]]],
        ["بِدَّك كَمان فِنْجان؟", "Another cup?", [["بَكَفّي، يِسْلَمو", "That's enough, thanks (and you shake the cup)", 1], ["آه، عَشْر فَناجين", "Yes, ten cups"], ["ما بَعْرِف", "I don't know"]]]],
      end: ["دايْمِة! البيت بيتَك.", "May it always be so! My home is your home."], tip: "Hosts keep refilling the small cup. To say you're done, shake it gently from side to side before you hand it back." } },
  stars: { n: "Wadi Rum by night", ar: "رَم بِاللّيل", track: "rababa", snowy: 0, night: 1, tw: [1300, 900, 1200], L: [starsFar, starsSky, starsStreet], ink: "#7b5cff",
    sky: "linear-gradient(180deg,#07082a 0%,#1b1650 45%,#4a2f74 85%,#7a4a7a 100%)",
    A: function () { return [A_(shootSVG(), "shoot", 6, 1, 0, 120), A_(shootSVG(), "shoot", 9, 4, 0, 120)]; },
    say: "With no city lights, the desert sky is full of stars and the Milky Way. Camps light fires, play the rababa and stay up to watch shooting stars.",
    words: [["نُجوم", "stars"], ["قَمَر", "moon"], ["سَما", "sky"], ["نار", "fire"], ["شِهاب", "shooting star"], ["ليل", "night"], ["حُصْني", "fox"], ["بَرْد", "cold"], ["تِلِسْكوب", "telescope"]],
    food: ["tea", "dates", "mansaf"],
    talk: { who: "Salma, the camp's star guide", look: { skin: 2, head: "beanie", headC: "#7b5cff", hair: "long", top: "jacket", topC: "#2b2d3a" },
      lines: [["شوف السَّما! شايِف دَرْب التَّبّانِة؟", "Look at the sky! Do you see the Milky Way?", [["آه! كْتير حِلو", "Yes! It's so beautiful", 1], ["وين الشَّمِس؟", "Where's the sun?"], ["أَنا جوعان", "I'm hungry"]]],
        ["الجَوّ بارِد بِاللّيل. بِدَّك حِرام؟", "It's cold at night. Do you want a blanket?", [["آه، الله يْخَلّيك", "Yes, please (God keep you)", 1], ["لا، شوب كْتير", "No, it's very hot"], ["بِدّي أَسْبَح", "I want to swim"]]],
        ["شِفِت؟ شِهاب! تْمَنّى أُمْنِيِّة.", "Did you see? A shooting star! Make a wish.", [["يا سَلام! حِلو كْتير", "Wow! So nice", 1], ["مَعَ السَّلامِة", "Goodbye"], ["قَدّيش الحِساب؟", "How much is the bill?"]]]],
      end: ["تِصْبَح عَلى خير!", "Good night!"] } },
  petra: { n: "Petra", ar: "البَتْرا", track: "hijaz", snowy: 1, tw: [1600, 1200, 1400], L: [petraFar, petraSky, petraStreet], ink: "#c46a5e",
    sky: "linear-gradient(180deg,#5b9be6 0%,#a9cdf2 45%,#ffd8c4 100%)",
    A: function () { return [A_(cartSVG("#e0312b", null), "rtl", 16, 0, 290, 150), A_(petWalk("camel"), "ltr", 30, 5, 292, 70), A_(birdsSVG("#a0404a"), "ltr", 18, 3, 70, 70)]; },
    say: "The rose-red city, carved into the cliffs by the Nabataeans more than 2,000 years ago. Walk the narrow Siq until the Treasury appears, then climb 800 steps to the Monastery. A wonder of the world.",
    words: [["البَتْرا", "Petra"], ["الخَزْنِة", "the Treasury"], ["الدّير", "the Monastery"], ["السّيق", "the Siq (canyon)"], ["حْمار", "donkey"], ["صَخِر", "rock"], ["قَنّينِة رَمِل", "sand bottle"], ["حِلْو", "beautiful"]],
    food: ["tea", "falafel", "dates"],
    talk: { who: "Abu Ali, with his donkey", look: { skin: 4, head: "hatta", fh: "mustache", top: "thobe", topC: "#2b2d3a" },
      lines: [["بِدَّك حْمار لَلدّير؟", "Want a donkey up to the Monastery?", [["لا شُكْرًا، بَمْشي", "No thanks, I'll walk", 1], ["آه، بِدّي سَمَك", "Yes, I want fish"], ["وين البَحِر؟", "Where's the sea?"]]],
        ["الطَّريق طَويل، ٨٠٠ دَرَجِة!", "It's a long way, 800 steps!", [["ما في مُشْكِلِة، بَحِبّ المَشي", "No problem, I love walking", 1], ["بَرْد", "Cold"], ["صَباح الخير", "Good morning"]]],
        ["ماشي، الله مَعَك. خُذ مَيِّة مَعَك.", "OK, God be with you. Take water with you.", [["يِسْلَمو، الله يِعْطيك العافْيِة", "Thanks, God give you strength", 1], ["ليش؟", "Why?"], ["بِدّي أَنام", "I want to sleep"]]]],
      end: ["وْإِذا تْعِبِت، أَنا هون!", "And if you get tired, I'm right here!"] } },
  petranight: { n: "Petra by Night", ar: "البَتْرا بِاللّيل", track: "nahawand", snowy: 0, night: 1, dim: 1, tw: [1600, 1200, 1400], L: [petraFar, petraSky, petraNightStreet], ink: "#ffb84a",
    sky: "linear-gradient(180deg,#090b2a 0%,#1d1a4e 60%,#3c2a5e 100%)",
    A: function () { return [A_(shootSVG(), "shoot", 8, 2, 0, 120)]; },
    say: "On some nights the path to the Treasury is lit by more than a thousand candles in paper bags, and a flute plays in the dark.",
    words: [["شَمْعَة", "candle"], ["ضَوّ", "light"], ["ليل", "night"], ["هادي", "quiet"], ["موسيقى", "music"], ["عَتْمِة", "darkness"], ["نُجوم", "stars"], ["شَبّابِة", "reed flute"]],
    food: ["tea", "dates", "kaak"],
    talk: { who: "Hamzeh, the night guide", look: { skin: 3, head: "shemagh", top: "farwa" },
      lines: [["أَهْلا بِالبَتْرا بِاللّيل! امْشي بِهُدوء.", "Welcome to Petra by Night! Walk quietly.", [["حاضِر", "Will do", 1], ["ليش؟ بِدّي أَغَنّي", "Why? I want to sing"], ["وين الشَّمِس؟", "Where's the sun?"]]],
        ["شايِف الشُّموع؟ في أَكْتَر مِن أَلْف شَمْعَة.", "See the candles? There are more than a thousand.", [["واو، كْتير حِلو!", "Wow, so beautiful!", 1], ["بِدّي كْنافِة", "I want knafeh"], ["أَنا مِش هون", "I'm not here"]]],
        ["اقْعُد هون وِاسْمَع الشَّبّابِة.", "Sit here and listen to the flute.", [["تَمام، يِسْلَمو", "OK, thanks", 1], ["لا، بِدّي أَرْكُض", "No, I want to run"], ["قَدّيش السّاعَة؟", "What time is it?"]]]],
      end: ["لَيْلْتَك سَعيدِة!", "Have a lovely night!"] } }
};
var PL_ORDER = ["amman", "irbid", "jerash", "deadsea", "aqaba", "rum", "stars", "petra", "petranight"];
function plOpen(id) { return rankOf(S.xp) >= PLACE_RANK[id]; }
function plLatest() { var r = rankOf(S.xp), best = "amman"; PL_ORDER.forEach(function (id) { if (PLACE_RANK[id] <= r) best = id; }); return best; }
function plCur() { return S.place && S.place !== "auto" && PL[S.place] && plOpen(S.place) ? S.place : plLatest(); }
function plNext() { var r = rankOf(S.xp); for (var i = 0; i < PL_ORDER.length; i++) if (PLACE_RANK[PL_ORDER[i]] > r) return PL_ORDER[i]; return null; }

/* ---------- seasons ---------- */
var SEASON_ORDER = ["spring", "summer", "autumn", "winter"];
function seasonFor() { return seasonNow(); }
function seasonPal(id, sk) {
  if (sk === "winter" && !PL[id].snowy) return Object.assign({}, SEASONS.spring, { bloom: null });
  return SEASONS[sk];
}
var SKY_W = "linear-gradient(180deg,#8296b8 0%,#b9c6da 50%,#e8edf4 100%)", SKY_A = "linear-gradient(180deg,#6d8fd0 0%,#b7c3e0 45%,#ffcf9a 100%)";
function skyOf(id, sk) { var P = PL[id]; if (P.night || P.sunset) return P.sky; if (sk === "winter" && P.snowy) return SKY_W; if (sk === "autumn" && P.leafy) return SKY_A; return P.sky; }

/* ---------- tiles are drawn once per place, layer and season, then reused with <use> ---------- */
var WSYM = {};
function wSym(id, li, sk) {
  var key = "t-" + id + "-" + li + "-" + sk;
  if (WSYM[key]) return key;
  var host = document.getElementById("wsyms");
  if (!host) { var d = document.createElement("div"); d.innerHTML = '<svg id="wsyms" width="0" height="0" style="position:absolute" aria-hidden="true"><defs></defs></svg>'; host = d.firstChild; document.body.appendChild(host); }
  var keep = SZ, keepK = SZK; SZ = seasonPal(id, sk); SZK = sk;
  var g = "";
  try { g = PL[id].L[li](PL[id].tw[li]); } catch (e) { g = ""; if (window.console) console.warn("tile", id, li, e); }
  SZ = keep; SZK = keepK;
  var tmp = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  tmp.innerHTML = '<g id="' + key + '">' + g + '</g>';
  host.querySelector("defs").appendChild(tmp.firstChild);
  WSYM[key] = 1;
  return key;
}
function tileSVG(id, li, sk, k) { var w = PL[id].tw[li]; return '<svg viewBox="0 0 ' + w + ' ' + WH + '" width="' + n1(w * k) + '" height="' + n1(WH * k) + '" aria-hidden="true"><use href="#' + wSym(id, li, sk) + '"/></svg>'; }

/* ---------- sky ---------- */
function skyHTML(id, k, sk) {
  var P = PL[id], o = "";
  if (P.night) {
    var r = rng(77), st = "";
    for (var i = 0; i < 110; i++) { var x = r() * 100, y = r() * 64, s = r() < 0.1 ? 2.2 : 0.8 + r(); st += '<circle cx="' + n1(x) + '%" cy="' + n1(y) + '%" r="' + n1(s) + '" fill="' + (r() < 0.2 ? "#ffe6b0" : "#fff") + '"' + (i % 3 ? "" : ' class="wtw" style="animation-delay:' + n1(r() * 3) + 's"') + '/>'; }
    o += '<svg class="wstars" width="100%" height="100%" aria-hidden="true">' + (P.dim ? "" : '<g transform="rotate(-16 500 90)"><ellipse cx="55%" cy="28%" rx="64%" ry="10%" fill="rgba(190,170,255,.16)"/><ellipse cx="55%" cy="28%" rx="44%" ry="4.5%" fill="rgba(255,225,255,.16)"/></g>') + st + '</svg>';
    o += '<svg class="wcel moon" viewBox="0 0 60 60" style="width:' + n1(54 * k) + 'px" aria-hidden="true"><path d="M34 8a22 22 0 1 0 18 30a18 18 0 1 1 -18 -30z" fill="#fff6d8" stroke="' + K + '" stroke-width="2.5"/><circle cx="22" cy="30" r="3" fill="#efe2b8"/><circle cx="30" cy="44" r="2" fill="#efe2b8"/></svg>';
    return o;
  }
  var sunC = P.sunset ? "#ffcf6a" : "#fff4c2", sy = P.sunset ? "40%" : "7%";
  o += '<svg class="wcel sun' + (P.sunset ? " low" : "") + '" viewBox="0 0 100 100" style="width:' + n1((P.sunset ? 150 : 110) * k) + 'px;top:' + sy + '" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="rgba(255,255,255,.18)"/><circle cx="50" cy="50" r="36" fill="rgba(255,255,255,.26)"/><circle cx="50" cy="50" r="25" fill="' + sunC + '" stroke="' + K + '" stroke-width="3"/><path d="M38 40a14 14 0 0 1 14 -8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>';
  var cs = [[160, 70, 0.9], [560, 46, 0.7], [900, 84, 1.1], [1300, 52, 0.8]], cl = '<svg viewBox="0 0 1600 150" width="' + n1(1600 * k) + '" height="' + n1(150 * k) + '" aria-hidden="true">' + cs.map(function (c) { return cloud(c[0], c[1], c[2]); }).join("") + '</svg>';
  if (sk === "winter" && P.snowy) cl = cl.replace(/#cfe0f5/g, "#b8c3d6").replace(/fill="#fff"/g, 'fill="#e9edf4"');
  if (P.sunset) cl = cl.replace(/#cfe0f5/g, "#f6a3b8").replace(/fill="#fff"/g, 'fill="#ffe0c8"');
  o += '<div class="wclouds"><div class="ws" style="animation-duration:180s;--tw:-' + n1(1600 * k) + 'px">' + cl + cl + '</div></div>';
  return o;
}
/* ---------- weather ---------- */
function weatherHTML(id, sk) {
  var P = PL[id], kind = null;
  if (sk === "winter" && P.snowy) kind = "snow"; else if (sk === "autumn" && P.leafy) kind = "leaf"; else if (sk === "spring" && P.leafy) kind = "petal"; else if (id === "rum") kind = "dust";
  if (!kind) return "";
  var r = rng(id.length * 31 + sk.length), o = '<div class="wwx wx-' + kind + '" aria-hidden="true">', n = kind === "snow" ? 16 : 10;
  for (var i = 0; i < n; i++) o += '<i style="left:' + n1(r() * 100) + '%;animation-duration:' + n1((kind === "snow" ? 5 : 7) + r() * 5) + 's;animation-delay:-' + n1(r() * 10) + 's;--s:' + n1(0.6 + r() * 0.8) + ';--dx:' + n1(-40 + r() * 80) + 'px"></i>';
  return o + '</div>';
}

/* ---------- the guide as a character in the scene ---------- */
function guideAv() { return guideSpec(S.guide, "happy"); }

/* ---------- a scene ---------- */
var SPD = [9, 24, 70];
function layerHTML(id, li, sk, k, js) {
  var w = PL[id].tw[li], t = tileSVG(id, li, sk, k), n = Math.max(2, Math.ceil(1500 / (w * k)) + 1), o = "";
  for (var i = 0; i < n; i++) o += t;
  return '<div class="wl wl' + li + '"><div class="ws' + (js ? " jsx" : "") + '" style="animation-duration:' + n1(w / SPD[li]) + 's;--tw:-' + n1(w * k) + 'px">' + o + '</div></div>';
}
function actorsHTML(id, k) {
  return PL[id].A().map(function (a) {
    var vb = a.s.match(/viewBox="([^"]+)"/), q = vb ? vb[1].split(/\s+/).map(Number) : [0, 0, 100, 50], w = a.w * k, h = w * q[3] / q[2];
    if (a.d === "shoot") return '<div class="wa shoot" style="animation-duration:' + a.t + 's;animation-delay:-' + a.l + 's;top:' + (6 + a.l * 4) + '%"><div class="wai" style="width:' + n1(w) + 'px">' + a.s + '</div></div>';
    return '<div class="wa ' + a.d + '" style="animation-duration:' + a.t + 's;animation-delay:-' + a.l + 's;bottom:' + n1((WH - a.y) * k) + 'px"><div class="wai" style="width:' + n1(w) + 'px;height:' + n1(h) + 'px">' + a.s + '</div></div>';
  }).join("");
}
function runnerHTML(k) {
  var A = S.av || AV0, ah = 84 * k, pet = A.pet && A.pet !== "none" ? '<div class="wpet" style="width:' + n1(40 * k) + 'px">' + petSVG(A.pet) + '</div>' : "";
  return '<div class="wrunner" style="bottom:' + n1((WH - 258) * k) + 'px;height:' + n1(ah) + 'px">' + pet + '<div class="wbody" style="width:' + n1(ah * 120 / 164) + 'px">' + avatarSVG(A, "run") + '</div></div>';
}
function guideHTML(k) { return '<div class="wguide" style="width:' + n1(80 * k * 120 / 164) + 'px;bottom:' + n1((WH - 258) * k) + 'px">' + avatarSVG(guideAv(), "idle") + '</div><div class="wbub" hidden></div>'; }
function sceneHTML(id, h, opt) {
  artDefs(); opt = opt || {};
  var P = PL[id], k = h / WH, sk = seasonFor(id);
  var o = '<div class="wscene w-' + id + ' s-' + sk + (P.night ? " wnight" : "") + (P.dim ? " wdim" : "") + (opt.pop ? " wpop" : "") + (opt.game ? " wgame" : "") + '" data-place="' + id + '" data-season="' + sk + '" style="height:' + h + 'px;--k:' + k.toFixed(3) + ';background:' + skyOf(id, sk) + '" role="img" aria-label="' + esc(P.n + ", " + SEASONS[sk].n) + ' scene">';
  o += skyHTML(id, k, sk);
  for (var li = 0; li < 3; li++) { o += layerHTML(id, li, sk, k, opt.game); if (li === 1 && P.dim) o += '<div class="wdimv"></div>'; }
  var thumb = k < 0.45;   /* small previews skip the walkers and the weather: too small to see, costly to draw */
  if (!opt.game && !thumb) o += actorsHTML(id, k);
  if (P.dim) o += '<div class="wglowc"></div>';
  if (!thumb) o += weatherHTML(id, sk);
  if (!opt.noRun && !opt.game) o += runnerHTML(k) + guideHTML(k);
  if (!opt.noTag) o += '<div class="wtag"><b>' + esc(P.n) + '</b> <span class="ar">' + P.ar + '</span><i>' + esc(SEASONS[sk].n) + '</i></div>';
  if (opt.amb) o += '<button class="wamb" data-amb aria-label="Place sounds" title="Place sounds">' + ic(S.amb ? "speaker" : "mute") + '</button>';
  return o + '</div>';
}

/* ---------- tap the scene: the guide says a word, you jump ---------- */
var WSTATE = { i: {} };
function wTap(sc) {
  var id = sc.getAttribute("data-place"), P = PL[id]; if (!P) return;
  var i = WSTATE.i[id] = ((WSTATE.i[id] == null ? -1 : WSTATE.i[id]) + 1) % P.words.length, w = P.words[i];
  var b = sc.querySelector(".wbub"), body = sc.querySelector(".wbody");
  if (body) { body.classList.remove("wjump"); void body.offsetWidth; body.classList.add("wjump"); }
  if (b) { b.hidden = false; b.innerHTML = '<span class="ar">' + w[0] + '</span><small>' + esc(w[1]) + '</small>'; b.classList.remove("in"); void b.offsetWidth; b.classList.add("in"); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove("in"); }, 2600); }
  var gs = sc.querySelector(".wguide svg"); if (gs) { gs.setAttribute("data-pose", "wave"); clearTimeout(gs._t); gs._t = setTimeout(function () { gs.setAttribute("data-pose", "idle"); }, 2200); }
  FX.play("scene");
  try { speak(w[0]); } catch (e) { }
  if (plOpen(id)) stampHeard(id, i);
}
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("[data-amb]");
  if (a) { e.stopPropagation(); S.amb = S.amb ? 0 : 1; save(); $$("[data-amb]").forEach(function (x) { x.innerHTML = ic(S.amb ? "speaker" : "mute"); }); if (S.amb) { var sc0 = a.closest(".wscene"); if (sc0) AMB.start(sc0.getAttribute("data-place")); } else AMB.stop(); return; }
  var sc = e.target.closest && e.target.closest(".wscene:not(.wgame)"); if (sc && !e.target.closest("a,button") && !sc.closest(".talkc")) wTap(sc);
});
var WIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
  es.forEach(function (en) {
    en.target.classList.toggle("paused", !en.isIntersecting);
    if (en.target.hasAttribute("data-ambhost")) { if (en.isIntersecting && S.amb) AMB.start(en.target.getAttribute("data-place")); else if (!en.isIntersecting) AMB.stop(); }
  });
}) : null;
function wWatch(root) { root = root || document; if (!WIO) return; $$(".wscene", root).forEach(function (s) { if (s.querySelector(".wamb")) s.setAttribute("data-ambhost", "1"); WIO.observe(s); }); }

/* ---------- app background follows your place ---------- */
function applyPlace() {
  var id = plCur(), sk = seasonFor(id);
  document.body.setAttribute("data-place", id);
  var bg = $("#wbg");
  if (!bg) { bg = document.createElement("div"); bg.id = "wbg"; bg.setAttribute("aria-hidden", "true"); document.body.insertBefore(bg, document.body.firstChild); }
  var key = id + sk;
  if (bg.getAttribute("data-p") !== key) { bg.setAttribute("data-p", key); bg.innerHTML = '<svg viewBox="0 0 ' + PL[id].tw[0] + ' 300" preserveAspectRatio="xMidYMax slice" width="100%" height="100%"><use href="#' + wSym(id, 0, sk) + '"/></svg>'; }
}

/* ---------- seasons picker ---------- */
function seasonPicker() {
  var cur = S.season || "auto";
  return '<div class="wseas" role="group" aria-label="Season">' + [["auto", "Auto", "حَسَب الشَّهِر"]].concat(SEASON_ORDER.map(function (k) { return [k, SEASONS[k].n, SEASONS[k].ar]; })).map(function (s) {
    return '<button class="chipb' + (cur === s[0] ? " on" : "") + '" data-season="' + s[0] + '" aria-pressed="' + (cur === s[0]) + '"><i class="sdot sd-' + s[0] + '"></i>' + s[1] + ' <span class="ar">' + s[2] + '</span></button>';
  }).join("") + '</div>';
}
function setSeason(s) { S.season = s; save(); FX.play("flip"); applyPlace(); route(); }

/* ---------- passport stamps ---------- */
function stampP(id) { S.stampP = S.stampP || {}; return S.stampP[id] = S.stampP[id] || { w: [], r: 0, t: 0 }; }
function stampTasks(id) { var p = stampP(id), nw = PL[id].words.length; return [["w", "Hear all " + nw + " words of the place", Math.min(p.w.length, nw) + "/" + nw, p.w.length >= nw], ["r", "Score 100 in Word Run here", (p.r || 0) + "/100", (p.r || 0) >= 100], ["t", "Finish the street talk", p.t ? "done" : "0/1", !!p.t]]; }
function stampCheck(id) {
  S.stamps = S.stamps || {};
  if (S.stamps[id]) return;
  if (stampTasks(id).every(function (t) { return t[3]; })) {
    S.stamps[id] = today(); save(); coins(50, "stamp");
    setTimeout(function () { confetti(90); FX.play("badge"); modal('<div class="stampwin">' + stampArt(id, 1) + '<h2>Passport stamp!</h2><p>You explored <b>' + esc(PL[id].n) + '</b> <span class="ar">' + PL[id].ar + '</span>: words, Word Run and street talk. <b>+50 coins</b>.</p><button class="btn pink" data-close>Yalla</button></div>'); avCheckUnlocks(); }, 600);
  }
}
function stampHeard(id, i) { var p = stampP(id); if (p.w.indexOf(i) < 0) { p.w.push(i); save(); if (p.w.length === PL[id].words.length) { toast("You heard every word of " + PL[id].n, "v"); stampCheck(id); } } }
function stampArt(id, big) {
  /* The words are real text laid over the drawing, not SVG text: Safari on iPhone breaks the joining of vowelled
     Arabic inside SVG <text>. */
  var P = PL[id], got = S.stamps && S.stamps[id], c = got ? P.ink : "#b9bccb", r = big ? 0 : (PL_ORDER.indexOf(id) * 37 % 17) - 8;
  return '<div class="stamp' + (got ? " got" : "") + (strip(P.ar).length > 8 ? " long" : "") + (P.n.length > 12 ? " longn" : "") + '" style="transform:rotate(' + r + 'deg);--sc:' + c + '" role="img" aria-label="' + esc(P.n) + (got ? " stamp" : " (not yet)") + '">' +
    '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="' + c + '" stroke-width="5" stroke-dasharray="' + (got ? "0" : "6 6") + '"/><circle cx="60" cy="60" r="44" fill="none" stroke="' + c + '" stroke-width="2"/></svg>' +
    '<span class="sa" dir="rtl" lang="ar">' + P.ar + '</span><span class="se">' + esc(P.n.toUpperCase()) + '</span>' + (got ? '<span class="sd">' + esc(S.stamps[id]) + '</span>' : "") + '</div>';
}
function passportHTML(focus) {
  var n = Object.keys(S.stamps || {}).length, id = focus || plCur();
  return '<div class="card pass"><div class="passh"><h2>' + ic("star") + 'Passport <span class="ar">جَواز السَّفَر</span></h2><span class="pill">' + n + ' / ' + PL_ORDER.length + ' stamps</span></div>' +
    '<div class="passg">' + PL_ORDER.map(function (p) { return '<div class="passs' + (plOpen(p) ? "" : " lock") + (p === id ? " cur" : "") + '">' + stampArt(p) + '</div>'; }).join("") + '</div>' +
    '<h3>To stamp ' + esc(PL[id].n) + '</h3><ul class="ptask">' + stampTasks(id).map(function (t) { return '<li class="' + (t[3] ? "ok" : "") + '">' + ic(t[3] ? "check" : "clock") + '<span>' + esc(t[1]) + '</span><b>' + esc(t[2]) + '</b>' + (t[3] ? "" : t[0] === "r" ? '<a class="btn sm" href="#run">Play</a>' : t[0] === "t" ? '<a class="btn sm" href="#talk">Talk</a>' : "") + '</li>'; }).join("") + '</ul>' +
    '<p class="k">All ' + PL_ORDER.length + ' stamps unlock the golden crown.</p></div>';
}

/* ---------- home banner ---------- */
function worldBanner() {
  var id = plCur(), P = PL[id], nx = plNext(), mob = window.innerWidth < 560, prog = "";
  if (nx) { var need = PLACE_RANK[nx] * RANK_XP - S.xp, pc = Math.max(4, Math.min(100, 100 - need / ((PLACE_RANK[nx] - PLACE_RANK[plLatest()]) * RANK_XP) * 100)); prog = '<div class="wnext"><span>Next stop: <b>' + esc(PL[nx].n) + '</b> <span class="ar">' + PL[nx].ar + '</span></span><div class="bar"><i style="width:' + pc.toFixed(0) + '%"></i></div><small>' + need + ' XP to go</small></div>'; }
  else prog = '<div class="wnext"><span>You have travelled all of Jordan. <b>Ya nashmi!</b></span></div>';
  return '<div class="card wcard"><div class="wtop"><div><span class="k">Jordan Journey · stop ' + (PL_ORDER.indexOf(plLatest()) + 1) + ' of ' + PL_ORDER.length + '</span><h2>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2></div>' +
    '<div class="row"><a class="btn sm pink" href="#run">' + ic("rocket") + 'Word Run</a><a class="btn sm" href="#talk">' + ic("chat") + 'Street talk</a><a class="btn sm ghost" href="#journey">' + ic("map") + 'Map</a><a class="btn sm ghost" href="#avatar">' + ic("face") + 'Avatar</a></div></div>' +
    sceneHTML(id, mob ? 210 : 270, { amb: 1 }) + '<p class="wtip">' + ic("speaker") + 'Tap the scene: your guide says the words of ' + esc(P.n) + '. Passport: ' + Object.keys(S.stamps || {}).length + '/' + PL_ORDER.length + ' stamps.</p>' + prog + '</div>';
}

/* ---------- journey view: map, seasons, passport and every place ---------- */
var JPOS = { amman: [35.93, 31.95], irbid: [35.85, 32.55], jerash: [35.89, 32.28], deadsea: [35.5, 31.5], aqaba: [35.0, 29.53], rum: [35.42, 29.58], stars: [35.75, 29.45], petra: [35.44, 30.33], petranight: [35.75, 30.3] };
function jxy(ll) { return [(ll[0] - 34.8) * 62, (33.5 - ll[1]) * 70]; }
var JORDAN = [[35.55, 32.68], [35.78, 32.74], [36.07, 32.52], [36.48, 32.38], [36.84, 32.31], [38.79, 33.37], [39.3, 32.23], [38.98, 32.0], [37.0, 31.5], [37.99, 30.5], [37.67, 30.34], [37.5, 29.99], [36.75, 29.86], [36.5, 29.5], [36.07, 29.19], [34.96, 29.36], [35.0, 29.6], [35.13, 30.0], [35.28, 30.5], [35.44, 31.0], [35.47, 31.3], [35.52, 31.8], [35.55, 32.3]];
function jp(ll) { return jxy(ll).map(n1).join(" "); }
function jMap() {
  var pts = JORDAN.map(function (p) { return jxy(p).map(n1).join(","); }).join(" ");
  var o = '<svg class="jmap" viewBox="-10 -14 310 324" role="img" aria-label="Map of Jordan with your journey"><polygon points="' + pts + '" fill="#e8d2a6" stroke="none" transform="translate(0 5)"/><polygon points="' + pts + '" fill="#f6e7c8" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/>';
  o += '<path d="M' + jp([35.5, 31.8]) + 'Q' + jp([35.45, 31.55]) + ' ' + jp([35.4, 31.15]) + 'L' + jp([35.5, 31.15]) + 'Q' + jp([35.6, 31.5]) + ' ' + jp([35.56, 31.8]) + 'Z" fill="#7fd6de" stroke="' + K + '" stroke-width="2"/>';
  o += '<path d="M' + jp([34.9, 29.3]) + 'L' + jp([35.0, 29.55]) + '" stroke="#1fb5c9" stroke-width="8" stroke-linecap="round"/>';
  o += [[35.75, 32.33], [35.8, 32.4], [35.69, 32.27]].map(function (p) { var q = jxy(p); return P("M" + n1(q[0] - 5) + " " + n1(q[1] + 4) + "l5 -11 5 11z", "#4f9a5a", 1.4); }).join("");
  var aj = jxy([35.6, 32.36]);
  o += '<text x="' + n1(aj[0]) + '" y="' + n1(aj[1]) + '" font-size="7" font-weight="700" fill="#3f6a4a" text-anchor="middle">Ajloun</text>';
  var route = PL_ORDER.map(function (id) { return jp(JPOS[id]); });
  o += '<path d="M' + route.join(" L") + '" fill="none" stroke="#e0312b" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" class="jroute"/>';
  var cur = plCur();
  PL_ORDER.forEach(function (id, i) {
    var q = jxy(JPOS[id]), op = plOpen(id), got = S.stamps && S.stamps[id];
    o += '<g class="jpin' + (op ? "" : " lock") + (id === cur ? " cur" : "") + '" data-jp="' + id + '" style="animation-delay:' + (0.2 + i * 0.08) + 's;transform-origin:' + n1(q[0]) + 'px ' + n1(q[1]) + 'px" tabindex="0" role="button" aria-label="' + esc(PL[id].n) + (op ? "" : " (locked)") + '">' +
      P("M" + n1(q[0]) + " " + n1(q[1]) + "c-10 -12 -12 -18 -12 -22a12 12 0 0 1 24 0c0 4 -2 10 -12 22z", op ? (id === cur ? "#ff3d8b" : got ? "#19a35a" : "#ffd23f") : "#c9c3d4", 2.4) + '<text x="' + n1(q[0]) + '" y="' + n1(q[1] - 18) + '" text-anchor="middle" font-size="11" font-weight="800" font-family="Unbounded,Readex Pro,sans-serif" fill="' + K + '">' + (got ? "✓" : i + 1) + '</text></g>';
  });
  return o + '</svg>';
}
function unlocksFor(id) { var items = []; Object.keys(AV_ITEMS).forEach(function (c) { AV_ITEMS[c].forEach(function (it) { if (it[2] === "place " + id) items.push([c, it]); }); }); return items; }
var JPEEK = null; /* a place being previewed before it is unlocked */
VIEWS.journey = function () {
  var cur0 = plCur(), cur = JPEEK && PL[JPEEK] ? JPEEK : cur0, peek = cur !== cur0, mob = window.innerWidth < 560;
  var cards = PL_ORDER.map(function (id, i) {
    var P = PL[id], op = plOpen(id), items = unlocksFor(id).map(function (x) { return x[1][1]; });
    return '<div class="card jcard' + (op ? "" : " lock") + (id === cur ? " cur" : "") + '" id="jc-' + id + '"><div class="jthumb">' + sceneHTML(id, 110, { noRun: true, noTag: true }) + (op ? "" : '<span class="jpeek">' + ic("lock") + 'Preview</span>') + '</div><div class="jinfo"><span class="k">Stop ' + (i + 1) + ' · rank ' + (PLACE_RANK[id] + 1) + ' (' + esc(RANKS_EN[PLACE_RANK[id]]) + ')' + (S.stamps && S.stamps[id] ? ' · stamped' : '') + '</span><h3>' + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h3><p>' + esc(P.say) + '</p>' +
      (items.length ? '<p class="jit">' + ic("gift") + 'Unlocks: ' + esc(items.join(", ")) + '</p>' : "") +
      (op ? (id === cur0 ? '<span class="pill">You are here</span>' : '<button class="btn sm" data-goto="' + id + '">' + ic("map") + 'Go here</button>') : '<div class="row"><button class="btn sm vio" data-peek="' + id + '">' + ic("eye") + 'Preview</button><span class="pill">' + ic("lock") + ' Travel at ' + (PLACE_RANK[id] * RANK_XP) + ' XP</span></div>') + '</div></div>';
  }).join("");
  return '<h1>Jordan Journey <span class="ar" style="font-size:1.2rem">رِحْلِة الأُرْدُن</span></h1><p>Every rank takes you somewhere new. Each place has its own street, people, food, music and words, a Word Run track, a street talk, outfits and a pet to unlock, and a passport stamp.</p>' +
    (peek ? '<div class="card jpeekbar"><span class="jpk-ic">' + ic("eye") + '</span><p>Previewing <b>' + esc(PL[cur].n) + '</b>. You can travel here at ' + (PLACE_RANK[cur] * RANK_XP) + ' XP; keep learning to unlock it.</p><button class="btn sm" data-peek="">' + ic("left") + 'Back to ' + esc(PL[cur0].n) + '</button></div>' : '') + '<div class="card jtop"><div id="jScene">' + sceneHTML(cur, mob ? 220 : 320, { pop: true, amb: 1 }) + '</div>' + seasonPicker() + '<p class="wtip">' + ic("speaker") + 'Tap the scene: your guide says the words of the place. Each word you hear counts toward the stamp.</p><div class="jwords">' + PL[cur].words.map(function (w, i) { return '<button class="chipb' + (stampP(cur).w.indexOf(i) >= 0 ? " on" : "") + '" data-w="' + i + '"><span class="ar">' + w[0] + '</span> <small>' + esc(w[1]) + '</small></button>'; }).join("") + '</div>' +
    (peek ? '' : '<div class="row jplay"><a class="btn pink" href="#run">' + ic("rocket") + 'Word Run in ' + esc(PL[cur].n) + '</a><a class="btn" href="#talk">' + ic("chat") + 'Street talk</a></div>') + '</div>' +
    '<div class="jgrid"><div class="jside"><div class="card jmapc"><h2>' + ic("route") + 'Your route</h2>' + jMap() + '<p class="k" style="text-align:center">Pins pop up as you rank up. Green pins are stamped.</p></div>' + passportHTML(cur0) + '</div><div class="jlist">' + cards + '</div></div>';
};
VIEWS.journey.after = function () {
  wWatch(MAIN);
  MAIN.onclick = function (e) {
    var s = e.target.closest("button[data-season]"); if (s) { setSeason(s.getAttribute("data-season")); return; }
    var g = e.target.closest("[data-goto]"); if (g) { S.place = g.getAttribute("data-goto"); save(); applyPlace(); travelShow(S.place, null, function () { route(); }); return; }
    var pk = e.target.closest("[data-peek]"); if (pk) { JPEEK = pk.getAttribute("data-peek") || null; route(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    var p = e.target.closest("[data-jp]"); if (p && !plOpen(p.getAttribute("data-jp"))) { JPEEK = p.getAttribute("data-jp"); route(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (p) { var id = p.getAttribute("data-jp"), c = $("#jc-" + id); if (c) { c.scrollIntoView({ behavior: "smooth", block: "center" }); c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash"); } return; }
    var w = e.target.closest("[data-w]"); if (w) { var cur = JPEEK && PL[JPEEK] ? JPEEK : plCur(), i = +w.getAttribute("data-w"); try { speak(PL[cur].words[i][0]); } catch (x) { } w.classList.add("on"); if (plOpen(cur)) stampHeard(cur, i); }
  };
  cleanup = function () { MAIN.onclick = null; if ((location.hash || "") !== "#journey") JPEEK = null; };
};

/* ---------- travel: a boarding pass, then the place builds itself ---------- */
function travelShow(id, r, done) {
  artDefs();
  var P = PL[id], old = $("#travel"); if (old) old.remove();
  var items = unlocksFor(id), prev = PL_ORDER[Math.max(0, PL_ORDER.indexOf(id) - 1)];
  var t = document.createElement("div"); t.id = "travel"; t.setAttribute("role", "dialog"); t.setAttribute("aria-modal", "true"); t.setAttribute("aria-label", "Travelling to " + P.n);
  var w = Math.min(window.innerWidth - 24, 760), h = Math.round(Math.min(300, w * 0.42));
  t.innerHTML = '<div class="tcard"><div class="tticket"><div><small>FROM</small><b>' + esc(PL[prev].n) + '</b></div><svg viewBox="0 0 60 20" width="60" aria-hidden="true">' + Ln("M2 10h42", "#fff", 2.4, ' stroke-dasharray="3 5"') + '<path d="M44 3l14 7 -14 7z" fill="#ffd23f"/></svg><div><small>TO</small><b>' + esc(P.n) + '</b></div><span class="ar">' + P.ar + '</span></div><div class="tpage">' + sceneHTML(id, h, { pop: true }) + '</div>' +
    '<div class="ttxt">' + (r != null ? '<span class="k">Rank up! ' + esc(RANKS_EN[r]) + ' <span class="ar">' + esc(RANKS[r]) + '</span></span>' : '<span class="k">Travelling to</span>') +
    '<h2>' + (r != null ? "Welcome to " : "") + esc(P.n) + ' <span class="ar">' + P.ar + '</span></h2><p>' + esc(P.say) + '</p>' +
    (items.length ? '<div class="tun">' + items.map(function (x) { var o = {}; o[x[0]] = x[1][0]; return '<div class="unl-i"><div class="unl-a">' + (x[0] === "pet" ? petSVG(x[1][0]) : avatarSVG(Object.assign({}, S.av, o), "wave", "headcrop")) + '</div><small>' + esc(x[1][1]) + '</small></div>'; }).join("") + '</div>' : "") +
    '<button class="btn pink" id="tGo">' + (r != null ? "Yalla, explore!" : "Let's go") + '</button></div></div>';
  document.body.appendChild(t);
  wWatch(t);
  FX.play("swipe"); setTimeout(function () { FX.play(r != null ? "level" : "pop"); }, 700);
  if (r != null) setTimeout(function () { confetti(90); }, 900);
  var close = function () { t.classList.add("out"); setTimeout(function () { t.remove(); applyPlace(); if (done) done(); }, 320); };
  $("#tGo").onclick = close;
  t.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  setTimeout(function () { $("#tGo") && $("#tGo").focus(); }, 900);
}

/* =====================================================================
   WORD RUN: the runner keeps going; run into the Arabic word that matches the prompt, jump over the wrong ones,
   grab food in the air for +10 HP.
   ===================================================================== */
var FOODS = {
  knafeh: ["كْنافِة", "knafeh", function () { return E(30, 34, 24, 8, "#c9ccd8", 2.4) + R(10, 18, 40, 14, "#ff8a1f", 2.4, 3) + R(12, 20, 36, 4, "#ffb347", 0) + [16, 24, 32, 40].map(function (x) { return C(x, 20, 1.8, "#4cc25a", 0); }).join(""); }],
  falafel: ["فَلافِل", "falafel", function () { return P("M14 18l16 28 16 -28z", "#f4f1ea", 2.4) + C(22, 16, 7, "#8a5a2b", 2.2) + C(36, 15, 7, "#9a6a35", 2.2) + C(29, 8, 7, "#7a4a22", 2.2) + C(27, 6, 1.2, "#4cc25a", 0); }],
  kaak: ["كَعِك", "sesame ka'ak", function () { return E(30, 26, 22, 14, "none", 0, ' stroke="' + K + '" stroke-width="12"') + E(30, 26, 22, 14, "none", 0, ' stroke="#d99a4a" stroke-width="8"') + [[14, 22], [22, 14], [36, 13], [46, 22], [40, 37], [20, 36]].map(function (p) { return E(p[0], p[1], 1.2, 0.7, "#fff6d8", 0); }).join(""); }],
  shawarma: ["شاوَرْما", "shawarma", function () { return P("M14 40l28 -30q6 0 6 6l-28 30z", "#f2d6a0", 2.4) + P("M20 34l18 -18 4 4 -18 18z", "#c0603a", 0) + Ln("M24 34l14 -14", "#4cc25a", 2) + R(10, 36, 18, 10, "#e0312b", 2, 2, ' transform="rotate(-45 19 41)"'); }],
  tea: ["شاي", "mint tea", function () { return P("M18 14h24l-4 30h-16z", "#b8641c", 2.4) + R(20, 15, 20, 5, "#ffcf8a", 0) + E(30, 46, 16, 3, "#c9ccd8", 2) + P("M34 10q8 -8 4 -12q-6 2 -4 12z", "#4cc25a", 1.6) + Ln("M26 8q-4 -6 0 -10", "#fff", 2); }],
  dates: ["تَمِر", "dates", function () { return E(30, 38, 24, 7, "#e9dcc0", 2.2) + [[18, 30], [30, 27], [42, 30], [24, 20], [36, 20]].map(function (p) { return E(p[0], p[1], 6, 8.5, "#7a3a1e", 2) + E(p[0] - 2, p[1] - 3, 1.4, 2.5, "#b86a3e", 0); }).join(""); }],
  juice: ["عَصير", "fresh juice", function () { return P("M18 10h24l-3 34h-18z", "#ff8a1f", 2.4) + R(20, 11, 20, 5, "#ffd23f", 0) + Ln("M34 10l6 -10", K, 2.4) + C(40, 12, 6, "#ffd23f", 2); }],
  fish: ["سَمَك", "fish", function () { return E(30, 40, 26, 6, "#f4f1ea", 2.2) + P("M10 28q16 -16 34 0q-16 16 -34 0z", "#ff8a5a", 2.4) + P("M44 28l10 -8v16z", "#ff8a5a", 2.2) + C(18, 26, 1.8, K, 0) + Ln("M24 24v8M30 23v10", "#c95a2a", 1.4); }],
  olives: ["زيتون", "olives", function () { return E(30, 38, 24, 8, "#f4f1ea", 2.2) + [[18, 30], [30, 28], [42, 30], [24, 22], [36, 22]].map(function (p, i) { return E(p[0], p[1], 6, 5, i % 2 ? "#3f6a2a" : "#2a2a3a", 2) + C(p[0] - 2, p[1] - 2, 1.2, "#fff", 0); }).join(""); }],
  mansaf: ["مَنْسَف", "mansaf", function () { return E(30, 40, 28, 8, "#c9ccd8", 2.4) + P("M6 38q24 -30 48 0z", "#f6e7a8", 2.4) + C(30, 18, 7, "#b8743a", 2) + C(22, 24, 5, "#a0602a", 2) + C(38, 24, 5, "#a0602a", 2) + [[16, 32], [26, 30], [36, 31], [44, 34]].map(function (p) { return E(p[0], p[1], 2.2, 1.2, "#fff", 0.8); }).join("") + C(20, 34, 1.2, "#4cc25a", 0) + C(40, 33, 1.2, "#4cc25a", 0); }]
};
function foodSVG(f) { return '<svg viewBox="0 -4 60 56">' + FOODS[f][2]() + '</svg>'; }
function runPool(id) {
  var pool = PL[id].words.map(function (w) { return [w[0].split(" / ")[0], w[1]]; });
  if (typeof VOCAB !== "undefined") {
    var lv = S.lvl || 1, v = VOCAB.filter(function (x) { return x && x[0] && x[2] && (x[4] || 1) <= lv + 1 && x[2].length < 22 && x[0].length < 16; });
    for (var i = 0; i < 14 && v.length; i++) { var x = v.splice(Math.floor(Math.random() * v.length), 1)[0]; pool.push([x[0].split(" / ")[0], x[2]]); }
  }
  var seen = {}; return pool.filter(function (w) { var k2 = w[1].toLowerCase(); if (seen[k2] || seen[w[0]]) return false; seen[k2] = seen[w[0]] = 1; return true; });
}
VIEWS.run = function () {
  var id = plCur(), P = PL[id], best = (S.runBest || {})[id] || 0;
  return '<h1>Word Run <span class="ar" style="font-size:1.2rem">سِباق الكَلِمات</span></h1><p class="rintro">Run into the Arabic for the English word. Jump the others. Tap anywhere on the street to jump.</p>' +
    '<div class="card runc"><div id="runStage"></div></div><div class="runfoot"><span class="pill">' + ic("trophy") + 'Best here: ' + best + '</span><span class="pill">' + ic("star") + 'Stamp needs 100</span><a class="btn sm ghost" href="#journey">' + ic("map") + 'Change place</a></div>';
};
VIEWS.run.after = function () {
  var id = plCur(), mob = window.innerWidth < 560, h = mob ? 280 : 340, k = h / WH, host = $("#runStage");
  host.innerHTML = sceneHTML(id, h, { game: 1, noTag: 1 });
  var sc = host.firstChild, A = S.av || AV0;
  sc.setAttribute("role", "application"); sc.setAttribute("aria-label", "Word Run game. Press Space to jump.");
  var hud = document.createElement("div"); hud.className = "rhud"; sc.appendChild(hud);
  var pr = document.createElement("div"); pr.className = "rprompt"; sc.appendChild(pr);
  var layer = document.createElement("div"); layer.className = "ritems"; sc.appendChild(layer);
  var RX = 70, GR = 258;
  var rn = document.createElement("div"); rn.className = "rrun"; rn.style.height = n1(84 * k) + "px"; rn.style.left = n1((RX - 30) * k) + "px"; rn.style.bottom = n1((WH - GR) * k) + "px";
  rn.innerHTML = (A.pet && A.pet !== "none" ? '<div class="wpet" style="width:' + n1(34 * k) + 'px">' + petSVG(A.pet) + '</div>' : "") + '<div class="rbody" style="width:' + n1(84 * k * 120 / 164) + 'px">' + avatarSVG(A, "run") + '</div>';
  sc.appendChild(rn);
  var ov = document.createElement("div"); ov.className = "rover"; sc.appendChild(ov);
  var bsvg = null;
  var ws = $$(".ws.jsx", sc), tws = PL[id].tw.map(function (w) { return w * k; });
  var G = sc.__G = { pool: runPool(id), hearts: 3, score: 0, combo: 0, bestCombo: 0, right: 0, missed: [], t: 75, dist: 0, v: 190, y: 0, vy: 0, items: [], wave: null, on: false, last: 0, raf: 0, nextFood: 2 };
  function hudDraw() { hud.innerHTML = '<span class="rh" aria-label="' + G.hearts + ' hearts">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < G.hearts ? "on" : "") + '">' + ic("heart") + '</i>'; }).join("") + '</span><span><b>' + G.score + '</b> pts</span>' + (G.combo > 1 ? '<span class="rc">x' + G.combo + '</span>' : "") + '<span>' + ic("clock") + Math.max(0, Math.ceil(G.t)) + 's</span>'; }
  function say(t) { try { speak(t); } catch (e) { } }
  function pop(txt, x, y, cls) { var d = document.createElement("div"); d.className = "rpop " + (cls || ""); d.textContent = txt; d.style.left = n1(x * k) + "px"; d.style.bottom = n1((WH - y) * k) + "px"; sc.appendChild(d); setTimeout(function () { d.remove(); }, 1000); }
  /* a new wave drops in as soon as the last one is over: its first word lands 1.8 s ahead of the runner
     (time to read the prompt), the next ones follow at least 1.3 s apart */
  function spawnWave() {
    var pool = G.pool, tgt = pool[Math.floor(Math.random() * pool.length)], others = pool.filter(function (w) { return w !== tgt; }), ch = [tgt];
    while (ch.length < 3 && others.length) ch.push(others.splice(Math.floor(Math.random() * others.length), 1)[0]);
    ch.sort(function () { return Math.random() - 0.5; });
    var wave = { t: tgt, done: false, items: [] };
    /* words are spaced by time, not distance: at any speed there is at least ~1.3 s between two words,
       a full jump (0.9 s) plus time to land and decide; between two waves there is a little more, to read the new prompt */
    var x = RX + Math.max(330, G.v * 1.8), fx = 0;
    ch.forEach(function (w, i) {
      var wd = Math.min(130, 30 + w[0].length * 7), el = document.createElement("div"); el.className = "rchip"; el.innerHTML = '<span class="ar">' + w[0] + '</span>';
      el.style.width = n1(wd * k) + "px"; el.style.bottom = n1((WH - GR) * k) + "px"; el.style.transform = "translate3d(" + n1(x * k) + "px,0,0)"; layer.appendChild(el);
      var it = { kind: "w", w: w, ok: w === tgt, x: x, wd: wd, el: el, wave: wave }; G.items.push(it); wave.items.push(it);
      var gap = Math.max(230, G.v * 1.3) + Math.random() * 70;
      if (i === 0) fx = x + wd + gap / 2 - 22;
      el.firstChild.style.animationDelay = (i * 0.08) + "s"; x += wd + gap;
    });
    showWave(wave);
    if (--G.nextFood <= 0) {
      G.nextFood = 2 + Math.floor(Math.random() * 2);
      var fs = PL[id].food, f = fs[Math.floor(Math.random() * fs.length)], fe = document.createElement("div"); fe.className = "rfood"; fe.innerHTML = foodSVG(f) + '<em>+10 HP</em>';
      fe.style.width = n1(44 * k) + "px"; fe.style.bottom = n1((WH - GR + 100) * k) + "px"; layer.appendChild(fe);
      G.items.push({ kind: "f", f: f, x: fx, wd: 44, el: fe });
    }
  }
  function showWave(w) {
    G.wave = w; var tgt = w.t;
    pr.innerHTML = '<small>Find</small><b>' + esc(tgt[1]) + '</b><button class="rsay" aria-label="Hear the Arabic">' + ic("speaker") + '</button>';
    pr.querySelector(".rsay").onclick = function (e) { e.stopPropagation(); say(tgt[0]); };
    pr.classList.remove("rnew"); void pr.offsetWidth; pr.classList.add("rnew");
  }
  function hit(it) {
    it.gone = true;
    if (it.kind === "f") {
      it.el.classList.add("got"); var F = FOODS[it.f];
      if (G.hearts < 3) { G.hearts++; pop("+10 HP", RX, GR - 120, "hp"); } else { G.score += 5; pop("+5", RX, GR - 120, "hp"); }
      FX.play("coin"); pop(F[1], RX + 40, GR - 150, "hp"); say(F[0]); hudDraw(); return;
    }
    if (it.ok) {
      G.combo++; G.bestCombo = Math.max(G.bestCombo, G.combo); G.right++; var pts = 10 + Math.min(10, (G.combo - 1) * 2); G.score += pts;
      it.el.classList.add("got"); pop("+" + pts, RX + 10, GR - 80); FX.play(G.combo > 2 ? "combo" : "ok"); say(it.w[0]);
      it.wave.done = true; G.items.forEach(function (o) { if (o.wave === it.wave && !o.gone) { o.gone = true; o.el.classList.add("fade"); } });

    } else {
      G.hearts--; G.combo = 0; it.el.classList.add("bad"); sc.classList.remove("rshake"); void sc.offsetWidth; sc.classList.add("rshake"); FX.play("bad");
      pop("✗ " + it.w[1], RX + 10, GR - 80, "no"); if (G.missed.indexOf(it.wave.t) < 0) G.missed.push(it.wave.t);
    }
    hudDraw();
  }
  /* a tap always counts: on the ground it jumps at once; a tap up to 0.18 s before landing is kept and fires on landing */
  var JV = -700, GRAV = 1500;
  function jump() {
    if (!G.on) return;
    if (G.y >= -2) { G.vy = JV; G.y = -0.5; G.buf = 0; rn.classList.remove("rland"); rn.classList.add("rup"); FX.play("swipe"); }
    else G.buf = 0.18;
  }
  function step(ts) {
    if (!G.on) return;
    var dt = Math.min(0.05, (ts - (G.last || ts)) / 1000); G.last = ts;
    G.t -= dt; G.v = Math.min(290, G.v + dt * 1.8);
    var V = G.v; G.dist += V * dt;
    var wasAir = G.y < -2;
    if (wasAir || G.vy < 0) { G.vy += GRAV * dt; G.y = Math.min(0, G.y + G.vy * dt); }
    if (G.y >= 0) { G.y = 0; G.vy = 0; if (wasAir) { rn.classList.remove("rup"); rn.classList.add("rland"); G.landT = 0.16; if (G.buf > 0) jump(); } }
    G.buf = Math.max(0, (G.buf || 0) - dt); if (G.landT > 0 && (G.landT -= dt) <= 0) rn.classList.remove("rland");
    for (var i = 0; i < 3; i++) if (ws[i]) ws[i].style.transform = "translate3d(" + n1(-((G.dist * [0.13, 0.34, 1][i] * k) % tws[i])) + "px,0,0)";
    rn.style.transform = "translate3d(0," + n1(G.y * k) + "px,0)";
    if (bsvg) { var ps = G.y < -2 ? "jump" : "run"; if (G.pose !== ps) { G.pose = ps; bsvg.setAttribute("data-pose", ps); } }
    for (var j = 0; j < G.items.length; j++) {
      var it = G.items[j];
      it.x -= V * dt; it.el.style.transform = "translate3d(" + n1(it.x * k) + "px,0,0)";
      if (it.gone) continue;
      /* hit boxes: the runner's feet (RX ± 10) against the word without its rounded ends */
      if (it.x + 10 < RX + 10 && it.x + it.wd - 10 > RX - 10) {
        if (it.kind === "w" && G.y > -24) hit(it);
        else if (it.kind === "f" && G.y < -55) hit(it);
      }
      if (it.kind === "w" && it.ok && !it.gone && it.x + it.wd - 10 < RX - 10) { it.gone = true; it.wave.done = true; G.hearts--; G.combo = 0; FX.play("bad"); it.el.classList.add("bad"); pop("Missed: " + it.w[0], RX, GR - 90, "no"); if (G.missed.indexOf(it.w) < 0) G.missed.push(it.w); hudDraw(); }
    }
    G.items = G.items.filter(function (it) { if (it.x + it.wd < -60) { it.el.remove(); return false; } return true; });
    if (G.wave && (G.wave.done || G.wave.items.every(function (o) { return o.x + o.wd - 10 < RX - 10; }))) G.wave = null;
    if (!G.wave) spawnWave();
    if (Math.ceil(G.t) !== G._ts) { G._ts = Math.ceil(G.t); hudDraw(); }
    if (G.hearts <= 0 || G.t <= 0) { end(); return; }
    G.raf = requestAnimationFrame(step);
  }
  function start() {
    layer.innerHTML = ""; G.items = []; G.hearts = 3; G.score = 0; G.combo = 0; G.bestCombo = 0; G.right = 0; G.missed = []; G.t = 75; G.v = 190; G.dist = 0; G.y = 0; G.vy = 0; G.wave = null; G.nextFood = 2; G.last = 0; G.buf = 0; G.pose = "";
    bsvg = rn.querySelector(".av2"); sc.classList.add("rplay");
    ov.hidden = true; G.on = true; hudDraw(); FX.play("tap");
    var r = sc.getBoundingClientRect(), bar = document.getElementById("tabbar"), bh = bar ? bar.getBoundingClientRect().height : 0;
    if (r.top < 60 || r.bottom > window.innerHeight - bh - 8) window.scrollBy({ top: r.top - Math.max(64, (window.innerHeight - bh - r.height) / 2), behavior: "smooth" });
    G.raf = requestAnimationFrame(step);
  }
  function end() {
    G.on = false; cancelAnimationFrame(G.raf); sc.classList.remove("rplay");
    var xp = Math.min(60, 5 + Math.round(G.score / 8)), cn = G.right + Math.floor(G.bestCombo / 3) * 2;
    S.runBest = S.runBest || {}; var nb = G.score > (S.runBest[id] || 0); if (nb) S.runBest[id] = G.score;
    var p = stampP(id); p.r = Math.max(p.r || 0, G.score); save();
    ov.hidden = false;
    ov.innerHTML = '<div class="rres"><h2>' + (G.hearts <= 0 ? "Out of hearts!" : "Time!") + '</h2><p class="rbig"><b>' + G.score + '</b> points' + (nb ? ' <span class="pill">New best</span>' : "") + '</p><p>' + G.right + ' words right · best combo x' + G.bestCombo + ' · +' + xp + ' XP · +' + cn + ' coins</p>' +
      (G.missed.length ? '<div class="rmiss"><small>Words to practise:</small>' + G.missed.map(function (w) { return '<button class="chipb" data-say="' + esc(w[0]) + '"><span class="ar">' + w[0] + '</span> <small>' + esc(w[1]) + '</small></button>'; }).join("") + '</div>' : "") +
      '<div class="row"><button class="btn pink" data-rgo>' + ic("play") + 'Run again</button><a class="btn" href="#talk">' + ic("chat") + 'Street talk</a></div></div>';
    addXP(xp, "Word Run"); if (cn) coins(cn, "run"); FX.play(G.score >= 100 ? "win" : "level"); if (G.score >= 100) confetti(60);
    stampCheck(id);
  }
  ov.innerHTML = '<div class="rres"><h2>Ready?</h2><p>Match the English prompt. Run into the right Arabic word, jump the rest. Food in the air: <b>+10 HP</b>.</p><div class="row"><button class="btn pink" data-rgo>' + ic("play") + 'Start</button></div><p class="k">Space, ↑ or tap to jump</p></div>';
  sc.addEventListener("pointerdown", function (e) { if (e.target.closest("button,a")) return; if (G.on) { e.preventDefault(); jump(); } });
  ov.addEventListener("click", function (e) {
    if (e.target.closest("[data-rgo]")) { start(); return; }
    if (e.target.closest("[data-rres]")) { ov.hidden = true; G.on = true; G.last = 0; G.raf = requestAnimationFrame(step); return; }
    var s = e.target.closest("[data-say]"); if (s) say(s.getAttribute("data-say"));
  });
  var key = function (e) { if (e.code === "Space" || e.key === "ArrowUp") { if (G.on) { e.preventDefault(); jump(); } } };
  document.addEventListener("keydown", key);
  var vis = function () { if (document.hidden && G.on) { G.on = false; cancelAnimationFrame(G.raf); ov.hidden = false; ov.innerHTML = '<div class="rres"><h2>Paused</h2><div class="row"><button class="btn pink" data-rres>' + ic("play") + 'Keep running</button></div></div>'; } };
  document.addEventListener("visibilitychange", vis);
  hudDraw();
  cleanup = function () { G.on = false; cancelAnimationFrame(G.raf); document.removeEventListener("keydown", key); document.removeEventListener("visibilitychange", vis); };
};

/* =====================================================================
   STREET TALK: a short real conversation with someone who lives there. Pick the reply a local would say.
   ===================================================================== */
VIEWS.talk = function () {
  var id = plCur(), P = PL[id], T = P.talk;
  return '<h1>Street talk <span class="ar" style="font-size:1.2rem">حَكي الشّارِع</span></h1><p>Meet <b>' + esc(T.who) + '</b> in ' + esc(P.n) + '. Listen, then pick what a local would answer. Every good first try earns coins.</p>' +
    '<div class="card talkc"><div class="tsc">' + sceneHTML(id, window.innerWidth < 560 ? 180 : 220, { noRun: 1 }) + '<div class="tnpc">' + avatarSVG(Object.assign({ pet: "none", bottom: "jeans", shoes: "sneakers" }, T.look), "wave") + '</div><div class="tme">' + avatarSVG(Object.assign({}, S.av || AV0, { pet: "none" }), "idle") + '</div></div><div id="tlog" class="tlog" aria-live="polite"></div><div id="topt" class="topt"></div></div>' +
    '<div class="runfoot"><a class="btn sm ghost" href="#journey">' + ic("map") + 'Change place</a></div>';
};
VIEWS.talk.after = function () {
  var id = plCur(), T = PL[id].talk, i = 0, tries = 0, good = 0, log = $("#tlog"), opt = $("#topt"), npcSvg = $(".tnpc svg"), meSvg = $(".tme svg"), alive = true;
  wWatch(MAIN);
  /* the conversation never talks over itself: each line is spoken to the end (or a safe time limit if audio fails)
     before the next bubble appears, and the reply buttons show only after the speaker has finished */
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function talkSay(ar, el) {
    var cap = 2500 + String(ar).length * 140 / (S.rate || 1), p = null;
    try { p = speak(ar, el); } catch (e) { p = null; }
    return Promise.race([p || wait(900), wait(cap)]);
  }
  function line(who, ar, en) {
    var d = document.createElement("div"); d.className = "tline tl-" + who;
    d.innerHTML = '<div class="tb">' + A(ar) + '<span class="tl"></span><small>' + esc(en) + '</small>' + (who === "npc" ? '<button class="tre" aria-label="Hear it again">' + ic("speaker") + '</button>' : "") + '</div>';
    var re = d.querySelector(".tre"); if (re) re.onclick = function () { speak(ar, re); };
    log.appendChild(d); fillTL(d); log.scrollTop = log.scrollHeight; return d;
  }
  function typing() { var d = document.createElement("div"); d.className = "tline tl-npc ttyping"; d.innerHTML = '<div class="tb"><i></i><i></i><i></i></div>'; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function listening(who) { opt.innerHTML = '<p class="tlisten">' + ic("speaker") + '<span>' + esc(who) + ' is talking…</span></p>'; }
  async function npcSays(ar, en) {
    listening(T.who.split(",")[0]);
    var ty = typing(); await wait(500); log.removeChild(ty); if (!alive) return false;
    var d = line("npc", ar, en); if (npcSvg) npcSvg.setAttribute("data-pose", "wave");
    d.classList.add("now"); await talkSay(ar, d.querySelector(".tre")); d.classList.remove("now");
    if (npcSvg) npcSvg.setAttribute("data-pose", "idle");
    await wait(250); return alive;
  }
  async function turn() {
    if (i >= T.lines.length) return finish();
    var L = T.lines[i]; tries = 0;
    if (!(await npcSays(L[0], L[1]))) return;
    var os = L[2].slice().sort(function () { return Math.random() - 0.5; });
    opt.innerHTML = '<p class="k">Your reply:</p>' + os.map(function (o, n) { return '<button class="topb" style="animation-delay:' + (n * 0.06) + 's" data-ok="' + (o[2] ? 1 : 0) + '" data-en="' + esc(o[1]) + '" data-ar="' + esc(o[0]) + '"><span class="ar">' + esc(o[0]) + '</span><small>' + esc(o[1]) + '</small></button>'; }).join("");
  }
  async function finish() {
    if (!(await npcSays(T.end[0], T.end[1]))) return;
    if (npcSvg) npcSvg.setAttribute("data-pose", "cheer"); if (meSvg) meSvg.setAttribute("data-pose", "cheer");
    var p = stampP(id), first = !p.t; p.t = 1; save();
    opt.innerHTML = '<div class="tdone"><h3>Conversation done!</h3><p>' + good + ' of ' + T.lines.length + ' right on the first try.' + (T.tip ? ' <b>Custom:</b> ' + esc(T.tip) : "") + '</p><div class="row"><button class="btn" data-again>' + ic("loop") + 'Talk again</button><a class="btn pink" href="#run">' + ic("rocket") + 'Word Run</a></div></div>';
    addXP(first ? 15 : 5, "Street talk"); confetti(50); FX.play("win");
    stampCheck(id);
  }
  opt.onclick = async function (e) {
    if (e.target.closest("[data-again]")) { route(); return; }
    var b = e.target.closest(".topb"); if (!b || b.disabled) return;
    if (b.getAttribute("data-ok") === "1") {
      $$(".topb", opt).forEach(function (x) { x.disabled = true; }); b.classList.add("ok");
      if (!tries) { good++; coins(3, "talk"); }
      FX.play("ok");
      var ar = b.getAttribute("data-ar"), d = line("me", ar, b.getAttribute("data-en"));
      opt.innerHTML = '<p class="tlisten">' + ic("mic") + '<span>You say it…</span></p>';
      if (meSvg) meSvg.setAttribute("data-pose", "wave");
      d.classList.add("now"); await talkSay(ar); d.classList.remove("now");
      if (meSvg) meSvg.setAttribute("data-pose", "idle");
      if (!alive) return;
      await wait(350); if (!alive) return;
      i++; turn();
    } else {
      tries++; b.classList.add("no"); b.disabled = true; FX.play("bad");
      toast("That means \"" + b.getAttribute("data-en") + "\". Try another.", "x");
    }
  };
  turn();
  cleanup = function () { alive = false; opt.onclick = null; try { stopSpeak(); } catch (e) { } };
};

/* =====================================================================
   SOUNDS OF THE PLACE: generative ambience (traffic, waves, wind, birds, crickets, fire) and new music.
   ===================================================================== */
var AMB = { id: null, g: null, beds: [], timer: null };
AMB.stop = function () {
  clearInterval(AMB.timer); AMB.timer = null;
  if (AMB.g && FX.ac) { var g = AMB.g, t = FX.ac.currentTime, beds = AMB.beds; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.6); setTimeout(function () { beds.forEach(function (b) { try { b.stop(); } catch (e) { } }); try { g.disconnect(); } catch (e) { } }, 700); }
  AMB.beds = []; AMB.g = null; AMB.id = null;
};
function ambBed(type, freq, q, v, lfo) {
  var ac = FX.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = FX.noiseBuf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q || 0.7; g.gain.value = v;
  s.connect(f); f.connect(g); g.connect(AMB.g); s.start();
  if (lfo) { var o = ac.createOscillator(), og = ac.createGain(); o.frequency.value = lfo[0]; og.gain.value = lfo[1]; o.connect(og); og.connect(lfo[2] === "f" ? f.frequency : g.gain); o.start(); AMB.beds.push(o); }
  AMB.beds.push(s);
}
var AMBS = {
  city: function () { ambBed("lowpass", 260, 0.6, 0.12, [0.07, 0.04]); ambBed("bandpass", 900, 0.9, 0.025, [0.2, 0.012]); },
  sea: function () { ambBed("lowpass", 700, 0.5, 0.06, [0.12, 0.08]); ambBed("highpass", 3000, 0.5, 0.012, [0.12, 0.01]); },
  wind: function () { ambBed("bandpass", 500, 2, 0.07, [0.05, 260, "f"]); },
  night: function () { ambBed("lowpass", 200, 0.6, 0.03); }
};
var AMBE = {
  horn: function (t) { var f = 380 + Math.random() * 160; tone(f, t, 0.18, "square", 0.025, AMB.g); tone(f * 1.26, t, 0.18, "square", 0.018, AMB.g); if (Math.random() < 0.5) tone(f, t + 0.25, 0.12, "square", 0.02, AMB.g); },
  bird: function (t) { var f = 2400 + Math.random() * 1600; for (var i = 0; i < 2 + Math.floor(Math.random() * 3); i++) tone(f, t + i * 0.11, 0.08, "sine", 0.03, AMB.g, f * 1.4); },
  gull: function (t) { tone(1400, t, 0.35, "sawtooth", 0.012, AMB.g, 900); tone(1500, t + 0.4, 0.3, "sawtooth", 0.01, AMB.g, 1000); },
  cricket: function (t) { var f = 4200 + Math.random() * 600; for (var i = 0; i < 6; i++) tone(f, t + i * 0.05, 0.03, "sine", 0.012, AMB.g); },
  fire: function (t) { for (var i = 0; i < 3; i++) noise(t + Math.random() * 0.3, 0.03, 0.05, "highpass", 2000 + Math.random() * 2000, AMB.g); },
  hoof: function (t) { for (var i = 0; i < 4; i++) noise(t + i * 0.16, 0.05, 0.07, "bandpass", 700 + (i % 2) * 200, AMB.g); },
  bell: function (t) { tone(1320, t, 0.6, "triangle", 0.015, AMB.g); tone(1980, t + 0.01, 0.4, "sine", 0.006, AMB.g); },
  flute: function (t) { var sc = [0, 1, 4, 5, 7, 8, 10, 12], b = 587; for (var i = 0; i < 4; i++) tone(b * semi(sc[Math.floor(Math.random() * sc.length)]), t + i * 0.42, 0.5, "sine", 0.02, AMB.g, 0, 0.08); },
  murmur: function (t) { for (var i = 0; i < 3; i++) noise(t + i * 0.2, 0.25, 0.02, "bandpass", 500 + Math.random() * 600, AMB.g); }
};
var AMB_OF = { amman: ["city", { horn: 0.12, bird: 0.06, murmur: 0.1 }], irbid: ["city", { horn: 0.1, bird: 0.1, murmur: 0.16 }], jerash: ["wind", { bird: 0.16, hoof: 0.06 }], deadsea: ["sea", { gull: 0.03, bird: 0.03 }], aqaba: ["sea", { gull: 0.08, bell: 0.03 }],
  rum: ["wind", { bird: 0.03, bell: 0.04 }], stars: ["night", { cricket: 0.25, fire: 0.3 }], petra: ["wind", { hoof: 0.08, bird: 0.06 }], petranight: ["night", { cricket: 0.2, flute: 0.06 }] };
AMB.start = function (id) {
  if (!S.snd || !S.amb || !AMB_OF[id]) return;
  if (AMB.id === id && AMB.g) return;
  AMB.stop();
  var ac = acInit(); if (!ac || ac.state !== "running") return;
  AMB.id = id; AMB.g = ac.createGain(); AMB.g.gain.value = 0; AMB.g.connect(FX.out);
  AMB.g.gain.linearRampToValueAtTime(0.4 * (S.mvol || 0.5) + 0.15, ac.currentTime + 1.5);
  var cfg = AMB_OF[id]; AMBS[cfg[0]]();
  AMB.timer = setInterval(function () { if (!AMB.g) return; var t = FX.ac.currentTime + 0.05; Object.keys(cfg[1]).forEach(function (e) { if (Math.random() < cfg[1][e]) try { AMBE[e](t + Math.random() * 0.2); } catch (x) { } }); }, 700);
};
/* the first tap anywhere unlocks audio: start the sounds of the scene in view */
document.addEventListener("pointerdown", function () { if (!AMB.g && S.amb) { var h = $(".wscene[data-ambhost]:not(.paused)"); if (h) setTimeout(function () { AMB.start(h.getAttribute("data-place")); }, 50); } }, true);
/* new music in the same generative engine */
TRACKS.dabke = { n: "Dabke in Irbid", ar: "دَبْكِة", bpm: 128, root: D4, sc: [0, 1.5, 3, 5, 7, 8, 10], rh: "dabke" };
TRACKS.rababa = { n: "Rababa by the fire", ar: "رَبابِة", bpm: 70, root: D4 * semi(-5), sc: [0, 2, 3.5, 5, 7, 9, 10.5], rh: "wahda" };
TRACKS.sea = { n: "Red Sea breeze", ar: "بَحْري", bpm: 96, root: D4 * semi(2), sc: [0, 2, 4, 5, 7, 9, 11], rh: "maqsum" };
RHY.dabke = "DT.TD.TT";
Object.defineProperty(TRACKS, "place", { enumerable: true, configurable: true, get: function () { var t = TRACKS[PL[plCur()].track] || TRACKS.hijaz; return { n: "Follows your place", ar: "حَسَب المَكان", bpm: t.bpm, root: t.root, sc: t.sc, rh: t.rh }; } });

/* ---------- wiring into the app ---------- */
var _lvW = levelUp;
levelUp = function (r) {
  var id = null; PL_ORDER.forEach(function (p) { if (PLACE_RANK[p] === r) id = p; });
  if (id) { S.place = "auto"; save(); travelShow(id, r, function () { if (location.hash === "#home" || !location.hash) route(); }); }
  else _lvW(r);
};
var _apW = applyPrefs;
applyPrefs = function () {
  _apW.apply(this, arguments);
  S.av = Object.assign({}, AV0, S.g === "f" && !S.av ? { hair: "long" } : {}, S.av || {});
  S.avGot = S.avGot || {}; S.stamps = S.stamps || {}; S.stampP = S.stampP || {}; S.coins = S.coins || 0;
  if (S.amb == null) S.amb = 1;
  document.body.classList.toggle("calm", !!S.calm);
  if (!S.trackV2) { S.trackV2 = 1; S.track = "place"; }
  applyPlace();
};
var _routeW = route;
route = function () { AMB.stop(); return _routeW.apply(this, arguments); };
var _homeW = VIEWS.home;
VIEWS.home = function () { return worldBanner() + _homeW.apply(this, arguments); };
VIEWS.home.after = function () { if (_homeW.after) _homeW.after.apply(this, arguments); wWatch(MAIN); };
var _barW = bar;
bar = function () { _barW.apply(this, arguments); coinPill(); avCheckUnlocks(); var p = plCur(); if (document.body.getAttribute("data-place") !== p) applyPlace(); };
window.worldRefresh = function () { var h = (location.hash || "#home").slice(1); if (h === "home" || h === "journey" || h === "") route(); };
if (typeof NAV !== "undefined") {
  try {
    NAV.forEach(function (g) {
      if (g[0] === "Learn") g[1].splice(1, 0, ["journey", "Jordan Journey", "map"], ["run", "Word Run", "rocket"], ["talk", "Street talk", "chat"]);
      if (g[0] === "You") g[1].splice(0, 0, ["avatar", "My avatar", "face"]);
    });
  } catch (e) { }
}
