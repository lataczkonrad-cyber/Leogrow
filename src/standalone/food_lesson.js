/* =====================================================================
   STANDALONE LESSON — Fabulous Food (Kids, A1, Unit 4, no time limit)
   Vegetables (+ lettuce, leek, beetroot), plurals and counting 1–8,
   "Can I have …, please?" / "Here you are." / "Yes, of course." / "Thank you.",
   hamburger, sandwich, pizza, milkshake, Is it a …? — No, it isn't. It's …,
   CLIL: drinks and sugar (a glass / a can / a bottle of …, spoons of sugar),
   revision games and a long untimed final test.
   All texts and characters are Leogrow's own (Granny Rosa's stall, Café Crunch,
   Bella, Finn, Grandpa Ted and Kiwi the parrot, Ms Green's sugar detectives).
   NEW step types in this lesson (none of them were used in earlier lessons):
   "stall"   — market stall / café counter: put the right food and the right number in the basket
               (read mode, listen mode, memory mode: remember the shopping list)
   "plural"  — count the pictures (tap to number them), choose the number, then the right plural
   "pizza"   — pizza chef: put the right toppings on the pizza, then make and order your own
   "drinks"  — drinks bar: choose a glass / can / bottle and the drink
   "sugar"   — sugar detective: guess the spoons of sugar, check, and put the drink on the right shelf
   "mystery" — mystery bag: ask "Is it a …?" — every "No, it isn't." gives a new clue
   "code"    — secret food code: the first letters of the pictures make a word
   "gaps"    — missing letters for points: 1, 2 or 3-point cards
   "likes"   — yum or yuck: make your own "I like … / I don't like …" lists
   ===================================================================== */

/* ---------- my own drawings for words that have no emoji ---------- */
const FF_SVG=s=>`<img class="ffp" alt="" src="data:image/svg+xml;utf8,${encodeURIComponent(s)}">`;
const FF_LETTUCE=FF_SVG(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="a" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#f1ffc9"/><stop offset=".55" stop-color="#a6de5b"/><stop offset="1" stop-color="#5fa82f"/></radialGradient><radialGradient id="b" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#fbffe6"/><stop offset="1" stop-color="#bde77c"/></radialGradient></defs>
<ellipse cx="32" cy="58" rx="20" ry="3.5" fill="#000" opacity=".12"/>
${Array.from({length:14},(_,k)=>{const t=k/14*Math.PI*2;return `<circle cx="${(32+21*Math.cos(t)).toFixed(1)}" cy="${(34+19*Math.sin(t)).toFixed(1)}" r="9" fill="#6fb83a"/>`;}).join('')}
<ellipse cx="32" cy="34" rx="24" ry="21" fill="url(#a)"/>
${Array.from({length:10},(_,k)=>{const t=k/10*Math.PI*2+.3;return `<circle cx="${(32+13*Math.cos(t)).toFixed(1)}" cy="${(33+11*Math.sin(t)).toFixed(1)}" r="7" fill="#b9e87a" stroke="#86c44c" stroke-width=".8"/>`;}).join('')}
<ellipse cx="32" cy="32" rx="12" ry="10" fill="url(#b)"/>
<path d="M32 44 Q30 36 32 24 M32 36 Q38 32 42 26 M32 38 Q26 33 22 28" stroke="#e9f7c8" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`);
const FF_LEEK=FF_SVG(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="a" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#eef6dc"/><stop offset=".62" stop-color="#9ccc54"/><stop offset="1" stop-color="#3f8a2a"/></linearGradient></defs>
<ellipse cx="30" cy="58" rx="22" ry="3" fill="#000" opacity=".12"/>
<path d="M36 22 Q44 8 58 4 Q50 14 44 26Z" fill="#3d8c2c"/><path d="M34 22 Q36 6 46 2 Q44 14 40 26Z" fill="#58a83a"/><path d="M38 26 Q52 18 62 18 Q52 26 44 32Z" fill="#2f7a24"/>
<path d="M10 54 L36 22 Q42 20 44 28 L16 58 Q10 60 10 54Z" fill="url(#a)" stroke="#cfdcb4" stroke-width=".8"/>
<path d="M14 54 L38 26" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/>
<path d="M10 56 l-4 3 M11 57 l-3 5 M13 58 l-1 5" stroke="#d9cfae" stroke-width="1.2" stroke-linecap="round"/></svg>`);
const FF_BEET=FF_SVG(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="a" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#d9477a"/><stop offset=".6" stop-color="#8e1846"/><stop offset="1" stop-color="#5a0d2c"/></radialGradient></defs>
<ellipse cx="32" cy="59" rx="16" ry="3" fill="#000" opacity=".12"/>
<path d="M30 22 Q20 4 10 6 Q16 16 26 24Z" fill="#4f9a35"/><path d="M33 22 Q34 2 44 0 Q42 14 36 24Z" fill="#62b043"/><path d="M35 23 Q48 10 58 14 Q48 22 38 26Z" fill="#3f8a2a"/>
<path d="M28 23 Q22 14 14 8 M34 22 Q36 12 42 4 M36 24 Q46 16 54 14" stroke="#b0234f" stroke-width="1.6" fill="none"/>
<path d="M32 22 C16 22 12 36 18 46 C22 52 28 54 32 62 C36 54 42 52 46 46 C52 36 48 22 32 22Z" fill="url(#a)"/>
<ellipse cx="25" cy="33" rx="5" ry="7" fill="#fff" opacity=".22"/></svg>`);
// glass / can / bottle with a drink colour inside
function FF_cont(c,col,big){const w=big?120:46;let s='';
 if(c==='glass')s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80" width="${w}"><ellipse cx="30" cy="76" rx="16" ry="3" fill="#000" opacity=".12"/>${col?`<path d="M13.6 26 L46.4 26 L44 73 L16 73Z" fill="${col}"/><ellipse cx="30" cy="26" rx="16.4" ry="2.4" fill="#fff" opacity=".35"/>`:''}<path d="M11 8 L49 8 L45 74 L15 74Z" fill="#dbeeff" fill-opacity=".35" stroke="#7d93ad" stroke-width="2" stroke-linejoin="round"/><path d="M17 14 L19 66" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/></svg>`;
 if(c==='can')s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80" width="${w}"><ellipse cx="30" cy="76" rx="16" ry="3" fill="#000" opacity=".12"/><rect x="14" y="10" width="32" height="64" rx="5" fill="${col||'#c9cfd8'}" stroke="#00000033"/><rect x="14" y="30" width="32" height="22" fill="#fff" opacity=".85"/><circle cx="30" cy="41" r="7" fill="${col||'#c9cfd8'}"/><rect x="15" y="6" width="30" height="7" rx="3" fill="#d6dbe3" stroke="#9aa3b2"/><rect x="18" y="14" width="4" height="56" rx="2" fill="#fff" opacity=".35"/></svg>`;
 if(c==='bottle')s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80" width="${w}"><ellipse cx="30" cy="77" rx="15" ry="3" fill="#000" opacity=".12"/>${col?`<path d="M15 40 L45 40 L45 70 Q45 75 40 75 L20 75 Q15 75 15 70Z" fill="${col}"/>`:''}<path d="M24 12 L36 12 L36 20 Q45 25 45 36 L45 70 Q45 75 40 75 L20 75 Q15 75 15 70 L15 36 Q15 25 24 20Z" fill="#dbeeff" fill-opacity=".3" stroke="#7d93ad" stroke-width="2" stroke-linejoin="round"/><rect x="22.5" y="4" width="15" height="9" rx="2" fill="#2f6fd6"/><rect x="15" y="46" width="30" height="14" fill="#fff" opacity=".8"/><path d="M19 30 L19 68" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/></svg>`;
 return `<img class="ffc" alt="" src="data:image/svg+xml;utf8,${encodeURIComponent(s)}">`;}

/* ---------- the food dictionary used by the new games ---------- */
const FD={
 carrot:{e:"🥕",p:"carrots"},onion:{e:"🧅",p:"onions"},potato:{e:"🥔",p:"potatoes"},cabbage:{e:"🥬",p:"cabbages",like:"cabbage"},
 tomato:{e:"🍅",p:"tomatoes"},pepper:{e:"🫑",p:"peppers"},cucumber:{e:"🥒",p:"cucumbers"},mushroom:{e:"🍄",p:"mushrooms"},
 lettuce:{e:FF_LETTUCE,p:"lettuces",like:"lettuce"},leek:{e:FF_LEEK,p:"leeks"},beetroot:{e:FF_BEET,p:"beetroots",like:"beetroot"},
 hamburger:{e:"🍔",p:"hamburgers"},sandwich:{e:"🥪",p:"sandwiches"},pizza:{e:"🍕",p:"pizzas",like:"pizza"},milkshake:{e:"🥤",p:"milkshakes"},
 apple:{e:"🍎",p:"apples"},banana:{e:"🍌",p:"bananas"},orange:{e:"🍊",p:"oranges"},egg:{e:"🥚",p:"eggs"},
 cheese:{e:"🧀",p:"cheese",like:"cheese"},"ice cream":{e:"🍦",p:"ice creams",like:"ice cream"},chocolate:{e:"🍫",p:"chocolate",like:"chocolate"},
 sweetcorn:{e:"🌽",p:"sweetcorn"},pineapple:{e:"🍍",p:"pineapple"},olive:{e:"🫒",p:"olives"},
};
const FF_NUM=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const FF_art=w=>/^[aeiou]/i.test(w)?'an':'a';
const FF_pic=w=>(FD[w]||{}).e||'🍽️';
const FF_pl=w=>(FD[w]||{}).p||w+'s';
const FF_ph=(w,n)=>n===1?FF_art(w)+' '+w:FF_NUM[n]+' '+FF_pl(w);
const FF_list=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];

/* ---------- words ---------- */
const FF_VEG=V([
 ["carrot","marchewka","🥕"],["onion","cebula","🧅"],["potato","ziemniak","🥔"],["cabbage","kapusta","🥬"],
 ["tomato","pomidor","🍅"],["pepper","papryka","🫑"],["cucumber","ogórek","🥒"],["mushroom","grzyb, pieczarka","🍄"],
]);
const FF_EXT=[
 {en:"lettuce",pl:"sałata",emoji:FF_LETTUCE},{en:"leek",pl:"por",emoji:FF_LEEK},{en:"beetroot",pl:"burak",emoji:FF_BEET},
].concat(V([["vegetables","warzywa","🥗"],["market","targ, targowisko","🏪"],["basket","koszyk","🧺"],["fruit","owoce","🍎"],["food","jedzenie","🍽️"]]));
const FF_FAST=V([
 ["hamburger","hamburger","🍔"],["sandwich","kanapka","🥪"],["pizza","pizza","🍕"],["milkshake","koktajl mleczny","🥤"],
 ["café","kawiarnia","☕"],["hungry","głodny","😋"],["menu","menu, karta dań","📋"],["delicious","pyszny","🤤"],
]);
const FF_POLITE=V([
 ["Can I have…, please?","Czy mogę prosić…?","🙋"],["Here you are.","Proszę bardzo. (podając coś)","🤲"],
 ["Yes, of course.","Tak, oczywiście.","👍"],["Thank you.","Dziękuję.","🙏"],["No, you can't.","Nie, nie możesz.","🙅"],
 ["Is it a carrot?","Czy to marchewka?","❓"],["No, it isn't. It's green.","Nie. Jest zielone.","🟢"],["Yes, it is!","Tak!","✅"],
]);
const FF_DRINK=[
 {en:"glass",pl:"szklanka",emoji:FF_cont('glass','#ffa62b')},{en:"can",pl:"puszka",emoji:FF_cont('can','#d83a3a')},
 {en:"bottle",pl:"butelka",emoji:FF_cont('bottle','#cfe9ff')},
].concat(V([["spoon","łyżka, łyżeczka","🥄"],["sugar","cukier","🍬"],["drink","napój; pić","🧃"],["fizzy drink","napój gazowany","🫧"],
 ["cola","cola","🥤"],["lemonade","lemoniada","🍋"],["orange juice","sok pomarańczowy","🍊"],["apple juice","sok jabłkowy","🍏"],["water","woda","💧"],["milk","mleko","🥛"]]));
const FF_ALL=FF_VEG.concat(FF_FAST.slice(0,4));

