/* End-of-treatment review practice case: grief (Doña Socorro), last grief-support session. Appends to window.PSYCH_EOT_CASES.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Field names stay `tl`, `f`, `c` for engine compatibility: `tl` = the Spanish text. Clinician lines use usted (Doña + first name).
   Patient: Doña Socorro, 63, retired school cook, widow of Don Lalo, daughter Araceli (fictional). Teaching examples only. Crisis line 988 (oprima 2 para español). */
window.PSYCH_EOT_CASES = (window.PSYCH_EOT_CASES || []).concat([
  {
    "id": "grief",
    "title": "Doña Socorro at her last session",
    "level": "B1",
    "speaker": "Doña Socorro",
    "dx": "Uncomplicated bereavement; major depression looked for at each visit and not found",
    "decision": {
      "end": true,
      "why": "Regular sessions can end today. She rated how heavy the days are 8/10 at the start and 3/10 now. She sleeps and eats again, cooks for the parish on Fridays, walks with a neighbor and picks up her grandchildren. She still cries some Sundays and hears Lalo say her name once in a while. That is grief, and it does not need weekly sessions. The earlier wish to go with him has been absent for more than two months. The hard days ahead have a plan: a booster session in July for the first anniversary, the parish grief group, her warning signs, Araceli, 988 and 911. Ending does not mean she must stop missing him."
    },
    "setting": "Outpatient clinic, end-of-treatment review in March: the eighth and last planned grief-support session, about four months after the first visit. Doña Socorro, 63, is a retired school cook. Her husband, Don Lalo, died of a heart attack eight months ago, in July. She came alone today. She wears a light blouse with a dark cardigan.",
    "chart": [
      "First visit in early November, four months after her husband's sudden death: daily crying, poor sleep, low appetite, still setting his plate at the table. Heard his voice say her name at night and knew it was not real; no other hallucinations. Day of the Dead altar that gave her peace. Passive wish to join him (\"ya me quiero ir con él\"), no plan or intent; reasons for living: her daughter, three grandchildren, her faith. Self-rated heaviness of the days 8/10.",
      "Plan: grief-support sessions every two weeks at first, eight in all; parish grief group; daughter Araceli to join with her permission; look for major depression at each visit; 988 and 911.",
      "Medicine: discussed at the third visit. Decided together that it was not needed, since sleep and appetite were recovering. No psychiatric medicine. Blood pressure tablet (for example, lisinopril) from her primary care doctor.",
      "Course: told the story of Lalo and of the day he died; worked on meals, sleep and going out; Araceli came to one session. Wish to die last reported more than two months ago.",
      "Today: the last planned session. Review the course and the change, a short review MSE with safety, daily functioning, warning signs and a plan for the anniversary, medicines, and the plan after this review."
    ],
    "fields": {
      "course": {
        "ans": {
          "0": ["A todas, doctor, a las ocho. Primero cada quince días. Y mi Araceli vino conmigo una vez.", "All of them, doctor, all eight. Every two weeks at first. And my Araceli came with me once."],
          "1": ["Casi todas las semanas. Salía a caminar y escribía en una libretita mis recuerdos de Lalo. Alguna vez no pude, para qué le miento.", "Almost every week. I went out walking and wrote my memories of Lalo in a little notebook. Now and then I couldn't, I won't lie to you."],
          "2": ["Poder hablar de él sin que nadie me cambiara la plática. En la casa luego me decían: «Ya, mamá, no llore».", "Being able to talk about him without anyone changing the subject. At home they would tell me, \"Come on, Mom, don't cry.\""],
          "3": ["Cuando usted me pidió que le contara el día que se murió. Ay, ese día salí deshecha. Pero después dormí.", "When you asked me to tell you about the day he died. Oh, I left in pieces that day. But afterwards I slept."]
        },
        "key": [0, 1],
        "need": ["Attended all planned sessions", "Practised between sessions most weeks", "Family took part in ___ session(s)"],
        "wrong": {
          "Attended most planned sessions": "She came to all eight: write all, not most.",
          "Missed several sessions": "She missed none.",
          "Rarely practised between sessions": "She walked and wrote in her notebook almost every week."
        },
        "doc": "Grief-support counseling, 8 sessions over about four months, every two weeks at first. Attended all 8; did the walking and memory notebook most weeks; daughter Araceli took part in 1 session with her permission. Found it helpful to speak about her husband freely; telling the day of his death was hard",
        "why": "Record what was offered and what she did with it. Her answer about what helped is useful to the whole family. She needed to speak of Lalo without being hushed. Name the hard part too, so the next clinician goes gently with the story of the death."
      },
      "change": {
        "ans": {
          "0": ["La casa tan callada y las noches sin dormir. La casa sigue callada, pero ya no me aplasta. Ya duermo y ya como mis tres comidas.", "The house being so quiet and the nights without sleep. The house is still quiet, but it doesn't crush me anymore. I sleep now and I eat my three meals."],
          "1": ["Cuando llegué, los días me pesaban como un ocho. Ahora como un tres.", "When I came, the days weighed on me like an eight. Now about a three."],
          "2": ["Guardé su plato en la alacena. Lo saco en los días especiales. Antes no podía ni tocarlo.", "I put his plate away in the cupboard. I take it out on special days. Before, I couldn't even touch it."],
          "3": ["Los domingos en la tarde. Era nuestra hora del café. Y ya viene su cumpleaños... Algunos domingos todavía lloro.", "Sunday afternoons. It was our time for coffee. And his birthday is coming up... Some Sundays I still cry."]
        },
        "key": [0, 1, 3],
        "need": ["Much improved", "Self-rated ___/10 at start, ___/10 now", "Residual symptoms: ___"],
        "wrong": {
          "Minimally improved": "The days went from 8/10 to 3/10, and she sleeps, eats and goes out again.",
          "Unchanged": "She sleeps, eats and has put his plate away, which she could not do before.",
          "Worse": "Crying some Sundays is part of grief. Overall she is much better."
        },
        "doc": "Much improved: sleeps and eats regular meals; keeps his plate in the cupboard and sets it on special days. Self-rated heaviness of the days 8/10 at start, 3/10 now. Residual symptoms: sadness and crying some Sunday afternoons; his birthday is expected to be hard",
        "why": "Measure what troubled her, in her own words, then and now. Much improved does not mean the sadness is gone. Write down the times that are still hard, because the plan is built around them. Moving the plate was her own step. Do not present it as a rule that all widows must follow."
      },
      "mood": {
        "obs": "Calm, with a light blouse under a dark cardigan. Smiles when she tells how Lalo took his coffee, then her eyes fill and her voice drops. She dries them and goes on, and laughs about the parish kitchen. Expression moves with the topic.",
        "ans": {
          "0": ["Tranquila, doctor. Me da tristeza cuando me acuerdo de él, pero luego se me pasa y sigo con mis cosas.", "Calm, doctor. I feel sad when I remember him, but then it passes and I carry on with my things."],
          "1": ["Hoy, como un siete. Me levanté con ganas de hacer capirotada.", "Today, about a seven. I woke up wanting to make capirotada (a Lenten bread pudding)."]
        },
        "quote": "Tranquila... Me da tristeza cuando me acuerdo de él, pero luego se me pasa. (Calm... I feel sad when I remember him, but then it passes.)",
        "key": [0, 1],
        "need": ["Euthymic mood", "Congruent affect", "Full range affect"],
        "wrong": {
          "Dysphoric mood": "Sadness when she remembers him passes, and she goes on with her day. Her mood overall is calm.",
          "Restricted affect": "She smiles, cries and laughs: a full range.",
          "Labile affect": "Her tears follow what she is talking about and settle. They do not shift suddenly without reason.",
          "Flat affect": "Her face and voice change clearly with the topic."
        },
        "doc": "\"Tranquila... Me da tristeza cuando me acuerdo de él, pero luego se me pasa.\" (Calm... I feel sad when I remember him, but then it passes.) Mood 7/10. Euthymic mood with sadness when speaking of her husband; full range, congruent affect",
        "why": "Tears at the last session do not mean treatment failed. Look at whether the sadness comes and goes, and whether she can still enjoy things. Both are true here. In major depression the low mood tends to stay most of the day and pleasure fades."
      },
      "safety": {
        "ans": {
          "0": ["No, doctor. Ya hace más de dos meses que no pienso así. A Lalo lo voy a ver cuando Dios quiera, no antes.", "No, doctor. I haven't thought that way for more than two months. I'll see Lalo when God wills it, not before."],
          "1": ["Eso de que me quería ir con él... ya no. Ahora pienso en que quiero ver a mi nieta hacer su primera comunión.", "That about wanting to go with him... not anymore. Now I think about wanting to see my granddaughter make her First Communion."],
          "2": ["¿Yo? No, Dios me libre. A nadie.", "Me? No, God forbid. Nobody."]
        },
        "key": [0, 1, 2],
        "need": ["Past passive death wish, none now", "Denies suicidal ideation, plan, or intent", "Denies homicidal ideation"],
        "wrong": {
          "Passive death wish, no plan or intent": "That was true at the first visit. She has not had the wish for more than two months.",
          "Active suicidal ideation (do not end treatment; reassess)": "She never had active ideation. Seeing Lalo \"cuando Dios quiera, no antes\" is not a plan to die.",
          "Homicidal ideation present (reassess)": "She denies any thought of harming others."
        },
        "doc": "Past passive death wish (\"ya me quiero ir con él\"), none for more than two months. Denies suicidal ideation, plan, or intent; denies homicidal ideation. Reasons for living: daughter, grandchildren, faith",
        "why": "Ask again in the words she used before. A past wish to die stays in the record, because the anniversary may bring it back. Listen to how she speaks of seeing him again. Hope of reunion in God's time is a common faith belief and differs from wanting to die now. If you are unsure which she means, ask directly."
      },
      "insight": {
        "ans": {
          "0": ["Que es duelo. Que no estaba loca ni me iba a quedar así. Se extraña porque se quiso. Por eso ya no me peleo con las lágrimas: lloro y luego me paro a hacer algo.", "That it's grief. That I wasn't crazy and wasn't going to stay like that. You miss someone because you loved them. So I don't fight the tears anymore: I cry and then I get up and do something."],
          "1": ["Pensaría que es la fecha, que me pegó fuerte. Pero si ya no me levanto ni quiero comer, entonces ya es otra cosa y tengo que venir.", "I'd think it was the date, that it hit me hard. But if I'm not getting up anymore and don't want to eat, then it's something else and I have to come in."]
        },
        "key": [0, 1],
        "need": ["Good", "Grade 6: true emotional insight"],
        "ok": ["Grade 5: intellectual insight"],
        "wrong": {
          "Poor": "She explains her grief and knows when it would be something more.",
          "Grade 3: blames others/external factors": "She does not blame anyone for how she feels.",
          "Grade 4: aware, cause unknown in self": "She knows what she is going through and why."
        },
        "doc": "Good (grade 6): understands her sadness as grief tied to her love for her husband; lets herself cry and then acts; can tell a hard date from a change that needs care",
        "why": "Grade 6 fits because what she understands changes what she does. She no longer fights the tears, and she gets up afterwards. She can also say when sadness would need a visit. That line between a hard day and a warning sign is the most useful thing to record."
      },
      "function": {
        "ans": {
          "0": ["Yo ya estoy jubilada, doctor. Pero los viernes cocino en la parroquia para los que no tienen. Ahí se me va la mañana volando.", "I'm retired, doctor. But on Fridays I cook at the parish for people who have nothing. The morning flies by there."],
          "1": ["Mucho mejor. Me acuesto como a las diez, rezo mi rosario y me duermo. Algún sábado me despierto temprano, nada más.", "Much better. I go to bed around ten, pray my rosary and fall asleep. Some Saturdays I wake up early, that's all."],
          "2": ["Sí. Camino en las mañanas con mi vecina Tere y voy por mis nietos a la escuela. Hasta volví a sembrar mi chile.", "Yes. I walk in the mornings with my neighbor Tere and I pick up my grandchildren from school. I even planted my chiles again."],
          "3": ["Ay, no, doctor. Yo nunca he tomado. Puro café, y su tecito en la noche.", "Oh, no, doctor. I've never been a drinker. Just coffee, and a little tea at night."]
        },
        "key": [0, 1, 2],
        "need": ["Daily routine and sleep regular", "Social and leisure activities resumed"],
        "ok": ["Family relationships improved"],
        "wrong": {
          "Not yet back to work or school": "She is retired. There is no job or school to go back to.",
          "Sleep still poor": "She falls asleep well. An early waking on some Saturdays is not poor sleep.",
          "Avoidance remains in some situations": "She goes out, cooks and has handled his plate. She reports no avoidance now.",
          "Alcohol no longer used to cope": "She never drank, so this would suggest a problem she did not have."
        },
        "doc": "Retired. Daily routine and sleep regular (bed about 10, occasional early waking). Activities resumed: cooks at the parish on Fridays, walks with a neighbor, picks up her grandchildren, gardening. Does not drink alcohol",
        "why": "For a retired person, ask about the roles that fill the week. Do not force a work pick. Cooking for others was her trade, and she does it again. Concrete activities show recovery better than \"estoy bien\"."
      },
      "warning": {
        "ans": {
          "0": ["Que ya no quiera salir, que deje de comer... y que otra vez diga que me quiero ir con él.", "Not wanting to go out, not eating anymore... and saying again that I want to go with him."],
          "1": ["Le hablo a mi hija y llamo a la clínica. Y no me quedo encerrada: me voy con Tere o al grupo.", "I call my daughter and I call the clinic. And I don't stay shut in: I go to Tere's or to the group."],
          "2": ["Araceli. Y Tere, que si no salgo a caminar luego luego me toca la puerta.", "Araceli. And Tere, who knocks on my door right away if I don't come out to walk."],
          "3": ["Sí, pero con letra grande, por favor. Y que diga qué voy a hacer en julio, que es cuando él se fue.", "Yes, but in big letters, please. And have it say what I'm going to do in July, which is when he passed."]
        },
        "key": [0, 1, 3],
        "need": ["Names own early warning signs", "Written relapse prevention plan", "Family knows the warning signs"],
        "ok": ["Knows when and how to come back"],
        "wrong": {
          "Cannot yet name warning signs": "She names three: not going out, not eating, and wanting to go with him again.",
          "Knows how to restart the practice": "Her care was grief support, not an exercise program. The key is her warning signs and whom to call."
        },
        "doc": "Names own early warning signs (not wanting to go out, stopping eating, wanting to go with him again). Written plan in large print: call her daughter and the clinic, go to her neighbor or the grief group; plan for the July anniversary. Daughter knows the signs",
        "why": "A grief plan is built around dates. Ask what she wants to do on the anniversary and who will be with her. A plan with people and actions works better than advice to be strong. Never tell her to get over it."
      },
      "medicine": {
        "ans": {
          "0": ["Nomás la pastilla de la presión, el lisinopril, que me da mi doctora. Para los nervios nada. Así quedamos usted y yo.", "Just the blood pressure pill, lisinopril, that my doctor gives me. Nothing for my nerves. That's what you and I agreed."],
          "1": ["No, nada de la farmacia. Mi té de manzanilla en la noche y ya.", "No, nothing from the pharmacy. My chamomile tea at night and that's it."]
        },
        "key": [0, 1],
        "need": ["No psychiatric medicine", "Supplements or other medicines: ___", "No medicines from the pharmacy for sleep or anxiety"],
        "ok": ["Continues ___ (prescribed by ___)"],
        "wrong": {
          "Medicine to be reviewed by ___": "There is no psychiatric medicine to review. Her primary care doctor already manages the blood pressure tablet."
        },
        "doc": "No psychiatric medicine (decided together at the third visit). Other medicine: lisinopril for blood pressure, from primary care. Chamomile tea at night. No pharmacy medicines for sleep or anxiety",
        "why": "Write that medicine was considered and why it was not used. That tells the next clinician it was a choice, not an oversight. Grief alone does not call for a pill. Still record other medicines and teas."
      },
      "plan": {
        "ans": {
          "0": ["Me da un poquito de tristeza, porque aquí me desahogaba. Pero ya me siento con fuerzas.", "It makes me a little sad, because I could let it all out here. But I feel strong enough now."],
          "1": ["Ay, qué bueno. Y si vengo, ¿no tengo que contar todo otra vez desde el principio?", "Oh, good. And if I come back, I don't have to tell everything again from the beginning?"],
          "2": ["En cuatro meses cae en julio. Qué bueno, así no paso el aniversario sola con esto.", "Four months puts it in July. Good, that way I don't go through the anniversary alone with this."],
          "3": ["Sí, escríbale a mi doctora. Que sepa cómo he estado.", "Yes, write to my doctor. Let her know how I've been."],
          "4": ["El 988, ajá. Lo voy a pegar en el refrigerador, y que Araceli me lo guarde en el teléfono.", "988, right. I'll stick it on the refrigerator, and have Araceli save it in my phone."],
          "5": ["¿Entonces siempre sí vamos a seguir? Yo entendí que hoy era la última. Al grupo de la parroquia sí voy a seguir yendo.", "So are we going to keep going after all? I understood today was the last one. I am going to keep going to the parish group."]
        },
        "key": [0, 2, 4],
        "need": ["Regular sessions ended", "Booster session in ___ months", "Letter to primary care clinician", "Crisis plan given (988; 911)"],
        "ok": ["Return to the clinic if symptoms come back", "Referred to ___"],
        "wrong": {
          "Continue sessions every ___ weeks: goals not yet met": "Her goals are met. The sadness that remains is grief, and there is a plan for the hard dates.",
          "School liaison continues with consent": "She is retired. There is no school to work with."
        },
        "doc": "Regular sessions ended today (8 of 8). Booster session in 4 months (July, first anniversary); parish grief group continues; letter to primary care doctor with her consent; return sooner if warning signs appear; crisis plan given (988, oprima 2; 911)",
        "why": "Ending goes well when the anniversary has a plan. The July booster also falls at twelve months, the earliest point at which DSM-5-TR allows prolonged grief disorder to be considered in adults. Do not predict it. Check how she is then. If she asks whether sessions continue, answer plainly and name what goes on, such as the parish group."
      }
    }
  }
]);
