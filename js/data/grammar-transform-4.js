/* Grammar transformation items part 4 (Hablemos 0.13.0, pass 13): A2, ids t-a2-041 to t-a2-052 (2 per lesson for 6 A2 lessons: double-object-pronouns,
   pronoun-placement, prepositional-pronouns, preterite-stem-changing, past-progressive, past-time-markers).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-a2-041', lv:'A2', type:'pronoun-double', instr:'...', from:'...', to:'...', alt:[], wrong:['...','...','...'], en:'...', l:'<lesson id>' } ]);
   from: one sentence, or an array of two for joining. alt: other fully correct typed answers. wrong: exactly 3 well-formed sentences that do NOT follow the instruction.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  /* ---------- A2: double pronouns, pronoun position, pronouns after prepositions, stem-changing preterite, past progressive, time markers ---------- */
  { id: 't-a2-041', lv: 'A2', type: 'pronoun-double', instr: 'Replace la pastilla and a Lupe with pronouns.', from: 'Doy la pastilla a Lupe.', to: 'Se la doy.',
    alt: ['Yo se la doy.'], wrong: ['Le la doy.', 'La doy.', 'Se lo doy.'], en: 'I give it to her.', l: 'double-object-pronouns' },
  { id: 't-a2-042', lv: 'A2', type: 'pronoun-double', instr: 'Replace los resultados with a pronoun.', from: 'Le expliqué los resultados.', to: 'Se los expliqué.',
    alt: ['Yo se los expliqué.'], wrong: ['Se lo expliqué.', 'Les los expliqué.', 'Los expliqué.'], en: 'I explained them to you.', l: 'double-object-pronouns' },
  { id: 't-a2-043', lv: 'A2', type: 'command', instr: 'Say it as a command for usted, with the pronoun attached.', from: 'Usted toma la pastilla.', to: 'Tómela.',
    alt: ['Tómela usted.'], wrong: ['Tómala.', 'La tome.', 'Tomó la pastilla.'], en: 'Take it.', l: 'pronoun-placement' },
  { id: 't-a2-044', lv: 'A2', type: 'progressive', instr: 'Attach the pronoun to the gerund.', from: 'La estoy tomando.', to: 'Estoy tomándola.',
    alt: ['Yo estoy tomándola.'], wrong: ['Estoy tomandola.', 'Estoy la tomando.', 'Estoy tomándolo.'], en: 'I am taking it.', l: 'pronoun-placement' },
  { id: 't-a2-045', lv: 'A2', type: 'pronoun-io', instr: 'Replace Mateo with a pronoun (him).', from: 'Esto es para Mateo.', to: 'Esto es para él.',
    alt: [], wrong: ['Esto es para le.', 'Esto es para ella.', 'Esto es para lo.'], en: 'This is for him.', l: 'prepositional-pronouns' },
  { id: 't-a2-046', lv: 'A2', type: 'pronoun-io', instr: 'Say it about yourself: replace él.', from: 'Esta cita es para él.', to: 'Esta cita es para mí.',
    alt: [], wrong: ['Esta cita es para yo.', 'Esta cita es para mi.', 'Esta cita es para ti.'], en: 'This appointment is for me.', l: 'prepositional-pronouns' },
  { id: 't-a2-047', lv: 'A2', type: 'past-pret', instr: 'Put it in the preterite.', from: 'Mi hijo pide agua.', to: 'Mi hijo pidió agua.',
    alt: ['Ayer mi hijo pidió agua.'], wrong: ['Mi hijo pedió agua.', 'Mi hijo pedía agua.', 'Mis hijos pidieron agua.'], en: 'My son asked for water.', l: 'preterite-stem-changing' },
  { id: 't-a2-048', lv: 'A2', type: 'past-pret', instr: 'Put it in the preterite.', from: 'Ellos duermen mal.', to: 'Ellos durmieron mal.',
    alt: ['Anoche ellos durmieron mal.'], wrong: ['Ellos dormieron mal.', 'Ellos dormían mal.', 'Ellos durmió mal.'], en: 'They slept badly.', l: 'preterite-stem-changing' },
  { id: 't-a2-049', lv: 'A2', type: 'past-prog', instr: 'Say it as "was doing" (estaba + gerund).', from: 'Yo leo en mi cuarto.', to: 'Yo estaba leyendo en mi cuarto.',
    alt: ['Estaba leyendo en mi cuarto.'], wrong: ['Yo estoy leyendo en mi cuarto.', 'Yo estaba leer en mi cuarto.', 'Yo leí en mi cuarto.'], en: 'I was reading in my room.', l: 'past-progressive' },
  { id: 't-a2-050', lv: 'A2', type: 'past-prog', instr: 'Say it as "were doing" (estaban + gerund).', from: 'Mis hijos juegan afuera.', to: 'Mis hijos estaban jugando afuera.',
    alt: [], wrong: ['Mis hijos estaba jugando afuera.', 'Mis hijos están jugando afuera.', 'Mis hijos jugaron afuera.'], en: 'My children were playing outside.', l: 'past-progressive' },
  { id: 't-a2-051', lv: 'A2', type: 'hace', instr: 'Say the same with hace (a month ago).', from: 'Dejé de fumar el mes pasado.', to: 'Dejé de fumar hace un mes.',
    alt: ['Hace un mes dejé de fumar.'], wrong: ['Dejé de fumar desde hace un mes.', 'Dejo de fumar hace un mes.', 'Dejé de fumar hace un año.'], en: 'I quit smoking a month ago.', l: 'past-time-markers' },
  { id: 't-a2-052', lv: 'A2', type: 'join', instr: 'Join the two sentences with luego (the pharmacy first).', from: ['Fui a la farmacia.', 'Fui al banco.'], to: 'Fui a la farmacia y luego fui al banco.',
    alt: ['Fui a la farmacia y luego al banco.', 'Primero fui a la farmacia y luego al banco.'], wrong: ['Fui a la farmacia y antes fui al banco.', 'Fui a la farmacia porque fui al banco.', 'Fui al banco y luego fui a la farmacia.'], en: 'I went to the pharmacy and then I went to the bank.', l: 'past-time-markers' }
]);
