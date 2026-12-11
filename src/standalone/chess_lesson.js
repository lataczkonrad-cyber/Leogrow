/* =====================================================================
   STANDALONE LESSON — Chess Champions ♟️ (Kids, A2–B1, about 60 minutes, untimed final test)
   Chess pieces and board words, coordinates (a1–h8), how the pieces move (can / can't),
   club rules (must / mustn't / have to / don't have to), check, checkmate, stalemate,
   castling and promotion (+ first conditional), piece values (comparatives & superlatives),
   a story at the school chess club, a reading about the history of chess, listening,
   writing and revision games. All characters and texts are Leogrow's own
   (Ola, her brother Kuba, Grandpa Henryk, Mr Adams the coach, Tymon from another school).
   NEW chess step types in this lesson:
   "board"   — a real chessboard: tap the piece / tap the square (coordinates) / which square? /
               tap ALL the squares a piece can move to / take a piece / checkmate in one move
   "blitz"   — coordinate blitz against a chess clock (45 seconds)
   "riddle"  — mystery piece: every wrong guess opens a new clue
   "referee" — you are the referee: allowed or not? then choose the rule (must / mustn't / can…)
   "scales"  — piece values on a balance: which side is heavier? then say it (more / less / as … as)
   The chess pieces are my own SVG drawings (no emoji for them).
   ===================================================================== */
