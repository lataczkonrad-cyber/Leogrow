/* =====================================================================
   STANDALONE LESSON — Technology for All (Kids, A2, grade 5, no time limit)
   The whole coursebook Unit 3 with Leogrow's own texts and exercises:
   technology words, using technology, Present Continuous (+ / − / ? and
   short answers, -ing spelling), feelings, talking on the phone, a space
   camp interview with adjectives + prepositions, too / also writing, and
   revision games with an untimed final test.
   Characters (Nina, Filip, Tosia, Max, Mr Clark…) and all texts are new.
   Extra step types at the bottom:
   "scene"   — a picture of people doing things + questions (incl. spot the difference)
   "call"    — a phone call: pick the right thing to say, the other person answers
   "sortbox" — tap a word, tap its box (copied from the verbs lesson)
   The unit test runs with no clock (untimed:true).
   ===================================================================== */
const T3_TECH=V([
 ["camera","aparat fotograficzny","📷"],["computer","komputer","🖥️"],["headphones","słuchawki","🎧"],["keyboard","klawiatura","⌨️"],
 ["laptop","laptop","💻"],["mobile phone","telefon komórkowy","📱"],["mouse","myszka (komputerowa)","🖱️"],["printer","drukarka","🖨️"],
 ["screen","ekran, monitor","🔲"],["speakers","głośniki","🔊"],["tablet","tablet","📲"],["TV","telewizor","📺"],
 ["games console","konsola do gier","🎮"],["smartwatch","smartwatch, inteligentny zegarek","⌚"],["charger","ładowarka","🔌"],["microphone","mikrofon","🎤"],
]);
const T3_USE=V([
 ["chat online","rozmawiać na czacie","💻💬"],["download a song","ściągnąć piosenkę z internetu","⬇️🎵"],["send an email","wysłać e-mail","📧"],["take a photo","zrobić zdjęcie","📸"],
 ["take a selfie","zrobić sobie zdjęcie (selfie)","🤳"],["surf the Internet","surfować w internecie","🌐"],["talk on the phone","rozmawiać przez telefon","📞"],["text a friend","wysłać przyjacielowi SMS-a","📱💬"],
 ["listen to music","słuchać muzyki","🎶"],["watch videos","oglądać filmiki","▶️"],["play computer games","grać w gry komputerowe","🕹️"],["make a video call","zadzwonić z kamerką (wideorozmowa)","📹"],
 ["charge your phone","naładować telefon","🔋"],["print your homework","wydrukować pracę domową","📄"],
]);
const T3_FEEL=V([
 ["angry","zły, rozgniewany","😠"],["bored","znudzony","😑"],["happy","szczęśliwy","😀"],["sad","smutny","😢"],["scared","przestraszony","😱"],
 ["tired","zmęczony","😴"],["worried","zmartwiony","😟"],["excited","podekscytowany","🤩"],["surprised","zaskoczony","😲"],["nervous","zdenerwowany (np. przed testem)","😬"],
]);
const T3_SAY=V([
 ["Go on!","Śmiało! No dalej!","💪"],["That's a surprise!","A to niespodzianka!","🎁"],["Wait a minute.","Poczekaj chwilę.","✋"],["Let's see!","Zobaczmy!","👀"],
 ["over there","tam","👉"],["There he is!","Tam jest!","👆"],["What's that noise?","Co to za hałas?","🔊❓"],["What's the matter?","O co chodzi? Co się stało?","🤔"],
 ["Come on!","Chodź! No dalej!","🏃"],["at the moment","w tej chwili","⏰"],
]);
const T3_PHONE=V([
 ["Hello, it's Max here.","Halo, mówi Max.","☎️"],["Can I speak to Nina, please?","Czy mogę rozmawiać z Niną?","🙋"],["Just a moment. / Just a minute.","Chwileczkę.","⏳"],
 ["Hang on.","Poczekaj. Zaczekaj.","✋"],["It's Max for you!","Max do ciebie!","👉📞"],["I'm afraid she's out.","Niestety nie ma jej (w domu).","🚪"],
 ["Can I take a message?","Czy mam coś przekazać?","📝"],["Can you call me back?","Czy możesz do mnie oddzwonić?","🔁"],["See you soon! / See you later!","Do zobaczenia wkrótce! / później!","👋"],["Bye!","Cześć! Pa!","🙌"],
]);
const T3_SPACE=V([
 ["astronaut","astronauta","🧑‍🚀"],["rocket","rakieta","🚀"],["simulator","symulator","🕹️"],["space travel","podróże kosmiczne","🌌"],
 ["space walk","spacer kosmiczny","🌍"],["alien","kosmita, obcy","👽"],["adventure","przygoda","🗺️"],["activities","zajęcia, aktywności","🎯"],
 ["fly","latać","✈️"],["be sick","wymiotować, mieć mdłości","🤢"],["enjoy","lubić, cieszyć się czymś","😊"],["planet","planeta","🪐"],
]);
const T3_ADJ=V([
 ["excited about","podekscytowany czymś","🤩"],["worried about","zmartwiony czymś","😟"],["good at","dobry w czymś","👍"],["bad at","kiepski w czymś","👎"],
 ["interested in","zainteresowany czymś","🧐"],["scared of","przestraszony czymś, bać się","😱"],["crazy about","szalejący za czymś","😍"],["bored with","znudzony czymś","😑"],
]);
const T3_ALL=T3_TECH.concat(T3_USE,T3_FEEL,T3_SPACE);

/* ---------- grammar boxes ---------- */
const T3_G_PC=`<p><b>Present Continuous</b> 🎬 — what is happening <b>now</b>, at this moment.</p>
${TBL(["➕ Affirmative","➖ Negative"],[
 ["I<b>'m</b> talk<b>ing</b>.","I<b>'m not</b> talk<b>ing</b>."],
 ["You<b>'re</b> talk<b>ing</b>.","You <b>aren't</b> talk<b>ing</b>."],
 ["He / She / It<b>'s</b> talk<b>ing</b>.","He / She / It <b>isn't</b> talk<b>ing</b>."],
 ["We<b>'re</b> talk<b>ing</b>.","We <b>aren't</b> talk<b>ing</b>."],
 ["They<b>'re</b> talk<b>ing</b>.","They <b>aren't</b> talk<b>ing</b>."]])}
<p style="margin-top:12px;">✏️ <b>'m</b> = am · <b>'s</b> = is · <b>'re</b> = are · <b>isn't</b> = is not · <b>aren't</b> = are not</p>
<p style="margin-top:8px;">🔑 Recipe: <b>am / is / are</b> + verb + <b>-ing</b>. You need BOTH parts! <i>She <b>is</b> text<b>ing</b>.</i> ✅ — <i>She <s>texting</s>.</i> ❌ — <i>She <s>is text</s>.</i> ❌</p>
<p style="margin-top:8px;">⏰ Clue words: <b>now · right now · at the moment · today · Look! · Listen!</b><br><i>Look! Max <b>is taking</b> a selfie with a cat!</i> · <i>Shh! I<b>'m talking</b> on the phone.</i></p>
<p style="margin-top:8px;">🆚 <b>Present Simple</b> = always, usually, every day: <i>I <b>text</b> my friends every day.</i><br><b>Present Continuous</b> = now: <i>I<b>'m texting</b> Nina <b>right now</b>.</i></p>`;

const T3_G_ING=`<p><b>How to add -ing</b> ✍️ — three simple rules</p>
${TBL(["Rule","Examples"],[
 ["1️⃣ Most verbs: just add <b>-ing</b>","play → play<b>ing</b> · watch → watch<b>ing</b> · read → read<b>ing</b> · text → text<b>ing</b>"],
 ["2️⃣ Verb ends in <b>-e</b>: take away the <b>e</b>, add <b>-ing</b>","tak<s>e</s> → tak<b>ing</b> · danc<s>e</s> → danc<b>ing</b> · writ<s>e</s> → writ<b>ing</b> · us<s>e</s> → us<b>ing</b>"],
 ["3️⃣ Short verb: one vowel + one consonant at the end → <b>double</b> the last letter","si<b>t</b> → si<b>tting</b> · swi<b>m</b> → swi<b>mming</b> · ru<b>n</b> → ru<b>nning</b> · cha<b>t</b> → cha<b>tting</b>"]])}
<p style="margin-top:12px;">⚠️ Not doubled: <i>read<b>ing</b>, rain<b>ing</b>, surf<b>ing</b>, download<b>ing</b></i> (two vowels or two consonants at the end).</p>
<p style="margin-top:8px;">🦎 Bonus: <b>-ie → -ying</b>: l<b>ie</b> → l<b>ying</b> (leżeć) · d<b>ie</b> → d<b>ying</b></p>`;

const T3_G_Q=`<p><b>Present Continuous — questions and short answers</b> ❓</p>
${TBL(["Question","Short answers"],[
 ["<b>Am</b> I com<b>ing</b>?","Yes, you <b>are</b>. / No, you <b>aren't</b>."],
 ["<b>Are</b> you com<b>ing</b>?","Yes, I <b>am</b>. / No, I<b>'m not</b>."],
 ["<b>Is</b> he / she / it com<b>ing</b>?","Yes, he / she / it <b>is</b>. / No, he / she / it <b>isn't</b>."],
 ["<b>Are</b> we com<b>ing</b>?","Yes, we <b>are</b>. / No, we <b>aren't</b>."],
 ["<b>Are</b> they com<b>ing</b>?","Yes, they <b>are</b>. / No, they <b>aren't</b>."]])}
<p style="margin-top:12px;">🔄 Swap the places: <i>Max <b>is</b> texting.</i> → <i><b>Is</b> Max texting?</i></p>
<p style="margin-top:8px;">❓ Wh- questions: question word + <b>am / is / are</b> + person + <b>-ing</b><br><i><b>What are</b> you do<b>ing</b>? · <b>Where's</b> the drone go<b>ing</b>? · <b>Why are</b> they laugh<b>ing</b>? · <b>Who is</b> calling?</i></p>
<p style="margin-top:8px;">⚠️ Short answers: <i>Yes, I am.</i> ✅ — <i>Yes, I<s>'m</s>.</i> ❌ (no short form at the end!) · <i>No, she isn't.</i> ✅ — <i>No, she <s>doesn't</s>.</i> ❌</p>`;

