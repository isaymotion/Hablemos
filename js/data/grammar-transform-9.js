/* Grammar transformation items (Hablemos 0.13.0): B2 ids t-b2-051 to t-b2-060 (2 per lesson of the units "Register and tact" and "Word building"; none on reviews).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-b2-051', lv:'B2', type:'formal', instr:'...', from:'...', to:'...', alt:[], wrong:['...','...','...'], en:'...', l:'<lesson id>' } ]);
   Types used here: formal, command, nominalize, word-build.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  /* ---------- Register and tact ---------- */
  { id: 't-b2-051', lv: 'B2', type: 'formal', instr: 'Make it a formal written request: Le agradecería que + enviar.', from: 'Envíeme los resultados.', to: 'Le agradecería que me enviara los resultados.',
    alt: ['Le agradecería que me enviase los resultados.', 'Le agradecería que me envíe los resultados.'], wrong: ['Le agradezco que me envía los resultados.', 'Le envío los resultados.', 'Envíeme los resultados, por favor.'], en: 'I would appreciate it if you sent me the results.', l: 'formal-written-requests' },
  { id: 't-b2-052', lv: 'B2', type: 'formal', instr: 'Open the letter formally: Me dirijo a usted para + infinitive.', from: 'Quiero cambiar mi cita.', to: 'Me dirijo a usted para cambiar mi cita.',
    alt: [], wrong: ['Me dirijo a ti para cambiar mi cita.', 'Quiero cambiar mi cita, doctor.', 'Me dirijo a usted para cambiar su cita.'], en: 'I am writing to you to change my appointment.', l: 'formal-written-requests' },
  { id: 't-b2-053', lv: 'B2', type: 'formal', instr: 'Soften the news with Me temo que.', from: 'Su hijo necesita quedarse.', to: 'Me temo que su hijo necesita quedarse.',
    alt: [], wrong: ['Su hijo necesitaba quedarse.', 'Su hijo no necesita quedarse.', 'Me temo que su hija necesita quedarse.'], en: 'I am afraid your son needs to stay.', l: 'delivering-difficult-news' },
  { id: 't-b2-054', lv: 'B2', type: 'command', instr: 'Turn it into a polite usted command.', from: 'Usted se toma su tiempo.', to: 'Tómese su tiempo.',
    alt: [], wrong: ['Tómate tu tiempo.', 'Se toma su tiempo.', 'No se tome su tiempo.'], en: 'Take your time.', l: 'delivering-difficult-news' },
  { id: 't-b2-055', lv: 'B2', type: 'nominalize', instr: 'Write it in chart style with niega + the noun consumo.', from: 'No bebe alcohol.', to: 'Niega consumo de alcohol.',
    alt: ['Niega el consumo de alcohol.'], wrong: ['Niega beber alcohol.', 'Refiere consumo de alcohol.', 'No consume alcohol.'], en: 'Denies use of alcohol.', l: 'nominalization-reports' },
  { id: 't-b2-056', lv: 'B2', type: 'nominalize', instr: 'Use Se observa + the noun disminución.', from: 'Duerme menos.', to: 'Se observa disminución del sueño.',
    alt: ['Se observa una disminución del sueño.'], wrong: ['Se observa que duerme menos.', 'Se observa aumento del sueño.', 'Duerme menos del sueño.'], en: 'A decrease in sleep is observed.', l: 'nominalization-reports' },
  /* ---------- Word building ---------- */
  { id: 't-b2-057', lv: 'B2', type: 'word-build', instr: 'Add the prefix des- to the adjective.', from: 'Está orientado.', to: 'Está desorientado.',
    alt: [], wrong: ['Está desorientada.', 'Está orientado y tranquilo.', 'Estaba desorientado.'], en: 'He is disoriented.', l: 'prefixes' },
  { id: 't-b2-058', lv: 'B2', type: 'word-build', instr: 'Say the opposite with the right prefix (in- or im-).', from: 'Es paciente.', to: 'Es impaciente.',
    alt: [], wrong: ['Es muy paciente.', 'Era impaciente.', 'Es poco paciente.'], en: 'He is impatient.', l: 'prefixes' },
  { id: 't-b2-059', lv: 'B2', type: 'word-build', instr: 'Use the noun with -dad: Tiene mucha + noun from débil.', from: 'Está muy débil.', to: 'Tiene mucha debilidad.',
    alt: ['Siente mucha debilidad.'], wrong: ['Tiene mucho débil.', 'Está muy debilitada.', 'Tiene poca debilidad.'], en: 'She has a lot of weakness.', l: 'suffixes' },
  { id: 't-b2-060', lv: 'B2', type: 'word-build', instr: 'Use the noun with -eza: Siente mucha + noun from triste.', from: 'Está muy triste.', to: 'Siente mucha tristeza.',
    alt: ['Tiene mucha tristeza.'], wrong: ['Siente mucho triste.', 'Está con mucha tristeza.', 'Siente poca tristeza.'], en: 'She feels a lot of sadness.', l: 'suffixes' }
]);