/* ---------- grammar boxes ---------- */
const FF_G_PL=`<p><b>One → many</b> 🥕🥕🥕 — liczba mnoga</p>
<table class="gtable"><tr><th>one</th><th>two, three…</th><th>rule</th></tr>
<tr><td>a carrot</td><td>three carrot<b>s</b></td><td>most words: <b>+ s</b></td></tr>
<tr><td>a pepper</td><td>two pepper<b>s</b></td><td>+ s</td></tr>
<tr><td>a tomato</td><td>six tomato<b>es</b></td><td>-o → <b>+ es</b></td></tr>
<tr><td>a potato</td><td>eight potato<b>es</b></td><td>-o → + es</td></tr>
<tr><td>a sandwich</td><td>two sandwich<b>es</b></td><td>-ch → <b>+ es</b></td></tr></table>
<p>🅰️ <b>a</b> or <b>an</b>? Before a, e, i, o, u we say <b>an</b>: <b>an</b> onion, <b>an</b> apple, <b>an</b> egg — but <b>a</b> carrot, <b>a</b> mushroom.</p>
<p>🔢 one, two, three, four, five, six, seven, eight</p>`;
const FF_G_ASK=`<p><b>Asking politely</b> 🙋 — Czy mogę prosić…?</p>
<table class="gtable"><tr><th>Can I have</th><th>…</th><th></th></tr>
<tr><td>Can I have</td><td><b>a</b> cucumber / <b>an</b> onion</td><td>, please?</td></tr>
<tr><td>Can I have</td><td><b>two</b> peppers / <b>four</b> tomatoes</td><td>, please?</td></tr>
<tr><td>Can I have</td><td>a pizza <b>with</b> mushrooms <b>and</b> peppers</td><td>, please?</td></tr></table>
<p>🤲 Giving: <b>Here you are.</b> &nbsp; 👍 Saying yes: <b>Yes, of course.</b> &nbsp; 🙏 Then: <b>Thank you!</b></p>
<p>💡 Don't forget <b>please</b> — in English it's very important! 😊</p>`;
const FF_G_GUESS=`<p><b>Guess and say</b> ❓</p>
<table class="gtable"><tr><th>Question</th><th>Answer</th></tr>
<tr><td>Is it <b>a</b> carrot?</td><td>✅ Yes, it is! / ❌ No, it isn't.</td></tr>
<tr><td>Is it <b>an</b> onion?</td><td>❌ No, it isn't. It's green.</td></tr></table>
<p>🎨 Clues: It's green / red / orange / brown. It's long / round / small / big.</p>`;
const FF_G_DRINK=`<p><b>a glass of… · a can of… · a bottle of…</b> 🥛🥫🍼</p>
<table class="gtable"><tr><th></th><th></th><th></th></tr>
<tr><td>a <b>glass</b> of</td><td>orange juice / milk / water</td><td>szklanka…</td></tr>
<tr><td>a <b>can</b> of</td><td>cola / lemonade</td><td>puszka…</td></tr>
<tr><td>a <b>bottle</b> of</td><td>water / apple juice / milkshake</td><td>butelka…</td></tr></table>
<p>🥄 one spoon, two spoon<b>s</b> of sugar · There <b>are</b> five spoons of sugar in this can.</p>`;

