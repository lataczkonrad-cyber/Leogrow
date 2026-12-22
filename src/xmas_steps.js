/* =====================================================================
   CHRISTMAS GAMES — used by the Christmas bonus lessons (units_zz_xmas.js)
   and by the Christmas standalone lessons (branch claude/project-thread-ntnwbe)
   "advent"  — Advent calendar: tap a door, answer, the door opens
   "tree"    — Decorate the tree: every right answer hangs a bauble, the star lights at the end
   "gifts"   — What's in the present? Clues one by one, fewer clues = more points
   "sort"    — Santa's sacks: put every present (word / sentence) in the right sack
   "cracker" — Christmas crackers: pull, read the joke, choose the punchline, learn the wordplay
   The final test can be untimed (zone flag untimed:true).
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);}
const ok=()=>{try{sfxCorrect();}catch(e){try{sfx('ok');}catch(_){}}};
const miss=()=>{try{sfxWrong();}catch(e){}try{registerWrongAnswer();}catch(e){}};
const pts=n=>{try{addScore(n);}catch(e){}};
const say=t=>{try{speak(t);}catch(e){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const plain=s=>String(s).replace(/<[^>]+>/g,'');
const rnd=(k,a,b)=>{const x=Math.sin(k*9301+49297)*233280;return a+(x-Math.floor(x))*(b-a);};
const mix=(k,n)=>{const a=Array.from({length:n},(_,j)=>j);for(let j=n-1;j>0;j--){const r=Math.floor(rnd(k*31+j,0,j+1));[a[j],a[r]]=[a[r],a[j]];}return a;};
const head=(tag,z,sub)=>`${zoneTag(tag)}<h2 class="title">${z.title}</h2>${sub!==false&&z.sub?`<p class="sub">${z.sub}</p>`:''}`;
function finish(i,tag,okN,n,msg,extra){const z=zones[i],s=PX[i];if(!s.rec){s.rec=1;recordZoneStars(okN,n);}
  return `${head(tag,z,false)}${extra||''}<div class="xg-done"><div class="xg-big">🎉</div>${msg||`Right the first time: <b>${okN} / ${n}</b>`}</div><div class="xg-row"><button class="btn secondary" onclick="XG_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
window.XG_again=i=>{delete PX[i];rp();};
const optsHtml=(i,fn,opts,ord,wrong,extraCls)=>`<div class="xg-opts ${extraCls||''}">${ord.map(j=>`<button class="xg-opt${wrong&&wrong[j]?' wrong':''}" ${wrong&&wrong[j]?'disabled':''} onclick="${fn}(${i},${j})">${opts[j]}</button>`).join('')}</div>`;

/* ---------- advent calendar ---------- */
function adRender(i){const z=zones[i],D=z.doors,n=D.length,s=pst(i,()=>({open:{},cur:null,miss:{},wrong:{},ok:0,ord:{}}));
  const opened=Object.keys(s.open).length;
  if(opened>=n)return finish(i,'ADVENT CALENDAR',s.ok,n,`You opened all ${n} doors! 🎄<br>Right the first time: <b>${s.ok} / ${n}</b>`,adGrid(i,true));
  let q='';
  if(s.cur==null)q=`<div class="ad-q idle">👆 Tap a door with a number. Answer the question and the door opens!</div>`;
  else{const d=D[s.cur],ord=s.ord[s.cur]||(s.ord[s.cur]=shuffle(d.opts.map((_,j)=>j)));
    q=`<div class="ad-q"><span class="ad-day">${s.cur+1}</span><div class="ad-qt">${d.q}${d.say?` <button class="xg-say" onclick="AD_say(${i})">🔊</button>`:''}</div>${optsHtml(i,'AD_pick',d.opts,ord,s.wrong[s.cur],d.opts.join('').length>60?'':'row')}</div>`;}
  return `${head('ADVENT CALENDAR',z)}<div class="xg-bar"><span>🚪 ${opened} / ${n} doors open</span></div>${q}${adGrid(i,false)}${navRow(true)}`;}
