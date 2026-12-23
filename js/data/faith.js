/* Faith and the interview (0.18.0): shown under Immersion → Bible (js/bible.js).
   STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician. Append only.
   FAITH.prayers: { id, title, en, note, lines: [[es, en]] }: traditional prayers as they are commonly said in Latin America.
   FAITH.ask: { f: usted, c: tú, en, n? }.
   FAITH.passages: groups of { ref: 'FILE chapter:from-to', why }; the verses come from immersion/bible/ and are recorded by the
     audio job (tools/collect-texts.js reads the refs), so widening a ref adds clips.
   FAITH.ustedes (0.19.0): { 'FILE ch:v': 'the verse with ustedes' } for the listed passages that use vosotros; an app rewording, not Bible text.
   FAITH.vosGuide (0.19.0): [what, vosotros, ustedes, English] rows of the helper.
   FAITH.questions (0.19.0): { ref: [[question, [4 options], index, why] ×3] }: comprehension of the Spanish, in English. */
window.FAITH = {
  REVIEWED: false,
  ask: [
    { f: '¿La fe o la religión son importantes para usted en este momento?', c: '¿La fe o la religión son importantes para ti en este momento?', en: 'Is faith or religion important to you right now?' },
    { f: '¿Hay alguna oración o lectura que le dé consuelo?', c: '¿Hay alguna oración o lectura que te dé consuelo?', en: 'Is there a prayer or reading that comforts you?', n: 'Let the patient choose it. Do not choose for them.' },
    { f: '¿Le gustaría hablar con un sacerdote o con el capellán del hospital?', c: '¿Te gustaría hablar con un sacerdote o con el capellán del hospital?', en: 'Would you like to talk with a priest or the hospital chaplain?', n: 'For a patient of another faith: "con alguien de su iglesia o de su comunidad".' },
    { f: '¿Le gustaría tener una Biblia o un rosario aquí?', c: '¿Te gustaría tener una Biblia o un rosario aquí?', en: 'Would you like to have a Bible or a rosary here?', n: 'Check your unit rules on cords and beads first.' },
    { f: '¿Qué significa para usted ese versículo?', c: '¿Qué significa para ti ese versículo?', en: 'What does that verse mean to you?', n: 'The meaning to this patient matters more than the text.' },
    { f: '¿Siente que ese mensaje es para todos o especialmente para usted?', c: '¿Sientes que ese mensaje es para todos o especialmente para ti?', en: 'Do you feel that message is for everyone, or especially for you?', n: 'Screens for ideas of reference.' },
    { f: '¿Su familia o su comunidad lo entienden igual que usted?', c: '¿Tu familia o tu comunidad lo entienden igual que tú?', en: 'Do your family or community understand it the way you do?', n: 'A belief shared by the community points away from delusion.' },
    { f: '¿Siente que Dios lo está castigando?', c: '¿Sientes que Dios te está castigando?', en: 'Do you feel that God is punishing you?', n: 'To a woman: "la está castigando". Common in depression. Follow with guilt, hopelessness and suicide questions.' }
  ],
  prayers: [
    { id: 'senal', title: 'La señal de la cruz', en: 'Sign of the Cross', note: 'Said at the start and end of prayer, often before a procedure.', lines: [['En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.']] },
    { id: 'padre-nuestro', title: 'Padre Nuestro', en: 'Our Father', note: 'Older speakers may say "perdónanos nuestras deudas" (debts) and "el pan nuestro de cada día".', lines: [
      ['Padre nuestro, que estás en el cielo, santificado sea tu Nombre;', 'Our Father, who art in heaven, hallowed be thy name;'],
      ['venga a nosotros tu reino;', 'thy kingdom come;'],
      ['hágase tu voluntad en la tierra como en el cielo.', 'thy will be done on earth as it is in heaven.'],
      ['Danos hoy nuestro pan de cada día;', 'Give us this day our daily bread;'],
      ['perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden;', 'and forgive us our trespasses, as we forgive those who trespass against us;'],
      ['no nos dejes caer en la tentación, y líbranos del mal. Amén.', 'and lead us not into temptation, but deliver us from evil. Amen.']] },
    { id: 'ave-maria', title: 'Ave María', en: 'Hail Mary', note: 'Repeated ten times in each part of the rosary.', lines: [
      ['Dios te salve, María, llena eres de gracia, el Señor es contigo.', 'Hail Mary, full of grace, the Lord is with thee.'],
      ['Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.', 'Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.'],
      ['Santa María, Madre de Dios, ruega por nosotros, pecadores,', 'Holy Mary, Mother of God, pray for us sinners,'],
      ['ahora y en la hora de nuestra muerte. Amén.', 'now and at the hour of our death. Amen.']] },
    { id: 'gloria', title: 'Gloria', en: 'Glory Be', note: '', lines: [
      ['Gloria al Padre, y al Hijo, y al Espíritu Santo.', 'Glory be to the Father, and to the Son, and to the Holy Spirit.'],
      ['Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.', 'As it was in the beginning, is now, and ever shall be, world without end. Amen.']] },
    { id: 'angel', title: 'Ángel de la guarda', en: 'Guardian angel prayer', note: 'Learned in childhood and said at bedtime. Wording varies by family.', lines: [
      ['Ángel de la guarda, dulce compañía,', 'Guardian angel, sweet company,'],
      ['no me desampares ni de noche ni de día.', 'do not leave me by night or by day.']] },
    { id: 'serenidad', title: 'Oración de la serenidad', en: 'Serenity prayer', note: 'Said in Spanish-language AA and other recovery groups.', lines: [
      ['Dios, concédeme la serenidad para aceptar las cosas que no puedo cambiar,', 'God, grant me the serenity to accept the things I cannot change,'],
      ['valor para cambiar las que puedo,', 'courage to change the things I can,'],
      ['y sabiduría para reconocer la diferencia.', 'and wisdom to know the difference.']] },
    { id: 'descanso', title: 'Descanso eterno', en: 'Eternal rest', note: 'For someone who has died; you will hear it during the nine days of prayer (el novenario). For a woman: "Brille para ella".', lines: [
      ['Dale, Señor, el descanso eterno.', 'Eternal rest grant unto him, O Lord,'],
      ['Brille para él la luz perpetua.', 'and let perpetual light shine upon him.'],
      ['Descanse en paz. Amén.', 'May he rest in peace. Amen.']] }
  ],
  passages: [
    { title: 'Fear and worry', items: [
      { ref: 'PSA 23:1-6', why: 'The psalm patients name most readily: "El Señor es mi pastor".' },
      { ref: 'PSA 27:1', why: 'A short line against fear.' },
      { ref: 'ISA 41:10', why: 'Often on cards and bracelets.' },
      { ref: 'PHP 4:6-7', why: 'Listen for "no se angustien" or "no se inquieten por nada" in the versions patients know.' },
      { ref: 'JHN 14:27', why: '"La paz les dejo, mi paz les doy": also heard at every Mass.' }] },
    { title: 'Tiredness and illness', items: [
      { ref: 'MAT 11:28-30', why: 'For patients who say they are "cansados" or carry too much.' },
      { ref: 'SIR 38:1-8', why: 'Honors doctors and medicines. Only in Catholic and Orthodox Bibles. Useful when a patient fears that taking medicine shows weak faith, if the patient or chaplain brings scripture in.' },
      { ref: 'JAS 5:14-15', why: 'The passage behind the anointing of the sick.' },
      { ref: '2CO 12:9', why: '"Te basta mi gracia."' }] },
    { title: 'Grief', items: [
      { ref: 'PSA 34:18', why: 'God close to the brokenhearted.' },
      { ref: 'MAT 5:4', why: 'From the Beatitudes (las bienaventuranzas).' },
      { ref: 'WIS 3:1-3', why: 'A common funeral reading. Only in Catholic and Orthodox Bibles.' },
      { ref: 'JHN 11:25-26', why: 'Another common funeral reading.' }] },
    { title: 'Guilt and forgiveness', items: [
      { ref: 'PSA 51:1-12', why: 'The Miserere. Real remorse and depressive guilt can use the same words: ask how long, how much, and whether forgiveness feels possible.' },
      { ref: 'LUK 15:11-24', why: 'The prodigal son (el hijo pródigo).' },
      { ref: '1JN 1:9', why: 'Linked with confession.' }] },
    { title: 'Hope and holding on', items: [
      { ref: 'ROM 8:38-39', why: 'Nothing can separate us.' },
      { ref: 'LAM 3:22-23', why: 'New every morning.' },
      { ref: 'JER 29:11', why: 'Plans of peace, a future and a hope.' },
      { ref: 'PSA 42:11', why: 'A person speaking to their own low mood.' }] },
    { title: 'Family and care', items: [
      { ref: 'SIR 3:12-14', why: 'Caring for a father whose mind is failing. Speaks to families living with dementia.' },
      { ref: '1CO 13:4-7', why: 'The wedding reading. "Todo lo soporta" is sometimes used to justify staying with abuse: listen for that.' },
      { ref: 'RUT 1:16-17', why: 'Loyalty between a daughter-in-law and mother-in-law.' }] },
    { title: 'Spiritual struggle: know these when a patient quotes them', items: [
      { ref: 'EPH 6:11-12', why: 'The source of "guerra espiritual" (spiritual warfare). Ordinary language in many churches.' },
      { ref: 'MRK 5:6-9', why: 'The man called Legión. Patients who fear possession may name it. Ask what the family and the church think, and assess for psychosis as usual. The verses just before these describe the man hurting himself: ask about self-harm too.' }] }
  ],
  ustedes: {
    'PHP 4:6': 'No se angustien por nada. En todo, mediante la oración y la petición con acción de gracias, presenten sus peticiones a Dios.',
    'PHP 4:7': 'Y la paz de Dios, que sobrepasa todo entendimiento, guardará sus corazones y sus pensamientos en Cristo Jesús.',
    'JHN 14:27': 'La paz les dejo, mi paz les doy; no se la doy como la da el mundo. No dejen que su corazón se turbe, ni que tenga miedo.',
    'MAT 11:28': 'Vengan a mí todos los que están fatigados y agobiados, y yo los haré descansar.',
    'MAT 11:29': 'Lleven mi yugo y aprendan de mí, que soy manso y humilde de corazón; y encontrarán descanso para sus almas.',
    'JAS 5:14': '¿Está alguno de ustedes enfermo? Que llame a los ancianos de la asamblea, y que oren sobre él, ungiéndolo con aceite en el nombre del Señor;',
    'LUK 15:22': 'Pero el padre dijo a sus siervos: Saquen el mejor vestido y pónganselo. Pónganle un anillo en la mano y sandalias en los pies.',
    'LUK 15:23': 'Traigan el ternero cebado, mátenlo, y comamos y celebremos;',
    'EPH 6:11': 'Vístanse de toda la armadura de Dios, para que puedan resistir las asechanzas del diablo.'
  },
  vosGuide: [
    ['you all (subject)', 'vosotros', 'ustedes', 'you all'],
    ['present, -ar', 'habláis', 'hablan', 'you all speak'],
    ['present, -er', 'tenéis', 'tienen', 'you all have'],
    ['present, -ir', 'vivís', 'viven', 'you all live'],
    ['to be', 'sois, estáis', 'son, están', 'you all are'],
    ['past', 'escuchasteis', 'escucharon', 'you all heard'],
    ['future', 'encontraréis', 'encontrarán', 'you all will find'],
    ['subjunctive', 'que podáis', 'que puedan', 'that you all may be able to'],
    ['command', 'venid', 'vengan', 'come (all of you)'],
    ['command, reflexive', 'levantaos', 'levántense', 'get up (all of you)'],
    ['negative command', 'no temáis', 'no teman', 'do not be afraid'],
    ['object', 'os digo', 'les digo', 'I tell you all'],
    ['object (people)', 'os amo', 'los amo, las amo', 'I love you all'],
    ['possessive', 'vuestro corazón', 'su corazón', 'your heart']
  ],
  questions: {
    'PSA 23:1-6': [
      ['“Nada me faltará” means the speaker expects to', ['have everything needed', 'lose everything', 'be missed by others', 'be late'], 0, 'Faltar = to be lacking. “Me falta algo” = I am missing something.'],
      ['In “no temeré ningún mal”, why is there no fear?', ['The valley is empty', '“Porque tú estás conmigo”: someone is with the speaker', 'The enemies have gone', 'It is daytime'], 1, 'Temer = to fear. “Porque” gives the reason: you are with me.'],
      ['What happens to the cup?', ['It breaks', 'It is given away', 'It fills', 'It is washed'], 2, '“Mi copa se llena” = my cup fills. Many patients know “mi copa está rebosando”.']],
    'ISA 41:10': [
      ['Which words tell the listener not to be afraid?', ['“No te desanimes”', '“No tengas miedo”', '“Te sostendré”', '“Soy tu Dios”'], 1, 'Tener miedo = to be afraid. “No tengas miedo” is the everyday way to say it, also to a patient you call tú.'],
      ['“No te desanimes” means', ['do not move', 'do not hurry', 'do not lose heart', 'do not forget'], 2, 'Desanimado is a word patients use for low mood.'],
      ['“Te sostendré” is a promise to', ['hold you up', 'let you go', 'surprise you', 'follow you'], 0, 'Sostener = to hold up, to support. Future: sostendré.']],
    'PHP 4:6-7': [
      ['What does the text say to do with worries?', ['Hide them', 'Tell no one', 'Write them down', 'Present them to God in prayer'], 3, '“Presentad vuestras peticiones” = present your requests. With ustedes: “presenten sus peticiones”.'],
      ['“Sobrepasa todo entendimiento” says this peace', ['is easy to explain', 'goes beyond understanding', 'lasts one day', 'must be earned'], 1, 'Sobrepasar = to go beyond. Entendimiento = understanding.'],
      ['What will the peace guard?', ['The house and the family', 'The money', 'The hearts and the thoughts', 'The body and the hands'], 2, '“Vuestros corazones y vuestros pensamientos”. Pensamientos is also your word for thoughts in the interview.']],
    'MAT 11:28-30': [
      ['Who is invited?', ['People who are tired and weighed down', 'People who are rich', 'Only the disciples', 'People who are never sick'], 0, 'Fatigados = tired. Agobiados = overwhelmed, weighed down. Patients say “me siento agobiado”.'],
      ['What is offered?', ['Work', 'Food', 'Money', 'Rest'], 3, '“Os haré descansar” = I will give you rest. Descanso = rest.'],
      ['How is the load described?', ['Heavy', 'Light', 'Hidden', 'Broken'], 1, 'Carga ligera = a light load. “Soy una carga” (I am a burden) is a phrase to follow up for suicide risk.']],
    'SIR 38:1-8': [
      ['Who made the physician, according to verse 1?', ['The king', 'The pharmacist', 'The Lord', 'The sick person'], 2, '“El Señor lo ha creado.”'],
      ['What does a sensible person do about medicines?', ['Does not despise them', 'Avoids them', 'Sells them', 'Makes them at home'], 0, '“Un hombre prudente no los despreciará.” Despreciar = to look down on, to scorn.'],
      ['What does “quita el dolor” mean?', ['Causes pain', 'Hides pain', 'Measures pain', 'Takes away pain'], 3, 'Quitar = to take away. Ask a patient: “¿Qué le quita el dolor?”']],
    'PSA 34:18': [
      ['Who is God near to?', ['Those with a broken heart', 'Those who are strong', 'Those who are far away', 'Those who sing'], 0, '“El corazón roto”. Patients may also say “tengo el corazón partido”.'],
      ['“El espíritu abatido” describes someone who is', ['angry', 'crushed, very low', 'curious', 'proud'], 1, 'Abatido = dejected. It is also used in clinical Spanish.'],
      ['“Está cerca de” means', ['is afraid of', 'is above', 'is near to', 'is away from'], 2, 'Cerca de = near. Opposite: lejos de.']],
    'LUK 15:11-24': [
      ['What did the younger son do with his share?', ['Saved it', 'Gave it to his brother', 'Bought land', 'Wasted it'], 3, 'Malgastar = to waste. “Malgastó sus bienes.”'],
      ['What did the son plan to tell his father?', ['“He pecado”: I have sinned', '“Tengo hambre”: I am hungry', '“Estoy enfermo”: I am ill', '“Quiero más”: I want more'], 0, 'He also says “ya no soy digno”: I am no longer worthy. Listen for that phrase in guilt and depression.'],
      ['What did the father do when he saw him from far away?', ['Sent a servant', 'Closed the door', 'Ran and embraced him', 'Asked for the money'], 2, '“Corrió, se echó a su cuello y lo besó.”']],
    'LAM 3:22-23': [
      ['Which phrase says the mercies are renewed?', ['“No fallan”', '“Cada mañana”', '“Es tu fidelidad”', '“De Yahvé”'], 1, '“Nuevos cada mañana” = new every morning.'],
      ['“Sus misericordias no fallan” means the mercies', ['are few', 'are secret', 'do not fail', 'are late'], 2, 'Fallar = to fail. A patient may say “les he fallado” = I have let them down.'],
      ['Fidelidad is', ['faithfulness', 'happiness', 'strength', 'family'], 0, 'From fiel = faithful, loyal.']],
    'SIR 3:12-14': [
      ['When should the child help the father?', ['When he is young', 'In his old age', 'When he pays', 'Only when he asks'], 1, '“En su vejez” = in his old age.'],
      ['“Si no entiende, ten paciencia con él.” What is asked of the child?', ['To correct him', 'To leave him alone', 'To speak louder', 'To be patient with him'], 3, 'Tener paciencia = to be patient. A useful phrase with families of people with dementia.'],
      ['What will not be forgotten?', ['The debt', 'Kindness to the father', 'The mistakes', 'The old stories'], 1, '“La bondad con tu padre no será olvidada.”']],
    '1CO 13:4-7': [
      ['Love is “paciente y bondadoso”:', ['patient and kind', 'proud and strong', 'quick and loud', 'poor and sad'], 0, 'Bondadoso = kind, from bondad. Paciente is also “patient” in the hospital sense.'],
      ['“No tiene envidia” means love does not', ['sleep', 'speak', 'envy', 'wait'], 2, 'Envidia = envy. Some families explain illness by envidia or mal de ojo.'],
      ['“Lo soporta todo.” In Spanish, soportar usually means', ['to support with money', 'to transport', 'to report', 'to bear, to put up with'], 3, 'A false friend: to support someone is “apoyar”. “Ya no lo soporto” = I cannot stand it any more.']]
  }
};
