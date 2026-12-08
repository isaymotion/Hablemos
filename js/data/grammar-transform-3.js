/* Grammar transformation items, part 3 (Hablemos 0.13.0): A1, ids t-a1-055 to t-a1-066 (2 per lesson of the units "Daily routine" and "Around town"; none on the review lessons).
   Used by #/transform (js/transform.js) and, through `to`, by the sentence builder (#/build, js/build.js).
   DRAFT FOR REVIEW by a native Spanish-speaking clinician before use.
   Shape: window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
     { id:'t-a1-055', lv:'A1', type:'usted-tu', instr:'Change from usted to tú.', from:'...', to:'...', alt:[], wrong:['...','...','...'], en:'...', l:'daily-routine' } ]);
   from: one sentence; to: the model answer (recorded and spoken); alt: other fully correct typed answers; wrong: exactly 3 well-formed sentences that do not follow the instruction; en: English of to; l: lesson id.
   Ids are permanent: append only after release (never insert, reorder or delete). */
window.GRAMMAR_TRANSFORM = (window.GRAMMAR_TRANSFORM || []).concat([
  /* ---------- A1: daily routine, food, weather, places, shopping, transport ---------- */
  { id: 't-a1-055', lv: 'A1', type: 'usted-tu', instr: 'Change from usted to tú.', from: 'Usted se levanta temprano.', to: 'Tú te levantas temprano.',
    alt: ['Te levantas temprano.'], wrong: ['Se levanta temprano.', 'Me levanto temprano.', 'Tú te levantaste temprano.'], en: 'You get up early.', l: 'daily-routine' },
  { id: 't-a1-056', lv: 'A1', type: 'neg', instr: 'Make it negative.', from: 'Me baño por la mañana.', to: 'No me baño por la mañana.',
    alt: ['Yo no me baño por la mañana.'], wrong: ['No se baña por la mañana.', 'No me bañé por la mañana.', 'No me baño por la noche.'], en: 'I do not bathe in the morning.', l: 'daily-routine' },
  { id: 't-a1-057', lv: 'A1', type: 'question', instr: 'Ask what. Use ¿Qué…?', from: 'Usted desayuna pan.', to: '¿Qué desayuna usted?',
    alt: ['¿Qué desayuna?'], wrong: ['¿Qué desayunó usted?', '¿Dónde desayuna usted?', '¿Qué cena usted?'], en: 'What do you have for breakfast?', l: 'food-meals' },
  { id: 't-a1-058', lv: 'A1', type: 'plural', instr: 'Make it plural: los niños.', from: 'El niño tiene sed.', to: 'Los niños tienen sed.',
    alt: [], wrong: ['Los niños tuvieron sed.', 'El niño tiene mucha sed.', 'Las niñas tienen sed.'], en: 'The children are thirsty.', l: 'food-meals' },
  { id: 't-a1-059', lv: 'A1', type: 'question', instr: 'Ask what the weather is like. Use ¿Qué tiempo…?', from: 'Hace calor hoy.', to: '¿Qué tiempo hace hoy?',
    alt: [], wrong: ['¿Qué tiempo hizo hoy?', '¿Qué tiempo hará hoy?', '¿Cuándo hace calor hoy?'], en: 'What is the weather like today?', l: 'weather-seasons' },
  { id: 't-a1-060', lv: 'A1', type: 'ir-a', instr: 'Say it will happen: use ir a.', from: 'Mañana hace frío.', to: 'Mañana va a hacer frío.',
    alt: [], wrong: ['Mañana hizo frío.', 'Mañana voy a hacer frío.', 'Mañana va a hacer calor.'], en: 'Tomorrow it is going to be cold.', l: 'weather-seasons' },
  { id: 't-a1-061', lv: 'A1', type: 'question', instr: 'Ask where. Use ¿Dónde…?', from: 'La farmacia está cerca.', to: '¿Dónde está la farmacia?',
    alt: [], wrong: ['¿Dónde estaba la farmacia?', '¿Cuándo está la farmacia?', '¿Dónde está el banco?'], en: 'Where is the pharmacy?', l: 'places-town' },
  { id: 't-a1-062', lv: 'A1', type: 'plural', instr: 'Make it plural: los bancos.', from: 'El banco está cerrado.', to: 'Los bancos están cerrados.',
    alt: [], wrong: ['Los bancos estaban cerrados.', 'El banco estaba cerrado.', 'Las farmacias están cerradas.'], en: 'The banks are closed.', l: 'places-town' },
  { id: 't-a1-063', lv: 'A1', type: 'plural', instr: 'Make it plural: las recetas.', from: 'La receta cuesta diez dólares.', to: 'Las recetas cuestan diez dólares.',
    alt: [], wrong: ['Las recetas costaron diez dólares.', 'La receta cuesta veinte dólares.', 'Las pastillas cuestan diez dólares.'], en: 'The prescriptions cost ten dollars.', l: 'shopping-prices' },
  { id: 't-a1-064', lv: 'A1', type: 'neg', instr: 'Make it negative.', from: 'Pago con tarjeta.', to: 'No pago con tarjeta.',
    alt: ['Yo no pago con tarjeta.'], wrong: ['No pagué con tarjeta.', 'No paga con tarjeta.', 'Pago en efectivo.'], en: 'I do not pay by card.', l: 'shopping-prices' },
  { id: 't-a1-065', lv: 'A1', type: 'ir-a', instr: 'Say it will happen: use ir a.', from: 'Mi hijo me lleva a casa.', to: 'Mi hijo me va a llevar a casa.',
    alt: ['Mi hijo va a llevarme a casa.'], wrong: ['Mi hijo me llevó a casa.', 'Mi hijo me llevaba a casa.', 'Mi hijo te va a llevar a casa.'], en: 'My son is going to take me home.', l: 'transport-getting-there' },
  { id: 't-a1-066', lv: 'A1', type: 'plural', instr: 'Make it plural: los camiones.', from: 'El camión pasa cada quince minutos.', to: 'Los camiones pasan cada quince minutos.',
    alt: [], wrong: ['Los camiones pasaban cada quince minutos.', 'El camión pasa cada veinte minutos.', 'Los camiones pasan cada veinte minutos.'], en: 'The buses come every fifteen minutes.', l: 'transport-getting-there' }
]);
