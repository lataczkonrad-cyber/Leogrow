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
  {type:"tf",label:"True, false or doesn't say?",title:"Read the emails again",tag:"READING",items:[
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

const STANDALONE_LESSON=XA2_LESSON;
const STANDALONE_UNIT={id:"xmas2",level:"A2",track:"kids",topic:"Christmas",title:"A Snowy Christmas Week",emoji:"❄️",badge:"Snow Star",sub:"",n:2};
