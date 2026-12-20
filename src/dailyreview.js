/* ---------- Daily review: a short (~5 min) session every day from the learner's own mistakes ----------
   Builds on the tricky-word list (C.review) and adds:
   - spaced repetition for words: C.review[en] = {n, t, b:box 0-2, d:'YYYY-MM-DD' due day}.
     Right in a daily review -> next box (due in 2, then 4 days); right in box 2 -> mastered (removed).
     Wrong -> box 0, due tomorrow. A word missed in a normal lesson has no d, so it is due at once.
   - wrong grammar answers (quiz, fill-the-gap, find-the-mistake) saved in C.rq[key] =
     {y:'q'|'fix', q, o:[options], c:correct index, s, ok, t:track, n, b, d}, same boxes.
   - C.dr = {days:[days a daily review was finished], last:{w,m,q}} (synced, merged as a union).
   If the learner has few mistakes, the session is topped up with words from lessons they finished,
   so there is always something to refresh. Free for everybody: no energy, not counted in the free daily limit. */
const DR_MAX_WORDS=8, DR_MIN_WORDS=6, DR_MAX_QS=5, DR_RQ_CAP=80, DR_GAP=[2,4];
let DR_RUN=null; // {tid, words:[en], due:Set, qs:{key:ok}}
const _drTomorrow=()=>_dayShift(localDay(),1);
function DRS(){C.dr=C.dr||{};C.dr.days=C.dr.days||[];return C.dr;}
const drDoneToday=()=>DRS().days.includes(localDay());
function _drKey(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'q'+(h>>>0).toString(36);}
function _drDue(r){return !r.d||r.d<=localDay();}
function _drSort(a,b){return (a.d||'')<(b.d||'')?-1:(a.d||'')>(b.d||'')?1:(b.n||0)-(a.n||0);}

/* what is waiting today */
function drDueWords(tid){const r=C.review||{};
  return Object.keys(r).filter(en=>r[en].t===tid&&_drDue(r[en])&&WORD_IDX.en[en.toLowerCase()]&&WORD_IDX.en[en.toLowerCase()].pl)
    .sort((a,b)=>_drSort(r[a],r[b])).map(en=>WORD_IDX.en[en.toLowerCase()]);}
function drDueQs(tid){const q=C.rq||{};return Object.keys(q).filter(k=>q[k].t===tid&&_drDue(q[k])).sort((a,b)=>_drSort(q[a],q[b]));}
function drRefreshWords(tid,skip,n){
  if(n<=0)return [];
  const done=trackLessons(tid).filter(l=>lessonDone(l.id)).slice(-6), seen=new Set(skip.map(w=>w.en.toLowerCase())), out=[];
  done.reverse().forEach(l=>(l.bonus||[]).concat(...l.zones.filter(z=>z.type==='cards').map(z=>z.cards)).forEach(w=>{
    if(w&&w.en&&w.pl&&!seen.has(w.en.toLowerCase())){seen.add(w.en.toLowerCase());out.push(w);}}));
  return shuffle(out.slice(0,40)).slice(0,n);
}
function drPlan(tid){
  const due=drDueWords(tid).slice(0,DR_MAX_WORDS), qs=drDueQs(tid).slice(0,DR_MAX_QS);
  const extra=drRefreshWords(tid,due,DR_MIN_WORDS-due.length);
  return {due,extra,words:due.concat(extra),qs};
}
function drTrack(){const p=PROF();return p&&TRACKS.find(t=>t.id===p.track)?p.track:null;}

