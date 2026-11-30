/* =====================================================================
   Quiz battle ⚔️ — play live against other learners (added 2026-11-28).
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
let QB_SET=(()=>{const d=Object.assign(qbProf(),{n:10,sec:15});try{const s=JSON.parse(localStorage.getItem('lg_qb_set')||'null');if(s&&QB_LEVELS[s.track]&&QB_LEVELS[s.track].includes(s.level))Object.assign(d,s);}catch(e){}return d;})();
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

/* ---------- questions from the words of a level ---------- */
function _qbShuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function qbPool(track,level){
  const lv=QB_LEVELS[track]||QB_LEVELS.adults;let i=lv.indexOf(level);if(i<0)i=0;
  const pick=L=>{const ws={},qs=[];
    ALL_LESSONS.forEach(l=>{if(!l.unit||l.unit.extra||l.unit.track!==track||!L.includes(l.unit.level))return;
      l.zones.forEach(z=>{if(z.type==='cards')(z.cards||[]).forEach(w=>{if(w&&w.en&&w.pl&&w.en.length<=32&&w.pl.length<=34&&!ws[w.en.toLowerCase()])ws[w.en.toLowerCase()]=w;});
        if(z.type==='quiz'&&!/READ|LISTEN|STORY|TEXT|DIALOG|VIDEO/i.test(z.tag||'')&&z.label!=='Questions')(z.qs||[]).forEach(q=>{if(q&&q.q&&q.opts&&q.opts.length>=3&&q.opts.length<=4&&String(q.q).length<=130&&q.opts.every(o=>String(o).length<=40))qs.push(q);});});});
    return {ws:Object.values(ws),qs};};
  let P=pick([lv[i]]);
  for(let d=1;P.ws.length<16&&d<lv.length;d++){P=pick(lv.slice(Math.max(0,i-d),i+d+1));}
  return P;}
function qbQuestions(track,level,n){
  const P=qbPool(track,level),kid=track==='kids',easy=kid||['A0','A1'].includes(level),no=kid&&level==='A0'?3:4,out=[];
  const W=_qbShuf(P.ws),Q=_qbShuf(P.qs);let wi=0,qi=0;
  const distract=(w,key)=>{const used=new Set([String(w[key]).toLowerCase()]),d=[];
    for(const x of _qbShuf(P.ws)){const v=String(x[key]);if(used.has(v.toLowerCase()))continue;used.add(v.toLowerCase());d.push(v);if(d.length>=no-1)break;}return d;};
  for(let k=0;k<n;k++){
    const useQuiz=Q.length&&qi<Q.length&&(!kid||level!=='A0')&&(k%4===3||wi>=W.length);
    if(useQuiz){const q=Q[qi++],c0=q.correct||0,opts=_qbShuf(q.opts.map((o,j)=>({o:String(o),ok:j===c0})));
      out.push({kind:'quiz',q:String(q.q),em:'',opts:opts.map(x=>x.o),c:opts.findIndex(x=>x.ok)});continue;}
    if(!W.length)break;const w=W[wi++%W.length];
    const pic=w.emoji&&easy&&k%3!==1, toPl=!pic&&k%2===1;
    const key=toPl?'pl':'en',d=distract(w,key);if(d.length<2)continue;
    const opts=_qbShuf([String(w[key])].concat(d)),c=opts.indexOf(String(w[key]));
    out.push(pic?{kind:'pic',q:w.pl,em:w.emoji,opts,c,say:w.en}
      :toPl?{kind:'en2pl',q:w.en,em:'',opts,c,say:w.en}:{kind:'pl2en',q:w.pl,em:'',opts,c,say:w.en});}
  return out;}
function qbPrompt(q){return q.kind==='pic'?T2('What is it in English?','Jak to jest po angielsku?')
  :q.kind==='en2pl'?T2('What does it mean?','Co to znaczy?'):q.kind==='pl2en'?T2('Say it in English','Jak to powiedzieć po angielsku?'):T2('Choose the right answer','Wybierz dobrą odpowiedź');}

/* ---------- scoring ---------- */
/* right answer: 500 + up to 500 for speed + 50 for every right answer in a row before it (max 250) */
function qbPoints(ok,t,ms,streak){if(!ok)return 0;const f=Math.max(0,Math.min(1,t/ms));return 500+Math.round(500*(1-f))+Math.min(5,streak)*50;}
function qbBoard(){return Object.values(QB.players||{}).sort((a,b)=>b.score-a.score||String(a.name).localeCompare(String(b.name)))
  .map(p=>({id:p.id,name:p.name,leo:p.leo,score:p.score,streak:p.streak,on:p.on!==false,bot:!!p.bot}));}
function qbRank(board,id){let rk=0,prev=null;for(let i=0;i<board.length;i++){if(board[i].score!==prev){rk=i+1;prev=board[i].score;}if(board[i].id===id)return rk;}return 0;}

