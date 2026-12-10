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

const STANDALONE_LESSON=XA1_LESSON;
const STANDALONE_UNIT={id:"xmas1",level:"A1",track:"kids",topic:"Christmas",title:"Christmas Is Coming!",emoji:"🎄",badge:"Christmas Star",sub:"",n:1};
