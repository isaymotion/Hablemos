/* Discharge practice case: Kevin leaves the unit after a second admission (id: family-meeting).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Same shape as psych-discharge-cases.js. Kevin answers most questions; family members answer some (3rd element).
   "La mota" = marijuana (Mexican slang). "La limpia" = a traditional cleansing.
   The patient is fictional. Medicine names and doses are teaching examples only. Crisis line 988 (oprima 2 for Spanish).
   Appends to window.PSYCH_DISCHARGE_CASES. */
window.PSYCH_DISCHARGE_CASES = (window.PSYCH_DISCHARGE_CASES || []).concat([
  {
    id: `family-meeting`,
    title: `Kevin goes home: a new monthly injection, tablets for two weeks, and a calmer house`,
    level: `B2`,
    speaker: `Kevin`,
    dx: `Schizophrenia, multiple episodes, currently in partial remission`,
    decision: {
      discharge: true,
      why: `Discharge today, day 18. Kevin's psychotic symptoms are much better: only occasional faint voices without commands, and no more suspicion of the neighbors. He denies suicidal and homicidal thoughts, sleeps well and tolerates aripiprazole, including the first long-acting injection on day 16. The main risk is relapse if he stops the tablets too early or misses the next injection, with cannabis and criticism at home adding to it. The plan covers this with 10 mg tablets for 14 days after the first injection, a written injection date, an early psychosis program, a family that knows the warning signs and a crisis plan.`
    },
    setting: `Inpatient psychiatry unit, day 18, the day of discharge. Kevin, 21, was admitted for the second time after he stopped his monthly injection. The family meeting was on day 9. He has signed consent for his parents, Don Arturo and Doña Maribel, and his uncle, Tío Beto, to receive information about his discharge. They join for part of the interview. You use usted with everyone. A qualified interpreter is available for the parents.`,
    chart: [
      `Second admission for schizophrenia, about three months after he stopped his monthly long-acting injection. Reasons he gave: stiffness, sleepiness, and feeling well. History of smoking cannabis ("mota") with friends.`,
      `On admission the medicine in the earlier injection (haloperidol) was restarted by mouth, and the stiffness came back. After the family meeting on day 9 it was changed, with Kevin, to aripiprazole by mouth, which he tolerated well. The stiffness went away.`,
      `Day 16: first aripiprazole long-acting injection, 400 mg. Aripiprazole tablets 10 mg a day continue for 14 days after that first injection, then stop. Next injection one month after the first, date given in writing.`,
      `Now: calm, joins groups with some prompting, showers after a reminder. Voices only now and then, low, with no commands. Suspicion about the neighbors gone. Denies suicidal and homicidal thoughts. Sleeps about 8 hours. No restraint during the stay.`,
      `Plan: home with his parents. Referral to a first-episode / early psychosis program. Outpatient follow-up in 1 to 2 weeks. Crisis plan with 988 and 911. Tío Beto will drive him to the injection. Consent for family information on file; Kevin decides who gets it.`
    ],
    fields: {
      behavior: {
        obs: `Sits at the table in a clean sweatshirt, hair still wet from the shower. Calm, looks at you when he answers, waits for his parents to finish. No stiffness, pacing or fidgeting.`,
        ans: {
          0: [`Bien. Ya con la mochila lista.`, `Good. My backpack's already packed.`],
          1: [`Sí, pero rapidito, ¿no? Mi tío está estacionado afuera.`, `Yes, but quick, right? My uncle is parked outside.`]
        },
        need: [`Calm`, `Cooperative`, `Good eye contact`, `Fairly groomed`],
        ok: [`Well groomed`],
        wrong: {
          Guarded: `He answers openly. The suspicion from admission has gone.`,
          Irritable: `He was irritable when the family meeting began. Today his wish to leave is ordinary impatience.`,
          Restless: `He sits still. Still ask about inner restlessness, which aripiprazole can cause.`
        },
        doc: `Calm, cooperative, good eye contact, fairly groomed; no abnormal movements`,
        why: `Compare with admission and with the family meeting. Look for stiffness and restlessness while you talk, because both change whether a young patient will stay on a medicine.`
      },
      mood: {
        obs: `Small smile when he talks about going home. Face moves little for the rest of the interview. Expression fits what he says.`,
        ans: {
          0: [`Bien, con ganas de irme.`, `Good, eager to leave.`],
          1: [`Contento porque me voy. Un poco nervioso de que mi apá me empiece a decir cosas.`, `Happy because I'm leaving. A little nervous that my dad will start saying things to me.`],
          2: [`Un siete. La comida le quita un punto.`, `A seven. The food takes off a point.`]
        },
        quote: `Bien, con ganas de irme. (Good, eager to leave.)`,
        key: [0, 1],
        need: [`Euthymic mood`, `Restricted affect`, `Congruent affect`],
        ok: [`Blunted affect`],
        wrong: {
          'Flat affect': `He smiles about going home. Expression is reduced, not absent.`,
          'Mildly elevated mood': `His eagerness to leave is ordinary. There is no excess energy or fast speech.`,
          'Full range affect': `His face moves little beyond one small smile.`
        },
        doc: `"Bien, con ganas de irme." (Good, eager to leave.) Mood 7/10, euthymic; restricted, congruent affect`,
        why: `Quote him and describe the affect you see. His worry about his father's comments is useful: bring it into the plan for home. A narrow range can be part of the illness or a medicine effect, so follow it.`
      },
      process: {
        obs: `Answers to the point, in order, at a normal pace.`,
        ans: {
          0: [`Dejé la inyección, empecé a oír voces otra vez y pensaba que los vecinos me estaban vigilando. Me trajeron. Primero me dieron la medicina de antes y me puse tieso. Después de la junta me la cambiaron, y antier me pusieron la inyección nueva.`, `I stopped the injection, started hearing voices again and thought the neighbors were watching me. They brought me in. First they gave me the old medicine and I got stiff. After the meeting they changed it, and the day before yesterday they gave me the new injection.`],
          1: [`Llegar a mi casa, dormir en mi cama, ir al programa ese y ponerme la otra inyección. Luego ver lo de estudiar o trabajar.`, `Get home, sleep in my bed, go to that program and get the next shot. Then see about school or work.`]
        },
        need: [`Goal-directed`, `Coherent and relevant`],
        wrong: {
          'Some tangentiality': `He reaches the point of each question.`,
          'Thought blocking': `He speaks without sudden stops.`,
          'Loose associations': `His account is connected and in order.`
        },
        doc: `Goal-directed, coherent and relevant`,
        why: `An open question about the stay shows both thought process and what he understood. His timeline matches the chart, including the change of medicine.`
      },
      positive: {
        obs: `Attends throughout. Does not stop to listen or glance at corners of the room.`,
        ans: {
          0: [`A veces, muy de vez en cuando, y bajito. No me mandan nada. Ya no les hago caso.`, `Sometimes, only once in a while, and faint. They don't tell me to do anything. I don't pay them attention anymore.`],
          1: [`Susurrando así, pues eso, de vez en cuando. Antier en la noche un ratito.`, `Whispering like that, well, that's it, once in a while. The night before last, for a little bit.`],
          2: [`No, sombras no.`, `No, no shadows.`],
          3: [`No. Ya no.`, `No. Not anymore.`],
          4: [`Lo de los vecinos ya no lo creo. Yo creo que era la enfermedad, porque ellos ni me pelan.`, `I don't believe the thing about the neighbors anymore. I think it was the illness, because they don't even notice me.`],
          5: [`No, nunca me han dicho que me haga daño. Si me dijeran, le aviso a alguien.`, `No, they have never told me to hurt myself. If they did, I'd tell someone.`]
        },
        key: [0, 4, 5],
        need: [`Residual auditory hallucinations, less frequent`, `Not responding to internal stimuli`, `Delusions no longer held`],
        wrong: {
          'No hallucinations elicited': `He still hears voices now and then.`,
          'Command auditory hallucinations, persist (reassess discharge)': `The voices give no commands. Ask and write that down.`,
          'Residual persecutory ideas, less intense': `He no longer believes the neighbors are watching him.`,
          'Delusions persist': `He now explains the belief about the neighbors as part of the illness.`
        },
        doc: `Residual auditory hallucinations, occasional and faint, no commands; not responding to internal stimuli; suspicion of neighbors no longer held`,
        why: `Occasional voices do not block discharge when there are no commands, he can cope and the team knows. Write how often and what they say. Thank him for telling you, so that he keeps telling.`
      },
      negative: {
        obs: `Ward notes: showers after a reminder, joins groups when someone invites him, spends free time lying down. Chats with one peer about music.`,
        ans: {
          0: [`El de música sí. A los otros voy si me van a buscar.`, `The music one, yes. I go to the others if someone comes to get me.`],
          1: [`Con un vato que también le gusta la música.`, `With a guy who also likes music.`],
          2: [`Tengo ganas, pero me cuesta arrancar. No es que sea flojo, ¿eh? Ya que empiezo, sí le sigo.`, `I want to, but it's hard to get started. It's not that I'm lazy, okay? Once I start, I keep going.`],
          3: [`Sí, pero a veces me tienen que decir.`, `Yes, but sometimes they have to tell me.`]
        },
        key: [2],
        need: [`Avolition`],
        ok: [`Mild blunting`],
        wrong: {
          'None noted': `He needs a push to start groups and bathing.`,
          'Poor self-care': `He is fairly groomed and does bathe. The difficulty is in getting started.`,
          Anhedonia: `He enjoys music and the music group.`,
          Asociality: `He chats with a peer and wants to be with others.`
        },
        doc: `Avolition: needs prompting to start activities and hygiene, continues once started; enjoys music; mild blunting`,
        why: `Call it a symptom, not laziness, and say so in front of the family. A small daily routine with encouragement helps more than scolding. The early psychosis program can work on this.`
      },
      suicide: {
        ans: {
          0: [`No, no he pensado en eso.`, `No, I haven't thought about that.`],
          1: [`No, ningún plan.`, `No, no plan.`],
          2: [`Le digo a mi amá, o si me da pena, llamo al 988. Ese sí lo puedo hacer yo solo.`, `I tell my mom, or if I'm embarrassed, I call 988. That one I can do on my own.`]
        },
        key: [0, 2],
        need: [[`Denies suicidal ideation, plan, or intent`, `None`]],
        wrong: {
          'Passive death wish, no plan or intent': `He reports no wish to die.`
        },
        doc: `Denies suicidal ideation, plan, or intent; will tell his mother or call 988 (oprima 2)`,
        why: `Young people with schizophrenia carry a raised suicide risk, more so after discharge and as insight grows. Ask directly, alone if you can, and repeat it at each visit. Make sure the plan has a route he is willing to use.`
      },
      homicide: {
        ans: {
          0: [`No, a nadie.`, `No, not anyone.`],
          1: [`No. Con mi apá me enojo, pero no para hacerle nada. Me meto a mi cuarto y ya.`, `No. I get angry with my dad, but not to do anything to him. I go to my room and that's it.`]
        },
        key: [0, 1],
        need: [[`Denies homicidal ideation`, `None`]],
        wrong: {
          'Homicidal ideation present (reassess discharge)': `Anger at his father with no wish or plan to harm is not homicidal ideation.`
        },
        doc: `Denies homicidal ideation; some anger with his father, no intent to harm, goes to his room to calm down`,
        why: `Ask about the neighbors too, since they were part of his suspicion. Anger at home is common and belongs in the family plan: a pause, a quiet room and fewer critical comments.`
      },
      orientation: {
        ans: {
          0: [`Es viernes. El día no me lo sé bien, como diecitantos.`, `It's Friday. I don't really know the date, the teens sometime.`],
          1: [`En la unidad, en el hospital.`, `On the unit, at the hospital.`],
          2: [`Mi doctora. Bueno, la que me cambió la medicina.`, `My doctor. Well, the one who changed my medicine.`]
        },
        need: [`Oriented to time, place, and person (×3)`],
        wrong: {
          'Disoriented to time': `He knows the day and roughly the date.`
        },
        doc: `Oriented to time, place, and person (×3)`,
        why: `Being unsure of the exact date is common on a unit. He knows the day, the place and your role.`
      },
      memory: {
        ans: {
          0: [`Pelota, árbol, llave.`, `Ball, tree, key.`],
          1: [`Pelota, árbol... llave.`, `Ball, tree... key.`],
          2: [`Cereal y un plátano.`, `Cereal and a banana.`],
          3: [`Hace como dos semanas y media. Era de noche.`, `About two and a half weeks ago. It was nighttime.`],
          4: [`En Phoenix. Mis papás son de Michoacán.`, `In Phoenix. My parents are from Michoacán.`]
        },
        need: [`Intact immediate, recent, and remote memory`],
        wrong: {
          'Impaired recent memory': `He recalls the three words, breakfast and when he arrived.`
        },
        doc: `Intact immediate (3/3), recent (3/3 recall, breakfast, admission) and remote memory`,
        why: `Cognition is grossly intact at the bedside. Attention and memory problems in schizophrenia can be subtle, so ask about school and work and refer for testing if he struggles.`
      },
      insight: {
        ans: {
          0: [`Porque dejé la inyección y me volví a poner mal. Eso sí lo entiendo.`, `Because I stopped the injection and got bad again. That I do understand.`],
          1: [`Pues sí, algo tengo. Esquizofrenia, me dijeron. No me gusta cómo suena.`, `Well yes, I have something. Schizophrenia, they told me. I don't like how it sounds.`],
          2: [`Sí, por ahora. Si ya estoy bien un año, a lo mejor ya no, ¿no?`, `Yes, for now. If I'm fine for a year, maybe not anymore, right?`],
          3: [`Que me regresen las voces y acabe aquí otra vez.`, `That the voices come back and I end up here again.`]
        },
        key: [1, 2],
        need: [`Fair`],
        ok: [`Grade 4: aware, cause unknown in self`, `Grade 5: intellectual insight`],
        wrong: {
          Good: `He accepts treatment for now but hopes to stop once he has been well for a while.`,
          Poor: `He links stopping the injection to the relapse and accepts the new one.`,
          'Grade 1: complete denial': `He says he has something and names it.`
        },
        doc: `Fair (grade 4 to 5): accepts he has an illness and links stopping the injection to relapse; dislikes the diagnosis and thinks he may not need medicine once well`,
        why: `Do not argue with his hope of stopping one day. Ask him to decide any change with his psychiatrist, never alone. Insight grows with time, a medicine he can tolerate and a team he trusts.`
      },
      judgment: {
        ans: {
          0: [`Le digo a mi amá o llamo a la clínica antes de que se acaben.`, `I tell my mom or call the clinic before they run out.`],
          1: [`Si se ponen más fuertes, llamo a la clínica ese mismo día. Si me dicen que haga algo, al 911.`, `If they get louder, I call the clinic that same day. If they tell me to do something, 911.`],
          2: [`Salirme y avisarle a alguien del cine.`, `Get out and tell someone at the theater.`],
          3: [`Cristal no. Alcohol casi ni me gusta. El rollo va a ser la mota, porque mis cuates fuman. Les voy a decir que no, que me pone mal. Si insisten, me voy.`, `No meth. I don't even like alcohol much. The issue will be weed, because my friends smoke. I'll tell them no, that it makes me bad. If they push, I leave.`]
        },
        key: [1, 3],
        need: [`Fair`, `Intact test judgment`],
        ok: [`Intact social judgment`],
        wrong: {
          Good: `His plans are reasonable but not yet tried, and his friends still smoke.`,
          Poor: `He gives safe answers and has a plan for the mota.`,
          'Impaired social judgment': `He names the real risk himself and says what he will do.`
        },
        doc: `Fair: intact test judgment; plans to call the clinic for worse voices and 911 for commands; says he will refuse cannabis, friends still use`,
        why: `He raised the mota himself, so praise that and do not lecture. Cannabis raises the risk of relapse. Rehearse the refusal with him and ask about use without scolding at each visit.`
      },
      sleep: {
        obs: `Sleep chart: about 8 hours a night this week.`,
        ans: {
          0: [`Bien, como ocho horas.`, `Good, about eight hours.`],
          1: [`No, duermo de corrido.`, `No, I sleep straight through.`],
          2: [`No, ya no. Con la de antes sí andaba dormido todo el día.`, `No, not anymore. With the old one I was asleep all day.`],
          3: [`No, normal. Cuando me pongo mal sí me quedo despierto toda la noche.`, `No, normal. When I get bad I do stay up all night.`]
        },
        key: [0, 3],
        need: [`Good`, `7–8 hours, uninterrupted`],
        wrong: {
          'Daytime sedation': `He is not sleepy by day now.`,
          'Reduced need for sleep': `He sleeps about 8 hours.`,
          'Difficulty initiating sleep': `He reports no trouble falling asleep.`
        },
        doc: `Good: about 8 hours, uninterrupted; no daytime sleepiness; staying up all night is one of his warning signs`,
        why: `His own answer gives you a warning sign. Add it to the family's list: nights awake mean a call to the clinic the same day.`
      },
      adverse: {
        obs: `Chart: stiffness came back on haloperidol by mouth and went away after the change to aripiprazole. No restraint, no falls.`,
        ans: {
          0: [`Ahorita no. Con la primera que me dieron aquí me puse tieso, como robot. Con la nueva ya se me quitó.`, `Not right now. With the first one they gave me here I got stiff, like a robot. With the new one it went away.`],
          1: [`No me lastimé ni me amarraron ni nada.`, `I didn't get hurt, and they didn't tie me down or anything.`]
        },
        key: [0],
        need: [`Extrapyramidal symptoms`],
        wrong: {
          None: `He had stiffness during this stay. Record it even though it has resolved.`,
          Akathisia: `He reports no inner restlessness. Keep asking, since aripiprazole can cause it.`,
          'Agitation requiring restraint': `No restraint was used.`
        },
        doc: `Extrapyramidal symptoms (stiffness) on haloperidol, resolved after change to aripiprazole; no restraint, no falls`,
        why: `This is the reason he stopped treatment before, so it must travel with him. Tell him to report stiffness or restlessness early. Both can be treated.`
      },
      diagnosis: {
        ans: {
          0: [`Esquizofrenia... ¿Eso quiere decir que estoy loco?`, `Schizophrenia... Does that mean I'm crazy?`],
          1: [`Sí, así me pasó con los vecinos. Se sentía bien real.`, `Yes, that's what happened to me with the neighbors. It felt really real.`],
          2: [`Ojalá mi apá oiga eso. Y mi tío, que dice que a lo mejor me hicieron un trabajo.`, `I hope my dad hears that. And my uncle, who says maybe someone put a spell on me.`]
        },
        key: [0, 2],
        need: [`Schizophrenia, multiple episodes, currently in partial remission`],
        wrong: {
          'Schizophrenia, first episode, currently in partial remission': `This is his second admission.`,
          'Schizophrenia, multiple episodes, currently in acute episode': `His symptoms are much reduced now.`,
          'Methamphetamine-induced psychotic disorder, with ___ use disorder': `There is no methamphetamine use. Cannabis can worsen psychosis, but it does not replace this diagnosis.`
        },
        doc: `Schizophrenia, multiple episodes, currently in partial remission; history of cannabis use`,
        why: `Answer "¿estoy loco?" plainly and kindly: it is an illness of how the brain works, it has treatment, and the word "loco" does not help. Say what recovery can look like for him, such as school or work.`
      },
      medications: {
        ans: {
          0: [`¿Y la de la noche? Ya me pusieron la inyección.`, `And the night one? They already gave me the shot.`],
          1: [`Cada mes. La próxima la tengo apuntada en el papel, un mes después de la primera.`, `Every month. I have the next one written on the paper, a month after the first.`],
          2: [`Pues como ya me pusieron la inyección, hoy dejo las pastillas, ¿no? Ah, ¿no? Va, entonces sigo con la de diez, una diaria, hasta completar catorce días desde la inyección, y luego ya no. Y la inyección cada mes.`, `Well, since I got the shot, I stop the pills today, right? Oh, no? Okay, so I keep taking the ten, one a day, until fourteen days from the shot are done, and then no more. And the shot every month.`],
          3: [`Yo voy a la farmacia. El seguro lo cubre, pero la inyección necesita permiso. La trabajadora social ya lo pidió y me dio un número por si hay problema.`, `I'll go to the pharmacy. The insurance covers it, but the shot needs approval. The social worker already requested it and gave me a number in case there's a problem.`, `Doña Maribel (mother)`],
          4: [`Ya sé. La otra vez me sentía bien y por eso la dejé. Si me cae mal, primero les digo.`, `I know. Last time I felt fine and that's why I stopped. If it doesn't agree with me, I tell you first.`],
          5: [`¿Litio? Yo no tomo litio. ¿Me lo van a poner también?`, `Lithium? I don't take lithium. Are you going to put me on that too?`]
        },
        key: [2, 3],
        need: [`Aripiprazole LAI ___ mg IM every month`, `Teach-back incorrect, re-taught`],
        ok: [`Teach-back done, correct`, `Family supervises medication`],
        wrong: {
          'Haloperidol decanoate ___ mg IM every 4 weeks': `He was changed to aripiprazole because of stiffness.`,
          'Benztropine ___ mg tab, ___': `No benztropine is on the discharge plan. The stiffness resolved with the change.`,
          'Paliperidone palmitate ___ mg IM every month': `His injection is aripiprazole.`,
          'Risperidone ___ mg tab, ___': `He takes no risperidone.`
        },
        doc: `Aripiprazole LAI 400 mg IM every month (first dose day 16, next date given in writing). Aripiprazole 10 mg tab, 1 a day until 14 days after the first injection, then stop. Teach-back incorrect at first (thought the tablets stopped today), re-taught, then correct. Pharmacy and prior authorization arranged by mother and social worker`,
        why: `Teach-back caught a real error that could have led to relapse. Explain that the injection takes time to work, so the tablets cover the gap. Put the stop date of the tablets on the calendar with him. Re-teaching is a success of the method, not a failure of the patient.`
      },
      aftercare: {
        ans: {
          0: [`Yo lo llevo a la inyección, doctora, ahí no le fallo. Y si él quiere, de paso lo llevo a una limpia. Las dos cosas, como quedamos.`, `I'll take him for the shot, Doctor, I won't let you down there. And if he wants, I'll also take him for a limpia. Both things, as we agreed.`, `Tío Beto (uncle)`],
          1: [`Entre su mamá y yo. Estoy tratando de no regañarlo. Ayer lo vi acostado y me aguanté, nomás le pregunté si me ayudaba con el carro.`, `His mother and I together. I'm trying not to scold him. Yesterday I saw him lying down and held back, I just asked if he'd help me with the car.`, `Don Arturo (father)`],
          2: [`Si no duerme, si se aísla, si vuelve a desconfiar de los vecinos o las voces suben, llamamos a la clínica ese día. Si habla de hacerse daño o hay peligro, al 911 o al 988.`, `If he doesn't sleep, pulls away, gets suspicious of the neighbors again or the voices get louder, we call the clinic that day. If he talks about hurting himself or there's danger, 911 or 988.`, `Doña Maribel (mother)`],
          3: [`Ya lo tengo en el cel. 988 y el 2 para español, aunque yo también puedo en inglés.`, `I've got it in my phone. 988 and 2 for Spanish, though I can do English too.`],
          4: [`¿Qué? ¿No que hoy me iba? Ya hice mi mochila.`, `What? Wasn't I leaving today? I already packed my backpack.`]
        },
        key: [1, 2],
        need: [`Referred to ___`, `Long-acting injectable schedule given`, `Family oriented on warning signs`, `Outpatient follow-up in 1–2 weeks`, `Safety plan made with patient and family`],
        ok: [`Follow-up appointment date and clinic given in writing`, `Interpreter arranged for follow-up`],
        wrong: {
          'Discharge deferred: ___': `He is calm, safe, tolerating treatment and has a plan.`,
          'Laboratory tests before follow-up: ___': `No test is needed before the first visit. Routine metabolic monitoring continues with the outpatient team.`,
          'Transferred to ___ unit due to ___': `He goes home with his parents.`
        },
        doc: `Home with parents. Referred to a first-episode / early psychosis program; outpatient follow-up in 1–2 weeks; long-acting injection schedule given, Tío Beto to drive him; family oriented on warning signs and on lowering criticism; crisis plan with 988 (oprima 2 for Spanish) and 911; limpia if Kevin wishes, alongside the injection; information shared with family by Kevin's consent`,
        why: `Check the consent before you share details, and speak to Kevin first. Praise Don Arturo's effort, because less criticism at home lowers relapse risk. Respect the limpia and keep the injection. Do not use the line about staying longer today.`
      }
    }
  }
]);