/* ---------- starting and leaving ---------- */
function qbReset(keepMsg){const m=QB.msg;clearInterval(QB._tick);clearTimeout(QB._t);clearTimeout(QB._t2);clearTimeout(QB._mt);(QB._bt||[]).forEach(clearTimeout);
  if(QB.net)QB.net.close();if(QB.mnet)QB.mnet.close();QB={scr:'home',msg:keepMsg?m:''};}
function qbLeave(){qbReset();qbDraw();}
function qbMe(){return {id:QB_ID,name:QB.quick?qbNick(QB_ID):(QB.myName||qbName()||T2('Player','Gracz')),leo:qbMyLeo()};}
async function qbWaitCloud(){if(!(typeof cloudOn==='function'&&cloudOn()))return;for(let i=0;i<40&&!qbCloud();i++)await new Promise(r=>setTimeout(r,150));}
function qbNeedName(){const i=document.getElementById('qbName');const n=qbCleanName(i?i.value:qbName());
  if(!n){QB.msg=T2('Type your name first 🙂','Najpierw wpisz swoje imię 🙂');qbDraw();const j=document.getElementById('qbName');if(j)j.focus();return null;}
  try{localStorage.setItem('lg_qb_name',n);}catch(e){}return n;}
function qbNewPin(){return String(100000+Math.floor(Math.random()*900000));}

async function qbHost(opt){opt=opt||{};
  const name=opt.quick?'x':qbNeedName();if(!name)return;
  qbReset();QB.myName=name;QB.quick=!!opt.quick;QB.host=true;QB.pin=opt.pin||qbNewPin();QB.scr='lobby';QB.msg='';
  QB.set=Object.assign({},QB_SET,opt.set||{});QB.players={};const me=qbMe();QB.players[me.id]=Object.assign(me,{score:0,streak:0,on:true});
  QB.bots=!!opt.bots;if(opt.bots)qbAddBots(opt.bots);
  QB.conn='⏳';qbDraw();sfxWhoosh();
  if(opt.bots){QB.conn='';qbDraw();QB._t=setTimeout(()=>qbStart(),1400);return;}
  await qbWaitCloud();
  QB.net=qbNet(QB.pin,qbOnHost);
  try{await QB.net.ready;await QB.net.track({id:me.id,name:me.name,leo:me.leo,host:1});QB.conn='';}
  catch(e){QB.conn='';QB.msg=T2('Could not connect. Check your internet and try again.','Nie udało się połączyć. Sprawdź internet i spróbuj ponownie.');qbReset(true);}
  qbDraw();
  if(opt.quick)QB._mt=setTimeout(()=>{if(QB.host&&QB.scr==='lobby'&&Object.keys(QB.players).length<2){qbReset();qbQuick();}},9000);}
function qbAddBots(n){const lv=QB.set.level,base={A0:.55,A1:.6,A2:.65,B1:.7,B2:.72,C1:.75}[lv]||.65;
  [['Leo Bot','🤖'],['Lemur Bot','🤖'],['Robo Leo','🤖']].slice(0,n).forEach(([nm],i)=>{const id='bot'+i;
    QB.players[id]={id,name:nm,leo:['baby','little','kid','teen','adult','senior'][(i*2+1)%6],score:0,streak:0,on:true,bot:true,acc:base-.08*i};});}
function qbPublicPlayers(){return Object.values(QB.players).filter(p=>p.on!==false).map(p=>({id:p.id,name:p.name,leo:p.leo,bot:!!p.bot}));}
function qbSendLobby(){if(QB.net)QB.net.send('lobby',{pin:QB.pin,players:qbPublicPlayers(),set:{track:QB.set.track,level:QB.set.level,n:QB.set.n,sec:QB.set.sec},quick:QB.quick});}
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
  if(e==='a')qbGotAnswer(d.id,d.i,d.k,d.t);}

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
function qbStart(){if(!QB.host||QB.scr!=='lobby')return;
  if(Object.keys(QB.players).length<2){QB.msg=T2('Wait for at least one more player — or add a Leo bot.','Poczekaj na jeszcze jednego gracza albo dodaj bota Leo.');qbDraw();return;}
  const s=QB.set;QB.qs=qbQuestions(s.track,s.level,s.n);if(QB.qs.length<3){QB.msg=T2('Not enough words for this level yet.','Na tym poziomie nie ma jeszcze dość słów.');qbDraw();return;}
  Object.values(QB.players).forEach(p=>{p.score=0;p.streak=0;});
  QB.gid=QB.pin+'-'+Date.now().toString(36);QB.msg='';
  const go={gid:QB.gid,n:QB.qs.length,set:{track:s.track,level:s.level,n:QB.qs.length,sec:s.sec},humans:Object.values(QB.players).filter(p=>!p.bot).length};
  if(QB.net)QB.net.send('go',go);qbShowGo(go);
  QB._t=setTimeout(()=>qbAsk(0),3400);}
