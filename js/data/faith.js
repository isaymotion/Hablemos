/* Faith and the interview (0.18.0): shown under Immersion → Bible (js/bible.js).
   STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician. Append only.
   FAITH.prayers: { id, title, en, note, lines: [[es, en]] }: traditional prayers as they are commonly said in Latin America.
   FAITH.ask: { f: usted, c: tú, en, n? }.
   FAITH.passages: groups of { ref: 'FILE chapter:from-to', why }; the verses come from immersion/bible/. */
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
      { ref: 'MRK 5:1-20', why: 'The man called Legión. Patients who fear possession may name it. Ask what the family and the church think, and assess for psychosis as usual.' }] }
  ]
};
