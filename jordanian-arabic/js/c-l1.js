/* LEVEL 1 — The 30-day reboot: sounds, pronouns, the b- present, past, future, numbers */
"use strict";

COURSES.snd = {
  title: "Sounds and spelling of Ammiyah", ar: "أَصْوات العامِّيِّة", level: 1, color: "#ff3d8b", icon: "ear",
  blurb: "Why Jordanian sounds the way it does: what happens to ق، ث، ذ، ظ, the vowels Fuṣḥā does not write, and how to read the harakat on this site.",
  objectives: ["Predict how a Fuṣḥā word changes in Jordanian speech", "Choose between the ʔ and g pronunciations of ق and know who uses which", "Read consonant clusters and the e/o vowels from harakat", "Use the first 15 survival phrases with the right reply"],
  lessons: [
    { id: "snd1", title: "Five sound shifts from Fuṣḥā to Jordanian", body: `
<p>This course assumes you can read Arabic letters with harakat (if not, do <a href="#c-abc">Start here: the Arabic script</a> first). Jordanian Ammiyah keeps most of the same roots, but a handful of regular sound changes turn a Fuṣḥā word into a Jordanian one. Learn these five and you can recognise thousands of words you have heard before.</p>
<h3>1. ق becomes ʔ (hamza) or g</h3>
<p>This is the famous one. In Amman, especially among women and in Palestinian-Jordanian families, ق is pronounced as a glottal stop, like the break in "uh-oh". Across most of Jordan, and among many Ammani men, it is pronounced <b>g</b> as in "go". Researchers (Al-Wer and Herin) describe this as a social marker: the g sound signals Jordanian identity, the ʔ sound signals city speech.</p>
${X([["قَدّيش؟", "كَمْ؟", "How much? (gaddēsh / ʔaddēsh)"], ["قَلْبي", "قَلْبي", "My heart (galbi / ʔalbi)"], ["قَهْوِة", "قَهْوَة", "Coffee (gahwe / ʔahwe)"], ["بَقول", "أَقولُ", "I say (bagūl / baʔūl)"], ["القُدْس", "القُدْس", "Jerusalem: religious and formal words often keep a real q"]])}
${TIP(`Pick one and be consistent. If you lived in Amman and mixed with Jordanians outside West Amman, <b>g</b> will sound natural for a man; women in Amman more often use <b>ʔ</b>. The transliteration on this site can show either: change it under <a href="#prefs">Preferences</a>.`)}
<h3>2. ث becomes t (or s)</h3>
${X([["تْنين", "اِثْنان", "Two"], ["تَلاتِة", "ثَلاثَة", "Three"], ["كْتير", "كَثير", "A lot, very"], ["تَلِج", "ثَلْج", "Snow"], ["مَثَلاً", "مَثَلاً", "For example: learned words often take s (masalan) or keep th"]])}
<h3>3. ذ becomes d (or z)</h3>
${X([["هاد", "هٰذا", "This (m.)"], ["دَهَب", "ذَهَب", "Gold"], ["دَقْن", "ذَقْن", "Chin, beard"], ["إِذا", "إِذا", "If: learned word, said iza"]])}
<h3>4. ظ becomes ḍ (or ẓ)</h3>
${X([["ضَهِر", "ظَهْر", "Back (body); also noon"], ["ضَلّ", "ظَلَّ", "To remain, keep on"], ["مَظْبوط", "مَضْبوط", "Correct, exactly (often said mazbūṭ)"]])}
<h3>5. Short vowels drop and clusters appear</h3>
<p>Fuṣḥā loves open syllables (ka-thī-r). Ammiyah drops unstressed short vowels, so you get clusters at the start of words: ${A("كْتير")} ktīr, ${A("مْنيح")} mnīḥ, ${A("بْتِكْتِب")} btiktib. A sukūn on the first letter tells you to start with two consonants together.</p>
<h3>Also hear these</h3>
<ul><li><b>Long ē and ō.</b> Fuṣḥā <i>ay</i> and <i>aw</i> usually become ē and ō in Amman: ${A("بَيْت")} bēt (house), ${A("يوم")} yōm (day), ${A("فَوْق")} fōg (up). Bedouin and rural speakers often keep <i>ay</i> and <i>aw</i>.</li>
<li><b>Final ة.</b> Said <i>-e</i> after most letters (${A("مَدْرَسِة")} madrase) and <i>-a</i> after ق ع ح خ غ ص ض ط ظ ر (${A("ساعَة")} sāʿa). This is called imāla.</li>
<li><b>ج</b> is j as in "jam" in Jordan, not the Egyptian g.</li>
<li><b>ك</b> becomes <i>ch</i> in some rural and Bedouin speech (${A("كَلْب")} → chalb). Recognise it; you do not need to produce it.</li></ul>
${USE(`Say three words today with your chosen ق: ${A("قَهْوِة")}, ${A("قَدّيش")}, ${A("بَقول")}. Click any Arabic word on this site to hear it.`)}`,
      task: { q: "How would most Jordanians outside West Amman say قَلْب (heart)?", o: ["qalb", "galb", "kalb", "jalb"], c: 1, a: "With g: galb. In Amman city speech you also hear ʔalb." } },
    { id: "snd2", title: "Reading harakat in a dialect", body: `
<p>Nobody writes harakat in Ammiyah: not on WhatsApp, not on signs, not in subtitles. This site adds them so that you read every word the way it is said. The conventions below map the sounds of Jordanian onto the Fuṣḥā marks you already know.</p>
<div class="tw"><table class="ex stack"><thead><tr><th>You see</th><th>You say</th><th>Example</th></tr></thead><tbody>
<tr><td>Sukūn on the first letter: ${A("كْ")}</td><td>Start with a consonant cluster</td><td>${A("كْتير")} ktīr</td></tr>
<tr><td>ِ before ة: ${A("ـِة")}</td><td>-e at the end</td><td>${A("حِلْوِة")} ḥilwe</td></tr>
<tr><td>َيْ inside a word</td><td>ē</td><td>${A("بَيْت")} bēt</td></tr>
<tr><td>َوْ inside a word</td><td>ō</td><td>${A("لَوْن")} lōn</td></tr>
<tr><td>و after a consonant, no mark</td><td>ū or ō (listen)</td><td>${A("بوكِل")} bōkil</td></tr>
<tr><td>Final ـو for "his"</td><td>-o or -u</td><td>${A("كِتابو")} ktābo</td></tr>
<tr><td>ي after a consonant, no mark</td><td>ī or ē (listen)</td><td>${A("ليش")} lēsh</td></tr></tbody></table></div>
${WARN(`Harakat cannot show everything. Ammiyah has vowels Fuṣḥā writing never needed: the short e in ${A("هِيِّ")} (hiyye) and the o in ${A("هُوِّ")} (huwwe). Treat harakat as a guide, then let your ear correct it with the audio and with real speakers.`)}
<h3>Spelling habits you will see online</h3>
<ul><li>Fuṣḥā spelling is often kept even when the sound changed: people write ${A("ثلاثة")} but say tlāte.</li>
<li>Final ـو can be written ـه: ${A("كتابه")} or ${A("كتابو")}, both "his book".</li>
<li>Arabizi (Arabic in Latin letters) uses numbers: 3 = ع, 7 = ح, 2 = ء, 5 = خ. You meet it fully in Level 4.</li></ul>
<h3>Transliteration key used on this site</h3>
<p>ʔ hamza · ʿ ʿayn · ḥ ح · kh خ · gh غ · ṣ ḍ ṭ ẓ the emphatic letters · ā ī ū long vowels · ē ō the Ammiyah long vowels · doubled letters for shadda.</p>`,
      task: { q: "How is the first syllable of كْتير read?", o: ["ka-tīr, with a vowel after k", "ktīr, k and t together", "kutīr", "kitīr with a long i"], c: 1, a: "The sukūn on ك means no vowel: k and t form a cluster, ktīr." } },
    { id: "snd3", title: "First words: greetings and their replies", body: `
<p>Jordanian greetings come in pairs. The reply is fixed and often "one better" than the greeting. Getting the pair right is the fastest way to sound local.</p>
${X([["مَرْحَبا", "مَرْحَباً", "Hello", "Reply: مَرْحَبْتين or أَهْلَيْن"], ["أَهْلا وسَهْلا", "أَهْلاً وَسَهْلاً", "Welcome", "Reply: أَهْلا فيك / فيكي"], ["صَباح الخَيْر", "صَباحُ الخَيْر", "Good morning", "Reply: صَباح النّور / صَباح الفُلّ"], ["مَسا الخَيْر", "مَساءُ الخَيْر", "Good evening", "Reply: مَسا النّور"], ["كيفَك؟", "كَيْفَ حالُكَ؟", "How are you? (to a man)", "To a woman: كيفِك؟"], ["مْنيح، الحَمْدِلله", "بِخَيْر، الحَمْدُ لله", "Fine, thank God"], ["كيف الحال؟", "كَيْفَ الحال؟", "How's it going?"], ["شو أَخْبارَك؟", "ما أَخْبارُك؟", "What's your news?"], ["تَمام", "بِخَيْر", "Good, all fine"], ["يِعْطيك العافْيِة", "أَعْطاكَ اللهُ العافِيَة", "God give you strength (to someone working or arriving)", "Reply: الله يْعافيك"], ["مَعَ السَّلامِة", "مَعَ السَّلامَة", "Goodbye", "Reply: الله يْسَلّمَك"], ["يَلّا باي", "إِلى اللِّقاء", "OK bye (casual)"], ["شُكْراً", "شُكْراً", "Thanks", "Reply: عَفْواً or وَلا يْهِمَّك"], ["يِسْلَمو", "شُكْراً لَك", "Thanks (very Levantine, lit. may they be safe)", "Reply: الله يْسَلّمَك"], ["تِكْرَم", "حاضِر، بِكُلِّ سُرور", "Sure, with pleasure (to a man)", "To a woman: تِكْرَمي"]])}
${DLG([["Sāmi", "مَرْحَبا! كيفَك؟", "Hi! How are you?"], ["Lēth", "أَهْلَيْن! مْنيح الحَمْدِلله، وِإنْتَ؟", "Hi! Fine, thank God, and you?"], ["Sāmi", "تَمام. يِعْطيك العافْيِة.", "All good. God give you strength."], ["Lēth", "الله يْعافيك.", "And God give you health."]], "At the corner shop")}
${CUL(`${A("يِعْطيك العافْيِة")} is said to anyone working: the shopkeeper, the taxi driver, your colleague at 5 pm, a friend who has just arrived. It is one of the most Jordanian things you can say. Use it every day.`)}`,
      task: { q: "Someone says صَباح الخَيْر. What is the natural reply?", o: ["صَباح الخَيْر", "صَباح النّور", "مَعَ السَّلامِة", "الله يْسَلّمَك"], c: 1, a: "صَباح النّور, morning of light. Replies go one better than the greeting." } }
  ]
};

