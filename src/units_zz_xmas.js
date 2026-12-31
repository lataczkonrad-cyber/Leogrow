/* =====================================================================
   CHRISTMAS BONUS LESSONS (2026-12-21)
   The four Christmas lessons (first made as standalone files on branch
   claude/project-thread-ntnwbe) as one Shop bonus lesson on 4 levels:
   Kids · A1, Kids · A2, Teens & Adults · B1, Teens & Adults · B2.
   Their own step types (advent, tree, gifts, sort, cracker) are in xmas_steps.js.
   Each level is wrapped in its own scope so the picture names (X_BAUBLE…) don't clash.
   ===================================================================== */

const XMAS_A1=(()=>{
/* =====================================================================
   CHRISTMAS LESSON — Kids A1 · "Christmas Is Coming!" · theme: classic red & green
   Christmas words, colours and numbers 1–12, What's this? It's a…, I've got…,
   I want … for Christmas, Merry Christmas! / Thank you!, a story about Pip the elf,
   advent calendar, decorate the tree, guess the present, Santa's sacks, long untimed final test.
   All texts and characters are our own.
   ===================================================================== */
const XS=s=>`<img class="ffp" alt="" src="data:image/svg+xml;utf8,${encodeURIComponent(s)}">`;
const X_BAUBLE=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="a" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ff9aa5"/><stop offset=".55" stop-color="#e63946"/><stop offset="1" stop-color="#8e0b21"/></radialGradient></defs><path d="M32 4v8" stroke="#b88a00" stroke-width="2"/><rect x="25" y="10" width="14" height="8" rx="2" fill="#e6c75a" stroke="#b88a00"/><circle cx="32" cy="39" r="21" fill="url(#a)"/><path d="M13 36 Q32 44 51 36" stroke="#ffd23f" stroke-width="3" fill="none"/><ellipse cx="24" cy="30" rx="5" ry="7" fill="#fff" opacity=".45" transform="rotate(30 24 30)"/></svg>`);
const X_CANE=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><pattern id="s" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#e63946"/></pattern></defs><path d="M40 60 V22 a10 10 0 0 0 -20 0" stroke="#8e0b21" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M40 60 V22 a10 10 0 0 0 -20 0" stroke="url(#s)" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`);
const X_GINGER=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="#c47a3a" stroke="#8a4f1f" stroke-width="1.5"><circle cx="32" cy="14" r="10"/><path d="M22 26 h20 l12 8 -4 6 -8 -4 v8 l8 14 -7 4 -9 -12 -9 12 -7 -4 8 -14 v-8 l-8 4 -4 -6z"/></g><g fill="#fff"><circle cx="28" cy="12" r="1.8"/><circle cx="36" cy="12" r="1.8"/></g><path d="M27 17 Q32 21 37 17" stroke="#fff" stroke-width="1.6" fill="none"/><g fill="#e63946"><circle cx="32" cy="31" r="2"/><circle cx="32" cy="38" r="2"/></g><path d="M14 33 l4 1 M48 33 l-4 1 M23 55 l3 -2 M41 55 l-3 -2" stroke="#fff" stroke-width="1.6"/></svg>`);
const X_LIGHTS=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M2 14 Q16 30 32 18 Q48 6 62 22" stroke="#2c5530" stroke-width="2" fill="none"/>${[[8,22,'#ffd23f'],[20,26,'#e63946'],[32,18,'#4fd18b'],[44,13,'#6cc8ff'],[56,18,'#ff7ac6']].map(([x,y,c])=>`<rect x="${x-2}" y="${y-1}" width="4" height="4" fill="#556"/><ellipse cx="${x}" cy="${y+9}" rx="5" ry="8" fill="${c}"/><ellipse cx="${x-1.5}" cy="${y+6}" rx="1.4" ry="3" fill="#fff" opacity=".6"/>`).join('')}</svg>`);
const X_CARD=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="8" y="10" width="48" height="44" rx="4" fill="#fffaf0" stroke="#c9a227" stroke-width="2"/><path d="M32 18 L20 36 h7 l-9 10 h28 l-9 -10 h7z" fill="#1f7a47"/><rect x="30" y="46" width="4" height="4" fill="#7a4a24"/><circle cx="32" cy="17" r="2.5" fill="#ffd23f"/><path d="M8 54 L32 38 L56 54" stroke="#e63946" stroke-width="2" fill="none" opacity=".0"/></svg>`);
const X_STOCK=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M22 14 h22 v26 q0 6 -4 10 l-8 8 q-8 6 -15 -1 q-6 -7 1 -14 l4 -4z" fill="#e63946" stroke="#8e0b21" stroke-width="1.5"/><rect x="19" y="6" width="28" height="12" rx="3" fill="#fff" stroke="#ddd"/><path d="M26 24 h12 M26 32 h12" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/></svg>`);

const XA1_THINGS=[
 {en:"Christmas tree",pl:"choinka",emoji:"🎄"},{en:"star",pl:"gwiazda",emoji:"⭐"},{en:"present",pl:"prezent",emoji:"🎁"},
 {en:"bauble",pl:"bombka",emoji:X_BAUBLE},{en:"lights",pl:"lampki",emoji:X_LIGHTS},{en:"candle",pl:"świeczka",emoji:"🕯️"},
 {en:"bell",pl:"dzwonek",emoji:"🔔"},{en:"card",pl:"kartka świąteczna",emoji:X_CARD},{en:"stocking",pl:"skarpeta na prezenty",emoji:X_STOCK},
 {en:"candy cane",pl:"laska cukrowa",emoji:X_CANE},
];
const XA1_WHO=V([["Santa","Święty Mikołaj","🎅"],["reindeer","renifer","🦌"],["elf","elf","🧝"],["angel","anioł","👼"],["snowman","bałwan","⛄"],["sleigh","sanie","🛷"]])
 .concat([{en:"gingerbread man",pl:"piernikowy ludzik",emoji:X_GINGER}]);
const XA1_WINTER=V([["snow","śnieg","🌨️"],["snowflake","płatek śniegu","❄️"],["cold","zimno, zimny","🥶"],["hat","czapka","🎩"],["scarf","szalik","🧣"],["gloves","rękawiczki","🧤"],["hot chocolate","gorąca czekolada","☕"],["cookies","ciasteczka","🍪"]]);
const XA1_PHR=V([["Merry Christmas!","Wesołych Świąt!","🎄"],["Happy New Year!","Szczęśliwego Nowego Roku!","🎆"],["Here's a present for you.","To prezent dla ciebie.","🎁"],["Thank you!","Dziękuję!","🙏"],
 ["What's this?","Co to jest?","❓"],["It's a star.","To jest gwiazda.","⭐"],["I've got a present.","Mam prezent.","🙋"],["I want a sleigh for Christmas.","Chcę sanki na Święta.","🛷"]]);
const XA1_NUM=V([["one","jeden","1️⃣"],["two","dwa","2️⃣"],["three","trzy","3️⃣"],["four","cztery","4️⃣"],["five","pięć","5️⃣"],["six","sześć","6️⃣"],["seven","siedem","7️⃣"],["eight","osiem","8️⃣"],["nine","dziewięć","9️⃣"],["ten","dziesięć","🔟"],["eleven","jedenaście","🕚"],["twelve","dwanaście","🕛"]]);
const XA1_COL=V([["red","czerwony","🔴"],["green","zielony","🟢"],["gold","złoty","🟡"],["white","biały","⚪"],["blue","niebieski","🔵"],["silver","srebrny","🥈"]]);

const XA1_G1=`<p><b>What's this?</b> ❓ — Co to jest?</p>
<table class="gtable"><tr><th>Question</th><th>Answer</th></tr>
<tr><td>What's this? 🎄</td><td>It's <b>a</b> Christmas tree.</td></tr>
<tr><td>What's this? 🔔</td><td>It's <b>a</b> bell.</td></tr>
<tr><td>What's this? 👼</td><td>It's <b>an</b> angel. &nbsp;(<b>an</b> before a, e, i, o, u)</td></tr>
<tr><td>Is it a star? ⭐</td><td>✅ Yes, it is. &nbsp;/&nbsp; ❌ No, it isn't.</td></tr></table>
<p>💡 <b>a</b> star, <b>a</b> present — <b>an</b> elf, <b>an</b> angel</p>`;
const XA1_G2=`<p><b>Colours and numbers</b> 🔴🟢 — kolory i liczby</p>
<table class="gtable"><tr><th>one</th><th>two, three…</th></tr>
<tr><td>a red bauble</td><td>three red bauble<b>s</b></td></tr>
<tr><td>a gold star</td><td>two gold star<b>s</b></td></tr>
<tr><td>a white candle</td><td>five white candle<b>s</b></td></tr>
<tr><td>a reindeer 🦌</td><td>nine reindeer &nbsp;(no -s!)</td></tr></table>
<p>🎨 The colour comes <b>first</b>: a <b>green</b> tree (not a tree green).</p>`;
const XA1_G3=`<p><b>I've got… / I want…</b> 🎁</p>
<table class="gtable"><tr><th></th><th></th><th></th></tr>
<tr><td>I've got</td><td>a present / two cards</td><td>Mam…</td></tr>
<tr><td>I haven't got</td><td>a sleigh</td><td>Nie mam…</td></tr>
<tr><td>I want</td><td>a teddy <b>for Christmas</b></td><td>Chcę… na Święta</td></tr>
<tr><td>Have you got</td><td>a stocking?</td><td>— Yes, I have. / No, I haven't.</td></tr></table>
<p>🎄 On 25 December we say: <b>Merry Christmas!</b> — and for a present: <b>Thank you!</b></p>`;

