/* End-of-treatment review practice case: somatic symptom disorder (Don Fermín), last counseling session. Appends to window.PSYCH_EOT_CASES.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Field names stay `tl`, `f`, `c` for engine compatibility: `tl` = the Spanish text. Clinician lines use usted (Don + first name).
   Patient: Don Fermín, 50, poultry plant worker from Guatemala; Spanish is his second language after K'iche' (fictional). Teaching examples only. Crisis line 988 (oprima 2 para español). */
window.PSYCH_EOT_CASES = (window.PSYCH_EOT_CASES || []).concat([
  {
    "id": "somatic",
    "title": "Don Fermín at his last counseling session",
    "level": "B1",
    "speaker": "Don Fermín",
    "dx": "Somatic symptom disorder with predominant pain, with depressive and anxiety symptoms, improved",
    "decision": {
      "end": true,
      "why": "Counseling can end today, and his scheduled primary care visits go on. He rated his problem 9/10 at the start and 4/10 now. Pain is still there most days, but it no longer rules the day. He has had no emergency visits in four months, after four in the year before. He walks, sleeps better, calls his family every Sunday and plays marimba again. He denies suicidal thoughts. One doctor still coordinates his care and reviews the medicine, and new or different symptoms will still be examined. The goal was never zero pain. Ending counseling without saying who follows him would feel like being dropped."
    },
    "setting": "Behavioral health room in a primary care clinic, end-of-treatment review: the tenth and last planned counseling session, over about six months. Don Fermín, 50, works full time at a poultry processing plant. His wife and children live in Guatemala. Today he chose to speak Spanish; a qualified K'iche' interpreter is available by video. Use usted.",
    "chart": [
      "First visit about six months ago: two years of headache, back pain, a heat rising through his body and stomach trouble; many clinic and emergency visits (four emergency visits in the year before) with normal tests. Fear of a serious illness that nobody had found. Low mood, heavy worry, poor sleep, loneliness; denied thoughts of harming himself. Self-rated 9/10.",
      "Plan by shared decision: one primary care doctor coordinates care with a visit every month; ten counseling sessions (sleep, worry, activity, pain); qualified K'iche' interpreter by video when he wishes; social worker for cost; new or different symptoms are examined.",
      "Medicine: duloxetine 60 mg a day for mood and pain, prescribed by his primary care doctor, who reviews it.",
      "Course: attended 8 of 10 sessions (2 missed for work shifts); interpreter joined several. No emergency visits in the last four months.",
      "Today: the last planned counseling session. Review the course and the change, a short review MSE with safety, daily functioning, warning signs, all medicines, and the plan after this review."
    ],
    "fields": {
      "course": {
        "ans": {
          "0": ["Vine a ocho. Fíjese que dos veces me tocó turno y no me dieron chance.", "I came to eight. You see, twice I had a shift and they wouldn't let me off."],
          "1": ["Casi todas las semanas. Caminaba en mis días libres y hacía la respiración antes de dormir. No siempre, pero casi.", "Almost every week. I walked on my days off and did the breathing before sleep. Not always, but nearly."],
          "2": ["Que me creyeran. Y hablar en K'iche' con el intérprete. Hay cosas que solo en mi idioma me salen.", "Being believed. And speaking K'iche' with the interpreter. There are things that only come out of me in my own language."],
          "3": ["Al principio, hablar de mi familia. Yo pensaba: vine por el dolor, ¿para qué me preguntan eso?", "At first, talking about my family. I thought: I came for the pain, why are they asking me that?"]
        },
        "key": [0, 1, 2],
        "need": ["Attended most planned sessions", "Practised between sessions most weeks"],
        "wrong": {
          "Attended all planned sessions": "He missed two sessions for work shifts.",
          "Missed several sessions": "He came to 8 of 10. Write that he attended most.",
          "Rarely practised between sessions": "He walked and did the breathing almost every week.",
          "Family took part in ___ session(s)": "His wife and children are in Guatemala. No family member took part."
        },
        "doc": "Counseling for sleep, worry, activity and pain, 10 planned sessions over about six months, alongside monthly visits with one primary care doctor. Attended 8 of 10 (2 missed for work shifts); practiced walking and breathing most weeks; qualified K'iche' video interpreter joined several sessions; no family member took part",
        "why": "Record attendance with the reason for misses, without blame. Record the interpreter, because it changed what he could say. A patient who speaks good Spanish may still need his first language for feelings. Offer it again at every new stage of care."
      },
      "change": {
        "ans": {
          "0": ["El dolor y ese calor que me subía. Ahí están todavía, casi todos los días, pero ya no mandan ellos. Ya no ando pensando todo el día que me voy a morir de algo.", "The pain and that heat that rose in me. They're still there, almost every day, but they're not in charge anymore. I don't go around all day thinking I'm going to die of something."],
          "1": ["Cuando vine, nueve. Ahorita, como cuatro.", "When I came, nine. Right now, about four."],
          "2": ["Trabajo y todavía me quedan ganas de tocar la marimba con los muchachos de la iglesia. Y ya no he ido a emergencias, van cuatro meses.", "I work and I still feel like playing the marimba with the guys from church afterwards. And I haven't gone to the emergency room, it's been four months."],
          "3": ["La espalda. Después de los turnos largos me duele bastante.", "My back. After long shifts it hurts quite a bit."]
        },
        "key": [0, 1, 3],
        "need": ["Improved", "Self-rated ___/10 at start, ___/10 now", "Residual symptoms: ___"],
        "wrong": {
          "Much improved": "He is clearly better, but pain is present most days and he rates it 4/10. Improved is the honest word.",
          "Unchanged": "He went from 9/10 to 4/10 and has not been to the emergency room in four months.",
          "Worse": "He reports the opposite."
        },
        "doc": "Improved: pain present most days but no longer rules the day; less fear of a hidden illness; no emergency visits in 4 months (4 in the year before); plays marimba again. Self-rated 9/10 at start, 4/10 now. Residual symptoms: back pain after long shifts",
        "why": "In somatic symptom disorder, success is often less fear and more life, with some pain left. Ask what he does now, not only how much it hurts. Fewer emergency visits are a good marker, as long as he still knows when to go. Write the remaining back pain plainly so that it is followed."
      },
      "mood": {
        "obs": "Sits back in the chair, hands loose (at the first visit he sat stiffly with his hands on his knees). Smiles when he talks about the marimba, grows serious about his son's school, then relaxes again. Rubs his lower back once.",
        "ans": {
          "0": ["Más tranquilo, doctor. Siempre pienso en mi familia, pero ya no se me aprieta el pecho como antes.", "Calmer, doctor. I always think about my family, but my chest doesn't tighten like before."],
          "1": ["Un siete. Ayer cansado, hoy bien.", "A seven. Tired yesterday, fine today."]
        },
        "quote": "Más tranquilo... ya no se me aprieta el pecho como antes. (Calmer... my chest doesn't tighten like before.)",
        "key": [0, 1],
        "need": ["Euthymic mood", "Congruent affect", "Full range affect"],
        "wrong": {
          "Anxious mood": "Worry was heavy at the first visit. He now says he is calmer and looks relaxed.",
          "Dysphoric mood": "He says he is calmer, rates his mood 7/10 and enjoys music again.",
          "Restricted affect": "He smiles, turns serious and relaxes with the topic: a full range."
        },
        "doc": "\"Más tranquilo... ya no se me aprieta el pecho como antes.\" (Calmer... my chest does not tighten like before.) Mood 7/10. Euthymic mood; full range, congruent affect",
        "why": "He may describe mood through the body, as with his chest tightening. Quote it as he says it and do not correct it into psychiatric words. Then describe what you see, and compare it with the first visit."
      },
      "safety": {
        "ans": {
          "0": ["No, doctor. Eso no. Ni antes ni ahora.", "No, doctor. Not that. Not before and not now."],
          "1": ["No, eso de no querer despertar nunca lo tuve. Lo que quería era poder dormir.", "No, I never had that about not wanting to wake up. What I wanted was to be able to sleep."],
          "2": ["No, a nadie. Ni al mayordomo, aunque a veces me hace enojar.", "No, nobody. Not even the line boss, though he makes me angry sometimes."]
        },
        "key": [0, 2],
        "need": ["Denies suicidal ideation, plan, or intent", "Denies homicidal ideation"],
        "wrong": {
          "Past passive death wish, none now": "He never had a wish to die. His fear of dying of an illness is not a wish to die.",
          "Passive death wish, no plan or intent": "He denies it, now and before.",
          "Homicidal ideation present (reassess)": "Being angry at a boss, with no thought of hurting him, is not homicidal ideation."
        },
        "doc": "Denies suicidal ideation, plan, or intent, now and before; denies homicidal ideation",
        "why": "Ask at the last session even when the answer has always been no. Chronic pain, loneliness and low mood all raise risk. Keep apart the fear of dying from disease and the wish to die. They sound alike and mean different things."
      },
      "insight": {
        "ans": {
          "0": ["Que cuando me preocupo, el cuerpo me avisa. No es que me lo invente. La preocupación y el cuerpo van juntos.", "That when I worry, my body lets me know. It's not that I make it up. Worry and the body go together."],
          "1": ["Primero pensaría: ¿qué me está preocupando? Pero si es un dolor distinto, que nunca he tenido, que me revise la doctora.", "First I'd think: what is worrying me? But if it's a different pain, one I've never had, the doctor should check me."]
        },
        "key": [0, 1],
        "need": ["Good", "Grade 5: intellectual insight"],
        "ok": ["Grade 6: true emotional insight"],
        "wrong": {
          "Poor": "He explains the link between worry and body symptoms in his own words.",
          "Grade 1: complete denial": "He accepts that worry affects his body.",
          "Grade 3: blames others/external factors": "He does not blame others. He looks at what is worrying him.",
          "Grade 4: aware, cause unknown in self": "He names the link: when he worries, his body warns him."
        },
        "doc": "Good (grade 5): \"cuando me preocupo, el cuerpo me avisa\"; understands that worry and body symptoms go together, and that a new or different symptom should be examined",
        "why": "He does not have to use your diagnosis to have good insight. His own sentence is enough and better. Check the second half too: he should look at his worry and still bring new symptoms to the doctor. Grade 6 is accepted, since his walking and fewer emergency visits suggest the understanding is changing what he does."
      },
      "function": {
        "ans": {
          "0": ["Trabajo tiempo completo, igual. Hay días pesados, pero cumplo.", "I work full time, same as before. Some days are heavy, but I get it done."],
          "1": ["Duermo como seis horas y media. Antes eran tres o cuatro, saber.", "I sleep about six and a half hours. Before it was three or four, who knows."],
          "2": ["Sí. Camino cuando descanso, toco marimba, y los domingos hago videollamada con mi esposa y mis hijos.", "Yes. I walk on my days off, I play marimba, and on Sundays I video call my wife and my children."],
          "3": ["No, doctor. Nunca he sido de tomar. Ni para dormir.", "No, doctor. I've never been a drinker. Not even to sleep."]
        },
        "key": [0, 1, 2],
        "need": ["Back to usual work or school", "Daily routine and sleep regular", "Social and leisure activities resumed"],
        "ok": ["Family relationships improved"],
        "wrong": {
          "Partly back to work or school": "He works full time.",
          "Sleep still poor": "He sleeps about six and a half hours, much more than before.",
          "Alcohol no longer used to cope": "He never drank to cope. The pick would suggest a problem he did not have."
        },
        "doc": "Works full time. Sleeps about 6.5 hours (3 to 4 before). Walks on days off, plays marimba with coworkers from church, video calls his family every Sunday. Does not drink to sleep",
        "why": "Ask about the things that had dropped away: music and calls home. They show recovery and they protect him from loneliness. Sleep still has room to improve, so the primary care doctor can keep asking about it."
      },
      "warning": {
        "ans": {
          "0": ["Que empiece otra vez a querer que me hagan exámenes y exámenes. Que el calor me suba todos los días por las penas. Y que ya no llame a mi casa.", "Starting to want test after test again. The heat rising in me every day from my troubles. And not calling home anymore."],
          "1": ["Hablo a la clínica y pido cita con la doctora, no me voy corriendo a emergencias. Y saco a caminar las penas. Pero si es el pecho o algo muy feo, ahí sí llamo al 911.", "I call the clinic and ask for an appointment with the doctor, I don't run to the emergency room. And I walk my troubles off. But if it's my chest or something really bad, then I do call 911."],
          "2": ["Mi compañero Chepe, que toca conmigo. Y a mi esposa le voy a contar el domingo, para que me pregunte.", "My coworker Chepe, who plays with me. And I'm going to tell my wife on Sunday, so that she asks me."],
          "3": ["Sí, pero con palabras sencillas. Leo despacio en castellano.", "Yes, but in simple words. I read slowly in Spanish."]
        },
        "key": [0, 1],
        "need": ["Names own early warning signs", "Written relapse prevention plan"],
        "ok": ["Knows when and how to come back", "Knows how to restart the practice"],
        "wrong": {
          "Cannot yet name warning signs": "He names three: looking for more tests, heat every day with worry, and stopping calls home.",
          "Family knows the warning signs": "His wife does not know them yet. He plans to tell her on Sunday."
        },
        "doc": "Names own early warning signs (seeking repeated tests, heat rising with worry every day, stopping calls home). Written plan in simple words: call the clinic for a visit, walk, 911 for chest pain or an emergency. A coworker will help him notice; plans to tell his wife",
        "why": "The plan must lower repeat testing without shutting the door on real illness. Give him both halves: book a visit for the familiar symptoms, and seek urgent care for danger signs. Check reading and language before you hand over paper. Offer the interpreter to read the plan with him in K'iche'."
      },
      "medicine": {
        "ans": {
          "0": ["La duloxetina, de sesenta, una al día. Me la da la doctora. Con esa sigo.", "Duloxetine, sixty, one a day. The doctor gives it to me. I'm staying on it."],
          "1": ["Para los nervios, no. Pero cuando la semana está dura, compro ibuprofeno en la tienda para la espalda. ¿Eso tiene algo de malo?", "For nerves, no. But when it's a hard week, I buy ibuprofen at the store for my back. Is there something wrong with that?"]
        },
        "key": [0, 1],
        "need": ["Continues ___ (prescribed by ___)", "Medicine to be reviewed by ___", "Supplements or other medicines: ___", "No medicines from the pharmacy for sleep or anxiety"],
        "wrong": {
          "No psychiatric medicine": "He takes duloxetine every day for mood and pain."
        },
        "doc": "Continues duloxetine 60 mg a day (prescribed and reviewed by his primary care doctor). Other medicine: ibuprofen from the store on heavy weeks for back pain; bleeding risk with duloxetine discussed, primary care doctor and pharmacist to be told. No pharmacy medicines for sleep or anxiety",
        "why": "Ask about pain medicine from the store, not only about sleep and nerves. Ibuprofen with duloxetine can raise the risk of bleeding, and he has had stomach trouble. Do not scold him. Thank him for saying it, tell him why it matters, and make sure his doctor and pharmacist know."
      },
      "plan": {
        "ans": {
          "0": ["Un poco de pena me da. Pero con la doctora sigo, ¿verdad? Eso me deja tranquilo.", "It worries me a little. But I keep seeing the doctor, right? That puts my mind at ease."],
          "1": ["Está bueno. Yo pensaba que si regresaba era porque no le eché ganas.", "That's good. I thought that coming back would mean I hadn't tried hard enough."],
          "2": ["En tres meses, cabal. Avíseme con tiempo para pedir el día. ¿La trabajadora social me va a seguir ayudando con el pago?", "Three months, right. Let me know early so I can ask for the day off. Will the social worker keep helping me with the payment?"],
          "3": ["Sí, escríbale. Así no tengo que explicar todo otra vez.", "Yes, write to her. That way I don't have to explain everything again."],
          "4": ["El 988, y el dos. Está bien, lo apunto en mi teléfono.", "988, and then two. All right, I'll put it in my phone."],
          "5": ["¿Cómo así? ¿No era hoy la última? Con usted me toca en tres meses, y con la doctora cada mes, entendí yo.", "How's that? Wasn't today the last one? I understood I see you in three months, and the doctor every month."]
        },
        "key": [0, 2, 3],
        "need": ["Regular sessions ended", "Booster session in ___ months", "Letter to primary care clinician", "Crisis plan given (988; 911)"],
        "ok": ["Return to the clinic if symptoms come back"],
        "wrong": {
          "Continue sessions every ___ weeks: goals not yet met": "Counseling ends today. Monthly primary care visits go on, and they are a different service.",
          "School liaison continues with consent": "He is not a student.",
          "Referred to ___": "No new referral is needed. His primary care doctor and the social worker already follow him."
        },
        "doc": "Regular counseling sessions ended today (8 of 10 attended). Booster session in 3 months; scheduled monthly primary care visits continue; new or different symptoms will be examined; letter to primary care doctor with consent; social worker helping with cost; return to counseling if warning signs appear; crisis plan given (988, oprima 2; 911)",
        "why": "Say clearly what ends and what goes on. Counseling ends, and the scheduled doctor visits continue. Those visits keep care tied to the calendar, not to how bad the pain is. Answer his question about cost or send him to the person who can."
      }
    }
  }
]);
