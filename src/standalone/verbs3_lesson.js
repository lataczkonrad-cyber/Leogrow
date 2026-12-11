/* =====================================================================
   STANDALONE LESSON — All 41 irregular verbs: be → write (grade 5–6, A2)
   Every verb from the user's coursebook list (base form · past simple ·
   past participle · Polish):
   be, begin, break, buy, catch, come, cut, do, drink, eat, fall, feed,
   find, fly, forget, get, give, go, have, hear, know, leave, make, meet,
   read, ride, run, say, see, sink, sit, speak, spend, swim, take, teach,
   tell, think, wear, win, write. Every exercise uses only these verbs.
   Step types vtable/forms/sortbox (part 1) and trio/search/sprint/bingo
   (part 2) are copied in below.
   ===================================================================== */
// [infinitive, past simple, past participle, Polish, picture, IPA inf, IPA past, IPA pp]
const VB=[
 ["be","was/were","been","być","😊","biː","wɒz / wɜː","biːn"],
 ["begin","began","begun","zaczynać","🏁","bɪˈɡɪn","bɪˈɡæn","bɪˈɡʌn"],
 ["break","broke","broken","łamać, psuć","💥","breɪk","brəʊk","ˈbrəʊkən"],
 ["buy","bought","bought","kupować","🛒","baɪ","bɔːt","bɔːt"],
 ["catch","caught","caught","łapać","🧤","kætʃ","kɔːt","kɔːt"],
 ["come","came","come","przychodzić","🚪","kʌm","keɪm","kʌm"],
 ["cut","cut","cut","ciąć","✂️","kʌt","kʌt","kʌt"],
 ["do","did","done","robić (np. lekcje)","📝","duː","dɪd","dʌn"],
 ["drink","drank","drunk","pić","🥤","drɪŋk","dræŋk","drʌŋk"],
 ["eat","ate","eaten","jeść","🍕","iːt","et","ˈiːtn"],
 ["fall","fell","fallen","spadać","🍂","fɔːl","fel","ˈfɔːlən"],
 ["feed","fed","fed","karmić","🐔","fiːd","fed","fed"],
 ["find","found","found","znajdować","🔍","faɪnd","faʊnd","faʊnd"],
 ["fly","flew","flown","latać","✈️","flaɪ","fluː","fləʊn"],
 ["forget","forgot","forgotten","zapominać","🤦","fəˈɡet","fəˈɡɒt","fəˈɡɒtn"],
 ["get","got","got","dostawać","📬","ɡet","ɡɒt","ɡɒt"],
 ["give","gave","given","dawać","🎁","ɡɪv","ɡeɪv","ˈɡɪvn"],
 ["go","went","gone","iść","🚶","ɡəʊ","went","ɡɒn"],
 ["have","had","had","mieć","🎒","hæv","hæd","hæd"],
 ["hear","heard","heard","słyszeć","👂","hɪə","hɜːd","hɜːd"],
 ["know","knew","known","wiedzieć","💡","nəʊ","njuː","nəʊn"],
 ["leave","left","left","wychodzić, odjeżdżać","🧳","liːv","left","left"],
 ["make","made","made","robić (np. ciasto)","🎂","meɪk","meɪd","meɪd"],
 ["meet","met","met","spotykać, poznawać","🤝","miːt","met","met"],
 ["read","read","read","czytać","📖","riːd","red","red"],
 ["ride","rode","ridden","jeździć","🚲","raɪd","rəʊd","ˈrɪdn"],
 ["run","ran","run","biegać","🏃","rʌn","ræn","rʌn"],
 ["say","said","said","mówić (coś)","💬","seɪ","sed","sed"],
 ["see","saw","seen","widzieć","👀","siː","sɔː","siːn"],
 ["sink","sank","sunk","tonąć","⚓","sɪŋk","sæŋk","sʌŋk"],
 ["sit","sat","sat","siedzieć","🪑","sɪt","sæt","sæt"],
 ["speak","spoke","spoken","mówić (językiem), rozmawiać","🗣️","spiːk","spəʊk","ˈspəʊkən"],
 ["spend","spent","spent","wydawać (pieniądze), spędzać (czas)","💸","spend","spent","spent"],
 ["swim","swam","swum","pływać","🏊","swɪm","swæm","swʌm"],
 ["take","took","taken","brać","📸","teɪk","tʊk","ˈteɪkən"],
 ["teach","taught","taught","uczyć (kogoś)","🧑‍🏫","tiːtʃ","tɔːt","tɔːt"],
 ["tell","told","told","mówić (coś komuś)","🤫","tel","təʊld","təʊld"],
 ["think","thought","thought","myśleć","🤔","θɪŋk","θɔːt","θɔːt"],
 ["wear","wore","worn","nosić (ubranie)","👕","weə","wɔː","wɔːn"],
 ["win","won","won","wygrywać","🏆","wɪn","wʌn","wʌn"],
 ["write","wrote","written","pisać","✍️","raɪt","rəʊt","ˈrɪtn"],
];
// wrong forms learners often make — used as tiles in "trio" and as options in "sprint"
const VB_DEC=[["beed","wased"],["beginned","begon"],["breaked","broked"],["buyed","boughten"],["catched","caughten"],["comed","camen"],["cutted","cuted"],["doed","didden"],
 ["drinked","dranken"],["eated","aten"],["falled","fellen"],["feeded","feeden"],["finded","founden"],["flied","flewn"],["forgetted","forgoten"],["getted","goten"],
 ["gived","gaven"],["goed","wented"],["haved","hadden"],["heared","hearen"],["knowed","knewn"],["leaved","leften"],["maked","maden"],["meeted","meten"],
 ["readed","red"],["rided","roden"],["runned","ranned"],["sayed","saiden"],["seed","sawn"],["sinked","sanken"],["sitted","saten"],["speaked","spoked"],
 ["spended","spenden"],["swimmed","swammen"],["taked","tooken"],["teached","taughten"],["telled","tolden"],["thinked","thoughten"],["weared","wored"],["winned","wonnen"],["writed","writen"]];
const VI=w=>VB.findIndex(v=>v[0]===w);
const vrange=(a,b)=>Array.from({length:b-a+1},(_,k)=>a+k);
const G1=vrange(0,7), G2=vrange(8,15), G3=vrange(16,23), G4=vrange(24,31), G5=vrange(32,40), GALL=vrange(0,40);
const three=v=>v[0]+' – '+v[1]+' – '+v[2];
const VCARDS=g=>g.map(i=>({en:three(VB[i]),pl:VB[i][3],emoji:VB[i][4]}));
const VINF=g=>g.map(i=>({en:VB[i][0],pl:VB[i][3],emoji:VB[i][4]}));
const VPAIR=(g,a,b)=>g.map(i=>({en:VB[i][a],pl:VB[i][b]}));
const VCHANT=g=>g.map(i=>({en:VB[i][0]+', '+VB[i][1].replace('/',', ')+', '+VB[i][2],emoji:VB[i][4],pl:VB[i][3]}));
const VW=(...ws)=>ws.map(VI);

/* ---------- grammar boxes ---------- */
const VB_G_THREE=`<p>The big one! 🚀 <b>All 41 irregular verbs</b> from your list, from <b>be</b> to <b>write</b>. Regular verbs just add <b>-ed</b> (<i>play – played – played</i>). Irregular verbs don't — you learn them by heart! 🧠</p>
${TBL(["1️⃣ Infinitive","2️⃣ Past Simple","3️⃣ Past Participle"],[
 ["<b>go</b>","<b>went</b>","<b>gone</b>"],["<b>buy</b>","<b>bought</b>","<b>bought</b>"],["<b>write</b>","<b>wrote</b>","<b>written</b>"]])}
<p style="margin-top:12px;">1️⃣ now / every day / after <i>did, can, will</i> → I <b>go</b> to school by bus. 🚌</p>
<p style="margin-top:6px;">2️⃣ yesterday, last week, ago → Yesterday I <b>went</b> to the park. 🌳</p>
<p style="margin-top:6px;">3️⃣ after <i>have / has</i> → I have never <b>eaten</b> sushi. 🍣</p>
<p style="margin-top:12px;">🗺️ We learn them in <b>five groups of eight</b>: be → do, drink → get, give → meet, read → speak, spend → write. Then we play with all of them together!</p>
<p style="margin-top:6px;">⚠️ <b>be</b> has two past forms: I / he / she / it <b>was</b> — you / we / they <b>were</b>.</p>`;

const VB_G_PATTERNS=`<p>41 verbs, but only <b>four patterns</b> 🧩</p>
${TBL(["Pattern","Verbs","Tip"],[
 ["<b>A – A – A</b><br>all the same","cut – cut – cut<br>read – read – read","read: /riːd/ → /red/ → /red/ — same letters, new sound! 📖"],
 ["<b>A – B – A</b><br>1st = 3rd","come – came – come<br>run – ran – run","Only the middle one changes 🏃"],
 ["<b>A – B – B</b><br>2nd = 3rd","buy, catch, feed, find, get, have, hear, leave, make, meet, say, sit, spend, teach, tell, think, win","Learn one new word, use it twice! 😎"],
 ["<b>A – B – C</b><br>all different","be, begin, break, do, drink, eat, fall, fly, forget, give, go, know, ride, see, sink, speak, swim, take, wear, write","Many 3rd forms end in <b>-n / -en</b>: broken, eaten, given, known, seen, written…"]])}
<p style="margin-top:12px;">🎵 Sound families: <b>i – a – u</b>: begin–began–begun, drink–drank–drunk, sink–sank–sunk, swim–swam–swum.</p>
<p style="margin-top:6px;">🎵 <b>-ought / -aught</b> /ɔːt/: bought, thought · caught, taught.</p>
<p style="margin-top:6px;">❗ Don't mix: <b>fell</b> (spadł) 🍂 — <b>fed</b> (nakarmił) 🐔 — <b>felt</b> isn't on our list!</p>`;

