/* Listening questions for the end-of-treatment review interviews of Yaneli and Valeria. Release 0.20.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Keys: eot-perinatal, eot-eating. Five questions per key.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { '<key>': [[question, [4 options], answerIndex, why], ...] })
   Questions, options and explanations are in English. Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'eot-perinatal': [
[`Why did Yaneli miss a session?`, [`Sofía had a fever`, `Óscar was working`, `She had no ride`, `She overslept`], 0, `She says she missed only once because Sofía woke up with a fever.`],
[`What does Yaneli say about the frightening thoughts now?`, [`They come every night`, `They are completely gone`, `One comes sometimes when she is short on sleep, and she lets it pass`, `They make her avoid the bath again`], 2, `She says that when she is very short on sleep one may come, and she lets it pass because it is not a plan.`],
[`What helps Yaneli sleep some nights?`, [`A sleeping pill from the pharmacy`, `Doña Chela takes the baby`, `Óscar stays home from work`, `Her sister sleeps over`], 1, `She says Doña Chela stays with the baby some nights so she sleeps a good while.`],
[`What worry does Yaneli ask about when she talks about the written plan?`, [`Whether the medicine will stop working`, `Whether Sofía will be healthy`, `Whether Óscar will lose his job`, `Whether it will happen again if she gets pregnant`], 3, `She asks whether it will happen again if she gets pregnant again.`],
[`What does Doña Chela sometimes make for Yaneli?`, [`Chicken soup`, `A cinnamon drink`, `Chamomile tea`, `A herbal bath`], 2, `She says Doña Chela sometimes makes her chamomile tea and asks whether that counts.`]
],
'eot-eating': [
[`What was hardest about the treatment for Doña Gloria?`, [`Driving to the clinic`, `Being firm without fighting`, `Talking with the school`, `Paying for the visits`], 1, `Her mother says the hardest part was being firm without fighting.`],
[`Where does Valeria now eat lunch with a friend?`, [`At her friend's house`, `At a restaurant`, `In the car`, `At school`], 3, `She says she can eat lunch at school with her friend.`],
[`What does Valeria say is still hard?`, [`Eating alone`, `Getting up for school`, `Falling asleep`, `Talking to her teachers`], 0, `She says she still feels guilty, compares herself with teammates and finds eating alone very hard.`],
[`What is Valeria allowed to do with her team now?`, [`Compete in every race`, `Only watch from the side`, `Light practice`, `Nothing until next year`], 2, `She says she does light practice because the doctor gave her the paper, and she cannot compete yet.`],
[`What warning sign will Doña Gloria watch for?`, [`Valeria sleeping all day`, `Valeria shutting herself away and not wanting to sit with them`, `Valeria quitting the team`, `Valeria's grades falling`], 1, `Her mother says she will watch for Valeria shutting herself away and not wanting to sit with the family.`]
]
});
