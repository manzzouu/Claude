/* PRACTICE GYM CONTENT: verb tables (by rule), sentence frames (chunks), extra stories and oral prompts,
   situations for "Where am I?", and the priority curriculum ("what to learn, in what order"). */
"use strict";

/* ---------- verbs ----------
   type s = sound, d = defective (ends in a vowel), h = hollow or doubled (vowel right after the first root letter),
   f = forms II/III (two syllables before the last consonant), x = irregular (forms written out).
   s = present stem, s2 = present stem before -i / -u endings. past = the 8 past forms in pronoun order. */
var PRON = [["أَنا", "I"], ["إِنْتَ", "you (m.)"], ["إِنْتِ", "you (f.)"], ["هُوِّ", "he"], ["هِيِّ", "she"], ["إِحْنا", "we"], ["إِنْتو", "you (pl.)"], ["هُمِّ", "they"]];
var VERBS = [
  ["كَتَب", "write", "s", "كْتُب", "كِتْب", "كَتَبِت كَتَبِت كَتَبْتي كَتَب كَتْبَت كَتَبْنا كَتَبْتوا كَتَبوا", 1],
  ["شِرِب", "drink", "s", "شْرَب", "شِرْب", "شِرِبِت شِرِبِت شِرِبْتي شِرِب شِرْبَت شِرِبْنا شِرِبْتوا شِرْبوا", 1],
  ["فِهِم", "understand", "s", "فْهَم", "فِهْم", "فِهِمِت فِهِمِت فِهِمْتي فِهِم فِهْمَت فِهِمْنا فِهِمْتوا فِهْموا", 1],
  ["دَرَس", "study", "s", "دْرُس", "دِرْس", "دَرَسِت دَرَسِت دَرَسْتي دَرَس دَرْسَت دَرَسْنا دَرَسْتوا دَرَسوا", 1],
  ["لِعِب", "play", "s", "لْعَب", "لِعْب", "لِعِبِت لِعِبِت لِعِبْتي لِعِب لِعْبَت لِعِبْنا لِعِبْتوا لِعْبوا", 1],
  ["طَلَب", "order, ask for", "s", "طْلُب", "طِلْب", "طَلَبِت طَلَبِت طَلَبْتي طَلَب طَلْبَت طَلَبْنا طَلَبْتوا طَلَبوا", 2],
  ["عِرِف", "know", "s", "عْرَف", "عِرْف", "عِرِفِت عِرِفِت عِرِفْتي عِرِف عِرْفَت عِرِفْنا عِرِفْتوا عِرْفوا", 1],
  ["فَتَح", "open", "s", "فْتَح", "فِتْح", "فَتَحِت فَتَحِت فَتَحْتي فَتَح فَتْحَت فَتَحْنا فَتَحْتوا فَتَحوا", 2],
  ["سِمِع", "hear, listen", "s", "سْمَع", "سِمْع", "سِمِعِت سِمِعِت سِمِعْتي سِمِع سِمْعَت سِمِعْنا سِمِعْتوا سِمْعوا", 1],
  ["طَبَخ", "cook", "s", "طْبُخ", "طِبْخ", "طَبَخِت طَبَخِت طَبَخْتي طَبَخ طَبْخَت طَبَخْنا طَبَخْتوا طَبَخوا", 2],
  ["رِجِع", "come back", "s", "رْجَع", "رِجْع", "رِجِعِت رِجِعِت رِجِعْتي رِجِع رِجْعَت رِجِعْنا رِجِعْتوا رِجْعوا", 2],
  ["راح", "go", "h", "روح", "روح", "رُحِت رُحِت رُحْتي راح راحَت رُحْنا رُحْتوا راحوا", 1],
  ["نام", "sleep", "h", "نام", "نام", "نِمِت نِمِت نِمْتي نام نامَت نِمْنا نِمْتوا ناموا", 1],
  ["شاف", "see", "h", "شوف", "شوف", "شُفِت شُفِت شُفْتي شاف شافَت شُفْنا شُفْتوا شافوا", 1],
  ["قال", "say", "h", "قول", "قول", "قُلِت قُلِت قُلْتي قال قالَت قُلْنا قُلْتوا قالوا", 1],
  ["زار", "visit", "h", "زور", "زور", "زُرِت زُرِت زُرْتي زار زارَت زُرْنا زُرْتوا زاروا", 2],
  ["باع", "sell", "h", "بيع", "بيع", "بِعِت بِعِت بِعْتي باع باعَت بِعْنا بِعْتوا باعوا", 2],
  ["جاب", "bring", "h", "جيب", "جيب", "جِبِت جِبِت جِبْتي جاب جابَت جِبْنا جِبْتوا جابوا", 1],
  ["حَبّ", "love, like", "h", "حِبّ", "حِبّ", "حَبّيت حَبّيت حَبّيتي حَبّ حَبَّت حَبّينا حَبّيتوا حَبّوا", 1],
  ["حَطّ", "put", "h", "حُطّ", "حُطّ", "حَطّيت حَطّيت حَطّيتي حَطّ حَطَّت حَطّينا حَطّيتوا حَطّوا", 2],
  ["حَكى", "speak, talk", "d", "حْكي", "حْك", "حَكيت حَكيت حَكيتي حَكى حَكَت حَكينا حَكيتوا حَكوا", 1],
  ["مِشي", "walk", "d", "مْشي", "مْش", "مِشيت مِشيت مِشيتي مِشي مِشْيَت مِشينا مِشيتوا مِشْيوا", 2],
  ["نِسي", "forget", "d", "نْسى", "نْس", "نِسيت نِسيت نِسيتي نِسي نِسْيَت نِسينا نِسيتوا نِسْيوا", 2],
  ["اِشْتَرى", "buy", "d", "شْتَري", "شْتَر", "اِشْتَرَيْت اِشْتَرَيْت اِشْتَرَيْتي اِشْتَرى اِشْتَرَت اِشْتَرَيْنا اِشْتَرَيْتوا اِشْتَروا", 2],
  ["سافَر", "travel", "f", "سافِر", "سافْر", "سافَرِت سافَرِت سافَرْتي سافَر سافْرَت سافَرْنا سافَرْتوا سافَروا", 2],
  ["خَلَّص", "finish", "f", "خَلِّص", "خَلّْص", "خَلَّصِت خَلَّصِت خَلَّصْتي خَلَّص خَلّْصَت خَلَّصْنا خَلَّصْتوا خَلَّصوا", 2],
  ["حاوَل", "try", "f", "حاوِل", "حاوْل", "حاوَلِت حاوَلِت حاوَلْتي حاوَل حاوْلَت حاوَلْنا حاوَلْتوا حاوَلوا", 3],
  ["ساعَد", "help", "f", "ساعِد", "ساعْد", "ساعَدِت ساعَدِت ساعَدْتي ساعَد ساعْدَت ساعَدْنا ساعَدْتوا ساعَدوا", 3],
  ["أَكَل", "eat", "x", "", "", "أَكَلِت أَكَلِت أَكَلْتي أَكَل أَكْلَت أَكَلْنا أَكَلْتوا أَكَلوا", 1,
    "بوكِل بْتوكِل بْتوكْلي بوكِل بْتوكِل بْنوكِل بْتوكْلوا بوكْلوا", "أوكِل توكِل توكْلي يوكِل توكِل نوكِل توكْلوا يوكْلوا", "Many Ammanis say بَاكُل / بْتاكُل instead of بوكِل / بْتوكِل. Both are understood everywhere."],
  ["أَخَد", "take", "x", "", "", "أَخَدِت أَخَدِت أَخَدْتي أَخَد أَخْدَت أَخَدْنا أَخَدْتوا أَخَدوا", 2,
    "بوخِد بْتوخِد بْتوخْدي بوخِد بْتوخِد بْنوخِد بْتوخْدوا بوخْدوا", "أوخِد توخِد توخْدي يوخِد توخِد نوخِد توخْدوا يوخْدوا", "In Amman you will also hear بَاخُد / بْتاخُد. Imperative: خُد (m.), خُدي (f.), خُدوا (pl.)."],
  ["إِجا", "come", "x", "", "", "إِجيت إِجيت إِجيتي إِجا إِجَت إِجينا إِجيتوا إِجوا", 1,
    "باجي بْتيجي بْتيجي بيجي بْتيجي بْنيجي بْتيجوا بيجوا", "آجي تيجي تيجي ييجي تيجي نيجي تيجوا ييجوا", "Imperative is a different word: تَعال (m.), تَعالي (f.), تَعالوا (pl.)."]
];
var TENSES = { pres: ["b-present", "بـ + مُضارِع", "habits, general truths, and often 'now'"], past: ["Past", "الماضي", "finished actions"], fut: ["Future with رَح", "رَح + مُضارِع", "plans and predictions"], neg: ["Negative present", "ما + بـ", "'I don't…'"] };
var PRE = {
  pres: { s: ["بَ", "بْتِ", "بْتِ", "بِ", "بْتِ", "بْنِ", "بْتِ", "بِ"], h: ["بَ", "بِتْ", "بِتْ", "بِ", "بِتْ", "بِنْ", "بِتْ", "بِ"], f: ["بْ", "بِتْ", "بِتْ", "بِ", "بِتْ", "بِنْ", "بِتْ", "بِ"] },
  fut: { s: ["أَ", "تِ", "تِ", "يِ", "تِ", "نِ", "تِ", "يِ"], h: ["أَ", "تْ", "تْ", "يْ", "تْ", "نْ", "تْ", "يْ"], f: ["أَ", "تْ", "تْ", "يْ", "تْ", "نْ", "تْ", "يْ"] }
};
var SUF = ["", "", "ي", "", "", "", "وا", "وا"];
/* returns {w: full form, parts: [prefix, stem, suffix]} */
function conj(v, tense, p) {
  var t = v[2];
  if (tense === "past") { var pf = v[5].split(" ")[p]; return { w: pf, parts: ["", pf, ""] }; }
  if (tense === "neg") { var r = conj(v, "pres", p); return { w: "ما " + r.w, parts: ["ما " + r.parts[0], r.parts[1], r.parts[2]] }; }
  if (t === "x") { var f = (tense === "pres" ? v[7] : v[8]).split(" ")[p]; return { w: (tense === "fut" ? "رَح " : "") + f, parts: [tense === "fut" ? "رَح " : "", f, ""] }; }
  var pre = PRE[tense][t === "d" ? "s" : t][p], stem = SUF[p] ? v[4] : v[3];
  if (tense === "fut") pre = "رَح " + pre;
  return { w: pre + stem + SUF[p], parts: [pre, stem, SUF[p]] };
}