const VB_G_PAST=`<p><b>Past Simple</b> 🕰️ — finished actions: <i>yesterday, last summer, two days ago</i>.</p>
${TBL(["✅ Positive","❌ Negative","❓ Question"],[
 ["I <b>went</b> to the zoo.","I <b>didn't go</b> to the zoo.","<b>Did</b> you <b>go</b> to the zoo?"],
 ["She <b>wrote</b> a letter.","She <b>didn't write</b> a letter.","<b>Did</b> she <b>write</b> a letter?"],
 ["We <b>saw</b> a whale.","We <b>didn't see</b> a whale.","<b>Did</b> you <b>see</b> a whale?"]])}
<p style="margin-top:12px;">❗ After <b>did / didn't</b> → <b>1st form</b>: <i>Did you <b>see</b> that?</i> ✅ — <s>Did you saw</s> ❌</p>
<p style="margin-top:6px;">Short answers: <i>Did you win?</i> — <b>Yes, I did.</b> / <b>No, I didn't.</b></p>
<p style="margin-top:6px;">❗ <b>be</b> is different: <i>I <b>wasn't</b> tired. <b>Were</b> you at home?</i> (no <i>did</i>!)</p>`;

const VB_G_WORDS=`<p>Three verbs mean „mówić”, two verbs mean „robić” 😵 Here's how to choose:</p>
${TBL(["Verb","Use it like this","Example"],[
 ["<b>say</b> – said","say <b>something</b>","She <b>said</b> „hello”. 💬"],
 ["<b>tell</b> – told","tell <b>somebody</b> something / tell a story, a joke","He <b>told me</b> a secret. 🤫"],
 ["<b>speak</b> – spoke","speak <b>a language</b> / speak to somebody","I <b>spoke</b> English in London. 🗣️"],
 ["<b>do</b> – did","homework, the shopping, sport, a test","I <b>did</b> my homework. 📝"],
 ["<b>make</b> – made","a cake, a mess, a mistake, a friend, noise","Mum <b>made</b> a cake. 🎂"]])}
<p style="margin-top:12px;">✅ <i>He <b>told me</b>…</i> — <s>He said me</s> ❌ · ✅ <i>I <b>made</b> a mistake.</i> — <s>I did a mistake</s> ❌</p>
<p style="margin-top:6px;">Also: <b>spend</b> money 💸 / spend time ⏰ · <b>wear</b> clothes 👕 · <b>teach</b> = uczyć kogoś (the teacher <b>taught</b> us)</p>`;

const VB_G_PP=`<p>The <b>3rd form</b> 👀 comes after <b>have / has</b>:</p>
${TBL(["English","Po polsku"],[
 ["Have you ever <b>ridden</b> a horse? 🐴","Czy kiedykolwiek jechałeś/aś konno?"],
 ["I have <b>broken</b> my phone! 📱","Zepsułem/am telefon!"],
 ["She has <b>written</b> a book. ✍️","Ona napisała książkę."],
 ["Have you <b>seen</b> my keys? 🔑","Widziałeś/aś moje klucze?"],
 ["We have <b>won</b>! 🏆","Wygraliśmy!"],
 ["The ship has <b>sunk</b>. ⚓","Statek zatonął."]])}
<p style="margin-top:12px;">✅ <i>I have <b>eaten</b>…</i> — <s>I have ate</s> ❌ · ✅ <i>He has <b>gone</b>…</i> — <s>He has went</s> ❌</p>`;

