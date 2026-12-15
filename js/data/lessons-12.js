/* Lessons, part 12: B1 units "Opinions, advice and requests" and "Clinical conversations" (release 0.13.0, 8 lessons).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'B1', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p>.
   Quiz items: 7 per lesson, 12 for each review. Exactly one right answer each. No "after" field: lessons-zz-order.js orders the lessons.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'opinions-agreement', level: 'B1', unit: 'Opinions, advice and requests', title: `Giving opinions and agreeing`,
  summary: `Creo que, no creo que, me parece que, estoy de acuerdo, tiene razón and depende: how to say what you think and where you stand.`,
  body: `<p>In a clinical talk you often ask what the patient thinks and then say what you think. The verb <i>creer</i> follows the same rule as other doubt verbs (see the lesson on emotion and doubt): <b>creo que</b> states a belief and takes the indicative, but <b>no creo que</b> expresses doubt and takes the subjunctive.</p>
<table><tr><th>You want to say</th><th>Pattern</th></tr><tr><td>I think that...</td><td>creo que + indicative</td></tr><tr><td>I do not think that...</td><td>no creo que + subjunctive</td></tr><tr><td>It seems to me that...</td><td>me parece que + indicative</td></tr><tr><td>It does not seem to me that...</td><td>no me parece que + subjunctive</td></tr><tr><td>In my opinion</td><td>en mi opinión, a mi parecer</td></tr></table>
<h3>Agreeing and disagreeing</h3>
<ul><li><b>Estoy de acuerdo con usted</b> and <b>no estoy de acuerdo con...</b>: always <i>de acuerdo con</i>.</li><li><b>Tiene razón</b>: you are right. <b>No tiene razón</b>: you are not right.</li><li><b>Depende</b>: it depends. Add <i>de</i> for the thing it depends on: <i>depende de cuánto dormí</i>.</li><li><b>¿Qué le parece...?</b> asks for an opinion without pressure.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Creo que usted necesita descansar más.</b><span>I think you need to rest more.</span></div>
<div class="ex"><b>No creo que sea una buena idea dejar la medicina.</b><span>I do not think it is a good idea to stop the medicine.</span></div>
<div class="ex"><b>Me parece que hoy está mejor.</b><span>It seems to me that you are better today.</span></div>
<div class="ex"><b>¿Qué le parece el plan de tratamiento?</b><span>What do you think of the treatment plan?</span></div>
<div class="ex"><b>Estoy de acuerdo con usted.</b><span>I agree with you.</span></div>
<div class="ex"><b>No estoy de acuerdo con ese diagnóstico.</b><span>I do not agree with that diagnosis.</span></div>
<div class="ex"><b>Tiene razón, dormir bien es muy importante.</b><span>You are right, sleeping well is very important.</span></div>
<div class="ex"><b>Depende de cuánto durmió anoche.</b><span>It depends on how much you slept last night.</span></div>
<div class="ex"><b>No creo que mi esposo quiera venir.</b><span>I do not think my husband will want to come.</span></div>
<div class="ex"><b>A mi parecer, caminar por la tarde me ayuda.</b><span>In my opinion, walking in the afternoon helps me.</span></div>
<div class="note">Clinical tip: when you disagree with a patient, soften it. <i>Entiendo, pero no estoy seguro de que sea lo mejor</i> sounds kinder than <i>No tiene razón</i>. Ask <i>¿Qué le parece?</i> before you give your own view, so the patient talks first.</div>
<h3>Common mistakes</h3>
<p><s>No creo que tiene fiebre.</s> → <b>No creo que tenga fiebre.</b> A negated <i>creer</i> shows doubt, so it needs the subjunctive.</p>
<p><s>Creo que sea mejor esperar.</s> → <b>Creo que es mejor esperar.</b> An affirmative <i>creo que</i> states a belief, so it takes the indicative.</p>
<p><s>Estoy de acuerdo a usted.</s> → <b>Estoy de acuerdo con usted.</b> The phrase is always <i>de acuerdo con</i>.</p>`,
  quiz: [
    [`No creo que usted ___ razón.`, [`tiene`, `tenga`, `tendrá`], 1, `Negated creer expresses doubt and takes the subjunctive: tenga.`],
    [`Creo que el medicamento le ___ ayudando.`, [`está`, `esté`, `estando`], 0, `Creo que states a belief, so the indicative está is used.`],
    [`How do you say "I agree with you" to a patient?`, [`Estoy de acuerdo a usted.`, `Estoy acuerdo usted.`, `Estoy de acuerdo con usted.`], 2, `The phrase is de acuerdo con.`],
    [`A patient asks "¿Va a venir el martes?" and her sister answers "Depende de mi trabajo." What does "depende" mean?`, [`It is not possible`, `It depends`, `It is certain`], 1, `Depende means it depends. The thing it depends on follows de.`],
    [`How do you ask "What do you think of the plan?"`, [`¿Qué le parece el plan?`, `¿Qué le piensa el plan?`, `¿Qué le cree el plan?`], 0, `¿Qué le parece...? asks for an opinion. Piensa and cree do not work with le in this way.`],
    [`"Tiene razón" means`, [`You are in a hurry`, `You are wrong`, `You are right`], 2, `Tener razón means to be right.`],
    [`No me parece que ___ necesario.`, [`sea`, `es`, `será`], 0, `Negated me parece que expresses doubt and takes the subjunctive: sea.`]
  ],
  draft: true
  },
  {
  id: 'advice-recommendations', level: 'B1', unit: 'Opinions, advice and requests', title: `Advice and recommendations`,
  summary: `Le recomiendo que, le aconsejo que, le sugiero que, yo que usted and sería bueno: giving advice that patients can accept.`,
  body: `<p>The A2 lesson on obligation and advice gave you <i>debería</i> and <i>tiene que</i>. At B1 you give advice with verbs of recommendation. They sit in the group of verbs of influence, so the second verb is in the <b>subjunctive</b> when the subject changes (see the lesson on wishes).</p>
<table><tr><th>Pattern</th><th>Use</th></tr><tr><td>le recomiendo que + subjunctive</td><td>I recommend that you...</td></tr><tr><td>le aconsejo que + subjunctive</td><td>I advise you to...</td></tr><tr><td>le sugiero que + subjunctive</td><td>I suggest that you... (the gentlest)</td></tr><tr><td>yo que usted + conditional</td><td>If I were you, I would...</td></tr><tr><td>sería bueno / sería mejor + infinitive</td><td>It would be good / better to...</td></tr></table>
<p>For general advice with no <i>que</i>, the infinitive also works: <i>le recomiendo descansar</i>. With tú (children, friends, family) use <i>te</i>: <i>te sugiero que duermas más</i>.</p>
<h3>In use</h3>
<div class="ex"><b>Le recomiendo que tome la pastilla por la noche.</b><span>I recommend that you take the pill at night.</span></div>
<div class="ex"><b>Le aconsejo que hable con su familia.</b><span>I advise you to talk to your family.</span></div>
<div class="ex"><b>Le sugiero que escriba cómo duerme cada día.</b><span>I suggest that you write down how you sleep each day.</span></div>
<div class="ex"><b>Yo que usted, pediría una cita pronto.</b><span>If I were you, I would ask for an appointment soon.</span></div>
<div class="ex"><b>Yo que usted, no dejaría la medicina de golpe.</b><span>If I were you, I would not stop the medicine suddenly.</span></div>
<div class="ex"><b>Sería bueno caminar un poco todos los días.</b><span>It would be good to walk a little every day.</span></div>
<div class="ex"><b>¿Qué me recomienda que haga?</b><span>What do you recommend that I do?</span></div>
<div class="ex"><b>Te sugiero que llames a tu mamá.</b><span>I suggest that you call your mom.</span></div>
<div class="ex"><b>Mi doctora me aconseja que coma menos sal.</b><span>My doctor advises me to eat less salt.</span></div>
<div class="ex"><b>Yo que tú, hablaría con mi jefe.</b><span>If I were you, I would talk to my boss.</span></div>
<div class="note">Clinical tip: <i>Le sugiero que...</i> and <i>Yo que usted...</i> leave the decision with the patient, which helps when a patient resists orders. Save <i>Es importante que...</i> (see the lesson on impersonal expressions) for things that matter most, such as taking medicine as prescribed.</div>
<h3>Common mistakes</h3>
<p><s>Le recomiendo que toma agua.</s> → <b>Le recomiendo que tome agua.</b> After a verb of recommendation, <i>que</i> is followed by the subjunctive.</p>
<p><s>Yo que usted voy al médico.</s> → <b>Yo que usted iría al médico.</b> The phrase <i>yo que usted</i> goes with the conditional.</p>
<p><s>Sería bueno que caminar.</s> → <b>Sería bueno caminar.</b> After <i>que</i> you need a conjugated verb; for general advice drop <i>que</i> and use the infinitive.</p>`,
  quiz: [
    [`Le sugiero que ___ más agua.`, [`toma`, `tome`, `tomar`], 1, `A suggestion takes que plus the subjunctive: tome.`],
    [`Yo que usted ___ una segunda opinión.`, [`pediría`, `pido`, `pida`], 0, `Yo que usted is followed by the conditional: pediría.`],
    [`Sería bueno ___ temprano.`, [`se acuesta`, `que acostarse`, `acostarse`], 2, `For general advice, sería bueno takes the infinitive with no que.`],
    [`Which sentence is a recommendation to a friend (tú)?`, [`Te recomiendo que descanses.`, `Le recomiendo que descanse.`, `Les recomiendo que descansen.`], 0, `Te and descanses are the tú forms. Le is usted and les is ustedes.`],
    [`Le aconsejo que no ___ solo.`, [`se queda`, `quedarse`, `se quede`], 2, `After aconsejar que the verb is in the subjunctive: se quede.`],
    [`"Yo que usted" means`, [`I am you`, `If I were you`, `Like me and you`], 1, `Yo que usted is a set phrase for if I were you.`],
    [`Le recomiendo que ___ a su hermana.`, [`llame`, `llama`, `llamará`], 0, `Recomendar que takes the subjunctive: llame.`]
  ],
  draft: true
  },
  {
  id: 'polite-requests', level: 'B1', unit: 'Opinions, advice and requests', title: `Polite requests`,
  summary: `¿Podría...?, ¿me haría el favor de...?, quisiera, ¿le importaría...? and ¿sería tan amable de...?: asking with respect.`,
  body: `<p>Commands work for simple instructions (see the lesson on commands), but a request sounds warmer when it is a question in the conditional. The conditional makes the request softer and less direct (see the lesson on the future and conditional, and the one on softeners).</p>
<table><tr><th>Form</th><th>What follows</th></tr><tr><td>¿Podría...?</td><td>infinitive: ¿Podría esperar?</td></tr><tr><td>¿Me haría el favor de...?</td><td>de + infinitive</td></tr><tr><td>¿Le importaría...?</td><td>infinitive: ¿Le importaría sentarse?</td></tr><tr><td>¿Sería tan amable de...?</td><td>de + infinitive</td></tr><tr><td>Quisiera...</td><td>infinitive or noun: quisiera una cita</td></tr></table>
<p><b>¿Le importa...?</b> works too, and with a new subject it takes the subjunctive: <i>¿Le importa que su hija entre con usted?</i> To answer a question with <i>importar</i>, <i>no</i> means it is fine: <i>¿Le importa esperar? — No, claro que no.</i></p>
<h3>In use</h3>
<div class="ex"><b>¿Podría decirme su fecha de nacimiento?</b><span>Could you tell me your date of birth?</span></div>
<div class="ex"><b>¿Podría esperar un momento, por favor?</b><span>Could you wait a moment, please?</span></div>
<div class="ex"><b>¿Me haría el favor de firmar aquí?</b><span>Would you do me the favor of signing here?</span></div>
<div class="ex"><b>¿Le importaría sentarse en la camilla?</b><span>Would you mind sitting on the exam table?</span></div>
<div class="ex"><b>¿Sería tan amable de llenar este formulario?</b><span>Would you be so kind as to fill out this form?</span></div>
<div class="ex"><b>¿Le importa que su hija entre con usted?</b><span>Do you mind if your daughter comes in with you?</span></div>
<div class="ex"><b>Quisiera hacer una pregunta.</b><span>I would like to ask a question.</span></div>
<div class="ex"><b>Quisiera cambiar mi cita del jueves.</b><span>I would like to change my Thursday appointment.</span></div>
<div class="ex"><b>¿Podría hablar más despacio, por favor?</b><span>Could you speak more slowly, please?</span></div>
<div class="ex"><b>¿Podría traerme un vaso de agua?</b><span>Could you bring me a glass of water?</span></div>
<div class="note">Clinical tip: patients often hear a bare command as an order. Before an exam or a private question, use <i>¿Le importaría...?</i> or <i>¿Podría...?</i>, then wait. A patient who says <i>sí</i> to <i>¿Le importaría?</i> may mean "yes, I mind", so listen to the tone and offer another way.</div>
<h3>Common mistakes</h3>
<p><s>¿Podría usted dice su nombre?</s> → <b>¿Podría decirme su nombre?</b> After <i>podría</i> the next verb stays in the infinitive.</p>
<p><s>Quisiera una pregunta.</s> → <b>Quisiera hacer una pregunta.</b> You do not "want a question": the verb <i>hacer</i> is needed.</p>
<p><s>¿Sería tan amable para firmar aquí?</s> → <b>¿Sería tan amable de firmar aquí?</b> The adjective <i>amable</i> takes <i>de</i> before the infinitive.</p>`,
  quiz: [
    [`___ esperar un momento, por favor?`, [`Pude`, `Pudo`, `Podría`], 2, `A polite request uses the conditional: ¿Podría esperar?`],
    [`Which request is the most polite?`, [`Firme aquí.`, `¿Puede firmar aquí?`, `¿Sería tan amable de firmar aquí?`], 2, `The conditional with sería tan amable de is the most polite form.`],
    [`¿Le importaría ___ la ventana?`, [`cierra`, `cierre`, `cerrar`], 2, `Importaría is followed by an infinitive: cerrar.`],
    [`"Quisiera una cita" means`, [`I had an appointment`, `I would like an appointment`, `I have an appointment`], 1, `Quisiera is the polite way to say I would like.`],
    [`¿Me haría el favor ___ llamar a mi hija?`, [`a`, `de`, `para`], 1, `The phrase is hacer el favor de + infinitive.`],
    [`"¿Le importa sentarse?" A patient answers "No, claro que no." What does the patient mean?`, [`No problem, I will sit`, `I cannot sit`, `Yes, I mind`], 0, `With importar, no means it does not bother me, so the answer is yes to the request.`],
    [`¿Sería tan amable ___ ayudarme?`, [`de`, `a`, `que`], 0, `Amable takes de before an infinitive.`]
  ],
  draft: true
  },
  {
  id: 'review-b1-opinions', level: 'B1', unit: 'Opinions, advice and requests', title: `Review: opinions, advice and requests`,
  summary: `A summary of the unit: giving an opinion, recommending and asking politely.`,
  body: `<p>This unit gave you three jobs: say what you think, give advice, and ask for something kindly. Each has its own pattern.</p>
<table><tr><th>Job</th><th>Pattern</th><th>Example</th></tr>
<tr><td>Opinion</td><td>creo que + indicative; no creo que + subjunctive</td><td>No creo que sea grave.</td></tr>
<tr><td>Agree</td><td>estoy de acuerdo con; tiene razón; depende de</td><td>Estoy de acuerdo con usted.</td></tr>
<tr><td>Advice</td><td>le recomiendo que + subjunctive; yo que usted + conditional</td><td>Le sugiero que descanse.</td></tr>
<tr><td>General advice</td><td>sería bueno + infinitive</td><td>Sería bueno caminar.</td></tr>
<tr><td>Request</td><td>¿podría + infinitive?; ¿le importaría + infinitive?; quisiera</td><td>¿Podría esperar?</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Creo que / no creo que</b>: belief takes the indicative, doubt takes the subjunctive.</li><li><b>Recomiendo que + subjunctive</b> when the subject changes; the infinitive when it is general advice.</li><li><b>Puede...? / Podría...?</b> Both are correct, but the conditional is softer.</li><li><b>Quiero / quisiera</b>: <i>quisiera</i> is the polite form and is followed by an infinitive or a noun.</li><li><b>Yo que usted</b> always takes the conditional.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>No creo que sea grave, pero quiero hacerle unas pruebas.</b><span>I do not think it is serious, but I want to run some tests.</span></div>
<div class="ex"><b>Creo que el tratamiento le está ayudando.</b><span>I think the treatment is helping you.</span></div>
<div class="ex"><b>Le recomiendo que vuelva en una semana.</b><span>I recommend that you come back in a week.</span></div>
<div class="ex"><b>Yo que usted, hablaría con la trabajadora social.</b><span>If I were you, I would talk to the social worker.</span></div>
<div class="ex"><b>¿Podría decirme cómo se siente hoy?</b><span>Could you tell me how you feel today?</span></div>
<div class="ex"><b>Quisiera hablar con la doctora Navarro.</b><span>I would like to speak with Dr. Navarro.</span></div>
<div class="ex"><b>Estoy de acuerdo, es mejor esperar.</b><span>I agree, it is better to wait.</span></div>
<div class="ex"><b>Depende de cómo se sienta mañana.</b><span>It depends on how you feel tomorrow.</span></div>
<div class="ex"><b>¿Le importaría esperar en la sala?</b><span>Would you mind waiting in the waiting room?</span></div>
<div class="ex"><b>No creo que necesite más pastillas, doctora.</b><span>I do not think I need more pills, doctor.</span></div>
<div class="note">Clinical tip: a good order in a visit is to ask for the patient's opinion (<i>¿Qué le parece?</i>), give yours (<i>Creo que...</i>), suggest (<i>Le sugiero que...</i>) and then check (<i>¿Está de acuerdo?</i>).</div>`,
  quiz: [
    [`___ que sea una buena idea.`, [`Creo`, `No creo`, `Me parece`], 1, `Only no creo que takes the subjunctive sea.`],
    [`Creo que Lupe ___ razón.`, [`tenga`, `tuviera`, `tiene`], 2, `Creo que states a belief, so the indicative tiene is used.`],
    [`Le sugiero que ___ la receta.`, [`lee`, `lea`, `leerá`], 1, `A suggestion takes the subjunctive: lea.`],
    [`Yo que usted ___ otra cita.`, [`pediría`, `pido`, `pida`], 0, `Yo que usted is followed by the conditional.`],
    [`Which is the politest way to ask someone to repeat?`, [`Repítalo.`, `¿Repetir?`, `¿Podría repetirlo?`], 2, `The conditional question is the softest request.`],
    [`¿Le importaría ___ aquí?`, [`sentarse`, `se sienta`, `siéntese`], 0, `Importaría takes the infinitive.`],
    [`Estoy de acuerdo ___ el plan.`, [`de`, `con`, `a`], 1, `The phrase is de acuerdo con.`],
    [`Which opening needs the subjunctive in the next clause?`, [`Le aconsejo que`, `Creo que`, `Me parece que`], 0, `Aconsejar que takes the subjunctive; creo que and me parece que take the indicative.`],
    [`Quisiera ___ una pregunta.`, [`hago`, `hacer`, `haga`], 1, `Quisiera is followed by an infinitive: hacer.`],
    [`Depende ___ cuánto dormí.`, [`en`, `por`, `de`], 2, `Depender takes de.`],
    [`No me parece que ___ necesario.`, [`sea`, `es`, `será`], 0, `No me parece que expresses doubt and takes the subjunctive.`],
    [`Sería bueno ___ más agua.`, [`toma`, `que tomar`, `tomar`], 2, `For general advice use the infinitive with no que.`]
  ],
  review: true,
  draft: true
  },
  {
  id: 'asking-history', level: 'B1', unit: 'Clinical conversations', title: `Asking about history`,
  summary: `¿Alguna vez ha...?, ¿ha tenido...?, ¿cuántas veces ha...?, ¿desde cuándo...? and ¿cuándo fue la última vez que...?: history questions with the right tense.`,
  body: `<p>History taking mixes two tenses. The <b>present perfect</b> (see the lesson on the present perfect) asks about experience up to now, with no fixed moment: <i>¿Alguna vez ha tenido...?</i> The <b>preterite</b> asks about one specific past event: <i>¿Cuándo fue la última vez que...?</i> And <b>desde cuándo</b> with the <b>present</b> asks how long something has been true (see the lesson on hace and desde).</p>
<table><tr><th>You want to know</th><th>Question</th></tr><tr><td>Ever in life</td><td>¿Alguna vez ha + participle?</td></tr><tr><td>Whether it happened</td><td>¿Ha tenido...? ¿Ya ha...?</td></tr><tr><td>How many times</td><td>¿Cuántas veces ha + participle?</td></tr><tr><td>How long it has been going on</td><td>¿Desde cuándo + present?</td></tr><tr><td>The last time</td><td>¿Cuándo fue la última vez que + preterite?</td></tr></table>
<p>Some participles are irregular: <i>hecho, dicho, visto, escrito, vuelto, puesto, abierto</i>.</p>
<h3>In use</h3>
<div class="ex"><b>¿Alguna vez ha estado en el hospital por esto?</b><span>Have you ever been in the hospital for this?</span></div>
<div class="ex"><b>¿Ha tenido ataques de pánico?</b><span>Have you had panic attacks?</span></div>
<div class="ex"><b>¿Cuántas veces ha ido a urgencias este año?</b><span>How many times have you gone to the ER this year?</span></div>
<div class="ex"><b>¿Desde cuándo tiene estos síntomas?</b><span>How long have you had these symptoms?</span></div>
<div class="ex"><b>¿Cuándo fue la última vez que durmió bien?</b><span>When was the last time you slept well?</span></div>
<div class="ex"><b>¿Alguna vez ha pensado en hacerse daño?</b><span>Have you ever thought about hurting yourself?</span></div>
<div class="ex"><b>¿Ha tomado antes algún medicamento para los nervios?</b><span>Have you taken any medicine for nerves before?</span></div>
<div class="ex"><b>¿Cuándo fue la última vez que tomó alcohol?</b><span>When was the last time you drank alcohol?</span></div>
<div class="ex"><b>Nunca he estado en el hospital, doctora.</b><span>I have never been in the hospital, doctor.</span></div>
<div class="ex"><b>Mi mamá ha tenido depresión toda su vida.</b><span>My mother has had depression her whole life.</span></div>
<div class="note">Clinical tip: start broad (<i>¿Alguna vez ha...?</i>), then narrow to the event (<i>¿Cuándo fue la última vez?</i>). Ask about thoughts of self-harm in plain, kind words and without a pause that makes the patient feel judged. In Mexico and much of Latin America the preterite is also common for recent events (<i>¿Ya comió?</i>), so both tenses can be correct; the forms here are the safest for a clinician.</div>
<h3>Common mistakes</h3>
<p><s>¿Desde cuándo tuvo estos síntomas?</s> → <b>¿Desde cuándo tiene estos síntomas?</b> If the symptoms are still there, <i>desde cuándo</i> takes the present.</p>
<p><s>¿Cuándo fue la última vez que ha tomado alcohol?</s> → <b>¿Cuándo fue la última vez que tomó alcohol?</b> A specific past moment takes the preterite, not the perfect.</p>
<p><s>¿Ha volvido al hospital?</s> → <b>¿Ha vuelto al hospital?</b> The participle of <i>volver</i> is irregular: <i>vuelto</i>.</p>`,
  quiz: [
    [`¿Alguna vez ___ ingresado en un hospital psiquiátrico?`, [`está`, `estaba`, `ha estado`], 2, `Alguna vez asks about experience up to now, so the perfect ha estado fits.`],
    [`¿Cuándo fue la última vez que ___ bien?`, [`durmió`, `ha dormido`, `duerme`], 0, `La última vez que points to one past moment, so the preterite durmió is used.`],
    [`¿Desde cuándo ___ así?`, [`se sintió`, `se siente`, `se sentirá`], 1, `Desde cuándo with a situation that continues takes the present: se siente.`],
    [`¿Qué ha ___ hoy?`, [`hecho`, `haciendo`, `hecha`], 0, `The participle of hacer is irregular: hecho.`],
    [`Which question asks about experience at any time up to now?`, [`¿Cuándo tuvo una convulsión?`, `¿Tenía convulsiones ayer?`, `¿Alguna vez ha tenido una convulsión?`], 2, `Alguna vez ha tenido asks about the whole of life up to now.`],
    [`Nunca he ___ en el hospital.`, [`estuvo`, `estado`, `estando`], 1, `After he the participle estado is needed.`],
    [`"¿Cuántas veces ha ido a urgencias?" means`, [`How many times have you gone to the ER?`, `Why have you gone to the ER?`, `How long ago did you go to the ER?`], 0, `Cuántas veces asks for a count.`]
  ],
  draft: true
  },
  {
  id: 'explaining-procedures', level: 'B1', unit: 'Clinical conversations', title: `Explaining procedures`,
  summary: `Le vamos a sacar sangre, va a sentir un piquete, esto sirve para, tarda unos minutos and puede decir que no: explaining what will happen and why.`,
  body: `<p>Before any test or procedure, tell the patient three things: what you are going to do, what it will feel like, and how long it will take. Use the near future (see the lesson on ir a), the pronoun <i>le</i> for the patient, and short sentences.</p>
<table><tr><th>You say</th><th>Pattern</th></tr><tr><td>What you will do</td><td>le vamos a + infinitive</td></tr><tr><td>What they will feel</td><td>va a sentir + noun</td></tr><tr><td>What it is for</td><td>esto sirve para + infinitive</td></tr><tr><td>How long</td><td>tarda unos + time</td></tr><tr><td>Their choice</td><td>puede decir que no; puede pedirnos que paremos</td></tr><tr><td>Check</td><td>¿tiene alguna pregunta?</td></tr></table>
<p>Use <b>tardar</b> for how long a test takes, with no preposition: <i>tarda diez minutos</i>. Say <b>sacar sangre</b> or <b>tomar una muestra de sangre</b> for a blood draw, and <b>piquete</b> for a small needle prick.</p>
<h3>In use</h3>
<div class="ex"><b>Le vamos a sacar sangre del brazo.</b><span>We are going to draw blood from your arm.</span></div>
<div class="ex"><b>Va a sentir un piquete.</b><span>You will feel a small prick.</span></div>
<div class="ex"><b>Esto sirve para revisar su corazón.</b><span>This is for checking your heart.</span></div>
<div class="ex"><b>El estudio tarda unos veinte minutos.</b><span>The test takes about twenty minutes.</span></div>
<div class="ex"><b>No tiene que hacer nada, solo respire normal.</b><span>You do not have to do anything, just breathe normally.</span></div>
<div class="ex"><b>Puede decir que no si no quiere el examen.</b><span>You can say no if you do not want the exam.</span></div>
<div class="ex"><b>Si siente mucha molestia, avíseme y paramos.</b><span>If you feel a lot of discomfort, tell me and we will stop.</span></div>
<div class="ex"><b>Le voy a tomar la presión en este brazo.</b><span>I am going to take your blood pressure in this arm.</span></div>
<div class="ex"><b>¿Tiene alguna pregunta antes de empezar?</b><span>Do you have any questions before we start?</span></div>
<div class="ex"><b>¿Entendió lo que le expliqué?</b><span>Did you understand what I explained?</span></div>
<div class="ex"><b>Mi mamá se va a hacer una radiografía mañana.</b><span>My mom is going to have an X-ray tomorrow.</span></div>
<div class="note">Clinical tip: say <i>puede decir que no</i> before you start, not after. It tells the patient that consent is real. Then ask <i>¿Entendió lo que le expliqué?</i> and let the patient answer in their own words.</div>
<h3>Common mistakes</h3>
<p><s>Usted va a sentirá un piquete.</s> → <b>Usted va a sentir un piquete.</b> After <i>ir a</i> the verb stays in the infinitive.</p>
<p><s>Esto sirve por revisar su corazón.</s> → <b>Esto sirve para revisar su corazón.</b> Purpose before an infinitive is expressed with <i>para</i>.</p>
<p><s>El estudio tarda en veinte minutos.</s> → <b>El estudio tarda veinte minutos.</b> To give a duration, <i>tardar</i> takes the time directly, with no <i>en</i>.</p>`,
  quiz: [
    [`Le ___ sacar sangre.`, [`vamos`, `vamos a`, `vamos de`], 1, `The near future is ir a + infinitive: le vamos a sacar.`],
    [`Esto ___ para medir la presión.`, [`sirve`, `sirva`, `sirvió`], 0, `The present sirve says what it is for.`],
    [`How do you say "The test takes ten minutes"?`, [`El estudio dura de diez minutos.`, `El estudio tarda en diez minutos.`, `El estudio tarda diez minutos.`], 2, `Tardar plus the time, with no preposition.`],
    [`Which sentence tells the patient they may refuse?`, [`Debe decir que sí.`, `Puede decir que no.`, `Tiene que decir que sí.`], 1, `Puede decir que no gives the patient the choice.`],
    [`Which phrase warns about pain before an injection?`, [`Va a sentir un piquete.`, `Ya terminamos.`, `No hay ningún problema.`], 0, `Va a sentir un piquete tells the patient what to expect.`],
    [`¿Tiene alguna ___?`, [`preguntar`, `preguntó`, `pregunta`], 2, `After alguna you need the noun pregunta.`],
    [`Si siente mucha molestia, ___ y paramos.`, [`avisarme`, `me avise`, `avíseme`], 2, `The command attaches the pronoun: avíseme, with an accent.`]
  ],
  draft: true
  },
  {
  id: 'talking-with-families', level: 'B1', unit: 'Clinical conversations', title: `Talking with families`,
  summary: `Ustedes, su familiar, ¿quién le ayuda en casa?, with the patient's permission and ¿quiere que su familia esté presente?: speaking with relatives and keeping information private.`,
  body: `<p>Families are often in the room. Use <b>usted</b> with an adult relative and <b>ustedes</b> when you speak to two or more people. Say <b>su familiar</b> for a relative when you do not know the relationship, and <b>su esposo, su hija, su mamá</b> when you do. If the patient is a child, you may use <b>tú</b> with the child and <b>usted</b> with the parents.</p>
<h3>Support at home</h3>
<ul><li><b>¿Quién le ayuda en casa?</b> Who helps you at home?</li><li><b>¿Con quién vive?</b> Who do you live with?</li><li><b>¿Ustedes viven juntos?</b> Do you live together? (to two people)</li></ul>
<h3>Privacy in plain words</h3>
<p>Use short, clear sentences. Say what you can share and what you need permission for: <i>con su permiso</i> (with your permission), <i>sin su permiso</i> (without your permission), <i>la información es privada</i>. To offer a choice use <b>quiere que + subjunctive</b>: <i>¿Quiere que su familia esté presente?</i></p>
<h3>In use</h3>
<div class="ex"><b>¿Quién le ayuda en casa?</b><span>Who helps you at home?</span></div>
<div class="ex"><b>¿Quiere que su familia esté presente?</b><span>Do you want your family to be present?</span></div>
<div class="ex"><b>Con su permiso, podemos hablar con su hija.</b><span>With your permission, we can talk to your daughter.</span></div>
<div class="ex"><b>Sin su permiso, no compartimos su información.</b><span>Without your permission, we do not share your information.</span></div>
<div class="ex"><b>Su esposo está tranquilo y está descansando.</b><span>Your husband is calm and resting.</span></div>
<div class="ex"><b>¿Ustedes viven juntos?</b><span>Do you live together?</span></div>
<div class="ex"><b>Gracias por venir, su apoyo es muy importante.</b><span>Thank you for coming, your support is very important.</span></div>
<div class="ex"><b>¿Hay alguien que pueda acompañar a Doña Rosa en casa?</b><span>Is there anyone who can stay with Doña Rosa at home?</span></div>
<div class="ex"><b>Prefiero que no le digan nada a mi hermano.</b><span>I prefer that you not tell my brother anything.</span></div>
<div class="ex"><b>¿Le puedo explicar a su familia cómo va el tratamiento?</b><span>May I explain to your family how the treatment is going?</span></div>
<div class="ex"><b>Mis hijos me ayudan con las medicinas.</b><span>My children help me with my medicines.</span></div>
<div class="note">Clinical tip: ask the patient first, in private if you can: <i>¿Con quién podemos hablar de su salud?</i> Write the answer in the chart. If a relative calls, you may listen, but share nothing without the patient's permission. A relative's worry is useful information, so thank them: <i>Gracias por decírnoslo.</i></div>
<h3>Common mistakes</h3>
<p><s>¿Quiere que su familia está presente?</s> → <b>¿Quiere que su familia esté presente?</b> <i>Querer que</i> takes the subjunctive.</p>
<p><s>¿Ustedes vive juntos?</s> → <b>¿Ustedes viven juntos?</b> <i>Ustedes</i> is plural, so the verb ends in -n.</p>
<p><s>¿Quién ayuda le en casa?</s> → <b>¿Quién le ayuda en casa?</b> The pronoun <i>le</i> goes before the conjugated verb.</p>`,
  quiz: [
    [`Speaking to two relatives: ¿Ustedes ___ aquí?`, [`estás`, `están`, `estamos`], 1, `Ustedes takes the third person plural: están.`],
    [`Speaking to an adult patient with usted: ¿Quién ___ ayuda en casa?`, [`te`, `me`, `le`], 2, `Le is the usted pronoun.`],
    [`¿Quiere que su hijo ___ presente?`, [`esté`, `está`, `estar`], 0, `Querer que takes the subjunctive: esté.`],
    [`Which sentence protects confidentiality?`, [`Le decimos todo a su familia.`, `Sin su permiso, no compartimos su información.`, `Su vecino puede ver el expediente.`], 1, `Asking for permission before sharing protects the patient.`],
    [`Prefiero que no le ___ nada a mi hermano.`, [`digan`, `dicen`, `decir`], 0, `Preferir que takes the subjunctive: digan.`],
    [`"Su familiar" means`, [`your friend`, `your family doctor`, `your relative`], 2, `Familiar used as a noun means a relative.`],
    [`Gracias por venir, su apoyo es ___ importante.`, [`mucho`, `muy`, `más`], 1, `Muy goes before an adjective: muy importante.`]
  ],
  draft: true
  },
  {
  id: 'review-b1-clinical', level: 'B1', unit: 'Clinical conversations', title: `Review: clinical conversations`,
  summary: `A summary of the unit: asking about history, explaining procedures and talking with families.`,
  body: `<p>This unit covered the three conversations you have most on a ward or in a clinic: asking about the past, explaining what will happen, and speaking with relatives.</p>
<table><tr><th>Job</th><th>Pattern</th><th>Example</th></tr>
<tr><td>Ever / so far</td><td>¿alguna vez ha + participle?</td><td>¿Alguna vez ha estado en el hospital?</td></tr>
<tr><td>How long</td><td>¿desde cuándo + present?</td><td>¿Desde cuándo tiene este dolor?</td></tr>
<tr><td>Last time</td><td>¿cuándo fue la última vez que + preterite?</td><td>¿Cuándo fue la última vez que comió?</td></tr>
<tr><td>Procedure</td><td>le vamos a + infinitive; esto sirve para + infinitive</td><td>Le vamos a tomar la presión.</td></tr>
<tr><td>Duration</td><td>tarda + time</td><td>Tarda diez minutos.</td></tr>
<tr><td>Family</td><td>usted / ustedes; quiere que + subjunctive</td><td>¿Quiere que su familia esté presente?</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Perfect or preterite:</b> perfect for "ever up to now", preterite for one moment in the past.</li><li><b>Desde cuándo</b> goes with the present when it is still true.</li><li><b>Va a sentir</b>, not <i>va a sentirá</i>: the verb after <i>ir a</i> is an infinitive.</li><li><b>Tardar</b> takes a time with no preposition; <b>servir para</b> takes <i>para</i>.</li><li><b>Usted / ustedes:</b> the verb ending must match.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>¿Alguna vez ha pensado en hacerse daño?</b><span>Have you ever thought about hurting yourself?</span></div>
<div class="ex"><b>¿Cuándo fue la última vez que salió con sus amigos?</b><span>When was the last time you went out with your friends?</span></div>
<div class="ex"><b>¿Desde cuándo duerme poco?</b><span>How long have you been sleeping little?</span></div>
<div class="ex"><b>Le vamos a sacar sangre para revisar la tiroides.</b><span>We are going to draw blood to check your thyroid.</span></div>
<div class="ex"><b>Va a sentir un piquete, pero dura poco.</b><span>You will feel a small prick, but it is short.</span></div>
<div class="ex"><b>El estudio tarda unos quince minutos.</b><span>The test takes about fifteen minutes.</span></div>
<div class="ex"><b>Puede decir que no en cualquier momento.</b><span>You can say no at any time.</span></div>
<div class="ex"><b>¿Quiere que su hermana esté con usted?</b><span>Do you want your sister to be with you?</span></div>
<div class="ex"><b>Con su permiso, voy a hablar con su familia.</b><span>With your permission, I am going to talk to your family.</span></div>
<div class="ex"><b>Nunca he tomado pastillas para dormir.</b><span>I have never taken sleeping pills.</span></div>
<div class="note">Clinical tip: in one visit the three parts follow each other. Ask the history, explain the test, then tell the family what you can share and what you cannot.</div>`,
  quiz: [
    [`¿Alguna vez ha ___ ataques de pánico?`, [`tenido`, `tuvo`, `tiene`], 0, `After ha the participle tenido is needed.`],
    [`¿Desde cuándo ___ este dolor?`, [`tuvo`, `tiene`, `tendrá`], 1, `Desde cuándo with a continuing situation takes the present: tiene.`],
    [`¿Cuándo fue la última vez que ___?`, [`ha comido`, `come`, `comió`], 2, `A specific past moment takes the preterite: comió.`],
    [`Le vamos ___ sacar sangre.`, [`a`, `de`, `para`], 0, `The near future is ir a + infinitive.`],
    [`Esto ___ para revisar su presión.`, [`serví`, `sirve`, `sirva`], 1, `Sirve is the third person present of servir.`],
    [`El estudio ___ unos veinte minutos.`, [`tarda en`, `dura de`, `tarda`], 2, `Tardar takes the time directly.`],
    [`¿Quiere que su familia ___ presente?`, [`esté`, `está`, `estar`], 0, `Querer que takes the subjunctive: esté.`],
    [`Speaking to two relatives: ¿Ustedes ___ solos?`, [`vive`, `viven`, `vivimos`], 1, `Ustedes takes viven.`],
    [`Doña Rosa, ¿quién ___ ayuda en casa?`, [`te`, `me`, `le`], 2, `Le is the usted pronoun.`],
    [`"Sin su permiso no compartimos su información" means`, [`We do not share your information without your permission`, `We share your information without asking`, `We asked your permission twice`], 0, `Sin su permiso means without your permission.`],
    [`Which phrase warns about pain?`, [`Ya terminamos.`, `Va a sentir un piquete.`, `Gracias por venir.`], 1, `Va a sentir un piquete prepares the patient for a small pain.`],
    [`Nunca he ___ en el hospital.`, [`estando`, `estar`, `estado`], 2, `After he the participle estado is used.`]
  ],
  review: true,
  draft: true
  }
]);
