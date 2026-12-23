/* Listening questions for three admission MSE cases: Karla, Doña Carmen and Don Chuy. Release 0.17.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { 'mse-<case id>': [[question, [4 options], answerIndex, why], ...] })
   The conversation is built by the app from each case file (the clinician's usted questions and the patient's or family's answers).
   Questions, options and explanations are in English. The learner hears the whole conversation first and cannot see the text. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'mse-karla': [
[`What happened to Karla last night?`, [`She fainted at work`, `Her heart raced and she felt she was dying`, `She fell and hurt her head`, `She could not be woken up`], 1, `She says her heart was beating very fast, she felt she was dying and her aunt called 911.`],
[`Why did Karla first start taking the medicine?`, [`She had a cough that would not go away`, `She wanted to stay awake for work`, `She could not sleep because of her exams`, `A friend gave it to her`], 2, `She says it began because she could not sleep with the exams, and then she took it every day.`],
[`How does Karla say she feels right now?`, [`Ashamed and nervous`, `Angry and ready to leave`, `Calm and relieved`, `Sad and hopeless`], 0, `She says she feels ashamed and nervous, and her heart still feels strange.`],
[`What does Karla say keeps going around in her head all day?`, [`Her aunt's anger`, `Losing her job at the cafe`, `Her friends finding out`, `Finals and how she will sleep without the medicine`], 3, `She says she keeps thinking about finals and how she is going to sleep without it.`],
[`What does Karla answer when asked if she has thought about killing herself?`, [`Only on the night she came in`, `No, never, not even that night`, `Sometimes, but she has no plan`, `She prefers not to answer`], 1, `She says no, never, not that night either, and that it was not that.`]
],
'mse-dona-carmen': [
[`What does Rubén say his mother does at night?`, [`She turns on all the lights`, `She calls her sister on the phone`, `She gets up, packs a suitcase and says she is going to her mother's house in Jalisco`, `She sleeps all night without waking`], 2, `Rubén says she gets up at night, packs her suitcase and says she is going to her mother's house in Jalisco.`],
[`What does Doña Carmen say Paty makes disappear?`, [`Her purse and her money`, `Her glasses and her keys`, `Her medicine`, `Her sewing machine`], 0, `She says that girl, Paty, makes her purse disappear, and she keeps the money in the drawer of her sewing machine.`],
[`Where does Doña Carmen think she is?`, [`At her son's house`, `At church`, `At her mother's house`, `In her sewing shop`], 3, `She says she is in the shop, and asks where else she could be.`],
[`Why does Doña Carmen say she is worried?`, [`She has to leave because her mother is waiting for her`, `Her son is angry at her`, `She has a pain she cannot name`, `She lost her handbag`], 0, `She says she is worried because she has to go now and her mother is waiting for her.`],
[`What does Doña Carmen say when asked if life is worth living?`, [`She does not want to answer`, `She is tired of living`, `She wants to live many years`, `She does not know`], 2, `She says, God forbid, that she wants to live many years.`]
],
'mse-don-chuy': [
[`What does Lety say about her father yesterday?`, [`He was not eating`, `He had a fever`, `He was sleeping all day`, `He was fine, recognized her and chatted`], 3, `Lety says yesterday he was fine, even recognized her and chatted, and that since last night he has been like this.`],
[`What does Don Chuy say he sees at the window?`, [`Children`, `His compadre`, `Animals from the field`, `Shadows`], 0, `He says they are not spirits, they are children, and asks Lety if she cannot see them.`],
[`Where does Don Chuy think he is?`, [`At his daughter's house`, `In a cornfield in Michoacán`, `At a church`, `In a bus station`], 1, `He says he is in Michoacán, in the cornfield.`],
[`What day does Don Chuy say it is?`, [`Monday, a workday`, `Friday, payday`, `Sunday, so they must go to Mass`, `Saturday, market day`], 2, `He says today is Sunday and that they have to go to Mass.`],
[`What does Don Chuy answer when asked if he has thought about killing himself?`, [`No, no, no, God forbid`, `Not now, but he has before`, `He does not understand the question`, `He asks his daughter to answer`], 0, `He answers no, no, no, and says God forbid.`]
]
});
