/* Lessons, part 10 (0.13.0): A2 units "Plans and arrangements", "How much and how many" and "How are you doing?" (10 lessons).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'A2', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p>.
   Quiz items: 7 per lesson, 12 for each review. Exactly one right answer each. No "after" field: the order is set in lessons-zz-order.js.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'future-plans', level: 'A2', unit: 'Plans and arrangements', title: `Talking about plans: pensar, esperar, tener ganas de`,
  summary: `Ask and say what you plan, hope and feel like doing: pienso + infinitive, espero + infinitive, tengo ganas de, quisiera.`,
  body: `<p>Plans matter in every interview: what the patient intends to do after discharge, who will help, whether there is something to look forward to. Spanish has several short ways to talk about the future with an infinitive. You already know <i>ir a</i> (see the lesson on the near future with ir a). Here are four more.</p>
<table><tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr><tr><td>pensar + infinitive</td><td>to plan, to intend</td><td>Pienso volver al trabajo.</td></tr><tr><td>esperar + infinitive</td><td>to hope to</td><td>Espero ver a mi hija.</td></tr><tr><td>tener ganas de + infinitive</td><td>to feel like</td><td>Tengo ganas de caminar.</td></tr><tr><td>quisiera + infinitive</td><td>I would like (polite)</td><td>Quisiera hablar con usted.</td></tr></table>
<p>Notice what is missing: <i>pensar</i> and <i>esperar</i> take the infinitive directly, with no <i>a</i> and no <i>de</i>. <i>Tener ganas</i> always needs <i>de</i>. <i>Ir</i> always needs <i>a</i>: <i>voy a llamar</i>. The question is <i>¿Qué planes tiene para…?</i> and the answer can name a day or a person.</p>
<h3>In use</h3>
<div class="ex"><b>¿Qué planes tiene para esta semana?</b><span>What plans do you have for this week?</span></div>
<div class="ex"><b>Pienso volver al trabajo en enero.</b><span>I plan to go back to work in January.</span></div>
<div class="ex"><b>¿Piensa quedarse con su hermana cuando salga del hospital?</b><span>Do you plan to stay with your sister when you leave the hospital?</span></div>
<div class="ex"><b>Espero ver a mi hija el domingo.</b><span>I hope to see my daughter on Sunday.</span></div>
<div class="ex"><b>Tengo ganas de salir a caminar.</b><span>I feel like going out for a walk.</span></div>
<div class="ex"><b>Hoy no tengo ganas de hablar.</b><span>Today I do not feel like talking.</span></div>
<div class="ex"><b>Quisiera hablar con la trabajadora social.</b><span>I would like to talk with the social worker.</span></div>
<div class="ex"><b>Voy a pedir una cita con el psiquiatra.</b><span>I am going to ask for an appointment with the psychiatrist.</span></div>
<div class="ex"><b>¿Qué piensa hacer después del alta?</b><span>What do you plan to do after discharge?</span></div>
<div class="ex"><b>Mañana voy a ir al mercado con mi mamá.</b><span>Tomorrow I am going to the market with my mother.</span></div>
<div class="note">Clinical tip: a patient who has plans, even small ones, is giving you good information. <i>¿Qué espera hacer cuando llegue a casa?</i> is a gentle question. If the answer is <i>nada</i> or <i>no tengo ganas de nada</i>, note it and ask more about mood and energy (see the lesson on sleep, appetite and energy).</div>
<h3>Common mistakes</h3>
<p><s>Pienso a volver al trabajo.</s> → <b>Pienso volver al trabajo.</b> Pensar takes the infinitive directly, with no preposition.</p>
<p><s>Tengo ganas a salir.</s> → <b>Tengo ganas de salir.</b> The fixed expression is tener ganas de.</p>
<p><s>Mañana voy llamar a mi hermana.</s> → <b>Mañana voy a llamar a mi hermana.</b> Ir needs a before the infinitive.</p>`,
  quiz: [
    [`¿Qué ___ hacer después del alta?`, [`piensa`, `pensa a`, `pensando`, `piensas de`], 0, `Pensar takes the infinitive directly, and usted takes piensa.`],
    [`Which sentence is correct?`, [`Tengo ganas a caminar.`, `Tengo ganas caminar.`, `Tengo ganas de caminar.`], 2, `Tener ganas is always followed by de.`],
    [`"Espero ver a mi hija" means`, [`I hope to see my daughter`, `I wait for my daughter`, `I saw my daughter`], 0, `Esperar + infinitive means to hope to do something.`],
    [`Which one is the most polite way to ask to talk to the doctor?`, [`Quiero hablar con el doctor.`, `Quisiera hablar con el doctor.`, `Hablo con el doctor.`], 1, `Quisiera is the polite "I would like".`],
    [`Mañana ___ a llamar a mi hermana.`, [`pienso`, `espero`, `voy`, `tengo`], 2, `Only ir takes a before the infinitive. Pienso and espero take no preposition.`],
    [`"No tengo ganas de nada" tells you that the patient`, [`has big plans`, `does not feel like doing anything`, `does not have any food`], 1, `Tener ganas de means to feel like doing something. De nada here means "of anything".`],
    [`¿Qué ___ tiene para el fin de semana?`, [`plan`, `planes`, `plana`], 1, `The question asks about several possible plans: ¿Qué planes tiene?`]
  ],
  draft: true
  },
  {
  id: 'appointments-scheduling', level: 'A2', unit: 'Plans and arrangements', title: `Making, changing and cancelling appointments`,
  summary: `The phrases for booking a visit: hacer una cita, ¿le queda bien el martes?, a las diez en punto, llegar temprano, traer sus medicinas.`,
  body: `<p>Missed appointments are one of the biggest problems in outpatient care, and a clear exchange on the phone or at the desk prevents many of them. Learn the set phrases below and you can book a visit, move it or cancel it.</p>
<table><tr><th>You want to say</th><th>Spanish</th></tr><tr><td>make an appointment</td><td>hacer una cita (or sacar una cita)</td></tr><tr><td>change an appointment</td><td>cambiar la cita</td></tr><tr><td>cancel an appointment</td><td>cancelar la cita</td></tr><tr><td>Does Tuesday work for you?</td><td>¿Le queda bien el martes?</td></tr><tr><td>at ten o'clock sharp</td><td>a las diez en punto</td></tr><tr><td>to arrive early</td><td>llegar temprano</td></tr></table>
<p><i>Cita</i> is feminine: <i>una cita, la cita</i>. <i>Le queda bien</i> uses an indirect pronoun (le for usted, me for yo) and the day takes the article without a preposition: <i>el martes</i>. <i>Temprano</i> is an adverb here and never changes: <i>llegue temprano</i>, even for a woman. Times use <i>a la una</i> and <i>a las</i> for the other hours (see the lesson on numbers and dates).</p>
<h3>In use</h3>
<div class="ex"><b>Quisiera hacer una cita con la doctora Navarro.</b><span>I would like to make an appointment with Dr. Navarro.</span></div>
<div class="ex"><b>¿Le queda bien el martes por la mañana?</b><span>Does Tuesday morning work for you?</span></div>
<div class="ex"><b>Su cita es a las diez en punto.</b><span>Your appointment is at ten o'clock sharp.</span></div>
<div class="ex"><b>Necesito cambiar mi cita del jueves.</b><span>I need to change my Thursday appointment.</span></div>
<div class="ex"><b>Si no puede venir, por favor cancele la cita con tiempo.</b><span>If you cannot come, please cancel the appointment in advance.</span></div>
<div class="ex"><b>Llegue quince minutos temprano para llenar los papeles.</b><span>Arrive fifteen minutes early to fill out the forms.</span></div>
<div class="ex"><b>Traiga todas sus medicinas en una bolsa.</b><span>Bring all your medicines in a bag.</span></div>
<div class="ex"><b>¿Hay un horario libre el viernes?</b><span>Is there a free time slot on Friday?</span></div>
<div class="ex"><b>El martes no puedo; me queda mejor el miércoles.</b><span>I cannot on Tuesday; Wednesday works better for me.</span></div>
<div class="ex"><b>Le voy a mandar un mensaje para recordarle la cita.</b><span>I am going to send you a message to remind you of the appointment.</span></div>
<div class="ex"><b>La clínica abre a las ocho y cierra a las cinco.</b><span>The clinic opens at eight and closes at five.</span></div>
<div class="note">Clinical tip: at the end of every booking, repeat the day, date, time and place, and ask the patient to say it back: <i>¿Me puede repetir cuándo es su cita?</i> Ask also about a ride: <i>¿Tiene cómo llegar?</i></div>
<h3>Common mistakes</h3>
<p><s>Quiero hacer un cita.</s> → <b>Quiero hacer una cita.</b> Cita is a feminine noun, so it takes una.</p>
<p><s>Llegue más temprana, por favor.</s> → <b>Llegue más temprano, por favor.</b> Temprano is an adverb here, so it does not change for gender.</p>
<p><s>Su cita es en las diez en punto.</s> → <b>Su cita es a las diez en punto.</b> Clock times use a: a las diez.</p>`,
  quiz: [
    [`Quisiera hacer ___ cita.`, [`un`, `una`, `uno`], 1, `Cita is feminine, so una cita.`],
    [`¿Le queda bien ___ martes?`, [`en el`, `el`, `a el`], 1, `The day takes only the article: el martes.`],
    [`"A las diez en punto" means`, [`around ten`, `ten o'clock sharp`, `after ten`], 1, `En punto means exactly on the hour.`],
    [`Doña Rosa, ___ quince minutos temprano.`, [`llegue`, `llega`, `llegar`, `llegó`], 0, `A polite instruction to usted uses the command: llegue.`],
    [`How do you ask a patient to bring the medicines?`, [`Traiga sus medicinas.`, `Traer sus medicinas ayer.`, `Trajo sus medicinas.`], 0, `Traiga is the usted command of traer.`],
    [`If you need to move your appointment, you say`, [`Necesito cambiar mi cita.`, `Necesito cambio mi cita.`, `Necesito cambiada mi cita.`], 0, `Necesitar + infinitive: necesito cambiar.`],
    [`El martes no puedo; me ___ mejor el miércoles.`, [`queda`, `quedo`, `quedan`], 0, `The day (el miércoles) is the subject, so the verb is queda.`]
  ],
  draft: true
  },
  {
  id: 'invitations-responses', level: 'A2', unit: 'Plans and arrangements', title: `Invitations and how to answer them`,
  summary: `Invite with ¿quiere…?, ¿le gustaría…?, ¿por qué no…?; answer with con gusto, claro, lo siento, no puedo, otro día.`,
  body: `<p>On a ward you invite patients all day: to group, to a walk, to the art class, to a meal in the dining room. A warm, optional invitation works better than an order. And patients need ways to accept or to say no without feeling rude.</p>
<h3>Inviting</h3>
<table><tr><th>Phrase</th><th>Feel</th></tr><tr><td>¿Quiere venir…?</td><td>direct, friendly</td></tr><tr><td>¿Le gustaría + infinitive?</td><td>softer, polite</td></tr><tr><td>¿Por qué no + present?</td><td>a suggestion: why not…?</td></tr></table>
<p>After <i>quiere</i> and <i>le gustaría</i> use the infinitive with no extra word: <i>¿Quiere venir?</i> Remember that <i>gustar</i> takes an indirect pronoun: <i>le gustaría</i>, <i>me gustaría</i>. After <i>¿por qué no…?</i> use the normal present: <i>¿Por qué no viene?</i></p>
<h3>Answering</h3>
<table><tr><th>Yes</th><th>Not now</th><th>No</th></tr><tr><td>Con gusto.</td><td>Quizá otro día.</td><td>Lo siento, no puedo.</td></tr><tr><td>Claro.</td><td>Hoy no tengo ganas.</td><td>Gracias, pero hoy no.</td></tr><tr><td>Me encantaría.</td><td>Más tarde, tal vez.</td><td>Prefiero quedarme aquí.</td></tr></table>
<h3>In use</h3>
<div class="ex"><b>¿Quiere venir al grupo de las diez?</b><span>Would you like to come to the ten o'clock group?</span></div>
<div class="ex"><b>¿Le gustaría participar en la clase de arte?</b><span>Would you like to take part in the art class?</span></div>
<div class="ex"><b>¿Por qué no sale con nosotros al patio?</b><span>Why don't you come out to the yard with us?</span></div>
<div class="ex"><b>Con gusto, voy a ir.</b><span>Gladly, I will go.</span></div>
<div class="ex"><b>Claro, ¿a qué hora es?</b><span>Sure, what time is it?</span></div>
<div class="ex"><b>Lo siento, hoy no puedo.</b><span>I am sorry, I cannot today.</span></div>
<div class="ex"><b>Gracias, pero hoy no tengo ganas. Quizá otro día.</b><span>Thank you, but today I do not feel like it. Maybe another day.</span></div>
<div class="ex"><b>¿Le gustaría tomar un café con nosotros?</b><span>Would you like to have a coffee with us?</span></div>
<div class="ex"><b>Me encantaría, pero tengo cita con el dentista.</b><span>I would love to, but I have an appointment with the dentist.</span></div>
<div class="ex"><b>Mi hermana me invitó a su fiesta, pero no puedo ir.</b><span>My sister invited me to her party, but I cannot go.</span></div>
<div class="note">Clinical tip: say clearly that no is an acceptable answer: <i>Puede decir que no. No pasa nada.</i> A patient who always refuses groups may be tired, anxious or ashamed. Ask kindly why, and offer a smaller step, such as sitting at the door for five minutes.</div>
<h3>Common mistakes</h3>
<p><s>¿Quiere a venir al grupo?</s> → <b>¿Quiere venir al grupo?</b> Querer takes the infinitive directly, with no a.</p>
<p><s>¿Lo gustaría venir?</s> → <b>¿Le gustaría venir?</b> Gustar takes an indirect pronoun: le, not lo.</p>
<p><s>Con gusta.</s> → <b>Con gusto.</b> The fixed phrase is con gusto, with the masculine noun gusto.</p>`,
  quiz: [
    [`¿Quiere ___ al grupo?`, [`a venir`, `de venir`, `venir`], 2, `Querer is followed directly by the infinitive.`],
    [`¿___ gustaría participar en el grupo de arte?`, [`Lo`, `Le`, `La`], 1, `Gustar takes an indirect object pronoun. For usted it is le.`],
    [`Which answer means "Gladly"?`, [`Con gusto.`, `Sin gusto.`, `De gusto.`], 0, `Con gusto is the common way to accept.`],
    [`A patient says "Hoy no tengo ganas." The patient is`, [`accepting warmly`, `declining for today`, `asking for food`], 1, `No tengo ganas means I do not feel like it.`],
    [`"¿Por qué no viene al patio?" is`, [`a suggestion`, `a complaint`, `a bill`], 0, `¿Por qué no…? offers an idea: why not come?`],
    [`Which phrase politely declines?`, [`Claro que sí.`, `Lo siento, no puedo.`, `Con gusto.`], 1, `Lo siento, no puedo means I am sorry, I cannot.`],
    [`Me encantaría, ___ tengo cita con el dentista.`, [`pero`, `porque`, `sino`], 0, `Pero connects the wish with the obstacle: I would love to, but…`]
  ],
  draft: true
  },
  {
  id: 'review-a2-plans', level: 'A2', unit: 'Plans and arrangements', title: `Review: Plans and arrangements`,
  summary: `One page to check plans, appointments and invitations before you move on.`,
  body: `<p>This review brings together the three lessons of the unit: plans (<i>pensar, esperar, tener ganas de, quisiera</i>), appointments (<i>hacer una cita, ¿le queda bien…?</i>) and invitations (<i>¿quiere…?, ¿le gustaría…?, con gusto, lo siento</i>).</p>
<table><tr><th>Need</th><th>Pattern</th><th>Example</th></tr><tr><td>plan</td><td>pensar + infinitive</td><td>Pienso salir el sábado.</td></tr><tr><td>hope</td><td>esperar + infinitive</td><td>Espero ver a mi familia.</td></tr><tr><td>feel like</td><td>tener ganas de + infinitive</td><td>Tengo ganas de comer.</td></tr><tr><td>polite wish</td><td>quisiera + infinitive</td><td>Quisiera cambiar la cita.</td></tr><tr><td>near future</td><td>ir a + infinitive</td><td>Voy a llamar.</td></tr><tr><td>fit a time</td><td>¿Le queda bien…?</td><td>¿Le queda bien el lunes?</td></tr><tr><td>invite</td><td>¿Le gustaría + infinitive?</td><td>¿Le gustaría venir?</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Prepositions:</b> ir <i>a</i>, tener ganas <i>de</i>, and nothing after pensar, esperar, querer, quisiera.</li><li><b>Gender:</b> <i>una cita</i>, but <i>temprano</i> never changes.</li><li><b>Gustar:</b> <i>le gustaría</i> (indirect pronoun), never <i>lo gustaría</i>.</li><li><b>Clock time:</b> <i>a las diez</i>, and the day takes the article only: <i>el martes</i>.</li><li><b>Declining kindly:</b> <i>lo siento, no puedo</i>, <i>otro día</i>. No is a normal answer.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>¿Qué planes tiene para el fin de semana?</b><span>What plans do you have for the weekend?</span></div>
<div class="ex"><b>Pienso salir con mi hijo el sábado.</b><span>I plan to go out with my son on Saturday.</span></div>
<div class="ex"><b>Quisiera cambiar mi cita del lunes.</b><span>I would like to change my Monday appointment.</span></div>
<div class="ex"><b>¿Le queda bien el jueves a las nueve en punto?</b><span>Does Thursday at nine o'clock sharp work for you?</span></div>
<div class="ex"><b>¿Le gustaría ir al grupo de música?</b><span>Would you like to go to the music group?</span></div>
<div class="ex"><b>Con gusto, voy con usted.</b><span>Gladly, I will go with you.</span></div>
<div class="ex"><b>Lo siento, ese día no puedo.</b><span>I am sorry, I cannot that day.</span></div>
<div class="ex"><b>Tengo ganas de ver a mi familia.</b><span>I feel like seeing my family.</span></div>
<div class="ex"><b>Traiga su tarjeta del seguro y sus medicinas.</b><span>Bring your insurance card and your medicines.</span></div>
<div class="ex"><b>Voy a pedir una cita para el mes que viene.</b><span>I am going to ask for an appointment for next month.</span></div>`,
  quiz: [
    [`"Pienso volver" means`, [`I plan to return`, `I thought I returned`, `I think about returns`], 0, `Pensar + infinitive means to plan to do something.`],
    [`Tengo ganas ___ caminar.`, [`a`, `de`, `en`], 1, `Tener ganas de + infinitive.`],
    [`Mañana ___ a llamar a mi hermana.`, [`pienso`, `espero`, `voy`], 2, `Ir takes a. Pensar and esperar take the infinitive directly.`],
    [`Quiero hacer ___ cita.`, [`una`, `un`, `la`], 0, `Cita is feminine. Quiero hacer una cita.`],
    [`Su cita es ___ las diez en punto.`, [`en`, `a`, `por`], 1, `Clock times use a: a las diez.`],
    [`¿Le queda bien ___ viernes?`, [`en el`, `a el`, `el`], 2, `The day takes only the article: el viernes.`],
    [`Doña Carmen, ___ temprano para llenar los papeles.`, [`llegue`, `llega`, `llegar`], 0, `The usted command is llegue.`],
    [`¿___ gustaría ir al grupo de arte?`, [`Lo`, `Le`, `Se`], 1, `Gustar takes an indirect pronoun: le gustaría.`],
    [`Which answer politely declines an invitation?`, [`Con gusto.`, `Lo siento, hoy no puedo.`, `Claro que sí.`], 1, `Lo siento, hoy no puedo means I am sorry, I cannot today.`],
    [`¿Quiere ___ al grupo de las diez?`, [`venir`, `a venir`, `de venir`], 0, `Querer takes the infinitive directly.`],
    [`"Quisiera hablar con la doctora" is`, [`polite`, `rude`, `a past event`], 0, `Quisiera is the polite way to say I would like.`],
    [`Gracias, pero hoy no. ___ otro día.`, [`Quizá`, `Quien`, `Cuando`], 0, `Quizá otro día means maybe another day.`]
  ],
  review: true,
  draft: true
  },
  {
  id: 'indefinites-negatives', level: 'A2', unit: 'How much and how many', title: `Algo, nada, alguien, nadie, nunca, tampoco`,
  summary: `Positive and negative pairs (algo/nada, alguien/nadie, algún/ningún, siempre/nunca, también/tampoco) and the double negative.`,
  body: `<p>Screening questions are full of these words: <i>¿Siente algo raro? ¿Hay alguien que le ayude? ¿Ha tenido algún problema? ¿Siempre se siente así?</i> The patient answers with the negative partner: <i>No siento nada. No hay nadie. Nunca.</i></p>
<table><tr><th>Positive</th><th>Negative</th></tr><tr><td>algo (something)</td><td>nada (nothing)</td></tr><tr><td>alguien (someone)</td><td>nadie (no one)</td></tr><tr><td>algún, alguna (some, any)</td><td>ningún, ninguna (no, none)</td></tr><tr><td>siempre (always)</td><td>nunca (never)</td></tr><tr><td>también (also)</td><td>tampoco (neither, either)</td></tr></table>
<h3>The double negative is correct Spanish</h3>
<p>When the negative word comes <b>after</b> the verb, the verb needs <i>no</i> before it: <i>No veo a nadie. No siento nada. No he tenido ningún problema.</i> When the negative word comes <b>before</b> the verb, do not add no: <i>Nadie me llama. Nunca duermo bien.</i> English avoids two negatives, but Spanish needs them, and it is not an error.</p>
<ul><li><i>Algún</i> and <i>ningún</i> shorten before a masculine singular noun: <i>algún problema, ningún problema</i>. With a feminine noun: <i>alguna vez, ninguna idea</i>.</li><li>Use the singular after <i>ningún</i>: <i>ningún problema</i>, not <i>ningún problemas</i>.</li><li>A person as object takes <i>a</i>: <i>No veo a nadie. ¿Conoce a alguien aquí?</i></li><li><i>Tampoco</i> answers a negative: <i>Yo no duermo bien. – Yo tampoco.</i> <i>También</i> answers a positive.</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Siente algo raro en el pecho?</b><span>Do you feel anything strange in your chest?</span></div>
<div class="ex"><b>No siento nada.</b><span>I do not feel anything.</span></div>
<div class="ex"><b>¿Hay alguien en casa que le ayude?</b><span>Is there anyone at home who helps you?</span></div>
<div class="ex"><b>No hablo con nadie desde el lunes.</b><span>I have not talked to anyone since Monday.</span></div>
<div class="ex"><b>¿Ha tenido algún problema con la medicina?</b><span>Have you had any problem with the medicine?</span></div>
<div class="ex"><b>No tengo ningún problema con la medicina.</b><span>I do not have any problem with the medicine.</span></div>
<div class="ex"><b>Nunca he estado en un hospital.</b><span>I have never been in a hospital.</span></div>
<div class="ex"><b>Nadie me visitó el domingo.</b><span>No one visited me on Sunday.</span></div>
<div class="ex"><b>Mi esposo también toma pastillas.</b><span>My husband also takes pills.</span></div>
<div class="ex"><b>No quiero comer y mi hijo tampoco.</b><span>I do not want to eat and my son does not either.</span></div>
<div class="note">Clinical tip: a patient who answers <i>nadie</i> to <i>¿Quién le ayuda en casa?</i> may be alone. Follow with <i>¿Se siente solo?</i> and <i>¿Tiene algún familiar o amigo cerca?</i></div>
<h3>Common mistakes</h3>
<p><s>Veo nadie en la sala.</s> → <b>No veo a nadie en la sala.</b> After the verb, nadie needs no before the verb, and a person object takes a.</p>
<p><s>Yo también no puedo dormir.</s> → <b>Yo tampoco puedo dormir.</b> Neither is tampoco. También is only for positive sentences.</p>
<p><s>No tengo ningún problemas.</s> → <b>No tengo ningún problema.</b> Ningún is always followed by a singular noun.</p>`,
  quiz: [
    [`No siento ___.`, [`algo`, `nada`, `alguien`, `siempre`], 1, `After no, the negative partner nada is correct: No siento nada.`],
    [`¿Hay ___ en casa que le ayude?`, [`nadie`, `nada`, `alguien`], 2, `A question asking whether anyone helps uses alguien.`],
    [`Which sentence is correct?`, [`Veo nadie.`, `No veo a nadie.`, `No veo alguien.`], 1, `The negative after the verb needs no before it, and a person takes a.`],
    [`¿Ha tenido ___ problema con la medicina?`, [`alguno`, `ningún`, `algún`], 2, `Algún shortens before a masculine singular noun.`],
    [`Yo no puedo dormir. – Yo ___.`, [`también`, `tampoco`, `nunca`], 1, `Tampoco agrees with a negative statement.`],
    [`Which sentence is correct?`, [`No me llama nadie.`, `Nadie no me llama.`, `Me llama no nadie.`], 0, `A negative word after the verb needs no before the verb. Before the verb it stands alone.`],
    [`No tengo ___ idea.`, [`ningún`, `ninguna`, `ningunos`], 1, `Idea is feminine singular, so ninguna.`]
  ],
  draft: true
  },
  {
  id: 'superlatives-intensifiers', level: 'A2', unit: 'How much and how many', title: `The most, -ísimo, bastante, demasiado, tan`,
  summary: `Say the most or the worst of a group, make a word stronger with -ísimo, and use bastante, demasiado, tan and súper.`,
  body: `<p>Pain, fear and tiredness are always measured: how much, how bad, the worst ever. These words let a patient (and you) be precise. For simple comparisons (<i>más que, menos que</i>) see the lesson on comparatives.</p>
<h3>The most … of</h3>
<p>Use <i>el / la / los / las + más + adjective + de</i>: <i>el dolor más fuerte de mi vida</i>. The word after the group is <i>de</i>, not <i>que</i>. Four adjectives have their own forms: <i>mejor</i> (best), <i>peor</i> (worst), <i>mayor</i> (oldest), <i>menor</i> (youngest): <i>la peor noche de la semana</i>. Never say <i>más peor</i>.</p>
<h3>-ísimo: very, very</h3>
<p>Drop the last vowel and add <i>-ísimo, -ísima</i>: <i>cansado → cansadísimo, mala → malísima, fuerte → fuertísimo</i>. Spelling shifts to keep the sound: <i>rico → riquísimo, poco → poquísimo</i>. Do not add <i>muy</i>: <i>muy cansadísimo</i> is wrong. Also <i>mucho → muchísimo</i>.</p>
<h3>Bastante, demasiado, tan, súper</h3>
<table><tr><th>Word</th><th>Meaning</th><th>Example</th></tr><tr><td>bastante</td><td>quite, fairly, enough</td><td>Me siento bastante mejor.</td></tr><tr><td>demasiado</td><td>too much / too</td><td>Tomo demasiado café.</td></tr><tr><td>tan … que</td><td>so … that</td><td>Estoy tan cansado que no puedo trabajar.</td></tr><tr><td>súper (casual)</td><td>super, really</td><td>Está súper contento.</td></tr></table>
<p>Before an adjective or verb, <i>demasiado</i> does not change: <i>demasiado cansado</i>. Before a noun it agrees: <i>demasiada gente, demasiados medicamentos</i>. <i>Súper</i> is casual and young: good with teens, less so in a formal interview.</p>
<h3>In use</h3>
<div class="ex"><b>Es el dolor más fuerte de mi vida.</b><span>It is the strongest pain of my life.</span></div>
<div class="ex"><b>Fue la peor noche de la semana.</b><span>It was the worst night of the week.</span></div>
<div class="ex"><b>Mi mamá está cansadísima.</b><span>My mother is extremely tired.</span></div>
<div class="ex"><b>Hoy tengo muchísimo sueño.</b><span>Today I am very, very sleepy.</span></div>
<div class="ex"><b>Hoy me siento bastante mejor.</b><span>Today I feel quite a bit better.</span></div>
<div class="ex"><b>Tomo demasiado café por la tarde.</b><span>I drink too much coffee in the afternoon.</span></div>
<div class="ex"><b>Hay demasiada gente en la sala.</b><span>There are too many people in the room.</span></div>
<div class="ex"><b>Estoy tan nervioso que me tiemblan las manos.</b><span>I am so nervous that my hands shake.</span></div>
<div class="ex"><b>La enfermera Ana es la más amable del piso.</b><span>Nurse Ana is the kindest on the floor.</span></div>
<div class="ex"><b>Mi hijo está súper contento con la escuela.</b><span>My son is really happy with school.</span></div>
<div class="note">Clinical tip: intensity words help you grade symptoms. If a patient says <i>muchísimo</i> or <i>el peor de mi vida</i>, ask for a number: <i>Del cero al diez, ¿cuánto es?</i> Note also whether <i>demasiado</i> refers to alcohol, caffeine or sleep, and ask how much and how often.</div>
<h3>Common mistakes</h3>
<p><s>Es el dolor más fuerte que mi vida.</s> → <b>Es el dolor más fuerte de mi vida.</b> After a superlative, the group is introduced with de.</p>
<p><s>Hay demasiado personas aquí.</s> → <b>Hay demasiadas personas aquí.</b> Before a noun, demasiado agrees in gender and number.</p>
<p><s>Estoy muy cansadísimo.</s> → <b>Estoy cansadísimo.</b> The ending -ísimo already means very, so muy is not added.</p>`,
  quiz: [
    [`Es la enfermera más amable ___ piso.`, [`que el`, `del`, `en que`], 1, `After a superlative the group takes de: del piso.`],
    [`Fue la ___ noche de la semana.`, [`más mala`, `más peor`, `peor`], 2, `Peor is the superlative of mala. Más peor is not used.`],
    [`Mi mamá está ___.`, [`cansadísima`, `muy cansadísima`, `cansadísimo`], 0, `Feminine -ísima, and no muy.`],
    [`Hay ___ gente en la sala.`, [`demasiado`, `demasiada`, `demasiados`], 1, `Gente is feminine singular, so demasiada.`],
    [`Estoy ___ nervioso que me tiemblan las manos.`, [`tan`, `tanto`, `muy`], 0, `Tan + adjective + que means so … that.`],
    [`"Me siento bastante mejor" means`, [`I feel quite a bit better`, `I feel much worse`, `I feel exactly the same`], 0, `Bastante means quite or fairly.`],
    [`Which word is casual and best with a teenager?`, [`demasiado`, `súper`, `bastante`], 1, `Súper is colloquial, young-sounding speech.`]
  ],
  draft: true
  },
  {
  id: 'review-a2-quantity', level: 'A2', unit: 'How much and how many', title: `Review: How much and how many`,
  summary: `One page to check negatives, indefinites, superlatives and intensifiers.`,
  body: `<p>This review brings together the two lessons of the unit: indefinite and negative words (<i>algo, nada, alguien, nadie, algún, ningún, siempre, nunca, también, tampoco</i>) and strong or measured language (<i>el más… de, -ísimo, bastante, demasiado, tan</i>).</p>
<table><tr><th>Group</th><th>Forms</th><th>Remember</th></tr><tr><td>things and people</td><td>algo / nada, alguien / nadie</td><td>No veo a nadie.</td></tr><tr><td>some / none</td><td>algún / ningún</td><td>shorten before masculine singular</td></tr><tr><td>time</td><td>siempre / nunca</td><td>No he fumado nunca. / Nunca fumo.</td></tr><tr><td>also / neither</td><td>también / tampoco</td><td>tampoco follows a negative</td></tr><tr><td>superlative</td><td>el más … de</td><td>de, not que</td></tr><tr><td>very strong</td><td>-ísimo</td><td>no muy before it</td></tr><tr><td>degree</td><td>bastante, demasiado, tan … que</td><td>demasiado agrees before a noun</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Double negative:</b> negative word after the verb needs no. Negative word before the verb stands alone.</li><li><b>También and tampoco:</b> positive and negative.</li><li><b>Ningún:</b> always singular after it.</li><li><b>Peor, mejor:</b> never más peor, más mejor.</li><li><b>Demasiado:</b> invariable before adjectives, agrees before nouns.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>No hay nadie en la sala.</b><span>There is no one in the room.</span></div>
<div class="ex"><b>¿Tiene algún familiar que le ayude?</b><span>Do you have any relative who helps you?</span></div>
<div class="ex"><b>Nunca he estado en un hospital.</b><span>I have never been in a hospital.</span></div>
<div class="ex"><b>Es la mejor noticia del día.</b><span>It is the best news of the day.</span></div>
<div class="ex"><b>Tengo muchísima sed.</b><span>I am very, very thirsty.</span></div>
<div class="ex"><b>Mi esposo tampoco puede dormir.</b><span>My husband cannot sleep either.</span></div>
<div class="ex"><b>Hoy el dolor es bastante menor.</b><span>Today the pain is quite a bit less.</span></div>
<div class="ex"><b>Comí demasiado en la fiesta.</b><span>I ate too much at the party.</span></div>
<div class="ex"><b>Nadie me llamó ayer.</b><span>No one called me yesterday.</span></div>
<div class="ex"><b>Yo también tengo frío.</b><span>I am cold too.</span></div>`,
  quiz: [
    [`No siento ___.`, [`algo`, `nada`, `alguien`], 1, `Negative after the verb: no … nada.`],
    [`___ me llama por teléfono.`, [`Nadie`, `No nadie`, `Alguien no`], 0, `A negative word before the verb stands alone.`],
    [`¿Ha tenido ___ problema con la medicina?`, [`ningún`, `algún`, `alguno`], 1, `A question asks for algún. Alguno becomes algún before a masculine noun.`],
    [`No tengo ___ pastilla en casa.`, [`ninguna`, `ningún`, `alguna`], 0, `Pastilla is feminine singular, so ninguna.`],
    [`Yo no puedo dormir y mi esposo ___.`, [`también`, `tampoco`, `siempre`], 1, `Tampoco follows a negative statement.`],
    [`Es el dolor más fuerte ___ mi vida.`, [`que`, `de`, `con`], 1, `After a superlative the group takes de.`],
    [`Fue la ___ noche de la semana.`, [`más peor`, `peor`, `más mala que`], 1, `Peor is the superlative of mala.`],
    [`Estoy ___.`, [`muy cansadísimo`, `cansadísimo`, `más cansadísimo`], 1, `-ísimo already means very, so muy is not added.`],
    [`Hay ___ gente en la sala.`, [`demasiado`, `demasiados`, `demasiada`], 2, `Demasiada agrees with the feminine noun gente.`],
    [`Estoy ___ cansado que no puedo trabajar.`, [`tan`, `tanto`, `más`], 0, `Tan + adjective + que.`],
    [`Which sentence is correct?`, [`No veo nadie.`, `No veo a nadie.`, `Veo a no nadie.`], 1, `The negative after the verb needs no before it, and a person takes a.`],
    [`"Me siento bastante mejor" means`, [`I feel quite a bit better`, `I feel too much better`, `I feel worse`], 0, `Bastante means quite or fairly.`]
  ],
  review: true,
  draft: true
  },
  {
  id: 'describing-pain', level: 'A2', unit: 'How are you doing?', title: `Describing pain`,
  summary: `Ask where and what kind of pain: punzante, ardor, presión, piquete, va y viene, constante, del 0 al 10, ¿algo lo mejora?`,
  body: `<p>Pain is the symptom patients mention most, and the one where precise words help the most. The lesson on body symptoms gives you the body parts and the lesson on gustar and doler shows how <i>doler</i> works. Here are the words for the character of the pain.</p>
<h3>Questions to ask</h3>
<ul><li><i>¿Dónde le duele?</i> – Where does it hurt?</li><li><i>¿Cómo es el dolor?</i> – What is the pain like?</li><li><i>¿Es constante o va y viene?</i> – Is it constant, or does it come and go?</li><li><i>Del cero al diez, ¿cuánto le duele?</i> – From zero to ten, how much does it hurt?</li><li><i>¿Algo lo mejora o lo empeora?</i> – Does anything make it better or worse?</li></ul>
<h3>Words for the kind of pain</h3>
<table><tr><th>Spanish</th><th>English</th></tr><tr><td>un dolor punzante</td><td>a sharp, stabbing pain</td></tr><tr><td>un ardor</td><td>a burning feeling</td></tr><tr><td>una presión</td><td>pressure, tightness</td></tr><tr><td>como un piquete</td><td>like a sting or prick</td></tr><tr><td>un dolor sordo</td><td>a dull ache</td></tr><tr><td>constante / va y viene</td><td>constant / comes and goes</td></tr></table>
<p>Body parts take the article, not the possessive: <i>me duele la cabeza</i>, not <i>mi cabeza</i>. The verb agrees with what hurts: <i>me duele el brazo, me duelen los pies</i>. To describe the feeling, use <i>sentir</i> or <i>tener</i>: <i>siento presión, tengo un ardor</i>. The pronouns <i>lo</i> and <i>la</i> in <i>¿Algo lo mejora?</i> stand for <i>el dolor</i>.</p>
<h3>In use</h3>
<div class="ex"><b>¿Dónde le duele?</b><span>Where does it hurt?</span></div>
<div class="ex"><b>¿Cómo es el dolor: punzante, quemante o como presión?</b><span>What is the pain like: sharp, burning or like pressure?</span></div>
<div class="ex"><b>Es como un piquete.</b><span>It is like a sting.</span></div>
<div class="ex"><b>Siento un ardor en el estómago.</b><span>I feel a burning in my stomach.</span></div>
<div class="ex"><b>Siento presión en el pecho.</b><span>I feel pressure in my chest.</span></div>
<div class="ex"><b>El dolor va y viene.</b><span>The pain comes and goes.</span></div>
<div class="ex"><b>Es constante, no se quita.</b><span>It is constant, it does not go away.</span></div>
<div class="ex"><b>Del cero al diez, ¿cuánto le duele?</b><span>From zero to ten, how much does it hurt?</span></div>
<div class="ex"><b>¿Algo lo mejora o lo empeora?</b><span>Does anything make it better or worse?</span></div>
<div class="ex"><b>Me duele más cuando respiro hondo.</b><span>It hurts more when I take a deep breath.</span></div>
<div class="ex"><b>Me duele la cabeza desde ayer.</b><span>My head has hurt since yesterday.</span></div>
<div class="note">Clinical tip: pressure or tightness in the chest, with a cold sweat or trouble breathing, is an emergency. Tell the patient or family: <i>Llame al 911 ahora.</i> Ask about the start, place, kind, scale and what helps, in that order, one question at a time. Anxiety can also cause chest pain, but never assume it.</div>
<h3>Common mistakes</h3>
<p><s>Me duele los pies.</s> → <b>Me duelen los pies.</b> Doler agrees with what hurts, and los pies is plural.</p>
<p><s>Me duele mi cabeza.</s> → <b>Me duele la cabeza.</b> Body parts take the article, because the me already shows whose it is.</p>
<p><s>Tengo duele la cabeza.</s> → <b>Me duele la cabeza.</b> Doler is the verb, so tener is not added.</p>`,
  quiz: [
    [`¿Dónde ___ duele?`, [`lo`, `le`, `se`], 1, `With doler, the person is the indirect object: le for usted.`],
    [`Me ___ los pies.`, [`duele`, `duelen`, `dolen`], 1, `Doler agrees with what hurts: los pies, plural.`],
    [`"Un dolor punzante" is`, [`a dull ache`, `a sharp, stabbing pain`, `no pain`], 1, `Punzante means stabbing, sharp.`],
    [`How do you ask if pain is constant or intermittent?`, [`¿Es constante o va y viene?`, `¿Es constante a ir y venir?`, `¿Es va y viene?`], 0, `Va y viene means comes and goes.`],
    [`Siento ___ en el pecho.`, [`mi presión`, `presión`, `la presionar`], 1, `Siento + noun: siento presión.`],
    [`Del cero ___ diez, ¿cuánto le duele?`, [`en`, `al`, `con`], 1, `Del cero al diez: de + a.`],
    [`¿Algo lo mejora? Here "lo" refers to`, [`el dolor`, `el doctor`, `el brazo`], 0, `Lo stands for the pain: does anything make it better?`]
  ],
  draft: true
  },
  {
  id: 'sleep-appetite-energy', level: 'A2', unit: 'How are you doing?', title: `Sleep, appetite and energy`,
  summary: `Ask and answer about sleep, appetite, weight and energy: me cuesta dormirme, no me da hambre, he bajado de peso, me canso.`,
  body: `<p>Sleep, appetite and energy are the three first questions of nearly every psychiatric interview. Changes in them are often the first sign of depression, anxiety or mania, and patients answer easily because the questions are about the body.</p>
<h3>Sleep</h3>
<ul><li><i>¿Cómo ha dormido esta semana?</i></li><li><i>¿Cuántas horas duerme por la noche?</i></li><li><i>Me cuesta dormirme.</i> – It is hard for me to fall asleep.</li><li><i>Me despierto en la madrugada.</i> – I wake up before dawn.</li><li><i>Me duermo, pero me despierto varias veces.</i></li></ul>
<h3>Appetite and weight</h3>
<ul><li><i>No me da hambre.</i> – I do not feel hungry.</li><li><i>Estoy comiendo menos que antes.</i></li><li><i>He bajado de peso.</i> – I have lost weight.</li><li><i>He subido de peso.</i> – I have gained weight.</li></ul>
<h3>Energy and interest</h3>
<ul><li><i>Me canso mucho.</i> – I get tired a lot.</li><li><i>No tengo energía.</i> / <i>No tengo ganas de nada.</i></li></ul>
<p>Three patterns to master. <i>Costar</i> works like <i>gustar</i>: <i>me cuesta dormirme</i> (the thing that is hard is the infinitive). <i>Dar hambre</i> also takes the indirect pronoun: <i>me da hambre</i>, and the negative puts <i>no</i> before the pronoun: <i>no me da hambre</i>. <i>Bajar de peso</i> and <i>subir de peso</i> take <i>de</i>. The perfect with <i>he, ha</i> (see the lesson on the present perfect) suits a recent change that continues: <i>he bajado</i>, <i>¿cómo ha dormido?</i></p>
<h3>In use</h3>
<div class="ex"><b>¿Cómo ha dormido esta semana?</b><span>How have you slept this week?</span></div>
<div class="ex"><b>Me cuesta dormirme.</b><span>It is hard for me to fall asleep.</span></div>
<div class="ex"><b>Me despierto en la madrugada y ya no puedo volver a dormir.</b><span>I wake up before dawn and cannot go back to sleep.</span></div>
<div class="ex"><b>No me da hambre.</b><span>I do not feel hungry.</span></div>
<div class="ex"><b>He bajado de peso sin querer.</b><span>I have lost weight without trying.</span></div>
<div class="ex"><b>No tengo ganas de nada.</b><span>I do not feel like doing anything.</span></div>
<div class="ex"><b>Me canso mucho cuando camino.</b><span>I get very tired when I walk.</span></div>
<div class="ex"><b>¿Cuántas horas duerme por la noche?</b><span>How many hours do you sleep at night?</span></div>
<div class="ex"><b>¿Se siente descansado cuando se levanta?</b><span>Do you feel rested when you get up?</span></div>
<div class="ex"><b>Últimamente no tengo energía para nada.</b><span>Lately I have no energy for anything.</span></div>
<div class="ex"><b>Mi hijo se duerme en clase.</b><span>My son falls asleep in class.</span></div>
<div class="note">Clinical tip: ask for numbers: hours of sleep, kilos or pounds lost, and since when (<i>¿Desde cuándo?</i>). Ask whether the change was on purpose. Little need for sleep with lots of energy can point toward mania, so ask both ways: <i>¿Ha dormido menos pero se siente con mucha energía?</i></div>
<h3>Common mistakes</h3>
<p><s>Me cuesta a dormirme.</s> → <b>Me cuesta dormirme.</b> After costar, the infinitive follows directly, with no preposition.</p>
<p><s>Me da no hambre.</s> → <b>No me da hambre.</b> The negative goes before the pronoun and verb.</p>
<p><s>He bajado el peso.</s> → <b>He bajado de peso.</b> The usual phrase for losing weight is bajar de peso.</p>`,
  quiz: [
    [`Me ___ dormirme por la noche.`, [`cuesto`, `cuesta`, `cuestan`], 1, `Costar works like gustar. The infinitive is singular, so cuesta.`],
    [`No me ___ hambre.`, [`da`, `doy`, `dan`], 0, `Dar hambre: me da hambre.`],
    [`"He bajado de peso" means`, [`I have lost weight`, `I have gained weight`, `I went down the stairs`], 0, `Bajar de peso means to lose weight.`],
    [`How do you ask about sleep this week?`, [`¿Cómo ha dormido esta semana?`, `¿Cómo duerme semana?`, `¿Qué ha dormido?`], 0, `¿Cómo ha dormido? uses the present perfect.`],
    [`Me despierto ___ la madrugada.`, [`en`, `a`, `de`], 0, `En la madrugada means in the early hours.`],
    [`"No tengo ganas de nada" is most likely a sign of`, [`low interest or low mood`, `a full stomach`, `good sleep`], 0, `It means I do not feel like doing anything. Ask more about mood.`],
    [`Which sentence is correct?`, [`Me canso mucho.`, `Me cansa mucho yo.`, `Estoy cansar mucho.`], 0, `Cansarse is reflexive: me canso.`]
  ],
  draft: true
  },
  {
  id: 'review-a2-clinical', level: 'A2', unit: 'How are you doing?', title: `Review: How are you doing?`,
  summary: `One page to check how to ask about pain, sleep, appetite and energy.`,
  body: `<p>This review brings together the two lessons of the unit: describing pain (<i>¿dónde le duele?, punzante, ardor, presión, va y viene, del cero al diez</i>) and sleep, appetite and energy (<i>me cuesta dormirme, no me da hambre, he bajado de peso, me canso</i>).</p>
<table><tr><th>Topic</th><th>Question</th><th>Typical answer</th></tr><tr><td>place</td><td>¿Dónde le duele?</td><td>Me duele el pecho.</td></tr><tr><td>kind</td><td>¿Cómo es el dolor?</td><td>Es punzante. Siento presión.</td></tr><tr><td>pattern</td><td>¿Es constante?</td><td>Va y viene.</td></tr><tr><td>scale</td><td>Del cero al diez…</td><td>Siete.</td></tr><tr><td>sleep</td><td>¿Cómo ha dormido?</td><td>Me cuesta dormirme.</td></tr><tr><td>appetite</td><td>¿Cómo está su apetito?</td><td>No me da hambre.</td></tr><tr><td>weight</td><td>¿Ha cambiado de peso?</td><td>He bajado de peso.</td></tr><tr><td>energy</td><td>¿Tiene energía?</td><td>Me canso mucho.</td></tr></table>
<h3>The commonest confusions</h3>
<ul><li><b>Doler:</b> agrees with what hurts (<i>me duelen los pies</i>); the body part takes the article.</li><li><b>Costar and dar:</b> work like gustar (<i>me cuesta, me da hambre</i>).</li><li><b>Negative order:</b> <i>no me da hambre</i>, never <i>me da no hambre</i>.</li><li><b>Bajar de peso:</b> takes de.</li><li><b>Perfect for recent change:</b> <i>he bajado, ha dormido</i>.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>¿Dónde le duele y cómo es el dolor?</b><span>Where does it hurt and what is the pain like?</span></div>
<div class="ex"><b>Es un dolor punzante que va y viene.</b><span>It is a sharp pain that comes and goes.</span></div>
<div class="ex"><b>Del cero al diez, hoy está en siete.</b><span>From zero to ten, today it is a seven.</span></div>
<div class="ex"><b>No me da hambre y he bajado de peso.</b><span>I do not feel hungry and I have lost weight.</span></div>
<div class="ex"><b>Me despierto a las cuatro y ya no me duermo.</b><span>I wake up at four and cannot fall asleep again.</span></div>
<div class="ex"><b>No tengo energía para nada.</b><span>I have no energy for anything.</span></div>
<div class="ex"><b>¿Algo lo mejora o lo empeora?</b><span>Does anything make it better or worse?</span></div>
<div class="ex"><b>Me canso cuando subo las escaleras.</b><span>I get tired when I climb the stairs.</span></div>
<div class="ex"><b>Si tiene dolor fuerte en el pecho, llame al 911.</b><span>If you have strong chest pain, call 911.</span></div>
<div class="ex"><b>Mi hija duerme muy poco desde el lunes.</b><span>My daughter has slept very little since Monday.</span></div>`,
  quiz: [
    [`Me ___ los brazos.`, [`duele`, `duelen`, `dolen`], 1, `Los brazos is plural, so duelen.`],
    [`Me duele ___ cabeza.`, [`mi`, `la`, `una mi`], 1, `Body parts take the article.`],
    [`"Un ardor" is`, [`a burning feeling`, `an ear`, `a pill`], 0, `Ardor means burning.`],
    [`How do you say the pain comes and goes?`, [`Va y viene.`, `Está yendo vino.`, `Viene va.`], 0, `Va y viene.`],
    [`Del cero ___ diez, ¿cuánto le duele?`, [`en`, `al`, `por`], 1, `Del cero al diez.`],
    [`Me ___ dormirme.`, [`cuesta`, `cuestan`, `cuesto`], 0, `Me cuesta + infinitive.`],
    [`___ me da hambre.`, [`No`, `Nada`, `Nadie`], 0, `The negative no goes before the pronoun: no me da hambre.`],
    [`He bajado ___ peso.`, [`el`, `de`, `en`], 1, `Bajar de peso.`],
    [`"Me despierto en la madrugada" means`, [`I wake up in the early hours`, `I wake up at noon`, `I go to bed early`], 0, `La madrugada is the early morning before dawn.`],
    [`¿Cómo ___ dormido esta semana?`, [`ha`, `he`, `hay`], 0, `Usted form of the perfect: ha dormido.`],
    [`Which question asks about what makes pain better?`, [`¿Algo lo mejora?`, `¿Algo lo mejor?`, `¿Alguien mejora?`], 0, `Mejorar is the verb: ¿Algo lo mejora?`],
    [`Which sign means you should tell the patient to call 911?`, [`mild sleepiness`, `pressure in the chest with trouble breathing`, `a small appetite`], 1, `Chest pressure with trouble breathing is an emergency.`]
  ],
  review: true,
  draft: true
  }
]);