/* ---------- the lesson ---------- */
const FF_LESSON={id:"food-unit4",title:"Fabulous Food",emoji:"🥕",num:"4",
 intro:"Vegetables, counting and shopping at Granny Rosa's market stall, a pizza chef game, lunch at Café Crunch with Kiwi the parrot, and sugar detectives! Lots of new games in this lesson. There's no time limit — take as long as you like.",
 bonus:FF_ALL,
 zones:[
  /* ===== PART 1 — VEGETABLES ===== */
  {type:"cards",label:"Vegetables",title:"Vegetables 🥕🍅",cards:FF_VEG},
  {type:"cards",label:"More words",title:"More vegetables & market words 🧺",cards:FF_EXT},
  {type:"find",label:"Find it",cards:FF_VEG,rounds:8,title:"Find the vegetable 🔎"},
  {type:"grammar",label:"Is it a…?",title:"Is it a carrot? — No, it isn't.",html:FF_G_GUESS},
  {type:"mystery",label:"Mystery bag",title:"What's in the mystery bag? 🛍️",sub:"Read the clue. Tap a vegetable to ask: Is it a…? Every “No, it isn't.” gives you a new clue!",
   choices:["carrot","onion","potato","cabbage","tomato","pepper","cucumber","mushroom","lettuce","leek","beetroot"],rounds:[
   {w:"cucumber",clues:["It's green.","It's long.","You can put it in a salad. In Poland we make pickles with it!"]},
   {w:"carrot",clues:["It's long.","It's orange.","Rabbits love it! 🐰"]},
   {w:"tomato",clues:["It's round.","It's red.","We make pizza sauce and ketchup with it."]},
   {w:"mushroom",clues:["It's small.","It's brown or white.","You can find it in the forest. 🌲"]},
   {w:"onion",clues:["It's round.","It's brown, but it's white inside.","It can make you cry! 😢"]},
   {w:"beetroot",clues:["It's round.","It's dark red — purple!","We make barszcz with it."]},
   {w:"potato",clues:["It's brown.","It's not long and it's not green.","We make chips with it. 🍟"]},
  ]},
  {type:"code",label:"Secret code",title:"Secret food code 🕵️",sub:"Look at each picture and tap the FIRST letter of its name. 🍎 = a, 🍌 = b … The letters make a vegetable!",
   words:["onion","carrot","pepper","tomato","leek","cabbage","potato"]},
  {type:"likes",label:"Yum or yuck?",title:"Yum or yuck? 😋😖",sub:"Do you like it? Tap. Then read your two lists: I like… / I don't like…",
   items:["carrot","onion","potato","cabbage","tomato","pepper","cucumber","mushroom","lettuce","beetroot","pizza","cheese"]},
  {type:"memory",label:"Memory",pairs:memOf(FF_VEG)},
  {type:"spell",label:"Spell it",words:WL([["carrot","🥕"],["onion","🧅"],["potato","🥔"],["cabbage","🥬"],["tomato","🍅"],["pepper","🫑"],["cucumber","🥒"],["mushroom","🍄"]])},

  /* ===== PART 2 — HOW MANY? AT THE MARKET ===== */
  {type:"grammar",label:"One → many",title:"One carrot, two carrots 🥕🥕",html:FF_G_PL},
  {type:"plural",label:"Count them!",title:"Count and say 🔢",sub:"Tap the pictures to count them. Choose the number, then the right word.",items:[
   {w:"carrot",n:3},{w:"tomato",n:6},{w:"onion",n:1},{w:"mushroom",n:7},{w:"potato",n:4},{w:"cabbage",n:2},
   {w:"cucumber",n:5},{w:"pepper",n:8},{w:"sandwich",n:2},{w:"leek",n:3},
  ]},
  {type:"fill",label:"s or es?",tag:"ONE → MANY",items:[
   {before:"I've got two",blank:"carrots",after:"in my bag.",bank:["carrots","carrotes","carrot"],emoji:"🥕"},
   {before:"Can I have six",blank:"tomatoes",after:", please?",bank:["tomatoes","tomatos","tomato"],emoji:"🍅"},
   {before:"Mum needs eight",blank:"potatoes",after:"for the soup.",bank:["potatoes","potatos","potato"],emoji:"🥔"},
   {before:"There are three",blank:"sandwiches",after:"on the plate.",bank:["sandwiches","sandwichs","sandwich"],emoji:"🥪"},
   {before:"Can I have",blank:"an",after:"onion, please?",bank:["an","a","two"],emoji:"🧅"},
   {before:"Can I have",blank:"a",after:"cucumber, please?",bank:["a","an","two"],emoji:"🥒"},
   {before:"Look! Seven",blank:"mushrooms",after:"in the forest!",bank:["mushrooms","mushroomes","mushroom"],emoji:"🍄"},
   {before:"Can I have one",blank:"pepper",after:", please?",bank:["pepper","peppers","pepperes"],emoji:"🫑"},
   {before:"Granny Rosa has got five",blank:"cabbages",after:"on her stall.",bank:["cabbages","cabbage","cabbagees"],emoji:"🥬"},
   {before:"Can I have two",blank:"milkshakes",after:", please?",bank:["milkshakes","milkshake","milkshakees"],emoji:"🥤"},
  ]},
  {type:"grammar",label:"Can I have…?",title:"Can I have two peppers, please?",html:FF_G_ASK},
  {type:"stall",label:"Market stall",title:"Granny Rosa's market stall 🧺",sub:"You help Granny Rosa today! Read what the customer wants. Tap the crates to fill the basket (tap the basket to take one out). Then give it.",
   theme:"market",goods:["carrot","onion","potato","cabbage","tomato","pepper","cucumber","mushroom"],rounds:[
   {who:"👦",name:"Olly",want:[["pepper",2]]},
   {who:"👩",name:"Mrs Lopez",want:[["tomato",4]]},
   {who:"👧",name:"Maya",want:[["onion",1]]},
   {who:"👴",name:"Mr Brown",want:[["potato",8]]},
   {who:"🧒",name:"Kuba",want:[["carrot",3],["cucumber",1]]},
   {who:"👵",name:"Mrs Novak",want:[["mushroom",5],["cabbage",2]]},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"Can I have two peppers, please?",pl:"Czy mogę prosić dwie papryki?"},
   {s:"Can I have four mushrooms, please?",pl:"Czy mogę prosić cztery pieczarki?"},
   {s:"Can I have an onion, please?",pl:"Czy mogę prosić cebulę?"},
   {s:"Here you are.",pl:"Proszę bardzo."},
   {s:"Can I have a cucumber, please?",pl:"Czy mogę prosić ogórka?"},
   {s:"Is it a tomato? No, it isn't.",pl:"Czy to pomidor? Nie."},
  ]},
  {type:"stall",label:"Listen and serve",title:"Listen and serve 🎧🧺",sub:"Now you can't read the order — listen! Tap 🔊 to hear it again. Then fill the basket.",
   theme:"market",listen:true,goods:["carrot","onion","potato","cabbage","tomato","pepper","cucumber","mushroom","lettuce","leek","beetroot"],rounds:[
   {who:"👨",name:"Mr Green",want:[["cabbage",3]]},
   {who:"👧",name:"Zoe",want:[["leek",2]]},
   {who:"👩",name:"Mrs Kim",want:[["tomato",7]]},
   {who:"👦",name:"Leon",want:[["lettuce",1],["carrot",2]]},
   {who:"👵",name:"Granny May",want:[["beetroot",4],["onion",1]]},
  ]},
  {type:"stall",label:"Remember the list",title:"Remember the shopping list 🧠📝",sub:"Read the list. Tap “I remember!” — the list goes away. Can you fill the basket from memory?",
   theme:"market",memo:true,goods:["carrot","onion","potato","cabbage","tomato","pepper","cucumber","mushroom"],rounds:[
   {who:"👦",name:"Finn",want:[["potato",3],["carrot",2]]},
   {who:"👧",name:"Bella",want:[["pepper",1],["tomato",5]]},
   {who:"👨",name:"Dad",want:[["onion",2],["mushroom",6],["cucumber",1]]},
   {who:"👩",name:"Mum",want:[["cabbage",1],["potato",4],["pepper",3]]},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"Can I have two peppers, please?",emoji:"🫑",pl:"Czy mogę prosić dwie papryki?"},
   {en:"Can I have six tomatoes, please?",emoji:"🍅",pl:"Czy mogę prosić sześć pomidorów?"},
   {en:"Here you are.",emoji:"🤲",pl:"Proszę bardzo."},
   {en:"Thank you.",emoji:"🙏",pl:"Dziękuję."},
   {en:"Is it a carrot? No, it isn't. It's green.",emoji:"❓",pl:"Czy to marchewka? Nie. Jest zielone."},
  ]},

  /* ===== PART 3 — PIZZA, PLEASE! ===== */
  {type:"cards",label:"Café food",title:"At the café 🍔🍕",cards:FF_FAST},
  {type:"cards",label:"Polite phrases",title:"Useful phrases 💬",cards:FF_POLITE},
  {type:"dialogue",label:"Story: Café Crunch",title:"Lunch at Café Crunch 🍔🦜",sub:"Grandpa Ted takes Bella and Finn to Café Crunch. Kiwi the parrot comes too! Tap 🔊 to hear a line or ▶ for all of them. Find every “Can I have…?”",
   cast:{"Mr Bun":"👨‍🍳","Finn":"👦","Bella":"👧","Grandpa":"👴","Kiwi":"🦜"},lines:[
   ["Mr Bun","Hello! Welcome to Café Crunch. Are you hungry?"],
   ["Finn","Yes, very hungry! Can I have a hamburger, please?"],
   ["Kiwi","Hamburger, please! Hamburger, please!"],
   ["Mr Bun","Ha ha! Yes, of course. And you?"],
   ["Bella","Can I have a pizza with mushrooms and peppers, please?"],
   ["Grandpa","And can I have a cheese sandwich, please?"],
   ["Mr Bun","Yes, of course. And to drink?"],
   ["Finn","Can I have a chocolate milkshake, please?"],
   ["Grandpa","Hmm. A milkshake has got lots of sugar, Finn."],
   ["Finn","OK… Can I have a glass of water, please?"],
   ["Kiwi","Milkshake! Milkshake, please!"],
   ["Mr Bun","Sorry, Kiwi. No milkshakes for parrots! Here you are — a carrot for you."],
   ["Kiwi","Thank you! Thank you!"],
   ["Mr Bun","Here you are: one hamburger, one pizza and one sandwich."],
   ["Bella","Thank you! Mmm, it's delicious!"],
  ]},
  {type:"quiz",label:"Story check",tag:"READING",qs:[
   {q:"Who has got a hamburger?",opts:["Finn","Bella","Grandpa"],correct:0},
   {q:"What's on Bella's pizza?",opts:["mushrooms and peppers","tomatoes and onions","cheese and carrots"],correct:0},
   {q:"Grandpa wants…",opts:["a cheese sandwich.","a hamburger.","a milkshake."],correct:0},
   {q:"Why doesn't Finn have a milkshake?",opts:["It's got lots of sugar.","He doesn't like milk.","Kiwi has got it."],correct:0},
   {q:"What does Finn drink?",opts:["a glass of water","a can of cola","a glass of orange juice"],correct:0},
   {q:"What does Kiwi get?",opts:["a carrot","a milkshake","a pizza"],correct:0},
   {q:"Mr Bun gives the food. He says…",opts:["Here you are.","Thank you.","Can I have…?"],correct:0},
  ]},
  {type:"pizza",label:"Pizza chef",title:"Pizza chef 👨‍🍳🍕",sub:"Read the order. Tap the toppings to put them on the pizza (tap again to take them off). Then bake it!",
   toppings:["mushroom","pepper","tomato","onion","cheese","sweetcorn","pineapple","olive"],free:true,orders:[
   {who:"👧",name:"Bella",want:["mushroom","pepper"]},
   {who:"👦",name:"Finn",want:["cheese","tomato"]},
   {who:"👴",name:"Grandpa Ted",want:["onion","olive","mushroom"]},
   {who:"👩",name:"Mrs Kim",want:["sweetcorn","pineapple"],listen:true},
   {who:"🧒",name:"Kuba",want:["pepper","cheese","sweetcorn"],listen:true},
  ]},
  {type:"stall",label:"Café counter",title:"Café Crunch counter ☕",sub:"You work at Café Crunch! Put the food on the tray — the right food and the right number.",
   theme:"cafe",goods:["hamburger","sandwich","pizza","milkshake"],rounds:[
   {who:"👦",name:"Finn",want:[["hamburger",2]]},
   {who:"👧",name:"Bella",want:[["milkshake",3]]},
   {who:"👨",name:"Mr Lee",want:[["sandwich",4]],listen:true},
   {who:"👩",name:"Ms Green",want:[["pizza",2],["milkshake",2]]},
   {who:"👴",name:"Grandpa Ted",want:[["sandwich",1],["hamburger",1],["pizza",1]],listen:true},
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"Can I have two pizzas, please?",options:["Can I have two pizzas, please?","Can I have a pizza, please?","Can I have two peppers, please?"],correct:0},
   {word:"Here you are.",options:["Here you are.","Where you are?","Here we are."],correct:0},
   {word:"Yes, of course.",options:["Yes, of course.","Yes, I'm cross.","Yes, a horse."],correct:0},
   {word:"Can I have a sandwich, please?",options:["Can I have a sandwich, please?","Can I have a sandwiches, please?","Can I have six sandwiches, please?"],correct:0},
   {word:"No, it isn't. It's red.",options:["No, it isn't. It's red.","No, it is. It's red.","No, it isn't. It's bread."],correct:0},
   {word:"potatoes",options:["potatoes","tomatoes","potato"],correct:0},
  ]},
  {type:"match",label:"Match",pairs:FF_POLITE.slice(0,8)},

  /* ===== PART 4 — CLIL SCIENCE: DRINKS AND SUGAR ===== */
  {type:"cards",label:"Drinks",title:"Drinks and sugar 🥛🍬",cards:FF_DRINK},
  {type:"grammar",label:"a glass of…",title:"a glass of orange juice 🍊",html:FF_G_DRINK},
  {type:"drinks",label:"Drinks bar",title:"The drinks bar 🧃",sub:"Read the order. Choose a glass, a can or a bottle — then the drink. Serve it!",rounds:[
   {who:"👧",name:"Bella",c:"glass",d:"orange juice"},
   {who:"👦",name:"Finn",c:"bottle",d:"water"},
   {who:"👨",name:"Mr Lee",c:"can",d:"cola"},
   {who:"👩",name:"Ms Green",c:"glass",d:"milk"},
   {who:"🧒",name:"Kuba",c:"can",d:"lemonade",listen:true},
   {who:"👴",name:"Grandpa Ted",c:"bottle",d:"apple juice",listen:true},
   {who:"👧",name:"Maya",c:"glass",d:"milkshake",listen:true},
  ]},
  {type:"reading",label:"Read: Sugar detectives",title:"The sugar detectives 🔍🍬",paras:[
   "Hi! We're Class 4 from Oak Tree School. This week we're <b>sugar detectives</b>! Our teacher, Ms Green, has got a big box of <b>drinks</b>: a <b>can</b> of cola, a <b>can</b> of lemonade, a <b>bottle</b> of milkshake, a <b>glass</b> of orange juice and a <b>bottle</b> of water.",
   "We read the labels and we count the <b>spoons</b> of <b>sugar</b>. Then we put the sugar next to the drinks. Wow!",
   "There are about <b>seven</b> spoons of sugar in a can of cola! There are about <b>six</b> spoons in the bottle of milkshake and <b>five</b> in the can of lemonade.",
   "Orange juice is good for you, but there are about <b>four</b> spoons of sugar in a glass. And water? <b>Zero!</b> 💧",
   "Ms Green says: “Water and milk are the best drinks for kids. Fizzy drinks are OK sometimes — but not every day!” Now my favourite drink is a glass of water with lemon. 🍋 — by Zosia, 9",
  ]},
  {type:"tf",label:"True or false?",title:"True or False?",sub:"Read the sugar detectives' text again.",tag:"READING CHECK",items:[
   {text:"The children are in Class 4.",answer:0},{text:"Their teacher is Mr Bun.",answer:1},
   {text:"There are about seven spoons of sugar in a can of cola.",answer:0},{text:"There is no sugar in water.",answer:0},
   {text:"There are ten spoons of sugar in a glass of orange juice.",answer:1},{text:"Ms Green says fizzy drinks are OK every day.",answer:1},
   {text:"Zosia's favourite drink is milkshake.",answer:1},
  ]},
  {type:"sugar",label:"Sugar detective",title:"Sugar detective: guess the spoons! 🥄",sub:"How many spoons of sugar are in the drink? Tap the spoons to guess, then check. The drink goes on the right shelf.",items:[
   {c:"can",d:"cola",n:7},{c:"glass",d:"water",n:0},{c:"bottle",d:"milkshake",n:6},{c:"glass",d:"orange juice",n:4},
   {c:"can",d:"lemonade",n:5},{c:"glass",d:"milk",n:0},{c:"bottle",d:"apple juice",n:4},
  ]},
  {type:"fill",label:"glass, can, bottle",tag:"DRINKS",items:[
   {before:"Can I have a",blank:"glass",after:"of orange juice, please?",bank:["glass","spoon","can"],emoji:"🍊"},
   {before:"There are seven",blank:"spoons",after:"of sugar in this can.",bank:["spoons","spoon","bottles"],emoji:"🥄"},
   {before:"A",blank:"can",after:"of cola has got lots of sugar.",bank:["can","glass","spoons"],emoji:"🥫"},
   {before:"I always take a",blank:"bottle",after:"of water to school.",bank:["bottle","spoon","cans"],emoji:"💧"},
   {before:"There",blank:"are",after:"four spoons of sugar in it.",bank:["are","is","am"],emoji:"🍬"},
   {before:"Cola and lemonade are",blank:"fizzy",after:"drinks.",bank:["fizzy","hungry","green"],emoji:"🫧"},
   {before:"Do you like",blank:"milkshakes",after:"? — Yes, I do!",bank:["milkshakes","milkshake's","a milkshakes"],emoji:"🥤"},
  ]},
  {type:"writing",label:"My favourite drink",title:"✍️ My favourite drink",sub:"Write about your favourite drink (min. 25 words). What is it? Is it a glass, a can or a bottle? How many spoons of sugar are in it? Ask a question at the end.",
   starters:["This is my favourite drink.","It's a glass / can / bottle of … .","There are … spoons of sugar in it.","I drink it … (every day / at the weekend / sometimes).","Do you like … ?"],min:25},
  {type:"move",label:"Talk about it",items:[
   {emoji:"🥤",text:"What's your favourite drink? Say: My favourite drink is a glass of… There are … spoons of sugar in it."},
   {emoji:"🍕",text:"Make a pizza menu with a friend! Draw three pizzas. Ask: Can I have a pizza with … and …, please?"},
   {emoji:"🧺",text:"Play market stall at home: put fruit and vegetables on the table. Ask: Can I have three carrots, please? — Here you are!"},
   {emoji:"💧",text:"Healthy or not? Say two drinks for every day and two drinks for sometimes."},
  ]},

  /* ===== PART 5 — REVISION GAMES ===== */
  {type:"gaps",label:"Missing letters",title:"Missing letters: win points! ⭐",sub:"Choose a card: ⭐ = 1 point (1 letter missing), ⭐⭐ = 2 points, ⭐⭐⭐ = 3 points. Get all the letters right the first time to win the points!",cards:[
   {w:"pizza",h:[2,3]},{w:"pepper",h:[2,3]},{w:"potato",h:[4]},{w:"tomato",h:[1]},
   {w:"carrot",h:[1,2]},{w:"onion",h:[1,3]},{w:"cabbage",h:[3,5]},{w:"mushroom",h:[3,4]},
   {w:"sandwich",h:[3,6,7]},{w:"cucumber",h:[1,2,4]},{w:"milkshake",h:[2,3,4]},{w:"hamburger",h:[1,3,5]},
  ]},
  {type:"mystery",label:"Mystery bag 2",title:"Mystery bag — food and drinks 🛍️",sub:"Ask: Is it a…? Find it with only a few questions!",
   choices:["carrot","tomato","pepper","onion","mushroom","hamburger","sandwich","pizza","milkshake","apple","banana","orange","egg","cheese"],rounds:[
   {w:"pizza",clues:["It's round.","It's got cheese and tomato on it.","It comes from Italy. 🇮🇹"]},
   {w:"banana",clues:["It's long.","It's yellow.","Monkeys love it! 🐒"]},
   {w:"milkshake",clues:["It's a drink.","It's cold and sweet.","It's got milk and ice cream in it."]},
   {w:"egg",clues:["It's white or brown.","It's small and oval.","A chicken gives it to us. 🐔"]},
   {w:"sandwich",clues:["It's got two pieces of bread.","You can put cheese or ham in it.","You can take it to school for lunch."]},
  ]},
  {type:"code",label:"Secret code 2",title:"Secret food code — part 2 🕵️",sub:"First letters again! Tap 💡 if you need the picture names.",
   words:["pizza","salad","milk","lemon","sandwich"]},
  {type:"wordle",label:"Wordle",words:WL([["onion","🧅"],["pizza","🍕"],["apple","🍎"],["lemon","🍋"],["water","💧"],["glass","🥛"],["spoon","🥄"],["sugar","🍬"]])},
  {type:"wheel",label:"Fortune Wheel",items:FF_VEG.concat(FF_FAST.slice(0,4))},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Sentences from the whole unit. Tap 🐢 to hear them slowly.",items:[
   {en:"Can I have two peppers, please?"},{en:"Here you are."},{en:"Yes, of course."},
   {en:"I like tomatoes."},{en:"Is it a carrot?"},{en:"No, it isn't. It's green."},
   {en:"Can I have a glass of water, please?"},{en:"There are five spoons of sugar in it."},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"ff-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Czy mogę prosić trzy marchewki?",answers:["Can I have three carrots, please?","Can I have three carrots please?","Can I have three carrots?"]},
   {prompt:"Proszę bardzo. (podając coś)",answers:["Here you are","Here you are."]},
   {prompt:"Tak, oczywiście.",answers:["Yes, of course","Yes of course"]},
   {prompt:"Czy to pomidor? — Nie.",answers:["Is it a tomato? No, it isn't","Is it a tomato? - No, it isn't","Is it a tomato? — No, it isn't","Is it a tomato? No, it is not","Is it a tomato? No"]},
   {prompt:"szklanka soku pomarańczowego",answers:["a glass of orange juice","glass of orange juice"]},
   {prompt:"Lubię pizzę.",answers:["I like pizza","I like pizzas"]},
   {prompt:"sześć ziemniaków",answers:["six potatoes"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Fabulous Food — final test 📝🏆",minutes:15,untimed:true,sections:[
   {name:"Vegetables 🥕",qs:[
    {q:"🥕 This is a…",opts:["carrot","cabbage","cucumber"],correct:0},
    {q:"🍄 This is a…",opts:["mushroom","onion","potato"],correct:0},
    {q:"It's long and green. We put it in a salad.",opts:["a cucumber","a tomato","an onion"],correct:0},
    {q:"It's red and round. We make ketchup with it.",opts:["a tomato","a potato","a pepper"],correct:0},
    {q:"It can make you cry!",opts:["an onion","a lettuce","a mushroom"],correct:0},
    {type:"type",q:"🥔 p _ t _ t o",answers:["potato"]},
    {type:"type",q:"🥬 c a b b _ _ e",answers:["cabbage"]},
   ]},
   {name:"One → many 🔢",qs:[
    {q:"two…",opts:["tomatoes","tomatos","tomato"],correct:0},
    {q:"five…",opts:["carrots","carrotes","carrot"],correct:0},
    {q:"three…",opts:["sandwiches","sandwichs","sandwich"],correct:0},
    {q:"Can I have ___ onion, please?",opts:["an","a","two"],correct:0},
    {q:"🍄🍄🍄🍄🍄🍄🍄 How many?",opts:["seven mushrooms","six mushrooms","eight mushrooms"],correct:0},
    {type:"type",q:"🥔🥔🥔🥔 four p_______",answers:["potatoes"]},
   ]},
   {name:"Can I have…? 🙋",qs:[
    {q:"Can I have two peppers, ___?",opts:["please","thank you","here you are"],correct:0},
    {q:"A: Can I have a pizza, please? B: …",opts:["Yes, of course.","No, it isn't.","Thank you."],correct:0},
    {q:"You give a sandwich to a friend. You say:",opts:["Here you are.","Can I have a sandwich?","Is it a sandwich?"],correct:0},
    {q:"Your friend gives you a milkshake. You say:",opts:["Thank you!","Here you are.","Yes, of course."],correct:0},
    {q:"Which question is correct?",opts:["Can I have four mushrooms, please?","Can I has four mushrooms, please?","I can have four mushrooms, please?"],correct:0},
    {type:"type",q:"Can I ____ a hamburger, please?",answers:["have"]},
   ]},
   {name:"Is it a…? ❓",qs:[
    {q:"Is it a carrot? — No, it ___.",opts:["isn't","is","aren't"],correct:0},
    {q:"Is it ___ onion?",opts:["an","a","the a"],correct:0},
    {q:"Is it a banana? — Yes, ___!",opts:["it is","it isn't","I am"],correct:0},
    {type:"type",q:"Is it a tomato? — No, it isn't. It's g____. 🥒",answers:["green"]},
   ]},
   {name:"Café 🍔",qs:[
    {q:"🍔 This is a…",opts:["hamburger","sandwich","milkshake"],correct:0},
    {q:"It's a cold sweet drink with milk and ice cream.",opts:["a milkshake","a pizza","a sandwich"],correct:0},
    {q:"Can I have a pizza ___ mushrooms, please?",opts:["with","and","of"],correct:0},
    {type:"type",q:"🍕🍕 two p_____",answers:["pizzas"]},
   ]},
   {name:"Drinks & sugar 🥄",qs:[
    {q:"a ___ of orange juice 🥛",opts:["glass","spoon","sugar"],correct:0},
    {q:"a ___ of cola 🥫",opts:["can","spoon","plate"],correct:0},
    {q:"Which drink has got no sugar?",opts:["water","cola","lemonade"],correct:0},
    {q:"There ___ six spoons of sugar in it.",opts:["are","is","am"],correct:0},
    {q:"Cola and lemonade are ___ drinks.",opts:["fizzy","green","hungry"],correct:0},
    {type:"type",q:"🥄 You count sugar in s_____.",answers:["spoons"]},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Read: 'Hi! I'm Ola. I like vegetables. I like carrots and peppers, but I don't like onions. My favourite food is pizza with mushrooms. My favourite drink is a glass of apple juice.' — What vegetables does Ola like?",opts:["carrots and peppers","onions and carrots","mushrooms and onions"],correct:0},
    {q:"Same text: What doesn't Ola like?",opts:["onions","peppers","pizza"],correct:0},
    {q:"Same text: Ola's favourite drink is…",opts:["a glass of apple juice","a can of cola","a bottle of water"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Can I have three cucumbers, please? — Yes, of course. Here you are.",q:"What does the customer want?",opts:["three cucumbers","three cabbages","two cucumbers"],correct:0},
    {say:"Is it a potato? — No, it isn't. It's orange and long.",q:"What is it?",opts:["a carrot","a potato","a tomato"],correct:0},
    {say:"Can I have a pizza with peppers and onions, please?",q:"What's on the pizza?",opts:["peppers and onions","mushrooms and onions","peppers and cheese"],correct:0},
    {say:"There are about seven spoons of sugar in this can of cola.",q:"How many spoons of sugar?",opts:["seven","two","eleven"],correct:0},
   ]},
  ]},
 ]};