const T3_G_PHONE=`<p><b>Talking on the phone</b> 📞 — the language you need</p>
${TBL(["When you…","you say…"],[
 ["start the call","<i>Hello, it's Max here.</i> (NOT <s>I am Max</s> / <s>Here is Max</s>)"],
 ["ask for somebody","<i>Can I speak to Nina, please?</i>"],
 ["ask the caller to wait","<i>Just a moment. · Just a minute. · Hang on.</i>"],
 ["call the person to the phone","<i>Nina! It's Max for you!</i>"],
 ["say the person isn't at home","<i>I'm afraid she's out.</i>"],
 ["offer help","<i>Can I take a message?</i>"],
 ["finish the call","<i>See you soon! · See you later! · Bye!</i>"]])}
<p style="margin-top:12px;">💡 On the phone we often use the <b>Present Continuous</b>: <i>What are you doing? — I'm reading a comic. I'm bored!</i></p>`;

const T3_G_ADJ=`<p><b>Adjectives + prepositions</b> 🧩 — these words go together. Learn them as one block!</p>
${TBL(["Adjective + preposition","Example"],[
 ["excited <b>about</b> 🤩","I'm excited <b>about</b> the school trip."],
 ["worried <b>about</b> 😟","Mum is worried <b>about</b> my Maths test."],
 ["good <b>at</b> 👍","Max is good <b>at</b> computer games."],
 ["bad <b>at</b> 👎","I'm bad <b>at</b> taking selfies!"],
 ["interested <b>in</b> 🧐","Are you interested <b>in</b> space?"],
 ["scared <b>of</b> 😱","My little brother is scared <b>of</b> spiders."],
 ["crazy <b>about</b> 😍","Nina is crazy <b>about</b> K-pop."],
 ["bored <b>with</b> 😑","I'm bored <b>with</b> this game."]])}
<p style="margin-top:12px;">⚠️ After a preposition, a verb takes <b>-ing</b>: <i>good at tak<b>ing</b> photos · scared of fly<b>ing</b> · interested in mak<b>ing</b> videos</i></p>
<p style="margin-top:8px;">🇵🇱 Watch out: <i>interested <b>in</b></i> (NOT <s>interested about</s>) · <i>scared <b>of</b></i> (NOT <s>scared from</s>)</p>`;

const T3_G_TOO=`<p><b>too</b> and <b>also</b> = też, także ➕ — they add information. Where do they go?</p>
${TBL(["Word","Where?","Example"],[
 ["<b>too</b>","at the <b>end</b> of the sentence","I listen to music on my laptop. I listen to music on my phone <b>too</b>."],
 ["<b>also</b>","<b>before</b> the main verb","I use the computer for homework. I <b>also</b> use it to talk to my cousin."],
 ["<b>also</b>","<b>after</b> am / is / are","Tosia is good at Art. She<b>'s also</b> good at Music."]])}
<p style="margin-top:12px;">❌ <i><s>Also I play games.</s></i> → ✅ <i>I <b>also</b> play games.</i> · ❌ <i>I <s>too</s> play games.</i> → ✅ <i>I play games <b>too</b>.</i></p>
<p style="margin-top:8px;">⚠️ <b>too much / too many</b> = za dużo — that's a different <i>too</i>! <i>I spend <b>too much</b> time on my phone.</i></p>
<p style="margin-top:8px;">✍️ Useful writing phrases: <i>I've got a … · I use it to … · I sometimes / often / usually … · My favourite gadget is … · I don't … very often.</i></p>`;

/* ---------- people in the pictures ---------- */
const LIB=[
 {n:"Nina",f:"👧",a:"🤳"},{n:"Filip",f:"👦",a:"🕹️"},{n:"Tosia",f:"🧒",a:"📖"},{n:"Max",f:"🧑",a:"📱💬"},
 {n:"Mr Clark",f:"👨‍🏫",a:"🖨️"},{n:"Mrs Lee",f:"👩",a:"📞"},{n:"the twins",f:"👯",a:"🎧"},{n:"Bartek",f:"👦🏽",a:"😴"}];
const PARK_A=[{n:"Ola",f:"👧",a:"🚲"},{n:"Dad",f:"👨",a:"📰"},{n:"Kuba",f:"👦",a:"⚽"},{n:"Grandma",f:"👵",a:"📷"},{n:"the dogs",f:"🐕",a:"🏃"},{n:"Zosia",f:"🧒",a:"🎧"}];
const PARK_B=[{n:"Ola",f:"👧",a:"🍦",hl:1},{n:"Dad",f:"👨",a:"📰"},{n:"Kuba",f:"👦",a:"📞",hl:1},{n:"Grandma",f:"👵",a:"📷"},{n:"the dogs",f:"🐕",a:"💤",hl:1},{n:"Zosia",f:"🧒",a:"🤳",hl:1}];