function qbAsk(i){if(!QB.host)return;const q=QB.qs[i];if(!q){qbFinish();return;}
  QB.ans={};const d={i,n:QB.qs.length,kind:q.kind,q:q.q,em:q.em,opts:q.opts,ms:QB.set.sec*1000};
  if(QB.net)QB.net.send('q',d);qbShowQ(d);
  (QB._bt||[]).forEach(clearTimeout);QB._bt=[];
  Object.values(QB.players).filter(p=>p.bot).forEach(p=>{const t=Math.max(900,Math.round(d.ms*(.07+Math.random()*.25))),ok=Math.random()<p.acc;
    const k=ok?q.c:((q.c+1+Math.floor(Math.random()*(q.opts.length-1)))%q.opts.length);QB._bt.push(setTimeout(()=>qbGotAnswer(p.id,i,k,t),t));});
  clearTimeout(QB._t);QB._t=setTimeout(()=>qbClose(i),d.ms+700);}
function qbGotAnswer(id,i,k,t){if(!QB.host||!QB.cur||QB.cur.i!==i||QB.phase!=='q'||!QB.players[id]||QB.ans[id])return;
  QB.ans[id]={k:+k,t:Math.max(0,Math.min(+t||0,QB.set.sec*1000))};qbDraw('count');qbMaybeClose();}
function qbMaybeClose(){const on=Object.values(QB.players).filter(p=>p.on!==false);if(on.every(p=>QB.ans[p.id])){clearTimeout(QB._t);QB._t=setTimeout(()=>qbClose(QB.cur.i),450);}}
function qbClose(i){if(!QB.host||!QB.cur||QB.cur.i!==i||QB.phase!=='q')return;const q=QB.qs[i],ms=QB.set.sec*1000,res={};
  Object.values(QB.players).forEach(p=>{const a=QB.ans[p.id],ok=!!a&&a.k===q.c,pts=qbPoints(ok,a?a.t:ms,ms,p.streak);
    p.streak=ok?p.streak+1:0;p.score+=pts;res[p.id]=[ok?1:0,pts,a?a.k:-1];});
  const d={i,c:q.c,say:q.say||'',res,board:qbBoard()};if(QB.net)QB.net.send('r',d);qbShowR(d);
  QB._t=setTimeout(()=>i+1<QB.qs.length?qbAsk(i+1):qbFinish(),QB_REV);}
function qbFinish(){const d={gid:QB.gid,board:qbBoard(),humans:Object.values(QB.players).filter(p=>!p.bot).length};if(QB.net)QB.net.send('end',d);qbShowEnd(d);}
function qbAgain(){if(!QB.host)return;clearTimeout(QB._t);QB.scr='lobby';QB.cur=null;QB.phase=null;
  Object.keys(QB.players).forEach(k=>{if(QB.players[k].on===false)delete QB.players[k];});qbSendLobby();qbDraw();
  if(QB.bots)QB._t=setTimeout(()=>qbStart(),1200);}

/* ---------- the game (what everybody sees) ---------- */
function qbShowGo(d){QB.scr='play';QB.phase='go';QB.set=d.set;QB.gid=d.gid;QB.cur=null;QB.last=null;QB.board=[];QB.go=Date.now();qbDraw();sfxWhoosh();
  [0,1,2].forEach(i=>setTimeout(()=>{if(QB.phase==='go'){qbDraw();sfxPop();}},i*1000+30));}
function qbShowQ(d){QB.scr='play';QB.phase='q';QB.cur=Object.assign({},d,{t0:performance.now(),mine:-1});QB._fresh=true;QB.last=null;QB.res=null;
  clearInterval(QB._tick);QB._tick=setInterval(qbTick,100);qbDraw();sfxWhoosh();}
function qbTick(){if(QB.phase!=='q'||!QB.cur){clearInterval(QB._tick);return;}
  const left=Math.max(0,QB.cur.ms-(performance.now()-QB.cur.t0)),f=left/QB.cur.ms;
  const b=document.getElementById('qbBar'),s=document.getElementById('qbSec');
  if(b){b.style.width=(f*100)+'%';b.classList.toggle('low',f<.3);}if(s)s.textContent=Math.ceil(left/1000);
  if(left<=0){clearInterval(QB._tick);if(QB.cur.mine<0){QB.cur.mine=-2;qbDraw();}}}
function qbPick(k){const c=QB.cur;if(!c||QB.phase!=='q'||c.mine!==-1)return;const t=Math.round(performance.now()-c.t0);if(t>c.ms)return;
  c.mine=k;c.took=t;sfxPop();
  if(QB.host)qbGotAnswer(QB_ID,c.i,k,t);else if(QB.net)QB.net.send('a',{id:QB_ID,i:c.i,k,t});
  qbDraw();}
