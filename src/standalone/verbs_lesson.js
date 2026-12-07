/* =====================================================================
   STANDALONE LESSON — Irregular Verbs 1: be → drink (Teens, A2, ~60 min)
   For Polish grade 5–6. The first 15 verbs of the coursebook's irregular
   verbs table (infinitive · past simple · past participle · Polish):
   be, become, break, bring, build, buy, catch, choose, come, cost, cut,
   do, draw, dream, drink. Leogrow's own sentences and exercises.
   Three extra step types live at the bottom:
   "vtable" (verb table with 🔊 and cover-a-column self-test),
   "forms" (type the missing forms) and "sortbox" (tap a word, tap its box).
   ===================================================================== */
// [infinitive, past simple, past participle, Polish, picture, IPA inf, IPA past, IPA pp]
const VB=[
 ["be","was/were","been","być","😊","biː","wɒz / wɜː","biːn"],
 ["become","became","become","stawać się","🐛🦋","bɪˈkʌm","bɪˈkeɪm","bɪˈkʌm"],
 ["break","broke","broken","łamać, psuć (się), tłuc","🍽️💥","breɪk","brəʊk","ˈbrəʊkən"],
 ["bring","brought","brought","przynosić","🎁","brɪŋ","brɔːt","brɔːt"],
 ["build","built","built","budować","🧱","bɪld","bɪlt","bɪlt"],
 ["buy","bought","bought","kupować","🛒","baɪ","bɔːt","bɔːt"],
 ["catch","caught","caught","łapać","🧤⚾","kætʃ","kɔːt","kɔːt"],
 ["choose","chose","chosen","wybierać","🤔","tʃuːz","tʃəʊz","ˈtʃəʊzn"],
 ["come","came","come","przychodzić","🚪🚶","kʌm","keɪm","kʌm"],
 ["cost","cost","cost","kosztować","🏷️","kɒst","kɒst","kɒst"],
 ["cut","cut","cut","ciąć","✂️","kʌt","kʌt","kʌt"],
 ["do","did","done","robić","📝","duː","dɪd","dʌn"],
 ["draw","drew","drawn","rysować","🖍️","drɔː","druː","drɔːn"],
 ["dream","dreamed/dreamt","dreamed/dreamt","śnić, marzyć","💭","driːm","driːmd / dremt","driːmd / dremt"],
 ["drink","drank","drunk","pić","🥤","drɪŋk","dræŋk","drʌŋk"],
];
const VI=w=>VB.findIndex(v=>v[0]===w);
const G1=[0,1,2,3,4], G2=[5,6,7,8,9], G3=[10,11,12,13,14], GALL=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14];
const three=v=>v[0]+' – '+v[1]+' – '+v[2];
const VCARDS=g=>g.map(i=>({en:three(VB[i]),pl:VB[i][3],emoji:VB[i][4]}));     // flashcards with all three forms
const VINF=g=>g.map(i=>({en:VB[i][0],pl:VB[i][3],emoji:VB[i][4]}));          // one word per card (find, balloon, memory, wheel)
const VPAIR=(g,a,b)=>g.map(i=>({en:VB[i][a],pl:VB[i][b]}));                  // match column a ↔ column b
const VCHANT=g=>g.map(i=>({en:VB[i][0]+', '+VB[i][1].replace('/',', ')+', '+VB[i][2].replace('/',', '),emoji:VB[i][4],pl:VB[i][3]}));

/* ---------- grammar boxes ---------- */
const VB_G_THREE=`<p>Every English verb has <b>three forms</b>. Regular verbs just add <b>-ed</b> (<i>play – played – played</i>). <b>Irregular verbs</b> don't — you have to learn them by heart! 🧠</p>
${TBL(["1️⃣ Infinitive","2️⃣ Past Simple","3️⃣ Past Participle"],[
 ["<b>break</b>","<b>broke</b>","<b>broken</b>"],
 ["<b>buy</b>","<b>bought</b>","<b>bought</b>"],
 ["<b>drink</b>","<b>drank</b>","<b>drunk</b>"]])}
<p style="margin-top:12px;">1️⃣ <b>bezokolicznik</b> — now, every day, <i>Did you…? I didn't…</i><br><span style="color:#555">I <b>drink</b> milk every day. 🥛</span></p>
<p style="margin-top:8px;">2️⃣ <b>czas przeszły</b> — <i>yesterday, last week, two days ago</i><br><span style="color:#555">Yesterday I <b>drank</b> orange juice. 🍊</span></p>
<p style="margin-top:8px;">3️⃣ <b>imiesłów</b> — later in <i>I have…</i> (present perfect)<br><span style="color:#555">I have never <b>drunk</b> coconut milk. 🥥</span></p>
<p style="margin-top:12px;">💡 Learn them like a song: <b>break – broke – broken</b>, three times out loud! 🎵</p>`;

const VB_G_PATTERNS=`<p>15 verbs are easier when you see the <b>patterns</b> 🧩</p>
${TBL(["Pattern","Verbs","Tip"],[
 ["<b>A – A – A</b><br>all the same","cut – cut – cut<br>cost – cost – cost","Easy! Nothing changes. ✂️🏷️"],
 ["<b>A – B – B</b><br>2️⃣ = 3️⃣","bring – <b>brought</b> – <b>brought</b><br>buy – <b>bought</b> – <b>bought</b><br>catch – <b>caught</b> – <b>caught</b><br>build – built – built<br>dream – dreamt – dreamt","-ought / -aught all sound <b>/ɔːt/</b> 🎵"],
 ["<b>A – B – A</b><br>1️⃣ = 3️⃣","<b>come</b> – came – <b>come</b><br><b>become</b> – became – <b>become</b>","become = be + come 😉"],
 ["<b>A – B – C</b><br>all different","be – was/were – been<br>break – broke – broken<br>choose – chose – chosen<br>do – did – done<br>draw – drew – drawn<br>drink – drank – drunk","Many 3rd forms end in <b>-n</b>: broke<b>n</b>, chose<b>n</b>, draw<b>n</b>, bee<b>n</b>, do<b>n</b>e"]])}
<p style="margin-top:12px;">🥤 <b>drink – drank – drunk</b>: the vowel goes <b>i → a → u</b>. Say it fast: <b>I-A-U</b> — like a cat's „miau” 🐱 without the M!</p>
<p style="margin-top:6px;">💭 <b>dream</b> has two good forms: <b>dreamed</b> or <b>dreamt</b>.</p>`;

