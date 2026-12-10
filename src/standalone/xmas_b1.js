/* =====================================================================
   CHRISTMAS LESSON — Teens & Adults B1 · "Christmas Around the World" · theme: gingerbread & candy
   Decorations and traditions, Christmas phrasal verbs, past simple vs past continuous
   (a Christmas Eve that went wrong), used to (childhood Christmases), traditions in six countries,
   Secret Santa at work, crackers with puns, advent calendar, sacks, tree, long untimed final test.
   All texts and characters are our own.
   ===================================================================== */
const XS=s=>`<img class="ffp" alt="" src="data:image/svg+xml;utf8,${encodeURIComponent(s)}">`;
const X_WREATH=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="34" r="20" fill="none" stroke="#1f7a47" stroke-width="12"/><circle cx="32" cy="34" r="20" fill="none" stroke="#2c9c5c" stroke-width="5" stroke-dasharray="4 5"/>${[[18,24],[44,22],[50,40],[16,44],[32,54],[30,15]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#e63946"/>`).join('')}<path d="M26 8 L32 14 L38 8 L36 18 L28 18Z" fill="#e63946"/></svg>`);
const X_MISTLE=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 2v14" stroke="#c47a3a" stroke-width="2"/><path d="M32 16 Q14 18 8 34 Q24 34 32 20Z" fill="#6aa84f"/><path d="M32 16 Q50 18 56 34 Q40 34 32 20Z" fill="#5a9a40"/><path d="M32 20 Q22 34 26 50 Q36 38 32 20Z" fill="#7cba5c"/><path d="M32 20 Q42 34 38 50 Q28 38 32 20Z" fill="#6aa84f"/><circle cx="29" cy="22" r="4" fill="#fffdf0" stroke="#d9d2b8"/><circle cx="36" cy="23" r="4" fill="#fffdf0" stroke="#d9d2b8"/><circle cx="32" cy="27" r="4" fill="#fffdf0" stroke="#d9d2b8"/></svg>`);
const X_TINSEL=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M4 18 Q32 44 60 18" stroke="#d9a21b" stroke-width="10" fill="none" stroke-dasharray="2 2"/><path d="M4 18 Q32 44 60 18" stroke="#ffd23f" stroke-width="5" fill="none" stroke-dasharray="1 3"/><path d="M4 38 Q32 62 60 38" stroke="#c0c6d0" stroke-width="10" fill="none" stroke-dasharray="2 2"/><path d="M4 38 Q32 62 60 38" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="1 3"/></svg>`);
const X_LIGHTS=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M2 14 Q16 30 32 18 Q48 6 62 22" stroke="#2c5530" stroke-width="2" fill="none"/>${[[8,22,'#ffd23f'],[20,26,'#e63946'],[32,18,'#4fd18b'],[44,13,'#6cc8ff'],[56,18,'#ff7ac6']].map(([x,y,c])=>`<rect x="${x-2}" y="${y-1}" width="4" height="4" fill="#556"/><ellipse cx="${x}" cy="${y+9}" rx="5" ry="8" fill="${c}"/>`).join('')}</svg>`);
const X_NATIV=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M6 30 L32 8 L58 30" stroke="#8a4f1f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 30 V56 H52 V30" fill="#c99a63" stroke="#8a4f1f" stroke-width="2"/><path d="M20 56 Q22 42 32 40 Q42 42 44 56Z" fill="#f2e1b8"/><rect x="24" y="48" width="16" height="8" rx="2" fill="#d9a21b"/><circle cx="32" cy="47" r="3" fill="#ffe0bd"/><path d="M32 1 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z" fill="#ffd23f"/></svg>`);
const X_MULLED=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M14 18 H44 V44 Q44 54 34 54 H24 Q14 54 14 44Z" fill="#fff" stroke="#c9c2b0" stroke-width="2"/><path d="M16 24 H42 V44 Q42 52 34 52 H24 Q16 52 16 44Z" fill="#8e1a3a"/><path d="M44 24 Q56 24 56 34 Q56 42 44 42" stroke="#c9c2b0" stroke-width="4" fill="none"/><circle cx="24" cy="26" r="6" fill="#ff9f1c" stroke="#d9780a"/><path d="M28 6 Q24 10 28 14 M36 4 Q32 8 36 12" stroke="#d9d2c3" stroke-width="2" fill="none"/></svg>`);
const X_PUD=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><ellipse cx="32" cy="54" rx="24" ry="5" fill="#d9dee6"/><path d="M10 44 Q10 18 32 18 Q54 18 54 44 Q32 52 10 44Z" fill="#6b3a22"/><path d="M12 30 Q20 24 24 30 Q28 24 32 30 Q36 24 40 30 Q44 24 52 30 Q50 20 32 19 Q14 20 12 30Z" fill="#fffaf0"/><path d="M32 18 l-5 -6 M32 18 l5 -6" stroke="#1f7a47" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="17" r="2.5" fill="#e63946"/></svg>`);

const XB1_DEC=[
 {en:"wreath",pl:"wieniec (na drzwi)",emoji:X_WREATH},{en:"mistletoe",pl:"jemioła",emoji:X_MISTLE},{en:"tinsel",pl:"łańcuch (świecący), lameta",emoji:X_TINSEL},
 {en:"fairy lights",pl:"lampki choinkowe",emoji:X_LIGHTS},{en:"nativity scene",pl:"szopka bożonarodzeniowa",emoji:X_NATIV},{en:"mulled wine",pl:"grzane wino",emoji:X_MULLED},
].concat(V([["Christmas market","jarmark bożonarodzeniowy","🎪"],["carol singers","kolędnicy","🎶"],["wrapping paper","papier do pakowania","🎁"],["stocking filler","drobny prezent (do skarpety)","🧦"],["Advent calendar","kalendarz adwentowy","🗓️"],["leftovers","resztki jedzenia","🍱"]]));
const XB1_PV=V([["put up (decorations)","powiesić, ustawić (dekoracje)","🎄"],["take down","zdjąć, rozebrać","📦"],["wrap up","zapakować; ciepło się ubrać","🎁"],["get together","spotkać się (w gronie)","👨‍👩‍👧‍👦"],["look forward to","nie móc się doczekać","🤩"],["stay up","nie kłaść się spać","🌙"],["run out of","skończyć się (komuś coś)","🫙"],["give away","oddać, rozdać","🤲"],["dress up","przebrać się, wystroić się","🎅"],["eat in / eat out","jeść w domu / jeść na mieście","🍽️"]]);
const XB1_ADJ=V([["festive","świąteczny, odświętny","✨"],["cosy","przytulny","🛋️"],["crowded","zatłoczony","👥"],["magical","magiczny","🪄"],["stressful","stresujący","😵"],["generous","hojny","💝"],["homesick","tęskniący za domem","🏠"],["exhausted","wykończony","😴"]]);

const XB1_G1=`<p><b>Past Simple and Past Continuous</b> — a story ⏳</p>
<table class="gtable"><tr><th>Past Continuous (background)</th><th>Past Simple (action)</th></tr>
<tr><td>I <b>was wrapping</b> presents</td><td>when the lights <b>went</b> out.</td></tr>
<tr><td>We <b>were eating</b> dinner</td><td>when somebody <b>knocked</b> at the door.</td></tr>
<tr><td><b>While</b> Dad <b>was cooking</b>,</td><td>the dog <b>stole</b> the turkey.</td></tr></table>
<p>⏳ <b>was / were + -ing</b> = an action in progress — 💥 <b>past simple</b> = a short action that interrupts it.</p>
<p>💡 <b>when</b> + past simple (usually) · <b>while</b> + past continuous: <i>While we were singing, it started to snow.</i></p>`;
const XB1_G2=`<p><b>used to</b> — past habits and states 🕰️</p>
<table class="gtable"><tr><th></th><th></th></tr>
<tr><td>✅ I <b>used to</b> believe in Father Christmas.</td><td>(but now I don't)</td></tr>
<tr><td>❌ We <b>didn't use to</b> have a real tree.</td><td>(no <b>-d</b> after didn't!)</td></tr>
<tr><td>❓ <b>Did</b> you <b>use to</b> write letters to Santa?</td><td>— Yes, I did. / No, I didn't.</td></tr></table>
<p>⚠️ <b>used to</b> is only for the past. For now: <i>I <b>usually</b> spend Christmas with my family.</i></p>`;
const XB1_G3=`<p><b>Christmas phrasal verbs</b> 🎄</p>
<table class="gtable"><tr><th>phrasal verb</th><th>example</th></tr>
<tr><td><b>put up</b></td><td>We <b>put up</b> the tree on 20 December.</td></tr>
<tr><td><b>take down</b></td><td>We <b>take</b> the decorations <b>down</b> in January.</td></tr>
<tr><td><b>run out of</b></td><td>We've <b>run out of</b> wrapping paper!</td></tr>
<tr><td><b>look forward to</b> + -ing</td><td>I'm <b>looking forward to seeing</b> you.</td></tr>
<tr><td><b>get together</b></td><td>The whole family <b>gets together</b> on Christmas Eve.</td></tr></table>
<p>💡 With a pronoun the particle goes after it: put <b>it</b> up ✅ — put up it ❌</p>`;

const XB1_LESSON={id:"xmas-b1",title:"Christmas Around the World",emoji:"🌍",num:"3",
 intro:"Wreaths, mistletoe and Christmas markets, phrasal verbs for the festive season, a Christmas Eve that went completely wrong, childhood memories with used to, six countries and their traditions, Secret Santa at work and crackers full of puns — finishing with a long final test. There's no time limit.",
 bonus:XB1_DEC.filter(c=>!/^<img/.test(c.emoji)).concat(XB1_ADJ),
 zones:[
  /* ===== PART 1 — DECORATIONS AND TRADITIONS ===== */
  {type:"cards",label:"Traditions",title:"Decorations and traditions 🎄",cards:XB1_DEC},
  {type:"gifts",label:"Guess the word",title:"What's in the present? 🎁",sub:"Read the definition. The fewer clues you need, the more stars you get.",
   choices:XB1_DEC.map(c=>[c.en,c.emoji]),rounds:[
   {a:"mistletoe",clues:["It's a plant with small white berries.","People hang it above a door.","If two people stand under it, they are supposed to kiss. 😘"]},
   {a:"leftovers",clues:["You usually have a lot of them on 27 December.","They're in the fridge.","It's the food you didn't finish at the big dinner."]},
   {a:"stocking filler",clues:["It's a present.","It's small and usually cheap.","It's perfect for a Christmas sock — chocolate, socks, a little toy."]},
   {a:"Christmas market",clues:["It's outside, usually in the main square.","There are lots of wooden stalls with lights.","You can buy decorations, gingerbread and mulled wine there."]},
   {a:"wreath",clues:["It's round.","It's made of green leaves, often with red berries.","People hang it on their front door."]},
   {a:"carol singers",clues:["They're people.","They go from house to house in the evening.","They sing traditional Christmas songs."]},
   {a:"tinsel",clues:["It's long and very shiny.","It can be gold, silver or any colour.","You put it around the tree like a snake. ✨"]},
  ]},
  {type:"match",label:"Match",pairs:XB1_DEC.slice(0,10)},
  {type:"fill",label:"Use the words",tag:"VOCABULARY",items:[
   {before:"We hang a",blank:"wreath",after:"on our front door every December.",bank:["wreath","tinsel","leftovers"],emoji:"🚪"},
   {before:"The main square is full of wooden stalls — the",blank:"Christmas market",after:"is open!",bank:["Christmas market","nativity scene","stocking filler"],emoji:"🎪"},
   {before:"We had so many",blank:"leftovers",after:"that we ate turkey sandwiches for three days.",bank:["leftovers","carol singers","wreaths"],emoji:"🥪"},
   {before:"Can you pass me the",blank:"wrapping paper",after:"and the sticky tape?",bank:["wrapping paper","mistletoe","mulled wine"],emoji:"🎁"},
   {before:"In the church there's a",blank:"nativity scene",after:"with Mary, Joseph and baby Jesus.",bank:["nativity scene","fairy lights","stocking filler"],emoji:"⭐"},
   {before:"Socks are the classic",blank:"stocking filler",after:".",bank:["stocking filler","Advent calendar","wreath"],emoji:"🧦"},
   {before:"A glass of hot",blank:"mulled wine",after:"with orange and cinnamon is perfect on a cold evening.",bank:["mulled wine","tinsel","wrapping paper"],emoji:"🍷"},
  ]},
  {type:"cards",label:"Describing Christmas",title:"Describing the festive season ✨",cards:XB1_ADJ},
  {type:"fill",label:"How does it feel?",tag:"ADJECTIVES",items:[
   {before:"The shops on 23 December are always so",blank:"crowded",after:"— I can't move!",bank:["crowded","cosy","generous"],emoji:"👥"},
   {before:"Sitting by the fire with hot chocolate is really",blank:"cosy",after:".",bank:["cosy","stressful","crowded"],emoji:"🛋️"},
   {before:"My aunt gave everyone €50 — she's very",blank:"generous",after:".",bank:["generous","homesick","exhausted"],emoji:"💝"},
   {before:"I'm studying in Spain this year and I feel a bit",blank:"homesick",after:"at Christmas.",bank:["homesick","festive","magical"],emoji:"🏠"},
   {before:"Cooking for twelve people is very",blank:"stressful",after:"!",bank:["stressful","cosy","festive"],emoji:"😵"},
   {before:"After the party we were completely",blank:"exhausted",after:"and slept until noon.",bank:["exhausted","generous","crowded"],emoji:"😴"},
  ]},

  /* ===== PART 2 — PHRASAL VERBS ===== */
  {type:"cards",label:"Phrasal verbs",title:"Phrasal verbs for the festive season 🎄",cards:XB1_PV},
  {type:"grammar",label:"Phrasal verbs",title:"We put up the tree — we take it down",html:XB1_G3},
  {type:"tree",label:"Decorate the tree",title:"Decorate the tree with phrasal verbs 🎄",sub:"Choose the right particle or verb. Every right answer hangs a bauble!",items:[
   {q:"When do you usually put ___ your Christmas tree?",opts:["up","on","out"],full:"When do you usually put up your Christmas tree?"},
   {q:"We always take the decorations ___ on 6 January.",opts:["down","off","away"],full:"We always take the decorations down on 6 January."},
   {q:"Oh no, we've run ___ of sticky tape!",opts:["out","off","away"],full:"Oh no, we've run out of sticky tape!"},
   {q:"I'm really looking forward ___ the holidays.",opts:["to","for","at"],full:"I'm really looking forward to the holidays."},
   {q:"I'm looking forward to ___ my cousins.",opts:["seeing","see","saw"],full:"I'm looking forward to seeing my cousins."},
   {q:"The whole family ___ together on Christmas Eve.",opts:["gets","puts","takes"],full:"The whole family gets together on Christmas Eve."},
   {q:"The kids stayed ___ until midnight.",opts:["up","on","in"],full:"The kids stayed up until midnight."},
   {q:"Wrap ___ warm — it's minus ten outside!",opts:["up","down","out"],full:"Wrap up warm — it's minus ten outside!"},
   {q:"I gave my old toys ___ to a children's charity.",opts:["away","up","down"],full:"I gave my old toys away to a children's charity."},
   {q:"Dad dressed ___ as Father Christmas.",opts:["up","on","out"],full:"Dad dressed up as Father Christmas."},
   {q:"That's a lovely wreath! Where did you put ___?",opts:["it up","up it","it on up"],full:"Where did you put it up?"},
   {q:"We're too tired to cook. Let's eat ___ tonight.",opts:["out","off","away"],full:"Let's eat out tonight."},
  ]},
  {type:"errors",label:"Find the mistake",items:[
   {s:"We put up it on Saturday.",wrong:2,ok:"We put it up on Saturday."},
   {s:"I'm looking forward to see you.",wrong:4,ok:"I'm looking forward to seeing you."},
   {s:"We've run out from wrapping paper.",wrong:3,ok:"We've run out of wrapping paper."},
   {s:"The family gets together in Christmas Eve.",wrong:4,ok:"The family gets together on Christmas Eve."},
   {s:"Let's take down them tomorrow.",wrong:3,ok:"Let's take them down tomorrow."},
  ]},

  /* ===== PART 3 — THE CHRISTMAS EVE THAT WENT WRONG ===== */
  {type:"grammar",label:"Past Simple & Continuous",title:"I was wrapping presents when the lights went out 💡",html:XB1_G1},
  {type:"reading",label:"Story: what went wrong",title:"The Christmas Eve that went wrong 😱",paras:[
   "Last Christmas Eve was supposed to be perfect. My parents had invited fourteen people, including my grandparents, two aunts and my cousin Marta, who was flying in from Dublin.",
   "At four o'clock everything was going well. Mum <b>was cooking</b> the beetroot soup, Dad <b>was hanging</b> the last fairy lights and I <b>was wrapping</b> the final presents in my room. Suddenly, there was a loud bang and all the lights <b>went out</b>. Dad had connected too many lights to one socket!",
   "While Dad <b>was looking</b> for a torch, our dog Pierogi <b>found</b> the kitchen door open. When Mum came back with a candle, the dog <b>was sitting</b> under the table with half of the fried carp in his mouth.",
   "Then the phone <b>rang</b>. It was Marta. Her flight had been cancelled because of the snow, and she was stuck at the airport. We were all feeling pretty miserable when, at half past six, somebody <b>knocked</b> at the door.",
   "It was our neighbours, the Nowaks. They were carrying a huge box. 'We cooked far too much,' Mrs Nowak said. 'Would you like some carp?' At the same moment the electricity <b>came back</b> on. We ate by candlelight anyway, and at nine o'clock Marta joined us on a video call from the airport, wearing a paper crown. It wasn't perfect — but it was the best Christmas Eve we've ever had.",
  ]},
  {type:"quiz",label:"Story check",tag:"READING",qs:[
   {q:"What was the narrator doing when the lights went out?",opts:["wrapping presents","cooking soup","hanging lights"],correct:0},
   {q:"Why did the lights go out?",opts:["Dad connected too many lights to one socket.","There was a storm.","The dog bit a cable."],correct:0},
   {q:"What did the dog do?",opts:["He ate part of the carp.","He ran into the snow.","He opened the presents."],correct:0},
   {q:"Why didn't Marta arrive?",opts:["Her flight was cancelled.","She missed the train.","She was ill."],correct:0},
   {q:"What did the neighbours bring?",opts:["some carp","a torch","a dog"],correct:0},
   {q:"How does the narrator feel about that evening now?",opts:["It was the best Christmas Eve ever.","It was a disaster they want to forget.","It was boring."],correct:0},
  ]},
  {type:"fill",label:"was -ing or -ed?",tag:"PAST TENSES",items:[
   {before:"I",blank:"was wrapping",after:"presents when the lights went out.",bank:["was wrapping","wrapped","were wrapping"],emoji:"🎁"},
   {before:"While we were eating, somebody",blank:"knocked",after:"at the door.",bank:["knocked","was knocking","knocks"],emoji:"🚪"},
   {before:"When I woke up, it",blank:"was snowing",after:"— everything was white!",bank:["was snowing","snowed","is snowing"],emoji:"🌨️"},
   {before:"The children",blank:"were singing",after:"carols when Father Christmas arrived.",bank:["were singing","was singing","sang"],emoji:"🎶"},
   {before:"Dad",blank:"fell",after:"off the ladder while he was putting up the lights.",bank:["fell","was falling","falls"],emoji:"🪜"},
   {before:"What",blank:"were you doing",after:"at midnight on New Year's Eve?",bank:["were you doing","did you doing","was you doing"],emoji:"🎆"},
   {before:"",blank:"While",after:"Mum was cooking, I set the table.",bank:["While","During","When I"],emoji:"🍽️"},
   {before:"I",blank:"didn't hear",after:"the doorbell because I was listening to music.",bank:["didn't hear","wasn't hearing","not heard"],emoji:"🎧"},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"We were decorating the tree when the cat jumped into it.",pl:"Ubieraliśmy choinkę, kiedy kot do niej wskoczył."},
   {s:"While Grandma was telling a story, everybody fell asleep.",pl:"Kiedy babcia opowiadała historię, wszyscy zasnęli."},
   {s:"What were you doing when the snow started?",pl:"Co robiłeś, kiedy zaczął padać śnieg?"},
   {s:"The guests arrived while I was still cooking.",pl:"Goście przyszli, kiedy jeszcze gotowałem."},
  ]},

  /* ===== PART 4 — CHILDHOOD CHRISTMASES ===== */
  {type:"grammar",label:"used to",title:"I used to believe in Father Christmas 🎅",html:XB1_G2},
  {type:"dialogue",label:"Listen: memories",title:"When we were kids… 🕰️",sub:"Two friends, Ola and Sam, are talking about their childhood Christmases. Tap ▶ to hear the whole conversation. Listen for used to.",
   cast:{"Ola":"👩","Sam":"🧔"},lines:[
   ["Ola","Did you use to believe in Father Christmas, Sam?"],
   ["Sam","Oh yes, until I was about nine. I used to leave him a mince pie and a glass of milk."],
   ["Ola","Milk? In Poland we didn't use to leave anything. Presents just appeared under the tree after dinner."],
   ["Sam","How did they get there?"],
   ["Ola","My uncle used to disappear for ten minutes every year. He said he was 'checking the car'."],
   ["Sam","Ha! Classic. My dad used to dress up as Santa, but he always wore his own watch, so we knew."],
   ["Ola","Did your family use to have a real tree?"],
   ["Sam","No, we used to have a plastic one. Now I always buy a real one — I love the smell."],
   ["Ola","Me too. And we used to stay up for midnight mass, but these days I usually fall asleep on the sofa!"],
   ["Sam","Some traditions change. The food doesn't, though!"],
  ]},
  {type:"tf",label:"True, false or doesn't say?",title:"Ola and Sam's memories",tag:"LISTENING",items:[
   {text:"Sam believed in Father Christmas until he was about nine.",answer:0},
   {text:"Sam used to leave a carrot for the reindeer.",answer:2},
   {text:"Ola's family used to leave milk for Father Christmas.",answer:1},
   {text:"Ola's uncle went out to 'check the car' every Christmas Eve.",answer:0},
   {text:"Sam's dad wore his own watch when he was Santa.",answer:0},
   {text:"Sam has a plastic tree now.",answer:1},
   {text:"Ola still stays up for midnight mass every year.",answer:1},
  ]},
  {type:"sort",label:"Then or now?",title:"used to or usually? 🕰️",sub:"Is it a past habit (used to) or something true now (usually)? Put each sentence in the right sack.",
   bins:[{n:"used to = past",e:"🕰️"},{n:"usually = now",e:"📅"}],items:[
   ["When I was six, I ___ write letters to Santa.",0],["My grandparents ___ have a carp in the bath before Christmas.",0],["We ___ spend Christmas at home, but now we go skiing.",0],["As a child, I ___ wake up at 5 a.m. on Christmas morning.",0],
   ["These days I ___ buy presents online.",1],["We ___ go to my aunt's on Boxing Day — every year.",1],["Now that I'm older, I ___ help with the cooking.",1],["My brother ___ sleeps until noon on 25 December.",1]]},

  /* ===== PART 5 — AROUND THE WORLD ===== */
  {type:"reading",label:"Read: six countries",title:"Christmas around the world 🌍",paras:[
   "🇩🇪 <b>Germany</b> — Christmas starts with Advent. Almost every town has a <b>Christmas market</b>, with wooden stalls selling gingerbread, roasted almonds and mulled wine. Many families light one candle on an <b>Advent wreath</b> every Sunday before Christmas.",
   "🇲🇽 <b>Mexico</b> — From 16 to 24 December people celebrate <b>Las Posadas</b>. Every evening, groups walk from house to house, singing and asking for a place to stay, just like Mary and Joseph. The evening often ends with a party and a star-shaped <b>piñata</b> full of sweets.",
   "🇯🇵 <b>Japan</b> — Christmas isn't a national holiday, and most people work on 25 December. But it has become a fun, modern celebration. Christmas Eve is often a romantic evening for couples, and many families order <b>fried chicken</b> and eat a white <b>strawberry sponge cake</b>.",
   "🇮🇸 <b>Iceland</b> — Instead of one Santa, Icelandic children have thirteen <b>Yule Lads</b>, funny troll-like characters who visit one by one during the thirteen nights before Christmas. Children leave a shoe on the window sill: good children get a small present, naughty ones get a potato! On Christmas Eve, Icelanders give each other <b>books</b> and spend the evening reading.",
   "🇵🇭 <b>The Philippines</b> — Filipinos have one of the longest Christmas seasons in the world: decorations and carols start in <b>September</b>! Homes and streets are decorated with <b>parols</b>, colourful star-shaped lanterns.",
   "🇦🇺 <b>Australia</b> — December is summer in Australia, so many families have Christmas lunch outside — sometimes a <b>barbecue</b> or seafood at the <b>beach</b>. Father Christmas sometimes arrives on a surfboard instead of a sleigh!",
  ]},
  {type:"sort",label:"Which country?",title:"Which country is it? 🌍",sub:"Put each tradition in the right country's sack.",
   bins:[{n:"Germany",e:"🇩🇪"},{n:"Mexico",e:"🇲🇽"},{n:"Japan",e:"🇯🇵"},{n:"Iceland",e:"🇮🇸"},{n:"Philippines",e:"🇵🇭"},{n:"Australia",e:"🇦🇺"}],items:[
   ["Thirteen Yule Lads visit the children.",3],["Fried chicken and strawberry cake.",2],["Christmas lunch at the beach.",5],["Las Posadas — walking from house to house.",1],
   ["A Christmas market with mulled wine.",0],["Carols start in September.",4],["Books on Christmas Eve.",3],["A star-shaped piñata full of sweets.",1],
   ["Star-shaped lanterns called parols.",4],["A candle on the Advent wreath every Sunday.",0],["Christmas is a romantic evening for couples.",2],["Santa on a surfboard.",5]]},
  {type:"quiz",label:"Around the world quiz",tag:"READING",qs:[
   {q:"In Iceland, what do naughty children find in their shoe?",opts:["a potato","a lump of coal","nothing"],correct:0},
   {q:"How long does Las Posadas last?",opts:["nine evenings (16–24 December)","one evening","the whole of December"],correct:0},
   {q:"Why do Australians often eat Christmas lunch outside?",opts:["Because it's summer.","Because their houses are small.","Because it's a law."],correct:0},
   {q:"Which sentence about Japan is true?",opts:["Most people work on 25 December.","Everybody has a day off on 25 December.","People give books on Christmas Eve."],correct:0},
   {q:"What is a parol?",opts:["a star-shaped lantern","a Christmas cake","a carol"],correct:0},
  ]},
  {type:"advent",label:"Advent calendar",title:"Advent calendar 🗓️",sub:"Grammar, words and traditions — open all 24 doors!",doors:[
   {q:"I ___ to have a plastic tree when I was a kid.",opts:["used","use","was used"],pic:"🎄"},
   {q:"Did you ___ to go carol singing?",opts:["use","used","using"],pic:"🎶"},
   {q:"We ___ eating dinner when the doorbell rang.",opts:["were","was","did"],pic:"🔔"},
   {q:"While I was skating, I ___ over.",opts:["fell","was falling","fall"],pic:"⛸️"},
   {q:"Let's put ___ the lights tonight.",opts:["up","on","off"],pic:"💡"},
   {q:"We've run out ___ milk.",opts:["of","from","off"],pic:"🥛"},
   {q:"I'm looking forward to ___ home.",opts:["going","go","went"],pic:"🏠"},
   {q:"Wrap ___ warm!",opts:["up","in","on"],pic:"🧣"},
   {q:"A small cheap present for a stocking:",opts:["stocking filler","leftover","wreath"],pic:"🧦"},
   {q:"Food you didn't finish:",opts:["leftovers","mince pies","stocking fillers"],pic:"🍱"},
   {q:"A plant people kiss under:",opts:["mistletoe","holly","tinsel"],pic:"💋"},
   {q:"Hot red wine with spices:",opts:["mulled wine","eggnog","cider"],pic:"🍷"},
   {q:"The shops were so ___ I couldn't move.",opts:["crowded","cosy","generous"],pic:"👥"},
   {q:"My friend gave me three presents. She's so…",opts:["generous","homesick","stressful"],pic:"💝"},
   {q:"Thirteen Yule Lads visit children in…",opts:["Iceland","Germany","Mexico"],pic:"🇮🇸"},
   {q:"Christmas lunch on the beach — where?",opts:["Australia","Japan","Iceland"],pic:"🏖️"},
   {q:"Fried chicken on Christmas Eve is popular in…",opts:["Japan","the Philippines","Germany"],pic:"🍗"},
   {q:"Christmas markets are famous in…",opts:["Germany","Australia","Japan"],pic:"🎪"},
   {q:"In the UK, 26 December is…",opts:["Boxing Day","Christmas Eve","Twelfth Night"],pic:"📦"},
   {q:"A person who says 'Bah, humbug!' and hates Christmas is a…",opts:["Scrooge","Santa","snowman"],pic:"😠"},
   {q:"I ___ the doorbell because the music was so loud.",opts:["didn't hear","wasn't hear","not heard"],pic:"🎧"},
   {q:"What ___ you doing at midnight?",opts:["were","did","was"],pic:"🕛"},
   {q:"The dog ___ the turkey while we were watching TV!",opts:["stole","was stealing","steals"],pic:"🐶"},
   {q:"'Merry Christmas!' — '___!'",opts:["Same to you","You too welcome","Me too"],pic:"🎄"},
  ]},

  /* ===== PART 6 — SECRET SANTA AND CRACKERS ===== */
  {type:"dialogue",label:"Secret Santa",title:"Secret Santa at the office 🎅💼",sub:"Kate and Tomasz work together. Their team is organising a Secret Santa. Tap ▶ to listen.",
   cast:{"Kate":"👩‍💼","Tomasz":"👨‍💼"},lines:[
   ["Kate","Have you picked a name for Secret Santa yet?"],
   ["Tomasz","Yes, but I can't tell you who it is — that's the whole point!"],
   ["Kate","Fair enough. What's the budget this year?"],
   ["Tomasz","Twenty euros. Last year someone spent much more and everyone felt awkward."],
   ["Kate","I remember! I got a mug that said 'World's Best Boss'. I'm not even a manager."],
   ["Tomasz","Ha! I was opening my present when the boss walked in, and it was a book called 'How to Survive Your Colleagues'."],
   ["Kate","Brilliant. So when are we swapping presents?"],
   ["Tomasz","At the Christmas party on Friday. Are you going?"],
   ["Kate","Definitely. I'm looking forward to it — I haven't had a night out for ages."],
   ["Tomasz","Me too. Just don't let the boss near the karaoke machine again."],
  ]},
  {type:"quiz",label:"Secret Santa quiz",tag:"LISTENING",qs:[
   {q:"Why won't Tomasz say whose name he picked?",opts:["Secret Santa must be a secret.","He forgot.","It's Kate's name."],correct:0},
   {q:"What's the budget?",opts:["€20","€50","€10"],correct:0},
   {q:"What was funny about Kate's present last year?",opts:["It said 'World's Best Boss' but she isn't a manager.","It was broken.","It was very expensive."],correct:0},
   {q:"What happened while Tomasz was opening his present?",opts:["The boss walked in.","The lights went out.","Kate started singing."],correct:0},
   {q:"When will they swap the presents?",opts:["at the party on Friday","on Christmas Eve","on Monday morning"],correct:0},
  ]},
  {type:"cracker",label:"Crackers",title:"Christmas cracker puns 💥",sub:"British cracker jokes are famously terrible — they're all puns (wordplay). Pull, choose the punchline, then read why it's funny!",items:[
   {q:"Why did the turkey join the band?",a:["Because it had the drumsticks!","Because it could sing!","Because it was cold!"],why:"Drumsticks are the sticks for playing drums — and also the legs of a turkey or chicken that we eat."},
   {q:"What do you call an elf who sings?",a:["A wrapper!","A singer!","A carol!"],why:"A wrapper wraps presents — and it sounds exactly like a rapper, a singer of rap music."},
   {q:"What's every parent's favourite Christmas carol?",a:["Silent Night!","Jingle Bells!","Deck the Halls!"],why:"'Silent Night' is a famous carol — and after a busy day with children, a silent (quiet) night is a parent's dream!"},
   {q:"Why are Christmas trees so bad at knitting?",a:["They always drop their needles!","They have no hands!","They're too tall!"],why:"Knitting needles are the sticks you knit with; pine needles are the thin leaves of a Christmas tree that fall on the floor."},
   {q:"What do you get if you eat Christmas decorations?",a:["Tinsel-itis!","A sore throat!","Fairy lights!"],why:"Tonsillitis is an illness of the throat; 'tinsel-itis' sounds almost the same."},
   {q:"How does a sheep say Merry Christmas?",a:["Fleece Navidad!","Baa-rry Christmas!","Ho ho ho!"],why:"'Feliz Navidad' is 'Merry Christmas' in Spanish — and fleece is a sheep's wool."},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["put up","take down","wrap up","mistletoe"],odd:3,why:"Mistletoe is a plant; the others are phrasal verbs."},
   {opts:["cosy","festive","magical","leftovers"],odd:3,why:"'Leftovers' is a noun; the others are adjectives."},
   {opts:["Yule Lads","Las Posadas","parols","Boxing Day"],odd:3,why:"Boxing Day is British; the others come from the reading about other countries."},
   {opts:["was cooking","were singing","was snowing","used to go"],odd:3,why:"'Used to go' is a past habit; the others are past continuous."},
   {opts:["crowded","stressful","exhausted","generous"],odd:3,why:"'Generous' is positive; the other three describe the hard side of Christmas."},
  ]},

  /* ===== PART 7 — SPEAKING AND WRITING ===== */
  {type:"speak",label:"Say it",items:[
   {en:"I was wrapping presents when the lights went out.",emoji:"💡",pl:"Pakowałem prezenty, kiedy zgasło światło."},
   {en:"I used to believe in Father Christmas until I was nine.",emoji:"🎅",pl:"Wierzyłem w Świętego Mikołaja, aż skończyłem dziewięć lat."},
   {en:"We usually put up the tree a week before Christmas.",emoji:"🎄",pl:"Zwykle ubieramy choinkę tydzień przed Świętami."},
   {en:"I'm really looking forward to seeing my family.",emoji:"🤩",pl:"Nie mogę się doczekać spotkania z rodziną."},
   {en:"We've run out of wrapping paper!",emoji:"🎁",pl:"Skończył nam się papier do pakowania!"},
  ]},
  {type:"move",label:"Talk about it",items:[
   {emoji:"🕰️",text:"Tell a partner about your childhood Christmases. Use used to / didn't use to at least five times."},
   {emoji:"😱",text:"Tell the story of a Christmas when something went wrong (or invent one!). Use past continuous for the background and past simple for what happened."},
   {emoji:"🌍",text:"Which country's tradition from the reading would you like to try? Why? Which one would you not like?"},
   {emoji:"🎅",text:"Secret Santa: what is a good present for €20? Agree on three ideas with a partner."},
  ]},
  {type:"writing",label:"A Christmas story",title:"✍️ A Christmas I'll never forget",sub:"Write a short story or blog post (min. 90 words) about a Christmas you remember — real or invented. Use past simple, past continuous and at least two phrasal verbs from the lesson.",
   starters:["I'll never forget the Christmas when …","It was Christmas Eve and we were … when suddenly …","While my dad was putting up the lights, …","When I was a child, we used to …","In the end, …","Now, whenever I …, I remember that day."],min:90},
  {type:"wordle",label:"Wordle",words:WL([["carol","🎶"],["cosy","🛋️"],["feast","🍽️"],["merry","🎄"],["gifts","🎁"],["frost","🥶"],["tinsel","✨"],["toast","🥂"]].filter(w=>w[0].length===5))},
  {type:"wheel",label:"Fortune Wheel",items:XB1_PV.concat(XB1_ADJ.slice(0,6))},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Tap 🐢 to hear the sentence slowly.",items:[
   {en:"We put up the decorations last weekend."},{en:"I was wrapping presents when the phone rang."},{en:"While we were eating, it started to snow."},
   {en:"I used to believe in Father Christmas."},{en:"We've run out of wrapping paper."},{en:"I'm looking forward to seeing you."},
   {en:"The Christmas market was very crowded."},{en:"Did you use to go carol singing?"},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"xb1-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Ubieraliśmy choinkę, kiedy zadzwonił telefon.",answers:["We were decorating the tree when the phone rang","We were decorating the Christmas tree when the phone rang"]},
   {prompt:"Kiedy byłem dzieckiem, wierzyłem w Świętego Mikołaja.",answers:["When I was a child, I used to believe in Father Christmas","When I was a child I used to believe in Father Christmas","When I was a child, I used to believe in Santa","When I was a child I used to believe in Santa","When I was a child, I believed in Santa","When I was a child, I believed in Father Christmas"]},
   {prompt:"Skończył nam się papier do pakowania.",answers:["We've run out of wrapping paper","We have run out of wrapping paper","We ran out of wrapping paper"]},
   {prompt:"Nie mogę się doczekać Świąt.",answers:["I'm looking forward to Christmas","I am looking forward to Christmas","I can't wait for Christmas"]},
   {prompt:"Cała rodzina spotyka się w Wigilię.",answers:["The whole family gets together on Christmas Eve","The whole family get together on Christmas Eve"]},
   {prompt:"Jarmark był bardzo zatłoczony.",answers:["The Christmas market was very crowded","The market was very crowded"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Christmas Around the World — final test 📝🌍",minutes:25,untimed:true,sections:[
   {name:"Vocabulary 🎄",qs:[
    {q:"A round decoration of leaves that you hang on the door:",opts:["a wreath","tinsel","a stocking filler"],correct:0},
    {q:"People who go from house to house singing:",opts:["carol singers","Yule Lads","leftovers"],correct:0},
    {q:"We ate the ___ from Christmas dinner for three days.",opts:["leftovers","stocking fillers","wreaths"],correct:0},
    {q:"Hot wine with orange and cinnamon:",opts:["mulled wine","sparkling wine","punch"],correct:0},
    {q:"The shopping centre was so ___ we went home.",opts:["crowded","cosy","magical"],correct:0},
    {q:"I miss my family — I'm feeling a bit…",opts:["homesick","generous","festive"],correct:0},
    {type:"type",q:"A plant with white berries — people kiss under it: m_________",answers:["mistletoe"]},
   ]},
   {name:"Phrasal verbs 🧩",qs:[
    {q:"We usually put ___ the tree on 20 December.",opts:["up","on","in"],correct:0},
    {q:"We've run out ___ sticky tape.",opts:["of","from","off"],correct:0},
    {q:"I'm looking forward to ___ you.",opts:["seeing","see","have seen"],correct:0},
    {q:"Which is correct?",opts:["Let's take them down.","Let's take down them.","Let's down take them."],correct:0},
    {q:"The whole family ___ together at Christmas.",opts:["gets","puts","runs"],correct:0},
    {q:"Wrap ___ warm, it's freezing!",opts:["up","out","off"],correct:0},
    {type:"type",q:"The kids stayed __ until 1 a.m. to see the fireworks.",answers:["up"]},
   ]},
   {name:"Past Simple & Continuous ⏳",qs:[
    {q:"I ___ presents when the lights went out.",opts:["was wrapping","wrapped","am wrapping"],correct:0},
    {q:"While we were eating, the doorbell ___.",opts:["rang","was ringing","rings"],correct:0},
    {q:"What ___ you doing at midnight?",opts:["were","did","was"],correct:0},
    {q:"It ___ when we left the church — everything was white.",opts:["was snowing","snowed","snows"],correct:0},
    {q:"Dad ___ off the ladder while he was hanging the lights.",opts:["fell","was falling","falled"],correct:0},
    {q:"I didn't hear you because I ___ to music.",opts:["was listening","listened","listen"],correct:0},
    {type:"type",q:"We were singing carols when Father Christmas ______ (arrive).",answers:["arrived"]},
   ]},
   {name:"used to 🕰️",qs:[
    {q:"I ___ believe in Santa when I was little.",opts:["used to","use to","was used to"],correct:0},
    {q:"We didn't ___ have a real tree.",opts:["use to","used to","using to"],correct:0},
    {q:"___ you use to write letters to Santa?",opts:["Did","Were","Used"],correct:0},
    {q:"These days I ___ buy my presents online.",opts:["usually","used to","use to"],correct:0},
    {type:"type",q:"My grandma ____ to make twelve dishes every year.",answers:["used"]},
   ]},
   {name:"Around the world 🌍",qs:[
    {q:"Where do thirteen Yule Lads visit children?",opts:["Iceland","Germany","Mexico"],correct:0},
    {q:"Where do people celebrate Las Posadas?",opts:["Mexico","the Philippines","Australia"],correct:0},
    {q:"Where is Christmas often a romantic evening for couples?",opts:["Japan","Iceland","Germany"],correct:0},
    {q:"Where does the Christmas season start in September?",opts:["the Philippines","Japan","Australia"],correct:0},
    {q:"Why do many Australians eat Christmas lunch outside?",opts:["It's summer there.","It's a tradition from Mexico.","Their kitchens are small."],correct:0},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Read: 'When I was a child, Christmas used to start on the first of December, when my mum hung our Advent calendar in the kitchen. Last year, though, I was working in Singapore. While my family was getting ready for Christmas Eve dinner in Gdańsk, I was eating noodles on a hot beach. I felt really homesick — until my colleagues surprised me with a tiny plastic tree and a box of Polish gingerbread.' — Where does the writer's family live?",opts:["in Gdańsk","in Singapore","the text doesn't say"],correct:0},
    {q:"Same text: How did the writer feel at first last Christmas?",opts:["homesick","excited","stressed"],correct:0},
    {q:"Same text: What did the colleagues do?",opts:["They gave the writer a small tree and gingerbread.","They cooked a Polish dinner.","They booked a flight home."],correct:0},
    {q:"Same text: 'Christmas used to start on 1 December' means…",opts:["it started then in the past","it starts then every year now","it will start then next year"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"I was carrying the turkey to the table when the cat ran between my legs. You can imagine what happened next.",q:"What was the speaker doing?",opts:["carrying the turkey","feeding the cat","laying the table"],correct:0},
    {say:"We used to go to my grandparents' house in the mountains, but now they live with us, so we celebrate at home.",q:"Where do they celebrate now?",opts:["at home","in the mountains","at a hotel"],correct:0},
    {say:"Oh no — we've run out of sticky tape, and I still have six presents to wrap!",q:"What's the problem?",opts:["There's no sticky tape left.","There's no wrapping paper.","The presents are broken."],correct:0},
    {say:"The Secret Santa budget is fifteen pounds, and we're swapping presents at the party on Thursday.",q:"When will they swap presents?",opts:["on Thursday","on Friday","on Christmas Eve"],correct:0},
   ]},
  ]},
 ]};

const STANDALONE_LESSON=XB1_LESSON;
const STANDALONE_UNIT={id:"xmas3",level:"B1",track:"adults",topic:"Christmas",title:"Christmas Around the World",emoji:"🌍",badge:"World Traveller",sub:"",n:3};
