/* Admission MSE practice case: Don Chuy (delirium due to a urinary tract infection and dehydration, medical floor, psychiatry consultation on the day of admission). Same patient as the case simulation and the discharge case of the same id, earlier in the stay.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Appends to window.PSYCH_MSE_CASES. Shape as in psych-mse-cases.js. Medication examples are teaching examples only.
   The clinician uses usted with Don Chuy and with his daughter Lety. Don Chuy is from Michoacán; "milpa" = cornfield, "compadre" = a close family friend. Answers from Lety carry a third element naming the speaker.
   Crisis line is 988 (oprima el 2 para español); emergency 911. */
window.PSYCH_MSE_CASES = (window.PSYCH_MSE_CASES || []).concat([
{
  "id": "don-chuy",
  "title": "Don Chuy on the medical floor",
  "level": "B1",
  "speaker": "Don Chuy",
  "dx": "Delirium due to a urinary tract infection and dehydration (to be confirmed); possible earlier mild memory problem, not assessed",
  "form": "",
  "setting": "Medical floor, evening of the day he was admitted. You are the psychiatry consultation doctor, asked to see Don Chuy (Jesús), 78, a retired farmworker, because of sudden confusion. He is pulling at the sheet and looking at the window. His daughter, Lety, sits at the bedside. Use usted with both. Ask for a qualified medical interpreter if you are not fluent.",
  "chart": [
    "Before yesterday he was independent and lived alone. Lety lives about 20 minutes away. Last night he became confused: does not know where he is, sees \"niños en la ventana\", barely drinks and complains of pain when he urinates. Yesterday he recognized his daughter and chatted.",
    "Medicines (pharmacy list): a blood-pressure medicine and a benzodiazepine-type sleeping pill every night for about a year (teaching example: lorazepam 1 mg at bedtime). No new medicine. No known psychiatric history. Lety has noticed that over the last year he sometimes forgets names.",
    "Medical team: urine looks infected and he shows signs of dehydration; other tests pending. Fluids and an antibiotic started. His glasses are at home. No restraints so far."
  ],
  "cc": {
    "ask": "collateral:1",
    "ans": [
      "Doctora, ayer estaba bien, hasta me reconoció y platicaba. Desde anoche está así. Casi no toma agua y se queja al orinar.",
      "Doctor, yesterday he was fine, he even recognized me and chatted. Since last night he's been like this. He barely drinks water and complains when he urinates.",
      "Lety (daughter)"
    ],
    "opts": [
      [
        "\"Ayer estaba bien, hasta me reconoció y platicaba. Desde anoche está así. Casi no toma agua y se queja al orinar.\"",
        true,
        "The form records the chief complaint in the informant's own words, in Spanish, in quotation marks, and says who gave it. Here it is his daughter, because he cannot give a reliable account. Her words carry the key fact: yesterday he was fine and the change was sudden."
      ],
      [
        "Delirium from a urinary tract infection",
        false,
        "That is your diagnosis and interpretation. It belongs in the assessment, not in the chief complaint."
      ],
      [
        "Yesterday he was fine, and since last night he has been confused and barely drinks.",
        false,
        "A paraphrase in English loses the informant's words. Quote the Spanish and add a translation in parentheses if your service requires it."
      ]
    ]
  },
  "domains": {
    "appearance": {
      "obs": "An older man, thin built, in a hospital gown, stubble on his face. Gray hair uncombed. No glasses. Skin dry, lips cracked. Picks at the sheet and keeps looking at the window. Looks his age.",
      "ans": {
        "0": ["(mirando a la ventana) ¿Quién es usted?", "(looking at the window) Who are you?"],
        "1": ["Siéntese, doctora, aquí. Papá, es la doctora, viene a ayudarlo.", "Sit here, doctor. Dad, it's the doctor, she's here to help you.", "Lety (daughter)"]
      },
      "need": ["Adult male", "Older adult", "Thin built", "Fairly kempt"],
      "wrong": {
        "Well kempt": "Stubble, uncombed hair and a hospital gown after a night of confusion.",
        "Unkempt": "He is clean, and the stubble and hair are what you expect after a night in the hospital. Care for him is not neglected.",
        "Poor hygiene": "Nothing suggests poor hygiene. Dry lips and skin are signs of dehydration.",
        "Looks older than stated age": "He looks his age."
      },
      "doc": "78-year-old man, thin built, in a hospital gown, stubble, hair uncombed; fairly kempt; dry skin and cracked lips (dehydration); no glasses; picks at the sheet, keeps looking at the window",
      "why": "Write the signs that point to a medical cause: dry lips and skin. Write that he has no glasses, because poor vision and a strange room make delirium worse, and ask Lety to bring them. When he asks who you are, it is a sign of his confusion and not of rudeness. Give your name and role slowly, every time."
    },
    "psychomotor": {
      "obs": "Restless: picks at the sheet, pulls at the blanket, starts to sit up and look toward the window. Moves his hands without a clear purpose. No tremor.",
      "ans": {
        "0": ["Desde anoche no está tranquilo, doctora. Se quiere levantar y dice que tiene que ir a la milpa.", "Since last night he hasn't been calm, doctor. He wants to get up and says he has to go to the cornfield.", "Lety (daughter)"]
      },
      "need": ["Restless"],
      "ok": ["Psychomotor agitation"],
      "wrong": {
        "No psychomotor agitation or retardation": "He picks at the sheet and tries to get up.",
        "Psychomotor retardation": "Delirium can also be quiet and slowed (hypoactive), but he is restless.",
        "Tremor": "No tremor is seen.",
        "Abnormal involuntary movements": "None are seen."
      },
      "doc": "Restless: picks at the sheet, pulls at the blanket, tries to get up, looks at the window; daughter reports restlessness since last night; no tremor or abnormal movements",
      "why": "Picking at the sheet and restlessness fit delirium. Delirium can also be quiet, with a very sleepy, slow patient, and that form is missed more often. Safety first: a low bed, a call light he can reach and someone near. Avoid restraints, which usually make delirium worse."
    },
    "attitude": {
      "obs": "Polite and willing to answer, but he is easily pulled away by what he sees at the window, and he looks at you for a moment and then away. He accepts Lety's hand and your questions without anger.",
      "ans": {
        "0": ["Jesús me pusieron, pero todos me dicen Don Chuy.", "They named me Jesús, but everybody calls me Don Chuy."],
        "1": ["Español, pues. ¿Qué otra cosa voy a hablar?", "Spanish, of course. What else am I going to speak?"]
      },
      "need": ["Cooperative", "Poor eye contact"],
      "ok": ["Fair eye contact"],
      "wrong": {
        "Uncooperative": "He answers and accepts help. Being distracted is not refusing.",
        "Guarded": "He is open and polite. He is not hiding anything.",
        "Suspicious": "He is confused, not distrustful.",
        "Hostile": "He is gentle with you and with Lety.",
        "Irritable": "He is puzzled, not irritable.",
        "Overfamiliar": "He is polite and uses usted.",
        "Good eye contact": "He looks away repeatedly, toward the window."
      },
      "doc": "Cooperative and polite but distractible; poor eye contact, repeatedly looks toward the window; asks to be called Don Chuy; speaks Spanish",
      "why": "Poor eye contact here comes from inattention, not from shyness or distrust. Ask what he wants to be called and use \"Don Chuy\" with usted. His courtesy is useful: keep your tone calm and your sentences short."
    },
    "mood": {
      "obs": "Mood cannot be assessed reliably. His affect changes quickly: cheerful when he talks about his compadre, frightened when he points at the window, then puzzled and annoyed when Lety asks him to lie back.",
      "ans": {
        "0": ["¿Cómo me siento? Pues... aquí, esperando a mi compadre. Ya se tardó.", "How do I feel? Well... here, waiting for my compadre. He's late."],
        "1": ["¿Qué semanas? Ya vamos a cosechar, mija.", "Which weeks? We're about to harvest, mija."],
        "2": ["No sé, mija. Pregúntele a mi compadre.", "I don't know, mija. Ask my compadre."]
      },
      "need": ["Unable to assess mood", "Labile affect"],
      "wrong": {
        "Anxious mood": "He looks frightened when he points at the window, but that is affect. He cannot tell you how he has been feeling, so do not name a mood for him.",
        "Euthymic mood": "He cannot say how he feels, and his feelings change within minutes.",
        "Sad mood": "Nothing in his words or face shows sadness. Depression cannot be judged until the delirium clears.",
        "Euphoric mood": "He is cheerful for a moment about his compadre, but it does not last.",
        "Irritable mood": "He is annoyed for a moment, not irritable throughout.",
        "Flat affect": "His face changes with what he sees.",
        "Blunted affect": "His face changes with what he sees.",
        "Restricted affect": "His affect is not narrow. It swings.",
        "Full range affect": "It moves, but quickly and without a clear reason, which is labile.",
        "Incongruent affect": "His feelings fit what he thinks he sees, even if it is not there."
      },
      "doc": "Mood not reliably assessable (answers about waiting for his compadre and the harvest; cannot rate it). Affect labile: cheerful, frightened and annoyed within minutes; fits what he thinks he sees",
      "why": "Mood is what the patient reports, and he cannot report it today. Pick \"Unable to assess mood\", record the affect you can observe, which is labile, and write the reason in the note: delirium. Do not diagnose depression or anxiety now. Ask again once he is clear. His answers about the compadre and the harvest are the same confusion you will see in the next domains."
    },
    "speech": {
      "obs": "Spontaneous, but the sentences break off and restart. His voice rises when he points at the window and drops when he talks about the milpa. Words are clear. Short, fragmented phrases, mildly disorganized.",
      "ans": {
        "0": ["¡Mire, mire! Están ahí, en la ventana... Pues yo no sé qué hacen ahí tan tarde. A ver, ¿ya llegó mi compadre? Hay que ir a ver la milpa.", "Look, look! They're there, at the window... Well, I don't know what they're doing there so late. Let's see, has my compadre arrived? We have to go see the cornfield."]
      },
      "need": ["Spontaneous", "Loud volume"],
      "wrong": {
        "Non-spontaneous (answers only when asked)": "He speaks on his own, without being asked.",
        "Poverty of speech": "He says a lot.",
        "Soft volume": "His voice rises when he points at the window.",
        "Adequate volume": "His voice is loud when he points at the window.",
        "Slow rate": "He is not slow.",
        "Rapid rate": "He is not pressured and his speech is not fast. The phrases are cut off, not rushed.",
        "Pressured": "His speech is fragmented, not driven."
      },
      "doc": "Spontaneous, louder when he points at the window; fragmented, mildly disorganized phrases that break off and restart; words clear; does not stay on one topic (window, compadre, milpa)",
      "why": "The form has no pick for fragmented or disorganized speech, so describe it in your note in words. Fluctuating speech that was normal yesterday points to delirium. Record what you hear, with a short quote."
    },
    "process": {
      "obs": "He moves from the children, to the compadre, to the cornfield, without finishing one thought. A question brings him back for a moment and he loses the thread again.",
      "ans": {
        "0": ["Pues... yo vine con mi hija, no, estaba en la milpa... la milpa está bien seca, ¿ya llegó el agua? Y los niños, mire, quieren entrar.", "Well... I came with my daughter, no, I was in the cornfield... the cornfield is really dry, has the water come yet? And the children, look, they want to come in."],
        "1": ["Que... a ver, ¿qué decía? Ah, que no hay quien me ayude con la cosecha.", "That... let's see, what was I saying? Oh, that there's nobody to help me with the harvest."]
      },
      "need": ["Tangential"],
      "wrong": {
        "Linear": "His thoughts jump from one topic to another.",
        "Goal-directed": "He does not reach the point of the question.",
        "Circumstantial": "He does not give detail and then return to the point. He drifts away from it.",
        "Loose associations": "Each phrase still links to the one before (water, cornfield, harvest). The links are weak but visible, so tangential fits better.",
        "Flight of ideas": "He is not fast or pressured.",
        "Thought blocking": "He loses the thread but does not stop suddenly."
      },
      "doc": "Tangential: moves from the children to his compadre to the cornfield and does not reach the point of a question (\"¿qué decía?\"); cannot keep the thread for long",
      "why": "The thread is lost because he cannot keep his attention, and that is the core problem in delirium. Compare it with dementia, where attention is usually kept in the early stages. If you can, test attention with a simple task, such as the days of the week backward from Sunday, and record that he could not do it."
    },
    "perception": {
      "obs": "Looks and points at the window, speaks to what he sees, and reaches toward it. Not responding to voices, only to what he sees.",
      "ans": {
        "0": ["No, voces no. Nomás los niños, ahí en la ventana.", "No, not voices. Just the children, there at the window."],
        "1": ["No, nadie me habla. Los niños nomás miran.", "No, nobody talks to me. The children just look."],
        "2": ["No son espíritus, mija. Son niños. Ahí están, ¿no los ve?", "They're not spirits, mija. They're children. There they are, don't you see them?"],
        "3": ["No oigo ninguna voz. Los niños no dicen nada.", "I don't hear any voice. The children don't say anything."],
        "4": ["No, nadie me manda nada.", "No, nobody orders me to do anything."]
      },
      "key": [2],
      "need": ["Visual hallucinations", "Responding to internal stimuli"],
      "wrong": {
        "Denies perceptual disturbances": "He sees children at the window who are not there.",
        "Auditory hallucinations": "He says he hears no voices. What he reports is visual.",
        "Command auditory hallucinations": "No voice gives him orders.",
        "Tactile hallucinations": "He does not describe unusual sensations on his skin.",
        "Not responding to internal stimuli": "He looks at the window and speaks to what he sees."
      },
      "ev": {
        "find": "Visual hallucinations",
        "opts": [
          ["\"No son espíritus, mija. Son niños. Ahí están, ¿no los ve?\"", true],
          ["\"No oigo ninguna voz. Los niños no dicen nada.\"", false],
          ["\"No, nadie me manda nada.\"", false]
        ],
        "why": "He insists the children are real and asks you whether you see them, which is how he shows the hallucination. His other answers deny voices and orders, so they do not describe the finding in the same way. Visual hallucinations are typical in delirium."
      },
      "doc": "Visual hallucinations: sees children at the window, speaks to them and reaches toward them; denies voices and commands; responding to internal stimuli",
      "why": "Ask about voices too, in simple words, but expect visual hallucinations in delirium. Do not argue (\"no hay niños\") and do not agree. Say that you do not see them but that you can see he is frightened, and that he is safe. Keep the room lit and calm."
    },
    "content": {
      "ans": {
        "0": ["¿Hacerme daño? No, mija. Nomás quiero que venga mi compadre.", "Harm me? No, mija. I just want my compadre to come."],
        "1": ["No, nadie me sigue.", "No, nobody follows me."],
        "2": ["No sé qué me dan, pero tengo mucha sed.", "I don't know what they give me, but I'm very thirsty."],
        "3": ["Pues aquí estoy en la milpa, ¿no? ¿Cómo no voy a estar seguro?", "Well, here I am in the cornfield, aren't I? How could I not be sure?"],
        "4": ["A ver... ¿usted dice que no estoy en la milpa? Pues... no sé, a lo mejor no.", "Let's see... are you saying I'm not in the cornfield? Well... I don't know, maybe not."],
        "5": ["¿Culpa? No, de nada.", "Guilt? No, of nothing."],
        "6": ["No sé qué me pasa. A lo mejor es el calor.", "I don't know what's wrong with me. Maybe it's the heat."]
      },
      "key": [3, 4],
      "need": ["No delusions elicited"],
      "wrong": {
        "Persecutory delusions": "He does not think anyone wants to harm him or follows him.",
        "Delusions of reference": "No sign of it.",
        "Guilt or worthlessness (not delusional)": "He says he feels no guilt.",
        "Preoccupation with ___": "He has no theme that keeps coming back, except what he sees and where he thinks he is."
      },
      "ev": {
        "find": "No delusions elicited",
        "opts": [
          ["\"A ver... ¿usted dice que no estoy en la milpa? Pues... no sé, a lo mejor no.\"", true],
          ["\"Pues aquí estoy en la milpa, ¿no? ¿Cómo no voy a estar seguro?\"", false],
          ["\"No, nadie me sigue.\"", false]
        ],
        "why": "When you offer another view, he considers it (\"a lo mejor no\"). A delusion does not give way like that. His mistaken sense of place is disorientation. It makes him sure at first, but it is not a fixed false belief."
      },
      "doc": "No delusions elicited; believes he is in the cornfield in Michoacán, but accepts another view when offered (\"a lo mejor no\"), so this is disorientation; no persecutory ideas; no guilt; wants his compadre to come",
      "why": "In delirium, false ideas about place or people are common, and they change when you gently correct them, unlike a fixed delusion. Do not argue, and do not take his answers as psychosis. The problem to treat is the medical cause."
    },
    "safety": {
      "obs": "Surprised by the questions. No sign of hopelessness. He answers each one briefly.",
      "ans": {
        "0": ["¿Que no vale la pena vivir? No, mija, ¿por qué dice eso? Yo estoy bien.", "That life isn't worth living? No, mija, why do you say that? I'm fine."],
        "1": ["No.", "No."],
        "2": ["¿Matarme? ¡No, no, no! Dios me libre.", "Kill myself? No, no, no! God forbid."],
        "3": ["No.", "No."],
        "4": ["No.", "No."],
        "5": ["¿A quién? No, yo soy tranquilo. Nunca he peleado con nadie.", "Whom? No, I'm a peaceful man. I've never fought with anyone."]
      },
      "key": [0, 2],
      "need": ["Denies suicidal ideation", "Denies homicidal ideation"],
      "wrong": {
        "Passive death wish": "He says life is worth living and that he is fine.",
        "Active suicidal ideation, no plan": "He is shocked by the question.",
        "Active suicidal ideation with plan": "No plan and no intent.",
        "Homicidal ideation toward ___": "He says he has never fought with anyone and has no wish to hurt anyone."
      },
      "doc": "Denies suicidal ideation, plan and intent; denies homicidal ideation; no aggression on the unit; answers limited in reliability by delirium, to repeat when clear",
      "why": "Ask directly, even in delirium. An older man who lives alone and is frightened is in a higher-risk group. His answers are only partly reliable while he is confused, so repeat the questions when he is clear. Restlessness in delirium is not hostility. His daughter's report that he is a peaceful man helps."
    },
    "orientation": {
      "ans": {
        "0": ["Hoy es domingo, ¿no? Hay que ir a misa. ¿Ya llegó mi compadre?", "Today is Sunday, isn't it? We have to go to Mass. Has my compadre arrived?"],
        "1": ["En Michoacán, en la milpa.", "In Michoacán, in the cornfield."],
        "2": ["Usted es una doctora, ¿no? Me dijo hace rato. Y esta es mi hija Lety.", "You're a doctor, right? You told me a while ago. And this is my daughter Lety."]
      },
      "need": ["Disoriented to time", "Disoriented to place"],
      "wrong": {
        "Oriented to 3 spheres": "He gives the wrong day and thinks he is in a cornfield in Michoacán.",
        "Disoriented to person": "He knows his daughter, and he remembers that you are a doctor after you told him. Orientation to person is kept."
      },
      "ev": {
        "find": "Disoriented to place",
        "opts": [
          ["\"En Michoacán, en la milpa.\"", true],
          ["\"Hoy es domingo, ¿no? Hay que ir a misa. ¿Ya llegó mi compadre?\"", false],
          ["\"Usted es una doctora, ¿no? Me dijo hace rato. Y esta es mi hija Lety.\"", false]
        ],
        "why": "He names a cornfield in Michoacán when he is in a hospital, so the answer to where we are shows the disorientation to place. His answer about the day shows disorientation to time. His answer about you shows that he keeps orientation to person."
      },
      "doc": "Disoriented to time (says Sunday) and to place (thinks he is in a cornfield in Michoacán); oriented to person (knows Lety, remembers that the interviewer is a doctor); attention impaired: cannot say the days of the week backward from Sunday",
      "why": "Disorientation to time and place with attention that cannot be kept is the core of delirium. The form has no field for attention, so write it here. Test it the same way each day: the days of the week backward from Sunday. The change from yesterday, when he was oriented and chatted, is what separates delirium from dementia."
    },
    "insight": {
      "ans": {
        "0": ["¿Enfermo yo? No, yo estoy bien. Lo que pasa es que no encuentro a mi compadre.", "Me, sick? No, I'm fine. The thing is I can't find my compadre."],
        "1": ["Mi hija... no sé. Dijo que me iba a traer a descansar.", "My daughter... I don't know. She said she was going to bring me to rest."],
        "2": ["¿Medicina? Yo no necesito. Ya tomo la de la presión.", "Medicine? I don't need any. I already take the one for blood pressure."]
      },
      "need": ["Poor", "Grade 1: complete denial"],
      "wrong": {
        "Good": "He does not know he is ill or that his thinking is affected.",
        "Fair": "He does not see that anything is wrong.",
        "Grade 2: slight awareness": "He says he is fine.",
        "Grade 3: blames others/external factors": "He does not blame anyone. He simply does not know he is ill.",
        "Grade 4: aware, cause unknown in self": "He is not aware.",
        "Grade 5: intellectual insight": "He has none.",
        "Grade 6: true emotional insight": "He has none."
      },
      "ev": {
        "find": "Grade 1: complete denial",
        "opts": [
          ["\"¿Enfermo yo? No, yo estoy bien. Lo que pasa es que no encuentro a mi compadre.\"", true],
          ["\"Mi hija... no sé. Dijo que me iba a traer a descansar.\"", false],
          ["\"¿Medicina? Yo no necesito. Ya tomo la de la presión.\"", false]
        ],
        "why": "Asked whether he is sick, he says he is fine and moves to his compadre. That shows he does not see any problem. The other answers show confusion about why he is here and about medicine, but the first question is the one that tests awareness of illness."
      },
      "doc": "Poor (grade 1): does not know he is ill (\"yo estoy bien\"); cannot say why he is here (\"mi hija dijo que me iba a traer a descansar\"); does not think he needs medicine",
      "why": "Lack of insight in delirium comes from the confusion, and it is expected. It is not denial or stubbornness. Do not ask him to accept a diagnosis now. Explain in short sentences where he is and that he is being cared for, and give Lety the explanation. Insight usually returns as the delirium clears."
    },
    "impulse": {
      "ans": {
        "0": ["No, yo soy tranquilo. Nunca me enojo así.", "No, I'm a peaceful man. I never get angry like that."],
        "1": ["Nunca, mija. Yo nunca he pegado a nadie.", "Never, mija. I've never hit anyone."]
      },
      "need": ["Good impulse control"],
      "wrong": {
        "Fair impulse control": "No anger, aggression or risky acts in the history or in the interview. Restlessness from confusion is not poor impulse control.",
        "Poor impulse control": "No anger, aggression or risky acts in the history or in the interview. Restlessness from confusion is not poor impulse control."
      },
      "doc": "Good impulse control: no aggression on the unit or in the history; restless and tries to get up because he is confused, not because he is angry",
      "why": "Base this on the history and on what you see. Trying to get out of bed to go to the milpa is a safety problem (a fall risk), not poor impulse control. Plan for it with a low bed, a bed alarm if your unit uses one, and a familiar person nearby. Follow your unit's policy."
    },
    "judgment": {
      "ans": {
        "0": ["¿Un sobre? Se lo llevo a mi compadre.", "An envelope? I take it to my compadre."],
        "1": ["Pues... no sé. Yo me quedo sentado hasta que acabe la película.", "Well... I don't know. I stay seated until the movie is over."]
      },
      "need": ["Poor", "Impaired test judgment", "Impaired social judgment"],
      "wrong": {
        "Good": "He cannot give safe answers, and he tries to get up and leave to go to the cornfield.",
        "Fair": "His answers are not sensible. He does not recognize any danger.",
        "Intact test judgment": "He would give the sealed envelope to his compadre, and he would stay seated in a smoke-filled theater.",
        "Intact social judgment": "He tries to get up and leave a hospital bed without help, and he does not know where he is."
      },
      "doc": "Poor: impaired test judgment (would take the sealed envelope to his compadre; would stay seated in a smoky theater) and impaired social judgment (tries to get up and go to the cornfield); expected to improve as the delirium clears",
      "why": "Judgment is poor now because his attention and orientation are poor. It is not a lasting finding, and it will be reviewed when he is clear. Capacity to decide depends on the moment, and Lety will help with consent in the meantime, following your hospital's policy."
    }
  }
}
]);