const VB_G_PAST=`<p><b>Past Simple</b> 🕰️ — things that happened and finished: <i>yesterday, last Saturday, in 2024, three days ago</i>.</p>
${TBL(["","✅ Positive","❌ Negative","❓ Question"],[
 ["most verbs","I <b>bought</b> a book.","I <b>didn't buy</b> a book.","<b>Did</b> you <b>buy</b> a book?"],
 ["","She <b>drew</b> a cat.","She <b>didn't draw</b> a cat.","<b>Did</b> she <b>draw</b> a cat?"],
 ["<b>be</b> ⚠️","It <b>was</b> cold.<br>We <b>were</b> tired.","It <b>wasn't</b> cold.<br>We <b>weren't</b> tired.","<b>Was</b> it cold?<br><b>Were</b> you tired?"]])}
<p style="margin-top:12px;">❗ After <b>did / didn't</b> we use the <b>1st form</b>: <i>Did you <b>buy</b>…?</i> ✅ — <s>Did you bought…?</s> ❌ · <i>I didn't <b>drink</b>.</i> ✅ — <s>I didn't drank.</s> ❌</p>
<p style="margin-top:8px;"><b>was</b> → I, he, she, it 🧍 · <b>were</b> → you, we, they 👥 · No <i>did</i> with <b>be</b>: <s>Did you be…?</s> ❌</p>
<p style="margin-top:8px;">Short answers: <i>Did you come?</i> — <b>Yes, I did.</b> / <b>No, I didn't.</b> · <i>Was it fun?</i> — <b>Yes, it was.</b></p>`;

const VB_G_PP=`<p>Where do we use the <b>3rd form</b>? 🤔 You'll learn it properly later, but here's a sneak peek:</p>
${TBL(["Pattern","Example","Po polsku"],[
 ["<b>have / has + 3rd form</b>","I <b>have</b> never <b>broken</b> my arm.","Nigdy nie złamałem/am ręki."],
 ["<b>Have you ever + 3rd form?</b>","<b>Have</b> you ever <b>drunk</b> bubble tea?","Czy kiedykolwiek piłeś/aś bubble tea?"],
 ["","She <b>has</b> <b>chosen</b> a new phone.","Wybrała nowy telefon."],
 ["<b>was / were + 3rd form</b>","The house <b>was built</b> in 1920.","Dom został zbudowany w 1920."]])}
<p style="margin-top:12px;">✅ <i>I have <b>done</b> my homework.</i> — <s>I have did</s> ❌ · ✅ <i>We have <b>been</b> to London.</i> — <s>We have was</s> ❌</p>`;