/* ---------- sentence frames (chunks): learn the frame, swap the slot ---------- */
var CHUNKS = [
  ["بِدّي …", "I want …", [["بِدّي أَروح عَالبيت", "I want to go home"], ["بِدّي كاسِة مَيّ", "I want a glass of water"], ["بِدّي أَشْتَري تِلِفون جْديد", "I want to buy a new phone"]], 1],
  ["بِدَّك …؟", "Do you want …?", [["بِدَّك قَهْوِة؟", "Do you want coffee?"], ["بِدَّك تيجي مَعْنا؟", "Do you want to come with us?"]], 1],
  ["شو بِدَّك …؟", "What do you want to …?", [["شو بِدَّك تِشْرَب؟", "What do you want to drink?"], ["شو بِدَّك توكِل؟", "What do you want to eat?"]], 1],
  ["لازِم …", "I / you have to …", [["لازِم أَروح هَسّا", "I have to go now"], ["لازِم تِحْكي مَعُه", "You have to talk to him"]], 1],
  ["مِش لازِم …", "There's no need to …", [["مِش لازِم تيجي بُكْرا", "You don't have to come tomorrow"], ["مِش لازِم تِدْفَع", "You don't need to pay"]], 2],
  ["بَقْدَر …؟", "Can I …?", [["بَقْدَر أَدْفَع بِالفيزا؟", "Can I pay by card?"], ["بَقْدَر أَقْعُد هون؟", "Can I sit here?"]], 1],
  ["ما بَقْدَر …", "I can't …", [["ما بَقْدَر أَجي اليوم", "I can't come today"], ["ما بَقْدَر أَنام مِن الحَرّ", "I can't sleep because of the heat"]], 2],
  ["رَح …", "I'm going to … / will …", [["رَح أَتَّصِل فيك بَعْدين", "I'll call you later"], ["رَح تِشْتي اليوم", "It's going to rain today"]], 1],
  ["كان بِدّي …", "I wanted to …", [["كان بِدّي أَحْكيلَك", "I wanted to tell you"], ["كان بِدّي أَجي، بَسّ تأَخَّرِت", "I wanted to come, but I was late"]], 2],
  ["صارْلي … بَ…", "I've been … for (time)", [["صارْلي ساعَة بَسْتَنّى", "I've been waiting for an hour"], ["صارْلي سَنَة بَتْعَلَّم عَرَبي", "I've been learning Arabic for a year"]], 3],
  ["صارْلي … ما …", "I haven't … for (time)", [["صارْلي سَنَة ما شُفْتَك", "I haven't seen you for a year"], ["صارْلي يومين ما نِمِت مْنيح", "I haven't slept well for two days"]], 3],
  ["قاعِد بَ…", "I'm (in the middle of) …ing", [["قاعِد بَشْتَغِل", "I'm working right now"], ["قاعْدِة بْتُطْبُخ", "She's cooking"]], 2],
  ["شو رَأْيَك …؟", "How about … / what do you think of …?", [["شو رَأْيَك نُطْلُع؟", "How about we go out?"], ["شو رَأْيَك بِالمَطْعَم الجّْديد؟", "What do you think of the new restaurant?"]], 2],
  ["ما في …", "There's no …", [["ما في مُشْكِلِة", "No problem"], ["ما في كَهْرَبا", "There's no electricity"]], 1],
  ["في …؟", "Is there …?", [["في صَيْدَلِيِّة قَريبِة؟", "Is there a pharmacy nearby?"], ["في حَدا هون؟", "Is anyone here?"]], 1],
  ["وين …؟", "Where …?", [["وين الحَمّام؟", "Where's the bathroom?"], ["وين ساكِن؟", "Where do you live?"]], 1],
  ["ليش …؟", "Why …?", [["ليش زَعْلان؟", "Why are you upset?"], ["ليش ما إِجيت مْبارِح؟", "Why didn't you come yesterday?"]], 1],
  ["إيمْتى …؟", "When …?", [["إيمْتى بِسَكِّر المَحَلّ؟", "When does the shop close?"], ["إيمْتى رَح توصَل؟", "When will you arrive?"]], 1],
  ["قَدّيش …؟", "How much / how long …?", [["قَدّيش حَقّ هاد؟", "How much is this?"], ["قَدّيش رَح تُقْعُد بِعَمّان؟", "How long will you stay in Amman?"]], 1],
  ["كيف …؟", "How …?", [["كيف بَروح عَالبَلَد؟", "How do I get downtown?"], ["كيف بِتْقولوا هاي بِالأُرْدُني؟", "How do you say this in Jordanian?"]], 1],
  ["لَمّا …", "When (clause) …", [["لَمّا توصَل، رِنّ عَلَيّ", "When you arrive, ring me"], ["لَمّا كُنْت صْغير، كُنْت أَحِبّ الكْنافِة", "When I was little, I used to love knafeh"]], 2],
  ["إِذا …", "If …", [["إِذا بِدَّك، بَجيبْلَك إِيّاه", "If you want, I'll bring it to you"], ["إِذا شَتَّت، ما رَح نُطْلُع", "If it rains, we won't go out"]], 2],
  ["لَوْ … كان …", "If (unreal) …, would have …", [["لَوْ بَعْرِف، كان حَكَيْتِلَّك", "If I'd known, I'd have told you"], ["لَوْ عِنْدي وَقِت، كان إِجيت", "If I had time, I'd have come"]], 4],
  ["عَشان …", "So that / because …", [["بَتْعَلَّم عَرَبي عَشان أَحْكي مَع النّاس", "I'm learning Arabic so I can talk with people"], ["تأَخَّرِت عَشان الأَزْمِة", "I was late because of the traffic"]], 2],
  ["…، بَسّ …", "…, but …", [["بِدّي أَجي، بَسّ مَشْغول", "I want to come, but I'm busy"], ["الأَكِل طَيِّب، بَسّ غالي", "The food is tasty, but expensive"]], 1],
  ["ما بَعْرِف إِذا …", "I don't know if …", [["ما بَعْرِف إِذا رَح يِقْدَر ييجي", "I don't know if he'll be able to come"], ["ما بَعْرِف إِذا المَحَلّ فاتِح", "I don't know if the shop is open"]], 3],
  ["بَحِبّ …", "I love / like …", [["بَحِبّ المَنْسَف", "I love mansaf"], ["بَحِبّ أَمْشي بِاللَّيْل", "I like walking at night"]], 1],
  ["ما بَحِبّ …", "I don't like …", [["ما بَحِبّ الزَّحْمِة", "I don't like crowds"], ["ما بَحِبّ أَسْتَنّى", "I don't like waiting"]], 1],
  ["خَلّيني …", "Let me …", [["خَلّيني أَشوف", "Let me see"], ["خَلّيني أَفَكِّر شْوَيّ", "Let me think a bit"]], 2],
  ["خَلّينا …", "Let's …", [["خَلّينا نُطْلُع بُكْرا", "Let's go out tomorrow"], ["خَلّينا نِحْكي بَعْدين", "Let's talk later"]], 2],
  ["يا رَيْت …", "I wish …", [["يا رَيْت أَقْدَر أَجي", "I wish I could come"], ["يا رَيْت تِضَلّ مَعْنا", "I wish you'd stay with us"]], 3],
  ["مِن زَمان …", "It's been a long time …", [["مِن زَمان ما شُفْتَك!", "Long time no see!"], ["مِن زَمان ما أَكَلِت مَنْسَف", "I haven't had mansaf in ages"]], 1],
  ["أَوَّل ما …", "As soon as …", [["أَوَّل ما توصَل، اِحْكيلي", "As soon as you arrive, tell me"], ["أَوَّل ما فاق، شِرِب قَهْوِة", "As soon as he woke up, he drank coffee"]], 3],
  ["قَبِل ما …", "Before …", [["لازِم نوكِل قَبِل ما نُطْلُع", "We must eat before we go out"], ["رِنّ عَلَيّ قَبِل ما تيجي", "Ring me before you come"]], 3],
  ["بَعِد ما …", "After …", [["بَعِد ما خَلَّصِت الشُّغُل، رُحِت عَالبيت", "After I finished work, I went home"], ["بَعِد ما تِتْغَدّى، تَعال", "After you have lunch, come over"]], 3],
  ["ضَلّ …", "Kept on …", [["ضَلّ يِحْكي ساعْتين", "He kept talking for two hours"], ["ضَلَّت تِسْتَنّى لَحَدّ ما إِجا", "She kept waiting until he came"]], 4],
  ["صار …", "Started to … / became …", [["صار يِشْتي", "It started raining"], ["صِرِت أَفْهَم أَكْثَر", "I've started understanding more"]], 3],
  ["عِنْدي …", "I have …", [["عِنْدي مَوْعِد بُكْرا", "I have an appointment tomorrow"], ["ما عِنْدي وَقِت", "I don't have time"]], 1],
  ["أَحْسَن إِشي …", "The best thing is …", [["أَحْسَن إِشي نِسْتَنّى شْوَيّ", "Best thing is we wait a bit"], ["أَحْسَن إِشي توخُد تَكْسي", "Best thing is you take a taxi"]], 3],
  ["مِتْأَكِّد إِنُّه …؟", "Are you sure that …?", [["مِتْأَكِّد إِنُّه مْسَكَّر؟", "Are you sure it's closed?"], ["مِتْأَكّْدِة إِنُّه اليوم؟", "(f.) Are you sure it's today?"]], 3]
];

