/* Discharge practice case: Héctor leaves the unit after catatonia (id: catatonia).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Same shape as psych-discharge-cases.js. The patient now speaks for himself; his sister Yolanda answers a few questions.
   The patient is fictional. Medicine names and doses are teaching examples only. Crisis line 988 (oprima 2 for Spanish).
   Appends to window.PSYCH_DISCHARGE_CASES. */
window.PSYCH_DISCHARGE_CASES = (window.PSYCH_DISCHARGE_CASES || []).concat([
  {
    id: `catatonia`,
    title: `Héctor goes home: talking again, with a lorazepam taper and a plan if he slows down`,
    level: `B2`,
    speaker: `Héctor`,
    dx: `Major depressive disorder, recurrent, severe, with catatonia`,
    decision: {
      discharge: true,
      why: `Discharge today, day 19. Héctor moves, speaks, eats and drinks on his own, and medical causes of catatonia were ruled out. He has denied suicidal ideation, plan and intent for more than a week, and he denies thoughts of harming others. The main risks are catatonia returning if lorazepam is stopped suddenly, depression getting worse again, and suicidal thoughts coming back. The plan covers them with a written taper calendar, sertraline, a visit in 5 days, a month at Yolanda's house and a safety plan made with both of them. Speaking less, moving slowly or not eating or drinking means the emergency room or 911 the same day.`
    },
    setting: `Inpatient psychiatry unit, day 19, the morning of discharge. Héctor, 45, a cook, arrived after three days of barely moving or speaking and without eating or drinking. He now speaks for himself, softly and with a dry sense of humor. His sister Yolanda is with him, and with his permission she joins part of the interview. He goes to her house for the first month. You speak usted to both.`,
    chart: [
      `Admitted through the emergency room with mutism, staring, held postures and no food or fluids for three days. History of depressive episodes. Stopped work about a month before admission and stopped his mood medicine some time before that. About three weeks before admission he told his sister "ya no sirvo para nada".`,
      `Admission: catatonia rating scale score high. Medical causes ruled out. Fluids by vein for the first two days. A lorazepam challenge helped within hours: he asked for water.`,
      `Course: scheduled lorazepam, then a slow taper that is still going on. Sleepy from lorazepam in the first days. Sertraline restarted once he was eating and speaking, now 100 mg a day. Electroconvulsive therapy was explained to him and his sister as the next option and was not needed. No restraint, no falls.`,
      `When he could first speak, he said he had felt "que ya no servía para nada" and had wished not to wake up, with no plan. He has denied suicidal ideation, plan and intent for more than a week.`,
      `Plan: home to Yolanda's house for the first month. Written lorazepam taper calendar. Sertraline 100 mg each morning. Outpatient psychiatry in 5 days, date and clinic in writing. Safety plan with patient and sister. His boss is holding his job part time.`
    ],
    fields: {
      behavior: {
        obs: `Walks into the room and sits down without help. Clean shirt, hair combed, a day of stubble. Moves at a normal pace and changes position naturally. Looks at you when he talks. Speaks softly.`,
        ans: {
          0: [`Aquí, doctora. Hablando, que ya es ganancia.`, `Here, Doctor. Talking, which is already a win.`],
          1: [`Sí, pregúnteme. Ahora sí le puedo contestar.`, `Yes, ask me. Now I can actually answer you.`]
        },
        need: [`Calm`, `Cooperative`, `Good eye contact`, `Fairly groomed`],
        ok: [`Well groomed`],
        wrong: {
          'Psychomotor retardation': `He was nearly motionless on arrival. Today he walks, sits and shifts at a normal pace. A soft voice alone is not retardation.`,
          Withdrawn: `He speaks softly, but he answers fully and even jokes.`,
          Guarded: `He answers openly, including about how he felt before.`
        },
        doc: `Calm, cooperative, good eye contact, fairly groomed; speaks softly and spontaneously; moves normally, no posturing or staring`,
        why: `Compare with the admission exam point by point. He was mute, staring and holding postures. Record that these signs are gone, and repeat the catatonia rating scale before discharge. You give that scale separately.`
      },
      mood: {
        obs: `Looks tired. Gives a small smile at his own joke. His eyes fill when he mentions his sister. The range of expression is still narrow.`,
        ans: {
          0: [`Mejor. Todavía cansado, como después de un sábado con la cocina llena. Pero mejor.`, `Better. Still tired, like after a Saturday with a full kitchen. But better.`],
          1: [`Contento no le voy a decir. Enojado tampoco. Un poquito triste, a ratos preocupado por el trabajo.`, `I won't tell you happy. Not angry either. A little sad, worried about work at times.`],
          2: [`Un seis. Cuando llegué no había ni número.`, `A six. When I arrived there wasn't even a number.`]
        },
        quote: `Mejor. Todavía cansado, pero mejor. (Better. Still tired, but better.)`,
        key: [0],
        need: [[`Euthymic mood`, `Dysphoric mood`], `Congruent affect`, `Restricted affect`],
        wrong: {
          'Flat affect': `He smiles at his joke and his eyes fill about his sister. His affect is narrow, not absent.`,
          'Full range affect': `His expression moves only a little. The range is still restricted.`,
          'Anxious mood': `He has one realistic worry about work. It is not the main mood.`
        },
        doc: `"Mejor. Todavía cansado, pero mejor." (Better. Still tired, but better.) Mood 6/10; improving, some sadness and fatigue remain; restricted, congruent affect`,
        why: `Quote him. He is much better but not well yet, so either a euthymic or a low mood can be defended if you write his words. The remaining tiredness and narrow affect are reasons for an early follow-up. Do not record him as fully recovered.`
      },
      process: {
        obs: `Answers after a short pause, then stays on the point. Tells events in order.`,
        ans: {
          0: [`Dejé de ir al restaurante, luego ya no dormía, y luego ya no pude ni hablar. Mi hermana me trajo. Aquí me pusieron suero, me dieron la medicina y pedí agua. De ahí fui mejorando poquito a poco.`, `I stopped going to the restaurant, then I wasn't sleeping, and then I couldn't even talk. My sister brought me. Here they put me on a drip, gave me the medicine and I asked for water. From there I got better little by little.`],
          1: [`Me voy un mes con Yolanda. Tomo mis medicinas, voy a la cita y después regreso a la cocina medio tiempo. El jefe me aguantó el puesto.`, `I'm going to Yolanda's for a month. I take my medicines, go to the appointment and then go back to the kitchen part time. The boss held my spot.`]
        },
        need: [`Goal-directed`, `Coherent and relevant`],
        wrong: {
          'Thought blocking': `He pauses before answering, but he finishes each idea without sudden stops.`,
          'Some circumstantiality': `He reaches the point directly.`,
          'Loose associations': `His ideas connect in a clear order.`
        },
        doc: `Goal-directed, coherent and relevant; short pauses before answers; clear and realistic plan for home`,
        why: `A patient who was mute needs a fresh look at thought process, because nobody could assess it on arrival. Ask for the story in order. Short pauses are common after a severe depression and are not the same as blocking.`
      },
      positive: {
        obs: `Attends to you the whole time. Does not stare past you or seem to listen to anything else.`,
        ans: {
          0: [`No, doctora. Nunca he oído voces. Oía la de ustedes y no podía contestar, que es otra cosa.`, `No, Doctor. I've never heard voices. I heard all of you and couldn't answer, which is something else.`],
          1: [`No, nadie me susurra. Bueno, mi hermana, cuando cree que estoy dormido.`, `No, nobody whispers to me. Well, my sister, when she thinks I'm asleep.`],
          2: [`No, sombras tampoco.`, `No, no shadows either.`],
          3: [`No. Aquí me cuidaron. Nadie me quiere hacer daño.`, `No. They took care of me here. Nobody wants to harm me.`],
          4: [`Yo sentía que ya no servía para nada. Ahora veo que era la depresión hablando. Todavía me lo creo un poquito en las mañanas, pero ya no tanto.`, `I felt I was no good for anything anymore. Now I see it was the depression talking. I still believe it a little in the mornings, but not so much.`],
          5: [`No, voces nunca hubo, ni que me dijeran eso ni otra cosa.`, `No, there were never voices, telling me that or anything else.`]
        },
        key: [0, 4],
        need: [`No hallucinations elicited`, `Not responding to internal stimuli`],
        wrong: {
          'Residual auditory hallucinations, less frequent': `Hearing the staff while he could not move was real hearing, not a hallucination.`,
          'Delusions persist': `His feeling of being useless is a depressive thought that he can question. No fixed false belief is described.`,
          'Delusions no longer held': `No delusions were recorded on admission, so there is nothing to mark as gone.`
        },
        doc: `No hallucinations elicited; not responding to internal stimuli; no delusions held; earlier feeling of uselessness much less, seen by him as part of the depression`,
        why: `Ask these questions now that he can answer them. Severe depression with catatonia can carry psychotic features, and on arrival no one could check. Listen closely to "oía todo": he heard real people, and that also means the team should always speak to a mute patient with respect.`
      },
      negative: {
        obs: `Ward notes: eats in the dining room, showers each morning, goes to group, helped a patient open his lunch tray. Speaks little in large groups.`,
        ans: {
          0: [`Algo. El grupo de cocina me gustó, aunque lo que llaman salsa ahí es puro jitomate.`, `Somewhat. I liked the cooking group, although what they call salsa there is just tomato.`],
          1: [`Con el señor de al lado sí platico. En el grupo grande hablo poco, pero así soy.`, `I do chat with the man next door. In the big group I talk little, but that's how I am.`],
          2: [`Tengo más ganas. No como antes todavía. Ya quiero cocinar algo con sal de verdad.`, `I feel more like it. Not like before yet. I want to cook something with real salt.`],
          3: [`Sí, diario. Me baño y me peino sin que me digan.`, `Yes, daily. I bathe and comb my hair without being told.`]
        },
        key: [2],
        need: [[`None noted`, `Mild blunting`]],
        wrong: {
          Avolition: `He gets up, bathes and joins groups on his own, and he wants to cook.`,
          'Alogia (poverty of speech)': `Mutism was part of the catatonia. Today his answers are short but full, with detail and humor.`,
          'Poor self-care': `He showers and tidies himself without prompting.`,
          Anhedonia: `Interest is coming back: he enjoyed the cooking group and wants to cook.`
        },
        doc: `None noted (mild residual blunting acceptable); self-care independent, attends groups, interest returning`,
        why: `The stillness and silence on arrival were catatonia, so do not carry them forward as negative symptoms. Ask what he enjoys and check it against the ward notes. Interest that is only partly back is a point for follow-up.`
      },
      suicide: {
        ans: {
          0: [`No. Cuando pude hablar le dije que sentía que ya no servía para nada y que no quería despertar. Pero hace más de una semana que no pienso eso.`, `No. When I could speak I told you I felt I was no good for anything and didn't want to wake up. But I haven't thought that for more than a week.`],
          1: [`No, ningún plan. Ni antes tuve.`, `No, no plan. I didn't have one before either.`],
          2: [`Le digo a Yolanda luego luego, antes de quedarme callado. Y llamo al 988 o me voy a urgencias.`, `I tell Yolanda right away, before I go quiet. And I call 988 or go to the emergency room.`]
        },
        key: [0, 2],
        need: [[`Denies suicidal ideation, plan, or intent`, `None`]],
        wrong: {
          'Passive death wish, no plan or intent': `He had this wish before. He has not had it for more than a week. Record it as history.`,
          'Active suicidal ideation (reassess discharge)': `He denies current thoughts, plan and intent.`
        },
        doc: `Denies suicidal ideation, plan, or intent for more than a week; earlier passive wish not to wake up and feeling of uselessness, no plan; will tell Yolanda, call 988 (oprima 2) or go to the emergency room`,
        why: `Ask directly and write both the past and the present. His risk deserves care: a man with recurrent severe depression just after discharge. His plan should include telling someone early, because going silent is how this episode began. Talk with him and Yolanda about securing medicines and other dangerous items at home.`
      },
      homicide: {
        ans: {
          0: [`No, doctora. Los cuchillos son para la cebolla.`, `No, Doctor. Knives are for onions.`],
          1: [`Con nadie. El único que me hizo enojar fue el que me picaba con la aguja a las cinco de la mañana, y ya lo perdoné.`, `With no one. The only one who made me angry was the one sticking me with the needle at five in the morning, and I've forgiven him.`]
        },
        key: [0],
        need: [[`Denies homicidal ideation`, `None`]],
        doc: `Denies homicidal ideation`,
        why: `Ask it plainly even with a joking patient. Note the joke as humor after a clear "no". If an answer were only a joke, you would ask again until it was clear.`
      },
      orientation: {
        ans: {
          0: [`Es miércoles. La fecha se la debo, pero es fin de mes, porque ya me toca la renta.`, `It's Wednesday. I owe you the date, but it's the end of the month, because the rent is due.`],
          1: [`En el hospital, en la unidad de psiquiatría.`, `In the hospital, on the psychiatry unit.`],
          2: [`La doctora que me movía el brazo. De eso sí me acuerdo.`, `The doctor who kept moving my arm. That I do remember.`]
        },
        need: [`Oriented to time, place, and person (×3)`],
        wrong: {
          'Disoriented to time': `He knows the day and that it is the end of the month. Missing the exact date is common after a long stay.`,
          'Disoriented to person': `He knows who you are and why he remembers you.`
        },
        doc: `Oriented to time, place, and person (×3)`,
        why: `On arrival orientation could not be assessed. Now it can, so record it. A new drop in orientation would call for a medical check, including for too much sedation.`
      },
      memory: {
        ans: {
          0: [`Pelota, árbol, llave.`, `Ball, tree, key.`],
          1: [`Pelota... árbol... y llave.`, `Ball... tree... and key.`],
          2: [`Huevos revueltos sin chiste y un pan tostado.`, `Bland scrambled eggs and toast.`],
          3: [`Hace casi tres semanas. De los primeros tres días me acuerdo a pedazos. Oía todo, doctora. Quería contestar y el cuerpo no me hacía caso. Oí cuando mi hermana me hablaba de mi mamá.`, `Almost three weeks ago. I remember the first three days in pieces. I heard everything, Doctor. I wanted to answer and my body wouldn't obey me. I heard my sister talking to me about my mom.`],
          4: [`En Puebla. De ahí traigo el mole.`, `In Puebla. That's where my mole comes from.`]
        },
        key: [3],
        need: [`Intact immediate, recent, and remote memory`],
        wrong: {
          'Impaired recent memory': `He recalls all three words and today's breakfast. The patchy recall covers only the first three days of the stay.`,
          'Impaired remote memory': `He recalls where he was born and his life before admission.`
        },
        doc: `Intact immediate (3/3), recent (3/3 recall, breakfast) and remote memory; patchy recall of the first three days of admission only, during the catatonia and early treatment; reports he heard people speaking and could not respond`,
        why: `Separate today's memory from the gap in the first days. The catatonia and the sleepiness from lorazepam can both leave patchy recall. His account that he heard everything matters for him and his sister. Ask how that experience feels to him now.`
      },
      insight: {
        ans: {
          0: [`Porque me quedé como estatua y no comía ni tomaba agua. Me dijeron que se llama catatonia y que venía de la depresión.`, `Because I turned into a statue and wasn't eating or drinking water. They told me it's called catatonia and that it came from the depression.`],
          1: [`Sí. Depresión, y no es la primera vez. Yo creía que con echarle ganas se quitaba.`, `Yes. Depression, and it's not the first time. I thought that by pushing myself it would go away.`],
          2: [`Sí. La otra vez la dejé porque ya me sentía bien, y mire. La sertralina la sigo, y la otra la voy bajando como dice el calendario.`, `Yes. Last time I stopped it because I felt fine, and look. I keep taking the sertraline, and the other one I lower as the calendar says.`],
          3: [`Que me vuelva a quedar trabado. Y si dejo el lorazepam de golpe, es peligroso.`, `That I get stuck again. And if I stop the lorazepam all at once, it's dangerous.`]
        },
        key: [1, 2],
        need: [`Good`, `Grade 5: intellectual insight`],
        ok: [`Grade 6: true emotional insight`, `Fair`],
        wrong: {
          Poor: `He names the illness, links stopping medicine to relapse and accepts treatment.`,
          'Grade 3: blames others/external factors': `He does not blame the job or other people for the illness.`,
          'Grade 4: aware, cause unknown in self': `He can name what happened and connect it to depression and to stopping his medicine.`
        },
        doc: `Good (grade 5): accepts recurrent depression with catatonia, links stopping medicine to relapse, agrees to continue sertraline and the lorazepam taper`,
        why: `He understands the illness and what to do, so grade 5 fits. Whether this holds up will show at home, when he feels well again. That was the moment he stopped medicine before, so name it with him.`
      },
      judgment: {
        ans: {
          0: [`Antes de que se acabe llamo a la clínica o a la farmacia. Como con el gas de la cocina: no espero a que se apague.`, `Before it runs out I call the clinic or the pharmacy. Like the kitchen gas: I don't wait for it to go out.`],
          1: [`Voces no tuve. Pero si me empiezo a apagar otra vez, a hablar menos, le digo a Yolanda y vamos a urgencias el mismo día.`, `I didn't have voices. But if I start shutting down again, talking less, I tell Yolanda and we go to the emergency room the same day.`],
          2: [`Aviso, salgo con calma por la salida de emergencia y llamo al 911.`, `I warn people, leave calmly by the emergency exit and call 911.`],
          3: [`Cristal nunca. Las cervezas con los muchachos de la cocina, por ahora no, por la medicina. Me pido un agua fresca.`, `Never meth. The beers with the kitchen guys, not for now, because of the medicine. I'll order an agua fresca.`]
        },
        key: [0, 1],
        need: [`Good`],
        ok: [`Intact test judgment`, `Intact social judgment`],
        wrong: {
          'Impaired social judgment': `His plans for medicine, warning signs and alcohol are realistic.`,
          Poor: `He gives safe and specific answers.`
        },
        doc: `Good: intact test and social judgment; refills before running out, goes to the emergency room the same day if slowing returns, no alcohol`,
        why: `Change the voices question to his own warning sign, which is slowing down and going quiet. Add one practical point: he should not drive while lorazepam makes him sleepy. Ask about knives, stoves and his return to the kitchen too.`
      },
      sleep: {
        obs: `Sleep chart: about 7 hours a night this week, without long waking. Awake and alert during the day.`,
        ans: {
          0: [`Bien. Unas siete horas, de corrido. En la cocina nunca dormí tanto.`, `Good. About seven hours, straight through. Working in the kitchen I never slept this much.`],
          1: [`No, ya no. Hasta que entra la enfermera a las seis.`, `No, not anymore. Not until the nurse comes in at six.`],
          2: [`Ya casi no. Los primeros días con la medicina sí me andaba cayendo.`, `Hardly now. The first days on the medicine I was nodding off.`],
          3: [`¿Energía de más? Ojalá. Todavía me canso de subir la escalera.`, `Extra energy? I wish. I still get tired climbing the stairs.`]
        },
        key: [0, 2],
        need: [`Good`, `7–8 hours, uninterrupted`],
        wrong: {
          'Daytime sedation': `He was sleepy in the first days. He is alert now.`,
          'Reduced need for sleep': `He sleeps well and still feels tired.`,
          Poor: `He sleeps about 7 hours without waking.`
        },
        doc: `Good: about 7 hours, uninterrupted (sleep chart); hardly any daytime sleepiness now`,
        why: `Little sleep came just before this episode, so it is a warning sign to write in his safety plan. Sleepiness during the taper should be reported too. He should not drive while sleepy.`
      },
      adverse: {
        obs: `Chart: sleepiness from lorazepam in the first days. Fluids by vein for two days. No restraint, no falls, no pressure sores, no clots.`,
        ans: {
          0: [`Al principio, mucho sueño. Ahora ya casi nada.`, `At first, a lot of sleepiness. Now hardly any.`],
          1: [`No me caí ni nada. Me picaron el brazo por el suero, nada más.`, `I didn't fall or anything. They poked my arm for the drip, that's all.`]
        },
        key: [0],
        need: [`Sedation`],
        wrong: {
          None: `The chart records sleepiness from lorazepam in the first days.`,
          'Extrapyramidal symptoms': `The held postures and stiffness were signs of catatonia on arrival, not a side effect.`,
          'Medical illness during admission': `Medical causes were ruled out. The fluids treated the lack of drinking before he arrived.`,
          'Withdrawal symptoms': `None so far. Watch for them during the taper.`,
          'Agitation requiring restraint': `He was not restrained.`
        },
        doc: `Sedation from lorazepam in the first days, almost gone now; no restraint, falls, pressure sores or clots; fluids by vein for the first two days`,
        why: `Record the side effect and how it ended. The next doctor needs to know that he became sleepy on lorazepam while the taper continues.`
      },
      diagnosis: {
        ans: {
          0: [`Depresión con catatonia. La depresión ya la conocía. La otra palabra no la había oído nunca.`, `Depression with catatonia. I already knew depression. I had never heard the other word.`],
          1: [`Yo cosas que no son no oí. Lo mío fue que el cuerpo no me obedecía, ¿verdad? ¿Me puede volver a pasar?`, `I didn't hear things that aren't there. What happened to me was that my body wouldn't obey me, right? Can it happen to me again?`],
          2: [`Qué bueno que lo diga. Yo pensaba que me había vuelto flojo, y una enfermera creía que no quería cooperar.`, `I'm glad you say that. I thought I had turned lazy, and a nurse thought I didn't want to cooperate.`]
        },
        key: [1],
        need: [`Major depressive disorder, recurrent`],
        wrong: {
          'Schizophrenia, first episode, currently in partial remission': `Catatonia occurs in mood disorders too. He has a history of depression and no psychotic symptoms.`,
          'Bipolar I disorder, current episode manic': `There is no history of mania. Keep asking about it while he takes an antidepressant.`
        },
        doc: `Major depressive disorder, recurrent, severe, with catatonia; medical causes ruled out`,
        why: `The form has no words for "severe, with catatonia", so write them in full. Catatonia is a specifier, and it can return. Answer his question honestly: yes, it can, and that is why he and his sister learn the early signs. Change the second script line, because he had no hallucinations.`
      },
      medications: {
        ans: {
          0: [`La sertralina en la mañana. Y el lorazepam, ¿ese también en la noche nomás?`, `Sertraline in the morning. And the lorazepam, is that one just at night too?`],
          1: [`¿Inyección? A mí no me dijeron de ninguna inyección.`, `Injection? Nobody told me about any injection.`],
          2: [`Sertralina cien, una en la mañana. El lorazepam como dice la hoja, bajando poco a poco, sin quitarlo de golpe. Nada de alcohol y no manejo si tengo sueño.`, `Sertraline one hundred, one in the morning. Lorazepam as the sheet says, lowering little by little, without stopping it all at once. No alcohol, and I don't drive if I'm sleepy.`],
          3: [`Yo las recojo en la farmacia de la esquina. El seguro de él las cubre, ya pregunté. Y le voy a marcar el calendario en el refrigerador.`, `I'll pick them up at the corner pharmacy. His insurance covers them, I already asked. And I'll mark the calendar for him on the refrigerator.`, `Yolanda (sister)`],
          4: [`No la dejo. La vez pasada me sentí bien y la dejé. Ya aprendí a la mala.`, `I won't stop it. Last time I felt fine and stopped it. I learned the hard way.`],
          5: [`¿Litio? De ese no tomo, ¿o sí? Porque en la hoja no viene.`, `Lithium? I don't take that one, do I? Because it isn't on the sheet.`]
        },
        key: [2, 3],
        need: [`Sertraline ___ mg tab, ___`, `Teach-back done, correct`, `Family supervises medication`],
        wrong: {
          'Teach-back incorrect, re-taught': `His teach-back was correct: the dose and time of sertraline, the slow taper, no alcohol and no driving while sleepy.`,
          'Olanzapine ___ mg tab, 1 tab at bedtime': `No antipsychotic was prescribed. Antipsychotics can worsen catatonia and he has no psychosis.`,
          'Lithium carbonate ___ mg tab, ___': `He takes no lithium.`
        },
        doc: `Sertraline 100 mg tab, 1 tab each morning. Lorazepam taper by written calendar (no pick on the form): never stop at once, because catatonia can return and sudden stopping is dangerous. No alcohol; do not drive while sleepy. Teach-back correct; Yolanda supervises medicines and marks the calendar; insurance coverage checked`,
        why: `Lorazepam has no pick, so write it in full with the calendar. Answer his first question from that calendar, not from memory. Teach him and Yolanda together. Ask him who keeps the tablets, and give only enough to last until the next visit if the team judges it safer.`
      },
      aftercare: {
        ans: {
          0: [`¿En cinco días? Ahí voy. Ya me lo dieron apuntado, con la dirección de la clínica.`, `In five days? I'll be there. They already gave it to me written down, with the clinic's address.`],
          1: [`Yo. Se viene un mes a mi casa. Le voy a dar las pastillas y a estar pendiente de que coma.`, `Me. He's coming to my house for a month. I'll give him his pills and keep an eye on whether he eats.`, `Yolanda (sister)`],
          2: [`Si habla menos cada día, si se mueve lento, si se queda en una sola posición, o no quiere comer ni tomar agua, lo llevo a urgencias o llamo al 911 ese mismo día.`, `If he talks less each day, moves slowly, stays in one position, or won't eat or drink, I take him to the emergency room or call 911 that same day.`, `Yolanda (sister)`],
          3: [`Ya lo apuntó mi hermana y lo pegó en la puerta. El 988, y el 2 para español.`, `My sister already wrote it down and stuck it on the door. 988, and 2 for Spanish.`],
          4: [`¿Unos días más? Si es por mi bien, pues ni modo. Pero yo pensé que hoy ya me iba. ¿Pasó algo?`, `A few more days? If it's for my own good, oh well. But I thought I was leaving today. Did something happen?`]
        },
        key: [2, 1],
        need: [`Outpatient follow-up in 1–2 weeks`, `Follow-up appointment date and clinic given in writing`, `Family oriented on warning signs`, `Safety plan made with patient and family`],
        ok: [`Referred to ___`],
        wrong: {
          'Discharge deferred: ___': `He eats, drinks, moves and speaks on his own, denies suicidal thoughts and has a safe place to go.`,
          'Long-acting injectable schedule given': `He takes no injection.`,
          'Transferred to ___ unit due to ___': `He goes home to his sister's house.`
        },
        doc: `Home to Yolanda's house for the first month; outpatient psychiatry in 5 days, date and clinic given in writing (the nearest pick is follow-up in 1–2 weeks); safety plan made with patient and sister; family taught warning signs (speaking less each day, moving slowly, staying in one position, not eating or drinking: emergency room or 911 the same day); 988 (oprima 2 for Spanish); his employer holds his job part time`,
        why: `The first weeks are the risky ones, so see him in 5 days, not in two weeks. Give Yolanda signs she can see and one clear action. Do not say the line about staying longer today. It is for a deferred discharge, and it only worries him here.`
      }
    }
  }
]);