/* =====================================================================
   The new step types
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
function voices(){try{const v=speechSynthesis.getVoices();return v.filter(x=>/^en[-_]GB/i.test(x.lang)).concat(v.filter(x=>/^en/i.test(x.lang)&&!/^en[-_]GB/i.test(x.lang)));}catch(e){return [];}}
function talk(lines){try{speechSynthesis.cancel();const vs=voices();lines.forEach(([t,who])=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=0.92;
  if(vs.length)u.voice=vs[who==='me'?0:Math.min(1,vs.length-1)];u.pitch=who==='me'?1.15:0.92;speechSynthesis.speak(u);});}catch(e){}}
const head=(tag,z,sub)=>`${zoneTag(tag)}<h2 class="title">${z.title}</h2>${sub!==false&&z.sub?`<p class="sub">${z.sub}</p>`:''}`;
function finish(i,tag,okN,n,msg){const z=zones[i],s=PX[i];if(!s.rec){s.rec=1;recordZoneStars(okN,n);}
  return `${head(tag,z,false)}<div class="ff-done"><div class="ff-big">🎉</div>${msg||`Right the first time: <b>${okN} / ${n}</b>`}</div><div class="ff-row"><button class="btn secondary" onclick="FF_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
window.FF_again=i=>{try{speechSynthesis.cancel();}catch(e){}delete PX[i];rp();};
const rnd=(k,a,b)=>{const x=Math.sin(k*9301+49297)*233280;return a+(x-Math.floor(x))*(b-a);};  // fixed "random" so pictures don't jump

/* ---------- stall: market stall / café counter ---------- */
const stReq=want=>`Can I have ${FF_list(want.map(([w,n])=>FF_ph(w,n)))}, please?`;
function stRender(i){const z=zones[i],R=z.rounds,n=R.length,s=pst(i,()=>({k:0,ok:0,miss:false,bas:{},ph:'ask',memo:true,heard:0,msg:'',ord:{}}));
  if(s.k>=n)return finish(i,z.theme==='cafe'?'CAFÉ COUNTER':'MARKET STALL',s.ok,n,`All customers are happy! 😊<br>Right the first time: <b>${s.ok} / ${n}</b>`);
  const r=R[s.k],listen=r.listen!==undefined?r.listen:z.listen,memo=r.memo!==undefined?r.memo:z.memo,req=stReq(r.want),cafe=z.theme==='cafe';
  const seller=cafe?{e:'👨‍🍳',n:'You (at Café Crunch)'}:{e:'👵',n:'Granny Rosa & you'};
  let bub;
  if(s.ph==='done')bub=`<b>Thank you!</b> 😊`;
  else if(memo&&s.memo)bub=`<div class="st-list"><b>📝 Shopping list</b>${r.want.map(([w,c])=>`<span>${FF_pic(w)} ${FF_ph(w,c)}</span>`).join('')}</div><button class="btn btn-gold st-mini" onclick="ST_hide(${i})">I remember! 🙈</button>`;
  else if(memo)bub=`<span class="st-q">📝 ? ? ?</span> <button class="st-peek" onclick="ST_peek(${i})">👀 Peek</button>`;
  else if(listen&&!(s.miss&&s.heard>1)&&s.ph==='ask')bub=`<span class="st-q">🎧 Listen!</span>`;
  else bub=req;
  const speakBtn=(!memo||s.ph!=='ask')?`<button class="shd-say" onclick="ST_say(${i})">🔊</button>`:'';
  const crates=z.goods.map((w,g)=>`<button class="st-crate${cafe?' cafe':''}" ${s.ph!=='ask'||(memo&&s.memo)?'disabled':''} onclick="ST_add(${i},${g})"><span class="st-pile">${FF_pic(w)}${FF_pic(w)}${FF_pic(w)}</span><b>${w}</b></button>`).join('');
  const inB=Object.keys(s.bas).filter(w=>s.bas[w]>0);
  const basket=inB.length?inB.map(w=>`<button class="st-item" ${s.ph!=='ask'?'disabled':''} onclick="ST_rem(${i},'${w}')" title="take one out">${Array.from({length:s.bas[w]},()=>FF_pic(w)).join('')}<small>${FF_ph(w,s.bas[w])}</small></button>`).join(''):`<span class="st-empty">${cafe?'The tray is empty.':'The basket is empty.'} Tap the ${cafe?'food':'crates'}!</span>`;
  let act='';
  if(s.ph==='ask')act=`<div class="ff-row"><button class="btn btn-gold" ${inB.length?'':'disabled'} onclick="ST_give(${i})">${cafe?'🍽️ Serve it':'🧺 Give the basket'}</button>${inB.length?`<button class="btn secondary" onclick="ST_clear(${i})">↩ Start again</button>`:''}</div>`;
  if(s.ph==='say'){const opts=cafe?["Yes, of course. Here you are.","No, it isn't.","Can I have a pizza, please?"]:["Here you are.","Thank you.","Is it a carrot?"];const ord=s.ord[s.k]||(s.ord[s.k]=shuffle([0,1,2]));
    act=`<div class="st-sayq">💬 You give the ${cafe?'tray':'basket'}. What do you say?</div><div class="ff-opts">${ord.map(j=>`<button class="ff-opt${s.wrong===j?' wrong':''}" onclick="ST_pick(${i},${j})">${opts[j]}</button>`).join('')}</div>`;}
  if(s.ph==='done')act=`<div class="ff-row"><button class="btn btn-gold" onclick="ST_next(${i})">${s.k+1<n?'Next customer →':'Finish ✔'}</button></div>`;
  return `${head(cafe?'CAFÉ COUNTER':'MARKET STALL',z)}
  <div class="st-top"><div class="st-cust"><span class="st-av">${r.who}</span><small>${r.name}</small></div><div class="st-bub">${bub}${speakBtn}</div><span class="ff-n">${s.k+1} / ${n}</span></div>
  <div class="st-stall${cafe?' cafe':''}"><div class="st-awn"></div><div class="st-crates">${crates}</div></div>
  <div class="st-bas${cafe?' cafe':''}"><span class="st-bic">${cafe?'🍽️':'🧺'}</span><div class="st-in">${basket}</div></div>
  ${s.ph==='done'?`<div class="st-hya">${seller.e} <b>Here you are.</b> &nbsp;·&nbsp; ${r.who} <b>Thank you!</b></div>`:''}
  <p class="ff-msg">${s.msg}</p>${act}${navRow(true)}`;}
window.ST_say=i=>{const s=PX[i],z=zones[i],r=z.rounds[s.k];s.heard++;say(stReq(r.want));if(s.miss)rp();};
window.ST_hide=i=>{PX[i].memo=false;PX[i].msg='🧠 Now fill the basket from memory!';rp();};
window.ST_peek=i=>{const s=PX[i];s.memo=true;s.miss=true;s.msg='';rp();};
window.ST_add=(i,g)=>{const s=PX[i],w=zones[i].goods[g];s.bas[w]=(s.bas[w]||0)+1;s.msg='';try{sfx('tap');}catch(e){}rp();};
window.ST_rem=(i,w)=>{const s=PX[i];if(s.bas[w])s.bas[w]--;rp();};
window.ST_clear=i=>{PX[i].bas={};rp();};
window.ST_give=i=>{const z=zones[i],s=PX[i],r=z.rounds[s.k],want={};r.want.forEach(([w,c])=>want[w]=c);
  const listen=r.listen!==undefined?r.listen:z.listen;
  const extra=Object.keys(s.bas).find(w=>s.bas[w]>0&&!want[w]);
  const wrongN=r.want.find(([w,c])=>(s.bas[w]||0)!==c);
  if(!extra&&!wrongN){s.msg='';if(s.k%2===0){s.ph='say';rp();}else stWin(i);return;}
  s.miss=true;miss();
  if(listen&&s.heard<2){s.msg='❌ Not quite! Listen again 🔊';s.heard=Math.max(s.heard,0);}
  else if(extra)s.msg=`❌ ${r.name} doesn't want ${FF_pl(extra)}!`;
  else{const have=s.bas[wrongN[0]]||0;s.msg=have?`❌ Count again! You've got ${FF_ph(wrongN[0],have)}.`:`❌ Look again — what else does ${r.name} want?`;}
  if(listen)s.heard++;rp();};