/* ---------- open the session ---------- */
function openDailyReview(again){
  const tid=drTrack(); if(!tid)return;
  const P=drPlan(tid);
  if(P.words.length<4&&!P.qs.length){_comboToastText(T2('Finish a lesson first — your daily review grows from it 🌱','Najpierw skończ lekcję — z niej powstaje codzienna powtórka 🌱'));return;}
  const ws=P.words, rq=C.rq||{}, zs=[];
  if(ws.length>=4){
    zs.push({type:"find",label:T2('Recognise','Rozpoznaj'),cards:ws,rounds:Math.min(ws.length,8),title:T2('Which one is it? 🔎','Które to słowo? 🔎')});
    zs.push({type:"match",label:T2('Match','Połącz'),pairs:ws.slice(0,8)});
    zs.push({type:"typed",label:T2('Write','Napisz'),tag:T2('TYPE IT','NAPISZ'),title:T2('Write it in English ✍️','Napisz po angielsku ✍️'),
      blocks:[{id:'dr-'+tid,label:"🇵🇱 → 🇬🇧 "+T2('Write the English word or phrase','Napisz angielskie słowo lub zwrot'),items:ws.slice(0,6).map(w=>({prompt:`${w.emoji||''} ${w.pl}`,answers:[w.en]}))}]});
  }
  if(P.qs.length) zs.push({type:"quiz",label:T2('Your answers','Twoje odpowiedzi'),tag:T2('FIX IT','POPRAW'),done:T2('Answers fixed! 🎯','Odpowiedzi poprawione! 🎯'),
    qs:P.qs.map(k=>{const x=rq[k];return x.y==='fix'?{q:T2('Which sentence is correct?','Które zdanie jest poprawne?'),opts:[x.ok,x.s],correct:0,_rk:k}:{q:x.q,opts:x.o.slice(),correct:x.c,_rk:k};})});
  const t=TRACKS.find(x=>x.id===tid), p=PROF();
  const l={id:'daily-'+tid,review:true,daily:true,again:!!again,num:T2('Daily review','Powtórka dnia'),title:T2('Daily review','Codzienna powtórka'),emoji:'🔁',
    intro:'',bonus:ws.length>=4?ws:(ws.length?ws.concat(U1A):U1A),zones:zs,unit:{track:tid,level:(p&&p.level)||t.levels[0],lessons:[],badge:''}};
  REVIEW_RUN={track:tid,words:new Set(P.due.map(w=>w.en)),missed:new Set(),daily:true};
  DR_RUN={tid,plan:P,words:ws.map(w=>w.en),qs:{}};
  C.active=null;
  /* free plan: the daily review never uses up one of the free lessons of the day */
  let dl=null;try{dl=localStorage.getItem('leogrowDaily');const d=JSON.parse(dl||'null')||{d:_todayKey(),ids:[]};if(d.d!==_todayKey()){d.d=_todayKey();d.ids=[];}
    if(!d.ids.includes('review-'+tid)){d.ids.push('review-'+tid);localStorage.setItem('leogrowDaily',JSON.stringify(d));}else dl=undefined;}catch(e){dl=undefined;}
  openLesson(l);
  if(dl!==undefined){try{if(dl===null)localStorage.removeItem('leogrowDaily');else localStorage.setItem('leogrowDaily',dl);}catch(e){}}
  REVIEW_RUN=REVIEW_RUN||{track:tid,words:new Set(P.due.map(w=>w.en)),missed:new Set(),daily:true};
  const tp=$('timerPill'); if(tp&&activeLesson&&activeLesson.daily) tp.textContent='🔁 '+T2('Daily review','Powtórka dnia');
}