const XA1_LESSON={id:"xmas-a1",title:"Christmas Is Coming!",emoji:"🎄",num:"1",
 intro:"Christmas words, colours and numbers, Pip the elf and the lost star, an advent calendar, decorating the tree, guessing presents and Santa's sacks — and a big Christmas test at the end. There's no time limit.",
 bonus:XA1_THINGS.concat(XA1_WHO),
 zones:[
  /* ===== PART 1 — CHRISTMAS THINGS ===== */
  {type:"cards",label:"Christmas things",title:"Christmas things 🎄🎁",cards:XA1_THINGS},
  {type:"find",label:"Find it",cards:XA1_THINGS,rounds:10,title:"Find the Christmas thing 🔎"},
  {type:"grammar",label:"What's this?",title:"What's this? — It's a star.",html:XA1_G1},
  {type:"gifts",label:"Guess the present",title:"What's in the present? 🎁",sub:"Read the clue and tap a picture. A wrong guess opens the next clue. Guess with fewer clues for more stars!",
   choices:[["star","⭐"],["bell","🔔"],["candle","🕯️"],["bauble",X_BAUBLE],["card",X_CARD],["stocking",X_STOCK],["candy cane",X_CANE],["teddy","🧸"],["ball","⚽"],["doll","🪆"]],rounds:[
   {a:"teddy",clues:["It's brown.","It's soft.","You can sleep with it. 😴"]},
   {a:"bell",clues:["It's gold.","It's small.","Ding-dong! It's loud! 🎶"]},
   {a:"candy cane",clues:["It's red and white.","It's long.","It's sweet. You can eat it! 😋"]},
   {a:"ball",clues:["It's round.","It's black and white.","You can play football with it."]},
   {a:"candle",clues:["It's white.","It's long and thin.","It's hot at the top! 🔥"]},
   {a:"stocking",clues:["It's red.","It's like a big sock.","Santa puts presents in it."]},
  ]},
  {type:"memory",label:"Memory",pairs:memOf(XA1_THINGS.filter(c=>!/^<img/.test(c.emoji)).concat(XA1_WHO.slice(0,4)))},
  {type:"spell",label:"Spell it",words:WL([["star","⭐"],["bell","🔔"],["present","🎁"],["candle","🕯️"],["tree","🎄"],["card","💌"],["lights","💡"],["bauble","🔴"]])},

  /* ===== PART 2 — SANTA AND FRIENDS ===== */
  {type:"cards",label:"Santa and friends",title:"Santa and his friends 🎅🦌",cards:XA1_WHO},
  {type:"listen",label:"Listen",items:[
   {word:"reindeer",options:["reindeer","rain","red"],correct:0},
   {word:"snowman",options:["snowman","snow","Santa"],correct:0},
   {word:"angel",options:["angel","an elf","candle"],correct:0},
   {word:"sleigh",options:["sleigh","sleep","star"],correct:0},
   {word:"It's an elf.",options:["It's an elf.","It's a bell.","It's an angel."],correct:0},
   {word:"Merry Christmas!",options:["Merry Christmas!","Merry Christmas tree!","Happy New Year!"],correct:0},
  ]},
  {type:"sort",label:"Santa's sacks",title:"Santa's sacks 🎅🛷",sub:"Is it a person or animal — or a thing? Tap the right sack!",say:true,
   bins:[{n:"People & animals",e:"🦌"},{n:"Things",e:"🎁"}],items:[
   ["Santa",0],["reindeer",0],["elf",0],["angel",0],["snowman",0],["gingerbread man",0],
   ["star",1],["bell",1],["candle",1],["present",1],["sleigh",1],["stocking",1],["card",1],["bauble",1]]},
  {type:"fill",label:"a or an?",tag:"A OR AN?",items:[
   {before:"It's",blank:"an",after:"elf.",bank:["an","a"],emoji:"🧝"},
   {before:"It's",blank:"a",after:"star.",bank:["a","an"],emoji:"⭐"},
   {before:"It's",blank:"an",after:"angel.",bank:["an","a"],emoji:"👼"},
   {before:"It's",blank:"a",after:"snowman.",bank:["a","an"],emoji:"⛄"},
   {before:"It's",blank:"a",after:"reindeer.",bank:["a","an"],emoji:"🦌"},
   {before:"Is it",blank:"a",after:"bell? — Yes, it is.",bank:["a","an"],emoji:"🔔"},
   {before:"Is it a candle? — No, it",blank:"isn't",after:". It's a star.",bank:["isn't","is","aren't"],emoji:"⭐"},
  ]},
  {type:"balloon",label:"Balloon Pop",cards:XA1_THINGS.filter(c=>!/^<img/.test(c.emoji)).concat(XA1_WHO.filter(c=>!/^<img/.test(c.emoji))),rounds:10},

  /* ===== PART 3 — COLOURS AND NUMBERS ===== */
  {type:"cards",label:"Numbers 1–12",title:"Count to twelve 🔢",cards:XA1_NUM},
  {type:"cards",label:"Christmas colours",title:"Christmas colours 🎨",cards:XA1_COL},
  {type:"grammar",label:"Colours & numbers",title:"Three red baubles 🔴🔴🔴",html:XA1_G2},
  {type:"tree",label:"Decorate the tree",title:"Decorate the tree 🎄",sub:"Choose the right bauble — every right answer hangs a bauble on the tree. Light the star!",items:[
   {q:"⭐⭐⭐ How many stars?",opts:["three stars","two stars","three star"]},
   {q:"🔔🔔🔔🔔🔔 How many bells?",opts:["five bells","four bells","five bell"]},
   {q:"🎁🎁🎁🎁🎁🎁🎁 How many presents?",opts:["seven presents","six presents","eight presents"]},
   {q:"🦌🦌🦌🦌🦌🦌🦌🦌🦌 How many reindeer?",opts:["nine reindeer","nine reindeers","ten reindeer"]},
   {q:"🕯️🕯️🕯️🕯️ How many candles?",opts:["four candles","for candles","four candle"]},
   {q:"🎄 What colour is the tree?",opts:["green","red","white"]},
   {q:"⛄ What colour is the snowman?",opts:["white","green","gold"]},
   {q:"🎅 What colour is Santa's coat?",opts:["red","blue","green"]},
   {q:"12 = ?",opts:["twelve","eleven","twenty"]},
   {q:"8 = ?",opts:["eight","eighteen","nine"]},
   {q:"Which is right?",opts:["a gold star","a star gold","gold a star"]},
   {q:"Which is right?",opts:["two red baubles","two reds baubles","two bauble red"]},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"It's a red bauble.",pl:"To czerwona bombka."},
   {s:"I can see three white snowmen.",pl:"Widzę trzy białe bałwany."},
   {s:"The star is gold.",pl:"Gwiazda jest złota."},
   {s:"Santa has got nine reindeer.",pl:"Mikołaj ma dziewięć reniferów."},
   {s:"What's this? It's a present.",pl:"Co to jest? To prezent."},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["red","green","gold","star"],odd:3,why:"'Star' is a thing — the others are colours."},
   {opts:["Santa","elf","angel","candle"],odd:3,why:"A candle is a thing — the others are people."},
   {opts:["three","seven","snow","twelve"],odd:2,why:"'Snow' isn't a number."},
   {opts:["hat","scarf","gloves","bell"],odd:3,why:"You can't wear a bell! The others are clothes."},
   {opts:["cookies","hot chocolate","candy cane","sleigh"],odd:3,why:"You can't eat a sleigh!"},
  ]},

  /* ===== PART 4 — WINTER ===== */
  {type:"cards",label:"Winter words",title:"Cold, snowy winter ❄️🧣",cards:XA1_WINTER},
  {type:"advent",label:"Advent calendar",title:"Advent calendar 🗓️",sub:"Tap a door. Answer the question and the door opens. Open all 24!",doors:[
   {q:"🎄 What's this?",opts:["a Christmas tree","a snowman","a star"],pic:"🎄"},
   {q:"🧣 What's this?",opts:["a scarf","a hat","a bell"],pic:"🧣"},
   {q:"🧤 What are these?",opts:["gloves","socks","hats"],pic:"🧤"},
   {q:"❄️ What's this?",opts:["a snowflake","a star","a candle"],pic:"❄️"},
   {q:"☕ It's hot and sweet. It's…",opts:["hot chocolate","snow","a cookie"],pic:"☕"},
   {q:"🍪 What are these?",opts:["cookies","candles","cards"],pic:"🍪"},
   {q:"🥶 Brrr! It's…",opts:["cold","hot","green"],pic:"🥶"},
   {q:"6 + 6 = ?",opts:["twelve","eleven","ten"],pic:"🔢",show:"12"},
   {q:"Santa says: Ho, ho, ho! Merry…",opts:["Christmas!","New Year!","birthday!"],pic:"🎅"},
   {q:"Your friend gives you a present. You say:",opts:["Thank you!","Here you are!","Goodbye!"],pic:"🙏"},
   {q:"1 January: Happy…",opts:["New Year!","Christmas!","Easter!"],pic:"🎆"},
   {q:"👼 It's ___ angel.",opts:["an","a","two"],pic:"👼"},
   {q:"🦌 Santa's animals are…",opts:["reindeer","elves","snowmen"],pic:"🦌"},
   {q:"🛷 Santa has got a red…",opts:["sleigh","snowman","stocking"],pic:"🛷"},
   {q:"⛄ It's white and cold. It's a…",opts:["snowman","Santa","present"],pic:"⛄"},
   {q:"🧝 Santa's little helpers are…",opts:["elves","angels","bells"],pic:"🧝"},
   {q:"What colour is snow?",opts:["white","green","red"],pic:"🌨️"},
   {q:"🔔 Ding-dong! It's a…",opts:["bell","card","candle"],pic:"🔔"},
   {q:"I've ___ a present.",opts:["got","get","have"],pic:"🎁"},
   {q:"I want a teddy ___ Christmas.",opts:["for","in","on"],pic:"🧸"},
   {q:"⭐ It's on the top of the tree.",opts:["a star","a stocking","a reindeer"],pic:"⭐"},
   {q:"🎩 You wear it on your head.",opts:["a hat","gloves","a scarf"],pic:"🎩"},
   {q:"Is it a candle? 🕯️",opts:["Yes, it is.","No, it isn't.","Yes, I am."],pic:"🕯️"},
   {q:"24 December is Christmas…",opts:["Eve","Tree","Day"],pic:"🌃",show:"Christmas Eve"},
  ]},
  {type:"match",label:"Match",pairs:XA1_WINTER.slice(0,8)},
  {type:"tf",label:"True or false?",title:"Look and say: true or false?",tag:"TRUE / FALSE",items:[
   {text:"⛄ A snowman is hot.",answer:1},{text:"🧤 You wear gloves on your hands.",answer:0},
   {text:"🦌 Reindeer have got four legs.",answer:0},{text:"🎅 Santa's coat is blue.",answer:1},
   {text:"🍪 You can eat cookies.",answer:0},{text:"❄️ Snow is green.",answer:1},
   {text:"🎄 There's a star on the top of the tree.",answer:0},{text:"🛷 A sleigh has got wheels.",answer:1},
  ]},

  /* ===== PART 5 — STORY: PIP AND THE LOST STAR ===== */
  {type:"cards",label:"Christmas phrases",title:"Christmas phrases 💬",cards:XA1_PHR},
  {type:"grammar",label:"I've got… I want…",title:"I've got a present. I want a teddy.",html:XA1_G3},
  {type:"dialogue",label:"Story: Pip's star",title:"Pip and the lost star ⭐🧝",sub:"Pip is Santa's smallest elf. Tap 🔊 for a line or ▶ for the whole story. Find every “What's this?”",
   cast:{"Pip":"🧝","Santa":"🎅","Snowy":"⛄","Tilly":"👧","Dasher":"🦌"},lines:[
   ["Santa","Oh no! Where's the gold star for the big Christmas tree?"],
   ["Pip","Don't worry, Santa. I can find it!"],
   ["Pip","Hello, Snowy! Have you got a gold star?"],
   ["Snowy","No, I haven't. I've got a hat and a scarf. Brrr! It's cold!"],
   ["Pip","Hello, Dasher! What's this? Is it a star?"],
   ["Dasher","No, it isn't. It's a bell. Ding-dong!"],
   ["Pip","Hmm… What's this? It's yellow and it's in the snow."],
   ["Dasher","It's a banana! Ha ha!"],
   ["Tilly","Hello! I'm Tilly. What's your name?"],
   ["Pip","I'm Pip. I want a gold star for Santa's tree."],
   ["Tilly","Look! I've got a star. It's in my stocking. Here's a star for you."],
   ["Pip","A gold star! Thank you, Tilly!"],
   ["Santa","My star! It's on the tree. Thank you, Pip! Merry Christmas, everybody!"],
   ["Tilly","Merry Christmas!"],
  ]},
  {type:"quiz",label:"Story check",tag:"STORY",qs:[
   {q:"What's lost?",opts:["a gold star","a red bell","a present"],correct:0},
   {q:"Who is Pip?",opts:["an elf","a reindeer","a snowman"],correct:0},
   {q:"What has Snowy got?",opts:["a hat and a scarf","a gold star","a bell"],correct:0},
   {q:"Dasher has got…",opts:["a bell","a star","a candle"],correct:0},
   {q:"Where is Tilly's star?",opts:["in her stocking","in the snow","on the sleigh"],correct:0},
   {q:"At the end, the star is…",opts:["on the tree","in the snow","in Pip's hat"],correct:0},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"Merry Christmas!",emoji:"🎄",pl:"Wesołych Świąt!"},
   {en:"What's this? It's a bell.",emoji:"🔔",pl:"Co to jest? To dzwonek."},
   {en:"Here's a present for you.",emoji:"🎁",pl:"To prezent dla ciebie."},
   {en:"Thank you!",emoji:"🙏",pl:"Dziękuję!"},
   {en:"I want a teddy for Christmas.",emoji:"🧸",pl:"Chcę misia na Święta."},
   {en:"I've got three red baubles.",emoji:"🔴",pl:"Mam trzy czerwone bombki."},
  ]},
  {type:"errors",label:"Find the mistake",items:[
   {s:"It's a angel.",wrong:1,ok:"It's an angel."},
   {s:"I've got two present.",wrong:3,ok:"I've got two presents."},
   {s:"Santa have got nine reindeer.",wrong:1,ok:"Santa has got nine reindeer."},
   {s:"I've got three red bauble.",wrong:4,ok:"I've got three red baubles."},
   {s:"I want a teddy in Christmas.",wrong:4,ok:"I want a teddy for Christmas."},
  ]},

  /* ===== PART 6 — WRITE AND PLAY ===== */
  {type:"writing",label:"Letter to Santa",title:"✍️ My letter to Santa",sub:"Write a short letter to Santa (min. 20 words). Say hello, say what you want for Christmas and say thank you!",
   starters:["Dear Santa,","My name is … . I'm … years old.","I want a … for Christmas.","I've got a … and a … .","Thank you! Merry Christmas!","Love, …"],min:20},
  {type:"move",label:"Christmas at home",items:[
   {emoji:"🎄",text:"Look at your Christmas tree (or a picture). Count and say: I can see five red baubles!"},
   {emoji:"🎁",text:"Wrap a small thing in paper. Your family asks: What's this? Is it a…? You say: Yes, it is! / No, it isn't."},
   {emoji:"🎶",text:"Ring a bell (or a spoon on a glass) and sing: Ding-dong! Merry Christmas!"},
   {emoji:"⛄",text:"Draw a snowman with a hat, a scarf and gloves. Say the colours: My snowman's hat is red."},
  ]},
  {type:"wordle",label:"Wordle",words:WL([["candy","🍬"],["angel","👼"],["bells","🔔"],["merry","🎄"],["stars","⭐"],["snowy","🌨️"]])},
  {type:"wheel",label:"Fortune Wheel",items:XA1_THINGS.filter(c=>!/^<img/.test(c.emoji)).concat(XA1_WHO.filter(c=>!/^<img/.test(c.emoji)),XA1_WINTER.slice(0,6))},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Christmas sentences. Tap 🐢 to hear them slowly.",items:[
   {en:"Merry Christmas!"},{en:"It's a star."},{en:"What's this?"},{en:"I've got a present."},
   {en:"Thank you!"},{en:"It's an angel."},{en:"Three red baubles."},{en:"I want a sleigh."},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"xa1-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Wesołych Świąt!",answers:["Merry Christmas","Merry Christmas!","Happy Christmas"]},
   {prompt:"Co to jest?",answers:["What's this","What is this","What's this?","What is this?"]},
   {prompt:"To jest gwiazda.",answers:["It's a star","It is a star","It's a star."]},
   {prompt:"Mam prezent.",answers:["I've got a present","I have got a present","I have a present"]},
   {prompt:"Dziękuję!",answers:["Thank you","Thanks","Thank you!"]},
   {prompt:"trzy białe bałwany",answers:["three white snowmen"]},
   {prompt:"Chcę misia na Święta.",answers:["I want a teddy for Christmas","I want a teddy bear for Christmas"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Christmas Is Coming! — final test 📝🎄",minutes:15,untimed:true,sections:[
   {name:"Christmas things 🎄",qs:[
    {q:"🎄 This is a…",opts:["Christmas tree","Christmas card","candle"],correct:0},
    {q:"🎁 This is a…",opts:["present","stocking","bell"],correct:0},
    {q:"🕯️ This is a…",opts:["candle","candy cane","card"],correct:0},
    {q:"🔔 This is a…",opts:["bell","ball","bauble"],correct:0},
    {q:"It's on the top of the tree. It's gold.",opts:["a star","a stocking","a snowman"],correct:0},
    {q:"Santa puts presents in it. It's like a big sock.",opts:["a stocking","a sleigh","a card"],correct:0},
    {type:"type",q:"🎁 p _ e s _ n t",answers:["present"]},
    {type:"type",q:"⭐ s t _ r",answers:["star"]},
   ]},
   {name:"Santa and friends 🎅",qs:[
    {q:"🦌 This is a…",opts:["reindeer","snowman","elf"],correct:0},
    {q:"⛄ This is a…",opts:["snowman","Santa","angel"],correct:0},
    {q:"🧝 Santa's little helper is an…",opts:["elf","angel","reindeer"],correct:0},
    {q:"Santa's sleigh goes in the…",opts:["sky","tree","stocking"],correct:0},
    {type:"type",q:"🎅 S _ n t a",answers:["santa"]},
   ]},
   {name:"a / an · What's this? ❓",qs:[
    {q:"It's ___ angel.",opts:["an","a","two"],correct:0},
    {q:"It's ___ bell.",opts:["a","an","two"],correct:0},
    {q:"___ this? — It's a card.",opts:["What's","Who's","How's"],correct:0},
    {q:"Is it a star? — Yes, it ___.",opts:["is","isn't","are"],correct:0},
    {q:"Is it a bell? — No, it ___. It's a candle.",opts:["isn't","is","not"],correct:0},
   ]},
   {name:"Colours & numbers 🔢",qs:[
    {q:"⭐⭐⭐⭐⭐⭐ How many?",opts:["six stars","seven stars","six star"],correct:0},
    {q:"🦌🦌🦌🦌🦌🦌🦌🦌🦌 How many?",opts:["nine reindeer","nine reindeers","eight reindeer"],correct:0},
    {q:"11 = ?",opts:["eleven","twelve","seven"],correct:0},
    {q:"Which is right?",opts:["a red bauble","a bauble red","red a bauble"],correct:0},
    {q:"What colour is snow?",opts:["white","green","gold"],correct:0},
    {type:"type",q:"🎄 The tree is g____.",answers:["green"]},
    {type:"type",q:"🔔🔔🔔 three b____",answers:["bells"]},
   ]},
   {name:"Winter ❄️",qs:[
    {q:"🧣 This is a…",opts:["scarf","hat","glove"],correct:0},
    {q:"You wear them on your hands.",opts:["gloves","a hat","a scarf"],correct:0},
    {q:"☕ It's hot and sweet.",opts:["hot chocolate","snow","a snowflake"],correct:0},
    {q:"Brrr! It's…",opts:["cold","hot","sunny"],correct:0},
    {type:"type",q:"🍪 c o _ k i e s",answers:["cookies"]},
   ]},
   {name:"Christmas phrases 💬",qs:[
    {q:"25 December. You say:",opts:["Merry Christmas!","Happy New Year!","Happy birthday!"],correct:0},
    {q:"1 January. You say:",opts:["Happy New Year!","Merry Christmas!","Good night!"],correct:0},
    {q:"You get a present. You say:",opts:["Thank you!","Here's a present.","What's this?"],correct:0},
    {q:"I want a teddy ___ Christmas.",opts:["for","in","at"],correct:0},
    {q:"I've ___ two presents.",opts:["got","get","is"],correct:0},
    {q:"Have you got a stocking? — Yes, I ___.",opts:["have","am","got"],correct:0},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Read: 'Hi! I'm Kuba. I've got a big Christmas tree. It's green. On my tree there are ten red baubles, lights and a gold star. I want a sleigh for Christmas!' — What colour are the baubles?",opts:["red","gold","green"],correct:0},
    {q:"Same text: How many baubles are there?",opts:["ten","two","twelve"],correct:0},
    {q:"Same text: What does Kuba want for Christmas?",opts:["a sleigh","a star","a tree"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"What's this? It's an angel.",q:"What is it?",opts:["an angel","an elf","a candle"],correct:0},
    {say:"I can see seven white snowmen.",q:"How many snowmen?",opts:["seven","eleven","six"],correct:0},
    {say:"I want a red sleigh for Christmas.",q:"What colour is the sleigh?",opts:["red","green","gold"],correct:0},
    {say:"Here's a present for you. — Thank you! Merry Christmas!",q:"What does the girl say?",opts:["Thank you! Merry Christmas!","Happy New Year!","What's this?"],correct:0},
   ]},
  ]},
 ]};