function stWin(i){const z=zones[i],s=PX[i];s.ph='done';if(!s.miss){s.ok++;pts(5);}ok();s.msg='';talk([[z.theme==='cafe'?'Yes, of course. Here you are.':'Here you are.','me'],['Thank you!','them']]);rp();}
window.ST_pick=(i,j)=>{const s=PX[i];if(j===0){s.wrong=null;stWin(i);}else{s.wrong=j;s.miss=true;miss();rp();}};
window.ST_next=i=>{const s=PX[i];s.k++;s.bas={};s.ph='ask';s.miss=false;s.memo=true;s.heard=0;s.msg='';s.wrong=null;rp();
  const z=zones[i],r=z.rounds[s.k];if(r){const listen=r.listen!==undefined?r.listen:z.listen;if(listen)setTimeout(()=>{s.heard=1;say(stReq(r.want));},400);}};

/* ---------- plural: count, choose the number, choose the word ---------- */
function plRender(i){const z=zones[i],n=z.items.length,s=pst(i,()=>({k:0,ok:0,miss:false,ph:'num',tap:[],wrong:null,ord:{}}));
  if(s.k>=n)return finish(i,'COUNT AND SAY',s.ok,n);
  const it=z.items[s.k],w=it.w;
  const pics=Array.from({length:it.n},(_,j)=>{const t=s.tap.indexOf(j);return `<button class="pl-pic" style="transform:rotate(${rnd(s.k*10+j,-14,14).toFixed(0)}deg)" onclick="PL_tap(${i},${j})">${FF_pic(w)}${t>=0?`<i>${t+1}</i>`:''}</button>`;}).join('');
  let act;
  if(s.ph==='num')act=`<div class="pl-q">How many? 🔢</div><div class="pl-nums">${[1,2,3,4,5,6,7,8].map(c=>`<button class="pl-num${s.wrong===c?' wrong':''}" onclick="PL_num(${i},${c})">${FF_NUM[c]}</button>`).join('')}</div>`;
  else{const right=FF_ph(w,it.n);
    const opts=s.ord[s.k]||(s.ord[s.k]=shuffle(it.n===1?[right,(FF_art(w)==='a'?'an ':'a ')+w,'one '+FF_pl(w)]:[right,FF_NUM[it.n]+' '+w,FF_NUM[it.n]+' '+(FF_pl(w).endsWith('es')?w+'s':w+'es')]));
    act=s.ph==='word'?`<div class="pl-q">✔ ${FF_NUM[it.n]}! Now choose the right words:</div><div class="ff-opts row">${opts.map(o=>`<button class="ff-opt${s.wrong===o?' wrong':''}" onclick="PL_word(${i},'${o}')">${o}</button>`).join('')}</div>`
      :`<div class="pl-say">🙋 Can I have <b>${right}</b>, please? <button class="shd-say" onclick="PL_say(${i})">🔊</button></div><div class="ff-row"><button class="btn btn-gold" onclick="PL_next(${i})">${s.k+1<n?'Next →':'Finish ✔'}</button></div>`;}
  return `${head('COUNT AND SAY',z)}<div class="pl-top"><span class="ff-n">${s.k+1} / ${n}</span><small>👆 Tap to count</small></div><div class="pl-field">${pics}</div>${act}${navRow(true)}`;}
window.PL_tap=(i,j)=>{const s=PX[i];if(s.tap.indexOf(j)<0){s.tap.push(j);const c=s.tap.length;if(c<=10)say(FF_NUM[c]);}rp();};
window.PL_num=(i,c)=>{const s=PX[i],it=zones[i].items[s.k];if(c===it.n){s.ph='word';s.wrong=null;ok();say(FF_NUM[c]);}else{s.wrong=c;s.miss=true;miss();}rp();};
window.PL_word=(i,o)=>{const s=PX[i],it=zones[i].items[s.k],right=FF_ph(it.w,it.n);if(o===right){s.ph='done';s.wrong=null;if(!s.miss){s.ok++;pts(5);}ok();say(`Can I have ${right}, please?`);}else{s.wrong=o;s.miss=true;miss();}rp();};
window.PL_say=i=>{const s=PX[i],it=zones[i].items[s.k];say(`Can I have ${FF_ph(it.w,it.n)}, please?`);};
window.PL_next=i=>{const s=PX[i];s.k++;s.ph='num';s.tap=[];s.miss=false;s.wrong=null;rp();};

/* ---------- pizza chef ---------- */
const pzReq=t=>`Can I have a pizza with ${FF_list(t.map(FF_pl))}, please?`;
function pzRender(i){const z=zones[i],O=z.orders,n=O.length+(z.free?1:0),s=pst(i,()=>({k:0,ok:0,miss:false,top:[],ph:'make',msg:'',heard:0,ord:{}}));
  if(s.k>=n)return finish(i,'PIZZA CHEF',s.ok,n,`What a pizza chef! 👨‍🍳<br>Right the first time: <b>${s.ok} / ${n}</b>`);
  const free=s.k>=O.length,o=free?{who:'🙋',name:'You',want:s.top}:O[s.k];
  const pizza=`<div class="pz-pizza${s.ph==='done'||s.ph==='fin'?' baked':''}"><div class="pz-base"></div>${s.top.map((w,t)=>{const ti=z.toppings.indexOf(w),m=s.top.length;return [0,1,2,3,4,5].map(q=>{const a=(q*60+t*60/m+12+rnd(ti*9+q,-6,6))*Math.PI/180,r=q%2?31:17;return `<span class="pz-t" style="left:${(50+r*Math.cos(a)).toFixed(1)}%;top:${(50+r*Math.sin(a)).toFixed(1)}%;transform:translate(-50%,-50%) rotate(${rnd(ti*7+q,-30,30).toFixed(0)}deg)">${FF_pic(w)}</span>`;}).join('');}).join('')}</div>`;
  const tops=z.toppings.map(w=>`<button class="pz-btn${s.top.includes(w)?' on':''}" ${s.ph==='make'||s.ph==='free'?'':'disabled'} onclick="PZ_tog(${i},'${w}')">${FF_pic(w)}<b>${FF_pl(w)}</b></button>`).join('');
  let ticket,act='';
  if(free){ticket=`<b>🙋 Your pizza!</b> Choose 1, 2 or 3 toppings. Then order it.`;
    if(s.ph==='make'||s.ph==='free')act=`<div class="ff-row"><button class="btn btn-gold" ${s.top.length&&s.top.length<=3?'':'disabled'} onclick="PZ_order(${i})">🛎️ Order it</button></div>${s.top.length>3?'<p class="ff-msg">Only 3 toppings, please! 😄</p>':''}`;
    if(s.ph==='pick'){const right=pzReq(s.top),o2=`Can I have a pizza with ${FF_list(s.top)}, please?`,o3=`Can I has a pizza with ${FF_list(s.top.map(FF_pl))}, please?`;
      const opts=[right,o2===right?`Can I have pizza with ${FF_list(s.top.map(FF_pl))} please?`:o2,o3];const ord=s.ord.f||(s.ord.f=shuffle([0,1,2]));
      act=`<div class="st-sayq">💬 How do you order it? Choose the correct question.</div><div class="ff-opts">${ord.map(j=>`<button class="ff-opt${s.wrong===j?' wrong':''}" onclick="PZ_pick(${i},${j})">${opts[j]}</button>`).join('')}</div>`;}
    if(s.ph==='fin')act=`<div class="st-hya">🙋 <b>${pzReq(s.top)}</b><br>👨‍🍳 <b>Yes, of course. Here you are!</b></div><div class="ff-row"><button class="btn btn-gold" onclick="PZ_next(${i})">Finish ✔</button></div>`;}
  else{const hide=o.listen&&!(s.miss&&s.heard>1)&&s.ph==='make';
    ticket=`<span class="st-av sm">${o.who}</span><div><small>${o.name}</small>${hide?'<b>🎧 Listen!</b>':`<b>${pzReq(o.want)}</b>`}</div><button class="shd-say" onclick="PZ_say(${i})">🔊</button>`;
    if(s.ph==='make')act=`<div class="ff-row"><button class="btn btn-gold" ${s.top.length?'':'disabled'} onclick="PZ_bake(${i})">🔥 Bake it!</button>${s.top.length?`<button class="btn secondary" onclick="PZ_clear(${i})">↩ Clean pizza</button>`:''}</div>`;
    else act=`<div class="st-hya">👨‍🍳 <b>Here you are!</b> &nbsp;·&nbsp; ${o.who} <b>Thank you! Yum!</b></div><div class="ff-row"><button class="btn btn-gold" onclick="PZ_next(${i})">${s.k+1<n?'Next order →':'Finish ✔'}</button></div>`;}
  return `${head('PIZZA CHEF',z)}<div class="pz-ticket"><span class="ff-n">${s.k+1} / ${n}</span>${ticket}</div>
  <div class="pz-wrap">${pizza}<div class="pz-btns">${tops}</div></div><p class="ff-msg">${s.msg}</p>${act}${navRow(true)}`;}
window.PZ_say=i=>{const s=PX[i],o=zones[i].orders[s.k];s.heard++;say(pzReq(o.want));if(s.miss)rp();};
window.PZ_tog=(i,w)=>{const s=PX[i],j=s.top.indexOf(w);if(j>=0)s.top.splice(j,1);else s.top.push(w);s.msg='';try{sfx('tap');}catch(e){}rp();};
window.PZ_clear=i=>{PX[i].top=[];rp();};
window.PZ_bake=i=>{const s=PX[i],o=zones[i].orders[s.k];const lack=o.want.find(w=>!s.top.includes(w)),extra=s.top.find(w=>!o.want.includes(w));
  if(!lack&&!extra){s.ph='done';s.msg='';if(!s.miss){s.ok++;pts(5);}ok();talk([['Here you are!','me'],['Thank you! Yum!','them']]);}
  else{s.miss=true;miss();s.msg=o.listen&&s.heard<2?'❌ Not quite! Listen again 🔊':extra?`❌ ${o.name} doesn't want ${FF_pl(extra)}!`:`❌ ${o.name} wants ${FF_pl(lack)} too!`;if(o.listen)s.heard++;}
  rp();};
window.PZ_order=i=>{PX[i].ph='pick';rp();};
window.PZ_pick=(i,j)=>{const s=PX[i];if(j===0){s.ph='fin';s.wrong=null;if(!s.miss){s.ok++;pts(5);}ok();talk([[pzReq(s.top),'me'],['Yes, of course. Here you are!','them']]);}else{s.wrong=j;s.miss=true;miss();}rp();};
window.PZ_next=i=>{const s=PX[i],z=zones[i];s.k++;s.top=[];s.ph='make';s.miss=false;s.msg='';s.heard=0;s.wrong=null;rp();
  const o=z.orders[s.k];if(o&&o.listen)setTimeout(()=>{s.heard=1;say(pzReq(o.want));},400);};

/* ---------- drinks bar ---------- */
const DR_DRINKS=[["water","#cfe9ff","💧"],["milk","#fbfbff","🥛"],["orange juice","#ffa62b","🍊"],["apple juice","#f2d04a","🍏"],["cola","#5b2a12","🫧"],["lemonade","#f3f08a","🍋"],["milkshake","#f7b6c8","🍓"]];
const drCol=d=>(DR_DRINKS.find(x=>x[0]===d)||[0,'#ccc'])[1];
const drReq=r=>`Can I have a ${r.c} of ${r.d}, please?`;
function drRender(i){const z=zones[i],n=z.rounds.length,s=pst(i,()=>({k:0,ok:0,miss:false,c:null,d:null,ph:'make',msg:'',heard:0}));
  if(s.k>=n)return finish(i,'DRINKS BAR',s.ok,n);
  const r=z.rounds[s.k],hide=r.listen&&!(s.miss&&s.heard>1)&&s.ph==='make';
  const pre=`<div class="dr-pre">${FF_cont(s.c||'glass',s.d?drCol(s.d):null,true)}<b>${s.c||s.d?`a ${s.c||'…'} of ${s.d||'…'}`:'Choose ⬇️'}</b></div>`;
  const cs=['glass','can','bottle'].map(c=>`<button class="dr-c${s.c===c?' on':''}" onclick="DR_c(${i},'${c}')">${FF_cont(c,c==='can'?'#9aa3b2':null)}<b>${c}</b></button>`).join('');
  const ds=DR_DRINKS.map(([d,col,e])=>`<button class="dr-d${s.d===d?' on':''}" onclick="DR_d(${i},'${d}')"><i style="background:${col}"></i>${e} ${d}</button>`).join('');
  const act=s.ph==='make'?`<div class="ff-row"><button class="btn btn-gold" ${s.c&&s.d?'':'disabled'} onclick="DR_serve(${i})">🥤 Serve it</button></div>`
    :`<div class="st-hya">🧑‍🍳 <b>Here you are.</b> &nbsp;·&nbsp; ${r.who} <b>Thank you!</b></div><div class="ff-row"><button class="btn btn-gold" onclick="DR_next(${i})">${s.k+1<n?'Next customer →':'Finish ✔'}</button></div>`;
  return `${head('DRINKS BAR',z)}<div class="st-top"><div class="st-cust"><span class="st-av">${r.who}</span><small>${r.name}</small></div><div class="st-bub">${hide?'<span class="st-q">🎧 Listen!</span>':drReq(r)}<button class="shd-say" onclick="DR_say(${i})">🔊</button></div><span class="ff-n">${s.k+1} / ${n}</span></div>
  <div class="dr-wrap">${pre}<div><div class="dr-h">1️⃣ glass, can or bottle?</div><div class="dr-cs">${cs}</div><div class="dr-h">2️⃣ What drink?</div><div class="dr-ds">${ds}</div></div></div>
  <p class="ff-msg">${s.msg}</p>${act}${navRow(true)}`;}