function qbShowR(d){clearInterval(QB._tick);QB.phase='r';QB.res=d;QB.board=d.board||[];
  const r=d.res&&d.res[QB_ID];QB.last=r?{ok:!!r[0],pts:r[1],k:r[2]}:{ok:false,pts:0,k:-1};
  if(QB.cur&&QB.cur.mine<0&&r)QB.cur.mine=r[2];
  qbDraw();if(QB.last.ok){sfxCorrect();}else{sfxWrong();}
  if(d.say&&typeof speak==='function'&&QB.last.ok)setTimeout(()=>{if(QB.phase==='r')speak(d.say);},350);}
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
    qbHost({quick:true,pin,set:{track,level,n:10,sec:12}});},400);}
function qbBotGame(){const s=Object.assign({},QB_SET,{n:10,sec:12});qbReset();qbHost({quick:true,bots:2,set:s});}

/* ---------- screens ---------- */
function qbLeoImg(k,cls){try{return frLeoImg(k,cls);}catch(e){return '<span class="fr-leo">🐒</span>';}}
function qbLeoFull(k){try{return frLeoFull(k);}catch(e){return '';}}
function qbLvlLabel(s){s=s||QB_SET;return (s.track==='kids'?T2('Kids','Dzieci'):T2('Teens & Adults','Młodzież i dorośli'))+' · '+s.level;}
function qbSetupHtml(){const s=QB_SET;
  const chip=(on,act,txt)=>`<button class="qb-chip ${on?'on':''}" onclick="${act}">${txt}</button>`;
  return `<div class="qb-set">
    <div class="qb-set-row"><small>${T2('Questions from','Pytania z poziomu')}</small><div class="qb-chips">${chip(s.track==='kids',"qbSetTrack('kids')",'🧒 '+T2('Kids','Dzieci'))}${chip(s.track==='adults',"qbSetTrack('adults')",'🧑 '+T2('Teens & Adults','Młodzież i dorośli'))}</div>
      <div class="qb-chips">${QB_LEVELS[s.track].map(l=>chip(s.level===l,`qbSetLv('${l}')`,l)).join('')}</div></div>
    <div class="qb-set-row two"><div><small>${T2('Questions','Pytania')}</small><div class="qb-chips">${[10,15,20].map(n=>chip(s.n===n,`qbSetN(${n})`,n)).join('')}</div></div>
      <div><small>${T2('Seconds each','Sekund na pytanie')}</small><div class="qb-chips">${[10,15,20].map(n=>chip(s.sec===n,`qbSetSec(${n})`,n+'s')).join('')}</div></div></div></div>`;}
function qbSetTrack(t){QB_SET.track=t;if(!QB_LEVELS[t].includes(QB_SET.level))QB_SET.level=QB_LEVELS[t][QB_LEVELS[t].length-1];qbSaveSet();qbKeepName();qbDraw();}
function qbSetLv(l){QB_SET.level=l;qbSaveSet();qbKeepName();qbDraw();}
function qbSetN(n){QB_SET.n=n;qbSaveSet();qbKeepName();qbDraw();}
function qbSetSec(n){QB_SET.sec=n;qbSaveSet();qbKeepName();qbDraw();}
function qbKeepName(){const i=document.getElementById('qbName');if(i)QB._typed=i.value;const p=document.getElementById('qbPin');if(p)QB._pin=p.value;}
function qbHomeHtml(){
  const nm=QB._typed!=null?QB._typed:qbName(),pin=QB._pin!=null?QB._pin:(QB.joinPin||'');
  const test=!(typeof cloudOn==='function'&&cloudOn());
  return `<div class="panel qb-hero">${zoneTag(T2('QUIZ BATTLE','BITWA QUIZOWA'))}
    <div class="qb-hero-top"><div class="qb-hero-txt"><h2 class="title">${T2('Quiz battle','Bitwa quizowa')} ⚔️</h2>
      <p class="sub">${T2('Play live against other learners. Same questions, same timer — the fastest right answer gets the most points!','Graj na żywo z innymi uczniami. Te same pytania, ten sam czas — najszybsza dobra odpowiedź daje najwięcej punktów!')}</p></div>
      <div class="qb-hero-leo">${qbLeoFull(qbMyLeo())}<span class="qb-vs">VS</span>${qbLeoFull(qbMyLeo()==='adult'?'teen':'adult')}</div></div>
    <div class="qb-name"><label for="qbName">${T2('Your name in the game','Twoje imię w grze')}</label><input id="qbName" class="auth-in" maxlength="16" value="${_qe(nm)}" placeholder="${T2('e.g. Ola','np. Ola')}" autocomplete="off" spellcheck="false"></div>
    ${QB.msg?`<p class="qb-msg">${_qe(QB.msg)}</p>`:''}
    <div class="qb-modes">
      <div class="qb-mode join"><span class="qb-mode-ic">🔢</span><b>${T2('Join a game','Dołącz do gry')}</b><p>${T2('Got a PIN from a friend or your teacher?','Masz PIN od znajomego albo nauczyciela?')}</p>
        <div class="qb-pin-row"><input id="qbPin" class="auth-in qb-pin" inputmode="numeric" maxlength="7" placeholder="123 456" value="${_qe(pin)}" autocomplete="off" onkeydown="if(event.key==='Enter')qbJoin(this.value)"><button class="btn btn-gold" onclick="qbJoin(document.getElementById('qbPin').value)">${T2('Join','Dołącz')}</button></div></div>
      <div class="qb-mode quick"><span class="qb-mode-ic">⚡</span><b>${T2('Quick match','Szybki mecz')}</b><p>${T2('Play one to one against a random learner. Only a fun nickname is shown.','Zagraj jeden na jeden z losowym uczniem. Widać tylko zabawny pseudonim.')}</p>
        <button class="btn btn-gold" onclick="qbQuick()">⚡ ${T2('Find a player','Znajdź gracza')}</button></div>
      <div class="qb-mode host"><span class="qb-mode-ic">🎮</span><b>${T2('Host a game','Zorganizuj grę')}</b><p>${T2('Get a PIN and play with friends, family or a whole class (up to 40).','Dostaniesz PIN i zagrasz ze znajomymi, rodziną albo całą klasą (do 40 osób).')}</p>
        ${qbSetupHtml()}<button class="btn btn-gold" onclick="qbHost()">🎮 ${T2('Create a game','Utwórz grę')}</button></div>
    </div>
    <p class="fr-note">🪙 ${T2('Every game gives coins — up to 30 for first place (6 games a day).','Każda gra daje monety — do 30 za pierwsze miejsce (6 gier dziennie).')}${test?' 🧪 '+T2('Test copy: open this page in two tabs to play against yourself.','Wersja testowa: otwórz tę stronę w dwóch kartach, by zagrać z samym sobą.'):''}</p>
    <div class="qb-bot-row"><button class="btn secondary" onclick="qbBotGame()">🤖 ${T2('Practise against Leo bots','Poćwicz z botami Leo')} · ${qbLvlLabel()}</button></div></div>`;}
