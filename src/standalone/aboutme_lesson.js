/* =====================================================================
   STANDALONE LESSON — About me (Kids, A1, grade 4, no time limit)
   The whole coursebook Unit 4 with Leogrow's own texts, characters and pictures:
   face & hair, parts of the body, have got (+ / − / ? / short answers),
   its / our / your / their, saying sorry, personality adjectives, cartoon
   characters (listening + writing in paragraphs), school uniforms in the UK,
   revision games and a long untimed final test.
   Characters (the Parker twins, Captain Comet, Bolt & Byte, Hugo's gang,
   Professor Pickle, Ellie from Manchester…) and all texts are new.
   Extra step types at the bottom:
   "whois"  — drawn kids: read a description and tap the right person (or describe them)
   "label"  — a drawing with numbered pins: name each part (face, body, uniform)
   "scene"  — with chart:{…} it shows a ✔/✘ table + questions (heroes, cartoon characters)
   "call"   — a call where you choose what to say (from the technology lesson)
   "sortbox"— tap a word, tap its box
   ===================================================================== */
const U4_FACE=V([
 ["ears","uszy","👂"],["eyes","oczy","👀"],["mouth","usta","👄"],["nose","nos","👃"],["teeth","zęby","🦷"],
 ["hair","włosy","💇"],["face","twarz","🙂"],["glasses","okulary","👓"],["freckles","piegi","🌞"],
]);
const U4_HAIR=V([
 ["curly","kręcone","👩‍🦱"],["straight","proste","📏"],["wavy","faliste","🌊"],["spiky","nastroszone, na jeżyka","🦔"],
 ["long","długie","🐍"],["short","krótkie","✂️"],["blond","blond","👱"],["dark","ciemne","🌑"],
 ["red","rude (o włosach)","👩‍🦰"],["brown","brązowe","🟤"],["grey","siwe, szare","👴"],
]);
const U4_EYES=V([
 ["blue eyes","niebieskie oczy","🔵"],["green eyes","zielone oczy","🟢"],["brown eyes","brązowe oczy","🟫"],["grey eyes","szare oczy","⚪"],
 ["big eyes","duże oczy","🔍"],["small nose","mały nos","🤏"],["big ears","duże uszy","🐘"],["white teeth","białe zęby","😁"],
]);
const U4_BODY=V([
 ["head","głowa","🗣️"],["neck","szyja","🦒"],["shoulder","ramię, bark","🤷"],["arm","ręka (od ramienia do dłoni)","💪"],
 ["hand","dłoń, ręka","✋"],["fingers","palce (u rąk)","🖐️"],["body","ciało","🧍"],["leg","noga","🦵"],
 ["knee","kolano","🧎"],["foot","stopa","🦶"],["toes","palce (u stóp)","👣"],
]);
const U4_CLASS=V([
 ["Help me, please!","Pomóż mi, proszę!","🆘"],["It isn't my fault!","To nie moja wina!","🙅"],["Stop it!","Przestań!","🛑"],
 ["Hurry up!","Pospiesz się!","⏩"],["Be careful!","Uważaj!","⚠️"],["a lot of","dużo","📚"],["high","wysoko","🔝"],
 ["tall","wysoki (o osobie)","🦒"],["fine","w porządku","👌"],["time","czas","⏰"],
]);
const U4_SORRY=V([
 ["I'm so sorry.","Tak mi przykro. Bardzo przepraszam.","🙏"],["Sorry about that!","Przepraszam za to!","😬"],
 ["Sorry, my mistake.","Przepraszam, mój błąd.","🤦"],["Oops!","Ups!","😳"],["Are you OK?","Czy wszystko w porządku?","🤕"],
 ["It's OK.","Nic się nie stało.","👌"],["That's all right.","Nie ma sprawy.","🙂"],["No problem.","Nie ma problemu.","👍"],
 ["I'm fine.","Czuję się dobrze. Nic mi nie jest.","💚"],["Thanks, sweetie!","Dziękuję, kochanie!","🥰"],
]);
const U4_PERS=V([
 ["clever","mądry, bystry","🧠"],["friendly","przyjazny","🤗"],["funny","zabawny, śmieszny","😂"],["helpful","pomocny","🤝"],
 ["nice","miły","😊"],["quiet","cichy, nieśmiały","🤫"],["sporty","wysportowany","⚽"],["cool","fajny, super","😎"],
 ["happy","szczęśliwy","🥳"],["different","inny, różny","🎨"],
]);
const U4_UNI=V([
 ["school uniform","mundurek szkolny","🏫"],["jacket","marynarka, kurtka","🧥"],["shirt","koszula","👔"],["tie","krawat","🎀"],
 ["jumper","sweter","🧶"],["cardigan","sweter rozpinany","🧷"],["skirt","spódnica","👗"],["trousers","spodnie","👖"],
 ["socks","skarpety","🧦"],["shoes","buty","👞"],["school bag","torba szkolna","🎒"],["school logo","logo szkoły","🛡️"],
 ["sports uniform","strój sportowy","🎽"],
]);
const U4_ADJ2=V([
 ["cheap","tani","🪙"],["expensive","drogi","💰"],["unusual","niezwykły","🦄"],["strange","dziwny","👽"],["average","przeciętny, średni","⚖️"],
]);
const U4_ALL=U4_FACE.concat(U4_HAIR,U4_BODY,U4_PERS,U4_UNI);

/* ---------- drawn people (SVG) ---------- */
const AM_HC={blond:"#f2c94c",red:"#d9572b",dark:"#2b1d14",brown:"#7a4a24",grey:"#b9bcc4"};
const AM_EC={blue:"#3b82f6",green:"#22a35a",brown:"#7a4a24",grey:"#8a93a3"};
function AM_hair(st,c,cx,cy,r){ // hair behind (b) and in front (f) of a head at cx,cy radius r
 const k=r/26,X=x=>(cx+(x-50)*k).toFixed(1),Y=y=>(cy+(y-58)*k).toFixed(1),P=(d)=>d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,(m,a,b)=>X(+a)+' '+Y(+b));
 const cap=`<path d="${P('M23 58 Q21 28 50 28 Q79 28 77 58 Q74 44 50 42 Q27 44 23 58Z')}" fill="${c}"/>`;
 let b='',f=cap;
 if(st==='long')b=`<path d="${P('M22 56 Q21 26 50 26 Q79 26 78 56 L81 108 L19 108Z')}" fill="${c}"/>`;
 if(st==='wavy')b=`<path d="${P('M22 56 Q21 26 50 26 Q79 26 78 56 Q87 66 79 76 Q87 86 79 96 Q86 104 81 108 L19 108 Q14 104 21 96 Q13 86 21 76 Q13 66 22 56Z')}" fill="${c}"/>`;
 if(st==='spiky')f=cap+`<path d="${P('M25 46 L27 24 L36 37 L41 17 L49 34 L56 16 L62 34 L70 21 L75 46Z')}" fill="${c}"/>`;
 if(st==='curly'||st==='longcurly'){let cs='';for(let a=-180;a<=0;a+=22){const t=a*Math.PI/180;cs+=`<circle cx="${X(50+28*Math.cos(t))}" cy="${Y(52+26*Math.sin(t))}" r="${(10*k).toFixed(1)}" fill="${c}"/>`;}
  f=cap+cs;
  if(st==='longcurly'){let bs='';for(let y=56;y<=104;y+=9){bs+=`<circle cx="${X(19)}" cy="${Y(y)}" r="${(10*k).toFixed(1)}" fill="${c}"/><circle cx="${X(81)}" cy="${Y(y)}" r="${(10*k).toFixed(1)}" fill="${c}"/>`;}b=bs;}}
 return {b,f};}
function AM_head(p,cx,cy,r){ // a face; p={skin,hair,hc,eyes,glasses,freckles,teeth,bigears}
 const k=r/26,X=x=>(cx+(x-50)*k).toFixed(1),Y=y=>(cy+(y-58)*k).toFixed(1),R=v=>(v*k).toFixed(1);
 const s=p.skin||"#f6cfae",hc=AM_HC[p.hc]||p.hc||AM_HC.brown,ec=AM_EC[p.eyes]||AM_EC.brown,h=AM_hair(p.hair||'short',hc,cx,cy,r);
 const er=p.bigears?9:6;
 let o=h.b+`<circle cx="${X(24)}" cy="${Y(60)}" r="${R(er)}" fill="${s}" stroke="#00000022"/><circle cx="${X(76)}" cy="${Y(60)}" r="${R(er)}" fill="${s}" stroke="#00000022"/>`
  +`<circle cx="${X(50)}" cy="${Y(58)}" r="${R(26)}" fill="${s}"/>`;
 [40,60].forEach(x=>{o+=`<ellipse cx="${X(x)}" cy="${Y(57)}" rx="${R(5.4)}" ry="${R(4.4)}" fill="#fff"/><circle cx="${X(x)}" cy="${Y(57.4)}" r="${R(3.2)}" fill="${ec}"/><circle cx="${X(x)}" cy="${Y(57.4)}" r="${R(1.4)}" fill="#111"/><circle cx="${X(x+1)}" cy="${Y(56.3)}" r="${R(.7)}" fill="#fff"/>`;});
 o+=`<path d="M${X(36)} ${Y(50)} Q${X(40)} ${Y(47.5)} ${X(44)} ${Y(50)} M${X(56)} ${Y(50)} Q${X(60)} ${Y(47.5)} ${X(64)} ${Y(50)}" stroke="${hc==='#f2c94c'?'#b8892a':hc}" stroke-width="${R(1.6)}" fill="none" stroke-linecap="round"/>`;
 o+=`<path d="M${X(50)} ${Y(59)} Q${X(46.5)} ${Y(66)} ${X(51)} ${Y(66.5)}" stroke="#00000055" stroke-width="${R(1.4)}" fill="none" stroke-linecap="round"/>`;
 if(p.freckles)[[35,64],[38,66],[41,64],[59,64],[62,66],[65,64]].forEach(([x,y])=>{o+=`<circle cx="${X(x)}" cy="${Y(y)}" r="${R(.9)}" fill="#b5651d99"/>`;});
 o+=p.teeth?`<path d="M${X(41)} ${Y(71)} Q${X(50)} ${Y(82)} ${X(59)} ${Y(71)}Z" fill="#9b2c2c"/><path d="M${X(42.5)} ${Y(71.4)} L${X(57.5)} ${Y(71.4)} L${X(56.5)} ${Y(74)} L${X(43.5)} ${Y(74)}Z" fill="#fff"/>`
  :`<path d="M${X(42)} ${Y(71)} Q${X(50)} ${Y(78)} ${X(58)} ${Y(71)}" stroke="#b33" stroke-width="${R(1.8)}" fill="none" stroke-linecap="round"/>`;
 o+=`<circle cx="${X(35)}" cy="${Y(67)}" r="${R(3.2)}" fill="#ff8a8a33"/><circle cx="${X(65)}" cy="${Y(67)}" r="${R(3.2)}" fill="#ff8a8a33"/>`;
 o+=h.f;
 if(p.glasses)o+=`<g stroke="#222" stroke-width="${R(1.5)}" fill="#ffffff22"><circle cx="${X(40)}" cy="${Y(57)}" r="${R(7.5)}"/><circle cx="${X(60)}" cy="${Y(57)}" r="${R(7.5)}"/></g><path d="M${X(47.5)} ${Y(56)} Q${X(50)} ${Y(54)} ${X(52.5)} ${Y(56)}" stroke="#222" stroke-width="${R(1.5)}" fill="none"/>`;
 return o;}
function AM_kid(p){ // a head-and-shoulders portrait, viewBox 0 0 100 112
 const s=p.skin||"#f6cfae";
 return `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg"><rect x="44" y="76" width="12" height="14" fill="${s}"/><path d="M14 112 Q16 88 50 86 Q84 88 86 112Z" fill="${p.shirt||'#4b7bec'}"/><path d="M42 87 Q50 95 58 87" stroke="#ffffff88" stroke-width="2" fill="none"/>${AM_head(p,50,56,26)}</svg>`;}

