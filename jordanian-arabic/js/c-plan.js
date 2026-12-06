/* PLANS, LEVELS, BADGES, RESOURCES, RESEARCH */
"use strict";
var LEVELS = [
 { n: 1, name: "Reboot", ar: "إِعادِة تَشْغيل", when: "Month 1 (the 30-day sprint)", cefr: "A2", color: "#ff3d8b",
   can: ["Pronounce the 5 big sound shifts (g for qāf, ʔ for qāf in the city, t/d for th/dh, ē/ō vowels, final -e)", "Conjugate any common verb in the b-present, past, future (رَح) and imperative", "Greet, introduce yourself, ask prices and directions, order food", "Count, tell the time and handle dinars and qirsh", "Know 300 high-frequency dialect words and 60 survival phrases"] },
 { n: 2, name: "Street talk", ar: "حَكي الشّارِع", when: "Months 2–3", cefr: "A2+ / B1", color: "#ffb000",
   can: ["Use dual, plurals and the construct (إِضافَة) naturally", "Use prepositions with suffixes, including قُلْتِلّو and صارْلي", "Join ideas with إِنّو, إِلّي, لَمّا, عَشان, بَس", "Read the short stories at level 1–2 without translation"] },
 { n: 3, name: "Real life", ar: "الحَياة الحَقيقِيِّة", when: "Months 4–6", cefr: "B1+", color: "#1fd1c1",
   can: ["Use verb forms II–X to build new words", "Narrate the past with كان + b-form and participles", "Make hypotheticals with لَوْ and إِذا", "Handle doctors, banks, landlords and job interviews"] },
 { n: 4, name: "Insider", ar: "اِبِن البَلَد", when: "Months 7–9", cefr: "B2", color: "#7b5cff",
   can: ["Use discourse fillers (يَعْني، طَيِّب، بِالآخِر، أَصْلاً) like a native", "Respond correctly at weddings, funerals, جاهات and visits", "Recognise Bedouin, rural (fallāḥi) and urban Amman variants", "Understand and use 50+ idioms and proverbs, and read Arabizi"] },
 { n: 5, name: "Native-like", ar: "كَأَنَّك مِن هون", when: "Months 10–12", cefr: "B2+ / C1", color: "#e0312b",
   can: ["Follow talk shows, podcasts and films with Arabic subtitles or none", "Speak in semi-formal 'white' Jordanian at work", "Tell a 3-minute story with fillers, tone and humour", "Write messages, posts and short essays in natural dialect"] }
];

var RANKS = ["مُبْتَدِئ", "ضيف", "شاطِر", "فَهْمان", "حَكَواتي", "نَشْمي", "اِبِن البَلَد", "أُسْتاذ", "أَصْلي"];
var RANKS_EN = ["Beginner", "Guest", "Clever one", "Gets it", "Storyteller", "Nashmi", "Local", "Master", "The real deal"];
var RANK_XP = 300;

