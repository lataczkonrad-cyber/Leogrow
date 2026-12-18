/* =====================================================================
   STANDALONE LESSON — Shopping & Past Continuous (Teens, A2, no time limit)
   Coursebook Unit 3 with Leogrow's own texts and exercises: shopping words,
   special offers, Past Continuous (+ / − / ? / -ing spelling), paying
   (card, cash, PIN, contactless), Past Continuous vs Past Simple with
   when / while, warnings (Make sure… / Don't forget…), formal vs informal,
   a short story, the history of money, revision and an untimed final test.
   Characters (Zoe, Kacper, Maja, Oliver, Nadia…) and all texts are new.
   Extra step types (scene, call, sortbox, untimed test) copied from tech_lesson.js.
   ===================================================================== */
const SH_SHOP=V([
 ["browse","oglądać (towary), rozglądać się","👀"],["change","reszta (pieniądze)","🪙"],["changing room","przymierzalnia","🚪"],["customer","klient","🧑‍🦱"],
 ["exchange","wymienić (towar)","🔁"],["queue","kolejka; stać w kolejce","🧍🧍🧍"],["receipt","paragon","🧾"],["refund","zwrot pieniędzy; zwrócić pieniądze","💸"],
 ["till","kasa (w sklepie)","🛒"],["try something on","przymierzyć coś","👕"],["sales assistant","sprzedawca, ekspedient","🧑‍💼"],["price","cena","🏷️"],
]);
const SH_OFFER=V([
 ["2 for 1","dwa w cenie jednego","2️⃣"],["50% off","50% taniej","✂️"],["buy one get one free","kup jeden, drugi gratis","🎁"],
 ["discount","zniżka, rabat","📉"],["half price","za pół ceny","½"],["on sale","na wyprzedaży, w promocji","🔖"],
]);
const SH_PAY=V([
 ["card machine","terminal płatniczy","📟"],["cash","gotówka","💵"],["cashpoint","bankomat","🏧"],["credit card","karta kredytowa","💳"],
 ["debit card","karta debetowa","💳"],["contactless","zbliżeniowy","📶"],["gift card","karta podarunkowa","🎁"],["PIN","PIN (kod)","🔢"],
 ["tap","zbliżyć (kartę), przyłożyć","👆"],["withdraw","wypłacić (pieniądze)","💶"],["coins","monety","🪙"],["banknotes","banknoty","💷"],
]);
const SH_WARN=V([
 ["Be careful not to drop it!","Uważaj, żeby tego nie upuścić!","⚠️"],["Make sure you take your card.","Upewnij się, że zabierzesz kartę.","💳"],
 ["Don't forget your receipt!","Nie zapomnij paragonu!","🧾"],["Don't let anyone see your PIN.","Nie pozwól nikomu zobaczyć twojego PIN-u.","🙈"],
 ["Remember to keep your change.","Pamiętaj, żeby zabrać resztę.","🪙"],["Watch out for the step!","Uważaj na stopień!","🪜"],
 ["You're not allowed to eat here.","Nie wolno tu jeść.","🚫"],["You're not supposed to write your PIN down.","Nie powinno się zapisywać PIN-u.","✍️"],
 ["It's best not to leave it until the last minute.","Najlepiej nie zostawiać tego na ostatnią chwilę.","⏰"],["Never give your card to strangers.","Nigdy nie dawaj karty obcym.","❌"],
]);
const SH_ALL=SH_SHOP.concat(SH_OFFER,SH_PAY);

const SH_G_PC=`<p><b>Past Continuous</b> 🎬 — an action that was <b>in progress</b> (trwała) at a time in the past.</p>
${TBL(["➕ Affirmative","➖ Negative"],[
 ["I / He / She / It <b>was</b> shop<b>ping</b>.","I / He / She / It <b>wasn't</b> shop<b>ping</b>."],
 ["You / We / They <b>were</b> shop<b>ping</b>.","You / We / They <b>weren't</b> shop<b>ping</b>."]])}
<p style="margin-top:12px;">🔑 Recipe: <b>was / were</b> + verb + <b>-ing</b>. <i>At 5 o'clock yesterday I <b>was queuing</b> at the till.</i></p>
<p style="margin-top:8px;">⏰ Typical time phrases: <b>at 6 pm yesterday · all morning · this time last week · at that moment</b></p>
<p style="margin-top:8px;">✏️ <b>wasn't</b> = was not · <b>weren't</b> = were not</p>`;
const SH_G_Q=`<p><b>Past Continuous — questions and short answers</b> ❓</p>
${TBL(["Question","Short answers"],[
 ["<b>Was</b> I / he / she / it listen<b>ing</b>?","Yes, … <b>was</b>. / No, … <b>wasn't</b>."],
 ["<b>Were</b> you / we / they listen<b>ing</b>?","Yes, … <b>were</b>. / No, … <b>weren't</b>."],
 ["What <b>were</b> you do<b>ing</b>?","I <b>was</b> brows<b>ing</b> online."]])}
<p style="margin-top:12px;">🔄 Swap the places: <i>She <b>was</b> reading.</i> → <i><b>Was</b> she reading?</i></p>`;
const SH_G_ING=`<p><b>-ing spelling</b> ✍️</p>
${TBL(["Rule","Examples"],[
 ["Most verbs: + <b>ing</b>","play<b>ing</b>, ask<b>ing</b>, wear<b>ing</b>, think<b>ing</b>"],
 ["Silent <b>-e</b>: drop it","shin<s>e</s> → shin<b>ing</b> · brows<s>e</s> → brows<b>ing</b> · hav<s>e</s> → hav<b>ing</b>"],
 ["Ends in one <b>-l</b>: double it (British English)","trave<b>l</b> → trave<b>lling</b> · cance<b>l</b> → cance<b>lling</b>"],
 ["One syllable, consonant + vowel + consonant: double","sho<b>p</b> → sho<b>pping</b> · sto<b>p</b> → sto<b>pping</b> · ru<b>n</b> → ru<b>nning</b>"]])}
<p style="margin-top:8px;">⚠️ <b>queue → queuing</b> (or queueing) · <b>try on → trying on</b> · <b>lie → lying</b></p>`;
const SH_G_PS=`<p><b>Past Continuous vs Past Simple</b> ⚡</p>
${TBL(["Past Continuous 🎬","Past Simple ⚡"],[
 ["a longer action in progress (background)","a short, finished action / event"],
 ["<i>I <b>was standing</b> in the queue…</i>","<i>…when the shop <b>closed</b>.</i>"],
 ["after <b>while</b>: <i>while we <b>were sitting</b> in class</i>","after <b>when</b>: <i>when the teacher <b>came</b> in</i>"]])}
<p style="margin-top:12px;">🧩 <i>The cat jumped onto the table <b>while</b> I was doing my homework.</i><br>🧩 <i>I was doing my homework <b>when</b> the cat jumped onto the table.</i></p>
<p style="margin-top:8px;">✏️ If <b>when / while</b> starts the sentence, put a <b>comma</b> in the middle: <i><b>While</b> I was doing my homework<b>,</b> the cat jumped onto the table.</i></p>
<p style="margin-top:8px;">🔁 Habits in the past also use Past Continuous with <b>always</b>: <i>He <b>was always talking</b> in class.</i></p>`;
const SH_G_WARN=`<p><b>Warnings</b> ⚠️ — how to tell someone to be careful</p>
${TBL(["Phrase","Example"],[
 ["Be careful (not) to …","Be careful <b>not to</b> drop it!"],["Be sure to … / Make sure you (don't) …","Make sure you <b>take</b> your card at the end."],
 ["Don't forget to … / that …","Don't forget <b>to</b> keep the receipt."],["Don't let anyone …","Don't let anyone <b>see</b> your PIN."],
 ["Remember (not) to …","Remember <b>to</b> take your change."],["It's best (not) to …","It's best <b>not to</b> leave it until the last minute."],
 ["Always … / Never … / Only …","<b>Never</b> write your PIN down."],["Watch out for …","Watch out <b>for</b> bikes!"],
 ["You're not allowed to … / You're not supposed to …","You're not <b>allowed to</b> take photos here."]])}`;