/* the kids in "Guess who?" */
const AM_KIDS=[
 {name:"Mia",skin:"#f6d2b8",hair:"longcurly",hc:"red",eyes:"green",freckles:1,shirt:"#22a35a"},
 {name:"Kai",skin:"#e8b48f",hair:"spiky",hc:"blond",eyes:"blue",shirt:"#f59e0b"},
 {name:"Ana",skin:"#c68a5e",hair:"long",hc:"dark",eyes:"brown",glasses:1,shirt:"#8b5cf6"},
 {name:"Tom",skin:"#8d5a3b",hair:"curly",hc:"dark",eyes:"brown",bigears:1,shirt:"#ef4444"},
 {name:"Zoe",skin:"#f6cfae",hair:"wavy",hc:"blond",eyes:"blue",shirt:"#ec4899"},
 {name:"Olek",skin:"#f3d2b8",hair:"short",hc:"red",eyes:"grey",freckles:1,shirt:"#0ea5e9"},
 {name:"Iga",skin:"#e8b48f",hair:"long",hc:"brown",eyes:"green",shirt:"#14b8a6"},
 {name:"Grandpa Bob",skin:"#f0c8a8",hair:"short",hc:"grey",eyes:"blue",glasses:1,bigears:1,shirt:"#64748b"},
];
/* the face with numbered parts */
const AM_FACE_SVG=`<svg viewBox="0 0 170 120" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="170" height="120" rx="10" fill="#eef4ff"/>
<rect x="79" y="84" width="12" height="14" fill="#f6d2b8"/><path d="M45 122 Q47 98 85 95 Q123 98 125 122Z" fill="#22a35a"/>${AM_head({skin:"#f6d2b8",hair:"wavy",hc:"brown",eyes:"green",freckles:1,teeth:1,glasses:1},85,60,28)}</svg>`;
const AM_FACE_PINS=[
 {w:"hair",p:[85,31],at:[22,18]},{w:"eyes",p:[96,59],at:[150,30]},{w:"ears",p:[58,62],at:[16,64]},
 {w:"nose",p:[86,66],at:[154,62]},{w:"mouth",p:[93,79],at:[150,96]},{w:"teeth",p:[81,76],at:[22,104]},
 {w:"freckles",p:[71,68],at:[20,86]},{w:"glasses",p:[74,59],at:[22,40]},
];
/* the whole body */
const AM_BODY_SVG=`<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="240" height="300" rx="14" fill="#eef4ff"/>
<g stroke-linecap="round"><path d="M98 100 L56 152" stroke="#f0bf98" stroke-width="15"/><path d="M142 100 L172 52" stroke="#f0bf98" stroke-width="15"/>
<path d="M106 190 L100 268" stroke="#f0bf98" stroke-width="16"/><path d="M134 190 L140 268" stroke="#f0bf98" stroke-width="16"/></g>
<circle cx="102" cy="230" r="9" fill="#e7b38d"/><circle cx="138" cy="230" r="9" fill="#e7b38d"/>
<ellipse cx="94" cy="274" rx="17" ry="8" fill="#f0bf98"/><ellipse cx="146" cy="274" rx="17" ry="8" fill="#f0bf98"/>
${[80,86,92,98,104].map(x=>`<circle cx="${x}" cy="270" r="3" fill="#e7a982"/>`).join('')}${[136,142,148,154,160].map(x=>`<circle cx="${x}" cy="270" r="3" fill="#e7a982"/>`).join('')}
<circle cx="52" cy="157" r="10" fill="#f0bf98"/>
<g stroke="#f0bf98" stroke-width="5" stroke-linecap="round"><path d="M172 46 L166 28"/><path d="M176 45 L175 25"/><path d="M180 47 L184 28"/><path d="M183 52 L192 38"/><path d="M167 52 L160 44"/></g><circle cx="175" cy="50" r="10" fill="#f0bf98"/>
<rect x="112" y="76" width="16" height="16" fill="#f0bf98"/>
<path d="M96 96 Q120 86 144 96 L146 178 L94 178Z" fill="#ef4444"/><path d="M94 172 L146 172 L150 200 L124 200 L120 186 L116 200 L90 200Z" fill="#2563eb"/>
${AM_head({skin:"#f0bf98",hair:"spiky",hc:"brown",eyes:"blue"},120,52,26)}</svg>`;
const AM_BODY_PINS=[
 {w:"head",p:[120,40],at:[28,24]},{w:"neck",p:[120,84],at:[28,70]},{w:"shoulder",p:[143,98],at:[214,110]},
 {w:"arm",p:[158,74],at:[214,80]},{w:"hand",p:[175,52],at:[214,52]},{w:"fingers",p:[178,30],at:[214,20]},
 {w:"body",p:[112,130],at:[28,130]},{w:"leg",p:[137,250],at:[214,240]},{w:"knee",p:[102,230],at:[28,214]},
 {w:"foot",p:[150,276],at:[214,280]},{w:"toes",p:[86,270],at:[28,272]},
];
/* two students in British school uniforms */
const AM_UNI_SVG=(()=>{const kid=(cx,girl)=>{const s=girl?"#f3d2b8":"#c68a5e";let o='';
 if(girl)o+=`<rect x="${cx-12}" y="208" width="8" height="62" fill="${s}"/><rect x="${cx+4}" y="208" width="8" height="62" fill="${s}"/><rect x="${cx-13}" y="236" width="10" height="34" fill="#fff" stroke="#cbd5e1"/><rect x="${cx+3}" y="236" width="10" height="34" fill="#fff" stroke="#cbd5e1"/>
 <path d="M${cx-24} 170 L${cx+24} 170 L${cx+32} 214 L${cx-32} 214Z" fill="#6b7280"/><path d="M${cx-20} 172 L${cx-24} 212 M${cx-6} 172 L${cx-8} 214 M${cx+6} 172 L${cx+8} 214 M${cx+20} 172 L${cx+24} 212" stroke="#4b5563" stroke-width="1.5"/>`;
 else o+=`<rect x="${cx-20}" y="172" width="18" height="98" rx="3" fill="#6b7280"/><rect x="${cx+2}" y="172" width="18" height="98" rx="3" fill="#6b7280"/>`;
 o+=`<ellipse cx="${cx-10}" cy="274" rx="12" ry="6" fill="#1f2937"/><ellipse cx="${cx+10}" cy="274" rx="12" ry="6" fill="#1f2937"/>
 <rect x="${cx-41}" y="102" width="15" height="62" rx="7" fill="#1e3a8a"/><rect x="${cx+26}" y="102" width="15" height="62" rx="7" fill="#1e3a8a"/>
 <circle cx="${cx-33}" cy="170" r="7" fill="${s}"/><circle cx="${cx+33}" cy="170" r="7" fill="${s}"/>
 <rect x="${cx-6}" y="84" width="12" height="14" fill="${s}"/>
 <path d="M${cx-28} 100 Q${cx} 92 ${cx+28} 100 L${cx+30} 178 L${cx-30} 178Z" fill="#1e3a8a"/>
 <path d="M${cx-10} 97 L${cx} 128 L${cx+10} 97Z" fill="#fff"/><path d="M${cx-2} 101 L${cx+2} 101 L${cx+4} 126 L${cx} 132 L${cx-4} 126Z" fill="#c0392b"/><path d="M${cx-3} 108 L${cx+3} 106 M${cx-3} 116 L${cx+3} 114" stroke="#f2c94c" stroke-width="1.6"/>
 <path d="M${cx+12} 112 L${cx+22} 112 L${cx+22} 120 Q${cx+17} 126 ${cx+12} 120Z" fill="#ecb83a"/>`;
 o+=AM_head(girl?{skin:s,hair:"long",hc:"dark",eyes:"brown"}:{skin:s,hair:"short",hc:"dark",eyes:"brown"},cx,62,22);
 if(!girl)o+=`<path d="M${cx+20} 100 L${cx+40} 150" stroke="#14532d" stroke-width="4"/><rect x="${cx+28}" y="146" width="30" height="36" rx="6" fill="#16a34a"/><rect x="${cx+34}" y="156" width="18" height="10" rx="3" fill="#14532d"/>`;
 return o;};
 return `<svg viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="260" height="300" rx="14" fill="#eef4ff"/>${kid(80,1)}${kid(170,0)}</svg>`;})();
const AM_UNI_PINS=[
 {w:"shirt",p:[75,102],at:[18,92]},{w:"jacket",p:[60,145],at:[18,140]},{w:"skirt",p:[66,200],at:[18,196]},
 {w:"socks",p:[71,252],at:[18,244]},{w:"shoes",p:[70,276],at:[18,284]},{w:"tie",p:[170,116],at:[242,24]},
 {w:"school logo",p:[187,116],at:[242,72]},{w:"school bag",p:[220,170],at:[242,206]},{w:"trousers",p:[180,240],at:[242,250]},
];

/* ---------- grammar boxes ---------- */
const U4_G_LOOK=`<p><b>Describing hair and eyes</b> 💇👀</p>
${TBL(["Order","Example"],[
 ["length + style + colour + <b>hair</b>","long curly red <b>hair</b> · short spiky blond <b>hair</b>"],
 ["size + colour + <b>eyes</b>","big blue <b>eyes</b> · small brown <b>eyes</b>"]])}
<p style="margin-top:12px;">🔑 <b>hair</b> is ONE thing → <b>is</b>: <i>Mia's hair <b>is</b> red.</i> ✅ — <i>Mia's hair <s>are</s> red.</i> ❌</p>
<p style="margin-top:8px;">👀 <b>eyes, ears, teeth</b> are MANY → <b>are</b>: <i>Kai's eyes <b>are</b> blue.</i> · <i>Tom's ears <b>are</b> big.</i></p>
<p style="margin-top:8px;">🇵🇱 Watch out: <i>hair</i> has no <b>-s</b>! <i>She's got long <b>hair</b>.</i> ✅ — <i>She's got long <s>hairs</s>.</i> ❌</p>
<p style="margin-top:8px;">🎨 <b>blond</b> = jasne, <b>dark</b> = ciemne, <b>red</b> hair = rude włosy (not „czerwone”!), <b>grey</b> hair = siwe włosy.</p>`;

const U4_G_HG=`<p><b>have got</b> = mieć 🎒 — for things we own, our family, and how we look.</p>
${TBL(["➕ Short and long form","➖ Short and long form"],[
 ["I<b>'ve</b> (have) got long legs.","I <b>haven't</b> (have not) got long legs."],
 ["You<b>'ve</b> (have) got long legs.","You <b>haven't</b> (have not) got long legs."],
 ["He / She / It<b>'s</b> (has) got long legs.","He / She / It <b>hasn't</b> (has not) got long legs."],
 ["We<b>'ve</b> (have) got long legs.","We <b>haven't</b> (have not) got long legs."],
 ["They<b>'ve</b> (have) got long legs.","They <b>haven't</b> (have not) got long legs."]])}
<p style="margin-top:12px;">🔑 <b>he / she / it</b> and one person (Lily, my mum, the dog) → <b>has got / 's got</b>. Everybody else → <b>have got / 've got</b>.</p>
<p style="margin-top:8px;">⚠️ <i>Lily<b>'s</b> got a cat.</i> = Lily <b>has</b> got a cat. · <i>Lily<b>'s</b> tall.</i> = Lily <b>is</b> tall. Look at the next word: <b>got</b> → has.</p>
<p style="margin-top:8px;">❌ <i>She <s>have</s> got…</i> · <i>I <s>has</s> got…</i> · <i>He <s>don't</s> got…</i> → ✅ <i>She <b>has</b> got… · I <b>have</b> got… · He <b>hasn't</b> got…</i></p>`;

const U4_G_PL=`<p><b>One → many</b> 🦶🦶 — most body words just add <b>-s</b>, but some are special!</p>
${TBL(["One","Many"],[
 ["finger","finger<b>s</b>"],["toe","toe<b>s</b>"],["hand · arm · leg · ear · eye","hand<b>s</b> · arm<b>s</b> · leg<b>s</b> · ear<b>s</b> · eye<b>s</b>"],
 ["⭐ foot","<b>feet</b>"],["⭐ tooth","<b>teeth</b>"]])}
<p style="margin-top:12px;">🦷 <i>I've got one wobbly <b>tooth</b>.</i> · <i>Brush your <b>teeth</b>!</i> · 🦶 <i>My left <b>foot</b> hurts.</i> · <i>Wipe your <b>feet</b>!</i></p>
<p style="margin-top:8px;">❌ <i><s>foots</s> · <s>tooths</s> · <s>feets</s> · <s>teeths</s></i></p>`;

const U4_G_Q=`<p><b>have got — questions and short answers</b> ❓</p>
${TBL(["Question","Short answers"],[
 ["<b>Have</b> I got a friend?","Yes, I <b>have</b>. / No, I <b>haven't</b>."],
 ["<b>Have</b> you got a friend?","Yes, I <b>have</b>. / No, I <b>haven't</b>."],
 ["<b>Has</b> he / she / it got a friend?","Yes, he / she / it <b>has</b>. / No, he / she / it <b>hasn't</b>."],
 ["<b>Have</b> we got a friend?","Yes, we <b>have</b>. / No, we <b>haven't</b>."],
 ["<b>Have</b> they got a friend?","Yes, they <b>have</b>. / No, they <b>haven't</b>."]])}
<p style="margin-top:12px;">🔄 Swap the places: <i>Comet <b>has</b> got a jet bike.</i> → <i><b>Has</b> Comet got a jet bike?</i></p>
<p style="margin-top:8px;">❓ <i><b>What have</b> you got in your bag? — I<b>'ve got</b> a sandwich and a comic.</i></p>
<p style="margin-top:8px;">⚠️ Short answers have NO <b>got</b>: <i>Yes, I have.</i> ✅ — <i>Yes, I have <s>got</s>.</i> ❌ · <i>Has she got a cat? — Yes, she <b>has</b>.</i> (NOT <s>Yes, she have</s>)</p>`;