/* ---------- my own chess piece drawings (SVG) ---------- */
const CH_COL={w:{f:"#fffaf0",s:"#050a30",d:"#050a30",h:"#ffffff"},b:{f:"#1d2459",s:"#050a30",d:"#ecb83a",h:"#3a4386"}};
function CH_svg(p,c){const C=CH_COL[c],f=C.f,s=C.s,d=C.d;
 const base=`<path d="M22 90 Q22 82 30 81 L70 81 Q78 82 78 90 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M30 81 Q30 76 36 75 L64 75 Q70 76 70 81" fill="${f}" stroke="${s}" stroke-width="3"/>`;
 const g={
 P:`<path d="M37 75 C38 64 42 57 46 54 L54 54 C58 57 62 64 63 75 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="53" rx="13" ry="4.5" fill="${f}" stroke="${s}" stroke-width="3"/><circle cx="50" cy="36" r="13" fill="${f}" stroke="${s}" stroke-width="3"/><circle cx="45" cy="32" r="3.5" fill="${C.h}" opacity=".7"/>`,
 R:`<path d="M35 75 L38 42 L62 42 L65 75 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M29 42 L29 20 L38 20 L38 27 L45 27 L45 20 L55 20 L55 27 L62 27 L62 20 L71 20 L71 42 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M36 60 H64" stroke="${d}" stroke-width="2.5"/>`,
 B:`<path d="M36 75 C37 64 42 56 46 52 L54 52 C58 56 63 64 64 75 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="51" rx="12" ry="4" fill="${f}" stroke="${s}" stroke-width="3"/><path d="M50 18 C63 28 66 38 61 45 C57 50 43 50 39 45 C34 38 37 28 50 18 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M56 28 L46 40" stroke="${d}" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="13" r="5.5" fill="${f}" stroke="${s}" stroke-width="3"/>`,
 N:`<path d="M35 75 C35 64 42 56 44 48 C38 50 31 54 26 52 C20 50 20 44 24 39 C30 31 34 26 38 22 L37 13 L44 19 C56 18 66 28 67 44 C68 56 66 66 66 75 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="31" r="3" fill="${d}"/><path d="M27 45 L30 44" stroke="${s}" stroke-width="2.5" stroke-linecap="round"/><path d="M58 26 C63 34 64 46 61 58" stroke="${d}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 Q:`<path d="M34 75 C38 64 42 54 41 44 L59 44 C58 54 62 64 66 75 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M33 46 L27 22 L39 36 L40 17 L48 33 L50 12 L52 33 L60 17 L61 36 L73 22 L67 46 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/>${[[27,20],[40,15],[50,10],[60,15],[73,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${f}" stroke="${s}" stroke-width="2.5"/>`).join('')}<path d="M36 46 H64" stroke="${d}" stroke-width="2.5"/><path d="M38 62 H62" stroke="${d}" stroke-width="2.5"/>`,
 K:`<path d="M34 75 C38 64 42 54 41 46 L59 46 C58 54 62 64 66 75 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M34 47 C26 36 32 24 42 27 C45 28 48 31 50 34 C52 31 55 28 58 27 C68 24 74 36 66 47 Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M50 30 V7 M42 14 H58" stroke="${s}" stroke-width="7" stroke-linecap="round"/><path d="M50 30 V7 M42 14 H58" stroke="${f}" stroke-width="2.5" stroke-linecap="round"/><path d="M38 62 H62" stroke="${d}" stroke-width="2.5"/>`};
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${g[p]}${base}</svg>`;}
const CH_URI={};['w','b'].forEach(c=>'KQRBNP'.split('').forEach(p=>CH_URI[c+p]='data:image/svg+xml;utf8,'+encodeURIComponent(CH_svg(p,c))));
const CH_IMG=(cp,cls)=>`<img class="${cls||'chp'}" alt="" src="${CH_URI[cp]}">`;

/* ---------- a tiny chess engine (no castling / en passant needed here) ---------- */
const CH_FILES='abcdefgh';
const CH_NAME={K:'king',Q:'queen',R:'rook',B:'bishop',N:'knight',P:'pawn'};
const CH_POS=str=>{const b={};str.trim().split(/\s+/).forEach(t=>{b[t.slice(2)]=t.slice(0,2);});return b;};   // "wKe1 bKe8"
const CH_xy=sq=>[CH_FILES.indexOf(sq[0]),+sq[1]-1];
const CH_sq=(x,y)=>x>=0&&x<8&&y>=0&&y<8?CH_FILES[x]+(y+1):null;
function CH_moves(b,from,att){const pc=b[from];if(!pc)return[];const c=pc[0],p=pc[1],[x,y]=CH_xy(from),out=[];
 const slide=ds=>ds.forEach(([dx,dy])=>{for(let k=1;;k++){const s=CH_sq(x+dx*k,y+dy*k);if(!s)break;if(b[s]){if(b[s][0]!==c)out.push(s);break;}out.push(s);}});
 const step=ds=>ds.forEach(([dx,dy])=>{const s=CH_sq(x+dx,y+dy);if(s&&(!b[s]||b[s][0]!==c))out.push(s);});
 const R=[[1,0],[-1,0],[0,1],[0,-1]],D=[[1,1],[1,-1],[-1,1],[-1,-1]];
 if(p==='R')slide(R);if(p==='B')slide(D);if(p==='Q')slide(R.concat(D));if(p==='K')step(R.concat(D));
 if(p==='N')step([[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]);
 if(p==='P'){const f=c==='w'?1:-1;[-1,1].forEach(dx=>{const s=CH_sq(x+dx,y+f);if(s&&(att||(b[s]&&b[s][0]!==c)))out.push(s);});
  if(!att){const s1=CH_sq(x,y+f);if(s1&&!b[s1]){out.push(s1);const s2=CH_sq(x,y+2*f);if((c==='w'?y===1:y===6)&&s2&&!b[s2])out.push(s2);}}}
 return out;}
const CH_move=(b,a,t)=>{const n=Object.assign({},b);n[t]=n[a];delete n[a];return n;};
function CH_inCheck(b,c){const k=Object.keys(b).find(s=>b[s]===c+'K');return !!k&&Object.keys(b).some(s=>b[s][0]!==c&&CH_moves(b,s,true).includes(k));}
function CH_legal(b,c){const L=[];Object.keys(b).forEach(s=>{if(b[s][0]===c)CH_moves(b,s).forEach(t=>{if(!CH_inCheck(CH_move(b,s,t),c))L.push([s,t]);});});return L;}
const CH_mate=(b,c)=>CH_inCheck(b,c)&&!CH_legal(b,c).length;
const CH_START="wRa1 wNb1 wBc1 wQd1 wKe1 wBf1 wNg1 wRh1 wPa2 wPb2 wPc2 wPd2 wPe2 wPf2 wPg2 wPh2 bRa8 bNb8 bBc8 bQd8 bKe8 bBf8 bNg8 bRh8 bPa7 bPb7 bPc7 bPd7 bPe7 bPf7 bPg7 bPh7";

/* ---------- words ---------- */
const CH_PCS=[
 {en:"king",pl:"król",emoji:CH_IMG('wK')},{en:"queen",pl:"hetman (królowa)",emoji:CH_IMG('wQ')},{en:"rook",pl:"wieża",emoji:CH_IMG('wR')},
 {en:"bishop",pl:"goniec (laufer)",emoji:CH_IMG('wB')},{en:"knight",pl:"skoczek (koń)",emoji:CH_IMG('wN')},{en:"pawn",pl:"pion (pionek)",emoji:CH_IMG('wP')}];
const CH_BASIC=V([
 ["chess","szachy","♟️"],["chessboard","szachownica","🏁"],["square","pole","🟫"],["piece","figura","🧩"],
 ["player","gracz","🧑"],["opponent","przeciwnik","🤺"],["move","ruch; ruszać się","➡️"],["turn","kolej (It's your turn.)","🔄"],
 ["row","rząd (poziomo)","↔️"],["column","kolumna (pionowo)","↕️"],["win","wygrać","🏆"],["lose","przegrać","😞"],["a draw","remis","🟰"]]);
const CH_MOVE=V([
 ["forwards","do przodu","⬆️"],["backwards","do tyłu","⬇️"],["sideways","w bok","⬅️➡️"],["diagonally","po skosie","↗️"],
 ["in a straight line","w linii prostej","📏"],["one square","o jedno pole","1️⃣"],["as far as you want","tak daleko, jak chcesz","🔭"],
 ["jump over","przeskoczyć","🦘"],["an L-shape","kształt litery L","⤴️"],["take a piece","zbić figurę","⚔️"],["attack","atakować","🎯"],["protect","bronić, chronić","🛡️"]]);
const CH_GAME=V([
 ["check","szach","⚠️"],["checkmate","szach-mat","🔒"],["stalemate","pat (remis)","🧊"],["castling","roszada","🏰"],
 ["promote a pawn","promować piona","⭐"],["resign","poddać się","🏳️"],["chess clock","zegar szachowy","⏱️"],["tournament","turniej","🏟️"],
 ["champion","mistrz","🥇"],["strong","silny","💪"],["valuable","cenny, wartościowy","💎"],["shake hands","podać sobie ręce","🤝"]]);
const CH_ACT=V([
 ["shake hands","podać sobie ręce","🤝"],["think","myśleć","🤔"],["win","wygrać","🏆"],["lose","przegrać","😞"],["press the clock","nacisnąć zegar","⏱️"],
 ["touch a piece","dotknąć figury","👆"],["resign","poddać się","🏳️"],["attack","atakować","🎯"],["protect","bronić","🛡️"],["jump","skakać","🦘"],
 ["castle","zrobić roszadę","🏰"],["promote","promować","⭐"]]);

/* ---------- grammar boxes ---------- */
const CH_G_BOARD=`<p>A chessboard has <b>64 squares</b>: 32 light and 32 dark. ⬜⬛</p>
${TBL(["Word","What is it?","Example"],[
 ["<b>a column</b> (file)","goes up and down ↕️ — letters <b>a</b> to <b>h</b>","the e-column"],
 ["<b>a row</b> (rank)","goes from left to right ↔️ — numbers <b>1</b> to <b>8</b>","the first row"],
 ["<b>a square</b>","letter + number","<b>e4</b>, <b>a1</b>, <b>h8</b>"]])}
<p style="margin-top:12px;">📍 Say it like this: <i>The knight is <b>on</b> f3.</i> · <i>Move your pawn <b>to</b> e4.</i> · <i>The bishop moves <b>from</b> c1 <b>to</b> g5.</i></p>
<p style="margin-top:6px;">💡 Golden rule: <b>„White on the right!”</b> — the square in the bottom right corner (h1) is always <b>light</b>.</p>
<p style="margin-top:6px;">👑 The white queen starts on <b>d1</b>, the black queen on <b>d8</b>: <i>the queen goes on her own colour.</i></p>
<p style="margin-top:6px;">⚪ <b>White</b> always moves first. Then players take turns: <i>It's your turn! — Is it my turn?</i></p>`;

const CH_G_CAN=`<p>Use <b>can</b> / <b>can't</b> to say how a piece moves. 🧠 <b>can</b> is the same for every person — no <i>-s</i>, no <i>to</i>!</p>
${TBL(["✅ Positive","❌ Negative","❓ Question"],[
 ["The rook <b>can move</b> sideways.","The rook <b>can't move</b> diagonally.","<b>Can</b> the rook <b>move</b> backwards? — Yes, it <b>can</b>."],
 ["The knight <b>can jump</b> over pieces.","A bishop <b>can't jump</b>.","<b>Can</b> a pawn <b>go</b> backwards? — No, it <b>can't</b>."]])}
<p style="margin-top:12px;">✅ <i>The queen <b>can move</b>…</i> — <s>The queen cans move</s> ❌ — <s>The queen can to move</s> ❌</p>
${TBL(["Piece","How it moves"],[
 ["👑 king","one square in any direction"],["👸 queen","in any direction, as far as she wants"],
 ["🏰 rook","forwards, backwards and sideways — in a straight line"],["🎩 bishop","diagonally, as far as it wants — it always stays on one colour"],
 ["🐴 knight","in an L-shape (2 + 1) — it can jump over other pieces"],["🟡 pawn","forwards one square (two on its first move), it takes diagonally"]])}`;

const CH_G_MUST=`<p>Rules, rules, rules! 📜 Which word do we need?</p>
${TBL(["Word","Meaning","Example"],[
 ["<b>must</b> / <b>have to</b>","musisz — it's a rule ✅","You <b>must</b> move your king out of check. · You <b>have to</b> shake hands."],
 ["<b>mustn't</b>","nie wolno ⛔","You <b>mustn't</b> talk during a game."],
 ["<b>don't have to</b>","nie musisz — it's OK, you choose 🙂","You <b>don't have to</b> write your moves at the club."],
 ["<b>can</b> / <b>can't</b>","możesz / nie możesz","You <b>can</b> ask the coach after the game."]])}
<p style="margin-top:12px;">⚠️ <b>mustn't</b> ≠ <b>don't have to</b>! <i>You <b>mustn't</b> eat during the game</i> (zakaz) — <i>you <b>don't have to</b> play black</i> (nie musisz).</p>
<p style="margin-top:6px;">👤 he / she / it: <i>She <b>has to</b> press the clock.</i> · <i>He <b>doesn't have to</b> play today.</i> · <i><b>Does</b> she <b>have to</b>…?</i></p>
<p style="margin-top:6px;">🕰️ Past: <i>Yesterday I <b>had to</b> play against a champion!</i> (must has no past form — use <b>had to</b>)</p>`;

const CH_G_CHECK=`<p>The aim of the game is <b>checkmate</b> 🔒 — the king is attacked and can't escape.</p>
${TBL(["Word","What happens?"],[
 ["<b>check</b> ⚠️","The king is attacked. The player <b>must</b> save the king: move it, block the attack or take the attacker."],
 ["<b>checkmate</b> 🔒","The king is attacked and there is no escape. Game over — you win! 🏆"],
 ["<b>stalemate</b> 🧊","It's your turn, your king is NOT in check, but you can't make any move. It's a <b>draw</b>."],
 ["<b>castling</b> 🏰","The king moves two squares towards a rook, and the rook jumps over the king. (e1 → g1, rook h1 → f1)"],
 ["<b>promotion</b> ⭐","A pawn reaches the last row and becomes a queen (or a rook, bishop or knight)."]])}
<p style="margin-top:12px;"><b>First conditional</b> — talk about what <i>will</i> happen: <b>If</b> + present, <b>will</b> + verb</p>
<p style="margin-top:6px;">• <b>If</b> your pawn <b>reaches</b> the last row, it <b>will become</b> a queen. ⭐</p>
<p style="margin-top:6px;">• <b>If</b> you <b>don't protect</b> your king, you <b>'ll lose</b>. 😱</p>
<p style="margin-top:6px;">• You <b>won't win</b> <b>if</b> you <b>play</b> too fast. ⏱️</p>
<p style="margin-top:6px;">❗ No <i>will</i> after <b>if</b>: ✅ <i>If you <b>move</b>…</i> — <s>If you will move</s> ❌</p>`;

const CH_G_COMP=`<p>Chess players give every piece <b>points</b> 💎: pawn <b>1</b> · knight <b>3</b> · bishop <b>3</b> · rook <b>5</b> · queen <b>9</b> · king — priceless! 👑</p>
${TBL(["Adjective","Comparative (2 things)","Superlative (the top!)"],[
 ["strong","strong<b>er</b> than","the strong<b>est</b>"],
 ["weak","weak<b>er</b> than","the weak<b>est</b>"],
 ["big · safe","bi<b>gg</b>er · saf<b>er</b>","the bi<b>gg</b>est · the saf<b>est</b>"],
 ["valuable · important","<b>more</b> valuable than · <b>more</b> important than","the <b>most</b> valuable · the <b>most</b> important"],
 ["good · bad","<b>better</b> · <b>worse</b>","the <b>best</b> · the <b>worst</b>"]])}
<p style="margin-top:12px;">⚖️ The rook is <b>more valuable than</b> the knight (5 > 3).</p>
<p style="margin-top:6px;">⚖️ The knight is <b>less valuable than</b> the rook (3 < 5).</p>
<p style="margin-top:6px;">⚖️ The knight is <b>as valuable as</b> the bishop (3 = 3).</p>
<p style="margin-top:6px;">❌ <s>more stronger</s> · <s>the most strong</s> · <s>gooder</s> → ✅ stronger · the strongest · better</p>`;

/* ---------- the lesson ---------- */
const CH_LESSON={id:"chess-champions",title:"Chess Champions",emoji:"♟️",num:"1",
 bonus:CH_BASIC.concat(CH_MOVE,CH_GAME),
 intro:"Welcome to the chess club! Meet the pieces, find squares on a real chessboard, learn how every piece moves, play by the club rules, solve checkmate puzzles, compare the pieces on a balance and read about a game that is 1,500 years old. Take your time — there's no clock in the final test.",
 zones:[
  /* ===== PART 1 — MEET THE PIECES ===== */
  {type:"cards",label:"The pieces",title:"Meet the chess pieces ♟️",cards:CH_PCS},
  {type:"cards",label:"Chess words",title:"Chess words 🏁",cards:CH_BASIC},
  {type:"find",label:"Find it",cards:CH_PCS.concat(CH_BASIC),rounds:10,title:"Find the chess word 🔎"},
  {type:"board",label:"Tap the piece",title:"Tap the piece! 👆",sub:"This is how the game starts. Find the piece and tap it on the board.",tag:"TAP THE PIECE",rounds:[
   {k:"tap",pos:CH_START,ask:"Tap the <b>white queen</b>.",ans:["d1"],after:"The white queen is on d1."},
   {k:"tap",pos:CH_START,ask:"Tap the <b>black king</b>.",ans:["e8"],after:"The black king is on e8."},
   {k:"tap",pos:CH_START,ask:"Tap a <b>white knight</b>.",ans:["b1","g1"],after:"There are two white knights: on b1 and g1."},
   {k:"tap",pos:CH_START,ask:"Tap a <b>black rook</b>.",ans:["a8","h8"],after:"The rooks start in the corners."},
   {k:"tap",pos:CH_START,ask:"Tap a <b>white bishop</b>.",ans:["c1","f1"],after:"The bishops stand next to the king and the queen."},
   {k:"tap",pos:CH_START,ask:"Tap a <b>black pawn</b>.",ans:["a7","b7","c7","d7","e7","f7","g7","h7"],after:"Black has eight pawns on the seventh row."},
   {k:"tap",pos:CH_START,ask:"Tap the <b>white king</b>.",ans:["e1"],after:"The white king is on e1."},
   {k:"tap",pos:CH_START,ask:"Tap the <b>black queen</b>.",ans:["d8"],after:"The black queen is on d8. The queen goes on her own colour!"},
  ]},
  {type:"riddle",label:"Mystery piece",title:"Who am I? 🕵️",sub:"Read the clue and tap the piece. Every wrong answer opens a new clue.",rounds:[
   {ans:"N",clues:["I can jump over other pieces.","I move in an L-shape: two squares and then one square to the side.","I look like a horse!"]},
   {ans:"B",clues:["I always stay on squares of the same colour.","I can move diagonally, as far as I want.","I've got a tall hat with a line in it."]},
   {ans:"R",clues:["I start the game in a corner of the board.","I can move forwards, backwards and sideways, but I can't move diagonally.","I look like a little castle tower."]},
   {ans:"P",clues:["There are sixteen of us at the start of the game.","I can only move forwards — never backwards!","If I reach the last row, I will become a queen."]},
   {ans:"Q",clues:["I'm the strongest piece on the board.","I can move in every direction, as far as I want.","I wear a crown with five little balls on it."]},
   {ans:"K",clues:["I'm the most important piece. If I'm trapped, the game is over.","I can only move one square at a time.","I've got a little cross on top of my head."]},
  ]},
  {type:"grammar",label:"The board",title:"Rows, columns and squares 🗺️",html:CH_G_BOARD},
  {type:"board",label:"Tap the square",title:"Find the square 📍",sub:"Letters go along the bottom, numbers go up the side. Tap the square!",tag:"COORDINATES",rounds:[
   {k:"tap",ask:"Tap <b>e4</b>.",ans:["e4"]},{k:"tap",ask:"Tap <b>a1</b>.",ans:["a1"]},{k:"tap",ask:"Tap <b>h8</b>.",ans:["h8"]},
   {k:"tap",ask:"Tap <b>d5</b>.",ans:["d5"]},{k:"tap",ask:"Tap <b>c3</b>.",ans:["c3"]},{k:"tap",ask:"Tap <b>f7</b>.",ans:["f7"]},
   {k:"tap",ask:"Tap <b>b6</b>.",ans:["b6"]},{k:"tap",ask:"Tap <b>g2</b>.",ans:["g2"]},
   {k:"tap",pos:"wNf3",ask:"Move the knight <b>to e5</b>: tap e5.",ans:["e5"],after:"The knight moves from f3 to e5."},
   {k:"tap",pos:"wBc1",ask:"Move the bishop <b>to h6</b>: tap h6.",ans:["h6"],after:"The bishop moves from c1 to h6."},
  ]},
  {type:"board",label:"Which square?",title:"Which square is it? 🤔",sub:"Look at the board and choose the answer.",tag:"WHERE IS IT?",rounds:[
   {k:"name",pos:"wNf3",ask:"Where is the knight?",opts:["It's on f3.","It's on c6.","It's on f6."],correct:0},
   {k:"name",pos:"bQc7",ask:"Where is the black queen?",opts:["She's on c7.","She's on b7.","She's on c6."],correct:0},
   {k:"name",hl:["h1"],ask:"What colour is the square in the bottom right corner (h1)?",opts:["It's light. White on the right!","It's dark.","It's black."],correct:0},
   {k:"name",pos:CH_START,hl:["e1"],ask:"Which piece is on e1 at the start?",opts:["the white king","the white queen","a white bishop"],correct:0},
   {k:"name",pos:CH_START,ask:"How many pieces has each player got at the start?",opts:["sixteen","eight","twelve"],correct:0},
   {k:"name",ask:"How many squares are there on a chessboard?",opts:["64","32","100"],correct:0},
   {k:"name",pos:"wRa1 wKe1 wRh1",ask:"Where are the white rooks?",opts:["They're on a1 and h1.","They're on a8 and h8.","They're on b1 and g1."],correct:0},
   {k:"name",pos:CH_START,ask:"Who moves first in a game of chess?",opts:["White always moves first.","Black always moves first.","The youngest player."],correct:0},
  ]},
  {type:"blitz",label:"Coordinate blitz",title:"Coordinate blitz ⏱️",sub:"You've got 45 seconds on the chess clock. Tap as many squares as you can! Try to get 15.",seconds:45,goal:15},
  {type:"match",label:"Match",pairs:CH_BASIC.slice(0,8)},
  {type:"spell",label:"Spell it",words:CH_PCS.map(c=>({word:c.en,emoji:c.emoji})).concat(WL([["square","🟫"],["chess","♟️"]]))},
  {type:"balloon",label:"Balloon Pop",cards:CH_PCS.concat(CH_BASIC),rounds:10},

  /* ===== PART 2 — HOW DO THEY MOVE? can / can't ===== */
  {type:"cards",label:"Moving words",title:"How do the pieces move? ↗️",cards:CH_MOVE},
  {type:"grammar",label:"can / can't",title:"can and can't ✅❌",html:CH_G_CAN},
  {type:"board",label:"Where can it go?",title:"Where can it go? 🧭",sub:"Tap ALL the squares the white piece can move to. Tap a square again to take it away. Then tap ✔ Check.",tag:"MOVES",rounds:[
   {k:"moves",pos:"wRd4",from:"d4",ask:"The <b>rook</b> can move forwards, backwards and sideways. Tap all its squares!",after:"The rook can go to 14 squares."},
   {k:"moves",pos:"wBf4",from:"f4",ask:"The <b>bishop</b> can move diagonally. Tap all its squares!",after:"The bishop can't change its colour — all its squares are the same colour."},
   {k:"moves",pos:"wKe4",from:"e4",ask:"The <b>king</b> can only move one square. Tap all its squares!",after:"The king can go to 8 squares."},
   {k:"moves",pos:"wNd4",from:"d4",ask:"The <b>knight</b> moves in an L-shape: two squares, then one to the side. Tap all its squares!",after:"The knight in the middle can go to 8 squares."},
   {k:"moves",pos:"wNg1",from:"g1",ask:"Now the knight is on <b>g1</b>. Where can it go?",after:"From g1 the knight can only go to e2, f3 and h3. Knights don't like corners!"},
   {k:"moves",pos:"wPe2",from:"e2",ask:"The <b>pawn</b> hasn't moved yet. Where can it go?",after:"On its first move a pawn can go one or two squares forwards."},
   {k:"moves",pos:"wPe4 bPd5 bNe5",from:"e4",ask:"The pawn can't move forwards — something is in the way! Where can it go?",after:"A pawn takes diagonally: it can take the pawn on d5. It can't take forwards!"},
   {k:"moves",pos:"wRb2 wPb5 bNe2",from:"b2",ask:"The <b>rook</b> can't jump over its own pawn, but it can take the black knight. Tap all its squares!",after:"The rook stops at b4 (its own pawn is on b5), and it can take the knight on e2."},
  ]},
  {type:"quiz",label:"Can it?",tag:"CAN / CAN'T",qs:[
   {q:"Can a rook move diagonally?",opts:["No, it can't.","Yes, it can.","No, it doesn't."],correct:0},
   {q:"Can a knight jump over other pieces?",opts:["Yes, it can.","No, it can't.","Yes, it does."],correct:0},
   {q:"Can a pawn move backwards?",opts:["No, it can't.","Yes, it can.","Only on Sundays."],correct:0},
   {q:"The queen ___ move in every direction.",opts:["can","cans","can to"],correct:0},
   {q:"The bishop ___ change the colour of its square.",opts:["can't","can","doesn't can"],correct:0},
   {q:"How many squares can the king move?",opts:["Only one (except in castling).","As many as he wants.","Two or three."],correct:0},
   {q:"Which question is correct?",opts:["Can the knight move backwards?","Does the knight can move backwards?","Can the knight moves backwards?"],correct:0},
   {q:"A pawn ___ forwards, but it takes diagonally.",opts:["moves","move","moving"],correct:0},
   {q:"Which piece can move like a rook AND like a bishop?",opts:["the queen","the king","the knight"],correct:0},
   {q:"\"I ___ play chess, but I'm not very good.\"",opts:["can","can to","am can"],correct:0},
  ]},
  {type:"fill",label:"How it moves",tag:"MOVING WORDS",items:[
   {before:"A bishop can only move",blank:"diagonally",after:".",bank:["diagonally","sideways","backwards"],emoji:"↗️"},
   {before:"A pawn can't move",blank:"backwards",after:". It only goes forwards.",bank:["backwards","forwards","diagonally"],emoji:"⬇️"},
   {before:"The knight moves in an",blank:"L-shape",after:".",bank:["L-shape","straight line","circle"],emoji:"⤴️"},
   {before:"The knight is the only piece that can",blank:"jump",after:"over other pieces.",bank:["jump","swim","fly"],emoji:"🦘"},
   {before:"The king can only move",blank:"one square",after:"at a time.",bank:["one square","two squares","as far as he wants"],emoji:"1️⃣"},
   {before:"The rook can move forwards, backwards and",blank:"sideways",after:".",bank:["sideways","diagonally","in an L-shape"],emoji:"⬅️➡️"},
   {before:"Watch out! Your bishop is attacking my queen. I must",blank:"protect",after:"her.",bank:["protect","promote","resign"],emoji:"🛡️"},
   {before:"My knight can",blank:"take",after:"your rook. Thank you very much!",bank:["take","make","do"],emoji:"⚔️"},
   {before:"The queen can move",blank:"as far as she wants",after:"in any direction.",bank:["as far as she wants","only one square","only backwards"],emoji:"🔭"},
   {before:"Rooks move",blank:"in a straight line",after:"— never diagonally.",bank:["in a straight line","in an L-shape","in a circle"],emoji:"📏"},
  ]},
  {type:"board",label:"Take a piece!",title:"Take a piece! ⚔️",sub:"The white piece can take a black piece. Which one? Tap it.",tag:"TAKE A PIECE",rounds:[
   {k:"tap",pos:"wKa1 wNe4 bQf6 bRe6 bBb7 bKh8",ask:"The <b>white knight</b> can take one black piece. Tap it!",ans:["f6"],after:"The knight takes the queen! Knights are sneaky."},
   {k:"tap",pos:"wKa1 wBc1 bNg5 bRc5 bPe2 bKh8",ask:"The <b>white bishop</b> can take one black piece. Tap it!",ans:["g5"],after:"The bishop takes the knight on g5. It moves diagonally!"},
   {k:"tap",pos:"wKa1 wRd1 bBd6 bPd8 bNb3 bKh8",ask:"The <b>white rook</b> can take one black piece. Tap it!",ans:["d6"],after:"The rook takes the bishop on d6. It can't jump to d8!"},
   {k:"tap",pos:"wKa1 wPe4 bPd5 bNe5 bBf4 bKh8",ask:"The <b>white pawn</b> on e4 can take one black piece. Tap it!",ans:["d5"],after:"Pawns take diagonally forwards — the pawn takes the pawn on d5."},
   {k:"tap",pos:"wKe2 bQd3 bPc4 bRf2 bKh8",ask:"The <b>white king</b> can take one piece safely. Tap it! (Careful — one black piece is protected.)",ans:["f2"],after:"The king takes the rook on f2. The queen on d3 is protected by the pawn on c4!"},
   {k:"moves",pos:"wKa1 wQd4 bRd8 bNf5 bBb6 bPh4 bKa8",from:"d4",pick:true,ask:"The <b>white queen</b> can take THREE black pieces. Tap all three, then ✔ Check.",ans:["d8","b6","h4"],after:"The queen can take the rook, the bishop and the pawn — but not the knight."},
  ]},
  {type:"errors",label:"Find the mistake",items:[
   {s:"The rook can moves sideways.",wrong:3,ok:"The rook can move sideways."},
   {s:"A pawn can to move two squares.",wrong:3,ok:"A pawn can move two squares."},
   {s:"Does the bishop can jump?",wrong:0,ok:"Can the bishop jump?"},
   {s:"The knight moves in a L-shape.",wrong:4,ok:"The knight moves in an L-shape."},
   {s:"The king can move only one squares.",wrong:6,ok:"The king can move only one square."},
   {s:"Can the queen move diagonally? — Yes, she do.",wrong:8,ok:"Can the queen move diagonally? — Yes, she can."},
  ]},
  {type:"speak",label:"Say it",items:[
   {en:"The knight can jump over other pieces.",emoji:"🦘",pl:"Skoczek może przeskakiwać inne figury."},
   {en:"A bishop moves diagonally.",emoji:"↗️",pl:"Goniec porusza się po skosie."},
   {en:"A pawn can't move backwards.",emoji:"⬇️",pl:"Pion nie może się cofać."},
   {en:"My rook is on a1.",emoji:"🏰",pl:"Moja wieża stoi na a1."},
   {en:"It's your turn!",emoji:"🔄",pl:"Twoja kolej!"},
   {en:"The queen is the strongest piece.",emoji:"💪",pl:"Hetman to najsilniejsza figura."},
  ]},
  {type:"move",label:"Be a chess piece!",items:[
   {emoji:"🏰",text:"You are a ROOK! Walk three steps forwards, then three steps sideways. Never diagonally! Say: I can move sideways!"},
   {emoji:"↗️",text:"You are a BISHOP! Walk diagonally across the room like a crab on a mission. Say: I move diagonally!"},
   {emoji:"🐴",text:"You are a KNIGHT! Two jumps forwards, one jump to the side — that's an L-shape! Say: I can jump!"},
   {emoji:"👑",text:"You are the KING! Take one tiny, very royal step… then stop. Say: I can only move one square."},
   {emoji:"🟡",text:"You are a PAWN! March forwards, two steps the first time, then one step. Don't go back! Say: I can't move backwards!"},
   {emoji:"👸",text:"You are the QUEEN! Walk in any direction you like — as far as you want! Say: I'm the strongest piece!"},
  ]},

  /* ===== PART 3 — CLUB RULES: must / mustn't / have to / don't have to ===== */
  {type:"dialogue",label:"Story: chess club",title:"Ola's first day at chess club ♟️🏫",sub:"Ola is eleven. It's her first day at the school chess club. Read the conversation. Tap 🔊 to hear a line or ▶ for all of them. Find all the rules!",
   cast:{"Mr Adams":"👨‍🏫","Ola":"👧","Kuba":"👦"},lines:[
   ["Mr Adams","Hello, Ola! Welcome to the chess club. Do you know how to play?"],
   ["Ola","Yes, a little. My grandpa taught me last summer. He's really good — he never loses!"],
   ["Mr Adams","Great! Then you know the pieces. But at our club we've got some important rules, too."],
   ["Ola","Rules? Like at school?"],
   ["Mr Adams","Just a few. First, you have to shake hands with your opponent before and after every game."],
   ["Kuba","And you mustn't talk during the game. You can talk after it!"],
   ["Mr Adams","Thank you, Kuba. And there's the 'touch-move' rule: if you touch a piece, you have to move it."],
   ["Ola","Even if it's a bad move?"],
   ["Mr Adams","Even if it's a terrible move! So think first, then touch."],
   ["Ola","Do I have to write down all my moves?"],
   ["Mr Adams","At the club you don't have to, but in a tournament you must. Oh — and one more rule: you mustn't eat crisps near the boards!"],
   ["Kuba","That rule is because of me. Sorry!"],
   ["Ola","OK! Can I play now?"],
   ["Mr Adams","Of course. Kuba, you can play with Ola. Remember: white moves first!"],
  ]},
  {type:"grammar",label:"must / have to",title:"must, mustn't, have to, don't have to 📜",html:CH_G_MUST},
  {type:"tf",label:"True or false?",title:"True or false?",sub:"Read Ola's first day at chess club again.",tag:"READING CHECK",items:[
   {text:"Ola's grandpa taught her chess.",answer:0},
   {text:"Ola's grandpa often loses.",answer:1},
   {text:"Players have to shake hands only after the game.",answer:1},
   {text:"Players mustn't talk during the game.",answer:0},
   {text:"If you touch a piece, you have to move it.",answer:0},
   {text:"At the club, you must write down all your moves.",answer:1},
   {text:"You mustn't eat crisps near the boards.",answer:0},
   {text:"Ola plays her first game with Mr Adams.",answer:1},
  ]},
  {type:"referee",label:"Be the referee",title:"You are the referee! 🧑‍⚖️",sub:"Read what happens. Is it OK, or is it against the rules? Then choose the rule.",rounds:[
   {sit:"Kuba touches his knight, thinks… and then he moves his bishop.",ok:false,rules:["If you touch a piece, you have to move it.","You mustn't move a bishop.","You don't have to move after you touch a piece."]},
   {sit:"It's Ola's first move. She moves a pawn two squares forwards.",pos:"wPe4 bPe7 wKe1 bKe8",hl:["e2","e4"],ok:true,rules:["On its first move, a pawn can move one or two squares.","A pawn must always move two squares.","Pawns mustn't move at the start."]},
   {sit:"Tymon moves his rook diagonally from a1 to c3.",pos:"wRc3 wKe1 bKe8",hl:["a1","c3"],ok:false,rules:["A rook can't move diagonally.","A rook has to move diagonally.","A rook can jump over pieces."]},
   {sit:"Kuba's knight jumps over two pawns.",ok:true,rules:["The knight can jump over other pieces.","Knights mustn't jump.","Only the king can jump."]},
   {sit:"Ola's king is in check, but she moves a pawn on the other side of the board.",ok:false,rules:["If your king is in check, you must save it first.","You don't have to do anything when you're in check.","You must always move a pawn."]},
   {sit:"Before the game, Kuba shakes hands with his opponent.",ok:true,rules:["At the club, you have to shake hands before and after the game.","You mustn't touch your opponent's hand.","You don't have to say hello."]},
   {sit:"In a tournament game, Tymon asks his dad: 'Dad, what's the best move?'",ok:false,rules:["You mustn't get help from other people during a game.","You have to ask your parents for help.","Dads must play the hard moves."]},
   {sit:"Kuba moves his king three squares to the left.",pos:"wKb1 bKe8",hl:["e1","b1"],ok:false,rules:["The king can only move one square (except when he castles).","The king must move three squares.","The king can move as far as he wants."]},
   {sit:"Tymon's pawn reaches the last row, and he changes it into a queen.",ok:true,rules:["When a pawn reaches the last row, it becomes a queen, rook, bishop or knight.","A pawn has to stay a pawn.","You mustn't have two queens."]},
   {sit:"Ola moves her queen from d1 to h5. The squares e2, f3 and g4 are empty.",pos:"wQh5 wKe1 bKe8",hl:["d1","h5"],ok:true,rules:["The queen can move in any direction, as far as she wants.","The queen mustn't leave d1.","The queen can only move one square."]},
  ]},
  {type:"fill",label:"Club rules",tag:"MUST / MUSTN'T / HAVE TO / DON'T HAVE TO",items:[
   {before:"You",blank:"mustn't",after:"talk during a game. Shh!",bank:["mustn't","don't have to","have to"],emoji:"🤫"},
   {before:"You",blank:"have to",after:"shake hands with your opponent.",bank:["have to","mustn't","don't have to"],emoji:"🤝"},
   {before:"It's only a club game, so you",blank:"don't have to",after:"write your moves.",bank:["don't have to","mustn't","must"],emoji:"📝"},
   {before:"Your king is in check! You",blank:"must",after:"move it.",bank:["must","mustn't","don't have to"],emoji:"⚠️"},
   {before:"You",blank:"mustn't",after:"eat crisps near the boards.",bank:["mustn't","has to","doesn't have to"],emoji:"🥔"},
   {before:"Ola",blank:"has to",after:"press the clock after every move.",bank:["has to","have to","must to"],emoji:"⏱️"},
   {before:"Kuba",blank:"doesn't have to",after:"play today. He can just watch.",bank:["doesn't have to","don't have to","mustn't"],emoji:"👀"},
   {before:"",blank:"Do",after:"I have to play with the black pieces?",bank:["Do","Must","Does"],emoji:"⚫"},
   {before:"Yesterday we",blank:"had to",after:"stay at school until five because of the tournament.",bank:["had to","must","have to"],emoji:"🕔"},
   {before:"If you touch a piece, you",blank:"have to",after:"move it.",bank:["have to","don't have to","can't"],emoji:"👆"},
  ]},
  {type:"build",label:"Build it",items:[
   {s:"You have to shake hands before the game.",pl:"Musisz podać rękę przed partią."},
   {s:"You mustn't talk during the game.",pl:"Nie wolno rozmawiać w trakcie partii."},
   {s:"If you touch a piece, you have to move it.",pl:"Jeśli dotkniesz figury, musisz nią ruszyć."},
   {s:"You don't have to write your moves at the club.",pl:"W klubie nie musisz zapisywać ruchów."},
   {s:"White always moves first.",pl:"Białe zawsze zaczynają."},
   {s:"Does she have to press the clock?",pl:"Czy ona musi nacisnąć zegar?"},
  ]},
  {type:"typed",label:"Translation",blocks:[{id:"ch-tr1",label:"🇵🇱 → 🇬🇧 Polish to English",items:[
   {prompt:"Twoja kolej!",answers:["It's your turn","It is your turn","Your turn"]},
   {prompt:"Nie wolno rozmawiać.",answers:["You mustn't talk","You must not talk","You can't talk","You cannot talk"]},
   {prompt:"Skoczek może skakać.",answers:["The knight can jump","A knight can jump","Knights can jump"]},
   {prompt:"Wieża nie może poruszać się po skosie.",answers:["The rook can't move diagonally","The rook cannot move diagonally","A rook can't move diagonally","A rook cannot move diagonally","The rook can't go diagonally","A rook can't go diagonally"]},
   {prompt:"Musisz podać rękę.",answers:["You have to shake hands","You must shake hands"]},
   {prompt:"Nie musisz grać białymi.",answers:["You don't have to play white","You do not have to play white","You don't have to play with white","You don't have to play with the white pieces","You do not have to play with the white pieces"]},
  ]}]},

  /* ===== PART 4 — CHECK AND CHECKMATE ===== */
  {type:"cards",label:"Game words",title:"Check, checkmate and more 🔒",cards:CH_GAME},
  {type:"grammar",label:"Checkmate & if",title:"Check, checkmate… and the first conditional ⚠️",html:CH_G_CHECK},
  {type:"board",label:"Is it check?",title:"Check or no check? ⚠️",sub:"Look carefully at the board and choose the answer.",tag:"CHECK?",rounds:[
   {k:"name",pos:"wKg1 wRe1 bKe8 bPd7 bPf7",ask:"Is the black king in check?",opts:["Yes, it is. The white rook is attacking it.","No, it isn't.","Yes, it is. The white king is attacking it."],correct:0},
   {k:"name",pos:"wKg1 wBb5 bKe8 bPd7",ask:"Is the black king in check?",opts:["No, it isn't. The black pawn on d7 is in the way.","Yes, it is. The bishop is attacking it.","Yes, it's checkmate."],correct:0},
   {k:"name",pos:"wKg1 wNd6 bKe8 bPe7",ask:"Is the black king in check?",opts:["Yes, it is. The knight is attacking it.","No, it isn't. Knights can't attack kings.","No, it isn't. The pawn is in the way."],correct:0},
   {k:"name",pos:"wKg1 wQh5 bKe8 bPf7",ask:"Is the black king in check?",opts:["No, it isn't. The pawn on f7 protects the king.","Yes, it is. The queen is attacking it.","Yes, it's checkmate."],correct:0},
   {k:"name",pos:"wKg1 wPd7 bKe8",ask:"Is the black king in check?",opts:["Yes, it is. Pawns attack diagonally!","No, it isn't. Pawns can't give check.","No, it isn't. The pawn is behind the king."],correct:0},
   {k:"name",pos:"wKf7 wQg6 bKh8",ask:"It's Black's turn. The black king isn't in check, but it can't move. What is it?",opts:["Stalemate — it's a draw.","Checkmate — White wins.","Check."],correct:0},
   {k:"name",pos:"wKg1 wRf1 bKe8",hl:["e1","h1"],ask:"White has castled on the king's side. Where were the king and the rook before?",opts:["The king was on e1 and the rook was on h1.","The king was on h1 and the rook was on e1.","They were on d1 and a1."],correct:0},
   {k:"name",pos:"wKg1 wPb7 bKh8",hl:["b8"],ask:"If the white pawn moves to b8, what will happen?",opts:["It will become a queen (or another piece).","It will go back to b2.","White will lose the game."],correct:0},
  ]},
  {type:"board",label:"Checkmate puzzles",title:"Checkmate in one move! 🔒",sub:"You are White. Tap a white piece, then tap the square where it goes. Find the move that gives checkmate!",tag:"CHECKMATE IN ONE",rounds:[
   {k:"mate",pos:"wKe6 wRh1 bKe8",ask:"Use the rook!",hint:"The king can't go to the 7th row — your king is there. Put the rook on the 8th row.",after:"Rh8 — checkmate! The rook attacks the whole 8th row."},
   {k:"mate",pos:"wKg1 wRa1 wPf2 wPg2 wPh2 bKg8 bPf7 bPg7 bPh7",ask:"The black king is behind its pawns…",hint:"The black pawns block the king. Look at the last row!",after:"Ra8 — checkmate! The black pawns trap their own king. This is called a back-row mate."},
   {k:"mate",pos:"wKa1 wNg5 bKh8 bRg8 bPg7 bPh7",ask:"Only the knight can do it!",hint:"Which square can the knight jump to, to attack h8?",after:"Nf7 — checkmate! The black king can't move — its own pieces are all around it."},
   {k:"mate",pos:"wKg6 wQb1 bKh8",ask:"The queen and the king work together.",hint:"Put the queen on the 8th row. Your king guards g7 and h7.",after:"Checkmate! The queen and the king are a great team."},
   {k:"mate",pos:"wRa1 wNb1 wBc1 wKe1 wNg1 wRh1 wPa2 wPb2 wPc2 wPd2 wPe4 wPf2 wPg2 wPh2 wBc4 wQh5 bRa8 bBc8 bQd8 bKe8 bBf8 bRh8 bPa7 bPb7 bPc7 bPd7 bPe5 bPf7 bPg7 bPh7 bNc6 bNf6",ask:"A famous trap from the start of the game!",hint:"Look at f7. Who is protecting it? Only the king! And who is attacking it?",after:"Qxf7 — checkmate! This trap is called the Scholar's Mate. The bishop on c4 protects the queen."},
  ]},
  {type:"fill",label:"If… will…",tag:"FIRST CONDITIONAL",items:[
   {before:"If your pawn reaches the last row, it",blank:"will become",after:"a queen.",bank:["will become","becomes","became"],emoji:"⭐"},
   {before:"If you",blank:"don't protect",after:"your king, you'll lose.",bank:["don't protect","won't protect","didn't protect"],emoji:"🛡️"},
   {before:"If you play too fast, you",blank:"'ll make",after:"mistakes.",bank:["'ll make","make","made"],emoji:"⏱️"},
   {before:"If I",blank:"win",after:"this game, I'll be the school champion!",bank:["win","will win","won"],emoji:"🥇"},
   {before:"If it's stalemate, the game",blank:"will be",after:"a draw.",bank:["will be","is being","be"],emoji:"🧊"},
   {before:"Grandpa",blank:"will be",after:"so proud if I win a medal.",bank:["will be","is","be"],emoji:"👴"},
   {before:"If Tymon",blank:"moves",after:"his queen, my knight will take it.",bank:["moves","will move","move"],emoji:"⚔️"},
   {before:"We won't finish the game if we",blank:"don't hurry",after:"!",bank:["don't hurry","won't hurry","not hurry"],emoji:"🏃"},
  ]},
  {type:"memory",label:"Memory",pairs:memOf(CH_GAME.slice(0,8))},
  {type:"listen",label:"Listen",items:[
   {word:"It's checkmate!",options:["It's checkmate!","It's chess mate!","It's check, mate!"],correct:0},
   {word:"The knight is on f3.",options:["The knight is on f3.","The night is on f3.","The knight is on s3."],correct:0},
   {word:"You mustn't talk.",options:["You mustn't talk.","You must talk.","You must walk."],correct:0},
   {word:"Can the rook move sideways?",options:["Can the rook move sideways?","Can the rook move slideways?","Can the look move sideways?"],correct:0},
   {word:"It's your turn.",options:["It's your turn.","It's your town.","It's your term."],correct:0},
   {word:"The queen is stronger than the rook.",options:["The queen is stronger than the rook.","The queen is the strongest rook.","The green is stronger than the rook."],correct:0},
  ]},

  /* ===== PART 5 — WHICH PIECE IS THE STRONGEST? comparatives ===== */
  {type:"grammar",label:"Stronger, the strongest",title:"Stronger, more valuable, the strongest 💎",html:CH_G_COMP},
  {type:"scales",label:"Chess scales",title:"The chess scales ⚖️",sub:"Pawn 1 · knight 3 · bishop 3 · rook 5 · queen 9. Which side is heavier? Then choose the right sentence.",rounds:[
   {L:"R",R:"N"},{L:"N",R:"B"},{L:"P",R:"B"},{L:"Q",R:"R"},{L:"RR",R:"Q"},{L:"PPP",R:"N"},{L:"BN",R:"R"},{L:"Q",R:"NNN"},
  ]},
  {type:"quiz",label:"Compare",tag:"COMPARATIVES & SUPERLATIVES",qs:[
   {q:"The queen is ___ than the rook.",opts:["stronger","more strong","strongest"],correct:0},
   {q:"The queen is ___ piece on the board.",opts:["the strongest","the stronger","the most strong"],correct:0},
   {q:"A pawn is ___ valuable than a knight.",opts:["less","more","most"],correct:0},
   {q:"The king is ___ piece of all.",opts:["the most important","the importantest","more important"],correct:0},
   {q:"A bishop is ___ a knight. (3 = 3)",opts:["as valuable as","more valuable than","as valuable than"],correct:0},
   {q:"Grandpa is a ___ player than me — he never loses!",opts:["better","gooder","best"],correct:0},
   {q:"Tymon is the ___ player in his school.",opts:["best","better","goodest"],correct:0},
   {q:"My first game was ___ than my second game. I lost in five moves!",opts:["worse","badder","the worst"],correct:0},
   {q:"In the corner, the king is ___ than in the middle of the board.",opts:["safer","more safe","safest"],correct:0},
   {q:"This is the ___ chessboard in the world! It's as big as a playground.",opts:["biggest","bigest","most big"],correct:0},
  ]},
  {type:"reading",label:"Read: Ola's blog",title:"Ola's blog: my first tournament 🏆✍️",paras:[
   "<b>Saturday, 14 March</b> — Today was the <b>biggest</b> day of my chess life: my first real tournament! There were sixty children from twelve schools in the sports hall. It was <b>louder</b> than our club and much <b>more exciting</b>.",
   "In my first game I played against a boy called Tymon. He was two years <b>older</b> than me and a lot <b>taller</b>. He had a cool chess clock and a notebook for his moves. I was really nervous, so I played too fast. I lost my queen in ten moves! It was <b>the worst</b> start ever. 😬",
   "After the game, Tymon shook my hand and said, 'Don't play so fast. You're <b>better</b> than you think!' Kuba gave me a banana and Mr Adams said, 'Think first, then touch.' So in my second game I played <b>more slowly</b>. I thought about every move and I won! 🎉",
   "My third game was <b>the longest</b> — almost an hour. In the end it was a draw, because nobody had enough pieces to give checkmate. I was tired but happy.",
   "In the last game I got a pawn to the last row and promoted it to a queen. Two queens! My opponent resigned. I finished in tenth place, and I got a small medal for <b>the best</b> new player. Grandpa says it's <b>more valuable</b> than gold. Next month there's another tournament. If I practise every day, I'll play against Tymon again — and this time I'll be ready! ♟️",
  ]},
  {type:"tf",label:"True, false…?",title:"True, False or Not given?",sub:"Read Ola's blog again. Not given = the text doesn't say.",tag:"READING CHECK",labels:TF3,items:[
   {text:"There were sixty children at the tournament.",answer:0},
   {text:"Tymon was younger than Ola.",answer:1},
   {text:"Ola played her first game too fast.",answer:0},
   {text:"Tymon was angry after the game.",answer:1},
   {text:"Kuba gave Ola a sandwich.",answer:1},
   {text:"The third game was the longest.",answer:0},
   {text:"Ola's grandpa came to the tournament.",answer:2},
   {text:"Ola won a medal for the best new player.",answer:0},
  ]},
  {type:"errors",label:"Find the mistake 2",items:[
   {s:"The queen is more stronger than the rook.",wrong:3,ok:"The queen is stronger than the rook."},
   {s:"Grandpa is the goodest player in our family.",wrong:3,ok:"Grandpa is the best player in our family."},
   {s:"A knight is as valuable than a bishop.",wrong:5,ok:"A knight is as valuable as a bishop."},
   {s:"Tymon is taller then me.",wrong:3,ok:"Tymon is taller than me."},
   {s:"If you will win, you'll get a medal.",wrong:2,ok:"If you win, you'll get a medal."},
   {s:"She have to press the clock.",wrong:1,ok:"She has to press the clock."},
  ]},
  {type:"odd",label:"Odd one out",items:[
   {opts:["king","queen","rook","referee"],odd:3,why:"A referee is a person, not a chess piece."},
   {opts:["forwards","backwards","sideways","checkmate"],odd:3,why:"Forwards, backwards and sideways are directions."},
   {opts:["stronger","bigger","safer","strongest"],odd:3,why:"Strongest is a superlative. The others are comparatives."},
   {opts:["must","have to","mustn't","can"],odd:2,why:"Mustn't means it's NOT allowed. The others are about what you need or are able to do."},
   {opts:["a1","h8","e4","k9"],odd:3,why:"There is no k-column or 9th row on a chessboard!"},
   {opts:["win","lose","draw","pawn"],odd:3,why:"Win, lose and draw are results of a game."},
  ]},

  /* ===== PART 6 — A GAME WITH A LONG HISTORY ===== */
  {type:"reading",label:"Read: history",title:"Chess: a game that is 1,500 years old 🌍📜",paras:[
   "Chess is one of <b>the oldest</b> board games in the world. Historians think it started in <b>India</b> about 1,500 years ago. The first game was called <b>chaturanga</b>. It had pieces like elephants, horses and chariots — like a small army on a board. 🐘🐎",
   "From India the game travelled to <b>Persia</b> (today's Iran). There, players said <b>„shah mat”</b> at the end of a game. It means something like „the king is helpless”. That's where our word <b>checkmate</b> comes from — and the Polish word <i>szach-mat</i>, too!",
   "About 1,000 years ago, chess arrived in Europe. At first the queen was a <b>weak</b> piece — she could only move one square diagonally. Then, about 500 years ago, the rules changed and she became <b>the strongest</b> piece on the board. The game became faster and <b>more exciting</b>.",
   "Today millions of people play chess at home, at school, in clubs and online. In 1997 a computer called <b>Deep Blue</b> beat the world champion, Garry Kasparov. People were shocked! Now chess computers are <b>stronger</b> than any human player.",
   "Why do people love chess so much? You don't have to be big or fast. You have to think, plan and stay calm. And every game is different: there are <b>more</b> possible chess games <b>than</b> atoms in the universe! Every year on <b>20 July</b> people around the world celebrate <b>International Chess Day</b>. ♟️🎉",
  ]},
  {type:"tf",label:"True, false…? 2",title:"True, False or Not given?",sub:"Read about the history of chess again.",tag:"READING CHECK",labels:TF3,items:[
   {text:"Chess probably started in India.",answer:0},
   {text:"Chaturanga had pieces like elephants and horses.",answer:0},
   {text:"'Shah mat' means 'the queen is strong'.",answer:1},
   {text:"Chess arrived in Europe about 1,000 years ago.",answer:0},
   {text:"In the past, the queen was the strongest piece.",answer:1},
   {text:"Deep Blue was a computer.",answer:0},
   {text:"Garry Kasparov played chess every day as a child.",answer:2},
   {text:"International Chess Day is on 20 July.",answer:0},
  ]},
  {type:"quiz",label:"History questions",tag:"READING",qs:[
   {q:"How old is chess?",opts:["about 1,500 years old","about 150 years old","about 15,000 years old"],correct:0},
   {q:"Where does the word 'checkmate' come from?",opts:["from Persian 'shah mat'","from English 'check, mate!'","from Polish 'szach'"],correct:0},
   {q:"How did the queen move about 1,000 years ago?",opts:["only one square diagonally","in every direction","like a knight"],correct:0},
   {q:"What happened in 1997?",opts:["A computer beat the world champion.","Chess arrived in Europe.","The queen became stronger."],correct:0},
   {q:"What do you have to do to be good at chess, says the text?",opts:["think, plan and stay calm","be big and fast","play online every day"],correct:0},
   {q:"Which sentence is true?",opts:["There are more possible chess games than atoms in the universe.","There are 64 possible chess games.","Every chess game is the same."],correct:0},
  ]},
  {type:"dialogue",label:"Listening: the final",title:"The big final 🎧🏆",sub:"A month later Ola plays Tymon again! Kuba calls Grandpa Henryk from the tournament. Listen first — the text is hidden. Then answer the questions on the next step.",hide:true,
   cast:{"Kuba":"👦","Grandpa":"👴"},lines:[
   ["Grandpa","Hello, Kuba! How's the tournament? Is Ola playing?"],
   ["Kuba","Yes! She's playing the final against Tymon right now. It's the most exciting game of the day!"],
   ["Grandpa","Tymon? The tall boy from last time?"],
   ["Kuba","Yes. He's got more pieces — two rooks and a knight. Ola has only got a rook, a knight and some pawns."],
   ["Grandpa","Oh dear. Is she playing fast again?"],
   ["Kuba","No, she isn't. She's thinking a lot. She has to be careful, because she has only got five minutes on the clock."],
   ["Grandpa","Five minutes is enough if she stays calm."],
   ["Kuba","Wait! Tymon moved his king to the corner. His pawns are in front of it… Ola is moving her knight to f7!"],
   ["Grandpa","The king in the corner, the pawns in front… and a knight on f7? That's checkmate!"],
   ["Kuba","It IS checkmate! Tymon is shaking her hand. He's smiling! Ola is the champion!"],
   ["Grandpa","Wonderful! Tell her I'm prouder than a king. We'll have pizza tonight!"],
  ]},
  {type:"quiz",label:"Listening questions",tag:"LISTENING",qs:[
   {q:"Who is Ola playing in the final?",opts:["Tymon","Kuba","Mr Adams"],correct:0},
   {q:"Who has got more pieces at first?",opts:["Tymon","Ola","They have the same pieces."],correct:0},
   {q:"How much time has Ola got on the clock?",opts:["five minutes","fifteen minutes","one hour"],correct:0},
   {q:"Is Ola playing fast this time?",opts:["No, she isn't. She's thinking a lot.","Yes, she is.","The text doesn't say."],correct:0},
   {q:"Where is Tymon's king?",opts:["in the corner","in the middle","on e1"],correct:0},
   {q:"Which piece gives checkmate?",opts:["the knight","the rook","a pawn"],correct:0},
   {q:"How does Tymon feel at the end?",opts:["He's smiling — he's a good sport.","He's angry.","He's crying."],correct:0},
   {q:"What will the family do tonight?",opts:["have pizza","play chess","go to the cinema"],correct:0},
  ]},

  /* ===== PART 7 — REVISION GAMES ===== */
  {type:"dictation",label:"Dictation",title:"Listen and write ✍️",sub:"Sentences from the whole lesson. Tap 🐢 to hear them slowly.",items:[
   {en:"The knight can jump."},{en:"It's your turn."},{en:"You mustn't talk."},{en:"The queen is the strongest piece."},
   {en:"My rook is on a1."},{en:"White always moves first."},{en:"It's checkmate!"},{en:"You have to shake hands."},
  ]},
  {type:"wordle",label:"Wordle",words:WL([["queen","👸"],["board","🏁"],["piece","🧩"],["check","⚠️"],["rules","📜"],["clock","⏱️"],["moves","➡️"],["knight","🐴"]])},
  {type:"whack",label:"Whack-a-Leo",qs:[
   {q:"The rook can't move ___.",opts:["diagonally","sideways","forwards"],correct:0},{q:"The knight can ___ over pieces.",opts:["jump","fly","swim"],correct:0},
   {q:"You ___ talk during a game!",opts:["mustn't","don't have to","have to"],correct:0},{q:"The queen is ___ than the rook.",opts:["stronger","strongest","more strong"],correct:0},
   {q:"If you touch a piece, you ___ move it.",opts:["have to","mustn't","don't have to"],correct:0},{q:"The king is the ___ important piece.",opts:["most","more","much"],correct:0},
   {q:"A knight is as valuable ___ a bishop.",opts:["as","than","like"],correct:0},{q:"The king is attacked and can't escape:",opts:["checkmate","stalemate","castling"],correct:0},
   {q:"If your pawn reaches the last row, it ___ a queen.",opts:["will become","becomes will","became"],correct:0},{q:"The square in the bottom right corner is…",opts:["light","dark","red"],correct:0},
  ]},
  {type:"wheel",label:"Fortune Wheel",items:CH_ACT},
  {type:"writing",label:"Teach a friend",title:"✍️ Teach a friend to play chess",sub:"Your friend wants to learn chess. Write a message (min. 60 words). Explain how two or three pieces move (can / can't), give two rules (must / mustn't / have to) and say which piece you like best and why (comparatives!).",
   starters:["Hi! Chess is easy and fun. Let me explain.","The … can move … , but it can't … .","The knight is my favourite piece because … .","You have to … and you mustn't … .","The queen is stronger than … , but the king is the most important … .","If you … , you'll … .","Let's play on Saturday!"],min:60},
  {type:"memory",label:"Memory 2",pairs:memOf(CH_MOVE.slice(0,8))},

  /* ===== FINAL TEST (no clock) ===== */
  {type:"unittest",label:"Final test",title:"Chess Champions — final test 📝🏆",minutes:20,untimed:true,sections:[
   {name:"Pieces & board ♟️",qs:[
    {q:"This piece looks like a horse:",opts:["the knight","the bishop","the rook"],correct:0},
    {q:"This piece starts in the corner:",opts:["the rook","the queen","the king"],correct:0},
    {q:"How many squares are there on a chessboard?",opts:["64","48","100"],correct:0},
    {q:"Letters a–h show the…",opts:["columns","rows","pieces"],correct:0},
    {q:"Who moves first?",opts:["White","Black","the older player"],correct:0},
    {type:"type",q:"👑 The most important piece is the k___.",answers:["king"]},
    {type:"type",q:"🟡 There are 16 of them at the start: p____s",answers:["pawns"]},
   ]},
   {name:"Moves: can / can't ↗️",qs:[
    {q:"The bishop moves…",opts:["diagonally","in an L-shape","one square"],correct:0},
    {q:"Can a pawn move backwards? — No, it ___.",opts:["can't","doesn't","isn't"],correct:0},
    {q:"Which sentence is correct?",opts:["The rook can move sideways.","The rook cans move sideways.","The rook can to move sideways."],correct:0},
    {q:"Which piece can jump over other pieces?",opts:["the knight","the queen","the bishop"],correct:0},
    {q:"A pawn takes…",opts:["diagonally forwards","straight forwards","backwards"],correct:0},
    {type:"type",q:"The knight moves in an L-s____.",answers:["shape","l-shape"]},
   ]},
   {name:"Rules 📜",qs:[
    {q:"You ___ talk during a game. (It's not allowed.)",opts:["mustn't","don't have to","have to"],correct:0},
    {q:"At the club you ___ write your moves. (It's your choice.)",opts:["don't have to","mustn't","must"],correct:0},
    {q:"She ___ press the clock after her move.",opts:["has to","have to","must to"],correct:0},
    {q:"Yesterday we ___ play five games!",opts:["had to","must","have to"],correct:0},
    {q:"If you touch a piece, you…",opts:["have to move it.","mustn't move it.","don't have to move it."],correct:0},
    {type:"type",q:"You have to s____ hands with your opponent.",answers:["shake"]},
   ]},
   {name:"Check & checkmate 🔒",qs:[
    {q:"The king is attacked, but it can escape:",opts:["check","checkmate","stalemate"],correct:0},
    {q:"The king is attacked and can't escape:",opts:["checkmate","check","castling"],correct:0},
    {q:"You can't move, but you aren't in check. It's a draw:",opts:["stalemate","checkmate","promotion"],correct:0},
    {q:"If your pawn reaches the last row, it ___ a queen.",opts:["will become","becomes will","will becomes"],correct:0},
    {q:"If you ___ too fast, you'll make mistakes.",opts:["play","will play","played"],correct:0},
    {type:"type",q:"The king and the rook move together: c_______",answers:["castling"]},
   ]},
   {name:"Comparing ⚖️",qs:[
    {q:"The rook (5) is ___ the knight (3).",opts:["more valuable than","less valuable than","as valuable as"],correct:0},
    {q:"The bishop (3) is ___ the knight (3).",opts:["as valuable as","more valuable than","as valuable than"],correct:0},
    {q:"The queen is ___ piece.",opts:["the strongest","the stronger","the most strong"],correct:0},
    {q:"Grandpa plays ___ than me.",opts:["better","gooder","more good"],correct:0},
    {type:"type",q:"good → better → the ____",answers:["best"]},
    {type:"type",q:"Tymon is taller ____ Ola.",answers:["than"]},
   ]},
   {name:"Reading 📖",qs:[
    {q:"Where did chess probably start?",opts:["in India","in Poland","in England"],correct:0},
    {q:"'Shah mat' means something like…",opts:["the king is helpless","the queen is strong","it's your turn"],correct:0},
    {q:"Why did Ola lose her first tournament game?",opts:["She played too fast.","She didn't know the rules.","She was late."],correct:0},
    {q:"What did Ola get at the tournament?",opts:["a medal for the best new player","a new chessboard","a chess clock"],correct:0},
   ]},
   {name:"Listening 🎧",qs:[
    {say:"Move your knight from g1 to f3. Then it's my turn.",q:"Where does the knight go?",opts:["to f3","to g3","to e2"],correct:0},
    {say:"At our club you mustn't use your phone, but you don't have to wear a uniform.",q:"What mustn't you do?",opts:["use your phone","wear a uniform","play chess"],correct:0},
    {say:"My brother is a better player than me, but my mum is the best player in our family.",q:"Who is the best player?",opts:["the mum","the brother","the speaker"],correct:0},
    {say:"Look! Your queen is attacking my king. Is it check? — No, it's checkmate! I win!",q:"How does the game end?",opts:["with checkmate","with stalemate","with a draw"],correct:0},
   ]},
  ]},
 ]};

/* =====================================================================
   The new chess step types
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);}
const ok=()=>{try{sfxCorrect();}catch(e){try{sfx('ok');}catch(_){}}};
const miss=()=>{try{sfxWrong();}catch(e){}try{registerWrongAnswer();}catch(e){}};
const tap=()=>{try{sfx('tap');}catch(e){}};
const say=t=>{try{speak(String(t).replace(/<[^>]+>/g,''));}catch(e){}};
const pts=n=>{try{addScore(n);}catch(e){}};
const strip=t=>String(t).replace(/<[^>]+>/g,'');
const head=(tag,z,sub)=>`${zoneTag(tag)}<h2 class="title">${z.title}</h2>${sub!==false&&z.sub?`<p class="sub">${z.sub}</p>`:''}`;
function finish(i,tag,okN,n,msg){const z=zones[i],s=PX[i];if(!s.rec){s.rec=1;recordZoneStars(okN,n);}
  return `${head(tag,z,false)}<div class="ch-done"><div class="ch-big">🏆</div>${msg||`Right the first time: <b>${okN} / ${n}</b>`}</div><div class="ch-row"><button class="btn secondary" onclick="CH_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
window.CH_again=i=>{delete PX[i];rp();};
const ordOf=(s,key,n)=>s.ord[key]||(s.ord[key]=shuffle(Array.from({length:n},(_,k)=>k)));
const pieceName=cp=>(cp[0]==='w'?'white ':'black ')+CH_NAME[cp[1]];

/* ---------- the board ---------- */
// o: {cls:{sq:'ok bad sel hl miss'}, dots:[sq], on:'JS function name', i:zone index}
function board(b,o){o=o||{};const cls=o.cls||{},dots=new Set(o.dots||[]);let h='';
  for(let y=7;y>=0;y--)for(let x=0;x<8;x++){const sq=CH_FILES[x]+(y+1),pc=b[sq],light=(x+y)%2===1;
    const lab=(x===0?`<i class="ch-rk">${y+1}</i>`:'')+(y===0?`<i class="ch-fl">${CH_FILES[x]}</i>`:'');
    const c=`ch-sq ${light?'l':'d'} ${cls[sq]||''}${dots.has(sq)?' dot':''}${pc?' has':''}`;
    h+=o.on?`<button class="${c}" aria-label="${sq}" onclick="${o.on}(${o.i},'${sq}')">${pc?CH_IMG(pc):''}${lab}</button>`:`<div class="${c}">${pc?CH_IMG(pc):''}${lab}</div>`;}
  return `<div class="ch-board${o.small?' small':''}">${h}</div>`;}

/* ---------- board: tap / name / moves / mate ---------- */
function bdRender(i){const z=zones[i],R=z.rounds,n=R.length,tag=z.tag||'CHESSBOARD',
  s=pst(i,()=>({k:0,ok:0,miss:false,sel:[],ph:'ask',msg:'',wrong:null,from:null,res:null,bad:null,tries:0,ord:{}}));
  if(s.k>=n)return finish(i,tag,s.ok,n);
  const r=R[s.k],b=CH_POS(s.ph==='done'&&s.after?s.after:(r.pos||'')),cls={},done=s.ph==='done';let dots=[],side='';
  (r.hl||[]).forEach(q=>cls[q]='hl');
  if(r.k==='tap'){
    if(s.bad)cls[s.bad]='bad';
    if(done)(s.hit?[s.hit]:r.ans).forEach(q=>cls[q]='ok');
  }
  if(r.k==='moves'){
    if(r.from&&!r.pick)cls[r.from]='hl';
    if(r.pick&&r.from)cls[r.from]='hl';
    s.sel.forEach(q=>cls[q]='sel');
    if(s.res){s.res.good.forEach(q=>cls[q]='ok');s.res.bad.forEach(q=>cls[q]='bad');s.res.missed.forEach(q=>cls[q]='miss');}
    if(done)bdAns(r,CH_POS(r.pos)).forEach(q=>cls[q]='ok');
  }
  if(r.k==='mate'){
    if(s.from&&!done){cls[s.from]='sel';dots=CH_legal(b,'w').filter(m=>m[0]===s.from).map(m=>m[1]);}
    if(done){cls[s.mv[0]]='hl';cls[s.mv[1]]='ok';const kq=Object.keys(b).find(q=>b[q]==='bK');if(kq)cls[kq]='bad';}
  }
  const clickable=!done&&r.k!=='name';
  // the side panel
  side+=`<div class="ch-ask"><span class="ch-n">${s.k+1} / ${n}</span>${r.ask}${r.ask?` <button class="shd-say" onclick="BD_say(${i})">🔊</button>`:''}</div>`;
  if(r.k==='name'){const ord=ordOf(s,s.k,r.opts.length);
    side+=`<div class="ch-opts">${ord.map(j=>`<button class="ch-opt${s.wrong===j?' wrong':''}${done&&j===r.correct?' right':''}" ${done?'disabled':''} onclick="BD_opt(${i},${j})">${r.opts[j]}</button>`).join('')}</div>`;}
  if(r.k==='moves'&&!done)side+=`<p class="ch-count">Squares tapped: <b>${s.sel.length}</b></p><div class="ch-row"><button class="btn btn-gold" ${s.sel.length?'':'disabled'} onclick="BD_check(${i})">✔ Check</button>${s.sel.length?`<button class="btn secondary" onclick="BD_clear(${i})">↩ Clear</button>`:''}</div>`;
  if(r.k==='mate'&&!done&&s.tries>=2&&r.hint)side+=`<p class="ch-hint">💡 ${r.hint}</p>`;
  if(s.msg)side+=`<p class="ch-msg">${s.msg}</p>`;
  if(done){side+=r.after?`<div class="ch-after">✅ ${r.after} <button class="shd-say" onclick="BD_sayA(${i})">🔊</button></div>`:`<div class="ch-after">✅ Well done!</div>`;
    side+=`<div class="ch-row"><button class="btn btn-gold" onclick="BD_next(${i})">${s.k+1<n?'Next →':'Finish ✔'}</button></div>`;}
  return `${head(tag,z)}<div class="ch-wrap"><div>${board(b,{cls,dots,on:clickable?'BD_tap':null,i})}</div><div class="ch-side">${side}</div></div>${navRow(true)}`;}
function bdAns(r,b){return r.ans||CH_moves(b,r.from);}
function bdWin(i,extra){const s=PX[i],r=zones[i].rounds[s.k];s.ph='done';s.msg='';if(!s.miss){s.ok++;pts(5);}ok();Object.assign(s,extra||{});if(r.after)setTimeout(()=>say(r.after),250);rp();}
window.BD_say=i=>{const s=PX[i];say(zones[i].rounds[s.k].ask);};
window.BD_sayA=i=>{const s=PX[i];say(zones[i].rounds[s.k].after);};
window.BD_opt=(i,j)=>{const s=PX[i],r=zones[i].rounds[s.k];if(s.ph==='done')return;
  if(j===r.correct){s.wrong=null;bdWin(i);if(!r.after)say(r.opts[j]);}else{s.wrong=j;s.miss=true;miss();rp();}};
window.BD_tap=(i,sq)=>{const s=PX[i],r=zones[i].rounds[s.k];if(s.ph==='done')return;const b=CH_POS(r.pos||'');
  if(r.k==='tap'){
    if(r.ans.includes(sq)){s.bad=null;bdWin(i,{hit:sq});}
    else{s.bad=sq;s.miss=true;miss();s.msg=`❌ That's <b>${sq}</b>${b[sq]?` — the ${pieceName(b[sq])}`:''}. Try again!`;rp();}
    return;}
  if(r.k==='moves'){if(r.from===sq&&!r.pick)return;tap();s.res=null;s.msg='';const k=s.sel.indexOf(sq);if(k>=0)s.sel.splice(k,1);else s.sel.push(sq);rp();return;}
  if(r.k==='mate'){
    if(s.from&&s.from!==sq){const legal=CH_legal(b,'w').filter(m=>m[0]===s.from).map(m=>m[1]);
      if(legal.includes(sq)){const nb=CH_move(b,s.from,sq);
        if(CH_mate(nb,'b')){const after=Object.keys(nb).map(q=>nb[q]+q).join(' ');bdWin(i,{after,mv:[s.from,sq],from:null});}
        else{s.miss=true;s.tries++;miss();s.msg=CH_inCheck(nb,'b')?'⚠️ That\'s check — but the black king can still escape. Try again!':'❌ That isn\'t even check. Try again!';s.from=null;rp();}
        return;}}
    if(b[sq]&&b[sq][0]==='w'){tap();s.from=sq;s.msg='Now tap the square where it goes.';rp();}
    else if(b[sq]&&b[sq][0]==='b'){s.msg='You are White — tap a <b>white</b> piece first.';rp();}
    else{s.from=null;s.msg='';rp();}}};
window.BD_check=i=>{const s=PX[i],r=zones[i].rounds[s.k],b=CH_POS(r.pos||''),ans=bdAns(r,b);
  const good=s.sel.filter(q=>ans.includes(q)),bad=s.sel.filter(q=>!ans.includes(q)),missed=ans.filter(q=>!s.sel.includes(q));
  if(!bad.length&&!missed.length){s.res=null;s.sel=[];bdWin(i);return;}
  s.miss=true;miss();s.res={good,bad,missed:[]};s.sel=good.slice();
  s.msg=bad.length?`❌ Red squares are wrong. ${missed.length?`And ${missed.length} square${missed.length>1?'s are':' is'} missing!`:''}`:`Almost! ${missed.length} square${missed.length>1?'s are':' is'} missing. Look again!`;
  if(s.tries>=1&&missed.length){s.res.missed=missed;s.msg+=' The gold rings show where.';}
  s.tries++;rp();};
window.BD_clear=i=>{const s=PX[i];s.sel=[];s.res=null;s.msg='';rp();};
window.BD_next=i=>{const s=PX[i];s.k++;Object.assign(s,{miss:false,sel:[],ph:'ask',msg:'',wrong:null,from:null,res:null,bad:null,tries:0,after:null,hit:null,mv:null});rp();};

/* ---------- blitz: tap the square against the clock ---------- */
let BZ_T=null;
const bzSq=old=>{let q;do{q=CH_FILES[Math.floor(Math.random()*8)]+(1+Math.floor(Math.random()*8));}while(q===old);return q;};
function bzRender(i){const z=zones[i],s=pst(i,()=>({ph:'ready',cnt:0,best:0,target:null,bad:null,end:0,flash:null}));
  const sec=z.seconds||45,goal=z.goal||15;
  if(s.ph==='go'&&Date.now()>=s.end)bzStop(i);
  let side='';
  if(s.ph==='ready')side=`<div class="chz-clock">⏱️ ${sec}</div><p class="ch-ask">Ready? A square name appears — tap it on the board as fast as you can!</p><div class="ch-row"><button class="btn btn-gold" onclick="BZ_go(${i})">▶ Start the clock</button></div>`;
  if(s.ph==='go')side=`<div class="chz-clock run" id="chClk">⏱️ ${Math.max(0,Math.ceil((s.end-Date.now())/1000))}</div><div class="chz-target">Tap <b>${s.target}</b></div><p class="chz-score">✅ ${s.cnt}</p>`;
  if(s.ph==='done'){side=`<div class="ch-done"><div class="ch-big">${s.cnt>=goal?'🏆':'⏱️'}</div>Time's up! You found <b>${s.cnt}</b> squares.<br><small>Your best: ${s.best} · Goal: ${goal}</small></div><div class="ch-row"><button class="btn secondary" onclick="BZ_go(${i})">🔁 Again</button></div>`;}
  const cls={};if(s.bad)cls[s.bad]='bad';if(s.flash)cls[s.flash]='ok';
  return `${head('BLITZ',z)}<div class="ch-wrap"><div>${board({},{cls,on:s.ph==='go'?'BZ_tap':null,i})}</div><div class="ch-side">${side}</div></div>${navRow(true)}`;}
function bzStop(i){const s=PX[i],z=zones[i];clearInterval(BZ_T);BZ_T=null;s.ph='done';s.best=Math.max(s.best,s.cnt);s.bad=s.flash=null;
  const goal=z.goal||15;recordZoneStars(Math.min(s.best,goal),goal);if(s.cnt)pts(Math.min(s.cnt,20));try{s.cnt>=goal?sfxBigWin():ok();}catch(e){}}
window.BZ_go=i=>{const s=PX[i],z=zones[i];s.ph='go';s.cnt=0;s.target=bzSq();s.bad=s.flash=null;s.end=Date.now()+(z.seconds||45)*1000;clearInterval(BZ_T);
  BZ_T=setInterval(()=>{const el=document.getElementById('chClk');if(!el||current!==i){clearInterval(BZ_T);BZ_T=null;if(s.ph==='go')s.ph='ready';return;}
    const left=Math.ceil((s.end-Date.now())/1000);if(left<=0){bzStop(i);rp();}else{el.textContent='⏱️ '+left;el.classList.toggle('low',left<=10);}},200);rp();};
window.BZ_tap=(i,sq)=>{const s=PX[i];if(s.ph!=='go')return;
  if(sq===s.target){s.cnt++;s.flash=sq;s.bad=null;s.target=bzSq(sq);ok();}else{s.bad=sq;s.flash=null;try{sfxWrong();}catch(e){}}
  rp();};

/* ---------- riddle: mystery piece ---------- */
function rdRender(i){const z=zones[i],R=z.rounds,n=R.length,s=pst(i,()=>({k:0,ok:0,clue:1,tried:[],ph:'ask',score:0}));
  if(s.k>=n)return finish(i,'MYSTERY PIECE',s.ok,n,`You found all the pieces! 🕵️<br>Points: <b>${s.score}</b> · Right the first time: <b>${s.ok} / ${n}</b>`);
  const r=R[s.k],done=s.ph==='done';
  const clues=r.clues.slice(0,done?r.clues.length:s.clue).map((c,k)=>`<li class="${k===s.clue-1&&!done&&k>0?'new':''}">🔎 ${c}</li>`).join('');
  const btns='KQRBNP'.split('').map(p=>{const no=s.tried.includes(p),yes=done&&p===r.ans;
    return `<button class="rd-p${no?' no':''}${yes?' yes':''}" ${no||done?'disabled':''} onclick="RD(${i},'${p}')">${CH_IMG('w'+p)}<b>${CH_NAME[p]}</b></button>`;}).join('');
  return `${head('MYSTERY PIECE',z)}<div class="rd-top"><div class="rd-who">${done?CH_IMG('w'+r.ans,'chp rd-big'):'<span class="rd-q">?</span>'}</div>
   <div class="rd-side"><span class="ch-n">${s.k+1} / ${n}</span><ul class="rd-clues">${clues}</ul></div></div>
   ${done?`<div class="ch-after">✅ It's the <b>${CH_NAME[r.ans]}</b>! ${s.tried.length?'':'⭐ First try!'} <button class="shd-say" onclick="RD_say(${i})">🔊</button></div><div class="ch-row"><button class="btn btn-gold" onclick="RD_next(${i})">${s.k+1<n?'Next piece →':'Finish ✔'}</button></div>`:''}
   <div class="rd-grid">${btns}</div>${navRow(true)}`;}
window.RD=(i,p)=>{const s=PX[i],r=zones[i].rounds[s.k];
  if(p===r.ans){s.ph='done';const g=Math.max(1,3-s.tried.length);s.score+=g;if(!s.tried.length)s.ok++;pts(g*2);ok();say(`It's the ${CH_NAME[p]}! `+r.clues.join(' '));}
  else{s.tried.push(p);miss();if(s.clue<r.clues.length)s.clue++;}rp();};
window.RD_say=i=>{const s=PX[i],r=zones[i].rounds[s.k];say(r.clues.join(' '));};
window.RD_next=i=>{const s=PX[i];s.k++;s.clue=1;s.tried=[];s.ph='ask';try{speechSynthesis.cancel();}catch(e){}rp();};

/* ---------- referee: allowed or not? which rule? ---------- */
function rfRender(i){const z=zones[i],R=z.rounds,n=R.length,s=pst(i,()=>({k:0,ok:0,miss:false,ph:'verdict',wrong:null,vw:null,ord:{}}));
  if(s.k>=n)return finish(i,'REFEREE',s.ok,n,`Great refereeing! 🧑‍⚖️<br>Right the first time: <b>${s.ok} / ${n}</b>`);
  const r=R[s.k];let act='';
  const verdict=s.ph==='verdict'?'':`<div class="rf-stamp ${r.ok?'ok':'no'}">${r.ok?'✅ That\'s OK!':'🚫 Not allowed!'}</div>`;
  if(s.ph==='verdict')act=`<div class="rf-btns"><button class="rf-b ok${s.vw===1?' wrong':''}" onclick="RF_v(${i},1)">✅<b>That's OK</b></button><button class="rf-b no${s.vw===0?' wrong':''}" onclick="RF_v(${i},0)">🚫<b>Not allowed!</b></button></div>`;
  if(s.ph==='rule'){const ord=ordOf(s,s.k,r.rules.length);act=`<p class="rf-q">📜 Which rule explains it?</p><div class="ch-opts">${ord.map(j=>`<button class="ch-opt${s.wrong===j?' wrong':''}" onclick="RF_r(${i},${j})">${r.rules[j]}</button>`).join('')}</div>`;}
  if(s.ph==='done')act=`<div class="ch-after">📜 ${r.rules[0]} <button class="shd-say" onclick="RF_say(${i})">🔊</button></div><div class="ch-row"><button class="btn btn-gold" onclick="RF_next(${i})">${s.k+1<n?'Next →':'Finish ✔'}</button></div>`;
  const cls={};(r.hl||[]).forEach(q=>cls[q]='hl');
  const pic=r.pos?`<div class="rf-board">${board(CH_POS(r.pos),{cls,small:true})}</div>`:'';
  return `${head('REFEREE',z)}<div class="rf-card${r.pos?' wb':''}"><div class="rf-sit"><span class="ch-n">${s.k+1} / ${n}</span><span class="rf-ic">🧑‍⚖️</span><p>${r.sit} <button class="shd-say" onclick="RF_s(${i})">🔊</button></p>${verdict}</div>${pic}</div>${act}${navRow(true)}`;}
window.RF_s=i=>say(zones[i].rounds[PX[i].k].sit);
window.RF_say=i=>say(zones[i].rounds[PX[i].k].rules[0]);
window.RF_v=(i,v)=>{const s=PX[i],r=zones[i].rounds[s.k];if((v===1)===r.ok){s.ph='rule';s.vw=null;ok();}else{s.vw=v;s.miss=true;miss();}rp();};
window.RF_r=(i,j)=>{const s=PX[i],r=zones[i].rounds[s.k];if(j===0){s.ph='done';s.wrong=null;if(!s.miss){s.ok++;pts(5);}ok();say(r.rules[0]);}else{s.wrong=j;s.miss=true;miss();}rp();};
window.RF_next=i=>{const s=PX[i];s.k++;s.ph='verdict';s.miss=false;s.wrong=null;s.vw=null;rp();};

/* ---------- scales: piece values ---------- */
const VAL={P:1,N:3,B:3,R:5,Q:9};
const NUMW=['','one','two','three','four','five'];
const sum=g=>g.split('').reduce((a,p)=>a+VAL[p],0);
function phr(g){const same=g.split('').every(p=>p===g[0]);
  if(same)return g.length===1?{t:'the '+CH_NAME[g[0]],pl:false}:{t:NUMW[g.length]+' '+CH_NAME[g[0]]+'s',pl:true};
  return {t:g.split('').map(p=>'a '+CH_NAME[p]).join(' and '),pl:true};}
const cap=t=>t[0].toUpperCase()+t.slice(1);
function scSent(r){const a=phr(r.L),o=phr(r.R),be=a.pl?'are':'is';
  return [`${cap(a.t)} ${be} more valuable than ${o.t}.`,`${cap(a.t)} ${be} less valuable than ${o.t}.`,`${cap(a.t)} ${be} as valuable as ${o.t}.`];}
const scRight=r=>{const d=sum(r.L)-sum(r.R);return d>0?0:d<0?1:2;};
function scRender(i){const z=zones[i],R=z.rounds,n=R.length,s=pst(i,()=>({k:0,ok:0,miss:false,ph:'guess',wrong:null,gw:null,ord:{}}));
  if(s.k>=n)return finish(i,'CHESS SCALES',s.ok,n);
  const r=R[s.k],vl=sum(r.L),vr=sum(r.R),shown=s.ph!=='guess',tilt=shown?(vl>vr?-9:vl<vr?9:0):0;
  const pan=(g,v)=>`<div class="sc-pan"><div class="sc-pcs">${g.split('').map(p=>CH_IMG('w'+p)).join('')}</div><b>${phr(g).t}</b>${shown?`<span class="sc-v">${v} point${v>1?'s':''}</span>`:''}</div>`;
  let act='';
  if(s.ph==='guess')act=`<p class="rf-q">⚖️ Which side is heavier?</p><div class="sc-btns">${[['⬅️ Left',0],['🟰 The same',2],['Right ➡️',1]].map(([t,v])=>`<button class="ch-opt${s.gw===v?' wrong':''}" onclick="SC_g(${i},${v})">${t}</button>`).join('')}</div>`;
  if(s.ph==='say'){const S=scSent(r),ord=ordOf(s,s.k,3);act=`<p class="rf-q">Now say it!</p><div class="ch-opts">${ord.map(j=>`<button class="ch-opt${s.wrong===j?' wrong':''}" onclick="SC_s(${i},${j})">${S[j]}</button>`).join('')}</div>`;}
  if(s.ph==='done')act=`<div class="ch-after">✅ ${scSent(r)[scRight(r)]} <span class="sc-math">(${vl} ${vl>vr?'>':vl<vr?'<':'='} ${vr})</span> <button class="shd-say" onclick="SC_say(${i})">🔊</button></div><div class="ch-row"><button class="btn btn-gold" onclick="SC_next(${i})">${s.k+1<n?'Next →':'Finish ✔'}</button></div>`;
  return `${head('CHESS SCALES',z)}<div class="sc-wrap"><span class="ch-n sc-n">${s.k+1} / ${n}</span><div class="sc-beam" style="transform:rotate(${tilt}deg)">${pan(r.L,vl)}${pan(r.R,vr)}</div><div class="sc-stand"></div></div>${act}${navRow(true)}`;}
window.SC_g=(i,v)=>{const s=PX[i],r=zones[i].rounds[s.k];if(v===scRight(r)){s.ph='say';s.gw=null;ok();}else{s.gw=v;s.miss=true;miss();}rp();};
window.SC_s=(i,j)=>{const s=PX[i],r=zones[i].rounds[s.k];if(j===scRight(r)){s.ph='done';s.wrong=null;if(!s.miss){s.ok++;pts(5);}ok();say(scSent(r)[j]);}else{s.wrong=j;s.miss=true;miss();}rp();};
window.SC_say=i=>{const s=PX[i],r=zones[i].rounds[s.k];say(scSent(r)[scRight(r)]);};
window.SC_next=i=>{const s=PX[i];s.k++;s.ph='guess';s.miss=false;s.wrong=null;s.gw=null;rp();};

/* ---------- wire them in ---------- */
const RN={board:bdRender,blitz:bzRender,riddle:rdRender,referee:rfRender,scales:scRender};
Object.keys(RN).forEach(t=>GRADED.add(t));
const _rz=renderZone;
renderZone=function(i){const z=zones[i];
  if(z&&RN[z.type])return RN[z.type](i);
  let h=_rz.apply(this,arguments);
  if(z&&z.type==='unittest'&&z.untimed){   // no clock in this test
    h=h.replace(` · ${z.minutes} minutes`,' · no time limit')
       .replace(/⏱️ The clock starts[^<]*<b>Start the test<\/b>[^<]*/,'🕊️ There is no clock — take your time. Tap <b>Finish the test</b> when you are ready.')
       .replace(/<span id="shtClock" class="sht-clock">[^<]*<\/span>/,`<span class="sht-clock">${/✔ Finished/.test(h)?'✔ Finished':'🕊️ No time limit'}</span>`)
       .replace('Start the test ⏱️','Start the test ▶');}
  return h;};
const _st=window.SH_utStart;   // untimed: the end time is pushed far away, so the test never stops on its own
window.SH_utStart=function(i){const z=zones[i];if(z&&z.untimed){const m=z.minutes;z.minutes=1e6;try{_st(i);}finally{z.minutes=m;}}else _st(i);};
const _zt=zoneTasks;
zoneTasks=function(z){switch(z.type){case'board':case'riddle':case'referee':return z.rounds.length;case'scales':return z.rounds.length*2;case'blitz':return 6;}return _zt(z);};

const css=document.createElement('style');css.textContent=`
img.chp{width:1.3em;height:1.3em;vertical-align:-.3em;object-fit:contain}
.flash-emoji img.chp,.flash img.chp{width:1.6em;height:1.6em}
.ch-n{background:#ecb83a;color:#050a30;border-radius:10px;padding:2px 8px;font-weight:800;font-size:13px;flex:none;white-space:nowrap;margin-right:6px}
.ch-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:12px 0}
.ch-done{background:#fff3d6;border:2px solid #ecb83a;border-radius:16px;padding:12px;text-align:center;font-size:17px;margin:12px 0;color:#050a30}
.ch-big{font-size:46px;line-height:1.1}
.ch-wrap{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px;align-items:start;margin:10px 0}
.ch-board{display:grid;grid-template-columns:repeat(8,1fr);width:100%;max-width:460px;aspect-ratio:1;margin:0 auto;border:7px solid #050a30;border-radius:12px;overflow:hidden;box-shadow:0 10px 24px #050a3033,0 0 0 3px #ecb83a}
.ch-board.small{max-width:230px;border-width:5px;box-shadow:0 0 0 2px #ecb83a}
.ch-sq{position:relative;border:0;padding:0;margin:0;display:flex;align-items:center;justify-content:center;font:inherit;aspect-ratio:1;min-width:0}
button.ch-sq{cursor:pointer}button.ch-sq:hover{filter:brightness(1.07)}
.ch-sq.l{background:#fbeed2}.ch-sq.d{background:#c8955a}
.ch-sq img.chp{width:86%;height:86%;vertical-align:0;pointer-events:none;filter:drop-shadow(0 2px 1px #050a3040)}
.ch-sq i{position:absolute;font-style:normal;font-weight:800;font-size:clamp(8px,1.6vw,11px);line-height:1;pointer-events:none}
.ch-sq.l i{color:#a8763c}.ch-sq.d i{color:#fbeed2}
.ch-rk{left:3px;top:3px}.ch-fl{right:3px;bottom:2px}
.ch-board.small .ch-sq i{font-size:8px}
.ch-sq.hl{box-shadow:inset 0 0 0 4px #ecb83a;background-image:linear-gradient(#ecb83a40,#ecb83a40)}
.ch-sq.sel{box-shadow:inset 0 0 0 4px #2e6be6;background-image:linear-gradient(#2e6be655,#2e6be655)}
.ch-sq.ok{box-shadow:inset 0 0 0 4px #2fa84f;background-image:linear-gradient(#2fa84f77,#2fa84f77)}
.ch-sq.bad{box-shadow:inset 0 0 0 4px #e0475b;background-image:linear-gradient(#e0475b77,#e0475b77);animation:chShake .35s}
.ch-sq.miss{box-shadow:inset 0 0 0 4px #ecb83a;outline:3px dashed #ecb83a;outline-offset:-10px}
.ch-sq.dot::after{content:"";position:absolute;width:30%;height:30%;border-radius:50%;background:#2e6be6aa;pointer-events:none}
.ch-sq.dot.has::after{width:86%;height:86%;background:none;border:4px solid #2e6be6aa}
@keyframes chShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.ch-side{display:flex;flex-direction:column;gap:6px}
.ch-ask{background:#fff;border:3px solid #050a30;border-radius:18px;padding:12px 14px;font-weight:800;font-size:19px;color:#050a30;line-height:1.35}
.ch-opts{display:grid;gap:8px;margin:6px 0}
.ch-opt{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:11px 14px;font:inherit;font-weight:800;font-size:16px;color:#050a30;cursor:pointer;text-align:left;transition:transform .1s}
.ch-opt:hover:not(:disabled){border-color:#ecb83a;transform:translateY(-1px)}
.ch-opt.right{border-color:#2fa84f;background:#dff6e3}
.ch-opt.wrong,.rf-b.wrong{border-color:#e0475b!important;background:#ffe3e3!important;animation:chShake .35s}
.ch-msg{text-align:center;font-weight:800;color:#050a30;margin:4px 0}
.ch-count{text-align:center;font-weight:800;color:#8a7d55;margin:4px 0}
.ch-hint{background:#fff6dc;border:2px dashed #ecb83a;border-radius:12px;padding:8px 12px;font-weight:700;color:#050a30;margin:4px 0}
.ch-after{background:#dff6e3;border:2px solid #2fa84f;border-radius:16px;padding:10px 14px;font-size:17px;font-weight:700;color:#14532d;animation:chPop .35s;margin:6px 0}
@keyframes chPop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}
/* blitz */
.chz-clock{font-family:'Baloo 2',sans-serif;font-size:44px;font-weight:800;text-align:center;background:#050a30;color:#ecb83a;border-radius:18px;padding:6px 10px;box-shadow:inset 0 -6px 0 #0003}
.chz-clock.low{color:#ff6b7d;animation:chPop .5s infinite alternate}
.chz-target{text-align:center;font-size:24px;font-weight:800;color:#050a30;background:#fff6dc;border:3px solid #ecb83a;border-radius:18px;padding:12px}
.chz-target b{font-family:'Baloo 2',sans-serif;font-size:46px;display:block;line-height:1.1}
.chz-score{text-align:center;font-size:22px;font-weight:800;color:#2fa84f;margin:4px 0}
/* riddle */
.rd-top{display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center;margin:8px 0}
.rd-who{height:150px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#fff6dc,#e9c88f);border:4px solid #050a30;border-radius:24px}
.rd-q{font-family:'Baloo 2',sans-serif;font-size:90px;font-weight:800;color:#050a30;opacity:.8}
img.chp.rd-big{width:120px;height:120px;animation:chPop .4s}
.rd-side{position:relative}.rd-side .ch-n{position:absolute;right:0;top:-6px}
.rd-clues{list-style:none;padding:0;margin:0;display:grid;gap:6px}
.rd-clues li{background:#fff;border:2px solid #e4e1f0;border-radius:12px;padding:9px 12px;font-weight:800;font-size:17px;color:#050a30}
.rd-clues li.new{border-color:#ecb83a;background:#fff6dc;animation:chPop .35s}
.rd-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:10px 0}
.rd-p{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:6px 4px;font:inherit;cursor:pointer;color:#050a30;display:flex;flex-direction:column;align-items:center}
.rd-p img.chp{width:54px;height:54px}.rd-p b{font-size:14px}
.rd-p:hover:not(:disabled){border-color:#ecb83a;transform:translateY(-2px)}
.rd-p.no{opacity:.35;filter:grayscale(1)}.rd-p.yes{border-color:#2fa84f;background:#dff6e3;opacity:1}
/* referee */
.rf-card{display:grid;grid-template-columns:1fr;gap:12px;align-items:center;background:linear-gradient(180deg,#eef4ff,#fff);border:2px solid #d7dcf5;border-radius:20px;padding:12px 14px;margin:8px 0}
.rf-card.wb{grid-template-columns:1fr 230px}
.rf-sit{position:relative}.rf-sit .ch-n{position:absolute;right:0;top:0}
.rf-ic{font-size:40px;display:block}.rf-sit p{font-size:19px;font-weight:800;color:#050a30;margin:6px 0;line-height:1.4}
.rf-stamp{display:inline-block;font-weight:900;font-size:18px;padding:6px 14px;border-radius:12px;border:3px solid;transform:rotate(-3deg);animation:chPop .3s}
.rf-stamp.ok{color:#14532d;border-color:#2fa84f;background:#dff6e3}.rf-stamp.no{color:#7a1d2a;border-color:#e0475b;background:#ffe3e3}
.rf-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:10px auto}
.rf-b{border:3px solid;border-radius:18px;padding:12px;font:inherit;font-size:34px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
.rf-b b{font-size:16px}.rf-b.ok{border-color:#2fa84f;background:#dff6e3;color:#14532d}.rf-b.no{border-color:#e0475b;background:#ffe3e3;color:#7a1d2a}
.rf-b:hover{transform:translateY(-2px)}
.rf-q{text-align:center;font-weight:800;font-size:18px;color:#050a30;margin:10px 0 4px}
/* scales */
.sc-wrap{position:relative;padding:30px 10px 0;margin:6px auto 0;max-width:620px}
.sc-n{position:absolute;right:6px;top:0}
.sc-beam{display:grid;grid-template-columns:1fr 1fr;gap:20px;border-bottom:10px solid #050a30;border-radius:4px;padding:0 6px;transition:transform .7s cubic-bezier(.3,1.6,.5,1);transform-origin:50% 100%}
.sc-pan{display:flex;flex-direction:column;align-items:center;gap:4px;background:linear-gradient(180deg,#fff,#fff6dc);border:3px solid #ecb83a;border-bottom:0;border-radius:20px 20px 0 0;padding:10px 6px 8px;min-height:120px;justify-content:flex-end}
.sc-pcs{display:flex;flex-wrap:wrap;justify-content:center;gap:2px}
.sc-pcs img.chp{width:56px;height:56px}
.sc-pan b{font-size:15px;color:#050a30;text-align:center}
.sc-v{background:#050a30;color:#ecb83a;border-radius:999px;padding:2px 10px;font-weight:800;font-size:14px;animation:chPop .35s}
.sc-stand{width:0;height:0;margin:0 auto;border-left:28px solid transparent;border-right:28px solid transparent;border-bottom:46px solid #050a30}
.sc-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:560px;margin:0 auto}
.sc-btns .ch-opt{text-align:center}
.sc-math{font-weight:900;color:#050a30}
@media (max-width:760px){
 .ch-wrap{grid-template-columns:1fr;gap:10px}
 .ch-ask{font-size:17px;padding:10px 12px}
 .rd-top{grid-template-columns:96px 1fr}.rd-who{height:96px}.rd-q{font-size:60px}img.chp.rd-big{width:80px;height:80px}
 .rd-grid{grid-template-columns:repeat(3,1fr)}
 .rf-card.wb{grid-template-columns:1fr}.rf-board .ch-board.small{max-width:200px}
 .sc-pcs img.chp{width:40px;height:40px}.sc-pan{min-height:96px}.sc-beam{gap:10px}
 .chz-clock{font-size:34px}.chz-target b{font-size:36px}
}
`;document.head.appendChild(css);
})();

const STANDALONE_LESSON=CH_LESSON;
const STANDALONE_UNIT={id:"chess1",level:"A2",track:"kids",topic:"Chess Champions",title:"Chess Champions",emoji:"♟️",badge:"Chess Champion",sub:"",n:1};
