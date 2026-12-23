/* Listening questions for the 22 practice-case interviews (admission MSE, discharge and end-of-treatment). Release 0.17.0.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Keys: mse-mateo, mse-brayan, mse-lupe, mse-ramiro, mse-yesenia, mse-ocd, mse-ptsd, mse-panic, mse-camila,
   dis-mateo, dis-lupe, dis-brayan, dis-ramiro, dis-yesenia, dis-karla, dis-dona-carmen, dis-don-chuy, dis-panic,
   eot-ocd, eot-ptsd, eot-panic, eot-camila. Five questions per key.
   Shape: window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, { '<key>': [[question, [4 options], answerIndex, why], ...] })
   Questions, options and explanations are in English. The learner hears the whole interview first and cannot see the text.
   Ids are permanent: append only after release. */
window.LISTEN_Q = Object.assign(window.LISTEN_Q || {}, {
'mse-mateo': [
[`Where did Mateo's mother take him before she brought him to the hospital?`, [`To church`, `To a curandero`, `To the police`, `To his boss`], 1, `His mother says she took him to a curandero, who told her it was a trabajo.`],
[`What did Mateo do at home because of the neighbors?`, [`He moved to another room`, `He stopped going to work`, `He put the dresser against the door`, `He covered the windows`], 2, `He says he put the dresser against the door because the neighbors talk about him through the wall.`],
[`What do the voices say to Mateo?`, [`That he must go to work`, `That his mother is in danger`, `That he has won money`, `That he is a burden and should disappear`], 3, `He says the voices tell him he is a burden and that he should disappear.`],
[`What does Mateo say about the food at home?`, [`He would rather eat what he buys himself`, `He only eats late at night`, `He eats everything his mother cooks`, `He refuses all food`], 0, `He says he is not sure about the food at home and prefers to eat what he buys himself.`],
[`What does Mateo say when the doctor asks about killing himself?`, [`Yes, and he has a plan`, `No, he only wants the voices to be quiet`, `Yes, but he has no plan`, `He does not want to answer`], 1, `He says no and explains that he just wants the voices to be quiet.`]
],
'mse-brayan': [
[`How many nights has Brayan gone without sleep, according to Yadira?`, [`Two`, `Three`, `Five`, `Seven`], 2, `Yadira says he has not slept in five nights and will not stop talking.`],
[`How much did Brayan spend on equipment?`, [`Four thousand dollars`, `Four hundred dollars`, `Fourteen hundred dollars`, `Forty thousand dollars`], 0, `He says he spent four thousand dollars and that it was worth every cent.`],
[`How fast does Brayan say he drove yesterday?`, [`Fifty miles an hour`, `Seventy miles an hour`, `Ninety miles an hour`, `A hundred miles an hour`], 3, `He says yesterday he was driving at a hundred miles an hour and did not get a scratch.`],
[`How does Brayan describe it when God speaks to him?`, [`A loud voice in the car`, `A vibration or a message, not a voice`, `A whisper from the wall`, `Music from the speakers`], 1, `He says it is not a voice but more like a vibration, a message.`],
[`What would Brayan do if he smelled smoke in a crowded theater?`, [`Leave with everyone else`, `Call the fire department`, `Stay and play music to calm people`, `Look for the manager`], 2, `He says he would stay and play music to calm people.`]
],
'mse-lupe': [
[`Whose pills did Lupe take?`, [`Her husband's`, `Her sister's`, `Her doctor's`, `Her neighbor's`], 1, `Lupe says she took her sister's pills, regretted it and called her.`],
[`What does Lupe say her own thought tells her?`, [`That she is a bad mother`, `That her husband will come back`, `That she should call her sister`, `That she is going crazy`], 0, `She says she does not hear voices, but her own thought tells her she is a bad mother.`],
[`What does Lupe think is causing her problem?`, [`Too much work`, `A medical problem`, `Her nerves and God testing her`, `A curse from a neighbor`], 2, `She says it is her nerves and that God is testing her, while her sister says it is depression.`],
[`Where does Lupe say she feels safer?`, [`At home alone`, `At her job`, `At church`, `Here, with her sister close`], 3, `She says here, with her sister close, she feels safer.`],
[`Why is Lupe willing to try medicine?`, [`For her husband`, `For her children`, `For her job`, `For her sister`], 1, `She says she does not know, but she wants to try for her children.`]
],
'mse-ramiro': [
[`What happened to Ramiro yesterday?`, [`He fell off a ladder`, `He had a seizure`, `He crashed his truck`, `He fainted at church`], 1, `His daughter says he had a seizure yesterday, and he says he had a fit.`],
[`How long had Ramiro gone without drinking before the fit?`, [`Two days`, `Two weeks`, `Two hours`, `Two months`], 0, `He says he had gone two days without drinking when he had the fit.`],
[`What does Ramiro say he drank?`, [`Beer`, `Wine`, `Whiskey`, `Tequila`], 3, `He says it is the tequila that got through the work and then beat him.`],
[`How does Ramiro describe himself in front of his daughter Marisol?`, [`A failure who let her down`, `A proud father`, `A strict father`, `An angry man`], 0, `He says he let Marisol down and his whole family, and that he is a failure.`],
[`What does Ramiro say about waking up?`, [`He wakes up too early`, `He is afraid of falling asleep`, `At night he sometimes thinks it would be better not to wake up`, `He sleeps well now`], 2, `He says that sometimes at night he thinks it would be better not to wake up.`]
],
'mse-yesenia': [
[`Who gave Yesenia Narcan?`, [`Her mother`, `Her friend`, `A paramedic`, `Her neighbor`], 1, `She says her friend gave her Narcan and she woke up in the ambulance.`],
[`What does Yesenia say started her problem?`, [`The back pain and the doctor's pills`, `A party with friends`, `Losing her job`, `A breakup`], 0, `She says it was the back pain, the doctor's pills, and then other things she does not want to tell.`],
[`How does Yesenia describe the overdose?`, [`She wanted to die`, `A friend forced her`, `It was an accident`, `She does not remember and does not care`], 2, `She says she did not want to die and that it was an accident.`],
[`What is Yesenia afraid of about medicine?`, [`That it will make her sleep all day`, `That it will be too expensive`, `That it will not work`, `That they will leave her with nothing`], 3, `She says she is afraid they will leave her with nothing.`],
[`Why does Yesenia ask to walk during the interview?`, [`Her legs ache and she cannot stand to sit`, `Her head hurts`, `Her stomach hurts`, `She is cold and shivering`], 0, `She says her legs ache and she cannot stand to sit.`]
],
'mse-ocd': [
[`How long has Tomás had these problems?`, [`Six months`, `One year`, `About two years`, `Five years`], 2, `He says that for about two years he has felt he has germs on his hands.`],
[`What does Tomás do as soon as he gets home?`, [`Takes a long shower`, `Changes all his clothes`, `Cleans the kitchen`, `Calls his wife`], 1, `He says as soon as he gets home he changes all his clothes.`],
[`What does Tomás check before leaving the house?`, [`The stove, the locks and the windows`, `The car and the gas tank`, `His phone and his email`, `The doors of the garage`], 0, `He says he checks the stove, the locks and the windows many times.`],
[`Who says Tomás's problem is nervios?`, [`His wife`, `His boss`, `His brother`, `His mother`], 3, `He says his mom says it is nervios.`],
[`What is Tomás afraid of?`, [`Being attacked`, `Losing his job`, `Passing something on and making someone sick`, `Being robbed`], 2, `He says he is afraid he will pass something on to someone and that person will get sick.`]
],
'mse-ptsd': [
[`How long ago was the crash?`, [`Eight weeks`, `Eight months`, `Eighteen months`, `Eight years`], 1, `Marisela says the crash was eight months ago on the freeway.`],
[`What does Marisela's comadre call what happened to her?`, [`Susto`, `Mal de ojo`, `Empacho`, `Coraje`], 0, `She says her comadre talks about susto, that her spirit left her with the impact.`],
[`What did the police say about the crash?`, [`That the road was to blame`, `That it was her fault`, `That it was not her fault`, `That they were still investigating`], 2, `She says the police said it was not her fault, but her heart does not listen.`],
[`How did Marisela come to the clinic?`, [`Her husband brought her`, `Her comadre took her`, `Her kids made the appointment`, `Her doctor suggested it and she came alone`], 3, `She says nobody brought her: her doctor suggested it and she came by herself.`],
[`What does Marisela say she does with her kids?`, [`She yells at them over anything`, `She hides from them`, `She sends them to her mother`, `She ignores them`], 0, `She says she sometimes yells at her kids over anything and then feels terrible.`]
],
'mse-panic': [
[`Where was Daniel when the attack began?`, [`At work`, `In the supermarket`, `On the freeway`, `At home`], 1, `He says he was in the supermarket, full of people, when his heart began to pound.`],
[`How long did the attack last?`, [`Five minutes`, `Ten minutes`, `About an hour`, `All night`], 2, `He says it slowly went away in about an hour.`],
[`What does Daniel's mother call his attacks?`, [`Ataque de nervios`, `Susto`, `Mal de ojo`, `Coraje`], 0, `He says his mom says it is an ataque de nervios.`],
[`What was Daniel drinking a lot of?`, [`Coffee`, `Soda`, `Beer`, `Energy drinks`], 3, `He says he was drinking a lot of energy drinks, and he thinks they played a part.`],
[`Who brought Daniel to the hospital?`, [`His mother`, `His brother`, `A coworker`, `An ambulance`], 1, `He says his brother brought him and that his mom does not know.`]
],
'mse-camila': [
[`How long has Camila been out of school?`, [`Two weeks`, `Two months`, `Six months`, `A year`], 1, `Her mother says Camila has not gone to school for two months.`],
[`In which class did the presentation happen?`, [`Math`, `English`, `Science`, `History`], 2, `Camila says it was in science class that her mind went blank.`],
[`What did two classmates do afterwards?`, [`They made fun of her in the group chat`, `They pushed her in the hallway`, `They took her phone`, `They wrote on her locker`], 0, `She says two classmates made fun of her in the group chat.`],
[`What does Camila say about wanting to die?`, [`She wants to die`, `She has a plan`, `Sometimes she wishes she would not wake up, but she does not want to die`, `She has hurt herself before`], 2, `She says she sometimes thinks she wishes she would not wake up, but it is not that she wants to die.`],
[`What does Camila ask about medicine?`, [`Whether it would make her sleepy`, `Whether her mother must agree`, `Whether it is addictive`, `Whether it would make her less scared at school`], 3, `She asks whether a medicine would make her less scared at school.`]
],
'dis-mateo': [
[`What does Mateo plan to ask his boss?`, [`To give him a new job as a driver`, `To take him back at the warehouse, even part-time`, `To pay him for the weeks off`, `To move him to another city`], 1, `He says he will talk with his boss to see if he takes him back at the warehouse, even part-time.`],
[`Which activities does Mateo enjoy on the unit?`, [`Painting and cards`, `Soccer and chess`, `Music and walking`, `Dominoes and the basketball court`], 3, `He says he likes dominoes and the basketball court.`],
[`Where was Mateo born?`, [`Jalisco`, `Puebla`, `Michoacán`, `Oaxaca`], 1, `He says he was born in Puebla but came when he was little.`],
[`What side effect does Mateo mention?`, [`Stiffness in his arms`, `Dry mouth`, `Restless legs`, `Shaking hands`], 2, `He says at first his legs felt restless, like he could not sit still, and it is mostly in the afternoon now.`],
[`Who will keep Mateo's pills and give them to him?`, [`His mother`, `Himself`, `His boss`, `A nurse`], 0, `His mother says she keeps the pills and gives them to him every night.`]
],
'dis-lupe': [
[`Where will Lupe stay for the first few weeks?`, [`With her sister`, `With her brother`, `At the hotel`, `Alone at home`], 0, `She says she is going to stay with her sister for a few weeks.`],
[`Which activity did Lupe like on the unit?`, [`Cooking`, `The painting class`, `Singing`, `Yoga`], 1, `She says she liked the painting class.`],
[`Where was Lupe born?`, [`Jalisco`, `Michoacán`, `Zacatecas`, `Durango`], 2, `She says she was born in Zacatecas.`],
[`When does Lupe wake up in the night?`, [`At midnight`, `At five in the morning`, `At two in the morning`, `At three in the morning`], 3, `She says she wakes up at three in the morning and starts thinking.`],
[`What will Lupe do at night if the bad thoughts come back?`, [`Call 988 and press 2 for Spanish`, `Wait until morning`, `Go to church`, `Take a walk`], 0, `She says that at night she calls 988 and presses 2 to talk in Spanish.`]
],
'dis-brayan': [
[`What does Brayan want to open in about two months?`, [`A club`, `A record store`, `A studio of his own`, `A music school`], 2, `He says he wants to open his own studio in about two months and is looking into a loan.`],
[`At what time does Brayan wake up with a thousand ideas?`, [`At two`, `At four`, `At six`, `At midnight`], 1, `He says he wakes up at four with a thousand ideas and cannot go back to sleep.`],
[`Why does Brayan say he will not take his medicine?`, [`It makes him sleepy`, `It tastes bad`, `It is too expensive`, `It makes his hands shake`], 3, `He says that if he feels good he will not take it, because it makes his hands shake.`],
[`What does Brayan say about paying for his medicines?`, [`He does not have insurance`, `His girlfriend will pay`, `The clinic gives them free`, `His uncle will pay`], 0, `He says he does not know where he will get them and that he does not have insurance.`],
[`What is Yadira afraid will happen?`, [`That he will leave her`, `That he will lose his car`, `That he will stop the lithium and go back to those friends`, `That he will sell his equipment`], 2, `Yadira says she is afraid he will stop the lithium and go back with those friends.`]
],
'dis-ramiro': [
[`Where did Ramiro fall before going to the ER?`, [`At home`, `At the work site`, `At church`, `In the car`], 1, `He says one morning he fell at the work site, shaking and unable to stop.`],
[`Where will Ramiro stay first?`, [`With his daughter for a few days`, `With his AA sponsor`, `Back at his own apartment`, `At a friend's place`], 0, `He says he is going to his daughter's for a few days, then to the clinic and the AA meetings.`],
[`Where was Ramiro born?`, [`Zacatecas`, `Guerrero`, `Jalisco`, `Michoacán, on a ranch near Zamora`], 3, `He says he was born in Michoacán, on a ranch near Zamora.`],
[`When will Ramiro take his pill?`, [`At night`, `At lunch`, `In the morning with breakfast`, `Only on weekends`], 2, `He says naltrexone is one pill in the morning with breakfast.`],
[`What did Ramiro see during his first days on the unit?`, [`Shadows in the hall`, `Bugs on the wall`, `His late father`, `Animals in the window`], 1, `He says that in the first days he seemed to see bugs on the wall, but that was the withdrawal.`]
],
'dis-yesenia': [
[`What was Yesenia first given for her back?`, [`Oxycodone`, `A sleeping pill`, `Her mother's medicine`, `Pain shots`], 0, `She says she hurt her back at work and they gave her oxycodone.`],
[`When is Yesenia's clinic visit?`, [`Tomorrow`, `Wednesday`, `Friday`, `Monday`], 3, `She says she will stay with her mom and kids this week and go to the clinic on Monday.`],
[`Where was Yesenia born?`, [`Los Angeles`, `Fresno`, `Sacramento`, `Tijuana`], 1, `She says she was born in Fresno, here in California.`],
[`How does Yesenia take her medicine?`, [`She swallows a pill with water`, `She chews a tablet`, `She puts a film under her tongue and lets it dissolve`, `She wears a patch`], 2, `She says she puts the film under her tongue and lets it dissolve, without swallowing or talking.`],
[`Who has learned how to use Narcan?`, [`Her friend`, `Her mother`, `Her boss`, `Her children's teacher`], 1, `Her mother says she already learned how to use the Narcan.`]
],
'dis-karla': [
[`What is Karla afraid of?`, [`Losing her job`, `That her aunt will be angry`, `That when finals come she will want to take it again`, `That her friends will leave her`], 2, `She says she is afraid that when finals come she will want to take it again.`],
[`When is Karla's school counseling visit?`, [`Wednesday`, `Monday`, `Friday`, `Tuesday`], 0, `She says she will go to the Monday appointment and to counseling at school on Wednesday.`],
[`Which group did Karla like on the unit?`, [`The music group`, `The art group`, `The writing group`, `The yoga group`], 1, `She says she liked the art group.`],
[`What did Tía Norma do at home?`, [`Threw out all the medicines`, `Hid Karla's phone`, `Moved Karla to her own house`, `Locked up the household medicines and took the boxes out of Karla's room`], 3, `Her aunt says she put the household medicines in a place that locks and took the boxes out of Karla's room.`],
[`What will Karla do if she gets a cough or a cold?`, [`Buy the same thing again`, `Ask a friend`, `Ask the clinic or the pharmacist first`, `Wait quietly`], 2, `She says she will not buy anything on her own and will ask the clinic or the pharmacist first.`]
],
'dis-dona-carmen': [
[`What did Doña Carmen sew for the neighborhood?`, [`Wedding and quinceañera dresses`, `School uniforms`, `Curtains`, `Baby clothes`], 0, `She says she used to sew wedding dresses and quinceañera dresses for the whole neighborhood.`],
[`Which activities does Doña Carmen like on the unit?`, [`Cards and painting`, `Gardening and prayer`, `Bingo`, `The morning exercise and singing`], 3, `She says she likes the morning exercise and when they sing.`],
[`What does Doña Carmen say goes missing?`, [`Her glasses`, `Her purse`, `Her keys`, `Her sewing machine`], 1, `She says her purse suddenly goes missing and asks if someone takes it.`],
[`Where was Doña Carmen born?`, [`Michoacán`, `Zacatecas`, `Jalisco`, `Guanajuato`], 2, `She says she was born in Jalisco, on a little ranch.`],
[`How often will Doña Carmen go to the adult day program?`, [`Three days a week`, `Every day`, `Twice a week`, `Only on weekends`], 0, `Paty says they arranged an adult day program, three days a week.`]
],
'dis-don-chuy': [
[`What did Don Chuy shout during the first nights?`, [`That there was a fire in the hall`, `That there were children in the window`, `That his wife was at the door`, `That there were dogs in the yard`], 1, `His daughter says he shouted that there were children in the window.`],
[`Where will Don Chuy stay after discharge?`, [`With his daughter`, `With his son`, `Alone at home`, `In a care home`], 0, `He says he will stay with his daughter for two weeks.`],
[`How many more days must he take the infection pill?`, [`Ten`, `One`, `Two`, `Thirty`], 2, `He says the infection pill is for two more days.`],
[`What does Don Chuy like to do on the unit?`, [`Play cards`, `Watch television`, `Walk in the garden`, `Read the paper in the day room`], 3, `He says he likes reading the paper in the day room.`],
[`What will Don Chuy do with the sleeping pills he has at home?`, [`Throw them away`, `Give them to his daughter to keep`, `Take half a pill`, `Return them to the pharmacy`], 1, `He says he will give the ones he has left at home to his daughter to keep.`]
],
'dis-panic': [
[`When is Daniel's clinic appointment?`, [`Tuesday`, `Thursday`, `Friday`, `Sunday`], 0, `He says that tonight he is going home and on Tuesday he goes to the clinic.`],
[`Who is taking Daniel home?`, [`His mother`, `His brother`, `A friend`, `A taxi`], 1, `He says his brother is taking him home.`],
[`Where was Daniel born?`, [`Tijuana`, `Guadalajara`, `Sacramento`, `Fresno`], 3, `He says he was born in Fresno and his mom still lives there.`],
[`What does Daniel plan to do about energy drinks and coffee?`, [`Stop all at once`, `Switch only to soda`, `Cut down little by little`, `Keep drinking the same`], 2, `He says he will cut down the energy drinks and coffee little by little.`],
[`When will Daniel call 911?`, [`Every time his heart pounds`, `With a chest pain different from the usual or if he feels faint`, `When he cannot sleep`, `When he is stressed at work`], 1, `He says he calls 911 for a chest pain different from the usual or if he feels like he will faint.`]
],
'eot-ocd': [
[`How many sessions did Tomás come to?`, [`Eight`, `Ten`, `Sixteen`, `Twenty`], 2, `He says he came to all sixteen and did not miss one.`],
[`What was hardest at the start of treatment?`, [`Touching a door handle without washing`, `Skipping a shower`, `Talking to his boss`, `Leaving the stove on`], 0, `He says the first time he touched a door handle and did not wash, he was really scared.`],
[`How does Tomás rate his problem from first visit to now?`, [`From eight to four`, `From seven to one`, `From nine to five`, `From nine to two`], 3, `He says at first it was a nine and now it is about a two.`],
[`When does Tomás still feel the urge to check?`, [`On holidays`, `When payroll closes at the end of the month`, `Before family visits`, `At night`], 1, `He says that when payroll closes at the end of the month he still gets the urge to check.`],
[`What does Tomás do on Sundays now?`, [`Goes to Mass`, `Visits his mother`, `Goes to his sister's house with Araceli`, `Watches soccer`], 2, `He says Araceli and he go to his sister's house on Sundays again.`]
],
'eot-ptsd': [
[`How many sessions did Marisela attend?`, [`Ten`, `Twelve`, `Eight`, `Sixteen`], 1, `She says she came to all twelve sessions.`],
[`What helps Marisela when a noise makes her jump?`, [`Putting her feet on the floor and counting three things she can see`, `Listening to loud music`, `Taking a short walk`, `Calling her comadre`], 0, `She says she puts her feet on the floor and counts three things she can see.`],
[`How often does Marisela have bad dreams now?`, [`Every night`, `Once a week`, `About once a month`, `Never`], 2, `She says that before it was several times a week and now it is about once a month.`],
[`What does Marisela still avoid?`, [`The bridge near her house`, `The clinic parking lot`, `Her old street`, `The freeway interchange where the crash happened`], 3, `She says she still avoids the freeway interchange where the crash happened.`],
[`When might the bad dreams come back?`, [`At Christmas`, `On her birthday`, `When it is a year since the crash`, `When school starts`], 2, `She says that if the dreams come back when it is a year since the crash, she will get in touch.`]
],
'eot-panic': [
[`How many sessions did Daniel attend?`, [`Six`, `Eight`, `Ten`, `Twelve`], 2, `He says he came to all ten.`],
[`What helped Daniel most?`, [`Making his heart pound on purpose and waiting for it to come down`, `Avoiding crowded stores`, `Drinking strong coffee`, `Bringing his mother along`], 0, `He says making his heart pound on purpose showed him his heart can pound hard and he does not die.`],
[`How many energy drinks does Daniel have now?`, [`Three a day`, `One a day`, `Two a week`, `One a week or none`], 3, `He says he has cut down to one a week, or none.`],
[`Which event did Daniel go to last month?`, [`A wedding`, `His cousin's quinceañera`, `A baptism`, `A concert`], 1, `He says last month he went to his cousin's quinceañera.`],
[`What would be one first sign that the panic is coming back?`, [`Noticing where the exits are again`, `Sleeping too much`, `Spending too much money`, `Skipping meals`], 0, `He says if he starts noticing where the exits are again, that would be a sign.`]
],
'eot-camila': [
[`How many sessions did Camila attend?`, [`Four`, `Six`, `Eight`, `Twelve`], 2, `She says she came to all eight.`],
[`How many days a week does Camila go to school now?`, [`Five`, `Three`, `Two`, `One`], 1, `She says she goes to school three days a week and stays home the other two.`],
[`What still scares Camila a lot?`, [`Giving a presentation`, `Taking tests`, `Riding the bus`, `Eating at lunch`], 0, `She says giving the presentation still scares her a lot.`],
[`Where did Camila meet the friend she has started talking with?`, [`In math class`, `On the soccer team`, `In her neighborhood`, `In her art class`], 3, `She says she has started talking a bit with a friend from her art class.`],
[`What will Verónica do if the stomachache mornings return?`, [`Keep Camila home for a week`, `Ask her about it without scolding`, `Call the teacher`, `Take her to the ER`], 1, `Her mother says she will not scold her but will ask her about it.`]
]
});
