/* Immersion sources (0.18.0). Shape as in Aklanon and Hanashimasho immersion/sources.js. ids are permanent: append only.
   Opened and read in December 2026: Radio Ambulante, MedlinePlus, 988, USCCB daily readings, the Vatican Bible.
   The other addresses come from search results and were not opened: re-open them on the next pass.
   No yt field (no in-app playback) and no cc values: captions were not confirmed. Levels are estimates.
   Outside js/data on purpose (nothing here is recorded). */
window.IMMERSION = {
 "checked": "2026-12",
 "lang": "es",
 "levels": [
  "A1",
  "A2",
  "B1",
  "B2",
  "Native"
 ],
 "ccLangs": [
  [
   "es",
   "Spanish"
  ],
  [
   "en",
   "English"
  ]
 ],
 "speaks": {
  "es": "Spanish",
  "es+en": "Spanish, explained in English"
 },
 "lookup": {
  "label": "SpanishDict",
  "url": "https://www.spanishdict.com/translate/"
 },
 "intro": "Outside sources for hearing and reading real Spanish. These are not part of the app, so check new words before you use them with a patient. Levels are a rough guide.",
 "summary": "Many videos and devices can caption Spanish, but which languages and translations you get depends on the video, the app and the device. Machine captions make mistakes, especially with names, drug terms and fast speech.",
 "groups": [
  {
   "id": "w-learn",
   "tab": "watch",
   "title": "Comprehensible-input video",
   "note": "Video made for learners. Pick what you can mostly follow without stopping."
  },
  {
   "id": "l-learner",
   "tab": "listen",
   "title": "Podcasts for learners",
   "note": "Spanish shaped for learners. Replay short stretches and say them aloud."
  },
  {
   "id": "l-native",
   "tab": "listen",
   "title": "Latin American and US Spanish journalism",
   "note": "Made for Spanish speakers, at full speed, with many accents. Start with a topic you already know."
  },
  {
   "id": "r-health",
   "tab": "read",
   "title": "Health and mental health in Spanish",
   "note": "Patient and public pages from US agencies and a national advocacy group. Good for plain clinical wording. Check the current page before you hand it to a patient."
  },
  {
   "id": "r-faith",
   "tab": "read",
   "title": "Faith reading (approved Catholic texts)",
   "note": "Optional. Scripture and Church sources in Spanish. A passage you already know in English makes the Spanish easier."
  },
  {
   "id": "l-faith",
   "tab": "listen",
   "title": "Faith listening",
   "note": "Optional. Short Church audio in Spanish."
  }
 ],
 "sources": [
  {
   "id": "im-001",
   "g": "w-learn",
   "kind": "site",
   "title": "Dreaming Spanish",
   "url": "https://dreaming.com/faq",
   "lv": [
    "A1",
    "B2"
   ],
   "speaks": "es",
   "en": "A comprehensible-input platform: videos in Spanish meant to be understood from context. This link opens its questions page, which explains the method.",
   "tip": "Start with the easiest videos. Watch without translating, and move up only when you follow most of it."
  },
  {
   "id": "im-002",
   "g": "l-learner",
   "kind": "podcast",
   "title": "Duolingo Spanish Podcast",
   "url": "https://podcasts.apple.com/gb/podcast/duolingo-spanish-podcast/id1317493077",
   "lv": [
    "A2",
    "B1"
   ],
   "speaks": "es+en",
   "en": "Duolingo's story podcast for English speakers learning Spanish.",
   "tip": "Listen once for the story, then replay one Spanish stretch and repeat it aloud."
  },
  {
   "id": "im-003",
   "g": "l-learner",
   "kind": "podcast",
   "title": "Easy Spanish: everyday conversations",
   "url": "https://podcasts.apple.com/us/podcast/id1557471374",
   "lv": [
    "B1",
    "B2"
   ],
   "speaks": "es",
   "en": "A podcast of everyday conversations for people learning Spanish.",
   "tip": "Note the fillers and short reactions. Patients use them, and textbooks often skip them."
  },
  {
   "id": "im-004",
   "g": "l-learner",
   "kind": "podcast",
   "title": "Español con Juan",
   "url": "https://podcasts.apple.com/us/podcast/id976549237",
   "lv": [
    "B1",
    "B2"
   ],
   "speaks": "es",
   "en": "A podcast from a Spanish teacher for learners. Expect the accent to differ from your US and Mexican baseline.",
   "tip": "Pick one episode and listen twice. Write down three phrases, not single words."
  },
  {
   "id": "im-005",
   "g": "l-native",
   "kind": "podcast",
   "title": "Radio Ambulante",
   "url": "https://radioambulante.org/",
   "lv": [
    "B2",
    "Native"
   ],
   "speaks": "es",
   "en": "Narrative stories about Latin America and Latino communities in the US. The site mentions transcripts and English translations for episodes.",
   "tip": "Listen to a few minutes first, then check the transcript. Use the English only for what you still miss."
  },
  {
   "id": "im-006",
   "g": "l-native",
   "kind": "podcast",
   "title": "El hilo",
   "url": "https://elhilo.audio/",
   "lv": [
    "B2",
    "Native"
   ],
   "speaks": "es",
   "en": "A news podcast from Radio Ambulante Studios that explains Latin American news.",
   "tip": "Choose one episode on a topic you know. Note how people describe fear, loss and stress."
  },
  {
   "id": "im-007",
   "g": "r-health",
   "kind": "site",
   "title": "MedlinePlus: Salud mental",
   "url": "https://medlineplus.gov/spanish/mentalhealth.html",
   "lv": [
    "A2",
    "Native"
   ],
   "speaks": "es",
   "en": "The National Library of Medicine's plain-language page on mental health and warning signs, with links to more.",
   "tip": "Read the warning signs aloud and turn each one into a question you could ask a patient.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-008",
   "g": "r-health",
   "kind": "site",
   "title": "NIMH en español",
   "url": "https://www.nimh.nih.gov/espanol",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "The National Institute of Mental Health's Spanish pages and publications.",
   "tip": "Read the page on a disorder you saw this week and list the words for its symptoms.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-009",
   "g": "r-health",
   "kind": "site",
   "title": "NIMH: Ayuda para la salud mental",
   "url": "https://www.nimh.nih.gov/health/find-help/ayuda-para-la-salud-mental",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "NIMH guidance on where to find mental health help.",
   "tip": "Practice explaining one next step to a patient in your own simple Spanish.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-010",
   "g": "r-health",
   "kind": "site",
   "title": "NIMH: Necesito ayuda para mi salud mental",
   "url": "https://www.nimh.nih.gov/health/publications/espanol/necesito-ayuda-para-mi-salud-mental",
   "lv": [
    "A2",
    "B2"
   ],
   "speaks": "es",
   "en": "A NIMH publication for someone who needs help with their mental health.",
   "tip": "Read one section and rehearse how you would say it at the end of an interview.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-011",
   "g": "r-health",
   "kind": "site",
   "title": "CDC: Recursos de salud mental",
   "url": "https://www.cdc.gov/mental-health/es/caring/recursos-de-salud-mental.html",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "A CDC page in Spanish that gathers mental health resources.",
   "tip": "Use it to learn how public health writing names services and kinds of help.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-012",
   "g": "r-health",
   "kind": "site",
   "title": "988 Línea de Prevención del Suicidio y Crisis",
   "url": "https://988lifeline.org/es/",
   "lv": [
    "A2",
    "Native"
   ],
   "speaks": "es",
   "en": "The Spanish page of the US 988 Lifeline: call or text 988, or use online chat.",
   "tip": "Practice saying how to reach 988 until you can do it without reading. In an emergency, follow your own crisis protocol.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-013",
   "g": "r-health",
   "kind": "site",
   "title": "NAMI: Línea de ayuda",
   "url": "https://nami.org/support-education/nami-helpline/linea-de-ayuda-de-nami/",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "Spanish information about the helpline of the National Alliance on Mental Illness. It is not the 988 crisis line.",
   "tip": "Learn to describe a helpline and a crisis line as two different things.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-014",
   "g": "r-health",
   "kind": "site",
   "title": "NAMI: La salud mental en la comunidad latina",
   "url": "https://www.nami.org/your-journey/identity-and-cultural-dimensions/hispanic-latinx/la-salud-mental-en-la-comunidad-latina/",
   "lv": [
    "B2",
    "Native"
   ],
   "speaks": "es",
   "en": "NAMI's page on mental health in Latino communities.",
   "tip": "Read for barriers and beliefs you might ask about, and do not assume any of them for a given patient.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-015",
   "g": "r-health",
   "kind": "site",
   "title": "SAMHSA: Encuentra apoyo",
   "url": "https://www.samhsa.gov/encuentra-apoyo",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "A US agency page in Spanish about finding support for mental health and substance use.",
   "tip": "Collect the words for treatment, support and referral.",
   "clin": true,
   "cost": "free"
  },
  {
   "id": "im-016",
   "g": "r-faith",
   "kind": "site",
   "title": "El Libro del Pueblo de Dios (Vatican website)",
   "url": "https://vatican.va/archive/ESL0506/_INDEX.HTM",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "The complete Catholic Bible in Spanish, in the Argentine bishops' translation, on the Vatican website.",
   "tip": "Use this one to read the approved wording. Open the same chapter in the app's own reader for the English beside it.",
   "cost": "free"
  },
  {
   "id": "im-017",
   "g": "r-faith",
   "kind": "site",
   "title": "USCCB: Lecturas diarias",
   "url": "https://bible.usccb.org/es",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "The daily Mass readings in Spanish from the US Conference of Catholic Bishops, with links to podcasts and videos.",
   "tip": "Read the day's Gospel, then look for the audio and follow along.",
   "cost": "free"
  },
  {
   "id": "im-018",
   "g": "r-faith",
   "kind": "site",
   "title": "USCCB: La Biblia",
   "url": "https://bible.usccb.org/es/bible/",
   "lv": [
    "B1",
    "Native"
   ],
   "speaks": "es",
   "en": "The Spanish Bible section of the US bishops' site.",
   "tip": "Read one short chapter at a time and mark the verbs in past tenses.",
   "cost": "free"
  },
  {
   "id": "im-019",
   "g": "l-faith",
   "kind": "podcast",
   "title": "Vatican News: Comentario del Evangelio",
   "url": "https://vaticannews.va/es/podcast/comentario-del-evangelio.html",
   "lv": [
    "B2",
    "Native"
   ],
   "speaks": "es",
   "en": "Vatican News audio that comments on the Gospel, in Spanish.",
   "tip": "Read the day's Gospel first so the commentary is easier to follow.",
   "cost": "free"
  }
 ],
 "captions": [
  {
   "id": "cap-youtube-app",
   "title": "YouTube app: captions and Auto-translate",
   "device": "YouTube app (iPhone, iPad, Android)",
   "steps": [
    "Tap the playing video once so the controls show.",
    "Tap CC to turn captions on. If there is no CC button, the video has no captions.",
    "Open the More menu at the top right of the player, tap Captions and pick Spanish.",
    "For English, pick Auto-translate in that list if it appears, then English."
   ],
   "note": "The menu may look a little different in your version. Automatic captions are made by machine and can get words wrong."
  },
  {
   "id": "cap-youtube-web",
   "title": "YouTube in a web browser",
   "device": "Computer or laptop",
   "steps": [
    "Open the video on youtube.com and click CC at the bottom right of the player.",
    "Click the gear, then Subtitles/CC, and pick Spanish.",
    "For English, pick Auto-translate in the same list, then English."
   ],
   "note": "Only videos with captions show the CC button."
  },
  {
   "id": "cap-iphone-ipad",
   "title": "iPhone and iPad: Live Captions",
   "device": "Supported iPhones and iPads",
   "steps": [
    "Open Settings, tap Accessibility, then Live Captions, and switch it on.",
    "In the Live Captions panel, choose device audio rather than the microphone.",
    "Play the Spanish audio and read the floating panel."
   ],
   "note": "This works only if Spanish is offered for Live Captions on your device. Captions are not a translation and can be wrong."
  },
  {
   "id": "cap-android",
   "title": "Android: Live Caption",
   "device": "Android phones that have Live Caption",
   "steps": [
    "Press a volume button and look for Live Caption, or open Settings, then Accessibility, then Live Caption.",
    "In its language settings, add Spanish if it is offered.",
    "Play the audio or video and read the captions on screen."
   ],
   "note": "Menus and languages differ by phone."
  },
  {
   "id": "cap-chrome",
   "title": "Chrome and Edge on a computer",
   "device": "Computer browser",
   "steps": [
    "In Chrome, open the three-dot menu, then Settings, then Accessibility, and switch on Live Caption.",
    "Add Spanish under the caption languages if it is listed.",
    "In Edge, look in Settings for captions; on Windows 11 you can also press the Windows key + Ctrl + L for system Live captions.",
    "Play the Spanish audio or video."
   ],
   "note": "Language choices and translation differ by browser and computer. Do not use any of these tools on real patient audio without your hospital's approval."
  }
 ],
 "tips": [
  {
   "lv": "A1",
   "text": "Five minutes a day of very easy video is enough. Watch for pictures and gestures, and do not translate word by word."
  },
  {
   "lv": "A2",
   "text": "Use learner video and short patient handouts. Repeat whole sentences aloud."
  },
  {
   "lv": "B1",
   "text": "Add learner podcasts. Listen once without text, then again with captions or a transcript. Read one health page a week."
  },
  {
   "lv": "B2",
   "text": "Mix learner podcasts with journalism made for native speakers. Summarize each piece aloud in Spanish."
  },
  {
   "lv": "Native",
   "text": "Listen to varied countries and accents, then practice restating what you heard in words a patient would understand."
  }
 ]
};