const SH_G_CTX=`<p><b>Who? Where? When?</b> 🔎 — how to find the context of a text</p>
${TBL(["Look at…","Clue"],[
 ["Style 😎 / 🎩","Informal (<i>Hey, buddy! Shut the door!</i>) = to a friend. Formal (<i>Could you please…? How lovely to see you.</i>) = to a teacher, an adult, a stranger."],
 ["Words 🧾","<i>queue, till, customer</i> = a shop · <i>ticket, seat, driver</i> = a bus · <i>timetable, break, staff room</i> = a school"],
 ["Tenses ⏳","<i>was raining</i> = past · <i>is drizzling</i> = present · <i>is going to be</i> = future"],
 ["Time words 📅","<i>yesterday, last month, many years ago</i> = past · <i>now, today, at the moment</i> = present · <i>tomorrow, next week</i> = future"]])}`;
const SH_G_STORY=`<p><b>How to write a short story</b> 📖</p>
${TBL(["Part","What to do"],[
 ["1️⃣ Setting the scene","When and where? Use Past Continuous for the background: <i>It was a cold evening. Snow was falling…</i>"],
 ["2️⃣ Characters","Who is in the story? Describe them: <i>She was wearing a red coat.</i>"],
 ["3️⃣ Turn of events","Something surprising happens: <b>Suddenly… · Just then… · At that moment… · All at once…</b>"],
 ["4️⃣ Ending","How does it finish? Funny, happy or surprising."]])}
<p style="margin-top:8px;">✏️ Mix <b>Past Simple + Past Continuous</b> with <b>when / while</b>, and use time words: <i>later, after that, finally</i>.</p>`;

