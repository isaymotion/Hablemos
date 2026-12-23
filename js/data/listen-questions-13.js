/* Listening questions for the discharge cases catatonia (Héctor) and family-meeting (Kevin). Release 0.20.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { '<key>': [[question, [4 options], answerIndex, why], ...] })
   Questions, options and explanations are in English. The learner hears the whole interview first and cannot see the text.
   Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'dis-catatonia': [
[`What did Héctor hear his sister talking about while he could not move?`, [`His job`, `The rent`, `Their mother`, `The hospital bill`], 2, `He says he heard everything, including his sister talking to him about their mother.`],
[`What will Héctor do if the bad thoughts come back?`, [`Tell Yolanda right away and call 988 or go to the ER`, `Wait until his next appointment`, `Take an extra pill and sleep`, `Go back to work to keep busy`], 0, `He says he will tell Yolanda right away, before he goes quiet, and call 988 or go to the emergency room.`],
[`Why did Héctor stop his medicine last time?`, [`It cost too much`, `It made him sleepy`, `His sister told him to`, `He already felt well`], 3, `He says he felt fine and stopped it, and that he learned the hard way.`],
[`Where will Héctor stay after discharge?`, [`Alone at his apartment`, `At his sister's house for a month`, `With his mother`, `With a coworker`], 1, `He says he is going to Yolanda's for a month.`],
[`Which change would make Yolanda take him to the ER the same day?`, [`He sleeps a little later`, `He asks to cook dinner`, `He talks less each day and will not eat or drink`, `He complains about the food`], 2, `She lists talking less, moving slowly, staying in one position and not eating or drinking.`]
],
'dis-family-meeting': [
[`What does Kevin say about the voices now?`, [`They are gone completely`, `They come once in a while, faintly, with no orders`, `They are louder at night every day`, `They tell him to leave home`], 1, `He says they come only once in a while, quietly, and do not tell him to do anything.`],
[`What did Kevin first think he would do with the tablets?`, [`Stop them today because he got the shot`, `Take two a day`, `Keep them for a year`, `Give them to his mother`], 0, `He first says that since he had the injection he stops the pills today, and it is explained again.`],
[`Which drug does Kevin expect will be the problem with his friends?`, [`Meth`, `Alcohol`, `Pills`, `Marijuana`], 3, `He says the issue will be mota, because his friends smoke.`],
[`What did Don Arturo do when he saw Kevin lying down?`, [`He scolded him`, `He called the clinic`, `He held back and asked for help with the car`, `He left the house`], 2, `He says he held back and just asked Kevin to help him with the car.`],
[`Who offers to drive Kevin to his injection?`, [`His mother`, `His father`, `A friend from the music group`, `His uncle, Tío Beto`], 3, `Tío Beto says he will take him for the shot.`]
]
});
