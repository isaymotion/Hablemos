/* Lesson extras part 13 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 8 B1 lessons in lessons-12.js
   (opinions-agreement to review-b1-clinical, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'opinions-agreement': {
    mistakes: [
      [`No creo que es posible.`, `No creo que sea posible.`, `Negated creer expresses doubt, so the next verb is in the subjunctive: sea.`],
      [`Me parece de que está mejor.`, `Me parece que está mejor.`, `Me parece is followed by que alone, with no de.`],
      [`Depende en cómo me sienta.`, `Depende de cómo me sienta.`, `The verb depender always takes de.`]
    ],
    more: [
      [`¿Cree que los medicamentos le están ayudando?`, `Do you think the medicines are helping you?`],
      [`No creo que esté listo para volver a casa todavía.`, `I do not think he is ready to go home yet.`],
      [`Me parece que su ánimo ha mejorado esta semana.`, `It seems to me that your mood has improved this week.`],
      [`Creo que va a llover esta tarde.`, `I think it is going to rain this afternoon.`],
      [`No creo que mi hermana llegue a tiempo.`, `I do not think my sister will arrive on time.`],
      [`Mi esposo no está de acuerdo con mudarnos.`, `My husband does not agree with moving.`]
    ],
    quiz: [
      [`Creo que mi hija ___ razón.`, [`tiene`, `tenga`, `tuviera`], 0, `Creo que states a belief, so the indicative tiene is used.`],
      [`No creo que el examen ___ doloroso.`, [`es`, `sea`, `será`], 1, `Negated creer takes the subjunctive: sea.`],
      [`"Estoy de acuerdo" means`, [`I am late`, `I am ready`, `I agree`], 2, `Estar de acuerdo means to agree.`],
      [`¿Qué le ___ la idea de venir cada semana?`, [`piensa`, `parece`, `opina`], 1, `¿Qué le parece...? is the set question for asking an opinion.`],
      [`Me parece que usted ___ cansado hoy.`, [`esté`, `estuviera`, `está`], 2, `Affirmative me parece que takes the indicative: está.`],
      [`"No tiene razón" means`, [`You are not right`, `You are not hungry`, `You are not in a hurry`], 0, `Tener razón means to be right.`]
    ]
  },
  'advice-recommendations': {
    mistakes: [
      [`Le aconsejo de que descanse.`, `Le aconsejo que descanse.`, `Aconsejar is followed by que, with no de before it.`],
      [`Te recomiendo que descansa.`, `Te recomiendo que descanses.`, `After recomendar que the verb is in the subjunctive, and the tú form ends in -es.`],
      [`Les recomiendo que descanse.`, `Les recomiendo que descansen.`, `Les means ustedes, so the subjunctive verb is plural: descansen.`]
    ],
    more: [
      [`Le recomiendo que traiga una lista de sus medicinas.`, `I recommend that you bring a list of your medicines.`],
      [`Le aconsejo que no maneje si se siente mareado.`, `I advise you not to drive if you feel dizzy.`],
      [`Le sugiero que llame al 988 si se siente muy mal.`, `I suggest that you call 988 if you feel very bad.`],
      [`Yo que usted llevaría un abrigo, hace frío.`, `If I were you, I would bring a coat, it is cold.`],
      [`Te aconsejo que salgas temprano para evitar el tráfico.`, `I advise you to leave early to avoid the traffic.`],
      [`Sería mejor comer algo ligero antes de dormir.`, `It would be better to eat something light before sleeping.`]
    ],
    quiz: [
      [`Le aconsejo que ___ más temprano.`, [`se acuesta`, `se acueste`, `acostarse`], 1, `Aconsejar que takes the subjunctive: se acueste.`],
      [`Yo que usted no ___ solo esta noche.`, [`se queda`, `se quede`, `me quedaría`], 2, `Yo que usted takes the conditional, in the first person: me quedaría.`],
      [`Les sugiero que ___ juntos.`, [`vengan`, `vienen`, `venir`], 0, `Sugerir que takes the subjunctive; les means ustedes, so vengan.`],
      [`Which is the gentlest way to advise?`, [`Tiene que dormir.`, `Debe dormir.`, `Le sugiero que duerma más.`], 2, `Sugerir leaves the decision with the patient.`],
      [`Te aconsejo que ___ temprano.`, [`duermes`, `duermas`, `dormirás`], 1, `Aconsejar que takes the subjunctive; the tú form is duermas.`],
      [`"Sería mejor esperar" means`, [`It would be better to wait`, `I waited better`, `We were waiting`], 0, `Sería mejor plus an infinitive gives general advice.`]
    ]
  },
  'polite-requests': {
    mistakes: [
      [`¿Puedería esperar un momento?`, `¿Podría esperar un momento?`, `The conditional of poder uses the irregular stem podr-: podría.`],
      [`¿Sería tan amable de que firme aquí?`, `¿Sería tan amable de firmar aquí?`, `With no change of subject, use de plus the infinitive, not a que clause.`],
      [`Quisiera por favor a hablar con la doctora.`, `Quisiera hablar con la doctora.`, `Quisiera is followed directly by the infinitive, with no a.`]
    ],
    more: [
      [`¿Podría abrir la boca un poco más?`, `Could you open your mouth a little more?`],
      [`¿Me haría el favor de contarme qué pasó anoche?`, `Would you do me the favor of telling me what happened last night?`],
      [`¿Le importa que la enfermera Ana tome notas?`, `Do you mind if nurse Ana takes notes?`],
      [`¿Podría abrir la puerta, por favor?`, `Could you open the door, please?`],
      [`Quisiera un café con leche, por favor.`, `I would like a coffee with milk, please.`],
      [`¿Sería tan amable de decirme dónde está el baño?`, `Would you be so kind as to tell me where the restroom is?`]
    ],
    quiz: [
      [`Quisiera ___ con la doctora.`, [`hablo`, `hable`, `hablar`], 2, `Quisiera is followed by an infinitive.`],
      [`¿___ tan amable de esperar aquí?`, [`Sería`, `Fue`, `Sea`], 0, `The polite form is the conditional: sería.`],
      [`¿Le importaría ___ su abrigo?`, [`quitó`, `quitarse`, `quítese`], 1, `Importaría is followed by an infinitive: quitarse.`],
      [`Which is a polite request to a child, using tú?`, [`¿Podría esperar aquí, Camila?`, `¿Podrían esperar aquí, Camila?`, `¿Podrías esperar aquí, Camila?`], 2, `Podrías is the tú form of the conditional.`],
      [`¿___ el favor de abrir la ventana?`, [`Me hizo`, `Me haría`, `Me hacer`], 1, `The polite request uses the conditional: me haría el favor de.`],
      [`A patient says "Quisiera un vaso de agua." What does the patient want?`, [`A glass of water`, `A glass of milk`, `A cup of tea`], 0, `Quisiera un vaso de agua means I would like a glass of water.`]
    ]
  },
  'review-b1-opinions': {
    mistakes: [
      [`No me parece que está bien.`, `No me parece que esté bien.`, `Negated me parece que expresses doubt, so the subjunctive esté follows.`],
      [`Quisiera de hablar con usted.`, `Quisiera hablar con usted.`, `Quisiera takes the infinitive directly, with no de.`],
      [`Estoy de acuerdo en usted.`, `Estoy de acuerdo con usted.`, `The phrase is de acuerdo con, never en.`]
    ],
    more: [
      [`¿Está de acuerdo con empezar un tratamiento nuevo?`, `Do you agree with starting a new treatment?`],
      [`Le recomiendo que traiga a un familiar a la próxima cita.`, `I recommend that you bring a relative to the next appointment.`],
      [`¿Podría contarme cómo fue su semana?`, `Could you tell me how your week went?`],
      [`No creo que haga frío mañana.`, `I do not think it will be cold tomorrow.`],
      [`Quisiera pedir una pizza para la cena.`, `I would like to order a pizza for dinner.`],
      [`Yo que tú, descansaría esta noche.`, `If I were you, I would rest tonight.`]
    ],
    quiz: [
      [`Creo que el plan ___ bueno.`, [`es`, `sea`, `fuera`], 0, `Creo que takes the indicative: es.`],
      [`No creo que ella ___ venir hoy.`, [`puede`, `pueda`, `podrá`], 1, `No creo que takes the subjunctive: pueda.`],
      [`Le aconsejo que ___ temprano.`, [`se acuesta`, `acostarse`, `se acueste`], 2, `Aconsejar que takes the subjunctive: se acueste.`],
      [`Yo que usted ___ a su familia.`, [`llamo`, `llamaría`, `llame`], 1, `Yo que usted takes the conditional: llamaría.`],
      [`¿Sería tan amable ___ llamar a la enfermera?`, [`para`, `a`, `de`], 2, `Amable takes de before an infinitive.`],
      [`Which sentence is a polite request?`, [`¿Podría esperar un momento?`, `Creo que es tarde.`, `Le recomiendo que espere.`], 0, `The conditional question asks for something; the others give an opinion or advice.`]
    ]
  },
  'asking-history': {
    mistakes: [
      [`¿Ha hacido alguna vez terapia?`, `¿Ha hecho alguna vez terapia?`, `The participle of hacer is irregular: hecho.`],
      [`¿Cuántas veces ha ido a urgencias el año pasado?`, `¿Cuántas veces fue a urgencias el año pasado?`, `A finished time such as el año pasado takes the preterite, not the perfect.`],
      [`¿Cuándo es la última vez que tuvo fiebre?`, `¿Cuándo fue la última vez que tuvo fiebre?`, `The last time is already past, so the question uses fue.`]
    ],
    more: [
      [`¿Ha tenido alguna cirugía?`, `Have you had any surgery?`],
      [`¿Alguna vez le han dicho que tiene la presión alta?`, `Has anyone ever told you that you have high blood pressure?`],
      [`¿Cuándo fue la última vez que se hizo análisis de sangre?`, `When was the last time you had blood tests?`],
      [`Nunca he viajado en avión.`, `I have never traveled by plane.`],
      [`¿Desde cuándo vive en esta ciudad?`, `How long have you lived in this city?`],
      [`¿Cuándo fue la última vez que visitó a su familia?`, `When was the last time you visited your family?`]
    ],
    quiz: [
      [`¿Alguna vez ha ___ una cirugía?`, [`tenido`, `tuvo`, `tiene`], 0, `After ha the participle tenido is needed.`],
      [`¿Desde cuándo ___ en esta ciudad?`, [`vivió`, `vive`, `vivía`], 1, `Desde cuándo with something still true takes the present: vive.`],
      [`¿Cuándo fue la última vez que ___ al dentista?`, [`ha ido`, `va`, `fue`], 2, `A specific past moment takes the preterite: fue.`],
      [`¿Ha ___ a un psiquiatra antes?`, [`vido`, `visto`, `veído`], 1, `The participle of ver is irregular: visto.`],
      [`Todavía no he ___ hoy.`, [`comiendo`, `comer`, `comido`], 2, `After he the participle comido is needed.`],
      [`"¿Cuándo fue la última vez que se mareó?" asks about`, [`one specific moment in the past`, `how often it happens now`, `what you plan to do`], 0, `La última vez que plus the preterite points to one past event.`]
    ]
  },
  'explaining-procedures': {
    mistakes: [
      [`Le vamos sacar sangre.`, `Le vamos a sacar sangre.`, `Ir in the near future needs a before the infinitive.`],
      [`¿Tienes alguna pregunta, señora?`, `¿Tiene alguna pregunta, señora?`, `Use the usted form with an adult patient.`],
      [`Va a sentir una pinchazo.`, `Va a sentir un pinchazo.`, `Pinchazo is a masculine noun, so it takes un.`]
    ],
    more: [
      [`Después le ponemos una curita en el brazo.`, `Afterward we will put a bandage on your arm.`],
      [`Necesito que se acueste boca arriba.`, `I need you to lie on your back.`],
      [`Los resultados estarán listos en dos días.`, `The results will be ready in two days.`],
      [`¿Cuánto tarda el camión al centro?`, `How long does the bus take to downtown?`],
      [`Esta aplicación sirve para pedir citas.`, `This app is for making appointments.`],
      [`Me van a sacar una muela mañana.`, `They are going to take out one of my teeth tomorrow.`]
    ],
    quiz: [
      [`Le voy a ___ la presión.`, [`tomar`, `tomo`, `tomé`], 0, `After ir a the verb is an infinitive: tomar.`],
      [`Esto sirve ___ ver cómo funciona el riñón.`, [`por`, `para`, `de`], 1, `Purpose before an infinitive is expressed with para.`],
      [`"¿Cuánto tarda?" asks`, [`Who does it?`, `Is it painful?`, `How long does it take?`], 2, `Cuánto tarda asks about the duration.`],
      [`Necesito que ___ boca arriba.`, [`se acuesta`, `se acueste`, `acostarse`], 1, `Necesitar que takes the subjunctive: se acueste.`],
      [`Después del estudio ___ comer normal.`, [`puedo`, `pueden`, `puede`], 2, `Speaking to one adult patient, use puede.`],
      [`What does "puede decir que no" mean?`, [`You are allowed to refuse`, `You must answer`, `You have to wait`], 0, `Poder plus decir que no gives the patient the right to refuse.`]
    ]
  },
  'talking-with-families': {
    mistakes: [
      [`Su esposa están en la sala de espera.`, `Su esposa está en la sala de espera.`, `Su esposa is singular, so the verb is está.`],
      [`Prefiero que no dicen nada.`, `Prefiero que no digan nada.`, `Preferir que takes the subjunctive: digan.`],
      [`La información del paciente es privado.`, `La información del paciente es privada.`, `Privada agrees with the feminine noun información.`]
    ],
    more: [
      [`¿Hay alguien en casa que pueda ayudarle con las medicinas?`, `Is there anyone at home who can help you with your medicines?`],
      [`Su hijo está estable; la enfermera Ana le avisará si hay cambios.`, `Your son is stable; nurse Ana will let you know if anything changes.`],
      [`Le pedimos que nos llame si nota algo diferente en su familiar.`, `We ask you to call us if you notice anything different in your relative.`],
      [`Mi hermana vive cerca y me ayuda mucho.`, `My sister lives nearby and helps me a lot.`],
      [`¿Les gustaría un vaso de agua?`, `Would you like a glass of water?`],
      [`Mis papás viven en Texas.`, `My parents live in Texas.`]
    ],
    quiz: [
      [`¿Les gustaría ___ en la sala de espera?`, [`esperar`, `espera`, `esperan`], 0, `Gustaría is followed by an infinitive: esperar.`],
      [`Doña Carmen, ¿con quién ___ usted?`, [`vivo`, `vive`, `viven`], 1, `Usted takes the third person singular: vive.`],
      [`Hablo con su hija si usted me ___ permiso.`, [`dé`, `dio`, `da`], 2, `After si, a real condition takes the present indicative: da.`],
      [`Pedimos que su familia ___ afuera un momento.`, [`espera`, `espere`, `esperar`], 1, `Pedir que takes the subjunctive: espere.`],
      [`Speaking to two relatives: ___ puedo explicar todo.`, [`Le`, `Te`, `Les`], 2, `Les is the pronoun for ustedes.`],
      [`"La información es privada" means`, [`The information is private`, `The information is public`, `The information is missing`], 0, `Privada means private.`]
    ]
  },
  'review-b1-clinical': {
    mistakes: [
      [`¿Le han decido que tiene diabetes?`, `¿Le han dicho que tiene diabetes?`, `The participle of decir is irregular: dicho.`],
      [`El estudio sirve a revisar el corazón.`, `El estudio sirve para revisar el corazón.`, `Purpose before an infinitive is expressed with para.`],
      [`¿Quiere que viene su familia?`, `¿Quiere que venga su familia?`, `Querer que takes the subjunctive: venga.`]
    ],
    more: [
      [`¿Cuántas veces ha tenido mareos esta semana?`, `How many times have you been dizzy this week?`],
      [`Le vamos a poner unos parches en el pecho.`, `We are going to put some patches on your chest.`],
      [`¿Quién le ayuda con las medicinas en casa?`, `Who helps you with your medicines at home?`],
      [`Nunca he visitado el Gran Cañón.`, `I have never visited the Grand Canyon.`],
      [`El camión tarda media hora en llegar.`, `The bus takes half an hour to arrive.`],
      [`¿Cuándo fue la última vez que viajó?`, `When was the last time you traveled?`]
    ],
    quiz: [
      [`¿Ha ___ alguna vez a un psicólogo?`, [`visto`, `vido`, `ver`], 0, `The participle of ver is irregular: visto.`],
      [`¿Desde cuándo ___ tos?`, [`tuvo`, `tiene`, `tendrá`], 1, `Desde cuándo with a continuing symptom takes the present: tiene.`],
      [`Mañana le ___ a hacer un electrocardiograma.`, [`fuimos`, `hacemos`, `vamos`], 2, `The near future is ir a + infinitive: vamos a hacer.`],
      [`¿Cuánto ___ la prueba?`, [`tardan`, `tarda`, `tardo`], 1, `La prueba is singular, so the verb is tarda.`],
      [`¿Ustedes ___ en la misma casa?`, [`vive`, `vivo`, `viven`], 2, `Ustedes takes viven.`],
      [`"Con su permiso, hablo con su hija." The speaker`, [`asks permission first`, `refuses to talk`, `already told everything`], 0, `Con su permiso means with your permission.`]
    ]
  }
});
