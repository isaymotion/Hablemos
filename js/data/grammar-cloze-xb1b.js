/* Grammar fill-the-blank items (Hablemos 0.13.0), B1, ids c-b1-111 to c-b1-140 (5 per lesson for the six non-review lessons of lessons-12.js). Used by #/cloze (js/cloze.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. US / Mexican baseline; clinician lines use usted.
   Shape: window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
     { id: 'c-b1-111', lv: 'B1', l: '<lesson id>', s: 'Yo ＿ médico.', a: 'soy', opts: ['soy', 'estoy', 'tengo', 'hay'], en: 'I am a doctor.', why: 'One sentence.' } ]);
   ＿ (U+FF3F) is its own word, exactly once in s. a is one of the 4 distinct opts. Every other option is wrong for the point taught.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
  /* opinions-agreement */
  { id: "c-b1-111", lv: "B1", l: "opinions-agreement", s: "No creo que su hijo ＿ problemas en la escuela.", a: "tenga", opts: ["tiene", "tenga", "tendrá", "tuvo"], en: "I do not think your son has problems at school.", why: "Negated creer expresses doubt and takes the subjunctive: tenga." },
  { id: "c-b1-112", lv: "B1", l: "opinions-agreement", s: "Creo que ＿ mejor esperar un día más.", a: "es", opts: ["sea", "fuera", "ser", "es"], en: "I think it is better to wait one more day.", why: "Affirmative creer que takes the indicative: es." },
  { id: "c-b1-113", lv: "B1", l: "opinions-agreement", s: "Estoy de acuerdo ＿ usted.", a: "con", opts: ["a", "de", "con", "en"], en: "I agree with you.", why: "The phrase is estar de acuerdo con." },
  { id: "c-b1-114", lv: "B1", l: "opinions-agreement", s: "Depende ＿ cuánto tiempo lleva así.", a: "de", opts: ["de", "en", "con", "por"], en: "It depends on how long you have been like this.", why: "The verb depender takes de." },
  { id: "c-b1-115", lv: "B1", l: "opinions-agreement", s: "Me ＿ que el tratamiento le está ayudando.", a: "parece", opts: ["gusta", "importa", "parece", "duele"], en: "It seems to me that the treatment is helping you.", why: "Me parece que is the set phrase for giving an opinion, followed by the indicative." },

  /* advice-recommendations */
  { id: "c-b1-116", lv: "B1", l: "advice-recommendations", s: "Le recomiendo que ＿ más líquidos.", a: "tome", opts: ["tomar", "toma", "tomará", "tome"], en: "I recommend that you drink more fluids.", why: "Recomendar que takes the subjunctive: tome." },
  { id: "c-b1-117", lv: "B1", l: "advice-recommendations", s: "Le aconsejo que no ＿ de la clínica sin avisar.", a: "se vaya", opts: ["se va", "irse", "se vaya", "se fue"], en: "I advise you not to leave the clinic without telling us.", why: "Aconsejar que takes the subjunctive: se vaya." },
  { id: "c-b1-118", lv: "B1", l: "advice-recommendations", s: "Yo que usted ＿ otra opinión.", a: "pediría", opts: ["pediría", "pido", "pida", "pidió"], en: "If I were you, I would ask for another opinion.", why: "Yo que usted is followed by the conditional: pediría." },
  { id: "c-b1-119", lv: "B1", l: "advice-recommendations", s: "Sería ＿ idea hacer un poco de ejercicio.", a: "buena", opts: ["bueno", "buena", "buenos", "bien"], en: "It would be a good idea to exercise a little.", why: "Idea is feminine, so the adjective is buena." },
  { id: "c-b1-120", lv: "B1", l: "advice-recommendations", s: "Te sugiero que ＿ a tu mamá.", a: "llames", opts: ["llamas", "llamar", "llama", "llames"], en: "I suggest that you call your mom.", why: "Sugerir que takes the subjunctive, and the tú form is llames." },

  /* polite-requests */
  { id: "c-b1-121", lv: "B1", l: "polite-requests", s: "¿＿ decirme su dirección?", a: "Podría", opts: ["Podría", "Pude", "Pudo", "Poder"], en: "Could you tell me your address?", why: "A polite request uses the conditional: podría." },
  { id: "c-b1-122", lv: "B1", l: "polite-requests", s: "¿Me haría el favor ＿ firmar aquí?", a: "de", opts: ["a", "de", "para", "en"], en: "Would you do me the favor of signing here?", why: "The phrase is hacer el favor de plus an infinitive." },
  { id: "c-b1-123", lv: "B1", l: "polite-requests", s: "¿Le importaría ＿ un momento?", a: "esperar", opts: ["espere", "espera", "esperar", "esperó"], en: "Would you mind waiting a moment?", why: "Importaría is followed by an infinitive: esperar." },
  { id: "c-b1-124", lv: "B1", l: "polite-requests", s: "＿ hacer una pregunta sobre mis medicinas.", a: "Quisiera", opts: ["Quiso", "Quisiera", "Quiera", "Querer"], en: "I would like to ask a question about my medicines.", why: "Quisiera is the polite form for saying what you would like." },
  { id: "c-b1-125", lv: "B1", l: "polite-requests", s: "¿Sería tan amable ＿ avisarme cuando llegue el doctor?", a: "de", opts: ["a", "que", "para", "de"], en: "Would you be so kind as to tell me when the doctor arrives?", why: "Amable takes de before an infinitive." },

  /* asking-history */
  { id: "c-b1-126", lv: "B1", l: "asking-history", s: "¿Alguna vez ha ＿ en el hospital por esto?", a: "estado", opts: ["estado", "estando", "estuvo", "estar"], en: "Have you ever been in the hospital for this?", why: "After ha the participle estado is needed." },
  { id: "c-b1-127", lv: "B1", l: "asking-history", s: "¿Desde cuándo ＿ estos síntomas?", a: "tiene", opts: ["tuvo", "tiene", "tendrá", "tenía"], en: "How long have you had these symptoms?", why: "Desde cuándo with something that continues takes the present: tiene." },
  { id: "c-b1-128", lv: "B1", l: "asking-history", s: "¿Cuándo fue la última vez que ＿ bien?", a: "durmió", opts: ["ha dormido", "duerme", "durmió", "dormir"], en: "When was the last time you slept well?", why: "La última vez que points to one past moment, so the preterite durmió is used." },
  { id: "c-b1-129", lv: "B1", l: "asking-history", s: "¿Cuántas veces ha ＿ a urgencias este año?", a: "ido", opts: ["ir", "iba", "fue", "ido"], en: "How many times have you gone to the ER this year?", why: "The participle of ir is ido." },
  { id: "c-b1-130", lv: "B1", l: "asking-history", s: "Mi mamá nunca ha ＿ pastillas para dormir.", a: "tomado", opts: ["tomado", "tomó", "tomando", "tomar"], en: "My mom has never taken sleeping pills.", why: "After ha the participle tomado is needed." },

  /* explaining-procedures */
  { id: "c-b1-131", lv: "B1", l: "explaining-procedures", s: "Le vamos ＿ sacar sangre.", a: "a", opts: ["en", "de", "a", "para"], en: "We are going to draw your blood.", why: "The near future is ir a plus an infinitive." },
  { id: "c-b1-132", lv: "B1", l: "explaining-procedures", s: "Va a ＿ un piquete en el brazo.", a: "sentir", opts: ["sentir", "siente", "sentirá", "sintió"], en: "You will feel a small prick in your arm.", why: "After ir a the verb stays in the infinitive." },
  { id: "c-b1-133", lv: "B1", l: "explaining-procedures", s: "Esto sirve ＿ ver cómo está su corazón.", a: "para", opts: ["por", "para", "de", "a"], en: "This is for seeing how your heart is.", why: "Purpose before an infinitive is expressed with para." },
  { id: "c-b1-134", lv: "B1", l: "explaining-procedures", s: "El estudio ＿ unos veinte minutos.", a: "tarda", opts: ["tardan", "tardas", "tarde", "tarda"], en: "The test takes about twenty minutes.", why: "El estudio is singular, so the verb is tarda." },
  { id: "c-b1-135", lv: "B1", l: "explaining-procedures", s: "¿Tiene alguna ＿ antes de empezar?", a: "pregunta", opts: ["preguntar", "preguntó", "pregunta", "preguntas"], en: "Do you have any questions before we start?", why: "After alguna a singular noun is needed: pregunta." },

  /* talking-with-families */
  { id: "c-b1-136", lv: "B1", l: "talking-with-families", s: "¿Quiere que su familia ＿ presente?", a: "esté", opts: ["está", "esté", "estar", "estará"], en: "Do you want your family to be present?", why: "Querer que takes the subjunctive: esté." },
  { id: "c-b1-137", lv: "B1", l: "talking-with-families", s: "¿Ustedes ＿ juntos?", a: "viven", opts: ["vive", "vivo", "viven", "vivimos"], en: "Do you live together?", why: "Ustedes takes the plural verb viven." },
  { id: "c-b1-138", lv: "B1", l: "talking-with-families", s: "Gracias por ＿ hoy, su apoyo es muy importante.", a: "venir", opts: ["venir", "vino", "viene", "vengan"], en: "Thank you for coming today, your support is very important.", why: "After a preposition the verb is an infinitive: por venir." },
  { id: "c-b1-139", lv: "B1", l: "talking-with-families", s: "¿Quién ＿ ayuda en casa, señora?", a: "le", opts: ["te", "me", "le", "nos"], en: "Who helps you at home, ma'am?", why: "Le is the object pronoun for usted." },
  { id: "c-b1-140", lv: "B1", l: "talking-with-families", s: "Prefiero que no le ＿ nada a mi hermano.", a: "digan", opts: ["dicen", "digan", "dirán", "decir"], en: "I prefer that you do not tell my brother anything.", why: "Preferir que takes the subjunctive: digan." }
]);
