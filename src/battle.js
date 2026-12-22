/* =====================================================================
   Leo Race 🏁 (was "Quiz battle", renamed 2026-12-20) — play live against other learners (added 2026-11-28).
   Rooms run over Supabase Realtime (broadcast + presence, no tables or SQL needed):
   channel 'lgqb-<PIN>'. The host's browser makes the questions from the words of the
   chosen level, sends them one by one, collects the answers, scores them and sends the
   ranking. Everybody plays, the host too.
   Quick match: presence lobby 'lgqb-match'. Waiting players are paired oldest first; the
   older one of a pair hosts. Nobody there after a while → offer a game against Leo bots.
   No cloud (file / tester copy): BroadcastChannel, so two tabs on one device can play.
   ===================================================================== */
const QB_ID=(()=>{try{const a=new Uint8Array(6);crypto.getRandomValues(a);return [...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,10);}catch(e){return Math.random().toString(36).slice(2,12);}})();
const QB_MAXP=40, QB_REV=4200, QB_LEVELS={kids:['A0','A1','A2'],adults:['A0','A1','A2','B1','B2','C1']};
const _qe=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let QB={scr:'home',msg:''};
function qbProf(){const p=typeof PROF==='function'&&PROF();return p&&QB_LEVELS[p.track]&&QB_LEVELS[p.track].includes(p.level)?{track:p.track,level:p.level}:{track:'adults',level:'A1'};}
let QB_SET=(()=>{const d=Object.assign(qbProf(),{n:10,sec:15,mode:'classic',topic:'all',types:{pic:true,tr:true,spell:true,listen:true,quiz:true},pu:true,bot:'normal'});try{const s=JSON.parse(localStorage.getItem('lg_qb_set')||'null');if(s&&QB_LEVELS[s.track]&&QB_LEVELS[s.track].includes(s.level)){const t=Object.assign({},d.types,s.types||{});Object.assign(d,s);d.types=t;if(!['classic','survival','turbo'].includes(d.mode))d.mode='classic';if(![5,10,15,20,30].includes(d.n))d.n=10;if(![10,15,20,30].includes(d.sec))d.sec=15;}}catch(e){}return d;})();
function qbSaveSet(){try{localStorage.setItem('lg_qb_set',JSON.stringify(QB_SET));}catch(e){}}
function qbMyLeo(){try{return frMyLeo();}catch(e){return 'kid';}}
function qbName(){let n='';try{n=localStorage.getItem('lg_qb_name')||'';}catch(e){}
  if(!n){try{n=USER?frMyName():'';}catch(e){}}return String(n||'').trim().slice(0,16);}
function qbCleanName(n){return String(n||'').replace(/[<>"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,16);}
/* quick match shows only a fun nickname, never a real name */
const QB_ADJ=[['Swift','Szybki'],['Brave','Dzielny'],['Clever','Sprytny'],['Happy','Wesoły'],['Lucky','Szczęśliwy'],['Sunny','Słoneczny'],['Jolly','Radosny'],['Mighty','Potężny'],['Cosy','Przytulny'],['Bold','Śmiały'],['Calm','Spokojny'],['Bright','Bystry']];
const QB_ANI=[['Lemur','Lemur'],['Panda','Panda'],['Otter','Wydra'],['Koala','Koala'],['Fox','Lis'],['Owl','Sowa'],['Tiger','Tygrys'],['Gecko','Gekon'],['Dolphin','Delfin'],['Falcon','Sokół']];
function qbNick(id){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;const a=QB_ADJ[h%QB_ADJ.length],b=QB_ANI[(h>>>4)%QB_ANI.length];return a[0]+' '+b[0];}

/* ---------- the network: Supabase Realtime, or BroadcastChannel on a file copy ---------- */
function qbCloud(){return !!(typeof SUPA!=='undefined'&&SUPA&&SUPA.channel);}
function qbNet(room,on){
  const self={dead:false};
  if(qbCloud()){
    const ch=SUPA.channel('lgqb-'+room,{config:{broadcast:{self:false},presence:{key:QB_ID}}});
    ch.on('broadcast',{event:'m'},({payload})=>{if(!self.dead&&payload)on(payload.e,payload.d||{});});
    ch.on('presence',{event:'sync'},()=>{if(self.dead)return;const st=ch.presenceState();on('_sync',Object.keys(st).map(k=>st[k]&&st[k][0]).filter(Boolean));});
    self.ready=new Promise((res,rej)=>{const to=setTimeout(()=>rej(new Error('timeout')),12000);
      ch.subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(to);res();}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){clearTimeout(to);rej(new Error(s));}});});
    self.send=(e,d)=>{if(!self.dead)ch.send({type:'broadcast',event:'m',payload:{e,d}});};
    self.track=p=>{self.me=p;return ch.track(p);};
    self.close=()=>{self.dead=true;try{ch.untrack();}catch(e){}try{SUPA.removeChannel(ch);}catch(e){}};
    return self;}
  /* same-device fallback: presence by heartbeat */
  let bc=null;try{bc=new BroadcastChannel('lgqb-'+room);}catch(e){}
  const seen={};let hb=null;
  const sync=()=>{const now=Date.now();Object.keys(seen).forEach(k=>{if(now-seen[k].at>6000)delete seen[k];});
    const l=Object.values(seen).map(x=>x.p);if(self.me)l.push(self.me);on('_sync',l);};
  if(bc)bc.onmessage=ev=>{if(self.dead)return;const m=ev.data||{};
    if(m.e==='_hb'){const had=!!seen[m.d.id];seen[m.d.id]={p:m.d,at:Date.now()};if(!had)sync();return;}
    if(m.e==='_bye'){delete seen[m.d.id];sync();return;}on(m.e,m.d||{});};
  self.ready=bc?Promise.resolve():Promise.reject(new Error('nobc'));
  self.send=(e,d)=>{if(!self.dead&&bc)bc.postMessage({e,d});};
  self.track=p=>{self.me=p;self.send('_hb',p);sync();clearInterval(hb);hb=setInterval(()=>{self.send('_hb',p);sync();},2000);return Promise.resolve();};
  self.close=()=>{if(self.me)self.send('_bye',{id:self.me.id});self.dead=true;clearInterval(hb);try{bc.close();}catch(e){}};
  return self;}

/* ---------- questions: the wrong answers look and feel like the right one (user 2026-12-20) ----------
   Every word question picks its wrong answers by how alike they are to the right one: same topic set,
   same number of words, same ending (-ing, -ed, -ly…), same first letters, similar length and spelling.
   Never two answers that both mean the same thing. New kinds: spelling (one right spelling and three
   near-misses) and listening (hear the word, pick it from words that look and sound alike). */
const QB_TYPES=[['pic','🖼️','Pictures','Obrazki'],['tr','🌍','Translate','Tłumaczenie'],['spell','🔤','Spelling','Pisownia'],['listen','🎧','Listening','Słuchanie'],['quiz','📘','Lesson questions','Pytania z lekcji']];
const QB_MODES={classic:['🏆','Classic','Klasyczny','Fast right answers win.','Szybkie dobre odpowiedzi wygrywają.'],
  survival:['❤️','Survival','Przetrwanie','3 lives. A wrong answer costs a heart.','3 życia. Zła odpowiedź zabiera serce.'],
  turbo:['⚡','Turbo','Turbo','Half the time, double speed points.','Połowa czasu, podwójne punkty za szybkość.']};
const QB_PU=[['ff','✂️','50:50','Hides two wrong answers','Ukrywa dwie złe odpowiedzi'],['dbl','✖️2','Double','Double points for this answer','Podwójne punkty za tę odpowiedź'],['sh','🛡️','Shield','A mistake costs nothing','Błąd nic nie kosztuje']];
function qbStrip(s){return String(s==null?'':s).replace(/\s*\([^)]*\)/g,'').replace(/\s+/g,' ').trim();}
function qbLow(s){return qbStrip(s).toLowerCase();}
function qbLev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
function qbEnd(s){const m=qbLow(s).match(/(ing|ed|ly|er|est|tion|sion|ment|ness|ful|less|ous|ive|able|ish|ie|y|s)$/);return m?m[1]:'';}
/* how alike two answers look (bigger = closer) */
function qbLike(a,b){a=qbLow(a);b=qbLow(b);const A=a.split(' '),B=b.split(' ');let s=0;
  s+=A.length===B.length?16:Math.abs(A.length-B.length)===1?0:-30;
  if(qbEnd(a)&&qbEnd(a)===qbEnd(b))s+=10;
  if(a[0]===b[0])s+=7;if(a.slice(0,2)===b.slice(0,2))s+=4;
  if(A.length>1&&B.length>1&&A[0]===B[0])s+=8;
  s-=Math.min(20,Math.abs(a.length-b.length)*2);
  s+=24*(1-qbLev(a,b)/(Math.max(a.length,b.length)||1));
  s+=/[?!.]$/.test(a)===/[?!.]$/.test(b)?4:-14;
  return s;}
/* two words that could both be right (same meaning in either language) */
function qbMeans(s){return qbStrip(s).toLowerCase().split(/\s*[,/;]\s*/).filter(Boolean);}
function qbClash(w,x){if(qbLow(w.en)===qbLow(x.en)||qbLow(w.pl)===qbLow(x.pl))return true;
  const a=qbMeans(w.pl),b=qbMeans(x.pl);if(a.some(m=>b.includes(m)))return true;
  const c=qbMeans(w.en),d=qbMeans(x.en);return c.some(m=>d.includes(m));}
/* rough word kind, from both languages: verb (to …, Polish -ć), phrase, adjective, noun */
function qbWKind(w){const en=qbLow(w.en),pl=qbMeans(w.pl)[0]||'';
  if(/[?!.]$/.test(en))return 'sent';if(/^to /.test(en)||/(ć|c)( się)?$/.test(pl))return 'verb';
  if(en.split(' ').length>2)return 'phrase';if(/(y|i|e)$/.test(pl)&&/(ful|less|ous|ive|able|ible|al|ic|ish|ed|ing|y)$/.test(en))return 'adj';return 'noun';}
function qbLikeWords(P,w,key,k,extra){const seen=new Set([qbLow(w[key])]),out=[],wk=qbWKind(w),w1=qbMeans(w[key])[0]||'';
  const sc=P.ws.filter(x=>x!==w&&!qbClash(w,x)&&(!extra||extra(x))).map(x=>({x,s:qbLike(w[key],x[key])+.5*qbLike(w1,qbMeans(x[key])[0]||'')
    +(key==='pl'?.4*qbLike(w.en,x.en):0)+(qbWKind(x)===wk?14:-14)+(x.g===w.g?18:0)+(x.u===w.u?8:0)+Math.random()*9}))
    .sort((a,b)=>b.s-a.s);
  for(const {x} of sc){const v=qbLow(x[key]);if(seen.has(v))continue;seen.add(v);out.push(qbStrip(x[key]));if(out.length>=k)break;}
  return out;}