const U4_G_POSS=`<p><b>Whose is it?</b> 🔑 — my, your, his, her, <b>its</b>, <b>our</b>, <b>their</b></p>
${TBL(["Person","Possessive","Example"],[
 ["I","<b>my</b>","This is <b>my</b> robot."],["you","<b>your</b>","Is this <b>your</b> cap?"],["he","<b>his</b>","Comet loves <b>his</b> jet bike."],
 ["she","<b>her</b>","Lily is looking for <b>her</b> glasses."],["it","<b>its</b>","The robot hasn't got <b>its</b> battery."],
 ["we","<b>our</b>","Captain Comet is <b>our</b> favourite hero!"],["you (many)","<b>your</b>","Kids, are these <b>your</b> bags?"],["they","<b>their</b>","Bolt and Byte love <b>their</b> owner."]])}
<p style="margin-top:12px;">⚠️ <b>its</b> (bez apostrofu) = jego/jej (rzeczy, zwierzęcia) · <b>it's</b> = it is. <i>The dog wags <b>its</b> tail. <b>It's</b> happy!</i></p>
<p style="margin-top:8px;">⚠️ <b>their</b> = ich · <b>they're</b> = they are · <b>there</b> = tam. They sound the same!</p>`;

const U4_G_SORRY=`<p><b>Saying sorry</b> 🙏 — and answering</p>
${TBL(["A: You say sorry…","B: …and the answer"],[
 ["I'm so sorry.","It's OK."],["Sorry about that!","That's all right."],["Sorry, my mistake.","No problem."],["Are you OK?","I'm fine. / Yes, I'm fine."]])}
<p style="margin-top:12px;">💡 Any answer can go with any sorry — they all mean <i>Nic się nie stało</i>.</p>
<p style="margin-top:8px;">😳 <b>Oops!</b> = Ups! You say it when you drop or break something: <i>Oops! Sorry about that!</i></p>
<p style="margin-top:8px;">❌ Don't answer <i>„Sorry” — <s>Yes.</s></i> or <i><s>Please.</s></i> 🙂 Say <i>It's OK</i> or <i>No problem</i>.</p>`;

const U4_G_PARA=`<p><b>Paragraphs</b> 📄 — akapity. One paragraph = one main idea.</p>
${TBL(["Paragraph","What goes in it?","Useful phrases"],[
 ["1️⃣ Looks","face, hair, eyes, body, clothes","<i>(Name) has got a… face. · He's got big… · Her hair is… · He's tall / small.</i>"],
 ["2️⃣ Personality","what he/she is like + why you like him/her","<i>She's very friendly. · He isn't very clever, but… · I like him because…</i>"]])}
<p style="margin-top:12px;">✍️ Start every paragraph on a new line. Use <b>and</b>, <b>but</b>, <b>too</b>, <b>very</b> and <b>really</b> to make your text more interesting.</p>`;

