/* Grammar transformation items (Hablemos 0.13.0), B1, ids t-b1-053 to t-b1-064 (2 per lesson for the six non-review lessons of lessons-12.js).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-b1-053', lv:'B1', type:'subj-wish', instr:'...', from:'...', to:'...', alt:[], wrong:['...','...','...'], en:'...', l:'<lesson id>' } ]);
   instr is in English; from is one sentence (or two for joining); to is the model answer; alt are other fully correct answers; wrong are 3 well-formed
   Spanish sentences that do NOT follow the instruction; en is the English of to; l is the lesson id it practises.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  /* ---------- B1: opinions, advice, requests, history, procedures, families ---------- */
  { id: 't-b1-053', lv: 'B1', type: 'subj-wish', instr: 'Make it a statement of belief: start with Creo que.', from: 'No creo que sea grave.', to: 'Creo que es grave.',
    alt: [], wrong: ['No creo que sea grave ahora.', 'Creo que sea grave.', 'Creo que fue grave.'], en: 'I think it is serious.', l: 'opinions-agreement' },
  { id: 't-b1-054', lv: 'B1', type: 'subj-wish', instr: 'Say you doubt it: start with No creo que.', from: 'Creo que usted tiene razón.', to: 'No creo que usted tenga razón.',
    alt: ['No creo que tenga razón.'], wrong: ['No creo que usted tiene razón.', 'Creo que usted tenga razón.', 'No creo que usted tuvo razón.'], en: 'I do not think you are right.', l: 'opinions-agreement' },
  { id: 't-b1-055', lv: 'B1', type: 'subj-wish', instr: 'Turn the command into advice: start with Le recomiendo que.', from: 'Tome la pastilla de noche.', to: 'Le recomiendo que tome la pastilla de noche.',
    alt: [], wrong: ['Le recomiendo que toma la pastilla de noche.', 'Le recomiendo tomar la pastilla de noche.', 'Le recomendé que tome la pastilla de noche.'], en: 'I recommend that you take the pill at night.', l: 'advice-recommendations' },
  { id: 't-b1-056', lv: 'B1', type: 'conditional-polite', instr: 'Turn the command into advice: start with Yo que usted.', from: 'Hable con su familia.', to: 'Yo que usted hablaría con su familia.',
    alt: [], wrong: ['Yo que usted hablo con su familia.', 'Yo que usted hable con su familia.', 'Yo que usted hablé con su familia.'], en: 'If I were you, I would talk to your family.', l: 'advice-recommendations' },
  { id: 't-b1-057', lv: 'B1', type: 'conditional-polite', instr: 'Make the request more polite: use podría.', from: '¿Puede esperar un momento?', to: '¿Podría esperar un momento?',
    alt: [], wrong: ['¿Pudo esperar un momento?', '¿Podrá esperar un momento?', '¿Puede usted esperar un momento?'], en: 'Could you wait a moment?', l: 'polite-requests' },
  { id: 't-b1-058', lv: 'B1', type: 'conditional-polite', instr: 'Make it more polite: use quisiera.', from: 'Quiero una cita.', to: 'Quisiera una cita.',
    alt: [], wrong: ['Quise una cita.', 'Querré una cita.', 'Tengo una cita.'], en: 'I would like an appointment.', l: 'polite-requests' },
  { id: 't-b1-059', lv: 'B1', type: 'reported', instr: 'Report the question: start with Le pregunto si (keep the tenses).', from: '¿Ha tenido ataques de pánico?', to: 'Le pregunto si ha tenido ataques de pánico.',
    alt: [], wrong: ['Le pregunto si tiene ataques de pánico.', 'Le pregunto que ha tenido ataques de pánico.', 'Le pregunté si ha tenido ataques de pánico.'], en: 'I ask you whether you have had panic attacks.', l: 'asking-history' },
  { id: 't-b1-060', lv: 'B1', type: 'reported', instr: 'Report the question: start with Le pregunto desde cuándo.', from: '¿Desde cuándo tiene dolor?', to: 'Le pregunto desde cuándo tiene dolor.',
    alt: [], wrong: ['Le pregunto desde cuándo tuvo dolor.', 'Le pregunté desde cuándo tiene dolor.', 'Le pregunto si tiene dolor.'], en: 'I ask you since when you have had pain.', l: 'asking-history' },
  { id: 't-b1-061', lv: 'B1', type: 'subj-time', instr: 'Join the sentences with antes de que.', from: ['Le explico el estudio.', 'Usted firma el permiso.'], to: 'Le explico el estudio antes de que usted firme el permiso.',
    alt: ['Le explico el estudio antes de que firme el permiso.'], wrong: ['Le explico el estudio antes de que usted firma el permiso.', 'Le explico el estudio después de que usted firme el permiso.', 'Le explico el estudio antes de firmar el permiso.'], en: 'I explain the test before you sign the consent.', l: 'explaining-procedures' },
  { id: 't-b1-062', lv: 'B1', type: 'subj-wish', instr: 'Start with Quiero que.', from: 'Dígame si le duele.', to: 'Quiero que me diga si le duele.',
    alt: ['Quiero que usted me diga si le duele.'], wrong: ['Quiero que me dice si le duele.', 'Quiero decirle si le duele.', 'Quería que me dijera si le duele.'], en: 'I want you to tell me if it hurts.', l: 'explaining-procedures' },
  { id: 't-b1-063', lv: 'B1', type: 'subj-wish', instr: 'Ask whether they want it: start with ¿Quiere que?', from: 'Su familia está presente.', to: '¿Quiere que su familia esté presente?',
    alt: [], wrong: ['¿Quiere que su familia está presente?', '¿Quería que su familia estuviera presente?', '¿Su familia está presente?'], en: 'Do you want your family to be present?', l: 'talking-with-families' },
  { id: 't-b1-064', lv: 'B1', type: 'neg-command', instr: 'Make the command negative.', from: 'Hable con su hermano.', to: 'No hable con su hermano.',
    alt: [], wrong: ['No habla con su hermano.', 'No hablen con su hermano.', 'No hablé con su hermano.'], en: 'Do not talk to your brother.', l: 'talking-with-families' }
]);
