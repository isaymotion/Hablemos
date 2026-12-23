/* Admission MSE practice case: Karla (over-the-counter cough and cold medicine misuse, inpatient unit, admission day). Same patient as the case simulation and the discharge case of the same id, earlier in the stay.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Appends to window.PSYCH_MSE_CASES. Shape as in psych-mse-cases.js.
   Fictional patient. No amounts, no product names, no method detail by design. Karla answers in Spanish with a few English words (glossed in the English). The clinician's questions are the form's usted lines: on day 2, in the case simulation, she asks to be addressed as tú.
   Crisis line is 988 (oprima el 2 para español); emergency 911. */
window.PSYCH_MSE_CASES = (window.PSYCH_MSE_CASES || []).concat([
{
  "id": "karla",
  "title": "Karla on admission",
  "level": "B1",
  "dx": "Other (or unknown) substance use disorder (over-the-counter cough and cold medicine), with mild withdrawal-like symptoms; no suicidal ideation",
  "form": "",
  "setting": "Inpatient unit, evening of admission. Karla, 22, a community college student and part-time barista, was brought to the emergency department by her aunt, Tía Norma, after a night when her heart raced and she thought she was dying. Her ECG and blood tests were normal, and she was admitted for a short stay. Karla was born in the US, speaks English and Spanish and mixes them. Tía Norma waits at home.",
  "chart": [
    "For months she has used over-the-counter cough and cold medicine, sold without a prescription, in a way that is not on the label. It began for sleep during exam stress and became daily. She missed classes and hid the boxes in her room.",
    "Last night her heart raced and she thought she was dying. Her aunt called 911. The emergency department found a normal ECG and normal blood tests. No known medical illness. No other substance use reported. Urges to use today: 8 out of 10 (rate it with her).",
    "Today: tired, restless, achy, slept badly (mild withdrawal-like symptoms). First admission to a psychiatric unit. Lives with her aunt."
  ],
  "cc": {
    "ask": "cc-hpi:0",
    "ans": [
      "Fue por lo del corazón. Se me aceleró y sentí que me moría. Pero no es para tanto, o sea, es medicina de la farmacia.",
      "It was because of my heart. It started racing and I felt like I was dying. But it's not that big a deal, I mean, it's medicine from the pharmacy.",
      "Karla"
    ],
    "opts": [
      [
        "\"Fue por lo del corazón. Se me aceleró y sentí que me moría. Pero no es para tanto, o sea, es medicina de la farmacia.\"",
        true,
        "The form records the chief complaint in the patient's own words, in Spanish, in quotation marks. Her last sentence matters: it shows how she sees the problem. Do not tidy it away."
      ],
      [
        "Misuse of cough and cold medicine with a racing heart",
        false,
        "That is your interpretation. It belongs in the assessment, not in the chief complaint."
      ],
      [
        "It was because of her heart. It started racing and she felt like she was dying.",
        false,
        "A paraphrase in English loses her words and drops the part about the pharmacy. Quote the Spanish and add a translation in parentheses if your service requires it."
      ]
    ]
  },
  "domains": {
    "appearance": {
      "obs": "A 22-year-old woman, medium built, in a wrinkled gray sweatshirt and leggings she wore to the emergency department. Hair in a loose bun, no makeup, dark circles under her eyes. Clothes clean, no odor. She sits on the edge of the chair.",
      "ans": {
        "0": ["...Hi. Buenas noches.", "...Hi. Good evening."],
        "1": ["Sí, gracias. (se sienta en la orilla de la silla)", "Yes, thank you. (sits on the edge of the chair)"]
      },
      "need": ["Adult female", "Young adult", "Medium built", "Fairly kempt"],
      "wrong": {
        "Well kempt": "Her hair is loose and her clothes are wrinkled after a night in the emergency department.",
        "Unkempt": "Her clothes are clean and she has no odor. She looks tired, not neglected.",
        "Poor hygiene": "No odor, clean clothes.",
        "Thin built": "She is medium built.",
        "Looks older than stated age": "She looks her age, only tired."
      },
      "doc": "22-year-old woman, medium built, in a wrinkled sweatshirt and leggings, hair in a loose bun, dark circles under the eyes; fairly kempt, tired-appearing; sits on the edge of the chair",
      "why": "Describe what you see without judging it. A night in the emergency department explains the wrinkled clothes. Her tired face and her perched posture are worth recording: they fit sleep loss, early withdrawal-like symptoms and wariness about being here."
    },
    "psychomotor": {
      "obs": "Shifts in her seat, taps her foot, stands once to stretch her back. No tremor and no unusual movements.",
      "ans": {
        "0": ["Pues, mi tía dice que no me quedo quieta. Me duele el cuerpo, como cuando uno tiene gripa, y no aguanto estar sentada mucho rato.", "Well, my aunt says I can't stay still. My body aches, like when you have the flu, and I can't stand sitting for long."]
      },
      "need": ["Restless"],
      "ok": ["Psychomotor agitation"],
      "wrong": {
        "No psychomotor agitation or retardation": "She shifts, taps her foot and stands to stretch. That is restlessness.",
        "Psychomotor retardation": "She is tired, but she is not slowed. She moves more than usual.",
        "Tremor": "No tremor is seen.",
        "Abnormal involuntary movements": "None are seen."
      },
      "doc": "Restless: shifts in her seat, taps her foot, stands once; body aches (\"me duele el cuerpo\"); no tremor or abnormal movements",
      "why": "Restlessness with body aches and poor sleep fits the mild withdrawal-like picture on the chart. Record it as an observation and as her own report. Restlessness from anxiety looks similar, so look at the whole day and the course over the next days."
    },
    "attitude": {
      "obs": "At first she avoids your eyes and answers briefly. After you say you are not there to scold her and ask her permission to go on, she looks at you more and answers each question. She asks once whether her aunt can visit.",
      "ans": {
        "0": ["Karla está bien. Todos me dicen Karla.", "Karla is fine. Everybody calls me Karla."],
        "1": ["Las dos, o sea, español e inglés, lo que salga. Español está bien.", "Both, I mean, Spanish and English, whatever comes out. Spanish is fine."]
      },
      "need": ["Cooperative", "Fair eye contact"],
      "ok": ["Poor eye contact"],
      "wrong": {
        "Guarded": "She is ashamed and unsure, but she answers every question once she feels safe.",
        "Uncooperative": "She answers every question.",
        "Suspicious": "She wonders what will happen next, which is not suspicion.",
        "Irritable": "She is quiet and tense, not irritable.",
        "Hostile": "Nothing hostile in her tone or manner.",
        "Good eye contact": "Her eye contact was poor at first and improved. Fair describes the interview as a whole."
      },
      "doc": "Cooperative; avoids eye contact at first, then fair eye contact after permission was asked and she was reassured; mixes Spanish and English and is comfortable in either",
      "why": "The difference between the first minutes and the rest is a finding. A young adult who did not choose to come needs to feel she has a say, so ask for her name, ask her language and ask permission. Her \"lo que salga\" means you can use both languages. Many US-born young adults ask for tú, so be ready to follow her request."
    },
    "mood": {
      "obs": "Her face is tense, with a nervous smile when she talks about the medicine. Her eyes fill when she mentions her aunt, and she looks away. Affect is anxious and fits what she says.",
      "ans": {
        "0": ["Con vergüenza, y nerviosa. Todavía siento el corazón raro.", "Ashamed, and nervous. My heart still feels strange."],
        "1": ["Estresada y cansada. Desde los exámenes casi no duermo bien.", "Stressed and tired. Since the exams I hardly sleep well."],
        "2": ["Un cuatro, creo. Estoy muy cansada.", "A four, I think. I'm very tired."]
      },
      "quote": "Con vergüenza, y nerviosa. Todavía siento el corazón raro. (Ashamed, and nervous. My heart still feels strange.)",
      "need": ["Anxious mood", "Congruent affect"],
      "ok": ["Restricted affect"],
      "wrong": {
        "Euthymic mood": "She names shame and nervousness, and her face shows it.",
        "Sad mood": "She does not describe sadness. Shame and nerves lead the picture. Keep asking about low mood, because exam stress and poor sleep come first in her story.",
        "Euphoric mood": "Nothing suggests an elevated mood.",
        "Irritable mood": "She is tense and ashamed, not irritable.",
        "Flat affect": "Her face changes with the topic: tense about the medicine, teary about her aunt.",
        "Blunted affect": "Her face changes with the topic: tense about the medicine, teary about her aunt.",
        "Labile affect": "Her affect does not swing. It stays anxious and softens when she speaks of her aunt.",
        "Incongruent affect": "Her nervous, teary face fits what she says."
      },
      "ev": {
        "find": "Anxious mood",
        "opts": [
          ["\"Con vergüenza, y nerviosa. Todavía siento el corazón raro.\"", true],
          ["\"Un cuatro, creo. Estoy muy cansada.\"", false],
          ["\"Estresada y cansada. Desde los exámenes casi no duermo bien.\"", false]
        ],
        "why": "Asked how she feels right now, she says she is nervous and ashamed. The rating tells you how strong it is, and the stress and tiredness tell you where it comes from. Neither names the feeling."
      },
      "doc": "\"Con vergüenza, y nerviosa. Todavía siento el corazón raro.\" (Ashamed, and nervous. My heart still feels strange.) Anxious mood, rates it 4 out of 10; stressed and tired since the exams. Affect anxious, congruent; tearful when she speaks of her aunt",
      "why": "Quote her words and keep both parts: shame and nervousness. Shame is the feeling that most often blocks honest answers about substance use, so it tells you how to ask the next questions: without blame and without labels. Her rating of 4 on this scale is her mood; do not confuse it with the urge rating of 8 out of 10 on the chart."
    },
    "speech": {
      "obs": "After you say you are not there to scold her, she tells the story on her own, in a quiet but clear voice. Normal rate. Spanish with English words (\"o sea\" and similar fillers, \"exams\") mixed in.",
      "ans": {
        "0": ["Pues... como que no podía dormir por los exámenes, y empecé a tomar medicina para la tos, de esas que compras en la farmacia. Al principio era para dormir, y luego ya la tomaba todos los días. Anoche el corazón me latía bien rápido, sentí que me moría y mi tía llamó al 911.", "Well... like I couldn't sleep because of the exams, and I started taking cough medicine, the kind you buy at the pharmacy. At first it was to sleep, and then I was taking it every day. Last night my heart was beating really fast, I felt like I was dying and my aunt called 911."]
      },
      "need": ["Spontaneous", "Normal rate", "Adequate volume"],
      "ok": ["Non-spontaneous (answers only when asked)"],
      "wrong": {
        "Soft volume": "She is quiet at first, but she speaks at a normal volume through the interview.",
        "Loud volume": "Her voice is calm and normal in volume.",
        "Pressured": "She is not pressured. She stops and thinks between sentences.",
        "Rapid rate": "Her rate is normal.",
        "Slow rate": "Her rate is normal. She is tired, not slowed.",
        "Poverty of speech": "She tells a full story once she feels safe."
      },
      "doc": "Spontaneous once reassured, normal rate, adequate volume; Spanish mixed with English words; gives a clear account of how the use began and of the night she came in",
      "why": "A young adult may say little at first and open up when she feels respected. Mixing Spanish and English is normal for a bilingual speaker and is not a speech finding. Note that she says it began \"para dormir\" and became daily: that is the history, in her own order."
    },
    "process": {
      "obs": "Tells the story in order: exams, no sleep, the medicine, the night she came in. Asked what she means by \"no es para tanto\", she explains and comes back to the point.",
      "ans": {
        "0": ["Pues... como que no podía dormir por los exámenes, y empecé a tomar medicina para la tos, de esas que compras en la farmacia. Al principio era para dormir, y luego ya la tomaba todos los días. Anoche el corazón me latía bien rápido, sentí que me moría y mi tía llamó al 911.", "Well... like I couldn't sleep because of the exams, and I started taking cough medicine, the kind you buy at the pharmacy. At first it was to sleep, and then I was taking it every day. Last night my heart was beating really fast, I felt like I was dying and my aunt called 911."],
        "1": ["Que no es para tanto... o sea, no es como una droga de la calle. Pero sí se me salió de las manos.", "That it's not that big a deal... I mean, it's not like a street drug. But yes, it got out of my hands."]
      },
      "need": ["Linear"],
      "ok": ["Goal-directed"],
      "wrong": {
        "Circumstantial": "She gets to the point without extra detail.",
        "Tangential": "She answers the question she was asked.",
        "Loose associations": "Each idea follows from the last.",
        "Thought blocking": "She pauses to find words and feels ashamed, but her thought does not stop suddenly.",
        "Flight of ideas": "Her thinking is not fast or jumping."
      },
      "doc": "Linear: tells the events in order (exams, sleep, daily use, the night of the racing heart); explains \"no es para tanto\" and then admits \"se me salió de las manos\"",
      "why": "Judge the process from how she tells the story today. Her two sentences about the medicine are not a disorder of thought: they show ambivalence, a wish to say it is not serious next to the fact that it got out of hand. Reflect both sides later, and do not argue with the first."
    },
    "perception": {
      "ans": {
        "0": ["No, nada de eso.", "No, nothing like that."],
        "1": ["No. ¿Por qué?", "No. Why?"],
        "2": ["Ay, no. Nada de eso.", "Oh, no. Nothing like that."],
        "3": ["No oigo ninguna voz.", "I don't hear any voice."],
        "4": ["No.", "No."]
      },
      "key": [0],
      "need": ["Denies perceptual disturbances", "Not responding to internal stimuli"],
      "wrong": {
        "Auditory hallucinations": "She hears no voices or sounds.",
        "Visual hallucinations": "She sees nothing unusual.",
        "Tactile hallucinations": "No unusual sensations on her skin or under it were reported. Her body aches belong to the withdrawal-like picture.",
        "Responding to internal stimuli": "She attends to you throughout."
      },
      "doc": "Denies auditory and visual hallucinations; not responding to internal stimuli; thought she was dying on the night of the racing heart: fear, not a perception",
      "why": "Ask in plain words, even when you do not expect a yes. Some cough and cold products can cause altered perceptions at high use, so ask directly. Her fear of dying that night was a strong reaction to a racing heart, not a hallucination."
    },
    "content": {
      "ans": {
        "0": ["No, nadie me quiere hacer daño.", "No, nobody wants to hurt me."],
        "1": ["No, nadie me sigue.", "No, nobody follows me."],
        "2": ["No, claro que no.", "No, of course not."],
        "3": ["De lo que me pasó esa noche, muy segura. De que me vuelva a pasar, no sé.", "About what happened that night, very sure. About whether it will happen again, I don't know."],
        "4": ["No sé... solo pienso en los finales y en cómo voy a dormir sin eso. Me da vueltas todo el día.", "I don't know... I just think about finals and how I'm going to sleep without it. It goes around in my head all day."],
        "5": ["Vergüenza, sí, por esconderle las cajas a mi tía. Pero no es que no valga nada.", "Shame, yes, for hiding the boxes from my aunt. But it's not that I'm worthless."],
        "6": ["Yo digo que fue el estrés... pero igual fue la medicina, como dice mi tía.", "I say it was the stress... but maybe it was the medicine, like my aunt says."]
      },
      "key": [5, 6],
      "need": ["No delusions elicited", "Preoccupation with ___"],
      "ok": ["Guilt or worthlessness (not delusional)"],
      "wrong": {
        "Persecutory delusions": "She does not believe anyone wants to harm her or follows her.",
        "Delusions of reference": "No sign of it.",
        "Nihilistic delusions": "No sign of it.",
        "Thought insertion or broadcasting": "No sign of it."
      },
      "ev": {
        "find": "Preoccupation with ___",
        "opts": [
          ["\"No sé... solo pienso en los finales y en cómo voy a dormir sin eso. Me da vueltas todo el día.\"", true],
          ["\"No, nadie me sigue.\"", false],
          ["\"De lo que me pasó esa noche, muy segura. De que me vuelva a pasar, no sé.\"", false]
        ],
        "why": "A preoccupation is a thought that keeps coming back. Hers is finals and how she will sleep without the medicine, and it goes around all day. Her denial of being followed shows there is no delusion, and her certainty about that night is a memory, not a belief."
      },
      "doc": "No delusions elicited. Preoccupied with her finals and with how she will sleep without the medicine (\"me da vueltas todo el día\"). Shame about hiding the boxes from her aunt, without worthlessness. Explains the night as stress or the medicine (\"como dice mi tía\")",
      "why": "Ask about delusions in the same plain way as everything else. What stands out in her thoughts is a worry about stopping, and that is the start of her ambivalence: she wants to stop and fears not sleeping. Her shame is not guilt or worthlessness. Do not argue with \"no es droga\" when you hear it. Reflect both her wish to stop and her fear of stopping."
    },
    "safety": {
      "obs": "She answers each question looking at you. After the question about hurting herself, she takes a breath and answers clearly. No signs of intent.",
      "ans": {
        "0": ["No, vivir sí quiero. O sea, estoy cansada, pero quiero vivir.", "No, I do want to live. I mean, I'm tired, but I want to live."],
        "1": ["No. Al contrario, esa noche pensaba: por favor, que no me pase nada.", "No. On the contrary, that night I was thinking: please, let nothing happen to me."],
        "2": ["No, nunca. Ni esa noche. No fue eso.", "No, never. Not that night either. It wasn't that."],
        "3": ["No, ningún plan.", "No, no plan."],
        "4": ["No.", "No."],
        "5": ["No, a nadie.", "No, no one."]
      },
      "key": [0, 2],
      "need": ["Denies suicidal ideation", "Denies homicidal ideation"],
      "wrong": {
        "Passive death wish": "She says she wants to live and that she wished nothing would happen to her that night.",
        "Active suicidal ideation, no plan": "She says she has never thought of killing herself, including that night.",
        "Active suicidal ideation with plan": "She has no plan and no intent.",
        "Homicidal ideation toward ___": "She has no thoughts of hurting anyone."
      },
      "ev": {
        "find": "Denies suicidal ideation",
        "opts": [
          ["\"No, nunca. Ni esa noche. No fue eso.\"", true],
          ["\"No, a nadie.\"", false],
          ["\"No, ningún plan.\"", false]
        ],
        "why": "Her answer to \"have you thought about killing yourself\" is the one that says never, and that the frightening night was not that. \"No, a nadie\" answers the question about hurting others. A denied plan is a follow-up, so it does not by itself show there were no thoughts."
      },
      "doc": "Denies suicidal ideation, plan and intent, and any wish not to wake up; says the night of the racing heart was fear of dying, not an attempt (\"no fue eso\"); denies homicidal ideation",
      "why": "Ask the question directly, in plain words, however sure you are of the answer. Asking does not put the idea in her head. A frightening overnight event after taking a medicine may or may not be an attempt, and only her answer tells you. Document her exact words. Check again on later days, because shame and exam pressure can change. Give her the 988 line (oprima el 2 para español) before discharge."
    },
    "orientation": {
      "ans": {
        "0": ["Es sábado... no, domingo. Perdí la cuenta con tan poco sueño. Sí, domingo.", "It's Saturday... no, Sunday. I lost count with so little sleep. Yes, Sunday."],
        "1": ["En el hospital, en la unidad de psiquiatría.", "In the hospital, in the psychiatry unit."],
        "2": ["Usted es la doctora, la de psiquiatría. Viene a hacerme preguntas.", "You are the doctor, from psychiatry. You come to ask me questions."]
      },
      "need": ["Oriented to 3 spheres"],
      "wrong": {
        "Disoriented to time": "She corrects herself and gives the right day. A moment of doubt after little sleep is not disorientation.",
        "Disoriented to place": "She names the hospital and the unit.",
        "Disoriented to person": "She knows who she is and who you are."
      },
      "doc": "Oriented to 3 spheres (time, place, person); corrected herself on the day of the week after poor sleep",
      "why": "Say that you ask everyone these questions so she does not feel tested. A self-correction is a good sign. Record it, because sleep loss and withdrawal can cloud attention, and a change on later days matters."
    },
    "insight": {
      "ans": {
        "0": ["¿Enferma? No sé. Sé que se me salió de las manos, pero no creo que sea una enfermedad.", "Sick? I don't know. I know it got out of my hands, but I don't think it's an illness."],
        "1": ["Por lo del corazón. Mi tía se asustó mucho. Y creo que también por la medicina, aunque no me gusta decirlo.", "Because of my heart. My aunt got really scared. And I think also because of the medicine, though I don't like to say it."],
        "2": ["No sé... Me gustaría poder dormir sin eso, pero no sé si una medicina ayude.", "I don't know... I'd like to be able to sleep without it, but I don't know if a medicine would help."]
      },
      "need": ["Fair", "Grade 2: slight awareness"],
      "ok": ["Grade 3: blames others/external factors"],
      "wrong": {
        "Good": "She does not yet accept that her use is a problem she needs help with. She says \"no creo que sea una enfermedad\".",
        "Poor": "She admits it got out of hand and links the night to the medicine. That is more than poor insight.",
        "Grade 1: complete denial": "She does not deny that something is wrong. She says it got out of her hands.",
        "Grade 4: aware, cause unknown in self": "She does not yet link her use to a cause in herself.",
        "Grade 5: intellectual insight": "She does not yet understand that the use is a disorder she can treat.",
        "Grade 6: true emotional insight": "Too early. Her insight is still partial."
      },
      "ev": {
        "find": "Grade 2: slight awareness",
        "opts": [
          ["\"¿Enferma? No sé. Sé que se me salió de las manos, pero no creo que sea una enfermedad.\"", true],
          ["\"No sé... Me gustaría poder dormir sin eso, pero no sé si una medicina ayude.\"", false],
          ["\"Por lo del corazón. Mi tía se asustó mucho. Y creo que también por la medicina, aunque no me gusta decirlo.\"", false]
        ],
        "why": "She sees that the use got out of hand but does not see it as an illness. That is slight awareness: a problem is there and she is not ready to call it one. Her wish to sleep without it is useful, but it is a hope, not insight."
      },
      "doc": "Fair (grade 2): knows it \"se me salió de las manos\", links the night partly to the medicine (\"aunque no me gusta decirlo\"); does not think it is an illness; wants to sleep without it but doubts a medicine would help",
      "why": "Her insight is partial and moving. Do not argue with \"no creo que sea una enfermedad\". Reflect that she sees both sides, and let her say the worries herself. She is ambivalent, and that is where motivation comes from. Her own wish to sleep without the medicine is the opening for the plan."
    },
    "impulse": {
      "ans": {
        "0": ["No, yo no me enojo así. Más bien me aguanto.", "No, I don't get angry like that. I mostly hold it in."],
        "1": ["No, nunca.", "No, never."]
      },
      "need": ["Fair impulse control"],
      "wrong": {
        "Good impulse control": "She could not stop using despite missed classes and hiding the boxes, and her urges today are strong (8 out of 10). Her control over use is not good.",
        "Poor impulse control": "No aggression, no reckless acts, no self-harm. She came for help, and she can wait and talk."
      },
      "doc": "Fair impulse control: no aggression or self-harm; loss of control over use (daily use, missed classes, hid the boxes); strong urges today",
      "why": "Base this on the history and on what you see. Her temper is not the problem. The use is: she wanted to stop and could not. That is why \"fair\" fits better than \"good\". Avoid a blaming word and say it as it is: control over use is limited for now."
    },
    "judgment": {
      "ans": {
        "0": ["Lo echaría en el buzón, o lo llevaría a la oficina de correos.", "I'd put it in the mailbox, or take it to the post office."],
        "1": ["Le avisaría a alguien del cine y saldría rápido.", "I'd tell someone at the theater and get out fast."]
      },
      "need": ["Fair", "Intact test judgment"],
      "ok": ["Impaired social judgment"],
      "wrong": {
        "Good": "Test judgment is good, but daily use, hidden boxes and missed classes show that her everyday choices have been poor.",
        "Poor": "Her test answers are sensible. She also agreed to be here and tells you the truth about hiding the boxes.",
        "Impaired test judgment": "Both answers are sensible and safe.",
        "Intact social judgment": "Daily use, hiding the boxes and missing classes show that her everyday choices have been affected."
      },
      "doc": "Fair: intact test judgment (letter into a mailbox, tells staff and leaves a theater); social judgment limited by the use (daily use, hid the boxes, missed classes); agreed to the admission and speaks openly",
      "why": "She knows what a sensible choice is. The gap is between what she knows and what she did while she could not stop. That is typical of a use disorder and is a reason for support, not for blame. Judgment is fair because she can make sensible decisions when she is supported and rested."
    }
  }
}
]);
