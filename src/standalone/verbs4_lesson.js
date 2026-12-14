/* =====================================================================
   STANDALONE LESSON — All 65 irregular verbs: be → write (grade 5–7, A2)
   Every verb from the user's coursebook page "Irregular verbs" (p. 123):
   base form · past simple · past participle · Polish, in the book's order.
   Every exercise uses only these verbs. Step types vtable/forms/sortbox,
   trio/search/sprint/bingo are copied in below (from verbs lessons 1–3).
   ===================================================================== */
// [infinitive, past simple, past participle, Polish, picture, IPA inf, IPA past, IPA pp]
const VB=[
 ["be","was/were","been","być","😊","biː","wɒz / wɜː","biːn"],
 ["become","became","become","stawać się","🦋","bɪˈkʌm","bɪˈkeɪm","bɪˈkʌm"],
 ["break","broke","broken","łamać, psuć (się)","💥","breɪk","brəʊk","ˈbrəʊkən"],
 ["bring","brought","brought","przynosić","🧺","brɪŋ","brɔːt","brɔːt"],
 ["build","built","built","budować","🏗️","bɪld","bɪlt","bɪlt"],
 ["buy","bought","bought","kupować","🛒","baɪ","bɔːt","bɔːt"],
 ["catch","caught","caught","łapać","🧤","kætʃ","kɔːt","kɔːt"],
 ["choose","chose","chosen","wybierać","👉","tʃuːz","tʃəʊz","ˈtʃəʊzn"],
 ["come","came","come","przychodzić","🚪","kʌm","keɪm","kʌm"],
 ["cost","cost","cost","kosztować","🏷️","kɒst","kɒst","kɒst"],
 ["cut","cut","cut","ciąć","✂️","kʌt","kʌt","kʌt"],
 ["do","did","done","robić (np. lekcje)","📝","duː","dɪd","dʌn"],
 ["draw","drew","drawn","rysować","🖍️","drɔː","druː","drɔːn"],
 ["dream","dreamed/dreamt","dreamed/dreamt","śnić, marzyć","💭","driːm","driːmd / dremt","driːmd / dremt"],
 ["drink","drank","drunk","pić","🥤","drɪŋk","dræŋk","drʌŋk"],
 ["drive","drove","driven","prowadzić samochód","🚗","draɪv","drəʊv","ˈdrɪvn"],
 ["eat","ate","eaten","jeść","🍕","iːt","et","ˈiːtn"],
 ["fall","fell","fallen","upadać","🍂","fɔːl","fel","ˈfɔːlən"],
 ["feed","fed","fed","karmić","🐔","fiːd","fed","fed"],
 ["feel","felt","felt","czuć (się)","🥰","fiːl","felt","felt"],
 ["find","found","found","znajdować","🔍","faɪnd","faʊnd","faʊnd"],
 ["fly","flew","flown","latać","✈️","flaɪ","fluː","fləʊn"],
 ["forget","forgot","forgotten","zapominać","🤦","fəˈɡet","fəˈɡɒt","fəˈɡɒtn"],
 ["get","got","got","dostawać","📬","ɡet","ɡɒt","ɡɒt"],
 ["give","gave","given","dawać","🎁","ɡɪv","ɡeɪv","ˈɡɪvn"],
 ["go","went","gone","iść, jechać","🚶","ɡəʊ","went","ɡɒn"],
 ["grow","grew","grown","rosnąć, sadzić","🌱","ɡrəʊ","ɡruː","ɡrəʊn"],
 ["hang","hung","hung","wisieć, wieszać","🖼️","hæŋ","hʌŋ","hʌŋ"],
 ["have","had","had","mieć","🎒","hæv","hæd","hæd"],
 ["hear","heard","heard","słyszeć","👂","hɪə","hɜːd","hɜːd"],
 ["keep","kept","kept","(za)trzymać","🔒","kiːp","kept","kept"],
 ["know","knew","known","wiedzieć, znać","💡","nəʊ","njuː","nəʊn"],
 ["learn","learned/learnt","learned/learnt","uczyć się","📚","lɜːn","lɜːnd / lɜːnt","lɜːnd / lɜːnt"],
 ["leave","left","left","opuszczać, wychodzić","🧳","liːv","left","left"],
 ["lend","lent","lent","pożyczać (komuś)","🤲","lend","lent","lent"],
 ["lie","lay","lain","leżeć, kłaść się","🛌","laɪ","leɪ","leɪn"],
 ["lose","lost","lost","gubić, stracić","😞","luːz","lɒst","lɒst"],
 ["make","made","made","robić (np. ciasto)","🎂","meɪk","meɪd","meɪd"],
 ["meet","met","met","spotykać","🤝","miːt","met","met"],
 ["pay","paid","paid","płacić","💳","peɪ","peɪd","peɪd"],
 ["put","put","put","kłaść (coś)","📦","pʊt","pʊt","pʊt"],
 ["read","read","read","czytać","📖","riːd","red","red"],
 ["ride","rode","ridden","jeździć (na)","🚲","raɪd","rəʊd","ˈrɪdn"],
 ["run","ran","run","biegać","🏃","rʌn","ræn","rʌn"],
 ["say","said","said","mówić (coś)","💬","seɪ","sed","sed"],
 ["see","saw","seen","widzieć","👀","siː","sɔː","siːn"],
 ["send","sent","sent","wysyłać","📨","send","sent","sent"],
 ["set","set","set","ustawiać, nakrywać (do stołu)","🍽️","set","set","set"],
 ["sing","sang","sung","śpiewać","🎤","sɪŋ","sæŋ","sʌŋ"],
 ["sit","sat","sat","siedzieć","🪑","sɪt","sæt","sæt"],
 ["sleep","slept","slept","spać","😴","sliːp","slept","slept"],
 ["speak","spoke","spoken","mówić (językiem), rozmawiać","🗣️","spiːk","spəʊk","ˈspəʊkən"],
 ["spend","spent","spent","spędzać, wydawać","💸","spend","spent","spent"],
 ["spell","spelt/spelled","spelt/spelled","literować","🔤","spel","spelt / speld","spelt / speld"],
 ["stand","stood","stood","stać","🧍","stænd","stʊd","stʊd"],
 ["swim","swam","swum","pływać","🏊","swɪm","swæm","swʌm"],
 ["take","took","taken","brać","📸","teɪk","tʊk","ˈteɪkən"],
 ["tell","told","told","powiedzieć, opowiadać","🤫","tel","təʊld","təʊld"],
 ["think","thought","thought","myśleć","🤔","θɪŋk","θɔːt","θɔːt"],
 ["throw","threw","thrown","rzucać","🥏","θrəʊ","θruː","θrəʊn"],
 ["understand","understood","understood","rozumieć","🧠","ˌʌndəˈstænd","ˌʌndəˈstʊd","ˌʌndəˈstʊd"],
 ["wake","woke","woken","budzić (się)","⏰","weɪk","wəʊk","ˈwəʊkən"],
 ["wear","wore","worn","nosić, mieć na sobie","👕","weə","wɔː","wɔːn"],
 ["win","won","won","wygrywać","🏆","wɪn","wʌn","wʌn"],
 ["write","wrote","written","pisać","✍️","raɪt","rəʊt","ˈrɪtn"],
];
// wrong forms learners often make — used as tiles in "trio" and as options in "sprint"
const VB_DECM={be:["beed","wased"],become:["becomed","becamen"],break:["breaked","broked"],bring:["bringed","brang"],build:["builded","builten"],
 buy:["buyed","boughten"],catch:["catched","caughten"],choose:["choosed","chosed"],come:["comed","camen"],cost:["costed","costen"],cut:["cutted","cuted"],
 do:["doed","didden"],draw:["drawed","drewn"],dream:["dreamen","drempt"],drink:["drinked","dranken"],drive:["drived","droven"],eat:["eated","aten"],
 fall:["falled","fellen"],feed:["feeded","feeden"],feel:["feeled","fealt"],find:["finded","founden"],fly:["flied","flewn"],forget:["forgetted","forgoten"],
 get:["getted","goten"],give:["gived","gaven"],go:["goed","wented"],grow:["growed","grewn"],hang:["hanged","hungen"],have:["haved","hadden"],
 hear:["heared","hearen"],keep:["keeped","kepten"],know:["knowed","knewn"],learn:["learnen","lernt"],leave:["leaved","leften"],lend:["lended","lenten"],
 lie:["lied","layen"],lose:["losed","losten"],make:["maked","maden"],meet:["meeted","meten"],pay:["payed","paiden"],put:["putted","puten"],
 read:["readed","red"],ride:["rided","roden"],run:["runned","ranned"],say:["sayed","saiden"],see:["seed","sawn"],send:["sended","senten"],
 set:["setted","seten"],sing:["singed","sangen"],sit:["sitted","saten"],sleep:["sleeped","slepten"],speak:["speaked","spoked"],spend:["spended","spenden"],
 spell:["spellen","spelten"],stand:["standed","stooden"],swim:["swimmed","swammen"],take:["taked","tooken"],tell:["telled","tolden"],think:["thinked","thoughten"],
 throw:["throwed","threwn"],understand:["understanded","understooden"],wake:["waked","woked"],wear:["weared","wored"],win:["winned","wonnen"],write:["writed","writen"]};