/* ---------- the lesson ---------- */
const VB_LESSON={id:"verbs-all-41",title:"All 41 irregular verbs: be → write",emoji:"🔤",num:"3",
 intro:"All 41 irregular verbs from your list, from be to write! Learn the three forms and the Polish meaning in five groups, then play with all of them: verb trios, word searches, a sprint, bingo, a story and a big final test.",
 bonus:VINF(GALL),
 zones:[
  /* ===== GROUP 1 · be → do ===== */
  {type:"grammar",label:"Three forms",title:"Three forms 1️⃣2️⃣3️⃣",html:VB_G_THREE},
  {type:"vtable",label:"Verbs 1–8",title:"Verbs 1–8: be → do 📋",sub:"Tap any word to hear it. Tap 🔊 for all three forms. Then hide a column and test yourself!",verbs:G1},
  {type:"cards",label:"Cards 1–8",title:"Flashcards: be → do 🃏",cards:VCARDS(G1)},
  {type:"speak",label:"Say it 1–8",items:VCHANT(G1)},
  {type:"trio",label:"Trios 1–8",title:"Build the verb trio 🧱",sub:"Tap the Past Simple, then the Past Participle. Careful — some tiles are fake forms!",verbs:G1},
  {type:"forms",label:"Type: past",title:"Type the Past Simple ✍️",sub:"Write the 2nd form. For be, write was / were. Press Enter or ✓.",mode:"past",verbs:G1},
  {type:"fill",label:"Fill 1–8",tag:"PAST SIMPLE",items:[
   {before:"I",blank:"was",after:"ill last week, so I stayed at home. 🤒",bank:["was","were","been"],emoji:"😊"},
   {before:"The film",blank:"began",after:"at seven o'clock. 🎬",bank:["began","begun","beginned"],emoji:"🏁"},
   {before:"Kuba",blank:"broke",after:"his arm when he was skiing. 🎿",bank:["broke","broken","breaked"],emoji:"💥"},
   {before:"Mum",blank:"bought",after:"a new jacket for me. 🧥",bank:["bought","buyed","brought"],emoji:"🛒"},
   {before:"Zuzia",blank:"caught",after:"the ball with one hand! ⚾",bank:["caught","catched","bought"],emoji:"🧤"},
   {before:"My cousins",blank:"came",after:"to our house on Sunday. 🏠",bank:["came","come","comed"],emoji:"🚪"},
   {before:"Dad",blank:"cut",after:"the pizza into eight pieces. 🍕",bank:["cut","cutted","cuted"],emoji:"✂️"},
   {before:"We",blank:"did",after:"our homework together. 📚",bank:["did","done","doed"],emoji:"📝"},
  ]},

  /* ===== GROUP 2 · drink → get ===== */
  {type:"vtable",label:"Verbs 9–16",title:"Verbs 9–16: drink → get 📋",sub:"Listen and repeat. Then hide the Polish column — do you remember the meanings?",verbs:G2},
  {type:"cards",label:"Cards 9–16",title:"Flashcards: drink → get 🃏",cards:VCARDS(G2)},
  {type:"find",label:"Find it",cards:VINF(G1.concat(G2)),rounds:12,title:"Which verb is it? 🔎"},
  {type:"trio",label:"Trios 9–16",title:"Build the verb trio 🧱",sub:"Past Simple first, then the Past Participle. Watch out for fake forms!",verbs:G2},
  {type:"forms",label:"Type: 3rd form",title:"Type the Past Participle ✍️",sub:"Now write the 3rd form.",mode:"pp",verbs:G1.concat(G2)},
  {type:"quiz",label:"Don't mix them up",tag:"TRICKY PAIRS",qs:[
   {q:"🍂 Kuba ___ off the chair.",opts:["fell","fed","felt"],correct:0},
   {q:"🐔 Grandma ___ the hens.",opts:["fed","fell","feeded"],correct:0},
   {q:"📬 Zuzia ___ a letter from her cousin.",opts:["got","forgot","gave"],correct:0},
   {q:"🤦 Oh no! I ___ my PE kit.",opts:["forgot","got","found"],correct:0},
   {q:"✈️ The birds ___ over the lake.",opts:["flew","flown","flied"],correct:0},
   {q:"🥤 Leo ___ a big glass of milk.",opts:["drank","drunk","drinked"],correct:0},
   {q:"🍕 We ___ pizza on Friday.",opts:["ate","eaten","eated"],correct:0},
   {q:"🔍 I ___ my phone under the sofa.",opts:["found","finded","find"],correct:0},
  ]},
  {type:"fill",label:"Fill 9–16",tag:"PAST SIMPLE",items:[
   {before:"I was thirsty, so I",blank:"drank",after:"some water. 💧",bank:["drank","drunk","drinked"],emoji:"🥤"},
   {before:"We",blank:"ate",after:"pancakes for breakfast. 🥞",bank:["ate","eaten","eated"],emoji:"🍕"},
   {before:"The leaves",blank:"fell",after:"from the trees. 🌳",bank:["fell","fallen","falled"],emoji:"🍂"},
   {before:"I",blank:"fed",after:"the ducks in the park. 🦆",bank:["fed","feeded","feed"],emoji:"🐔"},
   {before:"Leo",blank:"found",after:"ten złoty in his pocket! 💰",bank:["found","finded","find"],emoji:"🔍"},
   {before:"We",blank:"flew",after:"to Spain last summer. 🇪🇸",bank:["flew","flown","flied"],emoji:"✈️"},
   {before:"Oh no! I",blank:"forgot",after:"my homework. 📚",bank:["forgot","forgotten","forgetted"],emoji:"🤦"},
   {before:"Zuzia",blank:"got",after:"a new bike for her birthday. 🚲",bank:["got","getted","gave"],emoji:"📬"},
  ]},

  /* ===== GROUP 3 · give → meet ===== */
  {type:"vtable",label:"Verbs 17–24",title:"Verbs 17–24: give → meet 📋",sub:"Listen, repeat, hide, check!",verbs:G3},
  {type:"cards",label:"Cards 17–24",title:"Flashcards: give → meet 🃏",cards:VCARDS(G3)},
  {type:"speak",label:"Say it 17–24",items:VCHANT(G3)},
  {type:"trio",label:"Trios 17–24",title:"Build the verb trio 🧱",sub:"Tap the right tiles — 2nd form, then 3rd form.",verbs:G3},
  {type:"forms",label:"Type: both",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G3},
  {type:"match",label:"Meanings 17–24",pairs:VPAIR(G3,0,3).map(p=>({en:p.en,pl:p.pl.split(',')[0]}))},
  {type:"fill",label:"Fill 17–24",tag:"PAST SIMPLE",items:[
   {before:"Grandma",blank:"gave",after:"me a warm scarf. 🧣",bank:["gave","given","gived"],emoji:"🎁"},
   {before:"We",blank:"went",after:"to the cinema on Saturday. 🎬",bank:["went","gone","goed"],emoji:"🚶"},
   {before:"We",blank:"had",after:"spaghetti for dinner. 🍝",bank:["had","haved","have"],emoji:"🎒"},
   {before:"I",blank:"heard",after:"a strange noise in the night. 👻",bank:["heard","heared","hear"],emoji:"👂"},
   {before:"Kuba",blank:"knew",after:"all the answers in the quiz. 🧠",bank:["knew","known","knowed"],emoji:"💡"},
   {before:"The train",blank:"left",after:"at 8:15. 🚆",bank:["left","leaved","leave"],emoji:"🧳"},
   {before:"Zuzia",blank:"made",after:"a chocolate cake. 🍫",bank:["made","maked","did"],emoji:"🎂"},
   {before:"I",blank:"met",after:"my best friend at the park. 🌳",bank:["met","meeted","meet"],emoji:"🤝"},
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"went",options:["went","gone","want"],correct:0},
   {word:"knew",options:["knew","known","new"],correct:0},
   {word:"heard",options:["heard","had","hear"],correct:0},
   {word:"left",options:["left","lift","leave"],correct:0},
   {word:"given",options:["given","gave","give"],correct:0},
   {word:"met",options:["met","made","meet"],correct:0},
  ]},

  /* ===== GROUP 4 · read → speak ===== */
  {type:"vtable",label:"Verbs 25–32",title:"Verbs 25–32: read → speak 📋",sub:"Listen carefully to read – read – read: same letters, different sound!",verbs:G4},
  {type:"cards",label:"Cards 25–32",title:"Flashcards: read → speak 🃏",cards:VCARDS(G4)},
  {type:"trio",label:"Trios 25–32",title:"Build the verb trio 🧱",sub:"Some verbs use the same tile twice!",verbs:G4},
  {type:"forms",label:"Type: both 2",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G4},
  {type:"balloon",label:"Balloon Pop",cards:VINF(G3.concat(G4)),rounds:12},
  {type:"fill",label:"Fill 25–32",tag:"PAST SIMPLE",items:[
   {before:"I",blank:"read",after:"a great comic last night. 📚",bank:["read","readed","red"],emoji:"📖"},
   {before:"We",blank:"rode",after:"our bikes to the lake. 🏞️",bank:["rode","ridden","rided"],emoji:"🚲"},
   {before:"Leo",blank:"ran",after:"to the bus stop. 🚌",bank:["ran","run","runned"],emoji:"🏃"},
   {before:"The teacher",blank:"said",after:"„Good morning!” ☀️",bank:["said","sayed","told"],emoji:"💬"},
   {before:"We",blank:"saw",after:"a dolphin in the sea! 🐬",bank:["saw","seen","seed"],emoji:"👀"},
   {before:"The old boat",blank:"sank",after:"in the storm. 🌊",bank:["sank","sunk","sinked"],emoji:"⚓"},
   {before:"I",blank:"sat",after:"next to Zuzia in class. 🏫",bank:["sat","sitted","sit"],emoji:"🪑"},
   {before:"Kuba",blank:"spoke",after:"English with a tourist. 🗺️",bank:["spoke","spoken","speaked"],emoji:"🗣️"},
  ]},

  /* ===== GROUP 5 · spend → write ===== */
  {type:"vtable",label:"Verbs 33–41",title:"Verbs 33–41: spend → write 📋",sub:"The last nine! Listen, repeat, hide, check.",verbs:G5},
  {type:"cards",label:"Cards 33–41",title:"Flashcards: spend → write 🃏",cards:VCARDS(G5)},
  {type:"speak",label:"Say it 33–41",items:VCHANT(G5)},
  {type:"trio",label:"Trios 33–41",title:"Build the verb trio 🧱",sub:"Last group — you can do it!",verbs:G5},
  {type:"forms",label:"Type: both 3",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G5},
  {type:"match",label:"Meanings 33–41",pairs:VPAIR(G5,0,3).map(p=>({en:p.en,pl:p.pl.split(',')[0]}))},
  {type:"fill",label:"Fill 33–41",tag:"PAST SIMPLE",items:[
   {before:"I",blank:"spent",after:"all my pocket money on sweets. 🍬",bank:["spent","spended","spend"],emoji:"💸"},
   {before:"We",blank:"swam",after:"in the lake every day. 🏞️",bank:["swam","swum","swimmed"],emoji:"🏊"},
   {before:"Dad",blank:"took",after:"lots of photos on holiday. 🏖️",bank:["took","taken","taked"],emoji:"📸"},
   {before:"Mrs Nowak",blank:"taught",after:"us a new song. 🎵",bank:["taught","teached","thought"],emoji:"🧑‍🏫"},
   {before:"Grandpa",blank:"told",after:"us a funny story. 😂",bank:["told","said","telled"],emoji:"🤫"},
   {before:"I",blank:"thought",after:"the test was easy. 📝",bank:["thought","taught","thinked"],emoji:"🤔"},
   {before:"Zuzia",blank:"wore",after:"a red dress to the party. 👗",bank:["wore","worn","weared"],emoji:"👕"},
   {before:"Our team",blank:"won",after:"the match 3:0! ⚽",bank:["won","winned","win"],emoji:"🏆"},
   {before:"Kuba",blank:"wrote",after:"a postcard to his grandma. 💌",bank:["wrote","written","writed"],emoji:"✍️"},
  ]},
  {type:"grammar",label:"Say, tell, do, make",title:"say / tell / speak · do / make 🤔",html:VB_G_WORDS},
  {type:"quiz",label:"Which verb?",tag:"SAY · TELL · SPEAK · DO · MAKE",qs:[
   {q:"Grandpa ___ us a story about pirates. 🏴‍☠️",opts:["told","said","spoke"],correct:0},
   {q:"She ___ „Thank you!” and smiled. 😊",opts:["said","told","spoke"],correct:0},
   {q:"We ___ English with our teacher. 🇬🇧",opts:["spoke","said","told"],correct:0},
   {q:"I ___ my homework after dinner. 📝",opts:["did","made","took"],correct:0},
   {q:"Mum ___ a delicious soup. 🍲",opts:["made","did","had"],correct:0},
   {q:"Oops! I ___ a mistake. ❌",opts:["made","did","took"],correct:0},
   {q:"Kuba ___ me a secret. 🤫",opts:["told","said","spoke"],correct:0},
   {q:"We ___ two weeks at the seaside. 🏖️",opts:["spent","took","sat"],correct:0},
  ]},

  /* ===== ALL 41 — games ===== */
  {type:"vtable",label:"Big table",title:"All 41 verbs: hide & check 🙈",sub:"Hide one column. Say the hidden word, then tap ❓ to check. Can you do the whole table without a mistake?",verbs:GALL},
  {type:"grammar",label:"Patterns",title:"Verb patterns 🧩",html:VB_G_PATTERNS},
  {type:"sortbox",label:"Pattern sort",title:"Sort the verbs into patterns 🧩",sub:"Tap a verb, then tap its box.",bins:[
   {name:"A – A – A",hint:"all the same"},{name:"A – B – A",hint:"1st = 3rd"},{name:"A – B – B",hint:"2nd = 3rd"},{name:"A – B – C",hint:"all different"}],
   items:VW("cut","read","come","run","buy","feed","leave","meet","sit","tell","think","win","begin","break","know","ride","see","swim","take","write").map(i=>{const v=VB[i];
     return {w:three(v),bin:v[0]===v[1]&&v[1]===v[2]?0:v[0]===v[2]?1:v[1]===v[2]?2:3};})},
  {type:"sortbox",label:"Sound families",title:"Sound families 🎵",sub:"Tap a 2nd form to hear it, then put it in its family.",speakItems:true,bins:[
   {name:"i → a → u",hint:"swim – swam – swum"},{name:"-ought / -aught",hint:"bought, caught"},{name:"-ew",hint:"flew, knew"},{name:"-ote / -ode / -oke",hint:"wrote, rode"}],
   items:[{w:"began",bin:0},{w:"drank",bin:0},{w:"sank",bin:0},{w:"swam",bin:0},{w:"bought",bin:1},{w:"caught",bin:1},{w:"taught",bin:1},{w:"thought",bin:1},
    {w:"flew",bin:2},{w:"knew",bin:2},{w:"wrote",bin:3},{w:"rode",bin:3},{w:"broke",bin:3},{w:"spoke",bin:3}]},
  {type:"search",label:"Word search",title:"Word search: Past Simple 🔎",sub:"Find the Past Simple of each verb in the list. Tap the first letter, then the last letter. Words go → and ↓.",seed:5,
   words:VW("begin","catch","drink","fly","know","ride","sink","swim","take","write").map(i=>({w:VB[i][1],clue:VB[i][0]}))},
  {type:"forms",label:"Mixed forms",title:"One form is there — write the others 🧠",sub:"You get one form. Write the missing English forms.",mode:"mix",verbs:VW("begin","catch","do","eat","forget","give","know","leave","ride","see","speak","teach","wear","write")},
  {type:"sprint",label:"Verb sprint",title:"Verb sprint ⏱️",sub:"60 seconds! Answer as many as you can. All 41 verbs can come up!",secs:60},
  {type:"memory",label:"Memory",pairs:memOf(VINF(VW("break","catch","fly","hear","ride","swim","think","win")))},
  {type:"bingo",label:"Verb bingo",title:"Verb bingo 🎱",sub:"Leo says a verb form. Find it on your card and tap it. Not on your card? Tap 🙅. Get a line → BINGO!"},
  {type:"search",label:"Word search 2",title:"Word search: 3rd forms 🔎",sub:"Now find the Past Participle of each verb. Tap the first and the last letter.",seed:9,
   words:VW("break","eat","fall","forget","give","see","speak","swim","take","wear").map(i=>({w:VB[i][2],clue:VB[i][0]}))},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"Past of go?",opts:["went","gone","goed"],correct:0},{q:"3rd form of eat?",opts:["eaten","ate","eated"],correct:0},
   {q:"Past of think?",opts:["thought","taught","thinked"],correct:0},{q:"3rd form of write?",opts:["written","wrote","writed"],correct:0},
   {q:"Past of teach?",opts:["taught","thought","teached"],correct:0},{q:"3rd form of swim?",opts:["swum","swam","swimmed"],correct:0},
   {q:"Past of see?",opts:["saw","seen","seed"],correct:0},{q:"3rd form of be?",opts:["been","was","were"],correct:0},
   {q:"Past of win?",opts:["won","winned","win"],correct:0},{q:"3rd form of ride?",opts:["ridden","rode","rided"],correct:0},
   {q:"Past of leave?",opts:["left","leaved","lived"],correct:0},{q:"3rd form of come?",opts:["come","came","comed"],correct:0},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["bought","caught","taught","given"],odd:3,why:"bought, caught, taught end in -ght. given is a 3rd form ending in -en! 🎁"},
   {opts:["began","drank","swam","swum"],odd:3,why:"began, drank, swam are Past Simple. swum is the 3rd form of swim! 🏊"},
   {opts:["broken","eaten","spoken","said"],odd:3,why:"broken, eaten, spoken end in -en. said doesn't! 💬"},
   {opts:["come","run","cut","teach"],odd:3,why:"come, run and cut have the same 1st and 3rd form (come – came – come). teach – taught – taught doesn't! 🧑‍🏫"},
   {opts:["wrote","rode","spoke","seen"],odd:3,why:"wrote, rode, spoke are Past Simple. seen is the 3rd form of see! 👀"},
   {opts:["say","tell","speak","sit"],odd:3,why:"say, tell, speak all mean „mówić”. sit means „siedzieć”! 🪑"},
  ]},

  /* ===== USING THEM ===== */
  {type:"grammar",label:"Past Simple",title:"Past Simple: positive, negative, questions 🕰️",html:VB_G_PAST},
  {type:"quiz",label:"did + 1st form",tag:"DID · DIDN'T",qs:[
   {q:"Did you ___ the match on TV? 📺",opts:["see","saw","seen"],correct:0},
   {q:"Did Leo ___ the fish? 🐟",opts:["feed","fed","feeded"],correct:0},
   {q:"We didn't ___ to the party. 🎉",opts:["go","went","gone"],correct:0},
   {q:"Where did you ___ your phone? 📱",opts:["find","found","finded"],correct:0},
   {q:"What did you ___ for your birthday? 🎁",opts:["get","got","gotten"],correct:0},
   {q:"I didn't ___ the answer. 🤷",opts:["know","knew","known"],correct:0},
   {q:"Did your team win? — Yes, it ___. 🏆",opts:["did","won","was"],correct:0},
   {q:"___ you at school yesterday? 🏫",opts:["Were","Did","Was"],correct:0},
   {q:"She ___ tired after the race. 🏃",opts:["was","were","did"],correct:0},
   {q:"Kuba didn't ___ his helmet. ⛑️",opts:["wear","wore","worn"],correct:0},
  ]},
  {type:"errors",label:"Find the error",items:[
   {s:"Yesterday I goed to the park.",wrong:2,ok:"Yesterday I went to the park."},
   {s:"Did you saw my cat?",wrong:2,ok:"Did you see my cat?"},
   {s:"We swimmed in the sea.",wrong:1,ok:"We swam in the sea."},
   {s:"She teached us English.",wrong:1,ok:"She taught us English."},
   {s:"I didn't heard the bell.",wrong:2,ok:"I didn't hear the bell."},
   {s:"He said me a secret.",wrong:1,ok:"He told me a secret."},
   {s:"I have wrote a poem.",wrong:2,ok:"I have written a poem."},
   {s:"They was at the cinema.",wrong:1,ok:"They were at the cinema."},
   {s:"Mum buyed new shoes.",wrong:1,ok:"Mum bought new shoes."},
   {s:"I did a big mistake.",wrong:1,ok:"I made a big mistake."},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"We went to the zoo last Sunday.",pl:"Pojechaliśmy do zoo w zeszłą niedzielę."},
   {s:"Did you see the rainbow?",pl:"Czy widziałeś/aś tęczę?"},
   {s:"I forgot my umbrella.",pl:"Zapomniałem/am parasola."},
   {s:"Grandpa told us a funny story.",pl:"Dziadek opowiedział nam zabawną historię."},
   {s:"Our team won the match.",pl:"Nasza drużyna wygrała mecz."},
   {s:"I didn't know the answer.",pl:"Nie znałem/am odpowiedzi."},
   {s:"Have you ever ridden a horse?",pl:"Czy kiedykolwiek jechałeś/aś konno?"},
  ]},
  {type:"sortbox",label:"When?",title:"Every day, yesterday or ever? 🗓️",sub:"Which form is in the sentence? Tap a sentence, then its box.",bins:[
   {name:"1️⃣ every day",hint:"I go…"},{name:"2️⃣ yesterday",hint:"I went…"},{name:"3️⃣ have / has",hint:"I have gone…"}],
   items:[{w:"I ride my bike to school.",bin:0},{w:"We eat lunch at one.",bin:0},{w:"Did you hear that?",bin:0},{w:"She doesn't drink milk.",bin:0},
    {w:"I fell off my bike.",bin:1},{w:"Mum gave me a hug.",bin:1},{w:"We swam in the lake.",bin:1},{w:"Kuba was ill.",bin:1},
    {w:"I have broken my phone!",bin:2},{w:"She has written a song.",bin:2},{w:"Have you seen it?",bin:2},{w:"We have won!",bin:2}]},
  {type:"reading",label:"Story",title:"Leo's crazy summer camp",paras:[
   "<b>Leo's crazy summer camp</b> 🐒⛺",
   "Last summer Leo <b>went</b> to a camp by a lake. The bus <b>left</b> at six in the morning, so he <b>was</b> very sleepy. 😴 On the bus he <b>met</b> a girl called Ola. She <b>knew</b> lots of jokes and she <b>told</b> him ten of them! 😂",
   "The camp <b>began</b> with a big lunch. Leo <b>ate</b> three plates of spaghetti and <b>drank</b> two glasses of juice. 🍝🥤 After lunch everybody <b>swam</b> in the lake. Leo <b>saw</b> a big fish, but he didn't <b>catch</b> it. 🐟",
   "On Tuesday the children <b>rode</b> horses in the forest. 🐴 Leo <b>fell</b> off once, but he didn't <b>break</b> anything. He <b>sat</b> on a log and <b>thought</b>: „I'm OK!” 💪",
   "On Wednesday a teacher <b>taught</b> them to sail. Leo and Ola <b>took</b> a small boat. Suddenly it <b>began</b> to rain and the boat <b>sank</b>! 🌧️⚓ They <b>ran</b> out of the water, laughing.",
   "On the last day there <b>was</b> a running race. Leo <b>wore</b> his lucky green T-shirt and he <b>won</b>! 🏆 He <b>got</b> a medal. 🥇",
   "Leo <b>spent</b> all his pocket money in the camp shop. He <b>bought</b> a postcard and <b>wrote</b> to his grandma: „I <b>had</b> the best week ever!” ✍️💌",
  ]},
  {type:"quiz",label:"Questions",tag:"STORY QUESTIONS",qs:[
   {q:"Why was Leo sleepy on the bus?",opts:["The bus left at six.","He didn't eat.","He swam all night."],correct:0},
   {q:"Who did Leo meet on the bus?",opts:["Ola","Zuzia","His teacher"],correct:0},
   {q:"What did Leo eat for lunch?",opts:["Spaghetti","Pizza","Fish"],correct:0},
   {q:"What did the children do on Tuesday?",opts:["They rode horses.","They sailed.","They had a race."],correct:0},
   {q:"What happened to the boat?",opts:["It sank.","It won a race.","It broke."],correct:0},
   {q:"What did Leo wear in the race?",opts:["His lucky green T-shirt","A red dress","A helmet"],correct:0},
   {q:"What did Leo buy?",opts:["A postcard","A medal","A fish"],correct:0},
  ]},
  {type:"tf",label:"True or false?",title:"True or False?",sub:"Read Leo's story again.",tag:"STORY CHECK",items:[
   {text:"Ola told Leo ten jokes.",answer:0},{text:"Leo caught a big fish.",answer:1},
   {text:"Leo broke his arm when he fell off the horse.",answer:1},{text:"A teacher taught them to sail.",answer:0},
   {text:"Leo won the running race.",answer:0},{text:"Leo wrote to his grandpa.",answer:1},
  ]},
  {type:"dialogue",label:"Chat",title:"What did you do at the weekend? 💬",sub:"Listen to Zuzia and Kuba. Tap 🔊 on a line or ▶ for all of it. Then ask a friend!",
   cast:{"Zuzia":"👧","Kuba":"👦"},lines:[
   ["Kuba","Hi Zuzia! What did you do at the weekend?"],["Zuzia","I went to the mountains with my family. We rode bikes and swam in a lake."],
   ["Kuba","Cool! Did you see any animals?"],["Zuzia","Yes, I saw a deer! I took a photo of it. What about you?"],
   ["Kuba","I had a football match on Saturday. We won 4:2!"],["Zuzia","Great! Did you score a goal?"],
   ["Kuba","No, I didn't, but I ran a lot. Then I spent Sunday at home. I read a book and wrote a story."],
   ["Zuzia","What was the story about?"],["Kuba","A pirate ship that sank. I'll tell you about it tomorrow!"],
  ]},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Listen and type what you hear. Tap 🐢 to hear it slowly.",items:[
   {en:"We went to the zoo."},{en:"She wrote a letter."},{en:"I forgot my keys."},{en:"He bought a new bike."},{en:"They swam in the sea."},{en:"Did you see that?"},{en:"I was very tired."},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"vb3-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Poszedłem do szkoły.",answers:["I went to school","I went to the school"]},
   {prompt:"Ona dała mi prezent.",answers:["She gave me a present","She gave me a gift"]},
   {prompt:"Kupiliśmy chleb.",answers:["We bought bread","We bought some bread"]},
   {prompt:"Wygraliśmy mecz.",answers:["We won the match","We won the game"]},
   {prompt:"Czy widziałeś kota?",answers:["Did you see the cat","Did you see a cat","Did you see my cat"]},
   {prompt:"On napisał list.",answers:["He wrote a letter","He wrote the letter"]},
   {prompt:"Byłam zmęczona.",answers:["I was tired"]},
   {prompt:"Nauczyciel powiedział nam historię.",answers:["The teacher told us a story","Our teacher told us a story","A teacher told us a story","The teacher told us the story"]},
  ]}]},
  {type:"grammar",label:"3rd form",title:"The 3rd form in action 👀",html:VB_G_PP},
  {type:"quiz",label:"Which form?",tag:"2ND OR 3RD FORM?",qs:[
   {q:"Have you ever ___ a horse? 🐴",opts:["ridden","rode","ride"],correct:0},
   {q:"Last year we ___ horses in the mountains. 🐴",opts:["rode","ridden","rided"],correct:0},
   {q:"Oh no! I have ___ my glasses! 👓",opts:["broken","broke","break"],correct:0},
   {q:"She has ___ three books. ✍️",opts:["written","wrote","write"],correct:0},
   {q:"Yesterday she ___ a poem. ✍️",opts:["wrote","written","write"],correct:0},
   {q:"Have you ___ my keys? 🔑",opts:["seen","saw","see"],correct:0},
   {q:"We have ___ the cup! 🏆",opts:["won","win","winned"],correct:0},
   {q:"Where's Leo? — He has ___ home. 🏠",opts:["gone","went","go"],correct:0},
   {q:"I have never ___ in the sea. 🌊",opts:["swum","swam","swim"],correct:0},
   {q:"Have you ___ your lunch? 🥪",opts:["eaten","ate","eat"],correct:0},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"We went to the zoo yesterday.",emoji:"🦁",pl:"Wczoraj poszliśmy do zoo."},
   {en:"I bought a new T-shirt.",emoji:"👕",pl:"Kupiłem/am nową koszulkę."},
   {en:"Did you see the match?",emoji:"⚽",pl:"Widziałeś/aś mecz?"},
   {en:"Grandpa told us a story.",emoji:"📖",pl:"Dziadek opowiedział nam historię."},
   {en:"Have you ever ridden a horse?",emoji:"🐴",pl:"Jechałeś/aś kiedyś konno?"},
  ]},
  {type:"spell",label:"Spell it",words:WL([["bought","🛒"],["caught","🧤"],["thought","🤔"],["taught","🧑‍🏫"],["written","✍️"],["forgotten","🤦"],["ridden","🚲"],["spoken","🗣️"]])},
  {type:"wordle",label:"Wordle",words:WL([["began","🏁"],["broke","💥"],["drank","🥤"],["knew","💡"],["wrote","✍️"],["spent","💸"],["taken","📸"]])},
  {type:"move",label:"Mime it",items:[
   {emoji:"🏊",text:"Swim across the room with your arms! Say: swim – swam – swum! 🏊"},
   {emoji:"🚲",text:"Ride an invisible bike! Say: I rode a bike! ride – rode – ridden."},
   {emoji:"🧤",text:"Catch an invisible ball! Say: I caught it! catch – caught – caught."},
   {emoji:"🏃",text:"Run on the spot for 10 seconds! Say: run – ran – run! 🏃"},
   {emoji:"🪑",text:"Sit down, stand up, sit down again! Say: sit – sat – sat. 🪑"},
   {emoji:"✍️",text:"Write your name in the air with your finger! Say: write – wrote – written."},
  ]},
  {type:"writing",label:"My best holiday",title:"✍️ My best holiday ever",sub:"Write about a great holiday or trip (min. 40 words). Use at least 6 verbs from this lesson in the Past Simple: went, saw, swam, ate, bought, met, rode, took, was, had, won…",
   starters:["Last summer I went to…","I was with…","Every day we swam / rode / ran…","I saw… and I took photos of…","I bought… and I spent…","It was…"],min:40},

  /* ===== FINAL TEST ===== */
  {type:"unittest",label:"Final test",untimed:true,title:"All 41 irregular verbs — final test 📝⭐",minutes:15,sections:[
   {name:"Past Simple 2️⃣",qs:[
    {q:"go →",opts:["went","gone","goed"],correct:0},
    {q:"begin →",opts:["began","begun","beginned"],correct:0},
    {q:"catch →",opts:["caught","catched","bought"],correct:0},
    {q:"see →",opts:["saw","seen","seed"],correct:0},
    {q:"teach →",opts:["taught","thought","teached"],correct:0},
    {q:"wear →",opts:["wore","worn","weared"],correct:0},
    {type:"type",q:"buy → b_____",answers:["bought"]},
    {type:"type",q:"eat → a__",answers:["ate"]},
    {type:"type",q:"leave → l___",answers:["left"]},
    {type:"type",q:"write → w____",answers:["wrote"]},
    {type:"type",q:"swim → s___",answers:["swam"]},
    {type:"type",q:"think → t______",answers:["thought"]},
   ]},
   {name:"3rd form 3️⃣",qs:[
    {q:"be – was/were – ___",opts:["been","be","being"],correct:0},
    {q:"break – broke – ___",opts:["broken","broke","breaked"],correct:0},
    {q:"come – came – ___",opts:["come","came","comed"],correct:0},
    {q:"sink – sank – ___",opts:["sunk","sank","sinked"],correct:0},
    {q:"take – took – ___",opts:["taken","took","tooken"],correct:0},
    {q:"do – did – ___",opts:["done","did","doed"],correct:0},
    {type:"type",q:"forget – forgot – f________",answers:["forgotten"]},
    {type:"type",q:"ride – rode – r_____",answers:["ridden"]},
    {type:"type",q:"know – knew – k____",answers:["known"]},
    {type:"type",q:"speak – spoke – s_____",answers:["spoken"]},
    {type:"type",q:"fly – flew – f____",answers:["flown"]},
   ]},
   {name:"Meanings 🇵🇱",qs:[
    {q:"sink =",opts:["tonąć","siedzieć","śpiewać"],correct:0},
    {q:"leave =",opts:["wychodzić, odjeżdżać","mieszkać","kochać"],correct:0},
    {q:"wear =",opts:["nosić (ubranie)","wygrywać","być"],correct:0},
    {q:"spend =",opts:["wydawać (pieniądze)","wysyłać","mówić"],correct:0},
    {q:"meet =",opts:["spotykać","jeść","karmić"],correct:0},
    {q:"catch =",opts:["łapać","ciąć","przychodzić"],correct:0},
    {type:"type",q:"pływać = s___",answers:["swim"]},
    {type:"type",q:"myśleć = t____",answers:["think"]},
    {type:"type",q:"wygrywać = w__",answers:["win"]},
    {type:"type",q:"zaczynać = b____",answers:["begin"]},
   ]},
   {name:"In sentences 🕰️",qs:[
    {q:"Yesterday we ___ to the cinema.",opts:["went","go","gone"],correct:0},
    {q:"Did you ___ the dog?",opts:["feed","fed","feeded"],correct:0},
    {q:"I have ___ my phone!",opts:["broken","broke","break"],correct:0},
    {q:"They ___ at home last night.",opts:["were","was","been"],correct:0},
    {q:"Have you ever ___ a horse?",opts:["ridden","rode","ride"],correct:0},
    {q:"Grandpa ___ us a story.",opts:["told","said","spoke"],correct:0},
    {q:"I ___ a mistake in the test.",opts:["made","did","took"],correct:0},
    {type:"type",q:"Our team ___ (win) the match.",answers:["won"]},
    {type:"type",q:"I ____ (find) a coin in the park.",answers:["found"]},
    {type:"type",q:"She ____ (sit) next to me.",answers:["sat"]},
    {type:"type",q:"We ____ (spend) a week in Italy.",answers:["spent"]},
    {type:"type",q:"Kuba ____ (run) to school.",answers:["ran"]},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Last summer we flew to Greece. We swam in the sea every day and I ate lots of fish.",q:"How did they get to Greece?",opts:["They flew.","They drove.","They went by bus."],correct:0},
    {say:"Zuzia forgot her lunch, so Kuba gave her half of his sandwich.",q:"What did Kuba give Zuzia?",opts:["Half of his sandwich","His lunch box","An apple"],correct:0},
    {say:"I heard a noise in the garden. I went outside and saw a little hedgehog.",q:"What did the speaker see?",opts:["A hedgehog","A cat","A bird"],correct:0},
    {say:"Our teacher told us a story about a ship that sank in the sea a hundred years ago.",q:"What was the story about?",opts:["A ship that sank","A teacher who swam","A hundred fish"],correct:0},
    {say:"Kuba spent all his money. He bought a book and a football shirt.",q:"What did Kuba buy?",opts:["A book and a football shirt","A ball and a book","A shirt and a hat"],correct:0},
   ]},
  ]},
  {type:"wheel",label:"Fortune Wheel",items:VINF(GALL)},
 ]};

