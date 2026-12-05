/* LEVELS 2 and 3 — sentence building, verb system, aspect, conditionals */
"use strict";

COURSES.nouns = {
  title: "Nouns, adjectives and comparing", ar: "الأَسْماء والصِّفات", level: 2, color: "#e040fb", icon: "shapes",
  blurb: "Gender, dual, the plurals people really use, adjective agreement, colours, and comparing with أَكْبَر مِن and أَحْسَن إِشي.",
  objectives: ["Make duals and common plurals", "Agree adjectives with nouns, including non-human plurals", "Compare and use superlatives", "Describe people, places and things"],
  lessons: [
    { id: "nn1", title: "Gender, dual and plural", body: `
<p>Gender works as in Fuṣḥā: most nouns ending in ة are feminine. Ammiyah simplifies the rest.</p>
${F("Dual", `Noun + ${A("ـين")} (-ēn): ${A("كِتابين")} two books, ${A("يومين")} two days, ${A("ساعْتين")} two hours (ة → ت). No -ān form in speech.`)}
${F("Sound plurals", `Masculine ${A("ـين")}: ${A("مُهَنْدِسين")}. Feminine ${A("ـات")}: ${A("سَيّارات")}. The Fuṣḥā ـون never appears in speech.`)}
<h3>Broken plurals you hear daily</h3>
${X([["بَيْت → بْيوت", "بَيْت → بُيوت", "house"], ["وَلَد → وْلاد", "وَلَد → أَوْلاد", "boy, child → children"], ["بِنِت → بَنات", "بِنْت → بَنات", "girl"], ["زَلَمِة → زْلام", "رَجُل → رِجال", "man"], ["مَرَة → نِسْوان", "اِمْرَأَة → نِساء", "woman"], ["صاحِب → صْحاب", "صاحِب → أَصْحاب", "friend"], ["شَغْلِة → شَغْلات", "شَيْء → أَشْياء", "thing, matter"], ["يوم → إِيّام", "يَوْم → أَيّام", "day"], ["شَهِر → شْهور", "شَهْر → شُهور", "month"], ["سَنِة → سْنين", "سَنَة → سَنَوات", "year"], ["مَحَلّ → مَحَلّات", "مَحَلّ → مَحَلّات", "shop"], ["كِتاب → كُتُب", "كِتاب → كُتُب", "book"]])}
${CUL(`${A("زَلَمِة")} (man, guy) and ${A("مَرَة")} (woman; also "wife") are everyday Jordanian words. ${A("يا زَلَمِة!")} is a common exclamation: "Come on, man!"`)}`,
      task: { q: "'Two hours':", o: ["ساعْتين", "ساعَتان", "تْنين ساعات", "ساعات تْنين"], c: 0, a: "Dual -ēn, ة → ت: ساعْتين." } },
    { id: "nn2", title: "Adjectives and agreement", body: `
${F("Agreement", `Adjective follows the noun and agrees in gender and definiteness: ${A("بَيْت كْبير")} a big house · ${A("البَيْت الكْبير")} the big house · ${A("سَيّارَة حِلْوِة")} a nice car.`)}
${F("Plurals", `People: plural adjective ${A("وْلاد شاطْرين")} clever kids. Things: feminine singular <b>or</b> plural: ${A("سَيّارات غالْيِة")} expensive cars.`)}
${X([["كْبير / صْغير", "كَبير / صَغير", "big / small"], ["طَويل / قَصير", "طَويل / قَصير", "tall, long / short"], ["حِلو / بَشِع", "جَميل / قَبيح", "nice / ugly"], ["جْديد / قَديم", "جَديد / قَديم", "new / old"], ["غالي / رْخيص", "غالٍ / رَخيص", "expensive / cheap"], ["سْخِن / بارِد", "ساخِن / بارِد", "hot / cold"], ["مَليان / فاضي", "مُمْتَلِئ / فارِغ", "full / empty, free"], ["مَبْسوط / زَعْلان", "سَعيد / حَزين، غاضِب", "happy / upset"], ["تَعْبان / مِرْتاح", "مُتْعَب / مُرْتاح", "tired / relaxed"], ["شاطِر / كَسْلان", "ماهِر / كَسول", "clever, good at / lazy"], ["نْضيف / وِسِخ", "نَظيف / وَسِخ", "clean / dirty"], ["قَريب / بْعيد", "قَريب / بَعيد", "near / far"]])}
<h3>Colours</h3>
${X([["أَحْمَر، حَمْرا، حُمُر", "أَحْمَر، حَمْراء، حُمْر", "red (m., f., pl.)"], ["أَبْيَض، بَيْضا", "أَبْيَض، بَيْضاء", "white"], ["أَسْوَد، سَوْدا", "أَسْوَد، سَوْداء", "black"], ["أَخْضَر، خَضْرا", "أَخْضَر، خَضْراء", "green"], ["أَزْرَق، زَرْقا", "أَزْرَق، زَرْقاء", "blue"], ["أَصْفَر، صَفْرا", "أَصْفَر، صَفْراء", "yellow"], ["بُنّي، رَمادي، زَهْري", "بُنِّيّ، رَمادِيّ، وَرْدِيّ", "brown, grey, pink"]])}
${TIP(`Intensify with ${A("كْتير")} after the adjective (${A("حِلو كْتير")}), or with ${A("كْتير كْتير")}, ${A("بِشَكِل")}, ${A("مَرَّة")} (young people). Soften with ${A("شْوَيّ")}: ${A("غالي شْوَيّ")} a bit pricey.`)}`,
      task: { q: "'The old cars' (things):", o: ["السَّيّارات القَديمِة", "السَّيّارات قَديمِة", "سَيّارات القَديمِة", "السَّيّارات القُدَما"], c: 0, a: "Definite noun + definite adjective; non-human plural takes feminine singular." } },
    { id: "nn3", title: "Comparing: أَكْبَر، أَحْسَن، زَيّ", body: `
${F("Comparative", `أَفْعَل + ${A("مِن")}: ${A("أَكْبَر مِن")} bigger than, ${A("أَرْخَص مِن")} cheaper than. It does not change for gender or number.`)}
${F("Superlative", `أَفْعَل + noun: ${A("أَحْسَن مَطْعَم")} the best restaurant · or ${A("الأَحْسَن")} the best one.`)}
${X([["عَمّان أَكْبَر مِن إِرْبِد", "عَمّانُ أَكْبَرُ مِنْ إِرْبِد", "Amman is bigger than Irbid"], ["هاد أَحْسَن إِشي", "هٰذا أَفْضَلُ شَيْء", "This is the best thing"], ["أَطْيَب مَنْسَف أَكَلْتو", "أَلَذُّ مَنْسَفٍ أَكَلْتُه", "The tastiest mansaf I've eaten"], ["هِيِّ زَيّ أُمّْها", "هِيَ مِثْلُ أُمِّها", "She's like her mother"], ["نَفْس الإِشي", "الشَّيْءُ نَفْسُه", "The same thing"], ["أَكْتَر شْوَيّ", "أَكْثَرُ قَليلاً", "A bit more"], ["أَقَلّ إِشي", "عَلى الأَقَلّ", "At least"]])}
${TIP(`${A("أَحْسَن")} is also "better": ${A("أَحْسَن تِرْتاح")} you'd better rest. And ${A("أَحْسَن ناس")} means "the best people", a common compliment.`)}`,
      task: { q: "'This shop is cheaper than that one':", o: ["هاد المَحَلّ أَرْخَص مِن هَداك", "هاد المَحَلّ رْخيص مِن هَداك", "هاد المَحَلّ الأَرْخَص هَداك", "هاد المَحَلّ أَرْخَصَة مِن هَداك"], c: 0, a: "أَرْخَص مِن." } }
  ]
};
BANK.nouns = [
  { q: "Plural of بَيْت:", o: ["بَيْتات", "بْيوت", "أَبْيات", "بَيْتين"], a: 1, e: "بْيوت." },
  { q: "'Two days':", o: ["يومين", "يَوْمان", "تْنين يوم", "إِيّام تْنين"], a: 0, e: "Dual -ēn." },
  { q: "Feminine of أَحْمَر:", o: ["أَحْمَرَة", "حَمْرا", "حُمُر", "حَمْراء only in writing"], a: 1, e: "حَمْرا." },
  { q: "'She is taller than me':", o: ["هِيِّ أَطْوَل مِنّي", "هِيِّ طْويلِة مِنّي", "هِيِّ طولى مِنّي", "هِيِّ أَطْوَلَة مِنّي"], a: 0, e: "أَطْوَل مِن, invariable." },
  { q: "زَلَمِة means:", o: ["man, guy", "old woman", "neighbour", "boss"], a: 0, e: "Plural زْلام." }
];

