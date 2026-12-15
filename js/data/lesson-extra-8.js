/* Lesson extras part 8 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 9 A1 lessons in lessons-7.js
   (greetings-courtesy to review-a1-describing, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'greetings-courtesy': {
    mistakes: [
      [`Buenos tardes, doctora.`, `Buenas tardes, doctora.`, `Tardes is feminine, so the greeting is buenas tardes.`],
      [`¿Cómo es usted?`, `¿Cómo está usted?`, `To ask how someone is right now, use estar. ¿Cómo es usted? asks what the person is like.`],
      [`Mucho gustos, señora.`, `Mucho gusto, señora.`, `Mucho gusto is a fixed phrase and the noun stays singular.`]
    ],
    more: [
      [`Buenos días, soy el enfermero Luis; hoy lo voy a cuidar.`, `Good morning, I am the nurse Luis; I will look after you today.`],
      [`Disculpe la espera, ya lo atiendo.`, `Sorry for the wait, I will see you now.`],
      [`Con permiso, le voy a tomar la presión.`, `Excuse me, I am going to take your blood pressure.`],
      [`Buenas noches, Doña Rosa, hasta mañana.`, `Good night, Doña Rosa, see you tomorrow.`],
      [`Muchas gracias por su ayuda.`, `Thank you very much for your help.`],
      [`Perdón, ¿qué hora es?`, `Excuse me, what time is it?`]
    ],
    quiz: [
      [`Entra a la sala a las nueve de la mañana: Buenos ___.`, [`días`, `tardes`, `noches`], 0, `Morning is buenos días.`],
      [`Quiere pasar frente a alguien: ___.`, [`De nada`, `Con permiso`, `Mucho gusto`], 1, `Con permiso is said before you pass.`],
      [`Alguien dice "Muchas gracias". Usted contesta: ___.`, [`Perdón`, `Hola`, `De nada`], 2, `De nada answers thanks.`],
      [`Al despedirse a las diez de la noche: Buenas ___, que descanse.`, [`días`, `tardes`, `noches`], 2, `At night the greeting is buenas noches.`],
      [`Son las dos de la tarde: Buenas ___.`, [`tardes`, `días`, `noches`], 0, `Afternoon is buenas tardes.`],
      [`Al conocer a alguien: Mucho ___.`, [`gustos`, `gusto`, `gustan`], 1, `Mucho gusto is the set phrase.`]
    ]
  },
  'introductions-origin': {
    mistakes: [
      [`¿De dónde eres usted?`, `¿De dónde es usted?`, `Usted takes the third-person verb: es, not eres.`],
      [`Ella es estadounidensa.`, `Ella es estadounidense.`, `Words in -e keep the same form for men and women.`],
      [`Me llamo es Camila.`, `Me llamo Camila.`, `Me llamo already means my name is; do not add es.`]
    ],
    more: [
      [`Necesito su nombre y sus dos apellidos para el expediente.`, `I need your first name and both surnames for the chart.`],
      [`¿Es usted de aquí o de otro país?`, `Are you from here or from another country?`],
      [`Su esposo es colombiano, ¿verdad?`, `Your husband is Colombian, right?`],
      [`Mis abuelos son de Oaxaca.`, `My grandparents are from Oaxaca.`],
      [`Somos de Puerto Rico, pero vivimos en Texas.`, `We are from Puerto Rico, but we live in Texas.`],
      [`Mi vecina es peruana y su esposo es venezolano.`, `My neighbor is Peruvian and her husband is Venezuelan.`]
    ],
    quiz: [
      [`Camila ___ de Colombia.`, [`es`, `soy`, `eres`], 0, `Camila is a third person: es.`],
      [`Mi vecino es de Perú. Él es ___.`, [`peruana`, `peruano`, `peruanos`], 1, `One man: peruano.`],
      [`Tomás López Díaz: el apellido de su mamá es ___.`, [`Tomás`, `López`, `Díaz`], 2, `The second surname is the mother's.`],
      [`Nosotros ___ de Cuba.`, [`son`, `somos`, `soy`], 1, `Nosotros takes somos.`],
      [`Mi mamá es ___.`, [`dominicano`, `dominicanos`, `dominicana`], 2, `One woman: dominicana.`],
      [`¿Cómo prefiere que le diga? asks:`, [`what name to use`, `where you live`, `how old you are`], 0, `It asks which name or title the person likes.`]
    ]
  },
  'spelling-names': {
    mistakes: [
      [`¿Cuál es su fecha de nacido?`, `¿Cuál es su fecha de nacimiento?`, `After fecha de comes the noun nacimiento, not the participle.`],
      [`Nací en el mil novecientos noventa.`, `Nací en mil novecientos noventa.`, `A year takes no article after en.`],
      [`Deletréame su apellido, señora.`, `Deletréeme su apellido, señora.`, `With usted the command is deletréeme, not the tú form deletréame.`]
    ],
    more: [
      [`Por seguridad, necesito su nombre y su fecha de nacimiento.`, `For safety, I need your name and your date of birth.`],
      [`¿Se escribe con ve o con be?`, `Is it written with a v or a b?`],
      [`Voy a repetir su número de teléfono para estar seguro.`, `I am going to repeat your phone number to be sure.`],
      [`Mi nombre se escribe con ka, no con ce.`, `My name is written with a k, not a c.`],
      [`Mi cumpleaños es el veinte de agosto.`, `My birthday is on August twentieth.`],
      [`Mi teléfono es el cuarenta y cinco, setenta y ocho, veintitrés.`, `My phone number is forty-five, seventy-eight, twenty-three.`]
    ],
    quiz: [
      [`La letra w se llama ___.`, [`doble ve`, `ve`, `equis`], 0, `W is doble ve.`],
      [`La letra x se llama ___.`, [`ye`, `equis`, `zeta`], 1, `X is equis.`],
      [`La letra y se llama ___.`, [`i`, `ve`, `ye`], 2, `Y is ye in most countries.`],
      [`Which question asks for a phone number?`, [`¿Cuál es su correo?`, `¿Cuál es su número de teléfono?`, `¿Cuál es su fecha?`], 1, `Número de teléfono is the phone number.`],
      [`Nació ___ doce de junio.`, [`en`, `de`, `el`], 2, `A date takes el.`],
      [`La ñ se llama ___.`, [`eñe`, `ene`, `ese`], 0, `The letter ñ is called eñe.`]
    ]
  },
  'asking-for-help': {
    mistakes: [
      [`¿Cómo dice esto en español?`, `¿Cómo se dice esto en español?`, `The set question uses se: how is this said.`],
      [`Hablo poca español.`, `Hablo poco español.`, `Poco agrees with español, which is masculine.`],
      [`No entiendo el palabra.`, `No entiendo la palabra.`, `Palabra is feminine, so the article is la.`]
    ],
    more: [
      [`Si no entiende algo, avíseme, por favor.`, `If you do not understand something, tell me, please.`],
      [`Le voy a explicar otra vez, más despacio.`, `I am going to explain again, more slowly.`],
      [`¿Prefiere hablar con un intérprete?`, `Do you prefer to talk with an interpreter?`],
      [`Perdón, no escuché bien.`, `Sorry, I did not hear well.`],
      [`¿Me puede decir cómo llegar a la farmacia?`, `Can you tell me how to get to the pharmacy?`],
      [`¿Puede hablar más fuerte, por favor?`, `Can you speak louder, please?`]
    ],
    quiz: [
      [`¿Me puede ___ la palabra?`, [`escribir`, `escribe`, `escribo`], 0, `After puede comes the infinitive.`],
      [`¿Qué ___ "ansiedad"?`, [`significan`, `significa`, `significo`], 1, `Ansiedad is singular: significa.`],
      [`Which means "Can you speak louder?"`, [`¿Puede hablar más lento?`, `¿Puede hablar más rápido?`, `¿Puede hablar más fuerte?`], 2, `Fuerte means loud.`],
      [`"Perdón, no escuché bien" means:`, [`I do not know`, `I did not hear well`, `I do not want it`], 1, `Escuchar bien is to hear well.`],
      [`¿Puede ___ más despacio?`, [`hablo`, `habla`, `hablar`], 2, `After puede comes the infinitive.`],
      [`"No sé la palabra" means:`, [`I do not know the word`, `I do not like the word`, `I do not see the word`], 0, `Saber is to know.`]
    ]
  },
  'review-a1-getting-by': {
    mistakes: [
      [`Me llamo de Luis.`, `Me llamo Luis.`, `Me llamo takes the name directly, with no de.`],
      [`¿Puede me ayudar?`, `¿Me puede ayudar?`, `The pronoun goes before the conjugated verb: me puede.`],
      [`Estoy de México.`, `Soy de México.`, `Origin takes ser, not estar.`]
    ],
    more: [
      [`Buenas noches, soy la enfermera Ana; ¿cómo se llama usted?`, `Good evening, I am the nurse Ana; what is your name?`],
      [`¿Puede confirmar su nombre completo, por favor?`, `Can you confirm your full name, please?`],
      [`Si no entiende, dígame, por favor.`, `If you do not understand, tell me, please.`],
      [`Disculpe, ¿dónde está el baño?`, `Excuse me, where is the bathroom?`],
      [`Mucho gusto, soy Marisol.`, `Nice to meet you, I am Marisol.`],
      [`Gracias, que tenga buen día.`, `Thank you, have a good day.`]
    ],
    quiz: [
      [`Entra a un cuarto: ___, ¿puedo pasar?`, [`De nada`, `Con permiso`, `Gracias`], 1, `Con permiso is said when you enter.`],
      [`Mi esposo ___ de Guatemala.`, [`es`, `está`, `soy`], 0, `Origin takes ser: es.`],
      [`Ellas son ___.`, [`salvadoreño`, `salvadoreños`, `salvadoreñas`], 2, `Women, plural: salvadoreñas.`],
      [`Buenas noches, Doña Rosa, ___.`, [`mucho gusto`, `hasta mañana`, `de nada`], 1, `Hasta mañana is a goodbye.`],
      [`"Más despacio, por favor" means:`, [`Louder, please`, `Again, please`, `Slower, please`], 2, `Despacio means slowly.`],
      [`¿Qué ___ esa palabra?`, [`significa`, `significan`, `significo`], 0, `Palabra is singular: significa.`]
    ]
  },
  'physical-description': {
    mistakes: [
      [`Mi hermana es rubio.`, `Mi hermana es rubia.`, `The adjective agrees with a woman: rubia.`],
      [`Es de estatura mediano.`, `Es de estatura mediana.`, `Estatura is feminine, so mediana.`],
      [`Tiene calvo.`, `Es calvo.`, `Calvo describes the person, so it takes ser, not tener.`]
    ],
    more: [
      [`¿Puede describir a su hijo para el personal de seguridad?`, `Can you describe your son for the security staff?`],
      [`El señor que busca es alto, canoso y lleva bastón.`, `The man you are looking for is tall, gray-haired and uses a cane.`],
      [`La paciente es una mujer de unos cuarenta años y lleva el pelo recogido.`, `The patient is a woman of about forty and wears her hair up.`],
      [`Mi nieta tiene el pelo castaño y los ojos negros.`, `My granddaughter has brown hair and black eyes.`],
      [`Mi tío es alto y siempre lleva sombrero.`, `My uncle is tall and always wears a hat.`],
      [`Mi vecina lleva lentes y el pelo corto.`, `My neighbor wears glasses and has short hair.`]
    ],
    quiz: [
      [`Mi hermana es ___.`, [`rubia`, `rubio`, `rubias`], 0, `One woman: rubia.`],
      [`Mi abuelo ___ el pelo canoso.`, [`es`, `está`, `tiene`], 2, `Hair takes tener.`],
      [`Ella ___ un suéter verde.`, [`lleva`, `es`, `tiene de`], 0, `Llevar is used for clothes.`],
      [`Mis hijas son ___.`, [`alta`, `altos`, `altas`], 2, `Daughters: feminine plural, altas.`],
      [`Which asks about weight?`, [`¿Cuánto mide?`, `¿Cuánto pesa?`, `¿Cuánto tiene?`], 1, `Pesar is to weigh.`],
      [`Mi tío es ___ y no tiene pelo.`, [`calvo`, `rizado`, `lacio`], 0, `Calvo means bald.`]
    ]
  },
  'personality-character': {
    mistakes: [
      [`Tengo tímido.`, `Soy tímido.`, `Character takes ser; tener is not used with this adjective.`],
      [`Es un poco de tímido.`, `Es un poco tímido.`, `Before an adjective, un poco has no de.`],
      [`Soy una persona muy tranquilo.`, `Soy una persona muy tranquila.`, `The adjective agrees with persona, which is feminine.`]
    ],
    more: [
      [`¿Su hijo siempre ha sido así de callado?`, `Has your son always been this quiet?`],
      [`Mi hija es muy sensible y se preocupa por todo.`, `My daughter is very sensitive and worries about everything.`],
      [`Él es una persona muy reservada.`, `He is a very private person.`],
      [`Mi vecino es muy amable y siempre me saluda.`, `My neighbor is very kind and always greets me.`],
      [`Mi hermano es muy gracioso.`, `My brother is very funny.`],
      [`Mis papás son muy cariñosos con los niños.`, `My parents are very affectionate with the children.`]
    ],
    quiz: [
      [`Mi hermano es muy ___.`, [`gracioso`, `graciosa`, `graciosos`], 0, `One man: gracioso.`],
      [`La señora Carmen es muy ___.`, [`reservado`, `reservada`, `reservadas`], 1, `One woman: reservada.`],
      [`Mis vecinos son muy ___.`, [`amable`, `amablemente`, `amables`], 2, `Plural: amables.`],
      [`Which says "He is very quiet"?`, [`Es muy callado.`, `Tiene muy callado.`, `Es mucho callado.`], 0, `Ser plus muy plus the adjective.`],
      [`Mi hija es muy ___ y se preocupa por todo.`, [`sensibles`, `sensibilidad`, `sensible`], 2, `Sensible has one form for both genders.`],
      [`Ella no es muy ___; casi no habla con nadie.`, [`sociables`, `sociable`, `sociedad`], 1, `One woman, and -e words keep one form: sociable.`]
    ]
  },
  'estar-feelings': {
    mistakes: [
      [`Me siento estoy triste.`, `Me siento triste.`, `Me siento already holds the verb; the adjective follows it without estoy.`],
      [`Mis hijos están asustado.`, `Mis hijos están asustados.`, `Hijos is plural, so the adjective is plural too.`],
      [`Mi esposo es aburrido porque no tiene nada que hacer.`, `Mi esposo está aburrido porque no tiene nada que hacer.`, `The feeling of boredom takes estar; es aburrido means he is boring.`]
    ],
    more: [
      [`¿Se siente triste casi todos los días?`, `Do you feel sad almost every day?`],
      [`¿Está preocupado por su familia?`, `Are you worried about your family?`],
      [`Estoy nerviosa porque es mi primera consulta de psiquiatría.`, `I am nervous because it is my first psychiatry visit.`],
      [`Estoy contento porque vienen mis nietos.`, `I am happy because my grandchildren are coming.`],
      [`Mi hermano está cansado después del trabajo.`, `My brother is tired after work.`],
      [`Estamos aburridos en la sala de espera.`, `We are bored in the waiting room.`]
    ],
    quiz: [
      [`Mi mamá ___ contenta hoy.`, [`está`, `es`, `tiene`], 0, `A feeling today takes estar.`],
      [`Ellas están ___.`, [`cansado`, `cansadas`, `cansada`], 1, `Women, plural: cansadas.`],
      [`Mi esposo ___ preocupado por el dinero.`, [`es`, `tiene`, `está`], 2, `A worry is a state: está.`],
      [`Estoy muy ___ por la cita. (a woman speaks)`, [`nervioso`, `nerviosa`, `nerviosos`], 1, `A woman takes -a: nerviosa.`],
      [`Which asks "Are you worried?"`, [`¿Está preocupado?`, `¿Es preocupado?`, `¿Tiene preocupado?`], 0, `Estar plus the adjective.`],
      [`Estamos ___ de esperar.`, [`aburrida`, `aburrido`, `aburridos`], 2, `We (plural) take -os: aburridos.`]
    ]
  },
  'review-a1-describing': {
    mistakes: [
      [`Es los ojos verdes.`, `Tiene los ojos verdes.`, `Eyes take tener, not ser.`],
      [`Mi mamá es preocupada hoy.`, `Mi mamá está preocupada hoy.`, `A feeling today takes estar.`],
      [`Ellos son altas.`, `Ellos son altos.`, `The adjective must match the group: masculine plural.`]
    ],
    more: [
      [`¿Cómo es su hijo normalmente?`, `What is your son like normally?`],
      [`Mi hermano es tranquilo, pero estos días está muy irritable.`, `My brother is calm, but these days he is very irritable.`],
      [`La persona que busco es baja, lleva gorra y tiene barba.`, `The person I am looking for is short, wears a cap and has a beard.`],
      [`Mi abuela es pequeña, amable y muy cariñosa.`, `My grandmother is small, kind and very affectionate.`],
      [`Estoy contento porque mi hijo llegó hoy.`, `I am happy because my son arrived today.`],
      [`Mi vecino es alto y callado.`, `My neighbor is tall and quiet.`]
    ],
    quiz: [
      [`Mi hija ___ el pelo rizado.`, [`es`, `tiene`, `lleva`], 1, `Hair takes tener.`],
      [`Hoy mi hermano ___ muy triste.`, [`es`, `tiene`, `está`], 2, `Hoy points to a state: está.`],
      [`Mis tíos son ___.`, [`bajos`, `bajas`, `bajo`], 0, `Masculine plural: bajos.`],
      [`Ella ___ lentes y es de estatura mediana.`, [`es`, `lleva`, `está`], 1, `Llevar is used for glasses.`],
      [`¿Cómo ___ hoy?`, [`se siente`, `es`, `se llama`], 0, `¿Cómo se siente hoy? asks how you feel.`],
      [`Es muy ___ y siempre ayuda a todos.`, [`amables`, `amablemente`, `amable`], 2, `One person: amable.`]
    ]
  }
});