/* =====================================================================
   Step types from part 1: vtable, forms, sortbox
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
function okForm(input,form){const parts=form.split('/').concat(form==='got'?['gotten']:[]);const toks=norm(input).split(/\s*(?:\/|,|\bor\b|\band\b)\s*/).filter(Boolean);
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

/* =====================================================================
   New games for part 2: trio, search, sprint, bingo (+ untimed final test)
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);}
const ok=()=>{try{sfxCorrect();}catch(e){try{sfx('ok');}catch(_){}}};
const bad=()=>{try{sfxWrong();}catch(e){}};
const say=t=>{try{speak(t);}catch(e){}};
const miss=()=>{bad();try{registerWrongAnswer();}catch(e){}};
const pts=n=>{try{addScore(n);}catch(e){}};
const head=(tag,z,sub)=>`${zoneTag(tag)}<h2 class="title">${z.title}</h2>${sub!==false&&z.sub?`<p class="sub">${z.sub}</p>`:''}`;
function finish(i,tag,okN,n,msg){const z=zones[i],s=PX[i];if(!s.rec){s.rec=1;recordZoneStars(okN,n);}
  return `${head(tag,z,false)}<div class="v2-done"><div class="v2-big">🎉</div>${msg||`Right the first time: <b>${okN} / ${n}</b>`}</div><div class="v2-row"><button class="btn secondary" onclick="V2_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
window.V2_again=i=>{clearInterval(SP_T);delete PX[i];rp();};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sayTrio=r=>say(VB[r][0]+', '+VB[r][1].replace('/',', ')+', '+VB[r][2]);

/* ---------- trio: tap the 2nd and 3rd form from tiles ---------- */
function trRender(i){const z=zones[i],n=z.verbs.length,s=pst(i,()=>({k:0,ok:0,miss:false,fill:[],wrong:null,tiles:{}}));
  if(s.k>=n)return finish(i,'VERB TRIOS',s.ok,n,`All trios built! 🧱<br>No mistakes: <b>${s.ok} / ${n}</b>`);
  const r=z.verbs[s.k],v=VB[r],done=s.fill.length>=2;
  const tiles=s.tiles[s.k]||(s.tiles[s.k]=shuffle([...new Set([v[1],v[2]].concat(VB_DEC[r]))]));
  const slot=(c,lab)=>{const f=s.fill[c-1];return `<div class="tr-slot${f?' ok':''}${!f&&s.fill.length===c-1?' cur':''}"><small>${lab}</small><b>${f||'?'}</b></div>`;};
  return `${head('VERB TRIOS',z)}<div class="v2-n">${s.k+1} / ${n}</div>
  <div class="tr-card"><div class="tr-pic">${v[4]}</div><div class="tr-pl">${v[3]}</div>
   <div class="tr-slots"><div class="tr-slot given"><small>1️⃣ Infinitive</small><b>${v[0]}</b></div>${slot(1,'2️⃣ Past Simple')}${slot(2,'3️⃣ Past Participle')}</div></div>
  ${done?`<div class="v2-done small">✅ <b>${three(v)}</b> <button class="v2-say" onclick="TR_say(${i})">🔊</button></div><div class="v2-row"><button class="btn btn-gold" onclick="TR_next(${i})">${s.k+1<n?'Next verb →':'Finish ✔'}</button></div>`
   :`<p class="v2-q">Tap the ${s.fill.length?'<b>3rd form</b> (Past Participle)':'<b>2nd form</b> (Past Simple)'}:</p>
   <div class="tr-tiles">${tiles.map(t=>`<button class="tr-tile${s.wrong===t?' wrong':''}" onclick="TR_tap(${i},'${t}')">${t}</button>`).join('')}</div>`}
  ${navRow(true)}`;}
