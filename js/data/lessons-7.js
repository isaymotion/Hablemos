/* Lessons, part 7: the A1 units "Getting by" and "Describing people" (release 0.13.0), 9 lessons.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LESSONS = (window.LESSONS || []).concat([ { id, level: 'A1', unit, title, summary, body: HTML, quiz: [[question, [3 or 4 options], correctIndex, explanation]], draft: true, review?: true } ]);
   No "after" field: the main session orders the lessons.
   Body HTML subset: <p>, <h3>, <ul><li>, <table><tr><th><td>, <div class="ex"><b>Spanish</b><span>English</span></div> (the <b> text is plain Spanish and is recorded for audio), <div class="note">, and a "Common mistakes" section with <p><s>wrong</s> → <b>right</b>. Why.</p>.
   Quiz items: 6 to 8 per lesson, 12 for a review. Exactly one right answer each.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSONS = (window.LESSONS || []).concat([
  {
  id: 'greetings-courtesy', level: 'A1', unit: 'Getting by', title: `Greetings and courtesy: buenos días, con permiso, de nada`,
  summary: `The small polite phrases that open and close every contact with a Spanish-speaking patient.`,
  body: `<p>The first ten seconds decide how much a patient will tell you. A warm greeting, a name and a polite phrase show respect, and in many families respect for the clinician matters a great deal. Use <i>usted</i> with adult patients (see the lesson on tú and usted).</p>
<h3>Greetings by time of day</h3>
<table><tr><th>Spanish</th><th>Use</th></tr><tr><td>Buenos días</td><td>from waking up until noon</td></tr><tr><td>Buenas tardes</td><td>from noon until it gets dark</td></tr><tr><td>Buenas noches</td><td>after dark, and also when you say goodnight</td></tr><tr><td>Hola</td><td>any time, a little less formal</td></tr></table>
<p><i>Días</i> is masculine and plural, <i>tardes</i> and <i>noches</i> are feminine and plural: <i>buenos días, buenas tardes</i>. Always plural, even for one day.</p>
<h3>Asking and answering</h3>
<p><i>¿Cómo está?</i> asks how someone is right now. The usual answers are <i>Bien, gracias, ¿y usted?</i> and <i>Más o menos</i>. Mucho gusto is what you say when you meet someone for the first time.</p>
<h3>Excuse me, sorry, thank you</h3>
<ul><li><b>Con permiso</b>: before you pass, enter a room or leave a table.</li><li><b>Disculpe</b>: to get attention or to apologize politely (<i>disculpe la demora</i>).</li><li><b>Perdón</b>: after a small mistake, like bumping into someone.</li><li><b>Gracias / de nada</b>: thanks and you are welcome. <i>Muchas gracias</i> is stronger.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Buenos días, ¿cómo está?</b><span>Good morning, how are you?</span></div>
<div class="ex"><b>Buenas tardes, soy la doctora Navarro.</b><span>Good afternoon, I am Dr. Navarro.</span></div>
<div class="ex"><b>Mucho gusto, Doña Rosa.</b><span>Nice to meet you, Doña Rosa.</span></div>
<div class="ex"><b>Con permiso, voy a entrar.</b><span>Excuse me, I am going to come in.</span></div>
<div class="ex"><b>Disculpe, ¿me puede decir dónde está la farmacia?</b><span>Excuse me, can you tell me where the pharmacy is?</span></div>
<div class="ex"><b>Perdón, fue mi culpa.</b><span>Sorry, it was my fault.</span></div>
<div class="ex"><b>Gracias por venir hoy.</b><span>Thank you for coming today.</span></div>
<div class="ex"><b>De nada, para eso estamos.</b><span>You are welcome, that is what we are here for.</span></div>
<div class="ex"><b>Bien, gracias, ¿y usted?</b><span>Fine, thank you, and you?</span></div>
<div class="ex"><b>Buenas noches, que descanse.</b><span>Good night, rest well.</span></div>
<div class="ex"><b>Hasta luego, nos vemos mañana.</b><span>See you later, we will see each other tomorrow.</span></div>
<div class="note">Clinical tip: on a ward, greet by name and ask a soft question first: <i>Buenos días, Don Chuy, ¿cómo pasó la noche?</i> The answer <i>Más o menos</i> is an invitation to ask more, not a full answer.</div>
<h3>Common mistakes</h3>
<p><s>Buenas días.</s> → <b>Buenos días.</b> Día is masculine, so the greeting is buenos días.</p>
<p><s>Gracias para venir.</s> → <b>Gracias por venir.</b> We thank someone for a reason, so gracias takes por.</p>
<p><s>¿Como está usted?</s> → <b>¿Cómo está usted?</b> The question word cómo always carries a written accent.</p>`,
  quiz: [
    [`Son las ocho de la noche. Usted dice:`, [`Buenos días`, `Buenas tardes`, `Buenas noches`], 2, `After dark the greeting is buenas noches.`],
    [`When you meet a patient for the first time you say:`, [`Con permiso`, `Mucho gusto`, `De nada`, `Hasta luego`], 1, `Mucho gusto means nice to meet you.`],
    [`You want to pass a person in a narrow hallway. You say:`, [`Gracias`, `Mucho gusto`, `De nada`, `Con permiso`], 3, `Con permiso is said before you pass or enter.`],
    [`You bump into someone by accident. You say:`, [`Perdón`, `Con permiso`, `De nada`], 0, `Perdón (or disculpe) is said after a small mistake.`],
    [`¿Cómo ___ usted?`, [`estás`, `es`, `está`, `estoy`], 2, `Usted takes está: ¿cómo está usted?`],
    [`A patient says "Gracias". You answer:`, [`Mucho gusto`, `Perdón`, `Con permiso`, `De nada`], 3, `De nada means you are welcome.`],
    [`Which greeting is correct?`, [`Buenas días`, `Buenos días`, `Buen días`], 1, `Días is masculine plural: buenos días.`]
  ],
  draft: true
  },
  {
  id: 'introductions-origin', level: 'A1', unit: 'Getting by', title: `Introductions and origin: me llamo, soy de, ¿de dónde es?`,
  summary: `Say who you are, ask where someone is from, use nationalities, and learn how two surnames work.`,
  body: `<p>After the greeting comes the name. Names and origin tell you about the family, the language at home and sometimes the migration story, so ask them kindly. Two verbs do the work: <i>llamarse</i> for the name and <i>ser</i> for who and where from.</p>
<h3>Name</h3>
<p><i>Me llamo Luis</i> (I am called Luis). <i>¿Cómo se llama usted?</i> What is your name? Do not add es: <i>me llamo</i> already says it.</p>
<h3>Origin with ser + de</h3>
<p><i>Soy de México. ¿De dónde es usted?</i> Use <i>ser</i> for origin (see the lesson on ser and estar). The forms you need now: soy, es, somos, son.</p>
<h3>Nationalities</h3>
<p>Most end in -o for men and -a for women: <i>mexicano, mexicana</i>. Words ending in -e or -a do not change for gender (<i>estadounidense, canadiense</i>). All of them are written with a small letter and agree in number: <i>mexicanos, mexicanas</i>.</p>
<table><tr><th>Man</th><th>Woman</th><th>Country</th></tr><tr><td>mexicano</td><td>mexicana</td><td>México</td></tr><tr><td>salvadoreño</td><td>salvadoreña</td><td>El Salvador</td></tr><tr><td>guatemalteco</td><td>guatemalteca</td><td>Guatemala</td></tr><tr><td>cubano</td><td>cubana</td><td>Cuba</td></tr><tr><td>hondureño</td><td>hondureña</td><td>Honduras</td></tr><tr><td>dominicano</td><td>dominicana</td><td>República Dominicana</td></tr><tr><td colspan="2">estadounidense</td><td>Estados Unidos</td></tr></table>
<h3>Two surnames</h3>
<p>Many Spanish speakers have two surnames: the father's first, then the mother's. <i>Lupe García Ramírez</i> has the paternal surname García and the maternal surname Ramírez. On a form, ask for <i>los dos apellidos</i>. Many married women keep their own surnames.</p>
<h3>In use</h3>
<div class="ex"><b>Me llamo Luis y soy el enfermero de hoy.</b><span>My name is Luis and I am the nurse today.</span></div>
<div class="ex"><b>¿Cómo se llama usted?</b><span>What is your name?</span></div>
<div class="ex"><b>¿De dónde es usted?</b><span>Where are you from?</span></div>
<div class="ex"><b>Soy de Guadalajara, México.</b><span>I am from Guadalajara, Mexico.</span></div>
<div class="ex"><b>Mi esposa es salvadoreña.</b><span>My wife is Salvadoran.</span></div>
<div class="ex"><b>Don Chuy es mexicano y su hija es estadounidense.</b><span>Don Chuy is Mexican and his daughter is American.</span></div>
<div class="ex"><b>Ellos son de Honduras, pero viven aquí desde hace tres años.</b><span>They are from Honduras, but they have lived here for three years.</span></div>
<div class="ex"><b>¿Cómo prefiere que le diga?</b><span>What would you like me to call you?</span></div>
<div class="ex"><b>¿Cuál es su apellido?</b><span>What is your surname?</span></div>
<div class="ex"><b>Me llamo Lupe García Ramírez.</b><span>My name is Lupe García Ramírez.</span></div>
<div class="note">Clinical tip: ask <i>¿Cómo prefiere que le diga?</i> early. Some patients like the first name, others Don or Doña plus the first name. Use that every time. In Mexico, enojón means short-tempered; in other countries people use other words, so ask rather than assume.</div>
<h3>Common mistakes</h3>
<p><s>Yo llamo Brayan.</s> → <b>Me llamo Brayan.</b> Llamarse needs the reflexive pronoun me.</p>
<p><s>Soy de mexicano.</s> → <b>Soy de México.</b> De goes with the country; the nationality word stands alone: soy mexicano.</p>
<p><s>Mi esposo es mexicana.</s> → <b>Mi esposo es mexicano.</b> The nationality agrees with the person: a man is mexicano.</p>`,
  quiz: [
    [`Me ___ Brayan.`, [`llamo`, `llama`, `llamas`], 0, `Yo goes with llamo: me llamo.`],
    [`Mi esposa es de Cuba. Ella es ___.`, [`cubano`, `cubanos`, `cubana`], 2, `A woman takes -a: cubana.`],
    [`Which question asks an adult patient where he is from?`, [`¿De dónde eres?`, `¿De dónde es usted?`, `¿Dónde está usted?`], 1, `Usted is the polite form and takes es; de dónde asks about origin.`],
    [`Mi hijo es de Guatemala. Él es ___.`, [`guatemalteca`, `guatemaltecos`, `de guatemalteco`, `guatemalteco`], 3, `One boy: guatemalteco.`],
    [`Ramiro García López: which is the paternal surname?`, [`Ramiro`, `García`, `López`], 1, `The first surname is the father's.`],
    [`Which phrase asks how a person wants to be called?`, [`¿Cuántos años tiene?`, `¿De dónde viene?`, `¿Cómo prefiere que le diga?`], 2, `¿Cómo prefiere que le diga? asks what name to use.`],
    [`Mis padres ___ de El Salvador.`, [`son`, `es`, `soy`], 0, `Padres is plural, so son.`]
  ],
  draft: true
  },
  {
  id: 'spelling-names', level: 'A1', unit: 'Getting by', title: `Spelling names, phone numbers and dates of birth`,
  summary: `Letter names, how to ask for a spelling, b de burro and v de vaca, phone numbers in pairs and birth dates.`,
  body: `<p>Names are easy to misspell and a wrong chart is a safety problem. Ask patients to spell their name and surname, and learn to spell yours back. Numbers are in their own lesson (see numbers and dates); here you use them for phones and birth dates.</p>
<h3>The letter names</h3>
<table><tr><th>Letters</th><th>Names</th></tr><tr><td>a b c d e f g</td><td>a, be, ce, de, e, efe, ge</td></tr><tr><td>h i j k l m n ñ</td><td>hache, i, jota, ka, ele, eme, ene, eñe</td></tr><tr><td>o p q r s t u</td><td>o, pe, cu, erre, ese, te, u</td></tr><tr><td>v w x y z</td><td>ve (or uve), doble ve, equis, ye, zeta</td></tr></table>
<p>The letters <i>b</i> and <i>v</i> sound the same in Spanish, so people say <b>b de burro</b> (or <i>b grande</i>) and <b>v de vaca</b> (or <i>v chica</i>). The letter <i>h</i> is silent. The letter names are feminine: <i>la hache, la be</i>.</p>
<h3>Asking</h3>
<ul><li><b>¿Cómo se escribe?</b> How is it written?</li><li><b>¿Me lo deletrea, por favor?</b> Will you spell it for me?</li><li><b>Se escribe con…</b> It is written with…</li></ul>
<h3>Phone numbers and dates</h3>
<p>Phone numbers are often said in pairs: 55 12 34 56 is <i>cinco cinco, doce, treinta y cuatro, cincuenta y seis</i>. For a date of birth ask <i>¿Cuál es su fecha de nacimiento?</i> and say the day, the month and the year: <i>el quince de marzo de mil novecientos setenta y dos</i>.</p>
<h3>In use</h3>
<div class="ex"><b>¿Cómo se escribe su apellido?</b><span>How do you spell your surname?</span></div>
<div class="ex"><b>¿Me lo deletrea, por favor?</b><span>Will you spell it for me, please?</span></div>
<div class="ex"><b>Se escribe con be de burro.</b><span>It is written with a b as in burro.</span></div>
<div class="ex"><b>Yesenia se escribe con ye.</b><span>Yesenia is written with a y.</span></div>
<div class="ex"><b>Ramírez se escribe con zeta al final.</b><span>Ramírez is written with a z at the end.</span></div>
<div class="ex"><b>La hache no se pronuncia en español.</b><span>The h is not pronounced in Spanish.</span></div>
<div class="ex"><b>¿Su apellido lleva acento?</b><span>Does your surname have an accent mark?</span></div>
<div class="ex"><b>¿Cuál es su número de teléfono?</b><span>What is your phone number?</span></div>
<div class="ex"><b>Es el cinco cinco, doce, treinta y cuatro, cincuenta y seis.</b><span>It is five five, twelve, thirty-four, fifty-six.</span></div>
<div class="ex"><b>¿Cuál es su fecha de nacimiento?</b><span>What is your date of birth?</span></div>
<div class="ex"><b>Nací el quince de marzo de mil novecientos setenta y dos.</b><span>I was born on March 15, 1972.</span></div>
<div class="note">Clinical tip: always check two identifiers, name and date of birth, before a medicine or a test. Say it back: <i>Entonces es Karla Ramírez, nacida el cuatro de mayo. ¿Es correcto?</i> In Spanish the day comes before the month.</div>
<h3>Common mistakes</h3>
<p><s>Nací en quince de marzo.</s> → <b>Nací el quince de marzo.</b> A date takes el, not en.</p>
<p><s>Mis apellidos se escribe con ge.</s> → <b>Mis apellidos se escriben con ge.</b> Apellidos is plural, so the verb is plural: se escriben.</p>
<p><s>¿Puede me deletrear su apellido?</s> → <b>¿Me puede deletrear su apellido?</b> The pronoun goes before puede, or after the infinitive: ¿puede deletrearme?</p>`,
  quiz: [
    [`How do you say the letter ñ?`, [`ene`, `eñe`, `ele`], 1, `The letter ñ is called eñe.`],
    [`Which question asks "How is it spelled?"`, [`¿Cómo se escribe?`, `¿Cómo se llama?`, `¿Cómo se dice?`], 0, `Se escribe is written, so ¿cómo se escribe?`],
    [`B de burro and v de vaca help to tell apart:`, [`b and p`, `b and d`, `b and v`], 2, `In Spanish b and v sound the same.`],
    [`Nací ___ quince de marzo.`, [`en`, `el`, `a`, `de`], 1, `A date takes el.`],
    [`Which letter is normally silent in Spanish?`, [`la jota`, `la hache`, `la ge`], 1, `The h is not pronounced.`],
    [`How is the letter k called in Spanish?`, [`ese`, `cu`, `ka`], 2, `K is ka; cu is the letter q.`],
    [`Which asks "What is your date of birth?"`, [`¿Cuál es su fecha de nacimiento?`, `¿Cuándo nació su fecha?`, `¿Cuántos años nacimiento?`], 0, `Fecha de nacimiento is the date of birth.`]
  ],
  draft: true
  },
  {
  id: 'asking-for-help', level: 'A1', unit: 'Getting by', title: `Asking for help: no entiendo, más despacio, ¿qué significa?`,
  summary: `Say that you do not understand, ask for a repeat, ask what a word means and ask for help.`,
  body: `<p>You will not understand everything. What matters is to say so at once, in Spanish, and calmly. These phrases also help the patient: a patient who sees you ask for help feels safer asking you. If the matter is serious or the language gap is large, call an interpreter (see the lesson on working with an interpreter).</p>
<h3>Key phrases</h3>
<table><tr><th>Spanish</th><th>Meaning</th></tr><tr><td>No entiendo.</td><td>I do not understand.</td></tr><tr><td>¿Puede repetir, por favor?</td><td>Can you repeat, please?</td></tr><tr><td>Más despacio, por favor.</td><td>Slower, please.</td></tr><tr><td>¿Qué significa…?</td><td>What does … mean?</td></tr><tr><td>¿Cómo se dice … en español?</td><td>How do you say … in Spanish?</td></tr><tr><td>¿Me puede ayudar?</td><td>Can you help me?</td></tr></table>
<p><i>Puede</i> is followed by an infinitive: <i>¿puede repetir?, ¿puede escribirlo?</i> The little word <i>me</i> goes before <i>puede</i>. For a plural thing use <i>significan</i>: <i>¿Qué significan estas palabras?</i></p>
<h3>In use</h3>
<div class="ex"><b>No entiendo.</b><span>I do not understand.</span></div>
<div class="ex"><b>¿Puede repetir, por favor?</b><span>Can you repeat that, please?</span></div>
<div class="ex"><b>Más despacio, por favor.</b><span>Slower, please.</span></div>
<div class="ex"><b>Perdón, ¿cómo dijo?</b><span>Sorry, what did you say?</span></div>
<div class="ex"><b>¿Qué significa mareo?</b><span>What does mareo mean?</span></div>
<div class="ex"><b>¿Cómo se llama esto en español?</b><span>What is this called in Spanish?</span></div>
<div class="ex"><b>¿Me puede ayudar, por favor?</b><span>Can you help me, please?</span></div>
<div class="ex"><b>Hablo un poco de español.</b><span>I speak a little Spanish.</span></div>
<div class="ex"><b>No sé la palabra.</b><span>I do not know the word.</span></div>
<div class="ex"><b>¿Puede escribirlo?</b><span>Can you write it down?</span></div>
<div class="ex"><b>Voy a llamar a un intérprete.</b><span>I am going to call an interpreter.</span></div>
<div class="ex"><b>¿Qué entendió de lo que le expliqué?</b><span>What did you understand of what I explained?</span></div>
<div class="note">Clinical tip: in Mexico people also say <i>¿Mande?</i> for "pardon?". Say <i>Más despacio</i> early and with a smile. After you explain anything important, ask <i>¿Qué entendió de lo que le expliqué?</i> instead of <i>¿Entendió?</i>, which almost always gets a polite yes.</div>
<h3>Common mistakes</h3>
<p><s>Yo no entender.</s> → <b>No entiendo.</b> Use the conjugated verb for yo: entiendo, and yo is optional.</p>
<p><s>¿Puede repite, por favor?</s> → <b>¿Puede repetir, por favor?</b> After puede the verb stays in the infinitive.</p>
<p><s>¿Qué significa estas palabras?</s> → <b>¿Qué significan estas palabras?</b> Palabras is plural, so the verb is plural.</p>`,
  quiz: [
    [`Which means "I do not understand"?`, [`No hablo.`, `No entiendo.`, `No tengo.`], 1, `Entender means to understand: no entiendo.`],
    [`¿Puede ___, por favor?`, [`repito`, `repite`, `repetir`], 2, `After puede comes the infinitive: repetir.`],
    [`Which asks someone to speak slowly?`, [`Más despacio, por favor.`, `Más rápido, por favor.`, `Más fuerte, por favor.`], 0, `Despacio means slowly.`],
    [`Which asks for the meaning of a word?`, [`¿Cuánto cuesta esa palabra?`, `¿Qué significa esa palabra?`, `¿Quién es esa palabra?`], 1, `¿Qué significa…? asks for the meaning.`],
    [`¿Cómo ___ esto en español?`, [`es`, `dice`, `se dice`, `dicen`], 2, `¿Cómo se dice…? is the set question for how to say something.`],
    [`Hablo un ___ de español.`, [`poca`, `pocos`, `poco`], 2, `Un poco de is a fixed phrase and poco does not change.`],
    [`After you explain, which question checks understanding best?`, [`¿Qué entendió de lo que le expliqué?`, `¿Está bien?`, `¿Entiende inglés?`], 0, `An open question shows what the patient understood; a yes or no can hide confusion.`]
  ],
  draft: true
  },
  {
  id: 'review-a1-getting-by', level: 'A1', unit: 'Getting by', title: `Review of Getting by: the points to keep`,
  summary: `The greetings, introductions, spelling and help phrases of this unit in one page, with a mixed quiz.`,
  body: `<p>This unit gives you the first minute of any contact: greet, name yourself, ask the patient's name and spelling, and say what you do not understand. Use this page to check that each point still works at the bedside. If one feels weak, go back to its lesson.</p>
<h3>The points at a glance</h3>
<table><tr><th>Point</th><th>Model sentence</th></tr><tr><td>Greetings</td><td>Buenas tardes, ¿cómo está?</td></tr><tr><td>Courtesy</td><td>Con permiso, voy a entrar. Gracias. De nada.</td></tr><tr><td>Name</td><td>Me llamo Ana. ¿Cómo se llama usted?</td></tr><tr><td>Origin</td><td>Soy de México. ¿De dónde es usted?</td></tr><tr><td>Nationality</td><td>Mi esposo es cubano y mi esposa es cubana.</td></tr><tr><td>Spelling</td><td>¿Cómo se escribe su apellido? ¿Me lo deletrea?</td></tr><tr><td>Asking for help</td><td>No entiendo. Más despacio, por favor.</td></tr></table>
<h3>Commonest confusions</h3>
<ul><li><b>Buenos or buenas:</b> días is masculine (buenos días); tardes and noches are feminine (buenas tardes).</li><li><b>Con permiso, disculpe or perdón:</b> con permiso is before you pass; perdón and disculpe come after a small mistake or to get attention.</li><li><b>Me llamo or soy:</b> me llamo for the name; soy de for origin; no es after me llamo.</li><li><b>Nationality agreement:</b> -o for a man, -a for a woman, no change for -e words like estadounidense.</li><li><b>B or v:</b> they sound the same, so use b de burro and v de vaca.</li><li><b>Puede + infinitive:</b> ¿puede repetir?, never puede repite.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Buenos días, Doña Carmen, ¿cómo pasó la noche?</b><span>Good morning, Doña Carmen, how did you spend the night?</span></div>
<div class="ex"><b>Me llamo Luis y soy el enfermero.</b><span>My name is Luis and I am the nurse.</span></div>
<div class="ex"><b>Mucho gusto. ¿Cómo prefiere que le diga?</b><span>Nice to meet you. What would you like me to call you?</span></div>
<div class="ex"><b>Soy de El Salvador, pero mi esposo es de Guatemala.</b><span>I am from El Salvador, but my husband is from Guatemala.</span></div>
<div class="ex"><b>¿Me lo deletrea, por favor?</b><span>Will you spell it for me, please?</span></div>
<div class="ex"><b>Se escribe con ve de vaca.</b><span>It is written with a v as in vaca.</span></div>
<div class="ex"><b>Nací el cuatro de mayo de mil novecientos ochenta.</b><span>I was born on May 4, 1980.</span></div>
<div class="ex"><b>Perdón, no entiendo. Más despacio, por favor.</b><span>Sorry, I do not understand. Slower, please.</span></div>
<div class="ex"><b>¿Qué significa esa palabra?</b><span>What does that word mean?</span></div>
<div class="ex"><b>Gracias por esperar.</b><span>Thank you for waiting.</span></div>
<div class="note">Clinical tip: a safe opening in four lines: greeting, your name and role, the patient's name checked with spelling, and <i>¿Cómo prefiere que le diga?</i> Then ask how the patient is.</div>`,
  quiz: [
    [`Son las tres de la tarde. Usted dice:`, [`Buenos días`, `Buenas tardes`, `Buenas noches`], 1, `Afternoon is buenas tardes.`],
    [`You are going to enter a patient's room. You say first:`, [`De nada`, `Perdón`, `Mucho gusto`, `Con permiso`], 3, `Con permiso is said when you enter or pass.`],
    [`Me ___ Ana y soy la enfermera.`, [`llamo`, `llama`, `soy`, `es`], 0, `Me llamo is the set phrase for the name.`],
    [`¿De dónde ___ usted?`, [`es`, `eres`, `soy`], 0, `Usted takes es.`],
    [`Mi esposa es de Honduras. Ella es ___.`, [`hondureño`, `hondureños`, `hondureña`], 2, `A woman takes -a.`],
    [`Which letter helps to tell b and v apart?`, [`Hache`, `Be de burro`, `Zeta`], 1, `B de burro and v de vaca.`],
    [`Gracias ___ venir.`, [`para`, `de`, `por`], 2, `We thank someone for something: gracias por.`],
    [`Which phrase asks someone to repeat?`, [`¿Puede repetir, por favor?`, `¿Puede repite, por favor?`, `¿Puede repito, por favor?`], 0, `Puede takes the infinitive.`],
    [`Nací ___ cuatro de mayo.`, [`en`, `a`, `el`, `de`], 2, `A date takes el.`],
    [`Which question asks how a name is written?`, [`¿Cómo se llama?`, `¿Cómo se escribe?`, `¿Cómo se dice?`], 1, `Se escribe is written.`],
    [`Which asks what a word means?`, [`¿Qué significa?`, `¿Dónde está?`, `¿Quién es?`], 0, `¿Qué significa…? asks the meaning.`],
    [`Don Chuy es mexicano. Su hija es ___.`, [`estadounidense`, `estadounidenses`, `norteamericano`], 0, `Words in -e keep one form for both genders.`]
  ],
  draft: true,
  review: true
  },
  {
  id: 'physical-description', level: 'A1', unit: 'Describing people', title: `Physical description: ser alto, tener el pelo negro, llevar lentes`,
  summary: `Describe height, hair, eyes and clothes with ser, tener and llevar, in neutral, respectful words.`,
  body: `<p>In a clinic you describe people when a patient gets lost, a relative cannot be found or a visitor is waiting. In a history you may also ask how someone looks. Three verbs are enough: <i>ser</i> for general features, <i>tener</i> for hair and eyes, <i>llevar</i> for what is worn. Keep to neutral words and avoid comments on weight.</p>
<h3>Ser, tener, llevar</h3>
<table><tr><th>Verb</th><th>Use</th><th>Example</th></tr><tr><td>ser</td><td>height, age, build, hair that defines a person</td><td>Es alto. Es de estatura mediana.</td></tr><tr><td>tener</td><td>hair and eyes</td><td>Tiene el pelo negro. Tiene los ojos cafés.</td></tr><tr><td>llevar</td><td>glasses, beard, clothes</td><td>Lleva lentes. Lleva una chamarra azul.</td></tr></table>
<p>With hair and eyes Spanish uses the article: <i>tiene el pelo largo, tiene los ojos verdes</i>. Adjectives agree in gender and number: <i>alto, alta, altos, altas</i>. Colors in -e (<i>verde</i>) only change in the plural: <i>ojos verdes</i>.</p>
<h3>Useful words</h3>
<ul><li><b>Height:</b> alto, alta, bajo, baja, de estatura mediana.</li><li><b>Age:</b> joven, mayor, de unos treinta años.</li><li><b>Hair:</b> negro, castaño, rubio, canoso, corto, largo, rizado, lacio. Es calvo means he has no hair.</li><li><b>Eyes:</b> cafés (Mexico; marrones elsewhere), negros, verdes, azules.</li><li><b>Worn or shown:</b> lentes, barba, bigote, gorra, sombrero.</li></ul>
<h3>In use</h3>
<div class="ex"><b>Mi hijo es alto y tiene el pelo negro.</b><span>My son is tall and has black hair.</span></div>
<div class="ex"><b>¿Cómo es su esposo?</b><span>What does your husband look like?</span></div>
<div class="ex"><b>Es bajo, de estatura mediana, y lleva lentes.</b><span>He is short, of medium height, and wears glasses.</span></div>
<div class="ex"><b>Ella tiene el pelo largo y rizado.</b><span>She has long, curly hair.</span></div>
<div class="ex"><b>Tengo los ojos cafés.</b><span>I have brown eyes.</span></div>
<div class="ex"><b>Mi hija tiene los ojos verdes como su papá.</b><span>My daughter has green eyes like her father.</span></div>
<div class="ex"><b>Busco a mi hermano; es alto, tiene bigote y lleva una chamarra negra.</b><span>I am looking for my brother; he is tall, has a mustache and wears a black jacket.</span></div>
<div class="ex"><b>Es un hombre mayor, de unos setenta años.</b><span>He is an older man, about seventy years old.</span></div>
<div class="ex"><b>Mi abuelo es calvo y lleva sombrero.</b><span>My grandfather is bald and wears a hat.</span></div>
<div class="ex"><b>¿Cuánto mide? Mido un metro setenta.</b><span>How tall are you? I am one meter seventy.</span></div>
<div class="note">Clinical tip: if a patient leaves the ward, give security four facts: age, height, hair and what the person wears. <i>Es una mujer joven, de estatura mediana, tiene el pelo castaño y lleva una sudadera gris.</i> Use neutral words and do not comment on weight unless it is a clinical question; then ask <i>¿Cuánto pesa?</i> with care.</div>
<h3>Common mistakes</h3>
<p><s>Soy el pelo negro.</s> → <b>Tengo el pelo negro.</b> Hair and eyes use tener, not ser.</p>
<p><s>Ella tiene alta.</s> → <b>Ella es alta.</b> Height uses ser.</p>
<p><s>Tiene los ojos azul.</s> → <b>Tiene los ojos azules.</b> Ojos is plural, so the color is plural too.</p>`,
  quiz: [
    [`Mi hijo ___ alto.`, [`tiene`, `está`, `es`], 2, `Height uses ser: es alto.`],
    [`Ella ___ el pelo largo.`, [`es`, `tiene`, `está`], 1, `Hair uses tener: tiene el pelo largo.`],
    [`Tiene los ojos ___.`, [`verdes`, `verde`, `verdad`], 0, `Ojos is plural, and verde adds -s: verdes.`],
    [`Which means "He wears glasses"?`, [`Es lentes.`, `Tiene de lentes.`, `Lleva lentes.`], 2, `Llevar is used for what a person wears.`],
    [`Which asks how tall someone is?`, [`¿Cuánto mide?`, `¿Cuánto es?`, `¿Cuánto tiene?`], 0, `Medir is used for height: ¿cuánto mide?`],
    [`Es de estatura ___.`, [`mediano`, `mediana`, `media`], 1, `Estatura is feminine: mediana.`],
    [`Mi esposo es ___.`, [`calva`, `calvo`, `calvos`], 1, `One man: calvo.`]
  ],
  draft: true
  },
  {
  id: 'personality-character', level: 'A1', unit: 'Describing people', title: `Personality and character: ser tranquilo, amable, trabajador`,
  summary: `Use ser with adjectives of character, with muy and un poco, to say what a person is like.`,
  body: `<p>Families describe how a person is by character: <i>tranquilo, amable, tímido</i>. In psychiatry this matters because a change in character is often the reason for the visit: <i>Él no es así</i>. For character we use <b>ser</b>. For how someone feels today we use <i>estar</i> (see the next lesson and the lesson on ser and estar).</p>
<h3>Ser + adjective</h3>
<p>The adjective agrees in gender and number: <i>tranquilo, tranquila, tranquilos, tranquilas</i>. Many end in -or and add -a: <i>trabajador, trabajadora</i>. Words in -e, like <i>amable</i>, do not change for gender.</p>
<table><tr><th>Adjective</th><th>Meaning</th></tr><tr><td>tranquilo / tranquila</td><td>calm</td></tr><tr><td>amable</td><td>kind, pleasant</td></tr><tr><td>trabajador / trabajadora</td><td>hardworking</td></tr><tr><td>tímido / tímida</td><td>shy</td></tr><tr><td>callado / callada</td><td>quiet</td></tr><tr><td>enojón / enojona</td><td>short-tempered (Mexico)</td></tr><tr><td>cariñoso / cariñosa</td><td>affectionate</td></tr></table>
<h3>Muy and un poco</h3>
<p><i>Muy</i> goes before an adjective: <i>muy amable</i>. <i>Un poco</i> softens: <i>un poco tímido</i>. Do not say <i>muy mucho</i>. To deny, use <i>no es muy</i>: <i>no es muy sociable</i>.</p>
<h3>In use</h3>
<div class="ex"><b>Mi hijo es muy tranquilo.</b><span>My son is very calm.</span></div>
<div class="ex"><b>Mi esposa es muy trabajadora y casi nunca descansa.</b><span>My wife is very hardworking and almost never rests.</span></div>
<div class="ex"><b>Soy un poco tímido con la gente nueva.</b><span>I am a little shy with new people.</span></div>
<div class="ex"><b>Mi papá es enojón, pero es muy cariñoso.</b><span>My father is short-tempered, but he is very affectionate.</span></div>
<div class="ex"><b>¿Es usted una persona tranquila o nerviosa?</b><span>Are you a calm or a nervous person?</span></div>
<div class="ex"><b>Mi hermana es muy callada.</b><span>My sister is very quiet.</span></div>
<div class="ex"><b>Soy muy responsable con mis medicinas.</b><span>I am very responsible with my medicines.</span></div>
<div class="ex"><b>La enfermera Ana es muy amable.</b><span>The nurse Ana is very kind.</span></div>
<div class="ex"><b>No soy muy sociable; prefiero estar solo.</b><span>I am not very sociable; I prefer to be alone.</span></div>
<div class="ex"><b>Mi mamá es una persona alegre y generosa.</b><span>My mother is a cheerful and generous person.</span></div>
<div class="ex"><b>Mi esposo no es así; normalmente es muy tranquilo.</b><span>My husband is not like this; he is normally very calm.</span></div>
<div class="note">Clinical tip: <i>¿Cómo es usted?</i> and <i>¿Cómo era antes?</i> give you the baseline. When a family says <i>Él no es así</i>, ask what changed and since when. Be careful with <i>enojón</i>: it can be affectionate or a complaint, so ask what the family means.</div>
<h3>Common mistakes</h3>
<p><s>Es muy mucho amable.</s> → <b>Es muy amable.</b> Muy stands before an adjective; mucho does not combine with it.</p>
<p><s>Mi mamá es muy enojón.</s> → <b>Mi mamá es muy enojona.</b> The adjective agrees with a woman: enojona.</p>
<p><s>Mis hijos son muy cariñoso.</s> → <b>Mis hijos son muy cariñosos.</b> Hijos is plural, so the adjective takes -s.</p>`,
  quiz: [
    [`Mi papá siempre ___ una persona muy tranquila.`, [`tiene`, `es`, `está`], 1, `Character uses ser.`],
    [`Mi mamá es muy ___.`, [`enojón`, `enojonas`, `enojona`], 2, `One woman: enojona.`],
    [`Mis hijos son ___.`, [`trabajadores`, `trabajador`, `trabajadora`], 0, `Hijos is plural: trabajadores.`],
    [`Which is correct?`, [`Es muy mucho amable.`, `Es muy amable.`, `Es mucho amable.`], 1, `Muy goes before an adjective.`],
    [`Soy un ___ tímido.`, [`poco`, `poca`, `pocos`], 0, `Un poco is a fixed phrase.`],
    [`Which word means short-tempered in Mexico?`, [`callado`, `enojón`, `cariñoso`], 1, `Enojón means short-tempered.`],
    [`¿Cómo ___ usted?`, [`es`, `está`, `tiene`], 0, `¿Cómo es usted? asks about character. ¿Cómo está? asks how you are now.`]
  ],
  draft: true
  },
  {
  id: 'estar-feelings', level: 'A1', unit: 'Describing people', title: `Feelings with estar: estoy cansado, triste, preocupado`,
  summary: `Say how you feel today with estar and an adjective, and ask ¿cómo se siente hoy?`,
  body: `<p>How a patient feels today is the center of an interview. For feelings and states that change, Spanish uses <b>estar</b> with an adjective: <i>estoy cansado, está triste</i>. Compare with the last lesson: <i>ser</i> is character, <i>estar</i> is a state. The lesson on ser and estar gives the whole contrast, and the lesson on reflexive feelings adds <i>me siento</i>.</p>
<h3>Estar + adjective</h3>
<table><tr><th></th><th>estar</th></tr><tr><td>yo</td><td>estoy</td></tr><tr><td>usted / él / ella</td><td>está</td></tr><tr><td>nosotros</td><td>estamos</td></tr><tr><td>ustedes / ellos</td><td>están</td></tr></table>
<p>The adjective agrees with the person: a man says <i>estoy cansado</i>, a woman <i>estoy cansada</i>; plural <i>estamos cansados</i>. Words in -e, like <i>triste</i>, have one form for both genders.</p>
<ul><li><b>cansado</b> tired, <b>triste</b> sad, <b>preocupado</b> worried, <b>nervioso</b> nervous, <b>contento</b> happy, <b>aburrido</b> bored, <b>enojado</b> angry, <b>asustado</b> scared.</li></ul>
<h3>Asking</h3>
<p><i>¿Cómo está?</i> and <i>¿Cómo se siente hoy?</i> ask about today. Answer <i>Estoy mejor, gracias</i> or <i>Estoy un poco cansado</i>.</p>
<h3>In use</h3>
<div class="ex"><b>¿Cómo se siente hoy?</b><span>How do you feel today?</span></div>
<div class="ex"><b>Estoy cansada y un poco triste.</b><span>I am tired and a little sad.</span></div>
<div class="ex"><b>Mi esposo está muy preocupado por mí.</b><span>My husband is very worried about me.</span></div>
<div class="ex"><b>¿Está nervioso por la cita?</b><span>Are you nervous about the appointment?</span></div>
<div class="ex"><b>Hoy estoy más contento.</b><span>Today I am happier.</span></div>
<div class="ex"><b>Estoy aburrido; no hay nada que hacer aquí.</b><span>I am bored; there is nothing to do here.</span></div>
<div class="ex"><b>Mi hija está enojada conmigo.</b><span>My daughter is angry with me.</span></div>
<div class="ex"><b>Está asustada porque es su primera vez en el hospital.</b><span>She is scared because it is her first time in the hospital.</span></div>
<div class="ex"><b>Estamos muy cansados porque no dormimos anoche.</b><span>We are very tired because we did not sleep last night.</span></div>
<div class="ex"><b>¿Está preocupada por algo?</b><span>Are you worried about something?</span></div>
<div class="ex"><b>Mi mamá está muy triste desde que falleció mi papá.</b><span>My mother has been very sad since my father passed away.</span></div>
<div class="note">Clinical tip: ask <i>¿Cómo se siente hoy?</i> at every visit, then <i>¿Y ayer?</i> to see the change. Beware: <i>estoy aburrido</i> means bored, but <i>soy aburrido</i> means I am boring. Check the verb when a patient describes feelings.</div>
<h3>Common mistakes</h3>
<p><s>Soy cansado.</s> → <b>Estoy cansado.</b> A passing state uses estar, not ser.</p>
<p><s>Mi esposa está preocupado.</s> → <b>Mi esposa está preocupada.</b> The adjective agrees with a woman.</p>
<p><s>Tengo nervioso hoy.</s> → <b>Estoy nervioso hoy.</b> Tener is for hunger, thirst and age; nervous takes estar.</p>`,
  quiz: [
    [`Hoy ___ muy cansado.`, [`soy`, `estoy`, `tengo`], 1, `A passing state takes estar.`],
    [`Mi esposa está muy ___.`, [`preocupados`, `preocupado`, `preocupada`], 2, `One woman: preocupada.`],
    [`Which asks "How do you feel today?"`, [`¿Cómo se siente hoy?`, `¿Cómo es hoy?`, `¿Cómo tiene hoy?`], 0, `Sentirse asks about feelings.`],
    [`Mis hijos están ___.`, [`contentos`, `contento`, `contenta`], 0, `Hijos is plural: contentos.`],
    [`"Está aburrido" means:`, [`He is tired`, `He is boring`, `He is bored`], 2, `Estar aburrido means bored. Ser aburrido means boring.`],
    [`Ella ___ nerviosa por la cita.`, [`es`, `tiene`, `está`], 2, `Nervous about a visit is a state: está.`],
    [`A man says: "Estoy ___."`, [`cansada`, `cansado`, `cansadas`], 1, `A man takes -o: cansado.`]
  ],
  draft: true
  },
  {
  id: 'review-a1-describing', level: 'A1', unit: 'Describing people', title: `Review of Describing people: the points to keep`,
  summary: `Physical description, character with ser and feelings with estar in one page, with a mixed quiz.`,
  body: `<p>This unit gives you three tools: how a person looks, what a person is like and how a person feels today. Use this page to check that each one works in a real conversation. If one feels weak, go back to its lesson.</p>
<h3>The points at a glance</h3>
<table><tr><th>Point</th><th>Model sentence</th></tr><tr><td>Height and age with ser</td><td>Es alto y joven.</td></tr><tr><td>Hair and eyes with tener</td><td>Tiene el pelo castaño y los ojos verdes.</td></tr><tr><td>Clothes with llevar</td><td>Lleva lentes y una gorra.</td></tr><tr><td>Character with ser</td><td>Es muy tranquilo y un poco tímido.</td></tr><tr><td>Feelings with estar</td><td>Hoy estoy cansada y preocupada.</td></tr><tr><td>Asking</td><td>¿Cómo es? ¿Cómo está? ¿Cómo se siente hoy?</td></tr></table>
<h3>Commonest confusions</h3>
<ul><li><b>Ser or estar:</b> ser is what a person is like (es tranquilo); estar is how the person is now (está nervioso).</li><li><b>Ser or tener:</b> es alto, but tiene el pelo negro.</li><li><b>Agreement:</b> alto, alta, altos, altas; amable and triste do not change for gender.</li><li><b>Muy or mucho:</b> muy before an adjective (muy amable); no muy mucho.</li><li><b>Aburrido:</b> es aburrido is boring; está aburrido is bored.</li><li><b>Tener or llevar:</b> tiene barba and lleva lentes can both be heard; use llevar for what is put on.</li></ul>
<h3>Mixed examples</h3>
<div class="ex"><b>Mi hijo es alto, tiene el pelo negro y lleva lentes.</b><span>My son is tall, has black hair and wears glasses.</span></div>
<div class="ex"><b>¿Cómo es su mamá?</b><span>What is your mother like?</span></div>
<div class="ex"><b>Mi mamá es muy amable, pero un poco callada.</b><span>My mother is very kind, but a little quiet.</span></div>
<div class="ex"><b>Hoy está muy preocupada por la cita.</b><span>Today she is very worried about the appointment.</span></div>
<div class="ex"><b>Normalmente soy tranquilo, pero esta semana estoy nervioso.</b><span>Normally I am calm, but this week I am nervous.</span></div>
<div class="ex"><b>Mi esposo no es así; está muy enojado.</b><span>My husband is not like this; he is very angry.</span></div>
<div class="ex"><b>Es una mujer joven, de estatura mediana, y lleva una sudadera gris.</b><span>She is a young woman, of medium height, and wears a gray sweatshirt.</span></div>
<div class="ex"><b>¿Cómo se siente hoy?</b><span>How do you feel today?</span></div>
<div class="ex"><b>Los dos somos muy trabajadores, pero estamos cansados.</b><span>We are both very hardworking, but we are tired.</span></div>
<div class="ex"><b>Tengo los ojos cafés y mi hija tiene los ojos verdes.</b><span>I have brown eyes and my daughter has green eyes.</span></div>
<div class="note">Clinical tip: to find a change, ask the pair <i>¿Cómo es usted normalmente?</i> and <i>¿Cómo está estos días?</i> The first is ser and the second is estar. The gap between them is what you want to hear.</div>`,
  quiz: [
    [`Mi hijo ___ alto.`, [`es`, `está`, `tiene`], 0, `Height takes ser.`],
    [`Ella ___ los ojos verdes.`, [`es`, `está`, `tiene`], 2, `Eyes take tener.`],
    [`Él ___ lentes y una gorra.`, [`tiene de`, `lleva`, `es`], 1, `Llevar is for what a person wears.`],
    [`Mi papá es ___ y muy cariñoso.`, [`enojona`, `enojones`, `enojón`], 2, `One man: enojón.`],
    [`Hoy ___ muy preocupada.`, [`estoy`, `soy`, `tengo`], 0, `A passing feeling takes estar.`],
    [`Mis hijas son muy ___.`, [`amable`, `amables`, `amablemente`], 1, `Plural: amables.`],
    [`¿Cómo ___ su esposo? (what is he like?)`, [`está`, `tiene`, `es`], 2, `¿Cómo es? asks about character or looks.`],
    [`Estamos ___ porque no dormimos.`, [`cansada`, `cansados`, `cansado`], 1, `We (plural) take -os: cansados.`],
    [`"Soy aburrido" means:`, [`I am bored`, `I am boring`, `I am sad`], 1, `Ser aburrido is boring; estar aburrido is bored.`],
    [`Es de estatura ___.`, [`mediana`, `mediano`, `medianas`], 0, `Estatura is feminine singular.`],
    [`Es ___ amable.`, [`mucho`, `muy`, `muy mucho`], 1, `Muy goes before an adjective.`],
    [`Tiene los ojos ___.`, [`azul`, `azules`, `azulado`], 1, `Plural: azules.`]
  ],
  draft: true,
  review: true
  }
]);