/* ---------- welcome + finish screens ---------- */
function drWeekHtml(){
  const days=new Set(DRS().days), names=LANG==='pl'?['Nd','Pn','Wt','Śr','Cz','Pt','So']:['Su','Mo','Tu','We','Th','Fr','Sa'];
  let h='';for(let i=6;i>=0;i--){const k=_dayShift(localDay(),-i),[y,m,d]=k.split('-').map(Number),wd=new Date(y,m-1,d).getDay();
    h+=`<span class="dr-day ${days.has(k)?'on':''} ${i===0?'today':''}"><i>${days.has(k)?'✓':''}</i><small>${names[wd]}</small></span>`;}
  return `<div class="dr-week" title="${T2('Daily reviews this week','Powtórki w tym tygodniu')}">${h}</div>`;
}
function drWelcome(){
  const l=activeLesson, P=DR_RUN&&DR_RUN.plan||{due:[],extra:[],qs:[]};
  const chips=P.words.slice(0,8).map(w=>`<span class="dr-chip ${P.due.includes(w)?'due':''}">${w.en}</span>`).join('');
  const parts=[];
  if(P.due.length)parts.push(T2(`<b>${P.due.length}</b> word${P.due.length>1?'s':''} you got wrong`,`<b>${P.due.length}</b> ${P.due.length===1?'słowo':'słów'} z Twoich błędów`));
  if(P.extra.length)parts.push(T2(`<b>${P.extra.length}</b> to refresh from your lessons`,`<b>${P.extra.length}</b> do odświeżenia z Twoich lekcji`));
  if(P.qs.length)parts.push(T2(`<b>${P.qs.length}</b> answer${P.qs.length>1?'s':''} to fix`,`<b>${P.qs.length}</b> ${P.qs.length===1?'odpowiedź':'odpowiedzi'} do poprawy`));
  return `${zoneTag(T2('DAILY REVIEW · ABOUT 5 MIN','POWTÓRKA DNIA · OKOŁO 5 MIN'))}<h2 class="title">${T2('Your daily review','Twoja codzienna powtórka')} 🔁</h2>
  <p class="sub">${T2('A few minutes on the things you found hard. Get them right and they come back less often, until they are yours.','Kilka minut z tym, co sprawiło Ci trudność. Odpowiadaj dobrze, a wrócą rzadziej — aż zostaną z Tobą na stałe.')}</p>
  <div class="dr-plan">${parts.map(p=>`<div>${p}</div>`).join('')}</div>
  ${chips?`<div class="dr-chips">${chips}</div>`:''}
  <div style="text-align:center;">${renderLemur('big',isAdult()?['A few minutes a day adds up.','Small steps, every day.']:['Practice makes perfect!','You can do it! 💪','A little every day! 🌱'],isAdult()?100:160)}</div>
  ${drWeekHtml()}
  ${navRow(false,T2("Let's start! 🚀",'Zaczynamy! 🚀'))}`;
}
function drFinishSummary(r){
  const bits=[];
  if(r.up)bits.push(T2(`<b>${r.up}</b> moved up — they come back in a few days`,`<b>${r.up}</b> awansowało — wrócą za kilka dni`));
  if(r.m)bits.push(T2(`<b>${r.m}</b> mastered and off your list 🎉`,`<b>${r.m}</b> opanowane i usunięte z listy 🎉`));
  if(r.miss)bits.push(T2(`<b>${r.miss}</b> to practise again tomorrow`,`<b>${r.miss}</b> do powtórki jutro`));
  if(!bits.length)bits.push(T2('Everything refreshed — nice and steady.','Wszystko odświeżone — tak trzymaj.'));
  return `<h1>${T2('Daily review done!','Powtórka dnia zrobiona!')}</h1><p class="sub">${bits.join(' · ')}</p>${drWeekHtml()}
    ${r.coins?`<p class="dr-bonus">🪙 +${r.coins} ${T2('daily review bonus','bonus za powtórkę dnia')}</p>`:''}`;
}
let _DR_RES=null;
(function(){
  const _w=rLessonWelcome;rLessonWelcome=function(){return activeLesson&&activeLesson.daily?drWelcome():_w.apply(this,arguments);};
  /* the daily run: move words and answers between boxes instead of deleting them on the first good try */
  const _fr=finishReview;finishReview=function(){
    if(!REVIEW_RUN||!REVIEW_RUN.daily||!DR_RUN)return _fr();
    const R=C.review=C.review||{}, Q=C.rq=C.rq||{}, tm=_drTomorrow(), res={up:0,m:0,miss:0};
    const step=(o,del)=>{o.b=(o.b||0)+1;if(o.b>DR_GAP.length){del();res.m++;}else{o.d=_dayShift(localDay(),DR_GAP[o.b-1]);res.up++;}};
    DR_RUN.words.forEach(en=>{const o=R[en];if(REVIEW_RUN.missed.has(en)){if(o){o.b=0;o.d=tm;}res.miss++;}else if(o&&REVIEW_RUN.words.has(en))step(o,()=>delete R[en]);});
    Object.entries(DR_RUN.qs).forEach(([k,ok])=>{const o=Q[k];if(!o)return;if(ok)step(o,()=>delete Q[k]);else{o.n=(o.n||0)+1;o.b=0;o.d=tm;res.miss++;}});
    const first=!activeLesson.again&&!drDoneToday(), d=DRS();
    if(!d.days.includes(localDay()))d.days.push(localDay());
    d.days=d.days.filter(k=>k>=_dayShift(localDay(),-120)).sort(); d.last={w:DR_RUN.words.length,m:res.m,q:Object.keys(DR_RUN.qs).length};
    res.coins=first&&typeof shopEarn==='function'?shopEarn(10,'DR:'+localDay()):0;
    _DR_RES=res; REVIEW_RUN=null; DR_RUN=null; saveProgress(); return res.m;
  };
  const _fin=rLessonFinish;rLessonFinish=function(){
    const daily=activeLesson&&activeLesson.daily; let h=_fin.apply(this,arguments);
    if(daily&&_DR_RES){h=h.replace(/<h1>[\s\S]*?<\/h1><p class="sub">[\s\S]*?<\/p>/,drFinishSummary(_DR_RES));
      h=h.replace(/<p style="font-weight:800;font-size:18px;margin-top:10px;">[\s\S]*?<\/p>/,'');}
    return h;};
  /* a word missed again in a normal lesson is due again at once */
  const _mw=missWord;missWord=function(w){const r=_mw.apply(this,arguments);try{if(!DR_RUN&&w&&w.en){const k=(WORD_IDX.en[w.en.toLowerCase()]||w).en,o=C.review&&C.review[k];if(o){o.b=0;delete o.d;}}}catch(e){}return r;};
  /* remember which saved answers were right or wrong in this run */
  const _qp=quizPick;quizPick=function(id,k,el){const st=QS[id],q=st&&st.qs&&st.qs[st.i];
    if(q&&st.cur&&st.cur[k]){
      if(DR_RUN&&q._rk&&!(q._rk in DR_RUN.qs))DR_RUN.qs[q._rk]=!!st.cur[k].ok;
      else if(!st.cur[k].ok)drSaveQuiz(q);}
    return _qp.apply(this,arguments);};
  const _fb=fbPick;fbPick=function(k){if(FB.filled===null&&FB.bank&&FB.bank[k]){const it=FB.items[FB.idx];if(it&&FB.bank[k].w!==it.blank)drSaveFill(it);}return _fb.apply(this,arguments);};
  const _eh=ehPick;ehPick=function(j){if(!EH.ans){const it=EH.items[EH.idx];if(it&&j!==it.wrong)drSaveFix(it);}return _eh.apply(this,arguments);};
})();

