/* =====================================================================
   EXPLORE (nav('explore')): stories, real-life chats, my words, Leo's world, certificate, seasonal events.
   This file: the page shell, the menu entry, the synced storage and small helpers. Each part has its own file and adds itself with pxPart().
   Storage: C.px = {w:{word:{pl,e,t,k,x}}, st:{storyId:{n,t}}, ch:{chatId:{n,t}}, ev:{eventId:{t}}}
     w: saved words (k = times known, x = removed); st/ch: best score; merged across devices, the newest wins.
   Coins only the first time (shopEarn with a fixed key). Nothing here uses energy: it lives outside #panel.
   ===================================================================== */
const PX_PARTS=[], PX_ROUTE={};
/* {id, e, t:[en,pl], n:()=>short note, page:(arg)=>html, after:()=>…, off:()=>…, routes:[…]} */
function pxPart(p){PX_PARTS.push(p);(p.routes||[p.id]).forEach(r=>PX_ROUTE[r]=p);}
function PXS(){const s=C.px=C.px||{};['w','st','ch','ev'].forEach(k=>s[k]=s[k]||{});return s;}
const pxL=s=>{const p=String(s).split('¦');return LANG==='pl'&&p[1]?p[1]:p[0];};
const pxEsc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const pxStill=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const pxLv=()=>{const p=PROF();return p?p.level:'A1';};
const pxKids=()=>{const p=PROF();return !!p&&p.track==='kids';};
const PX_LEVELS=()=>pxKids()?['A0','A1','A2']:['A0','A1','A2','B1','B2','C1'];
const pxOn=()=>{const m=VIEW&&/^([a-z]+)(?:\/(.+))?$/.exec(VIEW.track||'');return !activeLesson&&m&&(m[1]==='explore'||PX_ROUTE[m[1]])?m:null;};
const pxCrumbs=(...x)=>`<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 ${T2('Home','Start')}</a><span>›</span>${x.map(([t,to],i)=>i<x.length-1?`<a href="#" onclick="nav('${to}');return false;">${t}</a><span>›</span>`:`<b class="tc-raw">${t}</b>`).join('')}</div>`;
const PX_HOME=()=>['🗺️ '+T2('Explore','Odkrywaj'),'explore'];
/* a list of tiles: [picture, name, note, action, done?, small label] */
const pxRow=([e,t,n,act,done,tag])=>`<button class="gc-row px-row ${done?'done':''}" onclick="${act}"><span class="gc-e">${e}</span><span class="gc-n"><b class="tc-raw">${t}</b>${n?`<small>${n}</small>`:''}</span>${tag?`<span class="lvl-pill">${tag}</span>`:''}</button>`;
const pxStars=(n,of)=>n==null?'':`<span class="px-score">✓ ${n}/${of}</span>`;
/* level buttons used by stories and chats */
let PX_F=null;
const pxLevelBar=()=>{const L=PX_LEVELS();if(!PX_F||(PX_F!=='all'&&!L.includes(PX_F)))PX_F=L.includes(pxLv())?pxLv():'all';
  return `<div class="gc-lv px-lv" role="group" aria-label="${T2('Level','Poziom')}">${['all',...L].map(x=>`<button class="seg ${PX_F===x?'on':''}" aria-pressed="${PX_F===x}" onclick="PX_F='${x}';pxDraw(1)">${x==='all'?T2('All','Wszystkie'):x}</button>`).join('')}</div>`;};
/* something was finished: the day counts for the streak, coins come once */
function pxDone(key,n){let c=0;try{markActiveToday();checkStreakRewards();}catch(e){}c=shopEarn(n,'PX:'+key);saveProgress();try{pushReminderState();}catch(e){}return c;}
const pxCoins=c=>c?`<p class="px-coins">🪙 +${c} ${T2('coins','monet')}</p>`:'';

