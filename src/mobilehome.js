/* ---------- calm home (phone, tablet and PC) ----------
   The home screen on phones keeps only what matters for today:
   1) your Leo + level + the big "next lesson" button,
   2) one slim row: goal ring, streak, coins, energy,
   3) one row of round shortcuts (chests, league, shop, review, premium),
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
function mhDockHtml(main){
  const it=[];
  const tile=(ic,label,act,badge,cls)=>`<button class="mh-tile ${cls||''}" onclick="${act}"><span class="mh-ic">${ic}${badge?`<i>${badge}</i>`:''}</span><small>${label}</small></button>`;
  const ch=_mhSafe(()=>chestsUnopened().length,0), st=_mhSafe(()=>challengeState(),[]);
  if(typeof chestsUnopened==='function') it.push(tile('🎁',T2('Chests','Skrzynie'),"nav('chests')",ch||'',ch?'hot':''));
  if(_mhSafe(()=>frOn(),false)) it.push(tile('🏆',T2('League','Liga'),"nav('friends')",_mhSafe(()=>frMyRank(),'')||''));
  it.push(tile('🛍️',T2('Shop','Sklep'),"nav('shop')",''));
  const rv=main.querySelector('.review-card:not(.empty)'), rn=rv?(parseInt(rv.textContent,10)||''):'';
  it.push(tile('🔁',T2('Review','Powtórka'),rv?"mhReview()":"_comboToastText(T2('Words you get wrong will collect here 🔁','Tu zbiorą się słowa, w których robisz błędy 🔁'))",rn,rv?'hot':''));
  if(main.querySelector('#premBanner')) it.push(tile('👑','Premium',"openPremium()",'','prem'));
  else it.push(tile('📊',T2('Progress','Postęp'),"nav('me')",''));
  return `<div class="mh-dock" style="--n:${it.length}">${it.join('')}</div>`;
}
function mhReview(){const r=document.querySelector('#courseView .review-card:not(.empty)');if(r)r.click();}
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
  hero.insertAdjacentHTML('afterend',mhStatsHtml()+mhDockHtml(main));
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
  /* the right column ends level with the left menu: if it is shorter (e.g. Premium accounts have no Premium card),
     its boxes grow evenly until both columns end at the same line (user asked 2026-12-09) */
  if(nav&&getComputedStyle(nav).display!=='none'){const nh=nav.getBoundingClientRect().height,sh=sp.getBoundingClientRect().height;
    if(nh>sh+8){sp.style.minHeight=nh+'px';sp.classList.add('eqh');}}}catch(e){}}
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
