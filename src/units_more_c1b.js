/* =====================================================================
   MORE C1 (Teens & Adults, 2026-12-22): Media & Truth, Art & Creativity, The Good Life.
   The rule in each grammar lesson comes from the grammar section (grammar.js swaps it in). Polish: units_pl6.js
   ===================================================================== */
mkUnit({id:"cj1",level:"C1",track:"adults",topic:"Media",title:"Media & Truth",emoji:"📰",badge:"Fact Checker",sub:"Headlines, bias and fake news, with relative clauses that sound professional.",
 sets:[
  {title:"In the headlines",label:"The press",words:V([
   ["headline","nagłówek","📰"],["breaking news","wiadomość z ostatniej chwili","🚨"],["coverage","relacja, nagłośnienie","🎥"],["source","źródło","🚰"],["editor","redaktor","✏️"],["broadsheet","poważna gazeta","🎩"],
   ["tabloid","tabloid, brukowiec","👀"],["leak","przeciek","💧"],["scoop","sensacyjny news na wyłączność","🥇"],["censorship","cenzura","🤐"],["press conference","konferencja prasowa","🎤"],["go viral","rozejść się po sieci","🦠"]])},
  {title:"Spotting a fake",label:"Fake news",findTitle:"Which truth word is it? 🔎",words:V([
   ["biased","stronniczy","⚖️"],["credible","wiarygodny","✅"],["misleading","wprowadzający w błąd","🪧"],["fabricate","sfabrykować","🧵"],["verify","zweryfikować","🔍"],["debunk","obalić (mit)","🔨"],
   ["hoax","mistyfikacja, oszustwo","🎭"],["allegation","zarzut","👉"],["retract","odwołać, wycofać","↩️"],["take at face value","brać za dobrą monetę","🪙"],["echo chamber","bańka informacyjna","🫧"],["agenda","ukryty cel, interes","🗂️"]])},
 ],
 l1:{title:"Hot off the press",emoji:"🗞️",intro:"Scoops, leaks and headlines: the words journalists use every day.",quizTag:"THE PRESS",quizLabel:"The press",quiz:[
   {q:"A story that one newspaper publishes before all the others:",opts:["scoop","leak","headline"],correct:0},{q:"Secret information that somebody passes to the press:",opts:["leak","source","scoop"],correct:0},
   {q:"A serious newspaper with long articles:",opts:["broadsheet","tabloid","coverage"],correct:0},{q:"The amount and type of reporting on an event:",opts:["coverage","censorship","source"],correct:0},
   {q:"The person who decides what is published:",opts:["editor","source","reporter"],correct:0},{q:"When a government stops the media from publishing something:",opts:["censorship","coverage","retraction"],correct:0},
   {q:"The clip ___ overnight. Ten million people have seen it.",opts:["went viral","broke news","leaked out of"],correct:0},{q:"A journalist never reveals a confidential ___.",opts:["source","headline","editor"],correct:0},
  ],
  odd:[
   {opts:["broadsheet","tabloid","magazine","headline"],odd:3,why:"A headline is a title; the others are publications."},
   {opts:["editor","reporter","columnist","coverage"],odd:3,why:"Coverage isn't a person."},
   {opts:["scoop","exclusive","breaking news","censorship"],odd:3,why:"Censorship stops news; the others are kinds of news."},
   {opts:["publish","broadcast","release","withhold"],odd:3,why:"'Withhold' means to keep something back."},
  ],
  wordle:[["scoop","🥇"],["leak","💧"],["press","📰"],["editor","✏️"]]},
 l2:{title:"Too good to be true",emoji:"🕵️",intro:"Biased, misleading or completely made up? Talk about how far you trust a story.",fillTag:"FAKE NEWS",fill:[
   {before:"Always",blank:"verify",after:"a story before you share it.",bank:["verify","debunk","retract"],emoji:"🔍"},
   {before:"The newspaper had to",blank:"retract",after:"the article and apologise.",bank:["retract","fabricate","verify"],emoji:"↩️"},
   {before:"The report was accused of being",blank:"biased",after:"in favour of one party.",bank:["biased","credible","verified"],emoji:"⚖️"},
   {before:"The photo wasn't fake, but the caption was",blank:"misleading",after:".",bank:["misleading","credible","fabricated"],emoji:"🪧"},
   {before:"He admitted that he had",blank:"fabricated",after:"the interview. It never took place.",bank:["fabricated","retracted","debunked"],emoji:"🧵"},
   {before:"Don't take everything you read",blank:"at face value",after:".",bank:["at face value","on the face","for good value"],emoji:"🪙"},
   {before:"If you only follow people who agree with you, you live in",blank:"an echo chamber",after:".",bank:["an echo chamber","an agenda","a hoax"],emoji:"🫧"},
   {before:"Scientists have",blank:"debunked",after:"the myth many times.",bank:["debunked","fabricated","leaked"],emoji:"🔨"},
  ],
  tf:{sub:"Read the study summary: 'Researchers followed 126,000 stories on a social network. False stories spread significantly faster than true ones, mainly because they were more surprising. Bots shared true and false stories at roughly the same rate, so the difference came down to human behaviour. Political stories travelled the fastest of all.'",tag:"A STUDY",items:[
   {text:"True stories spread more slowly than false ones.",answer:0},{text:"Bots were mainly to blame for the difference.",answer:1},{text:"False stories tended to be more surprising.",answer:0},
   {text:"The study looked at a small number of stories.",answer:1},{text:"Political stories spread faster than other kinds.",answer:0},{text:"People had no influence on the result.",answer:1}]},
  listen:[
   {word:"The allegations turned out to be false.",options:["The allegations turned out to be false.","The allegations turned out to be fair.","The allocations turned out to be false."],correct:0},
   {word:"You can't take it at face value.",options:["You can't take it at face value.","You can take it at face value.","You can't take it at fair value."],correct:0},
   {word:"Who is your source?",options:["Who is your source?","Who is your sauce?","Where is your source?"],correct:0},
  ],
  wordle:[["hoax","🎭"],["bias","⚖️"],["verify","🔍"],["agenda","🗂️"],["truth","✅"]]},
 grammar:{title:"Sources, some of whom lied",emoji:"🪆",label:"Relative clauses",intro:"Most of whom, by which time, in which case: join ideas the way good journalists do.",boxTitle:"C1 relative clauses",html:"",
  quizTag:"RELATIVE CLAUSES",quiz:[
   {q:"The paper interviewed twelve witnesses, none of ___ agreed.",opts:["whom","who","them"],correct:0},{q:"The editor resigned, ___ came as a shock.",opts:["which","that","what"],correct:0},
   {q:"The story may be false, in ___ case we'll retract it.",opts:["which","that","any which"],correct:0},{q:"The article was corrected at noon, by ___ time millions had read it.",opts:["which","that","whose"],correct:0},
   {q:"The source from ___ we received the file is anonymous.",opts:["whom","who","that"],correct:0},{q:"Journalists ___ in war zones need special training.",opts:["working","worked","work"],correct:0},
   {q:"The photos ___ last week turned out to be fake.",opts:["published","publishing","were published"],correct:0},{q:"She writes for two magazines, both of ___ are online only.",opts:["which","them","that"],correct:0},
  ],
  fill:[
   {before:"The channel has 200 reporters, most of",blank:"whom",after:"are freelancers.",bank:["whom","who","them"],emoji:"🎤"},
   {before:"He refused to comment,",blank:"which",after:"made people suspicious.",bank:["which","that","what"],emoji:"🤐"},
   {before:"The website on",blank:"which",after:"the rumour started has closed.",bank:["which","that","whom"],emoji:"💻"},
   {before:"They checked five claims, three of",blank:"which",after:"were false.",bank:["which","whom","them"],emoji:"🔍"},
   {before:"Anyone",blank:"wishing",after:"to complain should contact the editor.",bank:["wishing","wishes","wished"],emoji:"📧"},
   {before:"We went live at nine, at which",blank:"point",after:"the lights went out.",bank:["point","case","place"],emoji:"💡"},
  ],
  build:[
   {s:"The story was false, which surprised nobody.",pl:"Ta historia była nieprawdziwa, co nikogo nie zaskoczyło."},{s:"We spoke to ten experts, all of whom disagreed.",pl:"Rozmawialiśmy z dziesięcioma ekspertami, z których żaden się nie zgadzał."},
   {s:"The report published yesterday contains several errors.",pl:"Opublikowany wczoraj raport zawiera kilka błędów."},{s:"It may be fake, in which case ignore it.",pl:"To może być fałszywka, w takim wypadku zignoruj to."},
  ],
  errors:[
   {s:"She has three sources, two of them are anonymous.",wrong:6,ok:"She has three sources, two of whom are anonymous."},
   {s:"The article was deleted, that annoyed the author.",wrong:4,ok:"The article was deleted, which annoyed the author."},
   {s:"The man to who I spoke was an editor.",wrong:3,ok:"The man to whom I spoke was an editor."},
   {s:"People shared fake news often don't realise it.",wrong:1,ok:"People sharing fake news often don't realise it."},
  ],
  whack:[
   {q:"people, some of ___",opts:["whom","which"],correct:0},{q:"claims, none of ___",opts:["which","whom"],correct:0},
   {q:"in which ___",opts:["case","matter"],correct:0},{q:"He lied, ___ was wrong.",opts:["which","that"],correct:0},{q:"by which ___",opts:["time","hour"],correct:0},
  ],
  wordle:[["whom","🧑"],["which","👉"],["report","📄"],["claim","👄"]]},
 reading:{title:"The spaghetti harvest",emoji:"🍝",intro:"Read about one of the most famous hoaxes in television history, then answer, translate and give your view.",storyTitle:"The Spaghetti Harvest",label:"Article",paras:[
   "<b>The Spaghetti Harvest</b> 🍝",
   "On 1 April 1957, the BBC's most serious current affairs programme broadcast a short report from Switzerland. It showed a family carefully picking strands of spaghetti from trees and laying them out to dry in the sun. Thanks to a mild winter, viewers were told, it had been an exceptionally good harvest.",
   "Hundreds of people contacted the BBC, some of whom wanted to know how to grow a spaghetti tree of their own. They were reportedly advised to 'place a sprig of spaghetti in a tin of tomato sauce and hope for the best'. It is easy to laugh at them, but in 1950s Britain pasta was still an exotic dish, which made the story just about credible.",
   "What really persuaded people was not the evidence but the source. The film was narrated by Richard Dimbleby, a broadcaster whose voice the nation trusted completely. Had an unknown comedian read exactly the same words, few would have been fooled.",
   "More than sixty years later, the lesson still holds. We tend to judge information less by what is said than by who is saying it. Checking a claim takes minutes, whereas sharing it takes a second, and that is a gap from which modern hoaxes profit enormously. However trustworthy a source may be, it is worth asking the simplest question of all: does spaghetti really grow on trees?",
  ],
  tf:[
   {text:"The report was shown on a comedy programme.",answer:1},{text:"Some viewers wanted to grow their own spaghetti.",answer:0},{text:"Pasta was an everyday meal in 1950s Britain.",answer:1},
   {text:"The narrator was widely trusted.",answer:0},{text:"The narrator lost his job because of the film.",answer:2},{text:"The writer thinks we focus too much on who is speaking.",answer:0},{text:"The film was made in Italy.",answer:1}],
  quiz:[
   {q:"Why did the story seem believable to many viewers?",opts:["Pasta was unfamiliar to them","They had seen the trees","It was shown several times"],correct:0},
   {q:"What does the writer say was most persuasive?",opts:["The person telling the story","The quality of the pictures","The Swiss family"],correct:0},
   {q:"What does 'just about credible' mean here?",opts:["Barely believable","Completely believable","Not believable at all"],correct:0},
   {q:"What do modern hoaxes profit from?",opts:["Sharing is quicker than checking","People don't watch the news","Experts make mistakes"],correct:0},
   {q:"What is the writer's advice?",opts:["Question even trusted sources","Avoid television","Trust only famous people"],correct:0},
  ],
  typed:[
   {prompt:"Nie bierz tego za dobrą monetę.",answers:["Don't take it at face value","Do not take it at face value","Don't take this at face value","Do not take this at face value"]},
   {prompt:"Gazeta musiała odwołać artykuł.",answers:["The newspaper had to retract the article","The paper had to retract the article"]},
   {prompt:"To źródło jest wiarygodne.",answers:["This source is credible","The source is credible","That source is credible","This source is reliable","The source is reliable"]},
   {prompt:"On skłamał, co mnie zaskoczyło.",answers:["He lied, which surprised me","He lied which surprised me"]},
  ],
  writing:{label:"Your view",title:"Who should stop fake news? ✍️",sub:"Governments, social media companies or each of us? Give your opinion with examples (min. 160 words). Use at least four relative clauses with which or whom.",starters:["It is often claimed that…","…, which means that…","The people, many of whom…","…, in which case…","What concerns me most is…"],min:160},
  wordle:[["trust","🤝"],["fake","🎭"],["viewer","📺"],["claim","👄"]]},
 test:{grammar:[
   {q:"They hired six reporters, half of ___ had no experience.",opts:["whom","them","who"],correct:0},{q:"The site crashed, ___ meant that nobody could read the story.",opts:["which","that","what"],correct:0},
   {q:"The claims ___ in the article are untrue.",opts:["made","making","were made"],correct:0},{q:"It might be a hoax, in which ___ we shouldn't share it.",opts:["case","time","way"],correct:0},
   {q:"To prove that a popular belief is false:",opts:["debunk","fabricate","retract"],correct:0},{q:"Showing unfair support for one side:",opts:["biased","credible","misled"],correct:0},
   {q:"To say publicly that something you published was wrong:",opts:["retract","verify","leak"],correct:0},{q:"A hidden aim behind what somebody says:",opts:["agenda","allegation","coverage"],correct:0}],
  errors:[
   {s:"He gave two reasons, neither of whom was true.",wrong:6,ok:"He gave two reasons, neither of which was true."},
   {s:"The story spread fast, what worried the editor.",wrong:4,ok:"The story spread fast, which worried the editor."},
   {s:"Don't take it on face value.",wrong:3,ok:"Don't take it at face value."},
   {s:"The clip gone viral last night.",wrong:2,ok:"The clip went viral last night."}],
  typed:[
   {prompt:"Zawsze sprawdzaj swoje źródła.",answers:["Always check your sources","Always verify your sources"]},
   {prompt:"Ten nagłówek wprowadza w błąd.",answers:["This headline is misleading","The headline is misleading","That headline is misleading"]},
   {prompt:"Film rozszedł się po sieci.",answers:["The video went viral","The film went viral","The clip went viral","The video has gone viral"]},
   {prompt:"Ona ma dwóch braci, z których żaden nie jest dziennikarzem.",answers:["She has two brothers, neither of whom is a journalist","She has two brothers neither of whom is a journalist","She has two brothers, neither of whom are journalists"]},
  ]},
});