/* 30-day plan: l = lesson ids, q = course quiz id, st = story id, ex = exam level, focus = theme */
var PLAN30 = [
 { d: 1, t: "The sound of Amman", l: ["snd1"], listen: "El Bulbul podcast: listen to 5 minutes only for the sounds (g / ʔ / ē / ō).", speak: "Shadow the greetings 10 times out loud.", write: "Write your name and 3 greetings in Arabic letters." },
 { d: 2, t: "Reading with harakat", l: ["snd2"], listen: "Story 1 with audio, line by line.", speak: "Read story 1 aloud twice.", write: "Copy 5 words with their transliteration." },
 { d: 3, t: "Greetings that need a reply", l: ["snd3"], listen: "Phrasebook: Greetings, listen to each.", speak: "Answer-by-mouth: 3 greeting prompts.", write: "Write 5 call-and-response pairs." },
 { d: 4, t: "Pronouns and 'no to be'", l: ["prn1"], listen: "Listening lab: 10 items.", speak: "Introduce yourself in 4 sentences.", write: "Describe 3 people with هُوِّ / هِيِّ / هُمِّ." },
 { d: 5, t: "Suffixes and prepositions", l: ["prn2"], listen: "Story 2 (service taxi).", speak: "Shadow story 2.", write: "Write 6 phrases with مَعي، إِلَك، عِنْدو." },
 { d: 6, t: "This, that, have, there is", l: ["prn3"], listen: "Phrasebook: Shopping.", speak: "Point at 10 objects and say هاد / هادي.", write: "List what you have: عِنْدي ..." },
 { d: 7, t: "Question words + Week 1 quiz", l: ["prn4"], q: "prn", listen: "Media: one Autostrad song, read the lyrics.", speak: "Ask 10 questions out loud.", write: "Write 5 questions you'd ask a taxi driver.", challenge: "Pass the Pronouns quiz with 80%." },
 { d: 8, t: "The bare present (no prefix)", l: ["pres1"], listen: "Listening lab: type what you hear.", speak: "Conjugate كتب aloud for all 8 persons.", write: "Write the full table for شِرِب." },
 { d: 9, t: "The بـ prefix formula", l: ["pres2"], listen: "Story 1 again: spot every بـ verb.", speak: "Say 10 habits with بـ.", write: "Write your daily routine (8 lines)." },
 { d: 10, t: "When بـ drops", l: ["pres3"], listen: "Phrasebook: Daily life.", speak: "Say 8 sentences with بِدّي / لازِم / بَقْدَر.", write: "Write what you want to do this week." },
 { d: 11, t: "Weak and irregular verbs", l: ["pres4"], listen: "El Bulbul, 5 minutes.", speak: "Conjugate قال، راح، إِجا aloud.", write: "Write 6 sentences with hollow verbs." },
 { d: 12, t: "Present tense review", q: "pres", listen: "Listening lab: 15 items.", speak: "Answer-by-mouth: 5 prompts.", write: "Paragraph: a normal day.", challenge: "Pass the Present quiz." },
 { d: 13, t: "Past tense endings", l: ["past1"], st: "s4", listen: "Story 4 (snow day).", speak: "Tell what you did yesterday in 5 sentences.", write: "Write yesterday in 8 sentences." },
 { d: 14, t: "Irregular past + half-way check", l: ["past2"], listen: "Media: a scene from Jinn or AlRawabi with Arabic subtitles (10 min).", speak: "Record yourself (any app) telling last weekend.", write: "Write what surprised you in the scene.", challenge: "Half-way: do the Daily 10 for 14 days straight." },
 { d: 15, t: "Negation and 'not yet'", l: ["past3"], q: "past", listen: "Story 3 (mansaf).", speak: "Say 8 negative sentences (ما ... ـش, مِش, لِسّا).", write: "Write 5 things you have never done.", challenge: "Pass the Past quiz." },
 { d: 16, t: "Future with رَح and بِدّي", l: ["fut1"], listen: "Phrasebook: Phone.", speak: "Your plans for next week, 6 sentences.", write: "Write your weekend plan." },
 { d: 17, t: "Progressive: قاعِد / عَم", l: ["fut2"], listen: "Listening lab: 15 items.", speak: "Describe what people around you are doing.", write: "Message a friend: what are you doing now?" },
 { d: 18, t: "Imperatives and softeners", l: ["fut3"], listen: "Scene: café on Rainbow Street.", speak: "Give 10 commands politely.", write: "Write directions from your home to a shop." },
 { d: 19, t: "Modals: لازِم، مُمْكِن، بَقْدَر", l: ["fut4"], q: "fut", listen: "El Bulbul, 10 minutes.", speak: "Live talk: role-play the taxi driver.", write: "Write 6 rules for guests at your house.", challenge: "Pass the Future quiz." },
 { d: 20, t: "Numbers and counting", l: ["num1"], listen: "Listening lab: numbers.", speak: "Count objects around you out loud.", write: "Write prices of 10 things in dinars." },
 { d: 21, t: "Time, money, days", l: ["num2"], q: "num", st: "s5", listen: "Story 5 (bargaining).", speak: "Bargain with Nashmi (Live talk: shopkeeper).", write: "Write your weekly schedule.", challenge: "Pass the Numbers quiz." },
 { d: 22, t: "Sound review", q: "snd", listen: "Media: 1 episode of a Roya TV talk show (15 min).", speak: "Shadow 2 minutes of it.", write: "Write 10 words you caught.", challenge: "Pass the Sounds quiz." },
 { d: 23, t: "Story day", st: "s6", listen: "Story 6 (WhatsApp chat).", speak: "Read it aloud as both people.", write: "Write a 10-message chat with a friend." },
 { d: 24, t: "Phrasebook marathon", listen: "Phrasebook: Food + Help.", speak: "Say 20 phrases from memory.", write: "Write a mini dialogue at a restaurant." },
 { d: 25, t: "Real-life scene day", listen: "Scenes: landlord + doctor.", speak: "Live talk: call the landlord.", write: "Write the problem you'd report." },
 { d: 26, t: "Listening test", listen: "Listening lab: 20 items, aim 80%.", speak: "Answer-by-mouth: 6 prompts.", write: "Dictation: type 10 sentences you hear.", challenge: "Score 80% in the listening lab." },
 { d: 27, t: "Speaking day", listen: "El Bulbul, 10 minutes.", speak: "Speaking lab: answer 10 prompts by mouth.", write: "Write your answers down after speaking." },
 { d: 28, t: "Writing day", listen: "Story 2 again, no English.", speak: "Retell story 2 in your words.", write: "Writing lab: 'My life in Jordan' (150 words), get AI feedback." },
 { d: 29, t: "Full review", listen: "Flashcards: clear every due card.", speak: "Talk 5 minutes with Nashmi (Live talk).", write: "Fix every mistake Nashmi flagged." },
 { d: 30, t: "Level 1 exam", ex: 1, listen: "Watch a 20-min scene with Arabic subtitles and note what you understood.", speak: "Record a 2-minute self-introduction and compare with day 3.", write: "Fill in the 30-day self-assessment.", challenge: "Pass the Level 1 exam with 80% to unlock 'Reboot complete'." }
];