window.DR_say=i=>{const s=PX[i];s.heard++;say(drReq(zones[i].rounds[s.k]));if(s.miss)rp();};
window.DR_c=(i,c)=>{const s=PX[i];if(s.ph!=='make')return;s.c=c;s.msg='';rp();};
window.DR_d=(i,d)=>{const s=PX[i];if(s.ph!=='make')return;s.d=d;s.msg='';rp();};
window.DR_serve=i=>{const s=PX[i],r=zones[i].rounds[s.k];
  if(s.c===r.c&&s.d===r.d){s.ph='done';s.msg='';if(!s.miss){s.ok++;pts(5);}ok();talk([['Here you are.','me'],['Thank you!','them']]);}
  else{s.miss=true;miss();s.msg=r.listen&&s.heard<2?'❌ Not quite! Listen again 🔊':s.c!==r.c?`❌ ${r.name} doesn't want a ${s.c}!`:`❌ Wrong drink! ${r.name} doesn't want ${s.d}.`;if(r.listen)s.heard++;}
  rp();};
window.DR_next=i=>{const s=PX[i],z=zones[i];s.k++;s.c=null;s.d=null;s.ph='make';s.miss=false;s.msg='';s.heard=0;rp();
  const r=z.rounds[s.k];if(r&&r.listen)setTimeout(()=>{s.heard=1;say(drReq(r));},400);};

