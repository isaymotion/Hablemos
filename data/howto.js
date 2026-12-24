/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'hablemos.',
  /* Opening a phrase section ticks it as done, and opening Flashcards stores which deck groups are open. Put both back after a tour. */
  before: function () { return JSON.stringify([App.state.done.sections || {}, App.state.settings.flashFold || null]); },
  after: function (s) {
    var v = JSON.parse(s); App.state.done.sections = v[0];
    if (v[1]) App.state.settings.flashFold = v[1]; else delete App.state.settings.flashFold;
    App.save();
  },
  quick: ['around', 'interview', 'cases', 'learn', 'display', 'backup'],
  topics: [
    {
      id: 'interview', title: 'Find the words for an interview', summary: 'Phrases by topic, with sound',
      body: [
        { steps: ['Tap **Psychiatry**.', 'Choose **Resident** or **Nurse** to see the phrases for your work.', 'Open a topic, such as depressed mood, hallucinations or suicide risk.', 'Tap the **speaker** to hear a phrase.'] },
        'Phrases are shown in a formal form (**usted**) and an informal form (**tú**). You can choose which one comes first in **Settings**, under Register.',
        'To practise from memory, tap **Recall**. It hides the Spanish until you tap.',
        'The recorded voice needs internet the first time you play a phrase. To hear everything with no signal, tap **Save all audio for offline use** in **Settings**, under Voice.',
        { note: 'The Spanish is a draft that a native Spanish-speaking clinician has not reviewed yet. Check it with your seniors or a certified interpreter before using it with patients.' }
      ],
      tour: [
        { quick: true, at: '#/psych', target: 'main a[href="#/psych/s/opening"]', title: 'Pick an interview topic', text: 'Phrases are grouped the way you interview: opening, mood, psychosis, risk, MSE and more.' },
        { at: '#/psych', target: '[data-role="nurse"]', title: 'Resident or nurse', text: 'Switch this to see the phrases for your work.' },
        { quick: true, at: '#/psych/s/opening', target: '#ph0 [data-say]', title: 'Hear it', text: 'Every phrase has a speaker button. Turn your sound on. The wording is still a draft for review.', act: 'Tap the speaker.', try: true, pause: 900 },
        { at: '#/psych/s/opening', target: '#ph0 [data-addcard]', title: 'Save it for later', text: 'The plus button adds a phrase to your flashcards.' },
        { at: '#/psych/s/opening', target: '[data-m="recall"]', title: 'Test yourself', text: 'Recall hides the Spanish. Say it aloud from the English, then tap to check.' }
      ]
    },
    {
      id: 'cases', title: 'Rehearse with a practice patient', summary: 'Made-up cases with feedback',
      body: [
        'Tap **Psychiatry**, then **Cases**.',
        '**Case simulations** has 22 made-up interviews. You choose what to say next and get feedback on each choice.',
        '**Admission MSE practice** and **Discharge practice** let you interview, write your findings, then compare them with a model.',
        '**What is the patient saying?** helps you read indirect answers and idioms.'
      ],
      tour: [
        { quick: true, at: '#/psych?tab=cases', target: 'main a[href="#/psych/cases"]', title: 'Rehearse an interview', text: 'Practise with made-up patients. Choose what to say next and get feedback each time.' },
        { at: '#/psych?tab=cases', target: 'main a[href="#/psych/interp"]', title: 'Read between the lines', text: 'Practise what patients and families may mean by indirect answers.' }
      ]
    },
    {
      id: 'tools', title: 'Prepare for the ward', summary: 'Point board, checklists and handouts',
      body: [
        'Tap **Psychiatry**, then **Ward tools**. You will find the point board, a body map, de-escalation, withdrawal and agitation, substance use, mood episode and discharge tools.',
        'The **Print** tab makes handouts and a de-escalation pocket card.',
        { note: 'Do not type anything that identifies a patient.' }
      ],
      tour: [
        { at: '#/psych?tab=tools', target: 'main a[href="#/psych/point"]', title: 'Point board', text: 'Turn the phone around so a patient can point to an answer, and you read the English.' },
        { at: '#/psych?tab=print', target: 'main a[href="#/psych/handout"]', title: 'Printable handout', text: 'Make a paper copy of the phrases you need.' }
      ]
    },
    {
      id: 'learn', title: 'Learn Spanish step by step', summary: 'Lessons, dictionary and drills',
      body: [
        'Home shows your **next lesson**. Each one is short and ends with a quiz. If you already know some Spanish, take the **placement test** first.',
        '**Practice** has short drills you can finish in a few minutes, from verbs to listening.',
        'The **Dictionary** works both ways, from Spanish or from English.'
      ],
      tour: [
        { quick: true, home: true, target: 'main .resume', title: 'Your next lesson', text: 'Lessons are short and go in order. Home always shows the next one.' },
        { at: '#/practice', target: 'main a[href="#/reply"]', title: 'Listen and reply', text: 'Hear what someone says, then choose the natural reply.' },
        { at: '#/dict', target: '#dq', title: 'Look up a word', text: 'Type in Spanish or English.' }
      ]
    },
    {
      id: 'cards', title: 'Remember it with flashcards', summary: 'Cards come back when you need them',
      body: [
        'Open **Flashcards** and choose a deck. Cards you know come back less often, and cards you miss come back sooner.',
        '**All due reviews** gathers what is ready today, including phrases you added with the plus button. Wrong answers anywhere in the app go to **My mistakes**.'
      ],
      tour: [
        { at: '#/flash', target: ['main a[href="#/flash/psych"]', 'main h1'], title: 'Practise with cards', text: 'There is a deck for each interview topic too. Cards you miss come back sooner.' }
      ]
    }
  ]
};