/* ---------- the lesson ---------- */
const T3_LESSON={id:"tech-unit3",title:"Technology for All",emoji:"📱",num:"3",
 intro:"Gadgets, apps and phone calls! Learn technology words, say what people are doing right now with the Present Continuous, talk about feelings, make phone calls in English, read about a space camp and write about the gadgets you use. Take as long as you like — there's no time limit.",
 bonus:T3_ALL,
 zones:[
  /* ===== PART 1 — GADGETS ===== */
  {type:"cards",label:"Gadgets",title:"Technology all around us 🖥️📱",cards:T3_TECH},
  {type:"find",label:"Find it",cards:T3_TECH,rounds:12,title:"Find the right gadget 🔎"},
  {type:"balloon",label:"Balloon Pop",cards:T3_TECH,rounds:10},
  {type:"quiz",label:"What is it?",tag:"WHAT IS IT?",qs:[
   {q:"🖱️ You move it on the desk and click it to choose things on the computer.",opts:["a mouse","a printer","a screen"],correct:0},
   {q:"⌨️ It has got lots of letters on it. You type with it.",opts:["a keyboard","a charger","a camera"],correct:0},
   {q:"🖨️ It puts your homework on paper.",opts:["a printer","a tablet","a microphone"],correct:0},
   {q:"🎧 You wear them on your ears. Only YOU can hear the music.",opts:["headphones","speakers","a smartwatch"],correct:0},
   {q:"🔊 They play music loudly, so everybody in the room can hear it.",opts:["speakers","headphones","a keyboard"],correct:0},
   {q:"🔌 Your phone battery is at 2%. You need a…",opts:["charger","mouse","printer"],correct:0},
   {q:"💻 It's a small computer. You can close it and put it in your bag.",opts:["a laptop","a TV","a games console"],correct:0},
   {q:"⌚ You wear it on your arm. It tells the time and counts your steps.",opts:["a smartwatch","a tablet","a speaker"],correct:0},
   {q:"🎤 Singers use it on stage. You speak into it.",opts:["a microphone","a mouse","a screen"],correct:0},
   {q:"🎮 You connect it to the TV and play games with a controller.",opts:["a games console","a printer","a camera"],correct:0},
   {q:"📲 It's bigger than a phone and smaller than a laptop. It has got a touch screen.",opts:["a tablet","a keyboard","a charger"],correct:0},
   {q:"🔲 The part of a computer or phone where you see pictures and words is the…",opts:["screen","mouse","speakers"],correct:0},
  ]},
  {type:"spell",label:"Spell it",words:WL([["keyboard","⌨️"],["headphones","🎧"],["printer","🖨️"],["speakers","🔊"],["camera","📷"],["laptop","💻"],["charger","🔌"],["screen","🔲"]])},
  {type:"odd",label:"Odd one out",items:[
   {opts:["keyboard","mouse","screen","sofa"],odd:3,why:"A sofa isn't part of a computer!"},
   {opts:["headphones","speakers","microphone","printer"],odd:3,why:"Headphones, speakers and a microphone are about sound. A printer is about paper."},
   {opts:["laptop","tablet","mobile phone","bicycle"],odd:3,why:"A bicycle hasn't got a screen."},
   {opts:["camera","selfie","photo","charger"],odd:3,why:"Camera, selfie and photo are about pictures. A charger gives power to your phone."},
   {opts:["TV","games console","smartwatch","pencil"],odd:3,why:"A pencil doesn't need electricity!"},
   {opts:["text","email","chat","printer"],odd:3,why:"You text, email and chat — they're ways to send messages. A printer is a machine."},
  ]},

  /* ===== PART 2 — USING TECHNOLOGY ===== */
  {type:"cards",label:"Using tech",title:"What do we do with technology? 📲",cards:T3_USE},
  {type:"match",label:"Match",pairs:T3_USE.slice(0,8)},
  {type:"fill",label:"Tech verbs",tag:"USING TECHNOLOGY",items:[
   {before:"I often",blank:"chat",after:"online with my cousin in Ireland.",bank:["chat","take","print"],emoji:"💻💬"},
   {before:"Can you",blank:"send",after:"me an email with the photos?",bank:["send","surf","talk"],emoji:"📧"},
   {before:"Let's",blank:"take",after:"a selfie in front of the castle!",bank:["take","make","do"],emoji:"🤳"},
   {before:"My grandpa likes to",blank:"surf",after:"the Internet. He reads the news online.",bank:["surf","swim","chat"],emoji:"🌐"},
   {before:"I want to",blank:"download",after:"the new song by my favourite singer.",bank:["download","send","take"],emoji:"⬇️🎵"},
   {before:"Shh! Mum is",blank:"talking",after:"on the phone.",bank:["talking","saying","telling"],emoji:"📞"},
   {before:"Don't",blank:"text",after:"your friends in the middle of the night!",bank:["text","surf","print"],emoji:"📱💬"},
   {before:"My battery is low. I need to",blank:"charge",after:"my phone.",bank:["charge","download","send"],emoji:"🔋"},
   {before:"Every Sunday we",blank:"make",after:"a video call to Grandma.",bank:["make","do","take"],emoji:"📹"},
   {before:"Can I",blank:"print",after:"my homework on your printer?",bank:["print","chat","surf"],emoji:"📄"},
   {before:"My brother is",blank:"watching",after:"funny cat videos again.",bank:["watching","looking","seeing"],emoji:"▶️"},
   {before:"I",blank:"listen",after:"to music on my headphones on the bus.",bank:["listen","hear","play"],emoji:"🎶"},
  ]},
  {type:"quiz",label:"How often?",tag:"HOW OFTEN? HOW MANY TIMES?",qs:[
   {q:"❓ How ___ do you text your friends? — Every day.",opts:["often","many","much"],correct:0},
   {q:"❓ How many ___ a day do you check your phone? — About ten.",opts:["times","time","often"],correct:0},
   {q:"⏳ How much time do you ___ on the Internet? — About an hour a day.",opts:["spend","take","make"],correct:0},
   {q:"🕹️ \"I ___ play computer games. Only on Saturdays.\"",opts:["sometimes","always","every day"],correct:0},
   {q:"📞 \"I ___ talk on the phone. I prefer texting!\" (0%)",opts:["never","always","often"],correct:0},
   {q:"🛏️ What do you do before you ___ to bed? — I read a book.",opts:["go","make","take"],correct:0},
   {q:"📱 Kids ___ use phones in lessons at my school. It's a rule!",opts:["can't","can","must"],correct:0},
   {q:"⏰ I spend ___ time on my phone than my sister. She's on it ALL day!",opts:["less","more","much"],correct:0},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"I often chat online with my friends.",emoji:"💻💬",pl:"Często rozmawiam na czacie z przyjaciółmi."},
   {en:"Can you send me an email?",emoji:"📧",pl:"Możesz wysłać mi e-mail?"},
   {en:"Let's take a selfie!",emoji:"🤳",pl:"Zróbmy sobie selfie!"},
   {en:"I listen to music on my headphones.",emoji:"🎧",pl:"Słucham muzyki na słuchawkach."},
   {en:"My phone battery is low.",emoji:"🔋",pl:"Mam słabą baterię w telefonie."},
   {en:"How often do you play computer games?",emoji:"🕹️",pl:"Jak często grasz w gry komputerowe?"},
  ]},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"___ a selfie",opts:["take","do","play"],correct:0},{q:"___ online",opts:["chat","send","print"],correct:0},
   {q:"___ the Internet",opts:["surf","talk","take"],correct:0},{q:"___ an email",opts:["send","surf","talk"],correct:0},
   {q:"___ a friend",opts:["text","download","charge"],correct:0},{q:"___ a song",opts:["download","surf","take"],correct:0},
   {q:"___ on the phone",opts:["talk","say","send"],correct:0},{q:"___ a video call",opts:["make","do","take"],correct:0},
   {q:"___ your phone (battery 1%)",opts:["charge","print","chat"],correct:0},{q:"___ computer games",opts:["play","make","surf"],correct:0},
  ]},

  /* ===== PART 3 — WHAT ARE YOU DOING RIGHT NOW? (+ / −) ===== */
  {type:"dialogue",label:"Chat: Where are you?",title:"Where are you?! 📱💬",sub:"Nina is late for the cinema. Read the messages between Nina and Tosia. Tap 🔊 to hear a line or ▶ for all of them. Find all the verbs with -ing!",
   cast:{"Tosia":"🧒","Nina":"👧"},lines:[
   ["Tosia","Hi Nina! Where are you? The film starts in ten minutes!"],
   ["Nina","I'm coming! I'm sitting on the bus right now."],
   ["Tosia","The bus? Are you joking? I'm standing outside the cinema and I'm getting cold!"],
   ["Nina","Sorry! The bus isn't moving. We're waiting at the traffic lights."],
   ["Tosia","Filip and Max are here too. They're eating popcorn already."],
   ["Nina","Typical! Are they keeping a seat for me?"],
   ["Tosia","Yes, they are. Filip is holding your ticket."],
   ["Nina","Great! Oh look, the bus is moving now. I'm getting off at the next stop."],
   ["Tosia","I can see you! You're running across the street!"],
   ["Nina","I'm not running, I'm flying! See you in one minute!"],
  ]},
  {type:"grammar",label:"Present Continuous",title:"Present Continuous: ➕ and ➖",html:T3_G_PC},
  {type:"tf",label:"True or false?",title:"True or false?",sub:"Read the messages from Nina and Tosia again.",tag:"READING CHECK",items:[
   {text:"Nina is sitting on a bus.",answer:0},{text:"Tosia is waiting inside the cinema.",answer:1},
   {text:"The bus isn't moving at first.",answer:0},{text:"Filip and Max are eating popcorn.",answer:0},
   {text:"Max is holding Nina's ticket.",answer:1},{text:"At the end, Nina is running across the street.",answer:0},
  ]},
  {type:"grammar",label:"-ing spelling",title:"Spelling: how to add -ing",html:T3_G_ING},
  {type:"sortbox",label:"-ing sort",title:"Sort the verbs: how do they add -ing? 🧩",sub:"Tap a verb, then tap its box.",bins:[
   {name:"+ ing",hint:"play → playing"},{name:"e → ing",hint:"take → taking"},{name:"double + ing",hint:"sit → sitting"}],
   items:[{w:"play",bin:0},{w:"watch",bin:0},{w:"read",bin:0},{w:"text",bin:0},{w:"surf",bin:0},{w:"download",bin:0},
    {w:"take",bin:1},{w:"dance",bin:1},{w:"make",bin:1},{w:"write",bin:1},{w:"ride",bin:1},{w:"use",bin:1},
    {w:"sit",bin:2},{w:"swim",bin:2},{w:"run",bin:2},{w:"chat",bin:2},{w:"shop",bin:2},{w:"stop",bin:2}]},
  {type:"typed",label:"Write -ing",blocks:[{id:"t3-ing",label:"✍️ Write the -ing form",items:[
   {prompt:"take →",answers:["taking"]},{prompt:"chat →",answers:["chatting"]},{prompt:"surf →",answers:["surfing"]},
   {prompt:"write →",answers:["writing"]},{prompt:"swim →",answers:["swimming"]},{prompt:"send →",answers:["sending"]},
   {prompt:"dance →",answers:["dancing"]},{prompt:"run →",answers:["running"]},{prompt:"lie →",answers:["lying"]},
  ]}]},
  {type:"fill",label:"What's happening?",tag:"PRESENT CONTINUOUS ➕ ➖",items:[
   {before:"Look! Max",blank:"is taking",after:"a selfie with a cat.",bank:["is taking","are taking","taking"],emoji:"🤳"},
   {before:"Shh! I",blank:"'m talking",after:"on the phone.",bank:["'m talking","is talking","talk"],emoji:"📞"},
   {before:"The twins",blank:"are listening",after:"to music in their room.",bank:["are listening","is listening","listening"],emoji:"🎧"},
   {before:"We",blank:"aren't playing",after:"computer games. We're doing our homework!",bank:["aren't playing","isn't playing","not playing"],emoji:"📚"},
   {before:"Filip",blank:"isn't sleeping",after:". He's watching videos under the duvet!",bank:["isn't sleeping","aren't sleeping","doesn't sleeping"],emoji:"▶️"},
   {before:"Listen! Somebody",blank:"is playing",after:"the piano.",bank:["is playing","plays","are playing"],emoji:"🎹"},
   {before:"Mum",blank:"is sitting",after:"at her laptop.",bank:["is sitting","is siting","sits"],emoji:"💻"},
   {before:"It",blank:"'s raining",after:", so we're staying at home today.",bank:["'s raining","rains","are raining"],emoji:"🌧️"},
   {before:"I",blank:"'m not texting",after:"Max — I'm texting Nina!",bank:["'m not texting","isn't texting","not text"],emoji:"📱💬"},
   {before:"Mr Clark",blank:"is printing",after:"our tests right now. Oh no!",bank:["is printing","is printting","prints"],emoji:"🖨️"},
   {before:"You",blank:"'re writing",after:"a great story, Tosia!",bank:["'re writing","'re writeing","is writing"],emoji:"✍️"},
   {before:"My dogs",blank:"are running",after:"after the ball.",bank:["are running","are runing","is running"],emoji:"🐕"},
  ]},
  {type:"errors",label:"Find the error",items:[
   {s:"I'm watch a video now.",wrong:1,ok:"I'm watching a video now."},
   {s:"They is chatting online.",wrong:1,ok:"They are chatting online."},
   {s:"He's siting on the sofa.",wrong:1,ok:"He's sitting on the sofa."},
   {s:"Mum is takeing a photo.",wrong:2,ok:"Mum is taking a photo."},
   {s:"Look! The dog are running away!",wrong:3,ok:"Look! The dog is running away!"},
   {s:"Listen! Somebody sings in the bathroom.",wrong:2,ok:"Listen! Somebody is singing in the bathroom."},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"I'm sitting on the bus right now.",pl:"Siedzę teraz w autobusie."},
   {s:"She isn't texting her friend.",pl:"Ona nie pisze SMS-a do koleżanki."},
   {s:"We're waiting outside the cinema.",pl:"Czekamy przed kinem."},
   {s:"Look! Max is taking a selfie.",pl:"Patrz! Max robi sobie selfie."},
   {s:"They aren't playing computer games at the moment.",pl:"Nie grają w tej chwili w gry komputerowe."},
   {s:"My dad is surfing the Internet.",pl:"Mój tata surfuje w internecie."},
  ]},
  {type:"move",label:"Mime it",items:[
   {emoji:"🤳",text:"Mime taking a selfie with a funny face. Your friend guesses: You're taking a selfie! 🤳"},
   {emoji:"📱💬",text:"Mime texting very fast with two thumbs. Friend: You're texting a friend!"},
   {emoji:"🕹️",text:"Mime playing a computer game — you're losing! Friend: You're playing a computer game!"},
   {emoji:"📞",text:"Mime talking on the phone to a VERY chatty grandma. Friend: You're talking on the phone!"},
   {emoji:"🎧",text:"Put on invisible headphones and dance. Friend: You're listening to music!"},
   {emoji:"🙅",text:"Now say what you AREN'T doing: I'm not sleeping! I'm not eating pizza! (three sentences)"},
  ]},

  /* ===== PART 4 — QUESTIONS, SHORT ANSWERS & FEELINGS ===== */
  {type:"dialogue",label:"Listening: the drone",title:"The runaway drone 🚁🎧",sub:"It's Tech Club after school. Listen first — the text is hidden. Then answer the questions on the next step. You can show the text if you need help.",hide:true,
   cast:{"Mr Clark":"👨‍🏫","Filip":"👦","Max":"🧑"},lines:[
   ["Mr Clark","OK, Tech Club! Today Filip is flying the school's new drone. Are you ready, Filip?"],
   ["Filip","Yes, I am! It's going up, up… Look, it's flying over the playground!"],
   ["Max","Cool! I'm filming it on my phone. Wait a minute… why is it going towards the trees?"],
   ["Filip","I don't know! I'm pressing the button, but it isn't listening to me!"],
   ["Mr Clark","Don't worry. Is the battery OK?"],
   ["Filip","No, it isn't! The battery is very low. Oh no, now it's flying over the school roof!"],
   ["Max","Where's it going? Is it landing?"],
   ["Filip","Yes, it is. It's landing… on the roof of the gym!"],
   ["Mr Clark","Well, that's a surprise. So who's climbing up to get it?"],
   ["Max","Not me! I'm scared of high places."],
   ["Filip","Look! The caretaker is coming with a long ladder. He's laughing at us!"],
   ["Mr Clark","Next week, everybody is charging the batteries BEFORE the lesson!"],
  ]},
  {type:"quiz",label:"Listening questions",tag:"LISTENING",qs:[
   {q:"What is Filip doing at the start?",opts:["He's flying a drone.","He's charging a drone.","He's filming a drone."],correct:0},
   {q:"What is Max doing?",opts:["He's filming the drone on his phone.","He's flying the drone.","He's climbing a tree."],correct:0},
   {q:"Why isn't the drone listening to Filip?",opts:["The battery is very low.","Max is pressing the buttons.","It's raining."],correct:0},
   {q:"Where is the drone landing?",opts:["On the roof of the gym","In the trees","On the playground"],correct:0},
   {q:"Is Max climbing up to get the drone?",opts:["No, he isn't. He's scared of high places.","Yes, he is.","No, he isn't. He's bored."],correct:0},
   {q:"Who is coming with a ladder?",opts:["The caretaker","Mr Clark","Filip's dad"],correct:0},
   {q:"Is the caretaker angry?",opts:["No, he isn't. He's laughing.","Yes, he is.","The text doesn't say."],correct:0},
   {q:"What must everybody do next week?",opts:["Charge the batteries before the lesson","Bring a ladder","Fly the drone outside"],correct:0},
  ]},
  {type:"grammar",label:"Questions",title:"Questions and short answers",html:T3_G_Q},
  {type:"scene",label:"In the library",title:"The school library at 3 p.m. 📚",sub:"Look at the picture. What is everybody doing? Answer the questions.",
   scenes:[{name:"🏫 The library",people:LIB}],qs:[
   {q:"Is Nina taking a selfie?",opts:["Yes, she is.","No, she isn't.","Yes, she does."],correct:0},
   {q:"Is Filip reading a book?",opts:["No, he isn't. He's playing a game.","Yes, he is.","No, he doesn't."],correct:0},
   {q:"Are the twins listening to music?",opts:["Yes, they are.","Yes, they do.","No, they aren't."],correct:0},
   {q:"What is Mr Clark doing?",opts:["He's printing something.","He's talking on the phone.","He prints."],correct:0},
   {q:"Who is talking on the phone?",opts:["Mrs Lee","Max","Tosia"],correct:0},
   {q:"Is Max texting a friend?",opts:["Yes, he is.","No, he isn't.","Yes, he texting."],correct:0},
   {q:"Is Bartek doing his homework?",opts:["No, he isn't. He's sleeping!","Yes, he is.","No, he doesn't."],correct:0},
   {q:"What are the twins doing?",opts:["They're listening to music.","They listening to music.","They're listen to music."],correct:0},
   {q:"Is Tosia playing a computer game?",opts:["No, she isn't. She's reading.","Yes, she is.","No, she not."],correct:0},
   {q:"Which question is correct?",opts:["Where is Mrs Lee sitting?","Where Mrs Lee is sitting?","Where does Mrs Lee sitting?"],correct:0},
  ]},
  {type:"fill",label:"Ask the question",tag:"QUESTIONS",items:[
   {before:"",blank:"Are",after:"you texting Nina? — Yes, I am.",bank:["Are","Is","Do"],emoji:"📱"},
   {before:"",blank:"Is",after:"your dad working at the moment? — No, he isn't.",bank:["Is","Are","Does"],emoji:"💼"},
   {before:"What",blank:"are",after:"you doing? — I'm making a video.",bank:["are","is","do"],emoji:"🎬"},
   {before:"Where",blank:"is",after:"the drone going? — Towards the trees!",bank:["is","are","does"],emoji:"🚁"},
   {before:"Are they watching TV? — No, they",blank:"aren't",after:".",bank:["aren't","don't","isn't"],emoji:"📺"},
   {before:"Is it raining? — Yes, it",blank:"is",after:".",bank:["is","does","it's"],emoji:"🌧️"},
   {before:"Are you having fun? — Yes, I",blank:"am",after:"!",bank:["am","'m","do"],emoji:"🎉"},
   {before:"Why",blank:"are",after:"you laughing? — Because Max is dancing!",bank:["are","is","do"],emoji:"😂"},
   {before:"Who",blank:"is",after:"calling you? — It's Grandma.",bank:["is","are","does"],emoji:"📞"},
   {before:"Is Max sleeping? — No, he",blank:"isn't",after:". He's playing games!",bank:["isn't","doesn't","aren't"],emoji:"🕹️"},
  ]},
  {type:"cards",label:"Feelings",title:"How do you feel? 😀😢😱",cards:T3_FEEL},
  {type:"memory",label:"Memory",pairs:memOf(T3_FEEL.slice(0,8))},
  {type:"quiz",label:"How do they feel?",tag:"FEELINGS",qs:[
   {q:"🎂 It's Zosia's birthday and she's got a new tablet. She's…",opts:["happy","sad","bored"],correct:0},
   {q:"🌙 Filip played games until 2 a.m. Now it's 7 a.m. He's…",opts:["tired","excited","angry"],correct:0},
   {q:"🕷️ There's a huge spider in Max's bed! He's…",opts:["scared","bored","happy"],correct:0},
   {q:"📝 Tosia has got a big test tomorrow and she doesn't know the words. She's…",opts:["worried","excited","surprised"],correct:0},
   {q:"📱💥 Nina's brother dropped her new phone. The screen is broken. She's…",opts:["angry","happy","tired"],correct:0},
   {q:"🌧️ It's raining, there's no Internet and there's nothing to do. Bartek is…",opts:["bored","excited","scared"],correct:0},
   {q:"🐶 Ola's dog is very ill. Ola is…",opts:["sad","happy","bored"],correct:0},
   {q:"✈️ Tomorrow we're going to London! We're…",opts:["excited","bored","tired"],correct:0},
   {q:"🎁 Nobody told you about the party — and everybody shouts SURPRISE! You're…",opts:["surprised","bored","worried"],correct:0},
   {q:"🎤 In five minutes Max is singing in front of the whole school. He's…",opts:["nervous","bored","sleepy"],correct:0},
  ]},
  {type:"scene",label:"Spot the difference",title:"Spot the difference 🔍",sub:"Picture A was at 10:00, picture B at 10:05. Four people (or animals!) are doing something different. Compare and answer.",
   scenes:[{name:"🅰️ Picture A · 10:00",people:PARK_A},{name:"🅱️ Picture B · 10:05",people:PARK_B}],qs:[
   {q:"In picture A Ola is riding a bike. In picture B she…",opts:["isn't riding a bike. She's eating an ice cream.","doesn't ride a bike. She eats an ice cream.","isn't ride a bike. She's eat an ice cream."],correct:0},
   {q:"What is Kuba doing in picture B?",opts:["He's talking on the phone.","He's playing football.","He talks on the phone."],correct:0},
   {q:"Is Dad reading a newspaper in both pictures?",opts:["Yes, he is.","No, he isn't.","Yes, he does."],correct:0},
   {q:"Are the dogs running in picture B?",opts:["No, they aren't. They're sleeping.","Yes, they are.","No, they don't."],correct:0},
   {q:"In picture B Zosia ___ to music. She's taking a selfie.",opts:["isn't listening","doesn't listening","not listening"],correct:0},
   {q:"Is Grandma taking a photo in picture B?",opts:["Yes, she is.","No, she isn't.","Yes, she's."],correct:0},
   {q:"Which sentence is true for picture A?",opts:["Kuba is playing football and the dogs are running.","Ola is eating an ice cream.","Zosia is taking a selfie."],correct:0},
   {q:"How many differences are there?",opts:["four","three","five"],correct:0},
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"Are you texting?",options:["Are you texting?","Are you testing?","Are you taxing?"],correct:0},
   {word:"She's chatting online.",options:["She's chatting online.","She's cheating online.","She's sitting online."],correct:0},
   {word:"No, they aren't.",options:["No, they aren't.","No, they are.","No, they don't."],correct:0},
   {word:"What's the matter?",options:["What's the matter?","What's the mother?","What's the meter?"],correct:0},
   {word:"I'm bored.",options:["I'm bored.","I'm board.","I'm brought."],correct:0},
   {word:"He's surfing the Internet.",options:["He's surfing the Internet.","He's serving the Internet.","He's surviving the Internet."],correct:0},
  ]},

  /* ===== PART 5 — ON THE PHONE ===== */
  {type:"cards",label:"Phone phrases",title:"On the phone ☎️",cards:T3_PHONE},
  {type:"grammar",label:"Phone language",title:"Talking on the phone",html:T3_G_PHONE},
  {type:"call",label:"Call 1: Filip",title:"Call Filip! 📞",sub:"You are Max. You're bored, so you call your friend Filip. His grandma answers. Choose what to say — then listen to the answer.",
   who:"Filip's house",icon:"🏠",me:"🧑",turns:[
   ["them","Hello?","👵 Grandma"],
   ["me",["Hello, it's Max here. Can I speak to Filip, please?","Hello, I am Max. Give me Filip.","Hello, here is Max. Where Filip?"]],
   ["them","Oh, hello Max! How are you?","👵 Grandma"],
   ["me",["I'm fine, thanks. And you?","I'm eleven, thanks.","Yes, I am."]],
   ["them","Very well, thank you. Just a moment. Filip! It's Max for you!","👵 Grandma"],
   ["them","Hi Max! What's up?","👦 Filip"],
   ["me",["Hi! What are you doing at the moment?","Hi! What do you doing at the moment?","Hi! What you are doing at the moment?"]],
   ["them","Nothing much. I'm lying on my bed and I'm bored. What about you?","👦 Filip"],
   ["me",["I'm playing a new game on my laptop. Do you want to play online with me?","I play a new game now. You want play?","I'm play a new game. You want?"]],
   ["them","Yes! Great idea! I'm turning on my computer now.","👦 Filip"],
   ["me",["Cool! See you online in five minutes!","Cool! See you yesterday!","Cool! I'm afraid he's out."]],
   ["them","OK, see you soon. Bye!","👦 Filip"],
  ]},
  {type:"call",label:"Call 2: Tosia",title:"Call Tosia! 📞",sub:"You are Nina. You need to talk to Tosia about your Science project. Tosia's mum answers the phone.",
   who:"Tosia's house",icon:"🏡",me:"👧",turns:[
   ["them","Hello?","👩 Mrs Nowak"],
   ["me",["Hello, Mrs Nowak. It's Nina here. Can I speak to Tosia, please?","Hello, Mrs Nowak. Here speaks Nina. Tosia, please!","Hello. I'm Nina. Is Tosia?"]],
   ["them","Hello, Nina. I'm afraid she's out. She's at her swimming lesson.","👩 Mrs Nowak"],
   ["me",["Oh, OK. When is she coming back?","Oh, OK. When she is coming back?","Oh. Why is she swim?"]],
   ["them","At about six o'clock. Can I take a message?","👩 Mrs Nowak"],
   ["me",["Yes, please. Can she call me back? It's about our Science project.","Yes, please. She call me back.","No, thanks. Can I take a message?"]],
   ["them","Of course. I'm writing it on a note now: Call Nina, Science project.","👩 Mrs Nowak"],
   ["me",["Thank you very much, Mrs Nowak. Bye!","Thank you. Hang on!","Thank you. It's Nina for you!"]],
   ["them","You're welcome. Bye, Nina!","👩 Mrs Nowak"],
  ]},
  {type:"fill",label:"Phone dialogue",tag:"COMPLETE THE CALL",items:[
   {before:"Hello,",blank:"it's",after:"Zosia here.",bank:["it's","I'm","here's"],emoji:"☎️"},
   {before:"Can I",blank:"speak",after:"to Kuba, please?",bank:["speak","say","tell"],emoji:"🙋"},
   {before:"Just a",blank:"moment",after:". Kuba! It's Zosia for you!",bank:["moment","second time","hour"],emoji:"⏳"},
   {before:"Kuba! It's Zosia",blank:"for",after:"you!",bank:["for","to","with"],emoji:"👉📞"},
   {before:"I'm",blank:"afraid",after:"he's out. He's at football practice.",bank:["afraid","scared","worried"],emoji:"🚪"},
   {before:"Can I take a",blank:"message",after:"?",bank:["message","photo","selfie"],emoji:"📝"},
   {before:"",blank:"Hang",after:"on! I'm getting a pen.",bank:["Hang","Wait","Stay"],emoji:"✋"},
   {before:"OK, see you",blank:"soon",after:". Bye!",bank:["soon","tomorrow ago","yesterday"],emoji:"👋"},
  ]},
  {type:"speak",label:"Say it 2",items:[
   {en:"Hello, it's Max here.",emoji:"☎️",pl:"Halo, mówi Max."},
   {en:"Can I speak to Nina, please?",emoji:"🙋",pl:"Czy mogę rozmawiać z Niną?"},
   {en:"Just a moment.",emoji:"⏳",pl:"Chwileczkę."},
   {en:"I'm afraid she's out.",emoji:"🚪",pl:"Niestety nie ma jej w domu."},
   {en:"What are you doing at the moment?",emoji:"❓",pl:"Co teraz robisz?"},
   {en:"See you in fifteen minutes!",emoji:"👋",pl:"Do zobaczenia za piętnaście minut!"},
  ]},

  /* ===== PART 6 — STAR BASE: A SPACE CAMP ===== */
  {type:"cards",label:"Space words",title:"Space adventure words 🚀",cards:T3_SPACE},
  {type:"reading",label:"Read: Star Base",title:"Young Explorer magazine: a week at STAR BASE 🚀🌌",paras:[
   "<b>Are you crazy about planets and rockets?</b> Our reporter called 12-year-old <b>Hania</b> on a video call. This week she's at <b>Star Base</b>, a summer camp for young space fans in the mountains.",
   "❓ <b>Hi Hania! Where are you right now?</b><br>I'm sitting on my bed in the 'space station' — that's what we call our bedroom! My friends are making a model of Mars on the floor. It's really messy!",
   "❓ <b>What do you do every day at Star Base?</b><br>We get up at seven and we have lots of <b>activities</b>. In the mornings we learn about <b>planets</b> and stars. In the afternoons we build things. Yesterday we made small <b>rockets</b> from plastic bottles. Mine <b>flew</b> higher than the school!",
   "❓ <b>What's your favourite activity?</b><br>The <b>simulator</b>! It's a special room. It looks like the inside of a real spaceship. You sit in a chair, the screen shows stars, and you feel like you're <b>flying</b> to the Moon. I'm not very good at landing the spaceship, but I'm <b>enjoying</b> it a lot.",
   "❓ <b>Is there anything you don't like?</b><br>Hmm… the spinning chair. It goes round and round very fast, like in real <b>astronaut</b> training. I'm a bit scared of it, because I don't want to <b>be sick</b>! My friend Igor loves it. He's going on it again right now.",
   "❓ <b>Are you going to meet a real astronaut?</b><br>Yes! On Friday a real astronaut is visiting the camp. I'm really excited about that! I've got a list of twenty questions for her — the first one is about <b>space walks</b>.",
   "❓ <b>And what about aliens?</b><br>(laughs) Every evening we look at the night sky with a big telescope, but we aren't seeing any <b>aliens</b>! Maybe next year…",
   "❓ <b>Any message for our readers?</b><br>If you're interested in science, come to Star Base! You don't have to be good at Maths or computers. You just have to love <b>adventure</b>!",
  ]},
  {type:"tf",label:"True, false…?",title:"True, False or Not given?",sub:"Read about Hania again. Not given = the text doesn't say.",tag:"READING CHECK",labels:TF3,items:[
   {text:"Hania is talking to the reporter on a video call.",answer:0},
   {text:"Hania's friends are making a model of the Moon.",answer:1},
   {text:"The children made rockets from plastic bottles.",answer:0},
   {text:"Hania's rocket flew higher than the school.",answer:0},
   {text:"Hania is very good at landing the spaceship in the simulator.",answer:1},
   {text:"Igor is scared of the spinning chair.",answer:1},
   {text:"The astronaut is coming on Friday.",answer:0},
   {text:"The astronaut is from Poland.",answer:2},
   {text:"The children see aliens through the telescope.",answer:1},
   {text:"Star Base is only for kids who are good at Maths.",answer:1},
  ]},
  {type:"quiz",label:"Star Base questions",tag:"READING",qs:[
   {q:"What is Hania doing at the moment of the interview?",opts:["She's sitting on her bed.","She's flying in the simulator.","She's building a rocket."],correct:0},
   {q:"What do the children do in the mornings?",opts:["They learn about planets and stars.","They build things.","They look at the sky."],correct:0},
   {q:"Why does Hania like the simulator?",opts:["She feels like she's flying to the Moon.","She's very good at it.","It goes round and round."],correct:0},
   {q:"Why is Hania scared of the spinning chair?",opts:["She doesn't want to be sick.","It's broken.","Igor is on it."],correct:0},
   {q:"What is Hania excited about?",opts:["Meeting a real astronaut","The spinning chair","Going home"],correct:0},
   {q:"Find the adjective + preposition in the text:",opts:["crazy about · good at · scared of · excited about · interested in","happy with · tired of","bored at · worried in"],correct:0},
  ]},
  {type:"grammar",label:"Adjective + preposition",title:"excited about, good at, scared of…",html:T3_G_ADJ},
  {type:"match",label:"Match: adjectives",pairs:T3_ADJ},
  {type:"fill",label:"Which preposition?",tag:"ADJECTIVES + PREPOSITIONS",items:[
   {before:"Are you interested",blank:"in",after:"space?",bank:["in","about","at"],emoji:"🧐"},
   {before:"My sister is good",blank:"at",after:"taking selfies.",bank:["at","in","of"],emoji:"🤳"},
   {before:"I'm really excited",blank:"about",after:"the school trip!",bank:["about","of","at"],emoji:"🤩"},
   {before:"Max is scared",blank:"of",after:"spiders and high places.",bank:["of","about","in"],emoji:"🕷️"},
   {before:"Mum is worried",blank:"about",after:"my Maths test.",bank:["about","of","at"],emoji:"😟"},
   {before:"I'm bad",blank:"at",after:"computer games. I always lose!",bank:["at","in","with"],emoji:"🕹️"},
   {before:"Nina is crazy",blank:"about",after:"K-pop.",bank:["about","of","in"],emoji:"😍"},
   {before:"I'm bored",blank:"with",after:"this game. Let's play something else.",bank:["with","at","in"],emoji:"😑"},
   {before:"Filip is good at",blank:"making",after:"videos.",bank:["making","make","to make"],emoji:"🎬"},
   {before:"Are you scared of",blank:"flying",after:"?",bank:["flying","fly","to fly"],emoji:"✈️"},
  ]},
  {type:"whack",label:"Whack the preposition",qs:[
   {q:"interested ___",opts:["in","about","at"],correct:0},{q:"good ___",opts:["at","in","of"],correct:0},
   {q:"scared ___",opts:["of","at","about"],correct:0},{q:"excited ___",opts:["about","in","of"],correct:0},
   {q:"worried ___",opts:["about","at","in"],correct:0},{q:"bad ___",opts:["at","in","of"],correct:0},
   {q:"crazy ___",opts:["about","at","in"],correct:0},{q:"bored ___",opts:["with","at","of"],correct:0},
   {q:"good at ___ photos",opts:["taking","take","to take"],correct:0},{q:"scared of ___",opts:["flying","fly","flies"],correct:0},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"t3-tr1",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Interesujesz się kosmosem?",answers:["Are you interested in space"]},
   {prompt:"Jestem dobry w grach komputerowych.",answers:["I'm good at computer games","I am good at computer games"]},
   {prompt:"Ona boi się pająków.",answers:["She's scared of spiders","She is scared of spiders","She's afraid of spiders","She is afraid of spiders"]},
   {prompt:"Co teraz robisz?",answers:["What are you doing now","What are you doing","What are you doing right now","What are you doing at the moment"]},
   {prompt:"On nie śpi. Gra w gry.",answers:["He isn't sleeping. He's playing games","He is not sleeping. He is playing games","He isn't sleeping. He is playing games","He's not sleeping. He's playing games","He is not sleeping. He's playing games"]},
   {prompt:"Czy pada? — Tak.",answers:["Is it raining? Yes, it is","Is it raining? - Yes, it is","Is it raining — Yes, it is","Is it raining? — Yes, it is"]},
  ]}]},

  /* ===== PART 7 — MY GADGETS: too / also ===== */
  {type:"reading",label:"Read: Tosia's gadgets",title:"How I use technology — by Tosia, 11 ✍️",paras:[
   "I haven't got a computer in my bedroom, but I use the family laptop. I do my homework on it, and I <b>also</b> use it to make video calls to my cousin in Ireland. 💻",
   "I've got a mobile phone. I text my friends and I take lots of photos. I listen to music on it <b>too</b>. 📱🎶",
   "My favourite gadget is an old camera. It was my grandad's! It's heavy and slow, but the photos are beautiful. I'm <b>also</b> interested in making short films. 📷",
   "I don't play computer games very often, but I sometimes play on my brother's games console at weekends. He's much better at it than me! 🎮",
   "My mum says I spend too much time on my phone. Maybe she's right… so now I read books before bed <b>too</b>. 📚",
  ]},
  {type:"grammar",label:"too / also",title:"too and also",html:T3_G_TOO},
  {type:"quiz",label:"Choose the sentence",tag:"TOO / ALSO",qs:[
   {q:"I like Maths. I like Science…",opts:["I like Science too.","I too like Science.","Too I like Science."],correct:0},
   {q:"My sister sends emails. She chats online…",opts:["She also chats online.","She chats also online.","Also she chats online."],correct:0},
   {q:"Max has got a laptop. He's got a tablet…",opts:["He's got a tablet too.","He's too got a tablet.","He's got too a tablet."],correct:0},
   {q:"I take photos. I take selfies… (also)",opts:["I also take selfies.","I take also selfies.","I take selfies also."],correct:0},
   {q:"Tosia is good at Art. She's good at Music… (also)",opts:["She's also good at Music.","She also's good at Music.","Also she's good at Music."],correct:0},
   {q:"Which 'too' means 'za dużo' (not 'też')?",opts:["I spend too much time online.","I like cats too.","She's got a phone too."],correct:0},
  ]},
  {type:"errors",label:"Find the error 2",items:[
   {s:"I too like football.",wrong:1,ok:"I like football too."},
   {s:"She chats also online.",wrong:2,ok:"She also chats online."},
   {s:"Also I play the guitar.",wrong:0,ok:"I also play the guitar."},
   {s:"My dad sends emails also.",wrong:4,ok:"My dad also sends emails."},
   {s:"He has got too a tablet.",wrong:3,ok:"He has got a tablet too."},
   {s:"We also are interested in robots.",wrong:1,ok:"We are also interested in robots."},
  ]},
  {type:"build",label:"Build it 2",items:[
   {s:"I listen to music on my phone too.",pl:"Słucham też muzyki na telefonie."},
   {s:"I also use the laptop for my homework.",pl:"Używam też laptopa do odrabiania lekcji."},
   {s:"My favourite gadget is my camera.",pl:"Moim ulubionym gadżetem jest aparat."},
   {s:"I sometimes play games at weekends.",pl:"Czasami gram w gry w weekendy."},
   {s:"She is also good at taking photos.",pl:"Ona jest też dobra w robieniu zdjęć."},
  ]},
  {type:"writing",label:"My gadgets",title:"✍️ How I use technology",sub:"Write about the gadgets you use (min. 60 words). Use too and also at least once each, and words like sometimes / often / never.",
   starters:["I've got a … . I use it to … .","I also use it to … .","I … on my phone too.","My favourite gadget is … because … .","I don't … very often, but I sometimes … .","I'm good at … , but I'm bad at … .","I spend about … hours a day on … ."],min:60},

  /* ===== PART 8 — REVISION GAMES ===== */
  {type:"match",label:"Match: space",pairs:T3_SPACE.slice(0,8)},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Sentences from the whole unit. Tap 🐢 to hear them slowly.",items:[
   {en:"I'm sitting on the bus."},{en:"Is she taking a selfie?"},{en:"No, they aren't."},
   {en:"Can I speak to Filip, please?"},{en:"I'm afraid he's out."},{en:"Are you interested in space?"},
   {en:"My headphones are on the desk."},{en:"I also send emails."},
  ]},
  {type:"wordle",label:"Wordle",words:WL([["mouse","🖱️"],["phone","📱"],["email","📧"],["tired","😴"],["angry","😠"],["bored","😑"],["alien","👽"],["video","▶️"]])},
  {type:"wheel",label:"Fortune Wheel",items:T3_USE.slice(0,12)},
  {type:"typed",label:"Translation 2",blocks:[{id:"t3-tr2",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Czy mogę rozmawiać z Maxem?",answers:["Can I speak to Max, please","Can I speak to Max","Could I speak to Max, please","Could I speak to Max","Can I talk to Max, please","Can I talk to Max"]},
   {prompt:"Chwileczkę.",answers:["Just a moment","Just a minute","Hang on","One moment"]},
   {prompt:"Wysyłam e-mail.",answers:["I'm sending an email","I am sending an email","I'm sending an e-mail","I am sending an e-mail"]},
   {prompt:"Oni nie oglądają telewizji.",answers:["They aren't watching TV","They are not watching TV","They're not watching TV","They aren't watching television","They are not watching television","They're not watching television"]},
   {prompt:"Jestem znudzony.",answers:["I'm bored","I am bored"]},
   {prompt:"Moja mama też ma laptopa.",answers:["My mum has got a laptop too","My mom has got a laptop too","My mum has a laptop too","My mom has a laptop too","My mum's got a laptop too"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Technology for All — final test 📝🏆",minutes:15,untimed:true,sections:[
   {name:"Gadgets 🖥️",qs:[
    {q:"You type with it:",opts:["a keyboard","a mouse","a speaker"],correct:0},
    {q:"It puts your homework on paper:",opts:["a printer","a screen","a charger"],correct:0},
    {q:"You wear them on your ears:",opts:["headphones","speakers","a smartwatch"],correct:0},
    {q:"Your phone battery is low. You need a…",opts:["charger","camera","keyboard"],correct:0},
    {type:"type",q:"🖱️ You click it: a m____",answers:["mouse"]},
    {type:"type",q:"📲 Bigger than a phone, smaller than a laptop: a t_____",answers:["tablet"]},
   ]},
   {name:"Using tech 📲",qs:[
    {q:"___ a selfie",opts:["take","do","make"],correct:0},
    {q:"___ the Internet",opts:["surf","chat","send"],correct:0},
    {q:"___ a friend (SMS)",opts:["text","talk","download"],correct:0},
    {q:"How ___ do you play games? — Twice a week.",opts:["often","many","much"],correct:0},
    {type:"type",q:"I want to d_______ a new song.",answers:["download"]},
    {type:"type",q:"Can you s___ me an email?",answers:["send"]},
   ]},
   {name:"Present Continuous ➕➖",qs:[
    {q:"Look! Max ___ a selfie.",opts:["is taking","are taking","takes"],correct:0},
    {q:"We ___ TV. We're reading.",opts:["aren't watching","isn't watching","don't watching"],correct:0},
    {q:"Shh! The baby ___.",opts:["is sleeping","sleeping","sleeps"],correct:0},
    {type:"type",q:"I _____ (sit) on the bus right now. (write: 'm + verb)",answers:["'m sitting","am sitting","’m sitting","m sitting"]},
    {type:"type",q:"swim → ________",answers:["swimming"]},
    {type:"type",q:"write → _______",answers:["writing"]},
   ]},
   {name:"Questions ❓",qs:[
    {q:"___ you texting Nina?",opts:["Are","Is","Do"],correct:0},
    {q:"Is Filip playing games? — Yes, he ___.",opts:["is","does","plays"],correct:0},
    {q:"Are they chatting online? — No, they ___.",opts:["aren't","don't","isn't"],correct:0},
    {q:"Where ___ the drone going?",opts:["is","are","does"],correct:0},
    {q:"Which question is correct?",opts:["What are you doing?","What you are doing?","What do you doing?"],correct:0},
    {type:"type",q:"Are you having fun? — Yes, I __.",answers:["am"]},
   ]},
   {name:"Feelings & prepositions 😀",qs:[
    {q:"There's a big spider on my bed! I'm…",opts:["scared","bored","happy"],correct:0},
    {q:"I've got a test tomorrow. I'm…",opts:["worried","excited","surprised"],correct:0},
    {q:"Are you interested ___ robots?",opts:["in","about","at"],correct:0},
    {q:"She's good ___ taking photos.",opts:["at","in","of"],correct:0},
    {type:"type",q:"I'm excited _____ the trip!",answers:["about"]},
    {type:"type",q:"My brother is scared __ the dark.",answers:["of"]},
   ]},
   {name:"On the phone 📞",qs:[
    {q:"How do you start the call?",opts:["Hello, it's Max here.","Hello, I am Max.","Hello, here is Max."],correct:0},
    {q:"Can I ___ to Tosia, please?",opts:["speak","say","tell"],correct:0},
    {q:"Tosia isn't at home. Her mum says:",opts:["I'm afraid she's out.","I'm scared she's out.","She's out for you."],correct:0},
    {q:"Just a ___!",opts:["moment","hour","second time"],correct:0},
    {type:"type",q:"Nina! It's Max ___ you!",answers:["for"]},
   ]},
   {name:"too / also ➕",qs:[
    {q:"I like music. I like sport…",opts:["I like sport too.","I too like sport.","I like too sport."],correct:0},
    {q:"She sends emails. She…",opts:["also chats online.","chats also online.","chats online also."],correct:0},
    {q:"Where does 'also' go?",opts:["before the main verb","at the end","at the start"],correct:0},
    {q:"We're good at Art. We're ___ good at Music.",opts:["also","too","to"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Hi Mum! I can't talk now. I'm sitting in the library and I'm doing my homework with Filip.",q:"Where is the girl?",opts:["In the library","At home","On the bus"],correct:0},
    {say:"Hello, it's Zosia here. Can I speak to Kuba, please? — I'm afraid he's out. He's at his piano lesson.",q:"Where is Kuba?",opts:["At his piano lesson","At football practice","In his bedroom"],correct:0},
    {say:"Are your brothers playing computer games? — No, they aren't. They're watching a film on TV.",q:"What are the brothers doing?",opts:["Watching a film","Playing games","Sleeping"],correct:0},
    {say:"I'm not very good at taking selfies, but I'm really interested in making videos. I make one every weekend.",q:"What is the speaker interested in?",opts:["Making videos","Taking selfies","Computer games"],correct:0},
   ]},
  ]},
 ]};

/* =====================================================================
   Extra step types for this lesson: scene, call, sortbox + untimed test
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);}
const ok=()=>{try{sfxCorrect();}catch(e){try{sfx('ok');}catch(_){}}};
const bad=()=>{try{sfxWrong();}catch(e){}};
const say=t=>{try{speak(t);}catch(e){}};
function voices(){try{const v=speechSynthesis.getVoices();return v.filter(x=>/^en[-_]GB/i.test(x.lang)).concat(v.filter(x=>/^en/i.test(x.lang)&&!/^en[-_]GB/i.test(x.lang)));}catch(e){return [];}}
// read several phone lines one after another: "me" and "them" get different voices
function talk(lines){try{speechSynthesis.cancel();const vs=voices();lines.forEach(([t,who])=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=0.92;
  if(vs.length)u.voice=vs[who==='me'?0:Math.min(1,vs.length-1)];u.pitch=who==='me'?1.15:0.92;speechSynthesis.speak(u);});}catch(e){}}

// ---- scene: people doing things + questions ----
function scRender(i){const z=zones[i],s=pst(i,()=>({k:0,ok:0,miss:false,right:null,wrong:null,ord:{},lock:0}));
  const pics=`<div class="sc-wrap${z.scenes.length>1?' two':''}">${z.scenes.map(sc=>`<div class="sc-box"><div class="sc-h">${sc.name}</div><div class="sc-grid">${sc.people.map(p=>`<div class="sc-p${p.hl&&s.k>=z.qs.length?' hl':''}"><div class="sc-f">${p.f}<span class="sc-a">${p.a}</span></div><b>${p.n}</b></div>`).join('')}</div></div>`).join('')}</div>`;
  const n=z.qs.length;
  if(s.k>=n){if(!s.rec){s.rec=1;recordZoneStars(s.ok,n);}
    return `${zoneTag(z.scenes.length>1?'SPOT THE DIFFERENCE':'WHAT ARE THEY DOING?')}<h2 class="title">${z.title}</h2>${pics}
    <div class="sc-done">🎉 First try: <b>${s.ok} / ${n}</b></div><div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="SC_again(${i})">🔁 Again</button></div>${navRow(true)}`;}
  const q=z.qs[s.k],ord=s.ord[s.k]||(s.ord[s.k]=shuffle(q.opts.map((_,j)=>j)));
  return `${zoneTag(z.scenes.length>1?'SPOT THE DIFFERENCE':'WHAT ARE THEY DOING?')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>${pics}
  <div class="sc-q"><span class="sc-n">${s.k+1} / ${n}</span><b>${q.q}</b><button class="shd-say" onclick="SC_say(${i})">🔊</button></div>
  <div class="sc-opts">${ord.map(j=>`<button class="sc-opt${s.right===j?' right':''}${s.wrong===j?' wrong':''}" onclick="SC_pick(${i},${j})">${q.opts[j]}</button>`).join('')}</div>
  ${navRow(true)}`;}
window.SC_say=i=>{const s=PX[i];say(zones[i].qs[s.k].q);};
window.SC_pick=(i,j)=>{const z=zones[i],s=PX[i],q=z.qs[s.k];if(s.lock)return;
  if(j===q.correct){s.right=j;s.wrong=null;if(!s.miss){s.ok++;try{addScore(5);}catch(e){}}ok();say(q.opts[j]);s.lock=1;rp();
    setTimeout(()=>{s.k++;s.miss=false;s.right=null;s.lock=0;rp();},1100);}
  else{s.wrong=j;s.miss=true;bad();try{registerWrongAnswer();}catch(e){}rp();}};
window.SC_again=i=>{delete PX[i];rp();};

// ---- call: a phone call where you choose what to say ----
function clAdvance(s,z,lines){while(s.k<z.turns.length&&z.turns[s.k][0]==='them'){lines.push([z.turns[s.k][1],'them']);s.k++;}}
function clRender(i){const z=zones[i],s=pst(i,()=>({phase:'ring',k:0,ok:0,miss:{},wrong:null,ord:{}}));
  const meTurns=z.turns.filter(t=>t[0]==='me').length;
  let h=`${zoneTag('PHONE CALL')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p><div class="cl-phone"><div class="cl-top"><span class="cl-ic">${z.icon}</span><div><b>${z.who}</b><small>${s.phase==='ring'?'📞 ready to call…':s.phase==='done'?'Call ended':'🟢 on the line'}</small></div></div><div class="cl-body" id="clBody">`;
  if(s.phase==='ring'){h+=`<div class="cl-ring"><div class="cl-bell">📞</div><button class="btn btn-gold" onclick="CL_start(${i})">Call now</button></div>`;}
  else{for(let t=0;t<s.k;t++){const tr=z.turns[t];
      if(tr[0]==='them')h+=`<div class="cl-row"><div class="cl-bub"><small>${tr[2]||''}</small>${tr[1]}</div></div>`;
      else h+=`<div class="cl-row me"><div class="cl-bub">${tr[1][0]}</div><span class="cl-me">${z.me}</span></div>`;}
    if(s.phase==='talk'&&s.k<z.turns.length){const tr=z.turns[s.k],ord=s.ord[s.k]||(s.ord[s.k]=shuffle(tr[1].map((_,j)=>j)));
      h+=`<div class="cl-pick"><p>💬 What do you say?</p>${ord.map(j=>`<button class="cl-opt${s.wrong===j?' wrong':''}" onclick="CL_pick(${i},${j})">${tr[1][j]}</button>`).join('')}</div>`;}}
  h+=`</div></div>`;
  if(s.phase==='done'){h+=`<div class="sc-done">✅ Call finished! Right the first time: <b>${s.ok} / ${meTurns}</b></div>
   <div style="text-align:center;margin:10px 0;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button class="btn secondary" onclick="CL_replay(${i})">🔊 Hear the whole call</button><button class="btn secondary" onclick="CL_again(${i})">🔁 Call again</button></div>`;}
  return h+navRow(true);}
function clFinish(i){const z=zones[i],s=PX[i];if(s.k>=z.turns.length&&s.phase!=='done'){s.phase='done';recordZoneStars(s.ok,z.turns.filter(t=>t[0]==='me').length);}}
window.CL_start=i=>{const z=zones[i],s=PX[i];s.phase='talk';const L=[];clAdvance(s,z,L);talk(L);clFinish(i);rp();clScroll();};
window.CL_pick=(i,j)=>{const z=zones[i],s=PX[i],tr=z.turns[s.k];
  if(j===0){if(!s.miss[s.k]){s.ok++;try{addScore(5);}catch(e){}}ok();s.wrong=null;const L=[[tr[1][0],'me']];s.k++;clAdvance(s,z,L);talk(L);clFinish(i);rp();clScroll();}
  else{s.wrong=j;s.miss[s.k]=1;bad();try{registerWrongAnswer();}catch(e){}rp();}};
window.CL_replay=i=>{const z=zones[i];talk(z.turns.map(t=>t[0]==='me'?[t[1][0],'me']:[t[1],'them']));};
window.CL_again=i=>{try{speechSynthesis.cancel();}catch(e){}delete PX[i];rp();};
function clScroll(){setTimeout(()=>{const b=$('clBody');if(b)b.scrollTop=b.scrollHeight;},30);}

// ---- sortbox (from the verbs lesson) ----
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
  ${fin?`<div class="sc-done">✅ Sorted without a mistake: <b>${z.items.filter((_,k)=>!s.miss[k]).length} / ${n}</b></div><div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="SBX_again(${i})">🔁 Play again</button></div>`:''}
  ${navRow(true)}`;}
window.SBX_pick=(i,k)=>{const s=PX[i];s.sel=s.sel===k?null:k;s.msg=s.sel===null?'':'👉 Now tap the right box.';rp();};
window.SBX_drop=(i,bi)=>{const z=zones[i],s=PX[i];if(s.sel===null)return;const k=s.sel;
  if(z.items[k].bin===bi){s.placed[k]=bi;s.sel=null;s.msg='✅ Yes!';ok();try{addScore(2);}catch(e){}}
  else{s.miss[k]=1;s.msg='❌ Not that box — try again!';bad();try{registerWrongAnswer();}catch(e){}}
  rp();};
window.SBX_again=i=>{delete PX[i];rp();};

GRADED.add('scene');GRADED.add('call');GRADED.add('sortbox');
const _rz4=renderZone;
renderZone=function(i){const z=zones[i];
  if(z&&z.type==='scene')return scRender(i);
  if(z&&z.type==='call')return clRender(i);
  if(z&&z.type==='sortbox')return sbxRender(i);
  let h=_rz4.apply(this,arguments);
  if(z&&z.type==='unittest'&&z.untimed){   // no clock in this test
    h=h.replace(` · ${z.minutes} minutes`,' · no time limit')
       .replace(/⏱️ The clock starts[^<]*<b>Start the test<\/b>[^<]*/,'🕊️ There is no clock — take your time. Tap <b>Finish the test</b> when you are ready.')
       .replace(/<span id="shtClock" class="sht-clock">[^<]*<\/span>/,`<span class="sht-clock">${/✔ Finished/.test(h)?'✔ Finished':'🕊️ No time limit'}</span>`)
       .replace('Start the test ⏱️','Start the test ▶');}
  return h;};
