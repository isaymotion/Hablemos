/* Lesson extras part 11 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 10 A2 lessons in lessons-10.js
   (future-plans to review-a2-clinical, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'future-plans': {
    mistakes: [
      [`Espero de ver a mi familia pronto.`, `Espero ver a mi familia pronto.`, `Esperar meaning to hope takes the infinitive directly, with no de.`],
      [`Pensamos de ir a la playa en verano.`, `Pensamos ir a la playa en verano.`, `Pensar meaning to plan takes no preposition before the infinitive.`],
      [`Tengo ganas de que salir.`, `Tengo ganas de salir.`, `Tener ganas de is followed by the infinitive alone, with no que.`]
    ],
    more: [
      [`¿Qué espera hacer cuando llegue a casa?`, `What do you hope to do when you get home?`],
      [`Pienso pedir ayuda a mi familia.`, `I plan to ask my family for help.`],
      [`Esta noche tengo ganas de descansar un poco.`, `Tonight I feel like resting a little.`],
      [`El próximo mes pienso empezar un curso de cocina.`, `Next month I plan to start a cooking course.`],
      [`Quisiera pasar más tiempo con mis nietos.`, `I would like to spend more time with my grandchildren.`],
      [`¿Qué planes tienen para las vacaciones?`, `What plans do you have for the vacation?`]
    ],
    quiz: [
      [`¿___ piensa hacer hoy después de la cena?`, [`Quién`, `Qué`, `Cuándo`], 1, `The answer is an activity, so the question word is qué.`],
      [`Pienso ___ con mi hermano el sábado.`, [`salir`, `salgo`, `a salir`], 0, `Pensar is followed by the infinitive: pienso salir.`],
      [`"Quisiera" is`, [`a past event`, `a command`, `a polite wish`], 2, `Quisiera means I would like, and sounds polite.`],
      [`Hoy no tengo ganas ___ cocinar.`, [`en`, `a`, `de`], 2, `Tener ganas de + infinitive.`],
      [`Voy ___ pedir una cita.`, [`de`, `a`, `en`], 1, `Ir needs a before the infinitive.`],
      [`Which one expresses hope?`, [`Espero verla pronto.`, `Esperé a verla.`, `Veo que viene.`], 0, `Esperar + infinitive means to hope to do something.`]
    ]
  },
  'appointments-scheduling': {
    mistakes: [
      [`Tengo que cancelo la cita.`, `Tengo que cancelar la cita.`, `After tener que, the verb stays in the infinitive.`],
      [`Mi cita es en miércoles.`, `Mi cita es el miércoles.`, `A day of the week takes the article el, not a preposition.`],
      [`Quiero cancelar la cita porque estoy enferma y no puedo venir temprana.`, `Quiero cancelar la cita porque estoy enferma y no puedo venir temprano.`, `Temprano is an adverb and does not agree with the speaker.`]
    ],
    more: [
      [`Su próxima cita es dentro de dos semanas.`, `Your next appointment is in two weeks.`],
      [`Si no puede venir, llámenos antes de las cinco.`, `If you cannot come, call us before five.`],
      [`Por favor, traiga su tarjeta del seguro y una identificación.`, `Please bring your insurance card and an ID.`],
      [`Quiero sacar una cita para mi hijo con el pediatra.`, `I want to make an appointment for my son with the pediatrician.`],
      [`El taller me da cita para el lunes a las tres.`, `The repair shop gives me an appointment for Monday at three.`],
      [`Mi cita con el dentista es a las cuatro y media.`, `My dentist appointment is at four thirty.`]
    ],
    quiz: [
      [`Su cita es ___ martes a las nueve.`, [`en`, `el`, `a`], 1, `A day of the week takes the article: el martes.`],
      [`¿A qué hora ___ queda bien?`, [`le`, `lo`, `se`], 0, `Quedar bien takes an indirect pronoun: le queda bien.`],
      [`"Cancelar la cita" means`, [`to confirm the appointment`, `to repeat the appointment`, `to cancel the appointment`], 2, `Cancelar means to cancel.`],
      [`Which one is the usted command?`, [`Trae`, `Traer`, `Traiga`], 2, `Traiga is the usted command of traer.`],
      [`Hay que llegar ___ para llenar los papeles.`, [`tempranos`, `temprano`, `temprana`], 1, `Temprano is an invariable adverb.`],
      [`¿Me ___ repetir cuándo es mi cita?`, [`puede`, `podemos`, `pueden`], 0, `Usted takes puede.`]
    ]
  },
  'invitations-responses': {
    mistakes: [
      [`¿Por qué no vienen usted al grupo?`, `¿Por qué no viene al grupo?`, `The verb must agree with usted: viene, not vienen.`],
      [`Me gustaría a ir al cine.`, `Me gustaría ir al cine.`, `Gustaría is followed directly by the infinitive.`],
      [`Gracias, pero hoy no quiero a ir.`, `Gracias, pero hoy no quiero ir.`, `Querer takes the infinitive with no a.`]
    ],
    more: [
      [`¿Le gustaría hablar con la psicóloga esta tarde?`, `Would you like to talk with the psychologist this afternoon?`],
      [`¿Por qué no prueba el grupo de relajación?`, `Why don't you try the relaxation group?`],
      [`Está bien si prefiere quedarse en su cuarto.`, `It is fine if you prefer to stay in your room.`],
      [`Lupe, ¿quieres venir a cenar con nosotros?`, `Lupe, do you want to come have dinner with us?`],
      [`Gracias por la invitación, pero ese día trabajo.`, `Thank you for the invitation, but I work that day.`],
      [`Sí, con mucho gusto. ¿Qué llevo?`, `Yes, with great pleasure. What should I bring?`]
    ],
    quiz: [
      [`Doña Rosa, ¿le ___ participar en el grupo de pintura?`, [`gustarían`, `gustaría`, `gusto`], 1, `Participar is the thing liked, so gustaría is singular.`],
      [`"Quizá otro día" means`, [`Maybe another day`, `Almost every day`, `Some day ago`], 0, `Quizá means maybe.`],
      [`¿Por qué no ___ con nosotros al comedor?`, [`venir`, `vienes de`, `viene`], 2, `After ¿por qué no…? use the present: viene.`],
      [`Which is an acceptable way to decline?`, [`Con gusto, hoy no.`, `Claro, y no voy.`, `Lo siento, hoy no puedo.`], 2, `Lo siento, no puedo is a clear, polite refusal.`],
      [`Me encantaría ___ a su fiesta.`, [`a ir`, `ir`, `yendo`], 1, `Encantaría is followed directly by the infinitive.`],
      [`Which one is an invitation?`, [`¿Quiere venir al grupo?`, `Vino al grupo.`, `No hay grupo.`], 0, `¿Quiere venir…? invites the person.`]
    ]
  },
  'review-a2-plans': {
    mistakes: [
      [`Pienso a salir con mis amigos.`, `Pienso salir con mis amigos.`, `Pensar takes the infinitive without a preposition.`],
      [`¿Le queda bien en el lunes?`, `¿Le queda bien el lunes?`, `A day takes the article only, with no preposition.`],
      [`¿Lo gustaría venir a la caminata?`, `¿Le gustaría venir a la caminata?`, `Gustar takes an indirect pronoun: le.`]
    ],
    more: [
      [`¿Qué espera de este tratamiento?`, `What do you hope for from this treatment?`],
      [`Quisiera saber cuándo es mi próxima cita.`, `I would like to know when my next appointment is.`],
      [`Si no puede venir al grupo, no pasa nada.`, `If you cannot come to the group, it is no problem.`],
      [`Este fin de semana pienso descansar en casa.`, `This weekend I plan to rest at home.`],
      [`Mañana tengo cita a las once en punto.`, `Tomorrow I have an appointment at eleven sharp.`],
      [`¿Le gustaría comer con nosotros el domingo?`, `Would you like to eat with us on Sunday?`]
    ],
    quiz: [
      [`Tengo ganas ___ dormir.`, [`a`, `de`, `por`], 1, `Tener ganas de.`],
      [`Mañana ___ a pedir una cita.`, [`voy`, `pienso`, `espero`], 0, `Ir takes a before the infinitive.`],
      [`¿Le queda bien ___ sábado?`, [`en el`, `a el`, `el`], 2, `The day takes only the article.`],
      [`Una cita is`, [`masculine`, `plural`, `feminine`], 2, `Cita is feminine: la cita.`],
      [`¿___ gustaría venir al grupo?`, [`Los`, `Le`, `Te`], 1, `Le is the indirect pronoun for usted.`],
      [`Which phrase accepts an invitation?`, [`Con gusto.`, `Lo siento.`, `Otro día.`], 0, `Con gusto means gladly.`]
    ]
  },
  'indefinites-negatives': {
    mistakes: [
      [`Nunca no duermo bien.`, `Nunca duermo bien.`, `A negative word before the verb stands alone, with no extra no.`],
      [`¿Tiene alguno problema en casa?`, `¿Tiene algún problema en casa?`, `Alguno shortens to algún before a masculine singular noun.`],
      [`No conozco nadie aquí.`, `No conozco a nadie aquí.`, `A person as the object takes the personal a.`]
    ],
    more: [
      [`¿Alguien en su familia ha estado hospitalizado?`, `Has anyone in your family been hospitalized?`],
      [`¿Toma algo para dormir?`, `Do you take anything to sleep?`],
      [`Nunca he tenido una crisis así.`, `I have never had a crisis like this.`],
      [`No hay nada de comer en la casa.`, `There is nothing to eat in the house.`],
      [`Nadie sabe dónde está mi cartera.`, `No one knows where my wallet is.`],
      [`Yo tampoco tengo hambre.`, `I am not hungry either.`]
    ],
    quiz: [
      [`¿Toma ___ medicina?`, [`ninguna`, `alguna`, `nada`], 1, `A question asking if there is any uses alguna.`],
      [`No hay ___ en el cuarto.`, [`nadie`, `alguien`, `algo`], 0, `Negative after the verb: no hay nadie.`],
      [`Ellos no comen carne y yo ___.`, [`también`, `siempre`, `tampoco`], 2, `Tampoco follows a negative.`],
      [`Mi esposo toma pastillas y yo ___ tomo.`, [`tampoco`, `nunca no`, `también`], 2, `También follows a positive statement.`],
      [`¿Ha tenido ___ pensamiento extraño?`, [`alguno`, `algún`, `ninguno`], 1, `Algún before a masculine singular noun.`],
      [`___ me ayuda en casa.`, [`Nadie`, `Alguien no`, `No nadie`], 0, `A negative before the verb stands alone.`]
    ]
  },
  'superlatives-intensifiers': {
    mistakes: [
      [`Hoy me siento muy mejor.`, `Hoy me siento mucho mejor.`, `Comparatives such as mejor take mucho, not muy.`],
      [`Comí pocísimo anoche.`, `Comí poquísimo anoche.`, `Poco changes c to qu before -ísimo to keep the k sound.`],
      [`Estoy demasiada cansada.`, `Estoy demasiado cansada.`, `Before an adjective, demasiado does not change.`]
    ],
    more: [
      [`Este es el síntoma que más me molesta.`, `This is the symptom that bothers me the most.`],
      [`Tiene la presión altísima.`, `Your blood pressure is very high.`],
      [`Estuvo bastante tranquilo durante la noche.`, `He was quite calm during the night.`],
      [`Esta es la mejor sopa que he comido.`, `This is the best soup I have ever eaten.`],
      [`Mi hermana es la mayor de cuatro hijos.`, `My sister is the oldest of four children.`],
      [`Hace demasiado calor en este cuarto.`, `It is too hot in this room.`]
    ],
    quiz: [
      [`Mi hermano es el ___ de la familia.`, [`más menor`, `menor`, `muy menor`], 1, `Menor is already the comparative: el menor.`],
      [`Está ___ contenta con el tratamiento.`, [`súper`, `bastantes`, `tanta`], 0, `Súper works as an invariable intensifier.`],
      [`Tomo ___ medicinas.`, [`demasiado`, `demasiada`, `demasiadas`], 2, `Medicinas is feminine plural, so demasiadas.`],
      [`Es ___ difícil hablar de eso.`, [`bastantes`, `muchísimos`, `bastante`], 2, `Bastante does not change before an adjective.`],
      [`Estoy ___ triste que no quiero comer.`, [`tanto`, `tan`, `tanta`], 1, `Tan + adjective + que.`],
      [`The superlative of "bueno" in "la ___ doctora del hospital" is`, [`mejor`, `más buena`, `buenísimo`], 0, `Mejor is the superlative of buena in this phrase: la mejor doctora.`]
    ]
  },
  'review-a2-quantity': {
    mistakes: [
      [`No quiero nada de nadie nunca no.`, `No quiero nada de nadie nunca.`, `One no before the verb is enough. Add no extra no after the negative words.`],
      [`Hay demasiado preguntas.`, `Hay demasiadas preguntas.`, `Demasiado agrees with the noun it modifies.`],
      [`Es la persona más amable que el grupo.`, `Es la persona más amable del grupo.`, `A superlative takes de before the group.`]
    ],
    more: [
      [`¿Alguna vez ha tenido ataques de pánico?`, `Have you ever had panic attacks?`],
      [`No tengo ningún apetito.`, `I have no appetite at all.`],
      [`El efecto secundario más común es el sueño.`, `The most common side effect is sleepiness.`],
      [`Mi hija nunca llega tarde.`, `My daughter never arrives late.`],
      [`No tengo nada que hacer esta tarde.`, `I have nothing to do this afternoon.`],
      [`Estoy contentísimo con mi nuevo trabajo.`, `I am very, very happy with my new job.`]
    ],
    quiz: [
      [`No tengo ___ síntoma.`, [`ninguno`, `ningún`, `nada`], 1, `Ningún before a masculine singular noun.`],
      [`___ vino a verme.`, [`Nadie`, `Alguien no`, `No alguien`], 0, `Nadie before the verb stands alone.`],
      [`Mi hijo siempre llega tarde y yo ___.`, [`tampoco`, `nadie`, `también`], 2, `También follows a positive statement.`],
      [`Estoy ___ cansada hoy.`, [`mucho`, `muchas`, `muy`], 2, `Muy goes before an adjective: muy cansada.`],
      [`Es el ___ día de mi vida.`, [`más peor`, `peor`, `muy peor`], 1, `Peor is the superlative of malo.`],
      [`La sala está ___ llena de gente.`, [`demasiado`, `demasiada`, `demasiadas`], 0, `Before the adjective llena, demasiado does not change.`]
    ]
  },
  'describing-pain': {
    mistakes: [
      [`Me duelen el estómago.`, `Me duele el estómago.`, `Doler agrees with what hurts: el estómago is singular.`],
      [`Me duele el cabeza.`, `Me duele la cabeza.`, `Cabeza is feminine, so it takes la.`],
      [`Siento un presión en el pecho.`, `Siento una presión en el pecho.`, `Presión is feminine, so it takes una.`]
    ],
    more: [
      [`¿El dolor se extiende al brazo?`, `Does the pain spread to the arm?`],
      [`¿Cuánto tiempo le dura el dolor cada vez?`, `How long does the pain last each time?`],
      [`¿Tuvo algún golpe o caída antes del dolor?`, `Did you have a blow or a fall before the pain?`],
      [`Me duele la espalda cuando levanto cosas pesadas.`, `My back hurts when I lift heavy things.`],
      [`Mi niña tiene dolor de oído.`, `My little girl has an earache.`],
      [`Me arden los ojos con el humo.`, `My eyes burn from the smoke.`]
    ],
    quiz: [
      [`¿Cuándo ___ el dolor?`, [`empecé`, `empezó`, `empezaron`], 1, `The subject is el dolor, so empezó.`],
      [`Me ___ los ojos.`, [`arden`, `arde`, `ardo`], 0, `Los ojos is plural, so arden.`],
      [`Un dolor "sordo" is`, [`a very loud pain`, `a sharp stab`, `a dull ache`], 2, `Sordo means dull here, not loud.`],
      [`El dolor es peor ___ me acuesto.`, [`cuanto`, `quien`, `cuando`], 2, `Cuando means when.`],
      [`El dolor ___ en la noche.`, [`empeoran`, `empeora`, `empeoro`], 1, `El dolor is singular, so empeora.`],
      [`Si el dolor del pecho es fuerte, ¿qué dice?`, [`Llame al 911.`, `Espere una semana.`, `Coma más.`], 0, `Strong chest pain needs 911.`]
    ]
  },
  'sleep-appetite-energy': {
    mistakes: [
      [`Duermo poco y me siento cansado mucho.`, `Duermo poco y me siento muy cansado.`, `Mucho does not modify the adjective; muy does, and it goes before it.`],
      [`Tengo bajado cinco kilos.`, `He bajado cinco kilos.`, `The perfect tense is built with haber (he), not tener.`],
      [`Me despierto a las cuatro y no puedo dormirme otra vez.`, `Me despierto a las cuatro y no puedo volver a dormirme.`, `The natural way to say again is volver a + infinitive.`]
    ],
    more: [
      [`¿Ha notado cambios en su apetito?`, `Have you noticed changes in your appetite?`],
      [`¿Cuánto peso ha perdido en el último mes?`, `How much weight have you lost in the last month?`],
      [`¿Duerme durante el día?`, `Do you sleep during the day?`],
      [`Anoche me desperté tres veces.`, `Last night I woke up three times.`],
      [`Mi esposo ronca y no me deja dormir.`, `My husband snores and does not let me sleep.`],
      [`Después de comer me da mucho sueño.`, `After eating I get very sleepy.`]
    ],
    quiz: [
      [`Mi hija ___ en clase.`, [`dormir`, `se duerme`, `se duermen`], 1, `Dormirse is reflexive: se duerme.`],
      [`No me da ___ comer.`, [`ganas de`, `ganas`, `ganas a`], 0, `No me da ganas de comer is the common form.`],
      [`He ___ cinco kilos.`, [`subir`, `subiendo`, `subido`], 2, `He + participle: he subido.`],
      [`¿Se ___ descansado al levantarse?`, [`siento`, `sienten`, `siente`], 2, `Usted takes siente.`],
      [`"Insomnio" refers to`, [`too much appetite`, `difficulty sleeping`, `a pain`], 1, `Insomnio is trouble sleeping.`],
      [`Me ___ levantarme por la mañana.`, [`cuesta`, `cuestan`, `cuesto`], 0, `Costar works like gustar: me cuesta + infinitive.`]
    ]
  },
  'review-a2-clinical': {
    mistakes: [
      [`Me duele los oídos.`, `Me duelen los oídos.`, `Doler agrees with the plural noun.`],
      [`Tengo ardor en mi garganta.`, `Tengo ardor en la garganta.`, `Body parts take the article.`],
      [`Me cuesta a levantarme por la mañana.`, `Me cuesta levantarme por la mañana.`, `Costar is followed directly by the infinitive.`]
    ],
    more: [
      [`¿Con qué frecuencia le da el dolor?`, `How often do you get the pain?`],
      [`Me cuesta concentrarme porque duermo poco.`, `It is hard for me to concentrate because I sleep little.`],
      [`¿Ha perdido el apetito desde que murió su esposo?`, `Have you lost your appetite since your husband died?`],
      [`Esta semana me siento con más energía.`, `This week I feel I have more energy.`],
      [`Me duele el hombro cuando levanto el brazo.`, `My shoulder hurts when I raise my arm.`],
      [`Mi mamá no tiene hambre desde el sábado.`, `My mother has not been hungry since Saturday.`]
    ],
    quiz: [
      [`Me ___ el hombro.`, [`duelen`, `duele`, `duelo`], 1, `El hombro is singular.`],
      [`El dolor va ___ viene.`, [`y`, `o`, `pero`], 0, `Va y viene.`],
      [`He ___ de peso.`, [`bajar`, `bajando`, `bajado`], 2, `He + participle.`],
      [`No tengo ganas ___ nada.`, [`en`, `a`, `de`], 2, `No tengo ganas de nada.`],
      [`Un dolor "punzante" is`, [`gone`, `stabbing`, `soft`], 1, `Punzante is stabbing.`],
      [`¿Algo le ___ el dolor?`, [`empeora`, `empeoran`, `empeoro`], 0, `Algo is singular, so empeora.`]
    ]
  }
});