COURSES.prep = {
  title: "Prepositions and object pronouns", ar: "حُروف الجَرّ والضَّمايِر المُتَّصِلِة", level: 2, color: "#2bd96b", icon: "link",
  blurb: "عَ، بـ، لَـ، مِن، عِنْد, place words, and the stacked suffixes that make Ammiyah sound fast: جِبْتِلَّك، قُلْتِلْها، ما بَعْرِفْهاش.",
  objectives: ["Use the core prepositions and their contractions", "Attach object pronouns to verbs", "Use the -l- indirect object suffix", "Stack suffixes with negation ـش"],
  lessons: [
    { id: "pp1", title: "Core prepositions and place words", body: `
${X([["عَ / عَلى", "عَلى / إِلى", "on; to (a place): رايِح عالسّوق", "عَ + ال = عالـ"], ["بـ", "في / بِـ", "in, at, with (a tool): بِالبَيْت، بِالسَّيّارَة"], ["لَـ", "إِلى / لِـ", "to (a place or person): لَعَمّان، لَإِلَك"], ["مِن", "مِنْ", "from; also 'ago': مِن سَنِة a year ago"], ["مَع", "مَعَ", "with"], ["عِنْد", "عِنْدَ", "at someone's place: عِنْد أَهْلي"], ["لَعِنْد", "إِلى عِنْد", "to someone's place: رايِح لَعِنْد خالْتي"], ["فوق / تَحِت", "فَوْق / تَحْت", "above / below"], ["قُدّام / وَرا", "أَمامَ / وَراءَ", "in front of / behind"], ["جَنْب / حَدّ", "بِجانِب", "next to (حَدّ is very Jordanian)"], ["جُوّا / بَرّا", "داخِل / خارِج", "inside / outside"], ["بين", "بَيْنَ", "between"], ["بِدون / بَلا", "بِدون", "without: قَهْوِة بَلا سُكَّر"], ["عَشان / مِشان", "مِنْ أَجْل", "for, because of"]])}
${F("Contractions", `عَ + ال → ${A("عالـ")}: ${A("عالبَيْت")} · بـ + ال → ${A("بالـ")}: ${A("بالمَطْبَخ")} · لَـ + ال → ${A("لَلـ")}: ${A("لَلجامْعَة")}`)}`,
      task: { q: "'I'm going to my aunt's place':", o: ["رايِح لَعِنْد خالْتي", "رايِح عِنْد خالْتي فوق", "رايِح مِن خالْتي", "رايِح بِخالْتي"], c: 0, a: "لَعِنْد = to someone's place." } },
    { id: "pp2", title: "Object pronouns on verbs", body: `
<p>Object pronouns are the same suffixes as on nouns, except "me" is ${A("ـني")}.</p>
${CJ([["me", "شافْني", "رَآني", "he saw me"], ["you (m.)", "شافَك", "رَآكَ", "he saw you"], ["you (f.)", "شافِك", "رَآكِ", "he saw you (f.)"], ["him", "شافو", "رَآهُ", "he saw him"], ["her", "شافْها", "رَآها", "he saw her"], ["us", "شافْنا", "رَآنا", "he saw us"], ["you (pl.)", "شافْكُم", "رَآكُمْ", "he saw you all"], ["them", "شافْهُم", "رَآهُمْ", "he saw them"]])}
${F("After a vowel", `If the verb ends in a vowel, the vowel lengthens and "him" becomes silent h: ${A("شافوه")} they saw him, ${A("حَكيتو")} I told it, ${A("نْسيتو")} I forgot it.`)}
${X([["بَعْرِفو", "أَعْرِفُه", "I know him"], ["بْتِعْرِفْني؟", "هَلْ تَعْرِفُني؟", "Do you know me?"], ["خُدْها", "خُذْها", "Take it (f. thing)"], ["جيبو", "أَحْضِرْهُ", "Bring it"], ["ما بَعْرِفْهاش", "لا أَعْرِفُها", "I don't know her"]])}`,
      task: { q: "'Do you (m.) love me?'", o: ["بْتِحِبّْني؟", "بْتِحِبّيني؟", "بَحِبَّك؟", "بِحِبّْني؟"], c: 0, a: "بْتِحِبّ + ـني." } },
    { id: "pp3", title: "The -l- suffix: to me, for you", body: `
<p>This is the feature that makes Levantine sound fast. "To/for someone" attaches to the verb as <b>-l- + pronoun</b>, and the stress jumps to it.</p>
${F("Formula", `verb + ${A("ـلّي")} to me · ${A("ـلَك")} to you · ${A("ـلِك")} to you (f.) · ${A("ـلّو")} to him · ${A("ـلْها")} to her · ${A("ـلْنا")} to us · ${A("ـلْكُم")} to you all · ${A("ـلْهُم")} to them`)}
${X([["قُلْتِلّو", "قُلْتُ لَهُ", "I told him"], ["جِبْتِلَّك هَدِيِّة", "أَحْضَرْتُ لَكَ هَدِيَّة", "I brought you a present"], ["اِحْكيلي", "أَخْبِرْني", "Tell me"], ["بَعَتِتْلْها مَسِج", "أَرْسَلْتُ لَها رِسالَة", "I sent her a message"], ["اِفْتَحْلي الباب", "اِفْتَحْ لي البابَ", "Open the door for me"], ["صارِلّي ساعَة بَسْتَنّى", "مَضَتْ عَلَيَّ ساعَةٌ وَأَنا أَنْتَظِر", "I've been waiting for an hour"], ["شو صارْلَك؟", "ماذا حَدَثَ لَك؟", "What happened to you?"]])}
${F("Negation stacks", `${A("ما")} + verb + -l- suffix + ${A("ـش")}: ${A("ما قُلْتِلّوش")} I didn't tell him · ${A("ما جابِلْناش")} he didn't bring us (anything)`)}
${TIP(`${A("صارْلي")} + time = "it's been ... for me": ${A("صارْلي سَنْتين بَتْعَلَّم عَرَبي")} I've been learning Arabic for two years. Use it to talk about your time in Jordan: ${A("صارْلي سْنين ما رُحِت عالأُرْدُن")}.`)}`,
      task: { q: "'Tell her' (imperative to a man):", o: ["اِحْكيلْها", "اِحْكيها", "قُلْها لَإِلْها", "حَكيتِلْها"], c: 0, a: "اِحْكي + ـلْها." } }
  ]
};
BANK.prep = [
  { q: "عالجامْعَة means:", o: ["from the university", "to/at the university", "without university", "near the university"], a: 1, e: "عَ + ال." },
  { q: "'I brought you (f.) coffee':", o: ["جِبْتِلِّك قَهْوِة", "جِبْتِلَّك قَهْوِة", "جِبْتِك قَهْوِة", "جابِلِّك قَهْوِة"], a: 0, e: "-lik for a woman." },
  { q: "ما قُلْتِلْهاش means:", o: ["I didn't tell her", "she didn't tell me", "don't tell her", "I told her"], a: 0, e: "ما + قُلِت + لْها + ش." },
  { q: "'next to' (very Jordanian):", o: ["حَدّ", "بَرّا", "وَرا", "تَحِت"], a: 0, e: "حَدّ or جَنْب." },
  { q: "'I've been waiting for an hour':", o: ["صارِلّي ساعَة بَسْتَنّى", "صار ساعَة بَسْتَنّى أَنا", "ساعَة صارْلو بِسْتَنّى", "بَسْتَنّى مِن ساعَة صار"], a: 0, e: "صار + لّي + duration." }
];

