/* =====================================================================
   STANDALONE LESSON — Bugs, Nature & Revision (Kids A1, ~60 min)
   Based on three coursebook pages (Unit 3): a song lesson (caterpillar,
   ladybird, snail, beetle; Is it a…? Yes, it is / No, it isn't. It's a…;
   Can you help me? Yes, of course), a geography lesson (an island in the UK,
   mountain, waterfall, ocean, valley, lake, rock, trees, path, islands,
   the four seasons, This is a / These are) and the unit revision page
   (puzzle pieces, sort the words, alphabet race, guessing game, star challenge).
   Leogrow's own sentences and pictures; nothing copied from the book.
   Two extra step types live at the bottom: "peek" (zoom / puzzle guessing)
   and "alpha" (alphabet race).
   ===================================================================== */
const NT_BUGS=V([
 ["caterpillar","gąsienica","🐛"],["ladybird","biedronka","🐞"],["snail","ślimak","🐌"],["beetle","żuk, chrząszcz","🪲"],
 ["butterfly","motyl","🦋"],["bee","pszczoła","🐝"],["leaf","liść","🍃"],["flower","kwiat","🌼"],
]);
const NT_LAND=V([
 ["mountain","góra","⛰️"],["waterfall","wodospad","💦⛰️"],["ocean","ocean","🌊"],["valley","dolina","🏞️"],
 ["island","wyspa","🏝️"],["lake","jezioro","🦆💧"],["rock","skała","🪨"],["trees","drzewa","🌳🌳"],
 ["path","ścieżka","🥾"],["river","rzeka","🛶"],
]);
const NT_SEASONS=V([
 ["winter","zima","☃️"],["spring","wiosna","🌷"],["summer","lato","☀️"],["autumn","jesień","🍂"],
 ["snow","śnieg","❄️"],["water","woda","💧"],["leaves","liście","🍁🍂"],["north","północ","🧭"],
]);
const NT_ALL=NT_BUGS.concat(NT_LAND,NT_SEASONS);

/* ---------- grammar boxes ---------- */
const NT_G_ISIT=`<p><b>Is it a …?</b> 🔎 — we ask when we aren't sure what we can see.</p>
${TBL(["Question ❓","✅ Yes","❌ No"],[
 ["<b>Is it a</b> snail? 🐌","<b>Yes, it is.</b>","—"],
 ["<b>Is it a</b> beetle? 🐞","—","<b>No, it isn't.</b> <b>It's a</b> ladybird."],
 ["<b>Is it a</b> caterpillar? 🐛","<b>Yes, it is.</b>","—"],
 ["<b>Is it a</b> bee? 🦋","—","<b>No, it isn't.</b> <b>It's a</b> butterfly."]])}
<p style="margin-top:12px;">✏️ <b>isn't</b> = is not · <b>It's</b> = It is</p>
<p style="margin-top:8px;">❗ Short answers have no bug word: <i>Yes, it is.</i> ✅ — <s>Yes, it is snail.</s> ❌</p>
<p style="margin-top:8px;"><b>Asking for help</b> 🙋 <i>Can you help me?</i> — <b>Yes, of course!</b> · <i>Thank you!</i> — <b>You're welcome!</b></p>`;

const NT_G_THIS=`<p><b>This is / These are</b> 👉 — we point and say what we can see.</p>
${TBL(["One ☝️","Many 🖐️"],[
 ["<b>This is a</b> mountain. ⛰️","<b>These are</b> mountain<b>s</b>. ⛰️⛰️"],
 ["<b>This is a</b> waterfall. 💦⛰️","<b>These are</b> waterfall<b>s</b>. 💦💦"],
 ["<b>This is a</b> rock. 🪨","<b>These are</b> rock<b>s</b>. 🪨🪨"],
 ["<b>This is an</b> island. 🏝️","<b>These are</b> island<b>s</b>. 🏝️🏝️"],
 ["<b>This is a</b> leaf. 🍃","<b>These are</b> lea<b>ves</b>. 🍂🍁 ❗"]])}
<p style="margin-top:12px;"><b>a</b> + b, c, l, m, p, r, v, w… → <i>a lake, a valley, a path</i></p>
<p style="margin-top:6px;"><b>an</b> + a, e, i, o, u → <i>an island, an ocean</i></p>
<p style="margin-top:6px;">🌊 We usually say <b>the</b> ocean: <i>This is the ocean.</i></p>`;

const NT_G_SEASONS=`<p><b>The four seasons</b> 🗓️ — we say <b>in</b> + <b>the</b> + season.</p>
${TBL(["Season","What can you see?"],[
 ["☃️ <b>In the winter</b>","There's lots of <b>snow</b> on the mountains."],
 ["🌷 <b>In the spring</b>","There's lots of <b>water</b> in the waterfalls."],
 ["☀️ <b>In the summer</b>","There are <b>flowers</b> next to the ocean."],
 ["🍂 <b>In the autumn</b>","The <b>leaves</b> turn brown and orange."]])}
<p style="margin-top:12px;"><b>There's</b> (There is) + one / snow / water · <b>There are</b> + many: <i>There are flowers.</i></p>`;