var OUTCOMES30 = [
 "Speak about yourself, your day, past weekend and plans for ~2 minutes without switching to Fuṣḥā",
 "Hear the difference between g/ʔ qāf and ē/ō vowels and imitate them",
 "Conjugate any common verb in 4 tenses with the correct بـ / بْتِـ / بْنِـ prefix",
 "Recognise ~300 dialect words and use ~150 actively (Daily 10 × 30 days)",
 "Handle taxi, café, shop, phone and doctor situations with set phrases",
 "Follow graded stories at levels 1–2 and catch the gist of a slow podcast"
];

/* 12-month plan */
var PLAN12 = [
 { m: 1, lv: 1, t: "Reboot sprint", goal: "Finish all Level 1 courses and the 30-day plan.", media: "El Bulbul (slow parts), Autostrad songs, graded stories 1–6.", output: "Daily answer-by-mouth; weekly Live talk.", ms: "Level 1 exam ≥ 80%", w: ["Sounds and greetings", "Pronouns and questions", "Present tense with بـ", "Past, future and numbers"] },
 { m: 2, lv: 2, t: "Nouns and links", goal: "Nouns, dual, plurals, prepositions.", media: "Beginners Hikayat Simsim, Playaling Jordanian clips.", output: "Write a 10-line WhatsApp chat each week.", ms: "Nouns + Prepositions quizzes", w: ["Nouns and dual", "Plurals and construct", "Prepositions + suffixes", "-l- suffix and صارْلي"] },
 { m: 3, lv: 2, t: "Connecting ideas", goal: "Relative clauses and connectors; read stories 3–6 without English.", media: "AlRawabi School for Girls (Arabic subtitles), JadaL songs.", output: "Retell each episode in 1 minute.", ms: "Level 2 exam", w: ["إِلّي and إِنّو", "لَمّا، عَشان، بَس", "Story week", "Review + exam"] },
 { m: 4, lv: 3, t: "Word-building", goal: "Verb forms II–X; build 100 new words from roots.", media: "Jinn (Netflix), Shababeek podcast.", output: "Live talk twice a week.", ms: "Forms quiz", w: ["Forms II and III", "Forms V and VI", "Forms VII, VIII, X", "Root families"] },
 { m: 5, lv: 3, t: "Telling the past", goal: "كان + b-form, participles, narrative.", media: "Captain Abu Raed; Deewan podcast.", output: "Tell one story a week (3 min).", ms: "Story 7 read aloud fluently", w: ["كان + b-form", "Participles", "Narrative linking", "Story week"] },
 { m: 6, lv: 3, t: "Hypotheticals and services", goal: "لَوْ / إِذا; bank, doctor, landlord scenes.", media: "Inshallah a Boy (2023); Sowt podcasts.", output: "Writing lab: 1 essay a week.", ms: "Level 3 exam (half-year)", w: ["إِذا and لَوْ", "Services scenes", "Job interview", "Review + exam"] },
 { m: 7, lv: 4, t: "Sound native", goal: "Discourse fillers, softeners, intonation.", media: "Roya talk shows (Laylat Khamis), El Morabba3.", output: "Shadow 5 min daily.", ms: "Discourse quiz", w: ["Fillers", "Reacting and agreeing", "Softening and politeness", "Shadowing week"] },
 { m: 8, lv: 4, t: "Social codes", goal: "Weddings, funerals, جاهة, visits, coffee etiquette.", media: "Theeb (Bedouin speech), Omar Al-Abdallat.", output: "Role-play 4 social events with Nashmi.", ms: "Social quiz", w: ["Visits and coffee", "Weddings", "Condolences", "Jaha and honour"] },
 { m: 9, lv: 4, t: "Regional ear", goal: "Bedouin, fallāḥi, Ammani; idioms and Arabizi.", media: "Farha, 200 Meters; Jordanian TikTok/Instagram creators.", output: "Write 20 social media comments in Arabizi.", ms: "Level 4 exam", w: ["Four varieties", "Arabizi", "Idioms", "Proverbs + exam"] },
 { m: 10, lv: 5, t: "Media immersion", goal: "Three-pass method on long content.", media: "Full films without English subtitles; El Bulbul full episodes.", output: "Summarise each episode by voice.", ms: "Watch 1 film with Arabic subs only", w: ["Three-pass method", "Podcasts", "Films", "Songs"] },
 { m: 11, lv: 5, t: "Professional Jordanian", goal: "White dialect for work, meetings, presentations.", media: "Jordanian business podcasts, Roya news talk.", output: "Give a 5-min presentation to Nashmi.", ms: "Pro quiz", w: ["Meetings", "Email vs. speech", "Presenting", "Negotiation"] },
 { m: 12, lv: 5, t: "Capstone", goal: "Tell stories, debate, write; final exam.", media: "Your choice: 4 films, 10 podcast episodes.", output: "Capstone: 3-minute story + 300-word essay.", ms: "Level 5 exam → 'أَصْلي' badge", w: ["Storytelling", "Opinion and debate", "Capstone prep", "Final exam"] }
];

