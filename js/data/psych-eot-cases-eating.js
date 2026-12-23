/* End-of-treatment (planned review) practice case: Valeria (anorexia nervosa, restricting type, family-based treatment). Appends to window.PSYCH_EOT_CASES.
   Hablemos (Spanish). STATUS: DRAFT FOR REVIEW by a native Spanish-speaking clinician.
   Field names stay `tl`, `f`, `c` for engine compatibility elsewhere; patient answers are Spanish first, English second, and an optional third element names the speaker when it is not the patient (her mother, Doña Gloria).
   The clinician speaks tú to Valeria (16) and usted to Doña Gloria. Both are fictional. Decision in this case: continue sessions (end: false).
   No weights, numbers about the body, food amounts, exercise amounts or methods appear anywhere in this file. */
window.PSYCH_EOT_CASES = (window.PSYCH_EOT_CASES || []).concat([
  {
    "id": "eating",
    "title": "Valeria at her planned review",
    "level": "B1",
    "dx": "Anorexia nervosa, restricting type, improving with family-based treatment; medically stable",
    "decision": {
      "end": false,
      "why": "Not yet: continue family-based sessions every two weeks into the next stage. She has improved: the food thoughts went from 9/10 to 5/10, the family eats dinner together with fewer fights, her period has come back and the medical team reports stable vital signs and labs. The goals are not met. Her mother still decides the meals for now, and Valeria is only starting to take back some choices. Guilt after eating, comparing herself with teammates, eating alone and fear about the competing season remain. A review can decide to continue; say so as a plan, not a failure. Medical checks continue, and the school works with the team with her and her mother's consent."
    },
    "speaker": "Valeria",
    "setting": "Adolescent medicine and psychiatry clinic, planned review after 14 family-based treatment sessions, about four months after the first visit. Valeria, 16, is in eleventh grade and runs cross-country. She comes with her mother, Doña Gloria, who speaks mostly Spanish. You see them together for the course of treatment, then Valeria alone for mood and safety, and her mother returns for the plan. You speak tú to Valeria and usted to Doña Gloria. As at the first visit, before seeing her alone you remind her what stays private and when you must tell her mother.",
    "chart": [
      "First visit about four months ago: months of eating less, skipping lunch and extra running; dizziness at practice; periods stopped; mother found her crying in the bathroom. Felt \"cansada de todo\"; denied wanting to die when asked directly. Insight poor at that visit. Self-rated how loud the food thoughts are: 9/10.",
      "The medical team checked her at the start: a short hospital stay was not needed. Family-based treatment with her mother as an ally, without blame. Running decided with the medical team as a safety step, not as a punishment. No psychiatric medicine.",
      "Course: 13 of 14 sessions attended, her mother at each one. Doña Gloria decides meals for now; Valeria is starting to take back some choices, such as lunch at school with a friend. Medical team: vital signs and labs now stable; period came back last month; light training allowed with the team's written approval, no competitions yet. The school nurse and counselor work with the team, with Valeria's and her mother's consent.",
      "Today: the planned review. Review the course, symptoms, safety and daily life, and decide whether regular sessions can end."
    ],
    "fields": {
      "course": {
        "ans": {
          "0": ["A trece de catorce. Una vez no pude porque tenía un examen.", "Thirteen of fourteen. One time I couldn't because I had a test."],
          "1": ["Casi todas las semanas cenamos juntos, como quedamos. Hubo semanas pesadas en que me enojé mucho, pero sí me sentaba.", "Almost every week we ate dinner together, like we agreed. There were rough weeks when I got really angry, but I did sit down."],
          "2": ["Que mi mamá ya no me grita ni llora en la mesa. Y comer con mi amiga en la escuela, aunque al principio no quería.", "That my mom doesn't yell or cry at the table anymore. And eating with my friend at school, even though I didn't want to at first."],
          "3": ["Para mí, lo más difícil fue ser firme sin pelear. Había noches que quería rendirme, doctora, y me aguantaba las lágrimas.", "For me, the hardest part was being firm without fighting. Some nights I wanted to give up, doctor, and I held back my tears.", "Doña Gloria (mother)"]
        },
        "key": [0, 1],
        "need": ["Attended most planned sessions", "Practised between sessions most weeks", "Family took part in ___ session(s)"],
        "wrong": {
          "Attended all planned sessions": "She came to 13 of 14: most, not all.",
          "Missed several sessions": "She missed only one, for a test.",
          "Rarely practised between sessions": "The family kept the shared dinners most weeks, even the hard ones."
        },
        "doc": "Family-based treatment, 14 sessions over about four months; attended 13 of 14; family meal work at home most weeks; mother took part in all 13 sessions attended",
        "why": "In family-based treatment the practice between sessions is the family's meal work, so ask both of them about it. Record that her mother came and what was hard for her. Her mother's effort deserves praise, because parents carry much of the work at this stage. Praise effort and health in a review, never appearance."
      },
      "change": {
        "ans": {
          "0": ["Que pensaba en la comida todo el día. Todavía pienso, pero no tan fuerte. Ya puedo poner atención en clase.", "That I thought about food all day. I still do, but not as loud. I can pay attention in class now."],
          "1": ["De lo fuerte que se oyen esos pensamientos, antes un nueve. Ahora como un cinco.", "How loud those thoughts are, a nine before. Now about a five."],
          "2": ["Puedo comer el almuerzo en la escuela con mi amiga. Y ya no me mareo en la práctica ligera.", "I can eat lunch at school with my friend. And I don't get dizzy at light practice anymore."],
          "3": ["Después de comer todavía me siento culpable. Y me comparo con las del equipo. Comer sola me cuesta mucho.", "After eating I still feel guilty. And I compare myself with the girls on the team. Eating alone is really hard for me."]
        },
        "key": [1, 2, 3],
        "need": ["Improved", "Self-rated ___/10 at start, ___/10 now", "Residual symptoms: ___"],
        "wrong": {
          "Much improved": "She is clearly better, but the thoughts are still at 5/10 and guilt, comparing and eating alone remain.",
          "Minimally improved": "From 9/10 to 5/10, with lunch at school and stable medical checks, is more than minimal.",
          "Unchanged": "She rates the thoughts 9/10 at the start and 5/10 now.",
          "Worse": "She rates the thoughts 9/10 at the start and 5/10 now."
        },
        "doc": "Improved: food thoughts self-rated 9/10 at start, 5/10 now; attends better in class; eats lunch at school with a friend; no dizziness at light practice. Medical team reports stable vital signs and labs and return of her period. Residual symptoms: guilt after eating, comparing herself with teammates, difficulty eating alone, fear about the competing season",
        "why": "Ask her to rate what troubles her, here how loud the food thoughts are, and keep both numbers. Add the medical team's findings, since how she says she feels does not show physical safety. Name what remains, because those are the targets for the next stage. Praise her effort and her health, and make no comment on how she looks."
      },
      "mood": {
        "obs": "Seen alone. Looks at you more than at the first visit and answers in full sentences. Smiles when she talks about her friend, grows tense when the competing season comes up, and settles again.",
        "ans": {
          "0": ["Un poco nerviosa, pero mejor que antes. Me preocupa la temporada, que no me dejen competir.", "A bit nervous, but better than before. I worry about the season, that they won't let me compete."],
          "1": ["Como un seis. Antes era como un tres.", "About a six. Before it was like a three."]
        },
        "quote": "Un poco nerviosa, pero mejor que antes. (A bit nervous, but better than before.)",
        "key": [0, 1],
        "need": ["Anxious mood", "Congruent affect", "Full range affect"],
        "wrong": {
          "Euthymic mood": "She calls herself nervous and names a current worry about the season.",
          "Restricted affect": "Today she smiles, tenses and settles with the topic. Affect was restricted at the first visit.",
          "Incongruent affect": "Her tension when the season comes up fits the worry she describes.",
          "Flat affect": "Her face changes with the topic."
        },
        "doc": "\"Un poco nerviosa, pero mejor que antes.\" (A bit nervous, but better than before.) Mood about 6/10 (about 3/10 at the first visit by her estimate). Anxious mood; full range, congruent affect, brighter than at the first visit",
        "why": "Quote her words, ask for the number and compare with the first visit, when her affect was restricted and anxious. She is brighter and still anxious, and both belong in the note. The worry about competing is a treatment topic, so record what it is about. Describe affect from her expression, not from her body."
      },
      "safety": {
        "obs": "Seen alone. Answers calmly and looks at you, with no long pause.",
        "ans": {
          "0": ["No. Cuando vine estaba cansada de todo, pero no quería morirme. Ahora tampoco.", "No. When I came I was tired of everything, but I didn't want to die. Not now either."],
          "1": ["Nunca quise desaparecer. Era puro cansancio. Ya no lloro en el baño como antes.", "I never wanted to disappear. It was just exhaustion. I don't cry in the bathroom like before."],
          "2": ["No, para nada.", "No, not at all."]
        },
        "key": [0, 2],
        "need": ["Denies suicidal ideation, plan, or intent", "Denies homicidal ideation"],
        "wrong": {
          "Past passive death wish, none now": "Feeling \"cansada de todo\" is not the same as a wish to die, and she denied wanting to die when asked, then and now.",
          "Passive death wish, no plan or intent": "She denies any wish to die.",
          "Active suicidal ideation (do not end treatment; reassess)": "She denies thoughts of dying, a plan and intent."
        },
        "doc": "Denies suicidal ideation, plan, or intent (felt \"cansada de todo\" at the first visit and denied wanting to die then); denies homicidal ideation",
        "why": "Eating disorders carry a raised risk of suicide, so ask at every review, alone and directly. Use her own earlier words to reopen the topic: she said she was tired of everything. A clear denial then and now is recorded as it is, without turning tiredness into a death wish. Tell her she can bring it up at any time, and ask nothing about methods."
      },
      "insight": {
        "ans": {
          "0": ["Que no era nada más comer sano. Es una enfermedad, y cuando no como bien, los pensamientos se ponen más fuertes. Aunque a veces no me lo quiero creer.", "That it wasn't just eating healthy. It's an illness, and when I don't eat properly, the thoughts get louder. Although sometimes I don't want to believe it."],
          "1": ["Que es la enfermedad hablando otra vez. Pero no sé si lo diría luego luego. A lo mejor me lo callo un rato.", "That it's the illness talking again. But I don't know if I'd say it right away. Maybe I'd keep quiet for a while."]
        },
        "key": [0, 1],
        "need": ["Fair", "Grade 5: intellectual insight"],
        "ok": ["Grade 4: aware, cause unknown in self"],
        "wrong": {
          "Good": "She understands a lot, but she doubts it at times and might stay silent if it came back.",
          "Poor": "She now calls it an illness and links not eating well with louder thoughts.",
          "Grade 6: true emotional insight": "The understanding does not yet fully change what she does: guilt and comparing still steer her, and she might keep a return to herself."
        },
        "doc": "Fair (grade 5, intellectual insight; poor at the first visit): calls it an illness and knows that not eating well makes the thoughts louder, but doubts it at times and might delay telling someone if it returned",
        "why": "Grade 5 fits an understanding that does not yet fully change what she does. She can explain the illness, but says she sometimes does not want to believe it and might keep quiet. Grade 4 is accepted if you judge that she cannot yet say what keeps it going. Do not argue with the doubt: ambivalence is common, and family support covers the gap while insight grows."
      },
      "function": {
        "ans": {
          "0": ["Ya voy a la escuela normal, a todas las clases. Saco mejores calificaciones que hace unos meses.", "I go to school as usual, to all my classes. My grades are better than a few months ago."],
          "1": ["Duermo bien. Me acuesto a la misma hora casi siempre.", "I sleep well. I almost always go to bed at the same time."],
          "2": ["Algunas. Salgo con mi amiga, y en el equipo hago la práctica ligera porque el doctor me dio el papel. Competir, todavía no.", "Some. I go out with my friend, and on the team I do light practice because the doctor gave me the paper. No competing yet."],
          "3": ["No, yo no tomo. Tengo dieciséis.", "No, I don't drink. I'm sixteen."]
        },
        "key": [0, 2],
        "need": ["Back to usual work or school", "Daily routine and sleep regular", "Family relationships improved"],
        "ok": ["Social and leisure activities resumed", "Avoidance remains in some situations"],
        "wrong": {
          "Not yet back to work or school": "She attends all her classes.",
          "Sleep still poor": "She sleeps well at a regular time.",
          "Alcohol no longer used to cope": "She does not drink and never drank to cope."
        },
        "doc": "Back to usual school, all classes; sleep regular; family dinners together with fewer fights; sees a friend; light training with the medical team's written approval, no competitions yet; eating alone remains hard. No alcohol",
        "why": "School, sleep, friends and the family table show whether health is returning. Ask what the medical team has allowed for sport and record that approval, instead of deciding it in the review. Calmer meals and no more yelling at the table, which she described earlier, show better family relationships. Ask a teenager about alcohol in plain words and while she is alone."
      },
      "warning": {
        "ans": {
          "0": ["Que la comida otra vez me ocupe toda la cabeza. Y que me empiece a comparar a cada rato con las del equipo.", "Food taking up my whole head again. And me starting to compare myself with the girls on the team all the time."],
          "1": ["Le digo a mi mamá, o a la enfermera de la escuela. Me va a costar, pero sí.", "I'll tell my mom, or the school nurse. It'll be hard for me, but yes."],
          "2": ["Yo me fijo si se encierra y ya no quiere sentarse con nosotros. Ahí le hablo a la clínica.", "I'll watch whether she shuts herself away and doesn't want to sit with us anymore. Then I'll call the clinic.", "Doña Gloria (mother)"],
          "3": ["Bueno. Pero que mi entrenador no lo lea, ¿sí? ¿Quién lo va a ver?", "Okay. But my coach doesn't get to read it, right? Who is going to see it?"]
        },
        "key": [0, 2],
        "need": ["Names own early warning signs", "Family knows the warning signs"],
        "ok": ["Written relapse prevention plan", "Knows when and how to come back"],
        "wrong": {
          "Cannot yet name warning signs": "She names two: food filling her mind again and comparing herself with teammates."
        },
        "doc": "Names own warning signs (food filling her mind again; comparing herself with teammates often); mother's sign: shutting herself away and not wanting to sit with the family; will tell her mother or the school nurse; mother will call the clinic. Plan written together; she decides with her mother who else sees it, within safety limits",
        "why": "Write the signs down now, even though treatment continues. Her two signs are thoughts that only she can notice early, and her mother's sign is one others can see, so record both. Answer her question about privacy plainly: the plan goes to the people she and her mother agree on, and safety concerns are the exception. Naming who she will tell makes it easier to do."
      },
      "medicine": {
        "ans": {
          "0": ["No, ninguna medicina.", "No, no medicine."],
          "1": ["No, nada. Ni pastillas ni suplementos. Mi mamá también me lo preguntó la otra vez.", "No, nothing. No pills and no supplements. My mom asked me that the other day too."]
        },
        "key": [0, 1],
        "need": ["No psychiatric medicine", "No medicines from the pharmacy for sleep or anxiety"],
        "wrong": {
          "Continues ___ (prescribed by ___)": "She takes no medicine. The treatment is family-based sessions with medical checks.",
          "Supplements or other medicines: ___": "She reports no supplements or pharmacy products. Keep asking at later visits."
        },
        "doc": "No psychiatric medicine; no pharmacy products or supplements (asked openly, alone)",
        "why": "Ask openly about pharmacy products and supplements, since teenagers may hide them. Ask the patient alone first, and later the parent, in a calm tone and without accusing. You do not need to name products to ask. Record a plain no, and the question comes back at later reviews."
      },
      "plan": {
        "ans": {
          "0": ["¿Terminar? Todavía no quiero. Me da miedo la temporada y que se me vaya todo para atrás.", "Ending? I don't want to yet. I'm scared about the season and of everything sliding back."],
          "1": ["Está bien. Pero ¿«desde el principio» quiere decir que mi mamá vuelve a decidir todo?", "All right. But does \"from the beginning\" mean my mom goes back to deciding everything?"],
          "2": ["¿Una sola sesión? Yo pensé que íbamos a seguir viniendo seguido.", "Just one session? I thought we were going to keep coming often."],
          "3": ["Sí, a su pediatra. Que sepa cómo va, para que no le diga cosas que la confundan.", "Yes, to her pediatrician. So he knows how she's doing and doesn't tell her things that confuse her.", "Doña Gloria (mother)"],
          "4": ["Ya lo tengo guardado. Y si se desmaya o le duele el pecho, llamo al 911, ¿verdad?", "I already have it saved. And if she faints or her chest hurts, I call 911, right?", "Doña Gloria (mother)"],
          "5": ["Sí, cada dos semanas está bien. ¿Y cuándo voy a poder competir?", "Yeah, every two weeks is fine. And when will I be able to compete?"]
        },
        "key": [0, 4, 5],
        "need": ["Continue sessions every ___ weeks: goals not yet met", "School liaison continues with consent"],
        "ok": ["Crisis plan given (988; 911)", "Return to the clinic if symptoms come back", "Letter to primary care clinician"],
        "wrong": {
          "Regular sessions ended": "The goals are not met, and she says herself she does not want to end yet.",
          "Booster session in ___ months": "A booster session follows the end of regular sessions. Today they continue every two weeks."
        },
        "doc": "Continue family-based sessions every 2 weeks, next stage (gradually returning choices to her): goals not yet met. Medical checks continue; competing to be decided by the medical team; school liaison continues with consent; crisis plan repeated (988, oprima el 2 para español; 911 for fainting or chest pain)",
        "why": "Say plainly that treatment continues and name the goals still to reach, so it does not sound like failure. Do not give a date for competing: that decision belongs to the medical team and depends on her health. Her mother's question about 911 is a chance to confirm the emergency signs, fainting and chest pain. Close by praising the effort both of them have made."
      }
    }
  }
]);
