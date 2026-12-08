/* Lessons, part 9: A2 units "Pronouns in practice" and "Telling a story" (release 0.13.0, pass 13, agent a2a).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'A2', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   No `after` field: the main session orders the lessons. 8 lessons: double-object-pronouns, pronoun-placement, prepositional-pronouns, review-a2-pronouns,
   preterite-stem-changing, past-progressive, past-time-markers, review-a2-story.
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p> (not on reviews).
   Quiz items: 7 per lesson, 12 for a review. Exactly one right answer each.
   Ids are permanent: do not rename or reorder them after release (append only). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'double-object-pronouns', level: 'A2', unit: 'Pronouns in practice', title: `Double object pronouns: se lo, me la`,
  summary: `Use two pronouns together (me lo, se la) and remember that le and les become se.`,
  body: `<p>Patients often answer with two small words: <i>Me lo dieron. Se la di.</i> One word is the person (indirect object) and the other is the thing (direct object). If you can read them, you know who gave what to whom. You already know <i>lo, la, los, las</i> and <i>me, te, le, nos, les</i> from the lessons on direct and indirect object pronouns. Here you put them together.</p>
<h3>The order is fixed</h3>
<p>The person comes first, then the thing: <b>person + thing + verb</b>. Never the other way round.</p>
<table><tr><th>Person</th><th>+ lo / la / los / las</th><th>Example</th></tr><tr><td>me</td><td>me lo, me la, me los, me las</td><td>Me la recetaron.</td></tr><tr><td>te (tú)</td><td>te lo, te la, te los, te las</td><td>Te los mandé.</td></tr><tr><td>le, les (usted, él, ella, ustedes, ellos)</td><td>se lo, se la, se los, se las</td><td>Se lo expliqué.</td></tr><tr><td>nos</td><td>nos lo, nos la, nos los, nos las</td><td>Nos las dieron.</td></tr></table>
<h3>Le and les become se</h3>
<p>Two pronouns that start with l do not sit together in Spanish. <i>Le lo</i> and <i>les la</i> become <b>se lo</b> and <b>se la</b>. The <i>se</i> can mean to you (usted), to him, to her or to them. The context, or a clarifier like <i>a usted</i>, <i>a él</i> or <i>a ellos</i>, tells you which.</p>
<p>The second pronoun matches the thing, not the person: <i>la receta → la</i>, <i>los resultados → los</i>, even if the person is a woman or a group.</p>
<h3>Verbs you will use with it</h3>
<ul><li><b>dar, entregar, mandar, traer:</b> <i>Se la entregué a la enfermera.</i></li><li><b>explicar, decir, repetir:</b> <i>Se lo expliqué a su hija.</i></li><li><b>recetar, prestar, devolver, pedir:</b> <i>Me lo recetó el doctor.</i></li></ul>
<p>With an infinitive or a gerund the pair goes before the first verb or is attached to the end, and then it needs a written accent: <i>Se lo voy a decir</i> or <i>Voy a decírselo</i>. The lesson on pronoun placement covers this.</p>
<h3>In use</h3>
<div class="ex"><b>¿Le dio la pastilla a su papá? Sí, se la di esta mañana.</b><span>Did you give the pill to your dad? Yes, I gave it to him this morning.</span></div>
<div class="ex"><b>La doctora Navarro me lo recetó la semana pasada.</b><span>Dr. Navarro prescribed it to me last week.</span></div>
<div class="ex"><b>¿Quién le explicó los resultados? Me los explicó la enfermera Ana.</b><span>Who explained the results to you? Nurse Ana explained them to me.</span></div>
<div class="ex"><b>Si necesita otra cobija, se la traigo enseguida.</b><span>If you need another blanket, I will bring it to you right away.</span></div>
<div class="ex"><b>Voy a explicárselo otra vez.</b><span>I am going to explain it to you again.</span></div>
<div class="ex"><b>Mi hermana me prestó el carro y se lo devolví hoy.</b><span>My sister lent me the car and I gave it back to her today.</span></div>
<div class="ex"><b>Pedí los resultados y me los dieron hoy.</b><span>I asked for the results and they gave them to me today.</span></div>
<div class="ex"><b>Nos explicaron el plan, pero no lo entendimos bien.</b><span>They explained the plan to us, but we did not understand it well.</span></div>
<div class="ex"><b>Mateo, ¿te lo dio tu mamá?</b><span>Mateo, did your mom give it to you?</span></div>
<div class="ex"><b>Ya se lo dije a su familia.</b><span>I already told your family.</span></div>
<div class="note">Clinical tip: <i>se lo</i> hides the person. If a patient says <i>Se lo di</i>, ask <i>¿A quién se lo dio?</i> and <i>¿Qué le dio?</i> before you chart it. When you speak, add the person once: <i>Se la di a su esposa</i>.</div>
<h3>Common mistakes</h3>
<p><s>Le la di.</s> → <b>Se la di.</b> Le and les always become se before lo, la, los and las.</p>
<p><s>Lo me dio.</s> → <b>Me lo dio.</b> The person (me, te, se, nos) comes first and the thing (lo, la, los, las) second.</p>
<p><s>Las pastillas, se lo di.</s> → <b>Las pastillas, se las di.</b> The second pronoun matches the thing given (las pastillas), not the person who got it.</p>`,
  quiz: [
    [`¿Le dio la receta al paciente? Sí, ___ di.`, [`le la`, `se la`, `se lo`, `la se`], 1, `Le becomes se before la, and la stands for la receta.`],
    [`¿Quién te explicó los resultados? ___ explicó el doctor.`, [`Me los`, `Los me`, `Me lo`, `Se los`], 0, `The person comes first (me) and los matches los resultados.`],
    [`Which sentence is correct?`, [`Le lo expliqué.`, `Lo le expliqué.`, `Se lo expliqué.`, `Se le expliqué.`], 2, `Le becomes se before lo: se lo expliqué.`],
    [`Quiero ___ a su familia. (decir + se + lo)`, [`decirlo se`, `decir se lo`, `se decirlo`, `decírselo`], 3, `Attached to the infinitive, the order stays (se, then lo) and the word needs an accent: decírselo.`],
    [`Mateo, ¿tu mamá te dio el celular? Sí, ___ dio.`, [`lo me`, `me lo`, `me la`, `te lo`], 1, `The person is me and el celular is masculine, so me lo.`],
    [`Las pastillas, ya se ___ di a su hija.`, [`las`, `la`, `los`, `lo`], 0, `The thing given is las pastillas, so the second pronoun is las.`],
    [`Nos explicaron el plan. ___ explicaron ayer.`, [`Nos le`, `Se lo`, `Nos lo`, `Lo nos`], 2, `Nos (person) comes first, then lo for el plan.`]
  ],
  draft: true
  },
  {
  id: 'pronoun-placement', level: 'A2', unit: 'Pronouns in practice', title: `Where the pronoun goes, and the accent`,
  summary: `Put the pronoun before the verb or attach it, and know when attaching adds a written accent.`,
  body: `<p>Spanish pronouns are flexible. The same sentence can be <i>La voy a tomar</i> or <i>Voy a tomarla</i>. Both are correct and both mean "I am going to take it." Where you put the pronoun changes the spelling, and that is what patients and charts show. The words for it are in the lessons on direct and indirect object pronouns. This lesson is only about position.</p>
<h3>Three rules</h3>
<table><tr><th>Verb form</th><th>Pronoun goes</th><th>Example</th></tr><tr><td>Conjugated verb</td><td>before it</td><td>La tomo. No la tomé.</td></tr><tr><td>Infinitive after another verb</td><td>before the first verb, or attached</td><td>La voy a tomar. / Voy a tomarla.</td></tr><tr><td>Gerund after estar</td><td>before estar, or attached</td><td>La estoy tomando. / Estoy tomándola.</td></tr><tr><td>Affirmative command</td><td>attached, always</td><td>Tómela. Dígame.</td></tr><tr><td>Negative command</td><td>before the verb, separate</td><td>No la tome. No me diga.</td></tr></table>
<p>Never put the pronoun between the two verbs: <i>voy la a tomar</i> and <i>estoy la tomando</i> are wrong. For more on negative commands see the lesson on negative commands with pronouns.</p>
<h3>The accent mark</h3>
<p>When you attach a pronoun, the stress of the verb does not move, so you may need to write an accent to keep it.</p>
<ul><li><b>Commands:</b> <i>tome → tómela, diga → dígame, siéntese</i>. Almost always an accent.</li><li><b>Gerunds:</b> <i>tomando → tomándola, dando → dándole</i>. Always an accent.</li><li><b>Infinitives:</b> one pronoun needs no accent (<i>tomarla, verlo</i>). Two pronouns need one (<i>decírselo, dármelo</i>).</li></ul>
<h3>In use</h3>
<div class="ex"><b>La voy a tomar por la noche.</b><span>I am going to take it at night.</span></div>
<div class="ex"><b>Voy a tomarla por la noche.</b><span>I am going to take it at night.</span></div>
<div class="ex"><b>Las estoy tomando con comida.</b><span>I am taking them with food.</span></div>
<div class="ex"><b>Estoy tomándolas con comida.</b><span>I am taking them with food.</span></div>
<div class="ex"><b>Tómela con un vaso de agua.</b><span>Take it with a glass of water.</span></div>
<div class="ex"><b>No la tome con alcohol.</b><span>Do not take it with alcohol.</span></div>
<div class="ex"><b>Siéntese, por favor.</b><span>Please sit down.</span></div>
<div class="ex"><b>Dígame qué siente.</b><span>Tell me what you feel.</span></div>
<div class="ex"><b>Déjeme explicárselo.</b><span>Let me explain it to you.</span></div>
<div class="ex"><b>¿Puede ayudarme con esto?</b><span>Can you help me with this?</span></div>
<div class="ex"><b>Necesito verlo mañana, Don Chuy.</b><span>I need to see you tomorrow, Don Chuy.</span></div>
<div class="note">Clinical tip: instructions on a pill bottle or discharge sheet use the attached form: <i>Tómela, Guárdela, Llámenos</i>. If you know that pattern, you can read them aloud. The accent tells you where to stress the word, so say <i>TÓmela</i>.</div>
<h3>Common mistakes</h3>
<p><s>Tomela con agua.</s> → <b>Tómela con agua.</b> Adding a pronoun to a command keeps the stress on the same syllable, so it needs a written accent.</p>
<p><s>Estoy la tomando.</s> → <b>La estoy tomando.</b> The pronoun goes before estoy or is attached to the gerund (estoy tomándola), never between them.</p>
<p><s>No tómela con alcohol.</s> → <b>No la tome con alcohol.</b> In a negative command the pronoun goes before the verb as a separate word.</p>`,
  quiz: [
    [`Which one says "Take it (la pastilla) now" to an adult patient?`, [`La tome ahora.`, `Tómela ahora.`, `Tomela ahora.`, `Tómala ahora.`], 1, `An affirmative usted command takes the pronoun attached, with an accent: tómela. Tómala is the tú form.`],
    [`Las pastillas son nuevas. Estoy ___ con comida.`, [`las tomando`, `tomandolas`, `tomándolas`, `tomando las`], 2, `Attached to a gerund, the pronoun needs an accent: tomándolas.`],
    [`Voy a ___ mañana. (llamar + lo)`, [`llamarlo`, `lo llamar`, `llamar lo`, `llamárlo`], 0, `One pronoun attached to an infinitive needs no accent: llamarlo.`],
    [`No ___ con alcohol. (negative command, la pastilla)`, [`tómela`, `tome la`, `la tome`, `tomela`], 2, `A negative command puts the pronoun before the verb: no la tome.`],
    [`Which sentence is correct?`, [`Dígame, ¿qué siente?`, `Digame, ¿qué siente?`, `Díga me, ¿qué siente?`], 0, `The pronoun attaches to the command and the accent stays on the stressed syllable: dígame.`],
    [`Déjeme ___. (explicar + se + lo)`, [`explicarselo`, `explicárselo`, `explicarlose`, `se lo explicar`], 1, `Two pronouns on an infinitive need an accent: explicárselo.`],
    [`Which sentence is correct?`, [`Voy lo a tomar.`, `Lo voy tomar.`, `Voy a tomarlo.`, `Voy a lo tomar.`], 2, `The pronoun goes before the first verb (lo voy a tomar) or attached to the infinitive (voy a tomarlo).`]
  ],
  draft: true
  },
  {
  id: 'prepositional-pronouns', level: 'A2', unit: 'Pronouns in practice', title: `Pronouns after prepositions: para mí, conmigo`,
  summary: `Say para mí, con usted, conmigo and sin ella, and use a mí me to make a feeling clear.`,
  body: `<p>After a preposition (<i>para, con, de, sin, a, por</i>) Spanish uses its own set of pronouns. Most are the same as the subject pronouns. Only two are new: <b>mí</b> and <b>ti</b>. Patients use them to talk about who something is for, who they are with and who they miss.</p>
<table><tr><th>Person</th><th>After a preposition</th><th>With con</th></tr><tr><td>I</td><td>mí</td><td>conmigo</td></tr><tr><td>you (tú)</td><td>ti</td><td>contigo</td></tr><tr><td>you (usted)</td><td>usted</td><td>con usted</td></tr><tr><td>he, she</td><td>él, ella</td><td>con él, con ella</td></tr><tr><td>we</td><td>nosotros</td><td>con nosotros</td></tr><tr><td>you (ustedes), they</td><td>ustedes, ellos, ellas</td><td>con ustedes, con ellos</td></tr></table>
<h3>Things to remember</h3>
<ul><li><b>mí has an accent</b> to tell it from <i>mi</i> (my): <i>para mí</i> but <i>mi casa</i>. <i>Ti</i> never has an accent.</li><li><b>con + mí = conmigo</b> and <b>con + ti = contigo</b>. Never <i>con mí</i> or <i>con ti</i>.</li><li><b>After entre, yo and tú are used:</b> <i>entre usted y yo</i>, <i>entre tú y yo</i>.</li><li><b>A mí me, a usted le</b> repeat the person to make it clear or to contrast. They are not new meaning: <i>A mí me duele la espalda</i> (the lesson on gustar and doler).</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Quiere que su hermana venga con usted?</b><span>Do you want your sister to come with you?</span></div>
<div class="ex"><b>Esta cita es para usted, Doña Rosa.</b><span>This appointment is for you, Doña Rosa.</span></div>
<div class="ex"><b>Para mí, la noche es lo más difícil.</b><span>For me, the night is the hardest part.</span></div>
<div class="ex"><b>¿Quiere hablar conmigo a solas?</b><span>Do you want to talk with me alone?</span></div>
<div class="ex"><b>Esto queda entre usted y yo, salvo si hay peligro.</b><span>This stays between you and me, unless there is danger.</span></div>
<div class="ex"><b>Sin ella, la casa está muy vacía.</b><span>Without her, the house is very empty.</span></div>
<div class="ex"><b>Camila, ¿quieres sentarte conmigo?</b><span>Camila, do you want to sit with me?</span></div>
<div class="ex"><b>Mateo, esto es para ti.</b><span>Mateo, this is for you.</span></div>
<div class="ex"><b>A mí me da miedo salir, pero a mi esposo no le molesta.</b><span>I am afraid to go out, but it does not bother my husband.</span></div>
<div class="ex"><b>¿Eso le preocupa a usted o a su esposo?</b><span>Does that worry you or your husband?</span></div>
<div class="ex"><b>Yo voy con usted a la sala.</b><span>I will go with you to the day room.</span></div>
<div class="note">Clinical tip: the promise of confidentiality is often said with <i>entre nosotros</i> or <i>entre usted y yo</i>. Be honest about the limits: <i>Esto queda entre usted y yo, salvo si hay peligro para usted o para otra persona.</i></div>
<h3>Common mistakes</h3>
<p><s>Vino con mí.</s> → <b>Vino conmigo.</b> The preposition con joins mí into one word, conmigo; with ti it is contigo.</p>
<p><s>Esto es para yo.</s> → <b>Esto es para mí.</b> After a preposition you use mí, not yo.</p>
<p><s>Esto queda entre mí y usted.</s> → <b>Esto queda entre usted y yo.</b> After entre you use yo and tú, not mí and ti.</p>`,
  quiz: [
    [`¿Quiere que su esposo vaya ___?`, [`con tú`, `con usted`, `con le`, `con se`], 1, `The pronoun for usted after a preposition is usted.`],
    [`Doctora, ¿puede hablar ___ un momento?`, [`con yo`, `con mí`, `con me`, `conmigo`], 3, `Con plus mí becomes conmigo.`],
    [`Esta medicina es para ___.`, [`yo`, `me`, `mí`, `mi`], 2, `After para the pronoun is mí, with an accent.`],
    [`Mateo, esto es para ___.`, [`ti`, `tú`, `te`, `tí`], 0, `After a preposition tú becomes ti, with no accent.`],
    [`Esto queda entre usted y ___.`, [`mí`, `me`, `yo`, `mi`], 2, `After entre the subject form yo is used.`],
    [`Camila, voy a estar ___ todo el tiempo.`, [`contigo`, `con ti`, `con tú`, `con te`], 0, `Con plus ti becomes contigo.`],
    [`A ___ me duele la cabeza, pero a mi esposo no.`, [`yo`, `mí`, `me`, `mi`], 1, `A mí me repeats the person for emphasis; after a it is mí.`]
  ],
  draft: true
  },
  {
  id: 'review-a2-pronouns', level: 'A2', unit: 'Pronouns in practice', title: `Review: pronouns in practice`,
  summary: `Mix double pronouns, pronoun position and pronouns after prepositions in one review.`,
  body: `<p>This review puts together the three lessons of the unit. When you hear a short answer full of small words, work from the verb outward: who did it, what was it and for whom.</p>
<h3>Summary</h3>
<table><tr><th>Topic</th><th>Rule</th><th>Example</th></tr><tr><td>Double pronouns</td><td>person first, thing second; le and les become se</td><td>Se la di. Me lo dieron.</td></tr><tr><td>Position</td><td>before the conjugated verb or attached to infinitive, gerund or command</td><td>La voy a tomar. Voy a tomarla. Tómela.</td></tr><tr><td>Negative command</td><td>pronoun before the verb</td><td>No la tome.</td></tr><tr><td>Accent</td><td>attached to a command or gerund: yes; to an infinitive: only with two pronouns</td><td>tómela, tomándola, decírselo</td></tr><tr><td>After a preposition</td><td>mí, ti, usted, él; conmigo, contigo</td><td>para mí, con usted, entre usted y yo</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Le la / le lo:</b> always <i>se la, se lo</i>.</li><li><b>Wrong second pronoun:</b> it matches the thing (<i>las pastillas → las</i>), not the person.</li><li><b>Pronoun in the middle:</b> <i>voy la a tomar</i> is wrong; <i>la voy a tomar</i> and <i>voy a tomarla</i> are right.</li><li><b>Missing accent:</b> <i>tomela</i> and <i>tomandola</i> need <i>tómela</i> and <i>tomándola</i>.</li><li><b>Con mí / con ti:</b> they are <i>conmigo</i> and <i>contigo</i>.</li><li><b>Para yo / entre mí y usted:</b> use <i>para mí</i> and <i>entre usted y yo</i>.</li></ul>
<h3>Mixed practice</h3>
<div class="ex"><b>¿Les dio el medicamento a los niños? Sí, se lo di antes de dormir.</b><span>Did you give the children the medicine? Yes, I gave it to them before bed.</span></div>
<div class="ex"><b>La doctora Navarro me lo explicó con calma.</b><span>Dr. Navarro explained it to me calmly.</span></div>
<div class="ex"><b>Voy a llamarla mañana, Doña Carmen.</b><span>I will call you tomorrow, Doña Carmen.</span></div>
<div class="ex"><b>No lo tome con el estómago vacío.</b><span>Do not take it on an empty stomach.</span></div>
<div class="ex"><b>Tómelo después de comer.</b><span>Take it after eating.</span></div>
<div class="ex"><b>Esa cita es para usted, no para mí.</b><span>That appointment is for you, not for me.</span></div>
<div class="ex"><b>¿Puedo hablar con usted a solas?</b><span>May I talk with you alone?</span></div>
<div class="ex"><b>Se lo voy a mandar a su farmacia.</b><span>I will send it to your pharmacy.</span></div>
<div class="ex"><b>Dígamelo cuando se sienta listo.</b><span>Tell me when you feel ready.</span></div>
<div class="note">Clinical tip: when a patient answers with only pronouns (<i>Sí, se las di</i>), ask again with nouns: <i>¿Qué le dio, y a quién?</i> One short question prevents a charting error.</div>`,
  quiz: [
    [`Le di la receta a Lupe. Short answer: ___ di.`, [`Se la`, `Le la`, `La se`, `Se lo`], 0, `Le becomes se before la, and la stands for la receta.`],
    [`Mi hija me da las pastillas. Short answer (to me): Mi hija ___ da.`, [`me los`, `me las`, `las me`, `se las`], 1, `Me (to me) comes first, then las for las pastillas.`],
    [`Which one says "Take it (la pastilla) with water" to an adult?`, [`La tome con agua.`, `Tomela con agua.`, `Tómela con agua.`, `Tómala con agua.`], 2, `An affirmative usted command attaches the pronoun and keeps an accent: tómela.`],
    [`Estoy ___ ahora. (tomar + lo)`, [`tomarlo`, `tomando lo`, `tomándolo`, `lo tomando`], 2, `Attached to a gerund, the pronoun needs an accent: tomándolo.`],
    [`Which one says "Do not take it (el medicamento) with alcohol"?`, [`No tómelo con alcohol.`, `No lo tome con alcohol.`, `No tome lo con alcohol.`, `No tomelo con alcohol.`], 1, `A negative command keeps the pronoun before the verb: no lo tome.`],
    [`Este turno es para ___.`, [`yo`, `mi`, `me`, `mí`], 3, `After para the pronoun is mí.`],
    [`¿Puede venir ___?`, [`con yo`, `con mí`, `con me`, `conmigo`], 3, `Con plus mí becomes conmigo.`],
    [`Esto queda entre tú y ___.`, [`mí`, `me`, `yo`, `mi`], 2, `After entre, yo and tú are used.`],
    [`Voy a ___ ahora. (explicar + se + lo)`, [`explicárselo`, `explicarselo`, `explicarlose`, `explicar selo`], 0, `Two attached pronouns need an accent: explicárselo.`],
    [`Se ___ expliqué a los pacientes. (las reglas)`, [`lo`, `la`, `las`, `los`], 2, `The second pronoun matches the thing: las reglas.`],
    [`Don Chuy preguntó por los resultados y el doctor ___ explicó.`, [`se los`, `se lo`, `le los`, `los se`], 0, `Le becomes se, and los stands for los resultados.`],
    [`Mateo, ¿puedo sentarme ___?`, [`con ti`, `contigo`, `con tú`, `conmigo`], 1, `Con plus ti becomes contigo.`]
  ],
  draft: true,
  review: true
  },
  {
  id: 'preterite-stem-changing', level: 'A2', unit: 'Telling a story', title: `Preterite: stem-changing -ir verbs (pidió, durmió)`,
  summary: `Only -ir verbs change their stem in the preterite, and only in the usted, él, ella and ustedes forms.`,
  body: `<p>In the present, many verbs change their stem (<i>pido, duermo, siento</i>). In the preterite most of them do not. The exception is the group of <b>-ir</b> verbs: they change in two forms only. Patients use these verbs all the time to tell what happened: <i>pidió ayuda, se sintió mal, no durmió</i>. For regular endings see the lesson on the regular preterite.</p>
<h3>The change</h3>
<table><tr><th></th><th>pedir (e → i)</th><th>dormir (o → u)</th></tr><tr><td>yo</td><td>pedí</td><td>dormí</td></tr><tr><td>usted / él / ella</td><td>p<b>i</b>dió</td><td>d<b>u</b>rmió</td></tr><tr><td>tú</td><td>pediste</td><td>dormiste</td></tr><tr><td>nosotros</td><td>pedimos</td><td>dormimos</td></tr><tr><td>ustedes / ellos</td><td>p<b>i</b>dieron</td><td>d<b>u</b>rmieron</td></tr></table>
<p>So the change happens in the third person (singular and plural) only. Yo, tú and nosotros keep the plain stem.</p>
<h3>Verbs you will use</h3>
<ul><li><b>e → i:</b> <i>pedir (pidió), servir (sirvió), seguir (siguió), repetir (repitió), vestirse (se vistió), conseguir (consiguió)</i></li><li><b>e/ie → i:</b> <i>sentir (sintió), preferir (prefirió), mentir (mintió), divertirse (se divirtió)</i></li><li><b>o → u:</b> <i>dormir (durmió), dormirse (se durmió)</i></li></ul>
<p>Stem-changing <b>-ar and -er</b> verbs do not change: <i>pensó, volvió, empezó, encontró</i>. Only -ir verbs do.</p>
<h3>In use</h3>
<div class="ex"><b>¿Qué pidió para el desayuno?</b><span>What did you order for breakfast?</span></div>
<div class="ex"><b>Mi hijo se durmió a las dos de la mañana.</b><span>My son fell asleep at two in the morning.</span></div>
<div class="ex"><b>¿Qué sintió cuando escuchó la noticia?</b><span>What did you feel when you heard the news?</span></div>
<div class="ex"><b>Ayer prefirió quedarse en su cuarto.</b><span>Yesterday he preferred to stay in his room.</span></div>
<div class="ex"><b>Las enfermeras sirvieron la cena a las seis.</b><span>The nurses served dinner at six.</span></div>
<div class="ex"><b>El doctor repitió las instrucciones dos veces.</b><span>The doctor repeated the instructions twice.</span></div>
<div class="ex"><b>Mi mamá siguió el tratamiento hasta el final.</b><span>My mom followed the treatment to the end.</span></div>
<div class="ex"><b>Mis hijos se vistieron solos esta mañana.</b><span>My children got dressed on their own this morning.</span></div>
<div class="ex"><b>Yo pedí un vaso de agua, pero no me lo trajeron.</b><span>I asked for a glass of water, but they did not bring it to me.</span></div>
<div class="ex"><b>Se sintió mal y pidió ayuda.</b><span>He felt ill and asked for help.</span></div>
<div class="ex"><b>Nosotros pedimos la cena a las seis.</b><span>We ordered dinner at six.</span></div>
<div class="note">Clinical tip: a patient who says <i>no durmió</i> about someone else gives you the third-person form. Check who: <i>¿Quién no durmió, usted o su hijo?</i> Then ask <i>¿Cuántas horas durmió?</i> to get a number.</div>
<h3>Common mistakes</h3>
<p><s>Yo pidí un vaso de agua.</s> → <b>Yo pedí un vaso de agua.</b> The yo form keeps the plain stem; only usted, él, ella, ustedes and ellos change.</p>
<p><s>Ellos dormieron mal.</s> → <b>Ellos durmieron mal.</b> In the ustedes and ellos form of dormir, the o changes to u.</p>
<p><s>Mi hermana sentió mucho dolor.</s> → <b>Mi hermana sintió mucho dolor.</b> Sentir changes e to i in the third person of the preterite: sintió.</p>`,
  quiz: [
    [`Ayer mi papá ___ más medicina.`, [`pedió`, `pidió`, `pedí`, `pide`], 1, `The third person of pedir changes e to i: pidió.`],
    [`Yo ___ un vaso de agua.`, [`pidí`, `pedió`, `pedí`, `pidieron`], 2, `The yo form does not change: pedí.`],
    [`Las enfermeras ___ la cena.`, [`sirvieron`, `servieron`, `sirvió`, `servió`], 0, `Servir changes e to i in the ellas form: sirvieron.`],
    [`Después de la caída, ¿cómo se ___ usted?`, [`sintió`, `sentió`, `sentí`, `sentimos`], 0, `The usted form of sentir is sintió.`],
    [`Nosotros ___ la cena a las seis. (pedir)`, [`pidimos`, `pedimos`, `pidemos`, `pedamos`], 1, `Nosotros does not change the stem: pedimos.`],
    [`Mi hijo ___ muy tarde anoche. (dormirse)`, [`se dormió`, `se dormieron`, `se durmió`, `me dormí`], 2, `Third person singular of dormir: durmió, so se durmió.`],
    [`Which verb does NOT change its stem in the preterite?`, [`pensar`, `pedir`, `sentir`, `dormir`], 0, `Only -ir verbs change; pensar is an -ar verb: pensó.`]
  ],
  draft: true
  },
  {
  id: 'past-progressive', level: 'A2', unit: 'Telling a story', title: `Past progressive: estaba durmiendo cuando…`,
  summary: `Say what was in progress at a moment in the past, and what interrupted it.`,
  body: `<p>The past progressive is <b>estaba + gerund</b>. It is the past of <i>estoy tomando</i>. It describes an action that was in progress at one moment, often the moment something else happened. In a history it answers <i>¿Qué estaba haciendo cuando…?</i> That question helps you place a panic attack, a fall or a first voice in its setting. For the gerund itself see the lesson on the present progressive.</p>
<table><tr><th>Person</th><th>estar (imperfect)</th><th>Example</th></tr><tr><td>yo, usted, él, ella</td><td>estaba</td><td>Estaba durmiendo.</td></tr><tr><td>tú</td><td>estabas</td><td>¿Qué estabas haciendo?</td></tr><tr><td>nosotros</td><td>estábamos</td><td>Estábamos comiendo.</td></tr><tr><td>ustedes, ellos</td><td>estaban</td><td>Estaban jugando.</td></tr></table>
<h3>The two-part story</h3>
<p>The usual pattern is a background action in the past progressive (or imperfect) and a sudden event in the preterite, joined with <b>cuando</b> or <b>mientras</b>:</p>
<ul><li><b>Estaba durmiendo cuando oí un ruido.</b> Long action in progress + the event that cut in.</li><li><b>Mientras yo cocinaba, mi hijo estaba haciendo la tarea.</b> Two actions in progress at the same time.</li></ul>
<h3>Past progressive or imperfect?</h3>
<p>Often both work: <i>Dormía</i> and <i>estaba durmiendo</i> are both heard. The progressive puts the stress on "right then, in the middle of it." For habits (<i>Antes dormía bien</i>), use the imperfect only. Do not use the progressive for <i>ser, tener, ir</i> or <i>venir</i>. Gerunds: <i>durmiendo, pidiendo, sintiendo, leyendo, oyendo</i>. With a pronoun: <i>me estaba bañando</i> or <i>estaba bañándome</i>.</p>
<h3>In use</h3>
<div class="ex"><b>¿Qué estaba haciendo cuando empezó el dolor?</b><span>What were you doing when the pain started?</span></div>
<div class="ex"><b>Estaba durmiendo cuando oí un ruido.</b><span>I was sleeping when I heard a noise.</span></div>
<div class="ex"><b>Mi esposo estaba manejando cuando se sintió mareado.</b><span>My husband was driving when he felt dizzy.</span></div>
<div class="ex"><b>Estaba viendo la tele cuando oí las voces.</b><span>I was watching TV when I heard the voices.</span></div>
<div class="ex"><b>¿Estaba tomando algún medicamento en ese momento?</b><span>Were you taking any medication at that time?</span></div>
<div class="ex"><b>Mis hijos estaban jugando afuera cuando llegó la ambulancia.</b><span>My children were playing outside when the ambulance arrived.</span></div>
<div class="ex"><b>Anoche, a las diez, yo estaba leyendo en mi cuarto.</b><span>Last night at ten, I was reading in my room.</span></div>
<div class="ex"><b>Mientras mi mamá estaba cocinando, yo estaba haciendo la tarea.</b><span>While my mom was cooking, I was doing my homework.</span></div>
<div class="ex"><b>Me estaba vistiendo cuando sonó el teléfono.</b><span>I was getting dressed when the phone rang.</span></div>
<div class="ex"><b>Estábamos comiendo cuando llegó mi hermano.</b><span>We were eating when my brother arrived.</span></div>
<div class="note">Clinical tip: the question <i>¿Qué estaba haciendo cuando empezó?</i> is open and neutral. Add <i>¿Con quién estaba?</i> and <i>¿Dónde estaba?</i> to get the setting without leading the patient.</div>
<h3>Common mistakes</h3>
<p><s>Estaba dormiendo cuando sonó el teléfono.</s> → <b>Estaba durmiendo cuando sonó el teléfono.</b> The gerund of dormir changes o to u: durmiendo.</p>
<p><s>Estaban jugar cuando llegué.</s> → <b>Estaban jugando cuando llegué.</b> After estaba or estaban you need a gerund (-ando, -iendo), not an infinitive.</p>
<p><s>Yo estaban comiendo cuando llamó.</s> → <b>Yo estaba comiendo cuando llamó.</b> Estaba agrees with the subject: yo estaba, ellos estaban.</p>`,
  quiz: [
    [`Cuando llegó la enfermera, yo ___ durmiendo.`, [`estoy`, `estaban`, `estaba`, `estaré`], 2, `A past action in progress: yo estaba durmiendo.`],
    [`Ellos ___ cenando cuando llamé.`, [`estaba`, `estaban`, `estábamos`, `estuvo`], 1, `Ellos takes estaban.`],
    [`Estaba ___ cuando empezó el dolor. (manejar)`, [`manejando`, `manejar`, `manejado`, `manejó`], 0, `After estaba you need the gerund: manejando.`],
    [`Mi hijo estaba ___ agua cuando entré. (pedir)`, [`pedindo`, `pediendo`, `pidiendo`, `pedido`], 2, `Pedir changes e to i in the gerund: pidiendo.`],
    [`Which sentence says "I was getting dressed when the phone rang"?`, [`Estaba me vistiendo cuando sonó el teléfono.`, `Me estaba vestiendo cuando sonó el teléfono.`, `Me estaba vistiendo cuando sonó el teléfono.`], 2, `The pronoun goes before estaba, and the gerund of vestirse is vistiendo.`],
    [`¿Qué ___ haciendo usted a las nueve de la noche?`, [`estaba`, `estuvo`, `estaban`, `estoy`], 0, `Usted takes estaba.`],
    [`Which is the gerund of oír?`, [`oiendo`, `oyendo`, `oído`], 1, `Between vowels the i becomes y: oyendo.`]
  ],
  draft: true
  },
  {
  id: 'past-time-markers', level: 'A2', unit: 'Telling a story', title: `Time words for a story: anoche, hace dos días, de repente`,
  summary: `Place events on a timeline with anoche, hace, de repente, luego, ya, todavía no and al principio.`,
  body: `<p>A good history is a timeline. Patients help you with small time words that tell you when something happened and in what order. This lesson collects the ones you will hear most. The lesson on past timelines gave you the idea, and the lesson on hace and desde covers <i>desde hace</i> for what is still going on. Here we look at the markers for finished events.</p>
<h3>When</h3>
<table><tr><th>Marker</th><th>Meaning</th></tr><tr><td>anoche</td><td>last night</td></tr><tr><td>ayer, anteayer</td><td>yesterday, the day before yesterday</td></tr><tr><td>la semana pasada, el mes pasado, el año pasado</td><td>last week, last month, last year</td></tr><tr><td>hace dos días, hace un mes</td><td>two days ago, a month ago (hace + amount of time)</td></tr></table>
<h3>In what order</h3>
<ul><li><b>al principio / al final:</b> at first, in the end.</li><li><b>primero, luego, después, entonces:</b> first, then, afterwards, so.</li><li><b>de repente, de pronto:</b> suddenly.</li><li><b>ya:</b> already (<i>Ya tomé la pastilla</i>). <b>todavía no, aún no:</b> not yet (<i>Todavía no he desayunado</i>).</li></ul>
<p>Watch the pair <b>ya no</b> and <b>todavía no</b>. <i>Ya no</i> means "no longer"; <i>todavía no</i> means "not yet." <i>Hace</i> comes before the amount of time: <i>hace dos días</i>. Mexican Spanish often uses the preterite for recent events (<i>Ya tomé la pastilla</i>) where other regions use the perfect (<i>Ya he tomado</i>). Both are correct.</p>
<h3>In use</h3>
<div class="ex"><b>Anoche dormí solo tres horas.</b><span>Last night I slept only three hours.</span></div>
<div class="ex"><b>Anteayer me dolió mucho la cabeza.</b><span>The day before yesterday my head hurt a lot.</span></div>
<div class="ex"><b>Hace dos días empecé a sentirme mal.</b><span>Two days ago I started to feel ill.</span></div>
<div class="ex"><b>El mes pasado perdí mi trabajo.</b><span>Last month I lost my job.</span></div>
<div class="ex"><b>Al principio solo tenía insomnio; luego perdí el apetito.</b><span>At first I only had insomnia; then I lost my appetite.</span></div>
<div class="ex"><b>De repente, sentí que no podía respirar.</b><span>Suddenly I felt that I could not breathe.</span></div>
<div class="ex"><b>Luego llamé a mi hermana y me llevó a urgencias.</b><span>Then I called my sister and she took me to the ER.</span></div>
<div class="ex"><b>Al final, mi esposo me convenció de venir.</b><span>In the end, my husband convinced me to come.</span></div>
<div class="ex"><b>¿Ya tomó la pastilla de la mañana?</b><span>Have you already taken the morning pill?</span></div>
<div class="ex"><b>Todavía no he desayunado.</b><span>I have not had breakfast yet.</span></div>
<div class="ex"><b>Primero fuimos a la farmacia y después al banco.</b><span>First we went to the pharmacy and then to the bank.</span></div>
<div class="note">Clinical tip: to build the timeline of an admission, ask in order: <i>¿Cuándo empezó? ¿Qué pasó después? ¿Qué pasó al final?</i> Write down the marker the patient uses (anoche, hace dos días) and convert it to a date in your note.</div>
<h3>Common mistakes</h3>
<p><s>El semana pasada me sentí mal.</s> → <b>La semana pasada me sentí mal.</b> Semana is feminine, so la semana pasada.</p>
<p><s>Ya no he tomado la pastilla.</s> → <b>Todavía no he tomado la pastilla.</b> Ya no means "no longer"; for "not yet" use todavía no.</p>
<p><s>Dos días hace empecé a sentirme mal.</s> → <b>Hace dos días empecé a sentirme mal.</b> Hace comes before the amount of time.</p>`,
  quiz: [
    [`___ sentí que no podía respirar. (suddenly)`, [`De repente`, `Al principio`, `Todavía no`, `Anteayer`], 0, `De repente means suddenly.`],
    [`Empecé a sentirme mal ___ dos días.`, [`desde`, `hace`, `por`, `antes`], 1, `Hace plus an amount of time means "ago".`],
    [`¿Ya tomó la pastilla? No, ___ no la tomé.`, [`ya`, `luego`, `todavía`, `antes`], 2, `Todavía no means "not yet".`],
    [`Which one means "the day before yesterday"?`, [`anteayer`, `anoche`, `ayer`, `mañana`], 0, `Anteayer is two days ago.`],
    [`Ayer no comí nada y ___ me sentí débil. (then)`, [`anteayer`, `al principio`, `luego`], 2, `Luego means "then", the next step in the story.`],
    [`___, solo tenía insomnio. Después perdí el apetito. (at first)`, [`Al final`, `Al principio`, `De repente`, `Todavía no`], 1, `Al principio means at first.`],
    [`Which means "last week"?`, [`la semana pasada`, `el semana pasada`, `la semana pasado`], 0, `Semana is feminine: la semana pasada.`]
  ],
  draft: true
  },
  {
  id: 'review-a2-story', level: 'A2', unit: 'Telling a story', title: `Review: telling a story`,
  summary: `Mix stem-changing preterites, the past progressive and time markers to tell what happened.`,
  body: `<p>This review joins the three lessons of the unit. A short story needs a setting (<i>estaba durmiendo</i>), an event (<i>se sintió mal, pidió ayuda</i>) and time words to keep the order (<i>anoche, de repente, luego</i>).</p>
<h3>Summary</h3>
<table><tr><th>Topic</th><th>Rule</th><th>Example</th></tr><tr><td>Stem-changing preterite</td><td>-ir verbs change in usted, él, ella, ustedes, ellos only</td><td>pidió, sintió, durmieron; but yo pedí</td></tr><tr><td>Past progressive</td><td>estaba + gerund for an action in progress</td><td>Estaba durmiendo cuando oí un ruido.</td></tr><tr><td>Gerund changes</td><td>-ir verbs change too</td><td>durmiendo, pidiendo, vistiendo</td></tr><tr><td>Ago</td><td>hace + time</td><td>hace dos días</td></tr><tr><td>Already / not yet</td><td>ya / todavía no (ya no = no longer)</td><td>Ya pedí la cena. Todavía no llega.</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Pedió / pidió:</b> the third person changes to <i>pidió</i>. The yo form is <i>pedí</i>.</li><li><b>Estaba / estuvo:</b> use <i>estaba</i> for the action in progress; the event that cuts in is a normal preterite.</li><li><b>Ya no / todavía no:</b> no longer / not yet.</li><li><b>Gender of the marker:</b> <i>la semana pasada, el mes pasado</i>.</li></ul>
<h3>Mixed practice</h3>
<div class="ex"><b>Ayer pidió ayuda y la enfermera Ana llegó enseguida.</b><span>Yesterday he asked for help and nurse Ana came right away.</span></div>
<div class="ex"><b>Anoche mi hijo se durmió tarde porque estaba viendo videos.</b><span>Last night my son fell asleep late because he was watching videos.</span></div>
<div class="ex"><b>Estaba lavando los platos cuando me sentí mareada.</b><span>I was washing the dishes when I felt dizzy.</span></div>
<div class="ex"><b>Primero prefirió esperar, pero al final pidió una cita.</b><span>At first he preferred to wait, but in the end he asked for an appointment.</span></div>
<div class="ex"><b>Hace una semana seguí las instrucciones y me sentí mejor.</b><span>A week ago I followed the instructions and felt better.</span></div>
<div class="ex"><b>Mi mamá estaba durmiendo cuando de repente oyó un ruido.</b><span>My mom was sleeping when suddenly she heard a noise.</span></div>
<div class="ex"><b>¿Qué estaba haciendo cuando se sintió mal?</b><span>What were you doing when you felt ill?</span></div>
<div class="ex"><b>Ya pedí la cena, pero todavía no llega.</b><span>I already ordered dinner, but it has not arrived yet.</span></div>
<div class="ex"><b>El mes pasado mis hijos se vistieron solos por primera vez.</b><span>Last month my children got dressed on their own for the first time.</span></div>
<div class="ex"><b>Los doctores repitieron los análisis y luego llamaron a la familia.</b><span>The doctors repeated the tests and then called the family.</span></div>
<div class="note">Clinical tip: ask for the story in three parts: <i>¿Qué estaba haciendo? ¿Qué pasó? ¿Y después?</i> The first uses the past progressive, the second the preterite and the third a time marker.</div>`,
  quiz: [
    [`Ayer el doctor ___ otro análisis. (pedir)`, [`pedió`, `pidió`, `pedí`, `pide`], 1, `The third person of pedir changes e to i: pidió.`],
    [`Anoche mis hijos ___ muy tarde. (dormirse)`, [`se durmió`, `se dormieron`, `se durmieron`, `nos dormimos`], 2, `Ellos form of dormir: durmieron.`],
    [`Ayer yo ___ más agua. (pedir)`, [`pidí`, `pedió`, `pidieron`, `pedí`], 3, `The yo form does not change: pedí.`],
    [`Estaba ___ cuando sonó el teléfono. (leer)`, [`leyendo`, `leendo`, `leído`, `leyó`], 0, `The gerund of leer is leyendo.`],
    [`Cuando llegué, mis hijos ___ jugando.`, [`estaba`, `estábamos`, `estaban`, `estoy`], 2, `Mis hijos takes estaban.`],
    [`Which sentence is correct?`, [`Estaba la tomando.`, `La estaba tomando.`, `La estaba tomar.`, `Estaba tomarla.`], 1, `The pronoun goes before estaba and the verb is a gerund.`],
    [`___ dos días empecé a sentirme mal. (ago)`, [`Hace`, `Desde`, `Antes`, `Por`], 0, `Hace plus an amount of time means ago.`],
    [`¿Ya desayunó? No, ___.`, [`ya no`, `no más`, `todavía no`, `antes`], 2, `Todavía no means not yet.`],
    [`___ solo tenía insomnio, pero luego perdí el apetito. (at first)`, [`Al principio`, `Al final`, `De repente`, `Anteayer`], 0, `Al principio means at first.`],
    [`Estaba durmiendo ___ oí un ruido.`, [`cuando`, `mientras`, `porque`, `aunque`], 0, `Cuando joins the action in progress to the event that cut in.`],
    [`Mi esposa ___ el tratamiento hasta el final. (seguir)`, [`seguió`, `siguió`, `siguieron`, `seguí`], 1, `Seguir changes e to i in the third person: siguió.`],
    [`Which means "last month"?`, [`la mes pasado`, `el mes pasado`, `el mes pasada`, `la mes pasada`], 1, `Mes is masculine and pasado agrees: el mes pasado.`]
  ],
  draft: true,
  review: true
  }
]);
