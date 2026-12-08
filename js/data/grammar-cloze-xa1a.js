/* Grammar fill-the-blank items, part xa1a (Hablemos 0.13.0), A1, ids c-a1-126 to c-a1-160 (5 per lesson of "Getting by" and "Describing people", reviews excluded). Used by #/cloze (js/cloze.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. US / Mexican baseline; clinician lines use usted.
   Shape: window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
     { id: 'c-a1-126', lv: 'A1', l: '<lesson id>', s: 'Yo ＿ médico.', a: 'soy', opts: ['soy', 'estoy', 'tengo', 'hay'], en: 'I am a doctor.', why: 'One sentence.' } ]);
   ＿ (U+FF3F) is its own word, exactly once in s; a is one of the 4 distinct opts; every other option is wrong for the point taught.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([

  /* greetings-courtesy */
  { id: "c-a1-126", lv: "A1", l: "greetings-courtesy", s: "＿ días, Doña Rosa.", a: "Buenos", opts: ["Buenas", "Buen", "Buenos", "Bueno"], en: "Good morning, Doña Rosa.", why: "Días is masculine, so the greeting is buenos días." },
  { id: "c-a1-127", lv: "A1", l: "greetings-courtesy", s: "Ya es de noche. Buenas ＿, Doña Carmen.", a: "noches", opts: ["noches", "noche", "días", "nochas"], en: "It is already dark. Good evening, Doña Carmen.", why: "After dark the greeting is buenas noches, feminine plural." },
  { id: "c-a1-128", lv: "A1", l: "greetings-courtesy", s: "＿ permiso, voy a entrar.", a: "Con", opts: ["Sin", "Con", "De", "Por"], en: "Excuse me, I am going to come in.", why: "Con permiso is the set phrase for passing or entering." },
  { id: "c-a1-129", lv: "A1", l: "greetings-courtesy", s: "Gracias por venir. — ＿ nada.", a: "De", opts: ["Por", "En", "Con", "De"], en: "Thank you for coming. You are welcome.", why: "De nada is the set phrase for you are welcome." },
  { id: "c-a1-130", lv: "A1", l: "greetings-courtesy", s: "¿Cómo ＿ usted hoy?", a: "está", opts: ["es", "está", "estás", "estoy"], en: "How are you today?", why: "Usted takes está, and estar asks how someone is now." },

  /* introductions-origin */
  { id: "c-a1-131", lv: "A1", l: "introductions-origin", s: "Me ＿ Brayan.", a: "llamo", opts: ["llamas", "llama", "llamo", "llamamos"], en: "My name is Brayan.", why: "With me the yo form is llamo." },
  { id: "c-a1-132", lv: "A1", l: "introductions-origin", s: "Mi esposa ＿ de Cuba.", a: "es", opts: ["está", "es", "soy", "son"], en: "My wife is from Cuba.", why: "Origin uses ser, and one other person takes es." },
  { id: "c-a1-133", lv: "A1", l: "introductions-origin", s: "Doña Carmen es mexicana y su esposo es ＿.", a: "mexicano", opts: ["mexicana", "mexicanos", "mexicano", "mexicanas"], en: "Doña Carmen is Mexican and her husband is Mexican.", why: "One man takes the masculine singular form: mexicano." },
  { id: "c-a1-134", lv: "A1", l: "introductions-origin", s: "¿De dónde ＿ usted?", a: "es", opts: ["es", "eres", "soy", "son"], en: "Where are you from?", why: "Usted takes the third-person verb: es." },
  { id: "c-a1-135", lv: "A1", l: "introductions-origin", s: "Los dos son ＿.", a: "estadounidenses", opts: ["estadounidense", "estadounidenses", "estadounidensas", "estadounidenso"], en: "Both of them are American.", why: "Words in -e add -s for the plural: estadounidenses." },

  /* spelling-names */
  { id: "c-a1-136", lv: "A1", l: "spelling-names", s: "Señora, ¿cómo ＿ escribe su apellido?", a: "se", opts: ["me", "se", "le", "te"], en: "Ma'am, how do you spell your surname?", why: "Se escribe is the impersonal form for how a word is written." },
  { id: "c-a1-137", lv: "A1", l: "spelling-names", s: "Nació ＿ quince de marzo.", a: "el", opts: ["el", "en", "a", "la"], en: "He was born on the fifteenth of March.", why: "A date takes the article el." },
  { id: "c-a1-138", lv: "A1", l: "spelling-names", s: "La ＿ no se pronuncia en español.", a: "hache", opts: ["jota", "hache", "ge", "ese"], en: "The h is not pronounced in Spanish.", why: "The letter h is called hache and is silent in Spanish." },
  { id: "c-a1-139", lv: "A1", l: "spelling-names", s: "Señora, ¿me lo ＿, por favor?", a: "deletrea", opts: ["deletreo", "deletreas", "deletrean", "deletrea"], en: "Ma'am, will you spell it for me, please?", why: "Usted takes the third-person form: deletrea." },
  { id: "c-a1-140", lv: "A1", l: "spelling-names", s: "Mis apellidos se ＿ con ge.", a: "escriben", opts: ["escribe", "escriben", "escribes", "escribo"], en: "My surnames are written with a g.", why: "Apellidos is plural, so the verb is plural." },

  /* asking-for-help */
  { id: "c-a1-141", lv: "A1", l: "asking-for-help", s: "Perdón, yo no ＿.", a: "entiendo", opts: ["entiende", "entiendo", "entender", "entienden"], en: "Sorry, I do not understand.", why: "Yo takes entiendo, with the stem change e to ie." },
  { id: "c-a1-142", lv: "A1", l: "asking-for-help", s: "¿Puede ＿, por favor?", a: "repetir", opts: ["repetir", "repite", "repito", "repitiendo"], en: "Can you repeat that, please?", why: "After puede the main verb stays in the infinitive." },
  { id: "c-a1-143", lv: "A1", l: "asking-for-help", s: "Más ＿, por favor.", a: "despacio", opts: ["despacio", "mucho", "muy", "tanto"], en: "Slower, please.", why: "Despacio means slowly and does not change." },
  { id: "c-a1-144", lv: "A1", l: "asking-for-help", s: "¿Qué ＿ esa palabra?", a: "significa", opts: ["significo", "significan", "significa", "significas"], en: "What does that word mean?", why: "Palabra is singular, so the verb is significa." },
  { id: "c-a1-145", lv: "A1", l: "asking-for-help", s: "Hablo un ＿ de español.", a: "poco", opts: ["poca", "poco", "pocos", "pocas"], en: "I speak a little Spanish.", why: "Un poco de is a fixed phrase and poco does not change." },

  /* physical-description */
  { id: "c-a1-146", lv: "A1", l: "physical-description", s: "Mi hijo ＿ alto y tiene el pelo negro.", a: "es", opts: ["tiene", "está", "es", "lleva"], en: "My son is tall and has black hair.", why: "Height takes ser." },
  { id: "c-a1-147", lv: "A1", l: "physical-description", s: "Ella ＿ los ojos verdes.", a: "tiene", opts: ["tiene", "es", "está", "lleva"], en: "She has green eyes.", why: "Eyes and hair take tener." },
  { id: "c-a1-148", lv: "A1", l: "physical-description", s: "Él ＿ lentes y una gorra.", a: "lleva", opts: ["es", "está", "lleva", "hay"], en: "He wears glasses and a cap.", why: "Llevar is used for what a person wears." },
  { id: "c-a1-149", lv: "A1", l: "physical-description", s: "Tiene los ojos ＿.", a: "azules", opts: ["azul", "azules", "azula", "azulas"], en: "She has blue eyes.", why: "Ojos is plural, so the color takes -es: azules." },
  { id: "c-a1-150", lv: "A1", l: "physical-description", s: "Es de estatura ＿.", a: "mediana", opts: ["mediano", "medianos", "mediana", "medianas"], en: "He is of medium height.", why: "Estatura is feminine singular: mediana." },

  /* personality-character */
  { id: "c-a1-151", lv: "A1", l: "personality-character", s: "Mi papá ＿ una persona muy tranquila.", a: "es", opts: ["tiene", "está", "hay", "es"], en: "My father is a very calm person.", why: "Character takes ser." },
  { id: "c-a1-152", lv: "A1", l: "personality-character", s: "Mi mamá es muy ＿.", a: "enojona", opts: ["enojón", "enojona", "enojonas", "enojones"], en: "My mother is very short-tempered.", why: "A woman takes the feminine form: enojona." },
  { id: "c-a1-153", lv: "A1", l: "personality-character", s: "Mis hijos son muy ＿.", a: "cariñosos", opts: ["cariñoso", "cariñosa", "cariñosos", "cariñosas"], en: "My children are very affectionate.", why: "Hijos is masculine plural, so cariñosos." },
  { id: "c-a1-154", lv: "A1", l: "personality-character", s: "Es ＿ amable.", a: "muy", opts: ["mucho", "muy", "poca", "tanto"], en: "He is very kind.", why: "Muy goes before an adjective." },
  { id: "c-a1-155", lv: "A1", l: "personality-character", s: "Soy un ＿ tímido.", a: "poco", opts: ["poco", "poca", "pocos", "mucho"], en: "I am a little shy.", why: "Un poco softens an adjective and does not change." },

  /* estar-feelings */
  { id: "c-a1-156", lv: "A1", l: "estar-feelings", s: "Hoy ＿ muy cansado.", a: "estoy", opts: ["soy", "tengo", "estoy", "hay"], en: "Today I am very tired.", why: "A passing state takes estar: estoy." },
  { id: "c-a1-157", lv: "A1", l: "estar-feelings", s: "Mi esposa está muy ＿.", a: "preocupada", opts: ["preocupado", "preocupada", "preocupados", "preocupadas"], en: "My wife is very worried.", why: "One woman takes the feminine form: preocupada." },
  { id: "c-a1-158", lv: "A1", l: "estar-feelings", s: "¿Cómo se ＿ hoy?", a: "siente", opts: ["siente", "sientes", "siento", "sienten"], en: "How do you feel today?", why: "With se the verb is the usted form: siente." },
  { id: "c-a1-159", lv: "A1", l: "estar-feelings", s: "Mis hijos están ＿.", a: "contentos", opts: ["contento", "contenta", "contentas", "contentos"], en: "My children are happy.", why: "Hijos is masculine plural: contentos." },
  { id: "c-a1-160", lv: "A1", l: "estar-feelings", s: "Ella ＿ nerviosa por la cita.", a: "está", opts: ["está", "es", "tiene", "hay"], en: "She is nervous about the appointment.", why: "Nervous about a visit is a state, so estar." }
]);