/* ---------- "Where am I?" (the page can't read your location, so you pick the place) ---------- */
var WHERE = [
  ["cafe", "Café or restaurant", "بِالقَهْوِة / بِالمَطْعَم", "chat", ["food"], "cafe", "Order, ask for the bill, insist on paying."],
  ["taxi", "Taxi or on the street", "بِالتَّكْسي / بِالشّارِع", "pin", ["taxi"], "taxi", "Directions, the meter, 'drop me here'."],
  ["souq", "Shop or souq", "بِالسّوق", "coin", ["shop"], "shop", "Prices, bargaining, sizes."],
  ["home", "Visiting a family", "عِنْد ناس بِالبيت", "home", ["home", "life"], "aunt", "Hosting phrases, refusing politely, blessings."],
  ["work", "Work or university", "بِالشُّغُل / بِالجّامْعَة", "brief", ["work"], "uni", "Meetings, excuses, small talk with colleagues."],
  ["doctor", "Doctor or pharmacy", "عِنْد الدَّكْتور", "heart", ["health"], "doctor", "Symptoms, medicine, 'get well' wishes."],
  ["phone", "On the phone or WhatsApp", "عَالتِّلِفون", "chat", ["phone"], "free", "Openers, voice notes, ending a call."],
  ["trouble", "A problem or emergency", "في مُشْكِلِة", "bolt", ["help", "emo"], "landlord", "Complaints, asking for help, calming down."]
];