/* ---------- the lesson ---------- */
const VB_LESSON={id:"verbs-be-drink",title:"Irregular Verbs: be → drink",emoji:"🔤",num:"1",
 intro:"Fifteen irregular verbs from be to drink! Learn all three forms and what they mean, find the patterns, then use them in stories, chats and games. By the end, break – broke – broken will be easy!",
 bonus:VINF(GALL),
 zones:[
  /* ===== PART 1 · be → build ===== */
  {type:"grammar",label:"Three forms",title:"Three forms of a verb 1️⃣2️⃣3️⃣",html:VB_G_THREE},
  {type:"vtable",label:"Verbs 1–5",title:"Verbs 1–5: be → build 📋",sub:"Tap any word to hear it. Tap 🔊 to hear all three forms. Then cover a column and test yourself!",verbs:G1},
  {type:"cards",label:"Cards 1–5",title:"Flashcards: be → build 🃏",cards:VCARDS(G1)},
  {type:"speak",label:"Say it 1–5",items:VCHANT(G1)},
  {type:"forms",label:"Type: past",title:"Type the Past Simple ✍️",sub:"Write the 2nd form. For be write both: was/were. Press Enter or ✓.",mode:"past",verbs:G1},
  {type:"forms",label:"Type: 3rd form",title:"Type the Past Participle ✍️",sub:"Now write the 3rd form.",mode:"pp",verbs:G1},
  {type:"match",label:"Match 1–5",pairs:VPAIR(G1,0,1).map(p=>p.en==='be'?{en:'be',pl:'was / were'}:p)},
  {type:"fill",label:"Fill 1–5",tag:"PAST SIMPLE",items:[
   {before:"Yesterday I",blank:"was",after:"at my grandma's house. 👵",bank:["was","were","been"],emoji:"😊"},
   {before:"We",blank:"were",after:"very tired after the trip. 😴",bank:["were","was","been"],emoji:"🚌"},
   {before:"Kuba",blank:"broke",after:"a plate in the kitchen. Oops! 🍽️",bank:["broke","broken","break"],emoji:"🍽️💥"},
   {before:"Zuzia",blank:"brought",after:"a cake to school for her birthday. 🎂",bank:["brought","bought","bringed"],emoji:"🎁"},
   {before:"My dad",blank:"built",after:"a treehouse last summer. 🌳",bank:["built","build","builded"],emoji:"🧱"},
   {before:"The little caterpillar",blank:"became",after:"a butterfly. 🦋",bank:["became","become","becamed"],emoji:"🐛🦋"},
  ]},

  /* ===== PART 2 · buy → cost ===== */
  {type:"vtable",label:"Verbs 6–10",title:"Verbs 6–10: buy → cost 📋",sub:"Listen and repeat. Then cover the Polish column — do you remember the meanings?",verbs:G2},
  {type:"cards",label:"Cards 6–10",title:"Flashcards: buy → cost 🃏",cards:VCARDS(G2)},
  {type:"find",label:"Find it",cards:VINF(G1.concat(G2)),rounds:10,title:"Which verb is it? 🔎"},
  {type:"forms",label:"Type: both",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G2},
  {type:"match",label:"Meanings",pairs:VPAIR(G1.concat(G2),0,3).map(p=>({en:p.en,pl:p.pl.split(',')[0]}))},
  {type:"quiz",label:"Bought or brought?",tag:"DON'T MIX THEM UP",qs:[
   {q:"🛒 Mum ___ new trainers for me at the shopping centre.",opts:["bought","brought","caught"],correct:0},
   {q:"🎁 Kuba ___ his dog to the park.",opts:["brought","bought","built"],correct:0},
   {q:"🧤⚾ The goalkeeper ___ the ball!",opts:["caught","bought","cut"],correct:0},
   {q:"🤔 I ___ the blue T-shirt, not the red one.",opts:["chose","chosen","choosed"],correct:0},
   {q:"🏷️ The tickets ___ 20 złoty yesterday.",opts:["cost","costed","caught"],correct:0},
   {q:"🚪🚶 Our teacher ___ late on Monday.",opts:["came","come","comed"],correct:0},
   {q:"🛒 bought = …",opts:["kupił(a)","przyniósł/przyniosła","złapał(a)"],correct:0},
   {q:"🎁 brought = …",opts:["przyniósł/przyniosła","kupił(a)","zbudował(a)"],correct:0},
  ]},
  {type:"fill",label:"Fill 6–10",tag:"PAST SIMPLE",items:[
   {before:"I",blank:"bought",after:"a comic for 15 złoty. 📚",bank:["bought","buyed","brought"],emoji:"🛒"},
   {before:"Leo",blank:"caught",after:"a fish in the river! 🐟",bank:["caught","catched","catch"],emoji:"🧤⚾"},
   {before:"We",blank:"chose",after:"pizza for dinner. 🍕",bank:["chose","chosen","choose"],emoji:"🤔"},
   {before:"My cousins",blank:"came",after:"to our house on Sunday. 🏠",bank:["came","come","comed"],emoji:"🚪🚶"},
   {before:"The new bike",blank:"cost",after:"a lot of money. 💸",bank:["cost","costed","costs"],emoji:"🏷️"},
   {before:"She",blank:"bought",after:"two tickets for the cinema. 🎬",bank:["bought","brought","buy"],emoji:"🎟️"},
  ]},

  /* ===== PART 3 · cut → drink ===== */
  {type:"vtable",label:"Verbs 11–15",title:"Verbs 11–15: cut → drink 📋",sub:"Listen, repeat, cover, check!",verbs:G3},
  {type:"cards",label:"Cards 11–15",title:"Flashcards: cut → drink 🃏",cards:VCARDS(G3)},
  {type:"speak",label:"Say it 11–15",items:VCHANT(G3)},
  {type:"forms",label:"Type: both 2",title:"Type both forms ✍️",sub:"Careful with dream — two answers are correct!",mode:"both",verbs:G3},
  {type:"balloon",label:"Balloon Pop",cards:VINF(GALL),rounds:10},
  {type:"fill",label:"Fill 11–15",tag:"PAST SIMPLE",items:[
   {before:"Mum",blank:"cut",after:"the pizza into eight pieces. 🍕",bank:["cut","cutted","cuts"],emoji:"✂️"},
   {before:"I",blank:"did",after:"my homework after school. 📚",bank:["did","done","do"],emoji:"📝"},
   {before:"Zuzia",blank:"drew",after:"a horse in her notebook. 🐴",bank:["drew","drawn","drawed"],emoji:"🖍️"},
   {before:"Last night I",blank:"dreamt",after:"about a dragon! 🐉",bank:["dreamt","dreamen","dream"],emoji:"💭"},
   {before:"After the match, the players",blank:"drank",after:"lots of water. 💧",bank:["drank","drunk","drinked"],emoji:"🥤"},
   {before:"We",blank:"did",after:"a funny project about space. 🚀",bank:["did","done","doed"],emoji:"🚀"},
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"drank",options:["drank","drunk","drink"],correct:0},
   {word:"drawn",options:["drawn","drew","draw"],correct:0},
   {word:"brought",options:["brought","bought","broke"],correct:0},
   {word:"caught",options:["caught","cut","cost"],correct:0},
   {word:"chosen",options:["chosen","chose","choose"],correct:0},
   {word:"became",options:["became","become","came"],correct:0},
  ]},

  /* ===== PART 4 · all fifteen ===== */
  {type:"vtable",label:"Big table",title:"All 15 verbs: cover & check 🙈",sub:"Cover one column. Say the hidden word, then tap ❓ to check. Can you do the whole table without a mistake?",verbs:GALL},
  {type:"grammar",label:"Patterns",title:"Verb patterns 🧩",html:VB_G_PATTERNS},
  {type:"sortbox",label:"Pattern sort",title:"Sort the verbs into patterns 🧩",sub:"Tap a verb, then tap its box.",bins:[
   {name:"A – A – A",hint:"all the same"},{name:"A – B – B",hint:"2nd = 3rd"},{name:"A – B – A",hint:"1st = 3rd"},{name:"A – B – C",hint:"all different"}],
   items:GALL.map(i=>({w:VB[i][0]+' – '+VB[i][1].split('/')[0]+' – '+VB[i][2].split('/').pop(),bin:["cut","cost"].includes(VB[i][0])?0:["bring","buy","catch","build","dream"].includes(VB[i][0])?1:["come","become"].includes(VB[i][0])?2:3}))},
  {type:"sortbox",label:"Rhyme time",title:"Rhyme time 🎵",sub:"Tap a word to hear it, then put it in the box with the same sound.",speakItems:true,bins:[
   {name:"/ɔː/",hint:"like „or”: more, door"},{name:"/eɪ/",hint:"like „ej”: play, day"},{name:"/əʊ/",hint:"like „ou”: go, no"},{name:"/ʌ/",hint:"like „a”: sun, bus"}],
   items:[{w:"brought",bin:0},{w:"bought",bin:0},{w:"caught",bin:0},{w:"drawn",bin:0},{w:"came",bin:1},{w:"became",bin:1},
    {w:"broke",bin:2},{w:"chose",bin:2},{w:"broken",bin:2},{w:"done",bin:3},{w:"drunk",bin:3},{w:"cut",bin:3}]},
  {type:"forms",label:"Mixed forms",title:"One form is there — write the others 🧠",sub:"You get one form (or the Polish). Write the missing English forms.",mode:"mix",verbs:GALL},
  {type:"memory",label:"Memory",pairs:memOf(VINF([2,3,5,6,7,11,12,14]))},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"Past of buy?",opts:["bought","buyed","brought"],correct:0},{q:"3rd form of break?",opts:["broken","broke","breaked"],correct:0},
   {q:"Past of catch?",opts:["caught","catched","cought"],correct:0},{q:"3rd form of do?",opts:["done","did","doed"],correct:0},
   {q:"Past of draw?",opts:["drew","drawn","drawed"],correct:0},{q:"3rd form of drink?",opts:["drunk","drank","drinked"],correct:0},
   {q:"Past of come?",opts:["came","come","comed"],correct:0},{q:"3rd form of choose?",opts:["chosen","chose","choosed"],correct:0},
   {q:"Past of be (we)?",opts:["were","was","been"],correct:0},{q:"3rd form of become?",opts:["become","became","becomed"],correct:0},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["brought","bought","caught","chose"],odd:3,why:"brought, bought, caught all end in /ɔːt/. Chose doesn't! 🤔"},
   {opts:["bought","built","caught","drew"],odd:3,why:"buy, build, catch have the same 2nd and 3rd form (bought – bought). draw doesn't: drew – drawn! 🖍️"},
   {opts:["broken","chosen","drawn","bought"],odd:3,why:"broken, chosen, drawn are 3rd forms ending in -n. bought doesn't! 🛒"},
   {opts:["came","drew","did","done"],odd:3,why:"came, drew, did are Past Simple. done is the 3rd form! 📝"},
   {opts:["drink","buy","cost","build"],odd:2,why:"You can drink, buy and build something yourself. Things cost money — you don't! 🏷️"},
  ]},

  /* ===== PART 5 · Past Simple in use ===== */
  {type:"grammar",label:"Past Simple",title:"Past Simple: positive, negative, questions 🕰️",html:VB_G_PAST},
  {type:"quiz",label:"was / were",tag:"WAS · WERE",qs:[
   {q:"I ___ at the cinema yesterday. 🎬",opts:["was","were"],correct:0},
   {q:"My friends ___ at the party. 🎉",opts:["were","was"],correct:0},
   {q:"The film ___ really funny. 😂",opts:["was","were"],correct:0},
   {q:"___ you at school on Friday?",opts:["Were","Was","Did"],correct:0},
   {q:"It ___ cold, it was hot! ☀️",opts:["wasn't","weren't","didn't"],correct:0},
   {q:"We ___ tired. We played all day. 😴",opts:["were","was","been"],correct:0},
  ]},
  {type:"quiz",label:"did + 1st form",tag:"DID · DIDN'T",qs:[
   {q:"Did you ___ the milk? 🥛",opts:["drink","drank","drunk"],correct:0},
   {q:"I didn't ___ a new game. 🎮",opts:["buy","bought","buyed"],correct:0},
   {q:"Did Kuba ___ his football to school? ⚽",opts:["bring","brought","brings"],correct:0},
   {q:"She didn't ___ the cake. Dad cut it. 🎂",opts:["cut","cutted","cuts"],correct:0},
   {q:"What did you ___ at the weekend?",opts:["do","did","done"],correct:0},
   {q:"Who ___ this picture? It's great! 🖍️",opts:["drew","did draw","draw"],correct:0},
   {q:"Did you catch the bus? — Yes, I ___. 🚌",opts:["did","caught","was"],correct:0},
   {q:"Was the T-shirt expensive? — No, it ___.",opts:["wasn't","didn't","weren't"],correct:0},
  ]},
  {type:"errors",label:"Find the error",items:[
   {s:"Yesterday I buyed a new pencil case.",wrong:2,ok:"Yesterday I bought a new pencil case."},
   {s:"Did you drank all the juice?",wrong:2,ok:"Did you drink all the juice?"},
   {s:"We was at the zoo on Saturday.",wrong:1,ok:"We were at the zoo on Saturday."},
   {s:"Zuzia drawed a beautiful dragon.",wrong:1,ok:"Zuzia drew a beautiful dragon."},
   {s:"He didn't came to my party.",wrong:2,ok:"He didn't come to my party."},
   {s:"The shoes costed 100 złoty.",wrong:2,ok:"The shoes cost 100 złoty."},
   {s:"Leo catched the ball with one hand.",wrong:1,ok:"Leo caught the ball with one hand."},
   {s:"I have never broke a window.",wrong:3,ok:"I have never broken a window."},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"I bought a new bike last summer.",pl:"Zeszłego lata kupiłem/am nowy rower."},
   {s:"Did you bring your book?",pl:"Czy przyniosłeś/aś swoją książkę?"},
   {s:"We didn't drink the cola.",pl:"Nie wypiliśmy coli."},
   {s:"My dog caught the ball.",pl:"Mój pies złapał piłkę."},
   {s:"Zuzia chose the red dress.",pl:"Zuzia wybrała czerwoną sukienkę."},
   {s:"It was very cold yesterday.",pl:"Wczoraj było bardzo zimno."},
   {s:"What did you draw?",pl:"Co narysowałeś/aś?"},
  ]},
  {type:"reading",label:"Story",title:"Leo's crazy Saturday",paras:[
   "<b>Leo's crazy Saturday</b> 🐒📅",
   "Last Saturday <b>was</b> a crazy day for Leo. In the morning he <b>dreamt</b> about a giant banana 🍌 and he woke up very hungry.",
   "He <b>went</b> to the kitchen and <b>broke</b> his favourite cup. 🍽️💥 \"Oh no!\" he said. So he <b>drank</b> his orange juice from a bowl. 🥣",
   "Then his friends Zuzia and Kuba <b>came</b> to his treehouse. Kuba <b>brought</b> a ball and Zuzia <b>brought</b> some paper and crayons. 🎁🖍️",
   "First they <b>built</b> a little bridge from sticks. 🧱 Then they played catch. Leo <b>caught</b> the ball ten times — with his tail! ⚾",
   "At lunchtime they <b>went</b> to the shop. The sandwiches <b>cost</b> 8 złoty each. Leo <b>chose</b> a banana sandwich, of course, and he <b>bought</b> one for everyone. 🛒🥪",
   "Back at home Zuzia <b>cut</b> a big cake ✂️🎂 and Kuba <b>drew</b> a funny picture of Leo. Leo <b>did</b> a little dance. 💃",
   "In the evening Leo was tired but happy. \"Today I <b>became</b> a hero,\" he said. \"I caught the ball with my tail!\" 🏆",
  ]},
  {type:"quiz",label:"Questions",tag:"STORY QUESTIONS",qs:[
   {q:"What did Leo dream about?",opts:["A giant banana","A dragon","A new cup"],correct:0},
   {q:"What did Leo break?",opts:["His favourite cup","A window","A bowl"],correct:0},
   {q:"What did Kuba bring?",opts:["A ball","Crayons","A cake"],correct:0},
   {q:"What did they build?",opts:["A little bridge","A treehouse","A boat"],correct:0},
   {q:"How much did one sandwich cost?",opts:["8 złoty","18 złoty","80 złoty"],correct:0},
   {q:"Who drew a picture?",opts:["Kuba","Zuzia","Leo"],correct:0},
  ]},
  {type:"tf",label:"True or false?",title:"True or False?",sub:"Read Leo's story again.",tag:"STORY CHECK",items:[
   {text:"Leo drank juice from a cup.",answer:1},{text:"Zuzia and Kuba came to Leo's treehouse.",answer:0},
   {text:"Leo caught the ball with his tail.",answer:0},{text:"Leo chose a cheese sandwich.",answer:1},
   {text:"Leo bought sandwiches for everyone.",answer:0},{text:"Kuba cut the cake.",answer:1},
  ]},
  {type:"dialogue",label:"Chat",title:"What did you do at the weekend? 💬",sub:"Listen to Zuzia and Kuba on Monday morning. Tap 🔊 on a line or ▶ for all of it. Then ask a friend the same questions!",
   cast:{"Zuzia":"👧","Kuba":"👦"},lines:[
   ["Zuzia","Hi Kuba! What did you do at the weekend?"],["Kuba","I was at my grandad's house. We built a birdhouse!"],
   ["Zuzia","Cool! Did you buy the wood?"],["Kuba","No, we didn't. Grandad brought some old wood from the garage. What about you?"],
   ["Zuzia","I went to the lake with my family. My brother caught a big fish!"],["Kuba","Wow! Did you eat it?"],
   ["Zuzia","No! He chose to put it back in the water. Then we drank hot chocolate and I drew the lake."],
   ["Kuba","That sounds great. Was it cold?"],["Zuzia","Yes, it was! But it was fun."],
  ]},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Listen and type what you hear. Tap 🐢 to hear it slowly.",items:[
   {en:"I bought a new book."},{en:"We drank some water."},{en:"She drew a cat."},{en:"Did you catch the ball?"},{en:"It was very cold."},{en:"They came home late."},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"vb-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Kupiłem nową grę.",answers:["I bought a new game"]},
   {prompt:"Czy przyniosłeś parasol?",answers:["Did you bring an umbrella","Did you bring your umbrella","Did you bring the umbrella"]},
   {prompt:"Ona narysowała konia.",answers:["She drew a horse"]},
   {prompt:"Wczoraj byliśmy w kinie.",answers:["We were at the cinema yesterday","Yesterday we were at the cinema","We were in the cinema yesterday","Yesterday we were in the cinema","Yesterday, we were at the cinema"]},
   {prompt:"Nie wypiłem mleka.",answers:["I didn't drink the milk","I didn't drink milk","I did not drink the milk","I did not drink milk","I didn't drink my milk"]},
   {prompt:"Ile to kosztowało?",answers:["How much did it cost","How much was it"]},
   {prompt:"Złamał rękę.",answers:["He broke his arm","He broke his hand"]},
  ]}]},
  {type:"grammar",label:"3rd form",title:"Sneak peek: the 3rd form in action 👀",html:VB_G_PP},
  {type:"quiz",label:"Which form?",tag:"2ND OR 3RD FORM?",qs:[
   {q:"I have never ___ my arm. 💪",opts:["broken","broke","break"],correct:0},
   {q:"Yesterday I ___ my arm. 🤕",opts:["broke","broken","breaked"],correct:0},
   {q:"Have you ever ___ to London? 🇬🇧",opts:["been","was","were"],correct:0},
   {q:"Last year we ___ in London. 🇬🇧",opts:["were","been","was"],correct:0},
   {q:"I have ___ my homework! 📝",opts:["done","did","do"],correct:0},
   {q:"I ___ my homework yesterday. 📝",opts:["did","done","do"],correct:0},
   {q:"This bridge was ___ in 1890. 🌉",opts:["built","build","builded"],correct:0},
   {q:"Have you ever ___ coconut milk? 🥥",opts:["drunk","drank","drink"],correct:0},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"I bought a new book yesterday.",emoji:"📚",pl:"Wczoraj kupiłem/am nową książkę."},
   {en:"Did you bring your ball?",emoji:"⚽",pl:"Przyniosłeś/aś swoją piłkę?"},
   {en:"We built a snowman.",emoji:"⛄",pl:"Zbudowaliśmy bałwana."},
   {en:"She drew a funny picture.",emoji:"🖼️",pl:"Narysowała śmieszny obrazek."},
   {en:"I have never broken a window.",emoji:"🪟",pl:"Nigdy nie stłukłem/am okna."},
  ]},
  {type:"spell",label:"Spell it",words:WL([["brought","🎁"],["bought","🛒"],["caught","🧤⚾"],["chosen","🤔"],["built","🧱"],["became","🐛🦋"],["drawn","🖍️"],["broken","🍽️💥"]])},
  {type:"wordle",label:"Wordle",words:WL([["broke","🍽️💥"],["chose","🤔"],["drank","🥤"],["drawn","🖍️"],["drunk","🥤"],["built","🧱"]])},
  {type:"move",label:"Mime it",items:[
   {emoji:"🧱",text:"Mime building a wall, brick by brick! Your friend guesses: You built a wall! 🧱"},
   {emoji:"🧤⚾",text:"Catch an invisible ball! Your friend says: You caught a ball! Then say: catch – caught – caught."},
   {emoji:"🥤",text:"Drink a giant milkshake… slurp! Say: drink – drank – drunk! 🥤"},
   {emoji:"🖍️",text:"Draw a big circle in the air. Say: I drew a circle! draw – drew – drawn."},
   {emoji:"🐛🦋",text:"Curl up small like a caterpillar… then open your arms like wings! Say: I became a butterfly! 🦋"},
  ]},
  {type:"writing",label:"My weekend",title:"✍️ My last weekend",sub:"Write about your last weekend (min. 35 words). Use at least 5 verbs from the lesson in the Past Simple: was/were, bought, brought, built, caught, chose, came, cut, did, drew, dreamt, drank…",
   starters:["Last Saturday I was…","I bought…","My friend came to my house and we…","In the evening I drank… and I drew…","On Sunday I didn't…"],min:35},

  /* ===== FINAL TEST ===== */
  {type:"unittest",label:"Final test",title:"Irregular verbs be → drink — final test 📝⭐",minutes:12,sections:[
   {name:"Past Simple 2️⃣",qs:[
    {q:"break →",opts:["broke","broken","breaked"],correct:0},
    {q:"bring →",opts:["brought","bought","bringed"],correct:0},
    {q:"choose →",opts:["chose","chosen","choosed"],correct:0},
    {q:"draw →",opts:["drew","drawn","drawed"],correct:0},
    {type:"type",q:"buy → b_____",answers:["bought"]},
    {type:"type",q:"catch → c_____",answers:["caught"]},
    {type:"type",q:"come → c___",answers:["came"]},
   ]},
   {name:"3rd form 3️⃣",qs:[
    {q:"drink – drank – ___",opts:["drunk","drinked","drank"],correct:0},
    {q:"do – did – ___",opts:["done","did","doed"],correct:0},
    {q:"become – became – ___",opts:["become","became","becomed"],correct:0},
    {type:"type",q:"be – was/were – b___",answers:["been"]},
    {type:"type",q:"choose – chose – ch_____",answers:["chosen"]},
    {type:"type",q:"cut – cut – ___",answers:["cut"]},
   ]},
   {name:"Meanings 🇵🇱",qs:[
    {q:"build =",opts:["budować","kupować","przynosić"],correct:0},
    {q:"catch =",opts:["łapać","ciąć","kosztować"],correct:0},
    {q:"become =",opts:["stawać się","przychodzić","być"],correct:0},
    {q:"draw =",opts:["rysować","pić","śnić"],correct:0},
    {type:"type",q:"kosztować = c___",answers:["cost"]},
    {type:"type",q:"wybierać = ch____",answers:["choose"]},
   ]},
   {name:"In sentences 🕰️",qs:[
    {q:"Yesterday we ___ pizza for lunch.",opts:["chose","choose","chosen"],correct:0},
    {q:"Did you ___ the dishes?",opts:["do","did","done"],correct:0},
    {q:"My friends ___ at the park.",opts:["were","was","been"],correct:0},
    {q:"I didn't ___ the window!",opts:["break","broke","broken"],correct:0},
    {q:"Have you ever ___ a horse?",opts:["drawn","drew","draw"],correct:0},
    {type:"type",q:"Last night I ________ (dream) about Leo.",answers:["dreamt","dreamed"]},
    {type:"type",q:"The game ____ (cost) 50 złoty.",answers:["cost"]},
    {type:"type",q:"Mum ______ (bring) a cake.",answers:["brought"]},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Yesterday Kuba bought a new skateboard. It cost two hundred złoty.",q:"What did Kuba buy?",opts:["A skateboard","A bike","A ball"],correct:0},
    {say:"Zuzia didn't drink the cola. She drank orange juice.",q:"What did Zuzia drink?",opts:["Orange juice","Cola","Milk"],correct:0},
    {say:"We built a sandcastle on the beach, but a big wave broke it.",q:"What broke the sandcastle?",opts:["A wave","A dog","Kuba"],correct:0},
   ]},
  ]},
  {type:"wheel",label:"Fortune Wheel",items:VINF(GALL)},
 ]};

