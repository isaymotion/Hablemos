/* Lesson extras part 14 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 7 B2 lessons in lessons-13.js
   (sequence-of-tenses to review-b2-nuance, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'sequence-of-tenses': {
    mistakes: [
      [`Quería que usted me escucha.`, `Quería que usted me escuchara.`, `After quería, the verb in the que clause must be in the imperfect subjunctive, not the indicative.`],
      [`Dígale a su hijo que llegara temprano.`, `Dígale a su hijo que llegue temprano.`, `A command takes the present subjunctive in the que clause.`],
      [`Le pedí que viene temprano.`, `Le pedí que viniera temprano.`, `A request with pedir que needs the subjunctive, and after pedí it is the imperfect.`]
    ],
    more: [
      [`La enfermera Ana le pidió que esperara en la sala.`, `Nurse Ana asked you to wait in the waiting room.`],
      [`Le recetaron la pastilla para que durmiera mejor.`, `They prescribed the pill so that you would sleep better.`],
      [`Quiero que me avise si se siente peor.`, `I want you to tell me if you feel worse.`],
      [`Mi papá quería que yo trabajara con él.`, `My father wanted me to work with him.`],
      [`Le diré a mi hermano que me llame.`, `I will tell my brother to call me.`],
      [`Mis amigos querían que fuéramos a la playa.`, `My friends wanted us to go to the beach.`]
    ],
    quiz: [
      [`Mi hermana me pidió que ___ a su casa.`, [`fuera`, `vaya`, `voy`], 0, `Pidió is a preterite, so the imperfect subjunctive fuera follows.`],
      [`Quiero que usted ___ la lista de medicinas.`, [`trajera`, `trae`, `traiga`], 2, `Quiero is present, so the present subjunctive traiga follows.`],
      [`La enfermera quería que el paciente ___ en su cuarto.`, [`descansa`, `descansara`, `descanse`], 1, `Quería is past, so the imperfect subjunctive descansara follows.`],
      [`Le diré a Marisol que ___ mañana.`, [`llame`, `llamara`, `llama`], 0, `A future main verb takes the present subjunctive: llame.`],
      [`Dígales a sus padres que ___ a la reunión.`, [`vinieran`, `viene`, `vengan`], 2, `A command takes the present subjunctive: vengan.`],
      [`Ella pidió que nadie la ___.`, [`molestó`, `molestara`, `moleste`], 1, `Pidió is a preterite, so the imperfect subjunctive molestara follows.`]
    ]
  },
  'perfect-subjunctive': {
    mistakes: [
      [`No creo que él ha venido hoy.`, `No creo que él haya venido hoy.`, `No creo que needs the subjunctive, so the helper verb is haya.`],
      [`Dudo que ella haya hacido la cita.`, `Dudo que ella haya hecho la cita.`, `Hacer has an irregular participle: hecho.`],
      [`Espero que usted habrá dormido bien.`, `Espero que usted haya dormido bien.`, `Espero que takes the subjunctive; the future perfect is not used after it.`]
    ],
    more: [
      [`Me preocupa que no haya comido nada desde ayer.`, `I am worried that you have not eaten anything since yesterday.`],
      [`Cuando le hayan hecho los análisis, hablaremos de los resultados.`, `When they have done your tests, we will talk about the results.`],
      [`No creo que haya habido ningún cambio en su ánimo esta semana.`, `I do not think there has been any change in your mood this week.`],
      [`Ojalá que mis hijos hayan llegado bien a la escuela.`, `I hope my children got to school safely.`],
      [`Cuando haya pagado la renta, te llamo.`, `When I have paid the rent, I will call you.`],
      [`Me sorprende que mi vecina se haya mudado tan rápido.`, `It surprises me that my neighbor moved so quickly.`]
    ],
    quiz: [
      [`Me alegra que usted ___ venido con su esposo.`, [`haya`, `ha`, `hay`], 0, `Me alegra que takes the subjunctive: haya venido.`],
      [`No creo que Brayan ___ llamado a la clínica.`, [`ha`, `haya`, `había`], 1, `No creo que takes the subjunctive: haya llamado.`],
      [`Cuando ___ comido, tómese la pastilla.`, [`ha`, `hay`, `haya`], 2, `Cuando with a later finished action takes haya plus the participle.`],
      [`Es posible que yo no ___ entendido bien.`, [`haya`, `he`, `había`], 0, `Es posible que takes the subjunctive: haya entendido.`],
      [`Espero que Mateo ___ llegado bien a casa.`, [`ha`, `haya`, `hubo`], 1, `Espero que takes the subjunctive: haya llegado.`],
      [`Dudo que ellos hayan ___ la puerta.`, [`abrido`, `abriendo`, `abierto`], 2, `The participle of abrir is abierto.`]
    ]
  },
  'conditional-conjunctions': {
    mistakes: [
      [`Puede ir con tal de que vuelve temprano.`, `Puede ir con tal de que vuelva temprano.`, `Con tal de que always takes the subjunctive.`],
      [`Se fue sin que se despidió de nadie.`, `Se fue sin despedirse de nadie.`, `With the same subject, sin takes an infinitive and not a que clause.`],
      [`No le avisaremos a su familia salvo que usted lo autoriza.`, `No le avisaremos a su familia salvo que usted lo autorice.`, `Salvo que always takes the subjunctive.`]
    ],
    more: [
      [`Su hijo puede visitarla siempre y cuando lo acompañe un adulto.`, `Your son can visit you as long as an adult goes with him.`],
      [`Tome la pastilla con comida, a menos que la doctora le diga otra cosa.`, `Take the pill with food, unless the doctor tells you otherwise.`],
      [`Le daremos una cita pronto en caso de que su ánimo empeore.`, `We will give you an appointment soon in case your mood gets worse.`],
      [`Te acompaño al banco con tal de que no tardemos mucho.`, `I will go with you to the bank as long as we do not take long.`],
      [`Voy a cocinar, salvo que llegues muy tarde.`, `I am going to cook, unless you get home very late.`],
      [`Mi vecina cuidó a los niños sin que se lo pidiéramos.`, `My neighbor looked after the children without our asking her.`]
    ],
    quiz: [
      [`Podemos darle el alta salvo que usted ___ fiebre esta noche.`, [`tenga`, `tiene`, `tendrá`], 0, `Salvo que always takes the subjunctive: tenga.`],
      [`Le damos la cita con tal de que ___ el formulario.`, [`llena`, `llene`, `llenará`], 1, `Con tal de que always takes the subjunctive: llene.`],
      [`Llame a la clínica en caso de que ___ dudas.`, [`tiene`, `tendrá`, `tenga`], 2, `En caso de que always takes the subjunctive: tenga.`],
      [`Camila hizo la tarea sin ___ ayuda.`, [`pedir`, `que pide`, `que pidió`], 0, `The subject is the same, so sin takes the infinitive: sin pedir.`],
      [`Iré a verlo siempre y cuando usted ___ la visita.`, [`autoriza`, `autorice`, `autorizará`], 1, `Siempre y cuando always takes the subjunctive: autorice.`],
      [`How do you say "unless it gets worse"?`, [`a menos que empeora`, `a menos que empeorará`, `a menos que empeore`], 2, `A menos que takes the present subjunctive: empeore.`]
    ]
  },
  'review-b2-subjunctive': {
    mistakes: [
      [`Quiero que viniera mañana.`, `Quiero que venga mañana.`, `A present main verb takes the present subjunctive.`],
      [`No creo que lo han visto.`, `No creo que lo hayan visto.`, `No creo que needs the subjunctive, so the helper is hayan.`],
      [`Me voy a menos que me dicen otra cosa.`, `Me voy a menos que me digan otra cosa.`, `A menos que always takes the subjunctive.`]
    ],
    more: [
      [`Cuando se haya sentido mejor por dos semanas, hablaremos de bajar la dosis.`, `When you have felt better for two weeks, we will talk about lowering the dose.`],
      [`Su esposa pidió que no le dijéramos nada a los niños todavía.`, `Your wife asked us not to tell the children anything yet.`],
      [`Le dejaremos la puerta abierta en caso de que quiera hablar con alguien.`, `We will leave the door open in case you want to talk to someone.`],
      [`Mi abuela siempre quería que cenáramos todos juntos.`, `My grandmother always wanted us all to have dinner together.`],
      [`Llámame cuando hayas llegado.`, `Call me when you have arrived.`],
      [`Iremos a pasear siempre y cuando no haga demasiado frío.`, `We will go for a walk as long as it is not too cold.`]
    ],
    quiz: [
      [`Mi jefa me pidió que ___ el viernes.`, [`vengo`, `venga`, `viniera`], 2, `Pidió is a preterite, so the imperfect subjunctive viniera follows.`],
      [`Dígale que me ___ cuando termine.`, [`llame`, `llamara`, `llama`], 0, `A command takes the present subjunctive: llame.`],
      [`Espero que ya ___ comido.`, [`ha`, `haya`, `hay`], 1, `Espero que takes the subjunctive, and the perfect shows it is done: haya comido.`],
      [`Sin que usted lo ___, no hablaremos con nadie.`, [`autoriza`, `autorice`, `autorizó`], 1, `Sin que always takes the subjunctive: autorice.`],
      [`Quería que el paciente se ___ pronto.`, [`sienta`, `sentía`, `sintiera`], 2, `Quería is past, so the imperfect subjunctive sintiera follows.`],
      [`No cambiaremos nada a menos que ___ efectos secundarios.`, [`haya`, `hay`, `hubo`], 0, `A menos que always takes the subjunctive: haya.`]
    ]
  },
  'progressive-periphrases': {
    mistakes: [
      [`Va a mejorando poco a poco.`, `Va mejorando poco a poco.`, `Ir plus a gerund has no a between the two verbs.`],
      [`Mi hija anda muy preocupado.`, `Mi hija anda muy preocupada.`, `The adjective after andar agrees with the person: preocupada.`],
      [`Vengo sintiéndose mal desde marzo.`, `Vengo sintiéndome mal desde marzo.`, `The attached pronoun must match the subject: yo, so me.`]
    ],
    more: [
      [`¿Cuánto tiempo lleva sin dormir bien?`, `How long have you gone without sleeping well?`],
      [`La ansiedad viene aumentando desde hace unos meses.`, `The anxiety has been increasing for a few months.`],
      [`El enfermero Luis anda buscando su expediente.`, `Nurse Luis is looking around for your chart.`],
      [`Mi papá anda buscando trabajo desde marzo.`, `My father has been looking for work since March.`],
      [`Llevo una hora esperando el camión.`, `I have been waiting for the bus for an hour.`],
      [`Las cosas van mejorando en la casa.`, `Things are gradually getting better at home.`]
    ],
    quiz: [
      [`Llevo dos semanas ___ en el nuevo horario.`, [`trabajando`, `trabajar`, `trabajado`], 0, `Llevar plus a time expression takes a gerund: trabajando.`],
      [`La doctora anda ___ una cama libre.`, [`buscar`, `buscando`, `buscado`], 1, `Andar plus a gerund: anda buscando.`],
      [`La fiebre ___ bajando poco a poco.`, [`lleva`, `anda`, `va`], 2, `Ir plus a gerund shows gradual change.`],
      [`Which phrase says "three days without eating well"?`, [`Lleva tres días sin comer bien.`, `Lleva tres días sin comiendo bien.`, `Lleva tres días no comer bien.`], 0, `Llevar plus time can take sin plus an infinitive.`],
      [`Mi hijo anda muy ___ por los exámenes.`, [`nerviosa`, `nervioso`, `nerviosos`], 1, `The adjective agrees with hijo: nervioso.`],
      [`Vaya ___ más tiempo afuera cada día.`, [`pasar`, `pasado`, `pasando`], 2, `Ir plus a gerund in a command: vaya pasando.`]
    ]
  },
  'expressing-certainty': {
    mistakes: [
      [`No cabe duda de que su hijo esté mejorando.`, `No cabe duda de que su hijo está mejorando.`, `No cabe duda de que says there is no doubt, so it takes the indicative.`],
      [`Es posible que ella lo sabe.`, `Es posible que ella lo sepa.`, `Es posible que takes the subjunctive.`],
      [`No estoy seguro de que viene mañana.`, `No estoy seguro de que venga mañana.`, `No estoy seguro de que expresses doubt, so it takes the subjunctive.`]
    ],
    more: [
      [`Todo indica que el medicamento le está funcionando.`, `Everything suggests that the medicine is working for you.`],
      [`Es probable que se sienta mareado los primeros días.`, `You will probably feel dizzy the first few days.`],
      [`No hay duda de que su sueño ha mejorado.`, `There is no doubt that your sleep has improved.`],
      [`Es obvio que mi hijo está contento en su nueva escuela.`, `It is obvious that my son is happy at his new school.`],
      [`Puede que llueva más tarde.`, `It may rain later.`],
      [`No es seguro que el camión llegue a tiempo.`, `It is not certain that the bus will arrive on time.`]
    ],
    quiz: [
      [`Todo indica que el tratamiento ___.`, [`funciona`, `funcione`, `funcionara`], 0, `Todo indica que takes the indicative: funciona.`],
      [`Es probable que ___ más tiempo.`, [`necesita`, `necesite`, `necesitará`], 1, `Es probable que takes the subjunctive: necesite.`],
      [`No estoy seguro de que ella ___ ir.`, [`puede`, `podrá`, `pueda`], 2, `No estoy seguro de que takes the subjunctive: pueda.`],
      [`Es obvio que mi hijo ___ contento.`, [`está`, `esté`, `estuviera`], 0, `Es obvio que states a certainty: está.`],
      [`No es seguro que el camión ___ a tiempo.`, [`llega`, `llegue`, `llegará`], 1, `No es seguro que takes the subjunctive: llegue.`],
      [`No hay duda de que usted ___ mucho esfuerzo.`, [`haga`, `hiciera`, `ha hecho`], 2, `No hay duda de que says there is no doubt, so the indicative ha hecho follows.`]
    ]
  },
  'review-b2-nuance': {
    mistakes: [
      [`Es obvio que ella esté triste.`, `Es obvio que ella está triste.`, `Es obvio que states a certainty, so it takes the indicative.`],
      [`Dudo que el medicamento funciona.`, `Dudo que el medicamento funcione.`, `Dudo que takes the subjunctive.`],
      [`Mi papá anda buscar trabajo.`, `Mi papá anda buscando trabajo.`, `Andar needs a gerund, not an infinitive.`]
    ],
    more: [
      [`Puede que la medicina tarde unas semanas en hacer efecto.`, `The medicine may take a few weeks to work.`],
      [`Lleva un mes yendo a terapia, y es evidente que le está ayudando.`, `She has been going to therapy for a month, and it is clear that it is helping her.`],
      [`No cabe duda de que usted ha pasado por mucho.`, `There is no doubt that you have been through a lot.`],
      [`Mi hermano anda enojado conmigo desde ayer.`, `My brother has been angry with me since yesterday.`],
      [`Es probable que el vuelo salga tarde.`, `The flight will probably leave late.`],
      [`Llevamos veinte minutos esperando la comida.`, `We have been waiting twenty minutes for the food.`]
    ],
    quiz: [
      [`Es evidente que la medicina le ___ funcionando.`, [`esté`, `estuviera`, `está`], 2, `Es evidente que states a certainty: está.`],
      [`Dudo que ellos ___ a tiempo.`, [`llegan`, `lleguen`, `llegarán`], 1, `Dudo que takes the subjunctive: lleguen.`],
      [`Mi mamá ___ cuidando a mi tía desde enero.`, [`viene`, `hace`, `tiene`], 0, `Venir plus a gerund reaches from the past to now: viene cuidando.`],
      [`No cabe duda de que usted ___ mucho.`, [`haya trabajado`, `ha trabajado`, `hubiera trabajado`], 1, `No cabe duda de que takes the indicative: ha trabajado.`],
      [`Puede que ___ esta tarde.`, [`llueva`, `llueve`, `lloverá`], 0, `Puede que takes the subjunctive: llueva.`],
      [`Llevo cinco noches ___ muy poco.`, [`dormir`, `dormido`, `durmiendo`], 2, `Llevar plus a time expression takes a gerund: durmiendo.`]
    ]
  }
});
