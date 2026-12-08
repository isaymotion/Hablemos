/* Grammar transformation items, part 2 (Hablemos 0.13.0): A1 ids t-a1-041 to t-a1-054 (2 per lesson of "Getting by" and "Describing people", reviews excluded).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-a1-041', lv:'A1', type:'usted-tu', instr:'Say it with usted (to an adult patient).', from:'¿Cómo estás?', to:'¿Cómo está?',
       alt:[], wrong:['...','...','...'], en:'How are you?', l:'greetings-courtesy' } ]);
   to is the model answer; alt every other fully correct answer; wrong exactly 3 well-formed sentences that do NOT follow the instruction.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  { id: 't-a1-041', lv: 'A1', type: 'usted-tu', instr: 'Say it with usted (to an adult patient).', from: '¿Cómo estás?', to: '¿Cómo está?',
    alt: ['¿Cómo está usted?'], wrong: ['¿Cómo estoy?', '¿Cómo están?', '¿Cómo estabas?'], en: 'How are you?', l: 'greetings-courtesy' },
  { id: 't-a1-042', lv: 'A1', type: 'question', instr: 'Ask how. Use ¿Cómo…?', from: 'Doña Rosa está bien hoy.', to: '¿Cómo está Doña Rosa hoy?',
    alt: ['¿Cómo está hoy Doña Rosa?'], wrong: ['¿Dónde está Doña Rosa hoy?', '¿Cuándo está Doña Rosa hoy?', '¿Cómo estoy hoy?'], en: 'How is Doña Rosa today?', l: 'greetings-courtesy' },
  { id: 't-a1-043', lv: 'A1', type: 'plural', instr: 'Change él to ellos.', from: 'Él es de Cuba.', to: 'Ellos son de Cuba.',
    alt: [], wrong: ['Ellas son de Cuba.', 'Ellos eran de Cuba.', 'Nosotros somos de Cuba.'], en: 'They are from Cuba.', l: 'introductions-origin' },
  { id: 't-a1-044', lv: 'A1', type: 'gender', instr: 'Change mi esposo to mi esposa.', from: 'Mi esposo es mexicano.', to: 'Mi esposa es mexicana.',
    alt: [], wrong: ['Mi esposa no es mexicana.', 'Mis esposas son mexicanas.', 'Mi hermana es mexicana.'], en: 'My wife is Mexican.', l: 'introductions-origin' },
  { id: 't-a1-045', lv: 'A1', type: 'question', instr: 'Ask how it is written. Use ¿Cómo se escribe…?', from: 'Su apellido se escribe con ge.', to: '¿Cómo se escribe su apellido?',
    alt: [], wrong: ['¿Cómo se llama su apellido?', '¿Cómo se dice su apellido?', '¿Cuándo se escribe su apellido?'], en: 'How do you spell your surname?', l: 'spelling-names' },
  { id: 't-a1-046', lv: 'A1', type: 'usted-tu', instr: 'Say it with usted (to an adult patient).', from: '¿Me lo deletreas, por favor?', to: '¿Me lo deletrea, por favor?',
    alt: ['¿Me lo deletrea usted, por favor?'], wrong: ['¿Me lo deletreo, por favor?', '¿Me lo deletrean, por favor?', '¿Se lo deletrea, por favor?'], en: 'Will you spell it for me, please?', l: 'spelling-names' },
  { id: 't-a1-047', lv: 'A1', type: 'neg', instr: 'Make it negative.', from: 'Entiendo la palabra.', to: 'No entiendo la palabra.',
    alt: ['Yo no entiendo la palabra.'], wrong: ['No entiende la palabra.', 'No entendí la palabra.', 'Entiendo la palabra bien.'], en: 'I do not understand the word.', l: 'asking-for-help' },
  { id: 't-a1-048', lv: 'A1', type: 'question', instr: 'Ask it as a question. Use ¿Puede…?', from: 'Repita, por favor.', to: '¿Puede repetir, por favor?',
    alt: [], wrong: ['¿Puedo repetir, por favor?', '¿Pueden repetir, por favor?', '¿Podía repetir, por favor?'], en: 'Can you repeat that, please?', l: 'asking-for-help' },
  { id: 't-a1-049', lv: 'A1', type: 'gender', instr: 'Change él to ella.', from: 'Él es alto y tiene el pelo negro.', to: 'Ella es alta y tiene el pelo negro.',
    alt: [], wrong: ['Ellos son altos y tienen el pelo negro.', 'Él es alto y tiene el pelo castaño.', 'Ella era alta y tenía el pelo negro.'], en: 'She is tall and has black hair.', l: 'physical-description' },
  { id: 't-a1-050', lv: 'A1', type: 'plural', instr: 'Change mi hijo to mis hijos.', from: 'Mi hijo tiene los ojos verdes.', to: 'Mis hijos tienen los ojos verdes.',
    alt: [], wrong: ['Mis hijas tienen los ojos verdes.', 'Mi hijo tiene el ojo verde.', 'Mis hijos tenían los ojos verdes.'], en: 'My sons have green eyes.', l: 'physical-description' },
  { id: 't-a1-051', lv: 'A1', type: 'gender', instr: 'Change mi papá to mi mamá.', from: 'Mi papá es muy trabajador.', to: 'Mi mamá es muy trabajadora.',
    alt: [], wrong: ['Mi mamá no es muy trabajadora.', 'Mi mamá era muy trabajadora.', 'Mis papás son muy trabajadores.'], en: 'My mother is very hardworking.', l: 'personality-character' },
  { id: 't-a1-052', lv: 'A1', type: 'plural', instr: 'Change mi hermana to mis hermanas.', from: 'Mi hermana es muy callada.', to: 'Mis hermanas son muy calladas.',
    alt: [], wrong: ['Mis hermanos son muy callados.', 'Mis hermanas eran muy calladas.', 'Mis hermanas son muy cariñosas.'], en: 'My sisters are very quiet.', l: 'personality-character' },
  { id: 't-a1-053', lv: 'A1', type: 'neg', instr: 'Make it negative.', from: 'Estoy cansado.', to: 'No estoy cansado.',
    alt: ['Yo no estoy cansado.'], wrong: ['No estaba cansado.', 'No está cansado.', 'Estoy muy cansado.'], en: 'I am not tired.', l: 'estar-feelings' },
  { id: 't-a1-054', lv: 'A1', type: 'gender', instr: 'Change mi esposa to mi esposo.', from: 'Mi esposa está preocupada.', to: 'Mi esposo está preocupado.',
    alt: [], wrong: ['Mi esposo no está preocupado.', 'Mis esposos están preocupados.', 'Mi esposo estaba preocupado.'], en: 'My husband is worried.', l: 'estar-feelings' }
]);