/* ---------- sugar detective ---------- */
const band=n=>n===0?0:n<=4?1:2;
const SU_SHELF=['0 spoons 💧','1–4 spoons','5–7 spoons 😮'];
function suRender(i){const z=zones[i],n=z.items.length,s=pst(i,()=>({k:0,ok:0,g:null,ph:'guess',shelf:[]}));
  const shelf=`<div class="su-shelf">${SU_SHELF.map((h,b)=>`<div class="su-sh b${b}"><b>${h}</b><div>${s.shelf.filter(x=>band(x.n)===b).map(x=>`<span title="a ${x.c} of ${x.d}">${FF_cont(x.c,drCol(x.d))}<small>${x.d}</small></span>`).join('')}</div></div>`).join('')}</div>`;
  if(s.k>=n){if(!s.rec){s.rec=1;recordZoneStars(s.ok,n);}
    return `${head('SUGAR DETECTIVE',z,false)}${shelf}<div class="ff-done">🔍 Great detective work! Good guesses: <b>${s.ok} / ${n}</b><br>💧 Water and milk are the best drinks for every day!</div><div class="ff-row"><button class="btn secondary" onclick="FF_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
  const it=z.items[s.k],txt=`a ${it.c} of ${it.d}`;
  const spoons=[1,2,3,4,5,6,7,8].map(c=>`<button class="su-sp${s.g!==null&&c<=s.g?' on':''}" ${s.ph==='guess'?'':'disabled'} onclick="SU_g(${i},${c})">🥄<small>${c}</small></button>`).join('');
  let act;
  if(s.ph==='guess')act=`<div class="su-row"><button class="su-zero${s.g===0?' on':''}" onclick="SU_g(${i},0)">🚫 0</button>${spoons}</div>
    <p class="ff-msg">${s.g===null?'Tap the spoons to guess!':`Your guess: <b>${s.g} spoon${s.g===1?'':'s'}</b>`}</p><div class="ff-row"><button class="btn btn-gold" ${s.g===null?'disabled':''} onclick="SU_check(${i})">🔍 Check</button></div>`;
  else{const good=band(s.g)===band(it.n);
    act=`<div class="su-real">${it.n?Array.from({length:it.n},(_,j)=>`<span style="animation-delay:${j*.12}s">🥄🍬</span>`).join(''):'<span>💧 no sugar!</span>'}</div>
    <div class="ff-done ${good?'':'meh'}">${s.g===it.n?'🎯 Spot on!':good?'👍 Good guess!':'😮 Wow!'} There ${it.n===1?'is':'are'} <b>${it.n===0?'no':'about '+FF_NUM[it.n]} spoon${it.n===1?'':'s'}</b> of sugar in ${txt}.<br><small>Your guess: ${s.g}</small></div>
    <div class="ff-row"><button class="btn btn-gold" onclick="SU_next(${i})">${s.k+1<n?'Put it on the shelf →':'Finish ✔'}</button></div>`;}
  return `${head('SUGAR DETECTIVE',z)}<div class="su-top"><span class="ff-n">${s.k+1} / ${n}</span><div class="su-drink">${FF_cont(it.c,drCol(it.d),true)}</div><div><b class="su-name">${txt}</b><button class="shd-say" onclick="SU_say(${i})">🔊</button><p>How many spoons of sugar are in it?</p></div></div>${act}${shelf}${navRow(true)}`;}
window.SU_say=i=>{const s=PX[i],it=zones[i].items[s.k];say(`a ${it.c} of ${it.d}`);};
window.SU_g=(i,c)=>{PX[i].g=c;rp();};
window.SU_check=i=>{const s=PX[i],it=zones[i].items[s.k];s.ph='show';if(band(s.g)===band(it.n)){s.ok++;pts(5);ok();}else miss();
  say(it.n?`There are about ${FF_NUM[it.n]} spoons of sugar in a ${it.c} of ${it.d}.`:`There is no sugar in a ${it.c} of ${it.d}.`);rp();};
window.SU_next=i=>{const s=PX[i];s.shelf.push(zones[i].items[s.k]);s.k++;s.g=null;s.ph='guess';rp();};

/* ---------- mystery bag ---------- */
function myRender(i){const z=zones[i],n=z.rounds.length,s=pst(i,()=>({k:0,ok:0,tried:[],clue:1,ph:'guess',last:null}));
  if(s.k>=n)return finish(i,'MYSTERY BAG',s.ok,n,`You found them all! 🕵️<br>Found with 0–2 wrong guesses: <b>${s.ok} / ${n}</b>`);
  const r=z.rounds[s.k],won=s.ph==='won';
  const clues=r.clues.slice(0,s.clue).map((c,j)=>`<li class="${j===s.clue-1&&!won?'new':''}">🔎 ${c}</li>`).join('');
  const tiles=z.choices.map(w=>`<button class="my-t${s.tried.includes(w)?' no':''}${won&&w===r.w?' yes':''}" ${won||s.tried.includes(w)?'disabled':''} onclick="MY_ask(${i},'${w}')">${FF_pic(w)}<b>${w}</b></button>`).join('');
  return `${head('MYSTERY BAG',z)}<div class="my-top"><div class="my-bag${won?' open':''}">${won?FF_pic(r.w):'<b class="my-qm">?</b>'}<i class="my-bi">🛍️</i></div><div class="my-side"><span class="ff-n">${s.k+1} / ${n}</span><ul class="my-clues">${clues}</ul>
  ${s.last?`<div class="my-chat"><div class="my-q">🙋 ${s.last.q}</div><div class="my-a ${s.last.yes?'yes':''}">🛍️ ${s.last.a}</div></div>`:''}</div></div>
  ${won?`<div class="ff-row"><button class="btn btn-gold" onclick="MY_next(${i})">${s.k+1<n?'Next bag →':'Finish ✔'}</button></div>`:`<div class="pl-q">Tap to ask: “Is it a…?”</div>`}
  <div class="my-grid">${tiles}</div>${navRow(true)}`;}
window.MY_ask=(i,w)=>{const z=zones[i],s=PX[i],r=z.rounds[s.k];const q=`Is it ${FF_art(w)} ${w}?`;
  if(w===r.w){s.ph='won';s.last={q,a:"Yes, it is! 🎉",yes:1};if(s.tried.length<=2){s.ok++;pts(5);}ok();talk([[q,'me'],['Yes, it is!','them']]);}
  else{s.tried.push(w);const more=s.clue<r.clues.length;if(more)s.clue++;const a=`No, it isn't.${more?' '+r.clues[s.clue-1]:''}`;s.last={q,a};bad();talk([[q,'me'],[a,'them']]);}
  rp();};
window.MY_next=i=>{const s=PX[i];s.k++;s.tried=[];s.clue=1;s.ph='guess';s.last=null;rp();};

/* ---------- secret food code ---------- */
const CD_KEY={a:[["🍎","apple"],["🥑","avocado"]],b:[["🍌","banana"],["🍞","bread"]],c:[["🍰","cake"],["🧀","cheese"]],d:[["🍩","doughnut"]],e:[["🥚","egg"]],
 g:[["🍇","grapes"]],h:[["🍯","honey"],["🍔","hamburger"]],i:[["🍦","ice cream"]],k:[["🥝","kiwi"]],l:[["🍋","lemon"],["🍭","lollipop"]],m:[["🥛","milk"],["🍈","melon"]],
 n:[["🍜","noodles"],["🥜","nuts"]],o:[["🍊","orange"],["🫒","olive"]],p:[["🍐","pear"],["🍑","peach"]],r:[["🍚","rice"]],s:[["🍓","strawberry"],["🥪","sandwich"]],
 t:[["🍵","tea"],["🌮","taco"]],w:[["🍉","watermelon"]],z:[["🦓","zebra"]]};
window.CD_KEY=CD_KEY;
function cdPics(word){const used={};return word.split('').map(ch=>{const l=CD_KEY[ch];const u=used[ch]=(used[ch]||0)+1;return l[(u-1)%l.length];});}
function cdRender(i){const z=zones[i],n=z.words.length,s=pst(i,()=>({k:0,ok:0,pos:0,miss:false,wrong:null,help:false,pad:{}}));
  if(s.k>=n)return finish(i,'SECRET CODE',s.ok,n,`Code cracked! 🕵️<br>No mistakes: <b>${s.ok} / ${n}</b>`);
  const w=z.words[s.k],P=cdPics(w),done=s.pos>=w.length;
  const pad=s.pad[s.k]||(s.pad[s.k]=shuffle([...new Set(w.split(''))].concat(shuffle('abcdeghiklmnoprst'.split('').filter(c=>!w.includes(c))).slice(0,Math.max(3,9-new Set(w).size)))));
  const slots=P.map(([e,name],j)=>`<div class="cd-s${j===s.pos&&!done?' cur':''}${j<s.pos?' ok':''}"><span class="cd-e">${e}</span>${s.help?`<small>${name}</small>`:''}<b>${j<s.pos?w[j]:'?'}</b></div>`).join('');
  return `${head('SECRET CODE',z)}<div class="cd-top"><span class="ff-n">${s.k+1} / ${n}</span><button class="btn secondary st-mini" onclick="CD_help(${i})">💡 ${s.help?'Hide':'Show'} the names</button></div>
  <div class="cd-slots">${slots}</div>
  ${done?`<div class="ff-done"><span class="cd-ans">${w.toUpperCase()}</span> ${FD[w]?FF_pic(w):''}<br>You cracked the code! <button class="shd-say" onclick="CD_say(${i})">🔊</button></div><div class="ff-row"><button class="btn btn-gold" onclick="CD_next(${i})">${s.k+1<n?'Next code →':'Finish ✔'}</button></div>`
   :`<div class="pl-q">What's the first letter of ${P[s.pos][0]}?</div><div class="cd-pad">${pad.map(c=>`<button class="cd-k${s.wrong===c?' wrong':''}" onclick="CD_key(${i},'${c}')">${c}</button>`).join('')}</div>`}${navRow(true)}`;}
window.CD_help=i=>{const s=PX[i];s.help=!s.help;rp();};
window.CD_say=i=>{const s=PX[i];say(zones[i].words[s.k]);};
window.CD_key=(i,c)=>{const s=PX[i],w=zones[i].words[s.k];if(c===w[s.pos]){s.pos++;s.wrong=null;try{sfx('tap');}catch(e){}
    if(s.pos>=w.length){if(!s.miss){s.ok++;pts(5);}ok();say(w);}}else{s.wrong=c;s.miss=true;miss();}rp();};
window.CD_next=i=>{const s=PX[i];s.k++;s.pos=0;s.miss=false;s.wrong=null;rp();};

/* ---------- missing letters for points ---------- */
function gpRender(i){const z=zones[i],n=z.cards.length,s=pst(i,()=>({open:null,done:{},pts:0,pos:0,miss:false,wrong:null,pad:{}}));
  const max=z.cards.reduce((a,c)=>a+c.h.length,0),solved=Object.keys(s.done).length;
  const board=`<div class="gp-score">⭐ Points: <b>${s.pts}</b> / ${max} &nbsp;·&nbsp; Cards: ${solved} / ${n}</div>`;
  if(solved>=n){const clean=Object.values(s.done).filter(d=>d.clean).length;if(!s.rec){s.rec=1;recordZoneStars(clean,n);}
    return `${head('MISSING LETTERS',z,false)}${board}<div class="ff-done"><div class="ff-big">${s.pts>=max*.8?'🏆':'🎉'}</div>You've got <b>${s.pts}</b> points out of ${max}!</div><div class="ff-row"><button class="btn secondary" onclick="FF_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
  if(s.open===null)return `${head('MISSING LETTERS',z)}${board}<div class="gp-grid">${z.cards.map((c,j)=>{const d=s.done[j];return `<button class="gp-card p${c.h.length}${d?' done':''}" ${d?'disabled':''} onclick="GP_open(${i},${j})">${d?`${FF_pic(c.w)}<b>${c.w}</b><small>${d.clean?'+'+c.h.length:'+0'}</small>`:`<span>${'⭐'.repeat(c.h.length)}</span><b>${c.h.length} point${c.h.length>1?'s':''}</b>`}</button>`;}).join('')}</div>${navRow(true)}`;
  const c=z.cards[s.open],w=c.w,need=c.h.slice().sort((a,b)=>a-b),fin=s.pos>=need.length;
  const word=w.split('').map((ch,j)=>{const hi=need.indexOf(j);return hi<0?`<span>${ch}</span>`:`<span class="gap${hi<s.pos?' ok':''}${hi===s.pos&&!fin?' cur':''}">${hi<s.pos?ch:'_'}</span>`;}).join('');
  const pad=s.pad[s.open]||(s.pad[s.open]=shuffle([...new Set(need.map(j=>w[j]))].concat(shuffle('abcdeghiklmnoprstuz'.split('').filter(x=>!need.some(j=>w[j]===x))).slice(0,4))));
  return `${head('MISSING LETTERS',z)}${board}<div class="gp-open"><div class="gp-pic">${FF_pic(w)}</div><div class="gp-word">${word}</div>
  ${fin?`<div class="ff-done">${s.miss?'✔ Done — but no points this time.':`🌟 +${need.length} point${need.length>1?'s':''}!`}</div><div class="ff-row"><button class="btn btn-gold" onclick="GP_close(${i})">Choose another card →</button></div>`
   :`<div class="cd-pad">${pad.map(x=>`<button class="cd-k${s.wrong===x?' wrong':''}" onclick="GP_key(${i},'${x}')">${x}</button>`).join('')}</div>`}</div>${navRow(true)}`;}
window.GP_open=(i,j)=>{const s=PX[i];s.open=j;s.pos=0;s.miss=false;s.wrong=null;rp();};
window.GP_key=(i,x)=>{const s=PX[i],c=zones[i].cards[s.open],need=c.h.slice().sort((a,b)=>a-b);
  if(x===c.w[need[s.pos]]){s.pos++;s.wrong=null;try{sfx('tap');}catch(e){}if(s.pos>=need.length){s.done[s.open]={clean:!s.miss};if(!s.miss){s.pts+=need.length;pts(need.length*2);}ok();say(c.w);}}
  else{s.wrong=x;s.miss=true;miss();}rp();};
window.GP_close=i=>{PX[i].open=null;rp();};

/* ---------- yum or yuck ---------- */
const lkForm=w=>(FD[w]&&FD[w].like)||FF_pl(w);
function lkRender(i){const z=zones[i],n=z.items.length,s=pst(i,()=>({k:0,yes:[],no:[]}));
  const lists=`<div class="lk-lists"><div class="lk-l yes"><b>😋 I like…</b>${s.yes.map(w=>`<span>${FF_pic(w)} ${lkForm(w)}</span>`).join('')||'<small>…</small>'}</div><div class="lk-l no"><b>😖 I don't like…</b>${s.no.map(w=>`<span>${FF_pic(w)} ${lkForm(w)}</span>`).join('')||'<small>…</small>'}</div></div>`;
  if(s.k>=n){if(!s.rec){s.rec=1;recordZoneStars(n,n);}
    const a=s.yes.length?`I like ${FF_list(s.yes.map(lkForm))}.`:'',b=s.no.length?`I don't like ${FF_list(s.no.map(lkForm))}.`:'';
    return `${head('YUM OR YUCK?',z,false)}${lists}<div class="lk-say">${a?`<p>😋 ${a} <button class="shd-say" onclick="LK_say(${i},0)">🔊</button></p>`:''}${b?`<p>😖 ${b} <button class="shd-say" onclick="LK_say(${i},1)">🔊</button></p>`:''}<small>💡 Say your sentences out loud! Look: I like carrot<b>s</b> — we use the plural (many).</small></div>
    <div class="ff-row"><button class="btn secondary" onclick="FF_again(${i})">🔁 Again</button></div>${navRow(true)}`;}
  const w=z.items[s.k];
  return `${head('YUM OR YUCK?',z)}<div class="lk-card"><span class="ff-n">${s.k+1} / ${n}</span><div class="lk-pic">${FF_pic(w)}</div><b>${w}</b><button class="shd-say" onclick="LK_w(${i})">🔊</button></div>
  <div class="lk-btns"><button class="lk-b yes" onclick="LK(${i},1)">😋<b>I like ${lkForm(w)}.</b></button><button class="lk-b no" onclick="LK(${i},0)">😖<b>I don't like ${lkForm(w)}.</b></button></div>${lists}${navRow(true)}`;}
window.LK_w=i=>say(zones[i].items[PX[i].k]);
window.LK=(i,y)=>{const s=PX[i],w=zones[i].items[s.k];(y?s.yes:s.no).push(w);say(y?`I like ${lkForm(w)}.`:`I don't like ${lkForm(w)}.`);s.k++;try{sfx('tap');}catch(e){}rp();};
window.LK_say=(i,b)=>{const s=PX[i];say(b?`I don't like ${FF_list(s.no.map(lkForm))}.`:`I like ${FF_list(s.yes.map(lkForm))}.`);};

/* ---------- wire them in ---------- */
const R={stall:stRender,plural:plRender,pizza:pzRender,drinks:drRender,sugar:suRender,mystery:myRender,code:cdRender,gaps:gpRender,likes:lkRender};
['stall','plural','pizza','drinks','sugar','mystery','code','gaps'].forEach(t=>GRADED.add(t));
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
const _st=window.SH_utStart;   // untimed: the end time is pushed ~2 years away, so the test never stops on its own
window.SH_utStart=function(i){const z=zones[i];if(z&&z.untimed){const m=z.minutes;z.minutes=1e6;try{_st(i);}finally{z.minutes=m;}}else _st(i);};
const _zt=zoneTasks;
zoneTasks=function(z){switch(z.type){case'stall':case'mystery':case'drinks':return z.rounds.length;case'plural':case'sugar':return z.items.length;case'likes':return Math.ceil(z.items.length/2);
  case'pizza':return z.orders.length+(z.free?1:0);case'code':return z.words.length*2;case'gaps':return z.cards.length;}return _zt(z);};

const css=document.createElement('style');css.textContent=`
img.ffp{width:1.25em;height:1.25em;vertical-align:-.25em;object-fit:contain}
.flash-emoji img.ffp{width:1em;height:1em}
img.ffc{height:auto;vertical-align:middle}
.ff-n{background:#ecb83a;color:#050a30;border-radius:10px;padding:2px 8px;font-weight:800;font-size:13px;flex:none;white-space:nowrap}
.ff-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:12px 0}
.ff-msg{text-align:center;font-weight:800;min-height:22px;margin:6px 0;color:#050a30}
.ff-done{background:#fff3d6;border:2px solid #ecb83a;border-radius:16px;padding:12px;text-align:center;font-size:17px;margin:12px 0;color:#050a30}
.ff-done.meh{background:#fff0f0;border-color:#f0a3ad}
.ff-big{font-size:46px;line-height:1.1}
.ff-opts{display:grid;gap:8px;margin:8px 0}.ff-opts.row{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.ff-opt{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:12px 14px;font:inherit;font-weight:800;font-size:17px;color:#050a30;cursor:pointer;transition:transform .1s}
.ff-opt:hover{border-color:#ecb83a;transform:translateY(-1px)}
.ff-opt.wrong,.pl-num.wrong,.cd-k.wrong{border-color:#e0475b!important;background:#ffe3e3!important;animation:ffShake .35s}
@keyframes ffShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.btn.st-mini{padding:6px 12px;font-size:14px;min-height:0}
/* stall */
.st-top{display:flex;align-items:center;gap:10px;margin:8px 0}
.st-cust{display:flex;flex-direction:column;align-items:center;flex:none;min-width:64px}
.st-av{font-size:46px;line-height:1}.st-av.sm{font-size:34px}.st-cust small{font-weight:800;color:#050a30;font-size:12px;text-align:center}
.st-bub{position:relative;flex:1;background:#fff;border:3px solid #050a30;border-radius:20px;padding:10px 14px;font-weight:800;font-size:18px;color:#050a30;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.st-bub:before{content:"";position:absolute;left:-12px;top:50%;margin-top:-8px;border:8px solid transparent;border-right:12px solid #050a30;border-left:0}
.st-q{color:#8a7d55}.st-peek{border:2px solid #ecb83a;background:#fff6dc;border-radius:999px;padding:4px 10px;font:inherit;font-weight:800;font-size:13px;cursor:pointer}
.st-list{display:flex;flex-direction:column;gap:2px;font-size:17px;background:#fffbe9;border:2px dashed #ecb83a;border-radius:12px;padding:6px 10px;flex:1}
.st-list b{font-size:14px;color:#8a7d55}
.st-stall{background:linear-gradient(180deg,#fff8e6,#f6ead0);border:3px solid #c99a5a;border-radius:18px;overflow:hidden;margin:10px 0}
.st-stall.cafe{background:linear-gradient(180deg,#eef4ff,#fff);border-color:#050a30}
.st-awn{height:22px;background:repeating-linear-gradient(90deg,#050a30 0 28px,#ecb83a 28px 56px);border-bottom-left-radius:12px;border-bottom-right-radius:12px;box-shadow:0 4px 0 #0000001a}
.st-crates{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;padding:10px}
.st-crate{min-width:0;overflow:hidden;background:linear-gradient(180deg,#d9a866,#b97f3c);border:3px solid #8a5a26;border-radius:12px;padding:6px 4px 4px;cursor:pointer;font:inherit;color:#fff;transition:transform .1s;box-shadow:inset 0 -6px 0 #00000022}
.st-crate.cafe{background:linear-gradient(180deg,#ffffff,#eef1fb);border-color:#c9cfe6;color:#050a30}
.st-crate:hover:not(:disabled){transform:translateY(-3px)}.st-crate:active:not(:disabled){transform:scale(.95)}
.st-crate:disabled{opacity:.55;cursor:default}
.st-pile{display:block;font-size:26px;letter-spacing:-8px;white-space:nowrap;line-height:1.2}
.st-crate b{display:block;font-size:14px;background:#00000033;border-radius:8px;margin-top:4px;padding:1px 0}
.st-crate.cafe b{background:#050a3010}
.st-bas{display:flex;align-items:center;gap:10px;background:#fbfaff;border:3px dashed #ecb83a;border-radius:18px;padding:10px;min-height:74px}
.st-bic{font-size:40px;flex:none}.st-in{display:flex;flex-wrap:wrap;gap:8px;flex:1}
.st-item{background:#fff;border:2px solid #e4e1f0;border-radius:14px;padding:4px 8px;font:inherit;cursor:pointer;font-size:24px;line-height:1.1;display:flex;flex-direction:column;align-items:center}
.st-item small{font-size:13px;font-weight:800;color:#050a30}.st-item:hover:not(:disabled){border-color:#e0475b}
.st-empty{color:#9aa0b8;font-weight:700}
.st-sayq{text-align:center;font-weight:800;color:#050a30;margin-top:10px}
.st-hya{text-align:center;background:#dff6e3;border:2px solid #2fa84f;border-radius:16px;padding:10px;font-size:17px;margin:10px 0;color:#14532d;animation:ffPop .35s}
@keyframes ffPop{0%{transform:scale(.8);opacity:0}100%{transform:scale(1);opacity:1}}
/* plural */
.pl-top{display:flex;justify-content:space-between;align-items:center;margin:6px 0}.pl-top small{font-weight:800;color:#8a7d55}
.pl-field{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;background:linear-gradient(180deg,#eef9e6,#fff8e6);border:2px solid #d6ead0;border-radius:18px;padding:16px;min-height:110px}
.pl-pic{position:relative;font-size:48px;line-height:1;background:none;border:0;cursor:pointer;padding:4px}
.pl-pic img.ffp{width:52px;height:52px}
.pl-pic i{position:absolute;right:-4px;top:-6px;background:#050a30;color:#fff;font-style:normal;font-weight:800;font-size:14px;border-radius:50%;width:24px;height:24px;line-height:24px;text-align:center;border:2px solid #ecb83a}
.pl-q{text-align:center;font-weight:800;font-size:18px;color:#050a30;margin:12px 0 8px}
.pl-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.pl-num{border:2px solid #050a30;background:#fff;border-radius:14px;padding:12px 4px;font:inherit;font-weight:800;font-size:18px;color:#050a30;cursor:pointer}
.pl-num:hover{background:#fff6dc}
.pl-say{text-align:center;background:#dff6e3;border:2px solid #2fa84f;border-radius:16px;padding:12px;font-size:19px;margin:12px 0;color:#14532d;animation:ffPop .35s}
/* pizza */
.pz-ticket{display:flex;align-items:center;gap:10px;background:#fffdf5;border:2px dashed #c99a5a;border-radius:14px;padding:10px 12px;margin:8px 0;font-size:17px;color:#050a30;box-shadow:0 3px 0 #0000000d}
.pz-ticket>div{flex:1}.pz-ticket small{display:block;font-weight:800;color:#8a7d55}
.pz-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:center}
.pz-pizza{position:relative;width:100%;max-width:330px;aspect-ratio:1;margin:0 auto;transition:filter .4s}
.pz-base{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle closest-side,#ffd86b 0 72%,#e0533a 72% 80%,#e9b26a 80% 94%,#c98a3e 94% 100%);box-shadow:0 8px 18px #050a3033}
.pz-pizza.baked{filter:saturate(1.15) brightness(1.02)}.pz-pizza.baked .pz-base{box-shadow:0 0 0 6px #ffb34766,0 8px 24px #e0533a66}
.pz-t{position:absolute;font-size:clamp(22px,4.4vw,34px);line-height:1;pointer-events:none;animation:ffPop .25s}
.pz-btns{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.pz-btn{display:flex;align-items:center;gap:8px;border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:8px 10px;font:inherit;font-size:24px;cursor:pointer;color:#050a30}
.pz-btn b{font-size:15px}.pz-btn img.emj{width:30px;height:30px}.pz-btn.on{border-color:#2fa84f;background:#dff6e3}.pz-btn:disabled{opacity:.6;cursor:default}
/* drinks */
.dr-wrap{display:grid;grid-template-columns:minmax(150px,.7fr) minmax(0,1.3fr);gap:14px;align-items:center;margin:10px 0}
.dr-pre{text-align:center;background:linear-gradient(180deg,#eef4ff,#fff);border:2px solid #d7dcf5;border-radius:18px;padding:12px}
.dr-pre b{display:block;font-size:18px;color:#050a30;margin-top:6px}
.dr-h{font-weight:800;color:#050a30;margin:6px 0}
.dr-cs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.dr-c{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:6px;font:inherit;cursor:pointer;color:#050a30}
.dr-c b{display:block;font-size:15px}.dr-c.on,.dr-d.on{border-color:#2fa84f;background:#dff6e3}
.dr-ds{display:flex;flex-wrap:wrap;gap:6px}
.dr-d{border:2px solid #e4e1f0;background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;color:#050a30;display:flex;align-items:center;gap:6px}
.dr-d i{width:14px;height:14px;border-radius:50%;border:1px solid #0003;display:inline-block}
/* sugar */
.su-top{display:flex;align-items:center;gap:14px;background:linear-gradient(180deg,#eef4ff,#fff);border:2px solid #d7dcf5;border-radius:18px;padding:10px 14px;margin:8px 0;position:relative}
.su-top .ff-n{position:absolute;top:8px;right:8px}
.su-drink img.ffc{width:90px}.su-name{font-size:22px;color:#050a30;margin-right:8px}.su-top p{margin:4px 0 0;font-weight:700;color:#4a4766}
.su-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}
.su-sp,.su-zero{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:6px 8px;font:inherit;font-size:26px;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.1;filter:grayscale(.85);opacity:.75}
.su-zero{font-size:18px;font-weight:800;justify-content:center;filter:none;opacity:1}
.su-sp small{font-size:12px;font-weight:800;color:#050a30}
.su-sp.on{filter:none;opacity:1;border-color:#ecb83a;background:#fff6dc;transform:translateY(-3px)}.su-zero.on{border-color:#2fa84f;background:#dff6e3}
.su-real{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;font-size:26px;margin:10px 0}
.su-real>span{animation:suDrop .5s both}@keyframes suDrop{0%{transform:translateY(-30px);opacity:0}100%{transform:none;opacity:1}}
.su-shelf{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.su-sh{border:2px solid #d7dcf5;border-bottom:8px solid #c99a5a;border-radius:14px 14px 6px 6px;padding:6px;background:#fbfaff;min-height:86px}
.su-sh b{display:block;font-size:13px;text-align:center;color:#050a30}
.su-sh.b0{background:#eef9ff}.su-sh.b1{background:#fffaf0}.su-sh.b2{background:#fff0f0}
.su-sh>div{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin-top:4px}
.su-sh>div>span{display:flex;flex-direction:column;align-items:center;font-size:10px;font-weight:800;color:#4a4766}.su-sh img.ffc{width:30px}
/* mystery */
.my-top{display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center;margin:8px 0}
.my-bag{position:relative;height:150px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 60%,#fff6dc,#f3e2b5);border:3px solid #c99a5a;border-radius:30px 30px 40px 40px;font-size:64px;color:#8a5a26;font-weight:900}
.my-bag .my-bi{position:absolute;bottom:-10px;right:-8px;font-size:34px;font-style:normal}.my-qm{font-family:'Baloo 2',sans-serif;font-size:80px;color:#c99a5a}
.my-bag.open{background:radial-gradient(circle,#dff6e3,#b9e8c3);border-color:#2fa84f;animation:ffPop .4s}.my-bag img.ffp{width:80px;height:80px}
.my-side{position:relative}.my-side .ff-n{position:absolute;right:0;top:-4px}
.my-clues{list-style:none;padding:0;margin:0 0 8px;display:grid;gap:6px}
.my-clues li{background:#fff;border:2px solid #e4e1f0;border-radius:12px;padding:8px 12px;font-weight:800;font-size:17px;color:#050a30}
.my-clues li.new{border-color:#ecb83a;background:#fff6dc;animation:ffPop .35s}
.my-chat{display:grid;gap:4px}.my-q,.my-a{border-radius:14px;padding:6px 12px;font-weight:800;font-size:16px}
.my-q{background:#050a30;color:#fff;justify-self:end}.my-a{background:#ffe3e3;color:#7a1d2a;justify-self:start}.my-a.yes{background:#dff6e3;color:#14532d}
.my-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.my-t{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:6px 4px;font:inherit;cursor:pointer;font-size:32px;line-height:1.1;color:#050a30}
.my-t b{display:block;font-size:13px}.my-t:hover:not(:disabled){border-color:#ecb83a;transform:translateY(-2px)}
.my-t.no{opacity:.35;filter:grayscale(1)}.my-t.yes{border-color:#2fa84f;background:#dff6e3}
/* code + gaps */
.cd-top{display:flex;justify-content:space-between;align-items:center;margin:6px 0}
.cd-slots{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:12px 0}
.cd-s{display:flex;flex-direction:column;align-items:center;background:#fff;border:2px solid #e4e1f0;border-radius:14px;padding:8px 6px;min-width:64px}
.cd-e{font-size:38px;line-height:1.1}.cd-s small{font-size:11px;font-weight:800;color:#8a7d55}
.cd-s b{margin-top:4px;width:40px;height:40px;line-height:40px;text-align:center;border-radius:10px;background:#f4f5fb;font-size:24px;color:#9aa0b8;text-transform:uppercase}
.cd-s.cur{border-color:#ecb83a;box-shadow:0 0 0 4px #ffd87388;transform:translateY(-3px)}.cd-s.ok b{background:#2fa84f;color:#fff}
.cd-pad{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:8px 0}
.cd-k{width:52px;height:52px;border:2px solid #050a30;background:#fff;border-radius:14px;font:inherit;font-weight:900;font-size:24px;color:#050a30;cursor:pointer;text-transform:uppercase}
.cd-k:hover{background:#fff6dc}.cd-ans{font-family:'Baloo 2',sans-serif;font-size:30px;letter-spacing:4px;font-weight:800}
.gp-score{text-align:center;font-weight:800;font-size:17px;background:#050a30;color:#fff;border-radius:14px;padding:8px;margin:8px 0}.gp-score b{color:#ecb83a}
.gp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}
.gp-card{height:118px;border:3px solid #050a30;border-radius:16px;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#050a30;transition:transform .12s;font-size:32px}
.gp-card.p1{background:linear-gradient(160deg,#eef9ff,#cfe9ff)}.gp-card.p2{background:linear-gradient(160deg,#fff6dc,#ffe08a)}.gp-card.p3{background:linear-gradient(160deg,#ffe8f0,#ffb6c8)}
.gp-card>span{font-size:18px}.gp-card b{font-size:15px}.gp-card small{font-weight:800;font-size:14px}
.gp-card:hover:not(:disabled){transform:translateY(-3px) rotate(-1deg)}.gp-card.done{border-color:#2fa84f;background:#dff6e3;cursor:default}
.gp-open{text-align:center}.gp-pic{font-size:72px;line-height:1.1}
.gp-word{display:flex;justify-content:center;gap:6px;margin:10px 0;font-size:34px;font-weight:900;color:#050a30;font-family:'Baloo 2',sans-serif}
.gp-word .gap{min-width:30px;border-bottom:4px solid #9aa0b8;color:#9aa0b8}.gp-word .gap.cur{border-color:#ecb83a;color:#ecb83a}.gp-word .gap.ok{border-color:#2fa84f;color:#2fa84f}
/* likes */
.lk-card{position:relative;text-align:center;background:linear-gradient(180deg,#fff8e6,#fff);border:3px solid #ecb83a;border-radius:22px;padding:14px;max-width:340px;margin:10px auto}
.lk-card .ff-n{position:absolute;top:10px;right:10px}.lk-pic{font-size:80px;line-height:1.1}.lk-pic img.ffp{width:86px;height:86px}.lk-card>b{font-size:26px;color:#050a30;margin-right:6px}
.lk-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:0 auto}
.lk-b{border:3px solid;border-radius:18px;padding:10px;font:inherit;font-size:36px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
.lk-b b{font-size:15px}.lk-b.yes{border-color:#2fa84f;background:#dff6e3;color:#14532d}.lk-b.no{border-color:#e0475b;background:#ffe3e3;color:#7a1d2a}
.lk-b:hover{transform:translateY(-2px)}
.lk-lists{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.lk-l{background:#fff;border:2px solid #e4e1f0;border-radius:16px;padding:10px;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;min-height:70px}
.lk-l>b{width:100%;color:#050a30}.lk-l>span{background:#f4f5fb;border-radius:999px;padding:3px 10px;font-weight:800;font-size:14px;color:#050a30}
.lk-l.yes{border-color:#9bd8a8}.lk-l.no{border-color:#f0a3ad}.lk-l small{color:#9aa0b8}
.lk-say{background:#fff3d6;border:2px solid #ecb83a;border-radius:16px;padding:10px 14px;font-size:18px;color:#050a30}.lk-say p{margin:4px 0;font-weight:800}
@media (max-width:700px){
 .pz-wrap,.dr-wrap{grid-template-columns:1fr}.pz-pizza{max-width:250px}
 .my-top{grid-template-columns:96px 1fr}.my-bag{height:100px;font-size:44px}.my-bag img.ffp{width:56px;height:56px}
 .st-av{font-size:38px}.st-bub{font-size:16px}.st-crates{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;padding:7px}.st-pile{font-size:17px;letter-spacing:-6px}.st-crate b{font-size:11px}.st-crate{padding:4px 2px 3px}.dr-pre img.ffc{width:70px}.st-top .ff-n{display:none}
 .pl-pic{font-size:40px}.pl-pic img.ffp{width:42px;height:42px}.pl-num{font-size:16px;padding:10px 2px}
 .cd-s{min-width:48px;padding:6px 4px}.cd-e{font-size:30px}.cd-s b{width:32px;height:32px;line-height:32px;font-size:20px}.cd-k{width:46px;height:46px}
 .su-shelf{grid-template-columns:1fr 1fr 1fr;gap:4px}.su-sp{padding:4px 5px;font-size:22px}
 .lk-lists{grid-template-columns:1fr}
}
`;document.head.appendChild(css);
})();

const STANDALONE_LESSON=FF_LESSON;
const STANDALONE_UNIT={id:"food4",level:"A1",track:"kids",topic:"Fabulous Food",title:"Fabulous Food",emoji:"🥕",badge:"Market Star",sub:"",n:4};
