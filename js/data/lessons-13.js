/* Lessons, part 13: B2 units "Subjunctive in depth" and "Nuance and certainty" (release 0.13.0), 7 lessons.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'B2', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   No "after" field: the main session orders the lessons.
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p>.
   Quiz items: 7 per lesson, 12 for the review lessons. Exactly one right answer each.
   Ids are permanent: do not rename or reorder them after release (append only). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'sequence-of-tenses', level: 'B2', unit: 'Subjunctive in depth', title: `Sequence of tenses: quiero que venga, quería que viniera`,
  summary: `The tense of the main verb decides whether the subjunctive verb is in the present or the imperfect.`,
  body: `<p>You already know the present subjunctive (see the lessons on wishes and on time and purpose) and the imperfect subjunctive (see the lesson on quisiera and ojalá tuviera). Now put them together. The rule is simple: <b>look at the main verb, not at the time of the event.</b> A main verb that points to the present or the future takes the present subjunctive. A main verb that points to the past takes the imperfect subjunctive.</p>
<table><tr><th>Main verb</th><th>Subjunctive verb</th><th>Example</th></tr><tr><td>present: quiero, pido, espero</td><td>present subjunctive</td><td>Quiero que venga.</td></tr><tr><td>future: diré, pediré</td><td>present subjunctive</td><td>Le diré que venga.</td></tr><tr><td>command: dígale, pídale</td><td>present subjunctive</td><td>Dígale que venga.</td></tr><tr><td>present perfect: he pedido, ha dicho</td><td>present subjunctive</td><td>He pedido que venga.</td></tr><tr><td>preterite or imperfect: pedí, quería</td><td>imperfect subjunctive</td><td>Quería que viniera.</td></tr><tr><td>conditional: me gustaría, sería bueno</td><td>imperfect subjunctive</td><td>Me gustaría que viniera.</td></tr><tr><td>pluperfect: había pedido</td><td>imperfect subjunctive</td><td>Había pedido que viniera.</td></tr></table>
<p>The time of the event does not matter. <i>Me pidió que volviera mañana</i> is about tomorrow, but <i>pidió</i> is in the past, so the second verb is <i>volviera</i>. This helps when you report what a patient, a nurse or a family member asked for, wanted or hoped for.</p>
<h3>In use</h3>
<div class="ex"><b>Quiero que tome la pastilla con comida.</b><span>I want you to take the pill with food.</span></div>
<div class="ex"><b>Mi esposa quería que yo fuera a la clínica.</b><span>My wife wanted me to go to the clinic.</span></div>
<div class="ex"><b>La doctora me pidió que anotara cuánto dormía.</b><span>The doctor asked me to write down how much I slept.</span></div>
<div class="ex"><b>Le diré a su hermana que venga a buscarla.</b><span>I will tell your sister to come and pick you up.</span></div>
<div class="ex"><b>Dígale a Lupe que llame a la clínica.</b><span>Tell Lupe to call the clinic.</span></div>
<div class="ex"><b>Han pedido que no hagamos ruido en el pasillo.</b><span>They have asked us not to make noise in the hallway.</span></div>
<div class="ex"><b>Me gustaría que me explicara los efectos secundarios.</b><span>I would like you to explain the side effects to me.</span></div>
<div class="ex"><b>Esperaba que el medicamento me ayudara más.</b><span>I was hoping the medicine would help me more.</span></div>
<div class="ex"><b>Mi mamá siempre quería que yo estudiara medicina.</b><span>My mother always wanted me to study medicine.</span></div>
<div class="ex"><b>Me pidió que volviera mañana a las nueve.</b><span>He asked me to come back tomorrow at nine.</span></div>
<div class="note">Clinical tip: when you ask what the family wanted, use the past on both verbs: <i>¿Qué quería que hiciéramos?</i> When you plan the next step, use the present: <i>Quiero que me llame si empeora.</i> You will sometimes hear a present subjunctive after a past verb when the request still stands (<i>El doctor me dijo que no tome alcohol</i>). Use the rule in this lesson as your safe default.</div>
<h3>Common mistakes</h3>
<p><s>Mi esposa quería que yo vaya a la clínica.</s> → <b>Mi esposa quería que yo fuera a la clínica.</b> A past main verb (quería) needs the imperfect subjunctive.</p>
<p><s>Le diré que viniera mañana.</s> → <b>Le diré que venga mañana.</b> A future main verb takes the present subjunctive.</p>
<p><s>Ha pedido que firmáramos el consentimiento.</s> → <b>Ha pedido que firmemos el consentimiento.</b> The present perfect looks to the present, so the present subjunctive follows.</p>`,
  quiz: [
    [`Mi esposa quería que yo ___ a la clínica.`, [`vaya`, `fuera`, `voy`], 1, `Quería is a past verb, so the imperfect subjunctive fuera follows.`],
    [`Le diré a su hijo que ___ a buscarlo.`, [`viniera`, `viene`, `venga`], 2, `A future main verb (diré) takes the present subjunctive: venga.`],
    [`La doctora me pidió que ___ un diario del sueño.`, [`escribiera`, `escriba`, `escribe`], 0, `Pidió is a preterite, so the imperfect subjunctive escribiera follows.`],
    [`Dígale a Lupe que ___ mañana a la clínica.`, [`volvió`, `volviera`, `volvería`, `vuelva`], 3, `A command also takes the present subjunctive: vuelva.`],
    [`Han pedido que nadie ___ ruido en el pasillo.`, [`hiciera`, `haga`, `hace`], 1, `The present perfect (han pedido) takes the present subjunctive: haga.`],
    [`Esperaba que el tratamiento me ___ más rápido.`, [`ayude`, `ayuda`, `ayudara`], 2, `Esperaba is in the imperfect, so the imperfect subjunctive ayudara follows.`],
    [`Me gustaría que usted me ___ los efectos secundarios.`, [`explicara`, `explique`, `explica`], 0, `The conditional gustaría behaves like a past verb and takes the imperfect subjunctive.`]
  ],
  draft: true
  },
  {
  id: 'perfect-subjunctive', level: 'B2', unit: 'Subjunctive in depth', title: `Perfect subjunctive: espero que haya dormido`,
  summary: `Use haya plus the participle for what has happened already, or will have happened by a later moment.`,
  body: `<p>The perfect subjunctive is <b>haya + participle</b>. It does the job of the present perfect (<i>he dormido</i>) in places where the subjunctive is required: after a wish, a doubt, a feeling or a word like <i>cuando</i> that points to the future. See the lesson on the present perfect for the participles, including the irregular ones: <i>hecho, dicho, escrito, visto, puesto, vuelto, abierto</i>.</p>
<table><tr><th></th><th>haber (subjunctive)</th><th>+ participle</th></tr><tr><td>yo</td><td>haya</td><td>dormido</td></tr><tr><td>usted / él / ella</td><td>haya</td><td>dormido</td></tr><tr><td>tú</td><td>hayas</td><td>dormido</td></tr><tr><td>nosotros</td><td>hayamos</td><td>dormido</td></tr><tr><td>ustedes / ellos</td><td>hayan</td><td>dormido</td></tr></table>
<h3>Two jobs</h3>
<ul><li><b>A reaction to something already done:</b> <i>Espero que haya dormido bien</i> (I hope you slept well). <i>No creo que lo haya hecho.</i> <i>Me alegra que haya venido.</i></li><li><b>An action that will be finished before another moment:</b> <i>Cuando haya terminado el tratamiento, hablaremos.</i> <i>En cuanto haya llegado, llámeme.</i></li></ul>
<p>Compare the two tenses. <i>Espero que duerma bien</i> is about tonight. <i>Espero que haya dormido bien</i> is about last night. The first looks ahead and the second looks back.</p>
<h3>In use</h3>
<div class="ex"><b>Espero que haya dormido mejor anoche.</b><span>I hope you slept better last night.</span></div>
<div class="ex"><b>No creo que haya tomado la pastilla de la mañana.</b><span>I do not think he took the morning pill.</span></div>
<div class="ex"><b>Me alegra que haya venido a la cita.</b><span>I am glad you came to the appointment.</span></div>
<div class="ex"><b>Es posible que su hijo no haya recibido el mensaje.</b><span>It is possible that your son did not get the message.</span></div>
<div class="ex"><b>Cuando haya terminado el tratamiento, hablaremos de los siguientes pasos.</b><span>When you have finished the treatment, we will talk about the next steps.</span></div>
<div class="ex"><b>Llámeme en cuanto haya llegado a casa.</b><span>Call me as soon as you have arrived home.</span></div>
<div class="ex"><b>Dudo que mi esposo haya entendido lo que dijo el doctor.</b><span>I doubt that my husband understood what the doctor said.</span></div>
<div class="ex"><b>Siento que no se haya sentido escuchado.</b><span>I am sorry that you did not feel heard.</span></div>
<div class="ex"><b>No hay nadie que lo haya visto desde ayer.</b><span>There is no one who has seen him since yesterday.</span></div>
<div class="ex"><b>Después de que haya hablado con su familia, le explicaré las opciones.</b><span>After you have talked with your family, I will explain the options.</span></div>
<div class="note">Clinical tip: <i>Siento que no se haya sentido escuchado</i> is a kind way to own a poor experience. When you ask about the past, you can stay with the plain indicative: <i>¿Ha dormido bien?</i> The perfect subjunctive is for your own hopes, doubts and feelings about it.</div>
<h3>Common mistakes</h3>
<p><s>Espero que ha dormido bien.</s> → <b>Espero que haya dormido bien.</b> Espero que needs the subjunctive, even with the perfect.</p>
<p><s>Cuando ha terminado, avíseme.</s> → <b>Cuando haya terminado, avíseme.</b> After cuando, an action that will be finished later takes haya plus the participle.</p>
<p><s>Dudo que haya escribido la carta.</s> → <b>Dudo que haya escrito la carta.</b> Escribir has an irregular participle: escrito.</p>`,
  quiz: [
    [`Espero que usted ___ dormido mejor anoche.`, [`ha`, `haya`, `hay`], 1, `Espero que takes the subjunctive: haya dormido.`],
    [`No creo que mi hijo ___ tomado la pastilla.`, [`haya`, `ha`, `había`], 0, `No creo que takes the subjunctive, so haya.`],
    [`Cuando ___ terminado el tratamiento, hablaremos de los siguientes pasos.`, [`ha`, `hay`, `haya`], 2, `A future finished action after cuando needs haya plus the participle.`],
    [`Dudo que ellos ___ recibido el mensaje.`, [`han`, `hayan`, `haya`, `habían`], 1, `Ellos takes hayan: dudo que hayan recibido.`],
    [`Dudo que él haya ___ la carta.`, [`escribido`, `escritado`, `escrito`], 2, `The participle of escribir is escrito.`],
    [`Es posible que ella no ___ entendido las instrucciones.`, [`haya`, `ha`, `había`], 0, `Es posible que takes the subjunctive: haya entendido.`],
    [`Llámeme en cuanto ___ llegado a casa.`, [`ha`, `haya`, `había`], 1, `En cuanto for a future event takes the subjunctive: haya llegado.`]
  ],
  draft: true
  },
  {
  id: 'conditional-conjunctions', level: 'B2', unit: 'Subjunctive in depth', title: `Always subjunctive: a menos que, con tal de que, en caso de que`,
  summary: `A group of conjunctions about conditions and precautions always takes the subjunctive.`,
  body: `<p>Some linking words set a condition, a limit or a precaution. The event they introduce is not stated as a fact, so <b>they always take the subjunctive</b>, with no choice, unlike <i>cuando</i> or <i>aunque</i>. This is the language of discharge plans, safety plans and ward rules.</p>
<table><tr><th>Conjunction</th><th>Meaning</th></tr><tr><td>a menos que, salvo que</td><td>unless</td></tr><tr><td>con tal de que, siempre y cuando</td><td>as long as, provided that</td></tr><tr><td>en caso de que</td><td>in case, if it happens that</td></tr><tr><td>sin que</td><td>without (when the two verbs have different subjects)</td></tr></table>
<p>The tense follows the last lesson. A present or future main verb takes the present subjunctive: <i>Iré a menos que llueva.</i> A past main verb takes the imperfect: <i>Salió sin que nadie lo notara.</i> If both verbs have the same subject, <i>sin</i> takes a plain infinitive: <i>Salió sin avisar.</i> The same goes for <i>para que</i> and <i>antes de que</i>, which you met in the lesson on time and purpose.</p>
<h3>In use</h3>
<div class="ex"><b>Puede irse a casa a menos que se sienta peor.</b><span>You can go home unless you feel worse.</span></div>
<div class="ex"><b>Le daremos el alta con tal de que tenga a alguien en casa.</b><span>We will discharge you as long as you have someone at home.</span></div>
<div class="ex"><b>Lleve su lista de medicinas en caso de que se la pidan.</b><span>Bring your list of medicines in case they ask for it.</span></div>
<div class="ex"><b>Puede salir al patio siempre y cuando un enfermero lo acompañe.</b><span>You can go out to the yard as long as a nurse goes with you.</span></div>
<div class="ex"><b>No cambiaremos la medicina salvo que aparezcan efectos secundarios.</b><span>We will not change the medicine unless side effects appear.</span></div>
<div class="ex"><b>No le diremos nada a su familia sin que usted lo autorice.</b><span>We will not tell your family anything without your permission.</span></div>
<div class="ex"><b>Voy a ir a la cita, a menos que llueva mucho.</b><span>I am going to the appointment, unless it rains a lot.</span></div>
<div class="ex"><b>Te presto el paraguas con tal de que me lo devuelvas mañana.</b><span>I will lend you the umbrella as long as you give it back tomorrow.</span></div>
<div class="ex"><b>Lleve un abrigo en caso de que haga frío.</b><span>Take a coat in case it is cold.</span></div>
<div class="ex"><b>Salió de la sala sin que la enfermera lo notara.</b><span>He left the unit without the nurse noticing.</span></div>
<div class="ex"><b>Se fue sin despedirse.</b><span>He left without saying goodbye.</span></div>
<div class="note">Clinical tip: <i>sin que usted lo autorice</i> is a plain, respectful way to explain confidentiality. For a safety plan, <i>en caso de que se sienta en peligro, llame al 911</i> is clear and short. Say the condition first, then the action.</div>
<h3>Common mistakes</h3>
<p><s>Voy a ir a menos que llueve.</s> → <b>Voy a ir a menos que llueva.</b> A menos que always takes the subjunctive.</p>
<p><s>Llévelo en caso de que lo necesita.</s> → <b>Llévelo en caso de que lo necesite.</b> En caso de que always takes the subjunctive.</p>
<p><s>Entró sin que nadie lo vio.</s> → <b>Entró sin que nadie lo viera.</b> Sin que needs the subjunctive, and after a past verb it is the imperfect.</p>`,
  quiz: [
    [`Tome el medicamento a menos que ___ náuseas.`, [`tenga`, `tiene`, `tendrá`], 0, `A menos que always takes the subjunctive: tenga.`],
    [`Lleve agua en caso de que ___ sed.`, [`tiene`, `tenga`, `tendrá`], 1, `En caso de que takes the subjunctive: tenga.`],
    [`Le ayudamos con tal de que usted ___ de acuerdo.`, [`está`, `estará`, `esté`], 2, `Con tal de que takes the subjunctive: esté.`],
    [`Mi hija salió sin ___ la puerta.`, [`cerrar`, `que cierra`, `que cerró`], 0, `The subject is the same, so sin takes the infinitive: sin cerrar.`],
    [`Siempre y cuando usted ___ el plan, puede ir a casa.`, [`sigue`, `siga`, `seguirá`], 1, `Siempre y cuando takes the subjunctive: siga.`],
    [`Which sentence is correct?`, [`No iré sin que me llaman.`, `No iré sin que me llamarán.`, `No iré sin que me llamen.`], 2, `Sin que takes the present subjunctive after a future main verb: llamen.`],
    [`Vamos al parque siempre y cuando no ___.`, [`llueva`, `llueve`, `lloverá`], 0, `Siempre y cuando takes the subjunctive: llueva.`]
  ],
  draft: true
  },
  {
  id: 'review-b2-subjunctive', level: 'B2', unit: 'Subjunctive in depth', title: `Review: subjunctive in depth`,
  summary: `Check the sequence of tenses, the perfect subjunctive and the conjunctions that always take the subjunctive.`,
  body: `<p>This review puts three ideas side by side: which tense of the subjunctive to pick, when to use <i>haya</i> plus the participle, and which conjunctions allow no choice. Read the table, then the confusions, then the examples.</p>
<table><tr><th>Point</th><th>Rule</th><th>Example</th></tr><tr><td>Sequence of tenses</td><td>Present, future, command or present perfect main verb: present subjunctive. Past or conditional main verb: imperfect subjunctive.</td><td>Quiero que venga. Quería que viniera.</td></tr><tr><td>Perfect subjunctive</td><td>haya + participle for something already done, or finished before a later moment.</td><td>Espero que haya dormido. Cuando haya terminado, llámeme.</td></tr><tr><td>Conjunctions</td><td>a menos que, salvo que, con tal de que, siempre y cuando, en caso de que, sin que: always subjunctive.</td><td>Puede ir a menos que se sienta peor.</td></tr></table>
<h3>Commonest confusions</h3>
<ul><li><b>Event time against main verb:</b> <i>Me pidió que volviera mañana.</i> The verb <i>pidió</i> is past, so the second verb is imperfect, even though the event is tomorrow.</li><li><b>Perfect indicative against perfect subjunctive:</b> <i>He tomado la pastilla</i> states a fact. <i>Espero que haya tomado la pastilla</i> is a hope.</li><li><b>Sin que against sin + infinitive:</b> <i>Salió sin que lo vieran</i> (two subjects) and <i>Salió sin avisar</i> (one subject).</li><li><b>Cuando with a future event:</b> <i>Cuando haya terminado</i> or <i>cuando termine</i>, never the future tense.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Quiero que usted me diga todo lo que siente.</b><span>I want you to tell me everything you feel.</span></div>
<div class="ex"><b>Mi esposa quería que habláramos con la doctora.</b><span>My wife wanted us to talk with the doctor.</span></div>
<div class="ex"><b>Le diré a Karla que le avise a su hermana.</b><span>I will tell Karla to let her sister know.</span></div>
<div class="ex"><b>No creo que el paciente haya dormido anoche.</b><span>I do not think the patient slept last night.</span></div>
<div class="ex"><b>Cuando haya terminado la entrevista, le traeré agua.</b><span>When the interview is over, I will bring you water.</span></div>
<div class="ex"><b>Puede usar el teléfono siempre y cuando lo haga en el pasillo.</b><span>You can use the phone as long as you do it in the hallway.</span></div>
<div class="ex"><b>Le daremos una receta nueva salvo que usted prefiera esperar.</b><span>We will give you a new prescription unless you prefer to wait.</span></div>
<div class="ex"><b>Camila salió de clase sin que su maestra se diera cuenta.</b><span>Camila left class without her teacher noticing.</span></div>
<div class="ex"><b>Me alegra que haya podido venir hoy.</b><span>I am glad you were able to come today.</span></div>
<div class="ex"><b>Llame al 988 en caso de que se sienta en peligro.</b><span>Call 988 in case you feel in danger.</span></div>
<div class="note">Clinical tip: when you are unsure which tense to use, name the main verb first. If it is past, pick the imperfect. If it is present or future, pick the present. Then ask whether the action is already finished, and use haya if it is.</div>`,
  quiz: [
    [`Mi mamá quería que yo ___ más.`, [`como`, `comiera`, `coma`], 1, `Quería is past, so the imperfect subjunctive comiera follows.`],
    [`Dígale que ___ a la cita.`, [`venga`, `viniera`, `viene`], 0, `A command takes the present subjunctive: venga.`],
    [`Espero que usted ya ___ comido.`, [`ha`, `hay`, `haya`], 2, `Espero que takes the subjunctive, and the perfect shows it is done: haya comido.`],
    [`Después de que ___ hablado con su familia, le explicaré las opciones.`, [`ha`, `haya`, `había`], 1, `A future finished action after después de que takes haya plus the participle.`],
    [`Tome la pastilla a menos que ___ mareado.`, [`esté`, `está`, `estará`], 0, `A menos que always takes the subjunctive: esté.`],
    [`Le pidieron que ___ a las nueve.`, [`llegara`, `llegue`, `llega`], 0, `Pidieron is a preterite, so the imperfect subjunctive llegara follows.`],
    [`Traiga a alguien en caso de que ___ ayuda.`, [`necesita`, `necesite`, `necesitará`], 1, `En caso de que always takes the subjunctive: necesite.`],
    [`Which sentence is correct?`, [`Salió sin que yo lo sé.`, `Salió sin que yo lo supe.`, `Salió sin que yo lo supiera.`], 2, `Sin que takes the subjunctive, and after a past verb it is the imperfect: supiera.`],
    [`Le diré a la enfermera que ___ la presión.`, [`toma`, `tome`, `tomara`], 1, `A future main verb takes the present subjunctive: tome.`],
    [`No creo que lo ___ visto todavía.`, [`han`, `habrán`, `hayan`], 2, `No creo que takes the subjunctive, and the perfect form is hayan visto.`],
    [`Se lo diremos siempre y cuando usted ___.`, [`quiera`, `quiere`, `quería`], 0, `Siempre y cuando takes the present subjunctive after a future main verb: quiera.`],
    [`Era importante que los pacientes ___ sus medicinas.`, [`tomaran`, `tomen`, `toman`], 0, `Era is past, so the imperfect subjunctive tomaran follows.`]
  ],
  draft: true,
  review: true
  },
  {
  id: 'progressive-periphrases', level: 'B2', unit: 'Nuance and certainty', title: `Progressive phrases: lleva tres semanas tomándola, anda triste`,
  summary: `Llevar, andar, ir and venir plus a gerund add duration, state, gradual change and a link to the present.`,
  body: `<p>You know <i>estar + gerund</i> (see the lessons on the present progressive) and the short verb phrases like <i>seguir</i> and <i>dejar de</i> (see the lesson on verb phrases). Four more verbs combine with a gerund and say more than "is doing". Each one colors the picture a little differently.</p>
<table><tr><th>Phrase</th><th>Idea</th><th>Example</th></tr><tr><td>llevar + time + gerund</td><td>how long something has been going on</td><td>Lleva tres semanas tomándola.</td></tr><tr><td>andar + gerund</td><td>going around in a state or doing something repeatedly (often negative)</td><td>Anda diciendo que nadie lo quiere.</td></tr><tr><td>ir + gerund</td><td>gradual change, step by step</td><td>Va mejorando poco a poco.</td></tr><tr><td>venir + gerund</td><td>something that began earlier and reaches now</td><td>Viene sintiéndose así desde marzo.</td></tr></table>
<ul><li><b>Llevar</b> also works with <i>sin</i> and an infinitive: <i>Llevo dos noches sin dormir.</i></li><li><b>Andar</b> also takes an adjective of mood: <i>anda muy triste, anda nervioso</i>. The adjective agrees with the person.</li><li><b>Pronouns</b> go before the first verb or attach to the gerund, and an attached pronoun needs a written accent: <i>la lleva tomando</i> or <i>lleva tomándola</i>; <i>se viene sintiendo</i> or <i>viene sintiéndose</i>.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Lleva tres semanas tomándola sin faltar ningún día.</b><span>She has been taking it for three weeks without missing a day.</span></div>
<div class="ex"><b>Llevo dos noches durmiendo muy mal.</b><span>I have been sleeping very badly for two nights.</span></div>
<div class="ex"><b>¿Cuánto tiempo lleva sintiéndose así?</b><span>How long have you been feeling this way?</span></div>
<div class="ex"><b>Mi mamá anda muy triste desde que murió mi tío.</b><span>My mother has been very sad since my uncle died.</span></div>
<div class="ex"><b>Mi hijo anda diciendo que nadie lo quiere en la escuela.</b><span>My son keeps saying that nobody likes him at school.</span></div>
<div class="ex"><b>Mi esposo anda nervioso por el trabajo.</b><span>My husband has been nervous because of work.</span></div>
<div class="ex"><b>Poco a poco voy sintiéndome mejor.</b><span>Little by little I am starting to feel better.</span></div>
<div class="ex"><b>El dolor va disminuyendo con el tratamiento.</b><span>The pain is easing with the treatment.</span></div>
<div class="ex"><b>Vengo sintiéndome cansada desde el invierno.</b><span>I have been feeling tired since the winter.</span></div>
<div class="ex"><b>Esto viene pasando desde que perdió el trabajo.</b><span>This has been happening since he lost his job.</span></div>
<div class="ex"><b>Vaya aumentando el tiempo de caminata cada semana.</b><span>Increase your walking time a little each week.</span></div>
<div class="note">Clinical tip: <i>¿Cuánto tiempo lleva sintiéndose así?</i> asks for duration in one natural question. <i>Anda muy triste</i> from a family member often points to a change in mood that has lasted a while, so follow up with <i>¿Desde cuándo?</i></div>
<h3>Common mistakes</h3>
<p><s>Llevo tres semanas tomo la pastilla.</s> → <b>Llevo tres semanas tomando la pastilla.</b> Llevar with a time expression needs a gerund.</p>
<p><s>Poco a poco va sentirse mejor.</s> → <b>Poco a poco va sintiéndose mejor.</b> Ir for gradual change takes a gerund, not an infinitive.</p>
<p><s>Lleva tres semanas tomandola.</s> → <b>Lleva tres semanas tomándola.</b> A gerund with an attached pronoun needs a written accent.</p>`,
  quiz: [
    [`Lleva tres semanas ___ la pastilla.`, [`tomar`, `tomando`, `tomado`], 1, `Llevar plus a time expression takes a gerund: tomando.`],
    [`¿Cuánto tiempo ___ sintiéndose así?`, [`tiene`, `hace`, `lleva`], 2, `Llevar plus a gerund asks how long: lleva sintiéndose.`],
    [`Which sentence says the pain is gradually getting better?`, [`Va mejorando poco a poco.`, `Va mejorar poco a poco.`, `Va mejorado poco a poco.`], 0, `Ir plus a gerund shows gradual change.`],
    [`Mi esposo ___ muy nervioso por el trabajo.`, [`anda`, `lleva`, `hace`], 0, `Andar plus a mood adjective says someone has been in that state.`],
    [`¿Cuánto tiempo lleva ___?`, [`sintiendose así`, `sintiéndose así`, `se sintiendo así`], 1, `The pronoun attaches to the gerund and the gerund takes an accent: sintiéndose.`],
    [`Vaya ___ el tiempo de caminata cada semana.`, [`aumentando`, `aumentar`, `aumentado`], 0, `Ir plus a gerund: vaya aumentando.`],
    [`Llevo dos noches ___ muy mal.`, [`dormir`, `durmiendo`, `dormido`], 1, `The gerund of dormir is durmiendo.`]
  ],
  draft: true
  },
  {
  id: 'expressing-certainty', level: 'B2', unit: 'Nuance and certainty', title: `Certainty and doubt: es evidente que, no cabe duda de que, puede que`,
  summary: `Expressions of certainty take the indicative, expressions of doubt take the subjunctive, and hedges let you sound careful.`,
  body: `<p>In clinical talk you need to say how sure you are. The mood of the verb shows it. When you present something as true, use the indicative. When you deny it, doubt it or call it only possible, use the subjunctive. You met the basic idea in the lesson on emotion and doubt. Here are the expressions that carry the nuance.</p>
<table><tr><th>Certainty: indicative</th><th>Doubt or possibility: subjunctive</th></tr><tr><td>es cierto que, es verdad que</td><td>no es cierto que, no es verdad que</td></tr><tr><td>está claro que, es evidente que, es obvio que</td><td>no está claro que, no es evidente que</td></tr><tr><td>no cabe duda de que, no hay duda de que</td><td>dudo que, no estoy seguro de que</td></tr><tr><td>estoy seguro de que, parece que, todo indica que</td><td>puede que, es posible que, es probable que</td></tr></table>
<p>Negating a certainty switches the mood: <i>Es cierto que duerme mal</i> (indicative) but <i>No es cierto que duerma mal</i> (subjunctive). The expressions <i>no cabe duda de que</i> and <i>no hay duda de que</i> already say "there is no doubt", so they take the indicative.</p>
<h3>Hedging</h3>
<p>Clinicians often soften a statement before sharing an impression. <i>Parece que</i> and <i>todo indica que</i> take the indicative and sound fairly sure. <i>Es probable que</i>, <i>puede que</i> and <i>es posible que</i> take the subjunctive and leave more room. Choose the one that matches what you really know.</p>
<h3>In use</h3>
<div class="ex"><b>Es evidente que usted ha trabajado mucho para sentirse mejor.</b><span>It is clear that you have worked hard to feel better.</span></div>
<div class="ex"><b>Está claro que el tratamiento le está ayudando.</b><span>It is clear that the treatment is helping you.</span></div>
<div class="ex"><b>No cabe duda de que su familia lo quiere ayudar.</b><span>There is no doubt that your family wants to help you.</span></div>
<div class="ex"><b>Es cierto que ha dormido mejor esta semana.</b><span>It is true that you have slept better this week.</span></div>
<div class="ex"><b>No es cierto que usted tenga la culpa.</b><span>It is not true that it is your fault.</span></div>
<div class="ex"><b>Dudo que la medicina haga efecto en tan pocos días.</b><span>I doubt the medicine will work in so few days.</span></div>
<div class="ex"><b>Puede que necesitemos cambiar la dosis.</b><span>We may need to change the dose.</span></div>
<div class="ex"><b>Es probable que se sienta un poco mareado al principio.</b><span>You will probably feel a little dizzy at first.</span></div>
<div class="ex"><b>Parece que el dolor es peor por la noche.</b><span>It seems that the pain is worse at night.</span></div>
<div class="ex"><b>No estoy seguro de que mi hermano venga a la reunión.</b><span>I am not sure my brother will come to the meeting.</span></div>
<div class="note">Clinical tip: <i>No es cierto que usted tenga la culpa</i> answers guilt directly and kindly. When you give an impression, use a hedge such as <i>es probable que</i> or <i>parece que</i>, then say what you will do to confirm it: <i>Vamos a hacer unos análisis.</i></div>
<h3>Common mistakes</h3>
<p><s>Es evidente que usted esté cansado.</s> → <b>Es evidente que usted está cansado.</b> Es evidente que states a certainty, so it takes the indicative.</p>
<p><s>Dudo que mi esposo me escucha.</s> → <b>Dudo que mi esposo me escuche.</b> Doubt takes the subjunctive.</p>
<p><s>Puede que viene mañana.</s> → <b>Puede que venga mañana.</b> Puede que always takes the subjunctive.</p>`,
  quiz: [
    [`Es evidente que usted ___ cansado.`, [`esté`, `está`, `estuviera`], 1, `Es evidente que states a certainty: the indicative está.`],
    [`Dudo que la medicina ___ efecto tan pronto.`, [`hace`, `hizo`, `haga`], 2, `Dudo que takes the subjunctive: haga.`],
    [`No cabe duda de que su familia lo ___.`, [`quiere`, `quiera`, `quisiera`], 0, `No cabe duda de que says there is no doubt, so the indicative quiere follows.`],
    [`Puede que ___ cambiar la dosis.`, [`necesitamos`, `necesitemos`, `necesitaremos`], 1, `Puede que takes the subjunctive: necesitemos.`],
    [`No es cierto que su hijo ___ la culpa.`, [`tenga`, `tiene`, `tendrá`], 0, `A denied certainty takes the subjunctive: tenga.`],
    [`Parece que el medicamento le ___ ayudando.`, [`está`, `esté`, `estuviera`], 0, `Parece que takes the indicative: está.`],
    [`Which sentence is the most hedged (the least sure)?`, [`Es obvio que viene mañana.`, `Estoy seguro de que viene mañana.`, `Es posible que venga mañana.`], 2, `Es posible que with the subjunctive leaves room for doubt.`]
  ],
  draft: true
  },
  {
  id: 'review-b2-nuance', level: 'B2', unit: 'Nuance and certainty', title: `Review: nuance and certainty`,
  summary: `Check the progressive phrases and the expressions of certainty and doubt with their moods.`,
  body: `<p>This review joins two sets of tools for sounding precise: verb phrases that show how long, how gradually and in what state, and expressions that show how sure you are. Read the table, the confusions and the examples.</p>
<table><tr><th>Tool</th><th>What it says</th><th>Example</th></tr><tr><td>llevar + time + gerund</td><td>duration up to now</td><td>Lleva un mes tomándola.</td></tr><tr><td>andar + gerund or adjective</td><td>a state or a repeated action</td><td>Anda muy cansada.</td></tr><tr><td>ir + gerund</td><td>gradual change</td><td>Va mejorando.</td></tr><tr><td>venir + gerund</td><td>from the past up to now</td><td>Viene durmiendo mal.</td></tr><tr><td>es evidente que, no cabe duda de que, parece que</td><td>certainty: indicative</td><td>Es evidente que está mejor.</td></tr><tr><td>dudo que, puede que, no es cierto que, es probable que</td><td>doubt or possibility: subjunctive</td><td>Puede que necesite más tiempo.</td></tr></table>
<h3>Commonest confusions</h3>
<ul><li><b>Llevar or hacer:</b> <i>Lleva tres semanas tomándola</i> or <i>Hace tres semanas que la toma</i>. Both are correct, but <i>llevar</i> needs the gerund.</li><li><b>Ir a or ir + gerund:</b> <i>Va a mejorar</i> is about the future. <i>Va mejorando</i> is about what is happening now, step by step.</li><li><b>Mood after certainty:</b> <i>Es evidente que está mejor</i>, but <i>No es evidente que esté mejor</i>.</li><li><b>No cabe duda de que:</b> indicative, because it says there is no doubt.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Lleva un mes tomando el medicamento nuevo.</b><span>She has been taking the new medicine for a month.</span></div>
<div class="ex"><b>Mi esposa anda muy estresada por el trabajo.</b><span>My wife has been very stressed because of work.</span></div>
<div class="ex"><b>Poco a poco se va recuperando el apetito.</b><span>Little by little the appetite is coming back.</span></div>
<div class="ex"><b>Vengo durmiendo mal desde el verano.</b><span>I have been sleeping badly since the summer.</span></div>
<div class="ex"><b>Es evidente que usted está cansada.</b><span>It is clear that you are tired.</span></div>
<div class="ex"><b>Dudo que el medicamento sea la causa.</b><span>I doubt that the medicine is the cause.</span></div>
<div class="ex"><b>No cabe duda de que su hija lo quiere mucho.</b><span>There is no doubt that his daughter loves him very much.</span></div>
<div class="ex"><b>Puede que mi hermano llegue tarde.</b><span>My brother may arrive late.</span></div>
<div class="ex"><b>Mi hijo anda diciendo que no quiere ir a clase.</b><span>My son keeps saying that he does not want to go to class.</span></div>
<div class="note">Clinical tip: use duration and certainty together when you summarize: <i>Lleva tres semanas durmiendo mal, y es probable que el estrés influya.</i> The first part states a fact, the second part is a careful impression.</div>`,
  quiz: [
    [`Lleva un mes ___ terapia con la doctora Navarro.`, [`haciendo`, `hacer`, `hecho`], 0, `Llevar plus a time expression takes a gerund: haciendo.`],
    [`Mi esposa anda muy ___ por el trabajo.`, [`estresando`, `estresada`, `estresar`], 1, `Andar plus a mood adjective: the adjective agrees, so estresada.`],
    [`Poco a poco el apetito ___ volviendo.`, [`va`, `lleva`, `hace`], 0, `Ir plus a gerund shows gradual change.`],
    [`Es evidente que usted ___ cansada.`, [`esté`, `estuviera`, `está`], 2, `Es evidente que states a certainty, so the indicative está.`],
    [`Dudo que el medicamento ___ la causa.`, [`es`, `sea`, `fue`], 1, `Dudo que takes the subjunctive: sea.`],
    [`No cabe duda de que su hija lo ___ mucho.`, [`quiera`, `quisiera`, `quiere`], 2, `No cabe duda de que takes the indicative: quiere.`],
    [`Puede que mi hermano ___ tarde.`, [`llega`, `llegue`, `llegará`], 1, `Puede que always takes the subjunctive: llegue.`],
    [`Vengo ___ mal desde marzo.`, [`sintiéndome`, `sintiendo me`, `sentirme`], 0, `Venir plus a gerund, with the pronoun attached and an accent: sintiéndome.`],
    [`Which sentence is the most hedged?`, [`Es evidente que está mejor.`, `No cabe duda de que está mejor.`, `Es posible que esté mejor.`], 2, `Es posible que with the subjunctive leaves room for doubt.`],
    [`Mi hijo anda ___ que nadie lo quiere.`, [`diciendo`, `decir`, `dicho`], 0, `Andar plus a gerund: anda diciendo.`],
    [`No está claro que la dosis ___ suficiente.`, [`es`, `será`, `sea`], 2, `A negated certainty takes the subjunctive: sea.`],
    [`Which sentence means "She has been taking it for a week"?`, [`Lleva una semana tomándola.`, `Va una semana tomándola.`, `Anda una semana tomándola.`], 0, `Llevar plus a time expression and a gerund gives duration.`]
  ],
  draft: true,
  review: true
  }
]);