function adGrid(i,all){const z=zones[i],D=z.doors,n=D.length,s=PX[i],ord=mix(n+7,n);
  return `<div class="ad-cal">${ord.map(d=>{const o=s.open[d]||all;return `<button class="ad-door${o?' open':''}${s.cur===d&&!o?' cur':''}" ${o?'disabled':''} onclick="AD_open(${i},${d})" style="--r:${rnd(d,-2.5,2.5).toFixed(1)}deg"><span class="ad-num">${d+1}</span>${o?`<span class="ad-pic">${D[d].pic||'⭐'}</span><small>${D[d].show||plain(D[d].opts[0])}</small>`:''}</button>`;}).join('')}</div>`;}
window.AD_open=(i,d)=>{PX[i].cur=d;try{sfx('tap');}catch(e){}rp();};
window.AD_say=i=>{const s=PX[i];say(zones[i].doors[s.cur].say);};
window.AD_pick=(i,j)=>{const s=PX[i],d=s.cur,door=zones[i].doors[d];
  if(j===0){s.open[d]=1;if(!s.miss[d]){s.ok++;pts(5);}ok();s.cur=null;say(door.speak||plain(door.opts[0]));}
  else{(s.wrong[d]=s.wrong[d]||{})[j]=1;s.miss[d]=1;miss();}rp();};

/* ---------- decorate the tree ---------- */
const TR_SLOTS=[[50,30],[41,42],[60,44],[33,56],[52,58],[68,57],[27,70],[43,72],[60,73],[75,71],[36,84],[66,85],[50,86],[22,83],[80,84],[50,46]];
const TR_COL=['#e63946','#ffd23f','#3fa7ff','#ff7ac6','#a26bff','#ff9f1c','#2ec4b6','#ffffff'];
function trTree(n,lit){let b='';for(let k=0;k<n;k++){const [x,y]=TR_SLOTS[k%TR_SLOTS.length],c=TR_COL[k%TR_COL.length];
    b+=`<g class="tr-b" style="animation-delay:${(k%5)*.25}s"><line x1="${x}" y1="${y-4}" x2="${x}" y2="${y-2.2}" stroke="#c9a227" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="3.2" fill="${c}" stroke="#00000033" stroke-width=".4"/><circle cx="${x-1}" cy="${y-1}" r=".9" fill="#fff" opacity=".7"/></g>`;}
  let lights='';if(lit)for(let k=0;k<22;k++){const t=k/22;const y=26+t*62,w=6+t*30,x=50+Math.sin(k*2.3)*w;lights+=`<circle class="tr-l" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.1" fill="${['#fff6a8','#ff9aa5','#a8e6ff'][k%3]}" style="animation-delay:${(k%4)*.3}s"/>`;}
  return `<svg class="tr-svg" viewBox="0 0 100 104"><rect x="45" y="90" width="10" height="10" rx="1.5" fill="#7a4a24"/>
  <path d="M50 14 L26 46 H37 L18 70 H31 L12 92 H88 L69 70 H82 L63 46 H74Z" fill="#1f7a47" stroke="#0f5530" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M50 14 L40 30 M50 14 L60 30 M30 52 Q50 60 70 52 M24 76 Q50 84 76 76" stroke="#2c9c5c" stroke-width="1.2" fill="none" opacity=".7"/>
  ${lights}${b}<path class="tr-star${lit?' on':''}" d="M50 2l3 6.3 6.9.8-5.1 4.7 1.4 6.8L50 17.2l-6.2 3.4 1.4-6.8-5.1-4.7 6.9-.8z" fill="${lit?'#ffd23f':'#d9d2b8'}" stroke="#b88a00" stroke-width=".8"/></svg>`;}
