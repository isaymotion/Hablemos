/* Grammar transformation items (Hablemos 0.13.0), B2, ids t-b2-041 to t-b2-050 (2 per non-review lesson of lessons-13.js). Used by #/transform (js/transform.js) and the sentence builder.
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-b2-041', lv:'B2', type:'subj-sequence', instr:'...', from:'...', to:'...', alt:[], wrong:['...','...','...'], en:'...', l:'<lesson id>' } ]);
   New types used: subj-sequence, subj-perfect, connector, subj-impersonal (and progressive).
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  /* ---------- B2: sequence of tenses, perfect subjunctive, conjunctions, progressive phrases, certainty ---------- */
  { id: 't-b2-041', lv: 'B2', type: 'subj-sequence', instr: 'Tell it in the past (I wanted).', from: 'Quiero que venga mañana.', to: 'Quería que viniera mañana.',
    alt: ['Yo quería que viniera mañana.'], wrong: ['Quería que venga mañana.', 'Quise que vengo mañana.', 'Quiero que viniera mañana.'], en: 'I wanted him to come tomorrow.', l: 'sequence-of-tenses' },
  { id: 't-b2-042', lv: 'B2', type: 'subj-sequence', instr: 'Change to the preterite (I asked).', from: 'Le pido que tome la pastilla.', to: 'Le pedí que tomara la pastilla.',
    alt: [], wrong: ['Le pedí que tome la pastilla.', 'Le pido que tomara la pastilla.', 'Le pedía que tome la pastilla.'], en: 'I asked him to take the pill.', l: 'sequence-of-tenses' },
  { id: 't-b2-043', lv: 'B2', type: 'subj-perfect', instr: 'Say it about last night (perfect subjunctive).', from: 'Espero que duerma bien.', to: 'Espero que haya dormido bien.',
    alt: ['Yo espero que haya dormido bien.'], wrong: ['Espero que durmiera bien.', 'Espero que ha dormido bien.', 'Espero que dormirá bien.'], en: 'I hope you slept well.', l: 'perfect-subjunctive' },
  { id: 't-b2-044', lv: 'B2', type: 'subj-perfect', instr: 'Show that it will be finished first (perfect subjunctive).', from: 'Cuando termine, llámeme.', to: 'Cuando haya terminado, llámeme.',
    alt: [], wrong: ['Cuando terminó, llámeme.', 'Cuando termina, llámeme.', 'Cuando ha terminado, llámeme.'], en: 'When you have finished, call me.', l: 'perfect-subjunctive' },
  { id: 't-b2-045', lv: 'B2', type: 'connector', instr: 'Use a menos que instead of si no.', from: 'Puede irse si no se siente peor.', to: 'Puede irse a menos que se sienta peor.',
    alt: [], wrong: ['Puede irse a menos que se siente peor.', 'Puede irse si se sienta peor.', 'Puede irse a menos que se sentía peor.'], en: 'You can go unless you feel worse.', l: 'conditional-conjunctions' },
  { id: 't-b2-046', lv: 'B2', type: 'connector', instr: 'Join the ideas with sin que.', from: 'Salió y la enfermera no lo notó.', to: 'Salió sin que la enfermera lo notara.',
    alt: ['Salió sin que la enfermera lo notase.'], wrong: ['Salió sin que la enfermera lo nota.', 'Salió sin que la enfermera lo note.', 'Salió porque la enfermera no lo notó.'], en: 'He left without the nurse noticing.', l: 'conditional-conjunctions' },
  { id: 't-b2-047', lv: 'B2', type: 'progressive', instr: 'Say it with llevar and a gerund.', from: 'Toma la pastilla desde hace tres semanas.', to: 'Lleva tres semanas tomando la pastilla.',
    alt: ['Lleva tomando la pastilla tres semanas.'], wrong: ['Lleva tres semanas tomar la pastilla.', 'Llevó tres semanas tomando la pastilla.', 'Está tres semanas tomando la pastilla.'], en: 'She has been taking the pill for three weeks.', l: 'progressive-periphrases' },
  { id: 't-b2-048', lv: 'B2', type: 'progressive', instr: 'Show the gradual change with ir and a gerund.', from: 'El dolor baja poco a poco.', to: 'El dolor va bajando poco a poco.',
    alt: [], wrong: ['El dolor va a bajar poco a poco.', 'El dolor bajó poco a poco.', 'El dolor va bajado poco a poco.'], en: 'The pain is gradually going down.', l: 'progressive-periphrases' },
  { id: 't-b2-049', lv: 'B2', type: 'subj-impersonal', instr: 'Deny it: begin with No es cierto que.', from: 'Es cierto que usted duerme mejor.', to: 'No es cierto que usted duerma mejor.',
    alt: [], wrong: ['No es cierto que usted duerme mejor.', 'Es cierto que usted duerma mejor.', 'No es cierto que usted durmió mejor.'], en: 'It is not true that you sleep better.', l: 'expressing-certainty' },
  { id: 't-b2-050', lv: 'B2', type: 'subj-impersonal', instr: 'Make it certain: use Es evidente que.', from: 'Es posible que necesite más tiempo.', to: 'Es evidente que necesita más tiempo.',
    alt: [], wrong: ['Es evidente que necesite más tiempo.', 'Es posible que necesita más tiempo.', 'No es evidente que necesite más tiempo.'], en: 'It is clear that he needs more time.', l: 'expressing-certainty' }
]);
