/* ---------- calm home (phone, tablet and PC) ----------
   The home screen on phones keeps only what matters for today:
   1) your Leo + level + the big "next lesson" button,
   2) the streak, then the daily review card (dailyreview.js),
   3) four round icons: Business, Race, Exams, More (see mhDockHtml),
   4) the level path, with only the current unit open and short lesson cards.
   The full-size cards that used to stack on top (Premium banner, wallet, chests, league,
   daily card, review card) are hidden on this screen; their pages are one tap away.
   Since 2026-11-23 tablets and PC (>= 1024px) get the same calm home; the left menu box stays. */
const MH_MQ=window.matchMedia('(max-width:1023px)');
const MH_OPEN=new Set();   // units the learner opened by hand (kept across re-renders)
function _mhSafe(f,d){try{return f();}catch(e){return d;}}
function mhStatsHtml(){
  const n=_mhSafe(()=>streakOf(C.days),0), ring=_mhSafe(()=>goalRing(40),'');
  const c=_mhSafe(()=>coins(),null), ef=_mhSafe(()=>energyFree(),false), ev=_mhSafe(()=>energyNow(),null);
  return `<div class="mh-stats">
    <button class="mh-streak" onclick="openHabits()" title="${T2('Daily goal & reminder','Cel dnia i przypomnienie')}"><span class="mh-ring">${ring}</span><b class="${n?'':'zero'}">🔥 ${n}</b><small>${T2('day streak','dni z rzędu')}</small></button>
    ${c===null?'':`<button class="mh-pill" onclick="nav('shop')" title="${T2('Coins','Monety')}"><b>🪙 ${c}</b></button>`}
    ${ev===null?'':`<button class="mh-pill" onclick="nav('shop')" title="${T2('Energy','Energia')}"><b>⚡ ${ef?'∞':ev+'/'+EN_MAX}</b></button>`}
  </div>`;
}
/* 3) four round icons (user picked "4 icons + More", 2026-12-23): Business, Race, Exams, More.
   Young learners have no exams, so theirs are Race, Chests, Shop, More. Everything else opens in the More sheet.
   A new page gets a tile in mhMoreTiles(), not a card or an icon on the home page. */
