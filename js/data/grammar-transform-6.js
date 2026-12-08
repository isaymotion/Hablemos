/* Grammar transformation items (Hablemos 0.13.0), B1, ids t-b1-041 to t-b1-052 (2 per lesson of the units "More subjunctive" and "Linking ideas"; none on the reviews).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-b1-041', lv:'B1', type:'subj-relative', instr:'...', from:'...', to:'...', alt:[], wrong:['...','...','...'], en:'...', l:'<lesson id>' } ]);
   Types used here: subj-relative, subj-impersonal, subj-wish, connector (the last three of these are new or newly at B1; the level-fit list in transform_check.js and the labels in js/transform.js need them).
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  /* ---------- B1: more subjunctive and linking ideas ---------- */
  { id: 't-b1-041', lv: 'B1', type: 'subj-relative', instr: 'Say you are looking for someone like this: Busco a alguien que…', from: 'Ana habla español.', to: 'Busco a alguien que hable español.',
    alt: ['Busco a una persona que hable español.'], wrong: ['Busco a alguien que habla español.', 'Busco a alguien que hablar español.', 'Busco a alguien que habló español.'], en: 'I am looking for someone who speaks Spanish.', l: 'subjunctive-relative' },
  { id: 't-b1-042', lv: 'B1', type: 'subj-relative', instr: 'Say that no one does this: No hay nadie que…', from: 'Hay alguien que me entiende.', to: 'No hay nadie que me entienda.',
    alt: [], wrong: ['No hay nadie que me entiende.', 'No hay alguien que me entienda.', 'No hay nadie que me entendió.'], en: 'There is nobody who understands me.', l: 'subjunctive-relative' },
  { id: 't-b1-043', lv: 'B1', type: 'subj-impersonal', instr: 'Say it is important that you do this: Es importante que…', from: 'Usted toma la medicina.', to: 'Es importante que usted tome la medicina.',
    alt: ['Es importante que tome la medicina.'], wrong: ['Es importante que usted toma la medicina.', 'Es importante que usted tomar la medicina.', 'Es importante que usted tomó la medicina.'], en: 'It is important that you take the medicine.', l: 'subjunctive-impersonal' },
  { id: 't-b1-044', lv: 'B1', type: 'subj-impersonal', instr: 'Say it is better that this happens: Es mejor que…', from: 'Su hijo la acompaña.', to: 'Es mejor que su hijo la acompañe.',
    alt: [], wrong: ['Es mejor que su hijo la acompaña.', 'Es mejor que su hijo la acompañar.', 'Es mejor que su hijo la acompañó.'], en: 'It is better that your son goes with you.', l: 'subjunctive-impersonal' },
  { id: 't-b1-045', lv: 'B1', type: 'subj-wish', instr: 'Say you hope this happens: Ojalá que…', from: 'Usted duerme bien.', to: 'Ojalá que usted duerma bien.',
    alt: ['Ojalá usted duerma bien.', 'Ojalá que duerma bien.', 'Ojalá duerma bien.'], wrong: ['Ojalá que usted duerme bien.', 'Ojalá que usted durmió bien.', 'Ojalá que usted dormir bien.'], en: 'I hope you sleep well.', l: 'subjunctive-ojala-quizas' },
  { id: 't-b1-046', lv: 'B1', type: 'subj-wish', instr: 'Add Quizás and use the subjunctive.', from: 'Ella tiene razón.', to: 'Quizás ella tenga razón.',
    alt: ['Quizás tenga razón.'], wrong: ['Quizás ella tiene razón.', 'Quizás ella tuvo razón.', 'Quizás ella tendrá razón.'], en: 'Maybe she is right.', l: 'subjunctive-ojala-quizas' },
  { id: 't-b1-047', lv: 'B1', type: 'connector', instr: 'Add the result with así que: I am tired.', from: 'No dormí bien.', to: 'No dormí bien, así que estoy cansado.',
    alt: [], wrong: ['No dormí bien, porque estoy cansado.', 'No dormí bien, aunque estoy cansado.', 'Estoy cansado, así que no dormí bien.'], en: 'I did not sleep well, so I am tired.', l: 'cause-consequence' },
  { id: 't-b1-048', lv: 'B1', type: 'connector', instr: 'Say "since you are here, let us talk", starting with Ya que.', from: 'Usted está aquí.', to: 'Ya que usted está aquí, vamos a hablar.',
    alt: ['Ya que está aquí, vamos a hablar.'], wrong: ['Aunque usted está aquí, vamos a hablar.', 'Ya que usted esté aquí, vamos a hablar.', 'Así que usted está aquí, vamos a hablar.'], en: 'Since you are here, let us talk.', l: 'cause-consequence' },
  { id: 't-b1-049', lv: 'B1', type: 'connector', instr: 'Say it is an allergy instead, with sino.', from: 'No es un resfriado.', to: 'No es un resfriado, sino una alergia.',
    alt: [], wrong: ['No es un resfriado, pero una alergia.', 'No es un resfriado, sino que una alergia.', 'No es un resfriado, aunque una alergia.'], en: 'It is not a cold but an allergy.', l: 'contrast-connectors' },
  { id: 't-b1-050', lv: 'B1', type: 'connector', instr: 'Add "I woke up tired" with sin embargo.', from: 'Dormí ocho horas.', to: 'Dormí ocho horas; sin embargo, me desperté cansado.',
    alt: [], wrong: ['Dormí ocho horas; sino me desperté cansado.', 'Dormí ocho horas; por eso, me desperté cansado.', 'Dormí ocho horas; así que me desperté cansado.'], en: 'I slept eight hours; however, I woke up tired.', l: 'contrast-connectors' },
  { id: 't-b1-051', lv: 'B1', type: 'connector', instr: 'Rewrite with Al + infinitive.', from: 'Cuando llego a casa, me acuesto.', to: 'Al llegar a casa, me acuesto.',
    alt: [], wrong: ['Al llego a casa, me acuesto.', 'Al llegar a casa, me acosté.', 'Después llegar a casa, me acuesto.'], en: 'On getting home, I lie down.', l: 'sequencing-narrative' },
  { id: 't-b1-052', lv: 'B1', type: 'connector', instr: 'Rewrite with Después de + infinitive.', from: 'Cené y luego tomé la pastilla.', to: 'Después de cenar, tomé la pastilla.',
    alt: ['Después de que cené, tomé la pastilla.'], wrong: ['Después de cené, tomé la pastilla.', 'Después de cenando, tomé la pastilla.', 'Antes de cenar, tomé la pastilla.'], en: 'After having dinner, I took the pill.', l: 'sequencing-narrative' }
]);
