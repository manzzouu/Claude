/* START HERE: the Arabic script and its sounds, for learners who cannot read Arabic yet.
   Everything after this course assumes the learner can read letters with harakat. Learners who already read Arabic can skip it (S.reads). */
"use strict";

/* a letter table: rows of [letter, name, sound, example (Jordanian), transliteration, meaning] */
function LT(rows) {
  return '<div class="ltg">' + rows.map(function (r) {
    return '<div class="ltc"><span class="ar ltr-big" lang="ar" dir="rtl">' + r[0] + '</span><div class="ltt"><div><bdi class="ltn" lang="ar" dir="rtl">' + esc(r[1]) + '</bdi> ' + r[2] + '</div><div class="lte">' + A(r[3]) + ' <small>' + esc(r[4]) + ', ' + esc(r[5]) + '</small></div></div></div>';
  }).join("") + '</div>';
}
/* the four shapes of a letter: [letter, alone, start, middle, end, note] */
function LF(rows) {
  var s = function (t) { return '<span class="ar ltr-big" lang="ar" dir="rtl">' + t + '</span>'; };
  return '<div class="tw"><table class="ex stack lt"><thead><tr><th>Letter</th><th>Alone</th><th>Start of word</th><th>Middle</th><th>End</th></tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + s(r[1]) + '</td><td>' + s(r[2]) + '</td><td>' + s(r[3]) + '</td><td>' + s(r[4]) + '</td></tr>'; }).join("") + '</tbody></table></div>';
}

