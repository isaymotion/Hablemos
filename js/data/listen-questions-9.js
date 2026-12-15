/* Listening questions for the case simulations perinatal (Yaneli), eating (Valeria) and catatonia (Héctor). Release 0.15.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { 'case-<case id>': [[question, [4 options], answerIndex, why], ...] })
   Questions, options and explanations are in English. The learner hears the whole conversation first and cannot see the text.
   Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'case-perinatal': [
[`What does Doña Chela say will help Yaneli?`, [`A visit to the pharmacy`, `A trip to her family`, `Tea and rest`, `Going back to work`], 2, `Doña Chela says it is the cuarentena and that with a tea and some rest it will pass.`],
[`What does Yaneli do because of the frightening thoughts?`, [`She avoids bathing the baby alone and checks her breathing`, `She stops talking to her husband`, `She stays outside the house`, `She keeps the baby in her room all day`], 0, `Yaneli says she avoids bathing Sofía alone and checks many times that she is breathing.`],
[`What does Yaneli say about her sleep?`, [`She sleeps too much`, `She wakes up only at dawn`, `She has bad dreams every night`, `She lies awake even when the baby sleeps`], 3, `She says Sofía falls asleep and she stays awake looking at the ceiling.`],
[`Why is Yaneli afraid of taking pills?`, [`She is afraid of getting used to them`, `She is breastfeeding and fears hurting the baby`, `Her mother-in-law forbids them`, `She had a bad reaction before`], 1, `She says she is breastfeeding and is afraid of hurting the baby.`],
[`After Yaneli says she has no urge to hurt the baby and hears no voices, what does the doctor ask about next?`, [`Her plans for going back to work`, `Her husband's night shifts`, `Whether she has thought of hurting herself`, `What she eats each day`], 2, `The doctor says "now I'll ask about you" and asks whether she has thought about hurting herself or that it would be better not to be here.`]
],
'case-eating': [
[`What did Doña Gloria find yesterday?`, [`Valeria's lunch in the trash`, `Valeria crying in the bathroom`, `Valeria asleep at her desk`, `Valeria running at night`], 1, `Doña Gloria says she found her daughter crying in the bathroom yesterday.`],
[`How does Valeria describe her own eating?`, [`She says she eats only at school`, `She says her mother cooks too much`, `She says a doctor put her on a diet`, `She says she is fine and just eats healthy`], 3, `Valeria says she is fine, she just eats healthy, and her mother exaggerates.`],
[`What does Valeria say about her period?`, [`It has not come for several months, and she thinks it is normal for runners`, `It is heavier than before`, `It started again last week`, `It is irregular, but only since the summer`], 0, `She says it has not come for several months but that this happens to girls who run.`],
[`How does Valeria say she feels when she eats?`, [`Proud and calm`, `Sleepy and heavy`, `Guilty and afraid of losing control`, `Sick to her stomach`], 2, `She says she feels guilty when she eats and that if she lets herself go, she will lose control.`],
[`What does the doctor say must happen first?`, [`A check of her health, with vital signs and some tests`, `Taking her off the team today`, `A meeting with her teacher`, `A change of school`], 0, `The doctor says the first thing is to check her health, her vital signs and some tests.`]
],
'case-catatonia': [
[`How long has Héctor barely moved or spoken?`, [`Three days`, `Two weeks`, `One month`, `Since yesterday`], 0, `Yolanda says her brother has gone three days with almost no movement or speech.`],
[`What did Héctor say to his sister three weeks ago?`, [`That he wanted to go home to his family`, `That he was no good for anything anymore`, `That he was afraid of his boss`, `That he was tired of cooking`], 1, `Yolanda says that three weeks ago he told her "ya no sirvo para nada".`],
[`What does Yolanda say about his medicine?`, [`He takes it every night`, `He never took any medicine`, `He changed to a stronger one`, `He took a pill for his mood and stopped it some time ago`], 3, `She says he took a pill for his mood, but he stopped it some time ago.`],
[`What happened to Yolanda's uncle?`, [`He stopped eating for a week`, `He had an infection in the blood`, `He fell and hit his head`, `He needed an operation`], 1, `Yolanda says her uncle had something similar and it was an infection in his blood.`],
[`What does the doctor ask Héctor to do if he can hear her?`, [`Open his eyes wide`, `Say his name`, `Squeeze her hand`, `Lower his arm`], 2, `The doctor says that if he hears her, he should squeeze her hand.`]
]
});
