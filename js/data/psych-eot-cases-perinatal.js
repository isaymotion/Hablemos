/* End-of-treatment review practice case: Yaneli (depression after birth, last CBT session). Appends to window.PSYCH_EOT_CASES.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Field names stay `tl`, `f`, `c` for engine compatibility elsewhere; patient answers are Spanish first, English second. Clinician lines use usted.
   Patient: Yaneli, 27, husband Óscar, mother-in-law Doña Chela, baby Sofía (all fictional). Teaching examples only. No method content. Crisis line 988 (oprima 2 para español). */
window.PSYCH_EOT_CASES = (window.PSYCH_EOT_CASES || []).concat([
  {
    "id": "perinatal",
    "title": "Yaneli at her last session",
    "level": "B1",
    "dx": "Major depressive disorder with peripartum onset, much improved after cognitive behavioral therapy and sertraline",
    "decision": {
      "end": true,
      "why": "Regular therapy sessions can end today. She rates herself 8/10 at the start and 2/10 now. She bathes Sofía alone, checks her breathing once at bedtime, sleeps a protected stretch and sees her sister again. Mood is euthymic, and she has never had thoughts of dying or of hurting anyone. What remains is named honestly: an unwanted frightening thought now and then when she is very tired, which she lets pass. She names her warning signs, the plan is written, and Óscar and Doña Chela know it. Ending therapy does not end her care: sertraline continues with the clinic psychiatrist, the booster session is in three months, and her primary care and OB clinicians get a letter."
    },
    "speaker": "Yaneli",
    "setting": "Outpatient psychiatry clinic, end-of-treatment review: the twelfth and last planned therapy session, about five months after the first visit. Yaneli, 27, stays home with her two children. Sofía is now six and a half months old. Yaneli comes in alone today while Doña Chela waits outside with the baby. You saw her at the first visit and through the treatment under supervision.",
    "chart": [
      "First visit about five months ago, six weeks after Sofía's birth, referred by her OB clinic: low mood, daily crying, poor sleep even when the baby slept, poor appetite, guilt (\"no soy buena madre\"); unwanted frightening thoughts that the baby would stop breathing or be hurt, which she hated and fought; avoided bathing the baby alone and checked her breathing many times. No urge to harm, no voices or other psychotic features; denied thoughts of self-harm or dying. Self-rated 8/10.",
      "Plan agreed by shared decision: 12 sessions of cognitive behavioral therapy for depression after birth, weekly then every two weeks; with her permission, family teaching for her husband Óscar and her mother-in-law Doña Chela. After talking with her OB clinic, she chose to add sertraline 50 mg a day, picked with breastfeeding in mind. The clinic psychiatrist prescribes it.",
      "Course: came to 11 of 12 (missed one because Sofía had a fever). Óscar came to 2 sessions and Doña Chela to 1. Doña Chela now takes some nights so that Yaneli sleeps a protected stretch. She still breastfeeds. Mood and sleep improved steadily; the frightening thoughts became rare.",
      "Today: the last planned session. Review the course and the change in symptoms, a short review MSE with safety for her and the baby, daily functioning, the relapse plan, medicines, and decide whether regular sessions can end."
    ],
    "fields": {
      "course": {
        "ans": {
          "0": ["A once. Nomás falté una vez, porque Sofía amaneció con calentura.", "Eleven. I only missed once, because Sofía woke up with a fever."],
          "1": ["Casi todas las semanas. Apuntaba las cosas en el celular mientras le daba pecho. La semana de la calentura, pues no hice nada.", "Almost every week. I wrote things down on my phone while I was breastfeeding her. The week of the fever, well, I did nothing."],
          "2": ["Entender que un pensamiento no es un plan. Y que usted no se espantó cuando se lo conté.", "Understanding that a thought is not a plan. And that you didn't get scared when I told you."],
          "3": ["Bañar a la niña yo sola. La primera vez me temblaban las manos, doctor. Le pedí a Doña Chela que se quedara en la puerta.", "Bathing the baby by myself. The first time my hands were shaking, doctor. I asked Doña Chela to stay at the door."]
        },
        "key": [0, 1],
        "need": ["Attended most planned sessions", "Practised between sessions most weeks", "Family took part in ___ session(s)"],
        "wrong": {
          "Attended all planned sessions": "She came to 11 of 12: most, not all.",
          "Missed several sessions": "She missed only one, because the baby had a fever.",
          "Rarely practised between sessions": "She practiced almost every week."
        },
        "doc": "Cognitive behavioral therapy for depression after birth, 12 planned sessions, weekly then every two weeks (first visit about five months ago). Attended 11 of 12 (one missed, baby's fever); practiced between sessions most weeks. Husband Óscar took part in 2 sessions and mother-in-law Doña Chela in 1",
        "why": "Write the treatment type, the number of sessions, attendance and who in the family took part. A new pregnancy could bring symptoms back, and the next clinician needs to know what worked. Ask what helped and what was hard. Her answer, a thought is not a plan, is the central skill she takes with her. A missed session for a sick baby is ordinary life, so record it without blame."
      },
      "change": {
        "ans": {
          "0": ["Los pensamientos de que algo le iba a pasar a Sofía, y que lloraba por todo. Ahora lloro como cualquiera, y los pensamientos casi no vienen.", "The thoughts that something was going to happen to Sofía, and crying about everything. Now I cry like anyone does, and the thoughts hardly come."],
          "1": ["Cuando llegué, un ocho. Ahora un dos.", "When I came, an eight. Now a two."],
          "2": ["La baño yo sola y hasta le canto. En la noche reviso que respire una vez, y me acuesto.", "I bathe her by myself and I even sing to her. At night I check once that she's breathing, and I go to bed."],
          "3": ["A veces, cuando ando muy desvelada, me llega uno de esos pensamientos feos. Ya sé que es un pensamiento, no un plan, y lo dejo pasar.", "Sometimes, when I'm really short on sleep, one of those ugly thoughts comes to me. I know now it's a thought, not a plan, and I let it pass."]
        },
        "key": [1, 2, 3],
        "need": ["Much improved", "Self-rated ___/10 at start, ___/10 now", "Residual symptoms: ___"],
        "wrong": {
          "Minimally improved": "She went from 8/10 to 2/10 and bathes the baby alone. That is far more than a minimal change.",
          "Unchanged": "She rates 8/10 at the start and 2/10 now.",
          "Worse": "She rates 8/10 at the start and 2/10 now."
        },
        "doc": "Much improved: self-rated 8/10 at start, 2/10 now. Bathes the baby alone; checks her breathing once at bedtime; crying no longer daily. Residual symptoms: an unwanted frightening thought now and then when very tired, which she calls \"un pensamiento, no un plan\" and lets pass",
        "why": "Record both ratings and concrete changes, such as bathing the baby and checking once. Then write what remains in her own words. A rare intrusive thought that she dislikes and lets pass is a residual symptom, not a sign of danger. Writing it down protects her: another clinician who hears it later will know its history."
      },
      "mood": {
        "obs": "Neatly dressed and rested. Smiles when she talks about Sofía laughing. Her eyes fill briefly when she remembers the first visit, and she recovers quickly. Speech is normal in volume and rate.",
        "ans": {
          "0": ["Bien. Contenta, la verdad. Cansada a ratos, pero es cansancio de mamá, no aquella tristeza.", "Good. Happy, honestly. Tired at times, but it's mom tiredness, not that sadness."],
          "1": ["Un ocho. El día que vine la primera vez, yo creo que era un tres.", "An eight. The day I came the first time, I think it was a three."]
        },
        "quote": "Contenta, la verdad. (Happy, honestly.)",
        "key": [0, 1],
        "need": ["Euthymic mood", "Congruent affect", "Full range affect"],
        "wrong": {
          "Dysphoric mood": "She says she is happy. Her tiredness is not the sadness of the first visit.",
          "Anxious mood": "She describes feeling good and shows no tension today. The rare frightening thought is recorded as a residual symptom.",
          "Restricted affect": "She smiles, tears up briefly and recovers: a full range.",
          "Labile affect": "A short, fitting tearfulness at a hard memory is not rapid, unprovoked shifting."
        },
        "doc": "\"Contenta, la verdad.\" (Happy, honestly.) Mood 8/10 today (about 3/10 at the first visit by her estimate). Euthymic mood; full range, congruent affect",
        "why": "Quote her words and compare with the first visit, when she was tearful and sad. Watch how her face moves with the topic. A few tears at a painful memory fit a full range of affect. She separates ordinary tiredness from depression, which will help her notice if the sadness returns."
      },
      "safety": {
        "ans": {
          "0": ["No, doctor. Ni ahora ni antes. Nunca he querido morirme.", "No, doctor. Not now and not before. I have never wanted to die."],
          "1": ["No, eso nunca me pasó. Lo mío era el miedo por la niña, no querer desaparecer.", "No, that never happened to me. Mine was fear for the baby, not wanting to disappear."],
          "2": ["No. Ni a la niña ni a nadie. Esos pensamientos me daban terror, yo no quería hacer nada de eso.", "No. Not the baby and not anyone. Those thoughts terrified me, I didn't want to do any of that."]
        },
        "key": [0, 2],
        "need": ["Denies suicidal ideation, plan, or intent", "Denies homicidal ideation"],
        "wrong": {
          "Past passive death wish, none now": "She has never had thoughts of dying, at the first visit or since.",
          "Passive death wish, no plan or intent": "She denies any wish to die.",
          "Homicidal ideation present (reassess)": "The old thoughts about the baby were unwanted fears that she fought. Record them as intrusive thoughts, not as a wish to harm."
        },
        "doc": "Denies suicidal ideation, plan, or intent, now and throughout treatment; denies thoughts of harming the baby or others. Earlier thoughts about harm coming to the baby were unwanted intrusive fears that she resisted; no urge or intent at any time",
        "why": "Ask about her safety and about harm to others at the last session too, even with a good course. The months after birth remain a time of risk. Intrusive thoughts that horrify the mother are different from urges, so record them as intrusive thoughts and not as homicidal ideation. Still ask the question directly every time. A qualified interpreter should be used if you are not fluent."
      },
      "insight": {
        "ans": {
          "0": ["Que era depresión después del parto, y que la falta de sueño lo empeoraba todo. No era que yo fuera mala madre.", "That it was depression after birth, and that lack of sleep made everything worse. It wasn't that I was a bad mother."],
          "1": ["Que la depresión está volviendo. Y no me lo voy a guardar otra vez. Le digo a Óscar y llamo.", "That the depression is coming back. And I'm not going to keep it to myself again. I'll tell Óscar and call."]
        },
        "key": [0, 1],
        "need": ["Good", "Grade 6: true emotional insight"],
        "ok": ["Grade 5: intellectual insight"],
        "wrong": {
          "Poor": "She names the illness, what made it worse and what she will do.",
          "Grade 3: blames others/external factors": "She does not blame anyone. At the first visit Doña Chela called it the cuarentena, but Yaneli now sees it as an illness in herself.",
          "Grade 4: aware, cause unknown in self": "She can say what was happening and what made it worse."
        },
        "doc": "Good (grade 6, true emotional insight): understands this was depression after birth, worsened by lack of sleep, and not a failing as a mother; acts on it (protects her sleep, lets the thoughts pass, plans to tell her husband and call early)",
        "why": "Insight at the end of treatment includes what she would do next time. Grade 6 fits because her understanding has changed her behavior: she sleeps in a protected stretch and no longer avoids the bath. Grade 5 is accepted, since one interview cannot always show the change. Losing the label of bad mother lowers shame, and shame is what kept her silent."
      },
      "function": {
        "ans": {
          "0": ["Yo estoy en la casa con los niños. Ya hago todo como antes: la comida, la ropa, llevar al grande al parque.", "I'm at home with the children. I do everything like before now: the food, the laundry, taking my older one to the park."],
          "1": ["Mucho mejor. Doña Chela se queda con la niña algunas noches y duermo un buen rato seguido. Las otras, me duermo cuando ella se duerme.", "Much better. Doña Chela takes the baby some nights and I sleep a good while straight through. The other nights, I fall asleep when she does."],
          "2": ["Sí. Ya veo a mi hermana otra vez, y los domingos vamos a la iglesia. Hasta Doña Chela me dijo: «No eran cosas tuyas, mija».", "Yes. I see my sister again, and on Sundays we go to church. Even Doña Chela told me, \"It wasn't all in your head, mija.\""],
          "3": ["No, yo no tomo, doctor. Ni antes. Y menos dando pecho.", "No, I don't drink, doctor. I didn't before either. Much less while breastfeeding."]
        },
        "key": [0, 1, 2],
        "need": ["Daily routine and sleep regular", "Social and leisure activities resumed", "Family relationships improved"],
        "ok": ["Back to usual work or school"],
        "wrong": {
          "Sleep still poor": "She sleeps a protected stretch and falls asleep when the baby does.",
          "Avoidance remains in some situations": "She bathes the baby alone and sings to her. The avoidance of the first visit is gone.",
          "Alcohol no longer used to cope": "She never drank to cope. The pick would suggest a problem she did not have."
        },
        "doc": "Back to her home routine with both children; sleep regular with a protected stretch on nights her mother-in-law helps; sees her sister again and attends church on Sundays; relationship with mother-in-law improved. Does not drink alcohol",
        "why": "Ask for concrete days, because a mother at home has no job attendance to show how she is doing. Sleep, the bath, her sister and church tell you more than a general answer. Protected sleep is part of the treatment, so ask who covers the nights and whether that help will continue. Doña Chela's change of view is a gain worth recording."
      },
      "warning": {
        "ans": {
          "0": ["No dormir cuando la niña duerme, llorar todos los días, ponerme a revisar que respire una y otra vez, y no querer bañarla.", "Not sleeping when the baby sleeps, crying every day, checking over and over that she's breathing, and not wanting to bathe her."],
          "1": ["Vuelvo a mis hojas de la terapia, pido una noche de descanso y llamo a la clínica. No me espero a estar como estaba.", "I go back to my therapy sheets, ask for a night of rest and call the clinic. I won't wait until I'm the way I was."],
          "2": ["Óscar y Doña Chela. Ya saben las señales. Óscar me pregunta cuando llega del trabajo en la mañana.", "Óscar and Doña Chela. They know the signs now. Óscar asks me when he gets home from work in the morning."],
          "3": ["Sí, y le saco copia para pegarla en el refri. Doctor, ¿y si quedo embarazada otra vez, me va a volver a pasar?", "Yes, and I'll make a copy to put on the fridge. Doctor, and if I get pregnant again, will it happen to me again?"]
        },
        "key": [0, 1, 3],
        "need": ["Names own early warning signs", "Written relapse prevention plan", "Knows when and how to come back", "Family knows the warning signs"],
        "ok": ["Knows how to restart the practice"],
        "wrong": {
          "Cannot yet name warning signs": "She names four in her own words: not sleeping when the baby sleeps, daily crying, repeated checking and avoiding the bath."
        },
        "doc": "Names own warning signs (not sleeping when the baby sleeps, crying daily, checking breathing again and again, avoiding the bath); will restart therapy skills, ask for a night of rest and call the clinic; husband and mother-in-law know the signs; written plan given. Told that a new pregnancy or birth raises the risk and to tell the OB clinic early",
        "why": "Write the signs in her words and give her a copy. Answer her question honestly: a new pregnancy or birth is a time of higher risk, so she should tell the OB clinic and this clinic early, and a plan can be made before the birth. Teach her and the family that hearing voices, strange fixed beliefs about the baby or an urge to harm mean 911 or the emergency room at once. These differ from the unwanted thoughts she already knows."
      },
      "medicine": {
        "ans": {
          "0": ["Sí, la sertralina, la de cincuenta, una al día. Me la receta la psiquiatra de aquí. La sigo tomando y sigo dando pecho.", "Yes, sertraline, the fifty, one a day. The psychiatrist here prescribes it. I'm still taking it and still breastfeeding."],
          "1": ["De la farmacia, nada. Doña Chela a veces me hace un té de manzanilla. ¿Eso cuenta?", "Nothing from the pharmacy. Doña Chela sometimes makes me chamomile tea. Does that count?"]
        },
        "key": [0, 1],
        "need": ["Continues ___ (prescribed by ___)", "No medicines from the pharmacy for sleep or anxiety"],
        "ok": ["Supplements or other medicines: ___", "Medicine to be reviewed by ___"],
        "wrong": {
          "No psychiatric medicine": "She takes sertraline every day, and it continues after therapy ends."
        },
        "doc": "Continues sertraline 50 mg tab, 1 tab a day (prescribed by the clinic psychiatrist), chosen with breastfeeding in mind; still breastfeeding. Keep for at least six months or longer after she is well, then review; do not stop alone. No medicines from the pharmacy for sleep or anxiety; chamomile tea at times",
        "why": "Feeling well is the time when many people stop their medicine. Say that sertraline continues for at least six months or longer after she is well, and that any change is decided with the psychiatrist. Ask her to talk before stopping and early if she plans a pregnancy. Answer yes, teas count, and record them, because some remedies matter during breastfeeding or with medicine."
      },
      "plan": {
        "ans": {
          "0": ["Me da poquito miedo, pero también orgullo. Hace unos meses no me creía capaz.", "I'm a little scared, but proud too. A few months ago I didn't think I could do it."],
          "1": ["Qué bueno. Yo pensaba que si regresaba era porque había fallado.", "That's good. I thought that if I came back it meant I had failed."],
          "2": ["En tres meses, está bien. ¿Puedo traer a Sofía?", "In three months, all right. Can I bring Sofía?"],
          "3": ["Sí, mándele. Y también a mi doctora de la clínica donde tuve a la niña, para que sepa.", "Yes, send it. And to my doctor at the clinic where I had the baby too, so she knows."],
          "4": ["Ya tengo el 988 en el teléfono, y Óscar también. ¿Y si es algo con la niña, al 911, verdad?", "I already have 988 in my phone, and so does Óscar. And if it's something with the baby, 911, right?"],
          "5": ["¿Entonces la terapia sí termina hoy? Porque con la psiquiatra sigo por la pastilla, ¿no?", "So the therapy does end today? Because I keep seeing the psychiatrist for the pill, right?"]
        },
        "key": [0, 2, 5],
        "need": ["Regular sessions ended", "Booster session in ___ months", "Letter to primary care clinician", "Return to the clinic if symptoms come back", "Crisis plan given (988; 911)"],
        "wrong": {
          "Continue sessions every ___ weeks: goals not yet met": "The goals are met: 2/10 from 8/10 and back to her daily life. The psychiatrist follow-up for medicine is separate from the therapy sessions.",
          "School liaison continues with consent": "There is no school involved."
        },
        "doc": "Regular therapy sessions ended today (11 of 12 attended); booster session in 3 months; medicine follow-up continues with the clinic psychiatrist; letter to primary care and OB clinicians with her consent; return to the clinic if symptoms come back; crisis plan given (988, oprima el 2 para español; 911)",
        "why": "Be clear about what ends and what continues: therapy sessions end, medicine follow-up does not. Ask how she feels about ending, since pride and some fear often come together. Tell her that coming back early is part of the plan and not a failure. The letter keeps primary care and the OB clinic watching her mood, especially before another pregnancy. Ask for her consent before sending it."
      }
    }
  }
]);
