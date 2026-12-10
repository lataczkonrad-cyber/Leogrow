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
  {type:"tf",label:"True, false or doesn't say?",title:"Boxing Day regrets",tag:"READING",items:[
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
   {q:"I wish my brother ___ chewing so loudly.",opts:["would stop","stopped","had stopped"],pic:"😤"},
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
  {type:"tf",label:"True, false or doesn't say?",title:"The regifting row",tag:"LISTENING",items:[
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
    {q:"I wish my sister ___ borrowing my clothes without asking.",opts:["would stop","stopped","had stopped"],correct:0},
    {q:"I wish it ___ Christmas again.",opts:["were","would be","is"],correct:0},
    {q:"If she ___ the label, she wouldn't have ruined the jumper.",opts:["had read","read","would have read"],correct:0},
    {type:"type",q:"If only I ______ (listen) to your advice!",answers:["had listened","'d listened"]},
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

const STANDALONE_LESSON=XB2_LESSON;
const STANDALONE_UNIT={id:"xmas4",level:"B2",track:"adults",topic:"Christmas",title:"Christmas: Magic or Madness?",emoji:"✨",badge:"Festive Expert",sub:"",n:4};