/* Badges: test is a function of the stats object built in app.js */
var BADGES = [
 { id: "first", t: "First step", ar: "أَوَّل خَطْوِة", d: "Complete your first lesson.", f: function (s) { return s.lessons >= 1; } },
 { id: "ten", t: "Daily Ten", ar: "العَشَرَة", d: "Finish a Daily 10 set.", f: function (s) { return s.dailyDone >= 1; } },
 { id: "streak3", t: "On a roll", ar: "ماشي الحال", d: "3-day streak.", f: function (s) { return s.streak >= 3; } },
 { id: "streak7", t: "One week", ar: "جُمْعَة كامْلِة", d: "7-day streak.", f: function (s) { return s.streak >= 7; } },
 { id: "streak30", t: "Thirty days", ar: "شَهِر كامِل", d: "30-day streak.", f: function (s) { return s.streak >= 30; } },
 { id: "w50", t: "50 words", ar: "خَمْسين كِلْمِة", d: "Learn 50 words or phrases.", f: function (s) { return s.words >= 50; } },
 { id: "w300", t: "300 words", ar: "تَلات مِيِّة", d: "Learn 300 words or phrases.", f: function (s) { return s.words >= 300; } },
 { id: "quiz1", t: "Quiz champ", ar: "بَطَل", d: "Pass a course quiz.", f: function (s) { return s.quizzes >= 1; } },
 { id: "perfect", t: "Perfect!", ar: "مِيِّة بِالمِيِّة", d: "Score 100% on a quiz.", f: function (s) { return s.perfect >= 1; } },
 { id: "story3", t: "Bookworm", ar: "قارِئ", d: "Read 3 stories.", f: function (s) { return s.stories >= 3; } },
 { id: "storyall", t: "Storyteller", ar: "حَكَواتي", d: "Read every story.", f: function (s) { return s.stories >= STORIES.length; } },
 { id: "ear", t: "Sharp ear", ar: "أُذُن حادّة", d: "Get 50 listening items right.", f: function (s) { return s.listen >= 50; } },
 { id: "mouth", t: "Big mouth", ar: "حَكّاي", d: "Answer 20 speaking prompts.", f: function (s) { return s.speak >= 20; } },
 { id: "talk", t: "Chatterbox", ar: "رَغّاي", d: "Send 30 messages in Live talk.", f: function (s) { return s.ai >= 30; } },
 { id: "pen", t: "Writer", ar: "كاتِب", d: "Submit 5 writing tasks.", f: function (s) { return s.writes >= 5; } },
 { id: "lv1", t: "Reboot complete", ar: "رِجِعْنا", d: "Pass the Level 1 exam.", f: function (s) { return s.exams >= 1; } },
 { id: "lv3", t: "Half way", ar: "نُصّ الطَّريق", d: "Pass the Level 3 exam.", f: function (s) { return s.exams >= 3; } },
 { id: "lv5", t: "Native-like", ar: "أَصْلي", d: "Pass the Level 5 exam.", f: function (s) { return s.exams >= 5; } },
 { id: "review", t: "Memory master", ar: "ذاكْرَة حَديد", d: "Do 200 flashcard reviews.", f: function (s) { return s.reviews >= 200; } },
 { id: "plan30", t: "30-day hero", ar: "بَطَل الشَّهِر", d: "Tick off all 30 days of the plan.", f: function (s) { return s.plan >= 30; } }
];