function qbPlayersHtml(list){return `<div class="qb-players">${list.map(p=>`<div class="qb-pl ${p.id===QB_ID?'me':''}">${qbLeoImg(p.leo,'sm')}<b>${_qe(p.name)}</b>${p.bot?'<small>🤖</small>':''}${p.id===QB_ID?`<small>${T2('you','ty')}</small>`:''}</div>`).join('')}</div>`;}
function qbFmtPin(p){p=String(p||'');return p.slice(0,3)+' '+p.slice(3);}
function qbLobbyHtml(){const list=QB.host?qbPublicPlayers():(QB.lobby||[]),n=list.length;
  if(QB.conn)return `<div class="panel qb-lobby"><div class="qb-wait">⏳ ${QB.host?T2('Making your game…','Tworzę grę…'):T2('Joining the game…','Dołączam do gry…')}</div>
    <button class="btn secondary" onclick="qbLeave()">${T2('Cancel','Anuluj')}</button></div>`;
  if(QB.quick)return `<div class="panel qb-lobby">${zoneTag(T2('QUICK MATCH','SZYBKI MECZ'))}<h2 class="title">${n>=2?T2('Player found!','Mamy gracza!'):T2('Connecting…','Łączę…')} ⚡</h2>
    ${qbPlayersHtml(list)}<p class="sub">${T2('The battle starts in a moment…','Bitwa zaraz się zacznie…')}</p><button class="btn secondary" onclick="qbLeave()">${T2('Leave','Wyjdź')}</button></div>`;
  const s=QB.set||QB_SET;
  let h=`<div class="panel qb-lobby">${zoneTag(QB.host?T2('YOUR GAME','TWOJA GRA'):T2('WAITING ROOM','POCZEKALNIA'))}`;
  if(QB.host)h+=`<p class="sub">${T2('Players join on leogrow.netlify.app → Quiz battle → Join a game, with this PIN:','Gracze dołączają na leogrow.netlify.app → Bitwa quizowa → Dołącz do gry, z tym PIN-em:')}</p>
    <div class="qb-bigpin" onclick="qbCopy('${QB.pin}')">${qbFmtPin(QB.pin)}</div>
    <div class="fr-btns"><button class="btn btn-gold" onclick="qbShare()">📨 ${T2('Send invite link','Wyślij zaproszenie')}</button><button class="btn secondary" onclick="qbCopy('${QB.pin}')">📋 ${T2('Copy PIN','Kopiuj PIN')}</button></div>`;
  else h+=`<h2 class="title">${T2("You're in!","Jesteś w grze!")} 🎉</h2><p class="sub">${T2('Waiting for the host to start the game…','Czekamy, aż gospodarz zacznie grę…')}</p><div class="qb-pinsm">PIN ${qbFmtPin(QB.pin)}</div>`;
  h+=`<div class="qb-info"><span>📚 ${qbLvlLabel(s)}</span><span>❓ ${s.n} ${T2('questions','pytań')}</span><span>⏱️ ${s.sec}s</span></div>
    <h3 class="qb-h3">${T2('Players','Gracze')} · ${n}</h3>${qbPlayersHtml(list)}`;
  if(QB.msg)h+=`<p class="qb-msg">${_qe(QB.msg)}</p>`;
  if(QB.host)h+=`<div class="fr-btns qb-start"><button class="btn btn-gold big" onclick="qbStart()" ${n<2?'disabled':''}>▶ ${T2('Start the battle','Zacznij bitwę')}</button>
    ${n<4?`<button class="btn secondary" onclick="qbAddBot()">🤖 ${T2('Add a Leo bot','Dodaj bota Leo')}</button>`:''}<button class="btn secondary" onclick="qbLeave()">${T2('Close game','Zamknij grę')}</button></div>
    ${n<2?`<p class="fr-note">${T2('You need at least 2 players.','Potrzeba co najmniej 2 graczy.')}</p>`:''}`;
  else h+=`<button class="btn secondary" onclick="qbLeave()">${T2('Leave','Wyjdź')}</button>`;
  return h+`</div>`;}