/* =====================================================================
   Extra step types for this lesson: vtable, forms, sortbox
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(focusId){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);
  if(focusId){const e=document.getElementById(focusId);if(e)try{e.focus({preventScroll:true});}catch(x){e.focus();}}}
const say=t=>{try{speak(t);}catch(e){}};
const sayForms=v=>say(v[0]+', '+v[1].replace('/',', ')+', '+v[2].replace('/',', '));
window.VB_say=(r)=>sayForms(VB[r]);
window.VB_sayw=(t)=>say(t);
const COLS=["1️⃣ Infinitive","2️⃣ Past Simple","3️⃣ Past Participle","🇵🇱 Polish"];

// ---- vtable ----
function vtRender(i){const z=zones[i],s=pst(i,()=>({hide:-1,open:{}}));
  const btns=[-1,0,1,2,3].map(h=>`<button class="vt-hb${s.hide===h?' on':''}" onclick="VT_hide(${i},${h})">${h<0?'👀 Show all':'🙈 '+COLS[h].replace(/^\S+ /,'')}</button>`).join('');
  const rows=z.verbs.map(r=>{const v=VB[r];return `<div class="vt-row">
   <div class="vt-pic">${v[4]}</div>
   ${[0,1,2,3].map(c=>{const hid=s.hide===c&&!s.open[r];const ipa=c<3?`<small>/${v[5+c]}/</small>`:'';
     if(hid)return `<div class="vt-c vc${c}"><button class="vt-q" onclick="VT_open(${i},${r})">❓</button></div>`;
     return `<div class="vt-c vc${c}">${c<3?`<button class="vt-w" onclick="VB_sayw('${v[c].replace('/',', ')}')">${v[c].replace('/',' / ')}</button>${ipa}`:`<span class="vt-pl">${v[3]}</span>`}</div>`;}).join('')}
   <button class="vt-play" onclick="VB_say(${r})" title="Listen">🔊</button></div>`;}).join('');
  return `${zoneTag('VERB TABLE')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>
  <div class="vt-hides">${btns}</div>
  <div class="vt"><div class="vt-row vt-head"><div class="vt-pic"></div>${COLS.map((h,c)=>`<div class="vt-c vc${c}">${h}</div>`).join('')}<span class="vt-play-sp"></span></div>${rows}</div>
  ${s.hide>=0?`<p class="vt-tip">🙈 Say the hidden word out loud first, then tap ❓ to check.</p>`:''}
  ${navRow(true)}`;}
window.VT_hide=(i,h)=>{const s=PX[i];s.hide=h;s.open={};rp();};
window.VT_open=(i,r)=>{const s=PX[i];s.open[r]=1;if(s.hide<3)say(VB[r][s.hide].replace('/',', '));rp();};

// ---- forms ----
const norm=t=>String(t||'').toLowerCase().replace(/[’`]/g,"'").replace(/[.!]/g,'').replace(/\s+/g,' ').trim();
function okForm(input,form){const parts=form.split('/');const toks=norm(input).split(/\s*(?:\/|,|\bor\b|\band\b)\s*/).filter(Boolean);
  return toks.length>0&&toks.every(t=>parts.includes(t));}