/* ---------- extra stories (levels 3 to 5) ---------- */
STORIES.push(
{ id: "s13", title: "Lost in Jabal Amman", ar: "ضايِع بِجَبَل عَمّان", level: 3, kind: "Story", intro: "Asking for directions, and why you should always ask twice.",
 lines: [["كُنْت ماشي بِجَبَل عَمّان، وفَجْأَة ما عْرِفِت وين أَنا.", "كُنْتُ أَمْشي في جَبَلِ عَمّان، وَفَجْأَةً لَمْ أَعْرِفْ أَيْنَ أَنا.", "I was walking in Jabal Amman, and suddenly I didn't know where I was."],
 ["سَأَلِت زَلَمِة واقِف جَنْب الدُّكّان: لَوْ سَمَحِت، كيف بَروح عَالدُّوّار الأَوَّل؟", "سَأَلْتُ رَجُلاً واقِفاً بِجانِبِ الدُّكّان: لَوْ سَمَحْت، كَيْفَ أَذْهَبُ إِلى الدُّوّارِ الأَوَّل؟", "I asked a man standing next to the shop: excuse me, how do I get to First Circle?"],
 ["قالّي: سَهْلِة! دُغْري، وبَعْدين أَوَّل يَمين، وبْتِلاقيه قُدّامَك.", "قالَ لي: سَهْل! إِلى الأَمامِ مُباشَرَةً، ثُمَّ أَوَّلُ يَمين، وَسَتَجِدُهُ أَمامَك.", "He told me: easy! Straight on, then the first right, and you'll find it in front of you."],
 ["مِشيت عَشِر دَقايِق، ولا إِشي! رِجِعِت وسَأَلِت سِتّ بِتْبيع وَرَق دَوالي.", "مَشَيْتُ عَشْرَ دَقائِق، وَلا شَيْء! عُدْتُ وَسَأَلْتُ سَيِّدَةً تَبيعُ وَرَقَ العِنَب.", "I walked ten minutes, and nothing! I went back and asked a lady selling vine leaves."],
 ["ضِحْكَت وقالَت: يا حَبيبي، هاد الزَّلَمِة بِدِلّ النّاس غَلَط مِن عِشْرين سَنِة!", "ضَحِكَتْ وَقالَتْ: يا عَزيزي، هذا الرَّجُلُ يَدُلُّ النّاسَ خَطَأً مُنْذُ عِشْرينَ سَنَة!", "She laughed and said: my dear, that man has been giving people wrong directions for twenty years!"],
 ["وَصَّلَتْني لَحَدّ الدُّوّار بِنَفِسْها، وما رِضْيَت توخُد ولا قِرِش.", "أَوْصَلَتْني إِلى الدُّوّارِ بِنَفْسِها، وَلَمْ تَرْضَ أَنْ تَأْخُذَ وَلا قِرْشاً.", "She walked me all the way to the circle herself, and wouldn't take a single piaster."],
 ["مِن يومْها، إِذا حَدا سَأَلْني عَن طَريق، بَقولُّه: اِسْأَل مَرْتين!", "مُنْذُ ذلِكَ اليَوْم، إِذا سَأَلَني أَحَدٌ عَنْ طَريق، أَقولُ لَهُ: اِسْأَلْ مَرَّتَيْن!", "Since that day, if anyone asks me the way, I tell them: ask twice!"]],
 qs: [{ q: "What did the first man tell him?", o: ["Straight on, then the first right", "Take a taxi", "Go back down the hill"], a: 0 },
  { q: "Who finally helped him?", o: ["A police officer", "A lady selling vine leaves", "A taxi driver"], a: 1 },
  { q: "What does دُغْري mean?", o: ["Left", "Straight on", "Behind"], a: 1 }] },
{ id: "s14", title: "A voice note from the landlord", ar: "فويس مِن صاحِب الشَّقَّة", level: 3, kind: "Voice note", intro: "Real voice notes are full of fillers (يَعْني، فَ، آه). Listen for the information.",
 lines: [["مَرْحَبا أُسْتاذ، أَنا أَبو خالِد، صاحِب الشَّقَّة.", "مَرْحَباً يا أُسْتاذ، أَنا أَبو خالِد، صاحِبُ الشَّقَّة.", "Hello, sir, it's Abu Khaled, the flat's owner."],
 ["بَسّ حَبّيت أَحْكيلَك إِنُّه بُكْرا الصُّبُح رَح تِنْقِطِع المَيّ مِن السّاعَة تِسْعَة لَلسّاعَة وَحْدِة.", "أَرَدْتُ فَقَطْ أَنْ أُخْبِرَكَ أَنَّ الماءَ سَيَنْقَطِعُ غَداً صَباحاً مِنَ التّاسِعَةِ حَتّى الواحِدَة.", "I just wanted to tell you that tomorrow morning the water will be cut from nine until one."],
 ["فَ يَعْني، عَبّي كَم قَنّينِة مَيّ مِن اللَّيْل، عَشان ما تِتْبَهْدَل.", "لِذا، اِمْلَأْ بَعْضَ قَناني الماءِ مِنَ اللَّيْل، حَتّى لا تَتَعَب.", "So, I mean, fill a few bottles of water tonight, so you're not stuck."],
 ["وكَمان، الزَّلَمِة تَبَع الصِّيانَة رَح ييجي يْشوف السَّخّان، إِذا بِتْكون بِالبيت.", "وَأَيْضاً، عامِلُ الصِّيانَةِ سَيَأْتي لِيَفْحَصَ السَّخّان، إِذا كُنْتَ في البَيْت.", "Also, the maintenance guy will come to look at the water heater, if you'll be home."],
 ["إِذا مِش موجود، ولا يْهِمَّك، بَعْطيه المُفْتاح الاِحْتِياط.", "إِذا لَمْ تَكُنْ مَوْجوداً، فَلا تَقْلَق، سَأُعْطيهِ المِفْتاحَ الاِحْتِياطِيّ.", "If you're not there, don't worry, I'll give him the spare key."],
 ["آه، وبِالنِّسْبِة لَلأُجْرَة، مِش مِسْتَعْجِل، بَسّ إِذا بْتِقْدَر قَبِل آخِر الشَّهِر بِكون أَحْسَن.", "آه، وَبِالنِّسْبَةِ لِلإيجار، لَسْتُ مُسْتَعْجِلاً، لكِنْ إِذا اسْتَطَعْتَ قَبْلَ نِهايَةِ الشَّهْرِ يَكونُ أَفْضَل.", "Oh, and about the rent, I'm not in a hurry, but if you can before the end of the month that would be better."],
 ["يَلّا، يِعْطيك العافْيِة، وإِذا بِدَّك إِشي رِنّ عَلَيّ بِأَيّ وَقِت. سَلام.", "حَسَناً، أَعْطاكَ اللهُ العافِيَة، وَإِذا احْتَجْتَ شَيْئاً اتَّصِلْ بي في أَيِّ وَقْت. مَعَ السَّلامَة.", "Right, God give you strength, and if you need anything ring me any time. Bye."]],
 qs: [{ q: "When will the water be cut?", o: ["Tomorrow from 9 to 1", "All day today", "Tonight"], a: 0 },
  { q: "What should you do tonight?", o: ["Fill some water bottles", "Pay the rent", "Call the maintenance man"], a: 0 },
  { q: "ولا يْهِمَّك means…", o: ["Don't worry", "Hurry up", "It doesn't matter to me"], a: 0 }] },
{ id: "s15", title: "Match night at the café", ar: "سَهْرِة الماتْش بِالقَهْوِة", level: 4, kind: "Story", intro: "Fast, emotional, slangy speech. The national team is called النَّشامى.",
 lines: [["اليوم ماتْش النَّشامى، والقَهْوِة مَلْيانِة عَالآخِر.", "اليَوْمَ مُباراةُ المُنْتَخَبِ الأُرْدُنِيّ، وَالمَقْهى مُمْتَلِئٌ تَماماً.", "Tonight the national team is playing, and the café is packed to the brim."],
 ["سامي: يا زَلَمِة، إِذا ما سَجَّلْنا هَالمَرَّة، أَنا بَطَّلِت أَحْضَر كورِة!", "سامي: يا رَجُل، إِذا لَمْ نُسَجِّلْ هذِهِ المَرَّة، سَأَتَوَقَّفُ عَنْ مُشاهَدَةِ الكُرَة!", "Sami: Man, if we don't score this time, I'm done watching football!"],
 ["عُمَر: كُلّ مَرَّة بِتْقول هيك، وكُلّ مَرَّة بِتْكون أَوَّل واحَد قاعِد هون.", "عُمَر: كُلَّ مَرَّةٍ تَقولُ هكَذا، وَكُلَّ مَرَّةٍ تَكونُ أَوَّلَ مَنْ يَجْلِسُ هُنا.", "Omar: You say that every time, and every time you're the first one sitting here."],
 ["فَجْأَة الكُلّ وِقِف: الطّابِة بِالشَّبَك! جول!", "فَجْأَةً وَقَفَ الجَميع: الكُرَةُ في الشَّبَكَة! هَدَف!", "Suddenly everyone stood up: the ball's in the net! Goal!"],
 ["صار في صْياح وتَصْفيق، والقَهْوَجي وَزَّع شاي عَحْسابُه.", "صارَ هُناكَ صُراخٌ وَتَصْفيق، وَوَزَّعَ صاحِبُ المَقْهى الشّايَ عَلى حِسابِه.", "There was shouting and clapping, and the café owner handed out tea on the house."],
 ["سامي: شِفِت؟ قُلْتِلْكو! هالفَريق ما بِخَيِّب الظَّنّ.", "سامي: أَرَأَيْتُم؟ قُلْتُ لَكُم! هذا الفَريقُ لا يُخَيِّبُ الظَّنّ.", "Sami: See? I told you! This team never lets you down."],
 ["عُمَر ضِحِك: قَبِل خَمِس دَقايِق كان بِدَّك تْبَطِّل تِحْضَر!", "ضَحِكَ عُمَر: قَبْلَ خَمْسِ دَقائِقَ كُنْتَ تُريدُ أَنْ تَتَوَقَّفَ عَنِ المُشاهَدَة!", "Omar laughed: five minutes ago you wanted to quit watching!"],
 ["وخِلْصِت المَباراة واحَد صِفِر، والشَّوارِع وِلْعَت زَوامير لَنُصّ اللَّيْل.", "وَانْتَهَتِ المُباراةُ بِهَدَفٍ دونَ رَدّ، وَامْتَلَأَتِ الشَّوارِعُ بِأَصْواتِ الأَبْواقِ حَتّى مُنْتَصَفِ اللَّيْل.", "The match ended one–nil, and the streets blared with car horns until midnight."]],
 qs: [{ q: "Who are النَّشامى here?", o: ["Jordan's national team", "The café staff", "Sami's cousins"], a: 0 },
  { q: "بَطَّلِت means…", o: ["I quit / stopped", "I started", "I won"], a: 0 },
  { q: "What did the café owner do?", o: ["Handed out tea for free", "Closed early", "Turned off the TV"], a: 0 }] },
{ id: "s16", title: "Advice from a big brother", ar: "نَصيحَة مِن أَخ كْبير", level: 5, kind: "Monologue", intro: "Unreal conditionals (لَوْ … كان), proverbs and persuasive speech.",
 lines: [["اِسْمَع مِنّي يا خوي، الدِّنْيا مِش دايْماً زَيّ ما بِدَّك.", "اِسْمَعْ مِنّي يا أَخي، الدُّنْيا لَيْسَتْ دائِماً كَما تُريد.", "Listen to me, brother, life isn't always the way you want it."],
 ["لَوْ كُنْت بَعْرِف وأَنا بِعُمْرَك إِلّي بَعْرِفُه هَسّا، كان وَفَّرِت عَحالي تَعَب كْتير.", "لَوْ كُنْتُ أَعْرِفُ وَأَنا في عُمْرِكَ ما أَعْرِفُهُ الآن، لَوَفَّرْتُ عَلى نَفْسي تَعَباً كَثيراً.", "If I'd known at your age what I know now, I'd have saved myself a lot of trouble."],
 ["أَوَّل إِشي: المَصاري بْتيجي وبِتْروح، بَسّ السُّمْعَة إِذا راحَت ما بْتِرْجَع.", "أَوَّلُ شَيْء: المالُ يَأْتي وَيَذْهَب، لكِنَّ السُّمْعَةَ إِذا ذَهَبَتْ لا تَعود.", "First: money comes and goes, but your reputation, once gone, doesn't come back."],
 ["ثاني إِشي: صاحِب إِلّي بِسْوى، مِش إِلّي بِضَحّْكَك وبَسّ. زَيّ ما بِقولوا: قُلّي مين صاحْبَك، بَقولَّك مين إِنْتَ.", "ثانِياً: صادِقْ مَنْ يَسْتَحِقّ، لا مَنْ يُضْحِكُكَ فَقَط. كَما يَقولون: قُلْ لي مَنْ صَديقُك، أَقُلْ لَكَ مَنْ أَنْت.", "Second: befriend people who are worth it, not just the ones who make you laugh. As they say: tell me who your friend is and I'll tell you who you are."],
 ["وثالِث إِشي، وهاد أَهَمّ إِشي: لا تِسْتَحي تِسْأَل. إِلّي بِسْأَل ما بِتوه.", "وَثالِثاً، وَهذا أَهَمُّ شَيْء: لا تَخْجَلْ مِنَ السُّؤال. مَنْ يَسْأَلُ لا يَضيع.", "Third, and this is the most important: don't be shy to ask. Whoever asks doesn't get lost."],
 ["أَنا عارِف إِنَّك هَسّا بِتْقول بِقَلْبَك: أَخوي قاعِد بِتْفَلْسَف.", "أَنا أَعْلَمُ أَنَّكَ تَقولُ الآنَ في نَفْسِك: أَخي يَتَفَلْسَف.", "I know right now you're thinking: my brother is philosophising again."],
 ["ماشي، اِضْحَك. بَسّ بَعِد عَشِر سْنين رَح تِتْذَكَّر هالحَكي، وتِحْكيه لَأَخوك الزْغير.", "حَسَناً، اِضْحَكْ. لكِنْ بَعْدَ عَشْرِ سَنَواتٍ سَتَتَذَكَّرُ هذا الكَلام، وَتَقولُهُ لِأَخيكَ الصَّغير.", "Fine, laugh. But in ten years you'll remember these words and say them to your little brother."]],
 qs: [{ q: "What doesn't come back once it's gone?", o: ["Money", "Reputation", "Friends"], a: 1 },
  { q: "إِلّي بِسْأَل ما بِتوه means…", o: ["Whoever asks doesn't get lost", "Silence is golden", "Patience is the key to relief"], a: 0 },
  { q: "لَوْ كُنْت بَعْرِف… كان وَفَّرِت expresses…", o: ["An unreal past condition", "A future plan", "A polite command"], a: 0 }] }
);