/* ---------- saving wrong grammar answers from normal lessons ---------- */
function _drCanSave(){const l=activeLesson,z=zones&&zones[current];
  return !!(l&&!l.review&&!l.daily&&l.unit&&TRACKS.find(t=>t.id===l.unit.track)&&z&&!/READ|LISTEN|STORY|TEXT|DIALOG|VIDEO/i.test(z.tag||'')&&z.label!=='Questions');}
const _drTxt=s=>String(s==null?'':s).replace(/<[^>]*>/g,'').trim();
function drStore(key,o){
  const Q=C.rq=C.rq||{}, x=Q[key];
  if(x){x.n=(x.n||0)+1;x.b=0;delete x.d;}else Q[key]=Object.assign(o,{t:activeLesson.unit.track,n:1,b:0});
  const ks=Object.keys(Q); if(ks.length>DR_RQ_CAP){ks.sort((a,b)=>(Q[a].n||0)-(Q[b].n||0)).slice(0,ks.length-DR_RQ_CAP).forEach(k=>delete Q[k]);}
  saveProgress();
}
function drSaveQuiz(q){
  if(!_drCanSave()||!q||!q.q||!q.opts)return;
  const qt=_drTxt(q.q); if(/^'(.+)' =$/.test(qt)||/means…$/.test(qt)||qt.length>140)return;
  const o=q.opts.map(_drTxt); if(o.length<2||o.length>4||o.some(x=>!x||x.length>60)||q.correct==null||!o[q.correct])return;
  drStore(_drKey(qt+'|'+o[q.correct]),{y:'q',q:qt,o,c:q.correct});
}
function drSaveFill(it){
  if(!_drCanSave()||!it||!it.blank)return;
  const o=[...new Set((it.bank||[]).map(_drTxt).filter(x=>/[a-z]/i.test(x)))]; if(!o.includes(it.blank))o.unshift(it.blank);
  if(o.length<2)return; const q=`${_drTxt(it.before)} ___ ${_drTxt(it.after)}`.trim();
  drStore(_drKey(q+'|'+it.blank),{y:'q',q,o:o.slice(0,4),c:o.slice(0,4).indexOf(it.blank)});
}
function drSaveFix(it){
  if(!_drCanSave()||!it||!it.s||!it.ok)return;
  drStore(_drKey(it.s+'|'+it.ok),{y:'fix',s:_drTxt(it.s),ok:_drTxt(it.ok)});
}