function trRender(i){const z=zones[i],I=z.items,n=I.length,s=pst(i,()=>({k:0,ok:0,miss:false,wrong:{},ord:{}}));
  if(s.k>=n)return finish(i,'DECORATE THE TREE',s.ok,n,`The tree is ready — the star is shining! ⭐<br>Right the first time: <b>${s.ok} / ${n}</b>`,`<div class="tr-wrap done">${trTree(n,true)}</div>`);
  const it=I[s.k],ord=s.ord[s.k]||(s.ord[s.k]=shuffle(it.opts.map((_,j)=>j)));
  return `${head('DECORATE THE TREE',z)}<div class="tr-wrap"><div class="tr-side">${trTree(s.k,false)}<div class="xg-bar"><span>🎄 ${s.k} / ${n} baubles</span></div></div>
  <div class="tr-q"><div class="tr-qt">${it.q}${it.say?` <button class="xg-say" onclick="TR_say(${i})">🔊</button>`:''}</div>
  <div class="tr-balls">${ord.map((j,k)=>`<button class="tr-ball${s.wrong[j]?' wrong':''}" ${s.wrong[j]?'disabled':''} style="--c:${TR_COL[(j+s.k)%TR_COL.length]}" onclick="TR_pick(${i},${j})"><i></i><span>${it.opts[j]}</span></button>`).join('')}</div>
  <p class="xg-msg">${s.msg||''}</p></div></div>${navRow(true)}`;}
window.TR_say=i=>say(zones[i].items[PX[i].k].say);
window.TR_pick=(i,j)=>{const s=PX[i],it=zones[i].items[s.k];
  if(j===0){if(!s.miss){s.ok++;pts(5);}ok();if(it.speak!==false)say(it.speak||plain(it.full||it.opts[0]));s.k++;s.miss=false;s.wrong={};s.msg=it.why?`✅ ${it.why}`:'';}
  else{s.wrong[j]=1;s.miss=true;miss();s.msg='❌ Try another bauble!';}rp();};