/* ---------- extra speaking prompts ---------- */
ORAL.push(
  ["شو بْتِعْمَل يوم الجُّمْعَة عادَةً؟", "What do you usually do on Fridays?", "بَصَلّي الجُّمْعَة، وبَعْدين بَتْغَدّى مَع العيلِة، وبِالعَصِر بَطْلَع مِشْوار.", 2],
  ["اِحْكيلي عَن أَكْلِة بِتْحِبّها، وكيف بْتِنْعِمِل.", "Tell me about a dish you love and how it's made.", "بَحِبّ المَقْلوبِة. بْنِقْلي الباذِنْجان والزَّهْرَة، بْنُطْبُخ الرُّزّ مَع الجّاج، وبَعْدين بْنِقْلِبْها عَالصّينِيِّة.", 3],
  ["شو أَصْعَب إِشي واجَهْتُه بِالأُرْدُن؟", "What was the hardest thing you faced in Jordan?", "أَصْعَب إِشي كان اللَّهْجَة بِالأَوَّل: النّاس بِحْكوا بِسُرْعَة وبِسْتَعْمْلوا كَلِمات ما كُنْت أَعْرِفْها.", 3],
  ["اِحْكي عَن مَوْقِف مُحْرِج صارْلَك.", "Talk about an embarrassing moment that happened to you.", "مَرَّة سَلَّمِت عَلى واحَد مِفْكْرُه صاحْبي، وطِلِع واحَد غَريب! ضْحِكْنا إِحْنا الثّْنين.", 3],
  ["شو الفَرِق بَيْن عَمّان والمَدينِة إِلّي إِنْتَ مِنْها؟", "What's the difference between Amman and your home city?", "عَمّان كُلّْها جْبال، طْلوع ونْزول، أَمّا مَدينْتي سَهْلِة وفيها شَجَر كْتير وجَوّْها رَطِب.", 3],
  ["إِذا صاحْبَك زِعِل مِنَّك، كيف بِتْراضيه؟", "If your friend got upset with you, how would you make up?", "بَتَّصِل فيه، وبَعْزْمُه عَلى قَهْوِة، وبَقولُّه: حَقَّك عَلَيّ، ما كان قَصْدي.", 3],
  ["لَوْ رِبِحِت مِلْيون دينار، شو بْتِعْمَل؟", "If you won a million dinars, what would you do?", "لَوْ رِبِحِت مِلْيون، كان اشْتَرَيْت بيت لَأَهْلي، وسافَرِت، وتْبَرَّعِت بِجُزْء مِنْهُم.", 4],
  ["كيف بِتْقَنِّع صاحْبَك يِتْعَلَّم لُغَة جْديدِة؟", "How would you persuade a friend to learn a new language?", "بَقولُّه إِنُّه اللُّغَة بِتْفَتِّح أَبْواب، وبِتْخَلّيك تِفْهَم النّاس مِن جُوّا، مِش بَسّ كَلام.", 4],
  ["كيف بِتِتْخَيَّل حَياتَك بَعِد خَمِس سْنين؟", "How do you picture your life in five years?", "إِن شاءَ الله بِكون بَحْكي عَرَبي بِطَلاقَة، وشَغّال بِشُغُل بَحِبُّه، وعايِش قَريب مِن أَهْلي.", 4],
  ["شو رَأْيَك بِالسّوشال ميدْيا؟ مُفيدِة وَلّا مُضِرَّة؟", "Is social media useful or harmful, in your opinion?", "بِرَأْيي هِيِّ سِلاح ذو حَدَّيْن: بِتْقَرِّب البْعيد، بَسّ بِتْبَعِّد القَريب إِذا ما انْتَبَهْنا.", 5],
  ["اِشْرَح مَثَل شَعْبي بِتْحِبُّه.", "Explain a folk proverb you like.", "بَحِبّ: الجّار قَبِل الدّار. يَعْني قَبِل ما تِشْتَري بيت، شوف مين جيرانَك.", 5],
  ["لَوْ كُنْت وَزير التَّعْليم، شو أَوَّل إِشي بِتْغَيّْرُه؟", "If you were minister of education, what would you change first?", "كان خَلَّيْت التَّعْليم عَمَلي أَكْثَر، وقَلَّلِت الحِفِظ، وزِدِت الرِّحْلات والمَشاريع.", 5]
);