/* believable spelling mistakes: doubled / single letters, swapped vowels, silent letters, ie/ei… */
const QB_SWAPS=[['ie','ei'],['ei','ie'],['ea','ee'],['ee','ea'],['ou','ow'],['ow','ou'],['ph','f'],['ck','k'],['c','k'],['k','c'],['wr','r'],['kn','n'],['gh',''],['mb','m'],
  ['au','ou'],['oo','u'],['ai','ay'],['ay','ai'],['tion','sion'],['sion','tion'],['ch','sh'],['ss','s'],['y','i'],['er','ar'],['ar','er'],['al','el'],['le','el'],['el','le'],
  ['ful','full'],['ous','us'],['ight','ite'],['ture','cher'],['wh','w'],['qu','kw'],['our','or'],['ence','ance'],['ance','ence'],['ible','able'],['able','ible'],['x','ks'],['ce','se'],['dge','ge']];
function qbMisspell(w){const lo=w.toLowerCase(),V='aeiou',good=[],more=[];
  const add=(L,s)=>{if(s&&s.toLowerCase()!==lo&&s.length>=3&&!good.includes(s)&&!more.includes(s))L.push(s);};
  QB_SWAPS.forEach(([a,b])=>{const i=lo.indexOf(a);if(i>=0)add(good,w.slice(0,i)+b+w.slice(i+a.length));});
  for(let i=1;i<w.length-1;i++){const c=lo[i];if(!/[a-z]/.test(c))continue;
    if(c===lo[i+1])add(good,w.slice(0,i)+w.slice(i+1));
    else if('bcdfglmnprstz'.includes(c)&&V.includes(lo[i-1])&&lo[i-1]!==lo[i-2]&&!/(.)\1/.test(lo))add(good,w.slice(0,i+1)+c+w.slice(i+1));}
  for(let i=1;i<w.length-1;i++){const sw={a:'e',e:'a',i:'e',o:'u',u:'o'}[lo[i]];if(sw)add(more,w.slice(0,i)+sw+w.slice(i+1));}
  for(let i=1;i<w.length-2;i++)if(lo[i]!==lo[i+1])add(more,w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2));
  if(/[^aeiou]e$/.test(lo))add(more,w.slice(0,-1));
  return _qbShuf(good).concat(_qbShuf(more));}
function _qbShuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
/* topics (units) of a level, for the Topic option */
function qbUnits(track,level){const seen={},out=[];ALL_LESSONS.forEach(l=>{const u=l.unit;if(!u||u.extra||u.track!==track||u.level!==level||seen[u.id])return;
  if(!l.zones.some(z=>z.type==='cards'&&(z.cards||[]).length))return;seen[u.id]=1;out.push({id:u.id,title:u.title||u.topic||u.id,emoji:u.emoji||''});});return out;}
function qbPool(track,level,topic){
  const lv=QB_LEVELS[track]||QB_LEVELS.adults;let i=lv.indexOf(level);if(i<0)i=0;
  const pick=(L,only)=>{const ws={},qs=[];
    ALL_LESSONS.forEach(l=>{if(!l.unit||l.unit.extra||l.unit.track!==track||!L.includes(l.unit.level))return;if(only&&l.unit.id!==only)return;
      l.zones.forEach((z,zi)=>{if(z.type==='cards')(z.cards||[]).forEach(w=>{const k=w&&w.en&&qbLow(w.en);if(w&&w.en&&w.pl&&w.en.length<=32&&w.pl.length<=34&&!ws[k])ws[k]=Object.assign({},w,{g:l.id+':'+zi,u:l.unit.id});});
        if(z.type==='quiz'&&!/READ|LISTEN|STORY|TEXT|DIALOG|VIDEO/i.test(z.tag||'')&&z.label!=='Questions')(z.qs||[]).forEach(q=>{if(q&&q.q&&q.opts&&q.opts.length>=3&&q.opts.length<=4&&String(q.q).length<=130&&q.opts.every(o=>String(o).length<=40))qs.push(q);});});});
    return {ws:Object.values(ws),qs};};
  if(topic&&topic!=='all'){const T=pick([level],topic);if(T.ws.length>=8){
    /* look-alike wrong answers may also come from the rest of the level */
    const R=pick([level]);T.more=R.ws.filter(x=>x.u!==topic);return T;}}
  let P=pick([lv[i]]);
  for(let d=1;P.ws.length<16&&d<lv.length;d++){P=pick(lv.slice(Math.max(0,i-d),i+d+1));}
  return P;}
