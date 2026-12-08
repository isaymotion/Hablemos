/* Lesson extras part 15 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 7 B2 lessons in lessons-14.js
   (formal-written-requests to review-b2-words, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'formal-written-requests': {
    mistakes: [
      [`Quedo a su órdenes para cualquier duda.`, `Quedo a sus órdenes para cualquier duda.`, `The fixed closing formula uses the plural: a sus órdenes.`],
      [`Te escribo por medio de la presente, señor director.`, `Le escribo por medio de la presente, señor director.`, `A formal letter to a director uses usted, so the pronoun is le, not te.`],
      [`Le solicito que me da un permiso.`, `Le solicito que me dé un permiso.`, `Solicitar que asks for an action and needs the subjunctive: dé, with its accent.`]
    ],
    more: [
      [`Le escribo para pedir una constancia de la hospitalización de mi hermano.`, `I am writing to ask for a certificate of my brother's hospitalization.`],
      [`Adjunto el resumen del tratamiento de la paciente para su revisión.`, `Attached is the patient's treatment summary for your review.`],
      [`Le ruego que confirme la fecha de la próxima consulta.`, `I ask you to confirm the date of the next appointment.`],
      [`Le agradecería que me dejara salir una hora antes el viernes.`, `I would appreciate it if you let me leave an hour early on Friday.`],
      [`Me dirijo a usted para informarle que cambié de domicilio.`, `I am writing to inform you that I have changed my address.`],
      [`Reciba un cordial saludo.`, `Please receive my warm regards.`]
    ],
    quiz: [
      [`Which is the best subject line for an email to a clinic?`, [`Asunto: Solicitud de cita`, `Asunto: ¡Hola, qué onda!`, `Asunto: urgente urgente urgente`], 0, `A short, clear subject names the request.`],
      [`You write to a school principal you do not know. How do you start?`, [`Qué onda, director:`, `Estimado director:`, `Oye, director:`], 1, `Estimado is the standard formal greeting.`],
      [`Le ruego que ___ la cita.`, [`confirma`, `confirmó`, `confirme`], 2, `Rogar que asks for an action, so the subjunctive confirme follows.`],
      [`You write to a mother and a father. Which greeting is right?`, [`Estimada padres:`, `Estimados padres:`, `Estimado padres:`], 1, `The plural masculine Estimados covers a group of parents.`],
      [`Which phrase opens an official statement in a work note?`, [`Se cuenta que`, `Se platica que`, `Se hace constar que`], 2, `Se hace constar que means "it is hereby stated that".`],
      [`Which sentence asks the most politely?`, [`Le agradecería que revisara mi solicitud.`, `Revise mi solicitud ya.`, `Quiero que revise mi solicitud.`], 0, `Agradecería que plus the imperfect subjunctive is the softest request.`]
    ]
  },
  'delivering-difficult-news': {
    mistakes: [
      [`Lamento mucho de su pérdida.`, `Lamento mucho su pérdida.`, `Lamentar takes its object directly, with no preposition.`],
      [`No se preocupe, tómate el tiempo que necesites.`, `No se preocupe, tómese el tiempo que necesite.`, `Keep usted all the way through: tómese and necesite, not tú forms.`],
      [`Estamos aquí para acompañarte, señora.`, `Estamos aquí para acompañarla, señora.`, `With usted the pronoun is la for a woman, not te.`]
    ],
    more: [
      [`Lo que le voy a decir no es fácil de escuchar.`, `What I am going to tell you is not easy to hear.`],
      [`El equipo va a seguir con usted en cada paso.`, `The team will stay with you at every step.`],
      [`¿Quiere que llame a alguien de su familia para que lo acompañe?`, `Would you like me to call someone from your family to be with you?`],
      [`Lamento que haya tenido que esperar tanto.`, `I am sorry you had to wait so long.`],
      [`Sé que no es lo que esperaba.`, `I know this is not what you expected.`],
      [`Gracias por su paciencia.`, `Thank you for your patience.`]
    ],
    quiz: [
      [`You gave bad news and the patient is silent. What do you say?`, [`Tómese su tiempo; aquí estoy.`, `Bueno, siguiente tema.`, `¿Ya terminó de llorar?`], 0, `A gentle invitation respects the silence.`],
      [`Which sentence prepares the listener?`, [`Vamos a lo que sigue.`, `Tengo que hablarle de algo importante.`, `No es nada.`], 1, `A short warning gives the person a moment to get ready.`],
      [`Lamento que usted tenga que ___.`, [`esperó`, `esperaba`, `esperar`], 2, `Tener que takes an infinitive: tenga que esperar.`],
      [`Which question asks what the family already knows?`, [`¿Me entendieron, verdad?`, `¿Qué les han explicado hasta ahora?`, `¿Todo claro, sí?`], 1, `An open question shows what they were told and understood.`],
      [`The usted command of "sentarse" is:`, [`siéntate`, `sentarse`, `siéntese`], 2, `The usted command ends in -e, with se attached.`],
      [`Which sentence is the gentlest?`, [`Me temo que no mejoró como esperábamos.`, `No mejoró.`, `Usted no respondió.`], 0, `Me temo que cushions the news and avoids blame.`]
    ]
  },
  'nominalization-reports': {
    mistakes: [
      [`Hay un disminución del apetito.`, `Hay una disminución del apetito.`, `Nouns in -ción are feminine, so the article is una.`],
      [`El paciente refiere que dolor de cabeza.`, `El paciente refiere dolor de cabeza.`, `After refiere use a noun directly, or que plus a full clause such as que tiene dolor.`],
      [`La ausencia de síntomas fueron clara.`, `La ausencia de síntomas fue clara.`, `The verb agrees with ausencia (singular), not with síntomas.`]
    ],
    more: [
      [`La respuesta al tratamiento ha sido favorable.`, `The response to treatment has been favorable.`],
      [`Persiste la dificultad para conciliar el sueño.`, `The difficulty falling asleep continues.`],
      [`No se observa agitación durante la entrevista.`, `No agitation is observed during the interview.`],
      [`La llegada del autobús se retrasó.`, `The arrival of the bus was delayed.`],
      [`El aumento de los precios preocupa a mucha gente.`, `The rise in prices worries many people.`],
      [`La apertura del banco es a las nueve.`, `The opening of the bank is at nine.`]
    ],
    quiz: [
      [`Which chart line says the patient reports poor sleep?`, [`Refiere dificultad para dormir.`, `Niega dificultad para dormir.`, `Duerme bien.`], 0, `Refiere means reports; niega would mean denies.`],
      [`The noun from "mejorar" is:`, [`mejorado`, `mejoría`, `mejorando`], 1, `Mejoría is the noun.`],
      [`La ___ de apetito preocupa a la familia.`, [`perder`, `perdió`, `pérdida`], 2, `After la you need a feminine noun: la pérdida.`],
      [`Which of these nouns takes the article la?`, [`inicio`, `disminución`, `consumo`], 1, `Nouns in -ción are feminine.`],
      [`Talking to the patient, which question is the most natural?`, [`¿Hubo disminución de su apetito?`, `¿Presenta usted hipofagia?`, `¿Cómo ha estado su apetito?`], 2, `Plain words and verbs suit speech.`],
      [`Hubo una ___ del dolor después del tratamiento.`, [`disminución`, `disminuyó`, `disminuir`], 0, `After una you need a noun: disminución.`]
    ]
  },
  'review-b2-register': {
    mistakes: [
      [`Lamento decirle que su hijo esté enfermo.`, `Lamento decirle que su hijo está enfermo.`, `After lamento decirle que you announce a fact, so the verb is indicative.`],
      [`Le agradecería que me enviar los resultados.`, `Le agradecería que me enviara los resultados.`, `After que the verb must be conjugated, here in the imperfect subjunctive.`],
      [`Niega consumo de alcohol, pero refiere de consumo de tabaco.`, `Niega consumo de alcohol, pero refiere consumo de tabaco.`, `Refiere takes its object directly, with no preposition.`]
    ],
    more: [
      [`Le explico los resultados con calma y le dejo tiempo para hacer preguntas.`, `I will explain the results calmly and leave you time to ask questions.`],
      [`Se indica una cita de control en una semana.`, `A follow-up visit in one week is ordered.`],
      [`Lamento informarles que su familiar sigue en observación.`, `I am sorry to inform you that your relative is still under observation.`],
      [`Le escribo para agradecerle su ayuda.`, `I am writing to thank you for your help.`],
      [`Me temo que el camión ya salió.`, `I am afraid the bus has already left.`],
      [`La falta de tiempo es mi mayor problema.`, `The lack of time is my biggest problem.`]
    ],
    quiz: [
      [`Which line ends a formal email?`, [`Atentamente,`, `Besitos,`, `Ahí nos vemos,`], 0, `Atentamente is a formal sign-off.`],
      [`Lamento que su papá ___ enfermo.`, [`está`, `esté`, `estaba`], 1, `A feeling about something takes the subjunctive.`],
      [`A report line says "refiere ansiedad". What does it say?`, [`The patient denies anxiety`, `The patient asks about anxiety`, `The patient reports anxiety`], 2, `Refiere means reports.`],
      [`Which opening is formal?`, [`Me dirijo a usted para…`, `Oye, una cosa…`, `Mira, te cuento…`], 0, `Me dirijo a usted is formal and polite.`],
      [`Which sentence about the beds is correct?`, [`Lamento decirle de que no hay camas.`, `Lamento decirle que no hay camas.`, `Lamento decirle qué no hay camas.`], 1, `Decir takes que directly.`],
      [`Which noun phrase says "no tiene apetito"?`, [`la falta de apetito`, `el faltar apetito`, `la faltó de apetito`], 0, `Falta is the noun; it is followed by de.`]
    ]
  },
  'prefixes': {
    mistakes: [
      [`Es inlegal manejar sin licencia.`, `Es ilegal manejar sin licencia.`, `In- becomes il- before l.`],
      [`Siento una sobrecargo de trabajo.`, `Siento una sobrecarga de trabajo.`, `Carga is feminine and the prefix does not change that: una sobrecarga.`],
      [`Tiene una enfermedad subexistente.`, `Tiene una enfermedad preexistente.`, `The word for an illness that was there before is built with pre-.`]
    ],
    more: [
      [`Su comportamiento es impredecible cuando está agitado.`, `His behavior is unpredictable when he is agitated.`],
      [`Está tomando un antipsicótico desde hace un año.`, `He has been taking an antipsychotic for a year.`],
      [`La paciente se siente desanimada y sin energía.`, `The patient feels discouraged and without energy.`],
      [`Mi hermana es muy desordenada con sus papeles.`, `My sister is very messy with her papers.`],
      [`Voy a reorganizar la sala antes de la visita.`, `I am going to reorganize the room before the visit.`],
      [`Es incómodo dormir en esta silla.`, `It is uncomfortable to sleep in this chair.`]
    ],
    quiz: [
      [`The opposite of "cómodo" is:`, [`incómodo`, `descómodo`, `recómodo`], 0, `In- makes incómodo.`],
      [`In which word does in- change its spelling?`, [`inestable`, `imposible`, `incapaz`], 1, `Before p it becomes im-.`],
      [`Which prefix is in antiácido, a medicine against acid?`, [`sobre-`, `auto-`, `anti-`], 2, `Anti- means against; used in antiácido, antibiótico.`],
      [`Which word means "to make again"?`, [`deshacer`, `rehacer`, `prehacer`], 1, `Re- means again.`],
      [`Which prefix is in autocuidado, taking care of yourself?`, [`sub-`, `pre-`, `auto-`], 2, `Auto- means self: autocuidado.`],
      [`Which prefix means "under"?`, [`sub-`, `pre-`, `re-`], 0, `Sub- means under: subestimar, subclínico.`]
    ]
  },
  'suffixes': {
    mistakes: [
      [`Es una persona muy ansiedad.`, `Es una persona muy ansiosa.`, `After muy a person needs an adjective: ansiosa. Ansiedad is the noun.`],
      [`Tuvo una mejoramiento rápido.`, `Tuvo un mejoramiento rápido.`, `Nouns in -miento are masculine, so the article is un.`],
      [`Mi hermano es dentisto.`, `Mi hermano es dentista.`, `The ending -ista does not change for a man: dentista.`]
    ],
    more: [
      [`El aumento de la ansiedad empezó con el cambio de trabajo.`, `The increase in anxiety began with the change of job.`],
      [`Su sufrimiento es evidente y merece atención.`, `His suffering is obvious and deserves attention.`],
      [`El enfermero revisa su presión cada turno.`, `The nurse checks his blood pressure every shift.`],
      [`El mesero trajo la cuenta.`, `The waiter brought the check.`],
      [`El agua del grifo es potable.`, `The tap water is drinkable.`],
      [`La belleza de este parque me tranquiliza.`, `The beauty of this park calms me.`]
    ],
    quiz: [
      [`Which suffix turns "firme" into "firmeza"?`, [`-eza`, `-dad`, `-ción`], 0, `-eza makes feminine nouns from adjectives.`],
      [`Which word is masculine?`, [`la tristeza`, `el comportamiento`, `la observación`], 1, `-miento nouns are masculine.`],
      [`A person who plays the piano:`, [`pianero`, `pianoso`, `pianista`], 2, `-ista names a person with an activity.`],
      [`Which word is the adjective from "vergüenza"?`, [`vergonzón`, `vergonzoso`, `vergüenzdad`], 1, `-oso makes adjectives: vergonzoso.`],
      [`Evitar plus -able gives:`, [`evitero`, `evitamiento`, `evitable`], 2, `-able means "can be done".`],
      [`Which noun comes from "preocupar"?`, [`preocupación`, `preocupamiento`, `preocupeza`], 0, `-ar verbs form nouns in -ación.`]
    ]
  },
  'review-b2-words': {
    mistakes: [
      [`Es inregular su sueño.`, `Es irregular su sueño.`, `In- becomes ir- before r.`],
      [`La paciente está sobremedicado.`, `La paciente está sobremedicada.`, `The prefix does not change agreement: the adjective matches a female patient.`],
      [`Es una persona muy optimisto.`, `Es una persona muy optimista.`, `The adjective ends in -ista for both men and women.`]
    ],
    more: [
      [`La reinserción al trabajo es gradual.`, `Going back to work is gradual.`],
      [`El equipo vigila el riesgo de recaída.`, `The team watches for the risk of relapse.`],
      [`Su inestabilidad emocional ha mejorado un poco.`, `Her emotional instability has improved a little.`],
      [`Mi tío es carnicero.`, `My uncle is a butcher.`],
      [`Esa calle es intransitable cuando llueve.`, `That street cannot be driven when it rains.`],
      [`Su amabilidad me ayudó mucho.`, `Her kindness helped me a lot.`]
    ],
    quiz: [
      [`The opposite of "legal" is:`, [`ilegal`, `inlegal`, `deslegal`], 0, `In- becomes il- before l.`],
      [`Which word means "against psychosis"?`, [`autopsicosis`, `antipsicótico`, `subpsicótico`], 1, `Anti- means against.`],
      [`Which word names a person who sells meat?`, [`carnicista`, `carnoso`, `carnicero`], 2, `-ero names a person with a trade.`],
      [`Which noun is made from "sufrir"?`, [`sufrimiento`, `sufrición`, `sufreza`], 0, `Verbs in -ir often take -imiento.`],
      [`Which word means "too much medication"?`, [`submedicación`, `sobremedicación`, `automedicación`], 1, `Sobre- means too much.`],
      [`Which word is a noun made from an adjective?`, [`tolerable`, `nervioso`, `tristeza`], 2, `Triste plus -eza gives the noun tristeza.`]
    ]
  }
});