COURSES.prn = {
  title: "Pronouns, 'to be' and having", ar: "الضَّمايِر والمِلْكِيِّة", level: 1, color: "#7b5cff", icon: "people",
  blurb: "Independent and attached pronouns, sentences without a verb, مِش, demonstratives, عِنْدي (I have), في (there is), تَبَع (belonging to) and question words.",
  objectives: ["Use all eight pronouns and their suffixes", "Build present 'to be' sentences and negate them with مِش", "Say what you have and what there is", "Ask the nine basic questions"],
  lessons: [
    { id: "prn1", title: "Pronouns and sentences with no verb", body: `
<p>Jordanian has eight personal pronouns. Fuṣḥā's duals (أنتما، هما) and feminine plurals (أنتنّ، هنّ) are gone: the plural forms cover everyone.</p>
${CJ([["أنا", "أَنا", "أَنا", "I"], ["إنتَ", "إِنْتَ", "أَنْتَ", "You (m.)"], ["إنتِ", "إِنْتِ", "أَنْتِ", "You (f.)"], ["هو", "هُوِّ", "هُوَ", "He"], ["هي", "هِيِّ", "هِيَ", "She"], ["إحنا", "إِحْنا", "نَحْنُ", "We"], ["إنتو", "إِنْتو", "أَنْتُمْ / أَنْتُنَّ", "You (pl.)"], ["هم", "هُمِّ", "هُمْ / هُنَّ", "They"]])}
${TIP(`Northern and rural Jordanians often say ${A("حْنا")} or ${A("اِحْنا")}; some say ${A("هُمّا")} for they. Recognise them all.`)}
<h3>No verb "to be" in the present</h3>
${F("Formula", `Subject + description = a full sentence. ${A("أَنا تَعْبان")} "I (am) tired".`)}
${X([["أَنا مِن ماليزيا", "أَنا مِن ماليزيا", "I'm from Malaysia"], ["هُوِّ أُسْتاذ", "هُوَ أُسْتاذ", "He's a teacher"], ["إِحْنا جيران", "نَحْنُ جيران", "We're neighbours"], ["البَيْت كْبير", "البَيْتُ كَبير", "The house is big"], ["هِيِّ بِالجامْعَة", "هِيَ في الجامِعَة", "She's at the university"]])}
<h3>Negate with مِش</h3>
${F("Formula", `Subject + ${A("مِش")} + description. Fuṣḥā لَيْسَ disappears.`)}
${X([["أَنا مِش جوعان", "لَسْتُ جائِعاً", "I'm not hungry"], ["هاد مِش مَزْبوط", "هٰذا لَيْسَ صَحيحاً", "That's not right"], ["هِيِّ مِش هون", "هِيَ لَيْسَتْ هُنا", "She isn't here"], ["مِش مُشْكِلِة", "لا مُشْكِلَة", "No problem"]])}
${TIP(`${A("مِش")} also negates the future, participles and whole phrases: ${A("مِش رَح أَروح")} I'm not going to go; ${A("مِش عارِف")} I don't know (lit. not knowing).`)}`,
      task: { q: "Translate: 'We are not tired.'", o: ["إِحْنا ما تَعْبانين", "إِحْنا مِش تَعْبانين", "إِحْنا لَيْسَ تَعْبانين", "مِش إِحْنا تَعْبانين"], c: 1, a: "إِحْنا مِش تَعْبانين. Descriptions are negated with مِش." } },
    { id: "prn2", title: "Attached pronouns on nouns and prepositions", body: `
<p>Suffixes mean "my, your, his" on nouns and "me, you, him" on prepositions and verbs. Jordanian keeps Fuṣḥā-like ${A("ـكُم")} and ${A("ـهُم")}; Syrians and Lebanese say -kon, -on.</p>
${CJ([["أنا", "كِتابي", "كِتابي", "my book"], ["إنتَ", "كِتابَك", "كِتابُكَ", "your book (m.)"], ["إنتِ", "كِتابِك", "كِتابُكِ", "your book (f.)"], ["هو", "كِتابو", "كِتابُهُ", "his book"], ["هي", "كِتابْها", "كِتابُها", "her book"], ["إحنا", "كِتابْنا", "كِتابُنا", "our book"], ["إنتو", "كِتابْكُم", "كِتابُكُمْ", "your book (pl.)"], ["هم", "كِتابْهُم", "كِتابُهُمْ", "their book"]], "Suffixes on a noun")}
${F("Sound rule", `Fuṣḥā ـهُ (his) becomes ${A("ـو")} -o. After a long vowel it becomes a stretched vowel: ${A("أَبوه")} abū(h), "his father".`)}
<h3>Nouns ending in ة</h3><p>The ة turns into ت before a suffix, as in Fuṣḥā: ${A("سَيّارَة")} car → ${A("سَيّارْتي")} my car, ${A("سَيّارْتَك")} your car.</p>
<h3>The everyday prepositions</h3>
${X([["مَعي، مَعَك، مَعِك، مَعو، مَعْها", "مَعي، مَعَكَ...", "with me, with you, with him, with her"], ["إِلي، إِلَك، إِلِك، إِلو، إِلْها", "لي، لَكَ...", "to me / mine: هاد إِلي = this is mine"], ["فيّ، فيك، فيكي، فيه، فيها", "فِيَّ، فيكَ...", "in me, in you..."], ["مِنّي، مِنَّك، مِنِّك، مِنّو، مِنْها", "مِنّي، مِنْكَ...", "from me, from you..."], ["عَلَيّ، عَلَيْك، عَلَيْكي، عَلَيْه، عَلَيْها", "عَلَيَّ، عَلَيْكَ...", "on me, on you..."]])}
${USE(`Point at five things around you and say whose they are: ${A("هاد تِلِفوني")} this is my phone, ${A("هاي شَنْطِتْها")} this is her bag.`)}`,
      task: { q: "How do you say 'his car'?", o: ["سَيّارِتْهُم", "سَيّارْتو", "سَيّارَةو", "سَيّارِتْها"], c: 1, a: "سَيّارْتو: ة becomes ت before the suffix, and 'his' is ـو." } },
    { id: "prn3", title: "This, that, I have, there is, belonging to", body: `
<h3>Demonstratives</h3>
${X([["هاد", "هٰذا", "this (m.)", "Bedouin and rural: هاظا، هاذا"], ["هاي", "هٰذِهِ", "this (f.)"], ["هَدول", "هٰؤُلاء", "these"], ["هَداك", "ذٰلِكَ", "that (m.)"], ["هَديك", "تِلْكَ", "that (f.)"], ["هَدوليك", "أُولٰئِكَ", "those"]])}
${F("Two word orders", `${A("هاد البَيْت")} this house (phrase) · ${A("هاد بَيْت")} this is a house (sentence) · ${A("البَيْت هاد")} this house (emphatic, very common)`)}
<h3>I have: عِنْد + suffix</h3>
${CJ([["أنا", "عِنْدي", "عِنْدي / لَدَيَّ", "I have"], ["إنتَ", "عِنْدَك", "عِنْدَكَ", "you have"], ["إنتِ", "عِنْدِك", "عِنْدَكِ", "you have (f.)"], ["هو", "عِنْدو", "عِنْدَهُ", "he has"], ["هي", "عِنْدْها", "عِنْدَها", "she has"], ["إحنا", "عِنّا", "عِنْدَنا", "we have"], ["إنتو", "عِنْدْكُم", "عِنْدَكُمْ", "you have (pl.)"], ["هم", "عِنْدْهُم", "عِنْدَهُمْ", "they have"]])}
${X([["عِنْدي سُؤال", "لَدَيَّ سُؤال", "I have a question"], ["ما عِنْدي وَقِت", "لَيْسَ لَدَيَّ وَقْت", "I don't have time"], ["عِنْدَك مِصاري فْراطَة؟", "هَلْ لَدَيْكَ نُقودٌ صَغيرَة؟", "Do you have small change?"], ["كان عِنّا امْتِحان", "كانَ لَدَيْنا امْتِحان", "We had an exam"]])}
<h3>There is: في</h3>
${X([["في زَحْمِة", "هُناكَ ازْدِحام", "There's traffic"], ["ما في مُشْكِلِة", "لا تُوجَدُ مُشْكِلَة", "There's no problem"], ["فيش خُبِز", "لا يوجَدُ خُبْز", "There's no bread (Palestinian-Jordanian فيش)"], ["في حَدا هون؟", "هَلْ يوجَدُ أَحَدٌ هُنا؟", "Is anyone here?"]])}
<h3>Belonging to: تَبَع</h3>
<p>${A("تَبَع")} works like "of" or "belonging to" and takes suffixes. It agrees with the thing owned: ${A("تَبَع")} (m.), ${A("تَبَعِت")} (f.), ${A("تَبَعون")} (pl.) in many Jordanian mouths; ${A("تَبَع")} alone is always understood.</p>
${X([["السَّيّارَة تَبَعْتي", "سَيّارَتي", "My car (the car of mine)"], ["مين تَبَع هاد؟", "لِمَنْ هٰذا؟", "Whose is this?"], ["الأُسْتاذ تَبَع العَرَبي", "أُسْتاذُ العَرَبِيَّة", "The Arabic teacher"]])}`,
      task: { q: "'We have a meeting' is:", o: ["عِنّا اجْتِماع", "في إِحْنا اجْتِماع", "إِحْنا عِنْدْهُم اجْتِماع", "إِلْنا في اجْتِماع"], c: 0, a: "عِنّا اجْتِماع. عِنْد + نا becomes عِنّا." } },
    { id: "prn4", title: "Question words", body: `
${X([["شو؟", "ماذا؟ / ما؟", "What? (Bedouin and northern: إيش؟)"], ["مين؟", "مَنْ؟", "Who?"], ["وين؟", "أَيْنَ؟", "Where?"], ["لَوين؟", "إِلى أَيْن؟", "To where?"], ["مْنين؟", "مِنْ أَيْن؟", "From where?"], ["ليش؟", "لِماذا؟", "Why?"], ["كيف؟", "كَيْفَ؟", "How?"], ["قَدّيش؟", "كَمْ؟", "How much?"], ["بِقَدّيش؟ / بِكَم؟", "بِكَمْ؟", "For how much? (price)"], ["كَم؟", "كَمْ؟", "How many?"], ["إيمْتى؟", "مَتى؟", "When?"], ["أَيّ؟ / أَنْهو؟", "أَيُّ؟", "Which?"]])}
${F("Word order", `The question word can go first or last: ${A("وين ساكِن؟")} or ${A("ساكِن وين؟")} Where do you live? Putting it last sounds relaxed and very Jordanian.`)}
${DLG([["Taxi driver", "لَوين يا خال؟", "Where to, uncle?"], ["You", "عالدّوّار السّابِع، لَوْ سَمَحِت.", "To the 7th Circle, please."], ["Taxi driver", "إِنْتَ مْنين؟", "Where are you from?"], ["You", "أَنا مِن ماليزيا، بَس عِشِت بِعَمّان.", "I'm from Malaysia, but I lived in Amman."], ["Taxi driver", "وَلَك ما شاء الله! وِليش رَجِعِت؟", "Wow, mashallah! And why did you come back?"]])}
${CUL(`Jordanians use family words to address strangers politely: ${A("يا خال")} (uncle on the mother's side) or ${A("يا عَمّو")} to an older man, ${A("يا خالْتو")} to an older woman, ${A("يا حَجّ / يا حَجِّة")} to elders.`)}`,
      task: { q: "Which question asks a price?", o: ["إيمْتى؟", "بِقَدّيش؟", "مْنين؟", "لَوين؟"], c: 1, a: "بِقَدّيش؟ or بِكَم؟, for how much?" } }
  ]
};

COURSES.pres = {
  title: "The present tense and the بـ prefix", ar: "المُضارِع والباء", level: 1, color: "#00c2a8", icon: "bolt",
  blurb: "The heart of Ammiyah grammar: how يَكْتُبُ becomes بِكْتِب, why أنا says بَـ and إنتَ says بْتِـ, and exactly when the بـ must disappear.",
  objectives: ["Build the bare present (subjunctive) from any verb", "Add بـ correctly for all eight persons, with the sound changes", "Know the eight triggers that remove بـ", "Conjugate hollow, defective and hamzated verbs in the present"],
  lessons: [
    { id: "pres1", title: "Step 1: the bare present form", body: `
<p>Every Ammiyah present tense starts from a <b>bare form</b>, the equivalent of the Fuṣḥā مُضارِع without its endings. It uses the same prefixes as Fuṣḥā (أ ت ي ن) but drops the final ـونَ / ـينَ and the case vowels.</p>
${F("From Fuṣḥā to bare Ammiyah", `يَكْتُبونَ → ${A("يِكْتْبوا")} (drop ن) · تَكْتُبينَ → ${A("تِكْتْبي")} (drop ن) · يَكْتُبُ → ${A("يِكْتِب")} (drop the final vowel; the stem vowel often becomes i)`)}
${CJ([["أنا", "أَكْتِب", "أَكْتُبَ", "(that) I write"], ["إنتَ", "تِكْتِب", "تَكْتُبَ", "(that) you write"], ["إنتِ", "تِكْتْبي", "تَكْتُبي", "(that) you (f.) write"], ["هو", "يِكْتِب", "يَكْتُبَ", "(that) he writes"], ["هي", "تِكْتِب", "تَكْتُبَ", "(that) she writes"], ["إحنا", "نِكْتِب", "نَكْتُبَ", "(that) we write"], ["إنتو", "تِكْتْبوا", "تَكْتُبوا", "(that) you (pl.) write"], ["هم", "يِكْتْبوا", "يَكْتُبوا", "(that) they write"]], "The bare form of كَتَب (to write)")}
<h3>The pattern behind it</h3>
<ul><li>Prefix vowel is <b>i</b>: ti-, yi-, ni- (Fuṣḥā has a).</li>
<li>Endings: <b>-i</b> for إنتِ, <b>-u</b> (written ـوا) for إنتو and هم. That's all.</li>
<li>When an ending is added, the stem's last short vowel drops: tiktib → tiktbi, yiktbu.</li></ul>
${TIP(`This bare form is not a separate tense you will rarely use. It appears after بِدّي, لازِم, رَح, مُمْكِن and in commands. Lesson 3 lists every case.`)}`,
      task: { q: "Bare form of 'they drink' (شِرْب)?", o: ["يِشْرَبون", "يِشْرْبوا", "بِشْرْبوا", "شِرْبوا"], c: 1, a: "يِشْرْبوا: prefix yi-, ending -u, no final ن." } },
    { id: "pres2", title: "Step 2: add بـ for the everyday present", body: `
<p>To say "I write, I'm writing, I'll write (soon), I usually write", Jordanians put ${A("بـ")} in front of the bare form. This is the <b>indicative present</b>, the form you hear most. The بـ merges with the prefix, and that merging is where ${A("بَـ")}, ${A("بْتِـ")} and ${A("بِـ")} come from.</p>
${F("The formula", `بـ + bare form. Then apply three sound rules:<br>1. بـ + أَ → ${A("بَـ")}: أَكْتِب → <b>بَكْتِب</b><br>2. بـ + يِـ → ${A("بِـ")}: يِكْتِب → <b>بِكْتِب</b> (the ي is swallowed)<br>3. بـ + تِـ / نِـ → ${A("بْتِـ")} / ${A("بْنِـ")}: تِكْتِب → <b>بْتِكْتِب</b>, نِكْتِب → <b>بْنِكْتِب</b>`)}
${CJ([["أنا", "بَكْتِب", "أَكْتُبُ", "I write"], ["إنتَ", "بْتِكْتِب", "تَكْتُبُ", "you write"], ["إنتِ", "بْتِكْتْبي", "تَكْتُبينَ", "you (f.) write"], ["هو", "بِكْتِب", "يَكْتُبُ", "he writes"], ["هي", "بْتِكْتِب", "تَكْتُبُ", "she writes"], ["إحنا", "بْنِكْتِب", "نَكْتُبُ", "we write"], ["إنتو", "بْتِكْتْبوا", "تَكْتُبونَ", "you (pl.) write"], ["هم", "بِكْتْبوا", "يَكْتُبونَ", "they write"]], "كَتَب in the b-present")}
${WARN(`<b>إنتَ and هي are identical</b> (${A("بْتِكْتِب")}), exactly as in Fuṣḥā تَكْتُبُ. Context or the pronoun tells them apart. And Syrians say ${A("مْنِكْتِب")} for "we write"; Jordanians mostly say ${A("بْنِكْتِب")}.`)}
<h3>Two more verbs to drill</h3>
${CJ([["أنا", "بَشْرَب", "أَشْرَبُ", "I drink"], ["إنتَ", "بْتِشْرَب", "تَشْرَبُ", "you drink"], ["إنتِ", "بْتِشْرَبي", "تَشْرَبينَ", "you (f.) drink"], ["هو", "بِشْرَب", "يَشْرَبُ", "he drinks"], ["هي", "بْتِشْرَب", "تَشْرَبُ", "she drinks"], ["إحنا", "بْنِشْرَب", "نَشْرَبُ", "we drink"], ["إنتو", "بْتِشْرَبوا", "تَشْرَبونَ", "you drink"], ["هم", "بِشْرَبوا", "يَشْرَبونَ", "they drink"]], "شِرِب (to drink): stem vowel a")}
${CJ([["أنا", "بَحْكي", "أَتَكَلَّمُ", "I speak"], ["إنتَ", "بْتِحْكي", "تَتَكَلَّمُ", "you speak"], ["إنتِ", "بْتِحْكي", "تَتَكَلَّمينَ", "you (f.) speak"], ["هو", "بِحْكي", "يَتَكَلَّمُ", "he speaks"], ["هي", "بْتِحْكي", "تَتَكَلَّمُ", "she speaks"], ["إحنا", "بْنِحْكي", "نَتَكَلَّمُ", "we speak"], ["إنتو", "بْتِحْكوا", "تَتَكَلَّمونَ", "you speak"], ["هم", "بِحْكوا", "يَتَكَلَّمونَ", "they speak"]], "حَكى (to speak): verbs ending in a vowel keep -i for إنتِ")}
<h3>What the b-form means</h3>
${X([["بَشْرَب قَهْوِة كُلّ يوم", "أَشْرَبُ قَهْوَةً كُلَّ يَوْم", "I drink coffee every day (habit)"], ["بْتِحْكي عَرَبي؟", "هَلْ تَتَكَلَّمُ العَرَبِيَّة؟", "Do you speak Arabic? (ability, general)"], ["بِجي بَعْد شْوَيّ", "سَيَأْتي بَعْدَ قَليل", "He'll come in a bit (near future)"], ["شو بْتِعْمَل؟", "ماذا تَفْعَل؟", "What are you doing? / What do you do?"]])}
${USE(`Say five habits out loud using بَـ: ${A("بَصْحى")} (I wake up), ${A("بَشْرَب")}, ${A("بَروح")}, ${A("بَشْتِغِل")}, ${A("بَنام")}. Then say them about a friend with بِـ.`)}`,
      task: { q: "'You (f.) speak Arabic' is:", o: ["بْتِحْكي عَرَبي", "بِتْحْكين عَرَبي", "بَحْكي عَرَبي", "بِحْكي عَرَبي"], c: 0, a: "بْتِحْكي: بـ + تِحْكي. For verbs ending in -i, إنتِ and إنتَ look the same." } },
    { id: "pres3", title: "Step 3: when the بـ disappears", body: `
<p>This is the rule learners break most. After certain words, Jordanians use the <b>bare form</b> with no بـ, just as Fuṣḥā uses the مَنْصوب after أَنْ and لِـ.</p>
${F("Drop بـ after", `1. ${A("بِدّي")} want · 2. ${A("لازِم")} must · 3. ${A("مُمْكِن / يِمْكِن")} can, maybe · 4. ${A("بَقْدَر")} I can · 5. ${A("رَح / راح")} will · 6. ${A("عَشان / مِشان")} so that · 7. ${A("قَبِل ما")} before · 8. a second verb that depends on the first: ${A("بَحِبّ أَقْرا")} I like to read`)}
${X([["بِدّي أَروح", "أُريدُ أَنْ أَذْهَب", "I want to go", "not بِدّي بَروح"], ["لازِم تِدْرُس", "يَجِبُ أَنْ تَدْرُس", "You must study"], ["مُمْكِن تْساعِدْني؟", "هَلْ يُمْكِنُكَ أَنْ تُساعِدَني؟", "Can you help me?"], ["ما بَقْدَر أَنام", "لا أَسْتَطيعُ أَنْ أَنام", "I can't sleep"], ["رَح نِسافِر بُكْرا", "سَنُسافِرُ غَداً", "We'll travel tomorrow"], ["جيت عَشان أَشوفَك", "جِئْتُ لِكَيْ أَراك", "I came to see you"], ["بَحِبّ أَطْبُخ", "أُحِبُّ أَنْ أَطْبُخ", "I like to cook"], ["خَلّيه يِحْكي", "دَعْهُ يَتَكَلَّم", "Let him speak"]])}
${TIP(`A quick test: can you put "to" or "that" in English before the second verb? (I want <i>to</i> go, so <i>that</i> I see you.) Then drop the بـ.`)}
<h3>Keep بـ after these</h3>
<ul><li>${A("لَمّا")} when: ${A("لَمّا بَروح عالسّوق")} whenever I go to the market.</li>
<li>${A("إِنّو")} that (reporting a fact): ${A("بَعْرِف إِنّو بِحْكي عَرَبي")} I know that he speaks Arabic.</li>
<li>${A("ما")} negation: ${A("ما بَعْرِف")} I don't know.</li>
<li>The progressive ${A("قاعِد / عَم")}: ${A("قاعِد بَدْرُس")} I'm studying (next course).</li></ul>`,
      task: { q: "Which is correct for 'I want to sleep'?", o: ["بِدّي بَنام", "بِدّي أَنام", "بَدّي نام", "بِدّي بِنام"], c: 1, a: "بِدّي أَنام. After بِدّي the verb is bare." } },
    { id: "pres4", title: "Hollow, defective and hamzated verbs", body: `
<p>The b-rule never changes; only the stem changes. Here are the verb types you need, with the four persons that show every pattern.</p>
<div class="tw"><table class="ex stack"><thead><tr><th>Type</th><th>أنا</th><th>إنتَ / هي</th><th>هو</th><th>هم</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Hollow (و)</td><td>${A("بَروح")}</td><td>${A("بْتِروح")}</td><td>${A("بِروح")}</td><td>${A("بِروحوا")}</td><td>go</td></tr>
<tr><td>Hollow (و)</td><td>${A("بَشوف")}</td><td>${A("بْتِشوف")}</td><td>${A("بِشوف")}</td><td>${A("بِشوفوا")}</td><td>see</td></tr>
<tr><td>Hollow (ا)</td><td>${A("بَنام")}</td><td>${A("بْتِنام")}</td><td>${A("بِنام")}</td><td>${A("بِناموا")}</td><td>sleep</td></tr>
<tr><td>Hollow (ي)</td><td>${A("بَجيب")}</td><td>${A("بْتِجيب")}</td><td>${A("بِجيب")}</td><td>${A("بِجيبوا")}</td><td>bring</td></tr>
<tr><td>Defective</td><td>${A("بَمْشي")}</td><td>${A("بْتِمْشي")}</td><td>${A("بِمْشي")}</td><td>${A("بِمْشوا")}</td><td>walk</td></tr>
<tr><td>Defective</td><td>${A("بَنْسى")}</td><td>${A("بْتِنْسى")}</td><td>${A("بِنْسى")}</td><td>${A("بِنْسوا")}</td><td>forget</td></tr>
<tr><td>Doubled</td><td>${A("بَحُطّ")}</td><td>${A("بْتِحُطّ")}</td><td>${A("بِحُطّ")}</td><td>${A("بِحُطّوا")}</td><td>put</td></tr>
<tr><td>Doubled</td><td>${A("بَحِبّ")}</td><td>${A("بْتِحِبّ")}</td><td>${A("بِحِبّ")}</td><td>${A("بِحِبّوا")}</td><td>love, like</td></tr>
<tr><td>Hamzated</td><td>${A("بوكِل")}</td><td>${A("بْتوكِل")}</td><td>${A("بوكِل")}</td><td>${A("بوكْلوا")}</td><td>eat</td></tr>
<tr><td>Hamzated</td><td>${A("بوخُد")}</td><td>${A("بْتوخُد")}</td><td>${A("بوخُد")}</td><td>${A("بوخْدوا")}</td><td>take</td></tr>
<tr><td>Irregular</td><td>${A("باجي")}</td><td>${A("بْتيجي")}</td><td>${A("بيجي")}</td><td>${A("بيجوا")}</td><td>come</td></tr>
<tr><td>Irregular</td><td>${A("بَعْطي")}</td><td>${A("بْتِعْطي")}</td><td>${A("بِعْطي")}</td><td>${A("بِعْطوا")}</td><td>give</td></tr></tbody></table></div>
${F("Hamzated verbs", `أَكَل and أَخَد lose their hamza: يَأْكُلُ → يوكِل, so <b>بـ + يوكِل = بوكِل</b> for both أنا and هو. ${A("بوكِل")} means I eat or he eats; context decides.`)}
${X([["بْتوكِل مَنْسَف؟", "هَلْ تَأْكُلُ المَنْسَف؟", "Do you eat mansaf?"], ["أَيّ ساعَة بْتيجي؟", "في أَيِّ ساعَةٍ تَأْتي؟", "What time are you coming?"], ["بَحِبّ عَمّان كْتير", "أُحِبُّ عَمّانَ كَثيراً", "I love Amman a lot"], ["بِنْسى كُلّ إِشي", "يَنْسى كُلَّ شَيْء", "He forgets everything"]])}`,
      task: { q: "'He eats' in Jordanian is:", o: ["بِأْكُل", "بوكِل", "بِيوكِل", "بياكُل"], c: 1, a: "بوكِل (bōkil). The hamza drops and بـ + يوكِل merges." } }
  ]
};
BANK.pres = [
  { q: "Which prefix do you use for أنا in the b-present?", o: ["بِـ", "بَـ", "بْتِـ", "بْنِـ"], a: 1, e: "بـ + أَ = بَـ, as in بَكْتِب." },
  { q: "بِكْتِب means:", o: ["I write", "he writes", "she writes", "we write"], a: 1, e: "بـ + يِكْتِب: the ي merges, giving بِكْتِب, he writes." },
  { q: "Complete: لازِم ___ هَسّا (I must go now)", o: ["بَروح", "أَروح", "رُحِت", "روح"], a: 1, e: "لازِم takes the bare form: لازِم أَروح." },
  { q: "'They speak' is:", o: ["بِحْكوا", "بْتِحْكوا", "بِحْكون", "يِحْكون"], a: 0, e: "بـ + يِحْكوا = بِحْكوا." },
  { q: "بْتِكْتِب can mean:", o: ["you (m.) write or she writes", "I write", "they write", "you (f.) write"], a: 0, e: "As in Fuṣḥā تَكْتُبُ, the form is shared by إنتَ and هي." },
  { q: "Which sentence is wrong?", o: ["بِدّي أَشْرَب مَيّ", "رَح نْسافِر", "بِدّي بَشْرَب مَيّ", "ما بَعْرِف"], a: 2, e: "After بِدّي, no بـ: بِدّي أَشْرَب." },
  { q: "'I eat' is:", o: ["باكُل", "بوكِل", "بَأْكُل", "Both 1 and 2 are heard; بوكِل is the common Jordanian form"], a: 3, e: "Jordanians say بوكِل; some urban speakers say باكُل." },
  { q: "'Do you (f.) want to come with us?'", o: ["بِدِّك تيجي مَعْنا؟", "بِدِّك بْتيجي مَعْنا؟", "بَدَّك تيجي مَعْنا؟", "بِدّو يِجي مَعْنا؟"], a: 0, e: "بِدِّك (you f. want) + bare تيجي." }
];

COURSES.past = {
  title: "The past tense", ar: "الماضي", level: 1, color: "#ffb000", icon: "clock",
  blurb: "Past endings, the four irregular families (hollow, defective, doubled, hamzated), and every way to say 'not' and 'not yet' about the past.",
  objectives: ["Conjugate any regular verb in the past", "Handle رُحِت، حَكيت، حَطّيت، أَكَلِت", "Negate the past with ما and ـش", "Use لِسّا, ما عُمْري and تَوّني"],
  lessons: [
    { id: "past1", title: "Past endings", body: `
<p>The Jordanian past is Fuṣḥā without the final vowels, plus one Jordanian habit: a helping <b>i</b> between consonants, so كَتَبْتُ is said <b>katabit</b>.</p>
${CJ([["أنا", "كَتَبِت", "كَتَبْتُ", "I wrote"], ["إنتَ", "كَتَبِت", "كَتَبْتَ", "you wrote"], ["إنتِ", "كَتَبْتي", "كَتَبْتِ", "you (f.) wrote"], ["هو", "كَتَب", "كَتَبَ", "he wrote"], ["هي", "كَتْبَت", "كَتَبَتْ", "she wrote"], ["إحنا", "كَتَبْنا", "كَتَبْنا", "we wrote"], ["إنتو", "كَتَبْتوا", "كَتَبْتُمْ", "you (pl.) wrote"], ["هم", "كَتْبوا", "كَتَبوا", "they wrote"]])}
${F("Ending map", `-it (I, you m.) · -ti (you f.) · nothing (he) · -at (she) · -na (we) · -tu (you pl.) · -u (they). For هي and هم the middle vowel drops: katab + at → <b>katbat</b>, katab + u → <b>katbu</b>.`)}
${CJ([["أنا", "شِرِبِت", "شَرِبْتُ", "I drank"], ["هي", "شِرْبَت", "شَرِبَتْ", "she drank"], ["هم", "شِرْبوا", "شَرِبوا", "they drank"], ["أنا", "فِهِمِت", "فَهِمْتُ", "I understood"], ["إنتِ", "فِهِمْتي", "فَهِمْتِ", "you (f.) understood"]], "i-verbs: Fuṣḥā فَعِلَ often becomes فِعِل")}
${X([["مْبارِح دَرَسِت ساعْتين", "أَمْسِ دَرَسْتُ ساعَتَيْن", "Yesterday I studied for two hours"], ["وِصْلَت عالوَقِت؟", "هَلْ وَصَلَتْ في الوَقْت؟", "Did she arrive on time?"], ["لَعِبْنا طابِة", "لَعِبْنا كُرَة", "We played football"]])}`,
      task: { q: "'She understood' is:", o: ["فِهِمِت", "فِهْمَت", "فِهِمْتي", "فِهْموا"], c: 1, a: "فِهْمَت (fihmat): -at, and the middle vowel drops." } },
    { id: "past2", title: "Irregular families in the past", body: `
<div class="tw"><table class="ex stack"><thead><tr><th>Type</th><th>أنا / إنتَ</th><th>إنتِ</th><th>هو</th><th>هي</th><th>إحنا</th><th>هم</th></tr></thead><tbody>
<tr><td>Hollow: go</td><td>${A("رُحِت")}</td><td>${A("رُحْتي")}</td><td>${A("راح")}</td><td>${A("راحَت")}</td><td>${A("رُحْنا")}</td><td>${A("راحوا")}</td></tr>
<tr><td>Hollow: sleep</td><td>${A("نِمِت")}</td><td>${A("نِمْتي")}</td><td>${A("نام")}</td><td>${A("نامَت")}</td><td>${A("نِمْنا")}</td><td>${A("ناموا")}</td></tr>
<tr><td>Hollow: say</td><td>${A("قُلِت")}</td><td>${A("قُلْتي")}</td><td>${A("قال")}</td><td>${A("قالَت")}</td><td>${A("قُلْنا")}</td><td>${A("قالوا")}</td></tr>
<tr><td>Defective: speak</td><td>${A("حَكيت")}</td><td>${A("حَكيتي")}</td><td>${A("حَكى")}</td><td>${A("حَكَت")}</td><td>${A("حَكينا")}</td><td>${A("حَكوا")}</td></tr>
<tr><td>Defective: forget</td><td>${A("نْسيت")}</td><td>${A("نْسيتي")}</td><td>${A("نِسي")}</td><td>${A("نِسْيَت")}</td><td>${A("نْسينا")}</td><td>${A("نِسْيوا")}</td></tr>
<tr><td>Doubled: put</td><td>${A("حَطّيت")}</td><td>${A("حَطّيتي")}</td><td>${A("حَطّ")}</td><td>${A("حَطَّت")}</td><td>${A("حَطّينا")}</td><td>${A("حَطّوا")}</td></tr>
<tr><td>Hamzated: eat</td><td>${A("أَكَلِت")}</td><td>${A("أَكَلْتي")}</td><td>${A("أَكَل")}</td><td>${A("أَكْلَت")}</td><td>${A("أَكَلْنا")}</td><td>${A("أَكْلوا")}</td></tr>
<tr><td>Irregular: come</td><td>${A("إِجيت")}</td><td>${A("إِجيتي")}</td><td>${A("إِجا")}</td><td>${A("إِجَت")}</td><td>${A("إِجينا")}</td><td>${A("إِجوا")}</td></tr></tbody></table></div>
${TIP(`Doubled verbs behave like defective ones in the past: they add <b>-ēt</b>: ${A("حَبّيت")} I loved, ${A("رَدّيت")} I answered, ${A("ضَلّيت")} I stayed.`)}
${X([["رُحِت عالبَلَد مْبارِح", "ذَهَبْتُ إِلى وَسَطِ البَلَد أَمْس", "I went downtown yesterday"], ["وين حَطّيت المَفاتيح؟", "أَيْنَ وَضَعْتَ المَفاتيح؟", "Where did you put the keys?"], ["إِجا أَبوي مِن الشُّغُل", "جاءَ أَبي مِنَ العَمَل", "My dad came from work"], ["حَكَت مَعي عالتِّلِفون", "تَكَلَّمَتْ مَعي على الهاتِف", "She talked to me on the phone"]])}`,
      task: { q: "'I put the bag here' is:", o: ["حَطِّيت الشَّنْطَة هون", "حَطَطْت الشَّنْطَة هون", "حَطّيت الشَّنْطَة هون", "بَحُطّ الشَّنْطَة هون"], c: 2, a: "حَطّيت: doubled verbs take -ēt in the past." } },
    { id: "past3", title: "Negating: ما، ـش، لِسّا، ما عُمْري", body: `
${F("Basic negation", `${A("ما")} + verb, for past and present: ${A("ما رُحِت")} I didn't go · ${A("ما بَعْرِف")} I don't know`)}
${F("With ـش (very common in Amman and the north)", `${A("ما")} + verb + ${A("ـش")}: ${A("ما رُحْتِش")} · ${A("ما بَعْرِفْش")} · ${A("ما قُلْتِلّوش")} I didn't tell him. Many East Bank Jordanians use ما alone; both are fine.`)}
${X([["ما شِفْتو مِن زَمان", "لَمْ أَرَهُ مُنْذُ زَمَن", "I haven't seen him for ages"], ["ما فِهِمْتِش عَلَيْك", "لَمْ أَفْهَمْكَ", "I didn't understand you"], ["لِسّا ما أَكَلِت", "لَمْ آكُلْ بَعْد", "I haven't eaten yet"], ["لِسّاتو صْغير", "ما زالَ صَغيراً", "He's still young"], ["ما عُمْري رُحِت عالعَقَبِة", "لَمْ أَذْهَبْ إِلى العَقَبَةِ قَطّ", "I've never been to Aqaba"], ["تَوّني واصِل", "وَصَلْتُ لِلتَّوّ", "I've just arrived"], ["وَلا حَدا إِجا", "لَمْ يَأْتِ أَحَد", "Nobody came"], ["وَلا إِشي", "لا شَيْء", "Nothing"]])}
${TIP(`${A("لِسّا")} has two meanings: <b>still</b> (${A("لِسّا نايِم")} still asleep) and, with a negative, <b>not yet</b> (${A("لِسّا ما نام")} hasn't slept yet).`)}
${USE(`Tell yourself three things you have never done in Jordan with ${A("ما عُمْري")}, and three things you haven't done yet today with ${A("لِسّا ما")}.`)}`,
      task: { q: "'I haven't understood yet':", o: ["لِسّا ما فِهِمِت", "ما عُمْري فِهِمِت", "مِش فِهِمِت لِسّا", "لِسّا بِفْهَم"], c: 0, a: "لِسّا ما فِهِمِت: لِسّا + negative = not yet." } }
  ]
};
BANK.past = [
  { q: "'They went' is:", o: ["راحوا", "رُحْتوا", "روحوا", "بِروحوا"], a: 0, e: "راح → راحوا." },
  { q: "'You (f.) said' is:", o: ["قُلِت", "قالَت", "قُلْتي", "قُلْتوا"], a: 2, e: "-ti for إنتِ: قُلْتي." },
  { q: "كَتْبَت means:", o: ["I wrote", "she wrote", "they wrote", "you wrote"], a: 1, e: "-at is هي; the middle vowel drops." },
  { q: "'We came' is:", o: ["إِجينا", "إِجوا", "جِئْنا بَس", "بْنيجي"], a: 0, e: "إِجا → إِجينا." },
  { q: "Best translation of ما عُمْري شِفِت تَلِج:", o: ["I didn't see snow yesterday", "I've never seen snow", "I still see snow", "I haven't seen snow yet"], a: 1, e: "ما عُمْري = never (in my life)." },
  { q: "Which negation is Ammani/northern style?", o: ["لَمْ أَعْرِف", "ما بَعْرِفْش", "لا أَعْرِف", "لَنْ أَعْرِف"], a: 1, e: "ما ... ـش." },
  { q: "'I loved' (doubled verb):", o: ["حَبَبْت", "حَبّيت", "حِبِّت", "بَحِبّ"], a: 1, e: "Doubled verbs take -ēt: حَبّيت." }
];

COURSES.fut = {
  title: "Future, progressive, commands and wanting", ar: "المُسْتَقْبَل والأَمْر", level: 1, color: "#1fa2ff", icon: "rocket",
  blurb: "رَح for the future, بِدّي for wanting, قاعِد and عَم for right now, participles like رايِح and جاي, the imperative and the polite ways to soften it, and the modals لازِم، مُمْكِن، بَقْدَر.",
  objectives: ["Talk about plans with رَح and بِدّي", "Say what is happening now", "Give and soften commands", "Express must, can, maybe"],
  lessons: [
    { id: "fut1", title: "رَح and بِدّي", body: `
${F("Future", `${A("رَح")} or ${A("راح")} + bare form. Some speakers shorten it to ${A("حَـ")}. ${A("رَح أَتَّصِل فيك")} I'll call you.`)}
${X([["رَح أَشوفَك بُكْرا", "سَأَراكَ غَداً", "I'll see you tomorrow"], ["إيمْتى رَح تْرَوِّح؟", "مَتى سَتَعودُ إِلى البَيْت؟", "When will you go home?"], ["مِش رَح يِلْحَق", "لَنْ يَلْحَق", "He won't make it"], ["راح تِشْتي اليوم", "سَتُمْطِرُ اليَوْم", "It's going to rain today"]])}
<h3>بِدّي: the most useful word in Jordan</h3>
<p>${A("بِدّي")} (from بِوُدّي, "in my wish") means I want. It takes suffixes, not verb endings.</p>
${CJ([["أنا", "بِدّي", "أُريدُ", "I want"], ["إنتَ", "بِدَّك", "تُريدُ", "you want"], ["إنتِ", "بِدِّك", "تُريدينَ", "you (f.) want"], ["هو", "بِدّو", "يُريدُ", "he wants"], ["هي", "بِدّْها", "تُريدُ", "she wants"], ["إحنا", "بِدّْنا", "نُريدُ", "we want"], ["إنتو", "بِدّْكُم", "تُريدونَ", "you want"], ["هم", "بِدّْهُم", "يُريدونَ", "they want"]])}
${X([["شو بِدَّك؟", "ماذا تُريد؟", "What do you want?"], ["بِدّي كاسِة شاي", "أُريدُ كَأْسَ شاي", "I'd like a glass of tea"], ["ما بِدّي", "لا أُريد", "I don't want (to)"], ["كان بِدّي أَحْكيلَك", "كُنْتُ أُريدُ أَنْ أُخْبِرَك", "I wanted to tell you"], ["بِدّْها وَقِت", "تَحْتاجُ إِلى وَقْت", "It needs time (lit. it wants time)"]])}
${TIP(`${A("بِدّو")} also means "it's going to / it needs": ${A("الشّاي بِدّو سُكَّر")} the tea needs sugar; ${A("بِدّْها تْشَتّي")} it's about to rain.`)}`,
      task: { q: "'She wants to sleep':", o: ["بِدّْها تْنام", "بِدّها بِتْنام", "بِدّو يْنام", "رَح تْنام"], c: 0, a: "بِدّْها + bare تْنام." } },
    { id: "fut2", title: "Right now: قاعِد، عَم and participles", body: `
<p>The b-present already covers "I am doing". To stress that something is happening right now, Jordanians add ${A("قاعِد")} (lit. sitting) or, in the city, ${A("عَم")}.</p>
${F("Progressive", `${A("قاعِد / قاعْدِة / قاعْدين")} + b-form: ${A("قاعِد بَدْرُس")} I'm (busy) studying · ${A("عَم")} + b-form (Ammani, Syrian influence): ${A("عَم بِحْكي")}`)}
${X([["شو قاعِد بْتِعْمَل؟", "ماذا تَفْعَلُ الآن؟", "What are you doing right now?"], ["قاعْدِة بْتِطْبُخ", "إِنَّها تَطْبُخُ الآن", "She's cooking"], ["قاعْدين بِسْتَنّوك", "إِنَّهُم يَنْتَظِرونَك", "They're waiting for you"]])}
<h3>Active participles do a lot of work</h3>
<p>Verbs of motion and state use the participle (اسْم الفاعِل) for "now": it agrees like an adjective.</p>
${X([["أَنا رايِح عالجامْعَة", "أَنا ذاهِبٌ إِلى الجامِعَة", "I'm going to the university", "f. رايْحَة, pl. رايْحين"], ["جاي", "آتٍ", "coming: جاي هَسّا! I'm coming now!"], ["ساكِن وين؟", "أَيْنَ تَسْكُن؟", "Where do you live?"], ["أَنا عارِف", "أَنا أَعْرِف", "I know (I'm aware)"], ["فاهْمِة عَلَيّ؟", "هَلْ تَفْهَمينَني؟", "Do you (f.) get me?"], ["أَنا مِسْتَنّيك", "أَنا أَنْتَظِرُك", "I'm waiting for you"], ["هُوِّ نايِم", "هُوَ نائِم", "He's asleep"], ["لابِس جاكيت", "يَرْتَدي سُتْرَة", "Wearing a jacket"]])}
${TIP(`Participles with a past meaning: ${A("أَنا ماكِل")} I've (already) eaten · ${A("هِيِّ شايْفِتو")} she has seen him. This is how Jordanians say the English present perfect.`)}`,
      task: { q: "'I'm going home now':", o: ["أَنا رايِح عالبَيْت هَسّا", "أَنا رُحِت عالبَيْت", "أَنا بِروح البَيْت", "أَنا رَوَّحِت"], c: 0, a: "Participle رايِح for motion happening now." } },
    { id: "fut3", title: "Commands and softening them", body: `
${F("Imperative", `Take the bare إنتَ form and remove تِـ: تِكْتِب → ${A("اِكْتِب")}. Add -i for a woman, -u for a group: ${A("اِكْتْبي")}, ${A("اِكْتْبوا")}.`)}
${X([["اِسْتَنّى شْوَيّ", "اِنْتَظِرْ قَليلاً", "Wait a bit", "f. اِسْتَنّي, pl. اِسْتَنّوا"], ["تَعال هون", "تَعالَ إِلى هُنا", "Come here", "f. تَعالي, pl. تَعالوا"], ["روح", "اِذْهَبْ", "Go", "f. روحي"], ["كول", "كُلْ", "Eat", "f. كُلي, pl. كُلوا"], ["خُد", "خُذْ", "Take", "f. خُدي"], ["جيب", "أَحْضِرْ", "Bring", "f. جيبي"], ["اِحْكي", "تَكَلَّمْ", "Speak, tell"], ["حُطّ", "ضَعْ", "Put"], ["شوف", "اُنْظُرْ", "Look"], ["قوم", "قُمْ", "Get up"]])}
${F("Don't!", `${A("لا")} or ${A("ما")} + bare form, often with ـش: ${A("لا تِحْكي")} / ${A("ما تِحْكيش")} don't talk · ${A("لا تْخاف")} don't be afraid · ${A("ما تِزْعَلْش")} don't be upset`)}
<h3>Softeners Jordanians always add</h3>
${X([["الله يِخَلّيك", "مِنْ فَضْلِك (حَفِظَكَ الله)", "Please (lit. God keep you)"], ["لَوْ سَمَحِت", "لَوْ سَمَحْت", "Excuse me, please"], ["بِلا زَحْمِة", "دونَ إِزْعاج", "If it's no trouble"], ["مِن فَضْلَك", "مِنْ فَضْلِك", "Please (formal)"], ["دَخيلَك", "أَرْجوك", "I beg you (warm, Levantine)"], ["إِذا بِتْريد", "إِذا تَكَرَّمْت", "If you'd like (polite)"]])}
${DLG([["Customer", "الله يِخَلّيك، جيبْلي كاسِة شاي.", "Please bring me a glass of tea."], ["Waiter", "تِكْرَم. بِسُكَّر؟", "Sure. With sugar?"], ["Customer", "شْوَيّ، لَوْ سَمَحِت.", "A little, please."]])}`,
      task: { q: "'Don't (f.) be afraid':", o: ["لا تْخافي", "لا تْخاف", "ما بْتِخافي", "خافي"], c: 0, a: "لا + bare form + -i for a woman: لا تْخافي." } },
    { id: "fut4", title: "Must, can, maybe, know how", body: `
${X([["لازِم أَروح", "يَجِبُ أَنْ أَذْهَب", "I have to go"], ["مِش لازِم تيجي", "لا يَجِبُ أَنْ تَأْتي", "You don't have to come"], ["مَفْروض نِبَلِّش", "مِنَ المُفْتَرَضِ أَنْ نَبْدَأ", "We're supposed to start"], ["مُمْكِن أَسْأَلَك سُؤال؟", "هَلْ يُمْكِنُني أَنْ أَسْأَلَكَ سُؤالاً؟", "May I ask you a question?"], ["بْتِقْدَر تيجي؟", "هَلْ تَسْتَطيعُ أَنْ تَأْتي؟", "Can you come?"], ["ما بَقْدَر", "لا أَسْتَطيع", "I can't"], ["بْتِعْرِف تِسوق؟", "هَلْ تَعْرِفُ القِيادَة؟", "Do you know how to drive?"], ["يِمْكِن يِتْأَخَّر", "رُبَّما يَتَأَخَّر", "He might be late"], ["ضَروري تِحْكي مَعو", "مِنَ الضَّروريِّ أَنْ تُكَلِّمَه", "You must talk to him"], ["بَلاش تْروح", "مِنَ الأَفْضَلِ أَلّا تَذْهَب", "Better not go"]])}
${F("Pattern", `Modal (unchanging) + bare form with the right person: ${A("لازِم أَروح")}, ${A("لازِم تْروح")}, ${A("لازِم يْروح")}. Only ${A("بَقْدَر")} and ${A("بَعْرِف")} conjugate themselves.`)}`,
      task: { q: "'We have to study':", o: ["لازِم نِدْرُس", "لازِم بْنِدْرُس", "لازْمين نِدْرُس", "بِدّْنا بْنِدْرُس"], c: 0, a: "لازِم + bare نِدْرُس." } }
  ]
};
BANK.fut = [
  { q: "'I'll call you' (اِتَّصَل):", o: ["رَح أَتَّصِل فيك", "رَح بَتَّصِل فيك", "بِدّي بَتَّصِل", "رُحِت أَتَّصِل"], a: 0, e: "رَح + bare form." },
  { q: "بِدّْهُم means:", o: ["they want", "we want", "you want", "he wants"], a: 0, e: "بِدّ + هُم." },
  { q: "Imperative 'write' to a group:", o: ["اِكْتِب", "اِكْتْبي", "اِكْتْبوا", "تِكْتْبوا"], a: 2, e: "-u for plural." },
  { q: "'I've already eaten' (participle):", o: ["أَنا ماكِل", "أَنا بوكِل", "رَح أوكِل", "أَنا آكِل"], a: 0, e: "ماكِل = having eaten." },
  { q: "Which softens a request most warmly?", o: ["هات", "الله يِخَلّيك", "يَلّا", "بَسّ"], a: 1, e: "الله يِخَلّيك, God keep you = please." },
  { q: "'Can you (f.) help me?'", o: ["بْتِقْدَري تْساعْديني؟", "بْتِقْدَر تْساعِدْني؟", "بِدِّك تْساعِدي؟", "لازِم تْساعْديني"], a: 0, e: "بْتِقْدَري + bare تْساعْديني." }
];

COURSES.num = {
  title: "Numbers, time, money and dates", ar: "الأَرْقام والوَقِت", level: 1, color: "#ff6b35", icon: "coin",
  blurb: "Counting the Jordanian way, telling the time, prices in dinars and qirsh (and why people say ليرة), days and the Levantine month names.",
  objectives: ["Count to a thousand and count objects", "Tell and ask the time", "Handle prices and bargaining numbers", "Say days, dates and Levantine months"],
  lessons: [
    { id: "num1", title: "Numbers and counting things", body: `
${X([["واحَد", "واحِد", "1"], ["تْنين", "اِثْنان", "2"], ["تَلاتِة", "ثَلاثَة", "3"], ["أَرْبَعَة", "أَرْبَعَة", "4"], ["خَمْسِة", "خَمْسَة", "5"], ["سِتِّة", "سِتَّة", "6"], ["سَبْعَة", "سَبْعَة", "7"], ["تَمانْيِة", "ثَمانِيَة", "8"], ["تِسْعَة", "تِسْعَة", "9"], ["عَشَرَة", "عَشَرَة", "10"], ["إِحْداعِش", "أَحَدَ عَشَر", "11"], ["اِتْنَعِش", "اِثْنا عَشَر", "12"], ["تَلَتْطَعِش", "ثَلاثَةَ عَشَر", "13"], ["خَمِسْطَعِش", "خَمْسَةَ عَشَر", "15"], ["عِشْرين", "عِشْرون", "20"], ["واحَد وعِشْرين", "واحِدٌ وَعِشْرون", "21"], ["تَلاتين", "ثَلاثون", "30"], ["خَمْسين", "خَمْسون", "50"], ["مِيِّة", "مِئَة", "100"], ["مِيتين", "مِئَتان", "200"], ["تَلاتْمِيِّة", "ثَلاثُمِئَة", "300"], ["أَلْف", "أَلْف", "1000"], ["أَلْفين", "أَلْفان", "2000"]])}
${F("Counting nouns", `1: noun + ${A("واحَد")}: ${A("كِتاب واحَد")} · 2: dual ${A("كِتابين")} · 3 to 10: short number + <b>plural</b>: ${A("تَلَت كُتُب")}, ${A("خَمِس دَقايِق")}, ${A("عَشِر دَنانير")} · 11 and up: number + <b>singular</b>: ${A("عِشْرين دينار")}, ${A("مِيِّة سَنِة")}`)}
${TIP(`Before a noun, 3 to 10 lose their ending: تَلاتِة → ${A("تَلَت")}, خَمْسِة → ${A("خَمِس")}, عَشَرَة → ${A("عَشِر")}. Before words starting with a vowel, a t appears: ${A("تَلَت تِيّام")} (three days).`)}`,
      task: { q: "'Five minutes':", o: ["خَمْسِة دَقيقَة", "خَمِس دَقايِق", "خَمْسين دَقيقَة", "خَمِس دَقيقَة"], c: 1, a: "3 to 10: short number + plural: خَمِس دَقايِق." } },
    { id: "num2", title: "Time, money, days and months", body: `
<h3>The time</h3>
${X([["قَدّيش السّاعَة؟", "كَمِ السّاعَة؟", "What time is it?"], ["السّاعَة وَحْدِة", "السّاعَةُ الواحِدَة", "It's one o'clock"], ["تِنْتين ورُبُع", "الثّانِيَةُ والرُّبْع", "2:15"], ["تَلاتِة ونُصّ", "الثّالِثَةُ والنِّصْف", "3:30"], ["أَرْبَعَة إِلّا رُبُع", "الرّابِعَةُ إِلّا رُبْعاً", "3:45"], ["خَمْسِة إِلّا عَشَرَة", "الخامِسَةُ إِلّا عَشْر دَقائِق", "4:50"], ["سِتِّة وتِلِت", "السّادِسَةُ والثُّلْث", "6:20"], ["الصُّبُح / الضُّهُر / العَصِر / المِسا / باللَّيْل", "صَباحاً / ظُهْراً / عَصْراً / مَساءً / لَيْلاً", "morning / noon / afternoon / evening / at night"]])}
<h3>Money in Jordan</h3>
${X([["دينار", "دينار", "Dinar (JD)"], ["لَيْرَة", "دينار (عامِّيّاً)", "Everyday word for one dinar: عَشِر لَيْرات = 10 JD"], ["نُصّ لَيْرَة", "نِصْفُ دينار", "Half a dinar"], ["رُبُع", "رُبْعُ دينار", "Quarter dinar (250 fils)"], ["قِرِش", "قِرْش", "Qirsh, 1/100 JD; prices like ٣٥ قِرِش"], ["شِلِن", "خَمْسَةُ قُروش", "5 qirsh (old name, still heard)"], ["بَريزِة", "عَشَرَةُ قُروش", "10 qirsh (old name)"], ["بِقَدّيش هاد؟", "بِكَمْ هٰذا؟", "How much is this?"], ["غالي كْتير، نَزِّل شْوَيّ", "غالٍ جِدّاً، خَفِّضِ السِّعْرَ قَليلاً", "Too expensive, bring it down a bit"], ["آخِر سِعِر؟", "ما هُوَ السِّعْرُ النِّهائي؟", "Final price?"]])}
<h3>Days and months</h3>
${X([["الأَحَد", "الأَحَد", "Sunday (first work day in Jordan)"], ["التْنين", "الاِثْنَيْن", "Monday"], ["التَّلاتا", "الثُّلاثاء", "Tuesday"], ["الأَرْبِعا", "الأَرْبِعاء", "Wednesday"], ["الخَميس", "الخَميس", "Thursday"], ["الجُمْعَة", "الجُمُعَة", "Friday (weekend)"], ["السَّبِت", "السَّبْت", "Saturday (weekend)"]])}
<p>Jordan uses the Levantine month names, not January, February: ${A("كانون التّاني")} January, ${A("شُباط")}, ${A("آذار")}, ${A("نيسان")}, ${A("أَيّار")}, ${A("حُزَيْران")}, ${A("تَمّوز")}, ${A("آب")}, ${A("أَيْلول")}, ${A("تِشْرين الأَوَّل")}, ${A("تِشْرين التّاني")}, ${A("كانون الأَوَّل")} December. People also say the month number: ${A("شَهِر سِتِّة")} June.</p>
${X([["مْبارِح / اليوم / بُكْرا", "أَمْس / اليَوْم / غَداً", "yesterday / today / tomorrow"], ["أَوَّل مْبارِح", "أَوَّلَ أَمْس", "the day before yesterday"], ["بَعِد بُكْرا", "بَعْدَ غَد", "the day after tomorrow"], ["الأُسْبوع الجّاي", "الأُسْبوعُ القادِم", "next week"], ["السَّنِة الماضْيِة", "السَّنَةُ الماضِيَة", "last year"]])}`,
      task: { q: "Someone asks for 'خَمِس لَيْرات'. How much?", o: ["5 qirsh", "5 dinars", "50 dinars", "5 lira (Lebanese)"], c: 1, a: "In Jordan لَيْرَة is everyday speech for a dinar." } }
  ]
};
BANK.num = [
  { q: "'Three books':", o: ["تَلاتِة كِتاب", "تَلَت كُتُب", "تَلاتين كِتاب", "تَلَت كِتاب"], a: 1, e: "Short number + plural." },
  { q: "'4:45' is:", o: ["أَرْبَعَة ورُبُع", "خَمْسِة إِلّا رُبُع", "أَرْبَعَة ونُصّ", "خَمْسِة ورُبُع"], a: 1, e: "Quarter to five." },
  { q: "The Jordanian name for April:", o: ["نيسان", "أَيّار", "آذار", "أَبْريل only"], a: 0, e: "نيسان = April." },
  { q: "'Twenty dinars':", o: ["عِشْرين دَنانير", "عِشْرين دينار", "عَشِر دينار", "عِشْرين لَيْرات"], a: 1, e: "11+ takes the singular." },
  { q: "بَعِد بُكْرا means:", o: ["yesterday", "the day after tomorrow", "next week", "tonight"], a: 1, e: "After tomorrow." }
];
BANK.snd = [
  { q: "ق in قَهْوِة is said by most Jordanian men as:", o: ["q", "g", "k", "silent"], a: 1, e: "gahwe; ʔahwe in Ammani city speech." },
  { q: "تْنين comes from Fuṣḥā:", o: ["تين", "اِثْنان", "ثَمَن", "تَنّين"], a: 1, e: "ث → t." },
  { q: "The final ة in مَدْرَسِة is said:", o: ["-a", "-e", "-at", "silent"], a: 1, e: "Imāla gives -e after most letters." },
  { q: "بَيْت is pronounced in Amman as:", o: ["bayt", "bēt", "bīt", "but"], a: 1, e: "ay → ē." },
  { q: "The reply to يِعْطيك العافْيِة is:", o: ["الله يْعافيك", "صَباح النّور", "تِكْرَم", "أَهْلَيْن"], a: 0, e: "God give you health." },
  { q: "هاد comes from Fuṣḥā:", o: ["هٰذا", "هُدىً", "هادِئ", "هٰذِهِ"], a: 0, e: "ذ → d." }
];
BANK.prn = [
  { q: "'Their house':", o: ["بَيْتْهُم", "بَيْتْكُم", "بَيْتو", "بَيْتْهِن"], a: 0, e: "ـهُم." },
  { q: "'I'm not from here':", o: ["أَنا مِش مِن هون", "أَنا ما مِن هون", "أَنا لَيْسَ مِن هون", "مِش أَنا هون"], a: 0, e: "مِش negates descriptions." },
  { q: "هَديك means:", o: ["this (f.)", "that (f.)", "those", "that (m.)"], a: 1, e: "هَداك m., هَديك f." },
  { q: "'Is there a pharmacy here?'", o: ["في صَيْدَلِيِّة هون؟", "عِنْدي صَيْدَلِيِّة هون؟", "وين صَيْدَلِيِّة؟ only", "هاي صَيْدَلِيِّة؟"], a: 0, e: "في = there is." },
  { q: "'With her':", o: ["مَعو", "مَعْها", "مَعِك", "مَعْهُم"], a: 1, e: "مَع + ها." },
  { q: "مْنين؟ means:", o: ["where to?", "from where?", "when?", "who?"], a: 1, e: "From where." }
];