const SH_LESSON={id:"shopping-unit3",title:"Shopping & Past Continuous",emoji:"🛍️",num:"3",
 intro:"Shops, special offers and paying! Learn shopping words, talk about sales and discounts, say what was happening in the past with the Past Continuous, pay by card or cash, use when and while, give warnings, read stories and learn the history of money. Take as long as you like — there's no time limit.",
 bonus:SH_ALL,
 zones:[
  /* ===== PART 1 — IN THE SHOP ===== */
  {type:"cards",label:"Shopping words",title:"In the shop 🛍️",cards:SH_SHOP},
  {type:"find",label:"Find it",cards:SH_SHOP,rounds:10,title:"Find the shopping word 🔎"},
  {type:"match",label:"Match",pairs:SH_SHOP.slice(0,8)},
  {type:"quiz",label:"What is it?",tag:"DEFINITIONS",qs:[
   {q:"👕 To put on clothes before you buy them, to see if they fit you.",opts:["try them on","browse","exchange"],correct:0},
   {q:"👀 To look at a lot of things in a shop, not just one thing.",opts:["browse","queue","refund"],correct:0},
   {q:"🔁 To bring back something you bought and get a different thing instead.",opts:["exchange","refund","browse"],correct:0},
   {q:"💸 To give a customer their money back when they don't want the thing they bought.",opts:["refund","change","receipt"],correct:0},
   {q:"🧾 The small piece of paper that shows what you bought and how much you paid.",opts:["a receipt","a till","a price"],correct:0},
   {q:"🚪 The small room where you put clothes on before you buy them.",opts:["the changing room","the till","the queue"],correct:0},
   {q:"🪙 The money you get back when you pay too much.",opts:["change","refund","discount"],correct:0},
   {q:"🧍🧍🧍 A line of people waiting for something.",opts:["a queue","a till","a customer"],correct:0},
  ]},
  {type:"quiz",label:"Noun or verb?",tag:"NOUN OR VERB?",qs:[
   {q:"Please <b>queue</b> here.",opts:["verb","noun"],correct:0},
   {q:"The <b>queue</b> at the bakery is really long.",opts:["noun","verb"],correct:0},
   {q:"These headphones don't work. Can I have a <b>refund</b>?",opts:["noun","verb"],correct:0},
   {q:"We can <b>refund</b> your money if you've got the receipt.",opts:["verb","noun"],correct:0},
   {q:"I'd like to <b>exchange</b> this jumper for a bigger one.",opts:["verb","noun"],correct:0},
   {q:"Here's your <b>change</b> — three pounds fifty.",opts:["noun","verb"],correct:0},
  ]},
  {type:"fill",label:"Shop sentences",tag:"SHOPPING WORDS",items:[
   {before:"I love this hoodie, but it looks a bit small. Can I",blank:"try it on",after:"?",bank:["try it on","browse it","queue it"],emoji:"👕"},
   {before:"Hey, I was here first! Please go to the back of the",blank:"queue",after:".",bank:["queue","till","receipt"],emoji:"🧍🧍"},
   {before:"I want to return these trainers, but I've lost the",blank:"receipt",after:".",bank:["receipt","change","customer"],emoji:"🧾"},
   {before:"My mum loves to",blank:"browse",after:"in old bookshops for hours.",bank:["browse","exchange","refund"],emoji:"📚"},
   {before:"That's £7. You gave me £10, so here's your",blank:"change",after:".",bank:["change","refund","price"],emoji:"🪙"},
   {before:"Next",blank:"customer",after:", please!",bank:["customer","assistant","queue"],emoji:"🙋"},
   {before:"Sorry, this",blank:"till",after:"is closed. Please go to till number 4.",bank:["till","queue","room"],emoji:"🛒"},
   {before:"You can only take five things into the",blank:"changing room",after:"at one time.",bank:["changing room","till","queue"],emoji:"🚪"},
  ]},
  {type:"spell",label:"Spell it",words:WL([["receipt","🧾"],["queue","🧍"],["customer","🙋"],["refund","💸"],["browse","👀"],["exchange","🔁"],["till","🛒"],["change","🪙"]])},

  /* ===== PART 2 — SPECIAL OFFERS ===== */
  {type:"cards",label:"Special offers",title:"Special offers 🔖",cards:SH_OFFER},
  {type:"dialogue",label:"Dialogue: Sunglasses",title:"Lucky day! 🕶️",sub:"Oliver wants to buy sunglasses. Read and listen. Find all the special-offer words!",
   cast:{"Oliver":"🧑","Assistant":"🧑‍💼"},lines:[
   ["Oliver","Excuse me, how much are these sunglasses?"],
   ["Assistant","It's your lucky day! They're on sale. They're only twenty-four pounds."],
   ["Oliver","Hmm, I've only got twenty pounds."],
   ["Assistant","Well, they're half price — usually they're forty-eight pounds."],
   ["Oliver","Fifty percent off! But I still haven't got enough money. The case is a bit scratched. Can you give me a discount?"],
   ["Assistant","Sorry, no. But these blue ones are buy one get one free."],
   ["Oliver","So that's two for one! How much are they?"],
   ["Assistant","Thirty pounds for both."],
   ["Oliver","But I've only got twenty pounds!"],
  ]},
  {type:"quiz",label:"Choose the word",tag:"SPECIAL OFFERS",qs:[
   {q:"Three T-shirts ___ the price of two.",opts:["for","on","off"],correct:0},
   {q:"This week there is 50% ___ all baseball caps.",opts:["off","from","on"],correct:0},
   {q:"Buy two pizzas and get the second one half ___.",opts:["price","discount","sale"],correct:0},
   {q:"Winter boots are ___ sale all week.",opts:["on","in","at"],correct:0},
   {q:"Comics: buy one get one ___!",opts:["free","off","sale"],correct:0},
   {q:"Students get a 10% ___ with a school ID.",opts:["discount","offer","receipt"],correct:0},
   {q:"A game costs £40. It's 50% off. Now it costs…",opts:["£20","£10","£30"],correct:0},
   {q:"Juice is 2 for 1. You take 4 cartons. You pay for…",opts:["2","4","3"],correct:0},
  ]},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"50% ___",opts:["off","on","for"],correct:0},{q:"___ sale",opts:["on","off","at"],correct:0},
   {q:"half ___",opts:["price","sale","off"],correct:0},{q:"buy one get one ___",opts:["free","off","price"],correct:0},
   {q:"2 ___ 1",opts:["for","on","by"],correct:0},{q:"try it ___",opts:["on","off","in"],correct:0},
   {q:"go to the back of the ___",opts:["queue","till","receipt"],correct:0},{q:"pay at the ___",opts:["till","queue","refund"],correct:0},
   {q:"keep your ___",opts:["receipt","customer","queue"],correct:0},{q:"ask for a ___",opts:["refund","browse","till"],correct:0},
  ]},

  /* ===== PART 3 — PAST CONTINUOUS ===== */
  {type:"reading",label:"Read: Zoe's Saturday",title:"Not the best Saturday… 🛍️🏀",paras:[
   "It was a sunny Saturday in the middle of the winter holidays. The snow was melting and the birds were singing. Was I playing outside with my friends? No! I was shopping with my dad, and I <b>wasn't enjoying</b> myself at all.",
   "In the sports shop, a sales assistant <b>was wearing</b> a cool pair of trainers. She said to Dad, 'These are 50% off today. Does your daughter play basketball?' Dad <b>was</b> already <b>thinking</b> of buying me new ones, so he bought them.",
   "On the way home we <b>were driving</b> past the park when Dad suddenly stopped the car. 'Look, Zoe! I can see Maja and Kacper!' My friends <b>were playing</b> basketball. 'Go and join them,' said Dad. 'You can wear your new trainers!'",
   "So I did — and we won the game! 🏀",
  ]},
  {type:"tf",label:"True or false?",title:"True or false?",sub:"Read about Zoe's Saturday again.",tag:"READING CHECK",items:[
   {text:"Zoe was playing outside with her friends in the morning.",answer:1},{text:"Zoe wasn't enjoying the shopping trip.",answer:0},
   {text:"The trainers were half price.",answer:0},{text:"Zoe's mum bought the trainers.",answer:1},
   {text:"Maja and Kacper were playing basketball in the park.",answer:0},{text:"Dad was walking home when he saw Zoe's friends.",answer:1},
  ]},
  {type:"grammar",label:"Past Continuous",title:"Past Continuous: ➕ and ➖",html:SH_G_PC},
  {type:"grammar",label:"-ing spelling",title:"Spelling: how to add -ing",html:SH_G_ING},
  {type:"sortbox",label:"-ing sort",title:"Sort the verbs: how do they add -ing? 🧩",sub:"Tap a verb, then tap its box.",bins:[
   {name:"+ ing",hint:"play → playing"},{name:"e → ing",hint:"shine → shining"},{name:"double + ing",hint:"shop → shopping"}],
   items:[{w:"play",bin:0},{w:"wear",bin:0},{w:"think",bin:0},{w:"pass",bin:0},{w:"sing",bin:0},{w:"enjoy",bin:0},
    {w:"shine",bin:1},{w:"have",bin:1},{w:"browse",bin:1},{w:"exchange",bin:1},{w:"drive",bin:1},{w:"smile",bin:1},
    {w:"shop",bin:2},{w:"stop",bin:2},{w:"travel",bin:2},{w:"run",bin:2},{w:"chat",bin:2},{w:"swim",bin:2}]},
  {type:"typed",label:"Write -ing",blocks:[{id:"sh-ing",label:"✍️ Write the -ing form",items:[
   {prompt:"shop →",answers:["shopping"]},{prompt:"browse →",answers:["browsing"]},{prompt:"travel →",answers:["travelling","traveling"]},
   {prompt:"queue →",answers:["queuing","queueing"]},{prompt:"try →",answers:["trying"]},{prompt:"have →",answers:["having"]},
   {prompt:"wear →",answers:["wearing"]},{prompt:"stop →",answers:["stopping"]},{prompt:"pay →",answers:["paying"]},
  ]}]},
  {type:"fill",label:"Saturday morning",tag:"WHAT WAS HAPPENING AT 10 AM?",items:[
   {before:"At 10 am on Saturday, Nadia",blank:"was browsing",after:"in a bookshop.",bank:["was browsing","were browsing","browsing"],emoji:"📚"},
   {before:"Kacper and Leon",blank:"were shopping",after:"for new computer games.",bank:["were shopping","was shopping","were shoping"],emoji:"🎮"},
   {before:"Maja",blank:"was trying on",after:"a new jacket.",bank:["was trying on","were trying on","was try on"],emoji:"🧥"},
   {before:"Oliver",blank:"was asking",after:"for a refund.",bank:["was asking","were asking","asked"],emoji:"💸"},
   {before:"My parents",blank:"were queuing",after:"at the cinema.",bank:["were queuing","was queuing","were queue"],emoji:"🎬"},
   {before:"I",blank:"wasn't sleeping",after:"— I was exchanging a hat!",bank:["wasn't sleeping","weren't sleeping","didn't sleeping"],emoji:"🎩"},
   {before:"We",blank:"weren't watching",after:"TV. We were at the shops.",bank:["weren't watching","wasn't watching","weren't watch"],emoji:"📺"},
  ]},
  {type:"grammar",label:"Questions",title:"Past Continuous: questions ❓",html:SH_G_Q},
  {type:"build",label:"Build questions",items:[
   {s:"Was your dad building a shed on Saturday?",pl:"Czy twój tata budował szopę w sobotę?"},
   {s:"Were your friends talking to you?",pl:"Czy twoi przyjaciele rozmawiali z tobą?"},
   {s:"Were you listening to the teacher?",pl:"Czy słuchałeś nauczyciela?"},
   {s:"What were you doing at eight o'clock?",pl:"Co robiłeś o ósmej?"},
   {s:"Was your mum browsing online last night?",pl:"Czy twoja mama przeglądała internet wczoraj wieczorem?"},
   {s:"No, I wasn't. I was reading my book.",pl:"Nie. Czytałem książkę."},
  ]},
  {type:"quiz",label:"Short answers",tag:"SHORT ANSWERS",qs:[
   {q:"Were you listening to a podcast? — No, I ___.",opts:["wasn't","weren't","didn't"],correct:0},
   {q:"Was Maja trying on shoes? — Yes, she ___.",opts:["was","did","were"],correct:0},
   {q:"Were your grandparents visiting you? — Yes, they ___.",opts:["were","was","did"],correct:0},
   {q:"Was it raining? — No, it ___.",opts:["wasn't","weren't","isn't"],correct:0},
   {q:"___ you sleeping at midnight?",opts:["Were","Was","Did"],correct:0},
   {q:"What ___ Leon doing in the shop?",opts:["was","were","did"],correct:0},
  ]},
  {type:"errors",label:"Find the error",items:[
   {s:"I were shopping with my mum.",wrong:1,ok:"I was shopping with my mum."},
   {s:"They was queuing at the till.",wrong:1,ok:"They were queuing at the till."},
   {s:"She was shoping for shoes.",wrong:2,ok:"She was shopping for shoes."},
   {s:"We wasn't watching TV.",wrong:1,ok:"We weren't watching TV."},
   {s:"Was you browsing online?",wrong:1,ok:"Were you browsing online?"},
   {s:"He was try on a jacket.",wrong:3,ok:"He was trying on a jacket."},
  ]},

  /* ===== PART 4 — PAYING ===== */
  {type:"cards",label:"Paying",title:"How do you pay? 💳💵",cards:SH_PAY},
  {type:"match",label:"Match: paying",pairs:SH_PAY.slice(0,8)},
  {type:"fill",label:"Pay problems",tag:"PAYING",items:[
   {before:"Oh no! This till doesn't take",blank:"cash",after:". I've only got banknotes.",bank:["cash","PIN","tap"],emoji:"💵"},
   {before:"Why don't you use your debit",blank:"card",after:"?",bank:["card","machine","cashpoint"],emoji:"💳"},
   {before:"I've got a better idea — I've got a",blank:"gift",after:"card from my aunt!",bank:["gift","debit","cash"],emoji:"🎁"},
   {before:"Why do you want to find a",blank:"cashpoint",after:"? — I need some cash.",bank:["cashpoint","card machine","till"],emoji:"🏧"},
   {before:"The card",blank:"machine",after:"at the till is broken.",bank:["machine","cash","PIN"],emoji:"📟"},
   {before:"So I want to",blank:"withdraw",after:"some money.",bank:["withdraw","tap","refund"],emoji:"💶"},
   {before:"Oh no, I can't remember my",blank:"PIN",after:"!",bank:["PIN","tap","change"],emoji:"🔢"},
   {before:"You don't need it — it's",blank:"contactless",after:". Just tap your card.",bank:["contactless","cashpoint","debit"],emoji:"📶"},
  ]},
  {type:"call",label:"At the till",title:"At the till 🛒",sub:"You want to buy a backpack. Choose what to say — then listen to the sales assistant.",
   who:"Sports shop",icon:"🏬",me:"🧑",turns:[
   ["them","Hi there! Can I help you?","🧑‍💼 Assistant"],
   ["me",["Yes, please. Can you help me find a backpack?","Yes. Give me backpack.","Yes, I am help."]],
   ["them","Sure. These ones are on sale — 30% off.","🧑‍💼 Assistant"],
   ["me",["Great! Can I pay by card?","Great! Can I pay with PIN?","Great! Can I tap the cash?"]],
   ["them","Of course. Please tap or enter your card.","🧑‍💼 Assistant"],
   ["me",["Oh no, my card isn't working. Can I pay in cash?","Oh no, I'm withdrawing my card.","Oh no, my card is contactless."]],
   ["them","I'm sorry, we only accept cards at this till. There's a cashpoint outside.","🧑‍💼 Assistant"],
   ["me",["OK, I'll withdraw some cash and come back.","OK, I'll refund some cash.","OK, I'll exchange the cashpoint."]],
   ["them","No problem. Don't forget your receipt when you pay!","🧑‍💼 Assistant"],
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"Please enter your PIN.",options:["Please enter your PIN.","Please enter your pen.","Please end your PIN."],correct:0},
   {word:"Can I have a refund?",options:["Can I have a refund?","Can I have a fund?","Can I have a ref?"],correct:0},
   {word:"Keep your receipt.",options:["Keep your receipt.","Keep your recipe.","Keep your receive."],correct:0},
   {word:"They were queuing.",options:["They were queuing.","They were cueing.","They were coming."],correct:0},
   {word:"It's contactless.",options:["It's contactless.","It's contactable.","It's contact less."],correct:0},
   {word:"I was browsing.",options:["I was browsing.","I was brushing.","I was browning."],correct:0},
  ]},

  /* ===== PART 5 — PAST CONTINUOUS + PAST SIMPLE ===== */
  {type:"reading",label:"Read: The Choir",title:"The day our class found its voice 🎤🎶",paras:[
   "I always hated music lessons. Nobody was interested in old songs. The boys at the back <b>were always chatting</b> and laughing, and I <b>was always looking</b> out of the window. I <b>was</b> just <b>waiting</b> for the bell.",
   "Then one day, while we <b>were sitting</b> in the music room, a new teacher <b>walked</b> in. She was young and friendly. 'OK, everyone,' she said. 'I'm going to play a song on the guitar. Sing with me!' She put the words on the board — it was a song that everybody knew from TikTok.",
   "While she <b>was playing</b>, we all looked at each other. At first nobody sang. Then the teacher started to sing quietly. One by one, students joined in. When the song <b>finished</b>, we <b>were</b> all <b>singing</b> really loudly. It felt amazing!",
   "'Well done, class! You've got great voices. If anybody wants to join my new choir, come and see me at break.' Guess what? Twenty of us joined!",
  ]},
  {type:"quiz",label:"Ongoing, habit or completed?",tag:"O · H · C",qs:[
   {q:"The boys at the back were always chatting.",opts:["habit (H)","ongoing (O)","completed (C)"],correct:0},
   {q:"A new teacher walked in.",opts:["completed (C)","ongoing (O)","habit (H)"],correct:0},
   {q:"The teacher was playing the guitar.",opts:["ongoing (O)","completed (C)","habit (H)"],correct:0},
   {q:"The song finished.",opts:["completed (C)","ongoing (O)","habit (H)"],correct:0},
   {q:"I was always looking out of the window.",opts:["habit (H)","completed (C)","ongoing (O)"],correct:0},
   {q:"How many students joined the choir?",opts:["20","12","all of them"],correct:0},
  ]},
  {type:"grammar",label:"when / while",title:"Past Continuous + Past Simple, when and while",html:SH_G_PS},
  {type:"fill",label:"Party chat",tag:"PAST SIMPLE OR PAST CONTINUOUS?",items:[
   {before:"Why weren't you at my party? — I",blank:"was waiting",after:"for my bus for an hour!",bank:["was waiting","waited","were waiting"],emoji:"🚌"},
   {before:"Who",blank:"were you dancing",after:"with when I arrived?",bank:["were you dancing","did you dance","you were dancing"],emoji:"💃"},
   {before:"What happened while I",blank:"was getting",after:"the pizza?",bank:["was getting","got","were getting"],emoji:"🍕"},
   {before:"While the band was having a break, Kacper",blank:"started",after:"singing.",bank:["started","was starting","starts"],emoji:"🎤"},
   {before:"What were you doing when Maja",blank:"brought",after:"in the cake?",bank:["brought","was bringing","bring"],emoji:"🎂"},
   {before:"I",blank:"was looking",after:"for Zoe and Nadia — they were chatting outside.",bank:["was looking","looked","were looking"],emoji:"👀"},
  ]},
  {type:"quiz",label:"when or while?",tag:"WHEN OR WHILE?",qs:[
   {q:"We saw a fox ___ we were driving home.",opts:["while","when"],correct:0},
   {q:"It started raining ___ we were having a picnic.",opts:["while","when"],correct:0},
   {q:"He was cycling to school ___ he saw a deer.",opts:["when","while"],correct:0},
   {q:"The dog was sleeping ___ it suddenly started barking.",opts:["when","while"],correct:0},
   {q:"___ I was waiting for my friend, I checked my messages.",opts:["While","When"],correct:0},
   {q:"It was getting dark ___ we finally got home.",opts:["when","while"],correct:0},
  ]},
  {type:"build",label:"Join with while",items:[
   {s:"My grandma was living in Paris while she learned to paint.",pl:"Babcia mieszkała w Paryżu, kiedy nauczyła się malować."},
   {s:"A bird flew into the classroom while I was looking out of the window.",pl:"Ptak wleciał do klasy, kiedy wyglądałem przez okno."},
   {s:"While we were sitting in the café, it started to snow.",pl:"Kiedy siedzieliśmy w kawiarni, zaczął padać śnieg."},
   {s:"I was doing my homework when the lights went out.",pl:"Odrabiałem lekcje, kiedy zgasło światło."},
   {s:"While Dad was paying, I lost my phone.",pl:"Kiedy tata płacił, zgubiłem telefon."},
  ]},
  {type:"typed",label:"Rewrite it",blocks:[{id:"sh-rw",label:"✍️ Same meaning — use the word in CAPITALS",items:[
   {prompt:"The fire alarm rang while we were writing the test. (WHEN) → We were writing the test …",answers:["when the fire alarm rang","when the fire alarm rang."]},
   {prompt:"I was waiting for the tram when it started to snow. (WHILE) → It started to snow …",answers:["while I was waiting for the tram","while I was waiting for the tram."]},
   {prompt:"Maja phoned while I was having a shower. (WHEN) → I was having a shower …",answers:["when Maja phoned","when Maja phoned."]},
  ]}]},
  {type:"errors",label:"Find the error",items:[
   {s:"I was cooking when the phone was ringing.",wrong:6,ok:"I was cooking when the phone rang."},
   {s:"While I watched TV, the cat jumped on me.",wrong:2,ok:"While I was watching TV, the cat jumped on me."},
   {s:"When we were walking we saw a fox.",wrong:3,ok:"When we were walking, we saw a fox."},
   {s:"She was buying shoes while she lost her bag.",wrong:5,ok:"She was buying shoes when she lost her bag."},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"What were you doing when you woke up this morning?",emoji:"⏰",pl:"Co robiłeś, kiedy się obudziłeś?"},
   {en:"It was raining when I woke up this morning.",emoji:"🌧️",pl:"Padało, kiedy się dziś obudziłem."},
   {en:"While I was brushing my teeth, I sang a song.",emoji:"🪥",pl:"Myjąc zęby, śpiewałem piosenkę."},
   {en:"We were chatting when the teacher walked in.",emoji:"👩‍🏫",pl:"Rozmawialiśmy, kiedy weszła nauczycielka."},
   {en:"Can I pay by card?",emoji:"💳",pl:"Czy mogę zapłacić kartą?"},
  ]},

  /* ===== PART 6 — WARNINGS ===== */
  {type:"dialogue",label:"Story: Be careful!",title:"Be careful! 🎁",sub:"Leon, Nadia and Kuba are buying a birthday present for Leon's dad. Read and listen.",
   cast:{"Leon":"🧑","Nadia":"👩","Kuba":"👦"},lines:[
   ["Leon","Nadia, I was thinking about a present for Dad. His birthday is on Friday."],
   ["Nadia","It's best not to leave it until the last minute! How much were you planning to spend?"],
   ["Leon","I've got fifteen pounds at home. If we buy something together, I can pay you back later."],
   ["Nadia","OK, but make sure you don't forget!"],
   ["Kuba","Hey, look at this cool mug! It says 'Best Dad Ever'."],
   ["Nadia","Perfect. Be careful not to drop it, Kuba! Hmm, I haven't got enough cash, but they've got a card machine."],
   ["Leon","Look at that queue! Don't forget that the bus leaves in fifteen minutes."],
   ["Kuba","The card machine isn't working. Why don't you withdraw some cash from the cashpoint outside?"],
   ["Leon","Make sure you get the PIN right, or the machine keeps your card."],
   ["Nadia","Only if I get it wrong three times! And I know it — I'm not supposed to write it down."],
   ["Kuba","And don't let anyone see it!"],
   ["Leon","Remember to take your card at the end!"],
   ["Nadia","And never go shopping with your best friend AND his brother!"],
  ]},
  {type:"tf",label:"True or false?",title:"True or false?",sub:"Read the story again.",tag:"READING CHECK",items:[
   {text:"The present is for Leon's dad.",answer:0},{text:"Leon has got fifteen pounds with him.",answer:1},
   {text:"There is a problem with the card machine.",answer:0},{text:"You have two chances to enter the right PIN.",answer:1},
   {text:"Nadia wrote her PIN down.",answer:1},{text:"They want to buy a mug.",answer:0},
  ]},
  {type:"grammar",label:"Warnings",title:"Giving warnings ⚠️",html:SH_G_WARN},
  {type:"cards",label:"Warning phrases",title:"Warnings ⚠️",cards:SH_WARN},
  {type:"quiz",label:"Reply to it",tag:"WHAT DO YOU SAY?",qs:[
   {q:"Mum, can I go to the park with Ola?",opts:["OK, but be sure to be home before it gets dark.","Don't forget to follow the recipe.","You're not supposed to try more than three times."],correct:0},
   {q:"Can I borrow your new headphones?",opts:["Yes, but make sure you don't break them.","Don't let anyone use my card.","Watch out for bikes."],correct:0},
   {q:"I'm making a cake for Grandma's birthday!",opts:["Don't forget to follow the recipe.","Never cross the road here.","Make sure you take your change."],correct:0},
   {q:"I'm going to the cashpoint.",opts:["Don't let anyone see your PIN.","Be careful not to drop the cake.","Be home before it gets dark."],correct:0},
   {q:"🚫🚲 (a sign)",opts:["You're not allowed to ride a bike here.","Watch out for bikes.","Only bikes can use this road."],correct:0},
   {q:"⚠️🚸 (a sign)",opts:["Watch out for children crossing the road.","Children aren't allowed to cross here.","Never cross the road here."],correct:0},
  ]},
  {type:"fill",label:"Camping trip",tag:"WARNINGS",items:[
   {before:"Dad, can I go camping with Ola's family? — Yes, OK. Be",blank:"sure",after:"to give us their phone number.",bank:["sure","careful","allowed"],emoji:"⛺"},
   {before:"And",blank:"never",after:"go off alone.",bank:["never","always","only"],emoji:"🌲"},
   {before:"Remember, you're not",blank:"allowed",after:"to make a fire in the forest.",bank:["allowed","sure","forget"],emoji:"🔥"},
   {before:"Don't",blank:"forget",after:"to take warm clothes.",bank:["forget","let","watch"],emoji:"🧥"},
   {before:"And watch",blank:"out",after:"for bears!",bank:["out","on","off"],emoji:"🐻"},
  ]},

  /* ===== PART 7 — WHO? WHERE? WHEN? ===== */
  {type:"grammar",label:"Context",title:"Finding the context 🔎",html:SH_G_CTX},
  {type:"quiz",label:"Formal or informal?",tag:"FORMAL OR INFORMAL?",qs:[
   {q:"Shut the door!",opts:["informal","formal"],correct:0},
   {q:"Could you please close the door?",opts:["formal","informal"],correct:0},
   {q:"Could I have a look at that, please?",opts:["formal","informal"],correct:0},
   {q:"Hey, Tom!",opts:["informal","formal"],correct:0},
   {q:"How lovely to see you.",opts:["formal","informal"],correct:0},
   {q:"Let me see!",opts:["informal","formal"],correct:0},
  ]},
  {type:"sortbox",label:"Where are we?",title:"Where are we? Sort the words 🧩",sub:"Tap a word, then tap the place.",bins:[
   {name:"🛍️ a shop",hint:"queue, till…"},{name:"🚌 a bus journey",hint:"ticket, seat…"},{name:"🏫 a school",hint:"timetable…"}],
   items:[{w:"queue",bin:0},{w:"till",bin:0},{w:"customer",bin:0},{w:"discount",bin:0},{w:"receipt",bin:0},
    {w:"ticket",bin:1},{w:"seat",bin:1},{w:"driver",bin:1},{w:"bus stop",bin:1},{w:"change",bin:1},
    {w:"timetable",bin:2},{w:"break",bin:2},{w:"staff room",bin:2},{w:"late",bin:2},{w:"homework",bin:2}]},
  {type:"sortbox",label:"Past, present, future",title:"Past, present or future? ⏳",sub:"Tap a time word or sentence, then tap its box.",bins:[
   {name:"⏪ past",hint:"yesterday"},{name:"▶️ present",hint:"now"},{name:"⏩ future",hint:"tomorrow"}],
   items:[{w:"last month",bin:0},{w:"yesterday",bin:0},{w:"It was raining heavily.",bin:0},{w:"many years ago",bin:0},
    {w:"at the moment",bin:1},{w:"now",bin:1},{w:"today",bin:1},{w:"It's only drizzling.",bin:1},
    {w:"tomorrow",bin:2},{w:"next week",bin:2},{w:"There's going to be a shower.",bin:2},{w:"in ten minutes",bin:2}]},
  {type:"reading",label:"Read: 3 texts",title:"Three texts — who, where, when? 📱📖📺",paras:[
   "<b>A</b> 📱 Hey, mate! Guess what — I'm sitting in a café, waiting for my mum to finish shopping, and I'm looking out of the window at something really strange. A man has just jumped off a tram and he's running down the street with a woman's umbrella… Is he stealing it? Oh, wait. No! He's trying to catch up with a lady who got off the tram. He's giving it back to her. She left it on the tram!",
   "<b>B</b> 📖 Many years ago, when I was nineteen, I left my parents' farm near Kraków and travelled around Europe. I found jobs in different towns to pay for food and a place to sleep. I travelled on buses, trains and boats — and often I walked! I wrote down the stories of the people I met, and now I want to share them with you.",
   "<b>C</b> 📺 The school hall is full of people today, including reporters from the local TV station. In five minutes, the famous singer Ola Nowak — who was a student at this school — is going to announce the winner of the School Talent Show. Here she comes now… everyone is very excited! The winner is going to sing live on TV next week.",
  ]},
  {type:"quiz",label:"Who? Where? When?",tag:"CONTEXT",qs:[
   {q:"Text A: Does the writer know the person they are texting?",opts:["Yes — it's informal (Hey, mate!).","No — it's very formal.","We can't know."],correct:0},
   {q:"Text A: Where is the writer?",opts:["sitting in a café","waiting for a tram","in the street"],correct:0},
   {q:"Text B: Is the writer now old or young?",opts:["old — it happened many years ago","young — he is nineteen","a child"],correct:0},
   {q:"Text B: Is the text about the past, present or future?",opts:["the past","the present","the future"],correct:0},
   {q:"Text C is…",opts:["a live report for TV","a text message between friends","a diary entry"],correct:0},
   {q:"Text C: The last sentence is about…",opts:["the future","the past","the present"],correct:0},
  ]},

  /* ===== PART 8 — A SHORT STORY ===== */
  {type:"reading",label:"Read: A story",title:"A wet welcome 💦",paras:[
   "<i>(setting the scene)</i> It was a hot afternoon. My big sister Kasia was washing her bike in front of our house. She was listening to loud music on her headphones, so she didn't hear a young man who was walking up to the door. He was wearing a smart white shirt and holding a box of chocolates.",
   "<i>(turn of events)</i> <b>Suddenly</b> Kasia turned round and threw a bucket of water at the bike. It went all over the young man!",
   "'Oh no!' she shouted. 'I'm so sorry!' Then she saw who it was — Tomek, her new boyfriend, who was coming to meet Mum and Dad for the first time!",
   "<i>(ending)</i> They stared at each other without speaking. While they were standing there, the door opened and Mum said, 'Welcome, Tomek, so nice to…' Then she saw his shirt. Kasia started to laugh, and so did Mum — and luckily, so did Tomek!",
  ]},
  {type:"quiz",label:"Story check",tag:"THE STORY",qs:[
   {q:"Who got wet?",opts:["Tomek","Kasia","Mum"],correct:0},
   {q:"Why didn't Kasia hear Tomek?",opts:["She was listening to loud music.","She was sleeping.","She was talking on the phone."],correct:0},
   {q:"Which word introduces the turn of events?",opts:["Suddenly","Then","Luckily"],correct:0},
   {q:"'While they were standing there, the door opened.' What tense is after 'while'?",opts:["Past Continuous","Past Simple","Present Continuous"],correct:0},
   {q:"'Then she saw who it was.' What tense is this?",opts:["Past Simple","Past Continuous","Present Simple"],correct:0},
  ]},
  {type:"grammar",label:"Story tips",title:"Writing a short story ✍️",html:SH_G_STORY},
  {type:"writing",label:"My story",title:"✍️ Write a short story",sub:"Write a story (min. 80 words). Choose: where (museum, park, school, supermarket, train), when (earlier today, last summer, many years ago), who (best friend, a mysterious stranger, a police officer, a TV star) and what (an accident, some news, something lost, a surprise delivery). Use when / while, Past Simple + Past Continuous and Suddenly… / Just then…",
   starters:["It was a … day/evening.","I was … with my … when … .","While we were … , … .","Suddenly, … .","Just then, … .","At that moment, … .","In the end, … ."],min:80},

  /* ===== PART 9 — THE HISTORY OF MONEY ===== */
  {type:"reading",label:"Read: Money",title:"From shells to smartphones 🐚🪙💳",paras:[
   "Today we buy more and more things online, and even in shops we often pay with cards or phones. But it wasn't always like this…",
   "<b>A — In the beginning</b> 🐚 For thousands of years, if you had a fish but wanted bread, you exchanged it with someone who had bread. This is called <b>bartering</b>, and people still do it in some places today. Later, people used small things like <b>shells</b> or stones to buy what they wanted. Then came small metal disks — <b>coins</b>. They were more practical, and soon people all over the world used them. The first <b>paper money</b> came from <b>China</b>.",
   "<b>B — The past until now</b> 💶 Each country had its own <b>currency</b> — the British pound, the Polish złoty, the French franc, the German mark and the American dollar. After World War II the European Union was created, and in <b>2002</b> many countries started using the <b>euro</b>. Poland is in the EU, but it still uses the złoty. In <b>2009</b>, <b>Bitcoin</b> became the world's first digital currency.",
   "<b>C — From plastic to the future</b> 💳 In the <b>USA</b> in the early 20th century, people started using small cards to pay for things like <b>plane tickets</b> and <b>meals in restaurants</b>. This was the beginning of the credit card. Today, many cards have a <b>microchip</b>, so you can just tap them on a machine — quick and easy!",
  ]},
  {type:"quiz",label:"Money quiz",tag:"HISTORY OF MONEY",qs:[
   {q:"What is the name of exchanging goods without money?",opts:["bartering","banking","borrowing"],correct:0},
   {q:"Before coins, what small things did people use as money?",opts:["shells or stones","leaves","paper"],correct:0},
   {q:"Where did the first paper money come from?",opts:["China","Italy","the USA"],correct:0},
   {q:"Which country uses the pound?",opts:["the UK","Poland","France"],correct:0},
   {q:"When did many countries start using the euro?",opts:["2002","1945","2009"],correct:0},
   {q:"Where did people first use cards to pay?",opts:["the USA","China","Poland"],correct:0},
   {q:"What was the first digital currency?",opts:["Bitcoin","the euro","the dollar"],correct:0},
   {q:"What lets you tap a card to pay?",opts:["a microchip","a PIN","a receipt"],correct:0},
  ]},

  /* ===== PART 10 — REVISION GAMES ===== */
  {type:"odd",label:"Odd one out",items:[
   {opts:["cash","coins","banknotes","receipt"],odd:3,why:"Cash, coins and banknotes are money. A receipt is a piece of paper."},
   {opts:["till","queue","customer","cashpoint"],odd:3,why:"A cashpoint is outside the shop — you withdraw money there."},
   {opts:["half price","50% off","on sale","refund"],odd:3,why:"The first three are special offers. A refund is money back."},
   {opts:["browse","try on","exchange","PIN"],odd:3,why:"PIN is a noun — the others are shopping verbs."},
   {opts:["was walking","were singing","was shopping","walked"],odd:3,why:"'walked' is Past Simple; the others are Past Continuous."},
  ]},
  {type:"memory",label:"Memory",pairs:memOf(SH_PAY.slice(0,8))},
  {type:"fill",label:"First meeting",tag:"PAST SIMPLE OR PAST CONTINUOUS?",items:[
   {before:"When my grandparents first",blank:"met",after:", they were queuing at the till in a shop.",bank:["met","were meeting","meet"],emoji:"👵👴"},
   {before:"It was a long, slow queue. They",blank:"smiled",after:"at each other and started to talk.",bank:["smiled","were smile","smiling"],emoji:"😊"},
   {before:"While they",blank:"were talking",after:", they realised they went to the same school.",bank:["were talking","talked","was talking"],emoji:"💬"},
   {before:"While Grandma",blank:"was paying",after:", Grandpa suddenly decided to ask for her phone number.",bank:["was paying","paid","were paying"],emoji:"💳"},
   {before:"When Amy arrived home, her brother wasn't writing an email — he",blank:"was playing",after:"video games.",bank:["was playing","played","were playing"],emoji:"🎮"},
   {before:"Her cats",blank:"were sleeping",after:"— they weren't chasing a mouse.",bank:["were sleeping","was sleeping","slept"],emoji:"🐈"},
  ]},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Sentences from the whole unit. Tap 🐢 to hear them slowly.",items:[
   {en:"Can I try it on?"},{en:"Please keep your receipt."},{en:"I was shopping with my mum."},
   {en:"Were you listening to the teacher?"},{en:"While I was paying, I lost my phone."},{en:"Don't let anyone see your PIN."},
   {en:"These shoes are half price."},{en:"I need to withdraw some cash."},
  ]},
  {type:"wordle",label:"Wordle",words:WL([["queue","🧍"],["price","🏷️"],["coins","🪙"],["while","⏳"],["owner","🧑"],["store","🏬"],["money","💵"],["sales","🔖"]])},
  {type:"wheel",label:"Fortune Wheel",items:SH_SHOP.concat(SH_PAY).slice(0,12)},
  {type:"typed",label:"Translation",blocks:[{id:"sh-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Czy mogę to przymierzyć?",answers:["Can I try it on","Could I try it on","Can I try this on","Could I try this on"]},
   {prompt:"Robiłem zakupy z tatą.",answers:["I was shopping with my dad","I was shopping with Dad","I was shopping with my father"]},
   {prompt:"Czy oni stali w kolejce?",answers:["Were they queuing","Were they queueing","Were they standing in the queue","Were they standing in a queue","Were they standing in line"]},
   {prompt:"Nie zapomnij paragonu!",answers:["Don't forget your receipt","Do not forget your receipt","Don't forget the receipt"]},
   {prompt:"Te buty są za pół ceny.",answers:["These shoes are half price","Those shoes are half price","The shoes are half price"]},
   {prompt:"Muszę wypłacić gotówkę.",answers:["I need to withdraw some cash","I need to withdraw cash","I have to withdraw some cash","I have to withdraw cash","I must withdraw some cash","I must withdraw cash"]},
  ]}]},
  {type:"writing",label:"Email: gift card",title:"✍️ Email to your aunt",sub:"Your aunt sent you a gift card for your birthday. Write her an email (50–120 words): where and when you went shopping, what you bought with the gift card, and what problem you had in the shop.",
   starters:["Dear Auntie,","Thank you so much for the gift card!","Last Saturday I went to … with … .","I bought … because … .","While I was … , … .","There was a problem: … .","Love, …"],min:50},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Shopping & Past Continuous — final test 📝🏆",minutes:15,untimed:true,sections:[
   {name:"Shopping 🛍️",qs:[
    {q:"Do you want to ___ these jeans on?",opts:["try","browse","exchange"],correct:0},
    {q:"Don't forget to take your ___. (money back)",opts:["change","receipt","till"],correct:0},
    {q:"Remember to keep your ___ — you need it for a refund.",opts:["receipt","customer","queue"],correct:0},
    {q:"There are no empty ___ rooms at the moment.",opts:["changing","trying","shopping"],correct:0},
    {q:"When you're ready to pay, please go to the ___.",opts:["till","queue","receipt"],correct:0},
    {type:"type",q:"The headphones were broken, so I asked for a r_____.",answers:["refund"]},
    {type:"type",q:"Please wait in the q____.",answers:["queue"]},
   ]},
   {name:"Offers & paying 💳",qs:[
    {q:"These trainers are 50% ___.",opts:["off","on","for"],correct:0},
    {q:"Buy one get one ___.",opts:["free","off","sale"],correct:0},
    {q:"Can I use contactless? — Yes, just ___ the card machine.",opts:["tap","withdraw","enter"],correct:0},
    {q:"Is there a ___ near here? I need some cash.",opts:["cashpoint","card machine","till"],correct:0},
    {q:"I can't ___ any cash — I haven't got any money left.",opts:["withdraw","tap","exchange"],correct:0},
    {type:"type",q:"Grandma sent me a g___ card for my birthday.",answers:["gift"]},
    {type:"type",q:"Don't let anyone see your P__.",answers:["PIN","pin"]},
   ]},
   {name:"Past Continuous ⏳",qs:[
    {q:"At 7 pm I ___ dinner.",opts:["was having","were having","had having"],correct:0},
    {q:"My parents ___ a film — they were asleep!",opts:["weren't watching","wasn't watching","didn't watching"],correct:0},
    {q:"___ you listening to the teacher?",opts:["Were","Was","Did"],correct:0},
    {q:"Was Ellie chatting online? — Yes, she ___.",opts:["was","did","were"],correct:0},
    {type:"type",q:"shop → ________",answers:["shopping"]},
    {type:"type",q:"travel → _________ (British English)",answers:["travelling"]},
    {type:"type",q:"They ____ playing basketball. (was / were)",answers:["were"]},
   ]},
   {name:"when / while ⚡",qs:[
    {q:"I was cooking when the phone ___.",opts:["rang","was ringing","rings"],correct:0},
    {q:"___ we were walking home, it started to rain.",opts:["While","When","During"],correct:0},
    {q:"She was standing in the queue ___ the shop closed.",opts:["when","while","during"],correct:0},
    {q:"While Dad ___, I lost my phone.",opts:["was paying","paid","pays"],correct:0},
    {q:"Which sentence is correct?",opts:["While I was reading, the cat jumped on me.","While I read, the cat was jumping on me.","When I was reading the cat jumping on me."],correct:0},
    {type:"type",q:"They saw an accident while they ___ driving.",answers:["were"]},
   ]},
   {name:"Warnings ⚠️",qs:[
    {q:"Be careful ___ to drop it!",opts:["not","don't","no"],correct:0},
    {q:"Make sure you ___ your card at the end.",opts:["take","to take","taking"],correct:0},
    {q:"Don't ___ anyone see your PIN.",opts:["let","make","allow"],correct:0},
    {q:"You're not ___ to ride a bike here.",opts:["allowed","sure","careful"],correct:0},
    {type:"type",q:"Watch ___ for bikes!",answers:["out"]},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"I was trying on a jacket in the changing room when I heard a voice asking: How's it going? It was the person in the next changing room — on the phone!",q:"Where was the speaker?",opts:["In the changing room","At the till","In the queue"],correct:0},
    {say:"Sorry, the card machine isn't working at the moment, so we only accept cash today.",q:"How can you pay today?",opts:["Only in cash","Only by card","By card or cash"],correct:0},
    {say:"These jeans were sixty pounds, but this week they're half price.",q:"How much are the jeans now?",opts:["£30","£60","£15"],correct:0},
    {say:"While we were waiting for the bus, my brother dropped his phone in a puddle.",q:"What happened to the phone?",opts:["It fell in a puddle","Someone stole it","He left it on the bus"],correct:0},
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

const STANDALONE_LESSON=SH_LESSON;
const STANDALONE_UNIT={id:"shop3",level:"A2",track:"adults",topic:"Shopping & Past Continuous",title:"Shopping & Past Continuous",emoji:"🛍️",badge:"Smart Shopper",sub:"",n:3};