function qbAddBot(){if(!QB.host||QB.scr!=='lobby')return;const n=Object.values(QB.players).filter(p=>p.bot).length;if(n>=3)return;
  const lv=QB.set.level,base={A0:.55,A1:.6,A2:.65,B1:.7,B2:.72,C1:.75}[lv]||.65,nm=['Leo Bot','Lemur Bot','Robo Leo'][n],id='bot'+n;
  QB.players[id]={id,name:nm,leo:['little','adult','senior'][n],score:0,streak:0,on:true,bot:true,acc:base-.06*n};sfxPop();qbSendLobby();qbDraw();}
function qbMatchHtml(){const s=Math.floor((Date.now()-(QB.mt0||Date.now()))/1000),others=(QB.mlist||[]).filter(p=>p.id!==QB_ID).length;
  return `<div class="panel qb-lobby qb-match">${zoneTag(T2('QUICK MATCH','SZYBKI MECZ'))}
    <div class="qb-radar"><span></span><span></span>${qbLeoImg(qbMyLeo(),'big')}</div>
    <h2 class="title">${T2('Looking for a player…','Szukam gracza…')}</h2>
    <p class="sub">${T2('You play as','Grasz jako')} <b>${_qe(qbNick(QB_ID))}</b> · <span id="qbMs">${s}</span>s${others?' · '+T2(`${others} waiting`,`czeka: ${others}`):''}</p>
    ${s>=15?`<p class="qb-msg soft">${T2('Nobody is free right now. Keep waiting, or practise against Leo bots.','Nikt teraz nie czeka. Poczekaj dalej albo poćwicz z botami Leo.')}</p><button class="btn btn-gold" onclick="qbBotGame()">🤖 ${T2('Play against Leo bots','Zagraj z botami Leo')}</button>`:''}
    <button class="btn secondary" onclick="qbLeave()">${T2('Cancel','Anuluj')}</button></div>`;}
function qbTopHtml(){const c=QB.cur,n=c?c.n:(QB.set&&QB.set.n)||0,me=(QB.board||[]).find(p=>p.id===QB_ID);
  return `<div class="qb-top"><span class="qb-qn">${c?T2(`Question ${c.i+1} of ${n}`,`Pytanie ${c.i+1} z ${n}`):''}</span><span class="qb-myscore">⭐ ${me?me.score:0}</span><button class="qb-x" title="${T2('Leave the game','Wyjdź z gry')}" onclick="qbLeave()">✕</button></div>`;}
function qbBoardHtml(board,max){board=board||[];const top=board.slice(0,max||5),me=board.find(p=>p.id===QB_ID);if(me&&!top.includes(me))top.push(me);
  const best=Math.max(1,...board.map(p=>p.score));
  return `<div class="qb-board">${top.map(p=>{const rk=qbRank(board,p.id);return `<div class="qb-row ${p.id===QB_ID?'me':''} ${p.on===false?'gone':''}"><span class="qb-rk">${rk<=3&&p.score>0?['🥇','🥈','🥉'][rk-1]:rk}</span>${qbLeoImg(p.leo,'sm')}
    <div class="qb-mid"><b>${_qe(p.name)}${p.streak>=2?` <small>🔥${p.streak}</small>`:''}</b><div class="fr-bar"><i style="width:${p.score/best*100}%"></i></div></div><span class="qb-pts">${p.score}</span></div>`;}).join('')}</div>`;}
