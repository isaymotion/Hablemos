/* Lessons, part 14: the seven B2 lessons of the units "Register and tact" and "Word building" (pass 13, release 0.13.0).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'B2', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p> (not on reviews).
   Quiz items: 7 per lesson, 12 for each review. Exactly one right answer each. No "after" field: the main session orders the lessons.
   Ids are permanent: do not rename or reorder them after release (append only). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'formal-written-requests', level: 'B2', unit: 'Register and tact', title: `Formal letters and emails: Estimado, le agradecería que`,
  summary: `How to open, ask and close a written request to a school, an employer or a clinic, in polite and correct formal Spanish.`,
  body: `<p>Families and patients sometimes ask you to write or check a short formal message: a letter to a school about a missed week, a note for an employer, an email asking a clinic for an appointment or a copy of a report. Formal writing has a fixed shape and a few stock phrases. If you use them, the message sounds careful and respectful. This lesson is about <i>writing</i> a request. To <i>read</i> consent forms and discharge sheets, see the lesson on formal written Spanish in charts and forms.</p>
<h3>The shape of a formal message</h3>
<table><tr><th>Part</th><th>Typical Spanish</th></tr>
<tr><td>Subject line (email)</td><td>Asunto: Solicitud de cita</td></tr>
<tr><td>Greeting</td><td>Estimado señor: / Estimada señora: / Estimada doctora: / Estimados padres: / A quien corresponda:</td></tr>
<tr><td>Opening</td><td>Me dirijo a usted para… / Le escribo para… / Por medio de la presente…</td></tr>
<tr><td>Request</td><td>Le agradecería que + imperfect subjunctive / Le solicito que + present subjunctive / Le ruego que + present subjunctive</td></tr>
<tr><td>Closing line</td><td>Quedo a sus órdenes para cualquier duda. / Agradezco de antemano su atención. / En espera de su respuesta…</td></tr>
<tr><td>Sign-off</td><td>Atentamente, / Cordialmente, / Reciba un cordial saludo.</td></tr></table>
<p>The greeting agrees with the reader: <i>Estimado</i> for a man, <i>Estimada</i> for a woman, <i>Estimados</i> for a group. A colon follows it in Mexican business letters. <i>A quien corresponda</i> is for a letter whose reader you do not know. Use <i>usted</i> and <i>le</i> all the way through.</p>
<h3>Asking politely: the subjunctive</h3>
<p>A request asks another person to do something, so the verb after <i>que</i> is in the subjunctive. With <i>agradecería</i> (a conditional) the verb after <i>que</i> is in the imperfect subjunctive. With <i>solicito</i> and <i>ruego</i> (present) it is in the present subjunctive. The lesson on the sequence of tenses explains why. Both ways are polite; <i>le agradecería que</i> is the softest.</p>
<h3>In use</h3>
<div class="ex"><b>Me dirijo a usted para solicitar una cita con el psiquiatra.</b><span>I am writing to you to request an appointment with the psychiatrist.</span></div>
<div class="ex"><b>Por medio de la presente le informo que mi hijo faltó a clases por motivos de salud.</b><span>By this letter I inform you that my son missed class for health reasons.</span></div>
<div class="ex"><b>Le agradecería que le permitiera entregar las tareas la próxima semana.</b><span>I would appreciate it if you allowed him to hand in the homework next week.</span></div>
<div class="ex"><b>Le ruego que me envíe una copia de los resultados.</b><span>I ask you to send me a copy of the results.</span></div>
<div class="ex"><b>Adjunto encontrará la carta de su médico.</b><span>Attached you will find the letter from his doctor.</span></div>
<div class="ex"><b>Le escribo para pedirle que renueve la receta de mi madre.</b><span>I am writing to ask you to renew my mother's prescription.</span></div>
<div class="ex"><b>Por medio de la presente se hace constar que la paciente necesita reposo durante tres días.</b><span>This letter states that the patient needs three days of rest.</span></div>
<div class="ex"><b>Le solicito que me permita cambiar mi turno del jueves.</b><span>I ask you to allow me to change my Thursday shift.</span></div>
<div class="ex"><b>Agradezco de antemano su atención.</b><span>I thank you in advance for your attention.</span></div>
<div class="ex"><b>Quedo a sus órdenes para cualquier duda.</b><span>I remain at your disposal for any question.</span></div>
<div class="note"><b>Clinical tip.</b> When you help a family write a note for a school or an employer, keep health details to the minimum the reader needs: "por motivos de salud" is usually enough. Ask the patient or parent what they want to share before you write anything.</div>
<h3>Common mistakes</h3>
<p><s>Le agradecería que me envía el informe.</s> → <b>Le agradecería que me enviara el informe.</b> A request after <i>que</i> needs the subjunctive, and after <i>agradecería</i> it is the imperfect subjunctive.</p>
<p><s>Estimado doctora:</s> → <b>Estimada doctora:</b> The greeting agrees with the gender of the person you write to.</p>
<p><s>Le escribo para que me permite faltar.</s> → <b>Le escribo para que me permita faltar.</b> <i>Para que</i> always takes the subjunctive.</p>`,
  quiz: [
    [`Which closing is right for a formal email?`, [`Chao, nos vemos`, `Atentamente,`, `Besos y abrazos`], 1, `Atentamente is the usual formal sign-off.`],
    [`Le agradecería que me ___ una cita.`, [`daba`, `doy`, `diera`], 2, `After agradecería the verb in the que clause is the imperfect subjunctive: diera.`],
    [`You write to a woman who is the school principal. Which greeting is correct?`, [`Estimado directora:`, `Estimada directora:`, `Estimada director:`], 1, `Both the adjective and the noun agree with a woman: Estimada directora.`],
    [`When do you use "A quien corresponda"?`, [`When you write to a close friend`, `When you write to a child`, `When you do not know who will read the letter`], 2, `It means "to whom it may concern".`],
    [`What does "Por medio de la presente" do?`, [`It ends the letter`, `It introduces the purpose of the letter`, `It thanks the reader`], 1, `It is a stock opening: "by means of this letter".`],
    [`Which sentence is the most polite request?`, [`Mándeme la receta.`, `Quiero la receta.`, `Le agradecería que me enviara la receta.`], 2, `Agradecería plus the imperfect subjunctive is the softest form.`],
    [`"Adjunto encontrará la carta" means:`, [`You will find the letter attached`, `I will be present with the letter`, `I do not have the letter`], 0, `Adjunto means attached, as in an email attachment.`]
  ],
  draft: true
  },
  {
  id: 'delivering-difficult-news', level: 'B2', unit: 'Register and tact', title: `Delivering difficult news with care`,
  summary: `Warning, saying it plainly, leaving silence, naming feelings and checking what the person understood.`,
  body: `<p>Telling a patient or a family something hard is a skill in any language. In Spanish the grammar helps you: a few set phrases soften the news without hiding it, and the subjunctive carries sympathy. The aim is never to sound cold or to pile on words. Say it plainly, then stop and listen.</p>
<h3>A simple order</h3>
<table><tr><th>Step</th><th>What you do</th><th>Spanish</th></tr>
<tr><td>1. Prepare</td><td>Warn that news is coming</td><td>Tengo noticias que no son buenas.</td></tr>
<tr><td>2. Say it</td><td>One short, clear sentence</td><td>Lamento decirle que… / Me temo que…</td></tr>
<tr><td>3. Pause</td><td>Stay quiet; do not fill the silence</td><td>Tómese el tiempo que necesite.</td></tr>
<tr><td>4. Acknowledge</td><td>Name the feeling</td><td>Entiendo que sea muy difícil escuchar esto.</td></tr>
<tr><td>5. Check</td><td>Ask what they understood</td><td>¿Qué entendió de lo que le dije?</td></tr>
<tr><td>6. Plan</td><td>Say what happens next</td><td>No tiene que decidir hoy.</td></tr></table>
<h3>Grammar notes</h3>
<ul><li><b>Lamento decirle que…</b> and <b>me temo que…</b> are followed by the indicative, because they introduce a fact.</li>
<li><b>Lamento que…</b> and <b>entiendo que sea…</b> express a feeling about something, so the subjunctive follows (<i>lamento que esté</i>).</li>
<li>Never write <i>de que</i> after <i>decir</i>: it is <i>lamento decirle que</i>.</li>
<li>Commands with <i>usted</i> are gentle when you add <i>por favor</i> or an invitation: <i>tómese su tiempo</i>, <i>siéntese</i>.</li>
<li>With a woman use <i>acompañarla</i>; with a man, <i>acompañarlo</i>.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Tengo noticias que no son buenas.</b><span>I have news that is not good.</span></div>
<div class="ex"><b>Lamento decirle que los resultados confirman el diagnóstico.</b><span>I am sorry to tell you that the results confirm the diagnosis.</span></div>
<div class="ex"><b>Me temo que su hijo necesita quedarse en el hospital unos días.</b><span>I am afraid your son needs to stay in the hospital a few days.</span></div>
<div class="ex"><b>Lamento decirle que su papá falleció esta mañana.</b><span>I am sorry to tell you that your father died this morning.</span></div>
<div class="ex"><b>Lamento mucho su pérdida.</b><span>I am very sorry for your loss.</span></div>
<div class="ex"><b>Entiendo que sea muy difícil escuchar esto.</b><span>I understand this is very hard to hear.</span></div>
<div class="ex"><b>Tómese el tiempo que necesite.</b><span>Take the time you need.</span></div>
<div class="ex"><b>¿Qué entendió de lo que le dije?</b><span>What did you understand of what I said?</span></div>
<div class="ex"><b>¿Quiere que le explique con más detalle?</b><span>Would you like me to explain in more detail?</span></div>
<div class="ex"><b>No tiene que decidir hoy.</b><span>You do not have to decide today.</span></div>
<div class="ex"><b>Estamos aquí para acompañarlo.</b><span>We are here to support you.</span></div>
<div class="note"><b>Clinical tip.</b> After the news, count slowly to ten in your head before you speak. A silence of ten seconds feels long to you and is useful to the other person. If they cry, offer water or tissues and stay with them. Do not rush to reassure. Check understanding with an open question, never with "¿Me entendió?", which sounds like a test.</div>
<h3>Common mistakes</h3>
<p><s>Lamento que su hijo está en el hospital.</s> → <b>Lamento que su hijo esté en el hospital.</b> A feeling about something (lamentar) takes the subjunctive.</p>
<p><s>Lamento decirle de que su esposo falleció.</s> → <b>Lamento decirle que su esposo falleció.</b> Decir is followed by que directly, with no de.</p>
<p><s>Tómase su tiempo.</s> → <b>Tómese su tiempo.</b> The usted command of a reflexive verb ends in -e, with the pronoun se attached.</p>`,
  quiz: [
    [`Which sentence warns the person before the news?`, [`Ya se murió.`, `Tengo noticias que no son buenas.`, `No pasa nada.`], 1, `A short warning prepares the listener and shows respect.`],
    [`Lamento que usted ___ tan mal.`, [`se siente`, `se sintió`, `se sienta`], 2, `Lamentar expresses a feeling, so the subjunctive follows: se sienta.`],
    [`Which question checks understanding without sounding like a test?`, [`¿Me entendió, verdad?`, `¿Qué entendió de lo que le dije?`, `¿Está claro?`], 1, `An open question lets the person say it in their own words.`],
    [`"Tómese su tiempo" is a command to:`, [`a child (tú)`, `a group (ustedes)`, `one adult (usted)`], 2, `The ending -ese belongs to the usted command of tomarse.`],
    [`What does "Me temo que" do in "Me temo que no hay camas hoy"?`, [`It softens bad news`, `It asks permission`, `It ends the visit`], 0, `It means "I am afraid that" and cushions the news.`],
    [`Complete: Lamento decirle ___ su papá falleció.`, [`de que`, `que`, `qué`], 1, `Decir takes que directly; de que is a common error.`],
    [`Which reply shows care after hard news?`, [`No llore, no es para tanto.`, `Entiendo que sea difícil.`, `Ya pasó, cambiemos de tema.`], 1, `Naming the feeling acknowledges it; the other two dismiss it.`]
  ],
  draft: true
  },
  {
  id: 'nominalization-reports', level: 'B2', unit: 'Register and tact', title: `Report and handover style: nouns in place of verbs`,
  summary: `How clinical reports turn actions into noun phrases (el consumo de, la falta de, el inicio de) and use refiere and niega.`,
  body: `<p>Spoken Spanish likes verbs: <i>bebe mucho, no duerme, empezó en marzo</i>. Written reports and shift handovers prefer nouns: <i>consumo de alcohol, falta de sueño, inicio en marzo</i>. This is called nominalization. It makes the line shorter, more neutral and easier to scan. If you can read this style, you can follow a chart or a handover; if you can write it, your own notes will sound professional. This lesson is about the noun phrases and two key verbs. For the layout and vocabulary of consent forms and discharge sheets, see the lesson on formal written Spanish in charts and forms.</p>
<h3>From verb to noun phrase</h3>
<table><tr><th>Spoken (verb)</th><th>Report (noun)</th></tr>
<tr><td>bebe alcohol</td><td>el consumo de alcohol</td></tr>
<tr><td>empezó a sentirse mal</td><td>el inicio del malestar</td></tr>
<tr><td>duerme menos</td><td>la disminución del sueño</td></tr>
<tr><td>come más</td><td>el aumento del apetito</td></tr>
<tr><td>no tiene apetito</td><td>la falta de apetito</td></tr>
<tr><td>se siente mejor</td><td>la mejoría del ánimo</td></tr>
<tr><td>toma la medicina</td><td>la toma de la medicación</td></tr></table>
<p>The pattern is <b>noun + de + the thing</b>. Most of these nouns end in -ción, -ión, -o or -ía. Nouns in -ción and -ía are feminine (<i>la disminución, la mejoría</i>). Those in -o are usually masculine (<i>el inicio, el aumento, el consumo</i>). The verb agrees with the noun, not with the noun that follows <i>de</i>.</p>
<h3>Two verbs of charts: refiere and niega</h3>
<ul><li><b>Refiere</b> + noun: the patient reports it (<i>refiere dolor de cabeza</i>). The noun follows directly, with no <i>de</i> and no article.</li>
<li><b>Niega</b> + noun: the patient denies it (<i>niega consumo de alcohol</i>).</li>
<li>Also common: <i>presenta</i> (shows), <i>se observa</i> (is observed), <i>persiste</i> (continues), <i>no hay antecedentes de</i> (no history of).</li></ul>
<h3>In use</h3>
<div class="ex"><b>Refiere falta de apetito desde hace dos semanas.</b><span>Reports lack of appetite for two weeks.</span></div>
<div class="ex"><b>Niega consumo de alcohol y de otras sustancias.</b><span>Denies use of alcohol and other substances.</span></div>
<div class="ex"><b>El inicio de los síntomas fue hace tres meses.</b><span>The onset of the symptoms was three months ago.</span></div>
<div class="ex"><b>La toma de la medicación ha sido irregular.</b><span>Taking the medication has been irregular.</span></div>
<div class="ex"><b>Se observa una disminución del sueño en las últimas semanas.</b><span>A decrease in sleep is observed in recent weeks.</span></div>
<div class="ex"><b>La paciente presenta mejoría del ánimo.</b><span>The patient shows improvement in mood.</span></div>
<div class="ex"><b>Hubo un aumento del consumo de alcohol durante el último año.</b><span>There was an increase in alcohol use during the last year.</span></div>
<div class="ex"><b>No hay antecedentes de hospitalización previa.</b><span>There is no history of earlier hospitalization.</span></div>
<div class="ex"><b>El paciente colabora con la entrevista y está tranquilo.</b><span>The patient cooperates with the interview and is calm.</span></div>
<div class="ex"><b>Se indica la revisión de la medicación en una semana.</b><span>A medication review in one week is ordered.</span></div>
<div class="note"><b>Clinical tip.</b> Use report style on paper and in handover, but not when you talk to the patient. Ask "¿Ha tomado alcohol esta semana?", not "¿Ha habido consumo de alcohol?". Plain verbs are warmer and easier to understand.</div>
<h3>Common mistakes</h3>
<p><s>Refiere de falta de apetito.</s> → <b>Refiere falta de apetito.</b> Refiere takes its object directly, with no preposition.</p>
<p><s>Niega consumo alcohol.</s> → <b>Niega consumo de alcohol.</b> Two nouns joined this way need de between them.</p>
<p><s>La inicio de los síntomas fue en marzo.</s> → <b>El inicio de los síntomas fue en marzo.</b> Inicio is masculine, so the article is el.</p>`,
  quiz: [
    [`In a chart, "refiere" means that the patient:`, [`denies something`, `reports or says something`, `is referred elsewhere`], 1, `Refiere introduces what the patient says or reports.`],
    [`"Niega consumo de drogas" means:`, [`Reports drug use`, `Is asked about drug use`, `Denies drug use`], 2, `Niega means denies.`],
    [`El ___ de peso fue de tres kilos.`, [`aumentar`, `aumentó`, `aumento`], 2, `After el you need a noun: el aumento.`],
    [`Which line is in handover style?`, [`Se observa disminución del apetito.`, `Ya casi no tiene hambre.`, `No me da hambre.`], 0, `Se observa plus a noun phrase is typical report language.`],
    [`Which question is best when you speak to the patient?`, [`¿Ha habido consumo de alcohol esta semana?`, `¿Hubo ingesta de alcohol?`, `¿Ha tomado alcohol esta semana?`], 2, `Plain verbs sound natural to the patient; noun style is for writing.`],
    [`La ___ del ánimo es evidente.`, [`mejorar`, `mejoría`, `mejoró`], 1, `Mejoría is the noun from mejorar.`],
    [`Which line is written correctly?`, [`Niega consumo de alcohol.`, `Niega el consumo alcohol.`, `Niega consumo alcohol.`], 0, `The noun phrase needs de between consumo and alcohol.`]
  ],
  draft: true
  },
  {
  id: 'review-b2-register', level: 'B2', unit: 'Register and tact', title: `Review: register and tact`,
  summary: `The unit at a glance: formal letters, delivering hard news and report-style nouns.`,
  review: true,
  body: `<p>This unit was about choosing the right level of speech: formal and written for letters, gentle and slow for hard news, compact and neutral for reports. The same fact is said three different ways.</p>
<table><tr><th>Setting</th><th>What to use</th><th>Example</th></tr>
<tr><td>Formal letter or email</td><td>Estimado/a, Me dirijo a usted, Le agradecería que + imperfect subjunctive, Quedo a sus órdenes, Atentamente</td><td>Le agradecería que me enviara el certificado.</td></tr>
<tr><td>Hard news, spoken</td><td>Warning, Lamento decirle que + indicative, Me temo que, Lamento que + subjunctive, pause, check understanding</td><td>Lamento decirle que los resultados confirman el diagnóstico.</td></tr>
<tr><td>Report or handover</td><td>Noun + de, refiere, niega, se observa</td><td>Niega consumo de alcohol.</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Lamento que + subjunctive, lamento decirle que + indicative.</b> A feeling takes the subjunctive; a fact you announce takes the indicative.</li>
<li><b>Never "decir de que".</b> It is always <i>decirle que</i>.</li>
<li><b>Agradecería que needs the imperfect subjunctive.</b> After the present (<i>solicito, ruego</i>) use the present subjunctive.</li>
<li><b>Greetings agree.</b> <i>Estimada doctora, Estimados padres</i>.</li>
<li><b>Refiere and niega take the noun directly.</b> No <i>de</i> after them; <i>de</i> comes between the two nouns (<i>consumo de alcohol</i>).</li>
<li><b>Match the register to the listener.</b> Report nouns on paper, plain verbs with the patient.</li></ul>
<h3>Examples</h3>
<div class="ex"><b>Le escribo para pedir una cita con la doctora Navarro.</b><span>I am writing to ask for an appointment with Dr. Navarro.</span></div>
<div class="ex"><b>Le agradecería que me enviara el certificado médico.</b><span>I would appreciate it if you sent me the medical certificate.</span></div>
<div class="ex"><b>Quedo a sus órdenes para cualquier aclaración.</b><span>I remain at your disposal for any clarification.</span></div>
<div class="ex"><b>Me temo que no hay camas disponibles hoy.</b><span>I am afraid there are no beds available today.</span></div>
<div class="ex"><b>Entiendo que sea muy duro para usted.</b><span>I understand this is very hard for you.</span></div>
<div class="ex"><b>¿Qué le han explicado hasta ahora?</b><span>What have you been told so far?</span></div>
<div class="ex"><b>Niega consumo de alcohol y de tabaco.</b><span>Denies use of alcohol and tobacco.</span></div>
<div class="ex"><b>Se observa mejoría del ánimo.</b><span>Improvement in mood is observed.</span></div>
<div class="ex"><b>La falta de sueño empeora los síntomas.</b><span>Lack of sleep makes the symptoms worse.</span></div>
<div class="ex"><b>Lamento mucho el retraso.</b><span>I am very sorry about the delay.</span></div>`,
  quiz: [
    [`Which closing is formal?`, [`Ahí nos vemos,`, `Atentamente,`, `Besitos,`], 1, `Atentamente is the standard formal sign-off.`],
    [`Which greeting fits an email to an unknown office?`, [`A quien corresponda:`, `Hola, amiga:`, `Mijo:`], 0, `A quien corresponda is for an unknown reader.`],
    [`Le agradecería que ___ mi solicitud.`, [`revisaba`, `revisara`, `revisa`, `revisaré`], 1, `After agradecería the verb is in the imperfect subjunctive.`],
    [`Lamento ___ que su esposo falleció.`, [`a decirle`, `en decirle`, `decirle`], 2, `Lamento decirle que is the fixed phrase; no preposition is added.`],
    [`Lamento que su mamá se ___ mal.`, [`siente`, `sienta`, `sintió`, `sentía`], 1, `Lamentar expresses a feeling, so the subjunctive sienta follows.`],
    [`Which phrase softens bad news?`, [`Pues sí.`, `Es lo que hay.`, `Me temo que…`], 2, `Me temo que means "I am afraid that" and cushions the news.`],
    [`Which question checks understanding best?`, [`¿Qué entendió de lo que le dije?`, `¿Me entendió, verdad?`, `¿Todo claro?`], 0, `An open question invites the person to explain in their own words.`],
    [`In a chart, "niega" means:`, [`reports`, `denies`, `orders`], 1, `Niega means denies.`],
    [`Which noun phrase says "duerme menos"?`, [`el dormido menos`, `dormir de menos`, `la disminución del sueño`], 2, `Disminución del sueño is the report-style noun phrase.`],
    [`Which is the formal way to ask for a copy?`, [`Dame una copia.`, `Le solicito una copia.`, `Quiero una copia ya.`], 1, `Le solicito is the formal, respectful verb.`],
    [`Which greeting is right for a letter to parents?`, [`Estimados padres:`, `Estimada padres:`, `Estimado padres:`], 0, `The greeting agrees in number and gender with the readers.`],
    [`Talking to a patient, which is more natural?`, [`¿Hubo ingesta de alcohol?`, `¿Ha tomado alcohol esta semana?`, `¿Hay consumo alcohólico?`], 1, `Plain verbs suit speech; noun phrases suit reports.`]
  ],
  draft: true
  },
  {
  id: 'prefixes', level: 'B2', unit: 'Word building', title: `Prefixes: des-, in-, re-, pre-, sub-, sobre-, anti-, auto-`,
  summary: `Eight prefixes that change a word's meaning, so one known word gives you many new ones.`,
  body: `<p>A prefix goes in front of a word and changes its meaning. In Spanish the clinical vocabulary is full of them, and many are close to English. If you know the prefix, you can guess a new word such as <i>desorientado</i> or <i>preexistente</i> without a dictionary. The spelling of the base word does not change.</p>
<table><tr><th>Prefix</th><th>Meaning</th><th>Examples</th></tr>
<tr><td>des-</td><td>the opposite, undoing</td><td>confiar → desconfiar; orientado → desorientado; ordenado → desordenado</td></tr>
<tr><td>in- / im- / ir- / il-</td><td>not</td><td>estable → inestable; paciente → impaciente; regular → irregular; legal → ilegal</td></tr>
<tr><td>re-</td><td>again, back</td><td>caída → recaída; iniciar → reiniciar; ingresar → reingresar</td></tr>
<tr><td>pre-</td><td>before</td><td>existente → preexistente; natal → prenatal</td></tr>
<tr><td>sub-</td><td>under, below</td><td>estimar → subestimar; clínico → subclínico</td></tr>
<tr><td>sobre-</td><td>over, too much</td><td>carga → sobrecarga; medicado → sobremedicado</td></tr>
<tr><td>anti-</td><td>against</td><td>depresivo → antidepresivo; psicótico → antipsicótico</td></tr>
<tr><td>auto-</td><td>self</td><td>estima → autoestima; medicarse → automedicarse; cuidado → autocuidado</td></tr></table>
<h3>Spelling rules</h3>
<ul><li><b>in- becomes im- before b or p:</b> <i>imposible, impaciente</i>.</li>
<li><b>in- becomes ir- before r and il- before l:</b> <i>irregular, ilegal</i>.</li>
<li><b>Gender and number stay with the base word:</b> <i>un antidepresivo, la autoestima, la recaída</i>.</li>
<li><b>Not every word that starts like a prefix has one.</b> <i>Descansar</i> and <i>recibir</i> are not built this way; learn them as whole words.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Desde la muerte de su padre se siente desmotivado.</b><span>Since his father's death he feels unmotivated.</span></div>
<div class="ex"><b>El paciente llegó desorientado en tiempo y lugar.</b><span>The patient arrived disoriented in time and place.</span></div>
<div class="ex"><b>Mi hermana es muy impaciente.</b><span>My sister is very impatient.</span></div>
<div class="ex"><b>Es imposible dormir con tanto ruido.</b><span>It is impossible to sleep with so much noise.</span></div>
<div class="ex"><b>Tuvo una recaída después de dejar la medicina.</b><span>He had a relapse after stopping the medicine.</span></div>
<div class="ex"><b>¿Tiene alguna enfermedad preexistente?</b><span>Do you have any pre-existing illness?</span></div>
<div class="ex"><b>Este antidepresivo tarda unas semanas en hacer efecto.</b><span>This antidepressant takes a few weeks to work.</span></div>
<div class="ex"><b>No debe subestimar el cansancio.</b><span>You should not underestimate the tiredness.</span></div>
<div class="ex"><b>La automedicación puede ser peligrosa.</b><span>Self-medication can be dangerous.</span></div>
<div class="ex"><b>Siente una sobrecarga de trabajo.</b><span>He feels overloaded with work.</span></div>
<div class="note"><b>Clinical tip.</b> Many ward words are prefix words: <i>desorientado, desinhibido, inestable, recaída, antipsicótico, antidepresivo</i>. Learn the prefix once and you can read a chart line like "paciente desorganizado, impulsivo, con insomnio" more easily.</div>
<h3>Common mistakes</h3>
<p><s>Es inposible.</s> → <b>Es imposible.</b> Before p the prefix in- is spelled im-.</p>
<p><s>El paciente está inorientado.</s> → <b>El paciente está desorientado.</b> The opposite of orientado takes des-, not in-.</p>
<p><s>Tomo una antidepresivo.</s> → <b>Tomo un antidepresivo.</b> The prefix does not change the gender: antidepresivo is masculine.</p>`,
  quiz: [
    [`What is the opposite of "ordenado"?`, [`desordenado`, `inordenado`, `reordenado`], 0, `Des- reverses the meaning.`],
    [`Which word is spelled correctly?`, [`inpaciente`, `impaciente`, `impasiente`], 1, `In- becomes im- before p.`],
    [`Which prefix means "against"?`, [`sobre-`, `auto-`, `anti-`], 2, `Anti- means against: antidepresivo, antipsicótico.`],
    [`Which word means "a pain that comes back"?`, [`una prepena`, `un subdolor`, `una recaída`, `un autodolor`], 2, `Re- means again; recaída is a relapse.`],
    [`Which prefix means "before"?`, [`pre-`, `sub-`, `des-`], 0, `Pre- means before: preexistente, prenatal.`],
    [`Tomar medicinas por su cuenta se llama...`, [`desmedicación`, `automedicación`, `antimedicación`], 1, `Auto- means self.`],
    [`Which sentence is right?`, [`Esa lámpara es inlegal.`, `Esa lámpara es ilegal.`, `Esa lámpara es imlegal.`], 1, `In- becomes il- before l.`]
  ],
  draft: true
  },
  {
  id: 'suffixes', level: 'B2', unit: 'Word building', title: `Suffixes: -dad, -ción, -miento, -eza, -oso, -able, -ero, -ista`,
  summary: `Endings that turn verbs and adjectives into nouns, and nouns into adjectives and people.`,
  body: `<p>A suffix goes at the end of a word. It changes the word class (verb, adjective, noun) and often the gender. Learning the endings helps you build nouns for feelings and treatments, and understand words you have not met.</p>
<table><tr><th>Suffix</th><th>Makes</th><th>Examples</th></tr>
<tr><td>-dad</td><td>noun (f.) from an adjective</td><td>débil → debilidad; ansioso → ansiedad; amable → amabilidad</td></tr>
<tr><td>-ción</td><td>noun (f.) from an -ar verb</td><td>preocupar → preocupación; observar → observación</td></tr>
<tr><td>-miento</td><td>noun (m.) from a verb</td><td>tratar → tratamiento; comportarse → comportamiento; sufrir → sufrimiento</td></tr>
<tr><td>-eza</td><td>noun (f.) from an adjective</td><td>triste → tristeza; fuerte → fortaleza; firme → firmeza</td></tr>
<tr><td>-oso</td><td>adjective, "full of"</td><td>nervio → nervioso; vergüenza → vergonzoso</td></tr>
<tr><td>-able</td><td>adjective, "can be"</td><td>tolerar → tolerable; evitar → evitable; manejar → manejable</td></tr>
<tr><td>-ero</td><td>person with a job or thing</td><td>camión → camionero; mesa → mesero (regional); enfermo → enfermero</td></tr>
<tr><td>-ista</td><td>person with a job or an outlook</td><td>taxi → taxista; dentista; optimista</td></tr></table>
<h3>Gender and agreement</h3>
<ul><li><b>-dad, -ción and -eza nouns are feminine:</b> <i>la debilidad, la preocupación, la tristeza</i>.</li>
<li><b>-miento nouns are masculine:</b> <i>el tratamiento, el sufrimiento</i>.</li>
<li><b>-oso and -able adjectives agree with the noun:</b> <i>una mujer nerviosa, un efecto tolerable</i>. Those in -able have one form for both genders.</li>
<li><b>-ista words keep the same form for men and women:</b> <i>el taxista, la taxista</i>. Words in -ero change: <i>enfermero, enfermera</i>.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Siento mucha tristeza desde el verano.</b><span>I have felt a lot of sadness since the summer.</span></div>
<div class="ex"><b>Tiene debilidad en las piernas.</b><span>She has weakness in her legs.</span></div>
<div class="ex"><b>El tratamiento dura seis meses.</b><span>The treatment lasts six months.</span></div>
<div class="ex"><b>Su comportamiento cambió mucho este año.</b><span>His behavior changed a lot this year.</span></div>
<div class="ex"><b>La preocupación empieza en cuanto me despierto.</b><span>The worry starts as soon as I wake up.</span></div>
<div class="ex"><b>Mi hijo es muy nervioso.</b><span>My son is very nervous.</span></div>
<div class="ex"><b>Este efecto secundario es tolerable para la mayoría.</b><span>This side effect is tolerable for most people.</span></div>
<div class="ex"><b>Mi tío es camionero.</b><span>My uncle is a truck driver.</span></div>
<div class="ex"><b>Mi vecina es taxista.</b><span>My neighbor is a taxi driver.</span></div>
<div class="ex"><b>La fortaleza de su familia ayudó mucho.</b><span>The strength of his family helped a lot.</span></div>
<div class="note"><b>Clinical tip.</b> When a patient says "estoy triste", you can name the feeling with the noun: "¿Desde cuándo siente esa tristeza?". Nouns like <i>tristeza, ansiedad, preocupación, soledad</i> let you ask about duration and strength with <i>mucha</i> and <i>poca</i>.</div>
<h3>Common mistakes</h3>
<p><s>Siento mucho tristeza.</s> → <b>Siento mucha tristeza.</b> Tristeza is feminine, so mucha agrees with it.</p>
<p><s>Mi vecino es taxero.</s> → <b>Mi vecino es taxista.</b> The word for this job ends in -ista.</p>
<p><s>Está tristeza desde ayer.</s> → <b>Está triste desde ayer.</b> After estar you need the adjective triste; tristeza is the noun.</p>`,
  quiz: [
    [`Which suffix turns "limpio" into "limpieza"?`, [`-eza`, `-dad`, `-ción`], 0, `Limpio plus -eza gives limpieza, a feminine noun.`],
    [`Which noun is masculine?`, [`la tristeza`, `el sufrimiento`, `la preocupación`], 1, `Nouns in -miento are masculine.`],
    [`The noun from "débil" is...`, [`debilidad`, `debilmiento`, `debileza`], 0, `The -dad ending makes debilidad.`],
    [`Which word is an adjective meaning "full of nerves"?`, [`nervión`, `nervioso`, `nerviedad`], 1, `-oso makes adjectives meaning full of.`],
    [`Tolerar, plus -able, gives:`, [`tolerero`, `toleramiento`, `tolerable`], 2, `-able gives adjectives meaning "can be done".`],
    [`Which sentence is right?`, [`El tratamiento es largo.`, `La tratamiento es largo.`, `El tratación es largo.`], 0, `Tratamiento is masculine and ends in -miento.`],
    [`Which verb gives the noun "observación"?`, [`observar`, `observir`, `observer`], 0, `-ar verbs form nouns in -ación.`]
  ],
  draft: true
  },
  {
  id: 'review-b2-words', level: 'B2', unit: 'Word building', title: `Review: word building`,
  summary: `Prefixes and suffixes together: how to read, guess and build new words.`,
  review: true,
  body: `<p>Prefixes change the meaning at the front of a word; suffixes change the word class and gender at the end. Put them together and one base word becomes a family: <i>orientar, orientado, desorientado, orientación</i>. Use the table to decode a new word one piece at a time.</p>
<table><tr><th>Piece</th><th>Meaning or job</th><th>Example</th></tr>
<tr><td>des-</td><td>opposite</td><td>desordenado</td></tr>
<tr><td>in- / im- / ir- / il-</td><td>not</td><td>inestable, impaciente, irregular, ilegal</td></tr>
<tr><td>re-</td><td>again</td><td>recaída, reingreso</td></tr>
<tr><td>pre- / sub- / sobre-</td><td>before / under / over</td><td>preexistente, subestimar, sobrecarga</td></tr>
<tr><td>anti- / auto-</td><td>against / self</td><td>antipsicótico, autoestima</td></tr>
<tr><td>-dad / -eza</td><td>noun (f.) from an adjective</td><td>debilidad, tristeza</td></tr>
<tr><td>-ción / -miento</td><td>noun from a verb (f. / m.)</td><td>preocupación, tratamiento</td></tr>
<tr><td>-oso / -able</td><td>adjective</td><td>nervioso, tolerable</td></tr>
<tr><td>-ero / -ista</td><td>person</td><td>camionero, taxista</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>in- changes before b, p, r, l:</b> <i>imposible, irregular, ilegal</i>.</li>
<li><b>des- and in- both mean "not", but each word takes one:</b> <i>desorientado</i>, not <i>inorientado</i>. Learn them with the word.</li>
<li><b>Noun suffixes decide gender:</b> <i>-dad, -ción, -eza</i> are feminine; <i>-miento</i> is masculine.</li>
<li><b>Noun and adjective are different words:</b> <i>tristeza</i> (noun), <i>triste</i> (adjective); <i>ansiedad</i>, <i>ansioso</i>.</li>
<li><b>Not every word that looks built is built.</b> Learn <i>descansar</i> and <i>recibir</i> as whole words.</li></ul>
<h3>Examples</h3>
<div class="ex"><b>Se siente desanimada desde el invierno.</b><span>She has felt discouraged since the winter.</span></div>
<div class="ex"><b>Es imposible concentrarse con tanta ansiedad.</b><span>It is impossible to concentrate with so much anxiety.</span></div>
<div class="ex"><b>El reingreso fue la semana pasada.</b><span>The readmission was last week.</span></div>
<div class="ex"><b>La preocupación constante afecta su descanso.</b><span>The constant worry affects his rest.</span></div>
<div class="ex"><b>Es un efecto secundario tolerable.</b><span>It is a tolerable side effect.</span></div>
<div class="ex"><b>Su autoestima ha mejorado mucho.</b><span>His self-esteem has improved a lot.</span></div>
<div class="ex"><b>Mi hermano es mesero en un restaurante.</b><span>My brother is a waiter in a restaurant.</span></div>
<div class="ex"><b>Siente debilidad en los brazos.</b><span>She feels weakness in her arms.</span></div>
<div class="ex"><b>Mi abuelo es una persona muy optimista.</b><span>My grandfather is a very optimistic person.</span></div>
<div class="ex"><b>El antipsicótico se toma por la noche.</b><span>The antipsychotic is taken at night.</span></div>`,
  quiz: [
    [`What is the opposite of "estable"?`, [`desestable`, `inestable`, `restable`], 1, `In- gives inestable.`],
    [`Which spelling is correct?`, [`inpaciente`, `impaciente`, `impasiente`], 1, `In- becomes im- before p.`],
    [`Which prefix means "self"?`, [`auto-`, `anti-`, `pre-`], 0, `Auto- means self: autoestima.`],
    [`"Ansiedad" is made with -dad. What does -dad usually make?`, [`a feminine noun`, `a verb`, `an adjective`], 0, `-dad makes feminine nouns from adjectives.`],
    [`Which noun is feminine?`, [`el movimiento`, `la debilidad`, `el tratamiento`], 1, `-dad nouns are feminine; -miento nouns are masculine.`],
    [`The prefix des- usually...`, [`makes the word bigger`, `means against`, `reverses or undoes the meaning`], 2, `Des- reverses: confiar, desconfiar.`],
    [`A person who drives a taxi is a...`, [`taxero`, `taxista`, `taxiero`], 1, `Taxi plus -ista gives taxista.`],
    [`"Tratar" becomes the noun...`, [`tratamiento`, `tratación`, `trateza`], 0, `Tratamiento ends in -miento and is masculine.`],
    [`In "antidepresivo", anti- means:`, [`self`, `against`, `again`], 1, `Anti- means against.`],
    [`In "sobrecarga", sobre- means:`, [`under`, `before`, `over or too much`], 2, `Sobre- means over or excess.`],
    [`Which word is an adjective?`, [`tristeza`, `nervioso`, `tratamiento`], 1, `-oso makes adjectives; the other two are nouns.`],
    [`In "preexistente", pre- means:`, [`before`, `against`, `again`], 0, `Pre- means before.`]
  ],
  draft: true
  }
]);