/* ---------- the lesson ---------- */
const NT_LESSON={id:"nature-a1",title:"Bugs, Nature & Revision",emoji:"🐞",num:"3",
 intro:"Little bugs, big mountains! Learn bug and nature words, sing, visit an island in the UK in four seasons, and play revision games: Is it a…? This is a… These are…",
 bonus:NT_ALL,
 zones:[
  /* ===== PART 1 · LITTLE BUGS (song lesson) ===== */
  {type:"cards",label:"Little bugs",title:"Little bugs 🐞",cards:NT_BUGS},
  {type:"find",label:"Find it",cards:NT_BUGS,rounds:8,title:"Which bug is it? 🔎"},
  {type:"balloon",label:"Balloon Pop",cards:NT_BUGS,rounds:8},
  {type:"speak",label:"Say it",items:[
   {en:"caterpillar",emoji:"🐛",pl:"gąsienica"},{en:"ladybird",emoji:"🐞",pl:"biedronka"},
   {en:"snail",emoji:"🐌",pl:"ślimak"},{en:"beetle",emoji:"🪲",pl:"żuk"},
   {en:"butterfly",emoji:"🦋",pl:"motyl"},{en:"bee",emoji:"🐝",pl:"pszczoła"}]},
  {type:"dialogue",label:"Sing!",title:"Sing! The Little Bug Song 🎵",sub:"Tap ▶ to hear the song. Then sing it with Leo — clap on every 'Look, look, look!' 👏",
   cast:{"Leo":"🐒","Everyone":"🎶"},lines:[
   ["Leo","Look, look, look! On the green leaf!"],["Everyone","Is it a caterpillar? Yes, it is! Yes, it is!"],
   ["Leo","Look, look, look! On the red flower!"],["Everyone","Is it a beetle? No, it isn't! It's a ladybird!"],
   ["Leo","Look, look, look! On the big rock!"],["Everyone","Is it a ladybird? No, it isn't! It's a snail!"],
   ["Leo","Look, look, look! In the long grass!"],["Everyone","Is it a snail? No, it isn't! It's a beetle!"],
   ["Leo","Little bugs, little bugs, in the garden, one, two, three!"],["Everyone","Little bugs, little bugs, can you see them? Yes, we can!"],
  ]},
  {type:"peek",label:"Close-up",mode:"zoom",title:"Super close-up! 🔍",sub:"This picture is very, very close. What is it? Choose a question. Tap 🔍 to zoom out — but the fewer zooms, the better!",items:[
   {emoji:"🐞",answer:"ladybird",opts:["ladybird","beetle","snail"]},
   {emoji:"🐌",answer:"snail",opts:["beetle","snail","caterpillar"]},
   {emoji:"🪲",answer:"beetle",opts:["ladybird","bee","beetle"]},
   {emoji:"🐛",answer:"caterpillar",opts:["caterpillar","snail","butterfly"]},
   {emoji:"🦋",answer:"butterfly",opts:["bee","butterfly","flower"]},
   {emoji:"🐝",answer:"bee",opts:["bee","beetle","ladybird"]},
  ]},
  {type:"grammar",label:"Is it a…?",title:"Is it a…? · Yes, it is / No, it isn't",html:NT_G_ISIT},
  {type:"quiz",label:"Yes or no?",tag:"IS IT A…?",qs:[
   {q:"🐌 Is it a snail?",opts:["Yes, it is.","No, it isn't."],correct:0},
   {q:"🐞 Is it a beetle?",opts:["No, it isn't. It's a ladybird.","Yes, it is."],correct:0},
   {q:"🐛 Is it a caterpillar?",opts:["Yes, it is.","No, it isn't. It's a snail."],correct:0},
   {q:"🪲 Is it a ladybird?",opts:["No, it isn't. It's a beetle.","Yes, it is."],correct:0},
   {q:"🦋 Is it a bee?",opts:["No, it isn't. It's a butterfly.","Yes, it is."],correct:0},
   {q:"🐝 Is it a bee?",opts:["Yes, it is.","No, it isn't."],correct:0},
   {q:"🍃 Is it a caterpillar?",opts:["No, it isn't. It's a leaf.","Yes, it is."],correct:0},
   {q:"🌼 Is it a ladybird?",opts:["No, it isn't. It's a flower.","Yes, it is."],correct:0},
  ]},
  {type:"fill",label:"Fill it",tag:"YES, IT IS · NO, IT ISN'T",items:[
   {before:"🐞 Is it a ladybird? Yes, it",blank:"is",after:".",bank:["is","isn't"],emoji:"🐞"},
   {before:"🐌 Is it a beetle? No, it",blank:"isn't",after:". It's a snail.",bank:["isn't","is"],emoji:"🐌"},
   {before:"🐛",blank:"Is",after:"it a caterpillar? Yes, it is.",bank:["Is","It"],emoji:"🐛"},
   {before:"🪲 Is it a snail? No, it isn't.",blank:"It's",after:"a beetle.",bank:["It's","Is"],emoji:"🪲"},
   {before:"🦋 Is it a butterfly?",blank:"Yes",after:", it is.",bank:["Yes","No"],emoji:"🦋"},
   {before:"🐝 Is it a ladybird?",blank:"No",after:", it isn't. It's a bee.",bank:["No","Yes"],emoji:"🐝"},
  ]},
  {type:"dialogue",label:"Can you help me?",title:"Everyday English: Can you help me? 🙋",sub:"Listen to Zuzia and Kuba at school. Tap 🔊 on a line or ▶ for all of it. Then act it out with a friend!",
   cast:{"Zuzia":"👧","Kuba":"👦"},lines:[
   ["Zuzia","Kuba, can you help me?"],["Kuba","Yes, of course! What is it?"],
   ["Zuzia","Look at my picture. Is it a beetle or a ladybird?"],["Kuba","It's red with black spots… It's a ladybird!"],
   ["Zuzia","Thank you, Kuba!"],["Kuba","You're welcome. Can you help me now? My snail is on the book!"],
   ["Zuzia","Yes, of course! Hello, little snail. Come here!"],
  ]},
  {type:"speak",label:"Say it 2",items:[
   {en:"Is it a caterpillar?",emoji:"🐛",pl:"Czy to gąsienica?"},{en:"Yes, it is.",emoji:"✅",pl:"Tak."},
   {en:"No, it isn't. It's a snail.",emoji:"🐌",pl:"Nie. To ślimak."},
   {en:"Can you help me?",emoji:"🙋",pl:"Czy możesz mi pomóc?"},{en:"Yes, of course!",emoji:"👍",pl:"Tak, oczywiście!"},
   {en:"Thank you!",emoji:"🙏",pl:"Dziękuję!"}]},
  {type:"quiz",label:"What do you say?",tag:"EVERYDAY ENGLISH",qs:[
   {q:"🎒😣 Your bag is very heavy. You ask your friend:",opts:["Can you help me?","Is it a snail?","These are mountains."],correct:0},
   {q:"🙋 Your friend says: Can you help me?",opts:["Yes, of course!","No, it isn't.","It's a beetle."],correct:0},
   {q:"🤝 Your friend helps you. You say:",opts:["Thank you!","Yes, it is.","This is a lake."],correct:0},
   {q:"🙏 Your friend says: Thank you!",opts:["You're welcome!","Can you help me?","Is it a bee?"],correct:0},
  ]},
  {type:"typed",label:"In Polish",blocks:[{id:"nt-pl",label:"🇬🇧 → 🇵🇱 Say it and write it in Polish",items:[
   {prompt:"Can you help me?",answers:["Czy możesz mi pomóc","Czy mozesz mi pomoc","Możesz mi pomóc","Mozesz mi pomoc","Pomożesz mi","Pomozesz mi","Czy pomożesz mi","Czy pomozesz mi","Czy możesz mi pomoc"]},
   {prompt:"Yes, of course!",answers:["Tak, oczywiście","Tak oczywiście","Tak, oczywiscie","Tak oczywiscie","Oczywiście","Oczywiscie","Jasne","Tak, jasne","Tak jasne"]},
   {prompt:"It's a ladybird.",answers:["To biedronka","To jest biedronka","Biedronka","To jest biedronką"]},
   {prompt:"Is it a snail?",answers:["Czy to ślimak","Czy to slimak","Czy to jest ślimak","Czy to jest slimak","To ślimak","To slimak"]},
  ]}]},
  {type:"memory",label:"Memory",pairs:memOf(NT_BUGS)},

  /* ===== PART 2 · NATURE & GEOGRAPHY ===== */
  {type:"cards",label:"Nature",title:"Big nature words 🏞️",cards:NT_LAND},
  {type:"match",label:"Match",pairs:NT_LAND},
  {type:"cards",label:"Seasons",title:"Four seasons 🗓️",cards:NT_SEASONS},
  {type:"match",label:"Match 2",pairs:NT_SEASONS},
  {type:"reading",label:"Island story",title:"An island in four seasons",paras:[
   "<b>Welcome to Skye!</b> 🏝️🧭",
   "Skye is a big island in the north of the UK. On the island there are mountains, rivers, lakes and lots of waterfalls. ⛰️🛶🦆💧",
   "☃️ <b>Winter:</b> These are the mountains. In the winter it's very cold and there's lots of snow on the mountains.",
   "🌷 <b>Spring:</b> This is a waterfall. In the spring it rains a lot, so there's lots of water in the waterfalls. 💦",
   "☀️ <b>Summer:</b> This is the ocean. In the summer there are pink and white flowers next to the ocean. 🌊🌸",
   "🍂 <b>Autumn:</b> This is a valley. In the autumn the leaves on the plants and trees turn brown and orange. 🍁",
   "Leo loves Skye! His favourite season is the summer. What's your favourite season? 🐒",
  ]},
  {type:"tf",label:"True or false?",title:"True or False?",sub:"Read about the island again.",tag:"ISLAND CHECK",items:[
   {text:"Skye is an island.",answer:0},{text:"Skye is in the south of the UK.",answer:1},
   {text:"There are mountains and lakes on Skye.",answer:0},{text:"In the winter there's lots of snow on the mountains.",answer:0},
   {text:"In the spring there's no water in the waterfalls.",answer:1},{text:"In the autumn the leaves turn blue.",answer:1},
   {text:"Leo's favourite season is the summer.",answer:0},
  ]},
  {type:"quiz",label:"Which season?",tag:"MATCH THE PICTURE",qs:[
   {q:"⛰️❄️☃️ Snow on the mountains. Which season is it?",opts:["winter","summer","spring"],correct:0},
   {q:"💦⛰️🌧️ Lots of water in the waterfall. Which season is it?",opts:["spring","winter","autumn"],correct:0},
   {q:"🌊🌸☀️ Flowers next to the ocean. Which season is it?",opts:["summer","autumn","winter"],correct:0},
   {q:"🏞️🍂🍁 Brown and orange leaves in the valley. Which season is it?",opts:["autumn","spring","summer"],correct:0},
   {q:"Where is Skye?",opts:["In the north of the UK","In the south of Poland","In the ocean next to Africa"],correct:0},
  ]},
  {type:"grammar",label:"Seasons",title:"The four seasons",html:NT_G_SEASONS},
  {type:"grammar",label:"This is / These are",title:"This is a… · These are…",html:NT_G_THIS},
  {type:"fill",label:"This / These",tag:"THIS IS · THESE ARE",items:[
   {before:"",blank:"This is",after:"a waterfall.",bank:["This is","These are"],emoji:"💦⛰️"},
   {before:"",blank:"These are",after:"mountains.",bank:["These are","This is"],emoji:"⛰️⛰️"},
   {before:"",blank:"These are",after:"islands.",bank:["These are","This is"],emoji:"🏝️🏝️"},
   {before:"",blank:"This is",after:"a valley.",bank:["This is","These are"],emoji:"🏞️"},
   {before:"These are",blank:"trees",after:".",bank:["trees","tree"],emoji:"🌳🌳"},
   {before:"This is a",blank:"path",after:".",bank:["path","paths"],emoji:"🥾"},
   {before:"These are",blank:"rocks",after:".",bank:["rocks","rock"],emoji:"🪨🪨"},
   {before:"This is the",blank:"ocean",after:".",bank:["ocean","oceans"],emoji:"🌊"},
  ]},
  {type:"quiz",label:"a or an?",tag:"A · AN",qs:[
   {q:"This is ___ island. 🏝️",opts:["an","a"],correct:0},{q:"This is ___ lake. 🦆💧",opts:["a","an"],correct:0},
   {q:"This is ___ valley. 🏞️",opts:["a","an"],correct:0},{q:"This is ___ ocean. 🌊",opts:["an","a"],correct:0},
   {q:"It's ___ ladybird. 🐞",opts:["a","an"],correct:0},{q:"It's ___ orange leaf. 🍂",opts:["an","a"],correct:0},
  ]},
  {type:"quiz",label:"Look and say",tag:"LOOK AND PLAY",qs:[
   {q:"🌲🌲🌲 What can you see?",opts:["These are trees.","This is a tree.","These are tree."],correct:0},
   {q:"💦⛰️ What can you see?",opts:["This is a waterfall.","These are waterfalls.","This is an waterfall."],correct:0},
   {q:"⛰️⛰️⛰️ What can you see?",opts:["These are mountains.","This is mountains.","These is mountains."],correct:0},
   {q:"🦆💧 What can you see?",opts:["This is a lake.","These are lakes.","This is an lake."],correct:0},
   {q:"🏝️🏝️🏝️ What can you see?",opts:["These are islands.","This is an island.","These are island."],correct:0},
   {q:"🥾 What can you see?",opts:["This is a path.","These are paths.","This are a path."],correct:0},
   {q:"🪨🪨 What can you see?",opts:["These are rocks.","This is a rock.","These are rock."],correct:0},
  ]},
  {type:"spell",label:"Spell it",words:WL([["lake","🦆💧"],["rock","🪨"],["ocean","🌊"],["island","🏝️"],["valley","🏞️"],["mountain","⛰️"],["winter","☃️"],["summer","☀️"]])},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"🏝️ This is an…",opts:["island","ocean","valley"],correct:0},{q:"⛰️⛰️ These are…",opts:["mountains","mountain","a mountain"],correct:0},
   {q:"🌊 This is the…",opts:["ocean","lake","rock"],correct:0},{q:"🏞️ This is a…",opts:["valley","path","waterfall"],correct:0},
   {q:"☃️ It's…",opts:["winter","summer","spring"],correct:0},{q:"🍂 It's…",opts:["autumn","spring","winter"],correct:0},
   {q:"🌷 It's…",opts:["spring","autumn","winter"],correct:0},{q:"💦⛰️ This is a…",opts:["waterfall","river","lake"],correct:0},
  ]},
  {type:"listen",label:"Listen",items:[
   {word:"These are mountains.",options:["These are mountains.","This is a mountain.","These are fountains."],correct:0},
   {word:"This is a waterfall.",options:["This is a waterfall.","These are waterfalls.","This is a water bottle."],correct:0},
   {word:"This is an island.",options:["This is an island.","These are islands.","This is a lake."],correct:0},
   {word:"In the winter there's lots of snow.",options:["In the winter there's lots of snow.","In the summer there's lots of sun.","In the spring there's lots of water."],correct:0},
   {word:"This is a valley.",options:["This is a valley.","This is a volley.","These are valleys."],correct:0},
  ]},
  {type:"errors",label:"Find the error",items:[
   {s:"This is a island.",wrong:2,ok:"This is an island."},
   {s:"These is mountains.",wrong:1,ok:"These are mountains."},
   {s:"This are a lake.",wrong:1,ok:"This is a lake."},
   {s:"These are tree.",wrong:2,ok:"These are trees."},
   {s:"In the winter there's lots of flowers.",wrong:5,ok:"In the winter there's lots of snow."},
  ]},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Listen and type what you hear. Tap 🐢 to hear it slowly.",items:[
   {en:"This is a lake."},{en:"These are mountains."},{en:"This is an island."},{en:"Is it a snail?"},{en:"Yes, of course!"},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["snail","beetle","ladybird","lake"],odd:3,why:"A lake isn't a bug. 🦆💧"},
   {opts:["mountain","valley","waterfall","bee"],odd:3,why:"A bee is a bug, not a place! 🐝"},
   {opts:["ocean","lake","river","rock"],odd:3,why:"A rock isn't water. 🪨"},
   {opts:["winter","spring","autumn","island"],odd:3,why:"An island isn't a season. 🏝️"},
   {opts:["leaf","flower","trees","snail"],odd:3,why:"A snail is an animal, not a plant. 🐌"},
  ]},
  {type:"move",label:"Mime & say",items:[
   {emoji:"🐌",text:"Move slowly like a snail… sloooow! Say: I'm a snail! 🐌"},
   {emoji:"⛰️",text:"Stand on your toes and be a tall mountain! Say: This is a mountain! ⛰️"},
   {emoji:"💦",text:"Wiggle your fingers down from your head like a waterfall! Say: This is a waterfall! 💦"},
   {emoji:"☃️",text:"Shiver like it's winter… brrr! Then smile in the sun. Say: winter… summer! ☀️"},
   {emoji:"🍂",text:"Be a leaf in the autumn — float down slowly to the floor! Say: It's autumn! 🍂"},
  ]},

  /* ===== PART 3 · REVISION ===== */
  {type:"peek",label:"Puzzle pieces",mode:"puzzle",title:"Puzzle pieces 🧩",sub:"Only some pieces are here! Ask: Is it a…? Tap 🧩 for one more piece — but the fewer pieces, the better!",items:[
   {emoji:"🌼",answer:"flower",opts:["flower","leaf","bee"]},
   {emoji:"🐛",answer:"caterpillar",opts:["snail","caterpillar","beetle"]},
   {emoji:"🪨",answer:"rock",opts:["mountain","rock","island"]},
   {emoji:"🐞",answer:"ladybird",opts:["beetle","ladybird","butterfly"]},
   {emoji:"🌳",answer:"tree",opts:["tree","flower","rock"]},
   {emoji:"🍃",answer:"leaf",opts:["caterpillar","leaf","path"]},
   {emoji:"🏝️",answer:"island",opts:["island","mountain","valley"]},
   {emoji:"🪲",answer:"beetle",opts:["beetle","snail","bee"]},
  ]},
  {type:"build",label:"Sort the words",items:[
   {s:"Is it a beetle?",pl:"Czy to żuk?"},{s:"No, it isn't. It's a caterpillar.",pl:"Nie. To gąsienica."},
   {s:"Is it a ladybird? Yes, it is.",pl:"Czy to biedronka? Tak."},
   {s:"This is a waterfall.",pl:"To jest wodospad."},{s:"These are mountains.",pl:"To są góry."},
   {s:"Can you help me? Yes, of course!",pl:"Czy możesz mi pomóc? Tak, oczywiście!"},
   {s:"In the winter there's lots of snow.",pl:"Zimą jest dużo śniegu."},
  ]},
  {type:"alpha",label:"Alphabet race",title:"Alphabet race 🏁🔤",sub:"Write a nature word for each letter — a bug, a plant, a place or the weather. Be quick! Stuck? Tap 💡.",letters:["b","c","f","l","m","o","p","r","s","t","v","w"]},
  {type:"dialogue",label:"Guessing game",title:"The viewer game 🔭",sub:"Zuzia looks at a nature picture through a small hole. Kuba guesses. Listen, then play with a friend: one looks, one asks Is it a…?",
   cast:{"Zuzia":"👧","Kuba":"👦"},lines:[
   ["Zuzia","I can see something green. It's very small."],["Kuba","Is it a leaf?"],
   ["Zuzia","No, it isn't. It's long and it eats leaves."],["Kuba","Is it a caterpillar?"],
   ["Zuzia","Yes, it is! Your turn. What can you see?"],["Kuba","These are big and grey. There's lots of snow on them."],
   ["Zuzia","Are they mountains?"],["Kuba","Yes, they are! Well done!"],
  ]},
  {type:"peek",label:"Viewer game",mode:"puzzle",title:"Through the viewer 🔭",sub:"You can see only a little bit of the picture. Guess with Is it a…? Tap 🧩 to see more.",items:[
   {emoji:"⛰️",answer:"mountain",opts:["mountain","rock","island"]},
   {emoji:"🐌",answer:"snail",opts:["beetle","snail","ladybird"]},
   {emoji:"🌊",answer:"ocean",opts:["lake","ocean","river"]},
   {emoji:"🦋",answer:"butterfly",opts:["bee","flower","butterfly"]},
   {emoji:"🏞️",answer:"valley",opts:["valley","path","waterfall"]},
   {emoji:"🐝",answer:"bee",opts:["bee","beetle","caterpillar"]},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"nt-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Czy to biedronka?",answers:["Is it a ladybird","Is this a ladybird"]},
   {prompt:"Nie. To ślimak.",answers:["No, it isn't. It's a snail","No it isn't It's a snail","No, it isn't. It is a snail","No, it is not. It is a snail","No. It's a snail","No, it's a snail"]},
   {prompt:"To są góry.",answers:["These are mountains","These are the mountains"]},
   {prompt:"To jest wyspa.",answers:["This is an island","It's an island","It is an island"]},
   {prompt:"Czy możesz mi pomóc?",answers:["Can you help me"]},
   {prompt:"Zimą jest dużo śniegu.",answers:["In the winter there's lots of snow","In winter there's lots of snow","In the winter there is lots of snow","In winter there is lots of snow","In the winter there's a lot of snow","In winter there's a lot of snow","In the winter there is a lot of snow","In winter there is a lot of snow"]},
  ]}]},
  {type:"reading",label:"Story",title:"Leo on the Island",paras:[
   "<b>Leo on the Island</b> 🏝️🐒",
   "It's summer. Leo and Zuzia are on an island. There are mountains, a big lake and a long path next to the ocean. 🌊🥾",
   "Zuzia sees something small and red on a flower. 🌼 \"Leo, is it a beetle?\" — \"No, it isn't. It's a ladybird!\" 🐞",
   "They walk up the path to a waterfall. 💦⛰️ \"This is a waterfall, and these are rocks,\" says Leo. 🪨🪨",
   "Zuzia's bag is very heavy. \"Leo, can you help me?\" — \"Yes, of course!\" Leo carries the bag. 🎒",
   "Next to the lake there are five snails. 🐌 \"Look, Zuzia! These are snails! One, two, three, four, five!\" — \"Thank you, Leo! I love this island!\"",
  ]},
  {type:"quiz",label:"Questions",tag:"STORY QUESTIONS",qs:[
   {q:"Which season is it?",opts:["Summer","Winter","Autumn"],correct:0},
   {q:"What's on the flower?",opts:["A ladybird","A beetle","A caterpillar"],correct:0},
   {q:"What's at the top of the path?",opts:["A waterfall","A valley","A lake"],correct:0},
   {q:"Who carries the bag?",opts:["Leo","Zuzia","A snail"],correct:0},
   {q:"How many snails are there next to the lake?",opts:["Five","Three","Two"],correct:0},
  ]},
  {type:"writing",label:"Star challenge",title:"⭐ Star challenge ✍️",sub:"Write 3 or more questions and answers with Is it a…? (min. 20 words). Use bugs and nature words!",
   starters:["Is it a snail? Yes, it is.","Is it a beetle? No, it isn't. It's a ladybird.","Is it a lake? No, it isn't. It's the ocean.","Is it a …? …"],min:20},
  {type:"wordle",label:"Wordle",words:WL([["snail","🐌"],["lake","🦆💧"],["rock","🪨"],["ocean","🌊"],["path","🥾"],["leaf","🍃"],["snow","❄️"]])},
  {type:"unittest",label:"Final test",title:"Bugs, Nature & Revision — final test 📝⭐",minutes:10,sections:[
   {name:"Little bugs 🐞",qs:[
    {q:"🐞 It's a…",opts:["ladybird","beetle","bee"],correct:0},
    {q:"🐌 It's a…",opts:["snail","caterpillar","leaf"],correct:0},
    {q:"🪲 It's a…",opts:["beetle","butterfly","ladybird"],correct:0},
    {type:"type",q:"🐛 It's a c__________",answers:["caterpillar"]},
   ]},
   {name:"Is it a…? 🔎",qs:[
    {q:"🐌 Is it a snail?",opts:["Yes, it is.","No, it isn't.","Yes, it isn't."],correct:0},
    {q:"🦋 Is it a bee?",opts:["No, it isn't. It's a butterfly.","Yes, it is.","No, it is."],correct:0},
    {q:"___ it a ladybird?",opts:["Is","It","Are"],correct:0},
    {type:"type",q:"🪲 Is it a snail? No, it ____. It's a beetle.",answers:["isn't","is not"]},
   ]},
   {name:"Nature 🏞️",qs:[
    {q:"💦⛰️ This is a…",opts:["waterfall","valley","path"],correct:0},
    {q:"🏝️ This is an…",opts:["island","ocean","lake"],correct:0},
    {q:"🏞️ This is a…",opts:["valley","rock","river"],correct:0},
    {type:"type",q:"🌊 This is the o____",answers:["ocean"]},
   ]},
   {name:"Seasons 🗓️",qs:[
    {q:"☃️ Lots of snow on the mountains. It's…",opts:["winter","summer","autumn"],correct:0},
    {q:"🍂 Brown and orange leaves. It's…",opts:["autumn","spring","winter"],correct:0},
    {q:"🌷 Lots of water in the waterfalls. It's…",opts:["spring","winter","autumn"],correct:0},
    {type:"type",q:"☀️ Flowers next to the ocean. It's s_____",answers:["summer"]},
   ]},
   {name:"This is / These are 👉",qs:[
    {q:"⛰️⛰️ ___ mountains.",opts:["These are","This is","These is"],correct:0},
    {q:"🦆💧 ___ a lake.",opts:["This is","These are","This are"],correct:0},
    {q:"This is ___ island.",opts:["an","a","the a"],correct:0},
    {type:"type",q:"🌳🌳 These are t____",answers:["trees"]},
   ]},
   {name:"Everyday English 🙋",qs:[
    {q:"Can you help me?",opts:["Yes, of course!","Yes, it is.","These are rocks."],correct:0},
    {q:"Thank you!",opts:["You're welcome!","No, it isn't.","Can you help me?"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Look! It's small and red with black spots. It's on a flower.",q:"What is it?",opts:["A ladybird","A beetle","A snail"],correct:0},
    {say:"This is a valley. In the autumn the leaves on the trees are brown and orange.",q:"What colour are the leaves?",opts:["Brown and orange","Green","Pink and white"],correct:0},
    {say:"Is it a beetle? No, it isn't. It's a snail.",q:"What is it?",opts:["A snail","A beetle","A caterpillar"],correct:0},
   ]},
  ]},
  {type:"wheel",label:"Fortune Wheel",items:NT_ALL.slice(0,18)},
 ]};

