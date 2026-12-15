/* Lesson extras part 10 (0.13.0, pass 13): common mistakes, more examples and a "More practice" quiz for the 8 A2 lessons in lessons-9.js
   (double-object-pronouns to review-a2-story, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'double-object-pronouns': {
    mistakes: [
      [`Nos le explicaron el plan.`, `Nos lo explicaron.`, `Nos already names the people, so the thing is el plan, and it is lo. You do not add le.`],
      [`Les los di a los niños.`, `Se los di a los niños.`, `Les also becomes se before lo, la, los and las.`],
      [`La receta, me lo dieron ayer.`, `La receta, me la dieron ayer.`, `The second pronoun matches the thing: la receta, so la.`]
    ],
    more: [
      [`¿Se lo dijo a su esposo?`, `Did you tell your husband?`],
      [`Si quiere la hoja de instrucciones, se la imprimo.`, `If you want the instruction sheet, I will print it for you.`],
      [`Las llaves del casillero se las entregué a la enfermera.`, `I gave the locker keys to the nurse.`],
      [`Mi tía me preparó el almuerzo y me lo llevó al trabajo.`, `My aunt made me lunch and brought it to me at work.`],
      [`Le pedí dinero a mi hermano y me lo prestó.`, `I asked my brother for money and he lent it to me.`],
      [`Estas flores son para Lupe; se las llevo mañana.`, `These flowers are for Lupe; I will take them to her tomorrow.`]
    ],
    quiz: [
      [`Le mandé el informe a mi jefa. Short answer: ___ mandé.`, [`Se lo`, `Le lo`, `Lo se`], 0, `Le becomes se before lo, and lo stands for el informe.`],
      [`¿Me puede traer un vaso? Sí, ahora ___ traigo.`, [`te lo`, `se lo`, `me lo`], 1, `To an adult (usted) the person pronoun is se before lo.`],
      [`Mis padres me compraron los lentes. ___ compraron en abril.`, [`Se los`, `Los me`, `Me los`], 2, `The person (me) comes first, then los for los lentes.`],
      [`Pick the correct way to say "I am going to give it to you" (la receta).`, [`Le la voy a dar.`, `La se voy a dar.`, `Se la voy a dar.`], 2, `Le becomes se before la, and the pair goes before the first verb.`],
      [`La receta ya se ___ mandé a su hija, Doña Rosa.`, [`la`, `lo`, `las`], 0, `The thing is la receta, so la.`],
      [`Nos prestaron los libros. ___ prestaron ayer.`, [`Nos le`, `Nos los`, `Se los`], 1, `Nos stays as the person, and los stands for los libros.`]
    ]
  },
  'pronoun-placement': {
    mistakes: [
      [`Estoy me bañando.`, `Me estoy bañando.`, `The pronoun cannot sit between estoy and the gerund; put it before estoy or attach it (estoy bañándome).`],
      [`Diga me qué siente.`, `Dígame qué siente.`, `With an affirmative command the pronoun is written attached to the verb as one word.`],
      [`Estoy tomandolo.`, `Estoy tomándolo.`, `A gerund with an attached pronoun needs a written accent to keep the stress.`]
    ],
    more: [
      [`Tómelas con el desayuno.`, `Take them with breakfast.`],
      [`Avíseme si el dolor aumenta.`, `Let me know if the pain gets worse.`],
      [`Voy a pesarlo ahora, Don Chuy.`, `I am going to weigh you now, Don Chuy.`],
      [`Voy a llamarte en la noche.`, `I will call you tonight.`],
      [`Lo estoy esperando desde las ocho.`, `I have been waiting for him since eight.`],
      [`Ayúdeme con la bolsa, por favor.`, `Help me with the bag, please.`]
    ],
    quiz: [
      [`Which one means "Call me tomorrow" to an adult?`, [`Llámeme mañana.`, `Me llame mañana.`, `Llame me mañana.`], 0, `An affirmative command takes the pronoun attached, with an accent: llámeme.`],
      [`Estoy ___ por teléfono. (llamar + te)`, [`te llamando`, `llamándote`, `llamarte`], 1, `Attached to the gerund, the pronoun needs an accent: llamándote.`],
      [`Mis lentes, ___ estoy buscando desde ayer.`, [`lo`, `las`, `los`], 2, `Lentes is masculine plural, so los goes before estoy.`],
      [`No ___ solo, por favor. (dejar + me, negative command)`, [`déjeme`, `deje me`, `me deje`], 2, `A negative command puts the pronoun before the verb: no me deje.`],
      [`Quiero ___ en mi consultorio. (ver + te)`, [`verte`, `te ver`, `ver te`], 0, `One pronoun on an infinitive needs no accent: verte.`],
      [`Which sentence puts the accent correctly?`, [`Estoy tomarlo.`, `Estoy tomándolo.`, `Estoy lo tomando.`], 1, `The stress stays on the same syllable: to-MÁN-do-lo.`]
    ]
  },
  'prepositional-pronouns': {
    mistakes: [
      [`Esto es para mi.`, `Esto es para mí.`, `After a preposition the pronoun for I has an accent: mí. Without it, mi means my.`],
      [`Voy con tú al hospital.`, `Voy contigo al hospital.`, `Tú does not follow a preposition. With ti the word is contigo.`],
      [`Entre tú y mí hay confianza.`, `Entre tú y yo hay confianza.`, `After entre you use yo and tú, not mí.`]
    ],
    more: [
      [`¿Alguien vive con usted?`, `Does anyone live with you?`],
      [`El plan es para usted, no para su familia.`, `The plan is for you, not for your family.`],
      [`Voy a estar aquí con ustedes durante la visita.`, `I will be here with you all during the visit.`],
      [`¿Quieres venir al cine con nosotros?`, `Do you want to come to the movies with us?`],
      [`Este regalo es para ella.`, `This gift is for her.`],
      [`Mi hermana vive cerca de mí.`, `My sister lives near me.`]
    ],
    quiz: [
      [`Este regalo es para ___. (him)`, [`él`, `le`, `lo`], 0, `After a preposition the pronoun for him is él.`],
      [`Mateo, ¿vienes ___ al comedor?`, [`con yo`, `conmigo`, `con me`], 1, `Con plus mí becomes conmigo.`],
      [`Mi hermana vive cerca de ___.`, [`yo`, `me`, `mí`], 2, `After de the pronoun is mí.`],
      [`No puedo vivir sin ___. (you, tú)`, [`tú`, `te`, `ti`], 2, `After sin the tú pronoun is ti.`],
      [`Entre ___ y yo, no hay secretos. (you, tú)`, [`tú`, `ti`, `te`], 0, `After entre, tú and yo are used.`],
      [`Pick the correct way to say "I am going with you" (tú).`, [`Voy con ti.`, `Voy contigo.`, `Voy con tú.`], 1, `Con plus ti becomes contigo.`]
    ]
  },
  'review-a2-pronouns': {
    mistakes: [
      [`Voy a la llamar mañana.`, `La voy a llamar mañana.`, `The pronoun goes before the first verb (la voy a llamar) or attached to the infinitive (voy a llamarla), not between them.`],
      [`Estoy esperando te.`, `Estoy esperándote.`, `A pronoun cannot stand alone after the gerund; attach it and add the accent.`],
      [`Es un secreto entre mí y ti.`, `Es un secreto entre tú y yo.`, `After entre you use the subject forms tú and yo.`]
    ],
    more: [
      [`¿Se lo explicaron en el hospital?`, `Did they explain it to you at the hospital?`],
      [`Dígame si se las tomó con comida.`, `Tell me if you took them with food.`],
      [`Llámeme si necesita algo.`, `Call me if you need anything.`],
      [`Te lo presto, pero devuélvemelo el lunes.`, `I will lend it to you, but give it back to me on Monday.`],
      [`Esta sopa es para ti, y la otra es para mí.`, `This soup is for you, and the other is for me.`],
      [`Me gusta cocinar con ella.`, `I like to cook with her.`]
    ],
    quiz: [
      [`¿Quién les dio las llaves a los niños? ___ dio su papá.`, [`Se las`, `Les las`, `Las se`], 0, `Les becomes se, and las stands for las llaves.`],
      [`Which one says "Call me" to an adult?`, [`Llame me.`, `Llámeme.`, `Me llame.`], 1, `An affirmative command takes an attached pronoun and an accent: llámeme.`],
      [`Este jugo es para ___, no para mi hermano.`, [`yo`, `me`, `mí`], 2, `After para the pronoun is mí.`],
      [`Pick the correct way to say "I am going to see you" (tú) tomorrow.`, [`Voy a te ver.`, `Voy te a ver.`, `Voy a verte mañana.`], 2, `The pronoun attaches to the infinitive: verte.`],
      [`Camila, siempre voy a estar ___.`, [`contigo`, `con ti`, `con tú`], 0, `Con plus ti becomes contigo.`],
      [`Tengo las llaves. ___ doy ahora, doctora.`, [`Se los`, `Se las`, `Le las`], 1, `Le becomes se, and las stands for las llaves.`]
    ]
  },
  'preterite-stem-changing': {
    mistakes: [
      [`Anoche yo durmí poco.`, `Anoche yo dormí poco.`, `The yo form keeps the plain stem: dormí.`],
      [`Mi esposa preferió quedarse en casa.`, `Mi esposa prefirió quedarse en casa.`, `Preferir changes e to i in the third person of the preterite: prefirió.`],
      [`¿Qué pidiste anoche, Mateo?`, `¿Qué pediste anoche, Mateo?`, `The tú form keeps the plain stem: pediste.`]
    ],
    more: [
      [`¿Qué sintió cuando tomó la primera pastilla?`, `What did you feel when you took the first pill?`],
      [`La paciente durmió seis horas anoche.`, `The patient slept six hours last night.`],
      [`El enfermero Luis le sirvió el desayuno en su cuarto.`, `Nurse Luis served you breakfast in your room.`],
      [`Mi hermano consiguió trabajo la semana pasada.`, `My brother got a job last week.`],
      [`Mis primos se divirtieron mucho en la boda.`, `My cousins had a lot of fun at the wedding.`],
      [`Yo seguí el camino hasta la farmacia.`, `I followed the road to the pharmacy.`]
    ],
    quiz: [
      [`Mi hermana ___ ayuda ayer. (pedir)`, [`pidió`, `pediste`, `pedí`], 0, `The third person of pedir changes e to i: pidió.`],
      [`Ellos se ___ en el sofá. (dormirse)`, [`dormiste`, `durmieron`, `durmió`], 1, `Ellos form of dormir: durmieron.`],
      [`Yo ___ el tratamiento. (seguir)`, [`siguió`, `seguiste`, `seguí`], 2, `The yo form keeps the plain stem: seguí.`],
      [`Ustedes ___ la cena. (servir)`, [`servimos`, `sirvió`, `sirvieron`], 2, `Servir changes e to i in the ustedes form: sirvieron.`],
      [`La doctora ___ la pregunta. (repetir)`, [`repitió`, `repetiste`, `repito`], 0, `The third person of repetir changes e to i: repitió.`],
      [`Which verb changes its stem in the preterite?`, [`volver`, `preferir`, `empezar`], 1, `Only -ir verbs change; preferir becomes prefirió.`]
    ]
  },
  'past-progressive': {
    mistakes: [
      [`Estaba leendo cuando sonó el teléfono.`, `Estaba leyendo cuando sonó el teléfono.`, `The gerund of leer is leyendo; between vowels the i becomes y.`],
      [`Estaba hablo con mi hermana cuando llegó el doctor.`, `Estaba hablando con mi hermana cuando llegó el doctor.`, `After estaba you need the gerund, not a conjugated verb.`],
      [`Estaba me duchando cuando llamaron.`, `Me estaba duchando cuando llamaron.`, `The pronoun goes before estaba or attached to the gerund (estaba duchándome), not between them.`]
    ],
    more: [
      [`¿Estaba usted tomando algo para dormir?`, `Were you taking anything to sleep?`],
      [`El paciente estaba gritando cuando llegó el enfermero Luis.`, `The patient was shouting when nurse Luis arrived.`],
      [`Estaba caminando por el pasillo cuando me sentí débil.`, `I was walking down the hall when I felt weak.`],
      [`Estaba lloviendo cuando salí de la clínica.`, `It was raining when I left the clinic.`],
      [`Los vecinos estaban conversando toda la tarde.`, `The neighbors were chatting all afternoon.`],
      [`Mi hija estaba haciendo la tarea cuando me llamó.`, `My daughter was doing her homework when she called me.`]
    ],
    quiz: [
      [`Estaba ___ en el patio cuando empezó a llover. (caminar)`, [`caminando`, `caminar`, `caminado`], 0, `After estaba you need the gerund: caminando.`],
      [`Mientras ellos ___ cenando, yo preparaba el café.`, [`estaba`, `estaban`, `estábamos`], 1, `Ellos takes estaban.`],
      [`Mi esposa estaba ___ cuando se cayó. (subir)`, [`subir`, `subido`, `subiendo`], 2, `Estaba plus the gerund: subiendo.`],
      [`Me estaba ___ mal cuando llegué. (sentir)`, [`sentir`, `sentido`, `sintiendo`], 2, `Sentir changes e to i in the gerund: sintiendo.`],
      [`Nosotros ___ hablando cuando entró la doctora.`, [`estábamos`, `estaban`, `estaba`], 0, `Nosotros takes estábamos.`],
      [`Which means "I was waiting for you (tú)"?`, [`Estaba te esperando.`, `Te estaba esperando.`, `Te estaba esperar.`], 1, `The pronoun goes before estaba and the verb is a gerund.`]
    ]
  },
  'past-time-markers': {
    mistakes: [
      [`Hace un mes empiezo a sentirme triste.`, `Hace un mes empecé a sentirme triste.`, `A finished moment "a month ago" takes the preterite, not the present.`],
      [`Derrepente se sintió mareado.`, `De repente se sintió mareado.`, `De repente is two words.`],
      [`El año pasada me mudé a Texas.`, `El año pasado me mudé a Texas.`, `Año is masculine, so pasado agrees.`]
    ],
    more: [
      [`Hace tres semanas empezó a tener pesadillas.`, `Three weeks ago he began to have nightmares.`],
      [`Ya firmó el consentimiento, pero todavía no habló con la doctora.`, `He already signed the consent, but he has not talked with the doctor yet.`],
      [`Anoche el paciente durmió bien, pero de repente se despertó a las cuatro.`, `Last night the patient slept well, but suddenly he woke up at four.`],
      [`El año pasado me mudé a otra ciudad.`, `Last year I moved to another city.`],
      [`Hace un rato llamó mi hermano.`, `My brother called a little while ago.`],
      [`Primero lavé los platos y luego barrí la cocina.`, `First I washed the dishes and then I swept the kitchen.`]
    ],
    quiz: [
      [`Primero fui al banco y ___ a la farmacia. (then)`, [`luego`, `ya`, `todavía`], 0, `Luego means then.`],
      [`Estoy esperando los resultados. ___ no llegan.`, [`Ya`, `Todavía`, `Antes`], 1, `Todavía no means not yet.`],
      [`El ___ me mudé a otra ciudad. (last year)`, [`año pasada`, `año pasa`, `año pasado`], 2, `Año is masculine: el año pasado.`],
      [`Which sentence uses "ago" correctly?`, [`Llegué dos días hace.`, `Llegué desde hace dos días.`, `Llegué hace dos días.`], 2, `Hace comes before the amount of time.`],
      [`The opposite of "al principio" is:`, [`al final`, `de repente`, `anteayer`], 0, `Al principio is at first; al final is in the end.`],
      [`Estaba tranquilo y ___ empecé a temblar. (suddenly)`, [`ayer`, `de repente`, `todavía no`], 1, `De repente means suddenly.`]
    ]
  },
  'review-a2-story': {
    mistakes: [
      [`Los niños se divirtió mucho.`, `Los niños se divirtieron mucho.`, `A plural subject needs the plural ending: divirtieron.`],
      [`Estaba pedindo agua cuando entré.`, `Estaba pidiendo agua cuando entré.`, `The gerund of pedir is pidiendo; the stem changes e to i.`],
      [`Ayer prefirí quedarme en casa.`, `Ayer preferí quedarme en casa.`, `The yo form keeps the plain stem: preferí.`]
    ],
    more: [
      [`El paciente se despertó a las tres y pidió un vaso de agua.`, `The patient woke up at three and asked for a glass of water.`],
      [`Estaba hablando con su hijo cuando se sintió muy nervioso.`, `He was talking with his son when he felt very nervous.`],
      [`Hace una semana empezó a dormir menos, y ayer ya casi no durmió.`, `A week ago he began to sleep less, and yesterday he hardly slept at all.`],
      [`Mi papá estaba arreglando el carro cuando empezó a llover.`, `My dad was fixing the car when it started to rain.`],
      [`Anoche pedimos pizza y vimos una película.`, `Last night we ordered pizza and watched a movie.`],
      [`Hace un mes mi hermana consiguió un trabajo nuevo.`, `A month ago my sister got a new job.`]
    ],
    quiz: [
      [`Mi hijo ___ la comida que prefería. (pedir)`, [`pidió`, `pediste`, `pedí`], 0, `The third person of pedir changes e to i: pidió.`],
      [`¿Ya llegaron los resultados? No, ___.`, [`ya no`, `todavía no`, `antes`], 1, `Todavía no means not yet.`],
      [`Nosotros ___ la cena a las seis. (servir)`, [`sirvió`, `sirvieron`, `servimos`], 2, `Nosotros keeps the plain stem: servimos.`],
      [`Mis papás ___ viendo la tele cuando llamé.`, [`estaba`, `estuvo`, `estaban`], 2, `Mis papás takes estaban.`],
      [`Ayer yo ___ una cita. (pedir)`, [`pedí`, `pediste`, `pido`], 0, `The yo form keeps the plain stem: pedí.`],
      [`___ dejó de comer; luego dejó de hablar. (at first)`, [`Al final`, `Al principio`, `De repente`], 1, `Al principio means at first.`]
    ]
  }
});
