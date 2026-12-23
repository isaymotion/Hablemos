/* What's New. Newest entry FIRST. version = semver string (also the key for the unseen badge on Home,
   the menu and the footer). date = ISO: YYYY-MM-DD. Item type: feature | update | correction | content.
   For every release: add an entry here, then bump APP_META.version (data/app-meta.js) and VERSION in sw.js. */
window.APP_CHANGELOG = [
  {
    version: '0.20.0', date: '2026-12-23', title: 'Six patients come back: discharge and end-of-treatment cases',
    items: [
      { type: 'content', text: 'Four end-of-treatment reviews: Yaneli (depression after birth), Valeria (eating disorder, where treatment continues), Doña Socorro (grief) and Don Fermín (long-lasting pain). Practice → End-of-treatment review.' },
      { type: 'content', text: 'Two discharge cases: Héctor (catatonia) and Kevin (schizophrenia, after the family meeting). Practice → Discharge practice. Each new case has five listening questions.' },
      { type: 'feature', text: 'When you finish a case simulation, a “Follow this patient” card opens the same patient’s other visits: the mental status exam, the discharge or the end-of-treatment review. Those pages link back to the first interview.' },
      { type: 'feature', text: 'Admission MSE: a new “Unable to assess mood” choice for patients who cannot tell you how they feel. Don Chuy’s delirium case uses it.' }
    ]
  },
  {
    version: '0.19.0', date: '2026-12-23', title: 'Bible: recorded passages, vosotros helper, questions and a prayer card',
    items: [
      { type: 'feature', text: 'Recorded voice for all 25 passages (Bible → Passages). Other verses still use the Spanish voice on your device.' },
      { type: 'feature', text: 'Vosotros helper: words from Spain have a dotted line; tap one to see what Latin American patients say with ustedes. The passages also show the whole verse with ustedes, and there is a short guide with audio.' },
      { type: 'content', text: 'Three reading questions on each of ten passages, with notes that link the words to the interview (agobiado, soy una carga, quitar el dolor).' },
      { type: 'feature', text: 'Prayer card: choose the prayers, pocket or large print, with or without English, on Letter or A4 (Bible → Prayers → Print a prayer card).' }
    ]
  },
  {
    version: '0.18.0', date: '2026-12-23', title: 'Immersion, with a Bible in Spanish and English side by side',
    items: [
      { type: 'feature', text: 'Bible (Practice → Bible): 73 books in Catholic order, Spanish with the English side by side, below, or hidden until you tap. Go straight to “Salmo 23” or “Juan 3:16”, listen verse by verse, tap a Spanish word to look it up, star verses. This is a public-domain text, not a Church-approved edition; the page links to the approved Spanish Bible on the Vatican website and the US bishops’ daily readings.' },
      { type: 'content', text: 'Passages patients often name, by theme (fear, illness, grief, guilt, hope, family, spiritual struggle), seven common prayers line by line, and eight questions for when faith comes up in the interview.' },
      { type: 'feature', text: 'Immersion (Practice → Immersion): podcasts, health pages and faith reading in Spanish by level, a listening log, a look-up box and a captions guide. These links open other sites and need internet.' },
      { type: 'update', text: 'Saved flashcards now stay with their word when the dictionary grows. Nothing you saved has moved.' },
      { type: 'content', text: 'Dictionary: 14 new words, the first under Ñ and more words about faith.' }
    ]
  },
  {
    version: '0.17.0', date: '2026-12-23', title: 'More psychiatry: seven new topics, six new cases, listening on every case',
    items: [
      { type: 'content', text: 'Seven new interview sections (118 phrases, with likely replies for the point board and listening drill): pregnancy and after the birth, eating and body image, sleep, catatonia (examining a patient who barely moves or speaks), decision-making capacity and involuntary holds, grief, and migration and family far away. The migration section never asks about immigration status or papers.' },
      { type: 'content', text: 'Six new case simulations (22 in all): Yaneli, postpartum depression with frightening unwanted thoughts; Valeria, 16, restrictive eating, with her mother; Héctor in the emergency department with catatonia; Doña Socorro, grief four months after her husband died; Don Fermín, body pains and nervios, Spanish as his second language; and a family meeting for Kevin, who stopped his monthly injection.' },
      { type: 'content', text: 'Three more admission MSE practice cases (12 in all): Karla on admission, Doña Carmen on admission, and Don Chuy on the medical floor.' },
      { type: 'content', text: 'Interpretation drill: 36 more lines (100 in all) from the Caribbean, Central America and South America.' },
      { type: 'feature', text: 'Listening questions on every case: all 22 case simulations, the 12 admission MSE cases, the 9 discharge cases and the 4 end-of-treatment reviews (Practice → Listening practice → Dialogues and readings, or the button at the top of each case).' }
    ]
  },
  {
    version: '0.16.0',
    date: '2026-12-23',
    title: 'Cleaner top bar and Home',
    items: [
      { type: 'update', text: 'Cleaner top bar on phones, the same as the Kaplan and Stahl apps: menu, back, forward, the app name, a search button and Aa. Tap the search button to search; Cancel closes it.' },
      { type: 'update', text: 'Light, dark and match device now sit in Aa on phones, with text size and colour.' },
      { type: 'update', text: 'Calmer Home: search, your next lesson, today’s review, then the interview sections and drills.' }
    ]
  },
  {
    version: '0.15.0',
    date: '2026-12-17',
    title: 'Save the app for offline use',
    items: [
      { type: 'feature', text: 'New Offline copy panel at the bottom of every page, under Back up your data: see whether the whole app is saved on this device, how big it is and whether an update is waiting, then download it (or remove it) in one tap. Once saved, the app opens with no signal.' }
    ]
  },
  {
    version: '0.14.1', date: '2026-12-16', title: 'Fixes',
    items: [
      { type: 'correction', text: 'Dictionary: the letter bar now shows only letters that have words, and Ñ is no longer mixed with N.' },
      { type: 'update', text: 'Flashcards: the long deck groups fold away. Psychiatry starts open and the two vocabulary groups start folded; a group opens by itself when one of its decks has cards due, and the app remembers which groups you open or fold.' },
      { type: 'correction', text: 'Search: a match found through its root now shows the root with its accents (for example "root: niño", not "root: nino").' },
      { type: 'correction', text: 'Admission MSE practice: no empty brackets after "admission form" when no form number is set.' },
      { type: 'correction', text: 'Lesson quizzes, Fill the blank and Transform: every wrong option added in 0.13.0 is now a real Spanish word or phrase (about 160 invented forms replaced).' },
      { type: 'correction', text: "Case simulation with Lupe: the pistol is her husband's and is in her home, as in her admission and discharge cases; her brother takes it out of the house." }
    ]
  },
  {
    version: '0.14.0', date: '2026-12-15', title: 'Colour themes',
    items: [
      { type: 'feature', text: 'Colour themes: tap Aa to pick one of 12 colours for the app — App colour, Pocket LCD, 8-bit Red, Indigo, Pastel, Sepia, High contrast, OLED black, Ube, Mango, Jeepney and Manila Bay sunset. Each works in light and dark mode (Pocket LCD is light only, OLED black is dark only). Your choice is saved on this device and in backups.' }
    ]
  },
  {
    version: '0.13.0', date: '2026-12-09', title: '65 new lessons from A1 to B2',
    items: [
      { type: 'content', text: '65 new lessons (156 in all), in 17 new units that each end with a review: Getting by, Describing people, Daily routine and Around town (A1); Pronouns in practice, Telling a story, Plans and arrangements, How much and how many, and How are you doing? with pain, sleep and appetite (A2); More subjunctive, Linking ideas, Opinions, advice and requests, and Clinical conversations with history taking, procedures and families (B1); Subjunctive in depth, Nuance and certainty, Register and tact with difficult news and report style, and Word building (B2).' },
      { type: 'content', text: 'Every new lesson has common mistakes, more examples and a More practice quiz. Fill the blank grows to 625 sentences and Transform the sentence to 256, with items for each new lesson and new filters such as Linking words, Polite request and Word building.' },
      { type: 'content', text: 'All the new Spanish is a draft for review by a native Spanish-speaking clinician. New lines get their recorded voice a few minutes after the release.' }
    ]
  },
  {
    version: '0.12.0', date: '2026-12-09', title: 'Two new drills and extras for every lesson',
    items: [
      { type: 'feature', text: 'Find the mistake: 160 sentences from A1 to B2, each with one wrong word (a gender, an ending, ser or estar, a tense, a preposition, a false friend). Tap it, then see the sentence put right with its sound and the reason. Find it under Practice.' },
      { type: 'feature', text: 'Listen and reply: hear what someone says and choose the natural reply. 120 items, everyday and clinical, from greetings and thanks to what to say when a patient hints at being a burden.' },
      { type: 'content', text: 'Every lesson now has extras: three more common mistakes, six more examples and a second quiz, More practice. That adds 68 lessons to the 23 that had them.' },
      { type: 'content', text: 'Ten new readings (30 in all) and eight new dialogues (24 in all), each with listening questions. 220 more example sentences at B1 and B2, and fill-the-blank items for the picture lessons.' },
      { type: 'update', text: 'The Progress page shows your best scores for the two new drills.' },
      { type: 'content', text: 'All the new Spanish is a draft for review by a native Spanish-speaking clinician. New sentences get their recorded voice a few minutes after the release.' }
    ]
  },
  {
    version: '0.11.0', date: '2026-12-09', title: 'A nurse track, the end-of-treatment review and nine new patients',
    items: [
      { type: 'feature', text: 'Nurse track: choose Resident or Nurse on the Psychiatry page. Six nurse sections with 125 phrases (arriving on the unit, medicines and side effects, sleep and meals, safety checks, calming things down, teaching patients and families), each with replies for the point board and the listening drill.' },
      { type: 'feature', text: 'Nurse view in four tools: De-escalation, Discharge assessment, Mood episode and the MSE interviewer sheet each show a step-by-step nurse script with what to say to the patient or family, and when to call the doctor. A nurse pocket card prints on A6.' },
      { type: 'feature', text: 'End-of-treatment review: the last planned outpatient session, field by field (treatment course, review MSE, safety, functioning, relapse plan, medicines, plan), with 31 questions and four practice cases where you decide whether regular sessions end.' },
      { type: 'content', text: 'Nine new case simulations (16 in all): over-the-counter medicine misuse with motivational interviewing, a family interview about dementia, OCD, PTSD after a crash, panic attacks in the emergency department, school refusal in a 14-year-old, and three cases played as the nurse.' },
      { type: 'content', text: 'Admission MSE practice grows from 2 to 9 patients and discharge practice from 5 to 9. The interpretation drill doubles to 64 lines.' },
      { type: 'content', text: 'All the new Spanish is a draft for review by a native Spanish-speaking clinician. Nurse scripts also need review by your Nursing Service. New lines get their recorded voice a few minutes after the release.' }
    ]
  },
  {
    version: '0.10.0', date: '2026-12-06', title: 'Sidebar button and full screen',
    items: [
      { type: 'feature', text: 'On iPad and computers, a new sidebar button sits at the left of the top bar: press once to hide the menu, again for full screen (top bar, menu and bottom tabs hidden, the page across the whole screen), and the round button in the top-right corner or Esc brings everything back. The menu now stays open beside the page from 1000px wide, Recent pages show at the top of it on computers too, and Ctrl+\\ (Cmd+\\ on a Mac) presses the sidebar button.' }
    ]
  },
  {
    version: '0.9.2', date: '2026-11-21', title: 'Support card on Home and About',
    items: [
      { type: 'update', text: 'A “Support on Ko-fi” card now sits at the end of Home and About, as well as the link at the bottom of every page.' }
    ]
  },
  {
    version: '0.9.1', date: '2026-11-21', title: 'Support this app',
    items: [
      { type: 'update', text: 'This app stays free. If it helps you, there is now a “Support this app on Ko-fi” link at the bottom of every page.' }
    ]
  },
  {
    version: '0.9.0', date: '2026-11-19', title: 'Listening practice, a level review test and example sentences',
    items: [
      { type: 'feature', text: 'Listening practice: hear a word or a sentence and choose what it means, write what you hear (dictation, with accent keys), tell apart 70 sound pairs such as pero and perro or hablo and habló, and answer questions after hearing a whole dialogue or reading. Slower, natural and fast speeds. Find it under Practice.' },
      { type: 'feature', text: 'Level review test: a mixed test for A1, A2, B1 or B2 with grammar, verbs, vocabulary, listening and reading, about 44 questions. No feedback until the end, an optional 25-minute timer, and you can leave and resume. The result shows a score for each area and links to the drill for each weak one.' },
      { type: 'content', text: 'Example sentences for 1,197 dictionary words, on the word page and on the back of its flashcard. They also feed In context in the vocabulary quiz.' },
      { type: 'content', text: 'Ten new readings (20 in all) and eight new dialogues (16 in all), from a day on the ward and a call to make an appointment to a family meeting before discharge and working with an interpreter. Each has listening questions.' },
      { type: 'update', text: 'The placement test now has 30 questions. Reading and Speaking lists run from A1 to B2. The Progress page shows your listening and test scores.' },
      { type: 'content', text: 'All the new Spanish is a draft for review by a native Spanish-speaking clinician, like the rest of the app. New words and sentences get their recorded voice a few minutes after the release.' }
    ]
  },
  {
    version: '0.8.0', date: '2026-11-18', title: 'Picture words, vocabulary drills, numbers and a body map',
    items: [
      { type: 'feature', text: 'Picture words: 38 pictures (the body, the home, the town, a hospital floor, animals, machines, food, clothes, nature, daily life) with 505 words. Tap a pin to learn the word with its article, then find it, label it (choose or type) or listen and point. Every picture has a print sheet. Find it under Practice.' },
      { type: 'feature', text: 'Body map: the patient taps where it hurts on a drawing of the body, front or back. The page has the pain questions and ten pain words in Spanish and English, and prints as a handout. Find it under Practice and in the ward tools.' },
      { type: 'feature', text: 'Vocabulary quiz: any dictionary deck four ways. Meaning, Recall, In context (choose the word that fits a sentence) and Type it, with accent keys. Topic matching has 19 sets, from body parts and symptoms to medicines, risk words and idioms of distress: match six words to six meanings against the clock, or take the set as a quiz.' },
      { type: 'feature', text: 'Word pairs: 280 pairs from A1 to B2. Opposites, similar words with a note on the difference, and words that go together (surtir la receta, dar de alta, conciliar el sueño). Learn, match or quiz.' },
      { type: 'feature', text: 'Numbers, dates and time: twelve groups (numbers, ordinals, clock times, dates, how long, doses, phone numbers and scales) to read and to hear, and 40 clinic sentences where you listen for the number.' },
      { type: 'content', text: 'Ten picture lessons with the pictures inside them: position words, where it hurts, describing people and things, clothes and colors, directions in a hospital, instructions for machines, how a room is, and explaining with a picture. 91 lessons in all.' },
      { type: 'content', text: 'The 23 original lessons each gained common mistakes, six more examples and a second quiz, More practice.' },
      { type: 'update', text: 'The Progress page shows your best score in every drill under Practice scores.' },
      { type: 'content', text: 'All the new Spanish is a draft for review by a native Spanish-speaking clinician, like the rest of the app. New words and sentences get their recorded voice a few minutes after this release.' }
    ]
  },
  {
    version: '0.7.0', date: '2026-11-17', title: 'Grammar drills and 58 new lessons',
    items: [
      { type: 'feature', text: 'Verb trainer: 154 verbs with every form built by rule (present, preterite, imperfect, present perfect, future, conditional, both subjunctives, commands, gerund and participle), example sentences, and three drills: choose the form, name the form, type the form. Find it under Practice and in the menu.' },
      { type: 'feature', text: 'Fill the blank: 345 sentences from A1 to B2, by level or by lesson, with the reason after each answer and a round for your mistakes. Lessons that have a set show a "Practise this grammar" button.' },
      { type: 'feature', text: 'Transform the sentence: 160 items. Make it negative, put it in the past, turn it into a command, replace the object with a pronoun, join two sentences, use the subjunctive, and more. Choose the answer or type it; a row of accent keys sits under the typing box.' },
      { type: 'feature', text: 'Sentence builder: put the words of a Spanish sentence back in order. The sentences come from the lessons, dialogues, readings and grammar drills.' },
      { type: 'content', text: 'Fifty-eight new grammar lessons, 81 in all, in one order from A1 to B2: articles, possessives, hay and estar, stem-changing verbs, the preterite and imperfect, hace and desde, object pronouns, por and para, the subjunctive in use, reported speech, se, si clauses, regret, discourse markers, casual speech, and reading forms and consent sheets. Each level ends with a review lesson and each new lesson has a Common mistakes section.' },
      { type: 'update', text: 'The Lessons page has a level filter (All, A1, A2, B1, B2) and shows how many lessons you have done at that level.' },
      { type: 'content', text: 'All the new Spanish is a draft for review by a native Spanish-speaking clinician, like the rest of the app. New sentences get their recorded voice a few minutes after this release.' }
    ]
  },
  {
    version: '0.6.1', date: '2026-11-13', title: 'Menu scrolling fixed',
    items: [
      { type: 'correction', text: 'The menu that opens from More now scrolls on phones and tablets. Before, it was taller than the screen and could not be scrolled, so the items at the bottom of the list (such as Settings and About) could not be reached from it.' }
    ]
  },
  {
    version: '0.6.0', date: '2026-11-08', title: 'Learn track',
    items: [
      { type: 'feature', text: 'Twenty-three short lessons with quizzes, from sounds and ser/estar to the past tenses for a history, instructions and the subjunctive, plus culture lessons: values, faith and folk healing, idioms of distress, false friends, and when to call a certified medical interpreter.' },
      { type: 'feature', text: 'Clinical Spanish dictionary: about 2,300 entries with root lookup, categories from basics to risk, substances, idioms of distress and false friends, and flashcard decks for every clinical category.' },
      { type: 'feature', text: 'Ten graded readings with glossaries and questions (a family, a clinic visit, a pharmacy label, a mother describing her son, a daughter\'s letter about her father\'s drinking, a discharge sheet, a 988 call, nervios at work, a curandero and the clinic, sayings patients use) and eight dialogues for the Speaking page.' },
      { type: 'feature', text: 'Placement test (20 questions, A1 to B2) that sets your level and points you to the right place to start.' },
      { type: 'content', text: 'All new Spanish is draft for review by a native Spanish-speaking clinician.' }
    ]
  },
  {
    version: '0.5.0', date: '2026-11-08', title: 'Practice cases',
    items: [
      { type: 'feature', text: 'Seven case simulations in Spanish with feedback on every choice: first-episode psychosis (Mateo), depression after a suicide attempt (Lupe), mania with methamphetamine use (Brayan), delirium in an older adult (Don Chuy), alcohol withdrawal (Ramiro), the agitated patient (Jorge) and opioid use disorder with naloxone teaching and motivational interviewing (Yesenia).' },
      { type: 'feature', text: 'Interpretation drill: 32 patient and family statements around Latino idioms of distress (nervios, ataque de nervios, susto, mal de ojo, un trabajo) and ambiguous lines that need a direct follow-up question.' },
      { type: 'feature', text: 'Discharge practice: five patients on the day of discharge (Mateo, Lupe, Brayan, Ramiro, Yesenia), interviewed field by field and documented with the form\'s wording, with a discharge-or-defer decision checked against a model.' },
      { type: 'feature', text: 'Admission MSE practice: Mateo and Brayan on the evening of admission, with the chief complaint in the informant\'s words, 13 domains, evidence questions and an admission vs discharge comparison.' },
      { type: 'content', text: 'Likely patient replies for the eleven tool sections (substance use, screens, motivational interviewing, mood screens, withdrawal and agitation), so the point board and listening drill now cover every section. All new Spanish is draft for review by a native Spanish-speaking clinician.' }
    ]
  },
  {
    version: '0.4.0', date: '2026-11-08', title: 'Clinical tools',
    items: [
      { type: 'feature', text: 'Mood episode checker in Spanish: SIGECAPS and DIGFAST as tap-to-count DSM-5-TR criteria, with the PHQ-9 and MDQ items as interview paraphrases and pointers to the published Spanish instruments for a documented score.' },
      { type: 'feature', text: 'Substance use screener rebuilt for the US context: alcohol, tobacco and vaping, cannabis, methamphetamine, cocaine, opioids and fentanyl (with naloxone and overdose lines), other substances and gambling; the 11 criteria, AUDIT-C and Fagerström question lines, motivational interviewing, psychoeducation and a nurse script. Two substance use pages added to the MSE interviewer sheet.' },
      { type: 'feature', text: 'Withdrawal and agitation guide: alcohol (PAWSS, CIWA-Ar), cannabis, a new opioid tab with the COWS, buprenorphine and methadone starts, adjuncts and naloxone teaching, and the agitated patient, all with Spanish patient-facing lines.' },
      { type: 'feature', text: 'De-escalation checklist (12 steps, pocket card, rapid drill, what to do if it fails) and the guided discharge assessment, both generic: roles, forms and the crisis line come from data/hospital.js.' },
      { type: 'content', text: 'New phrase sections for every tool (mood screens, substance use, withdrawal, discharge) with flashcards, search and audio. Everything is draft for review by a native Spanish-speaking clinician.' }
    ]
  },
  {
    version: '0.3.0', date: '2026-11-08', title: 'Core interview, part two',
    items: [
      { type: 'content', text: 'All 27 interview sections are now in Spanish, in usted and tú: substances, past history, family history, personal and social history (including migration), collateral from family, the MSE (orientation, attention and memory; abstraction with Spanish refranes; describing observations), explaining the diagnosis, medication side effects, admission and discharge, children and adolescents, elderly patients, closing. Draft for review.' },
      { type: 'content', text: 'Likely patient replies for every new section (314 in all), so the point board and the listening drill cover the whole interview.' },
      { type: 'feature', text: 'The complete interview flow (19 steps and 5 add-ons) in the printable handout, now on Letter paper by default, and the two-page MSE interviewer sheet in Spanish (Psychiatry → Print).' },
      { type: 'update', text: 'Admission MSE domains in documentation order, ready for the practice cases that follow.' }
    ]
  },
  {
    version: '0.2.0', date: '2026-11-08', title: 'Core interview, part one',
    items: [
      { type: 'content', text: 'Twelve interview sections in Spanish, each phrase in usted and tú: opening and rapport, confidentiality and consent, chief complaint and history, depressed mood and SIGECAPS, elevated mood and DIGFAST, anxiety and panic, trauma, hallucinations, delusions, suicide risk, violence risk, de-escalation. Plus Shea\'s validity techniques phrased in Spanish, with links to the Psychiatric Interviewing Trainer.' },
      { type: 'content', text: 'Likely patient replies for every section and the general groups (yes/no, how often, since when, how much, how I feel, I need…), so the point board, the listening drill and the flashcards work from today. All of it is draft for review by a native Spanish-speaking clinician.' },
      { type: 'feature', text: 'Interview flow and MSE table for the printable handout. Audio for the new lines is recorded by the Spanish audio job.' }
    ]
  },
  {
    version: '0.1.0', date: '2026-11-08', title: 'Scaffold',
    items: [
      { type: 'feature', text: 'Hablemos starts here: the Usap Tayo engine (flashcards, phrase sections with two registers, point board, listening drill, case simulations, ward tools, printable handouts) set up for Spanish, with usted and tú as the two registers and a US / Mexican Spanish baseline.' },
      { type: 'update', text: 'No interview content yet. The phrase sections, patient replies, cases and tools arrive in the next releases, each marked draft until a native Spanish-speaking clinician has reviewed it.' },
      { type: 'update', text: 'Hospital name, address, form numbers and crisis line are read from data/hospital.js, so the app is not tied to one hospital.' }
    ]
  }
];