/* Writing prompts per level */
var WRITE_PROMPTS = [
 [1, "Introduce yourself: name, where you're from, where you lived in Jordan, what you do (6–8 sentences)."],
 [1, "Your daily routine from morning to night, using بـ verbs."],
 [1, "What you did last Friday, in the past tense."],
 [2, "A WhatsApp chat (10 messages) arranging to meet a friend downtown."],
 [2, "Describe your old neighbourhood in Amman: places, people, sounds."],
 [2, "A message to your landlord about a problem in the flat."],
 [3, "A story: the day something went wrong in a taxi. Use كان + b-form."],
 [3, "If you lived in Jordan again, what would you do? Use لَوْ."],
 [3, "Advice to a friend moving to Amman (8 tips with لازِم / مُمْكِن / ما تِنْساش)."],
 [4, "Describe a Jordanian wedding or iftar you attended, with the right phrases."],
 [4, "Write 10 social media comments reacting to news, in Arabizi and in Arabic letters."],
 [4, "Use 5 idioms in a short story."],
 [5, "Opinion essay: wasta, traffic, or the cost of living in Amman (250 words)."],
 [5, "A 3-minute storytelling script about your best memory in Jordan."],
 [5, "A semi-formal email-style voice message to a manager asking for leave."]
];

/* Live talk role-plays for the AI partner */
var ROLES = [
 { id: "free", t: "Free chat with Nashmi", lv: 1, who: "Nashmi, a friendly young man from Amman", sit: "Casual chat about anything." },
 { id: "taxi", t: "Taxi driver", lv: 1, who: "Abu Ali, a chatty taxi driver in Amman", sit: "You get in at 7th Circle and need to go to downtown (al-Balad). He asks where you're from and chats about prices and traffic." },
 { id: "shop", t: "Downtown shopkeeper", lv: 1, who: "Abu Fadi, a shopkeeper in the Balad souq", sit: "You want to buy a shmagh and some za'atar and bargain the price." },
 { id: "cafe", t: "Café waiter", lv: 1, who: "Rami, a waiter on Rainbow Street", sit: "You order drinks and dessert and pay." },
 { id: "aunt", t: "Neighbour auntie", lv: 2, who: "Umm Yousef, a warm, curious neighbour in her 50s", sit: "She invites you for coffee and asks about your family, work and marriage plans." },
 { id: "uni", t: "University friend", lv: 2, who: "Lina, a student at the University of Jordan", sit: "Planning a weekend trip to the Dead Sea with friends." },
 { id: "landlord", t: "Landlord", lv: 3, who: "Abu Khaled, the landlord", sit: "You call about a leak and negotiate when the plumber will come and the rent." },
 { id: "doctor", t: "Doctor", lv: 3, who: "Dr. Huda at a clinic in Shmeisani", sit: "You describe symptoms and ask about medicine." },
 { id: "boss", t: "Colleague at work", lv: 4, who: "Mohammad, a colleague at a bank in Amman", sit: "A meeting about a project deadline; use semi-formal white dialect." },
 { id: "jaha", t: "Jaha elder", lv: 5, who: "Sheikh Abu Salem, a respected elder leading a جاهة", sit: "A formal engagement request. Use proper courtesy phrases and listen to idioms." }
];