window.TR_tap=(i,t)=>{const z=zones[i],s=PX[i],r=z.verbs[s.k],want=VB[r][s.fill.length+1];
  if(t===want){s.fill.push(t);s.wrong=null;try{sfx('tap');}catch(e){}if(s.fill.length>=2){if(!s.miss){s.ok++;pts(4);}ok();sayTrio(r);}}
  else{s.wrong=t;s.miss=true;miss();}rp();};
window.TR_say=i=>{const s=PX[i];sayTrio(zones[i].verbs[s.k]);};
window.TR_next=i=>{const s=PX[i];s.k++;s.fill=[];s.miss=false;s.wrong=null;rp();};

/* ---------- search: word search, tap first + last letter ---------- */
function rng(seed){let x=seed*9973+12345;return ()=>{x=(x*16807)%2147483647;return (x-1)/2147483646;};}
function makeGrid(words,seed){
  const N=Math.max(9,Math.max(...words.map(w=>w.length))+2);
  for(let tryN=0;tryN<60;tryN++){const R=rng(seed+tryN*31),g=Array.from({length:N},()=>Array(N).fill('')),pos={};let okAll=true;
    for(const w of words.slice().sort((a,b)=>b.length-a.length)){let placed=false;
      for(let t=0;t<300&&!placed;t++){const d=R()<.5?[0,1]:[1,0],r0=Math.floor(R()*(N-(d[0]?w.length-1:0))),c0=Math.floor(R()*(N-(d[1]?w.length-1:0)));
        let fits=true;for(let j=0;j<w.length;j++){const ch=g[r0+d[0]*j][c0+d[1]*j];if(ch&&ch!==w[j]){fits=false;break;}}
        if(fits){for(let j=0;j<w.length;j++)g[r0+d[0]*j][c0+d[1]*j]=w[j];pos[w]=[r0,c0,d];placed=true;}}
      if(!placed){okAll=false;break;}}
    if(!okAll)continue;
    const L='aaabcddeeeefgghiiklmnnoooprrssttuuvwy';for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!g[r][c])g[r][c]=L[Math.floor(R()*L.length)];
    return {N,g,pos};}
  return null;}