/* ---------- home card (phone, tablet and PC calm home) ---------- */
function drCardHtml(){
  const tid=drTrack(); if(!tid)return '';
  const P=drPlan(tid), done=drDoneToday(), ready=P.words.length>=4||P.qs.length;
  if(!ready&&!done)return `<div class="dr-card empty"><span class="dr-ic">🔁</span><div class="dr-txt"><small>${T2('DAILY REVIEW','POWTÓRKA DNIA')}</small><b>${T2('Starts after your first lesson','Ruszy po pierwszej lekcji')}</b><p>${T2('Words and answers you get wrong come back here for 5 minutes a day.','Słowa i odpowiedzi, w których się pomylisz, wrócą tu na 5 minut dziennie.')}</p></div></div>`;
  const n=P.due.length, q=P.qs.length;
  let line;
  if(done)line=T2('Done for today — see you tomorrow!','Zrobione na dziś — do jutra!');
  else if(n||q)line=[n?T2(`${n} word${n>1?'s':''} to review`,`${n} ${n===1?'słowo':n<5?'słowa':'słów'} do powtórki`):'',q?T2(`${q} answer${q>1?'s':''} to fix`,`${q} ${q===1?'odpowiedź':'odpowiedzi'} do poprawy`):''].filter(Boolean).join(' · ');
  else line=T2('A quick refresh of your recent words','Szybkie odświeżenie ostatnich słówek');
  const words=(n?P.due:P.words).slice(0,4).map(w=>w.en).join(', ');
  return `<div class="dr-card ${done?'done':''}" onclick="openDailyReview(${done})">
    <span class="dr-ic">${done?'✅':'🔁'}</span>
    <div class="dr-txt"><small>${T2('DAILY REVIEW · 5 MIN','POWTÓRKA DNIA · 5 MIN')}</small><b>${line}</b>${!done&&words?`<p>${words}${(n?n:P.words.length)>4?'…':''}</p>`:''}</div>
    ${drWeekHtml()}
    <button class="btn ${done?'secondary':'btn-gold'} dr-go" onclick="event.stopPropagation();openDailyReview(${done})">${done?T2('Again','Jeszcze raz'):T2('Start','Start')} →</button>
  </div>`;
}
function drDecorate(){
  const main=document.querySelector('#courseView .course-main.mh'); if(!main||main.querySelector('.dr-card'))return;
  const h=drCardHtml(); if(!h)return;
  const at=main.querySelector('.mh-dock')||main.querySelector('.mh-stats')||main.querySelector('.my-hero'); if(!at)return;
  at.insertAdjacentHTML('afterend',h);
  /* the round Review shortcut opens the daily review too, so there is one way in */
  const tile=[...main.querySelectorAll('.mh-dock .mh-tile')].find(b=>/mhReview|Words you get wrong/.test(b.getAttribute('onclick')||''));
  if(tile&&!main.querySelector('.dr-card.empty'))tile.setAttribute('onclick',`openDailyReview(${drDoneToday()})`);
  if(typeof applyLang==='function'&&LANG==='pl')applyLang(main);
}
(function(){
  const _rc=renderCourse;renderCourse=function(){const r=_rc.apply(this,arguments);try{drDecorate();}catch(e){console.warn('Leogrow daily review:',e);}return r;};
  /* keep the new fields on this device and across devices */
  const _lp=loadProgress;loadProgress=function(){_lp.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(d&&d.C){if(d.C.dr)C.dr=d.C.dr;if(d.C.rq)C.rq=d.C.rq;}}catch(e){}};
  const _mp=mergeProgress;mergeProgress=function(a,b){const o=_mp(a,b),ca=a.C||{},cb=b.C||{};
    o.C.dr={days:[...new Set([...((ca.dr&&ca.dr.days)||[]),...((cb.dr&&cb.dr.days)||[])])].sort(),last:(ca.dr&&ca.dr.last)||(cb.dr&&cb.dr.last)||null};
    const rq={};[cb.rq||{},ca.rq||{}].forEach(Q=>Object.entries(Q).forEach(([k,x])=>{const y=rq[k];rq[k]=!y||(x.n||0)>=(y.n||0)?Object.assign({},x):y;}));o.C.rq=rq;
    /* the base merge keeps only {n,t} for words both devices know: bring the review box and due day back */
    Object.keys(o.C.review||{}).forEach(en=>{const x=(ca.review||{})[en],y=(cb.review||{})[en],s=x&&y?((x.n||0)>=(y.n||0)?x:y):(x||y);
      if(s){if(s.b!=null)o.C.review[en].b=s.b;if(s.d)o.C.review[en].d=s.d;}});
    return o;};
})();