/* Media library. type: podcast, video, film, series, music, book, dict, course, social. m = month to start */
var RESOURCES = [
 { n: "El Bulbul (Jordanian podcast)", type: "podcast", lv: "B1–C1", m: 1, url: "https://podcasts.apple.com/us/podcast/el-bulbul/id1534830109", how: "Natural Jordanian conversation. Month 1: 5 minutes a day for sounds only. Later: three-pass method (gist → detail with transcript → shadow)." },
 { n: "theLevanTongue: why El Bulbul works", type: "book", lv: "all", m: 1, url: "https://thelevantongue.com/musings/el-bulbul-jordanian-arabic-listening-resource-intermediate-advanced-language-learners/", how: "Guide on using the podcast as a learner." },
 { n: "Beginners Hikayat Simsim", type: "book", lv: "A2", m: 2, url: "https://thelevantongue.com/levantine-arabic/beginners-hikayat-simsim", how: "Graded Levantine stories with audio. Read and listen 3 times." },
 { n: "Playaling: Jordanian Arabic", type: "video", lv: "A2–B2", m: 2, url: "https://playaling.com/", how: "Real video clips with interactive transcripts. Pick Jordanian videos; repeat each line." },
 { n: "Shababeek: Tips for Learning Levantine (Amman)", type: "podcast", lv: "A2–B1", m: 4, url: "https://podcasts.apple.com/us/podcast/id1655558786", how: "Teachers in Amman discuss learning. Good for listening at slower speed." },
 { n: "Deewan Arabic Podcast", type: "podcast", lv: "B1–B2", m: 5, url: "https://podcasts.apple.com/podcast/id1557577078", how: "Interviews recorded in Amman; real speech at natural speed." },
 { n: "Learn Levantine Arabic with Alaa", type: "podcast", lv: "A2–B1", m: 2, url: "https://podcasts.apple.com/us/podcast/learn-levantine-arabic-with-alaa/id1592766997", how: "Short episodes on everyday topics." },
 { n: "Sowt (Amman podcast network)", type: "podcast", lv: "B2–C1", m: 6, url: "https://sowt.com/", how: "Arabic podcasts produced in Amman on society and culture. Mix of dialects." },
 { n: "Jinn (Netflix, set in Amman)", type: "series", lv: "B1+", m: 4, url: "https://www.netflix.com/search?q=Jinn", how: "Teen slang from Amman. Watch with Arabic subtitles; pause and repeat lines." },
 { n: "AlRawabi School for Girls (Netflix)", type: "series", lv: "B1+", m: 3, url: "https://www.netflix.com/search?q=AlRawabi", how: "Clear modern Amman speech; very good for female forms (إِنْتِ، بْتِحْكي)." },
 { n: "Captain Abu Raed (2007)", type: "film", lv: "B1", m: 5, url: "https://en.wikipedia.org/wiki/Captain_Abu_Raed", how: "First Jordanian feature film of the modern era; storytelling, Amman life." },
 { n: "Theeb (2014)", type: "film", lv: "B2", m: 8, url: "https://en.wikipedia.org/wiki/Theeb", how: "Oscar-nominated; Bedouin speech. Listen for the g qāf and old vocabulary." },
 { n: "Inshallah a Boy (2023)", type: "film", lv: "B2", m: 6, url: "https://en.wikipedia.org/wiki/Inshallah_a_Boy", how: "Modern Amman family drama; everyday adult speech and social phrases." },
 { n: "Jordanian Oscar submissions list", type: "film", lv: "all", m: 9, url: "https://en.wikipedia.org/wiki/List_of_Jordanian_submissions_for_the_Academy_Award_for_Best_International_Feature_Film", how: "More films to choose from (e.g. Farha, 200 Meters)." },
 { n: "Roya TV on YouTube", type: "video", lv: "B1–C1", m: 7, url: "https://www.youtube.com/results?search_query=%D8%B1%D8%A4%D9%8A%D8%A7+%D9%84%D9%8A%D9%84%D8%A9+%D8%AE%D9%85%D9%8A%D8%B3", how: "Talk shows and comedy in Jordanian dialect. Shadow 1–2 minutes a day." },
 { n: "Autostrad (band)", type: "music", lv: "A2+", m: 1, url: "https://www.youtube.com/results?search_query=Autostrad+%D8%A3%D9%88%D8%AA%D9%88%D8%B3%D8%AA%D8%B1%D8%A7%D8%AF", how: "Lyrics in everyday Jordanian. Find lyrics, read with harakat, sing along." },
 { n: "El Morabba3 (band)", type: "music", lv: "B1", m: 7, url: "https://www.youtube.com/results?search_query=El+Morabba3+%D8%A7%D9%84%D9%85%D8%B1%D8%A8%D8%B9", how: "Amman indie rock; poetic dialect. Good for advanced listening." },
 { n: "JadaL (band)", type: "music", lv: "B1", m: 3, url: "https://www.youtube.com/results?search_query=JadaL+%D8%AC%D8%AF%D9%84", how: "Amman rock band with dialect lyrics." },
 { n: "Omar Al-Abdallat", type: "music", lv: "B2", m: 8, url: "https://www.youtube.com/results?search_query=%D8%B9%D9%85%D8%B1+%D8%A7%D9%84%D8%B9%D8%A8%D8%AF%D9%84%D8%A7%D8%AA", how: "Patriotic and Bedouin-style songs; hear the g qāf and نَشامى vocabulary." },
 { n: "Living Arabic / Lughatuna dictionary", type: "dict", lv: "all", m: 1, url: "https://www.livingarabic.com", how: "Levantine dictionary with Jordanian/Palestinian entries. Look up every word you meet." },
 { n: "Living Dictionaries: Levantine", type: "dict", lv: "all", m: 1, url: "https://livingdictionaries.app/levantine", how: "Community dictionary with audio." },
 { n: "Herin & Al-Wer, A Grammar of Jordanian Arabic (2025, free)", type: "book", lv: "B1+", m: 2, url: "https://www.openbookpublishers.com/books/10.11647/obp.0410", how: "The reference grammar of the dialect, open access. Use it to check rules from this course." },
 { n: "A Learner's Grammar of Levantine Arabic (Georgetown)", type: "book", lv: "A2–B2", m: 2, url: "https://press.georgetown.edu/Book/A-Learners-Grammar-of-Levantine-Arabic", how: "Clear learner's explanations with exercises." },
 { n: "Alzoubi, Idioms in Levantine Arabic: Jordanian Dialect", type: "book", lv: "B2+", m: 8, url: "https://www.routledge.com/products/9780367420383", how: "Hundreds of Jordanian idioms with usage." },
 { n: "Lingualism: Levantine Arabic Verbs", type: "book", lv: "A2+", m: 3, url: "https://lingualism.com/products/levantine-arabic-verbs", how: "Full conjugation tables; south Levantine (close to Jordanian)." },
 { n: "Talk in Arabic: shows to learn Jordanian", type: "course", lv: "all", m: 3, url: "https://talkinarabic.com/shows-to-learn-jordanian-arabic/", how: "Curated list of Jordanian shows." },
 { n: "Talk in Arabic: Levantine YouTube channels", type: "course", lv: "all", m: 4, url: "https://www.talkinarabic.com/levantine-arabic-youtube-channels/", how: "Teacher channels with transcripts." },
 { n: "Qasid Institute: Ammiya courses (Amman/online)", type: "course", lv: "all", m: 6, url: "https://www.qasidonline.com/levantine-dialect-ammiya", how: "If you want a live tutor: book a few sessions to check your speaking." },
 { n: "Jordanian creators on TikTok / Instagram", type: "social", lv: "B1+", m: 9, url: "https://www.tiktok.com/search?q=%D9%84%D9%87%D8%AC%D8%A9%20%D8%A3%D8%B1%D8%AF%D9%86%D9%8A%D8%A9", how: "Short sketches and vlogs. Read comments: they're written in real dialect and Arabizi." },
 { n: "Jordanian Arabic (Wikipedia)", type: "book", lv: "all", m: 1, url: "https://en.wikipedia.org/wiki/Jordanian_Arabic", how: "Overview of varieties, phonology and history." }
];
var RTYPES = { podcast: "Podcast", video: "Video", film: "Film", series: "Series", music: "Music", book: "Reading", dict: "Dictionary", course: "Course", social: "Social" };