function cellsOf(pos,w){const [r0,c0,d]=pos[w];return Array.from(w,(_,j)=>(r0+d[0]*j)+'-'+(c0+d[1]*j));}
function seRender(i){const z=zones[i],W=z.words.map(x=>x.w),s=pst(i,()=>Object.assign({a:null,found:{},hints:0,miss:0,msg:'',hint:null},makeGrid(W,z.seed||1)));
  const n=W.length,fN=Object.keys(s.found).length;
  if(fN>=n&&!s.rec){s.rec=1;recordZoneStars(Math.max(0,n-s.hints-Math.floor(s.miss/2)),n);}
  const owner={};Object.keys(s.found).forEach(w=>s.found[w].cells.forEach(c=>owner[c]=s.found[w].n));
  let cells='';for(let r=0;r<s.N;r++)for(let c=0;c<s.N;c++){const id=r+'-'+c,o=owner[id];
    cells+=`<button class="se-c${o!==undefined?' f f'+(o%6):''}${s.a===id?' sel':''}${s.hint===id?' hint':''}" onclick="SE_tap(${i},${r},${c})">${s.g[r][c]}</button>`;}
  const list=z.words.map((x,j)=>`<div class="se-w${x.w in s.found?' ok':''}"><span>${VB.find(v=>v[0]===x.clue)?.[4]||''}</span> ${x.clue} → <b>${x.w in s.found?x.w:'?'}</b></div>`).join('');
  return `${head('WORD SEARCH',z)}<div class="se-wrap"><div class="se-grid" style="grid-template-columns:repeat(${s.N},1fr)">${cells}</div>
  <div class="se-side"><div class="se-count">Found: <b>${fN} / ${n}</b></div><div class="se-list">${list}</div>
   ${fN<n?`<button class="btn secondary se-hb" onclick="SE_hint(${i})">💡 Show a first letter</button>`:''}</div></div>
  <p class="v2-msg">${s.msg}</p>
  ${fN>=n?`<div class="v2-done small">🏆 You found all ${n} words!${s.hints?` (💡 ${s.hints} hint${s.hints>1?'s':''})`:''}</div><div class="v2-row"><button class="btn secondary" onclick="V2_again(${i})">🔁 Play again</button></div>`:''}
  ${navRow(true)}`;}