/* =====================================================================
   Extra step types for this lesson: peek (zoom / puzzle guessing), alpha (alphabet race)
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);}
const art=w=>/^[aeiou]/.test(w)?'an':'a';
// ---- peek ----
const ORDER=[4,0,8,2,6,1,3,5,7];   // order the puzzle pieces appear in (one extra each tap)
function pkRender(i){const z=zones[i],s=pst(i,()=>({k:0,lvl:0,ok:0,first:true,res:null,pick:null}));
  if(s.k>=z.items.length){if(!s.rec){s.rec=1;recordZoneStars(s.ok,z.items.length);}
    return `${zoneTag(z.mode==='zoom'?'CLOSE-UP':'PUZZLE')}<h2 class="title">Well done, detective! 🕵️</h2><p class="sub">First-try answers: <b>${s.ok} / ${z.items.length}</b></p>
    <div class="pk-all">${z.items.map(it=>`<div class="pk-mini"><span>${it.emoji}</span><b>${it.answer}</b></div>`).join('')}</div>
    <div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="PK_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
  const it=z.items[s.k],done=s.res==='ok';
  let pic;
  if(z.mode==='zoom'){const sc=done?1:[5.5,3.6,2.2,1][Math.min(s.lvl,3)];const o=['30% 35%','65% 40%','40% 70%','55% 25%','35% 55%','60% 65%'][s.k%6];
    pic=`<div class="pk-box"><div class="pk-pic" style="transform:scale(${sc});transform-origin:${o};">${it.emoji}</div></div>`;}
  else{const shown=done?9:Math.min(9,2+s.lvl);const on=new Set(ORDER.slice(0,shown));
    pic=`<div class="pk-box pk-puz"><div class="pk-pic">${it.emoji}</div><div class="pk-grid">${[0,1,2,3,4,5,6,7,8].map(n=>`<div class="pk-tile${on.has(n)?' off':''}"></div>`).join('')}</div></div>`;}
  const maxL=z.mode==='zoom'?3:7;
  const opts=it.opts.map((o,n)=>{const cls=s.pick===n?(o===it.answer?' ok':' bad'):(done&&o===it.answer?' ok':'');
    return `<button class="pk-opt${cls}" ${done?'disabled':''} onclick="PK_pick(${i},${n})">Is it ${art(o)} <b>${o}</b>?</button>`;}).join('');
  const fb=s.res==='ok'?`<div class="pk-fb ok">✅ <b>Yes, it is!</b> It's ${art(it.answer)} ${it.answer}.</div>`:s.res==='bad'?`<div class="pk-fb bad">❌ <b>No, it isn't.</b> Try again!</div>`:'';
  return `${zoneTag(z.mode==='zoom'?'CLOSE-UP':'PUZZLE')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>
  <p class="pk-n">${s.k+1} / ${z.items.length}</p>${pic}
  ${done?'':`<div style="text-align:center;margin:6px 0 2px;"><button class="btn secondary" ${s.lvl>=maxL?'disabled':''} onclick="PK_more(${i})">${z.mode==='zoom'?'🔍 Zoom out':'🧩 One more piece'}</button></div>`}
  <div class="pk-opts">${opts}</div>${fb}
  ${done?`<div style="text-align:center;margin-top:10px;"><button class="btn btn-gold" onclick="PK_next(${i})">${s.k+1<z.items.length?'Next picture ➡️':'Finish 🏁'}</button></div>`:''}
  ${navRow(true)}`;}
window.PK_more=i=>{const s=PX[i];s.lvl++;s.first=false;s.res=null;s.pick=null;rp();};
window.PK_pick=(i,n)=>{const z=zones[i],s=PX[i],it=z.items[s.k],o=it.opts[n];s.pick=n;
  if(o===it.answer){s.res='ok';if(s.first)s.ok++;try{sfx&&sfx('ok');}catch(e){}try{speak('Yes, it is! It\'s '+art(o)+' '+o+'.');}catch(e){}}
  else{s.res='bad';s.first=false;try{speak('No, it isn\'t.');}catch(e){}}rp();};
window.PK_next=i=>{const s=PX[i];s.k++;s.lvl=0;s.first=true;s.res=null;s.pick=null;rp();};
window.PK_again=i=>{delete PX[i];rp();};
// ---- alpha ----
const NW={b:"bee beetle butterfly bird bush branch beach bug bear berry",c:"caterpillar cloud cave cliff coast cat cow",f:"flower forest field frog fish fox fly fruit fern",
 l:"ladybird lake leaf leaves lion lizard",m:"mountain moon mud moss mouse",o:"ocean owl oak orange",p:"path plant pond park puddle pine",
 r:"rock river rain rainbow rabbit rose",s:"snail sea sky sun snow spider stone stream sand star spring summer squirrel",
 t:"tree trees tortoise toad tulip",v:"valley volcano violet",w:"waterfall water wind worm wood woods wave winter wolf"};
const HINT={b:"🐝 bee",c:"🐛 caterpillar",f:"🌼 flower",l:"🦆💧 lake",m:"⛰️ mountain",o:"🌊 ocean",p:"🥾 path",r:"🪨 rock",s:"🐌 snail",t:"🌳 tree",v:"🏞️ valley",w:"💦 waterfall"};
const okWord=(L,w)=>{w=String(w||'').toLowerCase().trim().replace(/^(a|an|the)\s+/,'');if(!w||w[0]!==L)return false;const list=NW[L].split(' ');return list.includes(w)||list.includes(w.replace(/s$/,''))||list.includes(w.replace(/es$/,''));};
function alRender(i){const z=zones[i],s=pst(i,()=>({v:{},r:{},t0:0}));const done=z.letters.filter(L=>s.r[L]==='ok'||s.r[L]==='hint').length;
  const fin=done===z.letters.length;if(fin&&!s.rec){s.rec=1;s.t1=Date.now();recordZoneStars(z.letters.filter(L=>s.r[L]==='ok').length,z.letters.length);}
  const secs=s.t0?Math.round(((s.t1||Date.now())-s.t0)/1000):0;
  return `${zoneTag('ALPHABET RACE')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>
  <div class="al-clock">⏱️ <span id="al-clock">${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</span> · ${done} / ${z.letters.length}</div>
  <div class="al-grid">${z.letters.map(L=>{const r=s.r[L];return `<div class="al-cell ${r||''}"><span class="al-l">${L.toUpperCase()}</span>
   <input type="text" id="al-${i}-${L}" value="${esc(s.v[L]||'')}" placeholder="${L}…" autocomplete="off" autocapitalize="off" spellcheck="false" ${r==='ok'||r==='hint'?'disabled':''} onkeydown="if(event.key==='Enter')AL_check(${i},'${L}')" oninput="AL_start(${i})">
   ${r==='ok'||r==='hint'?`<span class="al-ic">${r==='ok'?'✅':'💡'}</span>`:`<button class="al-b" onclick="AL_check(${i},'${L}')">✓</button><button class="al-b h" onclick="AL_hint(${i},'${L}')">💡</button>`}</div>`;}).join('')}</div>
  ${fin?`<div class="pk-fb ok">🏁 Finished in <b>${Math.floor(secs/60)} min ${secs%60} s</b>! ${z.letters.filter(L=>s.r[L]==='ok').length} words without help. Can a friend beat your time?</div>`:''}
  ${navRow(true)}`;}
let AL_T=null;
window.AL_start=i=>{const s=PX[i];if(!s.t0){s.t0=Date.now();clearInterval(AL_T);AL_T=setInterval(()=>{const e=document.getElementById('al-clock');if(!e||s.t1){clearInterval(AL_T);return;}const t=Math.round((Date.now()-s.t0)/1000);e.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');},1000);}};
window.AL_check=(i,L)=>{const s=PX[i];AL_start(i);const el=document.getElementById('al-'+i+'-'+L);const v=el?el.value:'';s.v[L]=v;
  if(okWord(L,v)){s.r[L]='ok';try{speak(v.trim());}catch(e){}}else s.r[L]='bad';rp();
  const nx=zones[i].letters.find(x=>!(s.r[x]==='ok'||s.r[x]==='hint'));const ne=nx&&document.getElementById('al-'+i+'-'+nx);if(ne)ne.focus();};
window.AL_hint=(i,L)=>{const s=PX[i];AL_start(i);s.r[L]='hint';s.v[L]=HINT[L].split(' ').pop();rp();};

GRADED.add('peek');GRADED.add('alpha');
const _rz2=renderZone;
renderZone=function(i){const z=zones[i];if(z&&z.type==='peek')return pkRender(i);if(z&&z.type==='alpha')return alRender(i);return _rz2.apply(this,arguments);};
const _zt2=zoneTasks;
zoneTasks=function(z){if(z.type==='peek')return z.items.length*2;if(z.type==='alpha')return z.letters.length;return _zt2(z);};
const css=document.createElement('style');css.textContent=`
.pk-n{text-align:center;font-weight:800;color:#8b6b10;margin:2px 0 6px}
.pk-box{position:relative;width:230px;height:230px;margin:6px auto 18px;border-radius:26px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#fffdf3,#f3ecd6);border:4px solid #ecb83a;box-shadow:0 6px 0 #c99a2a,0 10px 24px #050a3022}
.pk-pic{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:150px;line-height:1;transition:transform .45s ease}
.pk-pic .emj{width:1em;height:1em}
.pk-grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr)}
.pk-tile{background:#050a30;border:2px solid #1c2350;transition:opacity .35s}
.pk-tile:nth-child(odd){background:#0d1442}
.pk-tile.off{opacity:0}
.pk-opts{display:flex;flex-direction:column;gap:8px;max-width:420px;margin:10px auto 0}
.pk-opt{font:inherit;font-size:17px;padding:12px 14px;border-radius:16px;border:2px solid #e4e1f0;background:#fff;cursor:pointer;color:#050a30;box-shadow:0 3px 0 #e4e1f0}
.pk-opt:hover{border-color:#ecb83a}
.pk-opt.ok{background:#e6f7e6;border-color:#46b356;box-shadow:0 3px 0 #46b356}
.pk-opt.bad{background:#fdeaea;border-color:#e25b5b;box-shadow:0 3px 0 #e25b5b}
.pk-fb{text-align:center;margin:10px auto 0;max-width:460px;padding:10px 14px;border-radius:14px;font-size:16px}
.pk-fb.ok{background:#e6f7e6;color:#1d6b2a}.pk-fb.bad{background:#fdeaea;color:#a12828}
.pk-all{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}
.pk-mini{background:#fff;border:2px solid #ecb83a;border-radius:16px;padding:8px 12px;text-align:center;min-width:86px}
.pk-mini span{display:block;font-size:40px}.pk-mini b{color:#050a30}
.al-clock{text-align:center;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:20px;color:#050a30;background:#fff6dc;border:2px solid #ecb83a;border-radius:14px;padding:4px 14px;width:max-content;margin:6px auto 12px}
.al-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
.al-cell{display:flex;align-items:center;gap:6px;background:#fff;border:2px solid #e4e1f0;border-radius:16px;padding:6px 8px}
.al-cell.ok{border-color:#46b356;background:#f0faf0}.al-cell.hint{border-color:#ecb83a;background:#fffaf0}.al-cell.bad{border-color:#e25b5b}
.al-l{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:24px;color:#050a30;background:#ffd873;border-radius:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;flex:none}
.al-cell input{flex:1;min-width:0;font:inherit;font-size:17px;border:none;background:transparent;outline:none;color:#050a30;padding:6px 2px}
.al-b{border:none;background:#050a30;color:#fff;border-radius:10px;width:34px;height:34px;font-size:15px;cursor:pointer;flex:none}
.al-b.h{background:#fff3d6;color:#050a30;border:2px solid #ecb83a}
.al-ic{font-size:20px;flex:none}
@media(max-width:480px){.pk-box{width:200px;height:200px}.pk-pic{font-size:130px}}`;
document.head.appendChild(css);
})();
const STANDALONE_LESSON=NT_LESSON;
const STANDALONE_UNIT={id:"nature",level:"A1",track:"kids",topic:"Bugs, Nature & Revision",title:"Bugs, Nature & Revision",emoji:"🐞",badge:"Nature Detective",sub:"",n:3};