/* Research and justification page */
var RESEARCH = `
<h2>Why this course looks the way it does</h2>
<p>The course serves two kinds of learner. Complete beginners start with <a href="#c-abc">Start here: the Arabic script</a>, which teaches the letters, the sounds and the vowel marks before any grammar. Many others are <b>"false beginners"</b>: the dialect is familiar but not controlled. Research on heritage and returning learners shows that such learners understand far more than they can produce, and that their gaps are in <b>morphology</b> (endings, prefixes) and <b>accuracy under pressure</b>. So the course starts with the grammar machine of the dialect (sounds, pronouns, the بـ present, past, future) and pushes output every day.</p>
<h3>1. Grammar first, but only the dialect's grammar</h3>
<p>The grammar here is checked against the open-access reference <a href="https://www.openbookpublishers.com/books/10.11647/obp.0410">Herin &amp; Al-Wer, <i>A Grammar of Jordanian Arabic</i> (Open Book Publishers, 2025)</a> and <a href="https://press.georgetown.edu/Book/A-Learners-Grammar-of-Levantine-Arabic"><i>A Learner's Grammar of Levantine Arabic</i></a>. Each rule is shown as a <b>formula</b> derived from Fuṣḥā (e.g. يَكْتُبُ → بِكْتِب), because you already know Fuṣḥā patterns: linking new forms to known ones is faster than learning them cold (schema theory; Ausubel's "meaningful learning").</p>
<h3>2. Comprehensible input</h3>
<p>Krashen's input hypothesis: we acquire language by understanding messages slightly above our level (i+1). The graded stories, scenes and the month-by-month media list move from slow, scripted audio to natural podcasts and films.</p>
<h3>3. Output and noticing</h3>
<p>Swain's output hypothesis: speaking and writing force you to notice gaps. That's why every day has a speaking task, answer-by-mouth prompts with dictation checking, and the Live talk partner who corrects you.</p>
<h3>4. Ten new items a day + spaced repetition</h3>
<p>Ten items a day ≈ 300 a month ≈ 3,600 a year. Paul Nation's work shows ~2,000–3,000 word families give ~90–95% coverage of everyday speech, the threshold for comfortable listening. New items enter a <b>Leitner box</b> schedule (1, 2, 4, 8, 16, 32 days), based on Ebbinghaus's forgetting curve and the spacing effect (Cepeda et al., 2006).</p>
<h3>5. Retrieval practice</h3>
<p>Testing yourself beats re-reading (Roediger &amp; Karpicke, 2006). Each lesson ends with a check question; each course has a quiz (80% to pass); each level has an exam.</p>
<h3>6. Shadowing</h3>
<p>Repeating audio a split second behind the speaker improves pronunciation and listening (Kadota; Hamada 2016). The speaking lab and the media method use it daily.</p>
<h3>7. Tasks from real life</h3>
<p>Task-based language teaching (Ellis; Long) uses real tasks: ordering, bargaining, calling a landlord. The scenes, phrasebook and role-plays are built from these situations.</p>
<h3>8. Can-do levels</h3>
<p>Levels follow CEFR-style can-do statements (A2 → C1), so you can check progress by what you can <i>do</i>, not by pages read.</p>
<h3>Why harakat and translit if natives don't use them?</h3>
<p>Dialect vowels differ from Fuṣḥā (بِكْتِب not يَكْتُبُ). Full vowels stop you from reading dialect words with Fuṣḥā vowels. Two limits: Arabic script has no letters for the dialect's <b>e</b> and <b>o</b> sounds (بَيْت = bēt, مَدْرَسِة = madrase), so translit is shown under every word; and you can switch the qāf to <b>g</b> (Bedouin/rural, very common for men) or <b>ʔ</b> (urban Amman) in settings.</p>
<h3>Honest limits</h3>
<ul><li>The lesson audio is made with neural text-to-speech voices prompted for an Amman accent, then trimmed and played at one steady learner pace. It is not a recording of human native speakers, so a word can occasionally sound slightly off; a few newer lines fall back to a voice on your device. Use it for rhythm and vowels, and use the podcasts, films, songs and real people for the full accent.</li>
<li>Pronunciation scoring uses speech recognition, which is tuned to standard Arabic and may mishear dialect. Treat the score as a hint.</li>
<li>Amman speech varies by family origin (Palestinian-urban, Jordanian-rural, Bedouin) and by gender. The course teaches the common Amman variety and shows the main alternatives.</li></ul>
<h3>What to expect after 30 days</h3>
<p>With ~60–90 minutes a day: confident present/past/future, ~300 new items seen, ~150 used actively, survival situations handled, and the ear starting to catch podcasts. After a year at the same pace: comfortable B2 conversation, C1 listening to everyday media.</p>
<h3>Sources</h3>
<ul>
<li><a href="https://library.oapen.org/handle/20.500.12657/107939">Herin &amp; Al-Wer (2025), A Grammar of Jordanian Arabic, OAPEN</a></li>
<li><a href="https://www.lancaster.ac.uk/jais/volume/docs/vol13/v13_06_herin_99-114.pdf">Al-Wer &amp; Herin, the lifecycle of Qaf in Jordan (JAIS 13)</a></li>
<li><a href="https://en.wikipedia.org/wiki/Jordanian_Arabic">Jordanian Arabic, Wikipedia</a></li>
<li>Krashen, S. (1985). The Input Hypothesis. Longman.</li>
<li>Swain, M. (1995). Three functions of output in second language learning.</li>
<li>Nation, I.S.P. (2006). How large a vocabulary is needed for reading and listening? Canadian Modern Language Review 63(1).</li>
<li>Roediger, H. &amp; Karpicke, J. (2006). Test-enhanced learning. Psychological Science 17(3).</li>
<li>Cepeda, N. et al. (2006). Distributed practice in verbal recall tasks. Psychological Bulletin 132(3).</li>
<li>Hamada, Y. (2016). Shadowing: Who benefits and how? Language Teaching Research 20(1).</li>
<li>Ellis, R. (2003). Task-based Language Learning and Teaching. OUP.</li>
<li>Council of Europe (2020). CEFR Companion Volume.</li>
</ul>`;