window.SE_tap=(i,r,c)=>{const z=zones[i],s=PX[i],id=r+'-'+c;
  if(s.a===null){s.a=id;s.msg='👉 Now tap the last letter.';rp();return;}
  if(s.a===id){s.a=null;s.msg='';rp();return;}
  const [r0,c0]=s.a.split('-').map(Number);s.a=null;
  if(r0!==r&&c0!==c){s.msg='❌ Words go → or ↓ only. Try again!';rp();return;}
  const dr=Math.sign(r-r0),dc=Math.sign(c-c0),len=Math.max(Math.abs(r-r0),Math.abs(c-c0))+1;
  let w='';for(let j=0;j<len;j++)w+=s.g[r0+dr*j][c0+dc*j];
  const back=w.split('').reverse().join('');
  const sel=Array.from({length:len},(_,j)=>(r0+dr*j)+'-'+(c0+dc*j));
  const hit=z.words.find(x=>(x.w===w||x.w===back)&&!(x.w in s.found));
  if(hit){s.found[hit.w]={n:Object.keys(s.found).length,cells:sel};s.hint=null;s.msg=`✅ ${hit.clue} → <b>${hit.w}</b>`;ok();pts(3);say(hit.clue+', '+hit.w);}
  else{s.miss++;s.msg=`❌ <b>${w}</b> isn't one of the words. Try again!`;bad();}
  rp();};
window.SE_hint=i=>{const z=zones[i],s=PX[i];const x=z.words.find(x=>!(x.w in s.found));if(!x)return;s.hints++;s.hint=cellsOf(s.pos,x.w)[0];s.msg=`💡 ${x.clue} → it starts here!`;rp();};

/* ---------- sprint: 60-second race ---------- */
let SP_T=null;
function spQ(prev){let r;do{r=Math.floor(Math.random()*VB.length);}while(VB.length>1&&r===prev);const v=VB[r],kind=pick(['past','past','pp','pp','pl','back']);
  const others=VB.filter((_,j)=>j!==r);
  let q,ans,pool;
  if(kind==='past'){q=`${v[4]} <b>${v[0]}</b> → Past Simple?`;ans=v[1];pool=[v[2],...VB_DEC[r],pick(others)[1]];}
  else if(kind==='pp'){q=`${v[4]} <b>${v[0]}</b> → 3rd form?`;ans=v[2];pool=[v[1],...VB_DEC[r],pick(others)[2]];}
  else if(kind==='pl'){q=`<b>${v[0]}</b> = ?`;ans=v[3].split(',')[0];pool=shuffle(others).map(o=>o[3].split(',')[0]).filter(p=>p.split(' ')[0]!==ans.split(' ')[0]).slice(0,3);}
  else{q=`<b>${v[1]}</b> ← which verb?`;ans=v[0];pool=shuffle(others).slice(0,3).map(o=>o[0]);}
  pool=[...new Set(pool.filter(p=>p!==ans))];
  return {r,q,ans,opts:shuffle([ans].concat(shuffle(pool).slice(0,2)))};}
function spLeft(s,z){return Math.max(0,Math.ceil(((z.secs||60)*1000-(Date.now()-s.t0))/1000));}
function spRender(i){const z=zones[i],s=pst(i,()=>({ph:'ready',score:0,wrong:0,best:0,q:null,msg:'',t0:0}));
  if(s.ph==='run'&&spLeft(s,z)<=0)spEnd(i);
  if(s.ph==='ready')return `${head('VERB SPRINT',z)}<div class="sp-start"><div class="v2-big">⏱️</div><p>Questions like <b>go → Past Simple?</b>, <b>3rd form?</b>, <b>what does it mean?</b> and <b>went ← which verb?</b></p>
   ${s.best?`<p>🏆 Your best: <b>${s.best}</b></p>`:''}<button class="btn btn-gold" onclick="SP_go(${i})">▶ Start the sprint!</button></div>${navRow(true)}`;
  if(s.ph==='done'){if(!s.rec){s.rec=1;recordZoneStars(Math.min(s.score,15),15);}
    return `${head('VERB SPRINT',z,false)}<div class="v2-done"><div class="v2-big">${s.score>=15?'🏆':'🏁'}</div>Time's up!<br>Correct: <b>${s.score}</b> · Wrong: <b>${s.wrong}</b><br>🏆 Best: <b>${s.best}</b><br><small>${s.score>=20?'Lightning fast! ⚡':s.score>=15?'Super sprint! 🌟':'Try again — can you get 15? 💪'}</small></div>
    <div class="v2-row"><button class="btn btn-gold" onclick="SP_go(${i})">🔁 Sprint again</button></div>${navRow(true)}`;}
  const q=s.q,left=spLeft(s,z);
  return `${head('VERB SPRINT',z,false)}<div class="sp-top"><span class="sp-clock${left<=10?' low':''}">⏱️ <b id="sp-clock">${left}</b> s</span><span class="sp-sc">✅ <b>${s.score}</b></span></div>
  <div class="sp-q">${q.q}</div><div class="sp-opts">${q.opts.map((o,j)=>`<button class="sp-o" onclick="SP_ans(${i},${j})">${o}</button>`).join('')}</div>
  <p class="v2-msg">${s.msg}</p>${navRow(true)}`;}
function spEnd(i){const s=PX[i];s.ph='done';clearInterval(SP_T);s.best=Math.max(s.best,s.score);}
window.SP_go=i=>{const z=zones[i],s=PX[i];s.ph='run';s.score=0;s.wrong=0;s.msg='';s.rec=0;s.t0=Date.now();s.q=spQ(-1);clearInterval(SP_T);
  SP_T=setInterval(()=>{const e=document.getElementById('sp-clock');if(!e||PX[i]!==s||s.ph!=='run'){clearInterval(SP_T);return;}
    const l=spLeft(s,z);e.textContent=l;if(l<=10)e.parentNode.classList.add('low');if(l<=0){spEnd(i);try{sfx('win');}catch(_){}rp();}},250);rp();};
window.SP_ans=(i,j)=>{const z=zones[i],s=PX[i];if(s.ph!=='run')return;if(spLeft(s,z)<=0){spEnd(i);rp();return;}
  const q=s.q,o=q.opts[j];
  if(o===q.ans){s.score++;pts(1);try{sfx('tap');}catch(e){}s.msg=`✅ ${three(VB[q.r])}`;}
  else{s.wrong++;bad();s.msg=`❌ It's <b>${q.ans}</b> — ${three(VB[q.r])}`;}
  s.q=spQ(q.r);rp();};

/* ---------- bingo: listen and tap ---------- */
const BG_POOL=[...new Set(VB.flatMap(v=>[v[0],...v[1].split('/'),v[2]]))];
const vOf=w=>VB.find(v=>v.slice(0,3).some(f=>f.split('/').includes(w)));
function bgNew(){const board=shuffle(BG_POOL).slice(0,9);const rest=shuffle(BG_POOL.filter(w=>!board.includes(w))).slice(0,7);
  return {ph:'ready',board,calls:shuffle(board.concat(rest)),k:0,marked:[],miss:0,firstOk:0,peek:false,wrong:null,msg:'',games:0};}
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function bgLine(s){return LINES.find(l=>l.every(j=>s.marked.includes(j)));}
function bgCall(s){const w=s.calls[s.k];const v=vOf(w);say(w);return v;}
function bgRender(i){const z=zones[i],s=pst(i,bgNew);
  const line=bgLine(s)||[];
  const grid=`<div class="bg-grid">${s.board.map((w,j)=>`<button class="bg-c${s.marked.includes(j)?' on':''}${line.includes(j)?' line':''}${s.wrong===j?' wrong':''}" ${s.ph!=='run'?'disabled':''} onclick="BG_tap(${i},${j})">${w}</button>`).join('')}</div>`;
  if(s.ph==='ready')return `${head('VERB BINGO',z)}${grid}<div class="v2-row"><button class="btn btn-gold" onclick="BG_go(${i})">▶ Start bingo! 🔊</button></div><p class="v2-msg">🔊 Turn the sound on. Leo says one verb form at a time.</p>${navRow(true)}`;
  if(s.ph==='done'){if(!s.rec){s.rec=1;recordZoneStars(Math.max(0,s.k-s.miss),Math.max(1,s.k));}
    return `${head('VERB BINGO',z,false)}${grid}<div class="v2-done"><div class="v2-big">🎱</div><b>BINGO!</b> You did it in ${s.k} calls with <b>${s.miss}</b> mistake${s.miss===1?'':'s'}.</div>
    <div class="v2-row"><button class="btn btn-gold" onclick="BG_new(${i})">🔁 New card</button></div>${navRow(true)}`;}
  const w=s.calls[s.k];
  return `${head('VERB BINGO',z,false)}<div class="bg-top"><span class="v2-n">Call ${s.k+1}</span>
   <button class="btn secondary bg-b" onclick="BG_again(${i})">🔊 Again</button>
   <button class="btn secondary bg-b" onclick="BG_peek(${i})">👀 ${s.peek?`<b>${w}</b>`:'Show it'}</button></div>
  ${grid}<div class="v2-row"><button class="btn secondary" onclick="BG_not(${i})">🙅 Not on my card</button></div><p class="v2-msg">${s.msg}</p>${navRow(true)}`;}
