/* Grammar fill-the-blank items (Hablemos 0.13.0), B1, ids c-b1-081 to c-b1-110 (5 per lesson of the units "More subjunctive" and "Linking ideas"; none on the reviews). Used by #/cloze (js/cloze.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. US / Mexican baseline; clinician lines use usted.
   Shape: window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
     { id: 'c-b1-081', lv: 'B1', l: '<lesson id>', s: 'Necesito un doctor que ＿ mi caso.', a: 'entienda', opts: [...4], en: 'I need a doctor who understands my case.', why: 'One sentence.' } ]);
   ＿ (U+FF3F) is its own word, exactly once in s. a is one of the 4 distinct opts. Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
  /* subjunctive-relative */
  { id: "c-b1-081", lv: "B1", l: "subjunctive-relative", s: "Necesito un doctor que ＿ mi caso.", a: "entienda", opts: ["entiende", "entienda", "entender", "entendió"], en: "I need a doctor who understands my case.", why: "A doctor who may not exist yet takes the subjunctive: entienda." },
  { id: "c-b1-082", lv: "B1", l: "subjunctive-relative", s: "No hay nadie que me ＿ en casa.", a: "ayude", opts: ["ayuda", "ayudó", "ayude", "ayudar"], en: "There is nobody at home who helps me.", why: "After no hay nadie que, the subjunctive is needed: ayude." },
  { id: "c-b1-083", lv: "B1", l: "subjunctive-relative", s: "Tengo una amiga que ＿ en esta clínica.", a: "trabaja", opts: ["trabaje", "trabajar", "trabaja", "trabajando"], en: "I have a friend who works in this clinic.", why: "The friend is real and known, so the indicative: trabaja." },
  { id: "c-b1-084", lv: "B1", l: "subjunctive-relative", s: "¿Hay algo que lo ＿ cuando tiene miedo?", a: "calme", opts: ["calma", "calmó", "calmar", "calme"], en: "Is there anything that calms you when you are afraid?", why: "A question about whether something exists takes the subjunctive: calme." },
  { id: "c-b1-085", lv: "B1", l: "subjunctive-relative", s: "Voy a tomar el medicamento que me ＿ la doctora.", a: "recetó", opts: ["recetó", "recete", "recetar", "recetara"], en: "I am going to take the medicine that the doctor prescribed me.", why: "The medicine is already prescribed and known, so the indicative: recetó." },

  /* subjunctive-impersonal */
  { id: "c-b1-086", lv: "B1", l: "subjunctive-impersonal", s: "Es importante que usted no ＿ a sus citas.", a: "falte", opts: ["falta", "faltar", "falte", "faltó"], en: "It is important that you do not miss your appointments.", why: "Es importante que takes the subjunctive: falte." },
  { id: "c-b1-087", lv: "B1", l: "subjunctive-impersonal", s: "Es necesario ＿ en ayunas para el análisis.", a: "venir", opts: ["venga", "venir", "viene", "vino"], en: "It is necessary to come fasting for the test.", why: "No person is named, so the infinitive follows es necesario." },
  { id: "c-b1-088", lv: "B1", l: "subjunctive-impersonal", s: "Hace falta que alguien lo ＿ a su casa.", a: "lleve", opts: ["lleva", "llevar", "llevó", "lleve"], en: "Someone needs to take you home.", why: "Hace falta que takes the subjunctive: lleve." },
  { id: "c-b1-089", lv: "B1", l: "subjunctive-impersonal", s: "Es mejor que ustedes ＿ con calma.", a: "hablen", opts: ["hablan", "hablaron", "hablen", "hablar"], en: "It is better that you talk calmly.", why: "Es mejor que + ustedes takes the subjunctive: hablen." },
  { id: "c-b1-090", lv: "B1", l: "subjunctive-impersonal", s: "Vale la pena que usted ＿ a un grupo de apoyo.", a: "vaya", opts: ["va", "ir", "vaya", "fue"], en: "It is worth your going to a support group.", why: "Vale la pena que takes the subjunctive, and ir becomes vaya." },

  /* subjunctive-ojala-quizas */
  { id: "c-b1-091", lv: "B1", l: "subjunctive-ojala-quizas", s: "Ojalá que usted se ＿ mejor mañana.", a: "sienta", opts: ["sienta", "siente", "sentir", "sintió"], en: "I hope you feel better tomorrow.", why: "Ojalá always takes the subjunctive: sienta." },
  { id: "c-b1-092", lv: "B1", l: "subjunctive-ojala-quizas", s: "A lo mejor mi hermana ＿ más tarde.", a: "llega", opts: ["llegue", "llegar", "llegara", "llega"], en: "Maybe my sister will arrive later.", why: "A lo mejor takes the indicative: llega." },
  { id: "c-b1-093", lv: "B1", l: "subjunctive-ojala-quizas", s: "Tal vez ＿ mejor esperar unos días.", a: "sea", opts: ["seas", "sea", "sean", "ser"], en: "Maybe it is better to wait a few days.", why: "Tal vez with the subjunctive uses sea, the third person singular of ser." },
  { id: "c-b1-094", lv: "B1", l: "subjunctive-ojala-quizas", s: "Ojalá que no ＿ mucho tráfico hoy.", a: "haya", opts: ["hay", "había", "hubo", "haya"], en: "I hope there is not much traffic today.", why: "Ojalá takes the subjunctive, and the subjunctive of hay is haya." },
  { id: "c-b1-095", lv: "B1", l: "subjunctive-ojala-quizas", s: "A lo mejor Brayan se ＿ en casa hoy.", a: "queda", opts: ["quede", "queda", "quedara", "quedar"], en: "Maybe Brayan is staying home today.", why: "A lo mejor takes the indicative: queda." },

  /* cause-consequence */
  { id: "c-b1-096", lv: "B1", l: "cause-consequence", s: "＿ no tengo carro, vengo en camión.", a: "como", opts: ["pero", "aunque", "como", "sino"], en: "Since I do not have a car, I come by bus.", why: "Como at the start of a sentence gives the reason." },
  { id: "c-b1-097", lv: "B1", l: "cause-consequence", s: "Su presión está alta, ＿ vamos a revisarla otra vez.", a: "por lo tanto", opts: ["por lo tanto", "puesto que", "debido a", "como"], en: "Your blood pressure is high, so we are going to check it again.", why: "Por lo tanto introduces the result of the high pressure." },
  { id: "c-b1-098", lv: "B1", l: "cause-consequence", s: "＿ la lluvia, la cita se cambió al jueves.", a: "debido a", opts: ["debido a", "debido que", "ya que", "por eso"], en: "Because of the rain, the appointment was moved to Thursday.", why: "Debido a is followed by a noun." },
  { id: "c-b1-099", lv: "B1", l: "cause-consequence", s: "＿ usted está aquí, vamos a revisar sus análisis.", a: "ya que", opts: ["así que", "ya que", "por eso", "debido a"], en: "Since you are here, let us review your tests.", why: "Ya que gives a reason both people already know." },
  { id: "c-b1-100", lv: "B1", l: "cause-consequence", s: "Tomó la medicina, ＿ ya se siente mejor.", a: "así que", opts: ["debido a", "aunque", "sino", "así que"], en: "He took the medicine, so he already feels better.", why: "Así que introduces the result." },

  /* contrast-connectors */
  { id: "c-b1-101", lv: "B1", l: "contrast-connectors", s: "No es un resfriado, ＿ una alergia.", a: "sino", opts: ["pero", "sino", "sin embargo", "aunque"], en: "It is not a cold but an allergy.", why: "After a negative, a correction takes sino." },
  { id: "c-b1-102", lv: "B1", l: "contrast-connectors", s: "No quiero que se vaya, ＿ que se quede.", a: "sino", opts: ["sino", "pero", "aunque", "en cambio"], en: "I do not want you to leave, but rather to stay.", why: "Sino que is used before a conjugated verb after a negative." },
  { id: "c-b1-103", lv: "B1", l: "contrast-connectors", s: "Dormí ocho horas; ＿, me desperté cansado.", a: "sin embargo", opts: ["sino", "aunque", "sin embargo", "porque"], en: "I slept eight hours; however, I woke up tired.", why: "Sin embargo means however and starts a contrasting clause." },
  { id: "c-b1-104", lv: "B1", l: "contrast-connectors", s: "Mi hermano habla mucho; ＿, yo hablo poco.", a: "en cambio", opts: ["en cambio", "sino", "porque", "así que"], en: "My brother talks a lot; I, on the other hand, talk little.", why: "En cambio sets two people or things in contrast." },
  { id: "c-b1-105", lv: "B1", l: "contrast-connectors", s: "Tiene náuseas; ＿ quiere seguir con el tratamiento.", a: "aun así", opts: ["sino", "aun así", "pues", "ya que"], en: "She has nausea; even so, she wants to continue the treatment.", why: "Aun así means even so." },

  /* sequencing-narrative */
  { id: "c-b1-106", lv: "B1", l: "sequencing-narrative", s: "Después de ＿, me acosté.", a: "cenar", opts: ["cené", "cenar", "cenando", "cenó"], en: "After eating dinner, I went to bed.", why: "After después de, the verb is an infinitive." },
  { id: "c-b1-107", lv: "B1", l: "sequencing-narrative", s: "＿ llegar a urgencias, me tomaron la presión.", a: "al", opts: ["al", "en", "por", "con"], en: "On arriving at the emergency room, they took my blood pressure.", why: "Al + infinitive means on doing something." },
  { id: "c-b1-108", lv: "B1", l: "sequencing-narrative", s: "＿ esperaba, empecé a sentirme mareado.", a: "mientras", opts: ["antes", "mientras", "después", "por último"], en: "While I was waiting, I started to feel dizzy.", why: "Mientras means while, with a conjugated verb." },
  { id: "c-b1-109", lv: "B1", l: "sequencing-narrative", s: "Antes de ＿ al hospital, hablé con mi hermana.", a: "venir", opts: ["vine", "vengo", "viniendo", "venir"], en: "Before coming to the hospital, I talked with my sister.", why: "After antes de, the verb is an infinitive." },
  { id: "c-b1-110", lv: "B1", l: "sequencing-narrative", s: "Primero le tomamos la presión; ＿ la doctora lo examina.", a: "luego", opts: ["luego", "sino", "aunque", "porque"], en: "First we take your blood pressure; then the doctor examines you.", why: "Luego means then and marks the next step." }
]);
