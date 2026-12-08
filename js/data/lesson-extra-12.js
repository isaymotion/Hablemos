/* Lesson extras part 12 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 8 B1 lessons in lessons-11.js
   (subjunctive-relative to review-b1-linking, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'subjunctive-relative': {
    mistakes: [
      [`Necesito una cita que me conviene.`, `Necesito una cita que me convenga.`, `The appointment is wanted but not fixed yet, so the verb after que is subjunctive: convenga.`],
      [`¿Hay alguien aquí que habla mixteco?`, `¿Hay alguien aquí que hable mixteco?`, `A question about whether such a person exists takes the subjunctive: hable.`],
      [`No conozco a nadie que sabe de esto.`, `No conozco a nadie que sepa de esto.`, `After no conozco a nadie que, the subjunctive is needed. Saber has the irregular subjunctive sepa.`]
    ],
    more: [
      [`Busco un programa donde me atiendan en mi idioma.`, `I am looking for a program where they see me in my language.`],
      [`¿Hay algún medicamento que no le cause sueño?`, `Is there any medicine that does not make you sleepy?`],
      [`Necesitamos a alguien que pueda traducir para usted.`, `We need someone who can interpret for you.`],
      [`Quiero una casa que tenga jardín.`, `I want a house that has a yard.`],
      [`No hay ninguna tienda que abra a las cinco de la mañana.`, `There is no store that opens at five in the morning.`],
      [`Mi tía conoce a un mecánico que cobra barato.`, `My aunt knows a mechanic who charges little.`]
    ],
    quiz: [
      [`Necesito un grupo de apoyo que ___ los sábados.`, [`se reúna`, `se reúne`, `se reunió`], 0, `A group that may not exist takes the subjunctive: se reúna.`],
      [`Mi médica es una persona que me ___ con respeto.`, [`trate`, `trata`, `tratar`], 1, `The doctor is a real person, so the indicative: trata.`],
      [`No hay ninguna farmacia que ___ las veinticuatro horas.`, [`abre`, `abrió`, `abra`], 2, `After ninguna, the subjunctive: abra.`],
      [`Quiero una receta que no me ___ sueño.`, [`da`, `dio`, `dé`], 2, `A wished-for medicine takes the subjunctive: dé, with an accent to tell it from the word de.`],
      [`Tengo un compañero que ___ el mismo problema.`, [`tenga`, `tiene`, `tuviera`], 1, `The companion is real and known: indicative, tiene.`],
      [`¿Hay algún intérprete que ___ venir mañana?`, [`pueda`, `puede`, `pudo`], 0, `A question about whether one exists takes the subjunctive: pueda.`]
    ]
  },
  'subjunctive-impersonal': {
    mistakes: [
      [`Es necesario que usted trae sus análisis.`, `Es necesario que usted traiga sus análisis.`, `After es necesario que the verb is subjunctive. Traer has the stem traig-: traiga.`],
      [`Es mejor que ella se queda aquí.`, `Es mejor que ella se quede aquí.`, `Es mejor que takes the subjunctive: quede, not queda.`],
      [`Es importante que usted no está solo.`, `Es importante que usted no esté solo.`, `Estar has an accent in the subjunctive: esté.`]
    ],
    more: [
      [`Es necesario que le hagamos unos análisis de sangre.`, `It is necessary that we do some blood tests.`],
      [`Es importante que me diga si se siente inseguro.`, `It is important that you tell me if you feel unsafe.`],
      [`Conviene que un familiar lo acompañe los primeros días.`, `It is a good idea for a family member to stay with you the first days.`],
      [`Es mejor que salgamos temprano para evitar el tráfico.`, `It is better that we leave early to avoid traffic.`],
      [`Hace falta que alguien compre leche.`, `Someone needs to buy milk.`],
      [`Es una lástima que llueva tanto hoy.`, `It is a pity that it is raining so much today.`]
    ],
    quiz: [
      [`Es necesario que usted ___ su presión en casa.`, [`mide`, `mida`, `medir`], 1, `Es necesario que + subjunctive: mida.`],
      [`Es mejor ___ con calma.`, [`hablar`, `hable`, `habla`], 0, `No person is named, so the infinitive: hablar.`],
      [`Hace falta que ustedes ___ los papeles.`, [`traen`, `traer`, `traigan`], 2, `Hace falta que + subjunctive: traigan.`],
      [`Vale la pena ___ a un especialista.`, [`que ve`, `ver`, `viendo`], 1, `Without a named person, vale la pena takes the infinitive: ver.`],
      [`Es importante que los niños ___ temprano.`, [`duermen`, `dormir`, `duerman`], 2, `Es importante que + subjunctive: duerman.`],
      [`Es posible que mañana ___.`, [`llueva`, `llueve`, `llover`], 0, `Es posible que takes the subjunctive: llueva.`]
    ]
  },
  'subjunctive-ojala-quizas': {
    mistakes: [
      [`Ojalá que usted tiene un buen día.`, `Ojalá que usted tenga un buen día.`, `Ojalá always takes the subjunctive: tenga.`],
      [`A lo mejor sea la presión.`, `A lo mejor es la presión.`, `A lo mejor takes the indicative, so es, not sea.`],
      [`Quizá que venga mi hermana.`, `Quizá venga mi hermana.`, `Quizá and quizás are not followed by que.`]
    ],
    more: [
      [`Ojalá que el sueño mejore con el tratamiento.`, `I hope your sleep improves with the treatment.`],
      [`Quizás su hijo necesite hablar con alguien de la escuela.`, `Maybe your son needs to talk with someone at school.`],
      [`A lo mejor la pastilla le cayó mal.`, `Maybe the pill did not agree with you.`],
      [`Ojalá que Lety consiga el trabajo.`, `I hope Lety gets the job.`],
      [`Tal vez vayamos al cine el viernes.`, `Maybe we will go to the movies on Friday.`],
      [`A lo mejor me compro un carro nuevo el año que viene.`, `Maybe I will buy a new car next year.`]
    ],
    quiz: [
      [`Ojalá que Camila ___ a tiempo.`, [`llega`, `llegó`, `llegue`], 2, `Ojalá takes the subjunctive: llegue.`],
      [`A lo mejor Yesenia ___ la cita.`, [`olvidó`, `olvide`, `olvidara`], 0, `A lo mejor takes the indicative: olvidó.`],
      [`Which sentence shows a hope?`, [`A lo mejor mejora.`, `Ojalá que mejore.`, `Es verdad que mejora.`], 1, `Ojalá introduces a wish or hope.`],
      [`Ojalá que no ___ efectos secundarios.`, [`hay`, `haya`, `había`], 1, `Ojalá + subjunctive: haya.`],
      [`In "Quizás venga mañana", the subjunctive suggests`, [`more doubt`, `certainty`, `a command`], 0, `The subjunctive after quizás marks that the speaker is less sure.`],
      [`A lo mejor mi mamá ___ hoy.`, [`llame`, `llamara`, `llama`], 2, `A lo mejor takes the indicative: llama.`]
    ]
  },
  'review-b1-subjunctive': {
    mistakes: [
      [`Necesito algo que me ayuda a dormir.`, `Necesito algo que me ayude a dormir.`, `Something that is needed but not known to exist takes the subjunctive: ayude.`],
      [`Ojalá que no hay fila.`, `Ojalá que no haya fila.`, `Ojalá takes the subjunctive: haya.`],
      [`A lo mejor mañana vaya a la clínica.`, `A lo mejor mañana voy a la clínica.`, `A lo mejor takes the indicative: voy.`]
    ],
    more: [
      [`¿Hay algún familiar que pueda traerlo mañana?`, `Is there a relative who can bring you tomorrow?`],
      [`Es importante que me llame si tiene un problema.`, `It is important that you call me if you have a problem.`],
      [`Ojalá que la nueva medicina le funcione.`, `I hope the new medicine works for you.`],
      [`Busco un departamento que tenga dos recámaras.`, `I am looking for an apartment with two bedrooms.`],
      [`A lo mejor mi hermano pasa por mí.`, `Maybe my brother will pick me up.`],
      [`Es mejor que salgamos antes de que llueva.`, `It is better that we leave before it rains.`]
    ],
    quiz: [
      [`No conozco a nadie que ___ tan paciente como usted.`, [`sea`, `es`, `fue`], 0, `After no conozco a nadie que, the subjunctive: sea.`],
      [`Mi hermano es el que me ___ las medicinas.`, [`traiga`, `traería`, `trae`], 2, `The brother is a known person, so the indicative: trae.`],
      [`Es importante ___ las instrucciones.`, [`que leer`, `leer`, `lee`], 1, `No person is named, so the infinitive: leer.`],
      [`Ojalá que ___ buen clima el domingo.`, [`hay`, `había`, `haga`], 2, `Ojalá takes the subjunctive: haga.`],
      [`A lo mejor Tomás ___ el autobús.`, [`perdió`, `pierda`, `perdiera`], 0, `A lo mejor takes the indicative: perdió.`],
      [`¿Hay alguien que ___ conducir?`, [`sabe`, `sepa`, `sabía`], 1, `A question about whether such a person exists takes the subjunctive: sepa.`]
    ]
  },
  'cause-consequence': {
    mistakes: [
      [`Debido a llovía mucho, no salimos.`, `Debido a que llovía mucho, no salimos.`, `Before a conjugated verb, debido a needs que.`],
      [`Tomó la pastilla, puesto que se siente mejor.`, `Tomó la pastilla, así que se siente mejor.`, `Puesto que introduces the cause. To introduce the result, use así que.`],
      [`Por eso la lluvia, no salí.`, `Por la lluvia, no salí.`, `Por eso stands alone as a result word. Before a noun, use por.`]
    ],
    more: [
      [`Como usted es alérgico a la penicilina, vamos a usar otro antibiótico.`, `Since you are allergic to penicillin, we will use another antibiotic.`],
      [`Puesto que ya no tiene síntomas, podemos espaciar las visitas.`, `Since you no longer have symptoms, we can space out the visits.`],
      [`Dejó las pastillas; por eso volvieron los síntomas.`, `He stopped the pills; that is why the symptoms came back.`],
      [`Ya que va al centro, ¿me puede llevar?`, `Since you are going downtown, can you give me a ride?`],
      [`Debido al calor, abrimos las ventanas.`, `Because of the heat, we opened the windows.`],
      [`No hay camiones los domingos, así que voy a pie.`, `There are no buses on Sundays, so I walk.`]
    ],
    quiz: [
      [`___ tráfico, llegamos tarde.`, [`Debido a`, `Debido al`, `Debido de`], 1, `Debido a + el becomes debido al.`],
      [`Perdió el empleo; ___ está muy preocupado.`, [`sino`, `aunque`, `por eso`], 2, `Por eso introduces the result.`],
      [`___ que es tarde, mejor lo vemos mañana.`, [`Puesto`, `Así`, `Pero`], 0, `Puesto que means since and gives a reason.`],
      [`Which connector introduces a result?`, [`como`, `ya que`, `así que`], 2, `Así que means so and gives the result.`],
      [`Debido a ___ llovía, no vine.`, [`lo`, `que`, `de`], 1, `Debido a que + a conjugated verb.`],
      [`Which is more formal?`, [`por lo tanto`, `así que`, `por eso`], 0, `Por lo tanto is the most formal of the three.`]
    ]
  },
  'contrast-connectors': {
    mistakes: [
      [`No tengo hambre, pero sed.`, `No tengo hambre, sino sed.`, `After a negative, a replacement idea takes sino.`],
      [`No lloró, sino habló.`, `No lloró, sino que habló.`, `Before a conjugated verb, sino needs que.`],
      [`Sino quiere venir, avíseme.`, `Si no quiere venir, avíseme.`, `For "if not", write two words: si no.`]
    ],
    more: [
      [`No es que no quiera tomar la pastilla, sino que me da sueño.`, `It is not that I do not want to take the pill, but that it makes me sleepy.`],
      [`Quiere mejorar; sin embargo, le da miedo empezar el tratamiento.`, `He wants to get better; however, he is afraid to start treatment.`],
      [`Su hermana lo apoya; en cambio, su papá no quiere hablar del tema.`, `His sister supports him; his father, on the other hand, does not want to talk about it.`],
      [`No vamos a la playa, sino a la montaña.`, `We are not going to the beach, but to the mountains.`],
      [`Hace sol; no obstante, el aire está frío.`, `It is sunny; nevertheless, the air is cold.`],
      [`Es caro, pero vale la pena.`, `It is expensive, but it is worth it.`]
    ],
    quiz: [
      [`No quiero té, ___ café.`, [`pero`, `aunque`, `sino`], 2, `A negative followed by a correction takes sino.`],
      [`No vine en carro, ___ en camión.`, [`sino`, `pero`, `aunque`], 0, `Sino replaces the negated idea.`],
      [`Está lloviendo; ___ vamos a salir.`, [`sino`, `aun así`, `por eso`], 1, `Aun así means even so.`],
      [`___ quiere venir, avíseme.`, [`Si no`, `Sino`, `Sin que`], 0, `For "if not", use si no.`],
      [`No es que esté triste, ___ que estoy cansado.`, [`pero`, `aunque`, `sino`], 2, `Sino que before a conjugated verb after a negative.`],
      [`En cambio is closest to`, [`because`, `on the other hand`, `so`], 1, `En cambio sets two ideas in contrast.`]
    ]
  },
  'sequencing-narrative': {
    mistakes: [
      [`Antes de que tomo la pastilla, como algo.`, `Antes de tomar la pastilla, como algo.`, `With the same subject, use antes de + infinitive. Antes de que would need the subjunctive.`],
      [`Antes llegar al hospital, llamé.`, `Antes de llegar al hospital, llamé.`, `Antes needs de before an infinitive.`],
      [`Al finalmente, me dieron el alta.`, `Al final, me dieron el alta.`, `The fixed phrase is al final. Finalmente stands alone without al.`]
    ],
    more: [
      [`Antes de darle de alta, vamos a revisar sus medicinas.`, `Before we discharge you, we are going to review your medicines.`],
      [`Al despertar, ¿se siente más tranquilo o más inquieto?`, `On waking, do you feel calmer or more restless?`],
      [`Primero le voy a hacer unas preguntas y después lo reviso.`, `First I am going to ask you some questions and then I will examine you.`],
      [`Después de trabajar, voy por mis hijos a la escuela.`, `After work, I pick up my children at school.`],
      [`Mientras cocino, mi esposo pone la mesa.`, `While I cook, my husband sets the table.`],
      [`Primero me baño y luego desayuno.`, `First I take a shower and then I have breakfast.`]
    ],
    quiz: [
      [`___ de salir, apague la luz.`, [`Antes`, `Mientras`, `Luego`], 0, `Antes de + infinitive means before doing something.`],
      [`Al ___ del hospital, llamó a su hijo.`, [`salió`, `salir`, `saliendo`], 1, `Al + infinitive: salir.`],
      [`Mientras ___, escucho música.`, [`cocinar`, `cocinó`, `cocino`], 2, `Mientras takes a conjugated verb: cocino.`],
      [`"Por último" is used for`, [`the first step`, `the last step`, `a reason`], 1, `Por último introduces the final item.`],
      [`Después de ___ las pastillas, me siento mejor.`, [`tomé`, `tomando`, `tomar`], 2, `After después de, use the infinitive.`],
      [`Which word means "while"?`, [`mientras`, `luego`, `antes`], 0, `Mientras means while.`]
    ]
  },
  'review-b1-linking': {
    mistakes: [
      [`Debido a no dormí, estoy cansada.`, `Debido a que no dormí, estoy cansada.`, `Debido a needs que before a conjugated verb.`],
      [`No es mi doctor, pero mi enfermero.`, `No es mi doctor, sino mi enfermero.`, `After a negative, a correction takes sino.`],
      [`Al llegando a casa, me baño.`, `Al llegar a casa, me baño.`, `Al is followed by the infinitive, not the gerund.`]
    ],
    more: [
      [`Se tomó las pastillas; sin embargo, no notó ningún cambio.`, `He took the pills; however, he noticed no change.`],
      [`Puesto que usted ya conoce el plan, ¿tiene alguna pregunta?`, `Since you already know the plan, do you have any questions?`],
      [`Primero le hacemos unas preguntas; luego le ofrecemos opciones.`, `First we ask you some questions; then we offer you options.`],
      [`Como hace calor, abrimos las ventanas.`, `Since it is hot, we open the windows.`],
      [`No quiero pizza, sino tacos.`, `I do not want pizza, but tacos.`],
      [`Antes de cenar, ayudo a los niños a lavarse las manos.`, `Before dinner, I help the children wash their hands.`]
    ],
    quiz: [
      [`Hace frío; ___ no llevo abrigo.`, [`por eso`, `aun así`, `sino`], 1, `Aun así means even so.`],
      [`___ llovía, nos quedamos en casa.`, [`Como`, `Sino`, `Pero`], 0, `Como gives the reason at the start of the sentence.`],
      [`No tomo café, ___ té.`, [`pero`, `aunque`, `sino`], 2, `A negative followed by a correction takes sino.`],
      [`Which word starts a result?`, [`como`, `ya que`, `por lo tanto`], 2, `Por lo tanto introduces a result.`],
      [`Antes de ___, lávese las manos.`, [`comer`, `comió`, `comiendo`], 0, `Antes de + infinitive.`],
      [`Which version of the cause is correct?`, [`Debido que llueve.`, `Debido a que llueve.`, `Debido llueve.`], 1, `Debido a que + a verb.`]
    ]
  }
});