function bgNext(i){const s=PX[i];if(bgLine(s)){s.ph='done';ok();say('Bingo!');rp();return;}s.k++;s.peek=false;s.wrong=null;if(s.k>=s.calls.length){s.ph='done';rp();return;}rp();setTimeout(()=>bgCall(s),350);}
window.BG_go=i=>{const s=PX[i];s.ph='run';rp();bgCall(s);};
window.BG_new=i=>{const g=(PX[i]&&PX[i].games||0)+1;PX[i]=bgNew();PX[i].games=g;PX[i].ph='run';rp();bgCall(PX[i]);};
window.BG_again=i=>bgCall(PX[i]);
window.BG_peek=i=>{const s=PX[i];if(!s.peek){s.peek=true;}rp();};
window.BG_tap=(i,j)=>{const s=PX[i],w=s.calls[s.k];if(s.marked.includes(j))return;
  if(s.board[j]===w){s.marked.push(j);try{sfx('tap');}catch(e){}pts(2);const v=vOf(w);s.msg=`✅ <b>${w}</b> — ${three(v)}`;bgNext(i);}
  else{s.miss++;s.wrong=j;s.msg='❌ Not that one. Listen again! 🔊';miss();rp();}};
window.BG_not=i=>{const s=PX[i],w=s.calls[s.k];
  if(!s.board.includes(w)){const v=vOf(w);s.msg=`✅ Right — <b>${w}</b> (${three(v)}) isn't on your card.`;try{sfx('tap');}catch(e){}bgNext(i);}
  else{s.miss++;s.msg='❌ It IS on your card! Look again. 👀';miss();rp();}};

/* ---------- wire them in ---------- */
const R={trio:trRender,search:seRender,sprint:spRender,bingo:bgRender};
Object.keys(R).forEach(t=>GRADED.add(t));
const _rz=renderZone;
renderZone=function(i){const z=zones[i];
  if(z&&R[z.type])return R[z.type](i);
  let h=_rz.apply(this,arguments);
  if(z&&z.type==='unittest'&&z.untimed){   // no clock in this test
    h=h.replace(` · ${z.minutes} minutes`,' · no time limit')
       .replace(/⏱️ The clock starts[^<]*<b>Start the test<\/b>[^<]*/,'🕊️ There is no clock — take your time. Tap <b>Finish the test</b> when you are ready.')
       .replace(/<span id="shtClock" class="sht-clock">[^<]*<\/span>/,`<span class="sht-clock">${/✔ Finished/.test(h)?'✔ Finished':'🕊️ No time limit'}</span>`)
       .replace('Start the test ⏱️','Start the test ▶');}
  return h;};
const _st=window.SH_utStart;
window.SH_utStart=function(i){const z=zones[i];if(z&&z.untimed){const m=z.minutes;z.minutes=1e6;try{_st(i);}finally{z.minutes=m;}}else _st(i);};
const _zt=zoneTasks;
zoneTasks=function(z){switch(z.type){case'trio':return z.verbs.length*2;case'search':return z.words.length;case'sprint':return 10;case'bingo':return 8;}return _zt(z);};
const css=document.createElement('style');css.textContent=`
.v2-n{text-align:center;font-weight:800;color:#8b6b10;margin:2px 0 6px}
.v2-q{text-align:center;font-weight:700;font-size:17px;margin:10px 0 6px;color:#050a30}
.v2-msg{text-align:center;font-weight:700;min-height:24px;margin:8px 0;color:#050a30}
.v2-row{text-align:center;margin:12px 0 4px}
.v2-done{text-align:center;margin:14px auto 0;max-width:560px;padding:14px 16px;border-radius:18px;background:#e6f7e6;color:#1d6b2a;font-size:18px;line-height:1.5}
.v2-done.small{font-size:17px;padding:10px 14px}
.v2-big{font-size:52px;line-height:1.1}
.v2-say{border:none;background:#050a30;color:#fff;border-radius:10px;padding:4px 10px;cursor:pointer;font-size:15px;margin-left:6px}
.tr-card{max-width:620px;margin:6px auto 4px;background:#fff;border:3px solid #ecb83a;border-radius:22px;padding:14px;box-shadow:0 5px 0 #c99a2a;text-align:center}
.tr-pic{font-size:54px;line-height:1}.tr-pic .emj{width:1em;height:1em}
.tr-pl{color:#8b6b10;font-weight:700;margin:4px 0 10px}
.tr-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tr-slot{border:2px dashed #e4e1f0;border-radius:14px;padding:8px 4px;min-height:58px;display:flex;flex-direction:column;justify-content:center}
.tr-slot small{font-size:11px;color:#8a86a0;font-weight:700}
.tr-slot b{font-family:'Baloo 2',sans-serif;font-size:22px;color:#050a30;overflow-wrap:anywhere}
.tr-slot.given{border-style:solid;background:#fff6dc;border-color:#ecb83a}
.tr-slot.cur{border-color:#050a30;background:#f4f3fb}
.tr-slot.ok{border-style:solid;border-color:#46b356;background:#e6f7e6}.tr-slot.ok b{color:#1d6b2a}
.tr-tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:620px;margin:0 auto}
.tr-tile{font:inherit;font-size:19px;font-weight:800;padding:10px 18px;border-radius:14px;border:2px solid #e4e1f0;background:#fff;color:#050a30;cursor:pointer;box-shadow:0 4px 0 #e4e1f0}
.tr-tile:hover{border-color:#ecb83a}
.tr-tile.wrong{background:#fdeaea;border-color:#e25b5b;box-shadow:0 4px 0 #e25b5b;animation:v2shake .35s}
@keyframes v2shake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.se-wrap{display:flex;gap:18px;justify-content:center;align-items:flex-start;flex-wrap:wrap}
.se-grid{display:grid;gap:3px;width:min(100%,460px);background:#050a30;padding:8px;border-radius:18px;box-shadow:0 5px 0 #ecb83a}
.se-c{aspect-ratio:1;border:none;border-radius:7px;background:#fffaf0;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:clamp(14px,4vw,22px);color:#050a30;cursor:pointer;padding:0;text-transform:uppercase;line-height:1}
.se-c.sel{background:#ecb83a;outline:3px solid #fff}
.se-c.hint{background:#ffd873;animation:v2pulse 1s infinite}
@keyframes v2pulse{50%{transform:scale(1.12)}}
.se-c.f0{background:#bfe8c4}.se-c.f1{background:#c9dcff}.se-c.f2{background:#f8c9d8}.se-c.f3{background:#ffe0a8}.se-c.f4{background:#ddd0ff}.se-c.f5{background:#b9ecea}
.se-side{min-width:220px;max-width:300px;flex:1}
.se-count{font-weight:800;color:#050a30;margin-bottom:6px;text-align:center}
.se-list{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.se-w{background:#fff;border:2px solid #e4e1f0;border-radius:12px;padding:5px 8px;font-size:15px;color:#050a30}
.se-w span .emj{width:18px;height:18px;vertical-align:-3px}
.se-w.ok{border-color:#46b356;background:#f0faf0}.se-w.ok b{color:#1d6b2a}
.se-hb{display:block;margin:10px auto 0;font-size:14px}
.sp-start{text-align:center;max-width:520px;margin:10px auto;background:#fff6dc;border:2px solid #ecb83a;border-radius:20px;padding:16px}
.sp-top{display:flex;justify-content:center;gap:14px;margin:4px 0 12px}
.sp-clock,.sp-sc{font-family:'Baloo 2',sans-serif;font-size:22px;background:#fff6dc;border:2px solid #ecb83a;border-radius:14px;padding:2px 16px;color:#050a30}
.sp-clock.low{background:#fdeaea;border-color:#e25b5b;color:#a12828}
.sp-q{text-align:center;font-size:26px;color:#050a30;background:#fff;border:3px solid #050a30;border-radius:20px;padding:16px;max-width:520px;margin:0 auto 12px}
.sp-q .emj{width:30px;height:30px;vertical-align:-6px}
.sp-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:520px;margin:0 auto}
.sp-o{font:inherit;font-size:19px;font-weight:800;padding:14px 6px;border-radius:16px;border:2px solid #e4e1f0;background:#fff;color:#050a30;cursor:pointer;box-shadow:0 4px 0 #e4e1f0}
.sp-o:hover{border-color:#ecb83a}
.bg-top{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.bg-b{font-size:15px;padding:8px 14px}
.bg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:420px;margin:6px auto;background:#050a30;padding:10px;border-radius:20px;box-shadow:0 5px 0 #ecb83a}
.bg-c{aspect-ratio:1.4;border:none;border-radius:14px;background:#fffaf0;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:clamp(16px,4.6vw,24px);color:#050a30;cursor:pointer;position:relative}
.bg-c.on{background:#46b356;color:#fff}
.bg-c.on::after{content:'✓';position:absolute;top:2px;right:8px;font-size:14px}
.bg-c.line{background:#ecb83a;color:#050a30}
.bg-c.wrong{background:#fdeaea;animation:v2shake .35s}
@media(max-width:640px){
 .tr-slot b{font-size:17px}.tr-tile{font-size:17px;padding:9px 14px}
 .sp-q{font-size:21px;padding:12px}.sp-o{font-size:16px;padding:12px 4px}
 .se-side{min-width:0;max-width:none;width:100%}
 .se-grid{gap:2px;padding:6px}
}`;
document.head.appendChild(css);
})();
const STANDALONE_LESSON=VB_LESSON;
const STANDALONE_UNIT={id:"verbs3",level:"A2",track:"kids",topic:"Irregular Verbs",title:"All 41 irregular verbs: be → write",emoji:"🔤",badge:"Verb Champion",sub:"",n:3};