/* ---------- what to learn, in what order ---------- */
var CURRICULUM = `
<h2>What to learn, in what order</h2>
<p>You already understand a lot. What usually blocks heritage-type and "lived there" learners is not words but <b>automatic grammar</b> (verb forms come out wrong under pressure), <b>chunks</b> (you translate word by word) and <b>speaking time</b>. So the order below front-loads the things you will use in every sentence, and the app gives each one a drill.</p>
<table class="ctab">
<tr><th>Priority</th><th>Learn</th><th>Why it comes now</th><th>Practise it in</th></tr>
<tr><td><b>1</b></td><td>The verb engine: b-present, past, رَح future, ما / مِش negation, for all 8 persons</td><td>Every sentence has a verb. Slow verb forms are the main reason speech feels hesitant.</td><td>Practice Gym: Verb dojo (speak mode), Levels 1 and 2</td></tr>
<tr><td><b>2</b></td><td>Pronoun suffixes (ـي، ـَك، ـِك، ـُه، ـْها، ـْنا، ـْكو، ـْهُم) and بِدّ / عِنْد / مَع + suffix</td><td>"I want", "I have", "with me": the backbone of daily speech.</td><td>Lessons, Daily 10, Sentence builder</td></tr>
<tr><td><b>3</b></td><td>The 40 sentence frames (بِدّي…، لازِم…، صارْلي…، لَوْ… كان…)</td><td>Fluent speakers think in chunks, not single words (Wray 2002). A frame + a slot gives you hundreds of sentences.</td><td>Practice Gym: Sentence frames</td></tr>
<tr><td><b>4</b></td><td>The top 1,500 to 2,000 words and phrases of daily life</td><td>In studies of spoken English, 2,000 to 3,000 word families cover about 95% of conversation (Adolphs and Schmitt 2003); 98% needs far more (Nation 2006). Same logic for Arabic: frequent words first, dialect-only words early.</td><td>Daily 10, Flashcards, Speed match</td></tr>
<tr><td><b>5</b></td><td>Pragmatics: greetings and their replies, blessings, insisting, refusing, condolences</td><td>Getting these wrong sounds rude even when the grammar is right; getting them right sounds local.</td><td>Phrasebook, Real-life scenes, Where am I?</td></tr>
<tr><td><b>6</b></td><td>Pronunciation that changes meaning: ع ح ق ء, the emphatics, the g / ʔ choice for ق, vowel length</td><td>Listeners forgive accent, not confusion. Shadowing fixes rhythm fastest (Hamada 2016).</td><td>Speaking lab: shadowing; Listening lab: dictation</td></tr>
<tr><td><b>7</b></td><td>Fuṣḥā → Ammiyah conversion habits (لا → ما/مِش، سَوْفَ → رَح، الذي → إِلّي، هذا → هاد)</td><td>You know Fuṣḥā: turning it into dialect on the fly is your fastest route to range.</td><td>Practice Gym: Fuṣḥā to Ammiyah</td></tr>
<tr><td><b>8</b></td><td>Discourse: storytelling (كان + present for "used to"), opinions, conditionals, connectors (يَعْني، المُهِمّ، أَصْلاً، عَلى كُلّ حال)</td><td>The difference between B1 and B2 is holding the floor for a minute.</td><td>Oral answers, Live talk, Writing lab, Levels 4 and 5</td></tr>
<tr><td><b>9</b></td><td>Authentic input every day: voice notes, podcasts, series, songs</td><td>Comprehensible input builds the ear (Krashen); pushed output and feedback build accuracy (Swain 1985; Long 1996).</td><td>Media library, Stories, Listening lab</td></tr>
</table>
<h3>Which materials, and how much</h3>
<ul>
<li><b>Daily (about 45 to 60 minutes):</b> Daily 10 + flashcards (10 min), one Gym round in speak mode (10 min), one story or episode with Arabic audio (15 min), Live talk or a real conversation (10 to 15 min), shadow 5 lines (5 min).</li>
<li><b>Weekly:</b> one writing task corrected by Nashmi, one full scene role-play, one hour of a Jordanian series without English subtitles (Arabic subtitles are fine), one real voice note to a Jordanian friend.</li>
<li><b>Monthly:</b> a level exam, and a 3-minute recording of yourself describing your month. Compare recordings: this is the clearest proof of progress.</li>
</ul>
<h3>Realistic targets</h3>
<p>The US Foreign Service Institute puts Arabic in its hardest category (about 2,200 class hours to professional level for English speakers starting from zero). You are not starting from zero: you have years of exposure and Fuṣḥā. With about an hour a day, aim for a <b>confident B1 speaker in 3 months</b> and a <b>solid B2 in 12 months</b>: talking about most topics, following series, telling stories with natural chunks. "Native-like" in specific situations (shops, taxis, family visits) comes sooner than native-like everywhere; that is normal.</p>
<h3>Why the Practice Gym works</h3>
<ul>
<li><b>Retrieval, not re-reading:</b> every drill makes you produce the answer first (Roediger and Karpicke 2006).</li>
<li><b>Speaking out loud:</b> output forces you to notice gaps that listening hides (Swain 1985).</li>
<li><b>Interleaving:</b> mixing problem types beats practising one type at a time (Rohrer and Taylor 2007), so the dojo mixes persons and tenses instead of drilling one table.</li>
<li><b>Fast feedback and streaks:</b> immediate correction and small daily goals keep practice going (Ryan and Deci's self-determination theory: competence, autonomy, relatedness).</li>
</ul>
<p class="mut"><small>Added sources: Adolphs, S. &amp; Schmitt, N. (2003) Lexical coverage of spoken discourse, Applied Linguistics 24(4). Wray, A. (2002) Formulaic Language and the Lexicon, CUP. Swain, M. (1985) Communicative competence: some roles of comprehensible input and output. Long, M. (1996) The role of the linguistic environment in SLA. Rohrer, D. &amp; Taylor, K. (2007) The shuffling of mathematics problems improves learning, Instructional Science 35. Ryan, R. &amp; Deci, E. (2000) Self-determination theory, American Psychologist 55(1). FSI language difficulty rankings (US Department of State).</small></p>`;
RESEARCH = CURRICULUM + RESEARCH;
