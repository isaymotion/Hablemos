/* Lesson extras part 9 (0.13.0): common mistakes, more examples and a "More practice" quiz for the 8 A1 lessons in lessons-8.js
   (daily-routine to review-a1-town, in lesson order; the lesson page shows them after the body and runs the quiz after the lesson's own).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. Spanish is plain text (US/Mexican baseline, usted with adults).
   Shape: window.LESSON_EXTRA = window.LESSON_EXTRA || {}; Object.assign(window.LESSON_EXTRA, { '<lesson id>': {
     mistakes: [[wrongEs, rightEs, whyEn], ...3],  // wrongEs is shown struck through, never spoken or recorded
     more: [[es, en], ...6],                         // extra example sentences (3 clinical, 3 everyday; none repeating the lesson's)
     quiz: [[q, [3 opts], idx, why], ...6] } });     // "More practice": same rules as lesson quizzes, none repeating the lesson's
   Keys are lesson ids. Ids are permanent: append only after release (never insert, reorder or delete). */
window.LESSON_EXTRA = window.LESSON_EXTRA || {};
Object.assign(window.LESSON_EXTRA, {
  'daily-routine': {
    mistakes: [
      [`Usted se levanto temprano.`, `Usted se levanta temprano.`, `With se the verb takes the usted ending -a, not the yo ending -o.`],
      [`Me desperto a las cinco.`, `Me despierto a las cinco.`, `Despertarse changes e to ie in the present: me despierto.`],
      [`Necesito bañarse.`, `Necesito bañarme.`, `The small word on the infinitive matches the person who needs: I need, so bañarme.`]
    ],
    more: [
      [`¿Se levanta de la cama durante el día?`, `Do you get out of bed during the day?`],
      [`El enfermero Luis le ayuda a vestirse.`, `The nurse Luis helps you get dressed.`],
      [`¿Se despierta en la noche?`, `Do you wake up at night?`],
      [`Mi esposo se afeita antes de desayunar.`, `My husband shaves before having breakfast.`],
      [`Los niños se duermen temprano.`, `The children fall asleep early.`],
      [`Yo me ducho con agua caliente.`, `I shower with hot water.`]
    ],
    quiz: [
      [`Mi mamá ___ a las cinco.`, [`se levanta`, `me levanto`, `levanta`], 0, `One other person takes se: se levanta.`],
      [`Tú ___ a las seis.`, [`me levanto`, `te levantas`, `se levantan`], 1, `Tú takes te and the -as ending: te levantas.`],
      [`Ella ___ todas las mañanas.`, [`me peino`, `te peinas`, `se peina`], 2, `Ella takes se and the -a ending: se peina.`],
      [`"Dormirse" means`, [`to fall asleep`, `to get dressed`, `to bathe`], 0, `Dormirse is to fall asleep. Dormir is to sleep.`],
      [`Mis hijos ___ temprano.`, [`se levanta`, `se levantan`, `te levantas`], 1, `Hijos is plural, so se levantan.`],
      [`Tengo sueño y quiero ___.`, [`acostarse`, `acostarte`, `acostarme`], 2, `I want to go to bed: the small word matches yo, so acostarme.`]
    ]
  },
  'food-meals': {
    mistakes: [
      [`Yo cena a las siete.`, `Yo ceno a las siete.`, `With yo the verb ends in -o: ceno.`],
      [`Mi mamá come bueno.`, `Mi mamá come bien.`, `After a verb you need the adverb bien, not the adjective bueno.`],
      [`Quiero un vaso con agua.`, `Quiero un vaso de agua.`, `A container takes de plus what is in it: un vaso de agua.`]
    ],
    more: [
      [`¿Tiene apetito?`, `Do you have an appetite?`],
      [`¿Come solo o con su familia?`, `Do you eat alone or with your family?`],
      [`La enfermera Ana le trae el jugo a las diez.`, `The nurse Ana brings you the juice at ten.`],
      [`Mi abuela cena sopa casi todas las noches.`, `My grandmother has soup for dinner almost every night.`],
      [`Los niños desayunan antes de ir a la escuela.`, `The children have breakfast before going to school.`],
      [`¿Quiere un café con leche?`, `Do you want a coffee with milk?`]
    ],
    quiz: [
      [`Mi hijo ___ a las ocho.`, [`desayuna`, `desayuno`, `desayunan`], 0, `One other person takes the -a ending: desayuna.`],
      [`Nosotros ___ a las siete.`, [`ceno`, `cenamos`, `cenan`], 1, `Nosotros takes -amos: cenamos.`],
      [`Ella come ___.`, [`bueno`, `buena`, `bien`], 2, `After a verb the adverb is bien.`],
      [`Un vaso ___ agua.`, [`de`, `con`, `para`], 0, `A container plus its contents takes de.`],
      [`"No tengo apetito" means`, [`I do not eat vegetables`, `I have no appetite`, `I am thirsty`], 1, `Apetito is appetite.`],
      [`"La merienda" is`, [`a heavy dinner`, `a breakfast drink`, `a small meal or snack`], 2, `Merienda is a light meal or snack, often in the afternoon.`]
    ]
  },
  'weather-seasons': {
    mistakes: [
      [`Está mucho frío hoy.`, `Hace mucho frío hoy.`, `Weather described with a noun uses hacer, not estar.`],
      [`Hoy hace nublado.`, `Hoy está nublado.`, `Cloudy is an adjective, so it takes estar, not hacer.`],
      [`Hace lluvia hoy.`, `Llueve hoy.`, `Rain is a verb in Spanish: llueve, or está lloviendo.`]
    ],
    more: [
      [`Con este calor, tome mucha agua.`, `With this heat, drink a lot of water.`],
      [`¿Se siente peor cuando llueve?`, `Do you feel worse when it rains?`],
      [`Hace frío afuera. Lleve un suéter.`, `It is cold outside. Bring a sweater.`],
      [`En otoño caen las hojas.`, `In autumn the leaves fall.`],
      [`Hoy hace mucho sol y no hay viento.`, `Today it is very sunny and there is no wind.`],
      [`¿Duerme peor en invierno o en verano?`, `Do you sleep worse in winter or in summer?`]
    ],
    quiz: [
      [`¿Qué tiempo ___ en diciembre?`, [`hace`, `es`, `tiene`], 0, `Asking about the weather uses hacer: ¿Qué tiempo hace?`],
      [`Nosotros ___ frío.`, [`hacemos`, `tenemos`, `estamos`], 1, `People who feel cold use tener: tenemos frío.`],
      [`Hoy hace mucho ___.`, [`nublado`, `lluvia`, `viento`], 2, `Hace mucho viento is correct. Rain is llueve, and cloudy is está nublado.`],
      [`"Está despejado" means`, [`The sky is clear`, `It is raining`, `It is very cold`], 0, `Despejado is clear of clouds.`],
      [`Which season comes after summer?`, [`la primavera`, `el otoño`, `el invierno`], 1, `The order is primavera, verano, otoño, invierno.`],
      [`Ella ___ calor.`, [`hace`, `es`, `tiene`], 2, `A person who is hot uses tener: tiene calor.`]
    ]
  },
  'review-a1-daily': {
    mistakes: [
      [`Hoy hace mucha frío.`, `Hoy hace mucho frío.`, `Frío is masculine, so the word before it is mucho.`],
      [`Quiero vestirse.`, `Quiero vestirme.`, `The small word on the infinitive must match the person who wants: I want, so vestirme.`],
      [`Me cepillo los dientes después de comiendo.`, `Me cepillo los dientes después de comer.`, `After a preposition such as después de, Spanish uses the infinitive, not the gerund.`]
    ],
    more: [
      [`¿Come a sus horas, o se salta comidas?`, `Do you eat at regular times, or do you skip meals?`],
      [`¿Hay días en que no se baña?`, `Are there days when you do not bathe?`],
      [`Si hace calor, tome agua y descanse a la sombra.`, `If it is hot, drink water and rest in the shade.`],
      [`Mi esposo se afeita y se ducha en diez minutos.`, `My husband shaves and showers in ten minutes.`],
      [`Los domingos desayunamos todos juntos.`, `On Sundays we all have breakfast together.`],
      [`Hoy llueve y hace mucho viento.`, `Today it is raining and it is very windy.`]
    ],
    quiz: [
      [`Mi abuelo ___ a las cinco.`, [`se levanta`, `me levanto`, `te levantas`], 0, `One other person takes se: se levanta.`],
      [`Ellos ___ a las diez.`, [`me acuesto`, `se acuestan`, `se acuesta`], 1, `Ellos takes se and the -an ending: se acuestan.`],
      [`Hoy ___ mucho viento.`, [`es`, `está`, `hace`], 2, `Weather with a noun uses hacer.`],
      [`Tengo ___ hambre.`, [`mucha`, `muy`, `mucho`], 0, `Hambre takes mucha.`],
      [`"Hace fresco" means`, [`It is hot`, `It is cool`, `It is freezing`], 1, `Fresco is cool, a little cold.`],
      [`Ella ___ sed.`, [`es`, `está`, `tiene`], 2, `Thirst takes tener: tiene sed.`]
    ]
  },
  'places-town': {
    mistakes: [
      [`Vengo de el hospital.`, `Vengo del hospital.`, `De and el always join into del.`],
      [`La escuela está cerca la clínica.`, `La escuela está cerca de la clínica.`, `Cerca needs de before the place: cerca de.`],
      [`El parque está a la lado del banco.`, `El parque está al lado del banco.`, `Lado is masculine, and the fixed phrase is al lado de.`]
    ],
    more: [
      [`La clínica de salud mental está en el segundo piso.`, `The mental health clinic is on the second floor.`],
      [`La farmacia del hospital está abierta hasta las nueve.`, `The hospital pharmacy is open until nine.`],
      [`La parada del camión está enfrente de la entrada principal.`, `The bus stop is across from the main entrance.`],
      [`El parque está entre la escuela y la iglesia.`, `The park is between the school and the church.`],
      [`Mi trabajo está lejos de mi casa.`, `My work is far from my house.`],
      [`¿Hay una tienda por aquí?`, `Is there a store around here?`]
    ],
    quiz: [
      [`Vengo ___ parque.`, [`del`, `de el`, `al`], 0, `De + el becomes del.`],
      [`La escuela está ___ la iglesia y el banco.`, [`al lado`, `entre`, `enfrente`], 1, `Entre means between and takes two places joined by y.`],
      [`Hay una farmacia ___ de aquí.`, [`en dos cuadras`, `por dos cuadras`, `a dos cuadras`], 2, `Distance away is a: a dos cuadras.`],
      [`"El banco está cerrado" means`, [`The bank is closed`, `The bank is far`, `The bank is new`], 0, `Cerrado is closed.`],
      [`¿Dónde ___ la parada?`, [`es`, `está`, `son`], 1, `Location takes estar.`],
      [`Voy ___ iglesia.`, [`al`, `a el`, `a la`], 2, `Iglesia is feminine, so a la.`]
    ]
  },
  'shopping-prices': {
    mistakes: [
      [`¿Cuánto cuestan esta receta?`, `¿Cuánto cuesta esta receta?`, `Receta is one thing, so the verb is cuesta.`],
      [`Pago por efectivo.`, `Pago en efectivo.`, `The fixed phrase for cash is en efectivo.`],
      [`La medicina es muy caras.`, `La medicina es muy cara.`, `The adjective agrees with medicina: one feminine thing, so cara.`]
    ],
    more: [
      [`¿Cuánto es el copago de esta visita?`, `How much is the copay for this visit?`],
      [`Esta medicina tiene un genérico más barato.`, `This medicine has a cheaper generic.`],
      [`¿Puede pagar sus medicinas cada mes?`, `Can you pay for your medicines every month?`],
      [`Dos manzanas cuestan tres dólares.`, `Two apples cost three dollars.`],
      [`¿Tiene cambio de veinte dólares?`, `Do you have change for twenty dollars?`],
      [`Quiero pagar la cuenta, por favor.`, `I want to pay the bill, please.`]
    ],
    quiz: [
      [`Esta camisa ___ treinta dólares.`, [`cuesta`, `cuestan`, `cuestas`], 0, `Camisa is one thing: cuesta.`],
      [`Los zapatos ___ cincuenta dólares.`, [`cuesta`, `cuestan`, `cuesto`], 1, `Zapatos is plural: cuestan.`],
      [`La receta es ___.`, [`caros`, `caro`, `cara`], 2, `Receta is feminine and singular, so cara.`],
      [`"Barato" means`, [`cheap`, `expensive`, `free`], 0, `Barato is cheap or low priced.`],
      [`¿Tiene seguro ___?`, [`médica`, `médico`, `médicos`], 1, `Seguro is masculine singular: seguro médico.`],
      [`Pago ___ efectivo.`, [`con`, `por`, `en`], 2, `Cash is en efectivo.`]
    ]
  },
  'transport-getting-there': {
    mistakes: [
      [`¿Quién lo trajeron?`, `¿Quién lo trajo?`, `Quién here is one person, so the verb is singular: trajo.`],
      [`Tardo veinte minuto.`, `Tardo veinte minutos.`, `Any number above one takes the plural: minutos.`],
      [`El camión pasan cada veinte minutos.`, `El camión pasa cada veinte minutos.`, `The verb agrees with el camión, one bus: pasa.`]
    ],
    more: [
      [`Su hija puede acompañarlo en el taxi.`, `Your daughter can go with you in the taxi.`],
      [`¿Cómo va a regresar a casa?`, `How are you going to get back home?`],
      [`La enfermera Ana llama un taxi para usted.`, `The nurse Ana is calling a taxi for you.`],
      [`Voy al trabajo en bicicleta.`, `I go to work by bicycle.`],
      [`El metro tarda quince minutos.`, `The subway takes fifteen minutes.`],
      [`Mi vecina siempre me da un raite.`, `My neighbor always gives me a ride.`]
    ],
    quiz: [
      [`Voy al trabajo ___ bicicleta.`, [`en`, `a`, `por`], 0, `A vehicle takes en, including a bicycle.`],
      [`Ella viene ___ pie.`, [`en`, `a`, `de`], 1, `On foot is a pie.`],
      [`¿Quién la ___ a la clínica?`, [`traje`, `trajeron`, `trajo`], 2, `One person brought her: trajo.`],
      [`"Tardar" means`, [`to take time`, `to arrive`, `to leave`], 0, `Tardar is to take time, to take long.`],
      [`Mi esposa ___ en camión.`, [`vengo`, `viene`, `vienen`], 1, `One other person takes viene.`],
      [`"¿Cómo va a regresar a casa?" asks`, [`When did you leave home?`, `Who is at home?`, `How will you get home?`], 2, `Regresar is to return, and ¿cómo? asks the way.`]
    ]
  },
  'review-a1-town': {
    mistakes: [
      [`Voy a la banco.`, `Voy al banco.`, `Banco is masculine, so a + el becomes al.`],
      [`Vengo en la clínica.`, `Vengo de la clínica.`, `Coming from a place takes de, not en.`],
      [`Las recetas es caras.`, `Las recetas son caras.`, `Recetas is plural, so the verb is son.`]
    ],
    more: [
      [`¿La farmacia está abierta los domingos?`, `Is the pharmacy open on Sundays?`],
      [`Necesita traer su tarjeta del seguro.`, `You need to bring your insurance card.`],
      [`Su hija lo va a recoger en la entrada.`, `Your daughter is going to pick you up at the entrance.`],
      [`El supermercado queda a cinco minutos a pie.`, `The supermarket is five minutes away on foot.`],
      [`Compro el pan en la tienda de la esquina.`, `I buy the bread at the corner store.`],
      [`¿Cuánto cuestan los boletos del camión?`, `How much do the bus tickets cost?`]
    ],
    quiz: [
      [`Voy ___ hospital.`, [`al`, `a la`, `del`], 0, `A + el becomes al.`],
      [`Vengo ___ clínica.`, [`al`, `de la`, `del`], 1, `From a feminine place: de la.`],
      [`Las recetas ___ caras.`, [`es`, `está`, `son`], 2, `Plural subject: son.`],
      [`"A pie" means`, [`on foot`, `by car`, `by bus`], 0, `A pie is on foot.`],
      [`¿Cuánto ___ el boleto?`, [`cuestan`, `cuesta`, `cuestas`], 1, `One ticket: cuesta.`],
      [`"¿Cómo llegó?" asks`, [`When did you arrive?`, `Who came with you?`, `How did you get here?`], 2, `¿Cómo? asks the way.`]
    ]
  }
});