function askOf(z,k,r){ // which columns are asked (inputs) for row k
  if(z.mode==='past')return [1];if(z.mode==='pp')return [2];if(z.mode==='both')return [1,2];
  if(z.mode==='pl')return [0,1,2];
  const g=(r*7+3)%4;  // mix: one cue (0-2 English or 3 Polish), ask the other English forms
  return [0,1,2].filter(c=>c!==g);}
function fmRender(i){const z=zones[i],s=pst(i,()=>({v:{},st:{},bad:{},shown:{}}));
  const total=z.verbs.length;const fin=z.verbs.every((r,k)=>s.st[k]==='ok'||s.st[k]==='shown');
  const good=z.verbs.filter((r,k)=>s.st[k]==='ok'&&!s.bad[k]).length;
  if(fin&&!s.rec){s.rec=1;recordZoneStars(good,total);}
  const rows=z.verbs.map((r,k)=>{const v=VB[r],ask=askOf(z,k,r),st=s.st[k]||'';const lock=st==='ok'||st==='shown';
    const cells=[0,1,2].map(c=>{if(!ask.includes(c))return `<div class="fm-c given">${v[c].replace('/',' / ')}</div>`;
      if(lock)return `<div class="fm-c given got">${v[c].replace('/',' / ')}</div>`;const id=`fm-${i}-${k}-${c}`;const val=lock?v[c].replace('/',' / '):(s.v[k+'-'+c]||'');
      const wrong=st==='bad'&&!okForm(s.v[k+'-'+c],v[c]);
      return `<div class="fm-c"><input id="${id}" class="fm-in${lock?' ok':''}${wrong?' bad':''}" value="${esc(val)}" placeholder="${c===0?'1st':c===1?'2nd':'3rd'} form" autocomplete="off" autocapitalize="off" spellcheck="false" ${lock?'disabled':''}
        oninput="FM_in(${i},${k},${c},this.value)" onkeydown="if(event.key==='Enter')FM_check(${i},${k})"></div>`;}).join('');
    const ic=st==='ok'?'<span class="fm-ic">✅</span>':st==='shown'?'<span class="fm-ic">👀</span>':`<button class="fm-b" onclick="FM_check(${i},${k})">✓</button>${s.bad[k]?`<button class="fm-b h" onclick="FM_show(${i},${k})" title="Show answer">👀</button>`:''}`;
    return `<div class="fm-row ${st}"><div class="fm-pic">${v[4]}</div><div class="fm-cells">${cells}</div><div class="fm-pl">${v[3]}</div><div class="fm-act">${ic}</div></div>`;}).join('');
  return `${zoneTag('TYPE THE FORMS')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>
  <div class="fm"><div class="fm-row fm-head"><div class="fm-pic"></div><div class="fm-cells">${COLS.slice(0,3).map(h=>`<div class="fm-c">${h}</div>`).join('')}</div><div class="fm-pl">🇵🇱</div><div class="fm-act"></div></div>${rows}</div>
  ${fin?`<div class="pk-fb ok">🎉 All done! First-try rows: <b>${good} / ${total}</b>. ${good===total?'Perfect — you are a verb master! 🏆':'Do the step again later to get them all first time!'}</div>
   <div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="FM_again(${i})">🔁 Try again</button></div>`:
   `<div style="text-align:center;margin:12px 0 4px;"><button class="btn btn-gold" onclick="FM_all(${i})">✓ Check all</button></div>`}
  ${navRow(true)}`;}