return XA1_LESSON;})();

const XMAS_A2=(()=>{
/* =====================================================================
   CHRISTMAS LESSON — Kids A2 · "A Snowy Christmas Week" · theme: icy blue & silver
   Getting ready for Christmas (present continuous), Christmas food, there is / there are,
   Christmas in Poland and in the UK (emails between Kasia and Emily), going to for plans,
   Christmas crackers with simple jokes, advent calendar, tree, presents, sacks, untimed final test.
   All texts and characters are our own.
   ===================================================================== */
const XS=s=>`<img class="ffp" alt="" src="data:image/svg+xml;utf8,${encodeURIComponent(s)}">`;
const X_BAUBLE=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="a" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#d6f1ff"/><stop offset=".55" stop-color="#4aa8e8"/><stop offset="1" stop-color="#1b4f8a"/></radialGradient></defs><path d="M32 4v8" stroke="#9aa7b8" stroke-width="2"/><rect x="25" y="10" width="14" height="8" rx="2" fill="#d9dee6" stroke="#8b97a8"/><circle cx="32" cy="39" r="21" fill="url(#a)"/><path d="M13 36 Q32 44 51 36" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="24" cy="30" rx="5" ry="7" fill="#fff" opacity=".5" transform="rotate(30 24 30)"/></svg>`);
const X_GINGER=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="#c47a3a" stroke="#8a4f1f" stroke-width="1.5"><circle cx="32" cy="14" r="10"/><path d="M22 26 h20 l12 8 -4 6 -8 -4 v8 l8 14 -7 4 -9 -12 -9 12 -7 -4 8 -14 v-8 l-8 4 -4 -6z"/></g><g fill="#fff"><circle cx="28" cy="12" r="1.8"/><circle cx="36" cy="12" r="1.8"/></g><path d="M27 17 Q32 21 37 17" stroke="#fff" stroke-width="1.6" fill="none"/><g fill="#4aa8e8"><circle cx="32" cy="31" r="2"/><circle cx="32" cy="38" r="2"/></g></svg>`);
const X_CRACKER=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M2 22 L14 28 V36 L2 42 L7 32Z" fill="#ffd23f" stroke="#b88a00"/><path d="M62 22 L50 28 V36 L62 42 L57 32Z" fill="#ffd23f" stroke="#b88a00"/><rect x="14" y="24" width="36" height="16" rx="4" fill="#e63946" stroke="#8e0b21"/><path d="M20 24 v16 M44 24 v16" stroke="#ffd23f" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="#fff"/></svg>`);
const X_WAFER=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="10" y="14" width="44" height="34" rx="2" fill="#fffbea" stroke="#d9c98f" stroke-width="2"/><rect x="14" y="18" width="36" height="26" fill="none" stroke="#e8dcae" stroke-dasharray="2 2"/><path d="M32 22 v18 M24 28 h16" stroke="#d9c98f" stroke-width="2"/><path d="M48 48 l6 -4 v6z" fill="#fff" stroke="#d9c98f"/></svg>`);
const X_PUD=XS(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><ellipse cx="32" cy="54" rx="24" ry="5" fill="#d9dee6"/><path d="M10 44 Q10 18 32 18 Q54 18 54 44 Q32 52 10 44Z" fill="#6b3a22"/><path d="M12 30 Q20 24 24 30 Q28 24 32 30 Q36 24 40 30 Q44 24 52 30 Q50 20 32 19 Q14 20 12 30Z" fill="#fffaf0"/><circle cx="20" cy="38" r="1.6" fill="#3a2015"/><circle cx="38" cy="42" r="1.6" fill="#3a2015"/><circle cx="46" cy="36" r="1.6" fill="#3a2015"/><path d="M32 18 l-5 -6 M32 18 l5 -6" stroke="#1f7a47" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="17" r="2.5" fill="#e63946"/></svg>`);

const XA2_JOBS=V([["decorate the tree","ubierać choinkę","🎄"],["wrap presents","pakować prezenty","🎁"],["bake cookies","piec ciasteczka","🍪"],["write cards","pisać kartki","✉️"],["sing carols","śpiewać kolędy","🎶"],["build a snowman","lepić bałwana","⛄"],["make a snow angel","robić orła na śniegu","👼"],["go sledging","jeździć na sankach","🛷"],["go ice skating","jeździć na łyżwach","⛸️"],["have a snowball fight","bić się na śnieżki","❄️"]]);
const XA2_FOOD=V([["turkey","indyk","🦃"],["carp","karp","🐟"],["dumplings","pierogi","🥟"],["beetroot soup","barszcz","🍲"],["mince pie","babeczka z bakaliami","🥧"],["gingerbread","piernik","🍪"],["roast potatoes","pieczone ziemniaki","🥔"],["poppy seed cake","makowiec","🍰"],["hot chocolate","gorąca czekolada","☕"],["sweets","słodycze","🍬"]])
 .concat([{en:"Christmas pudding",pl:"pudding świąteczny",emoji:X_PUD},{en:"Christmas wafer",pl:"opłatek",emoji:X_WAFER}]);
const XA2_DAYS=V([["Christmas Eve","Wigilia (24 grudnia)","🌃"],["Christmas Day","Boże Narodzenie (25 grudnia)","🎄"],["Boxing Day","drugi dzień Świąt (26 grudnia)","📦"],["New Year's Eve","Sylwester","🎆"],["the first star","pierwsza gwiazdka","⭐"],["midnight","północ","🕛"],["chimney","komin","🏠"],["fireplace","kominek","🔥"]])
 .concat([{en:"cracker",pl:"cracker (świąteczna strzelająca tuba)",emoji:X_CRACKER},{en:"gingerbread man",pl:"piernikowy ludzik",emoji:X_GINGER},{en:"bauble",pl:"bombka",emoji:X_BAUBLE}]);

const XA2_G1=`<p><b>What are they doing now?</b> 🎄 — Present Continuous</p>
<table class="gtable"><tr><th></th><th>be</th><th>verb + -ing</th></tr>
<tr><td>I</td><td><b>am</b> ('m)</td><td>wrap<b>ping</b> presents.</td></tr>
<tr><td>He / She / It</td><td><b>is</b> ('s)</td><td>bak<b>ing</b> cookies.</td></tr>
<tr><td>We / You / They</td><td><b>are</b> ('re)</td><td>decorat<b>ing</b> the tree.</td></tr>
<tr><td>❌</td><td>isn't / aren't</td><td>She <b>isn't</b> sing<b>ing</b>.</td></tr>
<tr><td>❓</td><td><b>Is</b> he…? <b>Are</b> they…?</td><td>— Yes, he is. / No, they aren't.</td></tr></table>
<p>✏️ Spelling: make → mak<b>ing</b> · wrap → wra<b>pp</b>ing · sit → si<b>tt</b>ing · ski → ski<b>ing</b></p>`;
const XA2_G2=`<p><b>There is / There are</b> 🍽️ — Na stole jest… / są…</p>
<table class="gtable"><tr><th></th><th>one</th><th>two, three…</th></tr>
<tr><td>✅</td><td>There <b>is</b> a carp.</td><td>There <b>are</b> twelve dishes.</td></tr>
<tr><td>❌</td><td>There <b>isn't</b> a turkey.</td><td>There <b>aren't</b> any sweets.</td></tr>
<tr><td>❓</td><td><b>Is there</b> a cake?</td><td><b>Are there any</b> dumplings?</td></tr></table>
<p>💡 <b>some</b> in ✅ sentences: There are <b>some</b> cookies. — <b>any</b> in ❌ and ❓: Are there <b>any</b> cookies?</p>`;
const XA2_G3=`<p><b>going to</b> — plans 🗓️</p>
<table class="gtable"><tr><th></th><th></th><th></th></tr>
<tr><td>I'm</td><td><b>going to</b></td><td>visit my grandma.</td></tr>
<tr><td>We're</td><td><b>going to</b></td><td>go ice skating on Boxing Day.</td></tr>
<tr><td>She isn't</td><td><b>going to</b></td><td>eat carp. 🙅</td></tr>
<tr><td>Are you</td><td><b>going to</b></td><td>sing carols? — Yes, I am.</td></tr></table>
<p>📅 Days: <b>on</b> Christmas Eve · <b>on</b> 25 December · <b>at</b> Christmas · <b>at</b> midnight · <b>in</b> December</p>`;