const QB_LET=['A','B','C','D'];
function qbPlayHtml(){
  if(QB.phase==='go'){const left=Math.max(1,3-Math.floor((Date.now()-QB.go)/1000));
    return `<div class="panel qb-play qb-go">${qbTopHtml()}<div class="qb-ready"><small>${qbLvlLabel(QB.set)} · ${QB.set.n} ${T2('questions','pytań')}</small><h2>${T2('Get ready!','Przygotuj się!')}</h2><div class="qb-count" key="${left}">${left}</div></div></div>`;}
  const c=QB.cur;if(!c)return `<div class="panel qb-play"><div class="qb-wait">⏳</div></div>`;
  const rev=QB.phase==='r'&&QB.res,cr=rev?QB.res.c:-1,answered=c.mine>=0;
  let h=`<div class="panel qb-play ${rev?'rev':''}">${qbTopHtml()}`;
  h+=rev?`<div class="qb-timer"><i style="width:0%"></i></div>`:`<div class="qb-timer"><i id="qbBar" style="width:${Math.max(0,100-(performance.now()-c.t0)/c.ms*100)}%"></i><b id="qbSec">${Math.ceil(Math.max(0,c.ms-(performance.now()-c.t0))/1000)}</b></div>`;
  const fr=QB._fresh;QB._fresh=false;
  h+=`<div class="qb-q ${fr?'fresh':''}"><small>${qbPrompt(c)}</small>${c.em?`<div class="qb-em">${c.em}</div>`:''}<h2 class="${c.kind==='quiz'?'long':''}">${_qe(c.q)}</h2></div>`;
  h+=`<div class="qb-opts n${c.opts.length}">${c.opts.map((o,k)=>{let cls='';if(rev){cls=k===cr?'good':k===c.mine?'bad':'dim';}else if(answered)cls=k===c.mine?'picked':'dim';
    return `<button class="qb-opt ${cls}" onclick="qbPick(${k})" ${answered||rev||c.mine===-2?'disabled':''}><span class="qb-let">${QB_LET[k]}</span><b>${_qe(o)}</b>${rev&&k===cr?'<i>✓</i>':rev&&k===c.mine?'<i>✗</i>':''}</button>`;}).join('')}</div>`;
  if(rev){const L=QB.last||{};
    h+=`<div class="qb-result ${L.ok?'ok':'no'}"><b>${L.ok?T2('Right!','Dobrze!')+' +'+L.pts:L.k<0?T2("Time's up!",'Koniec czasu!'):T2('Not this time','Tym razem nie')}</b>${L.ok&&QB.board.find(p=>p.id===QB_ID)&&QB.board.find(p=>p.id===QB_ID).streak>=2?`<span>🔥 ${QB.board.find(p=>p.id===QB_ID).streak} ${T2('in a row','z rzędu')}</span>`:''}<span>${T2('You are','Jesteś')} #${qbRank(QB.board,QB_ID)}</span></div>`+qbBoardHtml(QB.board,5);}
  else if(answered){const n=QB.host?Object.keys(QB.ans||{}).length:0,all=QB.host?Object.values(QB.players).filter(p=>p.on!==false).length:0;
    h+=`<div class="qb-locked">🔒 ${T2('Answer locked in!','Odpowiedź zapisana!')} ${QB.host?`<span id="qbCnt">${n}/${all}</span>`:T2('Waiting for the others…','Czekamy na resztę…')}</div>`;}
  else if(c.mine===-2)h+=`<div class="qb-locked">⏱️ ${T2("Time's up!",'Koniec czasu!')}</div>`;
  return h+`</div>`;}
function qbEndHtml(){const b=QB.board||[],rk=QB.place||qbRank(b,QB_ID),top=b.slice(0,3);while(top.length<3)top.push(null);
  const pod=`<div class="fr-podium qb-podium">${[1,0,2].map(i=>{const r=top[i];if(!r)return `<div class="fr-step s${i+1} empty"><div class="fr-block"><span>${i+1}</span></div></div>`;
    return `<div class="fr-step s${i+1} ${r.id===QB_ID?'me':''}"><div class="fr-stand">${i===0?'<span class="fr-crown">👑</span>':''}${qbLeoFull(r.leo)}</div><b>${_qe(r.name)}${r.id===QB_ID?` <small>(${T2('you','ty')})</small>`:''}</b><em>${r.score} ${T2('pts','pkt')}</em><div class="fr-block"><span>${['🥇','🥈','🥉'][i]}</span></div></div>`;}).join('')}</div>`;
  const last=rk>=b.length&&b.length>1;const head=rk===1?T2('You won the battle!','Wygrałeś bitwę!')+' 🏆':rk<=3&&!last?T2(`Great game — you came #${rk}!`,`Świetna gra — jesteś na ${rk}. miejscu!`):T2(`You came #${rk}. Play again and climb up!`,`Jesteś na ${rk}. miejscu. Zagraj jeszcze raz i idź w górę!`);
  let h=`<div class="panel qb-end">${zoneTag(T2('BATTLE OVER','KONIEC BITWY'))}<h2 class="title">${head}</h2>${pod}
    ${QB.coins?`<p class="qb-coins">+${QB.coins} 🪙</p>`:''}<h3 class="qb-h3">${T2('Final ranking','Ranking końcowy')}</h3>${qbBoardHtml(b,10)}<div class="fr-btns qb-start">`;
  if(QB.host&&!QB.quick)h+=`<button class="btn btn-gold big" onclick="qbAgain()">🔁 ${T2('Play again','Zagraj jeszcze raz')}</button>`;
  else if(QB.host&&QB.bots)h+=`<button class="btn btn-gold big" onclick="qbBotGame()">🔁 ${T2('Play again','Zagraj jeszcze raz')}</button>`;
  else if(QB.quick)h+=`<button class="btn btn-gold big" onclick="qbQuick()">⚡ ${T2('Find another player','Znajdź kolejnego gracza')}</button>`;
  else h+=`<p class="sub">${T2('Stay here — the host can start another round.','Zostań tutaj — gospodarz może zacząć kolejną rundę.')}</p>`;
  return h+`<button class="btn secondary" onclick="qbLeave()">${T2('Back to Quiz battle','Wróć do bitwy quizowej')}</button></div></div>`;}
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
  if(QB.scr==='home'){QB._typed=null;QB._pin=null;}
  if(LANG==='pl'&&typeof applyLang==='function')applyLang(st);
  if(!live)return;}