/* ---------- the lesson ---------- */
const U4_LESSON={id:"aboutme-unit4",title:"About me",emoji:"🙋",num:"4",
 intro:"Faces, hair, bodies — and what we are like inside! Describe people, use have got, say whose things are, say sorry like a British kid, read about friends and cartoon heroes and find out about school uniforms in the UK. There's no time limit — take as long as you like.",
 bonus:U4_ALL,
 zones:[
  /* ===== PART 1 — FACE AND HAIR ===== */
  {type:"cards",label:"My face",title:"My face 🙂",cards:U4_FACE},
  {type:"label",label:"Label the face",title:"Name the parts of the face 🔢",sub:"What is each number? Choose the word. 👀",svg:AM_FACE_SVG,pins:AM_FACE_PINS},
  {type:"find",label:"Find it",cards:U4_FACE,rounds:9,title:"Find the right word 🔎"},
  {type:"cards",label:"Hair",title:"Hair: long, short, curly… 💇",cards:U4_HAIR},
  {type:"cards",label:"Eyes & more",title:"Eyes, ears, nose 👀",cards:U4_EYES},
  {type:"sortbox",label:"Sort the words",title:"Colour, style or size? 🧩",sub:"Tap a word, then tap its box.",bins:[
   {name:"🎨 Colour",hint:"blond, blue…"},{name:"💇 Hair style",hint:"curly, wavy…"},{name:"📏 Size & length",hint:"big, long…"}],
   items:[{w:"blond",bin:0},{w:"blue",bin:0},{w:"brown",bin:0},{w:"dark",bin:0},{w:"green",bin:0},{w:"grey",bin:0},{w:"red",bin:0},{w:"white",bin:0},
    {w:"curly",bin:1},{w:"spiky",bin:1},{w:"straight",bin:1},{w:"wavy",bin:1},
    {w:"big",bin:2},{w:"small",bin:2},{w:"long",bin:2},{w:"short",bin:2}]},
  {type:"grammar",label:"Hair is / eyes are",title:"long curly red hair · big blue eyes",html:U4_G_LOOK},
  {type:"whois",label:"Guess who!",title:"Guess who! 🕵️",sub:"Read the description and tap the right person.",kids:AM_KIDS,items:[
   {text:"She's got long curly red hair and green eyes. She's got freckles too.",ans:0},
   {text:"He's got short spiky blond hair and blue eyes.",ans:1},
   {text:"She's got long straight dark hair and brown eyes. She's got glasses.",ans:2},
   {text:"He's got short curly dark hair and big ears.",ans:3},
   {text:"She's got long wavy blond hair and blue eyes.",ans:4},
   {text:"He's got short red hair, grey eyes and freckles.",ans:5},
   {text:"She's got long straight brown hair and green eyes.",ans:6},
   {text:"He's got short grey hair, blue eyes and glasses.",ans:7},
  ]},
  {type:"whois",label:"Describe them",title:"Describe the kids ✍️",sub:"Look at the person with the gold frame. Which sentence is right?",kids:AM_KIDS,items:[
   {who:0,q:"Mia's hair is…",opts:["long, curly and red.","short, straight and red.","long, wavy and blond."],correct:0},
   {who:1,q:"Kai's eyes are…",opts:["blue.","brown.","green."],correct:0},
   {who:2,q:"Which sentence is true about Ana?",opts:["She's got glasses.","She's got freckles.","She's got short hair."],correct:0},
   {who:3,q:"Tom's hair is…",opts:["short, curly and dark.","long and wavy.","spiky and blond."],correct:0},
   {who:4,q:"Which sentence is correct?",opts:["Zoe's got long wavy blond hair.","Zoe's got blond long wavy hair.","Zoe's got long wavy blond hairs."],correct:0},
   {who:5,q:"Olek has got…",opts:["short red hair and freckles.","long red hair.","glasses and grey hair."],correct:0},
   {who:7,q:"Grandpa Bob's hair is…",opts:["grey.","blond.","red."],correct:0},
   {who:6,q:"Which sentence is correct?",opts:["Iga's eyes are green.","Iga's eyes is green.","Iga's eye are green."],correct:0},
  ]},
  {type:"fill",label:"is or are?",tag:"HAIR IS · EYES ARE",items:[
   {before:"My sister's hair",blank:"is",after:"long and wavy.",bank:["is","are","have"],emoji:"🌊"},
   {before:"Kai's eyes",blank:"are",after:"blue.",bank:["are","is","has"],emoji:"🔵"},
   {before:"My dog's ears",blank:"are",after:"very big.",bank:["are","is","am"],emoji:"🐘"},
   {before:"Grandpa's hair",blank:"is",after:"grey.",bank:["is","are","be"],emoji:"👴"},
   {before:"She's got long curly red",blank:"hair",after:".",bank:["hair","hairs","hair's"],emoji:"👩‍🦰"},
   {before:"He's got big brown",blank:"eyes",after:".",bank:["eyes","eye","eyes's"],emoji:"👀"},
   {before:"I've got short",blank:"spiky",after:"hair. It looks like a hedgehog!",bank:["spiky","curly","wavy"],emoji:"🦔"},
   {before:"My teeth",blank:"are",after:"white because I brush them every day.",bank:["are","is","has"],emoji:"😁"},
   {before:"Olek has got red hair and",blank:"freckles",after:"on his nose.",bank:["freckles","glasses","teeth"],emoji:"🌞"},
   {before:"Mum can't read without her",blank:"glasses",after:".",bank:["glasses","ears","freckles"],emoji:"👓"},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"She's got long curly red hair.",pl:"Ona ma długie kręcone rude włosy."},
   {s:"He's got big blue eyes.",pl:"On ma duże niebieskie oczy."},
   {s:"My hair is short and straight.",pl:"Moje włosy są krótkie i proste."},
   {s:"Tom's got short curly dark hair.",pl:"Tom ma krótkie kręcone ciemne włosy."},
   {s:"Her eyes are green.",pl:"Jej oczy są zielone."},
  ]},
  {type:"spell",label:"Spell it",words:WL([["mouth","👄"],["teeth","🦷"],["curly","👩‍🦱"],["straight","📏"],["glasses","👓"],["freckles","🌞"],["blond","👱"],["wavy","🌊"]])},
  {type:"speak",label:"Say it",items:[
   {en:"I've got short brown hair.",emoji:"💇",pl:"Mam krótkie brązowe włosy."},
   {en:"She's got long curly red hair.",emoji:"👩‍🦰",pl:"Ona ma długie kręcone rude włosy."},
   {en:"My eyes are blue.",emoji:"🔵",pl:"Moje oczy są niebieskie."},
   {en:"He's got big ears and a small nose.",emoji:"👂",pl:"On ma duże uszy i mały nos."},
   {en:"Long straight brown hair, brown eyes. Who is it?",emoji:"🕵️",pl:"Długie proste brązowe włosy, brązowe oczy. Kto to?"},
  ]},

  /* ===== PART 2 — HAVE GOT + PARTS OF THE BODY ===== */
  {type:"dialogue",label:"Story: the museum",title:"The Parkers at the dinosaur museum 🦖",sub:"Lily and Sam are twins. Today they're at the museum with Mum. Tap 🔊 to hear a line or ▶ for all of them. Find every 've got, 's got, haven't got and hasn't got!",
   cast:{"Lily":"👧","Sam":"👦","Mum":"👩"},lines:[
   ["Sam","Ouch! My foot! Lily, be careful!"],
   ["Lily","It isn't my fault! You've got very big feet, Sam."],
   ["Sam","I haven't got big feet! I've got normal feet. And you've got a big mouth!"],
   ["Mum","Stop it, you two! Look, here's the T-rex."],
   ["Lily","Wow! It's got a huge head and lots of big teeth."],
   ["Sam","But it's got very short arms. Look! It can't touch its nose!"],
   ["Lily","Ha ha! Mum, have we got time for the gift shop?"],
   ["Mum","We haven't got a lot of time. Hurry up!"],
   ["Lily","Oh, look! They've got dinosaur cupcakes! But they're too high. Sam, you're tall. Help me, please!"],
   ["Sam","OK… I've got long arms. Here you are!"],
   ["Lily","Thanks! You've got long arms AND a kind heart!"],
  ]},
  {type:"quiz",label:"Story check",tag:"READING",qs:[
   {q:"Why does Sam say 'Ouch!'?",opts:["Lily is on his foot.","He's hungry.","The T-rex is scary."],correct:0},
   {q:"Lily says: 'It isn't my ___!'",opts:["fault","foot","time"],correct:0},
   {q:"What has the T-rex got?",opts:["a huge head and big teeth","long arms","small teeth"],correct:0},
   {q:"The T-rex's arms are…",opts:["very short.","very long.","blue."],correct:0},
   {q:"Have they got a lot of time?",opts:["No, they haven't.","Yes, they have.","Yes, they are."],correct:0},
   {q:"Why does Lily need help?",opts:["The cupcakes are too high.","She's hungry.","She hasn't got money."],correct:0},
   {q:"Why can Sam help?",opts:["He's tall and he's got long arms.","He's got big feet.","He's got a big mouth."],correct:0},
   {q:"Mum says 'Stop it, you two!' because…",opts:["Lily and Sam aren't nice to each other.","they're running.","they're eating cupcakes."],correct:0},
  ]},
  {type:"cards",label:"Out of class",title:"Out of class: useful phrases 💬",cards:U4_CLASS},
  {type:"grammar",label:"have got ➕ ➖",title:"have got: ➕ and ➖",html:U4_G_HG},
  {type:"fill",label:"'ve got / 's got",tag:"HAVE GOT ➕ ➖",items:[
   {before:"Sam: Lily, you",blank:"'ve got",after:"a big mouth!",bank:["'ve got","'s got","has got"],emoji:"👄"},
   {before:"Sam",blank:"'s got",after:"long arms.",bank:["'s got","'ve got","have got"],emoji:"💪"},
   {before:"The T-rex",blank:"has got",after:"lots of big teeth.",bank:["has got","have got","got"],emoji:"🦖"},
   {before:"We",blank:"haven't got",after:"a lot of time. Hurry up!",bank:["haven't got","hasn't got","don't got"],emoji:"⏰"},
   {before:"They",blank:"'ve got",after:"dinosaur cupcakes in the shop.",bank:["'ve got","'s got","has got"],emoji:"🧁"},
   {before:"I",blank:"haven't got",after:"big feet!",bank:["haven't got","hasn't got","not got"],emoji:"🦶"},
   {before:"My cat",blank:"hasn't got",after:"a long tail. It's very short!",bank:["hasn't got","haven't got","isn't got"],emoji:"🐈"},
   {before:"Mum and Dad",blank:"have got",after:"blue eyes.",bank:["have got","has got","is got"],emoji:"🔵"},
   {before:"Lily",blank:"has got",after:"brown hair, but Sam has got blond hair.",bank:["has got","have got","is got"],emoji:"💇"},
   {before:"You",blank:"haven't got",after:"your school bag! Where is it?",bank:["haven't got","hasn't got","aren't got"],emoji:"🎒"},
   {before:"It",blank:"'s got",after:"four legs and a long neck. It's a giraffe!",bank:["'s got","'ve got","are got"],emoji:"🦒"},
   {before:"Our teacher",blank:"hasn't got",after:"glasses.",bank:["hasn't got","haven't got","don't got"],emoji:"👓"},
  ]},
  {type:"cards",label:"My body",title:"Parts of the body 🧍",cards:U4_BODY},
  {type:"label",label:"Label the body",title:"Name the parts of the body 🔢",sub:"What is each number? Choose the word. 🧍",svg:AM_BODY_SVG,pins:AM_BODY_PINS},
  {type:"balloon",label:"Balloon Pop",cards:U4_BODY,rounds:10},
  {type:"grammar",label:"foot → feet",title:"One foot, two feet 🦶🦶",html:U4_G_PL},
  {type:"typed",label:"One → many",blocks:[{id:"u4-pl",label:"✍️ Write the word for MANY",items:[
   {prompt:"one foot → two …",answers:["feet"]},{prompt:"one tooth → lots of …",answers:["teeth"]},
   {prompt:"one finger → ten …",answers:["fingers"]},{prompt:"one toe → ten …",answers:["toes"]},
   {prompt:"one hand → two …",answers:["hands"]},{prompt:"one ear → two …",answers:["ears"]},
   {prompt:"one leg → a spider has got eight …",answers:["legs"]},{prompt:"one eye → two …",answers:["eyes"]},
  ]}]},
  {type:"reading",label:"Read: Zib & Zab",title:"Meet Zib and Zab, the space twins 👽👽",paras:[
   "Zib and Zab are twins from the planet Bloop. They <b>have got</b> round green bodies and long purple <b>necks</b>. They <b>haven't got</b> noses, but they've <b>got</b> big ears — four ears each!",
   "<b>Zib</b> is tall. He<b>'s got</b> three <b>eyes</b> and very long <b>arms</b>. He's <b>got</b> six <b>fingers</b> on every <b>hand</b>, so he's great at playing the piano. 🎹",
   "<b>Zab</b> isn't tall. She<b>'s got</b> one big blue eye and short spiky orange hair. She <b>hasn't got</b> arms, but she's <b>got</b> eight <b>legs</b> and very small <b>feet</b>. She can run very fast! 🏃",
   "Zib and Zab <b>haven't got</b> teeth. They only drink milkshakes — banana milkshakes!",
  ]},
  {type:"tf",label:"True or false?",title:"True or false?",sub:"Read about Zib and Zab again.",tag:"READING CHECK",items:[
   {text:"Zib and Zab have got green bodies.",answer:0},{text:"They've got big noses.",answer:1},
   {text:"Zib has got six fingers on every hand.",answer:0},{text:"Zab is tall.",answer:1},
   {text:"Zab has got short spiky orange hair.",answer:0},{text:"Zab has got long arms.",answer:1},
   {text:"Zab has got eight legs.",answer:0},{text:"They've got lots of teeth.",answer:1},
  ]},
  {type:"typed",label:"Correct it",blocks:[{id:"u4-neg",label:"✍️ Make it true: write the ➖ sentence. Example: Lily's got blond hair. (brown) → Lily hasn't got blond hair.",items:[
   {prompt:"Sam's got small feet. (big)",answers:["Sam hasn't got small feet","Sam has not got small feet"]},
   {prompt:"Zib and Zab have got noses. (no noses!)",answers:["Zib and Zab haven't got noses","Zib and Zab have not got noses","They haven't got noses","They have not got noses"]},
   {prompt:"I've got a dragon. (a cat 🐈)",answers:["I haven't got a dragon","I have not got a dragon"]},
   {prompt:"The T-rex has got long arms. (short)",answers:["The T-rex hasn't got long arms","The T-rex has not got long arms","It hasn't got long arms"]},
   {prompt:"We've got a lot of time. (Hurry up!)",answers:["We haven't got a lot of time","We have not got a lot of time"]},
   {prompt:"Zab has got arms. (legs!)",answers:["Zab hasn't got arms","Zab has not got arms","She hasn't got arms","She has not got arms"]},
  ]}]},
  {type:"errors",label:"Find the error",items:[
   {s:"She have got long hair.",wrong:1,ok:"She has got long hair."},
   {s:"I has got two brothers.",wrong:1,ok:"I have got two brothers."},
   {s:"My dog hasn't got a long tails.",wrong:6,ok:"My dog hasn't got a long tail."},
   {s:"He's got big foots.",wrong:3,ok:"He's got big feet."},
   {s:"They hasn't got a car.",wrong:1,ok:"They haven't got a car."},
   {s:"Brush your tooths every day!",wrong:2,ok:"Brush your teeth every day!"},
  ]},
  {type:"move",label:"Leo says",items:[
   {emoji:"✋",text:"Leo says: Touch your nose! Now touch your ears… and your knees! 👃👂"},
   {emoji:"🦶",text:"Leo says: Stand on one foot! Count to five. Now the other foot!"},
   {emoji:"🖐️",text:"Leo says: Show me ten fingers! Now wiggle your toes in your shoes!"},
   {emoji:"🤷",text:"Leo says: Head, shoulders, knees and toes — touch them fast, then faster!"},
   {emoji:"👽",text:"Draw a funny monster. Describe it to a friend: It's got three heads, six arms… The friend draws it too. Compare!"},
  ]},
  {type:"whack",label:"Whack: have or has?",qs:[
   {q:"She ___ got green eyes.",opts:["has","have","is"],correct:0},{q:"I ___ got a sister.",opts:["have","has","am"],correct:0},
   {q:"They ___ got a big dog.",opts:["have","has","are"],correct:0},{q:"My mum ___ got glasses.",opts:["has","have","is"],correct:0},
   {q:"We ___ got time.",opts:["haven't","hasn't","aren't"],correct:0},{q:"Tom ___ got a bike.",opts:["hasn't","haven't","isn't"],correct:0},
   {q:"It ___ got four legs.",opts:["has","have","are"],correct:0},{q:"You ___ got long arms!",opts:["have","has","is"],correct:0},
   {q:"one foot, two ___",opts:["feet","foots","feets"],correct:0},{q:"one tooth, lots of ___",opts:["teeth","tooths","teeths"],correct:0},
  ]},

  /* ===== PART 3 — QUESTIONS + its / our / your / their ===== */
  {type:"dialogue",label:"Comic: Hero Club",title:"Hero Club: Captain Comet ⚡🦸",sub:"Ola and Kuba are at the comic fair. Ola's favourite hero is Captain Comet. Tap ▶ to hear the comic.",
   cast:{"Ola":"👧","Kuba":"🧒"},lines:[
   ["Ola","Look! It's Captain Comet! He's my favourite hero. He's got a jet bike!"],
   ["Kuba","Cool! Has he got a super car too?"],
   ["Ola","No, he hasn't. But he's got two robot dogs. Their names are Bolt and Byte."],
   ["Kuba","Robot dogs? Have they got super powers?"],
   ["Ola","Yes, they have! They've got super ears. They can hear a mouse in the next town!"],
   ["Kuba","Has Bolt got super eyes too?"],
   ["Ola","No, he hasn't. But Byte has! She can see in the dark."],
   ["Kuba","Have you got a Captain Comet costume, Ola?"],
   ["Ola","Yes, I have! And I've got a Bolt toy. What have you got?"],
   ["Kuba","I haven't got a costume. But I've got a Captain Comet comic. It's got his autograph in it!"],
   ["Ola","Wow! Have Bolt and Byte got batteries?"],
   ["Kuba","Yes, they have. Their batteries are in their tails. Look — Byte's battery is low. It's flashing red!"],
  ]},
  {type:"tf",label:"True or false?",title:"True or false?",sub:"Read the Hero Club comic again.",tag:"READING CHECK",labels:TF3,items:[
   {text:"Captain Comet has got a jet bike.",answer:0},{text:"Captain Comet has got a super car.",answer:1},
   {text:"Bolt and Byte have got super ears.",answer:0},{text:"Bolt has got super eyes.",answer:1},
   {text:"Ola has got a Captain Comet costume.",answer:0},{text:"Kuba has got a costume.",answer:1},
   {text:"Kuba's comic has got an autograph in it.",answer:0},{text:"Captain Comet is from Poland.",answer:2},
   {text:"The robot dogs' batteries are in their heads.",answer:1},
  ]},
  {type:"grammar",label:"Questions",title:"Have you got…? Has he got…?",html:U4_G_Q},
  {type:"scene",label:"Super powers",title:"Who's got which super power? 🦸",sub:"Look at the table. ✔ = yes, ✘ = no. Answer the questions.",
   chart:{cols:["super eyes 👀","super ears 👂","super arms 💪"],rows:[
    {name:"Captain Comet",emoji:"🦸",v:[1,0,1]},{name:"Bolt",emoji:"🐕",v:[0,1,0]},{name:"Byte",emoji:"🐶",v:[1,1,0]},{name:"Wonder Wren",emoji:"🐦",v:[1,0,0]},{name:"the Rock Twins",emoji:"🪨",v:[0,0,1]}]},
   qs:[
   {q:"Has Captain Comet got super eyes?",opts:["Yes, he has.","No, he hasn't.","Yes, he is."],correct:0},
   {q:"Has Bolt got super eyes?",opts:["No, he hasn't.","Yes, he has.","No, he isn't."],correct:0},
   {q:"Has Byte got super ears?",opts:["Yes, she has.","No, she hasn't.","Yes, she have."],correct:0},
   {q:"Have the Rock Twins got super arms?",opts:["Yes, they have.","Yes, they has.","No, they haven't."],correct:0},
   {q:"Have the Rock Twins got super ears?",opts:["No, they haven't.","No, they hasn't.","Yes, they have."],correct:0},
   {q:"Has Wonder Wren got super arms?",opts:["No, she hasn't.","Yes, she has.","No, she haven't."],correct:0},
   {q:"Who has got super eyes AND super ears?",opts:["Byte","Bolt","Captain Comet"],correct:0},
   {q:"Which question is correct?",opts:["Has Bolt got super arms?","Have Bolt got super arms?","Has got Bolt super arms?"],correct:0},
   {q:"Have you got super powers? (Me? I'm a normal kid!)",opts:["No, I haven't.","No, I hasn't.","No, I haven't got."],correct:0},
  ]},
  {type:"fill",label:"Have or Has?",tag:"QUESTIONS",items:[
   {before:"",blank:"Has",after:"Captain Comet got a red cape? — Yes, he has.",bank:["Has","Have","Is"],emoji:"🦸"},
   {before:"",blank:"Have",after:"you got a pet? — No, I haven't.",bank:["Have","Has","Do"],emoji:"🐹"},
   {before:"",blank:"Have",after:"Bolt and Byte got super ears? — Yes, they have.",bank:["Have","Has","Are"],emoji:"👂"},
   {before:"Has your mum got glasses? — No, she",blank:"hasn't",after:".",bank:["hasn't","haven't","isn't"],emoji:"👓"},
   {before:"Have you got a brother? — Yes, I",blank:"have",after:".",bank:["have","has","have got"],emoji:"👦"},
   {before:"Has Byte got super eyes? — Yes, she",blank:"has",after:".",bank:["has","have","is"],emoji:"🐶"},
   {before:"Have they got a car? — No, they",blank:"haven't",after:".",bank:["haven't","hasn't","don't"],emoji:"🚗"},
   {before:"What",blank:"have",after:"you got in your bag? — A sandwich!",bank:["have","has","are"],emoji:"🎒"},
   {before:"Have we",blank:"got",after:"time for an ice cream?",bank:["got","get","has"],emoji:"🍦"},
   {before:"Has the robot got",blank:"its",after:"battery? — No, it hasn't!",bank:["its","it's","their"],emoji:"🔋"},
  ]},
  {type:"build",label:"Make questions",items:[
   {s:"Have you got brown eyes?",pl:"Masz brązowe oczy?"},
   {s:"Has your dad got curly hair?",pl:"Czy twój tata ma kręcone włosy?"},
   {s:"Have you and your friends got dark hair?",pl:"Czy ty i twoi przyjaciele macie ciemne włosy?"},
   {s:"Has your mum got blue eyes?",pl:"Czy twoja mama ma niebieskie oczy?"},
   {s:"Have your grandparents got a pet?",pl:"Czy twoi dziadkowie mają zwierzątko?"},
  ]},
  {type:"call",label:"Video call: Finn",title:"Video call with Finn from Scotland 📹",sub:"You've got a new e-pal, Finn. He lives in Edinburgh. Choose what to say — then listen to the answer.",
   who:"Finn · Edinburgh",icon:"🏴",me:"🙋",turns:[
   ["them","Hi! I'm Finn. Nice to meet you!","👦 Finn"],
   ["me",["Hi Finn! Nice to meet you too. Have you got any brothers or sisters?","Hi Finn! You have got brothers or sisters?","Hi Finn! Has you got any brothers or sisters?"]],
   ["them","Yes, I have. I've got a little sister, Isla. She's five. Have you got a pet?","👦 Finn"],
   ["me",["Yes, I have. I've got a cat. Its name is Mruczek.","Yes, I have got. I've got a cat. It's name is Mruczek.","Yes, I has. I've got a cat."]],
   ["them","Cool! I haven't got a pet. My mum is scared of dogs and cats! What does your cat look like?","👦 Finn"],
   ["me",["It's got grey fur and big green eyes.","It have got grey fur and big green eyes.","Its got grey furs and green big eyes."]],
   ["them","Nice! Have you got a school uniform in Poland?","👦 Finn"],
   ["me",["No, we haven't. We can wear our own clothes.","No, we hasn't. We wear us clothes.","No, we haven't got. We wear their clothes."]],
   ["them","Lucky you! I've got a blazer and a tie. Our school colours are green and gold.","👦 Finn"],
   ["me",["That sounds smart! Talk to you next week, Finn. Bye!","That sounds smart! Sorry about that. Bye!","That sounds smart! It isn't my fault. Bye!"]],
   ["them","Bye! Say hello to your cat!","👦 Finn"],
  ]},
  {type:"grammar",label:"its / our / your / their",title:"my, your, his, her, its, our, their",html:U4_G_POSS},
  {type:"fill",label:"Whose is it?",tag:"ITS · OUR · YOUR · THEIR",items:[
   {before:"Bolt and Byte have got super ears. These are",blank:"their",after:"batteries.",bank:["their","there","our"],emoji:"🔋"},
   {before:"We've got a new car. This is",blank:"our",after:"car!",bank:["our","their","your"],emoji:"🚗"},
   {before:"You've got a new robot! Is this",blank:"your",after:"robot?",bank:["your","our","its"],emoji:"🤖"},
   {before:"The dog is wagging",blank:"its",after:"tail.",bank:["its","it's","his"],emoji:"🐕"},
   {before:"Captain Comet is",blank:"our",after:"favourite hero. We love him!",bank:["our","we","us"],emoji:"⚡"},
   {before:"Lily and Sam are at the museum with",blank:"their",after:"mum.",bank:["their","they're","his"],emoji:"🦖"},
   {before:"The robot hasn't got",blank:"its",after:"battery. It can't move!",bank:["its","it's","their"],emoji:"🪫"},
   {before:"Kids, put",blank:"your",after:"books on the desk, please.",bank:["your","you","our"],emoji:"📚"},
   {before:"We love",blank:"our",after:"school. It's very friendly.",bank:["our","their","its"],emoji:"🏫"},
   {before:"My cat is funny.",blank:"Its",after:"name is Puszek.",bank:["Its","It's","His"],emoji:"🐈"},
  ]},
  {type:"quiz",label:"its or it's?",tag:"ITS · IT'S · THEIR · THEY'RE",qs:[
   {q:"The bird has got ___ own nest.",opts:["its","it's"],correct:0},
   {q:"Look at the robot! ___ dancing!",opts:["It's","Its"],correct:0},
   {q:"The twins have got a dog. ___ dog is called Rex.",opts:["Their","They're","There"],correct:0},
   {q:"Where are Lily and Sam? — ___ at the museum.",opts:["They're","Their","There"],correct:0},
   {q:"Is the giraffe OK? ___ neck is very long!",opts:["Its","It's"],correct:0},
   {q:"(we) ___ names are Jo and Alex.",opts:["Our","We","Their"],correct:0},
   {q:"(you) Where is ___ homework?",opts:["your","you","you're"],correct:0},
   {q:"(they) This is ___ new house.",opts:["their","they","them"],correct:0},
  ]},
  {type:"errors",label:"Find the error 2",items:[
   {s:"The dog has got it's ball.",wrong:4,ok:"The dog has got its ball."},
   {s:"They love they're teacher.",wrong:2,ok:"They love their teacher."},
   {s:"We have got we books.",wrong:3,ok:"We have got our books."},
   {s:"Has you got a pen?",wrong:0,ok:"Have you got a pen?"},
   {s:"Yes, I have got.",wrong:3,ok:"Yes, I have."},
   {s:"Have she got a sister?",wrong:0,ok:"Has she got a sister?"},
  ]},

  /* ===== PART 4 — SORRY ABOUT THAT! ===== */
  {type:"cards",label:"Saying sorry",title:"Sorry! — It's OK! 🙏",cards:U4_SORRY},
  {type:"dialogue",label:"Story: Oops!",title:"The Parkers: a crazy morning 😳",sub:"It's Monday morning and everybody is in a hurry. Tap ▶ to hear the story. Who says sorry?",
   cast:{"Dad":"👨","Lily":"👧","Sam":"👦"},lines:[
   ["Dad","Where are my glasses? I can't find them!"],
   ["Lily","Oh! I'm so sorry, Dad. I've got them. I'm wearing them — they're cool!"],
   ["Dad","It's OK, sweetie. Now, where's my school bag… I mean, my work bag?"],
   ["Sam","Oops! Sorry about that, Dad. I've got it. My bag is the same colour!"],
   ["Dad","No problem. Here's your bag, Sam. Ouch! My head!"],
   ["Lily","Dad! Are you OK?"],
   ["Dad","Yes, I'm fine. That cupboard is too low!"],
   ["Sam","Lily, that's my sandwich! You've got my lunch box!"],
   ["Lily","Sorry, my mistake. Here you are."],
   ["Sam","That's all right. Come on — hurry up, we're late!"],
  ]},
  {type:"quiz",label:"Story check",tag:"READING",qs:[
   {q:"Who has got Dad's glasses?",opts:["Lily","Sam","Mum"],correct:0},
   {q:"What does Dad say to Lily?",opts:["It's OK, sweetie.","Stop it!","I'm so sorry."],correct:0},
   {q:"Why has Sam got Dad's bag?",opts:["It's the same colour as his bag.","He likes it.","Dad gives it to him."],correct:0},
   {q:"What happens to Dad's head?",opts:["He hits it on the cupboard.","Lily hits it.","Nothing."],correct:0},
   {q:"Lily asks: 'Are you OK?' Dad answers:",opts:["Yes, I'm fine.","No problem.","Sorry, my mistake."],correct:0},
   {q:"Whose lunch box has Lily got?",opts:["Sam's","Dad's","her own"],correct:0},
  ]},
  {type:"grammar",label:"Sorry!",title:"Saying sorry and answering",html:U4_G_SORRY},
  {type:"quiz",label:"What do you say?",tag:"WHAT DO YOU SAY?",qs:[
   {q:"🦶 You step on your friend's foot. You say:",opts:["Oh, sorry about that!","Help me, please!","Hurry up!"],correct:0},
   {q:"🎒 You take Ola's bag. It isn't your bag! You say:",opts:["Sorry, my mistake.","No problem.","I'm fine."],correct:0},
   {q:"🙏 Your friend says: 'I'm so sorry!' You answer:",opts:["It's OK.","Sorry about that!","Are you OK?"],correct:0},
   {q:"🤕 Your friend falls off a bike. You ask:",opts:["Are you OK?","It's OK.","Stop it!"],correct:0},
   {q:"🤕 'Are you OK?' — You aren't hurt. You say:",opts:["Yes, I'm fine.","No problem.","Sorry, my mistake."],correct:0},
   {q:"🥛 You drop your milk on the floor. You say:",opts:["Oops! Sorry about that!","That's all right.","It isn't my fault!"],correct:0},
   {q:"😬 Your brother says: 'Sorry, my mistake!' You answer:",opts:["That's all right.","Yes, I'm fine.","Are you OK?"],correct:0},
   {q:"📱 A: 'Where's my phone?' B: 'Sorry, ___, I've got it!'",opts:["Mum","OK","fine"],correct:0},
  ]},
  {type:"fill",label:"Complete the dialogues",tag:"APOLOGISING",items:[
   {before:"A: Oops! Sorry about that, Pete! B: No",blank:"problem",after:".",bank:["problem","mistake","fine"],emoji:"👍"},
   {before:"A: Are you sure? B: Yes, I'm",blank:"fine",after:".",bank:["fine","sorry","OK sorry"],emoji:"💚"},
   {before:"A: This isn't my jacket. B: Sorry, my",blank:"mistake",after:". Here you are.",bank:["mistake","fault","problem"],emoji:"🧥"},
   {before:"A: Where's my phone? B: I've got it. I'm",blank:"so",after:"sorry!",bank:["so","very much","too"],emoji:"📱"},
   {before:"A: I'm so sorry. B:",blank:"That's",after:"all right.",bank:["That's","It","Is"],emoji:"🙂"},
   {before:"B: Ooops! I've got your cap.",blank:"Sorry",after:"about that.",bank:["Sorry","OK","Fine"],emoji:"🧢"},
   {before:"A: I haven't got your book today. I'm so sorry. B:",blank:"It's OK",after:".",bank:["It's OK","Are you OK","Stop it"],emoji:"📕"},
   {before:"A: Ouch! My knee! B: Are you",blank:"OK",after:"?",bank:["OK","fine OK","sorry"],emoji:"🧎"},
  ]},
  {type:"call",label:"Oops! Say sorry",title:"Oops! The football boots ⚽",sub:"You are at Maks's house. By mistake you've got his football boots in your bag! Maks calls you. Choose what to say.",
   who:"Maks",icon:"⚽",me:"🙋",turns:[
   ["them","Hi! Have you got my football boots? I can't find them!","🧒 Maks"],
   ["me",["Oh no! Yes, I have. I'm so sorry!","Yes, I am. Stop it!","No problem!"]],
   ["them","It's OK. But I've got football practice at five!","🧒 Maks"],
   ["me",["Sorry, my mistake. I can bring them to your house now.","It isn't my fault! Your feet are big.","I'm fine, thanks."]],
   ["them","Great, thanks! Are you sure? It's raining.","🧒 Maks"],
   ["me",["Yes, I'm sure. No problem! I've got an umbrella.","No, I haven't got. Bye!","Yes, I have. Sorry about that!"]],
   ["them","Thank you! You're a really good friend.","🧒 Maks"],
   ["me",["That's all right. See you in ten minutes!","Are you OK? Bye!","Help me, please!"]],
  ]},
  {type:"match",label:"Match",pairs:U4_SORRY.slice(0,8)},
  {type:"speak",label:"Say it 2",items:[
   {en:"I'm so sorry.",emoji:"🙏",pl:"Bardzo przepraszam."},
   {en:"Oops! Sorry about that!",emoji:"😬",pl:"Ups! Przepraszam za to!"},
   {en:"Sorry, my mistake.",emoji:"🤦",pl:"Przepraszam, mój błąd."},
   {en:"That's all right. No problem.",emoji:"👍",pl:"Nie ma sprawy. Nie ma problemu."},
   {en:"Are you OK? — Yes, I'm fine.",emoji:"🤕",pl:"Wszystko w porządku? — Tak, nic mi nie jest."},
  ]},

  /* ===== PART 5 — WHAT ARE YOUR FRIENDS LIKE? ===== */
  {type:"cards",label:"Personality",title:"What are you like? 🤗🧠😂",cards:U4_PERS},
  {type:"quiz",label:"Which word?",tag:"PERSONALITY",qs:[
   {q:"🗣️ I talk to everybody at school. I'm…",opts:["friendly","quiet","clever"],correct:0},
   {q:"🧹 My brother helps Mum with the shopping and the cooking. He's very…",opts:["helpful","funny","quiet"],correct:0},
   {q:"🧮 Ania learns new things very fast. Maths is easy for her. She's…",opts:["clever","sporty","quiet"],correct:0},
   {q:"🤐 Kacper never talks in class. He's…",opts:["quiet","funny","friendly"],correct:0},
   {q:"🤣 My aunt's jokes are great! Everybody laughs. She's…",opts:["funny","quiet","helpful"],correct:0},
   {q:"💐 You've got flowers for your grandma. You're very…",opts:["nice","clever","sporty"],correct:0},
   {q:"🏊 Ola swims, runs and plays basketball every day. She's…",opts:["sporty","quiet","clever"],correct:0},
   {q:"😎 Hugo has got a skateboard and he knows all the new songs. He's really…",opts:["cool","quiet","helpful"],correct:0},
   {q:"🎯 I've got good marks at school. I'm a good…",opts:["student","teacher","joke"],correct:0},
  ]},
  {type:"reading",label:"Read: My gang",title:"My gang — by Hugo, 10 🧑‍🤝‍🧑",paras:[
   "How many good friends have you got? I'm Hugo and I've got four best friends. We're all in class 4B and we meet in the park after school. We love football, but we are all very <b>different</b>!",
   "I'm <b>friendly</b> and I talk to everybody — sometimes too much! My teacher isn't happy when I talk in Maths lessons. Oops! 😬",
   "<b>Wiktor</b> is <b>quiet</b>. He doesn't talk a lot, but he always listens to other people. His favourite hobby is drawing comics. His comics are brilliant!",
   "<b>Julka</b> is very <b>clever</b>. She can learn new things very fast, and she's top of the class in Science. She's got short curly hair and big glasses.",
   "<b>Maja</b> is Julka's cousin. She's <b>funny</b> — she knows a hundred jokes! She isn't a very good student, but everybody loves her.",
   "<b>Szymon</b> is <b>helpful</b>. When I've got a problem with my homework, he always helps me. He's also very <b>sporty</b> — he's the best goalkeeper in our school. ⚽",
   "We're a cool gang. I'm happy we're friends!",
  ]},
  {type:"tf",label:"True, false…?",title:"True, False or Not given?",sub:"Read about Hugo's gang again. Not given = the text doesn't say.",tag:"READING CHECK",labels:TF3,items:[
   {text:"Hugo has got four best friends.",answer:0},{text:"The friends meet at Hugo's house after school.",answer:1},
   {text:"Hugo sometimes talks too much.",answer:0},{text:"Wiktor talks a lot.",answer:1},
   {text:"Julka has got short curly hair.",answer:0},{text:"Maja is a very good student.",answer:1},
   {text:"Maja and Julka are cousins.",answer:0},{text:"Szymon has got a dog.",answer:2},
   {text:"Szymon is good at football.",answer:0},
  ]},
  {type:"quiz",label:"Who said it?",tag:"WHO SAID IT?",qs:[
   {q:"'Science is easy. I like it very much!'",opts:["Julka","Maja","Wiktor"],correct:0},
   {q:"'Knock, knock! Who's there? Ha ha ha!'",opts:["Maja","Wiktor","Szymon"],correct:0},
   {q:"'Don't worry about your homework. I can help.'",opts:["Szymon","Maja","Hugo"],correct:0},
   {q:"'Hello! Nice to meet you! What's your name? Where are you from? Do you like football?'",opts:["Hugo","Wiktor","Julka"],correct:0},
   {q:"'…' (He listens and draws a comic.)",opts:["Wiktor","Hugo","Maja"],correct:0},
   {q:"Hugo is friendly. Julka is clever. Szymon is…",opts:["helpful and sporty","quiet","funny"],correct:0},
  ]},
  {type:"memory",label:"Memory",pairs:memOf(U4_PERS.slice(0,8))},
  {type:"whack",label:"Build the word",qs:[
   {q:"fun + ___",opts:["ny","ful","ly"],correct:0},{q:"help + ___",opts:["ful","ny","er"],correct:0},
   {q:"friend + ___",opts:["ly","ful","ny"],correct:0},{q:"clev + ___",opts:["er","ly","ty"],correct:0},
   {q:"spor + ___",opts:["ty","ny","ful"],correct:0},{q:"qui + ___",opts:["et","ce","ly"],correct:0},
   {q:"ni + ___",opts:["ce","ny","er"],correct:0},{q:"differ + ___",opts:["ent","ful","ly"],correct:0},
  ]},
  {type:"fill",label:"Opposites & more",tag:"WHAT ARE THEY LIKE?",items:[
   {before:"My sister's jokes are bad! She",blank:"isn't",after:"funny.",bank:["isn't","is","hasn't"],emoji:"🙄"},
   {before:"My brother never helps me. He isn't",blank:"helpful",after:".",bank:["helpful","quiet","sporty"],emoji:"🤝"},
   {before:"I like our new neighbours. They're",blank:"nice",after:".",bank:["nice","quiet","clever"],emoji:"😊"},
   {before:"Julka is top of the class. She's very",blank:"clever",after:".",bank:["clever","funny","quiet"],emoji:"🧠"},
   {before:"I like to hang out with my cousins. They're really",blank:"friendly",after:".",bank:["friendly","quiet","different"],emoji:"🤗"},
   {before:"Our dog is",blank:"quiet",after:". It never barks!",bank:["quiet","funny","helpful"],emoji:"🤫"},
   {before:"Twins look the same, but they're often very",blank:"different",after:"inside.",bank:["different","same","happy"],emoji:"🎨"},
   {before:"I'm",blank:"happy",after:"we're friends!",bank:["happy","quiet","clever"],emoji:"🥳"},
  ]},

  /* ===== PART 6 — CARTOON CHARACTERS ===== */
  {type:"dialogue",label:"Listening: cartoons",title:"Our favourite cartoon characters 📺🎧",sub:"Nadia and Igor talk about their favourite cartoon: 'Professor Pickle and Friends'. Listen first — the text is hidden. Then fill in the table on the next step.",hide:true,
   cast:{"Nadia":"👧","Igor":"👦"},lines:[
   ["Nadia","Do you watch 'Professor Pickle and Friends', Igor?"],
   ["Igor","Yes! It's my favourite cartoon. Professor Pickle is so funny! He's a cucumber with big glasses."],
   ["Nadia","He's clever too. He's got lots of crazy ideas for inventions."],
   ["Igor","Yes, but his inventions never work! Ha ha! Who's your favourite character?"],
   ["Nadia","Pip the penguin. She's very friendly and she's helpful. She always helps her friends."],
   ["Igor","But she isn't very clever. She can't count to ten!"],
   ["Nadia","That's true. What about Rocco the rhino?"],
   ["Igor","Rocco isn't very nice or friendly. He's always angry. But he's clever — he's got a big library in his house."],
   ["Nadia","And he's helpful sometimes. Remember when he helps Pip with her homework?"],
   ["Igor","Oh yes! But he isn't funny. He never laughs!"],
  ]},
  {type:"scene",label:"Fill the table",title:"Professor Pickle and Friends 📺",sub:"What are the characters like? Answer the questions — the table fills in at the end. Listen again if you need to!",
   chart:{hide:true,cols:["funny 😂","helpful 🤝","friendly 🤗","clever 🧠"],rows:[
    {name:"Professor Pickle",emoji:"🥒",v:[1,0,0,1]},{name:"Pip the penguin",emoji:"🐧",v:[0,1,1,0]},{name:"Rocco the rhino",emoji:"🦏",v:[0,1,0,1]}]},
   qs:[
   {q:"Is Professor Pickle funny?",opts:["Yes, he is.","No, he isn't."],correct:0},
   {q:"Is Professor Pickle clever?",opts:["Yes, he is. He's got lots of ideas.","No, he isn't."],correct:0},
   {q:"What is Professor Pickle?",opts:["a cucumber with big glasses","a penguin","a rhino"],correct:0},
   {q:"Pip the penguin is…",opts:["friendly and helpful.","funny and clever.","angry."],correct:0},
   {q:"Is Pip clever?",opts:["No, she isn't. She can't count to ten.","Yes, she is.","Yes, she has."],correct:0},
   {q:"Is Rocco friendly?",opts:["No, he isn't. He's always angry.","Yes, he is.","No, he hasn't."],correct:0},
   {q:"What has Rocco got in his house?",opts:["a big library","a swimming pool","lots of inventions"],correct:0},
   {q:"Which sentence is true?",opts:["Rocco isn't funny. He never laughs.","Rocco is very funny.","Rocco is a penguin."],correct:0},
  ]},
  {type:"reading",label:"Read: Dot the dragon",title:"My favourite cartoon character — by Lena, 10 ✍️",paras:[
   "<span style='background:#fff3d6;border-radius:8px;padding:2px 6px;font-weight:800;'>Paragraph 1 · Looks</span><br>My favourite cartoon character is <b>Dot</b>, from the cartoon 'Dragon School'. She's a little purple dragon. She's got a <b>round body</b> and a <b>big head</b> with two <b>small horns</b>. Her eyes are <b>big and yellow</b>, and she's got very <b>small wings</b>. She can't fly very high, but she tries every day! 🐉",
   "<span style='background:#fff3d6;border-radius:8px;padding:2px 6px;font-weight:800;'>Paragraph 2 · Personality</span><br>I think Dot is really <b>nice</b>. She's <b>funny</b> and very <b>friendly</b> — she talks to everybody at Dragon School, even the grumpy teachers. She isn't very <b>sporty</b>, but she's <b>clever</b> and <b>helpful</b>. When her friends have got a problem, Dot has always got a good idea. I like her because she never gives up!",
  ]},
  {type:"sortbox",label:"Looks or personality?",title:"Looks or personality? 🧩",sub:"Find these words in Lena's text. Tap a word, then tap its box.",bins:[
   {name:"🐉 Face & body",hint:"big head…"},{name:"💛 Personality",hint:"nice…"}],
   items:[{w:"round body",bin:0},{w:"big head",bin:0},{w:"small horns",bin:0},{w:"big yellow eyes",bin:0},{w:"small wings",bin:0},{w:"purple",bin:0},
    {w:"nice",bin:1},{w:"funny",bin:1},{w:"friendly",bin:1},{w:"clever",bin:1},{w:"helpful",bin:1},{w:"never gives up",bin:1}]},
  {type:"grammar",label:"Paragraphs",title:"Writing in paragraphs",html:U4_G_PARA},
  {type:"writing",label:"My cartoon hero",title:"✍️ My favourite cartoon character",sub:"Write about your favourite cartoon, comic or film character (min. 50 words). Paragraph 1: what he/she looks like. Paragraph 2: what he/she is like and why you like him/her.",
   starters:["My favourite cartoon character is … from … .","He's / She's got a … face and … .","His / Her hair is … and his / her eyes are … .","He / She isn't very … , but he's / she's … .","I like him / her because … .","He's / She's got lots of friends."],min:50},

  /* ===== PART 7 — GET CULTURE: SCHOOL UNIFORMS ===== */
  {type:"cards",label:"Uniforms",title:"School uniform words 👔🎒",cards:U4_UNI},
  {type:"label",label:"Label the uniform",title:"What are they wearing? 🔢",sub:"Two students in British school uniforms. What is each number?",svg:AM_UNI_SVG,pins:AM_UNI_PINS},
  {type:"cards",label:"Cheap or expensive?",title:"cheap, expensive, unusual 💰",cards:U4_ADJ2},
  {type:"reading",label:"Read: Ellie's uniform",title:"School uniforms in the UK — by Ellie, 11 🇬🇧",paras:[
   "Hi! I'm Ellie and I'm eleven. I live in Manchester, in the north of England. Almost every school in the UK has got a <b>school uniform</b> — my school has got one too!",
   "Every day I wear a white <b>shirt</b>, a green and yellow <b>tie</b> and a dark green <b>jumper</b>. Girls can wear a grey <b>skirt</b> or grey <b>trousers</b> — we can choose. I usually wear trousers because they're warm. My <b>jacket</b> is green too, and it's got the <b>school logo</b> on it: a little gold owl. 🦉",
   "We've also got a <b>sports uniform</b> for PE: a yellow T-shirt, green shorts and white trainers. Some schools have got special <b>school bags</b> with the logo, too.",
   "Uniforms aren't <b>cheap</b>. My mum says my uniform is <b>expensive</b> — about £200 a year! But our school has got a shop with old uniforms. They're cheap and they look new.",
   "Some very old schools have got <b>unusual</b> uniforms. At one school in the south of England, students wear the same uniform as 450 years ago: long blue coats and bright yellow socks! I think it's <b>strange</b>, but cool.",
   "Do I like my uniform? Yes and no! I don't like the tie, but in the morning I don't have to think about my clothes. 😄",
  ]},
  {type:"tf",label:"True, false…?",title:"True, False or Not given?",sub:"Read Ellie's text again.",tag:"READING CHECK",labels:TF3,items:[
   {text:"Almost every school in the UK has got a uniform.",answer:0},{text:"Ellie lives in London.",answer:1},
   {text:"Girls at Ellie's school can wear trousers.",answer:0},{text:"Ellie's jumper is blue.",answer:1},
   {text:"The school logo is an owl.",answer:0},{text:"Ellie's uniform is cheap.",answer:1},
   {text:"Ellie's PE teacher is very sporty.",answer:2},{text:"Some old schools have got unusual uniforms.",answer:0},
   {text:"Ellie likes her tie.",answer:1},
  ]},
  {type:"quiz",label:"Finish the sentence",tag:"READING",qs:[
   {q:"Most schools in the UK have got…",opts:["a school uniform and a sports uniform.","no uniform.","only a sports uniform."],correct:0},
   {q:"You can often see the school logo…",opts:["on students' jackets.","on their socks.","on their shoes."],correct:0},
   {q:"School uniforms in the UK…",opts:["are often expensive.","are always cheap.","are free."],correct:0},
   {q:"Some students have got unusual uniforms…",opts:["because their schools are very old.","because they're cheap.","because they're sporty."],correct:0},
   {q:"What does Ellie like about her uniform?",opts:["She doesn't have to think about clothes in the morning.","The tie.","It's cheap."],correct:0},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["shirt","tie","jumper","nose"],odd:3,why:"A nose is part of your face — it isn't clothes!"},
   {opts:["skirt","trousers","shorts","teeth"],odd:3,why:"Teeth are in your mouth, not clothes."},
   {opts:["socks","shoes","trainers","glasses"],odd:3,why:"Socks, shoes and trainers go on your feet."},
   {opts:["cheap","expensive","£200","friendly"],odd:3,why:"Cheap, expensive and £200 are about money."},
   {opts:["clever","funny","helpful","curly"],odd:3,why:"Curly is about hair, not personality."},
   {opts:["hand","fingers","arm","toes"],odd:3,why:"Toes are on your feet!"},
  ]},
  {type:"move",label:"Talk about it",items:[
   {emoji:"🏫",text:"Do you like the uniforms in Ellie's text? Why? / Why not? Say two sentences."},
   {emoji:"🇵🇱",text:"Have students got school uniforms in Poland? What do you wear to school today? Say: Today I've got…"},
   {emoji:"📏",text:"Are there any rules about clothes or hair at your school? (No hats in class? No make-up?)"},
   {emoji:"🎨",text:"Design a uniform for your dream school! Draw it and describe it: It's got a… jacket and…"},
  ]},

  /* ===== PART 8 — REVISION GAMES ===== */
  {type:"whois",label:"Guess who 2",title:"Guess who? — quick round ⚡",sub:"Tap the right person. Be fast!",kids:AM_KIDS,items:[
   {text:"Who has got glasses AND grey hair?",ans:7},{text:"Who has got spiky hair?",ans:1},
   {text:"Who has got long wavy hair?",ans:4},{text:"Who has got red hair and long curly hair?",ans:0},
   {text:"Who has got big ears and curly hair?",ans:3},{text:"Who has got glasses and long dark hair?",ans:2},
  ]},
  {type:"match",label:"Match: body",pairs:U4_BODY.slice(0,8)},
  {type:"listen",label:"Listen",items:[
   {word:"teeth",options:["teeth","tea","feet"],correct:0},
   {word:"Has she got curly hair?",options:["Has she got curly hair?","Has she got early hair?","Is she got curly hair?"],correct:0},
   {word:"their",options:["their","tear","ear"],correct:0},
   {word:"I'm so sorry.",options:["I'm so sorry.","I'm so sore.","I'm so hungry."],correct:0},
   {word:"No, they haven't.",options:["No, they haven't.","No, they have.","No, they aren't."],correct:0},
   {word:"She's very helpful.",options:["She's very helpful.","She's very hopeful.","She's very careful."],correct:0},
  ]},
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Sentences from the whole unit. Tap 🐢 to hear them slowly.",items:[
   {en:"She's got long curly hair."},{en:"My eyes are blue."},{en:"He hasn't got big feet."},
   {en:"Have you got a pet?"},{en:"Yes, I have."},{en:"Sorry about that!"},
   {en:"That's all right."},{en:"My friend is very funny."},
  ]},
  {type:"wordle",label:"Wordle",words:WL([["mouth","👄"],["teeth","🦷"],["curly","👩‍🦱"],["spiky","🦔"],["funny","😂"],["quiet","🤫"],["shirt","👔"],["skirt","👗"]])},
  {type:"wheel",label:"Fortune Wheel",items:U4_FACE.concat(U4_BODY.slice(0,4))},
  {type:"typed",label:"Translation",blocks:[{id:"u4-tr",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Ona ma długie kręcone włosy.",answers:["She's got long curly hair","She has got long curly hair","She has long curly hair"]},
   {prompt:"Mam niebieskie oczy.",answers:["I've got blue eyes","I have got blue eyes","I have blue eyes"]},
   {prompt:"On nie ma okularów.",answers:["He hasn't got glasses","He has not got glasses","He doesn't have glasses","He does not have glasses"]},
   {prompt:"Masz brata? — Tak.",answers:["Have you got a brother? Yes, I have","Have you got a brother? — Yes, I have","Have you got a brother - Yes, I have","Have you got a brother? - Yes, I have","Do you have a brother? Yes, I do"]},
   {prompt:"Przepraszam, mój błąd.",answers:["Sorry, my mistake","I'm sorry, my mistake","Sorry my mistake"]},
   {prompt:"Mój przyjaciel jest bardzo zabawny.",answers:["My friend is very funny","My friend's very funny"]},
   {prompt:"To jest nasza szkoła.",answers:["This is our school","It's our school","It is our school"]},
  ]}]},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"About me — final test 📝🏆",minutes:15,untimed:true,sections:[
   {name:"Face & hair 🙂",qs:[
    {q:"You hear with your…",opts:["ears","eyes","nose"],correct:0},
    {q:"You brush your ___ every morning and evening.",opts:["teeth","tooths","hair's"],correct:0},
    {q:"Which is correct?",opts:["long curly red hair","red curly long hair","curly red long hair"],correct:0},
    {q:"Mia's hair ___ red.",opts:["is","are","have"],correct:0},
    {q:"Kai's eyes ___ blue.",opts:["are","is","has"],correct:0},
    {type:"type",q:"👓 Grandpa can't read without his g______.",answers:["glasses"]},
    {type:"type",q:"🦔 Short hair that goes up like a hedgehog: s____ hair",answers:["spiky"]},
   ]},
   {name:"Body 🧍",qs:[
    {q:"You've got five ___ on each hand.",opts:["fingers","toes","feet"],correct:0},
    {q:"one foot, two…",opts:["feet","foots","feets"],correct:0},
    {q:"The giraffe has got a very long…",opts:["neck","knee","toe"],correct:0},
    {q:"Your ___ is between your foot and your body. You walk with it.",opts:["leg","arm","neck"],correct:0},
    {type:"type",q:"one tooth, two _____",answers:["teeth"]},
    {type:"type",q:"🦶 You've got ten t___ on your feet.",answers:["toes"]},
   ]},
   {name:"have got ➕➖",qs:[
    {q:"My sister ___ got green eyes.",opts:["has","have","is"],correct:0},
    {q:"We ___ got a lot of time. Hurry up!",opts:["haven't","hasn't","don't"],correct:0},
    {q:"The T-rex ___ got long arms.",opts:["hasn't","haven't","isn't"],correct:0},
    {q:"'Lily's got a cat.' 's = …",opts:["has","is","us"],correct:0},
    {type:"type",q:"They ___ got a big house. (➕ long form)",answers:["have"]},
    {type:"type",q:"He ______ got a bike. (➖ short form)",answers:["hasn't","hasnt"]},
   ]},
   {name:"Questions ❓",qs:[
    {q:"___ you got a pet?",opts:["Have","Has","Do"],correct:0},
    {q:"___ your dad got a car?",opts:["Has","Have","Is"],correct:0},
    {q:"Have you got a brother? — Yes, I ___.",opts:["have","has","have got"],correct:0},
    {q:"Has Byte got super eyes? — No, she ___.",opts:["hasn't","haven't","isn't"],correct:0},
    {q:"Which question is correct?",opts:["Have they got a dog?","Has they got a dog?","They have got a dog?"],correct:0},
    {type:"type",q:"What ____ you got in your bag?",answers:["have"]},
   ]},
   {name:"its · our · your · their 🔑",qs:[
    {q:"The cat is playing with ___ ball.",opts:["its","it's","their"],correct:0},
    {q:"(we) This is ___ classroom.",opts:["our","we","their"],correct:0},
    {q:"Lily and Sam love ___ mum.",opts:["their","they're","there"],correct:0},
    {q:"(you) Is this ___ jacket?",opts:["your","you","you're"],correct:0},
    {type:"type",q:"(they) Bolt and Byte have got super ears. ____ batteries are in their tails.",answers:["Their","their"]},
   ]},
   {name:"Sorry! 🙏",qs:[
    {q:"A: I'm so sorry! B: …",opts:["It's OK.","Sorry about that!","Help me, please!"],correct:0},
    {q:"A: Are you OK? B: …",opts:["Yes, I'm fine.","No problem.","Sorry, my mistake."],correct:0},
    {q:"You drop your friend's pencil case. You say:",opts:["Oops! Sorry about that!","That's all right.","Stop it!"],correct:0},
    {q:"Sorry, my ___. This is your bag, not mine.",opts:["mistake","problem","fault"],correct:0},
    {type:"type",q:"A: Sorry about that! B: No _______.",answers:["problem"]},
   ]},
   {name:"Personality 😊",qs:[
    {q:"He knows lots of jokes. He's…",opts:["funny","quiet","helpful"],correct:0},
    {q:"She always helps her friends. She's…",opts:["helpful","quiet","sporty"],correct:0},
    {q:"He never talks in class. He's…",opts:["quiet","friendly","funny"],correct:0},
    {q:"She learns new things very fast. She's…",opts:["clever","sporty","quiet"],correct:0},
    {type:"type",q:"🤗 She talks to everybody. She's f_______.",answers:["friendly"]},
   ]},
   {name:"Uniforms 👔",qs:[
    {q:"Boys and girls often wear a shirt and a ___ in UK schools.",opts:["tie","toe","tea"],correct:0},
    {q:"The opposite of cheap is…",opts:["expensive","unusual","average"],correct:0},
    {q:"A ___ is a sweater you can open, with buttons.",opts:["cardigan","jacket","skirt"],correct:0},
    {q:"You wear it for PE:",opts:["a sports uniform","a tie","a school logo"],correct:0},
    {type:"type",q:"👖 Girls at Ellie's school can wear a skirt or t_______.",answers:["trousers"]},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Read: 'Nina has got short straight black hair and big brown eyes. She's quiet, but she's very clever and she always helps her little brother.' — What is Nina's hair like?",opts:["short, straight and black","long and curly","short and spiky"],correct:0},
    {q:"Same text: Nina is…",opts:["quiet, clever and helpful","funny and sporty","noisy and friendly"],correct:0},
    {q:"Same text: Has Nina got blue eyes?",opts:["No, she hasn't.","Yes, she has.","The text doesn't say."],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"My best friend is Kasia. She's got long wavy blond hair and green eyes. She's really funny!",q:"What colour are Kasia's eyes?",opts:["green","blue","brown"],correct:0},
    {say:"Have you got a pet? — Yes, I have. I've got a rabbit. Its name is Bunny and it's got very long ears.",q:"What pet has the speaker got?",opts:["a rabbit","a dog","a cat"],correct:0},
    {say:"Oops! I'm so sorry, I've got your sandwich! — That's all right. No problem.",q:"What has the speaker got?",opts:["the other person's sandwich","the other person's bag","the other person's phone"],correct:0},
    {say:"At my school we've got a uniform: a white shirt, a red tie, a black jacket and black shoes.",q:"What colour is the tie?",opts:["red","black","white"],correct:0},
   ]},
  ]},
 ]};
