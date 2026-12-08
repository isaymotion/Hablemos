/* Grammar fill-the-blank items (Hablemos 0.13.0), A1, ids c-a1-161 to c-a1-190 (5 per lesson of the units "Daily routine" and "Around town"; none on the review lessons). Used by #/cloze (js/cloze.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. US / Mexican baseline; clinician lines use usted.
   Shape: window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
     { id: 'c-a1-161', lv: 'A1', l: '<lesson id>', s: 'Yo ＿ médico.', a: 'soy', opts: ['soy', 'estoy', 'tengo', 'hay'], en: 'I am a doctor.', why: 'One sentence.' } ]);
   ＿ (U+FF3F) is its own word, exactly once in s. a is one of the 4 distinct opts; every other option is wrong for the point taught.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
  /* daily-routine */
  { id: "c-a1-161", lv: "A1", l: "daily-routine", s: "Yo me ＿ a las seis.", a: "levanto", opts: ["levanta", "levanto", "levantas", "levantan"], en: "I get up at six.", why: "Yo takes the -o ending: me levanto." },
  { id: "c-a1-162", lv: "A1", l: "daily-routine", s: "¿A qué hora se ＿ usted?", a: "acuesta", opts: ["acosta", "acuesto", "acuestan", "acuesta"], en: "What time do you go to bed?", why: "Usted takes the -a ending, and acostarse changes o to ue: se acuesta." },
  { id: "c-a1-163", lv: "A1", l: "daily-routine", s: "Mi hija ＿ despierta a las siete.", a: "se", opts: ["me", "te", "se", "nos"], en: "My daughter wakes up at seven.", why: "One other person takes se: se despierta." },
  { id: "c-a1-164", lv: "A1", l: "daily-routine", s: "Me cepillo ＿ dientes después de comer.", a: "los", opts: ["los", "las", "un", "el"], en: "I brush my teeth after eating.", why: "Body parts take the article, and dientes is masculine plural: los." },
  { id: "c-a1-165", lv: "A1", l: "daily-routine", s: "Me ＿ muy temprano y no puedo volver a dormir.", a: "despierto", opts: ["despierta", "despertamos", "despierto", "despiertan"], en: "I wake up very early and cannot go back to sleep.", why: "Despertarse changes e to ie, and yo takes -o: me despierto." },

  /* food-meals */
  { id: "c-a1-166", lv: "A1", l: "food-meals", s: "Tengo ＿ hambre.", a: "mucha", opts: ["mucho", "muy", "muchas", "mucha"], en: "I am very hungry.", why: "Hambre is a feminine noun, so the word before it is mucha." },
  { id: "c-a1-167", lv: "A1", l: "food-meals", s: "Hoy no comí ＿.", a: "nada", opts: ["algo", "nada", "nadie", "alguien"], en: "Today I did not eat anything.", why: "After no comí, the word for nothing is nada." },
  { id: "c-a1-168", lv: "A1", l: "food-meals", s: "Mi esposo ＿ a las siete de la mañana.", a: "desayuna", opts: ["desayuno", "desayunas", "desayunan", "desayuna"], en: "My husband has breakfast at seven in the morning.", why: "One other person takes the -a ending: desayuna." },
  { id: "c-a1-169", lv: "A1", l: "food-meals", s: "Mi mamá no come ＿ desde que se enfermó.", a: "bien", opts: ["bueno", "buena", "bien", "buenos"], en: "My mother has not eaten well since she got sick.", why: "After a verb you need the adverb bien, not an adjective." },
  { id: "c-a1-170", lv: "A1", l: "food-meals", s: "Yo ＿ sed.", a: "tengo", opts: ["tengo", "estoy", "soy", "hay"], en: "I am thirsty.", why: "Thirst takes tener: tengo sed." },

  /* weather-seasons */
  { id: "c-a1-171", lv: "A1", l: "weather-seasons", s: "Hoy ＿ mucho frío.", a: "hace", opts: ["es", "tiene", "hace", "está"], en: "It is very cold today.", why: "Weather described with a noun uses hacer: hace frío." },
  { id: "c-a1-172", lv: "A1", l: "weather-seasons", s: "Hace ＿ calor en el cuarto.", a: "mucho", opts: ["muy", "mucha", "muchos", "mucho"], en: "It is very hot in the room.", why: "Calor is a masculine noun, so it takes mucho, not muy." },
  { id: "c-a1-173", lv: "A1", l: "weather-seasons", s: "Hoy ＿ nublado y va a llover.", a: "está", opts: ["hace", "está", "es", "hay"], en: "Today it is cloudy and it is going to rain.", why: "Cloudy is an adjective, so the sky takes estar: está nublado." },
  { id: "c-a1-174", lv: "A1", l: "weather-seasons", s: "Los niños ＿ frío.", a: "tienen", opts: ["hacen", "tiene", "son", "tienen"], en: "The children are cold.", why: "People who feel cold use tener, and los niños takes tienen." },
  { id: "c-a1-175", lv: "A1", l: "weather-seasons", s: "En invierno ＿ mucho aquí.", a: "nieva", opts: ["nieve", "nieva", "nieves", "nevar"], en: "In winter it snows a lot here.", why: "Weather verbs use the third person singular: nieva." },

  /* places-town */
  { id: "c-a1-176", lv: "A1", l: "places-town", s: "Voy ＿ banco.", a: "al", opts: ["a el", "al", "del", "a la"], en: "I am going to the bank.", why: "A and el always join into al." },
  { id: "c-a1-177", lv: "A1", l: "places-town", s: "La farmacia está al lado ＿ parque.", a: "del", opts: ["de el", "al", "de la", "del"], en: "The pharmacy is next to the park.", why: "The phrase ends in de, and de + el becomes del." },
  { id: "c-a1-178", lv: "A1", l: "places-town", s: "¿Dónde ＿ la clínica?", a: "está", opts: ["está", "es", "hay", "son"], en: "Where is the clinic?", why: "The location of a particular place takes estar." },
  { id: "c-a1-179", lv: "A1", l: "places-town", s: "La parada del camión está ＿ de aquí.", a: "cerca", opts: ["encima", "debajo", "cerca", "dentro"], en: "The bus stop is near here.", why: "Cerca de means near; the other words do not describe distance." },
  { id: "c-a1-180", lv: "A1", l: "places-town", s: "La clínica está ＿ de la farmacia, al otro lado de la calle.", a: "enfrente", opts: ["dentro", "enfrente", "debajo", "encima"], en: "The clinic is across from the pharmacy, on the other side of the street.", why: "Across the street is enfrente de." },

  /* shopping-prices */
  { id: "c-a1-181", lv: "A1", l: "shopping-prices", s: "¿Cuánto ＿ estas pastillas?", a: "cuestan", opts: ["cuesta", "costar", "cuestas", "cuestan"], en: "How much do these pills cost?", why: "Costar agrees with what is bought: pastillas is plural, so cuestan." },
  { id: "c-a1-182", lv: "A1", l: "shopping-prices", s: "Cuesta diez ＿.", a: "dólares", opts: ["dólar", "dólares", "dolares", "dólare"], en: "It costs ten dollars.", why: "Any amount above one is plural, and dólares keeps its accent." },
  { id: "c-a1-183", lv: "A1", l: "shopping-prices", s: "Voy a pagar ＿ tarjeta.", a: "con", opts: ["en", "por", "de", "con"], en: "I am going to pay by card.", why: "A card is the means of payment, so Spanish uses con." },
  { id: "c-a1-184", lv: "A1", l: "shopping-prices", s: "Prefiero pagar ＿ efectivo.", a: "en", opts: ["por", "a", "en", "de"], en: "I prefer to pay in cash.", why: "The fixed phrase for cash is en efectivo." },
  { id: "c-a1-185", lv: "A1", l: "shopping-prices", s: "Necesito una ＿ de la doctora para comprar esta medicina.", a: "receta", opts: ["tarjeta", "cuenta", "tienda", "receta"], en: "I need a prescription from the doctor to buy this medicine.", why: "A prescription is una receta." },

  /* transport-getting-there */
  { id: "c-a1-186", lv: "A1", l: "transport-getting-there", s: "Vine ＿ carro.", a: "en", opts: ["por", "a", "en", "de"], en: "I came by car.", why: "A vehicle you ride in takes en." },
  { id: "c-a1-187", lv: "A1", l: "transport-getting-there", s: "Vengo ＿ pie porque vivo cerca.", a: "a", opts: ["en", "a", "por", "con"], en: "I come on foot because I live nearby.", why: "On foot is the fixed phrase a pie." },
  { id: "c-a1-188", lv: "A1", l: "transport-getting-there", s: "¿Quién lo ＿ a la clínica?", a: "trajo", opts: ["traje", "trajeron", "trajo", "traigo"], en: "Who brought you to the clinic?", why: "Quién asks about one person, so the verb is trajo." },
  { id: "c-a1-189", lv: "A1", l: "transport-getting-there", s: "Tardo una hora ＿ llegar.", a: "en", opts: ["a", "de", "por", "en"], en: "It takes me an hour to get there.", why: "Tardar takes en before an infinitive." },
  { id: "c-a1-190", lv: "A1", l: "transport-getting-there", s: "Mi vecino me dio un ＿ a la clínica.", a: "raite", opts: ["boleto", "raite", "mapa", "taxi"], en: "My neighbor gave me a ride to the clinic.", why: "Dar un raite is the US Spanish way to say to give someone a ride." }
]);