const MH_DOTS='<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="5.5" cy="14" r="2.9"/><circle cx="14" cy="14" r="2.9"/><circle cx="22.5" cy="14" r="2.9"/></svg>';
const mhKids=()=>{const p=PROF();return !!p&&p.track==='kids';};
const mhChests=()=>_mhSafe(()=>chestsUnopened().length,0);
/* a small dot on More only when chests have come in since it was last opened */
const mhSeen=()=>+_mhSafe(()=>localStorage.getItem('lg_more_seen'),0)||0;
function mhDockHtml(){
  const tile=(ic,label,act,extra)=>`<button class="mh-tile" onclick="${act}"><span class="mh-ic">${ic}${extra||''}</span><small>${label}</small></button>`;
  const race=tile('🏁',T2('Race','Wyścig'),"nav('battle')"),ch=mhChests(),kids=mhKids();
  const it=kids?[race,tile('🎁',T2('Chests','Skrzynie'),"nav('chests')",ch?`<i>${ch}</i>`:''),tile('🛍️',T2('Shop','Sklep'),"nav('shop')")]
    :[tile('💼','Business',"nav('business')"),race,tile('🎯',T2('Exams','Egzaminy'),"nav('exam')")];
  it.push(tile(MH_DOTS,T2('More','Więcej'),'mhMore()',!kids&&ch>mhSeen()?`<em class="mh-dot"></em>`:''));
  return `<div class="mh-dock">${it.join('')}</div>`;
}
/* [picture, name, short note, what it opens] */
function mhMoreTiles(){
  const t=[],kids=mhKids(),ch=mhChests(),n=(k,en,pl)=>k?T2(en,pl):'';
  if(gcAdult())t.push(['📐',T2('Grammar','Gramatyka'),T2('Rules and practice','Zasady i ćwiczenia'),"nav('grammar')"]);
  const w=Object.keys(C.review||{}).length;
  t.push(['🔁',T2('Review','Powtórka'),w?T2(`Words saved: ${w}`,`Zapisane słowa: ${w}`):T2('5 minutes a day','5 minut dziennie'),'openDailyReview(drDoneToday())']);
  t.push(['📊',T2('Progress','Postęp'),T2('Your results','Twoje wyniki'),"nav('me')"]);
  if(tcShown()){const o=tcMyOpen().length;t.push(['🎓',tcLabel(),o?T2(`Homework: ${o}`,`Prace domowe: ${o}`):TC_ME.teacher?T2('Students and homework','Uczniowie i zadania'):T2('Homework','Prace domowe'),'tcOpenPage()']);}
  if(!kids)t.push(['🎁',T2('Chests','Skrzynie'),ch?T2(`${ch} to open`,`Do otwarcia: ${ch}`):T2('Weekly challenges','Wyzwania tygodnia'),"nav('chests')"]);
  if(_mhSafe(()=>frOn(),false)){const r=_mhSafe(()=>frMyRank(),'');t.push(['🏆',T2('League','Liga'),r?T2(`You are ${r}`,`Twoje miejsce: ${r}`):T2('Play with friends','Graj ze znajomymi'),"nav('friends')"]);}
  if(!kids)t.push(['🛍️',T2('Shop','Sklep'),T2('Spend your coins','Wydaj monety'),"nav('shop')"]);
  if(kids){t.push(['💼','Business',T2('English for work','Angielski do pracy'),"nav('business')"]);if(gcAdult())t.push(['🎯',T2('Exams','Egzaminy'),T2('Practice and mock tests','Ćwiczenia i próbne testy'),"nav('exam')"]);}
  if(document.querySelector('#courseView #premBanner'))t.push(['👑','Premium',T2('All lessons','Wszystkie lekcje'),'openPremium()']);
  return t;
}
function mhMore(){
  const c=_mhSafe(()=>coins(),null),ef=_mhSafe(()=>energyFree(),false),ev=_mhSafe(()=>energyNow(),null);
  const pills=`<div class="mh-mstats">${c===null?'':`<span>🪙 <b>${c}</b> ${T2('coins','monet')}</span>`}${ev===null?'':`<span>⚡ <b>${ef?'∞':ev+'/'+EN_MAX}</b> ${T2('energy','energii')}</span>`}</div>`;
  exSheet(T2('More','Więcej'),pills+`<div class="mh-more">${mhMoreTiles().map(([ic,l,s,act])=>`<button onclick="mhGo(()=>${act})"><span class="mh-mic">${ic}</span><span><b>${l}</b><small>${s}</small></span></button>`).join('')}</div>`,()=>{if(typeof lgMoreOut==='function'&&!MH_GOING)lgMoreOut();});
  try{localStorage.setItem('lg_more_seen',mhChests());}catch(e){}
  document.querySelectorAll('.mh-dot').forEach(d=>d.remove());
  if(typeof lgMoreIn==='function')lgMoreIn();
}
/* open a page from the sheet; if it was only a message or a window, the sheet's own history step is taken back */
let MH_GOING=false;
function mhGo(open){MH_GOING=true;try{exSheetOff(true);open();}finally{MH_GOING=false;}if(typeof lgMoreOut==='function')lgMoreOut();}
function mhToggleUnit(head){const b=head.closest('.unit-block');if(!b)return;const k=b.dataset.mh;
  const open=b.classList.toggle('mh-closed')===false; if(open)MH_OPEN.add(k);else MH_OPEN.delete(k);
  if(open)setTimeout(()=>b.scrollIntoView({behavior:'smooth',block:'start'}),60);}
function mhDecorate(){
  const main=document.querySelector('#courseView .course-main'); document.body.classList.remove('mh-on');
  if(!main||VIEW.track||(typeof PT!=='undefined'&&PT))return;
  const hero=main.querySelector('.my-hero'); if(!hero)return;
  main.classList.add('mh'); document.body.classList.add('mh-on');
  // 1) hero first, with a "free plan" line under the button
  const first=main.querySelector('#premBanner,.rw-mob,.ch-mob,.daily-card');
  if(first&&first!==hero)main.insertBefore(hero,first);
  const pb=main.querySelector('#premBanner>span');
  if(pb&&!hero.querySelector('.mh-plan'))hero.insertAdjacentHTML('beforeend',`<div class="mh-plan">${pb.innerHTML}</div>`);
  // 2) slim status row + 3) shortcuts
  hero.insertAdjacentHTML('afterend',mhStatsHtml()+mhDockHtml());
  // the "get the app" tip goes to the very end
  const ins=main.querySelector('.install-card'), ln=main.querySelector('.level-nav');
  if(ins&&ln)ln.after(ins);
  // 4) level path: only the current unit is open
  const blocks=[...main.querySelectorAll('.unit-block')]; if(!blocks.length)return;
  let cur=blocks.find(b=>b.querySelector('.lesson-card.next'))||blocks.find(b=>b.querySelector('.lesson-card:not(.done):not(.locked)'))||blocks.find(b=>b.querySelector('.lesson-card:not(.done)'))||blocks[0];
  blocks.forEach((b,i)=>{const c=b.querySelector('.lesson-card');b.dataset.mh=c?c.id:'u'+i;
    const cards=b.querySelectorAll('.lesson-card'),done=b.querySelectorAll('.lesson-card.done').length;
    const head=b.querySelector('.unit-head');
    if(head){head.setAttribute('onclick','mhToggleUnit(this)');head.insertAdjacentHTML('beforeend',`<span class="mh-count">${done}/${cards.length}</span>`);}
    if(b!==cur&&!MH_OPEN.has(b.dataset.mh))b.classList.add('mh-closed');
    if(b===cur)b.classList.add('mh-cur');});
  if(typeof applyLang==='function'&&LANG==='pl')applyLang(main);
}
(function(){
  const _rc=renderCourse;renderCourse=function(){const r=_rc.apply(this,arguments);try{mhDecorate();}catch(e){console.warn('Leogrow phone home:',e);}return r;};
  // turning a tablet or resizing a window across the PC edge redraws the home the right way
  const re=()=>{if(!activeLesson&&document.getElementById('courseView'))renderCourse();};
  if(MH_MQ.addEventListener)MH_MQ.addEventListener('change',re);else if(MH_MQ.addListener)MH_MQ.addListener(re);
})();

