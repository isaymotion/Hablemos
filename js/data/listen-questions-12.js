/* Listening questions for the end-of-treatment practice cases grief (Doña Socorro) and somatic (Don Fermín). Release 0.20.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { '<key>': [[question, [4 options], answerIndex, why], ...] })
   Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'eot-grief': [
[`What did Doña Socorro do with her husband's plate?`, [`She put it in the cupboard for special days`, `She gave it to her daughter`, `She still sets it at every meal`, `She placed it at his grave`], 0, `She says she put his plate away in the cupboard and takes it out on special days.`],
[`Which time of the week is still hard for her?`, [`Monday mornings`, `Sunday afternoons`, `Friday nights`, `Saturday evenings`], 1, `She says Sunday afternoons were their time for coffee.`],
[`What does she do on Fridays?`, [`Walks to the cemetery`, `Visits her daughter`, `Cooks at the parish`, `Sees her primary care doctor`], 2, `She says that on Fridays she cooks at the parish for people who have nothing.`],
[`When the doctor asks about thoughts of dying, what does she say about Lalo?`, [`She wants to join him soon`, `She no longer thinks about him`, `She dreams that he calls her to come`, `She will see him when God wills, not before`], 3, `She says she will see Lalo when God wills it, not before.`],
[`What does she drink at night?`, [`Coffee with milk`, `Chamomile tea`, `A glass of wine`, `A sleeping syrup`], 1, `She says she takes her chamomile tea at night and nothing from the pharmacy.`]
],
'eot-somatic': [
[`Why did Don Fermín miss two sessions?`, [`He had too much pain`, `He had work shifts`, `He had no ride`, `He went to the emergency room`], 1, `He says that twice he had a shift and could not get off.`],
[`What instrument does he play again?`, [`The guitar`, `The violin`, `The marimba`, `The drums`], 2, `He says he plays the marimba with the guys from church.`],
[`Which pain is still a problem after long shifts?`, [`His back`, `His head`, `His stomach`, `His knees`], 0, `He says his back hurts quite a bit after long shifts.`],
[`What does he buy at the store on hard weeks?`, [`A syrup to sleep`, `Vitamins`, `A tea for his nerves`, `Ibuprofen`], 3, `He says he buys ibuprofen for his back when the week is hard.`],
[`What will he do on Sunday to get help noticing warning signs?`, [`Go to the clinic`, `Tell his wife`, `Talk to his line boss`, `Call the social worker`], 1, `He says he will tell his wife on Sunday so that she asks him.`]
]
});