const XA2_LESSON={id:"xmas-a2",title:"A Snowy Christmas Week",emoji:"❄️",num:"2",
 intro:"What is everybody doing to get ready for Christmas? Christmas food, Christmas Eve in Poland and Christmas Day in the UK, Kasia's and Emily's emails, crackers with jokes, an advent calendar and lots of snowy games — and a long test at the end. There's no time limit.",
 bonus:XA2_JOBS.concat(XA2_FOOD.slice(0,10)),
 zones:[
  /* ===== PART 1 — GETTING READY ===== */
  {type:"cards",label:"Getting ready",title:"Getting ready for Christmas 🎄🎁",cards:XA2_JOBS},
  {type:"find",label:"Find it",cards:XA2_JOBS,rounds:10,title:"What's the activity? 🔎"},
  {type:"grammar",label:"Present Continuous",title:"Mum is wrapping presents! 🎁",html:XA2_G1},
  {type:"fill",label:"am, is or are?",tag:"PRESENT CONTINUOUS",items:[
   {before:"Dad",blank:"is",after:"decorating the tree.",bank:["is","are","am"],emoji:"🎄"},
   {before:"We",blank:"are",after:"baking gingerbread cookies.",bank:["are","is","am"],emoji:"🍪"},
   {before:"I",blank:"am",after:"writing Christmas cards.",bank:["am","is","are"],emoji:"✉️"},
   {before:"The children",blank:"are",after:"building a snowman.",bank:["are","is","am"],emoji:"⛄"},
   {before:"Grandma",blank:"isn't",after:"sleeping. She's cooking!",bank:["isn't","aren't","not"],emoji:"👵"},
   {before:"",blank:"Are",after:"you wrapping my present?",bank:["Are","Is","Do"],emoji:"🎁"},
   {before:"Look! It",blank:"is",after:"snowing!",bank:["is","are","does"],emoji:"🌨️"},
   {before:"Tom and Ola",blank:"aren't",after:"skating. They're sledging.",bank:["aren't","isn't","don't"],emoji:"🛷"},
  ]},
  {type:"gifts",label:"Who's doing what?",title:"Guess the activity 🎁",sub:"Read the clues. What is the family doing? A wrong guess opens the next clue.",article:false,
   choices:[["decorate the tree","🎄"],["wrap presents","🎁"],["bake cookies","🍪"],["write cards","✉️"],["sing carols","🎶"],["build a snowman","⛄"],["go sledging","🛷"],["go ice skating","⛸️"]],rounds:[
   {a:"bake cookies",clues:["They're in the kitchen.","They're using flour, sugar and butter.","Mmm! The kitchen smells of gingerbread."]},
   {a:"wrap presents",clues:["They're using paper and scissors.","They're hiding something from their brother.","Now they're putting a bow on top. 🎀"]},
   {a:"go ice skating",clues:["They're outside and it's very cold.","They're wearing special boots.","They're moving on the ice — careful!"]},
   {a:"sing carols",clues:["They're standing at a neighbour's door.","They're holding a candle.","Listen: ‘Silent night, holy night…’ 🎶"]},
   {a:"decorate the tree",clues:["They're in the living room.","They're opening a box of baubles.","Dad is putting the star on the top."]},
   {a:"go sledging",clues:["They're on a hill.","There's a lot of snow.","Wheee! They're going down very fast!"]},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"My brother is wrapping presents in his room.",pl:"Mój brat pakuje prezenty w swoim pokoju."},
   {s:"We are decorating the Christmas tree.",pl:"Ubieramy choinkę."},
   {s:"Is Grandpa baking gingerbread?",pl:"Czy dziadek piecze piernik?"},
   {s:"They aren't sledging because there isn't any snow.",pl:"Nie jeżdżą na sankach, bo nie ma śniegu."},
   {s:"Listen! The children are singing carols.",pl:"Posłuchaj! Dzieci śpiewają kolędy."},
  ]},
  {type:"errors",label:"Find the mistake",items:[
   {s:"Mum are baking cookies.",wrong:1,ok:"Mum is baking cookies."},
   {s:"I am wraping presents.",wrong:2,ok:"I am wrapping presents."},
   {s:"Look! It snowing!",wrong:1,ok:"Look! It's snowing!"},
   {s:"Are they build a snowman?",wrong:2,ok:"Are they building a snowman?"},
   {s:"We is singing carols.",wrong:1,ok:"We are singing carols."},
   {s:"She is makeing a snow angel.",wrong:2,ok:"She is making a snow angel."},
  ]},

  /* ===== PART 2 — CHRISTMAS FOOD ===== */
  {type:"cards",label:"Christmas food",title:"Christmas food 🦃🥟",cards:XA2_FOOD},
  {type:"sort",label:"Poland or the UK?",title:"Christmas dinner: Poland or the UK? 🇵🇱🇬🇧",sub:"Where do people usually eat it for the big Christmas dinner? Put it in the right sack.",say:true,
   bins:[{n:"Christmas Eve in Poland",e:"🇵🇱"},{n:"Christmas Day in the UK",e:"🇬🇧"}],items:[
   ["carp",0,"Many Polish families eat carp on Christmas Eve."],["dumplings",0,"Pierogi with cabbage and mushrooms!"],["beetroot soup",0,"Barszcz — red soup, often with little dumplings."],["poppy seed cake",0,"Makowiec is a Polish Christmas cake."],["Christmas wafer",0,"Polish families share opłatek before dinner."],
   ["turkey",1,"Turkey is the big Christmas Day dinner in the UK."],["roast potatoes",1,"Crispy roast potatoes with the turkey."],["mince pie",1,"Small sweet pies with dried fruit inside."],["Christmas pudding",1,"A dark pudding — sometimes on fire! 🔥"],["cracker",1,"Not food — but every British Christmas table has crackers!"]]},
  {type:"grammar",label:"There is / There are",title:"There are twelve dishes on the table 🍽️",html:XA2_G2},
  {type:"tf",label:"Look at the table",title:"The Christmas Eve table 🌃",sub:"Read: On the table there is a white tablecloth and there is some hay under it. There are twelve dishes: there is beetroot soup, there are some dumplings and there is a big carp. There isn't any meat. There are some candles, but there aren't any crackers. There is one extra plate for a guest.",tag:"THERE IS / THERE ARE",labels:["True","False"],items:[
   {text:"There is a white tablecloth on the table.",answer:0},{text:"There are ten dishes.",answer:1},
   {text:"There is some meat.",answer:1},{text:"There are some dumplings.",answer:0},
   {text:"There aren't any candles.",answer:1},{text:"There are some crackers.",answer:1},
   {text:"There is an extra plate.",answer:0},{text:"There is some hay under the tablecloth.",answer:0},
  ]},
  {type:"fill",label:"is, are, some, any",tag:"THERE IS / ARE",items:[
   {before:"There",blank:"is",after:"a big turkey on the table.",bank:["is","are"],emoji:"🦃"},
   {before:"There",blank:"are",after:"some mince pies in the kitchen.",bank:["are","is"],emoji:"🥧"},
   {before:"Are there",blank:"any",after:"sweets in my stocking?",bank:["any","some","a"],emoji:"🍬"},
   {before:"There aren't",blank:"any",after:"crackers this year. 😢",bank:["any","some","an"],emoji:"💥"},
   {before:"There are",blank:"some",after:"presents under the tree!",bank:["some","any","a"],emoji:"🎁"},
   {before:"",blank:"Is",after:"there a star on the tree? — Yes, there is.",bank:["Is","Are","Does"],emoji:"⭐"},
   {before:"How many dishes",blank:"are",after:"there? — Twelve!",bank:["are","is","be"],emoji:"🍽️"},
  ]},
  {type:"memory",label:"Memory",pairs:memOf(XA2_FOOD.filter(c=>!/^<img/.test(c.emoji)).slice(0,8))},
  {type:"spell",label:"Spell it",words:WL([["turkey","🦃"],["carp","🐟"],["dumplings","🥟"],["sweets","🍬"],["gingerbread","🍪"],["chimney","🏠"],["midnight","🕛"],["snowball","❄️"]])},

  /* ===== PART 3 — CHRISTMAS IN POLAND AND THE UK ===== */
  {type:"cards",label:"Special days",title:"Special days and things 🌃🎆",cards:XA2_DAYS},
  {type:"reading",label:"Read: two emails",title:"Kasia and Emily write emails ✉️",paras:[
   "<b>From: Kasia (Kraków) · To: Emily (London)</b>",
   "Hi Emily! It's 24 December — <b>Christmas Eve</b> — and I'm writing to you from my bedroom. Downstairs everybody is busy. Mum is cooking <b>beetroot soup</b> and Grandma is making <b>dumplings</b>. My little brother Antek is standing at the window. He's looking for <b>the first star</b> in the sky, because in Poland we can't start dinner before we see it!",
   "Before dinner we share the <b>Christmas wafer</b> — <i>opłatek</i> — and we say nice things to each other. There are twelve dishes on the table and there's always one extra plate for a guest. After dinner we open our presents under the tree. At <b>midnight</b> Grandma and Dad are going to go to church. What about you? Love, Kasia ❄️",
   "<b>From: Emily (London) · To: Kasia (Kraków)</b>",
   "Hi Kasia! Wow, presents on Christmas Eve! Here in the UK children open their presents in the morning on <b>Christmas Day</b>. Father Christmas comes down the <b>chimney</b> at night and puts presents in our stockings. We leave a <b>mince pie</b> for him and a carrot for his reindeer! 🥕",
   "Right now I'm sitting by the <b>fireplace</b> and my dad is wrapping presents in the kitchen (I can hear the paper!). Tomorrow we're going to have <b>turkey</b> and roast potatoes, and we're going to pull <b>crackers</b> and wear silly paper hats. Then on <b>Boxing Day</b> we're going to go ice skating. Merry Christmas! Emily 🎄",
  ]},
  {type:"tf",label:"True, false or doesn't say?",labels:["True ✅","False ❌","Doesn't say ❔"],title:"Read the emails again",tag:"READING",items:[
   {text:"Kasia is writing on Christmas Eve.",answer:0},{text:"Kasia's mum is making dumplings.",answer:1},
   {text:"Antek is looking for the first star.",answer:0},{text:"In Poland Kasia opens her presents in the morning on 25 December.",answer:1},
   {text:"Kasia's family is going to go to church at midnight.",answer:0},{text:"Emily opens her presents on Christmas Day.",answer:0},
   {text:"Emily leaves a carrot for the reindeer.",answer:0},{text:"Emily's dad is wrapping presents in the living room.",answer:1},
   {text:"Emily's grandma lives in London.",answer:2},
  ]},
  {type:"quiz",label:"Emails quiz",tag:"READING",qs:[
   {q:"Why is Antek at the window?",opts:["He's looking for the first star.","He's waiting for Father Christmas.","He's watching the snow."],correct:0},
   {q:"What do Polish families share before dinner?",opts:["the Christmas wafer","crackers","mince pies"],correct:0},
   {q:"Why is there an extra plate?",opts:["for a guest","for Father Christmas","for the cat"],correct:0},
   {q:"How does Father Christmas come into Emily's house?",opts:["down the chimney","through the window","through the door"],correct:0},
   {q:"What is Emily's family going to do on Boxing Day?",opts:["go ice skating","eat carp","go to church"],correct:0},
  ]},
  {type:"grammar",label:"going to",title:"We're going to go ice skating! ⛸️",html:XA2_G3},
  {type:"advent",label:"Advent calendar",title:"Advent calendar 🗓️",sub:"Tap a door, answer the question and open all 24 doors!",doors:[
   {q:"24 December is…",opts:["Christmas Eve","Christmas Day","Boxing Day"],pic:"🌃",show:"Christmas Eve"},
   {q:"26 December in the UK is…",opts:["Boxing Day","Christmas Eve","New Year's Eve"],pic:"📦",show:"Boxing Day"},
   {q:"31 December is…",opts:["New Year's Eve","Christmas Eve","Boxing Day"],pic:"🎆",show:"New Year's Eve"},
   {q:"We're going to sing carols ___ Christmas Eve.",opts:["on","in","at"],pic:"🎶"},
   {q:"Santa comes ___ midnight.",opts:["at","on","in"],pic:"🕛"},
   {q:"My birthday is ___ December too!",opts:["in","on","at"],pic:"🎂"},
   {q:"I'm ___ to visit my cousins.",opts:["going","go","goes"],pic:"🚗"},
   {q:"___ you going to make a snowman?",opts:["Are","Is","Do"],pic:"⛄"},
   {q:"She ___ going to eat carp. She doesn't like fish.",opts:["isn't","aren't","don't"],pic:"🐟"},
   {q:"Look! Grandpa ___ dancing!",opts:["is","are","am"],pic:"💃"},
   {q:"They ___ having a snowball fight.",opts:["are","is","am"],pic:"❄️"},
   {q:"run → ?",opts:["running","runing","runeing"],pic:"🏃"},
   {q:"make → ?",opts:["making","makeing","makking"],pic:"👼"},
   {q:"There ___ twelve dishes on the table.",opts:["are","is","be"],pic:"🍽️"},
   {q:"There isn't ___ snow this year.",opts:["any","some","a"],pic:"🌨️"},
   {q:"🦃 In the UK people eat ___ on Christmas Day.",opts:["turkey","carp","dumplings"],pic:"🦃",show:"turkey"},
   {q:"🥟 What are these?",opts:["dumplings","mince pies","sweets"],pic:"🥟"},
   {q:"🍲 Red Polish Christmas soup is…",opts:["beetroot soup","tomato soup","pea soup"],pic:"🍲",show:"beetroot soup"},
   {q:"Father Christmas comes down the…",opts:["chimney","fireplace","stocking"],pic:"🏠",show:"chimney"},
   {q:"⛸️ What are they doing?",opts:["They're ice skating.","They're sledging.","They're skiing."],pic:"⛸️",show:"ice skating"},
   {q:"✉️ What is she doing?",opts:["She's writing a card.","She's baking a cake.","She's singing."],pic:"✉️",show:"writing cards"},
   {q:"Thank you for my present! — You're…",opts:["welcome!","welcome to!","Christmas!"],pic:"🙏",show:"You're welcome!"},
   {q:"Happy New Year! — Happy New Year to you ___!",opts:["too","two","to"],pic:"🎆",show:"too"},
   {q:"The first ___ in the sky starts Christmas Eve dinner in Poland.",opts:["star","snowflake","plane"],pic:"⭐",show:"the first star"},
  ]},
  {type:"build",label:"Plans",items:[
   {s:"We are going to visit Grandma on Christmas Day.",pl:"W Boże Narodzenie odwiedzimy babcię."},
   {s:"I'm going to wear my new scarf.",pl:"Założę mój nowy szalik."},
   {s:"Are you going to go sledging on Boxing Day?",pl:"Pojedziesz na sanki w drugi dzień Świąt?"},
   {s:"My sister isn't going to eat carp.",pl:"Moja siostra nie będzie jeść karpia."},
  ]},

  /* ===== PART 4 — CRACKERS, JOKES AND CAROLS ===== */
  {type:"cracker",label:"Crackers",title:"Pull a Christmas cracker! 💥",sub:"In the UK every cracker has a paper hat, a little toy and a joke. Pull the cracker and find the answer to the joke!",items:[
   {q:"What do snowmen eat for breakfast?",a:["Snowflakes!","Carrots!","Pizza!"],why:"Snowflakes are like cornflakes — the breakfast you eat with milk. Snow + flakes = snowflakes!"},
   {q:"What do you call a reindeer with no eyes?",a:["No idea! (no-eye deer)","A sleepy reindeer!","Rudolph!"],why:"“No idea” sounds like “no-eye deer” — a deer with no eyes!"},
   {q:"Why is Santa so good at karate?",a:["Because he has a black belt!","Because he's very old!","Because he eats cookies!"],why:"Santa's belt is black. In karate, the best fighters have a black belt."},
   {q:"What do elves learn at school?",a:["The elf-abet!","Maths!","Snowmen!"],why:"“Elf-abet” sounds like “alphabet” — A, B, C…"},
   {q:"What falls but never gets hurt?",a:["Snow!","Santa!","A present!"],why:"Snow falls from the sky, but it can't get hurt. “Fall” has two meanings here."},
   {q:"What's a snowman's favourite drink?",a:["Iced tea!","Hot chocolate!","Orange juice!"],why:"A snowman likes cold things, so he drinks iced (very cold) tea — not hot chocolate!"},
  ]},
  {type:"dialogue",label:"At the Christmas table",title:"Christmas Day at Emily's house 🎄🇬🇧",sub:"Emily's family is having Christmas dinner. Tap 🔊 for a line or ▶ for all of them. Find the present continuous!",
   cast:{"Emily":"👧","Dad":"👨","Mum":"👩","Grandad":"👴","Max":"🐶"},lines:[
   ["Mum","Dinner is ready! Is everybody sitting at the table?"],
   ["Emily","Yes! Grandad, why are you wearing two paper hats?"],
   ["Grandad","Because I pulled two crackers! Look, there's a joke inside."],
   ["Dad","Hmm… where's Max? What's he doing?"],
   ["Emily","He's sitting under the table. I think he's waiting for some turkey!"],
   ["Mum","Can you pass the roast potatoes, please?"],
   ["Dad","Here you are. Are there any more mince pies?"],
   ["Mum","Yes, there are some in the kitchen. But we're going to have Christmas pudding first."],
   ["Grandad","Listen! The neighbours are singing carols outside."],
   ["Emily","Can we go and sing with them? Please?"],
   ["Mum","After the pudding! And then we're going to watch a film."],
   ["Emily","This is the best Christmas ever! Merry Christmas, everybody!"],
  ]},
  {type:"quiz",label:"Dialogue check",tag:"LISTENING",qs:[
   {q:"Why has Grandad got two paper hats?",opts:["He pulled two crackers.","It's his birthday.","Emily gave him one."],correct:0},
   {q:"Where is Max?",opts:["under the table","in the kitchen","in the garden"],correct:0},
   {q:"What is Max waiting for?",opts:["some turkey","a mince pie","a carol"],correct:0},
   {q:"Where are the mince pies?",opts:["in the kitchen","on the table","under the tree"],correct:0},
   {q:"What are the neighbours doing?",opts:["singing carols","pulling crackers","watching a film"],correct:0},
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"They're decorating the tree.",options:["They're decorating the tree.","They decorated the tree.","They're decorating a tree house."],correct:0},
   {word:"Are there any mince pies?",options:["Are there any mince pies?","Is there a mince pie?","Are there many pies?"],correct:0},
   {word:"We're going to go sledging.",options:["We're going to go sledging.","We're going sledging now.","We went sledging."],correct:0},
   {word:"on Christmas Eve",options:["on Christmas Eve","in Christmas Eve","on Christmas Day"],correct:0},
   {word:"Boxing Day",options:["Boxing Day","Boxes Day","Box in the day"],correct:0},
   {word:"It's snowing!",options:["It's snowing!","It's showing!","It's slowing!"],correct:0},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"We're decorating the Christmas tree.",emoji:"🎄",pl:"Ubieramy choinkę."},
   {en:"Are there any sweets in my stocking?",emoji:"🍬",pl:"Czy są jakieś słodycze w mojej skarpecie?"},
   {en:"I'm going to visit my grandma on Christmas Day.",emoji:"👵",pl:"W Boże Narodzenie odwiedzę babcię."},
   {en:"Thank you for the present. — You're welcome!",emoji:"🎁",pl:"Dziękuję za prezent. — Nie ma za co!"},
   {en:"Merry Christmas and a Happy New Year!",emoji:"🎆",pl:"Wesołych Świąt i Szczęśliwego Nowego Roku!"},
  ]},

  /* ===== PART 5 — WRITE AND PLAY ===== */
  {type:"tree",label:"Decorate the tree",title:"Decorate the tree 🎄",sub:"Every right bauble goes on the tree. Can you light the star?",items:[
   {q:"Dad ___ wrapping presents.",opts:["is","are","am"],full:"Dad is wrapping presents."},
   {q:"We ___ going to go skating.",opts:["are","is","be"],full:"We are going to go skating."},
   {q:"There ___ some sweets in my stocking.",opts:["are","is","be"],full:"There are some sweets in my stocking."},
   {q:"Are there ___ dumplings?",opts:["any","some","a"],full:"Are there any dumplings?"},
   {q:"swim → ?",opts:["swimming","swiming","swimeing"]},
   {q:"___ Christmas Eve",opts:["on","in","at"],full:"on Christmas Eve"},
   {q:"___ midnight",opts:["at","on","in"],full:"at midnight"},
   {q:"🦃 What is it?",opts:["a turkey","a carp","a cake"]},
   {q:"26 December in the UK:",opts:["Boxing Day","Christmas Eve","New Year's Day"]},
   {q:"Is she singing? — No, she ___.",opts:["isn't","doesn't","not"],full:"No, she isn't."},
   {q:"They ___ eating carp. They don't like fish.",opts:["aren't","isn't","don't"],full:"They aren't eating carp."},
   {q:"Thank you! — You're ___!",opts:["welcome","welcomes","welcoming"],full:"You're welcome!"},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["carp","dumplings","beetroot soup","sledging"],odd:3,why:"Sledging is an activity — the others are Polish Christmas Eve food."},
   {opts:["Christmas Eve","Boxing Day","New Year's Eve","fireplace"],odd:3,why:"A fireplace is a thing in a house, not a day."},
   {opts:["wrapping","baking","snowing","presents"],odd:3,why:"'Presents' is a noun, not an -ing verb."},
   {opts:["skating","sledging","skiing","sleeping"],odd:3,why:"You don't do sleeping on the snow — the others are winter sports."},
   {opts:["turkey","mince pie","Christmas pudding","carp"],odd:3,why:"Carp is from the Polish Christmas Eve dinner; the others are British Christmas Day food."},
  ]},
  {type:"writing",label:"My Christmas email",title:"✍️ An email to Emily",sub:"Write an email to Emily about Christmas in your home (min. 40 words). What is your family doing now? What's on the table? What are you going to do on Christmas Day?",
   starters:["Hi Emily!","Right now my mum is … and my dad is … .","On Christmas Eve there are … on our table.","On Christmas Day we're going to … .","What are you going to do on Boxing Day?","Merry Christmas! Love, …"],min:40},
  {type:"move",label:"Christmas at home",items:[
   {emoji:"👀",text:"Look around your home now. Say three sentences: My mum is… My brother is… The cat is…"},
   {emoji:"🍽️",text:"At dinner, say what's on the table: There is a… There are some… There aren't any…"},
   {emoji:"💥",text:"Tell a cracker joke to your family in English. Do they understand it? Explain it in Polish!"},
   {emoji:"🗓️",text:"Make a plan for the holidays: write three sentences with going to and put them on the fridge."},
  ]},
  {type:"wordle",label:"Wordle",words:WL([["carol","🎶"],["sweet","🍬"],["skate","⛸️"],["gifts","🎁"],["frost","🥶"],["angel","👼"],["candy","🍬"],["bells","🔔"]])},
  {type:"wheel",label:"Fortune Wheel",items:XA2_JOBS.concat(XA2_FOOD.filter(c=>!/^<img/.test(c.emoji)).slice(0,8))},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Tap 🐢 to hear the sentence slowly.",items:[
   {en:"Mum is wrapping presents."},{en:"We are decorating the tree."},{en:"Is it snowing?"},{en:"There are twelve dishes."},
   {en:"Are there any dumplings?"},{en:"I'm going to go ice skating."},{en:"See you on Boxing Day!"},{en:"Merry Christmas and a Happy New Year!"},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"xa2-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Tata ubiera choinkę.",answers:["Dad is decorating the tree","Dad is decorating the Christmas tree","Dad's decorating the tree","Dad's decorating the Christmas tree"]},
   {prompt:"Pada śnieg!",answers:["It's snowing","It is snowing","It's snowing!"]},
   {prompt:"Na stole jest dwanaście potraw.",answers:["There are twelve dishes on the table","There are 12 dishes on the table"]},
   {prompt:"Czy są jakieś pierogi?",answers:["Are there any dumplings","Are there any dumplings?"]},
   {prompt:"W Wigilię będziemy śpiewać kolędy.",answers:["We're going to sing carols on Christmas Eve","We are going to sing carols on Christmas Eve","On Christmas Eve we're going to sing carols","On Christmas Eve we are going to sing carols"]},
   {prompt:"Dziękuję za prezent!",answers:["Thank you for the present","Thanks for the present","Thank you for my present"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"A Snowy Christmas Week — final test 📝❄️",minutes:20,untimed:true,sections:[
   {name:"Getting ready 🎄",qs:[
    {q:"🎁 They're ___ presents.",opts:["wrapping","baking","building"],correct:0},
    {q:"⛄ We're ___ a snowman.",opts:["building","singing","writing"],correct:0},
    {q:"🎶 The children are singing…",opts:["carols","cards","cookies"],correct:0},
    {q:"🛷 They're going…",opts:["sledging","skating","swimming"],correct:0},
    {type:"type",q:"🍪 We're b_____ cookies.",answers:["baking"]},
   ]},
   {name:"Present Continuous ⏳",qs:[
    {q:"Mum ___ cooking dinner.",opts:["is","are","am"],correct:0},
    {q:"I ___ writing cards.",opts:["am","is","are"],correct:0},
    {q:"___ they decorating the tree?",opts:["Are","Is","Do"],correct:0},
    {q:"Is Dad sleeping? — No, he ___.",opts:["isn't","doesn't","aren't"],correct:0},
    {q:"Which spelling is right?",opts:["wrapping","wraping","wrappeing"],correct:0},
    {q:"Which sentence is right?",opts:["Look! It's snowing!","Look! It snowing!","Look! It snows now!"],correct:0},
    {type:"type",q:"sit → s_______",answers:["sitting"]},
   ]},
   {name:"Christmas food 🍽️",qs:[
    {q:"🦃 This is a…",opts:["turkey","carp","pudding"],correct:0},
    {q:"🥟 These are…",opts:["dumplings","mince pies","sweets"],correct:0},
    {q:"Many Polish families eat this fish on Christmas Eve.",opts:["carp","turkey","chicken"],correct:0},
    {q:"Small British pies with dried fruit inside:",opts:["mince pies","dumplings","gingerbread"],correct:0},
    {type:"type",q:"🍲 red Polish soup: b_______ soup",answers:["beetroot"]},
   ]},
   {name:"There is / are 🧺",qs:[
    {q:"There ___ some presents under the tree.",opts:["are","is","am"],correct:0},
    {q:"There ___ a star on the top.",opts:["is","are","be"],correct:0},
    {q:"Are there ___ crackers?",opts:["any","some","a"],correct:0},
    {q:"There aren't ___ sweets left. 😢",opts:["any","some","no"],correct:0},
    {q:"Is there a turkey? — No, there ___.",opts:["isn't","aren't","doesn't"],correct:0},
   ]},
   {name:"Days & going to 🗓️",qs:[
    {q:"24 December:",opts:["Christmas Eve","Christmas Day","Boxing Day"],correct:0},
    {q:"26 December in the UK:",opts:["Boxing Day","New Year's Eve","Christmas Eve"],correct:0},
    {q:"___ Christmas Eve",opts:["on","in","at"],correct:0},
    {q:"___ midnight",opts:["at","on","in"],correct:0},
    {q:"We ___ going to visit Grandma.",opts:["are","is","am"],correct:0},
    {q:"She isn't going ___ eat carp.",opts:["to","for","—"],correct:0},
    {type:"type",q:"I'm going to g_ skating on Boxing Day.",answers:["go"]},
   ]},
   {name:"Traditions 🇵🇱🇬🇧",qs:[
    {q:"In Poland, dinner on Christmas Eve starts when you see…",opts:["the first star","Father Christmas","the snow"],correct:0},
    {q:"In Poland, the extra plate is for…",opts:["a guest","the dog","Father Christmas"],correct:0},
    {q:"British children open their presents…",opts:["on the morning of Christmas Day","on Christmas Eve","on Boxing Day"],correct:0},
    {q:"Father Christmas comes into the house…",opts:["down the chimney","through the window","by car"],correct:0},
    {q:"In a cracker you find a paper hat, a toy and…",opts:["a joke","a mince pie","a carol"],correct:0},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Read: 'Hi! I'm Bartek. It's Christmas Eve and it's snowing! My sister is decorating the tree and my dad is cooking carp. There are some dumplings on the table, but there isn't any soup yet. Tomorrow we're going to go sledging with our cousins.' — What is Bartek's dad doing?",opts:["cooking carp","decorating the tree","making soup"],correct:0},
    {q:"Same text: What isn't on the table yet?",opts:["soup","dumplings","carp"],correct:0},
    {q:"Same text: What are they going to do tomorrow?",opts:["go sledging","go ice skating","sing carols"],correct:0},
    {q:"Same text: What's the weather like?",opts:["It's snowing.","It's sunny.","It's raining."],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Look! Grandpa is wearing a paper hat and he's singing!",q:"What is Grandpa doing?",opts:["singing","sleeping","cooking"],correct:0},
    {say:"There are eleven presents under the tree, but there aren't any for the dog.",q:"How many presents are there?",opts:["eleven","seven","twelve"],correct:0},
    {say:"On Boxing Day we're going to go ice skating in the park.",q:"Where are they going to skate?",opts:["in the park","at school","in the garden"],correct:0},
    {say:"Are there any mince pies? — Yes, there are some in the kitchen.",q:"Where are the mince pies?",opts:["in the kitchen","on the table","in a stocking"],correct:0},
   ]},
  ]},
 ]};
