/* Grammar fill-the-blank items (Hablemos 0.13.0), B2, ids c-b2-061 to c-b2-085 (5 per non-review lesson of lessons-13.js). Used by #/cloze (js/cloze.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use. US / Mexican baseline; clinician lines use usted.
   Shape: window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
     { id: 'c-b2-061', lv: 'B2', l: '<lesson id>', s: 'Sentence with one ＿ blank.', a: 'answer', opts: ['4 distinct options'], en: 'English.', why: 'One sentence.' } ]);
   ＿ (U+FF3F) is its own word, exactly once in s; a is one of the 4 opts. Every other option is wrong for the point taught.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_CLOZE = (window.GRAMMAR_CLOZE || []).concat([
  /* sequence-of-tenses */
  { id: "c-b2-061", lv: "B2", l: "sequence-of-tenses", s: "Mi hermana quería que yo ＿ con ella a la cita.", a: "fuera", opts: ["voy", "vaya", "fuera", "iré"], en: "My sister wanted me to go with her to the appointment.", why: "A past main verb (quería) takes the imperfect subjunctive." },
  { id: "c-b2-062", lv: "B2", l: "sequence-of-tenses", s: "Le diré a su esposa que ＿ por usted a las cinco.", a: "venga", opts: ["venga", "viniera", "viene", "vendrá"], en: "I will tell your wife to come for you at five.", why: "A future main verb (diré) takes the present subjunctive." },
  { id: "c-b2-063", lv: "B2", l: "sequence-of-tenses", s: "La doctora me pidió que ＿ más agua.", a: "tomara", opts: ["tomara", "tomo", "tome", "tomé"], en: "The doctor asked me to drink more water.", why: "After a preterite verb of request the imperfect subjunctive follows." },
  { id: "c-b2-064", lv: "B2", l: "sequence-of-tenses", s: "Han pedido que nadie ＿ al cuarto sin avisar.", a: "entre", opts: ["entra", "entre", "entrara", "entrará"], en: "They have asked that no one go into the room without warning.", why: "The present perfect looks to the present, so the present subjunctive follows." },
  { id: "c-b2-065", lv: "B2", l: "sequence-of-tenses", s: "Sería bueno que su hijo ＿ a la próxima cita.", a: "viniera", opts: ["venga", "vendría", "viene", "viniera"], en: "It would be good for your son to come to the next appointment.", why: "The conditional sería takes the imperfect subjunctive." },

  /* perfect-subjunctive */
  { id: "c-b2-066", lv: "B2", l: "perfect-subjunctive", s: "Espero que usted ＿ descansado un poco anoche.", a: "haya", opts: ["ha", "haya", "hubo", "había"], en: "I hope you rested a little last night.", why: "Espero que takes the subjunctive, and the perfect shows the rest is already done." },
  { id: "c-b2-067", lv: "B2", l: "perfect-subjunctive", s: "No creo que mi hijo ＿ tomado la pastilla de la noche.", a: "haya", opts: ["ha", "había", "hay", "haya"], en: "I do not think my son took the evening pill.", why: "No creo que takes the subjunctive, so the helper is haya." },
  { id: "c-b2-068", lv: "B2", l: "perfect-subjunctive", s: "Avíseme cuando ＿ terminado de llenar el formulario.", a: "haya", opts: ["haga", "ha", "haya", "hay"], en: "Let me know when you have finished filling out the form.", why: "Cuando with a later finished action takes haya plus the participle." },
  { id: "c-b2-069", lv: "B2", l: "perfect-subjunctive", s: "Me alegra que ellos ＿ llegado temprano.", a: "hayan", opts: ["hayan", "han", "haya", "habían"], en: "I am glad they arrived early.", why: "Ellos takes hayan after an expression of feeling." },
  { id: "c-b2-070", lv: "B2", l: "perfect-subjunctive", s: "Dudo que ella haya ＿ la carta a la escuela.", a: "escrito", opts: ["escrito", "escribido", "escribiendo", "escribir"], en: "I doubt that she wrote the letter to the school.", why: "The participle of escribir is irregular: escrito." },

  /* conditional-conjunctions */
  { id: "c-b2-071", lv: "B2", l: "conditional-conjunctions", s: "Puede salir al patio con tal de que un enfermero lo ＿.", a: "acompañe", opts: ["acompañe", "acompaña", "acompañará", "acompañó"], en: "You can go out to the yard as long as a nurse goes with you.", why: "Con tal de que always takes the subjunctive." },
  { id: "c-b2-072", lv: "B2", l: "conditional-conjunctions", s: "Lleve su tarjeta en caso de que ＿ una cita nueva.", a: "necesite", opts: ["necesita", "necesitará", "necesite", "necesitó"], en: "Bring your card in case you need a new appointment.", why: "En caso de que always takes the subjunctive." },
  { id: "c-b2-073", lv: "B2", l: "conditional-conjunctions", s: "No cambiaremos la medicina salvo que ＿ efectos secundarios.", a: "aparezcan", opts: ["aparecen", "aparezcan", "aparecerán", "aparecieron"], en: "We will not change the medicine unless side effects appear.", why: "Salvo que always takes the subjunctive." },
  { id: "c-b2-074", lv: "B2", l: "conditional-conjunctions", s: "Voy a la cita, a menos que ＿ mucho.", a: "llueva", opts: ["llueve", "lloverá", "lluvia", "llueva"], en: "I am going to the appointment, unless it rains a lot.", why: "A menos que always takes the subjunctive." },
  { id: "c-b2-075", lv: "B2", l: "conditional-conjunctions", s: "Mi hijo salió de casa sin que yo lo ＿.", a: "supiera", opts: ["sepa", "supe", "sé", "supiera"], en: "My son left the house without my knowing it.", why: "Sin que takes the subjunctive, and after a past verb it is the imperfect." },

  /* progressive-periphrases */
  { id: "c-b2-076", lv: "B2", l: "progressive-periphrases", s: "Mi papá lleva dos meses ＿ el medicamento nuevo.", a: "tomando", opts: ["tomar", "tomando", "tomado", "toma"], en: "My father has been taking the new medicine for two months.", why: "Llevar plus a time expression takes a gerund." },
  { id: "c-b2-077", lv: "B2", l: "progressive-periphrases", s: "Mi hermana anda muy ＿ desde que perdió el trabajo.", a: "preocupada", opts: ["preocupando", "preocupar", "preocupada", "preocupa"], en: "My sister has been very worried since she lost her job.", why: "Andar plus a mood adjective: the adjective agrees with the person." },
  { id: "c-b2-078", lv: "B2", l: "progressive-periphrases", s: "Poco a poco me voy ＿ mejor.", a: "sintiendo", opts: ["sintiendo", "sentido", "sentir", "sintió"], en: "Little by little I am feeling better.", why: "Ir plus a gerund shows gradual change." },
  { id: "c-b2-079", lv: "B2", l: "progressive-periphrases", s: "Esto ＿ pasando desde que cambió de trabajo.", a: "viene", opts: ["tiene", "hace", "viene", "da"], en: "This has been happening since he changed jobs.", why: "Venir plus a gerund links a past start to the present." },
  { id: "c-b2-080", lv: "B2", l: "progressive-periphrases", s: "Mi hijo ＿ diciendo que no quiere ir a la escuela.", a: "anda", opts: ["tiene", "anda", "hace", "es"], en: "My son keeps saying he does not want to go to school.", why: "Andar plus a gerund describes something repeated or going around." },

  /* expressing-certainty */
  { id: "c-b2-081", lv: "B2", l: "expressing-certainty", s: "Es evidente que el tratamiento le ＿ ayudando.", a: "está", opts: ["esté", "estuviera", "estará", "está"], en: "It is clear that the treatment is helping you.", why: "Es evidente que states a certainty, so it takes the indicative." },
  { id: "c-b2-082", lv: "B2", l: "expressing-certainty", s: "Dudo que la medicina ＿ efecto en un solo día.", a: "haga", opts: ["hace", "hizo", "haga", "hará"], en: "I doubt the medicine will work in a single day.", why: "Dudo que takes the subjunctive." },
  { id: "c-b2-083", lv: "B2", l: "expressing-certainty", s: "No cabe duda de que su familia lo ＿ mucho.", a: "quiere", opts: ["quiera", "quisiera", "querrá", "quiere"], en: "There is no doubt that your family loves you very much.", why: "No cabe duda de que says there is no doubt, so it takes the indicative." },
  { id: "c-b2-084", lv: "B2", l: "expressing-certainty", s: "Puede que ＿ más tiempo para sentirse mejor.", a: "necesite", opts: ["necesita", "necesitará", "necesitó", "necesite"], en: "You may need more time to feel better.", why: "Puede que always takes the subjunctive." },
  { id: "c-b2-085", lv: "B2", l: "expressing-certainty", s: "No es evidente que el problema ＿ solo el estrés.", a: "sea", opts: ["es", "sea", "será", "fue"], en: "It is not clear that the problem is only stress.", why: "A negated certainty takes the subjunctive." }
]);