mkUnit({id:"ck1",level:"C1",track:"adults",topic:"Art",title:"Art & Creativity",emoji:"🎨",badge:"Creative Mind",sub:"Talk about art, ideas and inspiration, with whatever, however and much as.",
 sets:[
  {title:"At the gallery",label:"Art",words:V([
   ["masterpiece","arcydzieło","👑"],["exhibition","wystawa","🖼️"],["sculpture","rzeźba","🗿"],["canvas","płótno","⬜"],["brushstroke","pociągnięcie pędzla","🖌️"],["still life","martwa natura","🍇"],
   ["abstract","abstrakcyjny","🔷"],["forgery","falsyfikat","🕵️"],["auction","aukcja","🔨"],["curator","kurator wystawy","🧑‍🏫"],["priceless","bezcenny","💎"],["thought-provoking","skłaniający do myślenia","💭"]])},
  {title:"Where ideas come from",label:"Creativity",findTitle:"Which creativity word is it? 🔎",words:V([
   ["inspiration","inspiracja","💡"],["imagination","wyobraźnia","🦄"],["originality","oryginalność","🌟"],["breakthrough","przełom","🧱"],["think outside the box","myśleć nieszablonowo","📦"],["creative block","blokada twórcza","🚧"],
   ["trial and error","metoda prób i błędów","🎯"],["perfectionism","perfekcjonizm","💯"],["craft","rzemiosło, kunszt","🪡"],["spark","wywołać, iskra","✨"],["flair","dar, talent","🪄"],["draft","szkic, wersja robocza","📝"]])},
 ],
 l1:{title:"More than a pretty picture",emoji:"🖼️",intro:"Masterpieces, forgeries and auctions: how to talk about art with confidence.",quizTag:"ART",quizLabel:"Art",quiz:[
   {q:"A copy of a painting made to deceive buyers:",opts:["forgery","masterpiece","canvas"],correct:0},{q:"The person who organises an exhibition:",opts:["curator","sculptor","auctioneer"],correct:0},
   {q:"A picture of objects such as fruit or flowers:",opts:["still life","portrait","landscape"],correct:0},{q:"The cloth on which an artist paints:",opts:["canvas","frame","sketch"],correct:0},
   {q:"So valuable that no price can be put on it:",opts:["priceless","worthless","pricey"],correct:0},{q:"Art that doesn't show real people or things is ___.",opts:["abstract","realistic","still"],correct:0},
   {q:"The painting was sold at ___ for two million pounds.",opts:["auction","exhibition","gallery"],correct:0},{q:"The film was so ___ that we discussed it all night.",opts:["thought-provoking","thoughtless","thoughtful"],correct:0},
  ],
  odd:[
   {opts:["portrait","landscape","still life","auction"],odd:3,why:"An auction is a sale; the others are types of picture."},
   {opts:["canvas","brush","paint","curator"],odd:3,why:"A curator is a person, not something you paint with."},
   {opts:["original","authentic","genuine","forged"],odd:3,why:"'Forged' means fake; the others mean real."},
   {opts:["priceless","valuable","precious","worthless"],odd:3,why:"'Worthless' means it has no value."},
  ],
  wordle:[["canvas","⬜"],["artist","🎨"],["frame","🖼️"],["brush","🖌️"]]},
 l2:{title:"Waiting for the muse",emoji:"💡",intro:"Inspiration, creative block and happy accidents: where do ideas come from?",fillTag:"CREATIVITY",fill:[
   {before:"She had",blank:"creative block",after:"and didn't write a word for months.",bank:["creative block","a breakthrough","an imagination"],emoji:"🚧"},
   {before:"We found the recipe by",blank:"trial and error",after:".",bank:["trial and error","test and mistake","try and fail"],emoji:"🎯"},
   {before:"To solve this, we need to",blank:"think outside the box",after:".",bank:["think outside the box","think out of the blue","think inside out"],emoji:"📦"},
   {before:"His",blank:"perfectionism",after:"means he never finishes anything.",bank:["perfectionism","originality","inspiration"],emoji:"💯"},
   {before:"The discovery was a real",blank:"breakthrough",after:"in medicine.",bank:["breakthrough","breakdown","breakout"],emoji:"🧱"},
   {before:"A walk in the forest can",blank:"spark",after:"new ideas.",bank:["spark","draft","craft"],emoji:"✨"},
   {before:"She has a natural",blank:"flair",after:"for design.",bank:["flair","spark","draft"],emoji:"🪄"},
   {before:"This is only the first",blank:"draft",after:", so expect some mistakes.",bank:["draft","craft","flair"],emoji:"📝"},
  ],
  tf:{sub:"Read the study summary: 'Participants were asked to think of new uses for everyday objects, either sitting down or while walking. Most of them were considerably more creative when walking, and it made no difference whether they walked outdoors or on a treadmill facing a blank wall. The effect continued for a short time after they sat down again. Walking did not, however, help with tasks that have only one correct answer.'",tag:"A STUDY",items:[
   {text:"Most people had better ideas while walking.",answer:0},{text:"Being outdoors was essential.",answer:1},{text:"The effect disappeared immediately after sitting down.",answer:1},
   {text:"Participants thought of uses for ordinary things.",answer:0},{text:"Walking helped with every kind of task.",answer:1},{text:"Some people walked indoors.",answer:0}]},
  listen:[
   {word:"It's a priceless work of art.",options:["It's a priceless work of art.","It's a pricey work of art.","It's a price list for the art."],correct:0},
   {word:"We learned through trial and error.",options:["We learned through trial and error.","We learned through trying an error.","We learned about trial and error."],correct:0},
   {word:"She has a flair for drama.",options:["She has a flair for drama.","She has a fear of drama.","She has a fair few dramas."],correct:0},
  ],
  wordle:[["spark","✨"],["flair","🪄"],["draft","📝"],["idea","💡"],["craft","🪡"]]},
 grammar:{title:"However hard I try",emoji:"♾️",label:"whatever, however",intro:"Whatever, whoever, much as, albeit: show contrast like an advanced speaker.",boxTitle:"C1 concession",html:"",
  quizTag:"WHATEVER, HOWEVER",quiz:[
   {q:"___ painted this was a genius.",opts:["Whoever","Whatever","However"],correct:0},{q:"___ long it takes, I'm going to finish it.",opts:["However","Whatever","Whenever"],correct:0},
   {q:"Much ___ I like modern art, I don't understand this one.",opts:["as","than","so"],correct:0},{q:"The show was a success, ___ a small one.",opts:["albeit","despite","even"],correct:0},
   {q:"Talented ___ he is, he can't work to a deadline.",opts:["as","so","however"],correct:0},{q:"___ critics say, the public loves her work.",opts:["Whatever","However","Whoever"],correct:0},
   {q:"No matter ___ many times I see it, I notice something new.",opts:["how","what","that"],correct:0},{q:"You can use ___ of these two colours you like.",opts:["whichever","whoever","however"],correct:0},
  ],
  fill:[
   {before:"",blank:"Whatever",after:"you do, don't touch the paintings!",bank:["Whatever","However","Whoever"],emoji:"✋"},
   {before:"",blank:"However",after:"expensive it is, somebody will buy it.",bank:["However","Whatever","Much"],emoji:"💰"},
   {before:"Try",blank:"as",after:"I might, I can't draw hands.",bank:["as","so","like"],emoji:"✍️"},
   {before:"It was a clever idea,",blank:"albeit",after:"a risky one.",bank:["albeit","despite","however"],emoji:"💡"},
   {before:"",blank:"Whenever",after:"I feel stuck, I go for a walk.",bank:["Whenever","Whatever","Whichever"],emoji:"🚶"},
   {before:"Much as I",blank:"admire",after:"him, I wouldn't hang his work at home.",bank:["admire","admiring","to admire"],emoji:"🖼️"},
  ],
  build:[
   {s:"Whatever you decide, I'll support you.",pl:"Cokolwiek postanowisz, będę cię wspierać."},{s:"However simple it looks, it took years.",pl:"Jakkolwiek prosto to wygląda, zajęło to lata."},
   {s:"Much as I love painting, I can't sell anything.",pl:"Choć bardzo kocham malować, nie umiem niczego sprzedać."},{s:"Whoever stole it knew the building well.",pl:"Ktokolwiek to ukradł, dobrze znał budynek."},
  ],
  errors:[
   {s:"Whatever talented you are, you need to practise.",wrong:0,ok:"However talented you are, you need to practise."},
   {s:"However it will cost, we'll buy it.",wrong:2,ok:"However much it costs, we'll buy it."},
   {s:"Tired so she was, she kept painting.",wrong:1,ok:"Tired as she was, she kept painting."},
   {s:"No matter that you think, I like it.",wrong:2,ok:"No matter what you think, I like it."},
  ],
  whack:[
   {q:"no matter who → ___",opts:["whoever","whatever"],correct:0},{q:"no matter how → ___",opts:["however","whenever"],correct:0},
   {q:"although it was slow → ___ slow",opts:["albeit","despite"],correct:0},{q:"much ___ I like it",opts:["as","so"],correct:0},{q:"no matter which → ___",opts:["whichever","wherever"],correct:0},
  ],
  wordle:[["albeit","↔️"],["matter","❗"],["artist","🎨"],["talent","🌟"]]},
 reading:{title:"The happy accident",emoji:"🩹",intro:"Read an essay about mistakes that became great ideas, then answer, translate and write your own review.",storyTitle:"The Happy Accident",label:"Essay",paras:[
   "<b>The Happy Accident</b> 🩹",
   "We like to imagine that great ideas arrive in a flash of genius. In reality, creativity is often a matter of making a mess and noticing something interesting in it. In 1968 a chemist named Spencer Silver was trying to develop an extremely strong glue. Try as he might, all he produced was a weak one that could be peeled off again. For years nobody could see any use for it.",
   "The breakthrough came from a colleague, Art Fry, who sang in a church choir and was irritated by the paper bookmarks that kept falling out of his hymn book. He remembered the useless glue, and the sticky note was born. Silver had made the discovery, but it took Fry to see what it was for.",
   "Artists have long understood this. Whatever medium they work in, most will tell you that the first draft is rarely any good and that perfectionism is the enemy of finishing. The painter Francis Bacon spoke openly of relying on accidents: a chance brushstroke could take a picture somewhere he could never have planned.",
   "None of this means that luck is enough. However fortunate the accident, someone still has to recognise it, and that requires knowledge, patience and an open mind. Perhaps, then, the real skill is not having ideas at all. It is refusing to throw the bad ones away too soon.",
  ],
  tf:[
   {text:"Silver set out to make a weak glue.",answer:1},{text:"His invention was useful immediately.",answer:1},{text:"Fry's problem was bookmarks that fell out.",answer:0},
   {text:"Silver and Fry became rich.",answer:2},{text:"Bacon made use of accidents in his painting.",answer:0},{text:"The writer believes luck alone is enough.",answer:1},{text:"The essay suggests keeping weak ideas for a while.",answer:0}],
  quiz:[
   {q:"What does the writer say about great ideas?",opts:["They often grow out of mistakes","They come only to geniuses","They must be planned"],correct:0},
   {q:"What was Fry's contribution?",opts:["He found a use for the glue","He made the glue stronger","He invented the glue"],correct:0},
   {q:"What do most artists think about first drafts?",opts:["They're seldom good","They're usually the best","They're a waste of time"],correct:0},
   {q:"What does recognising a lucky accident require?",opts:["Knowledge and an open mind","A lot of money","A strict plan"],correct:0},
   {q:"What is 'the real skill', according to the writer?",opts:["Not giving up on ideas too quickly","Having many ideas","Avoiding mistakes"],correct:0},
  ],
  typed:[
   {prompt:"Cokolwiek się stanie, nie poddawaj się.",answers:["Whatever happens, don't give up","Whatever happens don't give up","Whatever happens, do not give up","No matter what happens, don't give up"]},
   {prompt:"To arcydzieło jest bezcenne.",answers:["This masterpiece is priceless","The masterpiece is priceless","That masterpiece is priceless"]},
   {prompt:"Musimy myśleć nieszablonowo.",answers:["We need to think outside the box","We have to think outside the box","We must think outside the box"]},
   {prompt:"To tylko pierwszy szkic.",answers:["It's only the first draft","It is only the first draft","It's just the first draft","It is just the first draft","This is only the first draft","This is just the first draft","It's only a first draft","It's just a first draft"]},
  ],
  writing:{label:"Your review",title:"A work of art that stayed with me ✍️",sub:"Review a painting, film, book, song or building that you can't forget (min. 160 words). Say what works and what doesn't. Use whatever, however + adjective and much as.",starters:["At first glance, …","However simple it looks, …","Much as I admired…, …","What struck me most was…","Whoever sees it…"],min:160},
  wordle:[["glue","🧴"],["luck","🍀"],["genius","🧠"],["choir","🎶"]]},
 test:{grammar:[
   {q:"___ hard I try, I can't understand it.",opts:["However","Whatever","Whichever"],correct:0},{q:"___ designed this building deserves a prize.",opts:["Whoever","Whatever","Whose"],correct:0},
   {q:"Much ___ I'd like to come, I'm busy.",opts:["as","that","so"],correct:0},{q:"Famous ___ she is, she's very modest.",opts:["as","so","how"],correct:0},
   {q:"A fake work of art:",opts:["forgery","canvas","auction"],correct:0},{q:"An important discovery after a lot of work:",opts:["breakthrough","breakdown","draft"],correct:0},
   {q:"A natural ability to do something with style:",opts:["flair","draft","spark"],correct:0},{q:"To think in a new, unusual way:",opts:["think outside the box","learn by trial and error","have creative block"],correct:0}],
  errors:[
   {s:"Whoever happens, stay calm.",wrong:0,ok:"Whatever happens, stay calm."},
   {s:"Much so I love it, I can't afford it.",wrong:1,ok:"Much as I love it, I can't afford it."},
   {s:"We learned by trial and mistake.",wrong:5,ok:"We learned by trial and error."},
   {s:"However rich is he, he isn't happy.",wrong:2,ok:"However rich he is, he isn't happy."}],
  typed:[
   {prompt:"Nieważne, co mówią, lubię to.",answers:["Whatever they say, I like it","No matter what they say, I like it","Whatever they say I like it","No matter what they say I like it"]},
   {prompt:"Ten obraz to falsyfikat.",answers:["This painting is a forgery","The painting is a forgery","That painting is a forgery","This picture is a forgery","This painting is a fake"]},
   {prompt:"Ta wystawa skłania do myślenia.",answers:["This exhibition is thought-provoking","The exhibition is thought-provoking","This exhibition is thought provoking","The exhibition is thought provoking"]},
   {prompt:"Ona ma dar do języków.",answers:["She has a flair for languages","She's got a flair for languages","She has a gift for languages"]},
  ]},
});

