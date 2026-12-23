/* Likely patient replies for the sections capacity, grief and migration (point board and listening drill), 12 per section, 36 in all.
   Merged into PSYCH_ANSWERS.sections. item = [es, en, clinicalNote?]
   Spoken Spanish, US / Mexican register, gender-marked for the speaker (written here as a man or a woman as shown by the line).
   Migration replies never include status or papers as something to record.
   STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician. */
window.PSYCH_ANSWERS = window.PSYCH_ANSWERS || { common: [], sections: {} };
(function (S, add) { Object.keys(add).forEach((k) => (S[k] = (S[k] || []).concat(add[k]))); })(window.PSYCH_ANSWERS.sections, {
  'capacity': [
    [`Sí, entiendo. Es una medicina para que me sienta mejor, y me puede dar sueño.`, `Yes, I understand. It's a medicine to help me feel better, and it can make me sleepy.`, `Good understanding: names the purpose and one side effect in own words.`],
    [`No sé. Usted dígame qué hago.`, `I don't know. You tell me what to do.`, `Defers the choice. Explore why: trust, fear, culture or inability to weigh options. Do not assume lack of capacity.`],
    [`Yo no estoy enfermo, eso es para otras personas.`, `I'm not sick, that's for other people.`, `Possible lack of appreciation. Ask kindly what the patient thinks is happening. Do not argue.`],
    [`Prefiero esperar y hablarlo con mi esposa.`, `I'd rather wait and talk about it with my wife.`, `Wanting family input is not lack of capacity. Ask if the patient wants her present and offer an interpreter for all.`],
    [`Si no me la tomo, me puedo poner peor y volver al hospital.`, `If I don't take it, I could get worse and come back to the hospital.`, `Appreciation of consequences.`],
    [`No quiero esa medicina porque me dio mucho temblor la otra vez.`, `I don't want that medicine because it gave me a lot of shaking last time.`, `A reasoned refusal based on experience. Respect it and discuss other options.`],
    [`Sí, acepto. Primero déjeme rezar un momento.`, `Yes, I accept. First let me pray for a moment.`, `Faith can be part of the process. Give time.`],
    [`Me quieren envenenar. Por eso no quiero nada.`, `They want to poison me. That's why I don't want anything.`, `A delusion driving the refusal affects appreciation. Document it and follow your state's law and your hospital's policy.`],
    [`¿Me van a encerrar? ¿Por cuánto tiempo?`, `Are you going to lock me up? For how long?`, `Give the legal time limit from your hospital's policy. Do not promise a date.`],
    [`¿Puedo llamar a un abogado?`, `Can I call a lawyer?`, `Yes. Help the patient reach the lawyer or patient advocate. Check your hospital's policy.`],
    [`Necesito un intérprete. No entiendo todo lo que me dicen.`, `I need an interpreter. I don't understand everything they tell me.`, `Stop and get a qualified interpreter before you continue.`],
    [`Está bien, me quedo. Pero quiero que me expliquen otra vez.`, `All right, I'll stay. But I want you to explain it to me again.`, `Repeat the information and give it in writing in Spanish if available.`]
  ],
  'grief': [
    [`Se murió mi mamá hace dos meses.`, `My mother died two months ago.`, `Let the patient tell it. Ask her name and what she was like.`],
    [`Fue de repente. No me pude despedir.`, `It was sudden. I couldn't say goodbye.`, `Common when the death is far away or sudden. Acknowledge the pain.`],
    [`No he podido dormir ni comer bien desde entonces.`, `I haven't been able to sleep or eat well since then.`, `Ask about weight, energy and mood. Consider depression if it persists.`],
    [`Sueño con ella todas las noches. A veces siento que está en la casa.`, `I dream about her every night. Sometimes I feel she's in the house.`, `Common in grief and often comforting. Ask whether it is comforting or frightening and screen for other psychotic symptoms.`],
    [`A veces la oigo que me llama, pero sé que no está.`, `Sometimes I hear her calling me, but I know she's not there.`, `Preserved insight and a brief experience fit grief. Ask about other symptoms.`],
    [`Hicimos el velorio y el rosario. Todavía estamos en el novenario.`, `We had the wake and the rosary. We are still in the novena.`, `The rituals support many families. Ask who is present.`],
    [`Le puse su foto, sus velas y su comida favorita en el altar.`, `I put her photo, her candles and her favorite food on the altar.`, `A healthy way of staying connected. Invite the patient to describe it.`],
    [`Me siento culpable. Debí haberla llevado al doctor antes.`, `I feel guilty. I should have taken her to the doctor earlier.`, `Listen first. Do not rush to reassure. Say that hindsight is clearer than what we knew at the time.`],
    [`Me cuesta ir a trabajar. Lloro a cada rato.`, `It's hard for me to go to work. I cry all the time.`, `Ask about function and time off. Screen for depression.`],
    [`Mi esposo y mi hermana me ayudan, y voy a la iglesia.`, `My husband and my sister help me, and I go to church.`, `Supports and protective factors. Document them.`],
    [`Hay días en que quisiera irme con ella.`, `There are days when I'd like to go with her.`, `Take this seriously. Ask directly about thoughts of suicide, plan, intent and means. Follow your risk protocol. 988 (oprima el 2) and 911.`],
    [`Sí, me gustaría volver. Gracias por escucharme.`, `Yes, I'd like to come back. Thank you for listening.`, `Book a specific date.`]
  ],
  'migration': [
    [`Llegué hace cinco años. Salí de mi pueblo porque no había trabajo.`, `I came five years ago. I left my town because there was no work.`, `Let the story unfold. Do not ask about papers.`],
    [`Dejé a mis hijos con mi mamá. Los extraño mucho.`, `I left my children with my mother. I miss them very much.`, `Separation is a major source of grief and guilt. Ask how often they speak.`],
    [`Mando dinero cada quincena. A veces me quedo sin nada para mí.`, `I send money every two weeks. Sometimes I'm left with nothing for myself.`, `Ask about meals, debt and worry.`],
    [`No quiero hablar del viaje.`, `I don't want to talk about the trip.`, `Respect it right away. Say that they can speak of it another day or never.`],
    [`Pasé cosas muy feas en el camino. Todavía tengo pesadillas.`, `Awful things happened to me on the way. I still have nightmares.`, `Do not push for details. Screen for PTSD symptoms and safety, and offer a trauma-informed referral.`],
    [`Trabajo doce horas y mi jefe me grita. No me atrevo a quejarme.`, `I work twelve hours and my boss yells at me. I don't dare complain.`, `Work stress and power imbalance. Ask about safety and unpaid wages. Offer social work or legal aid resources.`],
    [`Me da vergüenza hablar inglés. La gente se ríe.`, `I'm embarrassed to speak English. People laugh.`, `Language shame. Normalize it and offer an interpreter.`],
    [`Mis hijos me traducen todo. Siento que ya no soy yo quien manda en la casa.`, `My children translate everything for me. I feel I'm no longer the one in charge at home.`, `Role reversal strains parents. Offer a qualified interpreter so children do not translate.`],
    [`Una señora en la tienda me dijo que me regresara a mi país.`, `A woman in the store told me to go back to my country.`, `Acknowledge the hurt. Ask how it affected sleep and mood.`],
    [`Tengo miedo de que venga la migra. Ya casi no salgo de la casa.`, `I'm afraid immigration will come. I hardly leave the house anymore.`, `Fear and avoidance are real. Ask about sleep, panic and missed care. Do not ask about status.`],
    [`¿Esto va a llegar a migración? ¿Van a pedir mis papeles?`, `Will this go to immigration? Will they ask for my papers?`, `Answer truthfully about confidentiality and its limits. Check your clinic's policy. Do not ask for or record status.`],
    [`Gracias por no preguntarme eso. Me siento más tranquilo.`, `Thank you for not asking me that. I feel calmer.`, `Trust is built. Keep to it.`]
  ]
});
