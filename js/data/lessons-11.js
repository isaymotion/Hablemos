/* Lessons, part 11 (0.13.0): the B1 units "More subjunctive" and "Linking ideas" (8 lessons, the last of each unit a review).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'B1', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p>.
   Quiz items: 7 per lesson, 12 for a review. Exactly one right answer each. No "after" field: the lesson order is set in lessons-zz-order.js.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'subjunctive-relative', level: 'B1', unit: 'More subjunctive', title: `Subjunctive after que: someone or something unknown`,
  summary: `Busco a alguien que hable español: when the person or thing may not exist, the verb after que is in the subjunctive.`,
  body: `<p>A clause that describes a person or thing (<i>alguien que…, algo que…, un doctor que…</i>) uses the indicative when you know the person or thing exists. It uses the subjunctive when you are looking for one that may not exist, or when you say it does not exist. The lesson on relative clauses taught <i>que, quien, lo que</i>. Here you learn which mood follows them.</p>
<table><tr><th>You know it exists</th><th>Unknown, wanted or non-existent</th></tr><tr><td>Tengo un vecino que <b>me ayuda</b>.</td><td>Busco un vecino que <b>me ayude</b>.</td></tr><tr><td>Hay una enfermera que <b>habla</b> español.</td><td>No hay nadie que <b>hable</b> español.</td></tr></table>
<h3>When the subjunctive appears</h3>
<ul><li><b>Searching or needing:</b> <i>busco, necesito, quiero + a person or thing + que + subjunctive</i>.</li><li><b>Nobody or nothing:</b> <i>no hay nadie que, no conozco a nadie que, no hay nada que</i>.</li><li><b>Questions about whether it exists:</b> <i>¿hay algo que…? ¿conoce a alguien que…?</i></li><li><b>Any choice:</b> <i>el que usted quiera, el día que usted prefiera</i>.</li></ul>
<p>With a known person or thing, keep the indicative: <i>Tengo una amiga que trabaja aquí.</i> The word <i>a</i> before a person who is not specific stays: <i>busco a alguien</i>.</p>
<h3>In use</h3>
<div class="ex"><b>Busco a alguien que hable español.</b><span>I am looking for someone who speaks Spanish.</span></div>
<div class="ex"><b>Tenemos una enfermera que habla español.</b><span>We have a nurse who speaks Spanish.</span></div>
<div class="ex"><b>No hay nadie en mi casa que pueda cuidarme.</b><span>There is nobody in my house who can take care of me.</span></div>
<div class="ex"><b>¿Hay algo que le ayude a dormir?</b><span>Is there anything that helps you sleep?</span></div>
<div class="ex"><b>¿Conoce a alguien que pueda acompañarlo a las citas?</b><span>Do you know anyone who could go with you to your appointments?</span></div>
<div class="ex"><b>Necesito un médico que entienda mi situación.</b><span>I need a doctor who understands my situation.</span></div>
<div class="ex"><b>Tome el medicamento que le recetó la doctora Navarro.</b><span>Take the medicine that Dr. Navarro prescribed for you.</span></div>
<div class="ex"><b>Quiero un trabajo que me deje tiempo para mis hijos.</b><span>I want a job that leaves me time for my children.</span></div>
<div class="ex"><b>Puede venir el día que usted prefiera.</b><span>You can come on whichever day you prefer.</span></div>
<div class="ex"><b>Mi vecina es la que me lleva a las citas.</b><span>My neighbor is the one who takes me to my appointments.</span></div>
<div class="note">Clinical tip: <i>¿Hay algo que le ayude…?</i> is a gentle way to ask about coping without suggesting an answer. If the patient names something (<i>sí, caminar me ayuda</i>), you now know it exists, and you switch to the indicative: <i>¿Qué le ayuda cuando camina?</i></div>
<h3>Common mistakes</h3>
<p><s>Busco a alguien que habla español.</s> → <b>Busco a alguien que hable español.</b> The person is not known, so the verb after que is in the subjunctive.</p>
<p><s>No hay nadie que me entiende.</s> → <b>No hay nadie que me entienda.</b> After nadie in a negative sentence the subjunctive is needed, because nobody exists.</p>
<p><s>Tengo un amigo que me ayude cuando me siento mal.</s> → <b>Tengo un amigo que me ayuda cuando me siento mal.</b> This friend exists and is known, so the indicative is correct.</p>`,
  quiz: [
    [`Busco una terapeuta que ___ español.`, [`hable`, `habla`, `hablará`], 0, `The therapist is wanted but not known to exist, so the subjunctive: hable.`],
    [`Mi hermana vive cerca y es la que me ___ a las citas.`, [`lleve`, `lleva`, `llevar`], 1, `The sister is a real, known person, so the indicative: lleva.`],
    [`No hay nadie en mi casa que me ___.`, [`escucha`, `escucharía`, `escuche`], 2, `After "no hay nadie que" the subjunctive is used: escuche.`],
    [`¿Hay algo que le ___ cuando tiene miedo?`, [`calma`, `calme`, `calmó`], 1, `The question asks whether such a thing exists, so the subjunctive: calme.`],
    [`"Conozco a una psicóloga que atiende en español." Why is atiende in the indicative?`, [`The psychologist is unknown`, `The psychologist is known to exist`, `It is a command`], 1, `Conozco a una psicóloga means the person is known, so the indicative is used.`],
    [`Quiero un horario que me ___ bien.`, [`queda`, `quedaba`, `quede`], 2, `A wished-for schedule that may not exist takes the subjunctive: quede.`],
    [`¿Hay algún medicamento que se ___ sin receta?`, [`venda`, `vende`, `vendió`], 0, `Asking if one exists takes the subjunctive: venda.`]
  ],
  draft: true
  },
  {
  id: 'subjunctive-impersonal', level: 'B1', unit: 'More subjunctive', title: `Impersonal expressions: es importante que`,
  summary: `Es importante que tome la medicina; es importante tomar la medicina: when to use que + subjunctive and when to use the infinitive.`,
  body: `<p>Impersonal expressions say what is important, necessary or better, without a subject: <i>es importante, es necesario, es mejor, hace falta, vale la pena</i>. They are the clinician's tools for giving advice. If you name who should act, use <b>que + subjunctive</b>. If you speak in general, use the <b>infinitive</b>. See the lessons on subjunctive basics and on wishes for the forms.</p>
<table><tr><th>Expression</th><th>With a person (que + subjunctive)</th><th>In general (infinitive)</th></tr><tr><td>es importante</td><td>Es importante que usted descanse.</td><td>Es importante descansar.</td></tr><tr><td>es necesario</td><td>Es necesario que venga.</td><td>Es necesario venir.</td></tr><tr><td>es mejor</td><td>Es mejor que espere aquí.</td><td>Es mejor esperar aquí.</td></tr><tr><td>hace falta</td><td>Hace falta que firme.</td><td>Hace falta firmar.</td></tr><tr><td>vale la pena</td><td>Vale la pena que lo intente.</td><td>Vale la pena intentarlo.</td></tr></table>
<p>Other common ones: <i>es bueno que, es una lástima que, es posible que, conviene que</i>. Expressions of certainty are different: <i>es verdad que, es cierto que</i> take the indicative.</p>
<h3>In use</h3>
<div class="ex"><b>Es importante que tome la medicina todos los días.</b><span>It is important that you take the medicine every day.</span></div>
<div class="ex"><b>Es necesario que venga con un familiar.</b><span>It is necessary that you come with a family member.</span></div>
<div class="ex"><b>Es mejor que descanse un poco.</b><span>It is better that you rest a little.</span></div>
<div class="ex"><b>Hace falta que firme aquí.</b><span>You need to sign here.</span></div>
<div class="ex"><b>Vale la pena que hable con un consejero.</b><span>It is worth your talking to a counselor.</span></div>
<div class="ex"><b>Es importante dormir bien.</b><span>It is important to sleep well.</span></div>
<div class="ex"><b>Es necesario llegar temprano a la cita.</b><span>It is necessary to arrive early for the appointment.</span></div>
<div class="ex"><b>Es mejor que alguien la acompañe a casa.</b><span>It is better that someone goes home with you.</span></div>
<div class="ex"><b>Es una lástima que su hija no pueda venir hoy.</b><span>It is a pity that your daughter cannot come today.</span></div>
<div class="ex"><b>Hace falta que alguien lo lleve a su casa.</b><span>Someone needs to take you home.</span></div>
<div class="note">Clinical tip: <i>Es importante que…</i> sounds gentler than a command and keeps the choice with the patient. Pair it with a reason: <i>Es importante que tome la pastilla en la noche, porque así duerme mejor.</i></div>
<h3>Common mistakes</h3>
<p><s>Es importante que toma el medicamento.</s> → <b>Es importante que tome el medicamento.</b> After an impersonal expression of need, the verb after que is subjunctive.</p>
<p><s>Es mejor que usted va con ella.</s> → <b>Es mejor que usted vaya con ella.</b> Ir has an irregular subjunctive: vaya.</p>
<p><s>Es importante que dormir bien.</s> → <b>Es importante dormir bien.</b> When there is no named person, use the infinitive and drop que.</p>`,
  quiz: [
    [`Es importante que usted ___ la medicina.`, [`toma`, `tomar`, `tome`], 2, `After es importante que, use the subjunctive: tome.`],
    [`Es necesario ___ en ayunas para el análisis.`, [`que venga`, `venir`, `viene`], 1, `No person is named, so the infinitive follows: es necesario venir.`],
    [`Hace falta que su hijo ___ con nosotros.`, [`hable`, `habla`, `hablando`], 0, `Hace falta que takes the subjunctive: hable.`],
    [`Es mejor que ellos no ___ solos.`, [`vienen`, `vengan`, `venir`], 1, `Es mejor que + subjunctive: vengan.`],
    [`"Vale la pena que lo intente" means`, [`It is not worth trying`, `It is worth your trying it`, `You already tried it`], 1, `Vale la pena means it is worth it.`],
    [`Es importante que Karla ___ a tiempo.`, [`llega`, `llegar`, `llegue`], 2, `Es importante que + subjunctive: llegue.`],
    [`Es verdad que usted ___ mejor.`, [`se ve`, `se vea`, `verse`], 0, `Es verdad que states a fact, so the indicative follows: se ve.`]
  ],
  draft: true
  },
  {
  id: 'subjunctive-ojala-quizas', level: 'B1', unit: 'More subjunctive', title: `Ojalá, quizás, tal vez, a lo mejor`,
  summary: `Ojalá and quizás take the subjunctive; a lo mejor takes the indicative: how to say hopes and possibilities.`,
  body: `<p>Patients talk about hopes and chances all the time: <i>ojalá me sienta mejor, quizás venga mi hermana, a lo mejor ya pasó</i>. The mood depends on the word.</p>
<table><tr><th>Word</th><th>Meaning</th><th>Verb</th></tr><tr><td><b>ojalá (que)</b></td><td>I hope / if only</td><td>always subjunctive</td></tr><tr><td><b>quizás, tal vez</b></td><td>maybe</td><td>subjunctive (more doubt) or indicative (more sure)</td></tr><tr><td><b>a lo mejor</b></td><td>maybe, perhaps</td><td>always indicative</td></tr></table>
<p><i>Ojalá</i> never takes <i>de que</i>: say <i>ojalá que</i> or just <i>ojalá</i>. With <i>quizás</i> and <i>tal vez</i>, the subjunctive shows the speaker is less sure. The indicative is also heard, so a patient who says <i>quizás viene</i> is not wrong. As a learner, use the subjunctive: it is always safe. For hopes that are unlikely, <i>ojalá</i> takes the imperfect subjunctive (see that lesson).</p>
<h3>In use</h3>
<div class="ex"><b>Ojalá que se sienta mejor mañana.</b><span>I hope you feel better tomorrow.</span></div>
<div class="ex"><b>Ojalá que el medicamento le ayude.</b><span>I hope the medicine helps you.</span></div>
<div class="ex"><b>Ojalá pueda dormir esta noche.</b><span>I hope I can sleep tonight.</span></div>
<div class="ex"><b>Quizás necesite otra cita la próxima semana.</b><span>Maybe you will need another appointment next week.</span></div>
<div class="ex"><b>Quizás esté cansada por las pastillas.</b><span>Maybe she is tired because of the pills.</span></div>
<div class="ex"><b>Tal vez sea mejor esperar unos días.</b><span>Maybe it is better to wait a few days.</span></div>
<div class="ex"><b>A lo mejor ya llegó su hermana.</b><span>Maybe your sister has already arrived.</span></div>
<div class="ex"><b>A lo mejor tiene razón.</b><span>Maybe he is right.</span></div>
<div class="ex"><b>Ojalá no llueva el sábado.</b><span>I hope it does not rain on Saturday.</span></div>
<div class="ex"><b>A lo mejor me quedo en casa de mi hermana.</b><span>Maybe I will stay at my sister's house.</span></div>
<div class="note">Clinical tip: when a patient says <i>ojalá</i>, they are voicing a hope. Answer it: <i>Ojalá, sí. Vamos a trabajar para eso.</i> Hope is useful information in a mood assessment.</div>
<h3>Common mistakes</h3>
<p><s>A lo mejor venga mañana.</s> → <b>A lo mejor viene mañana.</b> A lo mejor always takes the indicative.</p>
<p><s>Ojalá me siento mejor.</s> → <b>Ojalá me sienta mejor.</b> Ojalá always takes the subjunctive.</p>
<p><s>Ojalá de que se mejore.</s> → <b>Ojalá que se mejore.</b> Ojalá is followed by que, never by de que.</p>`,
  quiz: [
    [`Ojalá que usted ___ mejor mañana.`, [`se sienta`, `se siente`, `se sentirá`], 0, `Ojalá takes the subjunctive: se sienta.`],
    [`A lo mejor mi hermana ___ más tarde.`, [`venga`, `vendría`, `viene`], 2, `A lo mejor takes the indicative: viene.`],
    [`"Tal vez" with the subjunctive tells you the speaker`, [`is quite sure`, `has more doubt`, `is giving an order`], 1, `The subjunctive after tal vez marks more doubt.`],
    [`Ojalá que no ___ mucho tráfico hoy.`, [`haya`, `hay`, `había`], 0, `Ojalá takes the subjunctive: haya.`],
    [`Which sentence is not correct?`, [`Ojalá que descanse.`, `A lo mejor descanse.`, `Quizás descanse.`], 1, `A lo mejor does not take the subjunctive. Say a lo mejor descansa.`],
    [`Ojalá que mi esposo ___ la medicina.`, [`toma`, `tomar`, `tome`], 2, `Ojalá que + subjunctive: tome.`],
    [`A lo mejor ya ___ la ambulancia.`, [`llegue`, `llegó`, `llegara`], 1, `A lo mejor + indicative: llegó.`]
  ],
  draft: true
  },
  {
  id: 'review-b1-subjunctive', level: 'B1', unit: 'More subjunctive', review: true, title: `Review: more subjunctive`,
  summary: `Relative clauses, impersonal expressions, ojalá, quizás and a lo mejor together: pick the mood, then the form.`,
  body: `<p>This review puts the three lessons of the unit side by side. Ask two questions: <b>Is the thing known and real?</b> and <b>Is there a person to act?</b> The answers pick the indicative, the subjunctive or the infinitive. For the forms, see the earlier lessons on the subjunctive.</p>
<table><tr><th>Pattern</th><th>Mood</th><th>Example</th></tr><tr><td>Looking for someone who may not exist</td><td>subjunctive</td><td>Busco a alguien que hable español.</td></tr><tr><td>Known person or thing</td><td>indicative</td><td>Tengo un amigo que habla español.</td></tr><tr><td>No one or nothing: no hay nadie que</td><td>subjunctive</td><td>No hay nadie que lo acompañe.</td></tr><tr><td>Es importante / necesario / mejor que + person</td><td>subjunctive</td><td>Es importante que descanse.</td></tr><tr><td>Same expression, no person</td><td>infinitive</td><td>Es importante descansar.</td></tr><tr><td>Ojalá (que)</td><td>subjunctive</td><td>Ojalá que se mejore.</td></tr><tr><td>Quizás, tal vez</td><td>subjunctive or indicative</td><td>Quizás sea el estrés.</td></tr><tr><td>A lo mejor</td><td>indicative</td><td>A lo mejor ya tomó la pastilla.</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Known or unknown:</b> <i>una enfermera que habla español</i> (she exists) against <i>una enfermera que hable español</i> (any nurse who does).</li><li><b>Que or infinitive:</b> <i>Es mejor que usted espere</i> names a person. <i>Es mejor esperar</i> does not.</li><li><b>A lo mejor with the subjunctive:</b> never. It is the one maybe-word that always takes the indicative.</li><li><b>Ojalá de que:</b> not Spanish. Say ojalá que.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Necesitamos un intérprete que hable mixteco.</b><span>We need an interpreter who speaks Mixtec.</span></div>
<div class="ex"><b>Es importante que venga a su cita.</b><span>It is important that you come to your appointment.</span></div>
<div class="ex"><b>Ojalá que Mateo se sienta mejor.</b><span>I hope Mateo feels better.</span></div>
<div class="ex"><b>Tenemos un enfermero que habla español.</b><span>We have a nurse who speaks Spanish.</span></div>
<div class="ex"><b>A lo mejor ya tomó la pastilla.</b><span>Maybe he has already taken the pill.</span></div>
<div class="ex"><b>No hay nadie que lo acompañe hoy.</b><span>There is nobody who can go with him today.</span></div>
<div class="ex"><b>Es mejor descansar un rato.</b><span>It is better to rest for a while.</span></div>
<div class="ex"><b>Quizás sea el estrés.</b><span>Maybe it is stress.</span></div>
<div class="ex"><b>Hace falta que Lupe firme el consentimiento.</b><span>Lupe needs to sign the consent form.</span></div>
<div class="ex"><b>Quiero un grupo que me escuche sin juzgarme.</b><span>I want a group that listens to me without judging me.</span></div>`,
  quiz: [
    [`Busco un lugar que ___ cerca de mi casa.`, [`esté`, `está`, `estaba`], 0, `The place is wanted, not known: subjunctive, esté.`],
    [`Mi prima trabaja en un hospital que ___ cerca.`, [`quede`, `queda`, `quedar`], 1, `The hospital is real and known: indicative, queda.`],
    [`Es importante ___ agua durante el día.`, [`tomar`, `que tome`, `toma`], 0, `No person is named, so the infinitive: tomar.`],
    [`Es importante que ustedes ___ agua.`, [`toman`, `tomar`, `tomen`], 2, `A person is named: es importante que + subjunctive, tomen.`],
    [`Ojalá que ___ pronto el resultado.`, [`llega`, `llegue`, `llegará`], 1, `Ojalá takes the subjunctive: llegue.`],
    [`A lo mejor Brayan ___ en casa hoy.`, [`se quede`, `se queda`, `quedarse`], 1, `A lo mejor takes the indicative: se queda.`],
    [`No hay nada que ___ el dolor.`, [`quita`, `quite`, `quitó`], 1, `Nothing exists that does this, so the subjunctive: quite.`],
    [`Which sentence is correct?`, [`Ojalá de que mejore.`, `Ojalá que mejore.`, `Ojalá que mejora.`], 1, `Ojalá que + subjunctive.`],
    [`Hace falta que alguien lo ___.`, [`acompaña`, `acompañar`, `acompañe`], 2, `Hace falta que + subjunctive: acompañe.`],
    [`¿Hay alguien que ___ cuidar a su hijo?`, [`puede`, `pueda`, `podía`], 1, `Asking whether such a person exists takes the subjunctive: pueda.`],
    [`Quizás ___ mejor hablar con su familia. (more doubt)`, [`sea`, `fue`, `ser`], 0, `Quizás with the subjunctive: sea.`],
    [`Tengo una vecina que me ___ con los niños.`, [`ayude`, `ayuda`, `ayudar`], 1, `The neighbor exists, so the indicative: ayuda.`]
  ],
  draft: true
  },
  {
  id: 'cause-consequence', level: 'B1', unit: 'Linking ideas', title: `Cause and consequence`,
  summary: `Como, ya que, puesto que, debido a, así que, por lo tanto, por eso: say why something happened and what followed.`,
  body: `<p>A good history links events: this happened, so that followed. The basic <i>porque</i> is in the lesson on basic connectors. Here are the connectors that give the reason first and the ones that give the result.</p>
<table><tr><th>Gives the cause</th><th>Gives the result</th></tr><tr><td><b>como</b> (at the start of the sentence)</td><td><b>así que</b> (so)</td></tr><tr><td><b>ya que, puesto que</b> (since)</td><td><b>por eso</b> (that is why)</td></tr><tr><td><b>debido a</b> + noun (because of)</td><td><b>por lo tanto</b> (therefore, more formal)</td></tr></table>
<ul><li><b>Como</b> opens a sentence and gives a known reason: <i>Como no dormí, estoy cansado.</i> It does not go with <i>porque</i>.</li><li><b>Ya que</b> and <b>puesto que</b> give a reason both people know. <i>Puesto que</i> sounds more formal.</li><li><b>Debido a</b> is followed by a noun. Before a verb, say <b>debido a que</b>.</li><li><b>Así que, por eso, por lo tanto</b> follow the cause and introduce the result.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Como no dormí, estoy muy cansada hoy.</b><span>Since I did not sleep, I am very tired today.</span></div>
<div class="ex"><b>Ya que usted está aquí, vamos a revisar sus análisis.</b><span>Since you are here, let us review your tests.</span></div>
<div class="ex"><b>Puesto que no tiene fiebre, puede irse a casa.</b><span>Since you have no fever, you can go home.</span></div>
<div class="ex"><b>Debido al tráfico, llegué tarde.</b><span>Because of the traffic, I arrived late.</span></div>
<div class="ex"><b>Tomó la medicina, así que ya se siente mejor.</b><span>He took the medicine, so he already feels better.</span></div>
<div class="ex"><b>No dormí; por eso estoy tan cansado.</b><span>I did not sleep; that is why I am so tired.</span></div>
<div class="ex"><b>Su presión está alta; por lo tanto, necesitamos revisarla otra vez.</b><span>Your blood pressure is high; therefore, we need to check it again.</span></div>
<div class="ex"><b>Como no tengo carro, vengo en camión.</b><span>Since I do not have a car, I come by bus.</span></div>
<div class="ex"><b>Debido a su alergia, no puede tomar este medicamento.</b><span>Because of your allergy, you cannot take this medicine.</span></div>
<div class="ex"><b>Perdió su trabajo, y por eso ha estado muy triste.</b><span>He lost his job, and that is why he has been very sad.</span></div>
<div class="note">Clinical tip: when a patient gives a cause, repeat it with a result to check you understood: <i>Como perdió el trabajo, ¿empezó a dormir mal?</i> The link between events often matters more than the events.</div>
<h3>Common mistakes</h3>
<p><s>Debido que llovía, no vine.</s> → <b>Debido a que llovía, no vine.</b> Debido is always followed by a: debido a + noun, or debido a que + verb.</p>
<p><s>Estoy cansado, así que no dormí.</s> → <b>No dormí, así que estoy cansado.</b> Así que introduces the result, so the cause comes first.</p>
<p><s>Como no tenía carro, porque vine en camión.</s> → <b>Como no tenía carro, vine en camión.</b> Como already gives the cause, so do not add porque to the result.</p>`,
  quiz: [
    [`___ no tengo carro, vengo en camión.`, [`Pero`, `Aunque`, `Como`, `Sino`], 2, `Como at the start of a sentence gives the reason.`],
    [`Su presión está alta, ___ vamos a revisarla otra vez.`, [`por lo tanto`, `puesto que`, `debido a`], 0, `Por lo tanto introduces the result.`],
    [`___ la lluvia, la cita se cambió al jueves.`, [`Debido que`, `Debido a`, `Así que`], 1, `Debido a + noun gives the cause.`],
    [`___ usted está aquí, vamos a revisar sus análisis.`, [`Ya que`, `Así que`, `Por eso`], 0, `Ya que means since, with a reason both people know.`],
    [`Tomó la medicina, ___ ya se siente mejor.`, [`debido a`, `aunque`, `así que`], 2, `Así que gives the result of taking the medicine.`],
    [`Which sentence gives the cause first?`, [`Estoy cansada, así que no dormí.`, `No dormí, así que estoy cansada.`, `No dormí, aunque estoy cansada.`], 1, `The cause (no dormí) comes first, then así que and the result.`],
    [`Debido ___ su alergia, no puede tomar este medicamento.`, [`de`, `por`, `a`], 2, `The fixed phrase is debido a.`]
  ],
  draft: true
  },
  {
  id: 'contrast-connectors', level: 'B1', unit: 'Linking ideas', title: `Contrast: pero, sino, sin embargo, en cambio`,
  summary: `Pero, sino, sino que, sin embargo, en cambio, aun así and no obstante: show how two ideas differ.`,
  body: `<p>Contrast words let a patient say what is wrong with the picture: <i>dormí, pero estoy cansado</i>. Each one does a slightly different job.</p>
<table><tr><th>Connector</th><th>Use</th><th>Example</th></tr><tr><td><b>pero</b></td><td>but (adds a limit)</td><td>Quiero ir, pero no puedo.</td></tr><tr><td><b>sino</b></td><td>but rather: after a negative, replaces the first idea</td><td>No es gripa, sino alergia.</td></tr><tr><td><b>sino que</b></td><td>same, before a conjugated verb</td><td>No quiero que se vaya, sino que se quede.</td></tr><tr><td><b>sin embargo</b></td><td>however</td><td>Dormí ocho horas; sin embargo, me desperté cansado.</td></tr><tr><td><b>en cambio</b></td><td>on the other hand</td><td>Él habla mucho; en cambio, yo hablo poco.</td></tr><tr><td><b>aun así</b></td><td>even so</td><td>Tiene náuseas; aun así, quiere seguir.</td></tr><tr><td><b>no obstante</b></td><td>nevertheless (written, formal)</td><td>Los análisis salieron normales; no obstante, los repetiremos.</td></tr></table>
<p><b>Aunque</b> + indicative states a fact that does not change the result: <i>Aunque tomo la pastilla, sigo con insomnio.</i> With the subjunctive it means a possibility. See the lesson on concession.</p>
<h3>In use</h3>
<div class="ex"><b>No tengo dolor, sino una presión en el pecho.</b><span>I do not have pain, but rather pressure in my chest.</span></div>
<div class="ex"><b>No quiero que me llame, sino que me escriba.</b><span>I do not want you to call me, but rather to write to me.</span></div>
<div class="ex"><b>Quiero salir a caminar, pero estoy muy cansada.</b><span>I want to go out for a walk, but I am very tired.</span></div>
<div class="ex"><b>Dormí ocho horas; sin embargo, me desperté cansado.</b><span>I slept eight hours; however, I woke up tired.</span></div>
<div class="ex"><b>Mi hermana siempre está tranquila; en cambio, yo me preocupo por todo.</b><span>My sister is always calm; I, on the other hand, worry about everything.</span></div>
<div class="ex"><b>Tiene náuseas; aun así, quiere seguir con el tratamiento.</b><span>She has nausea; even so, she wants to continue the treatment.</span></div>
<div class="ex"><b>Las pruebas salieron normales; no obstante, vamos a repetirlas en un mes.</b><span>The tests were normal; nevertheless, we will repeat them in a month.</span></div>
<div class="ex"><b>Aunque tomo la pastilla, sigo con insomnio.</b><span>Even though I take the pill, I still have insomnia.</span></div>
<div class="ex"><b>No fui al trabajo, sino al hospital.</b><span>I did not go to work, but to the hospital.</span></div>
<div class="ex"><b>Me siento mal, pero voy a venir a mi cita.</b><span>I feel bad, but I am going to come to my appointment.</span></div>
<div class="note">Clinical tip: <i>aun así</i> and <i>pero</i> often reveal motivation: <i>Me siento mal, pero quiero mejorar.</i> Listen for what follows the contrast word. It is usually what the patient cares about.</div>
<h3>Common mistakes</h3>
<p><s>No es mi hermano, pero mi primo.</s> → <b>No es mi hermano, sino mi primo.</b> After a negative, a correction needs sino, not pero.</p>
<p><s>No quiero que me llamen, pero que me escriban.</s> → <b>No quiero que me llamen, sino que me escriban.</b> A correction with a new conjugated verb takes sino que.</p>
<p><s>Me siento mal, sino voy a trabajar.</s> → <b>Me siento mal, pero voy a trabajar.</b> Sino needs a negative before it. Without one, use pero.</p>`,
  quiz: [
    [`No es un resfriado, ___ una alergia.`, [`pero`, `sino`, `aunque`], 1, `A negative followed by a correction takes sino.`],
    [`No quiero que se vaya, ___ que se quede.`, [`sino`, `pero`, `aunque`], 0, `Sino que before a conjugated verb after a negative.`],
    [`Dormí ocho horas; ___, me desperté cansado.`, [`sino`, `aunque`, `sin embargo`], 2, `Sin embargo means however and starts a new clause.`],
    [`Mi hermano habla mucho; ___, yo hablo poco.`, [`en cambio`, `sino`, `porque`], 0, `En cambio sets two things side by side.`],
    [`Tiene náuseas; ___ quiere seguir con el tratamiento.`, [`sino`, `aun así`, `pues`], 1, `Aun así means even so.`],
    [`Which connector is most formal?`, [`pero`, `no obstante`, `aunque`], 1, `No obstante is written, formal language.`],
    [`Estoy muy cansada, ___ quiero ir a la cita.`, [`sino`, `pero`, `en cambio`], 1, `There is no negative before it, so pero.`]
  ],
  draft: true
  },
  {
  id: 'sequencing-narrative', level: 'B1', unit: 'Linking ideas', title: `Sequencing: telling the story of an admission`,
  summary: `Primero, luego, después de + infinitive, antes de + infinitive, al + infinitive, mientras, por último: put events in order.`,
  body: `<p>Patients and clinicians tell stories in order: what happened first, then next, and last. These words make that order clear, and they are the backbone of an admission note or a handover.</p>
<table><tr><th>Word</th><th>Meaning</th><th>Pattern</th></tr><tr><td><b>primero</b></td><td>first</td><td>Primero tuve dolor de cabeza.</td></tr><tr><td><b>luego, después</b></td><td>then, afterwards</td><td>Luego empecé a vomitar.</td></tr><tr><td><b>después de</b> + infinitive</td><td>after doing</td><td>Después de cenar, me acosté.</td></tr><tr><td><b>antes de</b> + infinitive</td><td>before doing</td><td>Antes de venir, llamé.</td></tr><tr><td><b>al</b> + infinitive</td><td>on doing, when</td><td>Al llegar, me tomaron la presión.</td></tr><tr><td><b>mientras</b> + verb</td><td>while</td><td>Mientras esperaba, me mareé.</td></tr><tr><td><b>por último</b></td><td>finally, last</td><td>Por último, le explicamos el plan.</td></tr></table>
<p>After <i>después de, antes de</i> and <i>al</i>, use the infinitive when the subject is the same as the main verb. With a different subject, use <i>antes de que</i> + subjunctive, or <i>después de que</i> + indicative (see the lesson on time and purpose). <i>Mientras</i> takes a conjugated verb, not the infinitive.</p>
<h3>In use</h3>
<div class="ex"><b>Primero tuve dolor de cabeza y luego empecé a vomitar.</b><span>First I had a headache, and then I started vomiting.</span></div>
<div class="ex"><b>Después de cenar, me tomé la pastilla.</b><span>After eating dinner, I took the pill.</span></div>
<div class="ex"><b>Antes de venir al hospital, hablé con mi hermana.</b><span>Before coming to the hospital, I talked with my sister.</span></div>
<div class="ex"><b>Al llegar a urgencias, me tomaron la presión.</b><span>On arriving at the emergency room, they took my blood pressure.</span></div>
<div class="ex"><b>Mientras esperaba, empecé a sentirme mareado.</b><span>While I was waiting, I started to feel dizzy.</span></div>
<div class="ex"><b>Primero, el enfermero Luis le va a tomar los signos vitales.</b><span>First, the nurse Luis will take your vital signs.</span></div>
<div class="ex"><b>Luego la doctora Navarro lo va a examinar.</b><span>Then Dr. Navarro will examine you.</span></div>
<div class="ex"><b>Por último, le vamos a explicar el plan.</b><span>Finally, we will explain the plan to you.</span></div>
<div class="ex"><b>Antes de irse, firme aquí, por favor.</b><span>Before you leave, please sign here.</span></div>
<div class="ex"><b>Al salir de casa, se me olvidó la cartera.</b><span>On leaving the house, I forgot my wallet.</span></div>
<div class="note">Clinical tip: to get a clear story, ask in order: <i>¿Qué pasó primero? ¿Y después? ¿Qué hizo antes de llamar a la ambulancia?</i> An out-of-order story is a clue too, and you can gently go back with <i>Volvamos al principio.</i></div>
<h3>Common mistakes</h3>
<p><s>Después de cené, me acosté.</s> → <b>Después de cenar, me acosté.</b> After a preposition like después de, the verb is an infinitive.</p>
<p><s>Al llegué a casa, me acosté.</s> → <b>Al llegar a casa, me acosté.</b> Al must be followed by an infinitive.</p>
<p><s>Mientras cenar, vi la tele.</s> → <b>Mientras cenaba, vi la tele.</b> Mientras takes a conjugated verb, not an infinitive.</p>`,
  quiz: [
    [`Después de ___, me acosté.`, [`cené`, `cenar`, `cenando`], 1, `After después de, use the infinitive: cenar.`],
    [`___ llegar a urgencias, me tomaron la presión.`, [`Al`, `En`, `Con`], 0, `Al + infinitive means on doing something.`],
    [`___ esperaba, empecé a sentirme mareado.`, [`Antes`, `Mientras`, `Después`], 1, `Mientras means while.`],
    [`Antes de ___ al hospital, hablé con mi hermana.`, [`vine`, `vengo`, `venir`], 2, `Antes de + infinitive: venir.`],
    [`Which word means "finally"?`, [`primero`, `por último`, `mientras`], 1, `Por último closes the sequence.`],
    [`Primero le tomamos la presión; ___ la doctora lo examina.`, [`luego`, `sino`, `aunque`], 0, `Luego means then, the next step.`],
    [`Which sentence is correct?`, [`Mientras cenar, vi la tele.`, `Mientras cenaba, vi la tele.`, `Mientras de cenar, vi la tele.`], 1, `Mientras takes a conjugated verb: cenaba.`]
  ],
  draft: true
  },
  {
  id: 'review-b1-linking', level: 'B1', unit: 'Linking ideas', review: true, title: `Review: linking ideas`,
  summary: `Cause, result, contrast and sequence connectors together: choose the word that fits the link between two ideas.`,
  body: `<p>This review brings together the connectors of the unit. First decide what the link is: a reason, a result, a contrast or a time order. Then pick the word. For plain <i>porque</i> and <i>pero</i>, see the lesson on basic connectors.</p>
<table><tr><th>The link</th><th>Connectors</th><th>Example</th></tr><tr><td>Reason</td><td>como, ya que, puesto que, debido a</td><td>Como no dormí, estoy cansado.</td></tr><tr><td>Result</td><td>así que, por eso, por lo tanto</td><td>No dormí, así que estoy cansado.</td></tr><tr><td>Contrast</td><td>pero, sin embargo, en cambio, aun así, no obstante</td><td>Dormí, pero estoy cansado.</td></tr><tr><td>Correction</td><td>sino, sino que</td><td>No es gripa, sino alergia.</td></tr><tr><td>Order</td><td>primero, luego, después de, antes de, al, mientras, por último</td><td>Al llegar, me mareé.</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Pero or sino:</b> sino follows a negative and corrects it. <i>No es lunes, sino martes.</i></li><li><b>Cause first:</b> after <i>así que</i> and <i>por eso</i>, you give the result. Do not turn the order around.</li><li><b>Debido a:</b> always with a. Add que before a verb: <i>debido a que</i>.</li><li><b>Infinitive or verb:</b> <i>después de, antes de, al</i> take the infinitive. <i>Mientras</i> takes a conjugated verb.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Como llovía, no pude venir a la cita.</b><span>Since it was raining, I could not come to the appointment.</span></div>
<div class="ex"><b>Se siente peor; por eso queremos verlo hoy.</b><span>He feels worse; that is why we want to see him today.</span></div>
<div class="ex"><b>No quiero las pastillas, sino hablar con alguien.</b><span>I do not want the pills, but rather to talk with someone.</span></div>
<div class="ex"><b>Tomé la medicina; sin embargo, el dolor sigue igual.</b><span>I took the medicine; however, the pain is the same.</span></div>
<div class="ex"><b>Antes de acostarme, reviso que la puerta esté cerrada.</b><span>Before going to bed, I check that the door is locked.</span></div>
<div class="ex"><b>Debido a su embarazo, vamos a cambiar el medicamento.</b><span>Because of your pregnancy, we are going to change the medicine.</span></div>
<div class="ex"><b>Mi esposa se acuesta temprano; en cambio, yo me duermo tarde.</b><span>My wife goes to bed early; I, on the other hand, fall asleep late.</span></div>
<div class="ex"><b>Primero me lavé la cara y después desayuné.</b><span>First I washed my face and then I had breakfast.</span></div>
<div class="ex"><b>Ya que Marisol no vino, vamos a reprogramar la cita.</b><span>Since Marisol did not come, we are going to reschedule the appointment.</span></div>
<div class="ex"><b>Mientras caminaba, me sentí mejor.</b><span>While I was walking, I felt better.</span></div>`,
  quiz: [
    [`No es ansiedad, ___ cansancio.`, [`pero`, `sino`, `así que`], 1, `Sino corrects a negative.`],
    [`___ no tengo seguro, pago en efectivo.`, [`Como`, `Sino`, `Mientras`], 0, `Como at the start gives the reason.`],
    [`Estoy débil; ___ quiero ir a trabajar.`, [`por eso`, `aun así`, `puesto que`], 1, `Aun así means even so, a contrast.`],
    [`Después de ___, llame a su hermano.`, [`comió`, `comer`, `comiendo`], 1, `After después de, use the infinitive.`],
    [`Debido ___ que no durmió, está irritable.`, [`a`, `de`, `por`], 0, `Debido a que + verb.`],
    [`Mi hijo es tímido; ___, su hermana es muy sociable.`, [`en cambio`, `así que`, `sino`], 0, `En cambio sets two people in contrast.`],
    [`Perdió el empleo, ___ no tiene seguro médico.`, [`sino`, `por lo tanto`, `aunque`], 1, `Por lo tanto gives the result.`],
    [`___ llegar a casa, me tomé la pastilla.`, [`Mientras`, `Al`, `Como`], 1, `Al + infinitive.`],
    [`Los análisis salieron normales; ___, vamos a repetirlos.`, [`sino que`, `no obstante`, `puesto que`], 1, `No obstante means nevertheless.`],
    [`Which is wrong?`, [`Mientras cenaba, vi la tele.`, `No quiero café, sino té.`, `Antes de que dormir, leo.`], 2, `Antes de que needs a conjugated verb (and the subjunctive). With the same subject, say antes de dormir.`],
    [`Perdí el sueño; ___ llegué cansado a la cita.`, [`por eso`, `sino que`, `mientras`], 0, `Por eso introduces the result of losing sleep.`],
    [`Tiene fiebre; ___ no puede ir a la escuela.`, [`por eso`, `sino`, `pero`], 0, `Por eso gives the result.`]
  ],
  draft: true
  }
]);
