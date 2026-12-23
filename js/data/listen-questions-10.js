/* Listening questions for the case simulations grief, somatic and family-meeting (keys case-<id>). Release 0.17.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { '<key>': [[question, [4 options], answerIndex, why], ...] })
   Questions, options and explanations are in English. The learner hears each step's line and the best answer without seeing the text.
   Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'case-grief': [
[`How long ago did Doña Socorro's husband die?`, [`Two months ago`, `Eight months ago`, `Four months ago`, `One year ago`], 2, `She says her husband Lalo died four months ago, suddenly, of his heart.`],
[`What does she still do at the table?`, [`She sets his plate`, `She lights a candle for him`, `She keeps his coat on his chair`, `She cooks his favorite dish`], 0, `She says she keeps putting his plate on the table and cannot take it away.`],
[`What does she hear at night?`, [`Footsteps in the kitchen`, `Someone knocking at the door`, `A song on the radio`, `Her husband saying her name softly`], 3, `She hears Lalo's voice say "Socorro" very softly, and once she got up to look for him in the kitchen.`],
[`What does the doctor ask her clearly after she says she wants to go with him?`, [`Whether she sleeps through the night`, `Whether she thinks of taking her own life`, `Whether she wants to leave the house`, `Whether she has stopped praying`], 1, `The doctor asks in plain words whether she means that she thinks of taking her own life.`],
[`Who does she say needs her?`, [`Her daughter and two grandchildren`, `Her sister and three grandchildren`, `Her daughter and three grandchildren`, `Her son and her neighbors`], 2, `She says she has her daughter, her three grandchildren and her faith, and that they need her.`]
],
'case-somatic': [
[`How long has Don Fermín had the pain?`, [`Six months`, `One year`, `Three years`, `Two years`], 3, `He says his head has hurt almost every day for two years.`],
[`Where are his wife and children?`, [`In Guatemala`, `In Mexico`, `In another state`, `In El Salvador`], 0, `He says his wife and children are in Guatemala and he is here alone.`],
[`What does he do for his family?`, [`He visits them every month`, `He calls them every night`, `He sends them money every week`, `He brings them gifts at holidays`], 2, `He says he sends money to his family every week.`],
[`What does he say when the doctor asks about hurting himself?`, [`He refuses to answer`, `He does not think of hurting himself`, `He has thought about it once`, `He has thought about it often`], 1, `He says he does not think of hurting himself, not that.`],
[`How many times has he been to the emergency room this year?`, [`Twice`, `Three times`, `Five times`, `Four times`], 3, `He says he has already gone to the emergency room four times this year and loses a day of work each time.`]
],
'case-family-meeting': [
[`Why did Kevin stop the injection?`, [`It made him stiff and sleepy`, `It hurt where he got the shot`, `It was too expensive`, `His uncle told him to stop`], 0, `Kevin says the injection left him stiff and sleepy all day, and he felt fine.`],
[`What does Doña Maribel think she did wrong?`, [`She waited too long to call`, `She let him leave school`, `She overprotected him as a boy`, `She argued with his father`], 2, `She says she overprotected Kevin when he was a boy and wonders if it was her fault.`],
[`What does Tío Beto suggest?`, [`Moving Kevin to another city`, `A stay with relatives in Mexico`, `A different doctor`, `A curandero to give him a limpia`], 3, `He knows a curandero who could cleanse Kevin with a limpia, and he thinks Kevin might not need the injection after that.`],
[`What does Doña Maribel ask about the mota?`, [`Whether his friends gave it to him`, `Whether the mota made him sick`, `Whether mota is legal now`, `Whether mota is in his medicine`], 1, `She asks whether it was the mota's fault that Kevin got sick, because her comadre says it drives people crazy.`],
[`What does Don Arturo ask the doctor?`, [`How they can tell when Kevin is getting worse`, `How long Kevin will stay in the hospital`, `How much the injection costs`, `Who will drive Kevin to work`], 0, `He asks how the family will know when Kevin starts getting worse, because last time they noticed too late.`]
]
});