/* every English word in the app: a 'mistake' must never be a real word (flour / floor) */
let _qbReal=null;function qbRealWords(){if(_qbReal)return _qbReal;_qbReal=new Set();ALL_LESSONS.forEach(l=>l.zones.forEach(z=>{if(z.type==='cards')(z.cards||[]).forEach(w=>{if(w&&w.en)qbLow(w.en).split(/[^a-z']+/).forEach(x=>x&&_qbReal.add(x));});}));
  'flour floor form from farm firm word world wore were where wear ware there their three tree free fee feet feat meat meet mete sea see son sun one won ate eight new knew know now no not note hole whole hour our right write rite night knight piece peace male mail tail tale sail sale weak week weight wait road rode rowed bear bare hear here dear deer pair pear plain plane steal steel tide tied waist waste wood would which witch some sum hair hare made maid brake break flower cereal serial desert dessert quite quiet loose lose advice advise affect effect accept except then than through though thought tough angel angle'.split(' ').forEach(x=>_qbReal.add(x));return _qbReal;}
function qbQuestions(s){
  const track=s.track,level=s.level,n=s.n,P=qbPool(track,level,s.topic),kid=track==='kids',no=kid&&level==='A0'?3:4,out=[];
  const D=P.more?{ws:P.ws.concat(P.more)}:P;
  const T=s.types||{};let types=QB_TYPES.map(t=>t[0]).filter(t=>T[t]!==false);if(!types.length)types=['tr'];
  const W=_qbShuf(P.ws),Q=_qbShuf(P.qs),used=new Set(),fail={};let qi=0;const last=[];
  const word=f=>{for(const w of W){if(!used.has(w.en)&&f(w)){used.add(w.en);return w;}}return null;};
  const mk=(kind,w,key,opts0,extra)=>{const opts=_qbShuf(opts0),c=opts.indexOf(opts0[0]);return Object.assign({kind,opts,c,say:w.en},extra);};
  const make=t=>{
    if(t==='quiz'){if(qi>=Q.length)return null;const q=Q[qi++],c0=q.correct||0,o=_qbShuf(q.opts.map((o,j)=>({o:String(o),ok:j===c0})));
      return {kind:'quiz',q:String(q.q),em:'',opts:o.map(x=>x.o),c:o.findIndex(x=>x.ok)};}
    if(t==='pic'){const w=word(w=>w.emoji);if(!w)return null;const d=qbLikeWords(D,w,'en',no-1,x=>x.emoji!==w.emoji);if(d.length<2)return null;
      return mk('pic',w,'en',[qbStrip(w.en)].concat(d),{q:w.pl,em:w.emoji});}
    if(t==='tr'){const w=word(()=>true);if(!w)return null;const toPl=Math.random()<.5,key=toPl?'pl':'en',d=qbLikeWords(D,w,key,no-1);if(d.length<2)return null;
      return mk(toPl?'en2pl':'pl2en',w,key,[qbStrip(w[key])].concat(d),{q:toPl?qbStrip(w.en):w.pl,em:''});}
    if(t==='spell'){const real=qbRealWords();
      const w=word(w=>/^[A-Za-z]{5,14}$/.test(w.en)&&qbMisspell(w.en).filter(m=>!real.has(m.toLowerCase())).length>=no-1);if(!w)return null;
      const d=qbMisspell(w.en).filter(m=>!real.has(m.toLowerCase())).slice(0,no-1);
      return mk('spell',w,'en',[w.en].concat(d),{q:w.pl,em:w.emoji||''});}
    if(t==='listen'){const w=word(w=>w.en.length<=24);if(!w)return null;const d=qbLikeWords(D,w,'en',no-1);if(d.length<2)return null;
      return mk('listen',w,'en',[qbStrip(w.en)].concat(d),{q:'',em:''});}
    return null;};
  for(let k=0;out.length<n&&k<n*4&&types.length;k++){
    const ok=types.filter(t=>!(last.length>=2&&last[last.length-1]===t&&last[last.length-2]===t));
    const t=(ok.length?ok:types)[Math.floor(Math.random()*(ok.length?ok:types).length)];
    const q=make(t);if(q){out.push(q);last.push(t);}else if((fail[t]=(fail[t]||0)+1)>=4)types=types.filter(x=>x!==t);}
  /* 50:50 hides two wrong answers (one when there are only three) */
  out.forEach(q=>{const wr=_qbShuf(q.opts.map((_,j)=>j).filter(j=>j!==q.c));q.x=wr.slice(0,q.opts.length>=4?2:1);});
  return out;}
function qbPrompt(q){return q.kind==='pic'?T2('What is it in English?','Jak to jest po angielsku?')
  :q.kind==='en2pl'?T2('What does it mean?','Co to znaczy?'):q.kind==='pl2en'?T2('Say it in English','Jak to powiedzieć po angielsku?')
  :q.kind==='spell'?T2('Which spelling is right?','Która pisownia jest dobra?'):q.kind==='listen'?T2('Listen and pick the word','Posłuchaj i wybierz słowo')
  :T2('Choose the right answer','Wybierz dobrą odpowiedź');}
function qbKindTag(k){const m={pic:['🖼️','Picture','Obrazek'],en2pl:['🌍','Translate','Tłumaczenie'],pl2en:['🌍','Translate','Tłumaczenie'],spell:['🔤','Spelling','Pisownia'],listen:['🎧','Listening','Słuchanie'],quiz:['📘','Lesson','Z lekcji']}[k]||['❓','Quiz','Quiz'];
  return `<span class="qb-kind k-${k}">${m[0]} ${T2(m[1],m[2])}</span>`;}

/* ---------- scoring ---------- */
/* right answer: 500 + up to 500 for speed + 50 for every right answer in a row before it (max 250).
   Turbo: 300 + up to 1000 for speed. Double power-up: ×2. */
function qbPointsParts(ok,t,ms,streak,mode,dbl){if(!ok)return {pts:0,base:0,sp:0,st:0,x2:false};const f=Math.max(0,Math.min(1,t/ms));
  const base=mode==='turbo'?300:500,sp=Math.round((mode==='turbo'?1000:500)*(1-f)),st=Math.min(5,streak)*50,m=dbl?2:1;
  return {pts:(base+sp+st)*m,base,sp,st,x2:!!dbl};}
function qbPoints(ok,t,ms,streak,mode,dbl){return qbPointsParts(ok,t,ms,streak,mode,dbl).pts;}
function qbSurv(){return QB.set&&QB.set.mode==='survival';}
function qbBoard(){const sv=qbSurv();return Object.values(QB.players||{}).map(p=>({id:p.id,name:p.name,leo:p.leo,score:p.score,streak:p.streak,on:p.on!==false,bot:!!p.bot,
    lives:p.lives,right:p.right||0,best:p.best||0,sk:(sv&&p.lives>0?1e7:0)+p.score}))
  .sort((a,b)=>b.sk-a.sk||String(a.name).localeCompare(String(b.name)));}
function qbRank(board,id){let rk=0,prev=null;for(let i=0;i<board.length;i++){const k=board[i].sk!=null?board[i].sk:board[i].score;if(k!==prev){rk=i+1;prev=k;}if(board[i].id===id)return rk;}return 0;}

/* ---------- starting and leaving ---------- */
function qbReset(keepMsg){const m=QB.msg;clearInterval(QB._tick);clearTimeout(QB._t);clearTimeout(QB._t2);clearTimeout(QB._mt);(QB._bt||[]).forEach(clearTimeout);
  if(QB.net)QB.net.close();if(QB.mnet)QB.mnet.close();QB={scr:'home',msg:keepMsg?m:''};}
function qbLeave(){qbReset();qbDraw();}
function qbMe(){return {id:QB_ID,name:QB.quick&&!QB.bots?qbNick(QB_ID):(QB.myName||qbName()||T2('Player','Gracz')),leo:qbMyLeo()};}
async function qbWaitCloud(){if(!(typeof cloudOn==='function'&&cloudOn()))return;for(let i=0;i<40&&!qbCloud();i++)await new Promise(r=>setTimeout(r,150));}
function qbNeedName(){const i=document.getElementById('qbName');const n=qbCleanName(i?i.value:qbName());
  if(!n){QB.msg=T2('Type your name first 🙂','Najpierw wpisz swoje imię 🙂');qbDraw();const j=document.getElementById('qbName');if(j)j.focus();return null;}
  try{localStorage.setItem('lg_qb_name',n);}catch(e){}return n;}
function qbNewPin(){return String(100000+Math.floor(Math.random()*900000));}

async function qbHost(opt){opt=opt||{};
  const name=opt.quick?'x':qbNeedName();if(!name)return;
  qbReset();QB.myName=name;QB.quick=!!opt.quick;QB.host=true;QB.pin=opt.pin||qbNewPin();QB.scr='lobby';QB.msg='';
  QB.set=Object.assign({},QB_SET,opt.set||{});QB.set.types=Object.assign({},QB_SET.types,(opt.set||{}).types||{});
  QB.bots=!!opt.bots;QB.players={};const me=qbMe();QB.players[me.id]=Object.assign(me,{score:0,streak:0,on:true});
  if(opt.bots)qbAddBots(opt.bots);
  QB.conn='⏳';qbDraw();sfxWhoosh();
  if(opt.bots){QB.conn='';qbDraw();QB._t=setTimeout(()=>qbStart(),1400);return;}
  await qbWaitCloud();
  QB.net=qbNet(QB.pin,qbOnHost);
  try{await QB.net.ready;await QB.net.track({id:me.id,name:me.name,leo:me.leo,host:1});QB.conn='';}
  catch(e){QB.conn='';QB.msg=T2('Could not connect. Check your internet and try again.','Nie udało się połączyć. Sprawdź internet i spróbuj ponownie.');qbReset(true);}
  qbDraw();
  if(opt.quick)QB._mt=setTimeout(()=>{if(QB.host&&QB.scr==='lobby'&&Object.keys(QB.players).length<2){qbReset();qbQuick();}},9000);}
/* Leo bots: how often they are right and how fast, from the level and the Bots option (easy / normal / hard) */
const QB_BOTS=[['Leo Bot','little'],['Lemur Bot','adult'],['Robo Leo','senior']];
function qbBotAcc(i){const lv=(QB.set||QB_SET).level,base={A0:.55,A1:.6,A2:.65,B1:.7,B2:.72,C1:.75}[lv]||.65,d={easy:-.17,normal:0,hard:.17}[(QB.set||QB_SET).bot]||0;return Math.max(.3,Math.min(.95,base+d-.06*i));}
function qbAddBots(n){for(let i=0;i<n;i++)qbAddBot(true);}
function qbTopicName(s){s=s||QB.set||QB_SET;if(!s.topic||s.topic==='all')return '';const u=qbUnits(s.track,s.level).find(x=>x.id===s.topic);return u?(u.emoji?u.emoji+' ':'')+u.title:'';}
function qbPublicSet(){const s=QB.set;return {track:s.track,level:s.level,n:s.n,sec:s.sec,mode:s.mode||'classic',pu:s.pu!==false,topic:qbTopicName(s),types:s.types};}
function qbPublicPlayers(){return Object.values(QB.players).filter(p=>p.on!==false).map(p=>({id:p.id,name:p.name,leo:p.leo,bot:!!p.bot}));}
function qbSendLobby(){if(QB.net)QB.net.send('lobby',{pin:QB.pin,players:qbPublicPlayers(),set:qbPublicSet(),quick:QB.quick});}
function qbOnHost(e,d){
  if(e==='_sync'){const ids=new Set(d.map(p=>p&&p.id));let ch=false;
    /* a player only counts as gone after presence has shown them once (presence can lag behind their hello) */
    Object.values(QB.players).forEach(p=>{if(p.bot||p.id===QB_ID)return;const on=ids.has(p.id);if(on)p.seen=1;if(!p.seen)return;
      if(!on&&QB.scr==='lobby'){delete QB.players[p.id];ch=true;}else if(p.on!==on){p.on=on;ch=true;}});
    if(ch){qbSendLobby();if(QB.scr==='play'&&QB.phase==='q')qbMaybeClose();qbDraw();}return;}
  if(e==='hello'){if(!d.id)return;
    if(QB.players[d.id]){QB.players[d.id].on=true;qbSendLobby();if(QB.scr!=='lobby')QB.net.send('sorry',{to:d.id,why:'started'});return;}
    if(QB.scr!=='lobby')return QB.net.send('sorry',{to:d.id,why:'started'});
    if(QB.quick&&Object.keys(QB.players).length>=2)return QB.net.send('sorry',{to:d.id,why:'full'});
    if(Object.keys(QB.players).length>=QB_MAXP)return QB.net.send('sorry',{to:d.id,why:'full'});
    QB.players[d.id]={id:d.id,name:QB.quick?qbNick(d.id):(qbCleanName(d.name)||T2('Player','Gracz')),leo:String(d.leo||'kid').slice(0,12),score:0,streak:0,on:true};
    sfxPop();qbSendLobby();qbDraw();
    if(QB.quick&&Object.keys(QB.players).length>=2){clearTimeout(QB._mt);QB._t=setTimeout(()=>qbStart(),2200);}
    return;}
  if(e==='a')qbGotAnswer(d.id,d.i,d.k,d.t,d.pu);}

async function qbJoin(pin,opt){opt=opt||{};pin=String(pin||'').replace(/\D/g,'');
  if(pin.length!==6){QB.msg=T2('The game PIN has 6 numbers.','PIN gry ma 6 cyfr.');qbDraw();return;}
  const name=opt.quick?'x':qbNeedName();if(!name)return;
  qbReset();QB.myName=name;QB.quick=!!opt.quick;QB.host=false;QB.pin=pin;QB.scr='lobby';QB.players={};QB.conn='⏳';QB.joined=false;qbDraw();sfxWhoosh();
  await qbWaitCloud();
  QB.net=qbNet(pin,qbOnPlayer);const me=qbMe();
  try{await QB.net.ready;await QB.net.track({id:me.id,name:me.name,leo:me.leo});}
  catch(e){QB.msg=T2('Could not connect. Check your internet and try again.','Nie udało się połączyć. Sprawdź internet i spróbuj ponownie.');qbReset(true);qbDraw();return;}
  let tries=0;const hello=()=>{if(QB.pin!==pin||QB.joined)return;
    if(tries++>=4){const m=T2(`No game with PIN ${pin}. Check the number with the host.`,`Nie ma gry z PIN-em ${pin}. Sprawdź numer u gospodarza.`);qbReset();QB.msg=m;
      if(opt.quick){qbQuick();return;}qbDraw();return;}
    QB.net.send('hello',me);QB._t2=setTimeout(hello,1500);};
  hello();}
function qbOnPlayer(e,d){
  if(e==='_sync'){const h=d.find(p=>p&&p.host);if(h){QB.sawHost=true;clearTimeout(QB._hl);}
    else if(QB.sawHost&&!QB._hl&&QB.scr!=='end')QB._hl=setTimeout(()=>{QB._hl=null;if(!QB.net||QB.scr==='end')return;
      qbReset();QB.msg=T2('The host left, so the game ended.','Gospodarz wyszedł, więc gra się skończyła.');qbDraw();},5000);
    return;}
  if(e==='sorry'){if(d.to!==QB_ID)return;const q=QB.quick;qbReset();
    if(q){qbQuick();return;}
    QB.msg=d.why==='full'?T2('This game is full.','Ta gra jest pełna.'):T2('This game has already started. Wait for the next one!','Ta gra już się zaczęła. Poczekaj na następną!');qbDraw();return;}
  if(e==='lobby'){const first=!QB.joined;QB.joined=true;QB.conn='';clearTimeout(QB._t2);
    QB.set=d.set;QB.lobby=d.players||[];if(QB.scr!=='lobby'){QB.scr='lobby';QB.cur=null;}
    if(first)sfxPop();qbDraw();return;}
  if(!QB.joined)return;
  if(e==='go'){qbShowGo(d);return;}
  if(e==='q'){qbShowQ(d);return;}
  if(e==='r'){qbShowR(d);return;}
  if(e==='end'){qbShowEnd(d);return;}}

/* ---------- the game (host side) ---------- */
function qbMs(){return Math.round((QB.set.mode==='turbo'?Math.max(5,QB.set.sec/2):QB.set.sec)*1000);}
function qbAlive(p){return p.on!==false&&(!qbSurv()||p.lives>0);}
function qbStart(){if(!QB.host||QB.scr!=='lobby')return;
  if(Object.keys(QB.players).length<2){QB.msg=T2('Wait for at least one more player — or add a Leo bot.','Poczekaj na jeszcze jednego gracza albo dodaj bota Leo.');qbDraw();return;}
  const s=QB.set;QB.qs=qbQuestions(s);if(QB.qs.length<3){QB.msg=T2('Not enough words for this level yet.','Na tym poziomie nie ma jeszcze dość słów.');qbDraw();return;}
  Object.values(QB.players).forEach(p=>{p.score=0;p.streak=0;p.lives=3;p.right=0;p.best=0;});
  QB.gid=QB.pin+'-'+Date.now().toString(36);QB.msg='';
  const go={gid:QB.gid,n:QB.qs.length,set:Object.assign(qbPublicSet(),{n:QB.qs.length}),humans:Object.values(QB.players).filter(p=>!p.bot).length};
  if(QB.net)QB.net.send('go',go);qbShowGo(go);
  QB._t=setTimeout(()=>qbAsk(0),3400);}
function qbAsk(i){if(!QB.host)return;const q=QB.qs[i];if(!q){qbFinish();return;}
  QB.ans={};const d={i,n:QB.qs.length,kind:q.kind,q:q.q,em:q.em,opts:q.opts,ms:qbMs(),x:q.x,say:q.kind==='listen'?q.say:''};
  if(QB.net)QB.net.send('q',d);qbShowQ(d);
  (QB._bt||[]).forEach(clearTimeout);QB._bt=[];
  const hard=QB.set.bot==='hard',lis=q.kind==='listen'?1200:0;
  Object.values(QB.players).filter(p=>p.bot&&qbAlive(p)).forEach(p=>{const t=Math.min(d.ms-300,Math.max(900,lis+Math.round(d.ms*((hard?.05:.08)+Math.random()*(hard?.18:.26))))),ok=Math.random()<p.acc;
    const k=ok?q.c:((q.c+1+Math.floor(Math.random()*(q.opts.length-1)))%q.opts.length);QB._bt.push(setTimeout(()=>qbGotAnswer(p.id,i,k,t),t));});
  clearTimeout(QB._t);QB._t=setTimeout(()=>qbClose(i),d.ms+700);}
function qbGotAnswer(id,i,k,t,pu){if(!QB.host||!QB.cur||QB.cur.i!==i||QB.phase!=='q'||!QB.players[id]||QB.ans[id]||!qbAlive(QB.players[id]))return;
  const p=QB.players[id],P=p.pu||(p.pu={dbl:1,sh:1});let use='';
  if(QB.set.pu!==false&&(pu==='dbl'||pu==='sh')&&P[pu]>0){P[pu]--;use=pu;}
  QB.ans[id]={k:+k,t:Math.max(0,Math.min(+t||0,qbMs())),pu:use};qbDraw('count');qbMaybeClose();}
function qbMaybeClose(){const on=Object.values(QB.players).filter(qbAlive);if(on.every(p=>QB.ans[p.id])){clearTimeout(QB._t);QB._t=setTimeout(()=>qbClose(QB.cur.i),450);}}
function qbClose(i){if(!QB.host||!QB.cur||QB.cur.i!==i||QB.phase!=='q')return;const q=QB.qs[i],ms=qbMs(),res={},sv=qbSurv();
  Object.values(QB.players).forEach(p=>{if(sv&&p.lives<=0){res[p.id]=[0,0,-1,0,'',0,0,1];return;}
    const a=QB.ans[p.id],ok=!!a&&a.k===q.c,pu=a?a.pu:'',P=qbPointsParts(ok,a?a.t:ms,ms,p.streak,QB.set.mode,pu==='dbl');
    if(ok){p.streak++;p.right=(p.right||0)+1;}else if(pu!=='sh'){p.streak=0;if(sv)p.lives=Math.max(0,p.lives-1);}
    p.best=Math.max(p.best||0,p.streak);p.score+=P.pts;
    res[p.id]=[ok?1:0,P.pts,a?a.k:-1,p.lives,pu,P.sp,P.st,0];});
  const alive=Object.values(QB.players).filter(p=>p.on!==false&&(!sv||p.lives>0)).length;
  const over=sv&&(alive===0||(alive<=1&&Object.values(QB.players).filter(p=>p.on!==false).length>=2));
  const d={i,c:q.c,say:q.say||'',res,board:qbBoard(),over};if(QB.net)QB.net.send('r',d);qbShowR(d);
  QB._t=setTimeout(()=>i+1<QB.qs.length&&!over?qbAsk(i+1):qbFinish(),QB_REV);}
function qbFinish(){const d={gid:QB.gid,board:qbBoard(),humans:Object.values(QB.players).filter(p=>!p.bot).length};if(QB.net)QB.net.send('end',d);qbShowEnd(d);}
function qbAgain(){if(!QB.host)return;clearTimeout(QB._t);QB.scr='lobby';QB.cur=null;QB.phase=null;
  Object.keys(QB.players).forEach(k=>{if(QB.players[k].on===false)delete QB.players[k];else QB.players[k].pu=null;});qbSendLobby();qbDraw();
  if(QB.bots)QB._t=setTimeout(()=>qbStart(),1200);}

/* ---------- the game (what everybody sees) ---------- */
function qbShowGo(d){QB.scr='play';QB.phase='go';QB.set=d.set;QB.gid=d.gid;QB.cur=null;QB.last=null;QB.board=[];QB.go=Date.now();
  QB.pu={ff:1,dbl:1,sh:1};QB.me={right:0,fast:0,best:0,run:0,lives:3};QB.race={};qbDraw();sfxWhoosh();
  [0,1,2].forEach(i=>setTimeout(()=>{if(QB.phase==='go'){qbDraw();sfxPop();}},i*1000+30));}
function qbMyLives(){const m=(QB.board||[]).find(p=>p.id===QB_ID);return m&&m.lives!=null?m.lives:(QB.me?QB.me.lives:3);}
function qbOut(){return QB.set&&QB.set.mode==='survival'&&QB.board&&QB.board.length&&qbMyLives()<=0;}
function qbShowQ(d){QB.scr='play';QB.phase='q';QB.cur=Object.assign({},d,{t0:performance.now(),mine:-1,arm:'',ff:false});QB._fresh=true;QB.last=null;QB.res=null;
  if(qbOut())QB.cur.mine=-3;
  clearInterval(QB._tick);QB._tick=setInterval(qbTick,100);qbDraw();sfxWhoosh();
  if(d.kind==='listen'&&d.say)setTimeout(()=>{if(QB.cur&&QB.cur.i===d.i&&QB.phase==='q')qbHear();},450);}
function qbHear(){const c=QB.cur;if(c&&c.say&&typeof speak==='function'){speak(c.say);const b=document.getElementById('qbHear');if(b){b.classList.remove('ping');void b.offsetWidth;b.classList.add('ping');}}}
function qbTick(){if(QB.phase!=='q'||!QB.cur){clearInterval(QB._tick);return;}
  const left=Math.max(0,QB.cur.ms-(performance.now()-QB.cur.t0)),f=left/QB.cur.ms;
  const b=document.getElementById('qbBar'),s=document.getElementById('qbSec');
  if(b){b.style.width=(f*100)+'%';b.classList.toggle('low',f<.3);}if(s)s.textContent=Math.ceil(left/1000);
  if(left<=0){clearInterval(QB._tick);if(QB.cur.mine===-1){QB.cur.mine=-2;qbDraw();}}}
/* power-ups: 50:50 works at once; Double and Shield are switched on first and go with the answer */
function qbUsePu(k){const c=QB.cur;if(!c||QB.phase!=='q'||c.mine!==-1||!QB.set.pu||!QB.pu||!(QB.pu[k]>0))return;
  if(k==='ff'){if(c.ff)return;QB.pu.ff--;c.ff=true;sfxPop();qbDraw();return;}
  c.arm=c.arm===k?'':k;sfxPop();qbDraw();}
function qbPick(k){const c=QB.cur;if(!c||QB.phase!=='q'||c.mine!==-1)return;if(c.ff&&(c.x||[]).includes(k))return;const t=Math.round(performance.now()-c.t0);if(t>c.ms)return;
  c.mine=k;c.took=t;sfxPop();const pu=c.arm||'';if(pu&&QB.pu[pu]>0)QB.pu[pu]--;c.used=pu;
  if(QB.host)qbGotAnswer(QB_ID,c.i,k,t,pu);else if(QB.net)QB.net.send('a',{id:QB_ID,i:c.i,k,t,pu});
  qbDraw();}
function qbShowR(d){clearInterval(QB._tick);QB.phase='r';QB.res=d;QB.prevBoard=QB.board||[];QB.board=d.board||[];
  const r=d.res&&d.res[QB_ID];QB.last=r?{ok:!!r[0],pts:r[1],k:r[2],lives:r[3],pu:r[4],sp:r[5],st:r[6],out:!!r[7]}:{ok:false,pts:0,k:-1};
  if(QB.cur&&QB.cur.mine<0&&r&&r[2]>=0)QB.cur.mine=r[2];
  const M=QB.me||(QB.me={right:0,fast:0,best:0,run:0,lives:3});
  if(!QB.last.out){if(QB.last.ok){M.right++;M.run++;M.best=Math.max(M.best,M.run);if(QB.cur&&QB.cur.took!=null&&(!M.fast||QB.cur.took<M.fast))M.fast=QB.cur.took;}
    else if(QB.last.pu!=='sh')M.run=0;}
  const lostHeart=QB.set&&QB.set.mode==='survival'&&!QB.last.ok&&!QB.last.out&&QB.last.pu!=='sh';
  qbDraw();if(QB.last.out){}else if(QB.last.ok){sfxCorrect();}else{sfxWrong();}
  if(lostHeart&&navigator.vibrate)try{navigator.vibrate(120);}catch(e){}
  if(d.say&&typeof speak==='function'&&(QB.last.ok||(QB.cur&&QB.cur.kind==='listen')))setTimeout(()=>{if(QB.phase==='r')speak(d.say);},350);}
function qbShowEnd(d){clearInterval(QB._tick);QB.scr='end';QB.phase=null;QB.board=d.board||QB.board||[];QB.cur=null;
  const rk=qbRank(QB.board,QB_ID),humans=d.humans||1;QB.place=rk;
  /* coins: 6 rewarded games a day; real players pay more than bots */
  let got=0;try{const day=localDay(),w=W(),done=Object.keys(w.e).filter(k=>k.indexOf('qb:'+day+':')===0).length;
    const mine=QB.board.find(p=>p.id===QB_ID),last=rk>=QB.board.length,place=mine&&mine.score>0&&!last?rk:0;
    if(done<6){const n=humans>=2?(10+(place===1?20:place===2?10:place===3?5:0)):(5+(place===1?5:0));got=shopEarn(n,'qb:'+day+':'+d.gid);}}catch(e){}
  QB.coins=got;qbDraw();
  if(rk===1){sfxBigWin();if(typeof burstConfetti==='function')burstConfetti();}else sfxCorrect();}

/* ---------- quick match ---------- */
async function qbQuick(){qbReset(true);QB.scr='match';QB.quick=true;QB.mt0=Date.now();qbDraw();sfxWhoosh();
  await qbWaitCloud();if(QB.scr!=='match')return;
  const me=qbMe(),lv=QB_SET.track+'-'+QB_SET.level;
  QB.mnet=qbNet('match',(e,d)=>{
    if(e==='_sync'){QB.mlist=d.filter(p=>p&&p.id&&p.w).sort((a,b)=>a.w-b.w||String(a.id).localeCompare(String(b.id)));qbMatchPair();qbDraw('match');return;}
    if(e==='inv'&&d.to===QB_ID&&QB.scr==='match'&&!QB.inviting){const pin=d.pin;clearTimeout(QB._mt);QB.mnet.close();QB.mnet=null;qbJoin(pin,{quick:true});}});
  try{await QB.mnet.ready;await QB.mnet.track({id:me.id,leo:me.leo,lv,w:Date.now()});}
  catch(e){QB.msg=T2('Could not connect. Check your internet and try again.','Nie udało się połączyć. Sprawdź internet i spróbuj ponownie.');qbReset(true);qbDraw();return;}
  const tick=()=>{if(QB.scr!=='match')return;const s=Math.floor((Date.now()-QB.mt0)/1000),el=document.getElementById('qbMs');
    if(el&&s!==15)el.textContent=s;else qbDraw('match');QB._mt=setTimeout(tick,1000);};tick();}
function qbMatchPair(){if(QB.scr!=='match'||QB.inviting)return;const L=QB.mlist||[],i=L.findIndex(p=>p.id===QB_ID);if(i<0||i%2||!L[i+1])return;
  const o=L[i+1],mine=QB_SET.track+'-'+QB_SET.level,[t2,l2]=String(o.lv||mine).split('-');
  /* the easier of the two levels; Kids questions if either player is a kid */
  const track=QB_SET.track==='kids'||t2==='kids'?'kids':'adults',all=QB_LEVELS[track];
  const a=all.indexOf(QB_SET.level),b=all.indexOf(l2);const level=all[Math.max(0,Math.min(a<0?0:a,b<0?0:b))];
  const pin=qbNewPin();QB.inviting=true;QB.mnet.send('inv',{to:o.id,pin});
  setTimeout(()=>{if(QB.scr!=='match')return;clearTimeout(QB._mt);if(QB.mnet){QB.mnet.close();QB.mnet=null;}
    qbHost({quick:true,pin,set:{track,level,n:10,sec:15,mode:'classic',topic:'all',pu:true,types:{pic:true,tr:true,spell:true,listen:true,quiz:true}}});},400);}
function qbBotGame(){const s=Object.assign({},QB_SET);qbReset();qbHost({quick:true,bots:QB_SET.nb||2,set:s});}

/* ---------- screens ---------- */
function qbLeoImg(k,cls){try{return frLeoImg(k,cls);}catch(e){return '<span class="fr-leo">🐒</span>';}}
function qbLeoFull(k){try{return frLeoFull(k);}catch(e){return '';}}
function qbLvlLabel(s){s=s||QB_SET;return (s.track==='kids'?T2('Kids','Dzieci'):T2('Teens & Adults','Młodzież i dorośli'))+' · '+s.level;}
/* line icons for the main page (one stroke style, coloured by the text around them) */
const QB_IC={bolt:'<path d="M13 2 4.5 13.5H11L10 22l9-12h-6.5z"/>',pin:'<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7.5 12h.01M12 12h.01M16.5 12h.01"/>',
  flag:'<path d="M5 22V3M5 4h13l-2.5 4.5L18 13H5"/>',cup:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3.5 3.5 0 0 0 3.5 4M17 6h3a3.5 3.5 0 0 1-3.5 4"/>',
  heart:'<path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4C20.5 15.6 12 20.5 12 20.5z"/>',
  down:'<path d="m6 9 6 6 6-6"/>',tick:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>'};
const qbIc=k=>`<svg class="qh-ic" viewBox="0 0 24 24" aria-hidden="true">${QB_IC[k]}</svg>`;
/* one row of choices with a gold-on-navy thumb that glides to the chosen one */
function qbSeg(key,opts,label){const i=Math.max(0,opts.findIndex(o=>String(o[0])===qbGet(key)));
  return `<div class="qh-seg" data-k="${key}" role="group" aria-label="${_qe(label)}" style="--n:${opts.length};--i:${i}"><span class="qh-thumb"></span>${opts.map((o,j)=>
    `<button type="button" data-v="${o[0]}" class="${i===j?'on':''}" aria-pressed="${i===j}" onclick="qbSet('${key}','${o[0]}')">${o[1]}</button>`).join('')}</div>`;}
function qbGet(k){const s=QB_SET;return String(k==='nb'?s.nb||2:k==='bot'?s.bot||'normal':k==='pu'?(s.pu!==false?'on':'off'):k==='vs'?s.vs||'bots':s[k]);}
const qbLevelSeg=()=>qbSeg('level',QB_LEVELS[QB_SET.track].map(l=>[l,l]),T2('Level','Poziom'));
function qbTopicOpts(){const s=QB_SET,units=qbUnits(s.track,s.level);if(s.topic!=='all'&&!units.some(u=>u.id===s.topic))s.topic='all';
  return `<option value="all">${T2('All topics','Wszystkie tematy')}</option>`+units.map(u=>`<option value="${_qe(u.id)}" ${s.topic===u.id?'selected':''}>${_qe(u.title)}</option>`).join('');}
function qbSumTxt(){const s=QB_SET,u=s.topic!=='all'&&qbUnits(s.track,s.level).find(x=>x.id===s.topic);
  return [T2(`${s.n} questions`,`${s.n} pytań`),(s.mode==='turbo'?Math.max(5,s.sec/2):s.sec)+' s',u?u.title:T2('all topics','wszystkie tematy'),s.pu!==false?T2('power-ups','bonusy'):''].filter(Boolean).join(' · ');}
function qbGoTxt(){return qbGet('vs')==='bots'?T2('Start the race','Zacznij wyścig'):T2('Create a game','Utwórz grę');}
function qbVsNote(){return qbGet('vs')==='bots'?T2('Starts straight away.','Zaczyna się od razu.'):T2('You get a PIN to share. Up to 40 players.','Dostaniesz PIN do wysłania. Do 40 graczy.');}
const qbModeTxt=()=>{const m=QB_MODES[QB_SET.mode];return T2(m[3],m[4]);};
function qbSetupHtml(){const s=QB_SET,L=(en,pl)=>`<small>${T2(en,pl)}</small>`,ic={classic:'cup',survival:'heart',turbo:'bolt'},bots=qbGet('vs')==='bots',more=!!QB_SET.more;
  return `<div class="qh-row two"><div>${L('Who do you race?','Z kim się ścigasz?')}${qbSeg('vs',[['bots',T2('Leo bots','Boty Leo')],['friends',T2('Friends or class','Znajomi lub klasa')]],T2('Who do you race?','Z kim się ścigasz?'))}</div>
      <div class="qh-botbox ${bots?'':'off'}" id="qhBots"><div>${L('Bots','Boty')}${qbSeg('nb',[[1,1],[2,2],[3,3]],T2('Number of bots','Liczba botów'))}</div>
        <div>${L('How good are they?','Jak dobrze grają?')}${qbSeg('bot',[['easy',T2('Easy','Łatwe')],['normal',T2('Normal','Średnie')],['hard',T2('Hard','Trudne')]],T2('Bot strength','Siła botów'))}</div></div></div>
    <div class="qh-row">${L('Game mode','Tryb gry')}<div class="qh-modes" data-k="mode">${Object.keys(QB_MODES).map(k=>{const m=QB_MODES[k],on=s.mode===k;
      return `<button type="button" data-v="${k}" class="qh-mode ${on?'on':''}" aria-pressed="${on}" onclick="qbSet('mode','${k}')"><span class="qh-badge">${qbIc(ic[k])}</span><span class="qh-mt"><b>${T2(m[1],m[2])}</b><em>${T2(m[3],m[4])}</em></span></button>`;}).join('')}</div><p class="qh-md" id="qhMd">${qbModeTxt()}</p></div>
    <div class="qh-row two"><div>${L('Course','Kurs')}${qbSeg('track',[['kids',T2('Kids','Dzieci')],['adults',T2('Teens & Adults','Młodzież i dorośli')]],T2('Course','Kurs'))}</div>
      <div>${L('Level','Poziom')}<div id="qhLevels">${qbLevelSeg()}</div></div></div>
    <button type="button" class="qh-more" id="qhMore" aria-expanded="${more}" aria-controls="qhFold" onclick="qbMore()"><b>${T2('More options','Więcej opcji')}</b><span id="qhSum">${_qe(qbSumTxt())}</span>${qbIc('down')}</button>
    <div class="qh-fold ${more?'open':''}" id="qhFold"><div><div class="qh-foldin">
      <div class="qh-row two"><div>${L('Questions','Pytania')}${qbSeg('n',[5,10,15,20,30].map(n=>[n,n]),T2('Questions','Pytania'))}</div>
        <div>${L('Seconds for each question','Sekundy na pytanie')}${qbSeg('sec',[10,15,20,30].map(n=>[n,n]),T2('Seconds for each question','Sekundy na pytanie'))}</div></div>
      <div class="qh-row two"><div>${L('Topic','Temat')}<div class="qh-selbox"><select class="qh-sel" id="qhTopic" aria-label="${T2('Topic','Temat')}" onchange="qbSet('topic',this.value)">${qbTopicOpts()}</select>${qbIc('down')}</div></div>
        <div>${L('Power-ups: 50:50, Double, Shield','Bonusy: 50:50, Podwójne, Tarcza')}${qbSeg('pu',[['on',T2('On','Włączone')],['off',T2('Off','Wyłączone')]],T2('Power-ups','Bonusy'))}</div></div>
      <div class="qh-row">${L('Question types','Rodzaje pytań')}<div class="qh-types">${QB_TYPES.map(t=>{const on=s.types[t[0]]!==false;
        return `<button type="button" data-t="${t[0]}" class="qh-type ${on?'on':''}" aria-pressed="${on}" onclick="qbToggleType('${t[0]}')"><i>${qbIc('tick')}</i>${T2(t[2],t[3])}</button>`;}).join('')}</div></div>
    </div></div></div>`;}
/* a tap on an option changes only what it has to, so the thumb can glide and nothing blinks */
function qbSet(k,v){const s=QB_SET,was=qbGet(k);if(was===String(v))return;
  if(k==='n'||k==='sec'||k==='nb')s[k]=+v;else if(k==='pu')s.pu=v==='on';else s[k]=v;
  if(k==='track'){if(!QB_LEVELS[v].includes(s.level))s.level=QB_LEVELS[v][QB_LEVELS[v].length-1];s.topic='all';}
  if(k==='level')s.topic='all';
  qbSaveSet();sfxPop();qbSyncSet(k);}
function qbToggleType(t){const T=QB_SET.types,on=QB_TYPES.filter(x=>T[x[0]]!==false).length;if(T[t]!==false&&on<=1){_comboToastText(T2('Keep at least one question type','Zostaw co najmniej jeden rodzaj pytań'));return;}
  T[t]=T[t]===false;qbSaveSet();sfxPop();qbSyncSet('types');}
function qbMore(){QB_SET.more=!QB_SET.more;qbSaveSet();const f=document.getElementById('qhFold'),b=document.getElementById('qhMore');if(f)f.classList.toggle('open',QB_SET.more);if(b)b.setAttribute('aria-expanded',QB_SET.more);}
function qbSyncSet(k){const st=document.getElementById('qbStage'),$i=id=>document.getElementById(id);if(!st||QB.scr!=='home')return;
  if(k==='track')$i('qhLevels').innerHTML=qbLevelSeg();
  if(k==='track'||k==='level')$i('qhTopic').innerHTML=qbTopicOpts();
  st.querySelectorAll(`[data-k="${k}"]`).forEach(g=>{[...g.querySelectorAll('[data-v]')].forEach((b,i)=>{const on=b.dataset.v===qbGet(k);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on)g.style.setProperty('--i',i);});});
  if(k==='types')st.querySelectorAll('[data-t]').forEach(b=>{const on=QB_SET.types[b.dataset.t]!==false;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
  if(k==='vs'){$i('qhBots').classList.toggle('off',qbGet('vs')!=='bots');$i('qhGo').textContent=qbGoTxt();$i('qhVs').textContent=qbVsNote();$i('qhVs').classList.toggle('bots',qbGet('vs')==='bots');}
  if(k==='mode')$i('qhMd').textContent=qbModeTxt();
  $i('qhSum').textContent=qbSumTxt();$i('qhQl').textContent=qbLvlLabel();}
function qbGo(){if(qbGet('vs')==='bots')qbBotGame();else qbHost();}
function qbKeepName(){const i=document.getElementById('qbName');if(i)QB._typed=i.value;const p=document.getElementById('qbPin');if(p)QB._pin=p.value;}
function qbHomeHtml(){
  const nm=QB._typed!=null?QB._typed:qbName(),pin=QB._pin!=null?QB._pin:(QB.joinPin||''),my=qbMyLeo();
  const test=!(typeof cloudOn==='function'&&cloudOn()),pals=['kid','adult','little'].filter(k=>k!==my&&!(k==='kid'&&my==='teen')).slice(0,2);
  return `<div class="qh">
    <section class="qh-hero"><div class="qh-txt"><small class="qh-eye">${T2('Live quiz','Quiz na żywo')}</small><h1>${T2('Leo Race','Wyścig Leo')}</h1>
      <p>${T2('Everyone gets the same question. The faster you answer correctly, the further your Leo runs.','Wszyscy dostają to samo pytanie. Im szybciej odpowiesz dobrze, tym dalej pobiegnie twój Leo.')}</p>
      <label class="qh-name" for="qbName">${qbLeoImg(my,'sm')}<span><small>${T2('You race as','Ścigasz się jako')}</small><input id="qbName" maxlength="16" value="${_qe(nm)}" placeholder="${T2('Type your name','Wpisz swoje imię')}" autocomplete="off" spellcheck="false"></span>${qbIc('pen')}</label></div>
      <div class="qh-art" aria-hidden="true"><span class="qh-l">${qbLeoFull(pals[0])}</span><span class="qh-l me">${qbLeoFull(my)}</span><span class="qh-l">${qbLeoFull(pals[1])}</span></div><i class="qh-line" aria-hidden="true"></i></section>
    ${QB.msg?`<p class="qb-msg qh-msg" role="alert">${_qe(QB.msg)}</p>`:''}
    <div class="qh-two">
      <section class="qh-card"><div class="qh-ch"><span class="qh-badge">${qbIc('bolt')}</span><div><h2>${T2('Quick match','Szybki mecz')}</h2><p>${T2('One to one with another learner. They only see a nickname.','Jeden na jeden z innym uczniem. Widać tylko pseudonim.')}</p></div></div>
        <div class="qh-act"><span class="qh-lv" id="qhQl">${qbLvlLabel()}</span><button class="btn btn-gold" onclick="qbQuick()">${T2('Find a player','Znajdź gracza')}</button></div></section>
      <section class="qh-card"><div class="qh-ch"><span class="qh-badge">${qbIc('pin')}</span><div><h2>${T2('Join with a PIN','Dołącz z PIN-em')}</h2><p>${T2('Got a PIN from a friend or your teacher? Type it here.','Masz PIN od znajomego lub nauczyciela? Wpisz go tutaj.')}</p></div></div>
        <div class="qh-act"><input id="qbPin" class="qh-pin" inputmode="numeric" maxlength="7" placeholder="123 456" aria-label="PIN" value="${_qe(pin)}" autocomplete="off" onkeydown="if(event.key==='Enter')qbJoin(this.value)"><button class="btn btn-gold" onclick="qbJoin(document.getElementById('qbPin').value)">${T2('Join','Dołącz')}</button></div></section>
    </div>
    <section class="qh-card qh-setup"><div class="qh-ch"><span class="qh-badge">${qbIc('flag')}</span><div><h2>${T2('Set up your own race','Ustaw własny wyścig')}</h2><p>${T2('Practise with Leo bots, or invite friends or a whole class.','Poćwicz z botami Leo albo zaproś znajomych lub całą klasę.')}</p></div></div>
      ${qbSetupHtml()}
      <div class="qh-foot"><p id="qhVs" class="${qbGet('vs')==='bots'?'bots':''}">${qbVsNote()}</p><button class="btn btn-gold" id="qhGo" onclick="qbGo()">${qbGoTxt()}</button></div></section>
    <p class="qh-note">${T2('Win up to 30 coins a race, in up to 6 races a day.','Do 30 monet za wyścig, w maksymalnie 6 wyścigach dziennie.')}${test?'<br>'+T2('Test copy: open this page in two tabs to play against yourself.','Wersja testowa: otwórz tę stronę w dwóch kartach, by zagrać z samym sobą.'):''}</p></div>`;}
function qbPlayersHtml(list){return `<div class="qb-players">${list.map(p=>`<div class="qb-pl ${p.id===QB_ID?'me':''}">${qbLeoImg(p.leo,'sm')}<b>${_qe(p.name)}</b>${p.bot?'<small>🤖</small>':''}${p.id===QB_ID?`<small>${T2('you','ty')}</small>`:''}</div>`).join('')}</div>`;}
function qbFmtPin(p){p=String(p||'');return p.slice(0,3)+' '+p.slice(3);}
function qbLobbyHtml(){const list=QB.host?qbPublicPlayers():(QB.lobby||[]),n=list.length;
  if(QB.conn)return `<div class="panel qb-lobby"><div class="qb-wait">⏳ ${QB.host?T2('Making your game…','Tworzę grę…'):T2('Joining the game…','Dołączam do gry…')}</div>
    <button class="btn secondary" onclick="qbLeave()">${T2('Cancel','Anuluj')}</button></div>`;
  if(QB.quick)return `<div class="panel qb-lobby">${zoneTag(T2('QUICK MATCH','SZYBKI MECZ'))}<h2 class="title">${n>=2?T2('Player found!','Mamy gracza!'):T2('Connecting…','Łączę…')} ⚡</h2>
    ${qbPlayersHtml(list)}<p class="sub">${T2('The race starts in a moment…','Wyścig zaraz się zacznie…')}</p><button class="btn secondary" onclick="qbLeave()">${T2('Leave','Wyjdź')}</button></div>`;
  const s=QB.set||QB_SET;
  let h=`<div class="panel qb-lobby">${zoneTag(QB.host?T2('YOUR GAME','TWOJA GRA'):T2('WAITING ROOM','POCZEKALNIA'))}`;
  if(QB.host)h+=`<p class="sub">${T2('Players join on leogrow.netlify.app → Leo Race → Join with a PIN:','Gracze dołączają na leogrow.netlify.app → Wyścig Leo → Dołącz z PIN-em:')}</p>
    <div class="qb-bigpin" onclick="qbCopy('${QB.pin}')">${qbFmtPin(QB.pin)}</div>
    <div class="fr-btns"><button class="btn btn-gold" onclick="qbShare()">📨 ${T2('Send invite link','Wyślij zaproszenie')}</button><button class="btn secondary" onclick="qbCopy('${QB.pin}')">📋 ${T2('Copy PIN','Kopiuj PIN')}</button></div>`;
  else h+=`<h2 class="title">${T2("You're in!","Jesteś w grze!")} 🎉</h2><p class="sub">${T2('Waiting for the host to start the game…','Czekamy, aż gospodarz zacznie grę…')}</p><div class="qb-pinsm">PIN ${qbFmtPin(QB.pin)}</div>`;
  const M=QB_MODES[s.mode||'classic'];
  h+=`<div class="qb-info"><span class="qb-modepill m-${s.mode||'classic'}">${M[0]} ${T2(M[1],M[2])}</span><span>📚 ${qbLvlLabel(s)}</span>${(QB.host?qbTopicName(s):s.topic)?`<span>🏷️ ${_qe(QB.host?qbTopicName(s):s.topic)}</span>`:''}<span>❓ ${s.n} ${T2('questions','pytań')}</span><span>⏱️ ${s.mode==='turbo'?Math.max(5,s.sec/2):s.sec}s</span>${s.pu!==false?'<span>✨ '+T2('Power-ups','Bonusy')+'</span>':''}</div>
    <h3 class="qb-h3">${T2('Players','Gracze')} · ${n}</h3>${qbPlayersHtml(list)}`;
  if(QB.msg)h+=`<p class="qb-msg">${_qe(QB.msg)}</p>`;
  if(QB.host)h+=`<div class="fr-btns qb-start"><button class="btn btn-gold big" onclick="qbStart()" ${n<2?'disabled':''}>▶ ${T2('Start the race','Zacznij wyścig')}</button>
    ${n<4?`<button class="btn secondary" onclick="qbAddBot()">🤖 ${T2('Add a Leo bot','Dodaj bota Leo')}</button>`:''}<button class="btn secondary" onclick="qbLeave()">${T2('Close game','Zamknij grę')}</button></div>
    ${n<2?`<p class="fr-note">${T2('You need at least 2 players.','Potrzeba co najmniej 2 graczy.')}</p>`:''}`;
  else h+=`<button class="btn secondary" onclick="qbLeave()">${T2('Leave','Wyjdź')}</button>`;
  return h+`</div>`;}
function qbAddBot(quiet){if(!QB.host||QB.scr!=='lobby')return;const n=Object.values(QB.players).filter(p=>p.bot).length;if(n>=3)return;
  const [nm,leo]=QB_BOTS[n],id='bot'+n;QB.players[id]={id,name:nm,leo,score:0,streak:0,on:true,bot:true,acc:qbBotAcc(n)};if(quiet)return;sfxPop();qbSendLobby();qbDraw();}
function qbMatchHtml(){const s=Math.floor((Date.now()-(QB.mt0||Date.now()))/1000),others=(QB.mlist||[]).filter(p=>p.id!==QB_ID).length;
  return `<div class="panel qb-lobby qb-match">${zoneTag(T2('QUICK MATCH','SZYBKI MECZ'))}
    <div class="qb-radar"><span></span><span></span>${qbLeoImg(qbMyLeo(),'big')}</div>
    <h2 class="title">${T2('Looking for a player…','Szukam gracza…')}</h2>
    <p class="sub">${T2('You play as','Grasz jako')} <b>${_qe(qbNick(QB_ID))}</b> · <span id="qbMs">${s}</span>s${others?' · '+T2(`${others} waiting`,`czeka: ${others}`):''}</p>
    ${s>=15?`<p class="qb-msg soft">${T2('Nobody is free right now. Keep waiting, or practise against Leo bots.','Nikt teraz nie czeka. Poczekaj dalej albo poćwicz z botami Leo.')}</p><button class="btn btn-gold" onclick="qbBotGame()">🤖 ${T2('Play against Leo bots','Zagraj z botami Leo')}</button>`:''}
    <button class="btn secondary" onclick="qbLeave()">${T2('Cancel','Anuluj')}</button></div>`;}
function qbHearts(n){n=Math.max(0,n|0);return `<span class="qb-hearts">${[0,1,2].map(i=>`<i class="${i<n?'':'lost'}">${i<n?'❤️':'🤍'}</i>`).join('')}</span>`;}
function qbTopHtml(){const c=QB.cur,n=c?c.n:(QB.set&&QB.set.n)||0,me=(QB.board||[]).find(p=>p.id===QB_ID),sv=QB.set&&QB.set.mode==='survival';
  const M=QB_MODES[(QB.set&&QB.set.mode)||'classic'];
  return `<div class="qb-top"><span class="qb-modepill sm m-${(QB.set&&QB.set.mode)||'classic'}">${M[0]}</span><span class="qb-qn">${c?T2(`Question ${c.i+1} of ${n}`,`Pytanie ${c.i+1} z ${n}`):''}</span>
    ${sv?qbHearts(qbMyLives()):''}<span class="qb-myscore">⭐ ${me?me.score:0}</span><button class="qb-x" title="${T2('Leave the game','Wyjdź z gry')}" onclick="qbLeave()">✕</button></div>
    ${c?`<div class="qb-dots">${Array.from({length:n},(_,i)=>`<i class="${i<c.i?'done':i===c.i?'now':''}"></i>`).join('')}</div>`:''}`;}
function qbBoardHtml(board,max){board=board||[];const top=board.slice(0,max||5),me=board.find(p=>p.id===QB_ID);if(me&&!top.includes(me))top.push(me);
  const best=Math.max(1,...board.map(p=>p.score)),sv=QB.set&&QB.set.mode==='survival';
  return `<div class="qb-board">${top.map(p=>{const rk=qbRank(board,p.id);return `<div class="qb-row ${p.id===QB_ID?'me':''} ${p.on===false||(sv&&p.lives<=0)?'gone':''}"><span class="qb-rk">${rk<=3&&p.score>0?['🥇','🥈','🥉'][rk-1]:rk}</span>${qbLeoImg(p.leo,'sm')}
    <div class="qb-mid"><b>${_qe(p.name)}${p.streak>=2?` <small>🔥${p.streak}</small>`:''}${sv?' '+qbHearts(p.lives):''}</b><div class="fr-bar"><i style="width:${p.score/best*100}%"></i></div></div><span class="qb-pts">${p.score}</span></div>`;}).join('')}</div>`;}
/* the Leo race: every player's Leo runs along a track, the leader near the flag */
function qbRaceHtml(board){board=board||[];const top=board.slice(0,5),me=board.find(p=>p.id===QB_ID);if(me&&!top.includes(me))top.push(me);
  const best=Math.max(1,...board.map(p=>p.score)),sv=QB.set&&QB.set.mode==='survival',R=QB.race||(QB.race={});
  const h=`<div class="qb-race">${top.map(p=>{const to=p.score?4+p.score/best*80:2,from=R[p.id]!=null?R[p.id]:2;R[p.id]=to;const rk=qbRank(board,p.id),out=sv&&p.lives<=0;
    return `<div class="qb-lane ${p.id===QB_ID?'me':''} ${out?'out':''}"><span class="qb-lane-rk">${rk<=3&&p.score>0?['🥇','🥈','🥉'][rk-1]:rk}</span>
      <div class="qb-track"><span class="qb-flag">🏁</span><div class="qb-runner" style="--a:${from}%;--b:${to}%">${qbLeoImg(p.leo,'sm')}${out?'<em class="qb-zz">💤</em>':p.streak>=3?'<em class="qb-fire">🔥</em>':''}</div></div>
      <div class="qb-lane-txt"><b>${_qe(p.name)}${p.id===QB_ID?` <small>(${T2('you','ty')})</small>`:''}</b><span>${sv?qbHearts(p.lives):''}<i>${p.score}</i></span></div></div>`;}).join('')}</div>`;
  return h;}
const QB_LET=['A','B','C','D'];
function qbPuBar(c){if(!QB.set||QB.set.pu===false||!QB.pu)return '';const can=c.mine===-1;
  return `<div class="qb-pubar">${QB_PU.map(p=>{const left=QB.pu[p[0]]>0,on=p[0]==='ff'?c.ff:c.arm===p[0];
    return `<button class="qb-pu pu-${p[0]} ${on?'on':''} ${!left&&!on?'used':''}" onclick="qbUsePu('${p[0]}')" ${!can||(!left&&!on)||(p[0]==='ff'&&c.ff)?'disabled':''} title="${T2(p[3],p[4])}"><span>${p[1]}</span><b>${p[0]==='dbl'?T2('Double','Podwójne'):p[0]==='sh'?T2('Shield','Tarcza'):p[2]}</b></button>`;}).join('')}</div>`;}
function qbPlayHtml(){
  if(QB.phase==='go'){const left=Math.max(1,3-Math.floor((Date.now()-QB.go)/1000)),m=(QB.set&&QB.set.mode)||'classic',M=QB_MODES[m];
    return `<div class="panel qb-play qb-go">${qbTopHtml()}<div class="qb-ready"><div class="qb-modebig m-${m}"><span>${M[0]}</span><b>${T2(M[1],M[2])}</b></div><p class="qb-rule">${T2(M[3],M[4])}${QB.set.pu?' · ✨ '+T2('power-ups on','bonusy włączone'):''}</p>
      <small>${qbLvlLabel(QB.set)}${QB.set.topic?' · '+_qe(QB.set.topic):''} · ${QB.set.n} ${T2('questions','pytań')}</small><h2>${T2('Get ready!','Przygotuj się!')}</h2><div class="qb-count" key="${left}">${left}</div></div></div>`;}
  const c=QB.cur;if(!c)return `<div class="panel qb-play"><div class="qb-wait">⏳</div></div>`;
  const rev=QB.phase==='r'&&QB.res,cr=rev?QB.res.c:-1,answered=c.mine>=0,out=c.mine===-3;
  let h=`<div class="panel qb-play ${rev?'rev':''} md-${(QB.set&&QB.set.mode)||'classic'}">${qbTopHtml()}`;
  h+=rev?`<div class="qb-timer"><i style="width:0%"></i></div>`:`<div class="qb-timer"><i id="qbBar" style="width:${Math.max(0,100-(performance.now()-c.t0)/c.ms*100)}%"></i><b id="qbSec">${Math.ceil(Math.max(0,c.ms-(performance.now()-c.t0))/1000)}</b></div>`;
  const fr=QB._fresh;QB._fresh=false;
  const qtxt=c.kind==='listen'?`<button id="qbHear" class="qb-hear" onclick="qbHear()"><span>🔊</span></button><p class="qb-hear-t">${rev?_qe(c.opts[cr]||''):T2('Tap to hear it again','Dotknij, by posłuchać jeszcze raz')}</p>`
    :`${c.em?`<div class="qb-em">${c.em}</div>`:''}<h2 class="${c.kind==='quiz'?'long':''}">${_qe(c.q)}</h2>`;
  h+=`<div class="qb-q k-${c.kind} ${fr?'fresh':''}">${qbKindTag(c.kind)}<small>${qbPrompt(c)}</small>${qtxt}</div>`;
  h+=`<div class="qb-opts n${c.opts.length} ${c.kind==='spell'?'spell':''}">${c.opts.map((o,k)=>{let cls='';const gone=c.ff&&(c.x||[]).includes(k);
    if(rev){cls=k===cr?'good':k===c.mine?'bad':'dim';}else if(gone)cls='cut';else if(answered||out)cls=k===c.mine?'picked':'dim';
    return `<button class="qb-opt ${cls}" onclick="qbPick(${k})" ${answered||rev||c.mine<-1||gone?'disabled':''}><span class="qb-let">${QB_LET[k]}</span><b>${_qe(o)}</b>${rev&&k===cr?'<i>✓</i>':rev&&k===c.mine?'<i>✗</i>':''}</button>`;}).join('')}</div>`;
  if(rev){const L=QB.last||{},me=QB.board.find(p=>p.id===QB_ID),sv=QB.set&&QB.set.mode==='survival';
    const parts=L.ok?`<span class="qb-part">✓ ${QB.set.mode==='turbo'?300:500}</span>${L.sp?`<span class="qb-part">⚡ +${L.sp}</span>`:''}${L.st?`<span class="qb-part">🔥 +${L.st}</span>`:''}${L.pu==='dbl'?'<span class="qb-part gold">✖️2</span>':''}`:'';
    const msg=L.out?T2("You're out — watch the rest!",'Odpadasz — oglądaj dalej!'):L.ok?T2('Right!','Dobrze!'):L.k<0?T2("Time's up!",'Koniec czasu!'):T2('Not this time','Tym razem nie');
    h+=`<div class="qb-result ${L.ok?'ok':'no'}">${L.ok?`<em class="qb-plus">+${L.pts}</em>`:''}<b>${msg}</b>${parts}
      ${!L.ok&&L.pu==='sh'?`<span class="qb-part gold">🛡️ ${T2('Shield saved you','Tarcza cię uratowała')}</span>`:''}
      ${sv&&!L.ok&&!L.out&&L.pu!=='sh'?`<span class="qb-part red">💔 ${L.lives>0?T2(`${L.lives} left`,`zostało: ${L.lives}`):T2('No lives left','Brak żyć')}</span>`:''}
      ${L.ok&&me&&me.streak>=2?`<span class="qb-part">🔥 ${me.streak} ${T2('in a row','z rzędu')}</span>`:''}<span class="qb-part navy">${T2('You are','Jesteś')} #${qbRank(QB.board,QB_ID)}</span></div>`+qbRaceHtml(QB.board);}
  else if(out)h+=`<div class="qb-locked">💤 ${T2("You're out of lives — watch who wins!",'Nie masz już żyć — zobacz, kto wygra!')}</div>`;
  else if(answered){const n=QB.host?Object.keys(QB.ans||{}).length:0,all=QB.host?Object.values(QB.players).filter(qbAlive).length:0;
    h+=`<div class="qb-locked">🔒 ${T2('Answer locked in!','Odpowiedź zapisana!')}${c.used==='dbl'?' ✖️2':c.used==='sh'?' 🛡️':''} ${QB.host?`<span id="qbCnt">${n}/${all}</span>`:T2('Waiting for the others…','Czekamy na resztę…')}</div>`;}
  else if(c.mine===-2)h+=`<div class="qb-locked">⏱️ ${T2("Time's up!",'Koniec czasu!')}</div>`;
  else h+=qbPuBar(c);
  return h+`</div>`;}
function qbEndHtml(){const b=QB.board||[],rk=QB.place||qbRank(b,QB_ID),top=b.slice(0,3);while(top.length<3)top.push(null);
  const pod=`<div class="fr-podium qb-podium">${[1,0,2].map(i=>{const r=top[i];if(!r)return `<div class="fr-step s${i+1} empty"><div class="fr-block"><span>${i+1}</span></div></div>`;
    return `<div class="fr-step s${i+1} ${r.id===QB_ID?'me':''}"><div class="fr-stand">${i===0?'<span class="fr-crown">👑</span>':''}${qbLeoFull(r.leo)}</div><b>${_qe(r.name)}${r.id===QB_ID?` <small>(${T2('you','ty')})</small>`:''}</b><em>${r.score} ${T2('pts','pkt')}</em><div class="fr-block"><span>${['🥇','🥈','🥉'][i]}</span></div></div>`;}).join('')}</div>`;
  const last=rk>=b.length&&b.length>1,sv=QB.set&&QB.set.mode==='survival';
  const head=rk===1?(sv?T2('Last one standing!','Ostatni na placu boju!'):T2('You won the race!','Wygrałeś wyścig!'))+' 🏆':rk<=3&&!last?T2(`Great game — you came #${rk}!`,`Świetna gra — jesteś na ${rk}. miejscu!`):T2(`You came #${rk}. Play again and climb up!`,`Jesteś na ${rk}. miejscu. Zagraj jeszcze raz i idź w górę!`);
  const M=QB.me||{},n=(QB.set&&QB.set.n)||0,meB=b.find(p=>p.id===QB_ID);
  const stats=`<div class="qb-stats"><div><span>🎯</span><b>${M.right||0}/${n}</b><small>${T2('right','dobrze')}</small></div><div><span>🔥</span><b>${M.best||0}</b><small>${T2('best streak','najdłuższa seria')}</small></div>
    <div><span>⚡</span><b>${M.fast?(M.fast/1000).toFixed(1)+'s':'–'}</b><small>${T2('fastest answer','najszybsza odpowiedź')}</small></div><div><span>⭐</span><b>${meB?meB.score:0}</b><small>${T2('points','punkty')}</small></div></div>`;
  let h=`<div class="panel qb-end">${zoneTag(T2('RACE OVER','KONIEC WYŚCIGU'))}<h2 class="title">${head}</h2>${pod}
    ${QB.coins?`<p class="qb-coins">+${QB.coins} 🪙</p>`:''}${stats}<h3 class="qb-h3">${T2('Final ranking','Ranking końcowy')}</h3>${qbBoardHtml(b,10)}<div class="fr-btns qb-start">`;
  if(QB.host&&!QB.quick)h+=`<button class="btn btn-gold big" onclick="qbAgain()">🔁 ${T2('Play again','Zagraj jeszcze raz')}</button>`;
  else if(QB.host&&QB.bots)h+=`<button class="btn btn-gold big" onclick="qbBotGame()">🔁 ${T2('Play again','Zagraj jeszcze raz')}</button>`;
  else if(QB.quick)h+=`<button class="btn btn-gold big" onclick="qbQuick()">⚡ ${T2('Find another player','Znajdź kolejnego gracza')}</button>`;
  else h+=`<p class="sub">${T2('Stay here — the host can start another round.','Zostań tutaj — gospodarz może zacząć kolejną rundę.')}</p>`;
  return h+`<button class="btn secondary" onclick="qbLeave()">${T2('Back to Leo Race','Wróć do Wyścigu Leo')}</button></div></div>`;}
function qbHtml(){return QB.scr==='lobby'?qbLobbyHtml():QB.scr==='match'?qbMatchHtml():QB.scr==='play'?qbPlayHtml():QB.scr==='end'?qbEndHtml():qbHomeHtml();}

/* ---------- drawing ---------- */
/* every answer (and the word being asked) stays on one line: shrink the text until it fits (user 2026-11-28) */
function qbFit(st){if(!st)return;requestAnimationFrame(()=>{st.querySelectorAll('.qb-opt b, .qb-q h2:not(.long)').forEach(el=>{
  el.style.fontSize='';let f=parseFloat(getComputedStyle(el).fontSize)||18;const min=el.tagName==='H2'?16:11;
  while(el.scrollWidth>el.clientWidth+1&&f>min){f-=.5;el.style.fontSize=f+'px';}});});}
window.addEventListener('resize',()=>{if(VIEW.track==='battle')qbFit(document.getElementById('qbStage'));});
function qbDraw(part){
  if(VIEW.track!=='battle'||activeLesson)return;
  const st=document.getElementById('qbStage');if(!st){renderCourse();return;}
  if(part==='count'){const el=document.getElementById('qbCnt');if(el&&QB.host){el.textContent=Object.keys(QB.ans||{}).length+'/'+Object.values(QB.players).filter(p=>p.on!==false).length;return;}if(QB.scr==='play'&&QB.cur&&QB.cur.mine<0)return;}
  if(part==='match'&&QB.scr!=='match')return;
  const live=QB.scr==='play'||QB.scr==='lobby'||QB.scr==='match';
  if(QB.scr==='home'){qbKeepName();}
  const same=QB._drawn===QB.scr;QB._drawn=QB.scr;
  st.innerHTML=qbHtml();st.className='qb-stage scr-'+QB.scr+(same?' still':'');document.body.classList.toggle('qb-live',QB.scr==='play');qbFit(st);
  if(QB.scr==='home'){QB._typed=null;QB._pin=null;if(!same&&window.lgEnter)lgEnter(st,10,280);
    const m=st.querySelector('.qh-msg');if(m)m.scrollIntoView({block:'nearest',behavior:'smooth'});}
  if(LANG==='pl'&&typeof applyLang==='function')applyLang(st);
  if(!live)return;}
function qbCopy(t){const done=()=>_comboToastText(T2('📋 Copied','📋 Skopiowano'));
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>{});}
async function qbShare(){const url=siteUrl()+'?battle='+QB.pin,txt=T2(`Join my Leo Race on Leogrow! PIN: ${qbFmtPin(QB.pin)}`,`Dołącz do mojego Wyścigu Leo w Leogrow! PIN: ${qbFmtPin(QB.pin)}`);
  if(navigator.share){try{await navigator.share({title:'Leogrow',text:txt,url});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  qbCopy(txt+' '+url);}

/* invite links: leogrow.netlify.app/?battle=123456 */
(function(){try{const q=new URLSearchParams(location.search),p=String(q.get('battle')||'').replace(/\D/g,'');
  if(p.length===6){QB.joinPin=p;q.delete('battle');const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);VIEW={track:'battle',level:null};}}catch(e){}})();

/* ---------- page, menu and home shortcut ---------- */
function qbHomeCard(){return `<a href="#" class="qb-homecard" onclick="nav('battle');return false;"><span class="qb-hc-ic">🏁</span>
  <span class="qb-hc-txt"><small>${T2('NEW · PLAY LIVE','NOWE · GRA NA ŻYWO')}</small><b>${T2('Leo Race','Wyścig Leo')}</b><em>${T2('Play a quiz against other learners, friends or Leo bots','Zagraj w quiz z innymi uczniami, znajomymi albo botami Leo')}</em></span><span class="qb-hc-go">›</span></a>`;}
(function(){
  const _rc=renderCourse;renderCourse=function(){
    if(VIEW.track==='battle'){document.body.classList.toggle('adult',!!(PROF()&&PROF().track==='adults'));
      if(QB.scr==='home')qbKeepName();
      QB._drawn=QB.scr;$('courseView').innerHTML=courseShell(testerBar()+`<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 Home</a><span>›</span><b>🏁 ${T2('Leo Race','Wyścig Leo')}</b></div><div id="qbStage" class="qb-stage scr-${QB.scr}">${qbHtml()}</div>`);
      qbFit(document.getElementById('qbStage'));
      if(QB.scr==='home'){QB._typed=null;QB._pin=null;}
      if(LANG==='pl'&&typeof applyLang==='function')applyLang();renderWallet();return;}
    document.body.classList.remove('qb-live');
    _rc();
    /* a clear "Quiz battle" card on the home page, right under the round shortcuts (user couldn't find the small tile) */
    try{const main=document.querySelector('#courseView .course-main');
      if(main&&!VIEW.track&&main.querySelector('.my-hero')&&!main.querySelector('.qb-homecard')){
        const after=main.querySelector('.mh-dock')||main.querySelector('.mh-stats')||main.querySelector('.my-hero');
        after.insertAdjacentHTML('afterend',qbHomeCard());if(LANG==='pl'&&typeof applyLang==='function')applyLang(main);
        /* tablet + PC: the card also sits in the right column, under Friends league (user asked 2026-11-30);
           the middle copy is hidden whenever the right column is on screen (body.qb-side, set in fitSidePanels) */
        const sp=document.querySelector('#courseView .side-panels');
        if(sp&&!sp.querySelector('.qb-homecard')){const fr=sp.querySelector('.fr-sp'),pr=sp.querySelector('.sp-prem-big,.sp-prem');
          const html=qbHomeCard().replace('class="qb-homecard"','class="qb-homecard qb-side-card"');
          if(fr)fr.insertAdjacentHTML('afterend',html);else if(pr)pr.insertAdjacentHTML('beforebegin',html);else sp.insertAdjacentHTML('beforeend',html);
          if(LANG==='pl'&&typeof applyLang==='function')applyLang(sp);}}}catch(e){console.warn('quiz battle card',e);}};
  const _nav=nav;nav=function(track){if(track!=='battle'&&QB.scr!=='home')qbReset();return _nav.apply(this,arguments);};
  const _sn=sideNav;sideNav=function(){const h=_sn();
    const it=`<a href="#" class="sn-item ${VIEW.track==='battle'?'on':''}" onclick="nav('battle');return false;"><span>🏁</span><b>${T2('Leo Race','Wyścig Leo')}</b><small class="qb-new">${T2('NEW','NOWE')}</small></a>`;
    const i=h.indexOf(`<b>${T2('Friends','Znajomi')}</b>`);if(i>=0){const e=h.indexOf('</a>',i)+4;return h.slice(0,e)+it+h.slice(e);}return h.replace('</aside>',it+'</aside>');};
  if(typeof mhDockHtml==='function'){const _dk=mhDockHtml;mhDockHtml=function(main){const h=_dk(main);
    const t=`<button class="mh-tile qb-tile" onclick="nav('battle')"><span class="mh-ic">🏁</span><small>${T2('Race','Wyścig')}</small></button>`;
    const n=(h.match(/class="mh-tile/g)||[]).length+1;
    return h.replace(/style="--n:\d+"/,`style="--n:${n}"`).replace(/(<button class="mh-tile[^"]*" onclick="nav\('shop'\)")/,t+'$1');};}
  window.addEventListener('beforeunload',()=>{try{if(QB.net)QB.net.close();if(QB.mnet)QB.mnet.close();}catch(e){}});
})();
/* is the right column on screen? then the Quiz battle card lives there, not in the middle */
(function(){if(typeof fitSidePanels!=='function')return;const _f=fitSidePanels;fitSidePanels=function(){
  const sp=document.querySelector('#courseView .side-panels');
  document.body.classList.toggle('qb-side',!!(sp&&getComputedStyle(sp).display!=='none'&&sp.querySelector('.qb-side-card')));
  return _f.apply(this,arguments);};})();
Object.assign(PL_UI,{"⚔️ Quiz battle":"⚔️ Bitwa quizowa","🏁 Leo Race":"🏁 Wyścig Leo"});