/* tablet/PC: every box in the right column (Daily goal, Friends league, Quiz battle, Premium) shares one height
   (user asked 2026-11-30). fitSidePanels() calls lgEqualize after each tightening step, so equal boxes still fit the screen. */
function lgEqualize(sp){const cs=[...sp.querySelectorAll(':scope>.sp-goal,:scope>.fr-sp,:scope>.qb-side-card,:scope>.sp-prem-big')];
  cs.forEach(c=>c.style.minHeight='');if(cs.length<2){sp.classList.remove('eqc');return;}sp.classList.add('eqc');
  /* keep the boxes slim (user: "they're too big"): tighten until the tallest box is about 120px */
  const tall=()=>Math.max(...cs.map(c=>c.getBoundingClientRect().height));
  for(const f of ['fit2','fit3','fit4']){if(tall()<=126)break;sp.classList.add(f);}
  const m=tall();cs.forEach(c=>c.style.minHeight=m+'px');}
function lgEqualCols(){try{const sp=document.querySelector('.course-layout>.side-panels');if(!sp)return;
  const nav=document.querySelector('.course-layout>.side-nav');if(nav)nav.style.minHeight='';sp.style.height='';sp.style.minHeight='';sp.classList.remove('eqh');
  if(getComputedStyle(sp).display==='none'){sp.querySelectorAll(':scope>*').forEach(c=>c.style.minHeight='');return;}
  lgEqualize(sp);
  /* 2026-12-20: user found the stretched boxes too tall, so the right column keeps its natural height
     (it no longer grows to end level with the left menu, as asked on 2026-12-09) */
  }catch(e){}}
(function(){if(typeof fitSidePanels!=='function')return;const _f=fitSidePanels;fitSidePanels=function(){try{document.querySelectorAll('.course-layout>.side-panels>.sp-card').forEach(c=>c.style.minHeight='');const s0=document.querySelector('.course-layout>.side-panels');if(s0){s0.style.minHeight='';s0.classList.remove('eqh');}}catch(e){}const r=_f.apply(this,arguments);lgEqualCols();return r;};
  window.addEventListener('resize',()=>setTimeout(fitSidePanels,60));})();

/* tablet + PC: the whole left menu (Home ... Settings) must fit on screen without scrolling (user asked 2026-11-30).
   If it is taller than the screen, tighten it step by step (snfit1..snfit4). */
function fitSideNav(){const n=document.querySelector('#courseView .course-layout>.side-nav');if(!n||getComputedStyle(n).display==='none')return;
  const steps=['snfit1','snfit2','snfit3','snfit4'];n.classList.remove(...steps);
  const top=parseFloat(getComputedStyle(n).top)||88,room=()=>window.innerHeight-top-12;
  for(const c of steps){if(n.offsetHeight<=room())break;n.classList.add(c);}
  if(typeof lgEqualCols==='function')lgEqualCols();}
(function(){const _rc=renderCourse;renderCourse=function(){const r=_rc.apply(this,arguments);try{fitSideNav();}catch(e){}requestAnimationFrame(fitSideNav);setTimeout(fitSideNav,700);return r;};
  window.addEventListener('resize',()=>requestAnimationFrame(fitSideNav));})();
