/* Admission MSE practice case: Doña Carmen (Alzheimer's dementia with night wandering and a theft belief, inpatient unit, admission evening). Same patient as the case simulation and the discharge case of the same id, earlier in the stay.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Appends to window.PSYCH_MSE_CASES. Shape as in psych-mse-cases.js. Medication examples are teaching examples only.
   The clinician uses usted with Doña Carmen, Rubén and Paty. The family is from Jalisco ("mi amá" = my mom, "mijo" = my son). Doña Carmen's answers are her own; answers from her son carry a third element naming the speaker.
   Crisis line is 988 (oprima el 2 para español); emergency 911. */
window.PSYCH_MSE_CASES = (window.PSYCH_MSE_CASES || []).concat([
{
  "id": "dona-carmen",
  "title": "Doña Carmen on admission",
  "level": "B2",
  "speaker": "Doña Carmen",
  "dx": "Major neurocognitive disorder due to Alzheimer's disease, moderate, with behavioral disturbance (persecutory belief of theft, night wandering); delirium judged unlikely",
  "form": "",
  "setting": "Admitting section, early evening. Doña Carmen, 81, a retired seamstress, widowed, born in Jalisco, sits with her handbag on her lap. Her son Rubén, 55, and his wife Paty, 52, her main carer, have brought her after two months of night wandering and of saying that Paty steals from her. A nurse sits with Doña Carmen while you speak with the family. Use usted with all three. A qualified interpreter is available if you need one for consent or teaching.",
  "chart": [
    "Forgetfulness for about four years, slowly worse. Alzheimer's disease diagnosed by a neurologist two years ago; she takes donepezil every morning (teaching example: 5 mg). No sudden change.",
    "For two months: says Paty steals her purse and money, gets up at night and packs a bag to go to \"la casa de mi mamá\" in Jalisco, worse in the late afternoon and evening. Three nights ago she left the house alone at 3 a.m. and a neighbor found her two blocks away. Two nights ago she pushed Paty when stopped at the door (no injury).",
    "Emergency department: no fever, urine and blood tests normal, no new medicines, no acute change in attention. Delirium judged unlikely. Widowed, lives with Rubén and Paty. No known substance use. No earlier psychiatric admission."
  ],
  "cc": {
    "ask": "collateral:1",
    "ans": [
      "Doctor, desde hace como dos meses mi amá se levanta en la noche, hace su maleta y dice que se va a la casa de su mamá, allá en Jalisco. Hace tres noches se salió sola a las tres de la mañana.",
      "Doctor, for about two months my mom has been getting up at night, packing her suitcase, and saying she's going to her mother's house back in Jalisco. Three nights ago she went out alone at three in the morning.",
      "Rubén (son)"
    ],
    "opts": [
      [
        "\"Desde hace como dos meses mi amá se levanta en la noche, hace su maleta y dice que se va a la casa de su mamá, allá en Jalisco. Hace tres noches se salió sola a las tres de la mañana.\"",
        true,
        "The form records the chief complaint in the informant's own words, in Spanish, in quotation marks, and says who gave it. Here it is her son. With dementia the history comes mostly from the family, but give Doña Carmen her own chance to say what bothers her."
      ],
      [
        "Alzheimer's dementia with night wandering and paranoid ideas about her carer",
        false,
        "That is your diagnosis and interpretation. It belongs in the assessment, not in the chief complaint."
      ],
      [
        "For two months she has been getting up at night to pack her bag, and three nights ago she went out alone at 3 a.m.",
        false,
        "A paraphrase in English loses the informant's words. Quote the Spanish and add a translation in parentheses if your service requires it."
      ]
    ]
  },
  "domains": {
    "appearance": {
      "obs": "An older woman, thin built, in her own clothes: a skirt, a cardigan buttoned one button off, and old but clean shoes. Gray hair combed back, a little loose. Her handbag stays on her lap and she holds it with both hands. Looks her age.",
      "ans": {
        "0": ["Buenas noches, joven. ¿Usted es el que me va a atender?", "Good evening, young man. Are you the one who is going to see me?"],
        "1": ["¿Aquí? Ay, gracias, mijo. Es que ando con mi bolsa, ¿ve?", "Here? Oh, thank you, mijo. I'm carrying my bag, see?"]
      },
      "need": ["Adult female", "Older adult", "Thin built", "Fairly kempt"],
      "wrong": {
        "Well kempt": "The cardigan is buttoned wrong and her hair is loose. She dressed with little help.",
        "Unkempt": "Her clothes are clean and her hair is combed. Only the buttons are off.",
        "Poor hygiene": "Nothing suggests poor hygiene.",
        "Looks older than stated age": "She looks about her age."
      },
      "doc": "81-year-old woman, thin built, in her own clothes, cardigan buttoned wrong, hair combed but a little loose; fairly kempt; holds her handbag on her lap; looks her age",
      "why": "A cardigan buttoned wrong is a small, kind detail to record: it shows she dressed without help and made a mistake, which fits her dementia. Call her \"Doña Carmen\" and use usted from your first word. Her handbag is not a problem to take away: it holds what matters to her."
    },
    "psychomotor": {
      "obs": "Gets up twice during the interview and goes toward the door, saying she has to leave. Sits again when the nurse speaks to her. Plucks at the handbag clasp. No tremor and no unusual movements.",
      "ans": {
        "0": ["De la tarde para la noche no se está quieta, doctor. Se levanta, camina, abre los cajones, hace la maleta.", "From the afternoon into the night she can't stay still, doctor. She gets up, walks around, opens drawers, packs her suitcase.", "Rubén (son)"]
      },
      "need": ["Restless"],
      "ok": ["Psychomotor agitation"],
      "wrong": {
        "No psychomotor agitation or retardation": "She gets up twice for the door and plucks at her clasp. That is restlessness.",
        "Psychomotor retardation": "She is not slowed. She is up and walking.",
        "Tremor": "No tremor is seen.",
        "Abnormal involuntary movements": "None are seen."
      },
      "doc": "Restless: gets up twice toward the door, plucks at the clasp of her handbag; son reports restlessness and packing from the afternoon into the night; no tremor or abnormal movements",
      "why": "Restlessness that rises toward evening is common in dementia (sundowning), but it is also a sign of delirium, pain, a full bladder or hunger, so look at the whole picture. Use your own observation and the family's report together. Walking with her to the door can calm her better than telling her to sit."
    },
    "attitude": {
      "obs": "Polite and friendly to you, a little formal, calls you \"joven\" and \"mijo\". Looks at your face when you talk. When Paty comes into her view she goes cold, turns away and says nothing.",
      "ans": {
        "0": ["Carmen. Doña Carmen, mijo. Así me dicen todos.", "Carmen. Doña Carmen, mijo. That's what everybody calls me."],
        "1": ["Español, mijo. ¿Qué otra cosa voy a hablar?", "Spanish, mijo. What else am I going to speak?"]
      },
      "need": ["Cooperative", "Suspicious", "Good eye contact"],
      "wrong": {
        "Uncooperative": "She answers politely and stays for the interview.",
        "Guarded": "She is open with you. Her distrust is aimed at Paty, not at the interview.",
        "Hostile": "She is cold and silent with Paty, not hostile.",
        "Irritable": "She is courteous with you.",
        "Overfamiliar": "\"Joven\" and \"mijo\" are a warm, old-fashioned way of speaking to a younger person, not overfamiliarity.",
        "Fair eye contact": "She looks at your face as she talks.",
        "Poor eye contact": "She looks at your face as she talks."
      },
      "doc": "Cooperative, courteous and friendly toward the interviewer; suspicious and cold toward her daughter-in-law (turns away, silent); good eye contact; prefers to be called Doña Carmen",
      "why": "Record who the suspicion is aimed at: it fits the theft belief and separates it from a general mistrust of staff. Ask what she wants to be called (Doña Carmen) and use it. The change in her manner when Paty appears is useful for your plan: see her and Paty separately, and do not argue about it."
    },
    "mood": {
      "obs": "Pleasant and smiling with you, then anxious and tearful when she says she has to go home. Brightens when you say her name. Her feelings match what she is talking about.",
      "ans": {
        "0": ["Preocupada, mijo, porque ya me tengo que ir. Mi mamá me está esperando.", "Worried, mijo, because I have to go now. My mother is waiting for me."],
        "1": ["Pues... bien. Nomás me molesta que me quitan mis cosas.", "Well... fine. It just bothers me that they take my things."],
        "2": ["¿Del uno al diez? Un ocho, si me dejan ir a mi casa.", "From one to ten? An eight, if they let me go home."]
      },
      "quote": "Preocupada, mijo, porque ya me tengo que ir. Mi mamá me está esperando. (Worried, mijo, because I have to go now. My mother is waiting for me.)",
      "need": ["Anxious mood", "Congruent affect"],
      "ok": ["Full range affect"],
      "wrong": {
        "Sad mood": "She says \"preocupada\" and rates her mood as high, if she may go home. Ask about low mood in other ways too, because depression is common with dementia.",
        "Euthymic mood": "She is worried about leaving and about her things.",
        "Irritable mood": "She is courteous with you. She is bothered by the missing things, not irritable in general.",
        "Euphoric mood": "Nothing suggests an elevated mood.",
        "Flat affect": "Her face changes: smiling, then worried, then tearful.",
        "Blunted affect": "Her face changes: smiling, then worried, then tearful.",
        "Labile affect": "Her feelings move with what she is talking about. They are not sudden swings without a reason.",
        "Incongruent affect": "Her worried face fits what she says."
      },
      "ev": {
        "find": "Anxious mood",
        "opts": [
          ["\"Preocupada, mijo, porque ya me tengo que ir. Mi mamá me está esperando.\"", true],
          ["\"¿Del uno al diez? Un ocho, si me dejan ir a mi casa.\"", false],
          ["\"Pues... bien. Nomás me molesta que me quitan mis cosas.\"", false]
        ],
        "why": "Asked how she feels right now, she says she is worried and explains why. The rating of eight is conditional (\"si me dejan ir a mi casa\"), so it does not describe her mood. \"Bien\" about the last two weeks is followed by a complaint, which shows she does not feel fine."
      },
      "doc": "\"Preocupada, mijo, porque ya me tengo que ir. Mi mamá me está esperando.\" (Worried, mijo, because I have to go now. My mother is waiting for me.) Anxious mood; says 8 out of 10 \"si me dejan ir a mi casa\". Affect pleasant, anxious and tearful when she speaks of going home; congruent",
      "why": "Quote her words, because her worry belongs to her inner world, where her mother is waiting. A rating scale of one to ten can be hard with dementia, so record what she says and notice that her answer has a condition. Pay attention to tearfulness and low mood over the days, since depression is common in dementia and can look like irritability or withdrawal."
    },
    "speech": {
      "obs": "Speaks slowly, with pauses while she looks for words (\"la cosa para... el dedal\"). Gives long answers once she starts and does not stop on her own. Adequate volume. Clear, polite phrases.",
      "ans": {
        "0": ["Pues yo estaba aquí en el taller... tengo un pedido de vestidos que entregar mañana, y me falta coser... ¿cómo se llama la cosa para... para el dedo? El dedal. Eso. Y mi mamá me espera, y ya es tarde.", "Well, I was here in the shop... I have an order of dresses to deliver tomorrow, and I still have to sew... what's the thing for... for the finger? The thimble. That's it. And my mother is waiting for me, and it's late."]
      },
      "need": ["Spontaneous", "Slow rate", "Adequate volume"],
      "wrong": {
        "Non-spontaneous (answers only when asked)": "She talks on her own and goes on at length.",
        "Poverty of speech": "She says a lot.",
        "Rapid rate": "Her speech is slow.",
        "Pressured": "She is slow, not pressured.",
        "Soft volume": "Her volume is adequate.",
        "Loud volume": "Her volume is adequate."
      },
      "doc": "Spontaneous, slow rate with word-finding pauses (\"la cosa para el dedo... el dedal\"), adequate volume; describes an order of dresses to deliver tomorrow at the shop, which is not true now (confabulation)",
      "why": "Word-finding pauses are common in Alzheimer's disease. Wait, and do not finish her sentences. Her account of a sewing order for tomorrow comes from her past work and is not a lie. Write it down and do not correct it. The whole picture of her speech helps separate dementia from delirium: slow, with pauses, but clear and attentive."
    },
    "process": {
      "obs": "Her sentences go from the shop to the order to the dress to her mother, with a lot of detail, and she takes a long way to reach the point. When asked what she means, she answers politely but not directly.",
      "ans": {
        "0": ["Pues yo estaba aquí en el taller... tengo un pedido de vestidos que entregar mañana, y me falta coser... ¿cómo se llama la cosa para... para el dedo? El dedal. Eso. Y mi mamá me espera, y ya es tarde.", "Well, I was here in the shop... I have an order of dresses to deliver tomorrow, and I still have to sew... what's the thing for... for the finger? The thimble. That's it. And my mother is waiting for me, and it's late."],
        "1": ["Pues que mi mamá me espera, y ya es tarde, y tengo que llegar antes de que oscurezca, porque la casa está lejos, allá en el rancho... ¿cómo se llama? ...Jalisco, sí.", "Well, that my mother is waiting for me, and it's late, and I have to get there before it gets dark, because the house is far away, out at the ranch... what's it called? ...Jalisco, yes."]
      },
      "need": ["Circumstantial"],
      "ok": ["Tangential"],
      "wrong": {
        "Linear": "She takes a long way, with extra detail, to reach her point.",
        "Goal-directed": "She loses the direct line to her point.",
        "Loose associations": "She eventually comes back to the question, and each idea follows from the last.",
        "Flight of ideas": "Her thinking is not fast or jumping.",
        "Thought blocking": "She pauses to find words but her thought does not stop suddenly.",
        "Neologisms": "She uses ordinary words and searches for them."
      },
      "doc": "Circumstantial: takes a long way, with extra detail (shop, order, dress, mother, the ranch), but eventually reaches her point; word-finding pauses; content tied to her past",
      "why": "Circumstantial thinking is common in moderate dementia, with word-finding gaps and detail from the past. Her content comes from the years when she sewed and when her mother was alive. Do not take the content as the finding. Judge the process by how she gets to the point."
    },
    "perception": {
      "ans": {
        "0": ["No, mijo. Nadie me habla.", "No, mijo. Nobody talks to me."],
        "1": ["¿Susurrar? No.", "Whisper? No."],
        "2": ["¡Ay, no! Ave María Purísima.", "Oh, no! Hail Mary Most Pure."],
        "3": ["No oigo ninguna voz, mijo.", "I don't hear any voice, mijo."],
        "4": ["No, nadie me manda.", "No, nobody orders me around."]
      },
      "key": [0, 2],
      "need": ["Denies perceptual disturbances", "Not responding to internal stimuli"],
      "wrong": {
        "Auditory hallucinations": "She says nobody speaks to her and she hears no voices.",
        "Visual hallucinations": "She does not see anything unusual.",
        "Command auditory hallucinations": "She hears no voice that orders her.",
        "Responding to internal stimuli": "She attends to you and to the nurse and does not talk to anyone who is not there."
      },
      "doc": "Denies auditory and visual hallucinations; not responding to internal stimuli; no perceptual disturbance elicited",
      "why": "Ask every patient with dementia in plain words. Visual hallucinations are more common in some dementias and in delirium, so a sudden change in perception would be a reason to look again for delirium. Her \"Ave María Purísima\" is a typical way to answer the question about spirits and is not a finding."
    },
    "content": {
      "ans": {
        "0": ["Daño no. Pero me agarran mis cosas. Esa muchacha, Paty, me desaparece el monedero.", "Not harm. But they take my things. That girl, Paty, makes my purse disappear."],
        "1": ["No, nadie me sigue.", "No, nobody follows me."],
        "2": ["En la comida no. Pero el dinero sí me lo agarran.", "Not in my food. But they do take my money."],
        "3": ["Segurísima, mijo. Yo lo guardo en el cajón de mi máquina de coser y al otro día ya no está.", "Totally sure, mijo. I put it in the drawer of my sewing machine and the next day it's gone."],
        "4": ["No, ¿qué otra explicación va a haber? Alguien se lo lleva. Tiene que ser ella.", "No, what other explanation could there be? Someone takes it. It has to be her."],
        "5": ["¿Yo culpable? ¡Ni que hubiera hecho algo malo!", "Me, guilty? As if I had done something wrong!"],
        "6": ["Pues que me quieren dejar sin nada.", "Well, that they want to leave me with nothing."]
      },
      "key": [3, 4],
      "need": ["Persecutory delusions"],
      "ok": ["Preoccupation with ___"],
      "wrong": {
        "No delusions elicited": "She holds a fixed belief that Paty steals her purse and money, and she cannot see another explanation.",
        "Delusions of reference": "She does not say that things are about her. Her belief is about theft.",
        "Guilt or worthlessness (not delusional)": "She does not blame herself.",
        "Nihilistic delusions": "No sign of it."
      },
      "ev": {
        "find": "Persecutory delusions",
        "opts": [
          ["\"No, ¿qué otra explicación va a haber? Alguien se lo lleva. Tiene que ser ella.\"", true],
          ["\"Daño no. Pero me agarran mis cosas. Esa muchacha, Paty, me desaparece el monedero.\"", false],
          ["\"No, nadie me sigue.\"", false]
        ],
        "why": "A delusion is fixed. When you ask whether there could be another explanation, she says no and blames Paty again. Her first description tells you the content, and it is her certainty that makes it a delusion. Denying being followed shows the belief is limited to the theft."
      },
      "doc": "Persecutory delusion of theft: believes her daughter-in-law Paty takes her purse and money from the drawer of her sewing machine; fixed (\"tiene que ser ella\"); no other persecutory ideas (denies being followed or poisoned); does not blame herself",
      "why": "In dementia this kind of theft belief often starts when things are misplaced and can no longer be remembered. Do not argue and do not agree. In the interview, say something like \"debe ser muy preocupante no encontrar su monedero\", and offer to look together. The family can do the same at home, and a spare purse can help."
    },
    "safety": {
      "obs": "She answers each question quickly and seems surprised by them. No sign of low mood, hopelessness or intent. Her answer about hurting someone comes with a little indignation.",
      "ans": {
        "0": ["¡Ay, no, mijo! Dios me guarde. Yo quiero vivir muchos años.", "Oh, no, mijo! God forbid. I want to live many years."],
        "1": ["No, mijo.", "No, mijo."],
        "2": ["No, ¿cómo cree? Eso es pecado.", "No, how could you think so? That's a sin."],
        "3": ["¿Un plan de qué, mijo?", "A plan for what, mijo?"],
        "4": ["No.", "No."],
        "5": ["¿Yo? ¡Jamás! Yo nunca le he pegado a nadie.", "Me? Never! I've never hit anyone."]
      },
      "key": [0, 2, 5],
      "need": ["Denies suicidal ideation", "Denies homicidal ideation"],
      "wrong": {
        "Passive death wish": "She says she wants to live many years.",
        "Active suicidal ideation, no plan": "She says no, and that it is a sin.",
        "Active suicidal ideation with plan": "No plan and no intent.",
        "Homicidal ideation toward ___": "She says she has never hit anyone. The push at the door, reported by Paty, is not homicidal ideation. She does not remember it, so it is a risk to plan for."
      },
      "ev": {
        "find": "Denies homicidal ideation",
        "opts": [
          ["\"¿Yo? ¡Jamás! Yo nunca le he pegado a nadie.\"", true],
          ["\"¡Ay, no, mijo! Dios me guarde. Yo quiero vivir muchos años.\"", false],
          ["\"¿Un plan de qué, mijo?\"", false]
        ],
        "why": "The question about hurting someone else is answered by her denial that she has ever hit anyone. Her wish to live many years answers the question about her own life. Her family's report of the push does not match this answer, so record both."
      },
      "doc": "Denies suicidal ideation, plan and intent; denies homicidal ideation and says she has never hit anyone, but her family reports that she pushed her daughter-in-law two nights ago at the door (no injury); she does not recall it. Reliability of self-report limited by dementia",
      "why": "Ask her directly, in plain words, even if you expect \"no\". Depression and suicidal thoughts also occur in dementia. Her denial of ever hitting anyone does not match what the family saw. Do not call her a liar: she may truly not remember. Record both and plan for the risk: a calm approach at the door, a door alarm and a family member close by at night."
    },
    "orientation": {
      "ans": {
        "0": ["Pues hoy es... sábado, ¿no? El día de entregar los pedidos.", "Well, today is... Saturday, right? The day to deliver the orders."],
        "1": ["En el taller, mijo. ¿Dónde más? Ya me tengo que ir.", "In the shop, mijo. Where else? I have to go now."],
        "2": ["Usted es el joven que trabaja aquí, el que me ayuda con las telas. Y esa de allá es mi nuera.", "You're the young man who works here, the one who helps me with the fabrics. And that one over there is my daughter-in-law."]
      },
      "need": ["Disoriented to time", "Disoriented to place"],
      "wrong": {
        "Oriented to 3 spheres": "She thinks she is at her sewing shop on delivery day. She is not oriented to place or time.",
        "Disoriented to person": "She knows who she is and recognizes her family (she calls Paty her daughter-in-law). Taking you for a helper at the shop is a mistaken identity of the examiner. Write it in the details."
      },
      "ev": {
        "find": "Disoriented to place",
        "opts": [
          ["\"En el taller, mijo. ¿Dónde más? Ya me tengo que ir.\"", true],
          ["\"Pues hoy es... sábado, ¿no? El día de entregar los pedidos.\"", false],
          ["\"Usted es el joven que trabaja aquí, el que me ayuda con las telas. Y esa de allá es mi nuera.\"", false]
        ],
        "why": "She says she is in her sewing shop, so the answer to where we are shows the disorientation to place. Her answer about the day shows the disorientation to time. Her answer about you shows a mistaken identity, while she knows her family."
      },
      "doc": "Disoriented to time and place (thinks it is Saturday, delivery day, and that she is in her sewing shop); knows who she is and recognizes her daughter-in-law; takes the interviewer for a worker at the shop",
      "why": "Her answers fit her old life: the shop, delivery day, the fabrics. Orientation to person is kept for herself and her family. Do not correct her harshly. State where she is and who you are, in short sentences. The pattern of orientation, with a slow course and no sudden change, supports dementia over delirium. Test attention too (days of the week backward, or spelling a short word), and note any change from day to day."
    },
    "insight": {
      "ans": {
        "0": ["¿Yo enferma? Para nada, mijo. Yo estoy sanísima.", "Me sick? Not at all, mijo. I'm perfectly healthy."],
        "1": ["Pues no sé. Esa muchacha no me deja salir, y me trajeron aquí.", "Well, I don't know. That girl won't let me go out, and they brought me here."],
        "2": ["Yo ya me tomo mi pastilla de la memoria cada mañana, y mi memoria está muy bien.", "I already take my memory pill every morning, and my memory is just fine."]
      },
      "need": ["Poor", "Grade 1: complete denial"],
      "wrong": {
        "Good": "She denies that anything is wrong.",
        "Fair": "She does not recognize her illness or her need for care.",
        "Grade 2: slight awareness": "She says she is perfectly healthy.",
        "Grade 3: blames others/external factors": "She blames Paty for not letting her leave, but she does not recognize any illness at all. Grade 1 fits better.",
        "Grade 4: aware, cause unknown in self": "She is not aware that something is wrong.",
        "Grade 5: intellectual insight": "She has none.",
        "Grade 6: true emotional insight": "She has none."
      },
      "doc": "Poor (grade 1): denies any illness (\"yo estoy sanísima\"); takes her memory pill but says her memory is fine; says she is here because Paty will not let her go out",
      "why": "Poor insight is part of the dementia and not stubbornness. Do not try to convince her. Her insight is also not a test she can pass: loss of awareness of illness is common in Alzheimer's disease. It tells you the family will need to manage safety, because she cannot be asked to do it herself."
    },
    "impulse": {
      "ans": {
        "0": ["No, yo nunca me enojo. Nada más cuando me quitan mis cosas.", "No, I never get angry. Only when they take my things."],
        "1": ["Nunca, mijo.", "Never, mijo."]
      },
      "need": ["Poor impulse control"],
      "ok": ["Fair impulse control"],
      "wrong": {
        "Good impulse control": "She left the house alone at 3 a.m. and pushed Paty when stopped at the door. Her self-report says never, but the history does not."
      },
      "doc": "Poor impulse control (by history): left the house alone at 3 a.m. and pushed her daughter-in-law when stopped at the door; she denies anger and does not recall the push; calm and courteous in the interview",
      "why": "Base this on the history and on what you see, not only on her answer. She is calm today, but the push and the walk at night are the risks you need to plan for. They come from fear and confusion, not from bad character. Explain it that way to Paty, who is hurt and afraid."
    },
    "judgment": {
      "ans": {
        "0": ["Me lo quedo. A ver qué trae, ¿no?", "I keep it. Let's see what it has, right?"],
        "1": ["¿En el cine? Pues no sé, mijo. Yo ya me voy, que mi mamá me espera.", "In the movie theater? Well, I don't know, mijo. I'm leaving now, my mother is waiting for me."]
      },
      "need": ["Poor", "Impaired test judgment", "Impaired social judgment"],
      "wrong": {
        "Good": "Her answers are not safe, and her decisions at home (leaving at 3 a.m., not accepting help) put her at risk.",
        "Fair": "She cannot reach a safe answer to either question.",
        "Intact test judgment": "She would keep a sealed, addressed envelope, and she does not answer the question about smoke.",
        "Intact social judgment": "She left the house alone at night and she does not accept that she needs help."
      },
      "doc": "Poor: impaired test judgment (would keep the sealed envelope; no safe answer about smoke in a theater) and impaired social judgment (left the house alone at 3 a.m., does not accept help)",
      "why": "Judgment in dementia is limited by memory and by lost awareness, and it will not improve in a few days. This is why her home needs a plan the family can run: a door alarm, an ID card in her bag and someone near at night. Say it kindly and without blaming her or the family."
    }
  }
}
]);
