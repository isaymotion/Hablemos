/* Listening questions for the 16 existing case simulations (case-* keys of dialogues). Release 0.15.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { '<key>': [[question, [4 options], answerIndex 0-3, why], ...] })
   Questions, options and explanations are in English. The learner hears the whole conversation first and cannot see the text.
   Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'case-mateo': [
[`Who does Mateo say is talking about him?`, [`His coworkers, at the warehouse`, `His mother, in the kitchen`, `The neighbors, through the wall`, `People on his phone`], 2, `He says the neighbors watch him and that he hears them through the wall.`],
[`What does Mateo say a coworker did to him?`, [`A trabajo, which he calls witchcraft`, `Stole money from him`, `Reported him to his boss`, `Followed him home`], 0, `He says a coworker did a trabajo on him, meaning witchcraft.`],
[`What do the voices tell Mateo to do?`, [`Leave the city`, `Stop eating`, `Call the police`, `Jump off the roof`], 3, `He says they tell him to jump off the roof, and that he will not do it, he thinks.`],
[`Where did Doña Rosa take Mateo first?`, [`To the emergency room`, `To a curandero`, `To a priest`, `To his family doctor`], 1, `She says she took him to a curandero first, who said someone had done him harm.`],
[`What does the clinician ask for at the start?`, [`To see the whole family together`, `To start with Doña Rosa alone`, `To speak with Mateo alone first`, `To phone Mateo's employer`], 2, `The clinician asks to speak with Mateo alone first and then with his mother.`]
],
'case-lupe': [
[`What does Lupe call her problem at the start?`, [`Her heart`, `Her nerves`, `A stomach illness`, `An old injury`], 1, `She says it is her nerves and that she cannot handle anything anymore.`],
[`When does Lupe say it started?`, [`Since she lost her job`, `Since her mother died`, `Since the holidays`, `Since her husband left`], 3, `She says it began when her husband left.`],
[`What did Lupe do last week?`, [`Took a handful of her sister's pills and then called her`, `Drove away from home for two days`, `Stopped going to work`, `Wrote a letter to her children`], 0, `She took a handful of her sister's pills, regretted it and called her sister.`],
[`Who keeps a pistol at the house?`, [`Her husband`, `Her sister`, `Her brother`, `Her neighbor`], 2, `She says her brother keeps a pistol at the house.`],
[`What does the clinician ask the family to do?`, [`Lupe stays alone for a week`, `Brother removes the pistol and sister keeps the medicines`, `Lupe moves to a hotel`, `Lupe hides the pills herself`], 1, `The clinician asks that her brother take the pistol away and her sister keep the medicines.`]
],
'case-brayan': [
[`How long has Brayan gone without sleep, according to Yadira?`, [`Two nights`, `Eight nights`, `A whole month`, `Five nights`], 3, `Yadira says he has not slept in five nights.`],
[`What did Brayan spend money on?`, [`A used car`, `A trip abroad`, `DJ equipment, about four thousand dollars`, `Rent for the whole year`], 2, `Yadira says he spent four thousand dollars on DJ equipment.`],
[`What does Brayan say about God?`, [`God is punishing him`, `God chose him to take music to the whole world`, `God told him to stop working`, `God wants him to rest`], 1, `He says God chose him to take music to the whole world.`],
[`What substance does Brayan admit to using?`, [`Crystal, a couple of times`, `Weed, every day`, `Alcohol, every night`, `Pills from a friend`], 0, `He says he used crystal a couple of times to keep going.`],
[`How does Brayan feel about taking medicine?`, [`He asks for pills right away`, `He is afraid of needles`, `He wants to ask his girlfriend`, `He says he is fine and does not need pills`], 3, `He says he is fine and does not need pills.`]
],
'case-don-chuy': [
[`What does Don Chuy say he sees?`, [`Children in the window`, `A dog in the room`, `His wife at the door`, `Birds on the bed`], 0, `He shouts that there are children in the window.`],
[`Where does Don Chuy think he is?`, [`At his daughter's house`, `In Michoacán, in the cornfield`, `At church`, `At a bus station`], 1, `He says he is in Michoacán, in the cornfield, and asks if his compadre has arrived.`],
[`When did the change begin, according to Lety?`, [`Two weeks ago, slowly`, `After he left the hospital`, `Last night; the day before he was fine`, `Three months ago`], 2, `Lety says that yesterday he was fine and that since last night he has been like this.`],
[`What does Lety say about his drinking and urinating?`, [`He drinks too much water`, `He has not eaten in a week`, `He refuses all medicine`, `He barely drinks water and complains when he urinates`], 3, `She says he barely drinks water and complains when he urinates.`],
[`What does the clinician ask Don Chuy to do?`, [`Say the days of the week backward, starting with Sunday`, `Count from one to a hundred`, `Repeat his address`, `Draw a clock`], 0, `The clinician asks him to say the days of the week backward, starting with Sunday.`]
],
'case-ramiro': [
[`What is Ramiro feeling when he talks?`, [`His chest hurts`, `He is freezing cold`, `His hands shake and he is sweating`, `His vision is blurred`], 2, `He says his hands shake, he is sweating and he needs a drink.`],
[`How much does Ramiro say he drinks a day?`, [`A case of beer`, `A glass of wine`, `A bottle of whiskey`, `A pint of tequila`], 3, `He says he drinks a pint of tequila a day.`],
[`When was his last drink?`, [`About two days ago`, `This morning`, `Last night`, `About a week ago`], 0, `He says his last drink was about two days ago.`],
[`What happened to Ramiro yesterday?`, [`He fell from a ladder`, `He had a seizure`, `He fainted at work`, `He had a car accident`], 1, `He says he had fits years ago and again yesterday, and it scared him a lot.`],
[`What does the clinician ask at the end?`, [`Whether he will go to jail`, `How much money he spends on alcohol`, `Whether his daughter drinks`, `How important it is to him, from 0 to 10, to stop drinking`], 3, `The clinician asks him to rate from 0 to 10 how important it is to stop drinking.`]
],
'case-agitated': [
[`What does Jorge say people are doing?`, [`Laughing at him on the bus`, `Following him and wanting to hurt him`, `Stealing his bag`, `Calling his family`], 1, `He shouts that they are following him and want to hurt him.`],
[`How long has Jorge gone without sleep?`, [`Days`, `One night`, `Only a few hours`, `He did not say`], 0, `He says he has gone days without sleeping and that his mouth is dry.`],
[`What does the clinician first offer him?`, [`A phone call`, `Something to eat`, `A walk outside`, `Water, or a quieter room`], 3, `The clinician offers water or a quieter room.`],
[`What does the officer ask?`, [`Whether he can leave`, `Whether to call his family`, `Whether they should hold him down together`, `Whether to take his name`], 2, `The officer asks if they should hold him down together, and the clinician says not yet.`],
[`What choice does the clinician offer at the end?`, [`A pill or a liquid medicine`, `A shot or a pill`, `Staying or leaving the hospital`, `Talking now or tomorrow`], 0, `The clinician asks if he prefers a pill or a liquid to help him calm down.`]
],
'case-yesenia': [
[`How did Yesenia's problem begin?`, [`A friend offered her pills at a party`, `She took her mother's medicine`, `A dentist gave her pills`, `She hurt her back at work and was given oxycodone`], 3, `She says she hurt her back at work, was given oxycodone, and moved to the blue pills when it ran out.`],
[`How does Yesenia use the blue pills?`, [`She injects them twice a day`, `She smokes them, six or seven a day`, `She swallows one at night`, `She snorts them on weekends`], 1, `She says she smokes them, about six or seven a day.`],
[`Who gave her Narcan during the overdose?`, [`A friend`, `Her mother`, `A neighbor`, `The ambulance crew`], 0, `She says her friend gave her Narcan and she woke up in the ambulance.`],
[`What does the clinician plan to give her today?`, [`A sleeping pill`, `A written warning`, `A naloxone nasal spray`, `A list of rehab centers`], 2, `The clinician says they will give her naloxone today, a nasal spray.`],
[`What numbers does Yesenia give for importance and confidence?`, [`Three for importance, eight for confidence`, `Eight for importance, three for confidence`, `Ten for both`, `Five for both`], 1, `She says an eight for importance, and a three for confidence.`]
],
'case-karla': [
[`Why did Karla start using the medicine?`, [`She could not sleep because of exams`, `She had a bad cold`, `Friends told her to try it`, `She was bored at work`], 0, `She says it started when she could not sleep because of exams.`],
[`How does Karla ask the clinician to speak to her?`, [`With usted`, `In English only`, `With tú`, `By her last name`], 2, `She asks for tú because usted makes her feel like she is in the principal's office.`],
[`What did Karla do to keep her aunt from noticing?`, [`Threw the boxes in the trash`, `Hid the boxes in her room`, `Kept them at work`, `Gave them to a friend`], 1, `She says she hid the boxes in her room so her aunt would not see them.`],
[`What happened one night?`, [`She fainted at school`, `She argued with her aunt`, `She lost her phone`, `Her heart beat very fast and her aunt called 911`], 3, `She says her heart was beating super fast, she felt she was dying, and her aunt called 911.`],
[`What numbers does Karla give for importance and confidence?`, [`Four for importance, seven for confidence`, `Nine for both`, `Seven for importance, four for confidence`, `Two for importance, five for confidence`], 2, `She says a seven for importance and about a four for confidence.`]
],
'case-dona-carmen': [
[`What does Doña Carmen think at the start?`, [`That she is at church`, `That she is at the sewing shop and her mother is waiting`, `That her son is late`, `That she is at the market`], 1, `She asks if this is the sewing shop and says she has to go because her mother is waiting.`],
[`Where was Doña Carmen found three nights ago?`, [`At the hospital door`, `At her sister's house`, `In the back yard`, `Two blocks from the house, at three in the morning`], 3, `Rubén says a neighbor found her two blocks from the house at three in the morning.`],
[`When did the forgetfulness start?`, [`Two months ago, suddenly`, `Last week`, `About four years ago, little by little`, `Ten years ago after a fall`], 2, `Rubén says it started about four years ago, little by little.`],
[`What does Doña Carmen say about her money?`, [`Her purse and money disappear and Paty takes them`, `She gave it to her son`, `She lost it at the bank`, `She hid it from thieves`], 0, `She says her purse and money keep disappearing and that Paty takes them.`],
[`What does Paty say she does every night?`, [`Gives Doña Carmen a pill`, `Sleeps by the door`, `Locks herself in her room`, `Sits up watching television`], 1, `Paty says she is so afraid Doña Carmen will go out that she sleeps by the door every night.`]
],
'case-nurse-admit': [
[`What does the nurse ask to check with Doña Rosa?`, [`Mateo's phone only`, `Mateo's wallet`, `The bag, as a routine check`, `Her purse`], 2, `The nurse asks to check the bag with her as a routine check for everyone's safety.`],
[`What does Mateo ask about his phone and mother?`, [`Whether they will take his phone and whether his mom can come`, `Whether he can go home tonight`, `Whether he can call his boss`, `Whether he can smoke`], 0, `He asks if the nurse will take his phone and if his mom can come to see him.`],
[`What does Mateo quietly ask the nurse?`, [`Whether she knows his doctor`, `Whether she is with the people from his work`, `Whether she is a student`, `Whether she can sing`], 1, `He asks if the nurse is with them too, the ones from his work.`],
[`What do the voices say right now?`, [`Someone is at the door`, `He must leave tonight`, `His mother is in danger`, `He is useless and should disappear`], 3, `He says he can hear them and they say he is useless and should disappear.`],
[`What should Mateo do if he is scared at night?`, [`Press the call button`, `Knock on the wall`, `Wait until morning`, `Call his mother`], 0, `The nurse tells him to press the call button and says there are nurses all night.`]
],
'case-nurse-meds': [
[`How does Brayan say he feels?`, [`Very tired and sad`, `Confused and afraid`, `Sick to his stomach`, `Amazing, with a thousand new mixes coming to him`], 3, `He says he feels amazing and that a thousand new mixes keep coming to him.`],
[`Why does Brayan say he will not take the medicine?`, [`He took it this morning`, `He says he is already cured`, `He is allergic to it`, `He wants a bigger dose`], 1, `He says no thanks, he is not taking it tonight because he is cured already.`],
[`Which side effects does Brayan describe?`, [`A rash and itching`, `Headache and blurry vision`, `Feeling slow, shaky hands, thirst and urinating a lot`, `Dizziness and a cough`], 2, `He says he feels slow, his hands shake, he is very thirsty and goes to the bathroom a lot.`],
[`What does Brayan not want again?`, [`Having blood drawn`, `Another injection in the arm`, `A visit from his girlfriend`, `A walk in the corridor`], 0, `He says he does not want them to stick him again to draw blood.`],
[`What does the nurse say she will do?`, [`Give him the medicine anyway`, `Call security`, `Wait until he falls asleep`, `Write down that he refused and tell the doctor`], 3, `The nurse says she will not pressure him and will write down that he did not take it and tell the doctor.`]
],
'case-nurse-night': [
[`What time is it, according to the nurse?`, [`About two in the morning`, `About midnight`, `About four in the morning`, `Early evening`], 0, `The nurse says it is about two in the morning.`],
[`What does Ramiro think he sees?`, [`His daughter at the door`, `Snakes on the floor`, `Bugs on the curtain and ants on his arms`, `A person in the corner`], 2, `He asks about bugs on the curtain and says he sees something moving and feels ants on his arms.`],
[`What does Ramiro say he wants to do?`, [`Walk to the bathroom`, `Call his boss`, `Eat something`, `Go home, because one little drink makes it go away`], 3, `He tries to get up and says he is going home, that one little drink and it goes away.`],
[`Who does Ramiro ask for?`, [`His brother`, `His daughter Marisol`, `His wife`, `His doctor`], 1, `He shouts that he wants Marisol, his daughter.`],
[`What does the nurse say she will do at the end?`, [`Wait until morning`, `Turn off the light`, `Call the doctor right now`, `Ask his daughter to come`], 2, `She says she is going to call the doctor right now and is staying with him.`]
],
'case-ocd': [
[`Who told Tomás to come to the clinic?`, [`His boss`, `His wife`, `His priest`, `His brother`], 1, `He says his wife told him to come.`],
[`Who is Tomás afraid of making sick?`, [`His baby niece`, `His wife`, `His coworkers`, `His mother`], 0, `He says he could pass something on, especially to his little niece, who is a baby.`],
[`About how much time a day do washing and changing take?`, [`About twenty minutes`, `One hour`, `Three hours or more`, `All day and all night`], 2, `He says altogether it is probably three hours or more.`],
[`What does he check before leaving home?`, [`His keys and wallet`, `The car tires`, `His phone and charger`, `The stove, the door locks and the windows`], 3, `He says he checks the stove, the door locks and the windows again and again.`],
[`What does Tomás ask Araceli every day?`, [`Whether she is tired`, `Whether it is okay`, `Whether he can stay home`, `Whether dinner is ready`], 1, `He says he asks Araceli every day, "Is it okay, right?"`]
],
'case-ptsd': [
[`Who told Marisela to come?`, [`Her husband`, `Her comadre`, `Her priest`, `Her doctor at the clinic`], 3, `She says her doctor at the clinic told her to come.`],
[`How long ago was the crash?`, [`Two weeks ago`, `Three months ago`, `Eight months ago`, `Two years ago`], 2, `She says the crash was eight months ago.`],
[`What sound makes her freeze in the office?`, [`Brakes screeching`, `A siren`, `A car horn`, `A door slamming`], 0, `Brakes screech outside, she freezes, and she says it is as if it is happening again.`],
[`What did her comadre say, and what did she do?`, [`Said it was stress, and she took a trip`, `Said it was susto, and she had a limpia`, `Said it was a curse, and she moved`, `Said it was nothing, and she waited`], 1, `She says her comadre calls it susto and that she had a limpia before coming.`],
[`What has Marisela stopped going to?`, [`Work`, `Her kids' games`, `The grocery store`, `Mass`], 3, `She says she stopped going to Mass because she feels God does not want to look at her.`]
],
'case-panic': [
[`How often has Daniel come to the emergency room?`, [`For the first time tonight`, `Every week`, `Twice in about a month and a half`, `Once a year`], 2, `He says it is the second time he has come in a month and a half.`],
[`About how long does it take to reach the worst?`, [`One minute`, `About ten minutes`, `Half an hour`, `Two hours`], 1, `He says in about ten minutes it reaches the worst, and in about an hour it slowly goes away.`],
[`What has Daniel started avoiding?`, [`The freeway`, `His brother's house`, `Driving at night`, `Coffee shops`], 0, `He says he does not get on the freeway anymore and takes the streets instead.`],
[`How many energy drinks does he drink a day?`, [`One`, `Six`, `None`, `About three`], 3, `He says he drinks about three energy drinks a day, plus coffee in the morning.`],
[`What does his mother call the attacks?`, [`Ataque de nervios`, `A heart problem`, `Susto`, `Bad luck`], 0, `He says his mom calls it an ataque de nervios, like the ones his aunt gets.`]
],
'case-camila': [
[`How long has Camila been out of school?`, [`Two weeks`, `Two months`, `Six months`, `One year`], 1, `Verónica says Camila has not gone to school for two months.`],
[`When does the stomachache go away?`, [`After lunch on school days`, `At night`, `It never goes away`, `On weekends, by noon`], 3, `Verónica says that on Saturdays and Sundays it goes away by noon.`],
[`What happened in science class?`, [`She failed a test`, `Her mind went blank during a presentation`, `She had a fight with a friend`, `She got sick and went home`], 1, `Camila says she had to give a presentation and her mind went blank.`],
[`Who made fun of Camila afterward?`, [`Her little brother`, `A teacher, in class`, `Two classmates, in the group chat`, `Her cousins, on the bus`], 2, `She says two classmates made fun of her in the group chat.`],
[`What may the clinician tell her mom?`, [`About the group chat`, `Everything she said`, `Nothing at all`, `About her wish not to wake up`], 0, `She says the clinician can tell her mom about the group chat.`]
]
});