COURSES.conn = {
  title: "Linking ideas", ar: "الرَّبْط بين الجُمَل", level: 2, color: "#ff4d6d", icon: "chain",
  blurb: "Because, but, when, before, after, that, who: the connectors that turn word lists into conversation.",
  objectives: ["Join clauses with عَشان، لِإِنّو، بَس", "Use لَمّا، قَبِل ما، بَعِد ما", "Report with إِنّو and relate with إِلّي", "Use مَع إِنّو, كَإِنّو, يا ... يا"],
  lessons: [
    { id: "cn1", title: "Because, but, so", body: `
${X([["عَشان / لِإِنّو", "لِأَنَّ", "because: ما رُحِت عَشان كُنِت تَعْبان"], ["بَس", "لٰكِنْ / فَقَط", "but; only: بَس شْوَيّ just a little"], ["وْ", "وَ", "and"], ["أَو / وَلّا", "أَوْ / أَمْ", "or (وَلّا in questions: شاي وَلّا قَهْوِة؟)"], ["فَـ / فَعَشان هيك", "لِذٰلِك", "so, therefore"], ["عَلى كُلّ حال", "عَلى كُلِّ حال", "anyway"], ["يَعْني", "أَيْ", "I mean, that is"], ["بِالعَكِس", "بِالعَكْس", "on the contrary"], ["مَع إِنّو", "مَعَ أَنَّ", "even though"], ["حَتّى", "حَتّى", "even; until"], ["يا ... يا", "إِمّا ... أَوْ", "either ... or"], ["لا ... وَلا", "لا ... وَلا", "neither ... nor"]])}
${X([["بَحِبّ عَمّان بَس الزَّحْمِة بِتْجَنِّن", "أُحِبُّ عَمّان لٰكِنَّ الاِزْدِحامَ لا يُطاق", "I love Amman but the traffic is maddening"], ["تَأَخَّرِت لِإِنّو ما لَقيت تَكْسي", "تَأَخَّرْتُ لِأَنَّني لَمْ أَجِدْ سَيّارَةَ أُجْرَة", "I was late because I didn't find a taxi"], ["مَع إِنّو تَعْبان، إِجا", "مَعَ أَنَّهُ مُتْعَب، جاء", "Even though he's tired, he came"], ["يا بْتيجي يا بَروح لَحالي", "إِمّا أَنْ تَأْتِيَ أَوْ أَذْهَبَ وَحْدي", "Either you come or I go alone"]])}`,
      task: { q: "'Tea or coffee?' (question):", o: ["شاي وَلّا قَهْوِة؟", "شاي أَمْ قَهْوِة؟", "شاي يا قَهْوِة؟", "شاي بَس قَهْوِة؟"], c: 0, a: "وَلّا is the spoken 'or' in questions." } },
    { id: "cn2", title: "When, before, after, until", body: `
${X([["لَمّا وْصِلِت، كانوا نايْمين", "عِنْدَما وَصَلْتُ كانوا نائِمين", "When I arrived, they were asleep"], ["قَبِل ما تْروح، اِحْكيلي", "قَبْلَ أَنْ تَذْهَبَ أَخْبِرْني", "Before you go, tell me", "قَبِل ما + bare form"], ["بَعِد ما خَلَّصِت، رَوَّحِت", "بَعْدَ أَنْ أَنْهَيْتُ عُدْتُ إِلى البَيْت", "After I finished, I went home"], ["لَحَدّ ما يِجي", "حَتّى يَأْتي", "Until he comes"], ["أَوَّل ما شافْني ضِحِك", "حالَما رَآني ضَحِك", "As soon as he saw me, he laughed"], ["كُلّ ما بَشوفو بِسْأَل عَنَّك", "كُلَّما أَراهُ يَسْأَلُ عَنْك", "Whenever I see him, he asks about you"], ["وَقْت ما بِدَّك", "مَتى شِئْت", "Whenever you want"]])}
${TIP(`${A("قَبِل ما")} takes the bare form even when the meaning is past: ${A("قَبِل ما أَنام، قَرَيْت")} Before I slept, I read.`)}`,
      task: { q: "'Before you (m.) eat':", o: ["قَبِل ما توكِل", "قَبِل ما بْتوكِل", "قَبِل ما أَكَلِت", "قَبِل أَكَلَك"], c: 0, a: "قَبِل ما + bare form." } },
    { id: "cn3", title: "That, who, which: إِنّو and إِلّي", body: `
${F("إِنّو = that", `It takes pronoun suffixes: ${A("إِنّي")} that I, ${A("إِنَّك")} that you, ${A("إِنّو")} that he/it, ${A("إِنّْها")} that she. ${A("قال إِنّو جاي")} He said he's coming.`)}
${F("إِلّي = who, which, that (relative)", `One word for all genders and numbers: ${A("الزَّلَمِة إِلّي ساكِن فوق")} the man who lives upstairs · ${A("البِنِت إِلّي حَكَت مَعي")} the girl who talked to me. Without a definite noun, no إِلّي: ${A("بَعْرِف واحَد ساكِن هون")} I know someone who lives here.`)}
${X([["إِلّي فات مات", "ما مَضى قَدْ فات", "What's past is past (lit. what has gone has died)"], ["هاد إِلّي بِدّي إِيّاه", "هٰذا ما أُريدُه", "That's what I want"], ["مين إِلّي حَكى؟", "مَنِ الَّذي تَكَلَّم؟", "Who's the one who spoke?"], ["بَعْرِف إِنَّك تَعْبان", "أَعْرِفُ أَنَّكَ مُتْعَب", "I know you're tired"], ["حاسِس إِنّو رَح تِشْتي", "أَشْعُرُ أَنَّها سَتُمْطِر", "I feel it's going to rain"], ["كَإِنّو ما صار إِشي", "كَأَنَّ شَيْئاً لَمْ يَحْدُث", "As if nothing happened"]])}
${TIP(`${A("إِيّا")} carries an object when the verb already has one: ${A("أَعْطيني إِيّاه")} give it to me · ${A("بِدّي إِيّاها")} I want it (f.).`)}`,
      task: { q: "'The book that I bought':", o: ["الكِتاب إِلّي اشْتَرَيْتو", "الكِتاب إِنّو اشْتَرَيْتو", "كِتاب إِلّي اشْتَرَيْت", "الكِتاب الَّذي بَشْتَري"], c: 0, a: "إِلّي + verb, with ـو pointing back to the book." } }
  ]
};
BANK.conn = [
  { q: "'I didn't go because I was sick':", o: ["ما رُحِت عَشان كُنِت مَريض", "ما رُحِت لَمّا مَريض", "ما رُحِت إِلّي كُنِت مَريض", "ما رُحِت بَس مَريض"], a: 0, e: "عَشان / لِإِنّو = because." },
  { q: "إِلّي فات مات means:", o: ["Let bygones be bygones", "Whoever comes, dies", "Go ahead", "He who arrives late loses"], a: 0, e: "What's past is past." },
  { q: "'Whenever you want':", o: ["وَقْت ما بِدَّك", "لَمّا بِدّك بَس", "قَبِل ما بِدّك", "إِلّي بِدّك"], a: 0, e: "وَقْت ما." },
  { q: "'Give it (m.) to me':", o: ["أَعْطيني إِيّاه", "أَعْطيهِلّي", "أَعْطيني هو", "أَعْطيني ياه هو"], a: 0, e: "إِيّا + ه." }
];

COURSES.forms = {
  title: "Verb patterns: the أَوْزان in Ammiyah", ar: "أَوْزان الأَفْعال", level: 3, color: "#00b4d8", icon: "grid",
  blurb: "Your ṣarf knowledge pays off here. Forms II to X exist in Jordanian with predictable present tenses: عَلَّم بِعَلِّم، ساعَد بِساعِد، تْعَلَّم بِتْعَلَّم، اشْتَغَل بِشْتَغِل، اسْتَنّى بِسْتَنّى.",
  objectives: ["Recognise Forms I to X in speech", "Build the b-present of each form", "Use 40 high-frequency derived verbs", "Guess meanings from patterns"],
  lessons: [
    { id: "fm1", title: "Forms II, III, IV in speech", body: `
<div class="tw"><table class="ex stack"><thead><tr><th>Form</th><th>Past (هو)</th><th>Present (هو)</th><th>أنا present</th><th>Meaning</th></tr></thead><tbody>
<tr><td>II فَعَّل</td><td>${A("عَلَّم")}</td><td>${A("بِعَلِّم")}</td><td>${A("بَعَلِّم")}</td><td>teach</td></tr>
<tr><td>II</td><td>${A("صَلَّح")}</td><td>${A("بِصَلِّح")}</td><td>${A("بَصَلِّح")}</td><td>fix</td></tr>
<tr><td>II</td><td>${A("خَلَّص")}</td><td>${A("بِخَلِّص")}</td><td>${A("بَخَلِّص")}</td><td>finish</td></tr>
<tr><td>II</td><td>${A("بَلَّش")}</td><td>${A("بِبَلِّش")}</td><td>${A("بَبَلِّش")}</td><td>start (from بِالأَوَّل)</td></tr>
<tr><td>II</td><td>${A("رَوَّح")}</td><td>${A("بِرَوِّح")}</td><td>${A("بَرَوِّح")}</td><td>go home</td></tr>
<tr><td>II</td><td>${A("دَوَّر")}</td><td>${A("بِدَوِّر")}</td><td>${A("بَدَوِّر")}</td><td>look for</td></tr>
<tr><td>III فاعَل</td><td>${A("ساعَد")}</td><td>${A("بِساعِد")}</td><td>${A("بَساعِد")}</td><td>help</td></tr>
<tr><td>III</td><td>${A("حاوَل")}</td><td>${A("بِحاوِل")}</td><td>${A("بَحاوِل")}</td><td>try</td></tr>
<tr><td>III</td><td>${A("سافَر")}</td><td>${A("بِسافِر")}</td><td>${A("بَسافِر")}</td><td>travel</td></tr>
<tr><td>IV أَفْعَل</td><td>${A("أَرْسَل")}</td><td>${A("بِرْسِل")}</td><td>${A("بَرْسِل")}</td><td>send (formal; daily: بَعَت)</td></tr></tbody></table></div>
${F("Present of II and III", `Prefix + stem with <b>i</b> in the last syllable: ${A("بِعَلِّم")}, ${A("بِساعِد")}. With endings it drops: ${A("بِعَلّْموا")}, ${A("بِساعْدوا")}.`)}
${TIP(`Form IV is rare in everyday Ammiyah. Speakers prefer Form I or II verbs: Fuṣḥā أَرْسَلَ → ${A("بَعَت")}, أَعْطى → ${A("عَطى")}, أَخْبَرَ → ${A("خَبَّر / قال")}.`)}`,
      task: { q: "'She tries' (حاوَل):", o: ["بْتِحاوِل", "بِحاوِل", "بْتِحاوَل", "بْتِحَوِّل"], c: 0, a: "بْتـ + حاوِل." } },
    { id: "fm2", title: "Forms V, VI, VII, VIII, X", body: `
<div class="tw"><table class="ex stack"><thead><tr><th>Form</th><th>Past (هو)</th><th>Present (هو)</th><th>Meaning</th></tr></thead><tbody>
<tr><td>V تْفَعَّل</td><td>${A("تْعَلَّم")}</td><td>${A("بِتْعَلَّم")}</td><td>learn</td></tr>
<tr><td>V</td><td>${A("تْأَخَّر")}</td><td>${A("بِتْأَخَّر")}</td><td>be late</td></tr>
<tr><td>V</td><td>${A("تْغَدّى")}</td><td>${A("بِتْغَدّى")}</td><td>have lunch</td></tr>
<tr><td>V</td><td>${A("تْرَوَّق")}</td><td>${A("بِتْرَوَّق")}</td><td>have breakfast</td></tr>
<tr><td>VI تْفاعَل</td><td>${A("تْعَرَّف")} (V) / ${A("تْفاهَم")}</td><td>${A("بِتْفاهَم")}</td><td>get to know / come to an understanding</td></tr>
<tr><td>VI</td><td>${A("تْخانَق")}</td><td>${A("بِتْخانَق")}</td><td>quarrel</td></tr>
<tr><td>VII اِنْفَعَل</td><td>${A("اِنْبَسَط")}</td><td>${A("بِنْبِسِط")}</td><td>enjoy oneself</td></tr>
<tr><td>VII</td><td>${A("اِنْكَسَر")}</td><td>${A("بِنْكِسِر")}</td><td>break (intr.)</td></tr>
<tr><td>VIII اِفْتَعَل</td><td>${A("اِشْتَغَل")}</td><td>${A("بِشْتَغِل")}</td><td>work</td></tr>
<tr><td>VIII</td><td>${A("اِشْتَرى")}</td><td>${A("بِشْتَري")}</td><td>buy</td></tr>
<tr><td>VIII</td><td>${A("اِتَّصَل")}</td><td>${A("بِتَّصِل")}</td><td>call (phone)</td></tr>
<tr><td>X اِسْتَفْعَل</td><td>${A("اِسْتَنّى")}</td><td>${A("بِسْتَنّى")}</td><td>wait</td></tr>
<tr><td>X</td><td>${A("اِسْتَعْمَل")}</td><td>${A("بِسْتَعْمِل")}</td><td>use</td></tr>
<tr><td>X</td><td>${A("اِسْتَحْمَل")}</td><td>${A("بِسْتَحْمِل")}</td><td>tolerate, stand</td></tr></tbody></table></div>
${F("Two quick rules", `Forms V and VI keep <b>a</b> in the present: ${A("بِتْعَلَّم")}. Forms VII, VIII, X: b + i-prefix merge, and the stem vowel is usually i: ${A("بِشْتَغِل")}, ${A("بِسْتَعْمِل")}.`)}
${X([["وين بْتِشْتَغِل؟", "أَيْنَ تَعْمَل؟", "Where do you work?"], ["بَتْعَلَّم عَرَبي مِن جْديد", "أَتَعَلَّمُ العَرَبِيَّةَ مِنْ جَديد", "I'm learning Arabic again"], ["اِنْبَسَطِت كْتير", "اِسْتَمْتَعْتُ كَثيراً", "I had a great time"], ["ما بَسْتَحْمِل الحَرّ", "لا أَحْتَمِلُ الحَرّ", "I can't stand the heat"], ["اِسْتَنّاني عِنْد الدّوّار", "اِنْتَظِرْني عِنْدَ الدُّوّار", "Wait for me at the roundabout"]])}`,
      task: { q: "'I work at a bank':", o: ["بَشْتِغِل بِبَنْك", "بِشْتَغِل بِبَنْك", "بَشْتَغَلِت بَنْك", "بْتِشْتِغِل بِبَنْك"], c: 0, a: "بَـ + شْتِغِل: بَشْتِغِل." } }
  ]
};
BANK.forms = [
  { q: "Present (هو) of عَلَّم:", o: ["بِعَلِّم", "بِعْلَم", "بِتْعَلَّم", "بِعالِم"], a: 0, e: "Form II: بِعَلِّم." },
  { q: "بِتْعَلَّم means:", o: ["he teaches", "he learns", "he knows", "he informs"], a: 1, e: "Form V = learn." },
  { q: "'We had breakfast' (تْرَوَّق):", o: ["تْرَوَّقْنا", "رَوَّقْنا", "بْنِتْرَوَّق", "تْرَوَّقوا"], a: 0, e: "Past -na." },
  { q: "'He's waiting for you':", o: ["بِسْتَنّاك", "بِنْطِرَك", "بِسْتَعْمِلَك", "بِتْأَخَّر عَلَيْك"], a: 0, e: "اِسْتَنّى → بِسْتَنّى + ك." },
  { q: "Daily word for Fuṣḥā أَرْسَلَ:", o: ["بَعَت", "رَسَل", "أَرْسَل", "شال"], a: 0, e: "بَعَت = send." }
];

COURSES.kan = {
  title: "كان and aspect: used to, started, kept on", ar: "كان وأَخَواتْها", level: 3, color: "#9b5de5", icon: "loop",
  blurb: "كان + بـ for 'used to', كان + participle for 'had done', صار + بـ for 'started', ضَلّ for 'kept on', بَطَّل for 'stopped', and تَوّ for 'just'.",
  objectives: ["Describe past habits", "Say what started, stopped or continued", "Use رَح يْكون and كان رَح", "Conjugate كان in all tenses"],
  lessons: [
    { id: "kn1", title: "كان: past, future and habits", body: `
${CJ([["أنا", "كُنِت", "كُنْتُ", "I was"], ["إنتَ", "كُنِت", "كُنْتَ", "you were"], ["إنتِ", "كُنْتي", "كُنْتِ", "you (f.) were"], ["هو", "كان", "كانَ", "he was"], ["هي", "كانَت", "كانَتْ", "she was"], ["إحنا", "كُنّا", "كُنّا", "we were"], ["إنتو", "كُنْتوا", "كُنْتُمْ", "you were"], ["هم", "كانوا", "كانوا", "they were"]])}
${F("Combinations", `كان + b-form = used to / was doing: ${A("كُنِت بَسْكُن بِعَمّان")} I used to live in Amman (also with the participle: ${A("كُنِت ساكِن بِعَمّان")})<br>كان + participle = had done / was: ${A("كان رايِح")} he was on his way<br>كان + رَح = was going to: ${A("كُنِت رَح أَتَّصِل")} I was going to call<br>رَح يْكون = will be: ${A("رَح يْكون عِنّا اجْتِماع")}<br>بِكون = is usually / will be: ${A("بِكون بِالبَيْت المِسا")}`)}
${X([["لَمّا كُنِت بِالأُرْدُن، كُنِت أَروح عالبَلَد كُلّ جُمْعَة", "عِنْدَما كُنْتُ في الأُرْدُن، كُنْتُ أَذْهَبُ إِلى وَسَطِ البَلَد كُلَّ جُمُعَة", "When I was in Jordan, I used to go downtown every Friday", "Many speakers drop بـ after كان in narratives"], ["كانوا قاعْدين بِسْتَنّونا", "كانوا يَنْتَظِرونَنا", "They were waiting for us"], ["كان لازِم أَحْكيلَك", "كانَ يَجِبُ أَنْ أُخْبِرَك", "I should have told you"], ["لَوْ كُنِت هون، كان شِفِت", "لَوْ كُنْتَ هُنا لَرَأَيْت", "If you'd been here, you'd have seen"]])}`,
      task: { q: "'I used to drink a lot of tea':", o: ["كُنِت بَشْرَب شاي كْتير", "كان بِشْرَب شاي كْتير", "رَح أَشْرَب شاي كْتير", "كُنِت شِرِبِت شاي كْتير"], c: 0, a: "كُنِت + b-form = used to." } },
    { id: "kn2", title: "صار، ضَلّ، بَطَّل، رِجِع، تَوّ", body: `
${X([["صار يِحْكي عَرَبي مْنيح", "أَصْبَحَ يَتَكَلَّمُ العَرَبِيَّةَ جَيِّداً", "He started speaking Arabic well / He's become good at it"], ["صار الأَكِل جاهِز", "أَصْبَحَ الطَّعامُ جاهِزاً", "The food is ready (has become)"], ["شو صار؟", "ماذا حَدَث؟", "What happened?"], ["ضَلّ يِحْكي ساعَة", "ظَلَّ يَتَكَلَّمُ ساعَة", "He kept talking for an hour"], ["ضَلّك هون", "اِبْقَ هُنا", "Stay here"], ["بَطَّلِت أَدَخِّن", "تَوَقَّفْتُ عَنِ التَّدْخين", "I quit smoking"], ["بَطِّل!", "تَوَقَّفْ!", "Stop it!"], ["رِجِع حَكى مَعي", "عادَ وَتَكَلَّمَ مَعي", "He spoke to me again"], ["تَوّني صاحي", "اِسْتَيْقَظْتُ لِلتَّوّ", "I've just woken up"], ["لِسّا بَدْري", "ما زالَ الوَقْتُ مُبَكِّراً", "It's still early"], ["خَلَص، راح الوَقِت", "اِنْتَهى، مَضى الوَقْت", "That's it, time's gone"]])}
${F("Patterns", `${A("صار")} + bare/b-form = began to · ${A("ضَلّ")} + b-form or bare = kept on · ${A("بَطَّل")} + bare = stopped · ${A("رِجِع")} + verb = did again · ${A("تَوّ")} + suffix + participle = just did`)}`,
      task: { q: "'I quit coffee' is closest to:", o: ["بَطَّلِت أَشْرَب قَهْوِة", "ضَلّيت أَشْرَب قَهْوِة", "صِرِت أَشْرَب قَهْوِة", "رِجِعِت أَشْرَب قَهْوِة"], c: 0, a: "بَطَّل = stop doing." } }
  ]
};
BANK.kan = [
  { q: "كُنّا means:", o: ["we were", "they were", "I was", "you were"], a: 0, e: "كُنّا." },
  { q: "'He kept on calling me':", o: ["ضَلّ يِتَّصِل فيّ", "صار اتَّصَل فيّ", "بَطَّل يِتَّصِل", "تَوّو اتَّصَل"], a: 0, e: "ضَلّ = keep on." },
  { q: "شو صار؟ means:", o: ["What happened?", "What do you want?", "What time is it?", "Who came?"], a: 0, e: "صار = happen, become." },
  { q: "'I was going to tell you':", o: ["كُنِت رَح أَحْكيلَك", "رَح كُنِت أَحْكيلَك", "كان بَحْكيلَك", "بِكون حَكيتْلَك"], a: 0, e: "كان + رَح + bare." }
];

COURSES.cond = {
  title: "If, wish, and reporting speech", ar: "الشَّرْط والحِكي المَنْقول", level: 3, color: "#f15bb5", icon: "branch",
  blurb: "إِذا for real conditions, لَوْ for unreal ones, wishes with يا رَيْت, and how to report what people said and asked.",
  objectives: ["Make real and unreal conditionals", "Express wishes and regrets", "Report statements and questions", "Hedge and speculate"],
  lessons: [
    { id: "cd1", title: "إِذا and لَوْ", body: `
${F("Real condition", `${A("إِذا")} + past (or b-form) → result in any tense: ${A("إِذا إِجيت بَكّير، بِنْروح سَوا")} If you come early, we'll go together.`)}
${F("Unreal condition", `${A("لَوْ")} + past → ${A("كان")} + past: ${A("لَوْ بَعْرِف، كان قُلْتِلَّك")} If I knew / had known, I would have told you.`)}
${X([["إِذا بِتْريد", "إِذا تَكَرَّمْت", "If you please"], ["إِذا الله راد", "إِذا شاءَ الله", "God willing (lit. if God wants)"], ["لَوْ عِنْدي مِصاري، كان اشْتَرَيْت بَيْت", "لَوْ كانَ لَدَيَّ مالٌ لَاشْتَرَيْتُ بَيْتاً", "If I had money, I would have bought a house"], ["لَوْلا إِنْتَ، ما كُنِت عْرِفِت", "لَوْلاكَ لَما عَرَفْت", "If it weren't for you, I wouldn't have known"], ["حَتّى لَوْ ما إِجا، بِنْبَلِّش", "حَتّى لَوْ لَمْ يَأْتِ سَنَبْدَأ", "Even if he doesn't come, we'll start"]])}
${X([["يا رَيْت", "لَيْتَ", "If only, I wish"], ["يا رَيْتْني رُحِت", "لَيْتَني ذَهَبْت", "I wish I'd gone"], ["يا رَيْت تيجي", "أَتَمَنّى أَنْ تَأْتي", "I wish you'd come"], ["إِن شاء الله", "إِنْ شاءَ الله", "Hopefully, God willing"], ["الله يْخَلّيلَك إِيّاهُم", "حَفِظَهُمُ اللهُ لَك", "May God keep them for you (said about someone's children)"]])}`,
      task: { q: "'If I'd known, I would have come':", o: ["لَوْ عْرِفِت، كان إِجيت", "إِذا بَعْرِف، بِجي", "لَوْ بَعْرِف، رَح أَجي", "إِذا عْرِفِت إِجيت"], c: 0, a: "لَوْ + past, كان + past." } },
    { id: "cd2", title: "He said, she asked", body: `
${X([["قال إِنّو مَشْغول", "قالَ إِنَّهُ مَشْغول", "He said he's busy"], ["قالَتْلي إِنّْها رَح تِتْأَخَّر", "قالَتْ لي إِنَّها سَتَتَأَخَّر", "She told me she'd be late"], ["سَأَلْني إِذا بَحْكي عَرَبي", "سَأَلَني إِنْ كُنْتُ أَتَكَلَّمُ العَرَبِيَّة", "He asked me if I speak Arabic"], ["سَأَلَتْ وين ساكْنين", "سَأَلَتْ أَيْنَ نَسْكُن", "She asked where we live"], ["قُلْتِلّو يِسْتَنّى", "قُلْتُ لَهُ أَنْ يَنْتَظِر", "I told him to wait"], ["بِحْكوا إِنّو الأَسْعار رَح تِغْلى", "يَقولونَ إِنَّ الأَسْعارَ سَتَرْتَفِع", "They say prices are going to go up"], ["عَلى ذِمّْتو", "عَلى ذِمَّتِه / حَسَبَ قَوْلِه", "According to him (not my responsibility)"]])}
${TIP(`Jordanians report with the tense of the original words: ${A("قال إِنّو جاي")} literally "he said that he's coming". No backshift like English.`)}`,
      task: { q: "'She asked me where I work':", o: ["سَأَلَتْني وين بَشْتِغِل", "سَأَلَتْني وين اشْتَغَلِت", "سَأَلِتْ إِنّو وين", "قالَتْلي وين بَشْتِغِل"], c: 0, a: "Question word + the original tense." } }
  ]
};
BANK.cond = [
  { q: "'If you want, we'll go':", o: ["إِذا بِدَّك، بِنْروح", "لَوْ بِدَّك، كان رُحْنا", "يا رَيْت بِدَّك", "إِذا بِدَّك، رُحْنا كان"], a: 0, e: "Real condition with إِذا." },
  { q: "يا رَيْت means:", o: ["I wish", "maybe", "of course", "never"], a: 0, e: "If only." },
  { q: "'He told me to wait':", o: ["قالّي أَسْتَنّى", "قالّي إِنّو اسْتَنّى", "سَأَلْني أَسْتَنّى", "قالّي بِسْتَنّى"], a: 0, e: "قال + لّي + bare form." }
];