const _st=window.SH_utStart;   // untimed: the end time is pushed ~2 years away, so the test never stops on its own
window.SH_utStart=function(i){const z=zones[i];if(z&&z.untimed){const m=z.minutes;z.minutes=1e6;try{_st(i);}finally{z.minutes=m;}}else _st(i);};
const _zt4=zoneTasks;
zoneTasks=function(z){if(z.type==='scene')return z.qs.length;if(z.type==='call')return z.turns.filter(t=>t[0]==='me').length;if(z.type==='sortbox')return z.items.length;return _zt4(z);};

const css=document.createElement('style');css.textContent=`
.sc-wrap{display:grid;gap:10px;margin:10px 0}
.sc-wrap.two{grid-template-columns:1fr 1fr}
.sc-box{background:linear-gradient(180deg,#eef4ff,#fff8e6);border:2px solid #d7dcf5;border-radius:18px;padding:8px}
.sc-h{font-family:'Baloo 2',sans-serif;font-weight:800;color:#050a30;font-size:15px;margin:2px 4px 6px}
.sc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}
.sc-wrap.two .sc-grid{grid-template-columns:repeat(auto-fill,minmax(70px,1fr))}
.sc-p{background:#fff;border:2px solid #e4e1f0;border-radius:14px;padding:6px 4px;text-align:center;font-size:13px;color:#050a30}
.sc-p.hl{border-color:#ecb83a;box-shadow:0 0 0 3px #ffd87388}
.sc-f{position:relative;font-size:34px;line-height:1.1;margin-bottom:2px}
.sc-a{position:absolute;right:-2px;top:-6px;font-size:20px;background:#fff6dc;border:2px solid #ecb83a;border-radius:12px;padding:0 3px;line-height:1.2}
.sc-q{display:flex;align-items:center;gap:10px;background:#050a30;color:#fff;border-radius:16px;padding:12px 14px;margin:12px 0;font-size:17px;text-align:left}
.sc-q b{flex:1}.sc-n{background:#ecb83a;color:#050a30;border-radius:10px;padding:2px 8px;font-weight:800;font-size:13px;flex:none}
.sc-opts{display:grid;gap:8px}
.sc-opt,.cl-opt{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:12px 14px;font:inherit;font-weight:700;font-size:16px;color:#050a30;cursor:pointer;text-align:left;transition:transform .1s}
.sc-opt:hover,.cl-opt:hover{border-color:#ecb83a;transform:translateY(-1px)}
.sc-opt.right{border-color:#2fa84f;background:#dff6e3}
.sc-opt.wrong,.cl-opt.wrong{border-color:#e0475b;background:#ffe3e3;animation:scShake .35s}
@keyframes scShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.sc-done{background:#fff3d6;border:2px solid #ecb83a;border-radius:16px;padding:12px;text-align:center;font-size:17px;margin:12px 0}
.cl-phone{max-width:430px;margin:12px auto;background:#050a30;border-radius:34px;padding:12px;box-shadow:0 10px 30px #050a3044}
.cl-top{display:flex;align-items:center;gap:10px;color:#fff;padding:6px 10px 10px;text-align:left}
.cl-top small{display:block;color:#ecb83a;font-weight:700}
.cl-ic{font-size:30px;background:#fff3d6;border-radius:50%;width:46px;height:46px;display:flex;align-items:center;justify-content:center}
.cl-body{background:#f5f3fb;border-radius:24px;padding:12px;max-height:460px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.cl-row{display:flex;justify-content:flex-start;align-items:flex-end;gap:6px}
.cl-row.me{justify-content:flex-end}
.cl-bub{background:#fff;border:2px solid #e4e1f0;border-radius:18px 18px 18px 6px;padding:8px 12px;max-width:80%;text-align:left;font-size:15px;color:#050a30}
.cl-bub small{display:block;font-weight:800;color:#8a7d55;font-size:12px}
.cl-row.me .cl-bub{background:#050a30;color:#fff;border-color:#050a30;border-radius:18px 18px 6px 18px}
.cl-me{font-size:24px}
.cl-pick{background:#fff;border:2px dashed #ecb83a;border-radius:18px;padding:10px;display:grid;gap:8px}
.cl-pick p{margin:0;font-weight:800;color:#050a30;text-align:left}
.cl-opt{font-size:15px;padding:10px 12px}
.cl-ring{text-align:center;padding:30px 10px}
.cl-bell{font-size:60px;animation:clRing 1s infinite}
@keyframes clRing{0%,100%{transform:rotate(0)}20%{transform:rotate(-15deg)}40%{transform:rotate(15deg)}60%{transform:rotate(-10deg)}80%{transform:rotate(10deg)}}
.sbx-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0;min-height:46px}
.sbx-chip{border:2px solid #050a30;background:#fff;border-radius:999px;padding:8px 14px;font:inherit;font-weight:800;font-size:16px;color:#050a30;cursor:pointer}
.sbx-chip.sel{background:#050a30;color:#fff;transform:scale(1.06)}
.sbx-all{font-weight:800;font-size:18px;color:#2fa84f}
.sbx-msg{text-align:center;font-weight:800;min-height:22px;margin:4px 0;color:#050a30}
.sbx-bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.sbx-bin{border:3px dashed #d7dcf5;border-radius:18px;padding:10px;background:#fbfaff;min-height:120px;cursor:pointer;transition:.15s}
.sbx-bin.ready{border-color:#ecb83a;background:#fffaf0}
.sbx-bn b{display:block;font-family:'Baloo 2',sans-serif;font-size:18px;color:#050a30}.sbx-bn small{color:#6b6880;font-weight:700}
.sbx-in{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.sbx-done{background:#dff6e3;border:2px solid #2fa84f;border-radius:999px;padding:4px 10px;font-weight:800;font-size:14px;color:#14532d}
@media (max-width:560px){.sc-wrap.two{grid-template-columns:1fr}.sc-f{font-size:30px}}
`;document.head.appendChild(css);
})();

const STANDALONE_LESSON=T3_LESSON;
const STANDALONE_UNIT={id:"tech3",level:"A2",track:"kids",topic:"Technology for All",title:"Technology for All",emoji:"📱",badge:"Tech Star",sub:"",n:3};