function pxHomeHtml(){
  return `${pxCrumbs(PX_HOME())}<div class="panel px-hero">${zoneTag(T2('EXPLORE','ODKRYWAJ'))}<h2 class="title">${T2('English outside the lessons','Angielski poza lekcjami')} 🗺️</h2>
    <p class="sub">${T2('Read, chat and collect. Everything here is free and costs no energy.','Czytaj, rozmawiaj i zbieraj. Wszystko tutaj jest darmowe i nie zużywa energii.')}</p></div>
  <div class="px-tiles">${PX_PARTS.filter(p=>!p.hide||!p.hide()).map(p=>`<button class="px-tile" onclick="nav('${p.id}')"><span class="px-ic">${typeof p.e==='function'?p.e():p.e}</span><b>${T2(...p.t)}</b><small>${p.n()}</small></button>`).join('')}</div>`;}
/* draw the page; keep = stay at the same place on the page */
let PX_CUR=null;
function pxDraw(keep){const m=pxOn();if(!m)return;const p=m[1]==='explore'?null:PX_ROUTE[m[1]],y=scrollY;
  const html=p?p.page(m[2],m[1]):pxHomeHtml();PX_CUR=p;
  $('courseView').innerHTML=courseShell(testerBar()+`<div class="gc-page px-page">${html}</div>`);
  try{emojify($('courseView'));}catch(e){}try{if(LANG==='pl')applyLang($('courseView'));}catch(e){}
  if(p&&p.after)p.after(m[2],m[1]);if(keep)scrollTo(0,y);try{renderWallet();}catch(e){}}
const pxLeave=()=>{if(PX_CUR&&PX_CUR.off)PX_CUR.off();PX_CUR=null;};

(function(){
  const _rc=renderCourse;renderCourse=function(){pxLeave();if(!pxOn())return _rc.apply(this,arguments);
    if(typeof PT!=='undefined')PT=null;document.body.classList.remove('mh-on','biz','biz-page');document.body.classList.toggle('adult',!pxKids());pxDraw();};
  const _ol=openLesson;openLesson=function(){pxLeave();return _ol.apply(this,arguments);};
  const _sn=sideNav;sideNav=function(){const h=_sn.apply(this,arguments),k=h.indexOf('</a>'),on=!!pxOn();
    return k<0?h:h.slice(0,k+4)+`<a href="#" class="sn-item px-sn ${on?'on':''}" onclick="PT=null;nav('explore');return false;"><span>🗺️</span><b>${T2('Explore','Odkrywaj')}</b></a>`+h.slice(k+4);};
  const _mt=mhMoreTiles;mhMoreTiles=function(){const t=_mt.apply(this,arguments);t.unshift(['🗺️',T2('Explore','Odkrywaj'),T2('Stories, chats, my words','Opowiadania, czaty, słówka'),"nav('explore')"]);return t;};
  const _lp=loadProgress;loadProgress=function(){_lp.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(d&&d.C&&d.C.px)C.px=d.C.px;}catch(e){}};
  const _mp=mergeProgress;mergeProgress=function(a,b){const o=_mp.apply(this,arguments),x=(a.C&&a.C.px)||{},y=(b.C&&b.C.px)||{},px={};
    ['w','st','ch','ev'].forEach(k=>{px[k]=Object.assign({},y[k]);Object.entries(x[k]||{}).forEach(([i,r])=>{const q=px[k][i];
      if(!q){px[k][i]=r;return;}const nw=(r.t||0)>=(q.t||0)?r:q;px[k][i]=k==='st'||k==='ch'?Object.assign({},nw,{n:Math.max(r.n||0,q.n||0)}):nw;});});
    o.C.px=px;return o;};
  /* reading and chatting is learning time too (habits.js counts lessons only) */
  setInterval(()=>{if(activeLesson||!PX_CUR||!PX_CUR.learn||document.visibilityState!=='visible'||Date.now()-_habLastAct>90000)return;
    const r=todayRec();r.s+=5;if(!r.g&&r.s>=goalMin()*60)goalReached();else if(r.s%60===0)saveProgress(true);},5000);
})();