return XA2_LESSON;})();

const XMAS_B1=(()=>{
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
   {before:"I'm studying in Spain this year and I feel a bit",blank:"homesick",after:"at Christmas.",bank:["homesick","crowded","generous"],emoji:"🏠"},
   {before:"Cooking for twelve people is very",blank:"stressful",after:"!",bank:["stressful","crowded","homesick"],emoji:"😵"},
   {before:"After the party we were completely",blank:"exhausted",after:"and slept until noon.",bank:["exhausted","generous","crowded"],emoji:"😴"},
  ]},

  /* ===== PART 2 — PHRASAL VERBS ===== */
  {type:"cards",label:"Phrasal verbs",title:"Phrasal verbs for the festive season 🎄",cards:XB1_PV},
  {type:"grammar",label:"Phrasal verbs",title:"We put up the tree — we take it down",html:XB1_G3},
  {type:"tree",label:"Decorate the tree",title:"Decorate the tree with phrasal verbs 🎄",sub:"Choose the right particle or verb. Every right answer hangs a bauble!",items:[
   {q:"When do you usually put ___ your Christmas tree?",opts:["up","on","out"],full:"When do you usually put up your Christmas tree?"},
   {q:"We always take the decorations ___ on 6 January.",opts:["down","up","over"],full:"We always take the decorations down on 6 January."},
   {q:"Oh no, we've run ___ of sticky tape!",opts:["out","off","away"],full:"Oh no, we've run out of sticky tape!"},
   {q:"I'm really looking forward ___ the holidays.",opts:["to","for","at"],full:"I'm really looking forward to the holidays."},
   {q:"I'm looking forward to ___ my cousins.",opts:["seeing","see","saw"],full:"I'm looking forward to seeing my cousins."},
   {q:"The whole family ___ together on Christmas Eve.",opts:["gets","puts","takes"],full:"The whole family gets together on Christmas Eve."},
   {q:"The kids stayed ___ until midnight.",opts:["up","down","through"],full:"The kids stayed up until midnight."},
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
   {before:"The children",blank:"were singing",after:"carols when Father Christmas arrived.",bank:["were singing","was singing","are singing"],emoji:"🎶"},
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
  {type:"tf",label:"True, false or doesn't say?",labels:["True ✅","False ❌","Doesn't say ❔"],title:"Ola and Sam's memories",tag:"LISTENING",items:[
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
   {q:"Let's put ___ the Christmas lights outside tonight.",opts:["up","off","over"],pic:"💡"},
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
return XB1_LESSON;})();

const XMAS_B2=(()=>{
/* =====================================================================
   CHRISTMAS LESSON — Teens & Adults B2 · "Christmas: Magic or Madness?" · theme: winter berry & silver
   Festive collocations, winter idioms, myths and facts about Christmas history (passive reporting
   structures), wishes and regrets + third conditional (Boxing Day regrets), the cost of Christmas
   (discourse markers, opinion essay), a flatmates' argument about regifting, crackers with harder puns,
   advent calendar, sacks, tree, presents, long untimed final test.
   All texts and characters are our own.
   ===================================================================== */
const XB2_COL=V([["the festive season","okres świąteczny","🎄"],["exchange gifts","wymieniać się prezentami","🔁"],["splash out on sth","zaszaleć (wydać dużo) na coś","💸"],["overindulge","przesadzić (z jedzeniem, piciem)","🍰"],["regift","przekazać dalej otrzymany prezent","🎁"],["the January sales","styczniowe wyprzedaże","🏷️"],["a white Christmas","białe Święta","🌨️"],["the Christmas spirit","świąteczny nastrój, duch Świąt","✨"],["peace and goodwill","pokój i życzliwość","🕊️"],["a Christmas bonus","świąteczna premia","💶"],["deck the halls","przystroić dom (na Święta)","🎀"],["family gathering","spotkanie rodzinne","👨‍👩‍👧‍👦"]]);
const XB2_ID=V([["be snowed under","być zawalonym pracą","📚"],["break the ice","przełamać lody","🧊"],["be on thin ice","stąpać po cienkim lodzie","⚠️"],["the tip of the iceberg","wierzchołek góry lodowej","🏔️"],["get cold feet","stchórzyć, mieć pietra","🥶"],["put sth on ice","odłożyć coś na później","⏸️"],["snowball","szybko narastać (jak kula śniegowa)","⚪"],["leave sb out in the cold","pominąć, wykluczyć kogoś","🚪"],["a Scrooge","sknera","😠"],["It's the thought that counts.","Liczą się dobre chęci.","💭"],["like turkeys voting for Christmas","działać na własną szkodę","🦃"],["all my Christmases have come at once","to jak spełnienie wszystkich marzeń naraz","🤩"]]);

const XB2_G1=`<p><b>Reporting what people believe</b> — passive structures 📰</p>
<table class="gtable"><tr><th>structure</th><th>example</th></tr>
<tr><td><b>It is said / believed / thought that</b> + clause</td><td><i>It is often claimed that</i> a soft-drinks company invented the red Santa.</td></tr>
<tr><td>subject + <b>is said / believed to</b> + infinitive</td><td>Mistletoe <i>was believed to</i> bring good luck.</td></tr>
<tr><td>subject + <b>is thought to have</b> + past participle</td><td>The first crackers <i>are thought to have been</i> sold in the 1840s.</td></tr></table>
<p>💡 Use <b>to have + past participle</b> when the belief is now and the action was in the past: <i>He <b>is said to have invented</b> the cracker.</i></p>`;
const XB2_G2=`<p><b>Wishes, regrets and the third conditional</b> 😩</p>
<table class="gtable"><tr><th>meaning</th><th>structure</th><th>example</th></tr>
<tr><td>regret about the past</td><td><b>I wish / If only</b> + past perfect</td><td>I wish I <b>hadn't eaten</b> that fourth mince pie.</td></tr>
<tr><td>wish about now</td><td><b>I wish</b> + past simple</td><td>I wish it <b>was</b> (were) Christmas every day.</td></tr>
<tr><td>annoying habit</td><td><b>I wish</b> + would</td><td>I wish my uncle <b>wouldn't talk</b> about politics.</td></tr>
<tr><td>imaginary past</td><td><b>If</b> + past perfect, <b>would have</b> + p.p.</td><td>If we <b>had booked</b> earlier, we <b>would have got</b> a cheaper flight.</td></tr></table>
<p>⚠️ No <i>would</i> in the if-clause: <s>If I would have known</s> → If I <b>had known</b>…</p>`;
const XB2_G3=`<p><b>Linking ideas in an opinion essay</b> 🖊️</p>
<table class="gtable"><tr><th>purpose</th><th>linkers</th></tr>
<tr><td>adding</td><td>Moreover, … · What is more, … · Not only … but also …</td></tr>
<tr><td>contrast</td><td>However, … · Nevertheless, … · Although / Even though … · Whereas …</td></tr>
<tr><td>conceding</td><td>Admittedly, … · It is true that …, but …</td></tr>
<tr><td>cause / result</td><td>Due to (+ noun) · As a result, … · Consequently, …</td></tr>
<tr><td>concluding</td><td>All things considered, … · On balance, … · To sum up, …</td></tr></table>
<p>💡 <b>Despite / In spite of</b> + noun or -ing: <i>Despite <b>the cost</b>, … / Despite <b>spending</b> a fortune, …</i></p>`;

const XB2_LESSON={id:"xmas-b2",title:"Christmas: Magic or Madness?",emoji:"✨",num:"4",
 intro:"Festive collocations and winter idioms, the myths and facts behind Christmas traditions, Boxing Day regrets with wishes and the third conditional, the real cost of Christmas, a heated debate about regifting, cracker puns and an opinion essay — ending with a long final test. There's no time limit.",
 bonus:XB2_COL.concat(XB2_ID.slice(0,8)),
 zones:[
  /* ===== PART 1 — FESTIVE COLLOCATIONS ===== */
  {type:"cards",label:"Collocations",title:"Festive collocations ✨",cards:XB2_COL},
  {type:"fill",label:"Use the collocations",tag:"COLLOCATIONS",items:[
   {before:"We decided to",blank:"splash out on",after:"a weekend in Vienna instead of buying lots of small presents.",bank:["splash out on","overindulge","regift"],emoji:"💸"},
   {before:"Everyone tends to",blank:"overindulge",after:"over Christmas, and then joins a gym in January.",bank:["overindulge","exchange gifts","deck the halls"],emoji:"🍰"},
   {before:"She",blank:"regifted",after:"the scented candle she got from her boss — to her boss's sister.",bank:["regifted","splashed out","exchanged"],emoji:"🕯️"},
   {before:"I never buy clothes in December; I wait for the",blank:"January sales",after:".",bank:["January sales","Christmas spirit","family gathering"],emoji:"🏷️"},
   {before:"It hasn't snowed on 25 December here for years — a",blank:"white Christmas",after:"is almost a legend.",bank:["white Christmas","festive season","Christmas bonus"],emoji:"🌨️"},
   {before:"Our neighbour puts up 20,000 lights. He's really got",blank:"the Christmas spirit",after:"!",bank:["the Christmas spirit","peace and goodwill","the January sales"],emoji:"💡"},
   {before:"Staff who hit their targets get a",blank:"Christmas bonus",after:"in December.",bank:["Christmas bonus","stocking filler","family gathering"],emoji:"💶"},
   {before:"In our family we only",blank:"exchange gifts",after:"with the children now; the adults buy each other nothing.",bank:["exchange gifts","splash out","overindulge"],emoji:"🔁"},
  ]},
  {type:"match",label:"Match",pairs:XB2_COL.slice(0,10)},

  /* ===== PART 2 — WINTER IDIOMS ===== */
  {type:"cards",label:"Winter idioms",title:"Winter and Christmas idioms 🧊",cards:XB2_ID},
  {type:"gifts",label:"Which idiom?",title:"Unwrap the idiom 🎁",sub:"Read the situation. Which idiom describes it? Fewer clues = more stars.",article:false,
   choices:XB2_ID.map(c=>[c.en,c.emoji]),rounds:[
   {a:"be snowed under",clues:["It's 20 December and Marta is still at the office at 10 p.m.","She has 140 unread emails and three reports to finish.","She simply has far too much work."]},
   {a:"break the ice",clues:["Nobody at the office party knew each other.","Everyone was standing in silence, holding a drink.","Then Tom started a silly quiz and everyone relaxed and started talking."]},
   {a:"get cold feet",clues:["Jakub planned to propose to Ana on Christmas Eve.","He bought the ring months ago.","But at the last minute he got nervous and decided not to ask."]},
   {a:"the tip of the iceberg",clues:["The company found that one manager had spent €500 of office money on a party.","Then they checked the accounts more carefully.","The €500 was only a very small part of a much bigger problem."]},
   {a:"a Scrooge",clues:["My uncle never buys presents.","He turns off the heating when guests come round.","He says Christmas is 'a waste of money'."]},
   {a:"like turkeys voting for Christmas",clues:["The workers were asked to vote on a new plan.","The plan would cut their own salaries and holidays.","Supporting it would be choosing something terrible for themselves."]},
   {a:"It's the thought that counts.",clues:["My nephew gave me a drawing of a 'reindeer' that looks like a potato.","It isn't valuable or beautiful.","But he made it for me himself, so I love it."]},
  ]},
  {type:"tree",label:"Decorate the tree",title:"Decorate the tree with idioms 🎄",sub:"Complete the idiom. Every right answer hangs a bauble.",items:[
   {q:"I can't come to the party — I'm completely snowed ___ at work.",opts:["under","over","in"],full:"I'm completely snowed under at work."},
   {q:"After his comment about Grandma's cooking, he's on ___ ice.",opts:["thin","cold","black"],full:"He's on thin ice."},
   {q:"We've had to put our holiday plans ___ ice until we've saved more.",opts:["on","under","in"],full:"We've had to put our holiday plans on ice."},
   {q:"The rumour started small, but it quickly ___ .",opts:["snowballed","iced over","froze out"],full:"The rumour quickly snowballed."},
   {q:"She felt left out in the ___ when her cousins planned the trip without her.",opts:["cold","snow","ice"],full:"She felt left out in the cold."},
   {q:"A free ticket AND a day off? All my Christmases have ___ at once!",opts:["come","gone","arrived"],full:"All my Christmases have come at once!"},
   {q:"A game is a great way to ___ the ice.",opts:["break","melt","crack"],full:"A game is a great way to break the ice."},
   {q:"Don't be such a ___ — buy a round of drinks for once!",opts:["Scrooge","snowman","turkey"],full:"Don't be such a Scrooge!"},
   {q:"The groom got cold ___ and the wedding was cancelled.",opts:["feet","hands","toes"],full:"The groom got cold feet."},
   {q:"These complaints are just the ___ of the iceberg.",opts:["tip","top","peak"],full:"These complaints are just the tip of the iceberg."},
  ]},

  /* ===== PART 3 — MYTH OR FACT? ===== */
  {type:"grammar",label:"It is said that…",title:"It is said that… — reporting beliefs 📰",html:XB2_G1},
  {type:"reading",label:"Read: myths and facts",title:"Where do our Christmas traditions really come from? 📜",paras:[
   "<b>The red Santa.</b> It is often claimed that Father Christmas was dressed in red by a soft-drinks company in an advertising campaign in the 1930s. In fact, this is a myth. Santa <b>is known to have worn</b> red long before that: American magazine illustrators were already drawing him in a red suit in the late nineteenth century. The famous adverts simply helped to make that image universal.",
   "<b>The Christmas tree.</b> Decorated trees <b>are thought to have come</b> from Germany, where they were popular for centuries. In Britain, however, they only became fashionable after 1848, when a newspaper published a picture of Queen Victoria, her German husband Prince Albert and their children standing around a decorated tree. Within a few years, middle-class families across the country had copied the idea.",
   "<b>Christmas cards.</b> The first commercial Christmas card <b>is generally believed to have been</b> produced in London in 1843 by Henry Cole, a busy civil servant who simply didn't have time to write personal letters to all his friends. Some people were shocked by the design, because it showed a family happily drinking wine — including a child.",
   "<b>Crackers.</b> A London sweet-maker, Tom Smith, <b>is said to have got</b> the idea on a trip to Paris, where he saw sweets wrapped in twisted paper. Sales were slow until he added the 'bang' and, later, paper hats, small gifts and mottos — the ancestors of today's terrible jokes.",
   "<b>Boxing Day.</b> Nobody can say for certain where the name comes from. One explanation is that, in the past, wealthy households gave their servants a 'Christmas box' of money or food on 26 December. Another is that churches opened their collection boxes for the poor on that day. Either way, it has nothing to do with the sport — or with getting rid of empty boxes, although many people spend the day doing exactly that.",
  ]},
  {type:"sort",label:"Myth or fact?",title:"Myth or fact? 🔍",sub:"According to the text, is each statement a myth (false) or a fact (true)?",
   bins:[{n:"Myth",e:"❌"},{n:"Fact",e:"✅"}],items:[
   ["A soft-drinks company first dressed Santa in red.",0,"Santa was drawn in red decades before the 1930s adverts."],
   ["Illustrators drew Santa in red in the 19th century.",1],
   ["Decorated trees were already popular in Germany for centuries.",1],
   ["Christmas trees were popular in Britain long before 1848.",0,"They became fashionable only after the 1848 picture of the royal family."],
   ["Henry Cole sent cards because he was too busy to write letters.",1],
   ["Everyone loved the design of the first card.",0,"Some people were shocked by it."],
   ["Tom Smith got his idea for crackers in Paris.",1],
   ["Crackers sold well from the very first day.",0,"Sales were slow until he added the bang."],
   ["Boxing Day is named after the sport of boxing.",0,"The text says it has nothing to do with the sport."],
   ["Historians are not completely sure where 'Boxing Day' comes from.",1]]},
  {type:"fill",label:"Report it",tag:"PASSIVE REPORTING",items:[
   {before:"Mistletoe",blank:"was believed to",after:"protect a house from bad luck.",bank:["was believed to","was believed that","believed to"],emoji:"🌿"},
   {before:"",blank:"It is said that",after:"Tom Smith got the idea in Paris.",bank:["It is said that","It says that","He is said that"],emoji:"🇫🇷"},
   {before:"Henry Cole is thought",blank:"to have produced",after:"the first commercial card.",bank:["to have produced","to produce","producing"],emoji:"✉️"},
   {before:"The tradition",blank:"is known",after:"to be over 400 years old.",bank:["is known","knows","is knowing"],emoji:"📜"},
   {before:"It",blank:"is widely believed",after:"that a company invented the red Santa — but it isn't true.",bank:["is widely believed","widely believes","has widely believed"],emoji:"🎅"},
   {before:"The royal family",blank:"is said to have",after:"made the Christmas tree fashionable in Britain.",bank:["is said to have","is said to","says to have"],emoji:"👑"},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"It is often claimed that Christmas has become too commercial.",pl:"Często twierdzi się, że Święta stały się zbyt komercyjne."},
   {s:"The first crackers are thought to have been sold in the 1840s.",pl:"Uważa się, że pierwsze crackery sprzedano w latach 40. XIX wieku."},
   {s:"Santa is known to have worn red long before the adverts.",pl:"Wiadomo, że Mikołaj nosił czerwień na długo przed reklamami."},
   {s:"Queen Victoria is said to have loved Christmas.",pl:"Mówi się, że królowa Wiktoria uwielbiała Święta."},
  ]},

  /* ===== PART 4 — BOXING DAY REGRETS ===== */
  {type:"grammar",label:"Wishes & regrets",title:"If only I hadn't eaten that last mince pie… 😩",html:XB2_G2},
  {type:"reading",label:"Read: Boxing Day regrets",title:"Boxing Day: a list of regrets 🛋️",paras:[
   "It's 26 December, and I'm lying on the sofa, surrounded by wrapping paper, writing a list of things I wish I had done differently.",
   "1. <b>I wish I hadn't left</b> all my shopping until 23 December. If I <b>had started</b> in November, I <b>wouldn't have spent</b> four hours queuing in a shopping centre that sounded like a zoo.",
   "2. <b>If only I had read</b> the label on the jumper I bought my sister. It said 'hand wash only'. She put it in the washing machine and it now fits her cat.",
   "3. <b>I wish my uncle wouldn't</b> start an argument about politics every single year. If we <b>had sat</b> him next to Grandma, who is deaf in one ear, dinner <b>would have been</b> much more peaceful.",
   "4. <b>I wish I had</b> more self-control. Four mince pies, a mountain of roast potatoes and half a Christmas pudding later, I'm seriously considering whether I'll ever move again.",
   "5. And finally: <b>I wish it were</b> still Christmas Eve. Because, despite everything, I loved every minute of it.",
  ]},
  {type:"tf",label:"True, false or doesn't say?",labels:["True ✅","False ❌","Doesn't say ❔"],title:"Boxing Day regrets",tag:"READING",items:[
   {text:"The writer did her shopping early this year.",answer:1},
   {text:"She queued for several hours.",answer:0},
   {text:"Her sister washed the jumper by hand.",answer:1},
   {text:"The jumper got smaller.",answer:0},
   {text:"The uncle argues about politics every Christmas.",answer:0},
   {text:"The uncle sat next to Grandma this year.",answer:1},
   {text:"The writer is going on a diet in January.",answer:2},
   {text:"Overall, she enjoyed Christmas.",answer:0},
  ]},
  {type:"advent",label:"Advent calendar",title:"Advent calendar 🗓️",sub:"Twenty-four doors of B2 grammar and vocabulary. Open them all!",doors:[
   {q:"I wish I ___ so much yesterday.",opts:["hadn't eaten","didn't eat","wouldn't eat"],pic:"🍰"},
   {q:"If we had booked earlier, we ___ a cheaper flight.",opts:["would have got","would get","had got"],pic:"✈️"},
   {q:"If only I ___ the label before washing it!",opts:["had read","read","would read"],pic:"🧶"},
   {q:"I wish my brother ___ chewing so loudly.",opts:["would stop","will stop","stops"],pic:"😤"},
   {q:"I wish it ___ snowing — I want a white Christmas!",opts:["were","would be","had been"],pic:"🌨️"},
   {q:"If she ___ cold feet, they'd be married now.",opts:["hadn't got","didn't get","wouldn't get"],pic:"💍"},
   {q:"Mistletoe was believed ___ good luck.",opts:["to bring","bringing","that it brought"],pic:"🌿"},
   {q:"___ said that crackers were invented in London.",opts:["It is","They is","There is"],pic:"💥"},
   {q:"He is thought ___ the first card in 1843.",opts:["to have sent","to send","sending"],pic:"✉️"},
   {q:"___ the cost, we still bought a real tree.",opts:["Despite","Although","However"],pic:"🎄"},
   {q:"___ it was expensive, we enjoyed the trip.",opts:["Although","Despite","In spite"],pic:"🎿"},
   {q:"The film was long. ___, everybody loved it.",opts:["Nevertheless","Although","Despite"],pic:"🎬"},
   {q:"Too much work: I'm snowed…",opts:["under","over","up"],pic:"📚"},
   {q:"A small part of a big problem: the ___ of the iceberg",opts:["tip","top","end"],pic:"🏔️"},
   {q:"A very mean person:",opts:["a Scrooge","a Santa","an elf"],pic:"😠"},
   {q:"To get nervous and change your mind at the last minute:",opts:["get cold feet","break the ice","snowball"],pic:"🥶"},
   {q:"To give a present you received to someone else:",opts:["regift","overindulge","splash out"],pic:"🎁"},
   {q:"To eat and drink too much:",opts:["overindulge","regift","deck the halls"],pic:"🍷"},
   {q:"We ___ out on a new TV in the sales.",opts:["splashed","spent","paid"],pic:"📺"},
   {q:"'Peace and ___' is a traditional Christmas message.",opts:["goodwill","good luck","good mood"],pic:"🕊️"},
   {q:"Thank you — you really shouldn't have! — Don't worry, it's the thought that…",opts:["counts","matters most","is important"],pic:"💭"},
   {q:"Choosing something that's bad for you: like turkeys voting for…",opts:["Christmas","Easter","dinner"],pic:"🦃"},
   {q:"The protest started small but soon ___ into a national movement.",opts:["snowballed","froze","melted"],pic:"⚪"},
   {q:"All things ___, it was a lovely Christmas.",opts:["considered","considering","to consider"],pic:"✨"},
  ]},
  {type:"errors",label:"Find the mistake",items:[
   {s:"If I would have known, I would have come.",wrong:2,ok:"If I had known, I would have come."},
   {s:"I wish I didn't eat that fourth mince pie yesterday.",wrong:3,ok:"I wish I hadn't eaten that fourth mince pie yesterday."},
   {s:"Despite it was cold, we went to the market.",wrong:0,ok:"Although it was cold, we went to the market."},
   {s:"Crackers are said to be invented in London.",wrong:4,ok:"Crackers are said to have been invented in London."},
   {s:"It is believed what the custom is very old.",wrong:3,ok:"It is believed that the custom is very old."},
   {s:"I'm completely snowed over at work this week.",wrong:3,ok:"I'm completely snowed under at work this week."},
  ]},

  /* ===== PART 5 — THE COST OF CHRISTMAS ===== */
  {type:"reading",label:"Read: the cost of Christmas",title:"Is Christmas worth the price? 💸",paras:[
   "Every December the same question returns: has Christmas lost its meaning? Surveys in many European countries show that families now spend hundreds of euros on presents, food and decorations, and a significant number of people start the new year in debt.",
   "<b>The financial cost.</b> Shops begin advertising Christmas as early as October, and social media adds pressure to create a 'perfect' celebration. Admittedly, a few expensive gifts can bring real joy. Nevertheless, economists have long pointed out that many presents are worth less to the person who receives them than they cost the person who bought them — the money would often have been better spent by the recipient.",
   "<b>The environmental cost.</b> Glittery or foil wrapping paper usually can't be recycled, millions of cheap plastic toys break within weeks, and enormous amounts of food are thrown away. What is more, the rise of next-day delivery means more vans on the road during the busiest weeks of the year.",
   "<b>The emotional cost.</b> For many, the festive season is the most stressful time of the year: long journeys, crowded shops, demanding relatives and the expectation of being happy all the time. For people who live alone or have lost someone, the constant images of perfect families can make loneliness worse.",
   "<b>And yet…</b> Christmas also brings people together in a way few other events can. Charities receive a large share of their annual donations in December, and many people volunteer to cook for those who would otherwise spend the day alone. The question, perhaps, is not whether to celebrate, but how.",
  ]},
  {type:"quiz",label:"Reading check",tag:"READING",qs:[
   {q:"What does the writer say about many presents?",opts:["They are worth less to the receiver than they cost.","They are usually too cheap.","They are always recycled."],correct:0},
   {q:"Why is some wrapping paper a problem?",opts:["Glittery or foil paper often can't be recycled.","It is too expensive.","It is made in other countries."],correct:0},
   {q:"Which group may find the festive season especially hard?",opts:["people who live alone","children","shop assistants"],correct:0},
   {q:"What is the main idea of the last paragraph?",opts:["We should think about how we celebrate, not stop celebrating.","Christmas should be cancelled.","Charities don't need help at Christmas."],correct:0},
   {q:"The word 'Admittedly' introduces…",opts:["a point the writer accepts before arguing against it","the writer's conclusion","a new topic"],correct:0},
   {q:"'Nevertheless' could be replaced by…",opts:["However","Moreover","Consequently"],correct:0},
  ]},
  {type:"grammar",label:"Linkers",title:"Admittedly… Nevertheless… — linking ideas 🖊️",html:XB2_G3},
  {type:"sort",label:"Sort the linkers",title:"Sort the linkers 🧩",sub:"What does each linker do? Put it in the right sack.",say:true,
   bins:[{n:"Adding",e:"➕"},{n:"Contrast",e:"↔️"},{n:"Result",e:"➡️"},{n:"Concluding",e:"🏁"}],items:[
   ["Moreover",0],["What is more",0],["In addition",0],
   ["Nevertheless",1],["Whereas",1],["Even though",1],["Despite",1],
   ["As a result",2],["Consequently",2],["Therefore",2],
   ["All things considered",3],["On balance",3],["To sum up",3]]},

  /* ===== PART 6 — THE REGIFTING ROW ===== */
  {type:"dialogue",label:"Debate: regifting",title:"The great regifting row 🎁😬",sub:"Flatmates Zoe and Marek disagree about regifting. Listen to the whole argument with ▶.",
   cast:{"Zoe":"👩","Marek":"👨"},lines:[
   ["Zoe","Marek… is that the scarf I gave you last year? Why is it wrapped up with a label for your sister?"],
   ["Marek","Ah. Well. Technically, yes. But it's brand new — I've never worn it!"],
   ["Zoe","That's exactly the point! I spent ages choosing it. I wish you'd told me you didn't like it."],
   ["Marek","I didn't want to hurt your feelings. And honestly, regifting is much better for the planet than throwing things away."],
   ["Zoe","Admittedly, that's true. Nevertheless, giving my present to your sister feels a bit cold."],
   ["Marek","If I'd known you'd find out, I would have chosen something else to regift."],
   ["Zoe","Oh, so you're only sorry you got caught?"],
   ["Marek","No! Look — it's the thought that counts. You thought of me, I thought of her. Everybody wins."],
   ["Zoe","Nice try. But next year I'm getting you a gift card. Then you can buy your own scarf."],
   ["Marek","Fair enough. Can I at least regift the gift card?"],
  ]},
  {type:"tf",label:"True, false or doesn't say?",labels:["True ✅","False ❌","Doesn't say ❔"],title:"The regifting row",tag:"LISTENING",items:[
   {text:"Marek has worn the scarf a few times.",answer:1},
   {text:"Zoe took a long time to choose the scarf.",answer:0},
   {text:"Marek says regifting is good for the environment.",answer:0},
   {text:"Zoe completely disagrees that regifting is better than throwing things away.",answer:1},
   {text:"Marek's sister has already seen the scarf.",answer:2},
   {text:"Zoe plans to give Marek a gift card next year.",answer:0},
  ]},
  {type:"cracker",label:"Crackers",title:"Christmas cracker puns — advanced 💥",sub:"Pull each cracker, choose the punchline, then read the explanation of the wordplay.",items:[
   {q:"Why does Santa go down the chimney?",a:["Because it soots him!","Because the door is locked!","Because he's on a diet!"],why:"Soot is the black dust inside a chimney; 'it soots him' sounds like 'it suits him' (it's right for him)."},
   {q:"What do you call people who are afraid of Santa?",a:["Claustrophobic!","Scrooges!","Santaphobes!"],why:"Claustrophobic means afraid of small spaces — and it sounds like 'Claus-trophobic', afraid of Santa Claus."},
   {q:"What did one snowman say to the other?",a:["Can you smell carrots?","It's cold today!","Let's melt!"],why:"Snowmen have carrot noses — so of course every snowman can smell carrots."},
   {q:"Why was the Christmas tree so bad at poker?",a:["It was always pining!","It had no cards!","It kept losing its needles!"],why:"To pine means to long for something sadly; pine is also the type of tree. A sad, 'pining' player gives everything away."},
   {q:"What's the most popular wine at Christmas?",a:["'Do I have to eat my Brussels sprouts?'","Mulled wine!","Champagne!"],why:"Wine sounds like 'whine' — to complain in an annoying voice, like a child who doesn't want to eat vegetables."},
   {q:"Why did the gingerbread man go to the doctor?",a:["He was feeling crummy!","He had a cold!","His icing fell off!"],why:"Crumbs are tiny pieces of biscuit; 'feeling crummy' is informal for feeling ill or bad."},
  ]},

  /* ===== PART 7 — SPEAKING AND WRITING ===== */
  {type:"odd",label:"Odd one out",items:[
   {opts:["Moreover","What is more","In addition","Nevertheless"],odd:3,why:"Nevertheless shows contrast; the others add information."},
   {opts:["break the ice","be on thin ice","get cold feet","splash out"],odd:3,why:"'Splash out' isn't a winter idiom — it means to spend a lot of money."},
   {opts:["hadn't eaten","had booked","had known","would go"],odd:3,why:"'Would go' isn't a past perfect form."},
   {opts:["regift","overindulge","splash out","Scrooge"],odd:3,why:"'Scrooge' is a noun (a mean person); the others are verbs."},
   {opts:["It is said that","is thought to","is believed to","is used to"],odd:3,why:"'Be used to' means 'be accustomed to'; the others report beliefs."},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"I wish I hadn't left my shopping until the last minute.",emoji:"🛍️",pl:"Żałuję, że zostawiłem zakupy na ostatnią chwilę."},
   {en:"If we had booked earlier, we would have saved a lot of money.",emoji:"✈️",pl:"Gdybyśmy zarezerwowali wcześniej, zaoszczędzilibyśmy dużo pieniędzy."},
   {en:"Crackers are said to have been invented in London.",emoji:"💥",pl:"Mówi się, że crackery wynaleziono w Londynie."},
   {en:"Admittedly, Christmas is expensive. Nevertheless, it brings people together.",emoji:"⚖️",pl:"Owszem, Święta są drogie. Mimo to zbliżają ludzi."},
   {en:"I'm completely snowed under at work this week.",emoji:"📚",pl:"W tym tygodniu jestem zawalony pracą."},
  ]},
  {type:"move",label:"Discuss",items:[
   {emoji:"💸",text:"Has Christmas become too commercial? Give two arguments for and two against, using Admittedly… Nevertheless…"},
   {emoji:"🎁",text:"Is regifting acceptable? Who is right — Zoe or Marek? When would regifting be rude?"},
   {emoji:"😩",text:"Make three Christmas regrets (real or invented) with I wish / If only + past perfect, and one third conditional sentence."},
   {emoji:"📰",text:"Tell your partner about a tradition from your country using It is said that… / is believed to…"},
  ]},
  {type:"writing",label:"Opinion essay",title:"✍️ Opinion essay: Has Christmas lost its meaning?",sub:"Write an opinion essay (min. 150 words). Introduce the topic, give arguments with examples, consider the opposite view and give a clear conclusion. Use at least four linkers and one passive reporting structure.",
   starters:["It is often said that Christmas has become …","On the one hand, …","Moreover, …","Admittedly, … Nevertheless, …","Despite …,","All things considered, I believe that …"],min:150},
  {type:"wordle",label:"Wordle",words:WL([["feast","🍽️"],["spree","🛍️"],["frost","🥶"],["merry","🎄"],["carol","🎶"],["cheer","🥂"],["gifts","🎁"],["toast","🥂"]])},
  {type:"wheel",label:"Fortune Wheel",items:XB2_COL.concat(XB2_ID.slice(0,8))},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Tap 🐢 to hear the sentence slowly.",items:[
   {en:"I wish I hadn't eaten so much."},{en:"If we had left earlier, we wouldn't have missed the train."},
   {en:"It is said that the tradition is very old."},{en:"Despite the cold, the market was crowded."},
   {en:"We splashed out on a holiday this year."},{en:"I'm snowed under at work."},
   {en:"Admittedly, it was expensive."},{en:"All things considered, it was a wonderful Christmas."},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"xb2-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Żałuję, że nie kupiłem prezentów wcześniej.",answers:["I wish I had bought the presents earlier","I wish I had bought presents earlier","I wish I'd bought the presents earlier","I wish I'd bought presents earlier","If only I had bought the presents earlier","If only I had bought presents earlier"]},
   {prompt:"Gdybyśmy wyjechali wcześniej, nie utknęlibyśmy w korku.",answers:["If we had left earlier, we wouldn't have got stuck in traffic","If we had left earlier we wouldn't have got stuck in traffic","If we had left earlier, we would not have got stuck in traffic","If we'd left earlier, we wouldn't have got stuck in traffic","If we had left earlier, we wouldn't have been stuck in traffic","If we had left earlier, we wouldn't have got stuck in a traffic jam"]},
   {prompt:"Mówi się, że ta tradycja ma 400 lat.",answers:["It is said that this tradition is 400 years old","It's said that this tradition is 400 years old","This tradition is said to be 400 years old","It is said that the tradition is 400 years old","The tradition is said to be 400 years old"]},
   {prompt:"Mimo kosztów kupiliśmy prawdziwą choinkę.",answers:["Despite the cost, we bought a real tree","Despite the cost we bought a real tree","Despite the cost, we bought a real Christmas tree","In spite of the cost, we bought a real tree","Despite the costs, we bought a real tree"]},
   {prompt:"W tym roku zaszaleliśmy z prezentami.",answers:["We splashed out on presents this year","This year we splashed out on presents","We splashed out on gifts this year","This year we splashed out on gifts"]},
   {prompt:"Jestem zawalony pracą.",answers:["I'm snowed under","I am snowed under","I'm snowed under with work","I am snowed under with work","I'm snowed under at work"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Christmas: Magic or Madness? — final test 📝✨",minutes:30,untimed:true,sections:[
   {name:"Collocations ✨",qs:[
    {q:"We ___ out on a new sofa in the January sales.",opts:["splashed","spent","threw"],correct:0},
    {q:"Most people ___ over Christmas and regret it later.",opts:["overindulge","overact","overtake"],correct:0},
    {q:"She ___ the perfume she got from her aunt to her friend.",opts:["regifted","refunded","recycled"],correct:0},
    {q:"Christmas with snow on the ground:",opts:["a white Christmas","a cold Christmas","a frozen Christmas"],correct:0},
    {q:"The traditional message 'peace and…'",opts:["goodwill","goodbye","good luck"],correct:0},
    {type:"type",q:"In our family we e_______ gifts on Christmas Eve.",answers:["exchange"]},
   ]},
   {name:"Idioms 🧊",qs:[
    {q:"I can't take a day off — I'm completely ___ under.",opts:["snowed","iced","frozen"],correct:0},
    {q:"A quiz at the start of the party helped to ___ the ice.",opts:["break","crack","melt"],correct:0},
    {q:"He was going to propose but got ___ feet.",opts:["cold","frozen","icy"],correct:0},
    {q:"These few complaints are only the ___ of the iceberg.",opts:["tip","top","edge"],correct:0},
    {q:"My uncle never spends a penny — he's a real…",opts:["Scrooge","Santa","sprout"],correct:0},
    {q:"Voting for lower pay would be like turkeys voting for…",opts:["Christmas","Thanksgiving","dinner"],correct:0},
    {type:"type",q:"After being late three times, he's on t___ ice with his boss.",answers:["thin"]},
   ]},
   {name:"Reporting beliefs 📰",qs:[
    {q:"___ believed that mistletoe brings good luck.",opts:["It is","There is","They are"],correct:0},
    {q:"The first card is thought ___ in 1843.",opts:["to have been sent","to send","being sent"],correct:0},
    {q:"Santa is known ___ red long before the 1930s.",opts:["to have worn","to wear","wearing"],correct:0},
    {q:"Which is correct?",opts:["Tom Smith is said to have invented crackers.","Tom Smith is said that he invented crackers.","It is said Tom Smith to have invented crackers."],correct:0},
    {type:"type",q:"It is often c______ that a company invented the red Santa. (claim)",answers:["claimed"]},
   ]},
   {name:"Wishes & 3rd conditional 😩",qs:[
    {q:"I wish I ___ so much chocolate yesterday.",opts:["hadn't eaten","didn't eat","wouldn't eat"],correct:0},
    {q:"If we had booked earlier, we ___ cheaper tickets.",opts:["would have got","would get","had got"],correct:0},
    {q:"I wish my sister ___ borrowing my clothes without asking.",opts:["would stop","will stop","stops"],correct:0},
    {q:"I wish it ___ Christmas again.",opts:["were","would be","is"],correct:0},
    {q:"If she ___ the label, she wouldn't have ruined the jumper.",opts:["had read","read","would have read"],correct:0},
    {type:"type",q:"If only I ______ (listen) to your advice yesterday!",answers:["had listened","'d listened"]},
   ]},
   {name:"Linkers 🖊️",qs:[
    {q:"___ the snow, the flight left on time.",opts:["Despite","Although","However"],correct:0},
    {q:"___ it was expensive, it was worth it.",opts:["Although","Despite","Nevertheless"],correct:0},
    {q:"The food was cold. ___, everyone had a great time.",opts:["Nevertheless","Moreover","Consequently"],correct:0},
    {q:"Prices rose. ___, people bought fewer presents.",opts:["As a result","Whereas","Admittedly"],correct:0},
    {q:"A good phrase to start a conclusion:",opts:["All things considered,","What is more,","Admittedly,"],correct:0},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Read: 'Our company used to throw an enormous Christmas party every year. This year, however, staff voted to give the money to a local food bank instead. Admittedly, some people missed the free buffet. Nevertheless, most colleagues said they had never felt more proud of where they worked. If we had kept the party, we would simply have had another evening of bad karaoke.' — What did the staff decide?",opts:["to donate the party money to charity","to have a bigger party","to give everyone a bonus"],correct:0},
    {q:"Same text: How did most colleagues feel?",opts:["proud","disappointed","angry"],correct:0},
    {q:"Same text: 'Admittedly, some people missed the free buffet' shows that the writer…",opts:["accepts there was a small disadvantage","thinks the buffet was the best part","wants a party next year"],correct:0},
    {q:"Same text: The last sentence is an example of…",opts:["the third conditional","a wish about the present","passive reporting"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"I wish I hadn't agreed to host Christmas this year. If I'd known my in-laws were staying for a week, I would have booked a hotel for them.",q:"What does the speaker regret?",opts:["agreeing to host Christmas","booking a hotel","visiting the in-laws"],correct:0},
    {say:"It's widely believed that the tradition began in Germany, although some historians think it's even older.",q:"What do some historians think?",opts:["The tradition is older.","It began in Britain.","It isn't a real tradition."],correct:0},
    {say:"Honestly, I'm so snowed under at the moment that I've put my holiday plans on ice until February.",q:"What has the speaker done with the holiday plans?",opts:["postponed them","cancelled them for ever","booked them for December"],correct:0},
    {say:"Despite spending a fortune on decorations, our street lost the competition to the house with one tiny, perfect tree.",q:"Who won the competition?",opts:["the house with one small tree","the speaker's street","nobody"],correct:0},
   ]},
  ]},
 ]};
return XB2_LESSON;})();

BONUS_NEW.push({shop:{id:'b_xmas',cat:'lesson',icon:'🎄',price:150,isNew:true,feat:true,en:'Christmas English',pl:'Świąteczny angielski',d:'Advent calendar, decorating the tree, guessing presents, Santa’s sacks and Christmas crackers.',dp:'Kalendarz adwentowy, ubieranie choinki, zgadywanie prezentów, worki Mikołaja i świąteczne crackersy.'},title:'Christmas English',emoji:'🎄',versions:[
 ['XA1','bonus-xmas-a1','kids','A1','Kids · A1',XMAS_A1],
 ['XA2','bonus-xmas-a2','kids','A2','Kids · A2',XMAS_A2],
 ['XB1','bonus-xmas-b1','adults','B1','Teens & Adults · B1',XMAS_B1],
 ['XB2','bonus-xmas-b2','adults','B2','Teens & Adults · B2',XMAS_B2]].map(([_,id,track,level,tag,L])=>({id,track,level,tag,title:L.title,intro:L.intro,bonus:L.bonus,zones:L.zones,xmas:true}))});
