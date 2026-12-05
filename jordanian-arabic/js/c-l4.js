/* LEVELS 4 and 5 — native flow, social code, variation, idioms, media, work, storytelling */
"use strict";

COURSES.disc = {
  title: "Sounding native: fillers and discourse markers", ar: "كَلِمات الرَّبْط والحَشْو", level: 4, color: "#ff9e00", icon: "spark",
  blurb: "The little words that carry a Jordanian conversation: يَعْني، طَيِّب، هَسّا، خَلَص، يَلّا، وَالله، عَنْجَد، وَلَك، يا زَلَمِة. Learners skip them and sound like a textbook.",
  objectives: ["Use 25 discourse markers in the right place", "React like a local: surprise, agreement, doubt", "Hold the floor while thinking", "Hear the intonation that changes meaning"],
  lessons: [
    { id: "ds1", title: "Holding the floor and reacting", body: `
${X([["يَعْني", "أَيْ / أَعْني", "I mean, like, so: the all-purpose filler"], ["طَيِّب", "حَسَناً", "OK, fine; also 'so then...' to change topic"], ["هَسّا / هَسَّع / هَلَّأ", "الآن", "now; also 'well...' at the start"], ["خَلَص", "اِنْتَهى / كَفى", "done, enough, OK settled"], ["يَلّا", "هَيّا", "come on, let's go; OK then bye"], ["وَالله", "وَالله", "really, honestly (not always an oath)"], ["عَنْجَد؟", "حَقّاً؟", "seriously? (ʿan jadd)"], ["مَعْقول؟", "هَلْ هٰذا مَعْقول؟", "no way? is that possible?"], ["أَكيد", "بِالتَّأْكيد", "sure, of course"], ["طَبْعاً", "طَبْعاً", "naturally"], ["بِالزَّبْط", "بِالضَّبْط", "exactly"], ["مَزْبوط", "صَحيح", "right, correct"], ["يِمْكِن", "رُبَّما", "maybe"], ["إِشي بِجَنِّن", "شَيْءٌ رائِع", "something amazing"], ["المُهِمّ", "المُهِمّ", "anyway, the point is (to resume a story)"], ["بِالآخِر", "في النِّهايَة", "in the end"], ["أَصْلاً", "في الأَصْل", "actually, to begin with"], ["عَلى فِكْرَة", "بِالمُناسَبَة", "by the way"], ["شو بِدّي أَحْكيلَك", "ماذا أَقولُ لَك", "what can I tell you (before a story)"], ["بِتْعْرِف شو؟", "أَتَعْرِفُ ماذا؟", "you know what?"]])}
${DLG([["Rami", "عَلى فِكْرَة، شِفِت هَنا مْبارِح.", "By the way, I saw Hana yesterday."], ["Dina", "عَنْجَد؟ وِشو قالَت؟", "Seriously? And what did she say?"], ["Rami", "يَعْني... المُهِمّ إِنّْها راجْعَة عَلى عَمّان.", "I mean... the point is she's coming back to Amman."], ["Dina", "وَالله؟ إِشي بِجَنِّن! خَلَص، بِنِعْزِمْها.", "Really? Amazing! Settled, we'll invite her."]])}
${TIP(`Intonation matters: ${A("وَالله")} with a rising tone is "really?!", with a flat tone it is "honestly", with a long falling tone it is a real oath. Listen for it in every series you watch.`)}`,
      task: { q: "Your friend tells surprising news. The most natural reaction:", o: ["عَنْجَد؟", "طَيِّب.", "يَلّا باي.", "عَلى فِكْرَة."], c: 0, a: "عَنْجَد؟ seriously?" } },
    { id: "ds2", title: "Calling, teasing, swearing softly", body: `
${X([["وَلَك", "يا هٰذا", "hey you (very casual, between friends; f. وَلِك)"], ["يا زَلَمِة!", "يا رَجُل!", "come on, man! (disbelief, protest)"], ["يا عَمّي", "يا عَمّي", "lit. my uncle: 'man...' in exasperation"], ["يا حَبيبي / يا رّوحي", "يا عَزيزي", "my dear (also sarcastic)"], ["يا شَيْخ!", "يا شَيْخ!", "oh come on! (doubt)"], ["يا ساتِر", "يا ساتِرُ اسْتُرْ", "oh my God (shock)"], ["الله يْسامْحَك", "سامَحَكَ الله", "God forgive you (mild rebuke)"], ["يِخْرِب بَيْتَك", "خَرَّبَ اللهُ بَيْتَك", "lit. may your house be ruined: affectionate 'you rascal!' or real anger; careful"], ["يا عيب الشّوم", "يا لِلْعار", "shame on you!"], ["حِلّ عَنّي", "دَعْني وَشَأْني", "leave me alone"], ["شو دَخْلَك؟", "ما شَأْنُك؟", "what's it to you?"], ["كَبِّر عَقْلَك", "كُنْ عاقِلاً", "be mature, let it go"]])}
${WARN(`Teasing expressions are friendly with friends and rude with strangers. Use ${A("وَلَك")} and ${A("يِخْرِب بَيْتَك")} only with people who already use them with you.`)}`,
      task: { q: "يا زَلَمِة! most likely expresses:", o: ["disbelief or protest", "a greeting", "a thank you", "a farewell"], c: 0, a: "Come on, man!" } }
  ]
};
BANK.disc = [
  { q: "عَلى فِكْرَة means:", o: ["by the way", "of course", "in the end", "seriously"], a: 0, e: "By the way." },
  { q: "To resume a story after a digression:", o: ["المُهِمّ", "يَلّا", "وَلَك", "عَنْجَد"], a: 0, e: "المُهِمّ = anyway." },
  { q: "خَلَص can mean:", o: ["enough / done / settled", "hello", "maybe", "please"], a: 0, e: "All three." },
  { q: "Which is safe with a stranger?", o: ["وَلَك", "يِخْرِب بَيْتَك", "طَيِّب", "حِلّ عَنّي"], a: 2, e: "طَيِّب = OK." }
];