const VB_DEC=VB.map(v=>VB_DECM[v[0]]);
const VI=w=>VB.findIndex(v=>v[0]===w);
const vrange=(a,b)=>Array.from({length:b-a+1},(_,k)=>a+k);
const G1=vrange(0,7), G2=vrange(8,15), G3=vrange(16,23), G4=vrange(24,31), G5=vrange(32,39), G6=vrange(40,47), G7=vrange(48,55), G8=vrange(56,64), GALL=vrange(0,64);
const three=v=>v[0]+' – '+v[1]+' – '+v[2];
const VCARDS=g=>g.map(i=>({en:three(VB[i]),pl:VB[i][3],emoji:VB[i][4]}));
const VINF=g=>g.map(i=>({en:VB[i][0],pl:VB[i][3],emoji:VB[i][4]}));
const VPAIR=(g,a,b)=>g.map(i=>({en:VB[i][a],pl:VB[i][b]}));
const VCHANT=g=>g.map(i=>({en:VB[i][0]+', '+VB[i][1].replace(/\//g,', ')+', '+VB[i][2].replace(/\//g,', '),emoji:VB[i][4],pl:VB[i][3]}));
const VW=(...ws)=>ws.map(VI);
const VMEAN=g=>VPAIR(g,0,3).map(p=>({en:p.en,pl:p.pl.split(',')[0]}));

/* ---------- grammar boxes ---------- */
const VB_G_THREE=`<p>The biggest one yet! 🚀 <b>All 65 irregular verbs</b> from your list, from <b>be</b> to <b>write</b>. Regular verbs just add <b>-ed</b> (<i>play – played – played</i>). Irregular verbs don't — you learn them by heart! 🧠</p>
${TBL(["1️⃣ Infinitive","2️⃣ Past Simple","3️⃣ Past Participle"],[
 ["<b>bring</b>","<b>brought</b>","<b>brought</b>"],["<b>draw</b>","<b>drew</b>","<b>drawn</b>"],["<b>sing</b>","<b>sang</b>","<b>sung</b>"]])}
<p style="margin-top:12px;">1️⃣ now / every day / after <i>did, can, will</i> → I <b>sing</b> in the school choir. 🎤</p>
<p style="margin-top:6px;">2️⃣ yesterday, last week, ago → Yesterday I <b>sang</b> a song for Grandma. 👵</p>
<p style="margin-top:6px;">3️⃣ after <i>have / has</i> → I have never <b>sung</b> on a stage. 🎭</p>
<p style="margin-top:12px;">🗺️ We learn them in <b>eight groups of eight</b>: be → choose, come → drive, eat → get, give → know, learn → pay, put → set, sing → swim, take → write. Then we play with all of them together!</p>
<p style="margin-top:6px;">⚠️ <b>be</b> has two past forms: I / he / she / it <b>was</b> — you / we / they <b>were</b>.</p>
<p style="margin-top:6px;">⚠️ Three verbs have <b>two correct forms</b>: dream – <b>dreamed / dreamt</b>, learn – <b>learned / learnt</b>, spell – <b>spelt / spelled</b>. Both are OK! 👍</p>`;

const VB_G_PATTERNS=`<p>65 verbs, but only <b>four patterns</b> 🧩</p>
${TBL(["Pattern","Verbs","Tip"],[
 ["<b>A – A – A</b><br>all the same","cost, cut, put, read, set","read: /riːd/ → /red/ → /red/ — same letters, new sound! 📖"],
 ["<b>A – B – A</b><br>1st = 3rd","become, come, run","Only the middle one changes 🏃"],
 ["<b>A – B – B</b><br>2nd = 3rd","bring, build, buy, catch, dream, feed, feel, find, get, hang, have, hear, keep, learn, leave, lend, lose, make, meet, pay, say, send, sit, sleep, spell, spend, stand, tell, think, understand, win","The biggest group! Learn one new word, use it twice! 😎"],
 ["<b>A – B – C</b><br>all different","be, break, choose, do, draw, drink, drive, eat, fall, fly, forget, give, go, grow, know, lie, ride, see, sing, speak, swim, take, throw, wake, wear, write","Many 3rd forms end in <b>-n / -en</b>: chosen, drawn, driven, grown, thrown, woken, written…"]])}
<p style="margin-top:12px;">🎵 Sound families: <b>i – a – u</b>: drink–drank–drunk, sing–sang–sung, swim–swam–swum.</p>
<p style="margin-top:6px;">🎵 <b>-ew → -own</b>: draw–drew–drawn, fly–flew–flown, grow–grew–grown, know–knew–known, throw–threw–thrown.</p>
<p style="margin-top:6px;">🎵 <b>-ought / -aught</b> /ɔːt/: bought, brought, thought · caught.</p>
<p style="margin-top:6px;">🎵 <b>-eep → -ept</b>: keep–kept, sleep–slept · <b>-end → -ent</b>: lend–lent, send–sent, spend–spent.</p>`;

const VB_G_PAST=`<p><b>Past Simple</b> 🕰️ — finished actions: <i>yesterday, last summer, two days ago</i>.</p>
${TBL(["✅ Positive","❌ Negative","❓ Question"],[
 ["I <b>slept</b> well.","I <b>didn't sleep</b> well.","<b>Did</b> you <b>sleep</b> well?"],
 ["She <b>drew</b> a dragon.","She <b>didn't draw</b> a dragon.","<b>Did</b> she <b>draw</b> a dragon?"],
 ["We <b>paid</b> for the tickets.","We <b>didn't pay</b> for the tickets.","<b>Did</b> you <b>pay</b> for the tickets?"]])}
<p style="margin-top:12px;">❗ After <b>did / didn't</b> → <b>1st form</b>: <i>Did you <b>bring</b> it?</i> ✅ — <s>Did you brought</s> ❌</p>
<p style="margin-top:6px;">Short answers: <i>Did you win?</i> — <b>Yes, I did.</b> / <b>No, I didn't.</b></p>
<p style="margin-top:6px;">❗ <b>be</b> is different: <i>I <b>wasn't</b> tired. <b>Were</b> you at home?</i> (no <i>did</i>!)</p>`;

const VB_G_WORDS=`<p>Some verbs look similar or mean almost the same in Polish 😵 Here's how to choose:</p>
${TBL(["Verb","Use it like this","Example"],[
 ["<b>say</b> – said","say <b>something</b>","She <b>said</b> „hello”. 💬"],
 ["<b>tell</b> – told","tell <b>somebody</b> something / a story, a joke","He <b>told me</b> a secret. 🤫"],
 ["<b>speak</b> – spoke","speak <b>a language</b> / speak to somebody","I <b>spoke</b> English in London. 🗣️"],
 ["<b>do</b> – did","homework, the shopping, sport, a test","I <b>did</b> my homework. 📝"],
 ["<b>make</b> – made","a cake, a mess, a mistake, a friend, noise","Mum <b>made</b> a cake. 🎂"],
 ["<b>put</b> – put","put <b>something</b> somewhere (kłaść coś)","I <b>put</b> my bag on the chair. 🎒"],
 ["<b>lie</b> – lay","lie <b>yourself</b> (leżeć)","The cat <b>lay</b> in the sun. 🐈"],
 ["<b>lend</b> – lent","give something for a short time","Zuzia <b>lent me</b> her pen. ✏️"]])}
<p style="margin-top:12px;">✅ <i>He <b>told me</b>…</i> — <s>He said me</s> ❌ · ✅ <i>I <b>made</b> a mistake.</i> — <s>I did a mistake</s> ❌</p>
<p style="margin-top:6px;">Also: <b>spend</b> money 💸 / spend time ⏰ · <b>wear</b> clothes 👕 · <b>set</b> the table / an alarm 🍽️⏰ · <b>lose</b> /luːz/ – lost (zgubić) ≠ <b>loose</b> (luźny)</p>`;

const VB_G_PP=`<p>The <b>3rd form</b> 👀 comes after <b>have / has</b>:</p>
${TBL(["English","Po polsku"],[
 ["Have you ever <b>driven</b> a go-kart? 🏎️","Czy kiedykolwiek prowadziłeś/aś gokarta?"],
 ["I have <b>lost</b> my phone! 📱","Zgubiłem/am telefon!"],
 ["She has <b>chosen</b> a new dress. 👗","Ona wybrała nową sukienkę."],
 ["Have you ever <b>sung</b> on a stage? 🎤","Czy kiedykolwiek śpiewałeś/aś na scenie?"],
 ["We have <b>built</b> a snowman! ⛄","Zbudowaliśmy bałwana!"],
 ["Who has <b>thrown</b> my ball over the fence? 🥏","Kto przerzucił moją piłkę przez płot?"]])}
<p style="margin-top:12px;">✅ <i>I have <b>drawn</b>…</i> — <s>I have drew</s> ❌ · ✅ <i>He has <b>woken</b> up.</i> — <s>He has woke</s> ❌</p>`;

/* ---------- the lesson ---------- */
const VB_LESSON={id:"verbs-all-65",title:"All 65 irregular verbs: be → write",emoji:"🔤",num:"4",
 intro:"All 65 irregular verbs from your list, from be to write! Learn the three forms and the Polish meaning in eight groups, then play with all of them: verb trios, word searches, a sprint, bingo, a story and a big final test.",
 bonus:VINF(GALL),
 zones:[
  /* ===== GROUP 1 · be → choose ===== */
  {type:"grammar",label:"Three forms",title:"Three forms 1️⃣2️⃣3️⃣",html:VB_G_THREE},
  {type:"vtable",label:"Verbs 1–8",title:"Verbs 1–8: be → choose 📋",sub:"Tap any word to hear it. Tap 🔊 for all three forms. Then hide a column and test yourself!",verbs:G1},
  {type:"cards",label:"Cards 1–8",title:"Flashcards: be → choose 🃏",cards:VCARDS(G1)},
  {type:"speak",label:"Say it 1–8",items:VCHANT(G1)},
  {type:"trio",label:"Trios 1–8",title:"Build the verb trio 🧱",sub:"Tap the Past Simple, then the Past Participle. Careful — some tiles are fake forms!",verbs:G1},
  {type:"forms",label:"Type: past",title:"Type the Past Simple ✍️",sub:"Write the 2nd form. For be, write was / were. Press Enter or ✓.",mode:"past",verbs:G1},
  {type:"fill",label:"Fill 1–8",tag:"PAST SIMPLE",items:[
   {before:"We",blank:"were",after:"at the cinema last night. 🎬",bank:["were","was","been"],emoji:"😊"},
   {before:"The little caterpillar",blank:"became",after:"a butterfly. 🐛",bank:["became","become","becomed"],emoji:"🦋"},
   {before:"Oops! I",blank:"broke",after:"Mum's favourite cup. ☕",bank:["broke","broken","breaked"],emoji:"💥"},
   {before:"Kuba",blank:"brought",after:"a cake to school for his birthday. 🎂",bank:["brought","bought","bringed"],emoji:"🧺"},
   {before:"We",blank:"built",after:"a big sandcastle on the beach. 🏖️",bank:["built","builded","build"],emoji:"🏗️"},
   {before:"Dad",blank:"bought",after:"two tickets for the match. 🎟️",bank:["bought","brought","buyed"],emoji:"🛒"},
   {before:"The goalkeeper",blank:"caught",after:"the ball! ⚽",bank:["caught","catched","bought"],emoji:"🧤"},
   {before:"Zuzia",blank:"chose",after:"the blue T-shirt, not the red one. 👕",bank:["chose","chosen","choosed"],emoji:"👉"},
  ]},

  /* ===== GROUP 2 · come → drive ===== */
  {type:"vtable",label:"Verbs 9–16",title:"Verbs 9–16: come → drive 📋",sub:"Listen and repeat. Then hide the Polish column — do you remember the meanings?",verbs:G2},
  {type:"cards",label:"Cards 9–16",title:"Flashcards: come → drive 🃏",cards:VCARDS(G2)},
  {type:"find",label:"Find it",cards:VINF(G1.concat(G2)),rounds:12,title:"Which verb is it? 🔎"},
  {type:"trio",label:"Trios 9–16",title:"Build the verb trio 🧱",sub:"Past Simple first, then the Past Participle. dream has two good forms — tap the tile with both!",verbs:G2},
  {type:"forms",label:"Type: 3rd form",title:"Type the Past Participle ✍️",sub:"Now write the 3rd form. For dream, dreamed or dreamt are both OK.",mode:"pp",verbs:G1.concat(G2)},
  {type:"fill",label:"Fill 9–16",tag:"PAST SIMPLE",items:[
   {before:"Grandma",blank:"came",after:"to visit us on Sunday. 👵",bank:["came","come","comed"],emoji:"🚪"},
   {before:"The new game",blank:"cost",after:"a lot of money. 🎮",bank:["cost","costed","coast"],emoji:"🏷️"},
   {before:"I",blank:"cut",after:"the paper into small pieces. 📄",bank:["cut","cutted","cuted"],emoji:"✂️"},
   {before:"We",blank:"did",after:"a fun science project. 🔬",bank:["did","done","doed"],emoji:"📝"},
   {before:"Zuzia",blank:"drew",after:"a funny picture of her dog. 🐶",bank:["drew","drawn","drawed"],emoji:"🖍️"},
   {before:"Last night I",blank:"dreamt",after:"about a flying dragon. 🐉",bank:["dreamt","dreamen","drempt"],emoji:"💭"},
   {before:"Leo",blank:"drank",after:"a big glass of orange juice. 🍊",bank:["drank","drunk","drinked"],emoji:"🥤"},
   {before:"Mum",blank:"drove",after:"us to the swimming pool. 🏊",bank:["drove","driven","drived"],emoji:"🚗"},
  ]},
  {type:"listen",label:"Listen 1–16",items:[
   {word:"brought",options:["brought","bought","bring"],correct:0},
   {word:"chose",options:["chose","chosen","choose"],correct:0},
   {word:"drew",options:["drew","drawn","draw"],correct:0},
   {word:"drove",options:["drove","driven","drive"],correct:0},
   {word:"built",options:["built","build","bolt"],correct:0},
   {word:"became",options:["became","become","came"],correct:0},
  ]},

  /* ===== GROUP 3 · eat → get ===== */
  {type:"vtable",label:"Verbs 17–24",title:"Verbs 17–24: eat → get 📋",sub:"Listen, repeat, hide, check!",verbs:G3},
  {type:"cards",label:"Cards 17–24",title:"Flashcards: eat → get 🃏",cards:VCARDS(G3)},
  {type:"speak",label:"Say it 17–24",items:VCHANT(G3)},
  {type:"trio",label:"Trios 17–24",title:"Build the verb trio 🧱",sub:"Tap the right tiles — 2nd form, then 3rd form.",verbs:G3},
  {type:"forms",label:"Type: both",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G3},
  {type:"quiz",label:"Don't mix them up",tag:"TRICKY PAIRS",qs:[
   {q:"🍂 Kuba ___ off the chair.",opts:["fell","fed","felt"],correct:0},
   {q:"🐔 Grandma ___ the hens.",opts:["fed","fell","felt"],correct:0},
   {q:"🥰 I ___ very happy at the party.",opts:["felt","fell","fed"],correct:0},
   {q:"📬 Zuzia ___ a letter from her cousin.",opts:["got","forgot","gave"],correct:0},
   {q:"🤦 Oh no! I ___ my PE kit.",opts:["forgot","got","found"],correct:0},
   {q:"✈️ The birds ___ over the lake.",opts:["flew","flown","flied"],correct:0},
   {q:"🍕 We ___ pizza on Friday.",opts:["ate","eaten","eated"],correct:0},
   {q:"🔍 I ___ my phone under the sofa.",opts:["found","finded","felt"],correct:0},
  ]},
  {type:"fill",label:"Fill 17–24",tag:"PAST SIMPLE",items:[
   {before:"We",blank:"ate",after:"pancakes for breakfast. 🥞",bank:["ate","eaten","eated"],emoji:"🍕"},
   {before:"The leaves",blank:"fell",after:"from the trees. 🌳",bank:["fell","fallen","felt"],emoji:"🍂"},
   {before:"I",blank:"fed",after:"the ducks in the park. 🦆",bank:["fed","feeded","feed"],emoji:"🐔"},
   {before:"Kuba",blank:"felt",after:"tired after the long walk. 🥱",bank:["felt","fell","feeled"],emoji:"🥰"},
   {before:"Leo",blank:"found",after:"ten złoty in his pocket! 💰",bank:["found","finded","find"],emoji:"🔍"},
   {before:"We",blank:"flew",after:"to Spain last summer. 🇪🇸",bank:["flew","flown","flied"],emoji:"✈️"},
   {before:"Oh no! I",blank:"forgot",after:"my homework. 📚",bank:["forgot","forgotten","forgetted"],emoji:"🤦"},
   {before:"Zuzia",blank:"got",after:"a new bike for her birthday. 🚲",bank:["got","getted","gave"],emoji:"📬"},
  ]},

  /* ===== GROUP 4 · give → know ===== */
  {type:"vtable",label:"Verbs 25–32",title:"Verbs 25–32: give → know 📋",sub:"Listen and repeat. Then hide the Past Simple column!",verbs:G4},
  {type:"cards",label:"Cards 25–32",title:"Flashcards: give → know 🃏",cards:VCARDS(G4)},
  {type:"trio",label:"Trios 25–32",title:"Build the verb trio 🧱",sub:"Watch out for grew – grown and knew – known!",verbs:G4},
  {type:"forms",label:"Type: both 2",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G4},
  {type:"match",label:"Meanings 25–32",pairs:VMEAN(G4)},
  {type:"fill",label:"Fill 25–32",tag:"PAST SIMPLE",items:[
   {before:"Grandma",blank:"gave",after:"me a warm scarf. 🧣",bank:["gave","given","gived"],emoji:"🎁"},
   {before:"We",blank:"went",after:"to the mountains in winter. ⛰️",bank:["went","gone","goed"],emoji:"🚶"},
   {before:"Grandpa",blank:"grew",after:"huge tomatoes in his garden. 🍅",bank:["grew","grown","growed"],emoji:"🌱"},
   {before:"I",blank:"hung",after:"my new poster on the wall. 🖼️",bank:["hung","hanged","hang"],emoji:"🖼️"},
   {before:"We",blank:"had",after:"spaghetti for dinner. 🍝",bank:["had","haved","have"],emoji:"🎒"},
   {before:"I",blank:"heard",after:"a strange noise in the night. 👻",bank:["heard","heared","hear"],emoji:"👂"},
   {before:"Kuba",blank:"kept",after:"the secret. He didn't tell anyone! 🤐",bank:["kept","keeped","keep"],emoji:"🔒"},
   {before:"Zuzia",blank:"knew",after:"all the answers in the quiz. 🧠",bank:["knew","known","knowed"],emoji:"💡"},
  ]},

  /* ===== GROUP 5 · learn → pay ===== */
  {type:"vtable",label:"Verbs 33–40",title:"Verbs 33–40: learn → pay 📋",sub:"learn has two good forms: learned / learnt. Listen, repeat, hide, check!",verbs:G5},
  {type:"cards",label:"Cards 33–40",title:"Flashcards: learn → pay 🃏",cards:VCARDS(G5)},
  {type:"speak",label:"Say it 33–40",items:VCHANT(G5)},
  {type:"trio",label:"Trios 33–40",title:"Build the verb trio 🧱",sub:"Careful with lie – lay – lain!",verbs:G5},
  {type:"forms",label:"Type: both 3",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G5},
  {type:"balloon",label:"Balloon Pop",cards:VINF(G4.concat(G5)),rounds:12},
  {type:"fill",label:"Fill 33–40",tag:"PAST SIMPLE",items:[
   {before:"I",blank:"learnt",after:"ten new words yesterday. 📝",bank:["learnt","learnen","lernt"],emoji:"📚"},
   {before:"The train",blank:"left",after:"at 8:15. 🚆",bank:["left","leaved","leave"],emoji:"🧳"},
   {before:"Zuzia",blank:"lent",after:"me her blue pen. ✏️",bank:["lent","lended","lend"],emoji:"🤲"},
   {before:"The cat",blank:"lay",after:"in the sun all afternoon. 🐈",bank:["lay","lain","lied"],emoji:"🛌"},
   {before:"Oh no! Kuba",blank:"lost",after:"his keys again. 🔑",bank:["lost","losed","lose"],emoji:"😞"},
   {before:"We",blank:"made",after:"a snowman in the garden. ⛄",bank:["made","maked","did"],emoji:"🎂"},
   {before:"I",blank:"met",after:"my best friend at the park. 🌳",bank:["met","meeted","meet"],emoji:"🤝"},
   {before:"Dad",blank:"paid",after:"for the pizza. 🍕",bank:["paid","payed","pay"],emoji:"💳"},
  ]},
  {type:"listen",label:"Listen 17–40",items:[
   {word:"felt",options:["felt","fell","fed"],correct:0},
   {word:"grew",options:["grew","grown","grow"],correct:0},
   {word:"knew",options:["knew","known","new"],correct:0},
   {word:"kept",options:["kept","keep","cap"],correct:0},
   {word:"lent",options:["lent","left","lend"],correct:0},
   {word:"paid",options:["paid","pay","played"],correct:0},
  ]},

  /* ===== GROUP 6 · put → set ===== */
  {type:"vtable",label:"Verbs 41–48",title:"Verbs 41–48: put → set 📋",sub:"Listen carefully to read – read – read: same letters, different sound!",verbs:G6},
  {type:"cards",label:"Cards 41–48",title:"Flashcards: put → set 🃏",cards:VCARDS(G6)},
  {type:"trio",label:"Trios 41–48",title:"Build the verb trio 🧱",sub:"Some verbs use the same tile twice — put, read and set even three times!",verbs:G6},
  {type:"forms",label:"Type: both 4",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G6},
  {type:"match",label:"Meanings 41–48",pairs:VMEAN(G6)},
  {type:"fill",label:"Fill 41–48",tag:"PAST SIMPLE",items:[
   {before:"I",blank:"put",after:"my books in my bag. 🎒",bank:["put","putted","puted"],emoji:"📦"},
   {before:"I",blank:"read",after:"a great comic last night. 📚",bank:["read","readed","red"],emoji:"📖"},
   {before:"We",blank:"rode",after:"our bikes to the lake. 🏞️",bank:["rode","ridden","rided"],emoji:"🚲"},
   {before:"Leo",blank:"ran",after:"to the bus stop. 🚌",bank:["ran","run","runned"],emoji:"🏃"},
   {before:"The teacher",blank:"said",after:"„Good morning!” ☀️",bank:["said","sayed","told"],emoji:"💬"},
   {before:"We",blank:"saw",after:"a dolphin in the sea! 🐬",bank:["saw","seen","seed"],emoji:"👀"},
   {before:"Kuba",blank:"sent",after:"a postcard from Italy. 💌",bank:["sent","sended","send"],emoji:"📨"},
   {before:"Zuzia",blank:"set",after:"the table for dinner. 🍴",bank:["set","setted","sat"],emoji:"🍽️"},
  ]},

  /* ===== GROUP 7 · sing → swim ===== */
  {type:"vtable",label:"Verbs 49–56",title:"Verbs 49–56: sing → swim 📋",sub:"spell has two good forms: spelt / spelled. Listen, repeat, hide, check!",verbs:G7},
  {type:"cards",label:"Cards 49–56",title:"Flashcards: sing → swim 🃏",cards:VCARDS(G7)},
  {type:"speak",label:"Say it 49–56",items:VCHANT(G7)},
  {type:"trio",label:"Trios 49–56",title:"Build the verb trio 🧱",sub:"i – a – u: sing – sang – sung, swim – swam – swum!",verbs:G7},
  {type:"forms",label:"Type: both 5",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G7},
  {type:"memory",label:"Memory 1",pairs:memOf(VINF(VW("sing","sit","sleep","speak","spend","stand","swim","spell")))},
  {type:"fill",label:"Fill 49–56",tag:"PAST SIMPLE",items:[
   {before:"We",blank:"sang",after:"„Happy Birthday” to Grandpa. 🎂",bank:["sang","sung","singed"],emoji:"🎤"},
   {before:"I",blank:"sat",after:"next to Zuzia in class. 🏫",bank:["sat","sitted","set"],emoji:"🪑"},
   {before:"The baby",blank:"slept",after:"all night. 👶",bank:["slept","sleeped","sleep"],emoji:"😴"},
   {before:"Kuba",blank:"spoke",after:"English with a tourist. 🗺️",bank:["spoke","spoken","speaked"],emoji:"🗣️"},
   {before:"We",blank:"spent",after:"two weeks at the seaside. 🏖️",bank:["spent","spended","spend"],emoji:"💸"},
   {before:"Zuzia",blank:"spelt",after:"„Wednesday” without a mistake! 🔤",bank:["spelt","spelten","spellen"],emoji:"🔤"},
   {before:"We",blank:"stood",after:"in a long queue for ice cream. 🍦",bank:["stood","standed","stand"],emoji:"🧍"},
   {before:"Leo",blank:"swam",after:"across the lake! 🏞️",bank:["swam","swum","swimmed"],emoji:"🏊"},
  ]},

  /* ===== GROUP 8 · take → write ===== */
  {type:"vtable",label:"Verbs 57–65",title:"Verbs 57–65: take → write 📋",sub:"The last nine! Listen, repeat, hide, check.",verbs:G8},
  {type:"cards",label:"Cards 57–65",title:"Flashcards: take → write 🃏",cards:VCARDS(G8)},
  {type:"speak",label:"Say it 57–65",items:VCHANT(G8)},
  {type:"trio",label:"Trios 57–65",title:"Build the verb trio 🧱",sub:"Last group — you can do it!",verbs:G8},
  {type:"forms",label:"Type: both 6",title:"Type both forms ✍️",sub:"Write the Past Simple and the Past Participle.",mode:"both",verbs:G8},
  {type:"match",label:"Meanings 57–65",pairs:VMEAN(G8)},
  {type:"fill",label:"Fill 57–65",tag:"PAST SIMPLE",items:[
   {before:"Dad",blank:"took",after:"lots of photos on holiday. 🏖️",bank:["took","taken","taked"],emoji:"📸"},
   {before:"Grandpa",blank:"told",after:"us a funny story. 😂",bank:["told","said","telled"],emoji:"🤫"},
   {before:"I",blank:"thought",after:"the test was easy. 📝",bank:["thought","taught","thinked"],emoji:"🤔"},
   {before:"Kuba",blank:"threw",after:"the ball to his dog. 🐕",bank:["threw","thrown","throwed"],emoji:"🥏"},
   {before:"At first I didn't get the joke, but then I",blank:"understood",after:"it! 😂",bank:["understood","understanded","understand"],emoji:"🧠"},
   {before:"I",blank:"woke",after:"up at six o'clock. 🌅",bank:["woke","woken","waked"],emoji:"⏰"},
   {before:"Zuzia",blank:"wore",after:"a red dress to the party. 👗",bank:["wore","worn","weared"],emoji:"👕"},
   {before:"Our team",blank:"won",after:"the match 3:0! ⚽",bank:["won","winned","win"],emoji:"🏆"},
   {before:"Kuba",blank:"wrote",after:"a postcard to his grandma. 💌",bank:["wrote","written","writed"],emoji:"✍️"},
  ]},
  {type:"grammar",label:"Tricky verbs",title:"say / tell / speak · do / make · put / lie 🤔",html:VB_G_WORDS},
  {type:"quiz",label:"Which verb?",tag:"TRICKY VERBS",qs:[
   {q:"Grandpa ___ us a story about pirates. 🏴‍☠️",opts:["told","said","spoke"],correct:0},
   {q:"She ___ „Thank you!” and smiled. 😊",opts:["said","told","spoke"],correct:0},
   {q:"We ___ English with our teacher. 🇬🇧",opts:["spoke","said","told"],correct:0},
   {q:"I ___ my homework after dinner. 📝",opts:["did","made","took"],correct:0},
   {q:"Oops! I ___ a mistake. ❌",opts:["made","did","took"],correct:0},
   {q:"I ___ my phone on the table. 📱",opts:["put","lay","sat"],correct:0},
   {q:"The dog ___ on the sofa all day. 🐕",opts:["lay","put","set"],correct:0},
   {q:"Can you ___ me your ruler, please? 📏",opts:["lend","spend","send"],correct:0},
   {q:"We ___ two weeks at the seaside. 🏖️",opts:["spent","sent","lent"],correct:0},
   {q:"Mum ___ the alarm for 6:30. ⏰",opts:["set","sat","put"],correct:0},
  ]},

  /* ===== ALL 65 — games ===== */
  {type:"vtable",label:"Big table",title:"All 65 verbs: hide & check 🙈",sub:"Hide one column. Say the hidden word, then tap ❓ to check. Can you do the whole table without a mistake?",verbs:GALL},
  {type:"grammar",label:"Patterns",title:"Verb patterns 🧩",html:VB_G_PATTERNS},
  {type:"sortbox",label:"Pattern sort",title:"Sort the verbs into patterns 🧩",sub:"Tap a verb, then tap its box.",bins:[
   {name:"A – A – A",hint:"all the same"},{name:"A – B – A",hint:"1st = 3rd"},{name:"A – B – B",hint:"2nd = 3rd"},{name:"A – B – C",hint:"all different"}],
   items:VW("cost","put","set","become","run","bring","build","keep","lend","sleep","stand","understand","choose","draw","grow","sing","throw","wake","drive","lie").map(i=>{const v=VB[i];
     return {w:three(v),bin:v[0]===v[1]&&v[1]===v[2]?0:v[0]===v[2]?1:v[1]===v[2]?2:3};})},
  {type:"sortbox",label:"Sound families",title:"Sound families 🎵",sub:"Tap a 2nd form to hear it, then put it in its family.",speakItems:true,bins:[
   {name:"i → a → u",hint:"sing – sang – sung"},{name:"-ought / -aught",hint:"brought, caught"},{name:"-ew",hint:"drew, threw"},{name:"-o_e",hint:"drove, woke"}],
   items:[{w:"drank",bin:0},{w:"sang",bin:0},{w:"swam",bin:0},{w:"bought",bin:1},{w:"brought",bin:1},{w:"caught",bin:1},{w:"thought",bin:1},
    {w:"drew",bin:2},{w:"flew",bin:2},{w:"grew",bin:2},{w:"knew",bin:2},{w:"threw",bin:2},{w:"chose",bin:3},{w:"drove",bin:3},{w:"woke",bin:3},{w:"wrote",bin:3}]},
  {type:"search",label:"Word search",title:"Word search: Past Simple 🔎",sub:"Find the Past Simple of each verb in the list. Tap the first letter, then the last letter. Words go → and ↓.",seed:5,
   words:VW("bring","choose","draw","drive","grow","keep","pay","sing","sleep","throw").map(i=>({w:VB[i][1],clue:VB[i][0]}))},
  {type:"forms",label:"Mixed forms",title:"One form is there — write the others 🧠",sub:"You get one form. Write the missing English forms.",mode:"mix",verbs:VW("bring","choose","draw","drive","grow","keep","lend","lose","pay","sing","sleep","stand","throw","wake")},
  {type:"sprint",label:"Verb sprint",title:"Verb sprint ⏱️",sub:"60 seconds! Answer as many as you can. All 65 verbs can come up!",secs:60},
  {type:"memory",label:"Memory 2",pairs:memOf(VINF(VW("build","draw","hang","throw","wake","pay","drive","grow")))},
  {type:"bingo",label:"Verb bingo",title:"Verb bingo 🎱",sub:"Leo says a verb form. Find it on your card and tap it. Not on your card? Tap 🙅. Get a line → BINGO!"},
  {type:"search",label:"Word search 2",title:"Word search: 3rd forms 🔎",sub:"Now find the Past Participle of each verb. Tap the first and the last letter.",seed:9,
   words:VW("choose","draw","drive","fall","grow","lie","sing","throw","wake","understand").map(i=>({w:VB[i][2],clue:VB[i][0]}))},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"Past of bring?",opts:["brought","bought","bringed"],correct:0},{q:"3rd form of choose?",opts:["chosen","chose","choosed"],correct:0},
   {q:"Past of draw?",opts:["drew","drawn","drawed"],correct:0},{q:"3rd form of drive?",opts:["driven","drove","drived"],correct:0},
   {q:"Past of feel?",opts:["felt","fell","feeled"],correct:0},{q:"3rd form of grow?",opts:["grown","grew","growed"],correct:0},
   {q:"Past of pay?",opts:["paid","payed","pay"],correct:0},{q:"3rd form of throw?",opts:["thrown","threw","throwed"],correct:0},
   {q:"Past of stand?",opts:["stood","standed","stand"],correct:0},{q:"3rd form of wake?",opts:["woken","woke","waked"],correct:0},
   {q:"Past of sleep?",opts:["slept","sleeped","sleep"],correct:0},{q:"3rd form of become?",opts:["become","became","becomed"],correct:0},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["brought","bought","thought","threw"],odd:3,why:"brought, bought, thought end in -ght. threw doesn't! 🥏"},
   {opts:["drew","flew","grew","drawn"],odd:3,why:"drew, flew, grew are Past Simple. drawn is the 3rd form of draw! 🖍️"},
   {opts:["cut","put","set","sat"],odd:3,why:"cut, put, set are the same in all three forms. sat comes from sit – sat – sat! 🪑"},
   {opts:["chosen","driven","woken","stood"],odd:3,why:"chosen, driven, woken end in -en. stood doesn't! 🧍"},
   {opts:["sang","drank","swam","sung"],odd:3,why:"sang, drank, swam are Past Simple. sung is the 3rd form of sing! 🎤"},
   {opts:["lend","pay","spend","sleep"],odd:3,why:"lend, pay, spend are all about money 💰. sleep isn't! 😴"},
  ]},

  /* ===== USING THEM ===== */
  {type:"grammar",label:"Past Simple",title:"Past Simple: positive, negative, questions 🕰️",html:VB_G_PAST},
  {type:"quiz",label:"did + 1st form",tag:"DID · DIDN'T",qs:[
   {q:"Did you ___ your swimming things? 🩱",opts:["bring","brought","bringed"],correct:0},
   {q:"Did Leo ___ the fish? 🐟",opts:["feed","fed","feeded"],correct:0},
   {q:"We didn't ___ the film. 🎬",opts:["understand","understood","understanded"],correct:0},
   {q:"Where did you ___ your bike? 🚲",opts:["leave","left","leaved"],correct:0},
   {q:"How much did it ___? 🏷️",opts:["cost","costed","costs"],correct:0},
   {q:"I didn't ___ well last night. 😴",opts:["sleep","slept","sleeped"],correct:0},
   {q:"Did your team win? — Yes, it ___. 🏆",opts:["did","won","was"],correct:0},
   {q:"___ you at school yesterday? 🏫",opts:["Were","Did","Was"],correct:0},
   {q:"She ___ tired after the race. 🏃",opts:["was","were","did"],correct:0},
   {q:"What did you ___ in art class? 🎨",opts:["draw","drew","drawn"],correct:0},
  ]},
  {type:"errors",label:"Find the error",items:[
   {s:"We buyed a new sofa.",wrong:1,ok:"We bought a new sofa."},
   {s:"Did you brought your book?",wrong:2,ok:"Did you bring your book?"},
   {s:"She throwed the ball to me.",wrong:1,ok:"She threw the ball to me."},
   {s:"I have chose a new bike.",wrong:2,ok:"I have chosen a new bike."},
   {s:"He catched the bus.",wrong:1,ok:"He caught the bus."},
   {s:"We didn't slept well.",wrong:2,ok:"We didn't sleep well."},
   {s:"The tickets costed ten złoty.",wrong:2,ok:"The tickets cost ten złoty."},
   {s:"I lended Kuba my pen.",wrong:1,ok:"I lent Kuba my pen."},
   {s:"They was very tired.",wrong:1,ok:"They were very tired."},
   {s:"Grandma growed tomatoes.",wrong:1,ok:"Grandma grew tomatoes."},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"Dad drove us to school.",pl:"Tata zawiózł nas do szkoły."},
   {s:"Did you sleep well?",pl:"Czy dobrze spałeś/aś?"},
   {s:"I lost my keys yesterday.",pl:"Wczoraj zgubiłem/am klucze."},
   {s:"Zuzia drew a beautiful horse.",pl:"Zuzia narysowała pięknego konia."},
   {s:"We built a snowman in the garden.",pl:"Zbudowaliśmy bałwana w ogrodzie."},
   {s:"I didn't understand the question.",pl:"Nie zrozumiałem/am pytania."},
   {s:"Have you ever sung on a stage?",pl:"Czy kiedykolwiek śpiewałeś/aś na scenie?"},
  ]},
  {type:"sortbox",label:"When?",title:"Every day, yesterday or ever? 🗓️",sub:"Which form is in the sentence? Tap a sentence, then its box.",bins:[
   {name:"1️⃣ every day",hint:"I go…"},{name:"2️⃣ yesterday",hint:"I went…"},{name:"3️⃣ have / has",hint:"I have gone…"}],
   items:[{w:"I wake up at seven.",bin:0},{w:"We sing in the choir.",bin:0},{w:"Did you pay for it?",bin:0},{w:"She doesn't drive.",bin:0},
    {w:"I slept for ten hours.",bin:1},{w:"Mum lent me her bike.",bin:1},{w:"We stood in a queue.",bin:1},{w:"Kuba was ill.",bin:1},
    {w:"I have lost my phone!",bin:2},{w:"She has drawn a map.",bin:2},{w:"Have you chosen?",bin:2},{w:"We have built a den!",bin:2}]},
  {type:"reading",label:"Story",title:"Kuba's school fair",paras:[
   "<b>Kuba's school fair</b> 🍪🎪",
   "Last Saturday Kuba <b>woke</b> up at six. He <b>felt</b> nervous, because it <b>was</b> the day of the school fair. 😬 He only <b>slept</b> five hours, and he <b>dreamt</b> about a giant chocolate cake! 🎂",
   "Dad <b>drove</b> him to school. Kuba <b>brought</b> three boxes of cookies. His class <b>built</b> a little stall in the playground and <b>hung</b> colourful paper lanterns on it. 🏮 Zuzia <b>drew</b> a big sign: COOKIES — 2 ZŁOTY!",
   "Each cookie <b>cost</b> two złoty. Lots of people <b>came</b> and <b>paid</b> for them. Kuba <b>kept</b> the money in a tin box. 💰 Then he <b>lost</b> his pen, so Zuzia <b>lent</b> him hers. ✏️",
   "In the afternoon all the children <b>sang</b> a song on the stage. Then the head teacher <b>chose</b> the best stall — and Kuba's class <b>won</b>! 🏆 Everybody <b>stood</b> up and <b>threw</b> their hats in the air. 🎉",
   "At home Kuba <b>sent</b> a photo to his grandma. 📸 She <b>wrote</b> back: „I'm so proud of you!” That evening Kuba <b>understood</b> something: he <b>learnt</b> a lot that day, and he <b>became</b> a real cookie businessman! 😎",
  ]},
  {type:"quiz",label:"Questions",tag:"STORY QUESTIONS",qs:[
   {q:"Why was Kuba nervous?",opts:["It was the day of the school fair.","He lost his keys.","He had a test."],correct:0},
   {q:"How did Kuba get to school?",opts:["Dad drove him.","He rode his bike.","He walked."],correct:0},
   {q:"What did Kuba bring?",opts:["Three boxes of cookies","A chocolate cake","Paper lanterns"],correct:0},
   {q:"Who drew the sign?",opts:["Zuzia","Kuba","Dad"],correct:0},
   {q:"How much did one cookie cost?",opts:["Two złoty","Three złoty","Five złoty"],correct:0},
   {q:"What did Zuzia lend Kuba?",opts:["Her pen","Her hat","Some money"],correct:0},
   {q:"What did Kuba send to his grandma?",opts:["A photo","A cookie","A letter"],correct:0},
  ]},
  {type:"tf",label:"True or false?",title:"True or False?",sub:"Read Kuba's story again.",tag:"STORY CHECK",items:[
   {text:"Kuba slept ten hours before the fair.",answer:1},{text:"The class hung lanterns on the stall.",answer:0},
   {text:"Kuba kept the money in a tin box.",answer:0},{text:"Kuba lost the money.",answer:1},
   {text:"Kuba's class won a prize for the best stall.",answer:0},{text:"Grandma wrote back to Kuba.",answer:0},
  ]},
  {type:"dialogue",label:"Chat",title:"What did you do at the weekend? 💬",sub:"Listen to Zuzia and Kuba. Tap 🔊 on a line or ▶ for all of it. Then ask a friend!",
   cast:{"Zuzia":"👧","Kuba":"👦"},lines:[
   ["Zuzia","Hi Kuba! You look tired. Did you sleep well?"],["Kuba","Not really. I woke up at five! We drove to my grandparents' house."],
   ["Zuzia","Oh, nice! What did you do there?"],["Kuba","Grandpa grows vegetables, so we picked carrots. Then we built a tree house!"],
   ["Zuzia","Wow! Did you draw a plan first?"],["Kuba","Yes, I drew it, and Grandpa bought the wood. What about you?"],
   ["Zuzia","I went to a singing competition. I sang two songs."],["Kuba","Cool! Did you win?"],
   ["Zuzia","No, I didn't, but I felt really happy. And I met a girl who speaks three languages!"],
  ]},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Listen and type what you hear. Tap 🐢 to hear it slowly.",items:[
   {en:"I lost my keys."},{en:"She drew a cat."},{en:"We sang a song."},{en:"Dad paid for the tickets."},{en:"They built a house."},{en:"Did you sleep well?"},{en:"I felt very tired."},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"vb4-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Przyniosłem książkę.",answers:["I brought a book","I brought the book","I brought my book"]},
   {prompt:"Ona narysowała kota.",answers:["She drew a cat","She drew the cat"]},
   {prompt:"Zgubiłem klucze.",answers:["I lost my keys","I lost the keys","I lost keys"]},
   {prompt:"Zapłaciliśmy za bilety.",answers:["We paid for the tickets","We paid for tickets","We paid for our tickets"]},
   {prompt:"Czy dobrze spałeś?",answers:["Did you sleep well"]},
   {prompt:"Tata zbudował domek na drzewie.",answers:["Dad built a tree house","Dad built a treehouse","My dad built a tree house","My dad built a treehouse"]},
   {prompt:"Śpiewaliśmy piosenkę.",answers:["We sang a song","We sang the song"]},
   {prompt:"Nie zrozumiałem.",answers:["I didn't understand","I did not understand"]},
  ]}]},
  {type:"grammar",label:"3rd form",title:"The 3rd form in action 👀",html:VB_G_PP},
  {type:"quiz",label:"Which form?",tag:"2ND OR 3RD FORM?",qs:[
   {q:"Have you ever ___ a go-kart? 🏎️",opts:["driven","drove","drive"],correct:0},
   {q:"Last year Mum ___ us to Italy. 🚗",opts:["drove","driven","drived"],correct:0},
   {q:"Oh no! I have ___ my phone! 📱",opts:["lost","lose","losed"],correct:0},
   {q:"She has ___ a new dress. 👗",opts:["chosen","chose","choose"],correct:0},
   {q:"Yesterday she ___ a red one. 👗",opts:["chose","chosen","choose"],correct:0},
   {q:"Have you ever ___ on a stage? 🎤",opts:["sung","sang","sing"],correct:0},
   {q:"Look! The tree has ___ so much! 🌳",opts:["grown","grew","grow"],correct:0},
   {q:"Who has ___ my ball over the fence? 🥏",opts:["thrown","threw","throw"],correct:0},
   {q:"Is Leo up? — Yes, he has just ___ up. ⏰",opts:["woken","woke","wake"],correct:0},
   {q:"We have ___ a snowman! ⛄",opts:["built","build","builded"],correct:0},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"I woke up at seven and felt great.",emoji:"⏰",pl:"Obudziłem/am się o siódmej i czułem/am się świetnie."},
   {en:"Dad drove us to the lake.",emoji:"🚗",pl:"Tata zawiózł nas nad jezioro."},
   {en:"Did you bring your homework?",emoji:"📚",pl:"Przyniosłeś/aś pracę domową?"},
   {en:"Zuzia lent me her pen.",emoji:"✏️",pl:"Zuzia pożyczyła mi długopis."},
   {en:"Have you ever sung on a stage?",emoji:"🎤",pl:"Śpiewałeś/aś kiedyś na scenie?"},
  ]},
  {type:"spell",label:"Spell it",words:WL([["brought","🧺"],["caught","🧤"],["thought","🤔"],["chosen","👉"],["understood","🧠"],["thrown","🥏"],["driven","🚗"],["forgotten","🤦"]])},
  {type:"wordle",label:"Wordle",words:WL([["chose","👉"],["drove","🚗"],["threw","🥏"],["slept","😴"],["stood","🧍"],["built","🏗️"],["grown","🌱"]])},
  {type:"move",label:"Mime it",items:[
   {emoji:"🏊",text:"Swim across the room with your arms! Say: swim – swam – swum! 🏊"},
   {emoji:"🥏",text:"Throw an invisible ball! Say: I threw it! throw – threw – thrown."},
   {emoji:"🎤",text:"Sing a short song! Say: sing – sang – sung! 🎵"},
   {emoji:"😴",text:"Pretend to sleep, then wake up and stretch! Say: sleep – slept – slept, wake – woke – woken."},
   {emoji:"🧍",text:"Sit down, stand up, sit down again! Say: sit – sat – sat, stand – stood – stood."},
   {emoji:"🚗",text:"Drive an invisible car! Say: drive – drove – driven. 🚗"},
  ]},
  {type:"writing",label:"My best day",title:"✍️ My best day ever",sub:"Write about a great day (min. 40 words). Use at least 6 verbs from this lesson in the Past Simple: woke, went, drove, ate, bought, met, sang, built, won, felt…",
   starters:["One day I woke up at…","I went to… with…","We built / drew / sang…","I bought… and I paid…","I met…","I felt… because…"],min:40},

  /* ===== FINAL TEST ===== */
  {type:"unittest",label:"Final test",untimed:true,title:"All 65 irregular verbs — final test 📝⭐",minutes:20,sections:[
   {name:"Past Simple 2️⃣",qs:[
    {q:"bring →",opts:["brought","bought","bringed"],correct:0},
    {q:"choose →",opts:["chose","chosen","choosed"],correct:0},
    {q:"feel →",opts:["felt","fell","feeled"],correct:0},
    {q:"lie (leżeć) →",opts:["lay","lain","lied"],correct:0},
    {q:"stand →",opts:["stood","standed","stand"],correct:0},
    {q:"wake →",opts:["woke","woken","waked"],correct:0},
    {q:"sit →",opts:["sat","set","sitted"],correct:0},
    {type:"type",q:"draw → d___",answers:["drew"]},
    {type:"type",q:"pay → p___",answers:["paid"]},
    {type:"type",q:"sleep → s____",answers:["slept"]},
    {type:"type",q:"throw → t____",answers:["threw"]},
    {type:"type",q:"lend → l___",answers:["lent"]},
    {type:"type",q:"build → b____",answers:["built"]},
   ]},
   {name:"3rd form 3️⃣",qs:[
    {q:"be – was/were – ___",opts:["been","be","being"],correct:0},
    {q:"become – became – ___",opts:["become","became","becomed"],correct:0},
    {q:"grow – grew – ___",opts:["grown","grew","growed"],correct:0},
    {q:"sing – sang – ___",opts:["sung","sang","singed"],correct:0},
    {q:"take – took – ___",opts:["taken","took","tooken"],correct:0},
    {q:"cost – cost – ___",opts:["cost","costed","costen"],correct:0},
    {type:"type",q:"choose – chose – c_____",answers:["chosen"]},
    {type:"type",q:"drive – drove – d_____",answers:["driven"]},
    {type:"type",q:"wake – woke – w____",answers:["woken"]},
    {type:"type",q:"throw – threw – t_____",answers:["thrown"]},
    {type:"type",q:"understand – understood – u_________",answers:["understood"]},
   ]},
   {name:"Meanings 🇵🇱",qs:[
    {q:"lend =",opts:["pożyczać (komuś)","wysyłać","wydawać"],correct:0},
    {q:"hang =",opts:["wisieć, wieszać","rosnąć","trzymać"],correct:0},
    {q:"keep =",opts:["(za)trzymać","kłaść","gubić"],correct:0},
    {q:"set the table =",opts:["nakrywać do stołu","siedzieć przy stole","kupować stół"],correct:0},
    {q:"lose =",opts:["gubić, stracić","wygrywać","wybierać"],correct:0},
    {q:"spell =",opts:["literować","śpiewać","spać"],correct:0},
    {type:"type",q:"rzucać = t____",answers:["throw"]},
    {type:"type",q:"płacić = p__",answers:["pay"]},
    {type:"type",q:"rozumieć = u_________",answers:["understand"]},
    {type:"type",q:"budować = b____",answers:["build"]},
   ]},
   {name:"In sentences 🕰️",qs:[
    {q:"Yesterday we ___ to the cinema.",opts:["went","go","gone"],correct:0},
    {q:"Did you ___ your lunch box?",opts:["bring","brought","bringed"],correct:0},
    {q:"I have ___ my phone!",opts:["lost","lose","losed"],correct:0},
    {q:"They ___ at home last night.",opts:["were","was","been"],correct:0},
    {q:"Have you ever ___ a horse?",opts:["ridden","rode","ride"],correct:0},
    {q:"Grandpa ___ us a story.",opts:["told","said","spoke"],correct:0},
    {q:"I ___ my bag on the chair.",opts:["put","lay","sat"],correct:0},
    {type:"type",q:"Our team ___ (win) the match.",answers:["won"]},
    {type:"type",q:"I _____ (sleep) for ten hours.",answers:["slept"]},
    {type:"type",q:"We _____ (stand) in a long queue.",answers:["stood"]},
    {type:"type",q:"Mum _____ (send) me a message.",answers:["sent"]},
    {type:"type",q:"Zuzia ____ (sing) a beautiful song.",answers:["sang"]},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Last summer we drove to Croatia. It took twelve hours, so I slept in the car.",q:"How did they get to Croatia?",opts:["They drove.","They flew.","They went by train."],correct:0},
    {say:"Zuzia forgot her pencil case, so Kuba lent her a pen and a ruler.",q:"What did Kuba lend Zuzia?",opts:["A pen and a ruler","His pencil case","A book"],correct:0},
    {say:"Grandma grew a giant pumpkin and won first prize at the village show.",q:"What did Grandma grow?",opts:["A giant pumpkin","Tomatoes","Flowers"],correct:0},
    {say:"I lost my keys on the way home, but my neighbour found them on the bus.",q:"Where were the keys?",opts:["On the bus","At home","In the park"],correct:0},
    {say:"Kuba spent all his money. He bought a book and paid for a cinema ticket.",q:"What did Kuba buy?",opts:["A book and a cinema ticket","A ball and a book","A cake"],correct:0},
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
const sayForms=v=>say(v[0]+', '+v[1].replace(/\//g,', ')+', '+v[2].replace(/\//g,', '));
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
const sayTrio=r=>say(VB[r][0]+', '+VB[r][1].replace(/\//g,', ')+', '+VB[r][2].replace(/\//g,', '));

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
const STANDALONE_UNIT={id:"verbs4",level:"A2",track:"kids",topic:"Irregular Verbs",title:"All 65 irregular verbs: be → write",emoji:"🔤",badge:"Verb Champion",sub:"",n:4};