window.FM_in=(i,k,c,val)=>{PX[i].v[k+'-'+c]=val;};
function fmCheckRow(i,k){const z=zones[i],s=PX[i],r=z.verbs[k],v=VB[r],ask=askOf(z,k,r);
  if(s.st[k]==='ok'||s.st[k]==='shown')return null;
  if(ask.every(c=>!norm(s.v[k+'-'+c])))return null;
  const ok=ask.every(c=>okForm(s.v[k+'-'+c],v[c]));
  if(ok){s.st[k]='ok';return true;}s.st[k]='bad';s.bad[k]=1;try{registerWrongAnswer();}catch(e){}return false;}
function nextEmpty(i){const z=zones[i],s=PX[i];for(let k=0;k<z.verbs.length;k++){if(s.st[k]==='ok'||s.st[k]==='shown')continue;
  for(const c of askOf(z,k,z.verbs[k]))if(!okForm(s.v[k+'-'+c],VB[z.verbs[k]][c]))return `fm-${i}-${k}-${c}`;}return null;}
window.FM_check=(i,k)=>{const z=zones[i],s=PX[i],ask=askOf(z,k,z.verbs[k]);
  // Enter in the first box of a row with an empty second box → just jump to it
  const empty=ask.find(c=>!norm(s.v[k+'-'+c]));
  if(empty!==undefined&&ask.some(c=>norm(s.v[k+'-'+c]))){rp(`fm-${i}-${k}-${empty}`);return;}
  const r=fmCheckRow(i,k);
  if(r===true){try{sfx&&sfx('ok');}catch(e){}addScore&&addScore(3);sayForms(VB[z.verbs[k]]);}
  rp(r===false?`fm-${i}-${k}-${ask.find(c=>!okForm(s.v[k+'-'+c],VB[z.verbs[k]][c]))}`:nextEmpty(i));};
