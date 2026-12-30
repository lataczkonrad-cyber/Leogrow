/* =====================================================================
   CALM EXAMS (2026-12-30, user: "make the exam and cambridge more professional and user friendly, too much going on now").
   Loaded last. In an exam lesson: a plain start page with the list of tasks, a plain finish page, and no confetti or flying coins.
   Points, coins, chests and the learning log work as before; they are only shown quietly.
   The pages themselves are in exam.js (xp…) and cam.js; the look is in exampro.css.
   ===================================================================== */
/* the skill of the open lesson gives it its colour */
const xpPaint=()=>{const p=$('panel');if(p){[...p.classList].forEach(c=>/^xk-/.test(c)&&p.classList.remove(c));if(xpOn())p.classList.add('xk-'+xpKind(activeLesson.exam));}};
const xpOn=()=>!!(activeLesson&&activeLesson.exam);
(function(){
  const _bc=burstConfetti;burstConfetti=function(){if(!xpOn())return _bc.apply(this,arguments);};
  const _fl=flyLemurToScore;flyLemurToScore=function(){if(!xpOn())return _fl.apply(this,arguments);};
  const _sp=setPanel;setPanel=function(){const r=_sp.apply(this,arguments);xpPaint();return r;};
  const _rw=rLessonWelcome;rLessonWelcome=function(){return xpOn()?xpStart():_rw.apply(this,arguments);};
  const _fin=rLessonFinish;rLessonFinish=function(){const h=_fin.apply(this,arguments);return xpOn()?xpFinish(h):h;};
})();
const xpLab=z=>(LANG==='pl'?PL_UI[z.label]||z.label:z.label).replace(/^(Part|Część) \d: /,'').replace(/^./,c=>c.toUpperCase());
/* what a task has brought so far: points when it was checked in this sitting, a tick when it was done before */
function xpGot(z,i){const T=z.task&&exT(z.task);if(T&&EXS.done[T.id]){if(!T.wr)return `<b>${exGot(T)} / ${T.pts}</b>`;const S=exSelf(T);return S.done?`<b>${S.sum} / ${T.pts}</b>`:'';}
  return zoneStars[i]!=null?xpIc('ok','xp-ok'):'';}
/* start page: what is inside, every task can be opened from here */
function xpStart(){const l=activeLesson,X=l.exam.X;
  return `<div class="ex xp-in"><div class="xp-hero"><button class="xp-back" onclick="showCourse()">${xpIc('back')}${gcL(X.name)}</button><h2 class="xp-t">${exTitle(l)}</h2><p class="xp-s">${l.intro}</p></div>
   <div class="xp-list">${zones.map((z,i)=>z.type==='welcome'||z.type==='finish'?'':xpRow(`<i class="xp-no">${i}</i>`,xpLab(z),(T=>T&&T.items.length?`${T2('Questions','Pytania')}: ${T.items.length}`:'')(z.task&&exT(z.task)),xpGot(z,i),`go(${i})`)).join('')}</div>
   <div class="nav-row"><span></span><button class="btn btn-gold" onclick="go(1)">${T2('Start','Zacznij')}</button></div></div>`;}
/* finish page: the result of every task and one next step. h = the usual page, which has already saved everything */
function xpFinish(h){const l=activeLesson,E=l.exam,d=document.createElement('template');d.innerHTML=h;const q=s=>d.content.querySelector(s);
  const ls=E.X.lessons,n=ls[ls.findIndex(x=>x.id===l.id)+1],coin=q('.rw-earn b'),hw=q('.tc-fin'),chest=q('.ch-earn:not(.quiet)');
  const rows=E.mock?(R=>R.max?[[T2('Result','Wynik'),`<b>${R.got} / ${R.max}</b>`]]:[])(xpRes()):zones.map((z,i)=>[z,i]).filter(([z])=>GRADED.has(z.type)).map(([z,i])=>[xpLab(z),xpGot(z,i)||`<small>${T2('not checked','nie sprawdzono')}</small>`]);
  return `<div class="ex xp-in xp-fin"><div class="xp-hero"><h2 class="xp-t">${T2('Finished','Ukończono')}: ${exTitle(l)}</h2><p class="xp-s">${gcL(E.X.name)}${coin?` · ${coin.textContent.trim()}`:''}</p></div>
   ${rows.length?`<div class="xp-res">${rows.map(([a,b])=>`<div><span>${a}</span><span class="xp-e">${b}</span></div>`).join('')}</div>`:''}${hw?hw.outerHTML:''}${chest?chest.outerHTML:''}
   <div class="nav-row"><button class="btn secondary" onclick="showCourse()">${T2('Back to the exam','Wróć do egzaminu')}</button>${n?`<button class="btn btn-gold" onclick="exLeave('${n.id}')">${T2('Next','Dalej')}: ${exTitle(n)}</button>`:''}</div></div>`;}
const xpRes=()=>{const all=exTasks(),A=exPartPts(all),a=exPartPts(all.filter(t=>!t.wr));return A[2]?{got:A[0],max:A[1]}:{got:a[0],max:a[1]};};