/* =====================================================================
   Extra step types: scene (+ chart tables), call, sortbox, whois, label + untimed test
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
  const pics=z.chart?amChart(z.chart,s.k>=z.qs.length):`<div class="sc-wrap${z.scenes.length>1?' two':''}">${z.scenes.map(sc=>`<div class="sc-box"><div class="sc-h">${sc.name}</div><div class="sc-grid">${sc.people.map(p=>`<div class="sc-p${p.hl&&s.k>=z.qs.length?' hl':''}"><div class="sc-f">${p.f}<span class="sc-a">${p.a}</span></div><b>${p.n}</b></div>`).join('')}</div></div>`).join('')}</div>`;
  const n=z.qs.length;
  if(s.k>=n){if(!s.rec){s.rec=1;recordZoneStars(s.ok,n);}
    return `${zoneTag((z.scenes||[]).length>1?'SPOT THE DIFFERENCE':(z.chart?'LOOK AT THE TABLE':'WHAT ARE THEY DOING?'))}<h2 class="title">${z.title}</h2>${pics}
    <div class="sc-done">🎉 First try: <b>${s.ok} / ${n}</b></div><div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="SC_again(${i})">🔁 Again</button></div>${navRow(true)}`;}
  const q=z.qs[s.k],ord=s.ord[s.k]||(s.ord[s.k]=shuffle(q.opts.map((_,j)=>j)));
  return `${zoneTag((z.scenes||[]).length>1?'SPOT THE DIFFERENCE':(z.chart?'LOOK AT THE TABLE':'WHAT ARE THEY DOING?'))}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>${pics}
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


// ---- chart: a ✔/✘ table for "scene" steps (hide:true → "?" until all questions are done) ----
function amChart(c,done){const hid=c.hide&&!done;
  return `<div class="am-chart"><table><tr><th></th>${c.cols.map(h=>`<th>${h}</th>`).join('')}</tr>${c.rows.map(r=>`<tr><td class="am-cn"><span>${r.emoji}</span>${r.name}</td>${r.v.map(v=>`<td class="${hid?'q':v?'y':'n'}">${hid?'?':v?'✔':'✘'}</td>`).join('')}</tr>`).join('')}</table></div>`;}

// ---- whois: drawn kids. item.text+ans → tap the person · item.who+q+opts → choose the sentence ----
function whRender(i){const z=zones[i],s=pst(i,()=>({k:0,ok:0,miss:false,right:null,wrong:null,ord:{},lock:0}));
  const n=z.items.length,fin=s.k>=n,it=fin?null:z.items[s.k],tap=it&&it.text!==undefined;
  const grid=`<div class="wh-grid">${z.kids.map((p,j)=>`<button class="wh-kid${it&&!tap&&it.who===j?' focus':''}${tap&&s.right===j?' right':''}${tap&&s.wrong===j?' wrong':''}" ${tap?`onclick="WH_tap(${i},${j})"`:'tabindex="-1"'}>${AM_kid(p)}<b>${p.name}</b></button>`).join('')}</div>`;
  if(fin){if(!s.rec){s.rec=1;recordZoneStars(s.ok,n);}
    return `${zoneTag('GUESS WHO?')}<h2 class="title">${z.title}</h2>${grid}<div class="sc-done">🎉 First try: <b>${s.ok} / ${n}</b></div><div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="WH_again(${i})">🔁 Again</button></div>${navRow(true)}`;}
  let h=`${zoneTag('GUESS WHO?')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p>`;
  if(tap){h+=`<div class="sc-q"><span class="sc-n">${s.k+1} / ${n}</span><b>${it.text}</b><button class="shd-say" onclick="WH_say(${i})">🔊</button></div>${grid}`;}
  else{const ord=s.ord[s.k]||(s.ord[s.k]=shuffle(it.opts.map((_,j)=>j)));
    h+=`${grid}<div class="sc-q"><span class="sc-n">${s.k+1} / ${n}</span><b>${it.q}</b><button class="shd-say" onclick="WH_say(${i})">🔊</button></div>
    <div class="sc-opts">${ord.map(j=>`<button class="sc-opt${s.right===j?' right':''}${s.wrong===j?' wrong':''}" onclick="WH_pick(${i},${j})">${it.opts[j]}</button>`).join('')}</div>`;}
  return h+navRow(true);}
function whNext(i,said){const s=PX[i];if(!s.miss){s.ok++;try{addScore(5);}catch(e){}}ok();if(said)say(said);s.lock=1;rp();setTimeout(()=>{s.k++;s.miss=false;s.right=null;s.wrong=null;s.lock=0;rp();},1100);}
function whBad(i,j){const s=PX[i];s.wrong=j;s.miss=true;bad();try{registerWrongAnswer();}catch(e){}rp();}
window.WH_say=i=>{const s=PX[i],it=zones[i].items[s.k];say(it.text!==undefined?it.text:it.q.replace(/…/g,''));};
window.WH_tap=(i,j)=>{const s=PX[i],it=zones[i].items[s.k];if(s.lock)return;if(j===it.ans){s.right=j;s.wrong=null;whNext(i,zones[i].kids[j].name);}else whBad(i,j);};
window.WH_pick=(i,j)=>{const s=PX[i],it=zones[i].items[s.k];if(s.lock)return;if(j===it.correct){s.right=j;s.wrong=null;whNext(i,it.opts[j]);}else whBad(i,j);};
window.WH_again=i=>{delete PX[i];rp();};

// ---- label: a drawing with numbered pins; choose the word for each number ----
function lbRender(i){const z=zones[i],n=z.pins.length,s=pst(i,()=>({k:0,ok:0,miss:false,wrong:null,lock:0,ord:{}}));
  const fin=s.k>=n,words=z.pins.map(p=>p.w);
  const vb=(z.svg.match(/viewBox="([^"]+)"/)||[])[1]||'0 0 100 100';
  const pins=z.pins.map((p,j)=>`<g class="lb-pin${j===s.k?' cur':''}${j<s.k?' done':''}"><line x1="${p.p[0]}" y1="${p.p[1]}" x2="${p.at[0]}" y2="${p.at[1]}"/><circle cx="${p.p[0]}" cy="${p.p[1]}" r="2.2"/><circle class="lb-c" cx="${p.at[0]}" cy="${p.at[1]}" r="8.5"/><text x="${p.at[0]}" y="${p.at[1]+3.6}">${j+1}</text></g>`).join('');
  const pic=`<div class="lb-pic"><svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${z.svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}${pins}</svg></div>`;
  const legend=`<div class="lb-leg">${z.pins.map((p,j)=>`<span class="${j<s.k?'ok':''}${j===s.k?' cur':''}"><i>${j+1}</i>${j<s.k?p.w:'…'}</span>`).join('')}</div>`;
  if(fin){if(!s.rec){s.rec=1;recordZoneStars(s.ok,n);}
    return `${zoneTag('LABEL IT')}<h2 class="title">${z.title}</h2><div class="lb-wrap">${pic}<div>${legend}<div class="sc-done">🎉 First try: <b>${s.ok} / ${n}</b></div><div style="text-align:center;margin:10px 0;"><button class="btn secondary" onclick="LB_again(${i})">🔁 Again</button></div></div></div>${navRow(true)}`;}
  const ord=s.ord[s.k]||(s.ord[s.k]=(()=>{const others=shuffle(words.filter(w=>w!==words[s.k])).slice(0,2);return shuffle([words[s.k]].concat(others));})());
  return `${zoneTag('LABEL IT')}<h2 class="title">${z.title}</h2><p class="sub">${z.sub}</p><div class="lb-wrap">${pic}<div>
  <div class="sc-q"><span class="sc-n">${s.k+1} / ${n}</span><b>What is number ${s.k+1}?</b></div>
  <div class="sc-opts">${ord.map(w=>`<button class="sc-opt${s.wrong===w?' wrong':''}" onclick="LB_pick(${i},'${w}')">${w}</button>`).join('')}</div>${legend}</div></div>${navRow(true)}`;}
window.LB_pick=(i,w)=>{const z=zones[i],s=PX[i];if(s.lock)return;
  if(w===z.pins[s.k].w){if(!s.miss){s.ok++;try{addScore(5);}catch(e){}}ok();say(w);s.wrong=null;s.k++;s.miss=false;rp();}
  else{s.wrong=w;s.miss=true;bad();try{registerWrongAnswer();}catch(e){}rp();}};
window.LB_again=i=>{delete PX[i];rp();};

GRADED.add('scene');GRADED.add('call');GRADED.add('sortbox');GRADED.add('whois');GRADED.add('label');
const _rz4=renderZone;
renderZone=function(i){const z=zones[i];
  if(z&&z.type==='scene')return scRender(i);
  if(z&&z.type==='whois')return whRender(i);
  if(z&&z.type==='label')return lbRender(i);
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
zoneTasks=function(z){if(z.type==='scene')return z.qs.length;if(z.type==='whois')return z.items.length;if(z.type==='label')return z.pins.length;if(z.type==='call')return z.turns.filter(t=>t[0]==='me').length;if(z.type==='sortbox')return z.items.length;return _zt4(z);};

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

.am-chart{overflow-x:auto;margin:10px 0}
.am-chart table{width:100%;border-collapse:separate;border-spacing:4px;font-size:15px}
.am-chart th{background:#050a30;color:#ecb83a;border-radius:10px;padding:8px 6px;font-size:13px}
.am-chart td{background:#fff;border:2px solid #e4e1f0;border-radius:10px;padding:8px;text-align:center;font-weight:800;font-size:18px}
.am-chart td.am-cn{text-align:left;font-size:15px;color:#050a30;white-space:nowrap}.am-chart td.am-cn span{margin-right:6px;font-size:20px}
.am-chart td.y{color:#2fa84f;background:#e9f9ec}.am-chart td.n{color:#e0475b;background:#fff0f0}.am-chart td.q{color:#9aa0b8;background:#f4f5fb}
.wh-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}
.wh-kid{background:#fff;border:3px solid #e4e1f0;border-radius:18px;padding:6px 4px 8px;cursor:pointer;font:inherit;color:#050a30;transition:transform .12s}
.wh-kid svg{width:100%;max-width:120px;display:block;margin:0 auto}
.wh-kid b{display:block;font-family:'Baloo 2',sans-serif;font-size:15px;margin-top:2px}
.wh-kid:hover{border-color:#ecb83a;transform:translateY(-2px)}
.wh-kid.focus{border-color:#ecb83a;box-shadow:0 0 0 4px #ffd873aa;background:#fffaf0;transform:scale(1.04)}
.wh-kid.right{border-color:#2fa84f;background:#dff6e3}
.wh-kid.wrong{border-color:#e0475b;background:#ffe3e3;animation:scShake .35s}
.lb-wrap{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start;margin-top:8px}
.lb-pic{display:flex;justify-content:center;background:#eef4ff;border-radius:16px}
.lb-pic svg{width:auto;max-width:100%;height:52vh;min-height:300px;display:block}
.lb-pin line{stroke:#050a30;stroke-width:.9}.lb-pin circle{fill:#050a30}
.lb-pin .lb-c{fill:#fff;stroke:#050a30;stroke-width:1.4}.lb-pin text{font:800 10px 'Nunito',sans-serif;text-anchor:middle;fill:#050a30}
.lb-pin.cur .lb-c{fill:#ecb83a;stroke:#b8892a;animation:lbPulse 1s infinite}
.lb-pin.done .lb-c{fill:#2fa84f;stroke:#14532d}.lb-pin.done text{fill:#fff}
@keyframes lbPulse{50%{stroke-width:4}}
.lb-leg{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.lb-leg span{border:2px solid #e4e1f0;border-radius:999px;padding:4px 10px 4px 4px;font-weight:800;font-size:14px;background:#fff;color:#9aa0b8}
.lb-leg span i{font-style:normal;display:inline-block;background:#050a30;color:#fff;border-radius:50%;width:22px;height:22px;line-height:22px;text-align:center;margin-right:6px;font-size:12px}
.lb-leg span.ok{color:#14532d;border-color:#2fa84f;background:#dff6e3}.lb-leg span.ok i{background:#2fa84f}
.lb-leg span.cur{border-color:#ecb83a;background:#fff6dc;color:#050a30}.lb-leg span.cur i{background:#ecb83a;color:#050a30}
@media (max-width:700px){.lb-wrap{grid-template-columns:1fr}.lb-pic svg{height:auto;width:100%;max-height:48vh;min-height:0}.wh-grid{gap:6px}.wh-kid b{font-size:13px}}
`;document.head.appendChild(css);
})();

const STANDALONE_LESSON=U4_LESSON;
const STANDALONE_UNIT={id:"aboutme4",level:"A1",track:"kids",topic:"About me",title:"About me",emoji:"🙋",badge:"Star Describer",sub:"",n:4};