window.FM_all=i=>{const z=zones[i];let any=false;z.verbs.forEach((r,k)=>{const x=fmCheckRow(i,k);if(x!==null)any=true;});if(any){try{sfx&&sfx('ok');}catch(e){}}rp(nextEmpty(i));};
window.FM_show=(i,k)=>{const s=PX[i];s.st[k]='shown';sayForms(VB[zones[i].verbs[k]]);rp(nextEmpty(i));};
window.FM_again=i=>{delete PX[i];rp();};

// ---- sortbox ----
function sbxRender(i){const z=zones[i],s=pst(i,()=>({ord:shuffle(z.items.map((_,n)=>n)),placed:{},sel:null,miss:{},msg:''}));
  const n=z.items.length,placedN=Object.keys(s.placed).length,fin=placedN===n;
  if(fin&&!s.rec){s.rec=1;recordZoneStars(z.items.filter((_,k)=>!s.miss[k]).length,n);}
  const chips=s.ord.filter(k=>!(k in s.placed)).map(k=>`<button class="sbx-chip${s.sel===k?' sel':''}" onclick="SBX_pick(${i},${k})">${z.items[k].w}</button>`).join('');
  const bins=z.bins.map((b,bi)=>`<div class="sbx-bin${s.sel!==null?' ready':''}" onclick="SBX_drop(${i},${bi})"><div class="sbx-bn"><b>${b.name}</b><small>${b.hint}</small></div>
   <div class="sbx-in">${z.items.map((it,k)=>s.placed[k]===bi?`<span class="sbx-done">${it.w}</span>`:'').join('')}</div></div>`).join('');
  return `${zoneTag('SORT IT')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>
  <div class="sbx-chips">${fin?'<span class="sbx-all">🎉 All sorted!</span>':chips}</div>
  <p class="sbx-msg">${s.msg}</p>
  <div class="sbx-bins">${bins}</div>
  ${fin?`<div class="pk-fb ok">✅ Sorted without a mistake: <b>${z.items.filter((_,k)=>!s.miss[k]).length} / ${n}</b></div><div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="SBX_again(${i})">🔁 Play again</button></div>`:''}
  ${navRow(true)}`;}
window.SBX_pick=(i,k)=>{const s=PX[i];s.sel=s.sel===k?null:k;s.msg=s.sel===null?'':'👉 Now tap the right box.';if(zones[i].speakItems&&s.sel!==null)say(zones[i].items[k].w);rp();};
window.SBX_drop=(i,bi)=>{const z=zones[i],s=PX[i];if(s.sel===null)return;const k=s.sel;
  if(z.items[k].bin===bi){s.placed[k]=bi;s.sel=null;s.msg='✅ Yes!';try{sfx&&sfx('ok');}catch(e){}addScore&&addScore(2);}
  else{s.miss[k]=1;s.msg='❌ Not that box — try again!';try{registerWrongAnswer();}catch(e){}}
  rp();};
window.SBX_again=i=>{delete PX[i];rp();};