/* ---------- short practice rounds built on the spot (my words, 5 minutes, seasonal events) ----------
   o = {id, tag:[en,pl], title, emoji, intro, words, zones, back:'page', done:(missed Set)=>coins or 0, hello:html}
   They never use up a free lesson of the day, are not saved as a course lesson and give their coins once. */
let PX_RUN=null;
function pxOpen(o){
  const p=PROF()||{track:'kids',level:'A1'},l={id:'px-'+o.id,review:true,px:o,num:'',title:o.title,emoji:o.emoji,intro:o.intro||'',bonus:o.words.length>=4?o.words:o.words.concat(U1A),zones:o.zones,
    unit:{track:p.track,level:p.level,lessons:[],badge:''}};
  let was;try{was=localStorage.getItem('leogrowDaily');const d=JSON.parse(was||'null')||{},k='review-'+p.track,ids=d.d===localDay()?d.ids||[]:[];localStorage.setItem('leogrowDaily',JSON.stringify({d:localDay(),ids:ids.includes(k)?ids:[...ids,k]}));}catch(e){}
  REVIEW_RUN=null;C.active=null;PX_RUN={o,miss:new Set(),res:null};openLesson(l);
  try{if(was==null)localStorage.removeItem('leogrowDaily');else if(was!==undefined)localStorage.setItem('leogrowDaily',was);}catch(e){}
  const tp=$('timerPill');if(tp&&activeLesson===l)tp.textContent=o.emoji+' '+T2(...o.tag);}
(function(){
  const run=()=>activeLesson&&activeLesson.px&&PX_RUN;
  const _mw=missWord;missWord=function(w){if(!run())return _mw.apply(this,arguments);if(!w||!w.en)return;PX_RUN.miss.add(w.en);if(WORD_IDX.en[w.en.toLowerCase()])return _mw.apply(this,arguments);};
  const _rw=rLessonWelcome;rLessonWelcome=function(){if(!run())return _rw.apply(this,arguments);const o=PX_RUN.o;
    return `${zoneTag(T2(...o.tag).toUpperCase())}<h2 class="title">${o.title} ${o.emoji}</h2><p class="sub">${o.intro||''}${o.hello?`<span class="px-chips">${o.hello}</span>`:''}</p>
    <div style="text-align:center;">${renderLemur('big',isAdult()?['A few minutes a day adds up.']:['You can do it! 💪'],isAdult()?110:160)}</div>${navRow(false,T2("Let's start! 🚀",'Zaczynamy! 🚀'))}`;};
  const _fin=rLessonFinish;rLessonFinish=function(){const R=run();let h=_fin.apply(this,arguments);if(!R)return h;
    if(!R.res){R.res={c:0,html:''};const real=_HL&&_HL.ok>=Math.min(4,R.o.words.length),d=real&&R.o.done&&R.o.done(R.miss); /* skipping to the end earns nothing */if(d)Object.assign(R.res,d);}
    return h.replace(/<h1>[^]*?<\/h1><p class="sub">[^]*?<\/p>/,`<h1>${T2('Well done!','Dobra robota!')}</h1><p class="sub">${R.o.title}</p>${R.res.html}${pxCoins(R.res.c)}`)
      .replace(/🗺️ Back to course/,R.o.back?T2('Back','Wróć'):'🏠 '+T2('Home','Start'));};
  const _sc=showCourse;showCourse=function(){const l=activeLesson,o=l&&l.px;if(!o)return _sc.apply(this,arguments);
    const keep=JSON.stringify([C.profile||null,C.placed||{}]),r=_sc.apply(this,arguments);[C.profile,C.placed]=JSON.parse(keep);C.active=null;PX_RUN=null;saveProgress();
    VIEW={track:o.back||null,level:null};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();return r;};
})();