COURSES.soc = {
  title: "The social code: what to say when", ar: "المُجامَلات والواجِبات", level: 4, color: "#06d6a0", icon: "heart",
  blurb: "Jordanian life runs on fixed exchanges: after a meal, a shower, a trip, an illness, a death, a wedding, Ramadan and Eid. Each has a call and a reply. Know them and you are treated as one of the family.",
  objectives: ["Use 40 call-and-response formulas", "Behave and speak correctly at a بيت عَزا and a wedding", "Host and be hosted: coffee, insisting, refusing", "Understand the جاهة"],
  lessons: [
    { id: "sc1", title: "Everyday call and response", body: `
<div class="tw"><table class="ex stack"><thead><tr><th>Situation</th><th>They say</th><th>You reply</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Before or during eating</td><td>${A("صَحْتَين")}</td><td>${A("عَلى قَلْبَك")}</td><td>Two healths! / On your heart</td></tr>
<tr><td>After a good meal (to the cook)</td><td>${A("تِسْلَم إيدَك")}</td><td>${A("وِتِسْلَم")} / ${A("بِالهَنا والشِّفا")}</td><td>Bless your hand / and you</td></tr>
<tr><td>After a shower, haircut</td><td>${A("نَعيماً")}</td><td>${A("الله يِنْعِم عَلَيْك")}</td><td>Blessing / God bless you</td></tr>
<tr><td>Someone returns from travel</td><td>${A("الحَمْدِلله عَالسَّلامِة")}</td><td>${A("الله يْسَلّمَك")}</td><td>Thank God for your safe return</td></tr>
<tr><td>Someone is ill</td><td>${A("سَلامْتَك")} / ${A("ما بِتْشوف شَرّ")}</td><td>${A("الله يْسَلّمَك")}</td><td>Get well / may you see no harm</td></tr>
<tr><td>Good news, purchase, new job</td><td>${A("مَبْروك")}</td><td>${A("الله يْبارِك فيك")} / ${A("عُقْبالَك")}</td><td>Congratulations / may it be your turn</td></tr>
<tr><td>New clothes or car</td><td>${A("بِالعافْيِة")}</td><td>${A("الله يْعافيك")}</td><td>Wear/use it in health</td></tr>
<tr><td>Someone sneezes</td><td>${A("يَرْحَمُكُم الله")}</td><td>${A("يَهْديكُم الله")}</td><td>God have mercy on you / God guide you</td></tr>
<tr><td>You arrive while they eat</td><td>${A("تْفَضَّل")}</td><td>${A("صَحْتَين، الله يْزيد")}</td><td>Join us! / Enjoy, may God increase it</td></tr>
<tr><td>Thanks for a favour</td><td>${A("يِسْلَمو")} / ${A("كَتِّر خيرَك")}</td><td>${A("وَلا يْهِمَّك")} / ${A("الله يْسَلّمَك")}</td><td>Thanks / don't mention it</td></tr>
<tr><td>Apology</td><td>${A("لا تْواخِذْني")}</td><td>${A("وَلا يْهِمَّك")} / ${A("مَعْلِش")}</td><td>Don't hold it against me / never mind</td></tr>
<tr><td>Ramadan</td><td>${A("رَمَضان كَريم")}</td><td>${A("الله أَكْرَم")}</td><td>Ramadan is generous / God is more generous</td></tr>
<tr><td>Eid, birthdays, new year</td><td>${A("كُلّ عام وِإنْتَ بِخَيْر")}</td><td>${A("وِإنْتَ بِخَيْر")}</td><td>Every year may you be well</td></tr>
<tr><td>Eid</td><td>${A("عيد مُبارَك")}</td><td>${A("عَلَيْنا وعَلَيْك")}</td><td>Blessed Eid / on us and on you</td></tr></tbody></table></div>
${CUL(`Compliments invite the evil eye, so Jordanians add ${A("ما شاء الله")} or ${A("الله يْخَلّيلَك إِيّاه")} when praising a child, a house or a car. If someone compliments yours, answer ${A("تِسْلَم")} or ${A("عْيونَك الحِلْوِة")} (it's your nice eyes).`)}`,
      task: { q: "Your host has just served you mansaf. What do you say after eating?", o: ["تِسْلَم إيدَك", "نَعيماً", "سَلامْتَك", "عُقْبالَك"], c: 0, a: "تِسْلَم إيدَك, bless your hand." } },
    { id: "sc2", title: "Hosting, coffee, weddings and condolences", body: `
<h3>Being a guest</h3>
${X([["تْفَضَّل، البَيْت بَيْتَك", "تَفَضَّلْ، البَيْتُ بَيْتُك", "Come in, make yourself at home"], ["أَهْلَيْن وسَهْلَيْن، نَوَّرْت", "أَهْلاً وَسَهْلاً، أَنَرْتَ المَكان", "Welcome, you've lit up the place", "Reply: الله يْخَلّيك، مُنَوَّر بِأَهْلو"], ["وَالله ما بْتِطْلَع إِلّا مِتْغَدّي", "وَاللهِ لَنْ تَخْرُجَ إِلّا وَقَدْ تَغَدَّيْت", "By God, you won't leave without lunch"], ["وَالله شَبْعان، كَتِّر خيرَك", "وَاللهِ إِنّي شَبْعان، شُكْراً", "Honestly I'm full, thank you"], ["دايْمِة", "دامَتْ (النِّعْمَة)", "May it always last: said when handing back your coffee cup", "Reply: دامَت أَيّامَك"]])}
${CUL(`<b>Arabic coffee</b> (${A("قَهْوِة سادِة")}): the host pours a small amount. Drink and hold out the cup for more; to stop, <b>shake the cup gently</b> side to side. Insisting is politeness: a host will offer three times, and you may refuse twice before accepting.`)}
<h3>Weddings and the جاهة</h3>
<p>Before a wedding the groom's family sends a ${A("جاهَة")}, a delegation of respected men, to ask the bride's family formally. Their spokesman says ${A("جايين نِطْلُب إيد بِنِتْكُم")} (we have come to ask for your daughter's hand); the bride's side answers ${A("أَعْطَيْناكُم")} (we have given her to you), and coffee is drunk only after the answer.</p>
${X([["أَلْف مَبْروك", "أَلْفُ مَبْروك", "A thousand congratulations"], ["بِالرِّفاه والبَنين", "بِالرِّفاءِ وَالبَنين", "With harmony and children (wedding wish)"], ["عُقْبال عِنْدَك", "عُقْبى لَك", "May it be your turn (to a single person)"], ["الله يِتَمِّم عَلى خير", "أَتَمَّ اللهُ بِخَيْر", "May God complete it well (engagement)"]])}
<h3>A house of mourning: بيت العَزا</h3>
${X([["عَظَّم الله أَجْرَكُم", "عَظَّمَ اللهُ أَجْرَكُم", "May God increase your reward (to the family)", "Reply: شَكَر الله سَعْيَك"], ["البَقِيِّة بِحَياتَك", "البَقِيَّةُ في حَياتِك", "May the rest (of his life) be in yours"], ["الله يِرْحَمو", "رَحِمَهُ الله", "God have mercy on him"], ["آخِر الأَحْزان", "آخِرُ الأَحْزان", "May this be your last sorrow"]])}
${CUL(`At a بيت عَزا, enter quietly, shake hands along the line of family men, sit, drink the bitter coffee, recite al-Fātiḥa, and leave after a short while. Visits usually last three days.`)}`,
      task: { q: "At a house of mourning you say:", o: ["عَظَّم الله أَجْرَكُم", "أَلْف مَبْروك", "نَعيماً", "صَحْتَين"], c: 0, a: "The reply is شَكَر الله سَعْيَك." } }
  ]
};
BANK.soc = [
  { q: "Reply to صَحْتَين:", o: ["عَلى قَلْبَك", "الله يْعافيك", "وِإنْتَ بِخَيْر", "الله أَكْرَم"], a: 0, e: "On your heart." },
  { q: "Reply to رَمَضان كَريم:", o: ["الله أَكْرَم", "عَلى قَلْبَك", "عُقْبالَك", "دايْمِة"], a: 0, e: "God is more generous." },
  { q: "To stop being served Arabic coffee:", o: ["Shake the cup", "Put it upside down", "Say خَلَص loudly", "Leave it full"], a: 0, e: "Shake it gently." },
  { q: "الحَمْدِلله عَالسَّلامِة is said:", o: ["to someone back from travel", "at a funeral", "before eating", "after a sneeze"], a: 0, e: "Reply: الله يْسَلّمَك." },
  { q: "The جاهَة is:", o: ["a formal delegation asking for a bride's hand", "a dessert", "a funeral meal", "a type of coffee"], a: 0, e: "Engagement delegation." }
];

COURSES.reg = {
  title: "Accents of Jordan, Arabizi and code-switching", ar: "اللَّهَجات والعَرَبيزي", level: 4, color: "#4361ee", icon: "map",
  blurb: "Ammani, Fallāḥi (Hōrāni and Balgāwi), Bedouin and southern speech; who says ʔ and who says g; English mixing; and how Jordanians type Arabic in Latin letters.",
  objectives: ["Identify four main Jordanian varieties by ear", "Know the social meaning of ʔ vs g", "Read and write Arabizi", "Understand English code-switching"],
  lessons: [
    { id: "rg1", title: "Four ways Jordan speaks", body: `
<p>Linguists Bruno Herin and Enam Al-Wer describe Jordanian Arabic as a family: the old sedentary dialects of the north and centre (Hōrāni and Balgāwi), Bedouin dialects, the southern dialects of Karak, Ṭafīla and Maʿān, and the new urban koine of Amman, which grew largely from Palestinian city speech mixed with local features.</p>
<div class="tw"><table class="ex stack"><thead><tr><th>Feature</th><th>Ammani (urban)</th><th>Fallāḥi (Irbid, Salṭ, ʿAjlūn)</th><th>Bedouin / South</th></tr></thead><tbody>
<tr><td>ق</td><td>ʔ (women), g (many men)</td><td>g; some k</td><td>g</td></tr>
<tr><td>ك</td><td>k</td><td>often ch: ${A("كيف")} → chīf</td><td>ch in some words</td></tr>
<tr><td>this</td><td>${A("هاد")}</td><td>${A("هادا")}</td><td>${A("هاظا")}</td></tr>
<tr><td>what</td><td>${A("شو")}</td><td>${A("شو / إيش")}</td><td>${A("إيش / وِشّ")}</td></tr>
<tr><td>now</td><td>${A("هَلَّأ / هَسّا")}</td><td>${A("هَسَّع")}</td><td>${A("هَسّا / الحين")}</td></tr>
<tr><td>his house</td><td>${A("بَيْتو")}</td><td>${A("بَيْتُه")} (-uh)</td><td>${A("بَيْتِه")} (-ih)</td></tr>
<tr><td>we</td><td>${A("إِحْنا")}</td><td>${A("إِحْنا / حْنا")}</td><td>${A("حِنّا")}</td></tr></tbody></table></div>
${CUL(`Many Ammani men switch from ʔ at home to g with other men, because g sounds more masculine and more Jordanian. Al-Wer's research on Amman documents exactly this. Hearing both from the same person is normal.`)}
${TIP(`Your target is the <b>Ammani standard</b> with g or ʔ as you choose: understood everywhere, neutral, and what you hear on Roya TV dramas and in podcasts.`)}`,
      task: { q: "هاظا is most typical of:", o: ["Bedouin and southern speech", "Ammani women", "Lebanese", "Fuṣḥā"], c: 0, a: "Bedouin keep ẓ: hāẓa." } },
    { id: "rg2", title: "Arabizi and English mixing", body: `
${X([["2", "ء", "hamza: so2al (سؤال), 2ana"], ["3", "ع", "ʿayn: 3amman, 3anjad"], ["7", "ح", "ḥā: 7abibi, 7elo"], ["5", "خ", "khā: 5alas, 5ali"], ["6", "ط", "ṭā: 6ayeb"], ["9", "ص or ق", "ṣād: 9aba7 (صباح)"], ["3'", "غ", "ghayn: 3'ali"], ["8", "ق", "qāf in some styles: 8ahwe"]], ["Number", "Letter", "Example"])}
<div class="dlg"><p class="dlg-t">A WhatsApp chat in Arabizi, with the same words in Arabic script</p>${[["Yazan","shu el plan el youm?","شو البْلان اليوم؟","What's the plan today?"],["Hala","wallah ma ba3ref, ana 3al jam3a la 2","وَالله ما بَعْرِف، أَنا عالجّامْعَة لَلسّاعَة تِنْتين","Honestly I don't know, I'm at uni till 2"],["Yazan","tayeb 5alas, bnetla2a 3al 7 bel dawar","طَيِّب خَلَص، بْنِتْلاقى عالسَّبْعَة بالدّوّار","OK settled, we'll meet at 7 at the circle"],["Hala","ok yalla","أوكي يَلّا","OK, yalla"]].map((l,i)=>`<div class="dl ${i%2?"r":"l"}"><span class="who">${l[0]}</span><div class="bub"><code class="az">${l[1]}</code>${A(l[2])}<i class="tl"></i><small>${l[3]}</small></div></div>`).join("")}</div>
<h3>English inside Ammiyah</h3>
${X([["بِدّي أَعْمَل بوك لَلأوتيل", "أُريدُ أَنْ أَحْجِزَ الفُنْدُق", "I want to book the hotel"], ["خَلّيني أَشَيِّك", "دَعْني أَتَحَقَّق", "Let me check"], ["سوري، تَأَخَّرِت", "آسِف، تَأَخَّرْت", "Sorry, I'm late"], ["كَنْسِلْنا الميتِنْغ", "أَلْغَيْنا الاِجْتِماع", "We cancelled the meeting"], ["أوكي، ميرْسي", "حَسَناً، شُكْراً", "OK, thanks (French merci is common in Amman)"]])}
${TIP(`English verbs get Arabic grammar: ${A("بْشَيِّك")}, ${A("كَنْسَل")}, ${A("سَيَّف")} (save), ${A("فَرْمَت")}. You will hear these in every Amman office.`)}`,
      task: { q: "In Arabizi, '7abibi' uses 7 for:", o: ["ح", "خ", "ه", "ع"], c: 0, a: "7 = ح." } }
  ]
};
BANK.reg = [
  { q: "Arabizi 3 stands for:", o: ["ع", "ء", "غ", "ح"], a: 0, e: "3 = ع." },
  { q: "chīf (for كيف) is heard in:", o: ["rural northern speech", "Ammani women's speech", "Fuṣḥā news", "Egyptian"], a: 0, e: "Fallāḥi ك → ch." },
  { q: "The Amman dialect grew largely from:", o: ["urban Palestinian speech mixed with local features", "Egyptian", "Gulf Arabic", "Iraqi"], a: 0, e: "Per Herin and Al-Wer." },
  { q: "خَلّيني أَشَيِّك means:", o: ["Let me check", "Let me cheat", "Let me cook", "Let me sleep"], a: 0, e: "From English check." }
];

COURSES.idi = {
  title: "Idioms and proverbs", ar: "تَعابير وأَمْثال", level: 4, color: "#ef476f", icon: "quote",
  blurb: "Thirty expressions that Jordanians drop into conversation, with the literal picture, the real meaning and when to use them.",
  objectives: ["Understand 30 common idioms", "Use 10 of them naturally", "Recognise proverbs in series and talk shows"],
  lessons: [
    { id: "id1", title: "Everyday idioms", body: `
${X([["عَلى راسي", "عَلى رَأْسي", "With pleasure (lit. on my head)", "Answer to a request"], ["مِن عْيوني", "مِنْ عَيْنَيّ", "Gladly (lit. from my eyes)"], ["تِكْرَم عينَك", "تُكْرَمُ عَيْنُك", "Consider it done (lit. your eye is honoured)"], ["عَلى عيني وراسي", "عَلى عَيْني وَرَأْسي", "Absolutely, with all respect"], ["طَوِّل بالَك", "تَمَهَّل / اِصْبِر", "Be patient, calm down (lit. lengthen your mind)"], ["رَوِّق", "اِهْدَأ", "Chill, relax"], ["حُطّ في بَطْنَك بَطّيخَة صَيْفي", "اِطْمَئِنّ", "Don't worry (lit. put a summer watermelon in your belly)"], ["فِشّ غِلّو", "نَفَّسَ عَنْ غَضَبِه", "He vented his anger"], ["طِلِع مِن تيابو", "غَضِبَ جِدّاً", "He lost it (lit. came out of his clothes)"], ["بِضْحَك عَلى حالو", "يَخْدَعُ نَفْسَه", "He's fooling himself"], ["بَلا مَسْخَرَة", "دَعْكَ مِنَ المُزاح", "Stop joking around"], ["شو جابَك؟", "ما الَّذي أَتى بِك؟", "What brings you here? / what made you do that"], ["عَلى الفاضي", "بِلا فائِدَة", "For nothing, in vain"], ["كُلّ إِشي بِوَقْتو حِلو", "كُلُّ شَيْءٍ في وَقْتِهِ جَميل", "Everything in its own time"], ["الدِّنْيا دَوّارَة", "الدُّنْيا تَدور", "What goes around comes around"], ["مِش فارْقَة مَعي", "لا يَهُمُّني", "It makes no difference to me"], ["زَيّ ما بِدَّك", "كَما تُريد", "As you wish"], ["حَطّ إيدو عالجَّرَح", "أَصابَ لُبَّ المُشْكِلَة", "Put his finger on the problem (lit. his hand on the wound)"], ["طار عَقْلو", "ذُهِل / فَقَدَ صَوابَه", "He was blown away / lost his mind"], ["خُدْها مِنّي", "صَدِّقْني", "Take it from me"]])}`,
      task: { q: "طَوِّل بالَك means:", o: ["Be patient", "Make it longer", "Go far away", "Speak louder"], c: 0, a: "Lengthen your mind = be patient." } },
    { id: "id2", title: "Proverbs you will hear", body: `
${X([["إِلّي بِدّو يِعْمَل جَمَّال بِعَلّي باب دارو", "مَنْ أَرادَ أَنْ يَكونَ جَمّالاً فَلْيَرْفَعْ بابَ دارِه", "If you want to be a camel driver, raise your door: commit to what a role needs"], ["القِرْد بْعين أُمّو غَزال", "القِرْدُ في عَيْنِ أُمِّهِ غَزال", "A monkey is a gazelle in its mother's eyes"], ["إِلّي ما بِعْرِف الصَّقْر بِشْويه", "مَنْ لا يَعْرِفُ الصَّقْرَ يَشْويه", "Who doesn't know the falcon grills it: ignorance wastes what is precious"], ["الجّار قَبِل الدّار", "الجارُ قَبْلَ الدّار", "Choose the neighbour before the house"], ["إِمْشي بِجَنازْتو ولا تِمْشي بْجيزْتو", "اِمْشِ في جَنازَتِهِ وَلا تَمْشِ في زَواجِه", "Walk in his funeral rather than arrange his marriage: don't be a matchmaker"], ["كُلّ تَأْخيرَة فيها خيرَة", "كُلُّ تَأْخيرٍ فيهِ خَيْر", "Every delay holds some good"], ["إِلّي اسْتَحوا ماتوا", "الَّذينَ يَسْتَحونَ ماتوا", "Those who had shame are dead: people have no shame anymore"], ["إِيد لَحالْها ما بِتْسَقِّف", "يَدٌ وَحْدَها لا تُصَفِّق", "One hand can't clap"], ["اِسْأَل مُجَرِّب ولا تِسْأَل حَكيم", "اِسْأَلْ مُجَرِّباً وَلا تَسْأَلْ حَكيماً", "Ask someone experienced, not a wise man"], ["بُكْرا بِذوب التَّلِج وبِبان المَرِج", "غَداً يَذوبُ الثَّلْجُ وَيَظْهَرُ المَرْج", "Tomorrow the snow melts and the meadow shows: the truth will come out"]])}
${USE(`Pick one proverb this week and use it in a real chat or with the AI partner on the <a href="#ai">Live talk</a> page.`)}`,
      task: { q: "إِيد لَحالْها ما بِتْسَقِّف teaches:", o: ["cooperation", "patience", "humility", "thrift"], c: 0, a: "One hand can't clap." } }
  ]
};
BANK.idi = [
  { q: "A friend asks for a favour. You reply warmly:", o: ["عَلى راسي", "طِلِع مِن تيابو", "عَلى الفاضي", "رَوِّق"], a: 0, e: "On my head = gladly." },
  { q: "حُطّ في بَطْنَك بَطّيخَة صَيْفي means:", o: ["Don't worry", "Eat more", "It's summer", "Be quiet"], a: 0, e: "Rest assured." },
  { q: "بُكْرا بِذوب التَّلِج وبِبان المَرِج means:", o: ["The truth will come out", "Winter is ending", "Wait for spring", "Plan ahead"], a: 0, e: "Time reveals all." },
  { q: "مِش فارْقَة مَعي:", o: ["It's all the same to me", "I'm not afraid", "It's far from me", "I disagree"], a: 0, e: "Makes no difference." }
];

COURSES.media = {
  title: "Learning from real media", ar: "التَّعَلُّم مِن الإِعْلام", level: 5, color: "#3a86ff", icon: "play",
  blurb: "A method for turning Jordanian series, talk shows, podcasts and songs into lessons: the three-pass viewing method, shadowing, transcription and song study.",
  objectives: ["Run a three-pass session on any clip", "Shadow 1 minute of native speech daily", "Transcribe and check your transcription", "Mine new words into your deck"],
  lessons: [
    { id: "md1", title: "The three-pass method and shadowing", body: `
<div class="flow"><div><b>Pass 1: gist</b><br>Watch 3 to 5 minutes with no subtitles. Write in English what happened.</div><div><b>Pass 2: detail</b><br>Rewatch with Arabic subtitles or a transcript if any. Pause at each unknown phrase; add 3 to 5 to your deck.</div><div><b>Pass 3: shadow</b><br>Pick 4 lines. Play, pause, repeat aloud with the same melody until you match it. Record yourself.</div></div>
${F("Shadowing protocol (10 minutes)", `1. Listen to the line twice. 2. Mumble along. 3. Speak along at full volume. 4. Speak alone and compare. 5. Move on after 3 good repetitions. Research on shadowing (Kadota, Hamada) links it to better listening and prosody.`)}
${TIP(`Choose content <b>slightly</b> above your level: you understand 70 to 90 percent. Children's shows such as Hikayat Simsim are perfect in month 1; talk shows from month 6.`)}
<h3>What to listen for</h3>
<ul><li>Every ${A("بـ")} present and every ${A("رَح")}: count them in one scene.</li><li>Where speakers put ${A("يَعْني")} and ${A("هَسّا")}.</li><li>Whether each speaker uses ʔ or g for ق, and when they switch.</li><li>Fixed formulas from the social-code course.</li></ul>`,
      task: { q: "In pass 1 you should:", o: ["Watch without subtitles for the gist", "Pause at every word", "Read the transcript first", "Shadow every line"], c: 0, a: "Gist first, detail second, speaking third." } },
    { id: "md2", title: "Songs, podcasts and social media", body: `
<h3>Songs</h3><p>Jordanian bands like ${A("المُرَبَّع")} (El Morabba3), ${A("أوتوستراد")} (Autostrad) and JadaL sing in Jordanian dialect; Omar Al-Abdallat sings Bedouin-style Jordanian. Method: find the lyrics, vocalise 4 lines yourself, translate them, then sing along until you can do it without the text.</p>
<h3>Podcasts</h3><p>El Bulbul (theLevanTongue) has learner-friendly conversations in real Jordanian. Sowt (Amman) produces narrative Arabic podcasts for natives: use them from month 7. Listen once casually, then pick a 2-minute segment to transcribe.</p>
<h3>Social media</h3><p>Follow Jordanian creators, comedians and news pages. Read comments: they are pure Ammiyah, in Arabic script and Arabizi. Save 3 comments a day, vocalise and translate them.</p>
${USE(`See the full list with links on the <a href="#media">Media library</a> page. Each item says which month of the plan to use it.`)}`,
      task: { q: "Best first step with a new song:", o: ["Find lyrics, vocalise and translate 4 lines", "Sing the whole song at once", "Only listen in the background", "Translate the title only"], c: 0, a: "Small, deep chunks." } }
  ]
};
BANK.media = [
  { q: "Ideal difficulty for input:", o: ["You understand about 70 to 90 percent", "You understand nothing", "You understand everything", "Only Fuṣḥā"], a: 0, e: "Comprehensible input." },
  { q: "Shadowing means:", o: ["Repeating along with a recording, matching its melody", "Watching in the dark", "Copying subtitles", "Listening at 2x speed"], a: 0, e: "Speak along." }
];

COURSES.pro = {
  title: "Ammiyah at work and in serious talk", ar: "لُغِة الشُّغُل", level: 5, color: "#118ab2", icon: "brief",
  blurb: "The 'white' educated Ammiyah of offices, meetings and phone calls: giving opinions, agreeing and disagreeing politely, negotiating, and slipping Fuṣḥā words into dialect grammar.",
  objectives: ["Run a meeting and a phone call in Ammiyah", "Give and defend an opinion", "Disagree without offence", "Mix formal vocabulary into dialect grammar"],
  lessons: [
    { id: "pr1", title: "Opinions, agreeing, disagreeing", body: `
${X([["بِرَأْيي", "في رَأْيي", "In my opinion"], ["أَنا شايِف إِنّو", "أَرى أَنَّ", "I think that (lit. I'm seeing that)"], ["حاسِس إِنّو", "أَشْعُرُ أَنَّ", "I feel that"], ["مَعَك حَقّ", "مَعَكَ حَقّ", "You're right"], ["مِتَّفِق مَعَك مِيِّة بِالمِيِّة", "أَتَّفِقُ مَعَكَ تَماماً", "I agree 100%"], ["صَحيح، بَس...", "صَحيح، لٰكِنْ...", "True, but..."], ["اِسْمَحْلي أَخْتِلِف مَعَك", "اِسْمَحْ لي أَنْ أَخْتَلِفَ مَعَك", "Allow me to disagree"], ["مِش بِالضَّرورَة", "لَيْسَ بِالضَّرورَة", "Not necessarily"], ["خَلّينا نْشوف", "دَعْنا نَرى", "Let's see"], ["النُّقْطَة إِلّي بِدّي أَوْصَلْها", "النُّقْطَةُ الَّتي أُريدُ الوُصولَ إِلَيْها", "The point I want to make"], ["خَلّيني أَكَمِّل", "دَعْني أُكْمِل", "Let me finish"], ["بِشَكِل عام", "بِشَكْلٍ عامّ", "Generally"], ["مِن ناحْيِة تانْيِة", "مِنْ ناحِيَةٍ أُخْرى", "On the other hand"]])}
${TIP(`Educated speakers keep dialect grammar but use Fuṣḥā nouns: ${A("بِالنِّسْبِة لَلمَوْضوع، بِدّْنا نْراجِع الاِسْتْراتيجِيِّة")} "regarding the topic, we need to review the strategy". This 'white dialect' is understood across the Arab world.`)}`,
      task: { q: "Polite disagreement:", o: ["اِسْمَحْلي أَخْتِلِف مَعَك", "حِلّ عَنّي", "يا شَيْخ!", "شو دَخْلَك؟"], c: 0, a: "Allow me to disagree." } },
    { id: "pr2", title: "Phone calls and meetings", body: `
${DLG([["Reception", "أَلو، مَرْحَبا، شَرِكِة النّور، تْفَضَّل.", "Hello, Al-Nour Company, go ahead."], ["You", "مَرْحَبا، مُمْكِن أَحْكي مَع الأُسْتاذ خالِد؟", "Hello, may I speak to Mr Khaled?"], ["Reception", "مين بِحْكي مَعو لَوْ سَمَحِت؟", "Who's calling, please?"], ["You", "أَنا عَبْد الرَّحْمن، بِخُصوص الاِجْتِماع تَبَع بُكْرا.", "I'm Abdul Rahman, about tomorrow's meeting."], ["Reception", "لَحْظَة، خَلّيك عالخَطّ.", "One moment, stay on the line."], ["Khaled", "أَهْلَيْن، كيفَك؟ شو الأَخْبار؟", "Hi, how are you? What's new?"], ["You", "تَمام. بِدّي أَأَكِّد المَوْعِد، السّاعَة عَشَرَة؟", "Good. I want to confirm the appointment, 10 o'clock?"], ["Khaled", "مَزْبوط، بِنِسْتَنّاك. يِعْطيك العافْيِة.", "Correct, we'll expect you. Thanks."]], "A business phone call")}
${X([["خَلّينا نِبَلِّش", "لِنَبْدَأ", "Let's start"], ["أَوَّل نُقْطَة", "النُّقْطَةُ الأولى", "The first point"], ["مين عِنْدو إِضافِة؟", "مَنْ لَدَيْهِ إِضافَة؟", "Anyone have something to add?"], ["بَبْعَتْلَك إيميل بِالتَّفاصيل", "سَأُرْسِلُ لَكَ بَريداً بِالتَّفاصيل", "I'll email you the details"], ["خَلّينا نِحْكي بَعْدين", "لِنَتَحَدَّثْ لاحِقاً", "Let's talk later"], ["عَلى راسي، بَتابِع الموضوع", "بِكُلِّ سُرور، سَأُتابِعُ المَوْضوع", "Sure, I'll follow up"]])}`,
      task: { q: "خَلّيك عالخَطّ means:", o: ["Stay on the line", "Stand in line", "Write a line", "Cross the road"], c: 0, a: "Phone hold." } }
  ]
};
BANK.pro = [
  { q: "'In my opinion':", o: ["بِرَأْيي", "عَلى راسي", "بِالعافْيِة", "يا رَيْت"], a: 0, e: "بِرَأْيي." },
  { q: "مَعَك حَقّ means:", o: ["You're right", "You owe me", "You have the right to leave", "With your truth"], a: 0, e: "You're right." },
  { q: "'White dialect' is:", o: ["Dialect grammar with Fuṣḥā vocabulary", "Pure Bedouin", "Arabizi", "Written Fuṣḥā"], a: 0, e: "Educated pan-Arab register." }
];

COURSES.story = {
  title: "Storytelling, humour and the capstone", ar: "الحَكي والقِصَص", level: 5, color: "#fb5607", icon: "book",
  blurb: "Tell a story the Jordanian way: openings, time jumps, suspense, punchlines, exaggeration and irony. The capstone: tell your own Jordan story for three minutes.",
  objectives: ["Structure a spoken story", "Use narrative connectors and tense shifts", "Understand and use exaggeration and irony", "Deliver a 3-minute story"],
  lessons: [
    { id: "st1", title: "How Jordanians tell a story", body: `
${X([["مَرَّة مِن المَرّات", "ذاتَ مَرَّة", "Once (opening)"], ["بِتِذْكُر لَمّا...؟", "أَتَذْكُرُ عِنْدَما...؟", "Remember when...?"], ["المُهِمّ", "المُهِمّ", "Anyway (back to the point)"], ["وِبَعْدين", "ثُمَّ", "And then"], ["فَجْأَة", "فَجْأَة", "Suddenly"], ["وِإِذا فيه", "وَإِذا بِهِ", "And lo and behold, there he was"], ["ما بِتْصَدِّق شو صار", "لَنْ تُصَدِّقَ ما حَدَث", "You won't believe what happened"], ["قُلْتِلّو... قالّي...", "قُلْتُ لَهُ... قالَ لي...", "I told him... he told me..."], ["وِخَلْصَت القِصّة", "وَانْتَهَتِ القِصَّة", "And that's the end of the story"], ["مَوْت مِن الضِّحِك", "مِتُّ مِنَ الضَّحِك", "I died laughing"], ["بِحْكيلَك بِالمُخْتَصَر", "أُخْبِرُكَ بِاخْتِصار", "To cut a long story short"]])}
${F("Tense trick", `Start in the past, then switch to the b-present for vivid action: ${A("رُحِت عالبَلَد، وِإِذا فيه زَلَمِة بِصيح عَلَيّ: يا خال! يا خال!")} I went downtown, and there's this man shouting at me: uncle! uncle!`)}
${TIP(`Jordanian humour loves understatement and mock exaggeration: ${A("مِتِت مِن الجّوع")} (I died of hunger), ${A("أَلْف مَرَّة قُلْتِلَّك")} (I've told you a thousand times), ${A("الدِّنْيا مِش ساعِتْني")} (the world can't contain me, I'm so happy).`)}`,
      task: { q: "To start a story you might say:", o: ["مَرَّة مِن المَرّات", "عَظَّم الله أَجْرَكُم", "تِكْرَم", "صَحْتَين"], c: 0, a: "Once upon a time." } },
    { id: "st2", title: "Capstone: your Jordan story", body: `
<p>This is the final project of the year. Tell a true story from your time in Jordan, three minutes, all in Ammiyah, recorded.</p>
<ol><li><b>Plan</b> in 6 beats: setting, people, problem, turning point, climax, ending with a lesson or joke.</li>
<li><b>Draft</b> it in Arabic with harakat on the <a href="#write">Writing lab</a>; get feedback.</li>
<li><b>Rehearse</b> with the <a href="#speak">Speaking lab</a> until each sentence scores 80% or more.</li>
<li><b>Perform</b> it to the AI partner on <a href="#ai">Live talk</a> and answer its follow-up questions, or better, to a Jordanian friend.</li>
<li><b>Self-assess</b> against the rubric: fluency (few long pauses), accuracy (b-present, past, suffixes), range (10 or more connectors and markers), pronunciation (consistent ق, clusters, ē/ō), interaction (handles questions).</li></ol>
${USE(`Model opening: ${A("بِتِذْكُر أَوَّل سَنِة إِلي بِعَمّان؟ وَالله ما كُنِت أَعْرِف وَلا كِلْمِة عامِّيِّة...")} Remember my first year in Amman? Honestly I didn't know a single Ammiyah word...`)}`,
      task: { q: "Which belongs in the capstone rubric?", o: ["Range of connectors and markers", "Perfect Fuṣḥā case endings", "Handwriting", "Speed reading"], c: 0, a: "Range, fluency, accuracy, pronunciation, interaction." } }
  ]
};
BANK.story = [
  { q: "وِإِذا فيه... introduces:", o: ["a surprise appearance", "a conclusion", "a greeting", "a question"], a: 0, e: "And lo and behold." },
  { q: "مِتِت مِن الجّوع means:", o: ["I'm starving (exaggeration)", "Someone died", "I fasted", "I'm full"], a: 0, e: "Mock exaggeration." },
  { q: "Switching to the b-present mid-story makes it:", o: ["vivid", "polite", "formal", "wrong"], a: 0, e: "Historic present." }
];