GRADED.add('forms');GRADED.add('sortbox');
const _rz3=renderZone;
renderZone=function(i){const z=zones[i];if(z&&z.type==='vtable')return vtRender(i);if(z&&z.type==='forms')return fmRender(i);if(z&&z.type==='sortbox')return sbxRender(i);return _rz3.apply(this,arguments);};
const _zt3=zoneTasks;
zoneTasks=function(z){if(z.type==='vtable')return 4;if(z.type==='forms')return z.verbs.length*2;if(z.type==='sortbox')return z.items.length;return _zt3(z);};
const css=document.createElement('style');css.textContent=`
.vt-hides{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0 12px}
.vt-hb{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:999px;border:2px solid #e4e1f0;background:#fff;color:#050a30;cursor:pointer}
.vt-hb.on{background:#050a30;color:#ecb83a;border-color:#050a30}
.vt{max-width:900px;margin:0 auto;border:3px solid #ecb83a;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 5px 0 #c99a2a}
.vt-row{display:grid;grid-template-columns:70px 1fr 1fr 1fr 1.2fr 44px;align-items:center;gap:4px;padding:6px 8px;border-top:1px solid #f0ead6}
.vt-row:nth-child(odd):not(.vt-head){background:#fffaf0}
.vt-head{background:#050a30;color:#ecb83a;font-weight:800;font-size:13px;border-top:none}
.vt-pic{font-size:28px;text-align:center;line-height:1;white-space:nowrap}
.vt-pic .emj{width:1em;height:1em}
.vt-c{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.vt-c small{color:#8a86a0;font-size:12px;margin-left:4px}
.vt-w{font:inherit;font-size:18px;font-weight:800;color:#050a30;background:none;border:none;padding:2px 4px;border-radius:8px;cursor:pointer;text-align:left}
.vt-w:hover{background:#fff3d6}
.vt-pl{font-size:15px;color:#444;padding:2px 4px}
.vt-q{font:inherit;font-size:18px;background:#fff3d6;border:2px dashed #ecb83a;border-radius:10px;padding:2px 14px;cursor:pointer}
.vt-play{border:none;background:#050a30;color:#fff;border-radius:12px;width:38px;height:38px;font-size:16px;cursor:pointer}
.vt-tip{text-align:center;color:#8b6b10;font-weight:700;margin-top:10px}
.fm{max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:8px}
.fm-row{display:grid;grid-template-columns:64px 1fr 150px 84px;align-items:center;gap:8px;background:#fff;border:2px solid #e4e1f0;border-radius:16px;padding:6px 8px}
.fm-head{background:none;border:none;font-weight:800;font-size:13px;color:#8b6b10;padding:0 8px}
.fm-row.ok{border-color:#46b356;background:#f0faf0}.fm-row.shown{border-color:#ecb83a;background:#fffaf0}.fm-row.bad{border-color:#e25b5b}
.fm-pic{font-size:26px;text-align:center;line-height:1;white-space:nowrap}.fm-pic .emj{width:1em;height:1em}
.fm-cells{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;min-width:0}
.fm-c{min-width:0}
.fm-c.given.got{background:#e6f7e6;color:#1d6b2a;border:2px solid #46b356}
.fm-c.given{font-weight:800;font-size:18px;color:#050a30;padding:6px 8px;background:#fff6dc;border-radius:10px;text-align:center}
.fm-in{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:7px 8px;border:2px solid #e4e1f0;border-radius:10px;color:#050a30;background:#fff;outline:none}
.fm-in:focus{border-color:#ecb83a}
.fm-in.ok{border-color:#46b356;background:#e6f7e6;font-weight:800;color:#1d6b2a}
.fm-in.bad{border-color:#e25b5b;background:#fdeaea}
.fm-pl{font-size:14px;color:#555}
.fm-act{display:flex;gap:4px;justify-content:flex-end}
.fm-b{border:none;background:#050a30;color:#fff;border-radius:10px;width:36px;height:36px;font-size:15px;cursor:pointer}
.fm-b.h{background:#fff3d6;color:#050a30;border:2px solid #ecb83a}
.fm-ic{font-size:22px}
.sbx-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:48px;margin:6px 0}
.sbx-chip{font:inherit;font-size:16px;font-weight:700;padding:9px 14px;border-radius:999px;border:2px solid #e4e1f0;background:#fff;color:#050a30;cursor:pointer;box-shadow:0 3px 0 #e4e1f0}
.sbx-chip.sel{background:#050a30;color:#ecb83a;border-color:#050a30;box-shadow:0 3px 0 #ecb83a;transform:translateY(-2px)}
.sbx-all{font-weight:800;font-size:18px;color:#1d6b2a}
.sbx-msg{text-align:center;font-weight:700;min-height:22px;margin:4px 0}
.sbx-bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}
.sbx-bin{background:#fff;border:3px solid #ecb83a;border-radius:18px;padding:8px;min-height:120px;cursor:pointer;box-shadow:0 4px 0 #c99a2a;transition:transform .15s}
.sbx-bin.ready:hover{transform:translateY(-2px);background:#fffaf0}
.sbx-bn{text-align:center;margin-bottom:6px}.sbx-bn b{display:block;font-family:'Baloo 2',sans-serif;font-size:20px;color:#050a30}.sbx-bn small{color:#8b6b10;font-weight:700}
.sbx-in{display:flex;flex-direction:column;gap:4px}
.sbx-done{background:#e6f7e6;border:2px solid #46b356;border-radius:10px;padding:4px 8px;font-size:14px;font-weight:700;color:#1d6b2a;text-align:center}
.pk-fb{text-align:center;margin:12px auto 0;max-width:560px;padding:10px 14px;border-radius:14px;font-size:16px}
.pk-fb.ok{background:#e6f7e6;color:#1d6b2a}
@media(max-width:640px){
 .vt-row{grid-template-columns:40px 1fr 1fr 1fr 32px;gap:2px;padding:6px 4px}
 .vt-c.vc3{grid-column:2 / 5;grid-row:2;flex-direction:row}
 .vt-row .vt-play{grid-column:5;grid-row:1}
 .vt-head .vt-c.vc3{display:none}.vt-play-sp{display:none}
 .vt-pic{font-size:17px}.vt-w{font-size:15px}.vt-c small{font-size:10px}.vt-pl{font-size:13px;color:#8b6b10}
 .vt-play{width:30px;height:30px;font-size:13px}
 .fm-row{grid-template-columns:38px 1fr 40px;gap:6px}
 .fm-pl{grid-column:2;grid-row:2;font-size:12px;color:#8b6b10}
 .fm-act{grid-column:3;grid-row:1 / 3}
 .fm-head .fm-pl{display:none}
 .fm-in{font-size:16px;padding:6px}.fm-c.given.got{background:#e6f7e6;color:#1d6b2a;border:2px solid #46b356}
.fm-c.given{font-size:15px;padding:6px 4px}
 .fm-pic{font-size:16px}
 .sbx-bins{grid-template-columns:1fr 1fr}.sbx-bin{min-height:100px}.sbx-bn b{font-size:17px}.sbx-bn small{font-size:11px}
 .sbx-chip{font-size:14px;padding:8px 11px}
}`;
document.head.appendChild(css);
})();
const STANDALONE_LESSON=VB_LESSON;
const STANDALONE_UNIT={id:"verbs1",level:"A2",track:"kids",topic:"Irregular Verbs",title:"Irregular Verbs: be → drink",emoji:"🔤",badge:"Verb Master",sub:"",n:1};