/* ---------- what's in the present? ---------- */
function gfRender(i){const z=zones[i],R=z.rounds,n=R.length,s=pst(i,()=>({k:0,c:1,score:0,wrong:{},got:false}));
  const max=n*3;
  if(s.k>=n){const okN=Math.round(s.score/3);return finish(i,"WHAT'S IN THE PRESENT?",okN,n,`Presents opened: <b>${n}</b> · points: <b>${s.score} / ${max}</b> 🎁`);}
  const r=R[s.k],C=z.choices;
  const clues=r.clues.slice(0,s.got?r.clues.length:s.c).map((c,k)=>`<li><b>${k+1}</b> ${c}</li>`).join('');
  const ans=C.find(c=>c[0]===r.a)||[r.a,'🎁'];
  return `${head("WHAT'S IN THE PRESENT?",z)}<div class="xg-bar"><span>🎁 ${s.k+1} / ${n}</span><span>⭐ ${s.score} points</span></div>
  <div class="gf-top"><div class="gf-box${s.got?' open':''}">${s.got?`<span class="gf-in">${ans[1]}</span>`:'<span class="gf-lid"></span><span class="gf-body"></span><span class="gf-bow">🎀</span>'}</div>
  <div class="gf-clues"><ol>${clues}</ol>${s.got?`<div class="gf-yes">✅ It's ${z.article===false?'':(/^[aeiou]/i.test(r.a)?'an ':'a ')}<b>${r.a}</b>! ${s.pts?`+${s.pts} ⭐`:''}</div>`:`<div class="gf-hint">${s.c<r.clues.length?`Guess now for <b>${4-s.c}</b> ⭐ — or wrong guess = next clue`:'Last clue! 1 ⭐'}</div>`}</div></div>
  ${s.got?`<div class="xg-row"><button class="btn btn-gold" onclick="GF_next(${i})">${s.k+1<n?'Next present →':'Finish ✔'}</button></div>`:
  `<div class="gf-ch">${C.map((c,j)=>`<button class="gf-c${s.wrong[j]?' wrong':''}" ${s.wrong[j]?'disabled':''} onclick="GF_pick(${i},${j})"><span>${c[1]}</span><b>${c[0]}</b></button>`).join('')}</div>`}
  ${navRow(true)}`;}
window.GF_pick=(i,j)=>{const z=zones[i],s=PX[i],r=z.rounds[s.k];
  if(z.choices[j][0]===r.a){s.got=true;s.pts=Math.max(1,4-s.c);s.score+=s.pts;pts(s.pts*2);ok();say((z.article===false?'':(/^[aeiou]/i.test(r.a)?'It\'s an ':'It\'s a '))+r.a+'!');}
  else{s.wrong[j]=1;miss();if(s.c<r.clues.length)s.c++;}rp();};
window.GF_next=i=>{const s=PX[i];s.k++;s.c=1;s.wrong={};s.got=false;s.pts=0;rp();};

/* ---------- Santa's sacks ---------- */
function soRender(i){const z=zones[i],I=z.items,n=I.length,s=pst(i,()=>({k:0,ok:0,miss:false,cnt:{},ord:shuffle(I.map((_,j)=>j)),msg:''}));
  const sacks=b=>`<div class="so-sacks">${z.bins.map((b,j)=>`<button class="so-sack${s.bad===j?' wrong':''}" ${s.k>=n?'disabled':''} onclick="SO_pick(${i},${j})"><span class="so-e">${b.e}</span><b>${b.n}</b><small>${s.cnt[j]||0} inside</small></button>`).join('')}</div>`;
  if(s.k>=n)return finish(i,"SANTA'S SACKS",s.ok,n,`Every present is in the right sack! 🛷<br>Right the first time: <b>${s.ok} / ${n}</b>`,sacks());
  const it=I[s.ord[s.k]];
  return `${head("SANTA'S SACKS",z)}<div class="xg-bar"><span>🎁 ${s.k+1} / ${n}</span></div>
  <div class="so-belt"><div class="so-gift" style="--h:${Math.round(rnd(s.k,0,360))}"><span class="so-tag">${it[0]}</span>${z.say?`<button class="xg-say" onclick="SO_say(${i})">🔊</button>`:''}</div></div>
  <p class="xg-msg">${s.msg}</p>${sacks()}${navRow(true)}`;}
window.SO_say=i=>{const s=PX[i];say(plain(zones[i].items[s.ord[s.k]][0]));};
window.SO_pick=(i,j)=>{const z=zones[i],s=PX[i],it=z.items[s.ord[s.k]];
  if(it[1]===j){if(!s.miss){s.ok++;pts(3);}s.cnt[j]=(s.cnt[j]||0)+1;s.k++;s.miss=false;s.bad=null;s.msg=it[2]?`✅ ${it[2]}`:'';ok();}
  else{s.miss=true;s.bad=j;s.msg=`❌ Not in “${z.bins[j].n}”. Try again!`;miss();}rp();};

/* ---------- Christmas crackers ---------- */
function crRender(i){const z=zones[i],I=z.items,n=I.length,s=pst(i,()=>({k:0,ok:0,pulled:false,wrong:{},miss:false,done:false,ord:{}}));
  if(s.k>=n)return finish(i,'CHRISTMAS CRACKERS',s.ok,n,`All ${n} crackers pulled! 👑<br>Right the first time: <b>${s.ok} / ${n}</b>`);
  const it=I[s.k];let body;
  if(!s.pulled)body=`<div class="cr-wrap"><button class="cr-crk" onclick="CR_pull(${i})"><span class="cr-end l"></span><span class="cr-mid">PULL!</span><span class="cr-end r"></span></button><p class="xg-msg">Tap the cracker to pull it! 💥</p></div>`;
  else{const ord=s.ord[s.k]||(s.ord[s.k]=shuffle(it.a.map((_,j)=>j)));
    body=`<div class="cr-wrap pulled"><div class="cr-crk open"><span class="cr-end l"></span><span class="cr-hat">👑</span><span class="cr-end r"></span></div></div>
    <div class="cr-joke"><span>📜</span><div>${it.q} <button class="xg-say" onclick="CR_say(${i})">🔊</button></div></div>
    ${s.done?`<div class="cr-ans">😂 <b>${it.a[0]}</b></div><div class="cr-why">💡 ${it.why}</div><div class="xg-row"><button class="btn btn-gold" onclick="CR_next(${i})">${s.k+1<n?'Next cracker →':'Finish ✔'}</button></div>`
      :`<p class="xg-msg">Which answer is the punchline?</p>${optsHtml(i,'CR_pick',it.a,ord,s.wrong)}`}`;}
  return `${head('CHRISTMAS CRACKERS',z)}<div class="xg-bar"><span>💥 ${s.k+1} / ${n}</span></div>${body}${navRow(true)}`;}
window.CR_pull=i=>{PX[i].pulled=true;try{sfx('pop');}catch(e){try{sfxCorrect();}catch(_){}}rp();};
window.CR_say=i=>say(plain(zones[i].items[PX[i].k].q));
window.CR_pick=(i,j)=>{const s=PX[i],it=zones[i].items[s.k];
  if(j===0){s.done=true;if(!s.miss){s.ok++;pts(5);}ok();say(plain(it.q)+' '+plain(it.a[0]));}
  else{s.wrong[j]=1;s.miss=true;miss();}rp();};
window.CR_next=i=>{const s=PX[i];s.k++;s.pulled=false;s.done=false;s.wrong={};s.miss=false;rp();};

/* ---------- wire them in ---------- */
const R={advent:adRender,tree:trRender,gifts:gfRender,sort:soRender,cracker:crRender};
Object.keys(R).forEach(t=>GRADED.add(t));
const _rz=renderZone;
renderZone=function(i){const z=zones[i];
  if(z&&R[z.type])return R[z.type](i);
  let h=_rz.apply(this,arguments);
  if(z&&z.type==='unittest'&&z.untimed){
    h=h.replace(` · ${z.minutes} minutes`,' · no time limit')
       .replace(/⏱️ The clock starts[^<]*<b>Start the test<\/b>[^<]*/,'🕊️ There is no clock — take your time. Tap <b>Finish the test</b> when you are ready.')
       .replace(/<span id="shtClock" class="sht-clock">[^<]*<\/span>/,`<span class="sht-clock">${/✔ Finished/.test(h)?'✔ Finished':'🕊️ No time limit'}</span>`)
       .replace('Start the test ⏱️','Start the test ▶');}
  return h;};
const _st=window.SH_utStart;
window.SH_utStart=function(i){const z=zones[i];if(z&&z.untimed){const m=z.minutes;z.minutes=1e6;try{_st(i);}finally{z.minutes=m;}}else _st(i);};
const _zt=zoneTasks;
zoneTasks=function(z){switch(z.type){case'advent':return z.doors.length;case'tree':case'sort':case'cracker':return z.items.length;case'gifts':return z.rounds.length*2;}return _zt(z);};

/* ---------- gentle snow while a Christmas lesson is open (transform/opacity only) ---------- */
function snowOn(on){let sn=document.getElementById('xmSnow');
  if(!on){if(sn)sn.remove();document.body.classList.remove('xmas-lesson');return;}
  document.body.classList.add('xmas-lesson');if(sn)return;
  sn=document.createElement('div');sn.id='xmSnow';sn.setAttribute('aria-hidden','true');let h='';
  for(let k=0;k<26;k++){const x=(k*37)%100,s=8+(k*7)%12,d=10+(k*5)%10,dl=-(k*1.7)%14,dx=((k*13)%60)-30;
    h+=`<i style="left:${x}%;font-size:${s}px;animation-duration:${d}s;animation-delay:${dl}s;--dx:${dx}px">${k%3?'•':'❄'}</i>`;}
  sn.innerHTML=h;document.body.prepend(sn);}
const _olx=openLesson;openLesson=function(){const r=_olx.apply(this,arguments);try{const x=!!(activeLesson&&activeLesson.xmas);snowOn(x);if(x)CONFETTI.splice(0,CONFETTI.length,'❄️','🎄','⭐','🎁','🔔');}catch(e){}return r;};
if(typeof showCourse==='function'){const _sc=showCourse;showCourse=function(){try{snowOn(false);}catch(e){}return _sc.apply(this,arguments);};}

const css=document.createElement('style');css.textContent=`
body:not(.in-lesson) #xmSnow{display:none}
#xmSnow{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
#xmSnow i{position:absolute;top:-24px;color:#fff;opacity:.75;font-style:normal;text-shadow:0 0 4px #9ab;animation:xmFall linear infinite;will-change:transform}
@keyframes xmFall{to{transform:translate3d(var(--dx),110vh,0)}}
@media (prefers-reduced-motion:reduce){#xmSnow{display:none}}
img.ffp{width:1.1em;height:1.1em;vertical-align:-.2em;object-fit:contain;display:inline-block}
.xg-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:12px 0}
.xg-msg{text-align:center;font-weight:800;min-height:22px;margin:8px 0;color:var(--navy)}
.xg-done{background:var(--gold-pale);border:2px solid var(--gold);border-radius:16px;padding:12px;text-align:center;font-size:17px;margin:12px 0;color:var(--navy)}
.xg-big{font-size:46px;line-height:1.1}
.xg-bar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0 10px}
.xg-bar span{background:var(--navy);color:#fff;border-radius:999px;padding:5px 14px;font-weight:800;font-size:14px}
.xg-say{border:2px solid var(--gold);background:#fff;border-radius:999px;cursor:pointer;font-size:16px;padding:2px 8px;vertical-align:middle}
.xg-opts{display:grid;gap:8px;margin:10px 0}.xg-opts.row{grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}
.xg-opt{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:12px 14px;font:inherit;font-weight:800;font-size:17px;color:var(--navy);cursor:pointer;transition:transform .1s;text-align:center}
.xg-opt:hover:not(:disabled){border-color:var(--gold);transform:translateY(-1px)}
.xg-opt.wrong,.tr-ball.wrong,.gf-c.wrong,.so-sack.wrong{border-color:#e0475b!important;background:#ffe3e3!important;opacity:.7;animation:xgShake .35s}
@keyframes xgShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
/* advent */
.ad-q{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center;background:var(--gold-pale);border:2px solid var(--gold);border-radius:18px;padding:12px 16px;margin:0 0 14px}
.ad-q.idle{display:block;text-align:center;font-weight:800;color:var(--navy)}
.ad-q .xg-opts{grid-column:1/-1;margin:4px 0 0}
.ad-day{width:52px;height:52px;border-radius:14px;background:#c8102e;color:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',sans-serif}
.ad-qt{font-weight:800;font-size:19px;color:var(--navy)}
.ad-cal{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:14px;border-radius:22px;background:linear-gradient(160deg,var(--navy2),var(--navy));box-shadow:inset 0 0 0 4px var(--gold)}
.ad-door{position:relative;aspect-ratio:1/1.05;border:2px dashed #ffffff88;border-radius:12px;background:linear-gradient(160deg,#c8102e,#8e0b21);color:#fff;font:inherit;cursor:pointer;transform:rotate(var(--r));transition:transform .15s;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:4px}
.ad-door:nth-child(3n+2){background:linear-gradient(160deg,#1f7a47,#0f5530)}.ad-door:nth-child(4n+3){background:linear-gradient(160deg,#d9a21b,#a8740a)}
.ad-door:hover:not(:disabled){transform:rotate(0) scale(1.06)}
.ad-door.cur{box-shadow:0 0 0 4px #fff,0 0 18px #fff;transform:scale(1.06)}
.ad-num{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:28px;text-shadow:0 2px 0 #0004}
.ad-door.open{background:#fffdf6!important;border:2px solid var(--gold);color:var(--navy);cursor:default}
.ad-door.open .ad-num{position:absolute;top:2px;left:6px;font-size:13px;text-shadow:none;color:#c8102e}
.ad-pic{font-size:34px;line-height:1}.ad-pic img.emj{width:36px;height:36px}
.ad-door small{font-weight:800;font-size:11px;line-height:1.1;text-align:center;margin-top:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis}
/* tree */
.tr-wrap{display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:18px;align-items:center}
.tr-wrap.done{display:block;max-width:340px;margin:0 auto}
.tr-svg{width:100%;display:block;filter:drop-shadow(0 8px 14px #0003)}
.tr-b{animation:trSwing 2.6s ease-in-out infinite;transform-origin:center top;transform-box:fill-box}
@keyframes trSwing{50%{transform:rotate(6deg)}}
.tr-l{animation:trTw 1.2s steps(2) infinite}@keyframes trTw{50%{opacity:.25}}
.tr-star.on{filter:drop-shadow(0 0 4px #ffd23f)}
.tr-qt{font-weight:800;font-size:20px;color:var(--navy);background:var(--gold-pale);border:2px solid var(--gold);border-radius:16px;padding:12px 16px;text-align:center}
.tr-balls{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:16px}
.tr-ball{position:relative;border:none;background:none;cursor:pointer;font:inherit;padding:0;display:flex;flex-direction:column;align-items:center;min-width:110px;transition:transform .15s}
.tr-ball i{width:26px;height:10px;background:linear-gradient(#e6c75a,#b88a00);border-radius:4px 4px 2px 2px;margin-bottom:-3px;z-index:1}
.tr-ball span{min-width:110px;min-height:70px;border-radius:999px;background:radial-gradient(circle at 32% 28%,#fff9 0 10%,transparent 34%),var(--c);border:3px solid #0002;display:flex;align-items:center;justify-content:center;padding:10px 16px;font-weight:900;font-size:16px;color:#1b1b2f;text-shadow:0 1px 0 #fff8;box-shadow:0 6px 12px #0002}
.tr-ball:hover:not(:disabled){transform:translateY(-3px) rotate(-3deg)}
.tr-ball.wrong{background:none!important}.tr-ball.wrong span{filter:grayscale(1);opacity:.5}
/* gifts */
.gf-top{display:grid;grid-template-columns:170px 1fr;gap:18px;align-items:center;margin:4px 0 12px}
.gf-box{position:relative;height:160px;display:flex;align-items:flex-end;justify-content:center}
.gf-body{width:130px;height:100px;border-radius:10px;background:linear-gradient(90deg,transparent 44%,var(--gold) 44% 56%,transparent 56%),linear-gradient(160deg,#e63946,#a4161a);box-shadow:0 8px 14px #0003}
.gf-lid{position:absolute;bottom:96px;width:146px;height:30px;border-radius:8px;background:linear-gradient(90deg,transparent 45%,var(--gold) 45% 55%,transparent 55%),linear-gradient(160deg,#ff5d6c,#c8102e);animation:gfWob 2s ease-in-out infinite;z-index:1}
.gf-bow{position:absolute;bottom:112px;font-size:44px;z-index:2;animation:gfWob 2s ease-in-out infinite}.gf-bow img.emj{width:48px;height:48px}
@keyframes gfWob{50%{transform:translateY(-4px) rotate(2deg)}}
.gf-box.open{align-items:center}.gf-in{font-size:96px;line-height:1;animation:gfPop .4s}.gf-in img.emj{width:110px;height:110px}
@keyframes gfPop{from{transform:scale(.3)}}
.gf-clues ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.gf-clues li{background:#fff;border:2px solid #e4e1f0;border-radius:14px;padding:10px 14px;font-weight:700;font-size:17px;color:var(--navy);animation:gfPop .3s}
.gf-clues li b{display:inline-block;width:26px;height:26px;border-radius:50%;background:var(--gold);color:var(--navy);text-align:center;line-height:26px;margin-right:6px;font-size:14px}
.gf-hint{margin-top:8px;font-weight:700;color:#6b6f8e;font-size:14px}.gf-yes{margin-top:10px;font-size:20px;font-weight:800;color:#1f7a47}
.gf-ch{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.gf-c{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:8px 6px;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--navy);transition:transform .1s}
.gf-c:hover:not(:disabled){border-color:var(--gold);transform:translateY(-2px)}.gf-c span{font-size:30px;line-height:1.1}.gf-c span img.emj{width:32px;height:32px}.gf-c b{font-size:14px}
/* sort */
.so-belt{background:repeating-linear-gradient(90deg,#d9d2c3 0 18px,#cbc2b0 18px 36px);border-radius:16px;padding:18px 12px;display:flex;justify-content:center;box-shadow:inset 0 -6px 0 #0001}
.so-gift{position:relative;min-width:220px;max-width:560px;border-radius:14px;padding:18px 22px;background:linear-gradient(90deg,transparent 46%,#fff8 46% 54%,transparent 54%),hsl(var(--h),70%,55%);color:#fff;font-weight:900;font-size:21px;text-align:center;text-shadow:0 2px 2px #0005;box-shadow:0 8px 14px #0003;animation:soIn .35s}
.so-gift .xg-say{position:absolute;right:-10px;top:-12px}
.so-tag{display:inline-block;background:#fff;color:var(--navy);text-shadow:none;border-radius:10px;padding:6px 12px;font-size:19px;line-height:1.3}
@keyframes soIn{from{transform:translateX(-60px);opacity:0}}
.so-sacks{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:6px}
.so-sack{border:3px solid #8a5a2b;border-radius:28px 28px 18px 18px;background:linear-gradient(180deg,#c99a63,#9c6a37);color:#fff;font:inherit;cursor:pointer;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;transition:transform .12s;text-shadow:0 1px 2px #0006}
.so-sack:hover:not(:disabled){transform:translateY(-3px)}.so-e{font-size:34px;line-height:1.1}.so-e img.emj{width:36px;height:36px}.so-sack b{font-size:16px}.so-sack small{font-weight:700;opacity:.9}
/* crackers */
.cr-wrap{display:flex;flex-direction:column;align-items:center;margin:8px 0}
.cr-crk{display:flex;align-items:center;border:none;background:none;cursor:pointer;padding:10px;font:inherit}
.cr-mid,.cr-hat{width:200px;height:74px;border-radius:12px;background:repeating-linear-gradient(45deg,#c8102e 0 14px,#e63946 14px 28px);color:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center;letter-spacing:3px;text-shadow:0 2px 3px #0006;box-shadow:inset 0 0 0 3px var(--gold)}
.cr-end{width:56px;height:54px;background:linear-gradient(#ffd23f,#d9a21b);clip-path:polygon(0 0,100% 22%,100% 78%,0 100%,22% 50%)}
.cr-end.r{transform:scaleX(-1)}
.cr-crk:not(.open):hover .cr-mid{animation:xgShake .4s}
.cr-crk.open .cr-end.l{transform:translateX(-30px) rotate(-14deg);transition:transform .3s}.cr-crk.open .cr-end.r{transform:scaleX(-1) translateX(-30px) rotate(-14deg)}
.cr-hat{background:none;box-shadow:none;font-size:54px;width:120px}.cr-hat img.emj{width:60px;height:60px}
.cr-joke{display:flex;gap:12px;align-items:center;background:#fffdf3;border:2px dashed var(--gold);border-radius:16px;padding:14px 18px;font-size:20px;font-weight:800;color:var(--navy);max-width:720px;margin:0 auto}
.cr-joke>span{font-size:34px}
.cr-ans{text-align:center;font-size:21px;margin:14px 0 6px;color:#1f7a47}
.cr-why{background:var(--gold-pale);border-radius:14px;padding:10px 14px;max-width:720px;margin:0 auto;color:var(--navy);font-weight:600}
@media (min-width:1000px){.ad-cal{grid-template-columns:repeat(8,1fr)}.ad-door{aspect-ratio:1/1}}
@media (max-width:700px){
 .ad-cal{grid-template-columns:repeat(4,1fr);gap:7px;padding:9px}.ad-num{font-size:22px}.ad-pic{font-size:26px}.ad-pic img.emj{width:28px;height:28px}.ad-door small{font-size:9px}
 .tr-wrap{grid-template-columns:1fr}.tr-side{max-width:230px;margin:0 auto}.tr-ball,.tr-ball span{min-width:96px}.tr-ball span{font-size:15px;min-height:60px}
 .gf-top{grid-template-columns:110px 1fr;gap:10px}.gf-box{height:120px;transform:scale(.75);transform-origin:center bottom}.gf-clues li{font-size:15px}
 .cr-mid,.cr-hat{width:150px;height:60px;font-size:20px}.cr-end{width:42px;height:44px}.cr-joke{font-size:17px}
 .so-gift{min-width:0;font-size:18px}.so-sacks{grid-template-columns:repeat(2,1fr)}
}`;document.head.appendChild(css);
})();
