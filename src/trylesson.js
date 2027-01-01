/* ---------- Free trial lesson from the parents page (site/parents.html) ----------
   leogrow…/?try=kids | start | b1 | food opens that lesson straight away: no account, no welcome steps first.
   A new learner gets the matching course and, when the lesson closes, carries on with the welcome (daily goal → ready).
   Someone who already learns here keeps their own course and level.
   ?lang=pl|en (sent by the same page) sets the menus' language for a device that has never picked one. */
const TRY_LESSONS={kids:['kids','A0','a0l1'],start:['adults','A0','aa0l1'],b1:['adults','B1','b1l1'],food:['kids','A1','kb1l1']};   // food: the printed activity book's QR code
let TRY=null;   // the trial being done: {id, keep: the learner's own profile and opened levels}
(function(){
  let want=null;
  try{
    const q=new URLSearchParams(location.search),lang=q.get('lang');want=TRY_LESSONS[q.get('try')]||null;
    if((lang==='pl'||lang==='en')&&!localStorage.getItem('lingrowLang')){localStorage.setItem('lingrowLang',lang);LANG=lang;}
    if(q.has('try')||q.has('lang')){q.delete('try');q.delete('lang');const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);}
  }catch(e){}
  window.addEventListener('DOMContentLoaded',()=>{if(typeof markLang==='function') markLang();});   // the flag switch was drawn before ?lang= was read
  if(!want) return;
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return !!(TRY&&TRY.id===id)||_lu.apply(this,arguments);};
  const _sc=showCourse;showCourse=function(){
    const t=TRY&&activeLesson&&activeLesson.id===TRY.id?TRY:null,r=_sc.apply(this,arguments);
    if(t){TRY=null;if(t.keep){C.profile=t.keep.profile;C.placed=t.keep.placed;saveProgress(true);renderCourse();}}
    return r;
  };
  window.addEventListener('DOMContentLoaded',()=>{
    const [track,level,id]=want,known=!!PROF()||Object.values(C.lessons||{}).some(r=>r&&r.done);
    TRY={id,keep:known&&PROF()?JSON.parse(JSON.stringify({profile:PROF(),placed:C.placed||{}})):null};
    if(!known){OB.track=track;setProfile(track,level,true);OB.step='goal';OB.started=true;OB.done=false;obSave();}
    openLesson(id);
    if(!activeLesson) TRY=null;   // e.g. today's free lessons are used up: the app has said so
  });
})();
