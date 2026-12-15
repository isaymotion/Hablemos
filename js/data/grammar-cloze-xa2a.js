/* Grammar fill-the-blank items part xa2a (Hablemos 0.13.0, pass 13), A2, ids c-a2-121 to c-a2-150 (5 per lesson for 6 A2 lessons: double-object-pronouns,
   pronoun-placement, prepositional-pronouns, preterite-stem-changing, past-progressive, past-time-markers). Used by #/cloze (js/cloze.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. US / Mexican baseline; clinician lines use usted.
   Shape: window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
     { id: 'c-a2-121', lv: 'A2', l: '<lesson id>', s: 'Yo ＿ médico.', a: 'soy', opts: ['soy', 'estoy', 'tengo', 'hay'], en: 'I am a doctor.', why: 'One sentence.' } ]);
   ＿ (U+FF3F) is its own word, exactly once in s. a is one of the 4 distinct opts. Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([

  /* double-object-pronouns */
  { id: "c-a2-121", lv: "A2", l: "double-object-pronouns", s: "¿Le dio el jarabe a su hija? Sí, ＿ lo di.", a: "se", opts: ["le", "se", "me", "la"], en: "Did you give your daughter the syrup? Yes, I gave it to her.", why: "Le becomes se before lo." },
  { id: "c-a2-122", lv: "A2", l: "double-object-pronouns", s: "Necesito los resultados. ¿Me ＿ puede explicar hoy?", a: "los", opts: ["los", "lo", "las", "les"], en: "I need the results. Can you explain them to me today?", why: "The person (me) comes first, and los stands for los resultados." },
  { id: "c-a2-123", lv: "A2", l: "double-object-pronouns", s: "¿Necesita otra cobija, Doña Rosa? Ahorita ＿ la traigo.", a: "se", opts: ["le", "lo", "se", "me"], en: "Do you need another blanket, Doña Rosa? I will bring it to you right now.", why: "Le becomes se before la." },
  { id: "c-a2-124", lv: "A2", l: "double-object-pronouns", s: "Mi hermano me prestó su carro y hoy se ＿ devolví.", a: "lo", opts: ["la", "los", "le", "lo"], en: "My brother lent me his car and today I gave it back to him.", why: "The thing is el carro, so the second pronoun is lo." },
  { id: "c-a2-125", lv: "A2", l: "double-object-pronouns", s: "Estas pastillas son mías. El doctor ＿ las recetó ayer.", a: "me", opts: ["me", "lo", "la", "los"], en: "These pills are mine. The doctor prescribed them to me yesterday.", why: "The person pronoun for I is me, and it comes before las." },

  /* pronoun-placement */
  { id: "c-a2-126", lv: "A2", l: "pronoun-placement", s: "Esta pastilla es para la presión. ＿ voy a tomar con comida.", a: "la", opts: ["lo", "le", "la", "las"], en: "This pill is for blood pressure. I am going to take it with food.", why: "Pastilla is feminine singular, so la goes before the first verb." },
  { id: "c-a2-127", lv: "A2", l: "pronoun-placement", s: "¿＿ puede ayudar con esto, enfermera Ana?", a: "me", opts: ["mi", "me", "yo", "mí"], en: "Can you help me with this, Nurse Ana?", why: "The pronoun me goes before the conjugated verb puede." },
  { id: "c-a2-128", lv: "A2", l: "pronoun-placement", s: "Las pastillas son nuevas y estoy ＿ por la noche.", a: "tomándolas", opts: ["tomándolas", "tomadas", "tomarlas", "tomándolos"], en: "The pills are new and I am taking them at night.", why: "A pronoun attached to a gerund keeps the stress, so it needs an accent and matches las pastillas." },
  { id: "c-a2-129", lv: "A2", l: "pronoun-placement", s: "Este medicamento es fuerte. No ＿ tome con alcohol.", a: "lo", opts: ["la", "las", "los", "lo"], en: "This medicine is strong. Do not take it with alcohol.", why: "In a negative command the pronoun goes before the verb, and lo matches el medicamento." },
  { id: "c-a2-130", lv: "A2", l: "pronoun-placement", s: "Doña Carmen, quiero ＿ mañana en mi consultorio.", a: "verla", opts: ["verlas", "verla", "verlo", "la ver"], en: "Doña Carmen, I want to see you tomorrow in my office.", why: "The pronoun attaches to the infinitive, and la is for a woman." },

  /* prepositional-pronouns */
  { id: "c-a2-131", lv: "A2", l: "prepositional-pronouns", s: "Doña Rosa, ¿quiere que su hija venga con ＿?", a: "usted", opts: ["tú", "yo", "le", "usted"], en: "Doña Rosa, do you want your daughter to come with you?", why: "After a preposition the pronoun for usted is usted." },
  { id: "c-a2-132", lv: "A2", l: "prepositional-pronouns", s: "Camila, voy a estar ＿ todo el tiempo.", a: "contigo", opts: ["contigo", "con ti", "con tú", "conmigo"], en: "Camila, I will be with you the whole time.", why: "Con plus ti becomes contigo." },
  { id: "c-a2-133", lv: "A2", l: "prepositional-pronouns", s: "Doctora, ¿puede hablar ＿ un momento?", a: "conmigo", opts: ["con mí", "conmigo", "con yo", "con me"], en: "Doctor, can you talk with me for a moment?", why: "Con plus mí becomes conmigo." },
  { id: "c-a2-134", lv: "A2", l: "prepositional-pronouns", s: "Esto queda entre usted y ＿.", a: "yo", opts: ["mí", "me", "yo", "mi"], en: "This stays between you and me.", why: "After entre the subject form yo is used." },
  { id: "c-a2-135", lv: "A2", l: "prepositional-pronouns", s: "A ＿ me duele la espalda, pero a mi esposo no.", a: "mí", opts: ["mí", "yo", "mi", "me"], en: "My back hurts, but my husband's does not.", why: "After a the pronoun for I is mí, with an accent." },

  /* preterite-stem-changing */
  { id: "c-a2-136", lv: "A2", l: "preterite-stem-changing", s: "Ayer mi papá ＿ más agua.", a: "pidió", opts: ["pediste", "pedí", "pidió", "pide"], en: "Yesterday my dad asked for more water.", why: "In -ir verbs the third person changes e to i in the preterite." },
  { id: "c-a2-137", lv: "A2", l: "preterite-stem-changing", s: "Don Chuy, ¿cómo se ＿ después de la cirugía?", a: "sintió", opts: ["sentiste", "sentí", "sintieron", "sintió"], en: "Don Chuy, how did you feel after the surgery?", why: "Sentir changes e to i in the usted form of the preterite." },
  { id: "c-a2-138", lv: "A2", l: "preterite-stem-changing", s: "Anoche los niños se ＿ a las nueve.", a: "durmieron", opts: ["dormiste", "durmieron", "durmió", "duermen"], en: "Last night the children fell asleep at nine.", why: "Dormir changes o to u in the ellos form of the preterite." },
  { id: "c-a2-139", lv: "A2", l: "preterite-stem-changing", s: "Yo ＿ un vaso de agua, pero no llegó.", a: "pedí", opts: ["pedí", "pido", "pidió", "pediste"], en: "I asked for a glass of water, but it did not arrive.", why: "The yo form keeps the plain stem in the preterite." },
  { id: "c-a2-140", lv: "A2", l: "preterite-stem-changing", s: "Mi hermana ＿ quedarse en casa.", a: "prefirió", opts: ["prefirieron", "prefieren", "prefirió", "prefiero"], en: "My sister preferred to stay at home.", why: "Preferir changes e to i in the third person singular of the preterite." },

  /* past-progressive */
  { id: "c-a2-141", lv: "A2", l: "past-progressive", s: "Yo ＿ durmiendo cuando sonó el teléfono.", a: "estaba", opts: ["estaba", "estaban", "estoy", "estaré"], en: "I was sleeping when the phone rang.", why: "Yo takes estaba for the past progressive." },
  { id: "c-a2-142", lv: "A2", l: "past-progressive", s: "Mis hijos ＿ jugando cuando llegó la ambulancia.", a: "estaban", opts: ["estaba", "estábamos", "estaban", "estaría"], en: "My children were playing when the ambulance arrived.", why: "Mis hijos is plural, so estaban." },
  { id: "c-a2-143", lv: "A2", l: "past-progressive", s: "Mi esposo estaba ＿ cuando empezó el dolor de pecho.", a: "manejando", opts: ["manejar", "manejando", "manejado", "manejó"], en: "My husband was driving when the chest pain started.", why: "After estaba you need the gerund: manejando." },
  { id: "c-a2-144", lv: "A2", l: "past-progressive", s: "¿Qué estaba ＿ cuando se sintió mal, Don Chuy?", a: "haciendo", opts: ["hacer", "hecho", "hacía", "haciendo"], en: "What were you doing when you felt ill, Don Chuy?", why: "After estaba the verb is a gerund: haciendo." },
  { id: "c-a2-145", lv: "A2", l: "past-progressive", s: "Me estaba ＿ cuando sonó el teléfono.", a: "vistiendo", opts: ["vestía", "vestido", "vestir", "vistiendo"], en: "I was getting dressed when the phone rang.", why: "Vestirse changes e to i in the gerund: vistiendo." },

  /* past-time-markers */
  { id: "c-a2-146", lv: "A2", l: "past-time-markers", s: "Estaba tranquila en la sala y ＿ sentí un dolor en el pecho.", a: "de repente", opts: ["todavía no", "de repente", "hace", "mientras"], en: "I was calm in the living room and suddenly I felt a pain in my chest.", why: "De repente means suddenly." },
  { id: "c-a2-147", lv: "A2", l: "past-time-markers", s: "¿Ya tomó la pastilla? No, ＿ no la he tomado.", a: "todavía", opts: ["antes", "también", "todavía", "siempre"], en: "Have you already taken the pill? No, I have not taken it yet.", why: "Todavía no means not yet." },
  { id: "c-a2-148", lv: "A2", l: "past-time-markers", s: "Empecé a tomar la medicina ＿ una semana.", a: "hace", opts: ["hace", "desde", "de", "a"], en: "I started taking the medicine a week ago.", why: "Hace plus an amount of time means ago." },
  { id: "c-a2-149", lv: "A2", l: "past-time-markers", s: "＿, solo tenía insomnio; luego perdí el apetito.", a: "al principio", opts: ["al final", "al principio", "de repente", "anteayer"], en: "At first I only had insomnia; then I lost my appetite.", why: "Al principio means at first." },
  { id: "c-a2-150", lv: "A2", l: "past-time-markers", s: "La semana ＿ me sentí mejor.", a: "pasada", opts: ["próxima", "pasado", "pasa", "pasada"], en: "Last week I felt better.", why: "Semana is feminine, so pasada agrees." },
]);