COURSES.abc = {
  title: "Start here: the Arabic script", ar: "الحُروف والأَصْوات", level: 1, color: "#19a35a", icon: "pen",
  blurb: "For learners who cannot read Arabic yet: how the script works, all 28 letters with their Jordanian sounds, the sounds English does not have, the vowel marks, and your first real signs and menus.",
  objectives: ["Read and write the 28 letters in all their shapes", "Say ح ع خ غ ق and the heavy letters ص ض ط ظ clearly", "Read any word that has harakat (vowel marks)", "Read real signs, menus and prices in Jordan"],
  lessons: [
    { id: "abc1", title: "How Arabic writing works", body: `
<p>Arabic is written <b>right to left</b>, in joined-up letters, and it has <b>28 letters</b>. It looks hard for about a week. After that it is one of the most regular writing systems in the world: once you know a letter, it always stands for the same sound.</p>
${TIP(`Already read Arabic? You can skip this course. Tap <b>I can already read Arabic</b> at the end of the lesson and the map moves straight on to the Jordanian sound shifts.`)}
<h3>Five facts that make it easy</h3>
<ol>
<li><b>Letters join.</b> Inside a word, most letters link to the next one, like handwriting. So each letter has up to four shapes: alone, at the start, in the middle, at the end. The shapes are related: the "core" stays the same and only the joining strokes change.</li>
<li><b>Six letters never join to the next letter:</b> ${A("ا")} ${A("د")} ${A("ذ")} ${A("ر")} ${A("ز")} ${A("و")}. They join to the letter before them but leave a small gap after. That is why ${A("دار")} (house) looks like three separate letters.</li>
<li><b>Dots tell letters apart.</b> Many letters share one shape and differ only by their dots: ${A("ب")} ${A("ت")} ${A("ث")} share a body; so do ${A("ج")} ${A("ح")} ${A("خ")}. Learn the shape once, then learn the dots.</li>
<li><b>Short vowels are usually not written.</b> Only consonants and long vowels appear on signs and phones. Small marks above and below letters (harakat) show the short vowels. Books for children, the Qur'an and this site write them; everyone else leaves them out. You will learn them in lesson 4.</li>
<li><b>There are no capital letters</b> and no separate printed and handwritten alphabets.</li>
</ol>
<h3>One letter, four shapes</h3>
${LF([["bā (b)", "ب", "بـ", "ـبـ", "ـب"], ["ʿayn (ʿ)", "ع", "عـ", "ـعـ", "ـع"], ["hā (h)", "ه", "هـ", "ـهـ", "ـه"], ["kāf (k)", "ك", "كـ", "ـكـ", "ـك"], ["dāl (d), never joins forward", "د", "د", "ـد", "ـد"]])}
<p>Put together, the shapes make words: ${A("بَيْت")} (house: b + ē + t), ${A("كَلْب")} (dog: k + l + b), ${A("عَيْن")} (eye: ʿ + ē + n).</p>
<h3>Letter families: learn the shape, then the dots</h3>
<div class="tw"><table class="ex stack"><thead><tr><th>Shared shape</th><th>Letters</th><th>Sounds</th></tr></thead><tbody>
<tr><td>Bowl</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ب ت ث ن ي</span></td><td>b, t, th, n, y (at the start or middle of a word all five look alike except for their dots)</td></tr>
<tr><td>Hook</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ج ح خ</span></td><td>j, ḥ, kh</td></tr>
<tr><td>Small angle</td><td><span class="ar ltr-big" lang="ar" dir="rtl">د ذ</span></td><td>d, dh</td></tr>
<tr><td>Tail</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ر ز</span></td><td>r, z</td></tr>
<tr><td>Teeth</td><td><span class="ar ltr-big" lang="ar" dir="rtl">س ش</span></td><td>s, sh</td></tr>
<tr><td>Loop</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ص ض</span></td><td>ṣ, ḍ (the heavy s and d)</td></tr>
<tr><td>Loop with a stick</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ط ظ</span></td><td>ṭ, ẓ (the heavy t and dh)</td></tr>
<tr><td>Open mouth</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ع غ</span></td><td>ʿ, gh</td></tr>
<tr><td>Round head</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ف ق</span></td><td>f (one dot), q (two dots)</td></tr>
<tr><td>Single letters</td><td><span class="ar ltr-big" lang="ar" dir="rtl">ا ك ل م ه و</span></td><td>ā, k, l, m, h, w</td></tr></tbody></table></div>
${USE(`Write your name in Arabic letters on paper, right to left. Then find each of its letters in the family table above.`)}
<p class="row"><button class="btn ghost" data-reads="1" type="button">I can already read Arabic: skip this course</button></p>`,
      task: { q: "Which group lists only letters that never join to the letter after them?", o: ["ب ت ث", "ا د ر و", "س ش ص", "ف ق ك"], c: 1, a: "ا د ذ ر ز و never join forward. The others join on both sides." } },

    { id: "abc2", title: "All 28 letters and their Jordanian sounds", body: `
<p>Here is the whole alphabet in its traditional order, with the sound each letter has <b>in Jordanian speech</b> and an everyday Jordanian word that uses it. Tap any example to hear it. Three letters (ث ذ ظ) and one more (ق) are written as in Fuṣḥā but usually said differently in Jordan; the table tells you how.</p>
${LT([
  ["ا", "أَلِف", "long <b>ā</b> (as in \"father\"); also a seat for the hamza", "باب", "bāb", "door"],
  ["ب", "با", "<b>b</b>", "بَيْت", "bēt", "house"],
  ["ت", "تا", "<b>t</b>", "تين", "tīn", "figs"],
  ["ث", "ثا", "<b>th</b> as in \"think\" in Fuṣḥā; in Jordanian speech usually <b>t</b>", "تَلِج (ثَلْج)", "talij", "snow"],
  ["ج", "جيم", "<b>j</b> as in \"jam\"; some city speakers soften it to the \"s\" in \"pleasure\"", "جَمَل", "jamal", "camel"],
  ["ح", "حا", "<b>ḥ</b>, a strong breathy h from the throat (lesson 3)", "حَليب", "ḥalīb", "milk"],
  ["خ", "خا", "<b>kh</b>, as in Scottish \"loch\"", "خُبِز", "khubiz", "bread"],
  ["د", "دال", "<b>d</b>", "دار", "dār", "home, house"],
  ["ذ", "ذال", "<b>dh</b> as in \"this\" in Fuṣḥā; in Jordanian speech usually <b>d</b>", "دَهَب (ذَهَب)", "dahab", "gold"],
  ["ر", "را", "<b>r</b>, tapped with the tongue tip, as in Spanish \"pero\"", "رُمّان", "rummān", "pomegranate"],
  ["ز", "زاي", "<b>z</b>", "زَيْت", "zēt", "oil"],
  ["س", "سين", "<b>s</b>", "سوق", "sūg", "market"],
  ["ش", "شين", "<b>sh</b>", "شاي", "shāy", "tea"],
  ["ص", "صاد", "<b>ṣ</b>, a heavy s (lesson 3)", "صَباح", "ṣabāḥ", "morning"],
  ["ض", "ضاد", "<b>ḍ</b>, a heavy d", "ضَيْف", "ḍēf", "guest"],
  ["ط", "طا", "<b>ṭ</b>, a heavy t", "طاوْلِة", "ṭāwle", "table"],
  ["ظ", "ظا", "<b>ẓ</b>, a heavy dh in Fuṣḥā; in Jordanian speech usually a heavy <b>ḍ</b>", "ضُهُر (ظُهْر)", "ḍuhur", "noon"],
  ["ع", "عَيْن", "<b>ʿ</b>, a squeeze in the throat (lesson 3)", "عَيْن", "ʿēn", "eye"],
  ["غ", "غَيْن", "<b>gh</b>, a gargled r, like the French r", "غالي", "ghāli", "expensive"],
  ["ف", "فا", "<b>f</b>", "فِنْجان", "finjān", "small coffee cup"],
  ["ق", "قاف", "<b>q</b>, a k from deep in the throat in Fuṣḥā; in Jordan <b>g</b> (most of the country) or a glottal stop <b>ʔ</b> (Amman city)", "قَهْوِة", "gahwe / ʔahwe", "coffee"],
  ["ك", "كاف", "<b>k</b>", "كَلْب", "kalb", "dog"],
  ["ل", "لام", "<b>l</b>", "لَيْمون", "lēmūn", "lemon"],
  ["م", "ميم", "<b>m</b>", "مَيّ", "mayy", "water"],
  ["ن", "نون", "<b>n</b>", "نار", "nār", "fire"],
  ["ه", "ها", "<b>h</b>, always pronounced, even at the end of a word", "هَوا", "hawa", "air, wind"],
  ["و", "واو", "<b>w</b>, or a long <b>ū</b> / <b>ō</b>", "وَلَد", "walad", "boy"],
  ["ي", "يا", "<b>y</b>, or a long <b>ī</b> / <b>ē</b>", "يوم", "yōm", "day"]
])}
<h3>Three extra signs</h3>
${LT([
  ["ء", "هَمْزِة", "<b>ʔ</b>, the catch in the throat in \"uh-oh\". It sits alone or on a seat: أ إ ؤ ئ", "أَكِل", "ʔakil", "food"],
  ["ة", "تا مَرْبوطَة", "a feminine ending, said <b>-a</b> or <b>-e</b> (lesson 4)", "سَيّارَة", "sayyāra", "car"],
  ["ى", "أَلِف مَقْصورَة", "a long <b>a</b> at the end of a word, shaped like ي without dots", "مُسْتَشْفى", "mustashfa", "hospital"]
])}
${CUL(`Jordanians usually say the letter names without the final hamza of Fuṣḥā: <b>ba, ta, tha</b> rather than bāʔ, tāʔ, thāʔ. Children learn the alphabet with the song ${A("أَلِف أَرْنَب يِجْري يِلْعَب")} ("alif, a rabbit running and playing").`)}
${WARN(`The letters ث ذ ظ ق keep their Fuṣḥā sound in religious language, the news, and many learned words (${A("ثَقافِة")} culture is often said with a real th and q). In everyday speech they shift as shown above. Course 2, <a href="#c-snd">Sounds and spelling of Ammiyah</a>, explains exactly when.`)}`,
      task: { q: "How do most Jordanians say the ق in قَهْوِة (coffee)?", o: ["As k", "As g, or as a glottal stop ʔ in Amman city", "As kh", "It is silent"], c: 1, a: "gahwe across most of Jordan, ʔahwe in Amman city speech. The Fuṣḥā q is kept for religious and formal words." } },

    { id: "abc3", title: "Sounds English does not have", body: `
<p>Eight Arabic sounds have no English twin. You do not need a perfect accent, but you do need to keep them apart, because they change meaning. Practise each pair below: tap both words, then say them yourself until they sound different.</p>
<h3>The throat letters</h3>
<div class="tw"><table class="ex stack"><thead><tr><th>Letter</th><th>How to make it</th></tr></thead><tbody>
<tr><td>${A("ح")} ḥ</td><td>Breathe out hard as if fogging a mirror, but tighten the middle of your throat. A whisper with pressure, no voice, no scrape.</td></tr>
<tr><td>${A("خ")} kh</td><td>The back of the tongue nearly touches the soft palate and air scrapes through: the end of Scottish "loch" or German "Bach".</td></tr>
<tr><td>${A("ع")} ʿ</td><td>Squeeze the throat as if starting to gag, then let a voiced "a" out through the squeeze. It is a consonant, not a vowel: ${A("عَيْن")} starts with it.</td></tr>
<tr><td>${A("غ")} gh</td><td>The voiced partner of خ: gargle gently. Close to the French or German r.</td></tr>
<tr><td>${A("ق")} q</td><td>A k made further back, where you swallow. In Jordanian speech it becomes g or ʔ, but you need the real q to read the news and the Qur'an.</td></tr>
<tr><td>${A("ء")} ʔ</td><td>The break in "uh-oh". English has it, but never writes it.</td></tr></tbody></table></div>
<h3>The heavy (emphatic) letters</h3>
<p>${A("ص")} ${A("ض")} ${A("ط")} ${A("ظ")} are "heavy" versions of s, d, t, dh. Pull the back of the tongue down and back, and round the lips slightly, as if your mouth were full. The heaviness spreads to nearby vowels: the a in ${A("صَيْف")} (summer) sounds darker, almost like the u in "sun", while the a in ${A("سَيْف")} (sword) stays bright.</p>
<h3>Pairs that change meaning</h3>
${X([
  ["حال / خال", "حال / خال", "state, condition / maternal uncle (ḥāl / khāl)"],
  ["عَمّ / هَمّ", "عَمّ / هَمّ", "paternal uncle / worry (ʿamm / hamm)"],
  ["سَيْف / صَيْف", "سَيْف / صَيْف", "sword / summer (sēf / ṣēf)"],
  ["تين / طين", "تين / طين", "figs / mud (tīn / ṭīn)"],
  ["دَرْب / ضَرْب", "دَرْب / ضَرْب", "path / hitting (darb / ḍarb)"],
  ["عالي / غالي", "عالٍ / غالٍ", "high / expensive (ʿāli / ghāli)"],
  ["كَلْب / قَلْب", "كَلْب / قَلْب", "dog / heart (kalb / galb, or ʔalb in Amman)"],
  ["حَمام / حَمّام", "حَمام / حَمّام", "pigeons / bathroom (ḥamām / ḥammām): a doubled letter is a different word"]
], ["Jordanian", "Fuṣḥā", "Meaning"])}
${TIP(`Record yourself saying each pair with your phone, then compare with the recording here. Most learners merge ح with ه and ع with nothing at all. Saying ${A("عَيْن")} and ${A("حَليب")} ten times a day for a week fixes both.`)}
${CUL(`Jordanians are generous with learners. If you mix up ${A("قَلْب")} and ${A("كَلْب")} someone will laugh kindly and correct you. Saying "heart" when you mean "dog" is the classic learner story.`)}`,
      task: { q: "Which pair differs only by a heavy (emphatic) letter?", o: ["حال / خال", "سَيْف / صَيْف", "عَمّ / هَمّ", "كَلْب / قَلْب"], c: 1, a: "س and ص: sēf is a sword, ṣēf is summer. ص is the heavy s." } },

    { id: "abc4", title: "Vowel marks and the other small signs", body: `
<p>Short vowels are written as small marks called <b>harakat</b> (${A("حَرَكات")}). This site writes them on every Jordanian word, so once you know them you can read every lesson aloud.</p>
<div class="tw"><table class="ex stack"><thead><tr><th>Mark</th><th>Name</th><th>Sound</th><th>Example</th></tr></thead><tbody>
<tr><td><span class="ar ltr-big" dir="rtl">بَ</span></td><td>fatḥa</td><td>short <b>a</b></td><td>${A("كَتَب")} katab, he wrote</td></tr>
<tr><td><span class="ar ltr-big" dir="rtl">بِ</span></td><td>kasra</td><td>short <b>i</b> (often <b>e</b> in Jordanian)</td><td>${A("بِنْت")} bint, girl</td></tr>
<tr><td><span class="ar ltr-big" dir="rtl">بُ</span></td><td>ḍamma</td><td>short <b>u</b> (often <b>o</b> in Jordanian)</td><td>${A("خُبِز")} khubiz, bread</td></tr>
<tr><td><span class="ar ltr-big" dir="rtl">بْ</span></td><td>sukūn</td><td>no vowel after this letter</td><td>${A("كَلْب")} kalb, dog</td></tr>
<tr><td><span class="ar ltr-big" dir="rtl">بّ</span></td><td>shadda</td><td>the letter is <b>doubled</b>: hold it longer</td><td>${A("حَمّام")} ḥammām, bathroom</td></tr>
<tr><td><span class="ar ltr-big" dir="rtl">بً</span></td><td>tanwīn</td><td>an <b>-an</b> ending, kept in set words</td><td>${A("شُكْراً")} shukran, thank you</td></tr></tbody></table></div>
<h3>Long vowels are full letters</h3>
${X([
  ["باب", "باب", "door: ا makes a long ā (bāb)"],
  ["تين", "تين", "figs: ي makes a long ī (tīn)"],
  ["سوق", "سوق", "market: و makes a long ū (sūg)"],
  ["بَيْت", "بَيْت", "house: in Jordanian َيْ is a long ē (bēt)"],
  ["يوم", "يَوْم", "day: in Jordanian و is often a long ō (yōm)"]
], ["Jordanian", "Fuṣḥā", "What it shows"])}
<h3>The ending ة</h3>
<p>${A("ة")} marks most feminine nouns. In Jordanian it is said <b>-e</b> after most letters (${A("مَدْرَسِة")} madrase, school) and <b>-a</b> after the throat and heavy letters and r (${A("سَيّارَة")} sayyāra, car; ${A("قِطْعَة")} giṭʿa, piece). Before another noun it becomes <b>-it</b>: ${A("سَيّارِة أَبوي")} sayyārit abūy, my father's car.</p>
<h3>"The": ال and the sun letters</h3>
<p>The word for "the" is written ${A("ال")} and in Jordanian it is said <b>il-</b>: ${A("البَيْت")} il-bēt, the house. Before 14 "sun letters" (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) the l is not said and the next letter doubles instead, which is why this site puts a shadda on it: ${A("الشَّمِس")} ish-shamis (the sun), ${A("السّوق")} is-sūg (the market). The other 14 are "moon letters" and keep the l: ${A("القَمَر")} il-gamar (the moon).</p>
<h3>The hamza often disappears in speech</h3>
${X([["راس", "رَأْس", "head (rās)"], ["بير", "بِئْر", "a well (bīr)"], ["سُؤال", "سُؤال", "question (suʔāl), kept here"], ["أَكِل", "أَكْل", "food (ʔakil)"]], ["Jordanian", "Fuṣḥā", "Meaning"])}
${TIP(`Do not mix up the two marks that sit on top of a letter: sukūn ( ْ, a small circle) means "no vowel here"; shadda ( ّ, like a small w) means "say this letter twice". When in doubt, tap the word and listen.`)}`,
      task: { q: "What does the shadda in حَمّام tell you?", o: ["The word is feminine", "The m is doubled: ḥammām", "There is no vowel after m", "The word ends in -an"], c: 1, a: "Shadda doubles the letter. حَمّام (ḥammām) is a bathroom; حَمام (ḥamām) is pigeons." } },

    { id: "abc5", title: "Read your first signs, menus and prices", body: `
<p>Real Arabic in Jordan has no vowel marks, so this lesson shows each word <b>with</b> harakat and then as you will see it on the street. Signs are usually written in Fuṣḥā even though people speak Ammiyah, so a few signs differ from what people say.</p>
<h3>On the street</h3>
${X([
  ["مَطْعَم", "مطعم", "restaurant (maṭʿam)"],
  ["صَيْدَلِيِّة", "صيدلية", "pharmacy (ṣēdaliyye)"],
  ["مُسْتَشْفى", "مستشفى", "hospital (mustashfa)"],
  ["فُرُن", "مخبز", "bakery: people say furun, the sign often says makhbaz"],
  ["شارِع", "شارع", "street (shāriʿ)"],
  ["دُوّار", "دوار", "roundabout: Amman's main roads are named by their circles, like الدُّوّار السّابِع (the 7th Circle)"],
  ["جامِع", "مسجد", "mosque: people say jāmiʿ, signs often say masjid"],
  ["بَنْك", "بنك", "bank"],
  ["مَدْخَل / مَخْرَج", "مدخل / مخرج", "entrance / exit"],
  ["مَفْتوح / مْسَكَّر", "مفتوح / مغلق", "open / closed: the sign says mughlaq, people say msakkar"],
  ["اِدْفَع / اِسْحَب", "ادفع / اسحب", "push / pull (on doors)"],
  ["مَمْنوع التَّدْخين", "ممنوع التدخين", "no smoking"]
], ["Say it", "As written on the sign", "Meaning"])}
<h3>On the menu</h3>
${X([
  ["فَلافِل", "فلافل", "falafel"],
  ["حُمُّص", "حمص", "hummus (ḥummuṣ)"],
  ["شاوِرْما", "شاورما", "shawarma"],
  ["مَنْسَف", "منسف", "mansaf, lamb with jameed yoghurt sauce on rice: the national dish"],
  ["مَقْلوبِة", "مقلوبة", "maglūbe (maʔlūbe in Amman), the \"upside-down\" rice pot"],
  ["كْنافِة", "كنافة", "knāfe, the hot cheese dessert"],
  ["عَصير", "عصير", "juice"],
  ["قَهْوِة / شاي", "قهوة / شاي", "coffee / tea"]
], ["Say it", "As written", "Meaning"])}
<h3>Numbers on prices and plates</h3>
<p>Jordan uses two sets of digits. Prices, phone numbers and number plates often show both:</p>
<div class="tw"><table class="ex"><tbody><tr>${["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"].map(function (d, i) { return '<td style="text-align:center"><span class="ar ltr-big">' + d + '</span><br><small>' + i + '</small></td>'; }).join("")}</tr></tbody></table></div>
<p>Arabic digits are read <b>left to right</b>, like English ones, even inside right-to-left text: ${A("٢٥")} is 25 and ${A("١٫٥ دينار")} is 1.5 dinars.</p>
${USE(`Next time you see Arabic on a shop sign, a can or a video, sound out one word letter by letter. You will be surprised how often you can now read it.`)}
${TIP(`You are ready for the Jordanian course. From here on, every lesson writes Ammiyah with harakat and gives the Fuṣḥā next to it, so your reading keeps improving as you learn to speak.`)}`,
      task: { q: "A shop door says مغلق. What does it mean, and what would a Jordanian say?", o: ["Open, maftūḥ", "Closed, msakkar", "Push, idfaʿ", "Exit, makhraj"], c: 1, a: "مُغْلَق (mughlaq) is the written Fuṣḥā word for closed; in speech people say مْسَكَّر (msakkar)." } }
  ]
};

