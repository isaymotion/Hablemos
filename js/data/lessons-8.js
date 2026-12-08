/* Lessons, part 8: the A1 units "Daily routine" and "Around town" (release 0.13.0, 8 lessons).
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'A1', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p> (not on review lessons).
   Quiz items: 7 per lesson, 12 for each review. Exactly one right answer each. No "after" field: the lesson order is set in lessons-zz-order.js.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'daily-routine', level: 'A1', unit: 'Daily routine', title: `Daily routine: me levanto, me baño, me acuesto`,
  summary: `Everyday reflexive verbs for asking about, and describing, a normal day.`,
  body: `<p>A day on the ward, or at home, is a list of small actions: waking up, washing, dressing, going to bed. Many of these verbs are <b>reflexive</b>: the person does the action to himself or herself, so the verb comes with <i>me, te, se</i>. Asking about a routine is one of the gentlest ways to see how a patient is doing. A change in the usual hours or in self-care is often the first sign of trouble. This lesson teaches the verbs as everyday vocabulary. The A2 lesson on feelings and reflexive verbs goes further.</p>
<table><tr><th>Verb</th><th>yo</th><th>usted / él / ella</th></tr><tr><td>levantarse (to get up)</td><td>me levanto</td><td>se levanta</td></tr><tr><td>despertarse (to wake up)</td><td>me despierto</td><td>se despierta</td></tr><tr><td>bañarse (to bathe)</td><td>me baño</td><td>se baña</td></tr><tr><td>ducharse (to shower)</td><td>me ducho</td><td>se ducha</td></tr><tr><td>vestirse (to get dressed)</td><td>me visto</td><td>se viste</td></tr><tr><td>peinarse (to comb one's hair)</td><td>me peino</td><td>se peina</td></tr><tr><td>acostarse (to go to bed)</td><td>me acuesto</td><td>se acuesta</td></tr><tr><td>dormirse (to fall asleep)</td><td>me duermo</td><td>se duerme</td></tr></table>
<h3>How it works</h3>
<ul><li><b>The small word matches the person:</b> yo = me, tú = te, usted / él / ella = se. <i>Me levanto, se levanta.</i></li><li><b>Some verbs change their stem:</b> <i>me despierto, me acuesto, me visto, me duermo</i> (see the lesson on stem-changing verbs).</li><li><b>Body parts and clothes take the article, not mi:</b> <i>me cepillo los dientes, me lavo las manos.</i></li><li><b>Time questions:</b> <i>¿A qué hora se levanta?</i> For clock times, see the lesson on time and frequency.</li><li><b>After a verb like necesitar or poder,</b> the small word follows the person: <i>¿Puede vestirse sin ayuda?</i> (you), <i>Quiero bañarme</i> (I).</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿A qué hora se levanta usted normalmente?</b><span>What time do you normally get up?</span></div>
<div class="ex"><b>Me levanto a las seis y media.</b><span>I get up at six thirty.</span></div>
<div class="ex"><b>Me baño por la noche, pero mi esposo se baña por la mañana.</b><span>I bathe at night, but my husband bathes in the morning.</span></div>
<div class="ex"><b>¿Se ducha todos los días?</b><span>Do you shower every day?</span></div>
<div class="ex"><b>Me cepillo los dientes después de comer.</b><span>I brush my teeth after eating.</span></div>
<div class="ex"><b>¿Puede vestirse sin ayuda?</b><span>Can you get dressed without help?</span></div>
<div class="ex"><b>Mi hija se despierta a las siete y se viste para la escuela.</b><span>My daughter wakes up at seven and gets dressed for school.</span></div>
<div class="ex"><b>Me acuesto tarde porque no tengo sueño.</b><span>I go to bed late because I am not sleepy.</span></div>
<div class="ex"><b>¿A qué hora se acuesta y a qué hora se duerme?</b><span>What time do you go to bed, and what time do you fall asleep?</span></div>
<div class="ex"><b>Hoy no quiero levantarme.</b><span>Today I do not want to get up.</span></div>
<div class="ex"><b>¿Necesita ayuda para bañarse?</b><span>Do you need help to bathe?</span></div>
<div class="ex"><b>Mis hijos se lavan las manos antes de comer.</b><span>My children wash their hands before eating.</span></div>
<div class="note">Clinical tip: ask about the routine with open, neutral questions: <i>¿Cómo es un día normal para usted?</i> Then check for change with <i>¿Se baña y se viste como siempre?</i> Self-care that has dropped is useful information, and the patient is rarely offended by a plain question.</div>
<h3>Common mistakes</h3>
<p><s>Yo levanto a las seis.</s> → <b>Me levanto a las seis.</b> Levantarse is reflexive, so the verb needs me.</p>
<p><s>Me cepillo mis dientes.</s> → <b>Me cepillo los dientes.</b> With one's own body parts Spanish uses the article, because me already shows whose they are.</p>
<p><s>Me acosto a las diez.</s> → <b>Me acuesto a las diez.</b> Acostarse changes o to ue in the present: me acuesto, se acuesta.</p>`,
  quiz: [
    [`Yo ___ a las seis.`, [`levanto`, `me levanto`, `se levanto`], 1, `A reflexive verb needs the small word for the person: yo = me.`],
    [`¿A qué hora ___ usted?`, [`me acuesto`, `acuesta`, `se acuesta`], 2, `Usted takes se, and acostarse changes o to ue: se acuesta.`],
    [`Mi hija ___ los dientes después de cenar.`, [`se cepilla`, `cepilla`, `me cepillo`], 0, `One other person takes se: se cepilla. Body parts take los, not mi.`],
    [`Which verb means "to get dressed"?`, [`bañarse`, `vestirse`, `acostarse`], 1, `Vestirse is to get dressed. Bañarse is to bathe.`],
    [`Me ___ a las diez.`, [`acosto`, `acuesta`, `acuesto`], 2, `Yo form of acostarse: me acuesto, with the stem change o to ue.`],
    [`"Me despierto a las cinco" means`, [`I wake up at five`, `I fall asleep at five`, `I get up at five`], 0, `Despertarse is to wake up. Levantarse is to get out of bed.`],
    [`¿Necesita ayuda para ___?`, [`bañarme`, `bañarse`, `bañarte`], 1, `After para the small word follows the person asked: usted = se, so bañarse.`]
  ],
  draft: true
  },
  {
  id: 'food-meals', level: 'A1', unit: 'Daily routine', title: `Food and meals: desayuno, comida, cena`,
  summary: `The three meals, hunger and thirst, and the questions that show how a patient is eating.`,
  body: `<p>How much a person eats is one of the first things we ask on a ward or in a clinic. Appetite changes with mood, sleep, medicine and stress. You need the names of the meals, a few words for amounts, and the questions that open the topic. The lesson on tener expressions already gave you <i>tengo hambre</i> and <i>tengo sed</i>. Here they become part of a conversation about food.</p>
<table><tr><th>Meal</th><th>Notes</th></tr><tr><td>el desayuno</td><td>breakfast. The verb is <i>desayunar</i>: <i>desayuno café y pan.</i></td></tr><tr><td>el almuerzo</td><td>lunch in many countries. In Mexico it is often a late-morning meal.</td></tr><tr><td>la comida</td><td>in Mexico, the main meal of the day, at midday. It also means "food".</td></tr><tr><td>la cena</td><td>dinner or supper. The verb is <i>cenar</i>.</td></tr><tr><td>la merienda</td><td>a snack, often in the afternoon</td></tr></table>
<h3>Amounts and ways of eating</h3>
<ul><li><b>comer bien / mal / poco / mucho:</b> <i>Como poco. No come bien.</i> (After a verb, <i>mucho</i> and <i>poco</i> do not change.)</li><li><b>tener hambre / sed</b> use <i>mucha</i>, because hambre is a feminine noun: <i>Tengo mucha hambre.</i></li><li><b>No ... nada:</b> <i>Hoy no comí nada.</i> (nothing at all)</li><li><b>On the hospital tray:</b> la bandeja, la sopa, el pan, el jugo, la fruta, la leche, un vaso de agua.</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Qué desayuna normalmente?</b><span>What do you normally have for breakfast?</span></div>
<div class="ex"><b>Desayuno café y pan dulce.</b><span>I have coffee and sweet bread for breakfast.</span></div>
<div class="ex"><b>La comida es a las dos de la tarde.</b><span>The main meal is at two in the afternoon.</span></div>
<div class="ex"><b>¿Qué comió hoy?</b><span>What did you eat today?</span></div>
<div class="ex"><b>Hoy solo comí una manzana.</b><span>Today I only ate an apple.</span></div>
<div class="ex"><b>Tengo sed. ¿Me puede traer un vaso de agua?</b><span>I am thirsty. Can you bring me a glass of water?</span></div>
<div class="ex"><b>Aquí tiene su bandeja con la cena.</b><span>Here is your tray with dinner.</span></div>
<div class="ex"><b>¿Come bien últimamente?</b><span>Have you been eating well lately?</span></div>
<div class="ex"><b>Como poco porque no tengo apetito.</b><span>I eat little because I have no appetite.</span></div>
<div class="ex"><b>¿Tiene alergia a algún alimento?</b><span>Are you allergic to any food?</span></div>
<div class="ex"><b>En el hospital la cena es a las cinco y media.</b><span>In the hospital, dinner is at five thirty.</span></div>
<div class="ex"><b>¿Quiere sopa o ensalada?</b><span>Do you want soup or salad?</span></div>
<div class="note">Clinical tip: because almuerzo and comida mean different meals in different places, ask about the time instead of the name when it matters: <i>¿A qué hora come normalmente?</i> A short, open question such as <i>¿Qué comió ayer?</i> tells you more about appetite than <i>¿Come bien?</i></div>
<h3>Common mistakes</h3>
<p><s>Estoy hambre.</s> → <b>Tengo hambre.</b> Hunger, thirst, cold and sleepiness take tener, not estar.</p>
<p><s>Tengo mucho hambre.</s> → <b>Tengo mucha hambre.</b> Hambre is feminine, so the word before it is mucha, even though it takes el in the singular.</p>
<p><s>Hoy comí nada.</s> → <b>Hoy no comí nada.</b> When nada comes after the verb, Spanish needs no before the verb as well.</p>`,
  quiz: [
    [`Tengo ___ sed.`, [`mucho`, `muy`, `mucha`], 2, `Sed is feminine, so the word before it is mucha.`],
    [`"¿Qué desayuna?" asks`, [`What do you eat for dinner?`, `What do you eat for breakfast?`, `What do you eat at noon?`], 1, `Desayunar is to have breakfast.`],
    [`Yo ___ sed.`, [`tengo`, `estoy`, `soy`], 0, `Thirst takes tener: tengo sed.`],
    [`"Como poco" means`, [`I eat a lot`, `I eat well`, `I eat little`], 2, `Poco is little, so como poco is I eat little.`],
    [`Hoy no comí ___.`, [`nadie`, `nada`, `algo`], 1, `Nada means nothing. The sentence needs no before the verb, and the object is a thing, not a person.`],
    [`Aquí tiene su bandeja ___ la cena.`, [`con`, `por`, `desde`], 0, `The tray comes with the dinner: con.`],
    [`In Mexico, "la comida" is usually`, [`a snack`, `breakfast`, `the main meal at midday`], 2, `In Mexico la comida is the main meal of the day, around midday.`]
  ],
  draft: true
  },
  {
  id: 'weather-seasons', level: 'A1', unit: 'Daily routine', title: `Weather and seasons: hace frío, llueve, está nublado`,
  summary: `Say what the weather is like with hace, llueve and está, and talk about the seasons and how they affect mood.`,
  body: `<p>Weather is easy small talk, and it helps you build rapport before harder questions. It is also clinically useful: many people sleep, eat and feel differently in different seasons, and heat and cold matter for the safety of patients who go outside. Spanish uses a few patterns that differ from English. The main one is <b>hace + noun</b>: <i>Hace frío</i> (literally "it makes cold").</p>
<table><tr><th>Pattern</th><th>Examples</th></tr><tr><td>hace + noun</td><td>hace frío, hace calor, hace sol, hace viento, hace fresco</td></tr><tr><td>verb only</td><td>llueve (it rains), nieva (it snows)</td></tr><tr><td>está + adjective</td><td>está nublado (cloudy), está despejado (clear), está lloviendo (it is raining now)</td></tr><tr><td>the seasons</td><td>la primavera, el verano, el otoño, el invierno</td></tr></table>
<h3>Points to keep</h3>
<ul><li><b>Hace takes mucho, not muy:</b> <i>Hace mucho calor.</i> (see the lesson on muy and mucho)</li><li><b>People use tener, the weather uses hacer:</b> <i>Tengo frío</i> (I am cold), <i>Hace frío</i> (it is cold).</li><li><b>Asking:</b> <i>¿Qué tiempo hace hoy?</i> The word <i>tiempo</i> means both weather and time.</li><li><b>Seasons:</b> use <i>en</i> and the article: <i>en el verano</i>, or just <i>en verano</i>.</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Qué tiempo hace hoy?</b><span>What is the weather like today?</span></div>
<div class="ex"><b>Hoy hace mucho frío.</b><span>It is very cold today.</span></div>
<div class="ex"><b>Hace calor en el cuarto.</b><span>It is hot in the room.</span></div>
<div class="ex"><b>Hace mucho viento y está nublado.</b><span>It is very windy and cloudy.</span></div>
<div class="ex"><b>Aquí llueve mucho en verano.</b><span>It rains a lot here in summer.</span></div>
<div class="ex"><b>Donde vivo nieva mucho en invierno.</b><span>Where I live it snows a lot in winter.</span></div>
<div class="ex"><b>Hace sol hoy. ¿Quiere salir al patio?</b><span>It is sunny today. Do you want to go out to the patio?</span></div>
<div class="ex"><b>Está lloviendo. Lleve un paraguas.</b><span>It is raining. Take an umbrella.</span></div>
<div class="ex"><b>En invierno me siento más triste.</b><span>In winter I feel sadder.</span></div>
<div class="ex"><b>Con el calor no duermo bien.</b><span>With the heat I do not sleep well.</span></div>
<div class="ex"><b>Mi estación favorita es la primavera.</b><span>My favorite season is spring.</span></div>
<div class="ex"><b>Hoy está nublado y me siento sin energía.</b><span>Today it is cloudy and I feel without energy.</span></div>
<div class="note">Clinical tip: ask about the seasons when you take a history of mood: <i>¿En qué época del año se siente peor?</i> A pattern that comes back every winter, or every summer, is worth writing down. On hot days remind patients on the ward to drink water, and on cold days to bring a jacket to the patio.</div>
<h3>Common mistakes</h3>
<p><s>Es frío hoy.</s> → <b>Hace frío hoy.</b> To describe the weather with a noun, Spanish uses hacer, not ser.</p>
<p><s>Hace muy calor.</s> → <b>Hace mucho calor.</b> Calor is a noun here, so it takes mucho, not muy.</p>
<p><s>Estoy calor.</s> → <b>Tengo calor.</b> A person who feels hot or cold uses tener, not estar.</p>`,
  quiz: [
    [`Hoy ___ mucho frío.`, [`es`, `hace`, `está`], 1, `Weather with a noun uses hacer: hace frío.`],
    [`Hace ___ calor.`, [`muy`, `mucha`, `mucho`], 2, `After hace the noun calor takes mucho.`],
    [`Yo ___ calor.`, [`tengo`, `hago`, `soy`], 0, `A person who feels hot uses tener: tengo calor.`],
    [`"Llueve" means`, [`It is snowing`, `It is raining`, `It is windy`], 1, `Llover is to rain.`],
    [`Which one is a season?`, [`el viento`, `el calor`, `el otoño`], 2, `El otoño is autumn. The seasons are primavera, verano, otoño and invierno.`],
    [`El cielo está ___.`, [`nublado`, `nublada`, `nublo`], 0, `Está nublado is the usual pattern for cloudy sky. It describes the weather in general, so it is masculine.`],
    [`En ___ nieva en muchos lugares.`, [`verano`, `invierno`, `primavera`], 1, `Snow comes in winter: invierno.`]
  ],
  draft: true
  },
  {
  id: 'review-a1-daily', level: 'A1', unit: 'Daily routine', title: `Review: daily routine, meals and weather`,
  summary: `The reflexive verbs, the meals and the weather patterns of this unit on one page, with a mixed quiz.`,
  body: `<p>This unit gave you the words for an ordinary day: how it starts, what is eaten and what the weather is doing. These are the words for the opening of most interviews, and they help you see what has changed. Use this page to check that each point still works.</p>
<h3>The unit at a glance</h3>
<table><tr><th>Point</th><th>Model sentence</th></tr><tr><td>Reflexive routine verbs</td><td>Me levanto a las siete y me ducho.</td></tr><tr><td>Reflexive with usted</td><td>¿A qué hora se acuesta usted?</td></tr><tr><td>Body parts with an article</td><td>Me cepillo los dientes.</td></tr><tr><td>Meals</td><td>Desayuno café, almuerzo temprano y ceno poco.</td></tr><tr><td>Hunger and thirst</td><td>Tengo mucha hambre y mucha sed.</td></tr><tr><td>Weather with hacer</td><td>Hace mucho calor hoy.</td></tr><tr><td>Weather with a verb or estar</td><td>Llueve. Está nublado.</td></tr><tr><td>Seasons</td><td>En invierno duermo más.</td></tr></table>
<h3>Commonest confusions</h3>
<ul><li><b>Reflexive or not:</b> <i>Me levanto</i> (I get up) needs me. <i>Levanto la mano</i> (I raise my hand) does not, because the action goes to something else.</li><li><b>Tener or estar:</b> hunger, thirst, heat and cold in a person take tener: <i>Tengo frío.</i> The weather takes hacer: <i>Hace frío.</i></li><li><b>Mucho or muy:</b> <i>muy</i> goes before an adjective or adverb (<i>muy cansado</i>), <i>mucho</i> before a noun (<i>mucho calor, mucha sed</i>).</li><li><b>Stem changes:</b> <i>me acuesto, me despierto, me visto, me duermo</i>, but <i>nos acostamos</i>.</li><li><b>Nada:</b> after the verb it needs no: <i>No comí nada.</i></li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Me despierto muy temprano y no puedo volver a dormir.</b><span>I wake up very early and cannot go back to sleep.</span></div>
<div class="ex"><b>¿Se baña y se viste sin ayuda?</b><span>Do you bathe and get dressed without help?</span></div>
<div class="ex"><b>Mi hijo se levanta tarde los domingos.</b><span>My son gets up late on Sundays.</span></div>
<div class="ex"><b>¿Qué desayunó hoy?</b><span>What did you have for breakfast today?</span></div>
<div class="ex"><b>No tengo hambre, pero tengo mucha sed.</b><span>I am not hungry, but I am very thirsty.</span></div>
<div class="ex"><b>La comida es a las dos y la cena a las seis.</b><span>The main meal is at two and dinner at six.</span></div>
<div class="ex"><b>Hoy hace mucho calor. Tome agua, por favor.</b><span>It is very hot today. Please drink water.</span></div>
<div class="ex"><b>En verano me cuesta dormir porque hace calor.</b><span>In summer I find it hard to sleep because it is hot.</span></div>
<div class="ex"><b>Está lloviendo y no quiero salir.</b><span>It is raining and I do not want to go out.</span></div>
<div class="note">Clinical tip: a good opening sequence for a routine is <i>¿A qué hora se levanta? ¿Qué desayuna? ¿Cómo pasa el día? ¿A qué hora se acuesta?</i> Four short questions give you sleep, appetite and activity.</div>`,
  quiz: [
    [`Yo ___ a las siete.`, [`levanto`, `me levanto`, `se levanta`], 1, `A reflexive verb needs me with yo.`],
    [`Tengo ___ sed.`, [`muy`, `mucho`, `mucha`], 2, `Sed is feminine, so mucha.`],
    [`Hoy hace ___ calor.`, [`mucho`, `muy`, `mucha`], 0, `Hace takes a noun, and a noun takes mucho.`],
    [`¿A qué hora ___ usted?`, [`te acuestas`, `se acuesta`, `me acuesto`], 1, `Usted takes se, and the verb has the stem change: se acuesta.`],
    [`Which meal is in the evening?`, [`el desayuno`, `el almuerzo`, `la cena`], 2, `La cena is dinner or supper.`],
    [`Hoy ___ nublado.`, [`está`, `hace`, `es`], 0, `Cloudy sky takes estar: está nublado.`],
    [`Yo ___ frío.`, [`soy`, `estoy`, `tengo`], 2, `A person who is cold uses tener: tengo frío.`],
    [`Me ___ los dientes.`, [`cepillo`, `cepillar`, `se cepilla`], 0, `Yo form with me: me cepillo. Body parts take the article los.`],
    [`"No como mucho" means`, [`I eat a lot`, `I do not eat much`, `I do not eat anything`], 1, `No ... mucho is not much. Nothing at all would be nada.`],
    [`En ___ hace mucho calor en muchos lugares.`, [`invierno`, `verano`, `otoño`], 1, `Summer is the hot season: verano.`],
    [`Mi hija ___ a las siete.`, [`se despierta`, `me despierto`, `despierta`], 0, `One other person takes se: se despierta.`],
    [`Hoy no comí ___.`, [`algo`, `alguien`, `nada`], 2, `After no comí, the word for nothing is nada.`]
  ],
  draft: true,
  review: true
  },
  {
  id: 'places-town', level: 'A1', unit: 'Around town', title: `Places in town: ¿dónde está la farmacia?`,
  summary: `Names of everyday places, ¿dónde está…? and the words that say what is next to what.`,
  body: `<p>Patients need to know where the pharmacy, the clinic and the bus stop are, and you will often be asked the same. This lesson gives you the places and the simple words to say where they are. Location of a thing uses <b>estar</b> (see the lesson on hay and estar). Two small contractions appear all the time: <b>a + el = al</b> and <b>de + el = del</b> (see the lesson on articles and contractions).</p>
<table><tr><th>Place</th><th>Place</th></tr><tr><td>la farmacia (pharmacy)</td><td>el banco (bank)</td></tr><tr><td>la clínica (clinic)</td><td>el hospital (hospital)</td></tr><tr><td>la parada del camión (bus stop)</td><td>el supermercado (supermarket)</td></tr><tr><td>la tienda (store)</td><td>el parque (park)</td></tr><tr><td>la iglesia (church)</td><td>la escuela (school)</td></tr></table>
<h3>Saying where</h3>
<ul><li><b>¿Dónde está…?</b> asks where a place is. <i>¿Dónde está la farmacia?</i></li><li><b>al lado de</b> (next to), <b>enfrente de</b> (across from), <b>cerca de</b> (near), <b>lejos de</b> (far from), <b>entre</b> (between). The lesson on position words and the directions lesson have more.</li><li><b>A + el = al, de + el = del:</b> <i>Voy al banco. Está al lado del banco.</i> With la, las and los nothing joins: <i>Voy a la farmacia.</i></li><li><b>Distance in blocks:</b> <i>a dos cuadras</i> (two blocks away). <i>Cuadra</i> is the usual word in Mexico and the US.</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Dónde está la farmacia?</b><span>Where is the pharmacy?</span></div>
<div class="ex"><b>La farmacia está al lado del banco.</b><span>The pharmacy is next to the bank.</span></div>
<div class="ex"><b>La clínica está enfrente del parque.</b><span>The clinic is across from the park.</span></div>
<div class="ex"><b>La parada del camión está cerca de aquí.</b><span>The bus stop is near here.</span></div>
<div class="ex"><b>Voy al banco y luego a la farmacia.</b><span>I am going to the bank and then to the pharmacy.</span></div>
<div class="ex"><b>¿Está lejos del hospital?</b><span>Is it far from the hospital?</span></div>
<div class="ex"><b>Mi casa está lejos de la clínica.</b><span>My house is far from the clinic.</span></div>
<div class="ex"><b>Hay un supermercado a dos cuadras de aquí.</b><span>There is a supermarket two blocks from here.</span></div>
<div class="ex"><b>La clínica está en la calle Principal, número ciento veinte.</b><span>The clinic is on Main Street, number one hundred twenty.</span></div>
<div class="ex"><b>¿Va a ir a la iglesia el domingo?</b><span>Are you going to go to church on Sunday?</span></div>
<div class="ex"><b>Mañana tengo cita en el hospital y después voy a la farmacia.</b><span>Tomorrow I have an appointment at the hospital and afterward I go to the pharmacy.</span></div>
<div class="ex"><b>El banco está cerrado hoy.</b><span>The bank is closed today.</span></div>
<div class="note">Clinical tip: when you give a patient a pharmacy or clinic address, say it and write it down. Then check: <i>¿Sabe cómo llegar?</i> A patient who cannot get to the pharmacy cannot take the medicine, and many people will not say so unless asked.</div>
<h3>Common mistakes</h3>
<p><s>Voy a el banco.</s> → <b>Voy al banco.</b> A and el always join into al.</p>
<p><s>La farmacia está al lado el banco.</s> → <b>La farmacia está al lado del banco.</b> The phrase al lado de ends in de, and de + el becomes del.</p>
<p><s>¿Dónde es la clínica?</s> → <b>¿Dónde está la clínica?</b> Where a place is located takes estar.</p>`,
  quiz: [
    [`Voy ___ banco.`, [`a el`, `al`, `del`], 1, `A + el always becomes al.`],
    [`La farmacia está al lado ___ banco.`, [`al`, `de el`, `del`], 2, `De + el becomes del.`],
    [`¿Dónde ___ la clínica?`, [`está`, `es`, `hay`], 0, `Location of a particular place takes estar.`],
    [`"Enfrente de" means`, [`behind`, `across from`, `inside`], 1, `Enfrente de is across from or opposite.`],
    [`Which place sells medicine?`, [`el banco`, `la parada`, `la farmacia`], 2, `La farmacia is the pharmacy.`],
    [`El hospital está ___ de aquí.`, [`lejos`, `dentro`, `debajo`], 0, `Lejos de is far from. The others do not fit a distance.`],
    [`Voy ___ farmacia.`, [`al`, `a la`, `a el`], 1, `With a feminine noun nothing joins: a la farmacia.`]
  ],
  draft: true
  },
  {
  id: 'shopping-prices', level: 'A1', unit: 'Around town', title: `Shopping and prices: ¿cuánto cuesta?`,
  summary: `Ask and say prices in dólares, choose how to pay, and handle the pharmacy counter.`,
  body: `<p>Cost is a clinical issue. Many patients stop a medicine because it is too expensive, and many do not say so. You need to ask a price, say a price, and understand the words at a pharmacy or a payment desk. Prices use the numbers from the lesson on numbers and dates, and the verb <b>costar</b>, which agrees with what is bought: <i>cuesta</i> (one thing), <i>cuestan</i> (more than one).</p>
<table><tr><th>Say</th><th>Meaning</th></tr><tr><td>¿Cuánto cuesta?</td><td>How much does it cost? (one thing)</td></tr><tr><td>¿Cuánto cuestan?</td><td>How much do they cost? (more than one)</td></tr><tr><td>¿Cuánto es?</td><td>How much is it? (a total)</td></tr><tr><td>en efectivo / con tarjeta</td><td>in cash / by card</td></tr><tr><td>el copago</td><td>the fixed amount paid at a visit or at the pharmacy</td></tr><tr><td>la receta, el seguro</td><td>the prescription, the insurance</td></tr></table>
<h3>Points to keep</h3>
<ul><li><b>Dólares is plural</b> for any amount over one: <i>diez dólares</i>. With cents: <i>tres dólares con cincuenta centavos.</i></li><li><b>Pay in cash, pay by card:</b> <i>pagar en efectivo, pagar con tarjeta.</i></li><li><b>Cheap and expensive:</b> <i>barato</i> and <i>caro</i> agree with the thing: <i>La receta es cara.</i></li><li><b>Asking about money gently:</b> <i>¿Puede pagar sus medicinas?</i></li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Cuánto cuesta este medicamento?</b><span>How much does this medicine cost?</span></div>
<div class="ex"><b>Cuesta doce dólares.</b><span>It costs twelve dollars.</span></div>
<div class="ex"><b>Las pastillas cuestan veinte dólares.</b><span>The pills cost twenty dollars.</span></div>
<div class="ex"><b>¿Cuánto es en total?</b><span>How much is it in total?</span></div>
<div class="ex"><b>El copago es de diez dólares.</b><span>The copay is ten dollars.</span></div>
<div class="ex"><b>¿Va a pagar en efectivo o con tarjeta?</b><span>Are you going to pay in cash or by card?</span></div>
<div class="ex"><b>Voy a pagar con tarjeta.</b><span>I am going to pay by card.</span></div>
<div class="ex"><b>Tengo una receta de la doctora Navarro.</b><span>I have a prescription from Dr. Navarro.</span></div>
<div class="ex"><b>¿Tiene seguro médico?</b><span>Do you have health insurance?</span></div>
<div class="ex"><b>Hoy no tengo dinero. ¿Puedo pagar mañana?</b><span>I have no money today. Can I pay tomorrow?</span></div>
<div class="ex"><b>Es muy caro para mí.</b><span>It is very expensive for me.</span></div>
<div class="ex"><b>Su cambio es de tres dólares con cincuenta centavos.</b><span>Your change is three dollars and fifty cents.</span></div>
<div class="note">Clinical tip: ask about cost before a patient leaves with a new prescription: <i>¿Puede pagar esta medicina?</i> If the answer is no, tell the team. There may be a cheaper generic (<i>un genérico</i>) or a program that helps.</div>
<h3>Common mistakes</h3>
<p><s>Cuesta diez dólar.</s> → <b>Cuesta diez dólares.</b> Any amount over one dollar is plural: dólares.</p>
<p><s>Las pastillas cuesta veinte dólares.</s> → <b>Las pastillas cuestan veinte dólares.</b> Costar agrees with what is bought: pastillas is plural, so cuestan.</p>
<p><s>Voy a pagar en tarjeta.</s> → <b>Voy a pagar con tarjeta.</b> A card is the means of payment, so Spanish uses con. (In cash is en efectivo.)</p>`,
  quiz: [
    [`¿Cuánto ___ estas pastillas?`, [`cuesta`, `cuestan`, `cuestas`], 1, `Pastillas is plural, so cuestan.`],
    [`Cuesta diez ___.`, [`dólar`, `dolares`, `dólares`], 2, `Dólares is plural and carries the accent on the o.`],
    [`Voy a pagar ___ tarjeta.`, [`con`, `en`, `por`], 0, `By card is con tarjeta.`],
    [`"Pagar en efectivo" means`, [`to pay by card`, `to pay in cash`, `to pay later`], 1, `Efectivo is cash.`],
    [`What is "el copago"?`, [`The change you get back`, `The doctor's note`, `A fixed amount you pay at a visit or at the pharmacy`], 2, `Copago is the copay.`],
    [`Necesito una ___ para esta medicina.`, [`receta`, `tarjeta`, `cuenta`], 0, `La receta is the prescription.`],
    [`¿Cuánto es ___ total?`, [`el`, `en`, `de`], 1, `En total means in total.`]
  ],
  draft: true
  },
  {
  id: 'transport-getting-there', level: 'A1', unit: 'Around town', title: `Getting there: en carro, en camión, a pie`,
  summary: `How a patient got to the clinic, who brought them, how long it takes, and how they will get home.`,
  body: `<p>Transport decides whether a patient can come to appointments and get home safely. You will ask <i>¿Cómo llegó?</i> and <i>¿Quién lo trajo?</i> at triage, in the ED and at discharge. Spanish says <b>en</b> for a vehicle and <b>a pie</b> for walking. The verb <b>tardar</b> says how long a trip takes.</p>
<table><tr><th>Way of travelling</th><th>Spanish</th></tr><tr><td>by car</td><td>en carro (also en coche)</td></tr><tr><td>by bus</td><td>en camión (Mexico), en autobús (understood everywhere)</td></tr><tr><td>on foot</td><td>a pie</td></tr><tr><td>by taxi, subway, bike</td><td>en taxi, en metro, en bicicleta</td></tr><tr><td>a ride (US Spanish)</td><td>un raite; in Mexico also un aventón</td></tr></table>
<h3>Points to keep</h3>
<ul><li><b>How did you get here?</b> <i>¿Cómo llegó?</i> Answers: <i>Vine en camión. Vine a pie.</i> (Vine and llegó are past forms; see the lesson on irregular preterites.)</li><li><b>Who brought you?</b> <i>¿Quién lo trajo?</i> (a man), <i>¿Quién la trajo?</i> (a woman). <i>Mi hijo me trajo.</i></li><li><b>How long:</b> <i>Tardo media hora en llegar. ¿Cuánto tarda?</i> After tardar, use <b>en</b> before the verb.</li><li><b>Other regions:</b> bus words vary (guagua in the Caribbean, colectivo in some countries). Autobús works everywhere.</li></ul>
<h3>In use</h3>
<div class="ex"><b>¿Cómo llegó hoy a la clínica?</b><span>How did you get to the clinic today?</span></div>
<div class="ex"><b>Vine en camión.</b><span>I came by bus.</span></div>
<div class="ex"><b>Mi hijo me trajo en su carro.</b><span>My son brought me in his car.</span></div>
<div class="ex"><b>¿Quién lo trajo?</b><span>Who brought you?</span></div>
<div class="ex"><b>Vengo a pie porque vivo cerca.</b><span>I come on foot because I live nearby.</span></div>
<div class="ex"><b>Tardo cuarenta minutos en llegar.</b><span>It takes me forty minutes to get here.</span></div>
<div class="ex"><b>El camión pasa cada quince minutos.</b><span>The bus comes every fifteen minutes.</span></div>
<div class="ex"><b>¿Tiene carro o necesita transporte?</b><span>Do you have a car or do you need transportation?</span></div>
<div class="ex"><b>Un vecino me dio un raite.</b><span>A neighbor gave me a ride.</span></div>
<div class="ex"><b>¿Quién lo va a llevar a casa después de la cita?</b><span>Who is going to take you home after the appointment?</span></div>
<div class="ex"><b>Alguien tiene que llevarlo a casa.</b><span>Someone has to take him home.</span></div>
<div class="ex"><b>No debe manejar si le da mucho sueño.</b><span>You should not drive if you get very sleepy.</span></div>
<div class="note">Clinical tip: at discharge and after procedures with sedation, ask <i>¿Quién lo va a llevar a casa?</i> before the patient stands up. For a patient who lives far away, <i>¿Cuánto tarda en llegar?</i> helps you plan the appointment time.</div>
<h3>Common mistakes</h3>
<p><s>Vine por carro.</s> → <b>Vine en carro.</b> A vehicle you ride in takes en, not por.</p>
<p><s>Vengo en pie.</s> → <b>Vengo a pie.</b> On foot is the fixed phrase a pie.</p>
<p><s>Tardo una hora llegar.</s> → <b>Tardo una hora en llegar.</b> Tardar needs en before the infinitive.</p>`,
  quiz: [
    [`Vine ___ carro.`, [`por`, `en`, `a`], 1, `A vehicle takes en: en carro.`],
    [`Vengo ___ pie.`, [`en`, `por`, `a`], 2, `On foot is a pie.`],
    [`"¿Quién lo trajo?" asks`, [`Who brought you?`, `Who called you?`, `Who knows you?`], 0, `Traer is to bring. Lo is a man; for a woman, la.`],
    [`Tardo media hora ___ llegar.`, [`a`, `en`, `de`], 1, `Tardar takes en before the infinitive.`],
    [`"Un raite" means`, [`a ticket`, `a map`, `a ride`], 2, `Raite is US Spanish for a ride.`],
    [`¿Cómo ___ hoy a la clínica?`, [`llegó`, `llegué`, `llegaron`], 0, `Asking one person with usted takes llegó.`],
    [`Which one means "by bus"?`, [`a pie`, `en camión`, `en carro`], 1, `En camión (Mexico) or en autobús.`]
  ],
  draft: true
  },
  {
  id: 'review-a1-town', level: 'A1', unit: 'Around town', title: `Review: places, prices and getting there`,
  summary: `The places, price and travel patterns of this unit on one page, with a mixed quiz.`,
  body: `<p>This unit gave you the words to say where things are, what they cost and how a patient gets there. They come up when you give directions to a pharmacy, ask about cost and plan a discharge. Use this page to check that each point still works.</p>
<h3>The unit at a glance</h3>
<table><tr><th>Point</th><th>Model sentence</th></tr><tr><td>Where is it?</td><td>¿Dónde está la farmacia?</td></tr><tr><td>Next to, across from</td><td>Está al lado del banco, enfrente del parque.</td></tr><tr><td>a + el, de + el</td><td>Voy al banco. Vengo del hospital.</td></tr><tr><td>Price of one thing or several</td><td>Cuesta diez dólares. Cuestan veinte dólares.</td></tr><tr><td>Ways to pay</td><td>Voy a pagar en efectivo, o con tarjeta.</td></tr><tr><td>How you got here</td><td>Vine en camión. Vengo a pie.</td></tr><tr><td>Who brought you</td><td>¿Quién lo trajo? Mi hijo me trajo.</td></tr><tr><td>How long it takes</td><td>Tardo media hora en llegar.</td></tr></table>
<h3>Commonest confusions</h3>
<ul><li><b>Estar for location:</b> <i>¿Dónde está la clínica?</i> not <i>¿Dónde es?</i></li><li><b>Al and del:</b> only with el. <i>al banco, a la farmacia, del parque, de la clínica.</i></li><li><b>Cuesta or cuestan:</b> it follows what is bought. <i>La receta cuesta, las pastillas cuestan.</i></li><li><b>En, a, con:</b> <i>en carro</i> (vehicle), <i>a pie</i> (on foot), <i>con tarjeta</i> (card), <i>en efectivo</i> (cash).</li><li><b>Tardar en:</b> <i>Tarda una hora en llegar.</i></li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>La farmacia está enfrente de la clínica.</b><span>The pharmacy is across from the clinic.</span></div>
<div class="ex"><b>¿Está cerca la parada del camión?</b><span>Is the bus stop near?</span></div>
<div class="ex"><b>Después de la cita voy al banco.</b><span>After the appointment I go to the bank.</span></div>
<div class="ex"><b>¿Cuánto cuesta la receta?</b><span>How much does the prescription cost?</span></div>
<div class="ex"><b>El copago es de quince dólares con cincuenta centavos.</b><span>The copay is fifteen dollars and fifty cents.</span></div>
<div class="ex"><b>No tengo efectivo. ¿Puedo pagar con tarjeta?</b><span>I do not have cash. Can I pay by card?</span></div>
<div class="ex"><b>¿Cómo llegó usted y quién la trajo?</b><span>How did you get here, and who brought you?</span></div>
<div class="ex"><b>Vengo a pie porque la clínica está a tres cuadras.</b><span>I come on foot because the clinic is three blocks away.</span></div>
<div class="ex"><b>Tardo una hora en llegar en camión.</b><span>It takes me an hour to get here by bus.</span></div>
<div class="note">Clinical tip: at discharge, run through three questions: <i>¿Sabe dónde está la farmacia? ¿Puede pagar la medicina? ¿Quién lo va a llevar a casa?</i> Each answer can reveal a problem that would otherwise stop the treatment.</div>`,
  quiz: [
    [`Voy ___ farmacia.`, [`al`, `a la`, `a el`], 1, `With a feminine noun nothing joins: a la.`],
    [`Voy ___ banco.`, [`a la`, `a el`, `al`], 2, `A + el becomes al.`],
    [`¿Dónde ___ la parada del camión?`, [`está`, `es`, `hay`], 0, `Location takes estar.`],
    [`Cuesta veinte ___.`, [`dólar`, `dólares`, `dólare`], 1, `The plural of dólar is dólares.`],
    [`Las pastillas ___ quince dólares.`, [`cuesta`, `cuestas`, `cuestan`], 2, `Pastillas is plural: cuestan.`],
    [`Voy a pagar ___ tarjeta.`, [`con`, `en`, `por`], 0, `By card is con tarjeta.`],
    [`Vine ___ camión.`, [`en`, `por`, `a`], 0, `A vehicle takes en.`],
    [`Vengo ___ pie.`, [`en`, `a`, `por`], 1, `On foot is a pie.`],
    [`La clínica está al lado ___ parque.`, [`del`, `de el`, `al`], 0, `De + el becomes del.`],
    [`Tardo veinte minutos ___ llegar.`, [`a`, `de`, `en`], 2, `Tardar takes en before the infinitive.`],
    [`"Enfrente de la farmacia" means`, [`far from the pharmacy`, `across from the pharmacy`, `inside the pharmacy`], 1, `Enfrente de is across from.`],
    [`¿Quién lo ___ a la clínica hoy?`, [`traje`, `trajeron`, `trajo`], 2, `One person brought him, so trajo.`]
  ],
  draft: true,
  review: true
  }
]);
