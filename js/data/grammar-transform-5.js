/* Grammar transformation items part 5 (Hablemos 0.13.0): A2 items t-a2-053 to t-a2-066 (2 per non-review lesson of lessons-10.js).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-a2-053', lv:'A2', type:'conditional-polite', instr:'Make it more polite with Quisiera.', from:'Quiero hablar con la doctora.', to:'Quisiera hablar con la doctora.',
       alt:[], wrong:['...','...','...'], en:'I would like to talk with the doctor.', l:'future-plans' } ]);
   Same rules as grammar-transform-1.js. Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  { id: 't-a2-053', lv: 'A2', type: 'conditional-polite', instr: 'Make it more polite with Quisiera.', from: 'Quiero hablar con la doctora.', to: 'Quisiera hablar con la doctora.',
    alt: [], wrong: ['Quiero hablar con la doctora ahora.', 'Quise hablar con la doctora.', 'Quieres hablar con la doctora.'], en: 'I would like to talk with the doctor.', l: 'future-plans' },
  { id: 't-a2-054', lv: 'A2', type: 'ir-a', instr: 'Say it with ir a.', from: 'Llamo a mi hermana mañana.', to: 'Voy a llamar a mi hermana mañana.',
    alt: ['Mañana voy a llamar a mi hermana.'], wrong: ['Llamé a mi hermana mañana.', 'Llamaba a mi hermana mañana.', 'Voy a llamarla mañana.'], en: 'I am going to call my sister tomorrow.', l: 'future-plans' },
  { id: 't-a2-055', lv: 'A2', type: 'command', instr: 'Give the instruction to usted as a command.', from: 'Usted trae sus medicinas.', to: 'Traiga sus medicinas.',
    alt: [], wrong: ['Trae sus medicinas.', 'Traiga mis medicinas.', 'Traen sus medicinas.'], en: 'Bring your medicines.', l: 'appointments-scheduling' },
  { id: 't-a2-056', lv: 'A2', type: 'pronoun-do', instr: 'Replace "la cita" with a pronoun.', from: 'Cancele la cita.', to: 'Cancélela.',
    alt: [], wrong: ['Cancele esa cita.', 'No la cancele.', 'Cancelé la cita.'], en: 'Cancel it.', l: 'appointments-scheduling' },
  { id: 't-a2-057', lv: 'A2', type: 'usted-tu', instr: 'Change to tú for a friend.', from: '¿Quiere venir al grupo?', to: '¿Quieres venir al grupo?',
    alt: [], wrong: ['¿Quiero venir al grupo?', '¿Quiere venir al grupo hoy?', '¿Quieren venir al grupo?'], en: 'Do you want to come to the group?', l: 'invitations-responses' },
  { id: 't-a2-058', lv: 'A2', type: 'neg', instr: 'Decline politely with Lo siento.', from: 'Puedo ir hoy.', to: 'Lo siento, no puedo ir hoy.',
    alt: ['Lo siento, hoy no puedo ir.'], wrong: ['Lo siento, puedo ir hoy.', 'Con gusto, puedo ir hoy.', 'Lo siento, no pude ir hoy.'], en: 'I am sorry, I cannot go today.', l: 'invitations-responses' },
  { id: 't-a2-059', lv: 'A2', type: 'indefinite', instr: 'Make it negative with nadie.', from: 'Hay alguien en casa.', to: 'No hay nadie en casa.',
    alt: ['En casa no hay nadie.'], wrong: ['Hay alguien en casa hoy.', 'No hay algo en casa.', 'Nadie hay en casa.'], en: 'There is no one at home.', l: 'indefinites-negatives' },
  { id: 't-a2-060', lv: 'A2', type: 'indefinite', instr: 'Make it negative with ningún.', from: 'Tengo algún problema.', to: 'No tengo ningún problema.',
    alt: ['Yo no tengo ningún problema.'], wrong: ['Tengo algún problema hoy.', 'No tengo algún problema.', 'No tengo ninguna problema.'], en: 'I do not have any problem.', l: 'indefinites-negatives' },
  { id: 't-a2-061', lv: 'A2', type: 'superlative', instr: 'Make it stronger with -ísimo.', from: 'Es un dolor fuerte.', to: 'Es un dolor fuertísimo.',
    alt: [], wrong: ['Es un dolor muy fuerte.', 'Es un dolor más fuerte.', 'Es el dolor más fuerte.'], en: 'It is a very, very strong pain.', l: 'superlatives-intensifiers' },
  { id: 't-a2-062', lv: 'A2', type: 'superlative', instr: 'Say it was the worst night.', from: 'Fue una mala noche.', to: 'Fue la peor noche.',
    alt: [], wrong: ['Fue una noche peor.', 'Fue la mejor noche.', 'Fue una noche muy mala.'], en: 'It was the worst night.', l: 'superlatives-intensifiers' },
  { id: 't-a2-063', lv: 'A2', type: 'plural', instr: 'Make it plural with los pies.', from: 'Me duele el pie.', to: 'Me duelen los pies.',
    alt: [], wrong: ['Me duele los pies.', 'Me dolía el pie.', 'Me duelen el pie.'], en: 'My feet hurt.', l: 'describing-pain' },
  { id: 't-a2-064', lv: 'A2', type: 'question', instr: 'Turn it into a question for usted.', from: 'Usted siente presión en el pecho.', to: '¿Siente presión en el pecho?',
    alt: [], wrong: ['¿Siento presión en el pecho?', '¿Sienten presión en el pecho?', '¿Siente presión en la cabeza?'], en: 'Do you feel pressure in your chest?', l: 'describing-pain' },
  { id: 't-a2-065', lv: 'A2', type: 'perfect', instr: 'Use the perfect with he or ha.', from: 'Esta semana duermo poco.', to: 'Esta semana he dormido poco.',
    alt: ['Esta semana ha dormido poco.'], wrong: ['Esta semana dormí poco.', 'Esta semana dormía poco.', 'Esta semana duermo muy poco.'], en: 'This week I have slept little.', l: 'sleep-appetite-energy' },
  { id: 't-a2-066', lv: 'A2', type: 'neg', instr: 'Make it negative.', from: 'Me da hambre.', to: 'No me da hambre.',
    alt: [], wrong: ['Me da mucha hambre.', 'No te da hambre.', 'Me dio hambre.'], en: 'I do not feel hungry.', l: 'sleep-appetite-energy' }
]);