mkUnit({id:"cl1",level:"C1",track:"adults",topic:"Philosophy",title:"The Good Life",emoji:"🌅",badge:"Deep Thinker",sub:"Happiness, values and hard choices, with formal conditionals: Had I known…",
 sets:[
  {title:"What makes us happy?",label:"Happiness",words:V([
   ["fulfilment","spełnienie","🌻"],["contentment","zadowolenie, spokój ducha","😌"],["gratitude","wdzięczność","🙏"],["well-being","dobrostan","🧘"],["sense of purpose","poczucie celu","🧭"],["live in the moment","żyć chwilą","⏳"],
   ["count your blessings","doceniać to, co się ma","🍀"],["short-lived","krótkotrwały","🦋"],["pursue","dążyć do, realizować","🏃"],["material possessions","dobra materialne","💰"],["solitude","samotność (z wyboru)","🏝️"],["cherish","pielęgnować, cenić","💝"]])},
  {title:"Hard choices",label:"Values",findTitle:"Which values word is it? 🔎",words:V([
   ["dilemma","dylemat","🔀"],["integrity","prawość, uczciwość","🛡️"],["compromise","kompromis","🤝"],["conscience","sumienie","😇"],["priority","priorytet","🥇"],["hindsight","mądrość po fakcie","🔭"],
   ["sacrifice","poświęcenie, poświęcić","🕯️"],["moral compass","kompas moralny","🧲"],["come to terms with","pogodzić się z","🕊️"],["make amends","naprawić krzywdę","🩹"],["the greater good","większe dobro","🌍"],["regret","żałować, żal","😔"]])},
 ],
 l1:{title:"The pursuit of happiness",emoji:"🌻",intro:"Fulfilment, gratitude and solitude: say exactly what a good life means to you.",quizTag:"HAPPINESS",quizLabel:"Happiness",quiz:[
   {q:"The feeling that you are using your abilities and your life has meaning:",opts:["fulfilment","entertainment","solitude"],correct:0},{q:"Being alone because you want to be:",opts:["solitude","loneliness","isolation"],correct:0},
   {q:"Lasting only a little while:",opts:["short-lived","long-standing","short-sighted"],correct:0},{q:"To love something and look after it carefully:",opts:["cherish","pursue","possess"],correct:0},
   {q:"To be thankful for the good things you have:",opts:["count your blessings","live in the moment","pursue a dream"],correct:0},{q:"She left her job to ___ a career in music.",opts:["pursue","cherish","chase after"],correct:0},
   {q:"Volunteering gives him a sense of ___.",opts:["purpose","reason","meaningful"],correct:0},{q:"A quiet, lasting feeling of satisfaction:",opts:["contentment","excitement","gratitude"],correct:0},
  ],
  odd:[
   {opts:["fulfilment","contentment","satisfaction","resentment"],odd:3,why:"Resentment is a bitter feeling; the others are pleasant."},
   {opts:["house","car","jewellery","gratitude"],odd:3,why:"Gratitude isn't a material possession."},
   {opts:["cherish","treasure","value","neglect"],odd:3,why:"'Neglect' means not to look after something."},
   {opts:["short-lived","temporary","brief","lasting"],odd:3,why:"'Lasting' means it continues for a long time."},
  ],
  wordle:[["pursue","🏃"],["joy","😊"],["cherish","💝"],["moment","⏳"]]},
 l2:{title:"The right thing to do",emoji:"⚖️",intro:"Dilemmas, sacrifices and a clear conscience: talk about difficult decisions.",fillTag:"VALUES",fill:[
   {before:"I couldn't lie to her. My",blank:"conscience",after:"wouldn't let me.",bank:["conscience","conscious","compromise"],emoji:"😇"},
   {before:"With",blank:"hindsight",after:", we should have sold the house earlier.",bank:["hindsight","foresight","eyesight"],emoji:"🔭"},
   {before:"Neither side got everything, but they reached a",blank:"compromise",after:".",bank:["compromise","dilemma","sacrifice"],emoji:"🤝"},
   {before:"It took him years to",blank:"come to terms with",after:"the loss.",bank:["come to terms with","come up with","get on terms with"],emoji:"🕊️"},
   {before:"She's a politician of great",blank:"integrity",after:". Nobody could buy her.",bank:["integrity","integration","priority"],emoji:"🛡️"},
   {before:"He wanted to",blank:"make amends",after:"for the way he had treated her.",bank:["make amends","make sacrifices","do amends"],emoji:"🩹"},
   {before:"Her parents made huge",blank:"sacrifices",after:"to pay for her education.",bank:["sacrifices","compromises","regrets"],emoji:"🕯️"},
   {before:"I'm facing a real",blank:"dilemma",after:": both options are wrong.",bank:["dilemma","priority","hindsight"],emoji:"🔀"},
  ],
  tf:{sub:"Read the study summary: 'Researchers in the United States have followed the same group of men, and later their families, since 1938. Money and fame turned out to matter far less than expected. The strongest predictor of health and happiness in old age was the quality of people's relationships. What counted was not the number of friends but whether participants felt they could rely on someone.'",tag:"A STUDY",items:[
   {text:"The study has lasted for more than eighty years.",answer:0},{text:"Wealth was the best predictor of happiness.",answer:1},{text:"The number of friends was what mattered most.",answer:1},
   {text:"Families were added to the study later.",answer:0},{text:"Feeling able to rely on someone was important.",answer:0},{text:"Relationships affected happiness but not health.",answer:1}]},
  listen:[
   {word:"I have a clear conscience.",options:["I have a clear conscience.","I have a clear consequence.","I am clearly conscious."],correct:0},
   {word:"She came to terms with the past.",options:["She came to terms with the past.","She came to turn to the past.","She came in terms of the past."],correct:0},
   {word:"With hindsight, it was a mistake.",options:["With hindsight, it was a mistake.","With insight, it was a mistake.","With hindsight, it wasn't a mistake."],correct:0},
  ],
  wordle:[["regret","😔"],["moral","🧭"],["value","💎"],["choice","🔀"],["honest","😇"]]},
 grammar:{title:"Had I known then…",emoji:"🎩",label:"Formal conditionals",intro:"Had I known, should you need, were it not for: look back and look ahead without 'if'.",boxTitle:"C1 inverted conditionals",html:"",
  quizTag:"WITHOUT IF",quiz:[
   {q:"___ I listened to my conscience, I'd have no regrets.",opts:["Had","If","Have"],correct:0},{q:"___ you wish to talk, my door is always open.",opts:["Should","Would","Had"],correct:0},
   {q:"___ it not for my friends, I would have given up.",opts:["Were","Was","Had"],correct:0},{q:"Had he ___ more careful, nobody would have been hurt.",opts:["been","be","was"],correct:0},
   {q:"___ for her support, I'd never have finished my degree.",opts:["But","Except","Without"],correct:0},{q:"I'll tell you, ___ you keep it to yourself.",opts:["provided","unless","otherwise"],correct:0},
   {q:"Were we ___ on less money, would we be happier?",opts:["to live","living to","live"],correct:0},{q:"Apologise now. ___ you'll regret it.",opts:["Otherwise","Unless","Provided"],correct:0},
  ],
  fill:[
   {before:"",blank:"Had I",after:"known the truth, I would have acted differently.",bank:["Had I","I had","If I"],emoji:"💡"},
   {before:"",blank:"Should",after:"you change your mind, let me know.",bank:["Should","Would","Had"],emoji:"📞"},
   {before:"Had it",blank:"not been",after:"for that meeting, we'd never have met.",bank:["not been","been not","not be"],emoji:"💕"},
   {before:"",blank:"Were I",after:"to start again, I'd choose the same path.",bank:["Were I","I were","Was I"],emoji:"🛤️"},
   {before:"You can stay",blank:"as long as",after:"you follow the rules.",bank:["as long as","unless","but for"],emoji:"🏠"},
   {before:"",blank:"But for",after:"the doctors, he wouldn't be alive.",bank:["But for","Unless","As long as"],emoji:"🩺"},
  ],
  build:[
   {s:"Had I listened, I would be happier now.",pl:"Gdybym posłuchał, byłbym teraz szczęśliwszy."},{s:"Should you need advice, call me anytime.",pl:"Gdybyś potrzebował rady, dzwoń o każdej porze."},
   {s:"Were it not for you, I'd be lost.",pl:"Gdyby nie ty, byłbym zgubiony."},{s:"But for his help, we would have failed.",pl:"Gdyby nie jego pomoc, ponieślibyśmy porażkę."},
  ],
  errors:[
   {s:"Had I knew, I would have come.",wrong:2,ok:"Had I known, I would have come."},
   {s:"Should you will need me, I'll be here.",wrong:2,ok:"Should you need me, I'll be here."},
   {s:"Was it not for her, he'd be alone.",wrong:0,ok:"Were it not for her, he'd be alone."},
   {s:"But of your advice, I'd have made a mistake.",wrong:1,ok:"But for your advice, I'd have made a mistake."},
  ],
  whack:[
   {q:"If I had seen → ___ I seen",opts:["Had","Have"],correct:0},{q:"If you should ask → ___ you ask",opts:["Should","Would"],correct:0},
   {q:"If I were → ___ I",opts:["Were","Was"],correct:0},{q:"___ for your help",opts:["But","If"],correct:0},{q:"provided ___",opts:["that","if"],correct:0},
  ],
  wordle:[["should","🤔"],["unless","🚫"],["regret","😔"],["advice","💬"]]},
 reading:{title:"The experience machine",emoji:"🧠",intro:"Read about a famous thought experiment, then answer, translate and decide what you would do.",storyTitle:"The Experience Machine",label:"Essay",paras:[
   "<b>The Experience Machine</b> 🧠",
   "Imagine a machine that could give you any experience you wanted. You could write a great novel, make lifelong friends or climb Everest, and it would all feel completely real. In fact, you would be floating in a tank with wires attached to your brain. Were you offered the chance to plug in for life, would you take it?",
   "The American philosopher Robert Nozick described this machine in 1974. He was responding to an old and attractive idea: that happiness, in the sense of pleasant feelings, is the only thing that ultimately matters. If that were true, he argued, we should all be queuing up to plug in. Yet most people hesitate, and many refuse outright.",
   "Why? Nozick believed that we want to do certain things, not merely to have the experience of doing them. We also want to be a certain kind of person. Someone floating in a tank is neither brave nor kind nor witty, however vivid the dream. And we want contact with reality, even when reality is disappointing.",
   "Not everyone is convinced. Some critics suggest that we reject the machine simply because we prefer what we already know. Had we spent our whole lives inside it, we might be just as unwilling to leave. The question has become less abstract in recent years, as people spend ever more of their time in digital worlds. Perhaps we should not ask whether we would plug in, but how far we already have.",
  ],
  tf:[
   {text:"People in the machine would know that nothing was real.",answer:1},{text:"Nozick wanted to challenge the idea that only pleasure matters.",answer:0},{text:"Most people say yes to the machine immediately.",answer:1},
   {text:"Nozick thought that being a certain kind of person matters to us.",answer:0},{text:"Nozick later built a working model.",answer:2},{text:"Some critics think we just prefer what is familiar.",answer:0},{text:"The writer connects the machine with modern technology.",answer:0}],
  quiz:[
   {q:"What does the machine offer?",opts:["Experiences that feel real","A cure for illness","Real fame and money"],correct:0},
   {q:"What does our hesitation suggest, according to Nozick?",opts:["Pleasure isn't all we care about","We're afraid of water","We don't want to be happy"],correct:0},
   {q:"What does 'refuse outright' mean?",opts:["Refuse completely","Refuse politely","Refuse at first"],correct:0},
   {q:"What is the critics' argument?",opts:["We're attached to the life we know","The machine is too expensive","Nozick misunderstood science"],correct:0},
   {q:"What does the final sentence imply?",opts:["We may already be partly plugged in","The machine will soon be on sale","We should give up technology"],correct:0},
  ],
  typed:[
   {prompt:"Gdybym wiedział, pomógłbym ci.",answers:["Had I known, I would have helped you","Had I known, I'd have helped you","If I had known, I would have helped you","If I'd known, I would have helped you","If I'd known, I'd have helped you","If I had known, I'd have helped you"]},
   {prompt:"Mam czyste sumienie.",answers:["I have a clear conscience","My conscience is clear","I've got a clear conscience"]},
   {prompt:"Żyj chwilą.",answers:["Live in the moment"]},
   {prompt:"Pogodziłem się z przeszłością.",answers:["I came to terms with the past","I've come to terms with the past","I have come to terms with the past","I came to terms with my past","I have come to terms with my past","I've come to terms with my past"]},
  ],
  writing:{label:"Your essay",title:"Would you plug in? ✍️",sub:"Would you enter the experience machine? Explain what a good life means to you (min. 170 words). Use at least three conditionals without 'if' (Had I…, Were I to…, Should…).",starters:["Were I offered the chance, …","It could be argued that…","Had I been born…, …","What matters most to me is…","With hindsight, …"],min:170},
  wordle:[["dream","💭"],["brain","🧠"],["brave","🦁"],["reality","🌍"]]},
 test:{grammar:[
   {q:"___ I known how hard it was, I'd have prepared better.",opts:["Had","If","Should"],correct:0},{q:"___ you require assistance, please ring the bell.",opts:["Should","Were","Would"],correct:0},
   {q:"Were it not ___ his family, he would move abroad.",opts:["for","of","because"],correct:0},{q:"You may borrow it ___ you bring it back.",opts:["provided that","unless","but for"],correct:0},
   {q:"Understanding a situation only after it has happened:",opts:["hindsight","insight","foresight"],correct:0},{q:"The quality of being honest and having strong principles:",opts:["integrity","solitude","gratitude"],correct:0},
   {q:"To do something good to correct a wrong:",opts:["make amends","make sacrifices","make a compromise"],correct:0},{q:"To accept something painful:",opts:["come to terms with","come up with","come down with"],correct:0}],
  errors:[
   {s:"Had she asked, I would helped her.",wrong:5,ok:"Had she asked, I would have helped her."},
   {s:"In hindsight, I should had listened.",wrong:4,ok:"In hindsight, I should have listened."},
   {s:"I have a clear conscious.",wrong:4,ok:"I have a clear conscience."},
   {s:"He made amends of his mistake.",wrong:3,ok:"He made amends for his mistake."}],
  typed:[
   {prompt:"Gdyby nie ty, poddałbym się.",answers:["But for you, I would have given up","But for you, I'd have given up","Had it not been for you, I would have given up","If it hadn't been for you, I would have given up","Were it not for you, I would give up","Were it not for you, I would have given up","If it weren't for you, I would have given up"]},
   {prompt:"Rodzina jest moim priorytetem.",answers:["Family is my priority","My family is my priority","Family is my top priority"]},
   {prompt:"Szczęście jest krótkotrwałe.",answers:["Happiness is short-lived","Happiness is short lived"]},
   {prompt:"To prawdziwy dylemat.",answers:["It's a real dilemma","It is a real dilemma","This is a real dilemma","It's a true dilemma","It's a genuine dilemma"]},
  ]},
});