function qbCopy(t){const done=()=>_comboToastText(T2('📋 Copied','📋 Skopiowano'));
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>{});}
async function qbShare(){const url=siteUrl()+'?battle='+QB.pin,txt=T2(`Join my Leogrow quiz battle! PIN: ${qbFmtPin(QB.pin)}`,`Dołącz do mojej bitwy quizowej w Leogrow! PIN: ${qbFmtPin(QB.pin)}`);
  if(navigator.share){try{await navigator.share({title:'Leogrow',text:txt,url});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  qbCopy(txt+' '+url);}

/* invite links: leogrow.netlify.app/?battle=123456 */
(function(){try{const q=new URLSearchParams(location.search),p=String(q.get('battle')||'').replace(/\D/g,'');
  if(p.length===6){QB.joinPin=p;q.delete('battle');const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);VIEW={track:'battle',level:null};}}catch(e){}})();

/* ---------- page, menu and home shortcut ---------- */
function qbHomeCard(){return `<a href="#" class="qb-homecard" onclick="nav('battle');return false;"><span class="qb-hc-ic">⚔️</span>
  <span class="qb-hc-txt"><small>${T2('NEW · PLAY LIVE','NOWE · GRA NA ŻYWO')}</small><b>${T2('Quiz battle','Bitwa quizowa')}</b><em>${T2('Play a quiz against other learners, friends or Leo bots','Zagraj w quiz z innymi uczniami, znajomymi albo botami Leo')}</em></span><span class="qb-hc-go">›</span></a>`;}
(function(){
  const _rc=renderCourse;renderCourse=function(){
    if(VIEW.track==='battle'){document.body.classList.toggle('adult',!!(PROF()&&PROF().track==='adults'));
      if(QB.scr==='home')qbKeepName();
      QB._drawn=QB.scr;$('courseView').innerHTML=courseShell(testerBar()+`<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 Home</a><span>›</span><b>⚔️ ${T2('Quiz battle','Bitwa quizowa')}</b></div><div id="qbStage" class="qb-stage scr-${QB.scr}">${qbHtml()}</div>`);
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
    const it=`<a href="#" class="sn-item ${VIEW.track==='battle'?'on':''}" onclick="nav('battle');return false;"><span>⚔️</span><b>${T2('Quiz battle','Bitwa quizowa')}</b><small class="qb-new">${T2('NEW','NOWE')}</small></a>`;
    const i=h.indexOf(`<b>${T2('Friends','Znajomi')}</b>`);if(i>=0){const e=h.indexOf('</a>',i)+4;return h.slice(0,e)+it+h.slice(e);}return h.replace('</aside>',it+'</aside>');};
  if(typeof mhDockHtml==='function'){const _dk=mhDockHtml;mhDockHtml=function(main){const h=_dk(main);
    const t=`<button class="mh-tile qb-tile" onclick="nav('battle')"><span class="mh-ic">⚔️</span><small>${T2('Battle','Bitwa')}</small></button>`;
    const n=(h.match(/class="mh-tile/g)||[]).length+1;
    return h.replace(/style="--n:\d+"/,`style="--n:${n}"`).replace(/(<button class="mh-tile[^"]*" onclick="nav\('shop'\)")/,t+'$1');};}
  window.addEventListener('beforeunload',()=>{try{if(QB.net)QB.net.close();if(QB.mnet)QB.mnet.close();}catch(e){}});
})();
/* is the right column on screen? then the Quiz battle card lives there, not in the middle */
(function(){if(typeof fitSidePanels!=='function')return;const _f=fitSidePanels;fitSidePanels=function(){
  const sp=document.querySelector('#courseView .side-panels');
  document.body.classList.toggle('qb-side',!!(sp&&getComputedStyle(sp).display!=='none'&&sp.querySelector('.qb-side-card')));
  return _f.apply(this,arguments);};})();
Object.assign(PL_UI,{"⚔️ Quiz battle":"⚔️ Bitwa quizowa"});