BANK.abc = [
  { q: "Arabic is written:", o: ["Left to right", "Right to left", "Top to bottom", "Either way"], a: 1, e: "Right to left; numbers are still read left to right." },
  { q: "How many letters does the Arabic alphabet have?", o: ["22", "26", "28", "32"], a: 2, e: "28 letters, plus the hamza ء and the ending ة." },
  { q: "Which letters differ only by their dots?", o: ["ب ت ث", "ا ل ك", "ع م و", "ر س ف"], a: 0, e: "ب ت ث share one body: one dot below, two above, three above." },
  { q: "Which letter is a squeeze in the throat with no English equivalent?", o: ["ع", "ه", "ء", "ا"], a: 0, e: "ʿayn, as in عَيْن (ʿēn, eye)." },
  { q: "ص is:", o: ["A heavy s", "A heavy t", "sh", "z"], a: 0, e: "ص (ṣād) is the emphatic s, as in صَباح (ṣabāḥ, morning)." },
  { q: "The mark ْ (sukūn) means:", o: ["Long a", "Double the letter", "No vowel after the letter", "An -an ending"], a: 2, e: "كَلْب = kalb: no vowel after l." },
  { q: "The mark ّ (shadda) means:", o: ["Double the letter", "No vowel", "Short u", "Silent letter"], a: 0, e: "حَمّام ḥammām (bathroom) vs حَمام ḥamām (pigeons)." },
  { q: "How is السّوق (the market) said?", o: ["al-sūq", "is-sūg", "il-sūg", "as-suk"], a: 1, e: "س is a sun letter, so the l of il- is not said and the s doubles: is-sūg." },
  { q: "In everyday Jordanian, ث in ثَلْج (snow) is usually said:", o: ["th", "t", "f", "s, always"], a: 1, e: "talij: ث → t in most everyday words." },
  { q: "Which digit is ٧?", o: ["6", "7", "8", "2"], a: 1, e: "٠١٢٣٤٥٦٧٨٩ are 0 to 9." },
  { q: "A sign says مدخل. It means:", o: ["Exit", "Entrance", "Hospital", "Closed"], a: 1, e: "مَدْخَل (madkhal) is the entrance; مَخْرَج (makhraj) is the exit." },
  { q: "The ending ة in سَيّارَة (car) is said:", o: ["-at", "-e", "-a", "it is silent and the word ends in r"], a: 2, e: "After r and the throat and heavy letters it is -a: sayyāra. After most other letters it is -e: madrase." }
];

/* learners who already read Arabic skip this course; anyone with progress from before it existed is treated as a reader */
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-reads]"); if (!b) return;
  S.reads = 1; save(); try { FX.play("ok"); } catch (x) { }
  location.hash = "#l-snd1";
});
