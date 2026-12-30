
/* =====================================================================
   Teacher mode: a teacher makes a class, students join with its code, the teacher sets
   lessons as homework and sees each student's scores and weak words.
   Supabase (supabase-teacher.sql): the website only calls functions, never the tables.
     my_school()   → the classes I teach + the classes I joined, with homework
     class_view(id)→ for the teacher of that class: a short fixed list per student
   Homework counts as done when the learning log (C.hist, learnlog.js) has that lesson after the
   homework was set. Homework lessons open for the student even if they are locked or Premium,
   and cost no energy (hwOpen()).
   Students without an account: the teacher types their names (names_add) and ticks homework by hand.
   Each name has its own invite code; joining with it connects the account to that name, so the
   ticks and the teacher's private note stay (student.nm = that name record).
   Lessons done together: when the teacher opens a lesson, the bar on top says whose lesson it is.
   With a student chosen, the result goes to that student (lesson_save) and nothing in the lesson
   changes the teacher's own progress (TL, below).
   Copies without an account (file, ?tester) show an example class so the pages can be tried.
   ===================================================================== */
const TC_KEY='leogrowSchool', TC_DAYS=60;
ACCOUNT_KEYS.push(TC_KEY);
let TC={at:0,busy:false,err:'',setup:false,cid:null,tab:'students',sid:null,form:null,hw:null,view:{},peek:null,code:'',msg:'',rn:0,asStudent:false};
let TC_ME=null;            // my_school(): {teacher, classes, joined}
let TC_RUN=null;           // the homework lesson being done: {id, profile, placed}
const _te=s=>_fe(s);
const tcRaw=s=>`<span class="tc-raw">${_te(s)}</span>`; // names, words and titles: the Polish translator leaves them alone
const tcDemo=()=>TESTER_ALLOWED&&!cloudOn();
const tcOn=()=>cloudOn()||tcDemo();
/* Polish number forms: 1 uczeń, 2 uczniów… */
function tcN(n,en1,en2,pl1,pl2,pl5){const d=n%10,h=n%100;return n+' '+(LANG==='pl'?(n===1?pl1:d>1&&d<5&&!(h>11&&h<15)?pl2:pl5):(n===1?en1:en2));}
const tcDate=(d,o)=>{try{return new Date(typeof d==='number'?d:d+'T12:00:00').toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB',o||{weekday:'short',day:'numeric',month:'short'});}catch(e){return String(d);}};
const tcLesson=id=>wlLesson(id)||ALL_LESSONS.find(l=>l.id===id&&!l.unit.extra)||bzLesson(id)||null;
/* also grammar, extra and bonus lessons: they can't be homework, but their results are shown */
const tcAnyLesson=id=>tcLesson(id)||(/^gr-/.test(id)&&(GC_BY[id.slice(3)]||{}).l)||EX_BY[id]||ALL_LESSONS.find(l=>l.id===id)||BONUS_LESSONS.find(l=>l.id===id)||(/^wl-/.test(id)?wlGone(id):null);
const tcTitle=l=>`${l.emoji?l.emoji+' ':''}${tcRaw(l.title)}`;
const tcPlace=l=>l.wl?T2('Word list','Lista słów'):l.exam?`${l.exam.X.cam?'Cambridge':T2('Exam prep','Egzaminy')} · ${l.exam.X.show||l.unit.level}`:l.gram?`${T2('Grammar','Gramatyka')} · ${l.unit.level}`:l.bonus_lesson||l.unit.extra?T2('Bonus lesson','Lekcja bonusowa'):`${l.biz?'Business':l.unit.track==='kids'?T2('Kids','Dzieci'):T2('Teens & Adults','Młodzież i dorośli')} · ${l.unit.level} · ${l.num}`;
const tcCode=c=>{c=String(c||'');return c.length===6?c.slice(0,3)+'-'+c.slice(3):c;};
const tcClean=c=>String(c||'').toUpperCase().replace(/[^0-9A-Z]/g,'').slice(0,12);
const tcClass=()=>TC_ME&&(TC_ME.classes||[]).find(c=>c.id===TC.cid);

/* ---------- talking to the server ---------- */
async function tcCall(fn,args){
  if(tcDemo())return tcDemoCall(fn,args||{});
  if(!SUPA||!USER)return {ok:false,why:'login'};
  try{const {data,error}=await SUPA.rpc(fn,args||{});if(error)throw error;return data||{ok:true};}
  catch(e){const m=(e&&e.message)||String(e);if(/schema cache|could not find the function|does not exist/i.test(m)){TC.setup=true;return {ok:false,why:'setup'};}
    return {ok:false,why:'net',m};}
}
function tcWhy(r){const w=r&&r.why;
  return w==='nocode'?T2('No class has this code. Check it and try again.','Nie ma klasy z takim kodem. Sprawdź go i spróbuj jeszcze raz.'):
    w==='own'?T2('This is your own class 🙂','To Twoja własna klasa 🙂'):
    w==='full'?T2('This is full. Remove something first.','Limit jest pełny. Najpierw coś usuń.'):
    w==='name'?T2('Fill in the name first.','Najpierw wpisz nazwę lub imię.'):
    w==='agree'?T2('Tick the box first.','Najpierw zaznacz zgodę.'):
    w==='lessons'?T2('Pick at least one lesson (20 at most).','Wybierz co najmniej jedną lekcję (najwyżej 20).'):
    w==='words'?T2('Type at least 4 words with their meanings (30 at most).','Wpisz co najmniej 4 słowa ze znaczeniami (najwyżej 30).'):
    w==='login'?T2('Log in first.','Najpierw zaloguj się.'):
    w==='setup'?T2('Classes are not switched on yet.','Klasy nie są jeszcze włączone.'):
    w==='net'?T2('That didn\'t work. Check your internet and try again.','Nie udało się. Sprawdź internet i spróbuj ponownie.'):
    T2('You can\'t do that here.','Nie można tego tutaj zrobić.');}
function tcKeep(){if(!cloudOn()||!USER)return;try{localStorage.setItem(TC_KEY,JSON.stringify({u:USER.id,d:TC_ME}));}catch(e){}}
/* the last known homework is kept on the device, so it also opens offline */
function tcRestore(){if(TC_ME||!USER)return;try{const x=JSON.parse(localStorage.getItem(TC_KEY)||'null');if(x&&x.u===USER.id)TC_ME=x.d;}catch(e){}}
async function tcLoad(force){
  if(!tcOn()||TC.busy||(!tcDemo()&&(!SUPA||!USER)))return;
  if(!force&&TC_ME&&Date.now()-TC.at<60000)return;
  TC.busy=true;const had=JSON.stringify(TC_ME),who=USER&&USER.id,r=await tcCall('my_school');TC.busy=false;
  if((USER&&USER.id)!==who)return;           // logged out or switched account meanwhile
  TC.at=Date.now();
  if(r.ok){TC_ME={teacher:!!r.teacher,classes:r.classes||[],joined:r.joined||[]};TC.err='';TC.setup=false;tcKeep();tcFlush();}
  else TC.err=tcWhy(r);
  if(!activeLesson&&(had!==JSON.stringify(TC_ME)||TC.err)&&!tcTyping())renderCourse();
}
/* don't redraw the page under somebody who is typing */
function tcTyping(){const a=document.activeElement;return !!(a&&a.closest&&a.closest('.tc,.bt')&&/INPUT|TEXTAREA|SELECT/.test(a.tagName));}
async function tcLoadClass(id,force){
  const v=TC.view[id];if(v&&(v.busy||(!force&&Date.now()-v.at<60000)))return;
  TC.view[id]=Object.assign(v||{},{busy:true});
  const r=await tcCall('class_view',{p_class:id}),x=TC.view[id];x.busy=false;x.at=Date.now();
  if(r.ok){x.st=tcMerge(r.students,r.names);x.err='';}else x.err=tcWhy(r);
  if(activeLesson)tcBar();else if(((VIEW.track==='class'&&TC.cid===id)||btIs())&&!tcTyping())renderCourse();
}
/* accounts + names typed by the teacher = one list */
function tcMerge(students,names){const st=(students||[]).map(tcStu);
  (names||[]).forEach(n=>{const nm={id:String(n.id),name:String(n.name||''),note:String(n.note||''),marks:n.marks||{},code:tcClean(n.code)},own=tcOwnLog(n.log),s=n.user&&st.find(x=>x.id===n.user);
    const x=s||Object.assign(tcStu({id:'n-'+n.id,name:n.name}),{noacc:true});x.nm=nm;tcAddLog(x,own);if(!s)st.push(x);});
  return st.sort((a,b)=>a.name.localeCompare(b.name,'pl'));}
/* lessons done together with the teacher, added to what the student did alone */
const tcOwnLog=log=>tcStu({log:Object.values(log||{})}).log.map(e=>Object.assign(e,{tg:true}));
function tcAddLog(s,es){if(!es.length)return;
  s.log=s.log.concat(es).sort((a,b)=>b.t-a.t);
  es.forEach(e=>{s.done[e.l]=Math.max(Number(s.done[e.l])||0,e.s);s.days[e.d]=(s.days[e.d]||0)+e.m;
    e.w.forEach(([en,pl])=>{const x=s.words.find(w=>w.en.toLowerCase()===en.toLowerCase());if(x)x.n++;else s.words.push({en,pl,n:1});});});
  s.words.sort((a,b)=>b.n-a.n);}
/* student data comes from the student's own app, so nothing in it is trusted: numbers are numbers, text is text */
function tcStu(s){const n=x=>Number(x)||0,t=x=>String(x==null?'':x);
  const o={id:t(s.id).replace(/[^\w-]/g,''),name:t(s.name)||'—',joined:n(s.joined),seen:n(s.seen),track:t(s.track),level:/^[ABC]\d$/.test(s.level)?s.level:'',done:Object.assign({},s.done),days:{},log:[],words:[],fix:[]};
  Object.entries(s.days||{}).forEach(([k,v])=>{if(/^\d{4}-\d\d-\d\d$/.test(k))o.days[k]=n(v);});
  o.log=(Array.isArray(s.log)?s.log:[]).filter(e=>e&&typeof e==='object').map(e=>({l:t(e.l),k:t(e.k),d:/^\d{4}-\d\d-\d\d$/.test(e.d)?e.d:localDay(new Date(n(e.t))),t:n(e.t),s:Math.min(3,n(e.s)),p:e.p==null?null:Math.min(100,n(e.p)),m:n(e.m),
    w:(Array.isArray(e.w)?e.w:[]).filter(Array.isArray).slice(0,12).map(w=>[t(w[0]).slice(0,90),t(w[1]).slice(0,120)])}));
  const m={};(Array.isArray(s.words)?s.words:[]).filter(Array.isArray).forEach(w=>{const en=t(w[0]),x=WORD_IDX.en[en.toLowerCase()];if(en)m[en.toLowerCase()]={en,pl:x?x.pl:'',n:n(w[1])||1};});
  o.log.filter(e=>e.k==='B').forEach(e=>e.w.forEach(([en,pl])=>{const x=m[en.toLowerCase()]||(m[en.toLowerCase()]={en,pl,n:0});x.n++;}));
  o.words=Object.values(m).sort((a,b)=>b.n-a.n);
  o.fix=(Array.isArray(s.fix)?s.fix:[]).filter(q=>q&&typeof q==='object').map(q=>q.y==='fix'?{q:t(q.s),a:t(q.ok)}:{q:t(q.q),a:t((Array.isArray(q.o)?q.o:[])[n(q.c)])}).filter(q=>q.q&&q.a);
  return o;}

/* ---------- homework: is it done? ---------- */
function tcHwLesson(who,hw,id){ // who = {log, done}
  const since=hw.at-3e5,es=who.log.filter(e=>e.l===id&&e.t>=since);
  if(!es.length)return {ok:false,before:who.done[id]!==undefined};
  const first=es.reduce((a,b)=>a.t<b.t?a:b),best=es.reduce((a,b)=>((b.p==null?b.s*33:b.p)>(a.p==null?a.s*33:a.p)?b:a));
  return {ok:true,p:best.p,s:best.s,t:first.t,late:!!(hw.due&&localDay(new Date(first.t))>hw.due)};}
function tcHwState(who,hw){const ls=hw.lessons.filter(tcLesson),hand=!!(who.nm&&who.nm.marks[hw.id]),rs=ls.map(id=>{const r=tcHwLesson(who,hw,id);return !r.ok&&hand?{ok:true,hand:true}:r;}),n=rs.filter(r=>r.ok).length;
  return {ls,rs,n,of:ls.length,all:ls.length>0&&n===ls.length,late:rs.some(r=>r.late),over:!!(hw.due&&localDay()>hw.due)};}
const tcFresh=hws=>(hws||[]).filter(h=>h.at>Date.now()-TC_DAYS*864e5);
const tcMeWho=()=>({log:histList(),done:Object.fromEntries(Object.keys(C.lessons||{}).filter(lessonDone).map(k=>[k,1]))});
/* my open homework (as a student), soonest first */
function tcMyOpen(){if(!TC_ME)return [];const me=tcMeWho(),out=[];
  (TC_ME.joined||[]).forEach(c=>tcFresh(c.homework).forEach(h=>{const s=tcHwState(me,h);if(s.of&&!s.all)out.push({c,h,s});}));
  return out.sort((a,b)=>(a.h.due||'9')<(b.h.due||'9')?-1:1);}
function hwOpen(id){return wlMine(id)||!!(TC_ME&&(TC_ME.joined||[]).some(c=>tcFresh(c.homework).some(h=>h.lessons.includes(id))));}
const tcScore=r=>r.hand?'':r.p!=null?r.p+'%':'⭐'.repeat(r.s||1);
function tcDue(h){if(!h.due)return T2('no deadline','bez terminu');const t=localDay();
  return h.due===t?T2('for today','na dziś'):h.due===_dayShift(t,1)?T2('for tomorrow','na jutro'):h.due<t?T2('was due ','termin minął: ')+tcDate(h.due):T2('for ','na ')+tcDate(h.due);}

/* ---------- doing homework ---------- */
function tcDo(id){const l=tcLesson(id);if(!l)return;
  const run={id,profile:C.profile?JSON.parse(JSON.stringify(C.profile)):null,placed:Object.assign({},C.placed)};
  if(l.biz)bzOpen(id);else openLesson(id);
  if(activeLesson&&activeLesson.id===id)TC_RUN=run;}
(function(){
  /* the teacher chose the lesson, so it opens even when it is locked or Premium */
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return hwOpen(id)||_lu.apply(this,arguments);};
  const _fl=freeLesson;freeLesson=function(l){return !!(l&&hwOpen(l.id))||_fl.apply(this,arguments);};
  /* homework from another level must not move the learner's own course to that level */
  const _sc=showCourse;showCourse=function(){const R=TC_RUN,mine=R&&activeLesson&&activeLesson.id===R.id;TC_RUN=null;
    const r=_sc.apply(this,arguments);
    if(mine){C.profile=R.profile;C.placed=R.placed;saveProgress();VIEW={track:'class',level:null};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();window.scrollTo({top:0});}
    return r;};
  const strip=()=>{const l=activeLesson;if(!l||!hwOpen(l.id)||TL.stu)return '';const left=tcMyOpen().reduce((a,x)=>a+x.s.of-x.s.n,0);
    return `<div class="tc-fin"><span>📌</span><div><b>${l.wl?T2('Word list done!','Lista słów zrobiona!'):T2('Homework done!','Praca domowa zrobiona!')}</b><small>${left?T2(`Your teacher can see your result. Still to do: ${left}`,`Nauczyciel widzi Twój wynik. Zostało do zrobienia: ${left}`):T2('Your teacher can see your result. Nothing left to do 🎉','Nauczyciel widzi Twój wynik. Wszystko zrobione 🎉')}</small></div></div>`;};
  const _fin=rLessonFinish;rLessonFinish=function(){const h=_fin.apply(this,arguments);return h.replace('<div class="nav-row" style="justify-content:center',()=>strip()+'<div class="nav-row" style="justify-content:center');};
  const _bf=bzFinish;bzFinish=function(){const h=_bf.apply(this,arguments);return h.replace('<div class="bzx-nav">',()=>strip()+'<div class="bzx-nav">');};
})();

/* ---------- a lesson together: whose lesson is it? ----------
   TL.stu  'class id|student id' = the result goes to that student; null = it is my own lesson
   TL.snap my own progress as it was before the lesson: put back when a student's lesson is closed
   While TL.stu is set nothing is saved to my progress, on the device or in the cloud. */
const TC_Q='leogrowTcQueue',TC_AT='leogrowTcPlace';
ACCOUNT_KEYS.push(TC_Q,TC_AT);
let TL={stu:null,snap:null,back:null,state:''},TL_NEXT=null;
const tlMay=()=>!!(TC_ME&&TC_ME.teacher&&(TC_ME.classes||[]).some(c=>c.students));
const tlName=v=>{const [c,s]=String(v||'').split('|'),x=((TC.view[c]||{}).st||[]).find(k=>k.id===s);return x?x.name:'';};
const tlKey=()=>TL.stu||'';           // Business answers are kept per student (biz.js)
const tlRead=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const tlWrite=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
/* where a student stopped, so the lesson can go on next time (on this device) */
function tlPlace(drop){if(!TL.stu||!activeLesson||activeLesson.biz)return;const m=tlRead(TC_AT,{}),k=TL.stu+'|'+activeLesson.id,at=zones[current];
  delete m[k];if(!drop&&current>0&&at&&at.type!=='finish')m[k]={c:current,z:zoneStars,p:Math.max(0,score-lessonStartScore),t:Date.now(),h:_HL?[_HL.ok,_HL.bad,[..._HL.w],Math.max(0,(todayRec().s||0)-_HL.s0)]:null};
  Object.keys(m).sort((a,b)=>m[b].t-m[a].t).slice(60).forEach(x=>delete m[x]);tlWrite(TC_AT,m);}
function tlRestore(){const s=TL.snap&&JSON.parse(TL.snap);TL.stu=null;if(s){score=s.score;maxCombo=s.maxCombo;C=s.C;}
  const l=activeLesson;activeLesson=null;saveProgress();activeLesson=l;renderWallet();}   // saved without the open lesson: it is the student's, not my "continue here"
/* open a lesson for a student */
function tcTeach(id,stu){const l=tcAnyLesson(id);if(!l)return;TL_NEXT=TC.cid+'|'+stu;const back=VIEW.level;
  if(l.biz)bzOpen(id);else openLesson(id);TL_NEXT=null;if(activeLesson&&TL.stu)TL.back=back;}
function tlPick(v){v=v||null;const l=activeLesson;if(!l||v===TL.stu)return;
  const fin=zones[current]&&zones[current].type==='finish',fresh=!fin&&current<=0&&!(l.biz&&Object.keys(BZR).length);
  if(fresh){const back=TL.back;if(TL.stu||v)tlRestore();if(v){TL_NEXT=v;openLesson(l);TL_NEXT=null;TL.back=back;}else openLesson(l);return;}
  /* in the middle or at the end: what was done so far moves to the chosen person */
  if(fin&&TL.stu)tlSend(TL.stu,null);
  if(l.biz)bzRunDrop(l.id);else tlPlace(true);
  TL.stu=v;TL.state='';if(fin)tlDone();else if(l.biz)bzRunSave();
  if(!v)saveProgress();tcBar();}
/* the lesson is finished: send the result */
function tlDone(){if(!TL.stu||!_HL||!_HL.key)return;const e=HIST()[_HL.key];if(!e)return;tlPlace(true);tlSend(TL.stu,e);}
function tlSend(stu,e){const q=tlRead(TC_Q,[]).filter(x=>x.key!==_HL.key||x.stu!==stu);q.push({u:USER?USER.id:'',stu,key:_HL.key,e});tlWrite(TC_Q,q);TL.state='wait';tcBar();tcFlush();}
/* results wait on the device until they are saved, so a lost connection loses nothing */
let _tlBusy=false;
async function tcFlush(){if(_tlBusy)return;_tlBusy=true;let sent=null;
  try{for(let q=tlRead(TC_Q,[]);q.length;){const x=q[0],me=USER?USER.id:'';if(x.u!==me)break;
      const [c,s]=x.stu.split('|'),r=await tcCall('lesson_save',{p_class:c,p_student:s.replace(/^n-/,''),p_key:x.key,p_entry:x.e});
      if(!r.ok&&/net|login|setup/.test(r.why)){if(TL.stu===x.stu)TL.state='later';break;}
      const now=JSON.stringify(x);q=tlRead(TC_Q,[]).filter(y=>JSON.stringify(y)!==now);tlWrite(TC_Q,q);sent=c;
      if(TL.stu===x.stu&&_HL&&_HL.key===x.key&&x.e)TL.state=r.ok?'ok':'bad';}
  }finally{_tlBusy=false;}
  if(activeLesson)tcBar();if(sent)tcLoadClass(sent,true);}
window.addEventListener('online',()=>tcFlush());
/* the bar above the lesson */
function tcBar(){let b=$('tcBar');const l=activeLesson,on=!!(l&&!l.review&&tlMay());
  if(!on){if(b)b.remove();return;}
  if(!b){b=document.createElement('div');b.id='tcBar';b.className='tc-bar';$('lessonView').insertAdjacentElement('beforebegin',b);}
  if(document.activeElement&&document.activeElement.id==='tcWho'&&b.dataset.v===String(TL.stu)+TL.state)return;   // the list is open
  b.dataset.v=String(TL.stu)+TL.state;b.classList.toggle('on',!!TL.stu);
  const n=tlName(TL.stu),opt=(v,t)=>`<option value="${_te(v)}" ${v===(TL.stu||'')?'selected':''}>${_te(t)}</option>`,fin=zones[current]&&zones[current].type==='finish';
  const say=!TL.stu?(fin?T2('Choose a student to save this result to them.','Wybierz ucznia, aby zapisać mu ten wynik.'):T2('Choose a student to save the result to them.','Wybierz ucznia, aby zapisać mu wynik.')):
    TL.state==='ok'?'✅ '+T2('Saved to ','Zapisano: ')+tcRaw(n):TL.state==='wait'?'⏳ '+T2('Saving…','Zapisuję…'):
    TL.state==='later'?'📴 '+T2('No internet. It will save when you are back online.','Brak internetu. Zapisze się po połączeniu.'):
    TL.state==='bad'?'⚠️ '+T2('Not saved. This student is not in the class any more.','Nie zapisano. Tego ucznia nie ma już w klasie.'):
    T2('Saves when you finish the lesson.','Zapisze się po ukończeniu lekcji.');
  b.innerHTML=`<label for="tcWho">🎓 ${T2('Lesson for','Lekcja dla')}</label><select id="tcWho" onchange="this.blur();tlPick(this.value)">${opt('',T2('Just me','Tylko ja'))}${(TC_ME.classes||[]).map(c=>{const st=(TC.view[c.id]||{}).st||[];return st.length?`<optgroup label="${_te(c.name)}">${st.map(s=>opt(c.id+'|'+s.id,s.name)).join('')}</optgroup>`:'';}).join('')}</select><small role="status">${say}</small>`;}
(function(){
  const _sp=saveProgress;saveProgress=function(){if(TL.stu){tlPlace();return;}return _sp.apply(this,arguments);};
  const _pn=pushNow;pushNow=async function(){return TL.stu?true:_pn.apply(this,arguments);};
  const _pm=pullAndMerge;pullAndMerge=async function(){return TL.stu?true:_pm.apply(this,arguments);};
  const _fq=frQueuePush;frQueuePush=function(){if(!TL.stu)return _fq.apply(this,arguments);};
  const _lu=lessonUnlocked;lessonUnlocked=function(){return !!(TL.stu||TL_NEXT)||_lu.apply(this,arguments);};   // the teacher decides what a student does
  const _bo=bzOpen;bzOpen=function(){if(TL.stu&&activeLesson)TL_NEXT=TL.stu;try{return _bo.apply(this,arguments);}finally{TL_NEXT=null;}};
  const _ol=openLesson;openLesson=function(id){
    const stu=TL_NEXT||TL.stu,back=TL.back,old=_HL;TL_NEXT=null;if(TL.stu){tlPlace();tlRestore();}      // "Next lesson" keeps the student
    TL={stu:null,snap:null,back,state:''};
    if(!tlMay())return _ol.apply(this,arguments);
    TL.snap=JSON.stringify({score,maxCombo,C});TL.stu=stu;
    const at0=stu?tlRead(TC_AT,{}):{};                                                                 // read first: opening starts at step 0 and saves that
    const r=_ol.apply(this,arguments);
    if(!activeLesson||_HL===old){TL.stu=null;tcBar();return r;}                                        // it did not open
    if(activeLesson.review)TL.stu=null;
    const at=TL.stu&&!activeLesson.biz&&at0[TL.stu+'|'+activeLesson.id];
    if(at&&at.c<zones.length-1){zoneStars=at.z||{};lessonStartScore=score-(at.p||0);if(at.h){_HL.ok=at.h[0];_HL.bad=at.h[1];_HL.w=new Map(at.h[2]);_HL.s0-=at.h[3];}go(at.c);setTimeout(()=>_comboToastText(T2('💾 Welcome back, you were here','💾 Tu była przerwa, lecimy dalej')),300);}
    (TC_ME.classes||[]).forEach(c=>{if(c.students)tcLoadClass(c.id);});tcBar();return r;};
  const _sc=showCourse;showCourse=function(){const stu=TL.stu,back=TL.back;if(stu)tlPlace();
    const r=_sc.apply(this,arguments);
    if(stu){tlRestore();if(back){VIEW={track:'class',level:back};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}}renderCourse();}
    TL={stu:null,snap:null,back:null,state:''};tcBar();return r;};
  const _go=go;go=function(){const r=_go.apply(this,arguments);tcBar();return r;};
  const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments);tcBar();return r;};
  const _fin=rLessonFinish;rLessonFinish=function(){const h=_fin.apply(this,arguments);tlDone();return h;};
  const _bf=bzFinish;bzFinish=function(){const h=_bf.apply(this,arguments);tlDone();return h;};
})();

/* ---------- joining a class ---------- */
(function(){try{const q=new URLSearchParams(location.search),c=tcClean(q.get('class'));
  if(c){localStorage.setItem('lg_class_pending',c);q.delete('class');const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);}
  const p=localStorage.getItem('lg_class_pending');if(p&&tcOn()){TC.code=p;VIEW={track:'class',level:null};}}catch(e){}})();
function tcForget(){TC.peek=null;TC.code='';TC.msg='';try{localStorage.removeItem('lg_class_pending');}catch(e){}}
async function tcPeek(code){
  TC.code=tcClean(code);if(!TC.code){TC.msg=T2('Type the class code first.','Najpierw wpisz kod klasy.');renderCourse();return;}
  if(!tcDemo()&&(!SUPA||!USER)){try{localStorage.setItem('lg_class_pending',TC.code);}catch(e){}openAuth('up');return;}
  TC.msg='⏳';renderCourse();const r=await tcCall('class_peek',{p_code:TC.code});
  if(r.ok&&r.already){tcForget();TC.msg=T2('You are already in this class.','Jesteś już w tej klasie.');}
  else if(r.ok){TC.peek={name:r.name,teacher:r.teacher,me:r.me||''};TC.msg='';}else{const m=tcWhy(r);if(r.why==='nocode')tcForget();TC.msg=m;}
  renderCourse();}
async function tcJoin(){const n=($('tcMyName')||{}).value||'',a=!!($('tcAgree')||{}).checked,err=m=>{const e=$('tcJoinMsg');if(e)e.textContent=m;};
  if(!n.trim())return err(T2('Type your name first.','Najpierw wpisz swoje imię.'));if(!a)return err(tcWhy({why:'agree'}));
  if(cloudOn())await pushNow();
  const r=await tcCall('class_join',{p_code:TC.code,p_name:n,p_agree:a});if(!r.ok)return err(tcWhy(r));
  tcForget();sfxPop();_comboToastText(T2(`🎓 You joined ${r.name}!`,`🎓 Dołączono do klasy ${r.name}!`));if(typeof burstConfetti==='function')burstConfetti();await tcLoad(true);renderCourse();}
async function tcLeave(id){const c=(TC_ME.joined||[]).find(x=>x.id===id);if(!c||!confirm(T2(`Leave ${c.name}? Your teacher will stop seeing your results.`,`Opuścić klasę ${c.name}? Nauczyciel przestanie widzieć Twoje wyniki.`)))return;
  const r=await tcCall('class_leave',{p_class:id});if(r&&r.why){_comboToastText(tcWhy(r));return;}await tcLoad(true);renderCourse();}

/* ---------- what the teacher does ---------- */
/* the open class and student live in VIEW.level ('class' or 'class/student'), so the phone's back button works */
function tcGo(cid,tab,sid){TC.tab=tab||'students';TC.form=null;TC.msg='';nav('class',cid?cid+(sid?'/'+sid:''):null);}
async function tcAct(fn,args,ok){const r=await tcCall(fn,args);if(!r.ok){_comboToastText(tcWhy(r));return null;}if(ok)_comboToastText(ok);return r;}
async function tcSaveClass(id){const n=$('tcName').value.trim(),t=$('tcTeacher').value.trim();if(!n||!t){$('tcFormMsg').textContent=T2('Fill in both boxes.','Wypełnij oba pola.');return;}
  const r=await tcAct('class_save',{p_class:id||null,p_name:n,p_teacher:t});if(!r)return;TC.form=null;await tcLoad(true);if(id)renderCourse();else tcGo(r.id,'invite');}
async function tcNewCode(){if(!confirm(T2('Make a new code? The old code and link will stop working. Students already in the class stay.','Utworzyć nowy kod? Stary kod i link przestaną działać. Uczniowie, którzy już są w klasie, zostają.')))return;
  if(await tcAct('class_new_code',{p_class:TC.cid},T2('🔑 New code ready','🔑 Nowy kod gotowy'))){await tcLoad(true);renderCourse();}}
/* delete a class: from the bin on the My classes page or from the class's Invite tab; a sheet says what goes with it */
function tcDelClass(id){const c=(TC_ME.classes||[]).find(x=>x.id===(id||TC.cid));if(!c)return;
  const n=c.students,li=(e,t)=>`<li>${e} ${t}</li>`;
  exSheet(T2('Delete this class?','Usunąć tę klasę?'),`<div class="tc-del"><b class="tc-delname">${tcRaw(c.name)}</b><p>${T2('This will be deleted for good:','To zniknie na zawsze:')}</p>
    <ul>${li('👥',n?T2(`the student list (${n}) and your notes`,`lista uczniów (${n}) i Twoje notatki`):T2('the class and its code','klasa i jej kod'))}${li('📌',T2('homework, word lists and the lessons you saved here','prace domowe, listy słów i zapisane tu lekcje'))}</ul>
    <p>${T2('Students with their own account keep their account and progress.','Uczniowie z własnym kontem zachowają konto i postęp.')}</p>
    <div class="tc-delbtns"><button class="btn secondary" onclick="exSheetOff()">${T2('Keep it','Zostaw')}</button><button class="btn tc-delgo" onclick="tcDelClassNow('${c.id}',this)">🗑️ ${T2('Delete','Usuń')}</button></div></div>`);}
async function tcDelClassNow(id,b){if(b.disabled)return;b.disabled=true;b.textContent='⏳';
  const r=await tcAct('class_delete',{p_class:id},T2('🗑️ Class deleted','🗑️ Klasa usunięta'));exSheetOff();
  if(r){await tcLoad(true);tcGo(null);}}
async function tcKick(sid){const v=TC.view[TC.cid],s=v&&(v.st||[]).find(x=>x.id===sid);if(!s||!confirm(T2(`Remove ${s.name} from this class?`,`Usunąć z klasy: ${s.name}?`)))return;
  if(await tcAct('class_remove_student',{p_class:TC.cid,p_student:sid})){const id=TC.cid;await tcLoadClass(id,true);await tcLoad(true);tcGo(id);}}
function tcInvite(c,nm){return siteUrl()+'?class='+(nm||c).code;}
function tcInviteText(c,nm){return T2(`Join my English class "${c.name}" on Leogrow. Open this link and make a free account: ${tcInvite(c,nm)} (class code: ${tcCode((nm||c).code)})`,`Dołącz do mojej klasy angielskiego „${c.name}” w Leogrow. Otwórz link i załóż darmowe konto: ${tcInvite(c,nm)} (kod klasy: ${tcCode((nm||c).code)})`);}
async function tcShare(id){const c=tcClass(),s=id&&tcNameOf(id),nm=s?s.nm:null;if(!c||(id&&!s))return;if(navigator.share){try{await navigator.share({title:'Leogrow',text:tcInviteText(c,nm)});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  frCopy(tcInviteText(c,nm),T2('📋 Invite copied. Paste it to your student.','📋 Zaproszenie skopiowane. Wklej je uczniowi.'));}

/* students by name, no account needed */
const tcNameOf=id=>((TC.view[TC.cid]||{}).st||[]).find(s=>s.nm&&s.nm.id===id);
async function tcReload(){const id=TC.cid;await tcLoadClass(id,true);await tcLoad(true);renderCourse();}
async function tcAddNames(){const i=$('tcNew'),ns=i.value.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);if(!ns.length){i.focus();return;}
  const b=$('tcNewBtn');if(b.disabled)return;b.disabled=true;
  const r=await tcAct('names_add',{p_class:TC.cid,p_names:ns},ns.length===1?T2(`✅ ${ns[0]} added`,`✅ Dodano: ${ns[0]}`):T2(`✅ ${ns.length} students added`,`✅ Dodano uczniów: ${ns.length}`));
  b.disabled=false;if(!r)return;i.value='';await tcReload();const n=$('tcNew');if(n)n.focus();}
async function tcMark(id,hw,on){const s=tcNameOf(id);if(!s)return;
  if(!await tcAct('name_mark',{p_id:id,p_homework:hw,p_done:on}))return;if(on)s.nm.marks[hw]=1;else delete s.nm.marks[hw];renderCourse();}
async function tcSaveNote(id){const s=tcNameOf(id);if(!s)return;const n=$('tcStuName')?$('tcStuName').value.trim():s.nm.name;
  if(await tcAct('name_save',{p_id:id,p_name:n,p_note:$('tcStuNote').value},T2('💾 Saved','💾 Zapisano')))await tcReload();}
async function tcDelName(id){const s=tcNameOf(id);if(!s||!confirm(T2(`Remove ${s.name} from this class? Your note and the saved lessons are deleted too.`,`Usunąć z klasy: ${s.name}? Notatka i zapisane lekcje też znikną.`)))return;
  if(await tcAct('name_delete',{p_id:id})){const c=TC.cid;await tcLoadClass(c,true);await tcLoad(true);tcGo(c);}}

/* setting homework */
function tcHwNew(sid){const v=TC.view[TC.cid],st=(v&&v.st)||[],s=st.find(x=>x.id===sid)||st.find(x=>x.level)||{};
  TC.hw=TC.hw||{track:TRACKS.some(t=>t.id===s.track)?s.track:'kids',level:s.level||'A0',sel:[],note:'',due:_dayShift(localDay(),7)};
  tcHwFix();TC.form='hw';TC.tab='homework';VIEW.level=TC.cid;renderCourse();window.scrollTo({top:0,behavior:'smooth'});}
const tcLevels=t=>t==='business'?['B1','B2','C1']:(TRACKS.find(x=>x.id===t)||TRACKS[0]).levels;
function tcHwFix(){const L=tcLevels(TC.hw.track);if(!L.includes(TC.hw.level))TC.hw.level=L[0];}
function tcHwSet(k,v){TC.hw[k]=v;tcHwFix();if(k==='track'||k==='level')renderCourse();}
const tcUnits=()=>TC.hw.track==='business'?BZ_UNITS.filter(u=>u.level===TC.hw.level):COURSE.units.filter(u=>u.track===TC.hw.track&&u.level===TC.hw.level&&!u.extra);
function tcPick(id){const s=TC.hw.sel,i=s.indexOf(id);if(i>=0)s.splice(i,1);else if(s.length>=20){_comboToastText(tcWhy({why:'lessons'}));return;}else s.push(id);
  document.querySelectorAll(`.tc-pick[data-l="${id}"]`).forEach(b=>{b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0);});
  const x=$('tcSel');if(x)x.innerHTML=tcSelHtml();}
function tcSelHtml(){const s=TC.hw.sel;return s.length?`<b>${T2('Chosen','Wybrane')} (${s.length})</b>`+s.map(id=>{const l=tcLesson(id);return `<button class="tc-chip" onclick="tcPick('${id}')" title="${T2('Remove','Usuń')}">${l.wl?'':l.unit.level+' '}${tcTitle(l)} ✕</button>`;}).join(''):`<span>${T2('Tap the lessons below to choose them.','Dotknij lekcji poniżej, aby je wybrać.')}</span>`;}
async function tcHwSend(b){const h=TC.hw;h.note=$('tcNote').value;h.due=$('tcDue').value;if(!h.sel.length){_comboToastText(tcWhy({why:'lessons'}));return;}
  b.disabled=true;const r=await tcAct('homework_add',{p_class:TC.cid,p_lessons:h.sel,p_note:h.note,p_due:h.due||null},T2('📌 Homework set','📌 Praca domowa zadana'));b.disabled=false;
  if(r){TC.hw=null;TC.form=null;await tcLoad(true);renderCourse();window.scrollTo({top:0,behavior:'smooth'});}}
async function tcHwDel(id){if(!confirm(T2('Delete this homework for the whole class?','Usunąć tę pracę domową dla całej klasy?')))return;if(await tcAct('homework_delete',{p_homework:id})){await tcLoad(true);renderCourse();}}

/* ---------- numbers about a student ---------- */
function tcStats(s){const t=localDay(),w=_dayShift(t,-6);
  const min=Math.round(Object.entries(s.days).filter(([d])=>d>=w&&d<=t).reduce((a,[,v])=>a+v,0)/60),
    wk=s.log.filter(e=>e.d>=w&&e.k!=='R'),ps=s.log.filter(e=>e.p!=null&&e.k!=='R').slice(0,10),
    last=[...s.log.map(e=>e.d),...Object.keys(s.days).filter(d=>s.days[d]>0)].sort().pop()||null;
  const ago=last?Math.max(0,Math.round((Date.parse(t)-Date.parse(last))/864e5)):null;
  return {min,wk:wk.length,avg:ps.length?Math.round(ps.reduce((a,e)=>a+e.p,0)/ps.length):null,last,ago,total:Object.keys(s.done).length};}
const tcAgo=x=>x.ago===null?T2('not started yet','jeszcze bez nauki'):x.ago===0?T2('learned today','nauka dzisiaj'):x.ago===1?T2('learned yesterday','nauka wczoraj'):T2(`last learned ${x.ago} days ago`,`ostatnia nauka ${x.ago} dni temu`);
function tcHwCount(s,c){const hs=tcFresh(c.homework).map(h=>tcHwState(s,h)).filter(x=>x.of);return {n:hs.filter(x=>x.all).length,of:hs.length,miss:hs.filter(x=>!x.all&&x.over).length};}

/* ---------- homework messages on the phone (server: netlify/functions/homework-remind.mjs) ---------- */
function tcMsgBox(){
  if(!tcShown())return '';const T=TC_ME.teacher,stu=(TC_ME.joined||[]).length>0,ios=isIOS&&!isStandalone(),can=tcDemo()||(pushSupported()&&!ios),
    den=can&&!tcDemo()&&Notification.permission==='denied',on=can&&!den&&(tcDemo()?!!TC.demoMsg:hwMsgOn()&&Notification.permission==='granted');
  const what=T&&stu?T2('A message when a student finishes homework, and the day before your own is due.','Wiadomość, gdy uczeń skończy pracę domową, i dzień przed terminem Twojej.'):
    T?T2('A message on this device when a student finishes homework.','Wiadomość na to urządzenie, gdy uczeń skończy pracę domową.'):
    T2('A message on this device the day before homework is due, only if it isn\'t done yet.','Wiadomość na to urządzenie dzień przed terminem, tylko jeśli praca nie jest jeszcze zrobiona.');
  const why=ios?T2('On iPhone and iPad this works once Leogrow is on your Home Screen: tap <b>Share</b> ⬆️ then <b>Add to Home Screen</b>, and open Leogrow from there.','Na iPhonie i iPadzie działa to, gdy Leogrow jest na ekranie początkowym: stuknij <b>Udostępnij</b> ⬆️, potem <b>Do ekranu początkowego</b>, i otwórz Leogrow stamtąd.'):
    den?T2('Notifications are blocked for Leogrow. Allow them in your phone or browser settings.','Powiadomienia dla Leogrow są zablokowane. Włącz je w ustawieniach telefonu lub przeglądarki.'):
    !can?T2('This browser can\'t show messages. Try Leogrow on your phone.','Ta przeglądarka nie pokaże wiadomości. Spróbuj na telefonie.'):'';
  return `<div class="tc-msg ${on?'on':''}"><span>${on?'🔔':'🔕'}</span><div><b>${T2('Homework messages','Wiadomości o pracy domowej')}${on?' · '+T2('on','włączone'):''}</b><small>${what}${why?'<br>'+why:''}</small></div>${why?'':`<button class="btn ${on?'secondary':'btn-gold'} tc-small" onclick="tcMsgSet(${!on},this)">${on?T2('Turn off','Wyłącz'):T2('Turn on','Włącz')}</button>`}</div>`;}
const tcMsgRedraw=()=>document.querySelectorAll('.tc-msg').forEach(b=>{b.outerHTML=tcMsgBox();});
async function tcMsgSet(on,b){
  if(tcDemo()){TC.demoMsg=on;tcMsgRedraw();return;}
  const keep=v=>{try{localStorage.setItem(HW_MSG,v);}catch(e){}};if(b)b.disabled=true;
  if(on){let p=Notification.permission;if(p==='default')try{p=await Notification.requestPermission();}catch(e){}   // straight from the tap, iPhone needs that
    if(p==='granted'){keep('1');const ok=await pushSubscribe('hw');if(!ok)keep('0');
      _comboToastText(ok?T2('🔔 On. A test message arrives in a few seconds.','🔔 Włączone. Za kilka sekund przyjdzie wiadomość testowa.'):T2('That didn\'t work. Try again in a moment.','Nie udało się. Spróbuj ponownie za chwilę.'));}}
  else{keep('0');if(pushWanted())pushSync();else await pushOff();_comboToastText(T2('🔕 Homework messages are off','🔕 Wiadomości o pracy domowej wyłączone'));}
  tcMsgRedraw();}
/* a tapped message opens the class page: 'class' or 'class/<class id>' (then the homework tab) */
function tcGoMsg(go){const m=/^class(?:\/([\w-]{1,40}))?$/.exec(go||'');if(!m||!tcOn()||activeLesson)return;TC.tab=m[1]?'homework':'students';TC.form=null;TC.msg='';TC.at=0;TC.view={};nav('class',m[1]||null);tcLoad(true);}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.leogrowGo)tcGoMsg(e.data.leogrowGo);});
(function(){try{const q=new URLSearchParams(location.search),m=/^class(?:\/([\w-]{1,40}))?$/.exec(q.get('go')||'');if(!q.has('go'))return;
  q.delete('go');const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);
  if(m&&tcOn()){TC.tab=m[1]?'homework':'students';VIEW={track:'class',level:m[1]||null};}}catch(e){}})();
(function(){const _oh=openHabits;openHabits=function(){const r=_oh.apply(this,arguments),n=document.querySelector('#authModal .rem-note'),h=n&&tcMsgBox();if(h)n.insertAdjacentHTML('afterend',`<h3 class="habit-h3">📌 ${T2('Homework','Praca domowa')}</h3>`+h);return r;};})();

/* ---------- pages ---------- */
const tcBack=(lbl,js)=>`<button class="tc-back" onclick="${js}">← ${lbl}</button>`;
const tcTile=(v,l,cls)=>`<div class="tc-tile ${cls||''}"><b>${v}</b><small>${l}</small></div>`;
const tcEmpty=(t,btn)=>`<div class="tc-empty">${frLeoImg('kid','big')}<p>${t}</p>${btn||''}</div>`;
function tcHero(tag,title,sub,inner){return `<div class="panel tc-hero">${zoneTag(tag)}<h2 class="title">${title}</h2>${sub?`<p class="sub">${sub}</p>`:''}${inner||''}</div>`;}
const tcSees=()=>`<ul class="tc-sees"><li>✅ ${T2('the name you type here, your level and when you learn','imię, które tu wpiszesz, poziom i to, kiedy się uczysz')}</li><li>✅ ${T2('your lessons, scores and minutes','lekcje, wyniki i minuty nauki')}</li><li>✅ ${T2('words and answers you get wrong','słowa i odpowiedzi, w których są błędy')}</li><li>🔒 ${T2('never your e-mail, your password or your messages. Other students see nothing.','nigdy Twój e-mail, hasło ani wiadomości. Inni uczniowie nie widzą niczego.')}</li></ul>`;

function classPageHtml(){
  if(!tcOn())return tcHero(T2('CLASS','KLASA'),T2('Classes','Klasy')+' 🎓','',tcEmpty(T2('Classes work on the Leogrow website when you are logged in.','Klasy działają na stronie Leogrow po zalogowaniu.')));
  if(!tcDemo()&&!USER)return tcHero(T2('CLASS','KLASA'),T2('Join your class','Dołącz do klasy')+' 🎓','',tcEmpty(`<b>${TC.code?T2('Your class is waiting','Twoja klasa czeka'):T2('Log in to join a class','Zaloguj się, by dołączyć do klasy')}</b><br>${T2('Make a free account or log in, and then you can join.','Załóż darmowe konto albo zaloguj się, a potem dołączysz.')}`,
    `<div class="fr-btns"><button class="btn btn-gold" onclick="openAuth('up')">${T2('Create an account','Załóż konto')}</button><button class="btn secondary" onclick="openAuth('in')">${T2('Log in','Zaloguj się')}</button></div>`));
  if(TC.setup)return tcHero(T2('CLASS','KLASA'),T2('Classes','Klasy')+' 🎓','',tcEmpty(T2('Classes are almost ready. They will switch on soon.','Klasy są prawie gotowe. Wkrótce się włączą.')));
  tcLoad();
  if(!TC_ME)return tcHero(T2('CLASS','KLASA'),T2('Classes','Klasy')+' 🎓','',tcEmpty(TC.err?_te(TC.err):'⏳ '+T2('Loading…','Wczytuję…'),TC.err?`<button class="btn btn-gold" onclick="tcLoad(true)">${T2('Try again','Spróbuj ponownie')}</button>`:''));
  if(TC.code&&!TC.peek&&!TC.msg){const c=TC.code;setTimeout(()=>{if(TC.code===c&&!TC.peek&&!TC.msg)tcPeek(c);},0);}
  if(TC_ME.teacher&&!TC.asStudent&&!TC.code)return tcTeacherHtml();
  return tcStudentHtml();}

/* the student's side */
function tcStudentHtml(){
  const J=TC_ME.joined||[],me=tcMeWho();let h='';
  if(TC_ME.teacher)h+=tcBack(T2('My classes as a teacher','Moje klasy (nauczyciel)'),"tcForget();TC.asStudent=false;renderCourse()");
  if(TC.peek)return h+tcHero(T2('JOIN A CLASS','DOŁĄCZ DO KLASY'),tcRaw(TC.peek.name),T2('Teacher: ','Nauczyciel: ')+tcRaw(TC.peek.teacher),
    `<div class="tc-join"><label for="tcMyName">${T2('Your name (so your teacher knows it\'s you)','Twoje imię (żeby nauczyciel wiedział, że to Ty)')}</label><input id="tcMyName" class="auth-in" maxlength="30" value="${_te(TC.peek.me||(tcDemo()?'':frMyName()))}" autocomplete="off">
     <b>${T2('Your teacher will see:','Nauczyciel zobaczy:')}</b>${tcSees()}
     <label class="tc-agree"><input type="checkbox" id="tcAgree"><span>${T2('I agree to share this with my teacher. If I am under 16, my parent or guardian agrees too. I can leave the class at any time.','Zgadzam się udostępnić te dane nauczycielowi. Jeśli nie mam 16 lat, zgadza się też mój rodzic lub opiekun. Mogę opuścić klasę w każdej chwili.')}</span></label>
     <p class="fr-msg" id="tcJoinMsg" role="alert"></p><div class="fr-btns"><button class="btn btn-gold" onclick="tcJoin()">${T2('Join the class','Dołącz do klasy')}</button><button class="btn secondary" onclick="tcForget();renderCourse()">${T2('Not now','Nie teraz')}</button></div></div>`);
  J.forEach(c=>{const hs=tcFresh(c.homework).map(x=>({x,s:tcHwState(me,x)})).filter(o=>o.s.of),open=hs.filter(o=>!o.s.all),done=hs.filter(o=>o.s.all).slice(0,5);
    h+=tcHero(T2('MY CLASS','MOJA KLASA'),tcRaw(c.name)+' 🎓',T2('Teacher: ','Nauczyciel: ')+tcRaw(c.teacher),
      `<h3 class="tc-h">📌 ${T2('Homework','Praca domowa')}</h3>${open.length?open.map(o=>tcMyHw(o.x,o.s)).join(''):`<p class="tc-none">🎉 ${T2('No homework to do right now.','Teraz nie ma nic do zrobienia.')}</p>`}
      ${done.length?`<details class="tc-more"><summary>${T2('Done','Zrobione')} (${done.length})</summary>${done.map(o=>tcMyHw(o.x,o.s)).join('')}</details>`:''}
      ${wlMyHtml(c,me)}<details class="tc-more"><summary>🔒 ${T2('What my teacher can see','Co widzi mój nauczyciel')}</summary>${tcSees()}<button class="btn secondary tc-small" onclick="tcLeave('${c.id}')">${T2('Leave this class','Opuść klasę')}</button></details>`);});
  if(J.length)h+=tcMsgBox();
  h+=`<div class="panel tc-card">${zoneTag(T2('JOIN A CLASS','DOŁĄCZ DO KLASY'))}<h3 class="tc-h">${J.length?T2('Got a code for another class?','Masz kod do innej klasy?'):T2('Got a code from your teacher?','Masz kod od nauczyciela?')}</h3>
    <div class="fr-add-row"><input id="tcCode" class="auth-in" maxlength="9" placeholder="ABC-234" value="${_te(TC.code)}" aria-label="${T2('Class code','Kod klasy')}" autocomplete="off" autocapitalize="characters" spellcheck="false" onkeydown="if(event.key==='Enter')tcPeek(this.value)"><button class="btn btn-gold" onclick="tcPeek($('tcCode').value)">${T2('Next','Dalej')}</button></div>${TC.msg?`<p class="fr-msg">${_te(TC.msg)}</p>`:''}</div>`;
  return h;}
function tcMyHw(h,s){return `<div class="tc-hw ${s.all?'done':s.over?'over':''}"><div class="tc-hw-top"><b>${s.all?'✅ '+T2('Done','Zrobione'):(s.over?'⏰ ':'📅 ')+tcDue(h)}</b><span>${s.n}/${s.of}</span></div>${h.note?`<p class="tc-note">💬 ${tcRaw(h.note)}</p>`:''}
  ${s.ls.map((id,i)=>{const l=tcLesson(id),r=s.rs[i];return `<div class="tc-les"><div><b>${tcTitle(l)}</b><small>${tcPlace(l)}${!r.ok&&r.before?' · '+T2('done before, do it once more','była już robiona, zrób ją jeszcze raz'):''}</small></div>${r.ok?`<span class="tc-ok">✓ ${tcScore(r)}</span>`:''}<button class="btn ${r.ok?'secondary':'btn-gold'} tc-small" onclick="tcDo('${id}')">${r.ok?T2('Again','Jeszcze raz'):T2('Start','Start')+' →'}</button></div>`;}).join('')}</div>`;}

/* the teacher's side */
function tcClassForm(c){return `<div class="tc-form"><label for="tcName">${T2('Class name','Nazwa klasy')}</label><input id="tcName" class="auth-in" maxlength="40" placeholder="${T2('e.g. Tuesday group','np. Grupa wtorkowa')}" value="${c?_te(c.name):''}">
  <label for="tcTeacher">${T2('Your name, as students will see it','Twoje imię, tak jak zobaczą je uczniowie')}</label><input id="tcTeacher" class="auth-in" maxlength="40" value="${_te(c?c.teacher:((TC_ME.classes||[])[0]||{}).teacher||(USER?frMyName():''))}">
  <p class="fr-msg" id="tcFormMsg" role="alert"></p><div class="fr-btns"><button class="btn btn-gold" onclick="tcSaveClass(${c?`'${c.id}'`:'null'})">${c?T2('Save','Zapisz'):T2('Make the class','Utwórz klasę')}</button><button class="btn secondary" onclick="TC.form=null;renderCourse()">${T2('Cancel','Anuluj')}</button></div></div>`;}
function tcTeacherHtml(){
  const c=tcClass();if(!c)TC.cid=VIEW.level=null;
  if(c)return tcClassHtml(c);
  const L=TC_ME.classes||[];
  return tcHero(T2('TEACHER','NAUCZYCIEL'),T2('My classes','Moje klasy')+' 🎓',T2('Set homework and see how each student is doing.','Zadawaj prace domowe i sprawdzaj, jak idzie każdemu uczniowi.'),
    (TC.form==='class'?tcClassForm():`<button class="btn btn-gold" onclick="TC.form='class';renderCourse();setTimeout(()=>$('tcName').focus(),50)">＋ ${T2('New class','Nowa klasa')}</button>`)
    +(L.length?`<div class="tc-classes">${L.map(x=>`<div class="tc-cwrap"><button class="tc-class" onclick="tcGo('${x.id}')"><b>${tcRaw(x.name)}</b><span>👥 ${tcN(x.students,'student','students','uczeń','uczniów','uczniów')}</span><span>📌 ${tcN(tcFresh(x.homework).length,'homework task','homework tasks','praca domowa','prace domowe','prac domowych')}</span></button><button class="tc-bin" onclick="tcDelClass('${x.id}')" title="${T2('Delete the class','Usuń klasę')}" aria-label="${T2('Delete the class','Usuń klasę')}: ${_te(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10.3 11v5M13.7 11v5"/></svg></button></div>`).join('')}</div>`
      :TC.form==='class'?'':`<ol class="tc-steps"><li>${T2('Make a class and give it a name.','Utwórz klasę i nadaj jej nazwę.')}</li><li>${T2('Type your students\' names, or send them the invite link.','Wpisz imiona uczniów albo wyślij im link z zaproszeniem.')}</li><li>${T2('Set homework and watch the results come in.','Zadaj pracę domową i obserwuj wyniki.')}</li></ol>`))
    +(L.length?tcMsgBox():'')+`<button class="tc-back" onclick="TC.asStudent=true;TC.msg='';renderCourse()">${T2('Join a class as a student','Dołącz do klasy jako uczeń')} →</button>`;}
function tcClassHtml(c){
  tcLoadClass(c.id);const v=TC.view[c.id]||{},st=v.st;
  if(TC.sid&&st){const s=st.find(x=>x.id===TC.sid);if(s)return tcStudentPage(c,s);TC.sid=null;VIEW.level=c.id;}
  const tab=(k,ic,l)=>`<button class="tc-tab ${TC.tab===k?'on':''}" role="tab" aria-selected="${TC.tab===k}" onclick="TC.tab='${k}';TC.form=null;renderCourse()">${ic} ${l}</button>`;
  let body='';
  if(TC.tab==='invite')body=tcInviteHtml(c);
  else if(!st)body=tcEmpty(v.err?_te(v.err):'⏳ '+T2('Loading your students…','Wczytuję uczniów…'),v.err?`<button class="btn btn-gold" onclick="tcLoadClass('${c.id}',true)">${T2('Try again','Spróbuj ponownie')}</button>`:'');
  else if(TC.tab==='homework')body=TC.form==='hw'&&TC.hw?tcHwForm():tcHwList(c,st);
  else if(TC.tab==='lists')body=wlTabHtml(c,st);
  else if(TC.tab==='words')body=tcWordsHtml(st.filter(s=>!s.noacc||s.log.length));
  else body=tcAddHtml()+(st.length?tcStudentList(c,st):`<p class="tc-none">${T2('No students yet. Type a name above, or send an invite if the student will use the app.','Nie ma jeszcze uczniów. Wpisz imię powyżej albo wyślij zaproszenie, jeśli uczeń będzie korzystać z aplikacji.')}</p><button class="btn secondary tc-small" onclick="TC.tab='invite';renderCourse()">📨 ${T2('Invite students','Zaproś uczniów')}</button>`);
  return tcBack(T2('All classes','Wszystkie klasy'),"tcGo(null)")+`<div class="panel tc-hero tc-cls">${zoneTag(T2('CLASS','KLASA'))}<div class="tc-title"><h2 class="title">${tcRaw(c.name)}</h2><button class="tc-ref" aria-label="${T2('Refresh','Odśwież')}" title="${T2('Refresh','Odśwież')}" onclick="tcLoad(true);tcLoadClass('${c.id}',true);this.classList.add('spin')">↻</button></div>
    <div class="tc-tabs ${c.lists?'five':''}" role="tablist">${tab('students','🧑‍🎓',T2('Students','Uczniowie'))}${tab('homework','📌',T2('Homework','Prace domowe'))}${c.lists?tab('lists','🔤',T2('Word lists','Listy słów')):''}${tab('words','🔁',T2('Weak words','Trudne słowa'))}${tab('invite','📨',T2('Invite','Zaproś'))}</div>${body}</div>`;}
const tcAddHtml=()=>`<div class="tc-add"><label for="tcNew">${T2('Add a student by name','Dodaj ucznia po imieniu')}</label><div class="fr-add-row"><input id="tcNew" class="auth-in" maxlength="600" placeholder="${T2('e.g. Ola, Janek','np. Ola, Janek')}" autocomplete="off" onkeydown="if(event.key==='Enter')tcAddNames()"><button class="btn btn-gold" id="tcNewBtn" onclick="tcAddNames()">＋ ${T2('Add','Dodaj')}</button></div>
  <small>${T2('No account needed. A first name or nickname is enough. Use commas to add several.','Konto nie jest potrzebne. Wystarczy imię lub pseudonim. Kilka osób oddziel przecinkami.')}</small></div>`;
function tcNameRow(c,s){const h=tcHwCount(s,c);return `<button class="tc-stu byname" onclick="tcGo('${c.id}','students','${s.id}')"><span class="tc-who"><b>${tcRaw(s.name)}</b><small>${T2('no account yet','jeszcze bez konta')}</small></span>
   <span class="tc-peek">${s.nm.note?'📝 '+tcRaw(s.nm.note.slice(0,90)):''}</span><span class="tc-n ${h.miss?'bad':''}"><b>${h.of?h.n+'/'+h.of:'–'}</b><small>${T2('homework','prace dom.')}</small></span><i>›</i></button>`;}
function tcStudentList(c,st){return `<div class="tc-list">${st.map(s=>{if(s.noacc&&!s.log.length)return tcNameRow(c,s);const x=tcStats(s),h=tcHwCount(s,c),quiet=x.ago===null||x.ago>=7;
  return `<button class="tc-stu ${quiet?'quiet':''}" onclick="tcGo('${c.id}','students','${s.id}')"><span class="tc-who"><b>${tcRaw(s.name)}</b><small>${s.noacc?T2('no account','bez konta')+' · ':s.level?s.level+' · ':''}${quiet?'⚠️ ':''}${tcAgo(x)}</small></span>
   <span class="tc-n"><b>${x.min}</b><small>${T2('min, 7 days','min, 7 dni')}</small></span><span class="tc-n"><b>${x.wk}</b><small>${T2('lessons, 7 days','lekcje, 7 dni')}</small></span><span class="tc-n"><b>${x.avg==null?'–':x.avg+'%'}</b><small>${T2('average score','średni wynik')}</small></span>
   <span class="tc-n ${h.miss?'bad':''}"><b>${h.of?h.n+'/'+h.of:'–'}</b><small>${T2('homework','prace dom.')}</small></span><i>›</i></button>`;}).join('')}</div>
  ${st.every(s=>s.noacc)?'':`<p class="fr-note">${T2('Average score comes from the last 10 lessons. Results arrive a few seconds after a student finishes a lesson online.','Średni wynik jest z ostatnich 10 lekcji. Wyniki pojawiają się kilka sekund po ukończeniu lekcji online.')}</p>`}`;}
const tcWordList=(ws,who)=>`<div class="tc-words">${ws.map(w=>`<div><b>${tcRaw(w.en)}</b><span>${w.pl?tcRaw(w.pl):''}</span><em>${who?T2(`${w.who.length} of ${who}`,`${w.who.length} z ${who}`):w.n+'×'}</em></div>`).join('')}</div>`;
let TC_COPY=[];
const tcCopyBtn=ws=>{TC_COPY=ws;return `<button class="btn secondary tc-small" onclick="frCopy(TC_COPY.map(w=>w.en+(w.pl?' – '+w.pl:'')).join('\\n'),T2('📋 Words copied','📋 Słowa skopiowane'))">📋 ${T2('Copy for my lesson','Kopiuj na lekcję')}</button>`;};
function tcWordsHtml(st){const m={};st.forEach(s=>s.words.forEach(w=>{const k=w.en.toLowerCase(),x=m[k]||(m[k]={en:w.en,pl:w.pl,n:0,who:[]});x.n+=w.n;x.who.push(s.name);}));
  const ws=Object.values(m).sort((a,b)=>b.who.length-a.who.length||b.n-a.n).slice(0,40);
  if(!ws.length)return tcEmpty(T2('No weak words yet. Words appear here when students get them wrong.','Nie ma jeszcze trudnych słów. Pojawią się tu, gdy uczniowie popełnią w nich błąd.'));
  return `<div class="tc-row"><p class="sub">${T2('Words your students get wrong, most common first. The number shows how many students.','Słowa, w których uczniowie robią błędy, od najczęstszych. Liczba pokazuje, ilu uczniów to dotyczy.')}</p>${tcCopyBtn(ws)}</div>${tcWordList(ws,st.length)}`;}
function tcInviteHtml(c){
  if(TC.form==='edit')return tcClassForm(c);
  return `<div class="tc-inv"><small>${T2('Class code','Kod klasy')}</small><b class="fr-code tc-raw">${tcCode(c.code)}</b><div class="fr-btns"><button class="btn btn-gold" onclick="tcShare()">📨 ${T2('Send the invite','Wyślij zaproszenie')}</button><button class="btn secondary" onclick="frCopy(tcInvite(tcClass()),T2('📋 Link copied','📋 Link skopiowany'))">🔗 ${T2('Copy the link','Kopiuj link')}</button></div></div>
   <ol class="tc-steps"><li>${T2('Send the link to a student, or to a parent.','Wyślij link uczniowi albo rodzicowi.')}</li><li>${T2('They make a free account and type their name.','Uczeń zakłada darmowe konto i wpisuje imię.')}</li><li>${T2('They agree to share their results, and then they appear in your class. Students under 16 need a parent\'s agreement.','Zgadza się udostępnić wyniki i pojawia się w klasie. Uczeń poniżej 16 lat potrzebuje zgody rodzica.')}</li></ol>
   <div class="tc-foot"><button onclick="TC.form='edit';renderCourse()">✏️ ${T2('Change the name','Zmień nazwę')}</button><button onclick="tcNewCode()">🔑 ${T2('Make a new code','Utwórz nowy kod')}</button><button class="bad" onclick="tcDelClass()">🗑️ ${T2('Delete the class','Usuń klasę')}</button></div>`;}
function tcHwForm(){const h=TC.hw,opt=(v,l,c)=>`<option value="${v}" ${v===c?'selected':''}>${l}</option>`;
  return `<div class="tc-form"><h3 class="tc-h">📌 ${T2('New homework','Nowa praca domowa')}</h3>
   <div class="tc-sel" id="tcSel" aria-live="polite">${tcSelHtml()}</div>
   <div class="tc-two"><div><label for="tcTr">${T2('Course','Kurs')}</label><select id="tcTr" class="auth-in" onchange="tcHwSet('track',this.value)">${TRACKS.map(t=>opt(t.id,t.id==='kids'?T2('Kids','Dzieci'):T2('Teens & Adults','Młodzież i dorośli'),h.track)).join('')}${opt('business','Business',h.track)}</select></div>
    <div><label for="tcLv">${T2('Level','Poziom')}</label><select id="tcLv" class="auth-in" onchange="tcHwSet('level',this.value)">${tcLevels(h.track).map(l=>opt(l,l,h.level)).join('')}</select></div></div>
   <div class="tc-units">${wlHwPick()}${tcUnits().map((u,i)=>`<details ${i===0||u.lessons.some(l=>h.sel.includes(l.id))?'open':''}><summary>${tcRaw(u.title)}</summary><div>${u.lessons.map(l=>`<button class="tc-pick ${h.sel.includes(l.id)?'on':''}" data-l="${l.id}" aria-pressed="${h.sel.includes(l.id)}" onclick="tcPick('${l.id}')"><span>${tcTitle(l)}</span><small>~${l.biz?bzMinutes(l):zoneMinutes(l)} min</small></button>`).join('')}</div></details>`).join('')}</div>
   <div class="tc-two"><div><label for="tcDue">${T2('Do it by','Termin')}</label><input id="tcDue" type="date" class="auth-in" min="${localDay()}" value="${_te(h.due||'')}" onchange="TC.hw.due=this.value"></div>
    <div><label for="tcNote">${T2('Message to students (optional)','Wiadomość dla uczniów (opcjonalnie)')}</label><input id="tcNote" class="auth-in" maxlength="300" value="${_te(h.note)}" oninput="TC.hw.note=this.value"></div></div>
   <div class="fr-btns"><button class="btn btn-gold" onclick="tcHwSend(this)">${T2('Set the homework','Zadaj pracę domową')}</button><button class="btn secondary" onclick="TC.form=null;TC.hw=null;renderCourse()">${T2('Cancel','Anuluj')}</button></div>
   <p class="fr-note">${T2('The whole class gets it. These lessons open for your students even if they are locked or Premium.','Dostanie ją cała klasa. Te lekcje otworzą się uczniom, nawet jeśli są zablokowane albo Premium.')}</p></div>`;}
const tcTick=(s,h,x)=>x.all&&!s.nm.marks[h.id]?`<em class="ok">✓ ${x.rs.map(tcScore).join(', ')}</em>`:`<button class="tc-tick ${x.all?'on':''}" aria-pressed="${x.all}" aria-label="${_te(s.name)}: ${T2('homework done','praca domowa zrobiona')}" onclick="tcMark('${s.nm.id}','${h.id}',${!x.all})">${x.all?'✓ '+T2('Done','Zrobione'):T2('Tick when done','Zaznacz, gdy zrobione')}</button>`;
function tcHwList(c,st){const hs=tcFresh(c.homework);
  return `<div class="tc-row"><p class="sub">${T2('Tap a homework to see who has done it.','Dotknij pracy domowej, aby zobaczyć, kto ją zrobił.')}</p><button class="btn btn-gold tc-small" onclick="tcHwNew()">＋ ${T2('New homework','Nowa praca domowa')}</button></div>
   ${hs.length?hs.map((h,i)=>{const R=st.map(s=>({s,x:tcHwState(s,h)})),n=R.filter(r=>r.x.all).length,ls=h.lessons.map(tcLesson).filter(Boolean);
    return `<details class="tc-hwt" ${i===0?'open':''}><summary><span><b>${ls.length?ls.slice(0,2).map(tcTitle).join(', ')+(ls.length>2?` +${ls.length-2}`:''):T2('Old lesson','Stara lekcja')}</b><small>${tcDue(h)}</small></span><em class="${st.length&&n===st.length?'all':''}">${n}/${st.length} ✓</em></summary>
     ${h.note?`<p class="tc-note">💬 ${tcRaw(h.note)}</p>`:''}<div class="tc-grid">${R.map(({s,x})=>`<div class="tc-gr"><b>${tcRaw(s.name)}</b><span>${s.noacc?tcTick(s,h,x):x.ls.map((id,k)=>{const r=x.rs[k];return `<i class="${r.ok?r.late?'late':'ok':x.over?'bad':''}" title="${_te(tcLesson(id).title)}">${r.ok?'✓ '+tcScore(r)+(r.late?' '+T2('late','po terminie'):''):x.over?'✗ '+T2('not done','brak'):T2('to do','do zrobienia')}</i>`;}).join('')}</span></div>`).join('')}</div>
     <div class="tc-foot"><button class="bad" onclick="tcHwDel('${h.id}')">🗑️ ${T2('Delete','Usuń')}</button></div></details>`;}).join('')
    :tcEmpty(T2('No homework yet.','Nie ma jeszcze prac domowych.'))}`;}
const tcNoteCard=(s,name)=>`<div class="panel tc-card">${zoneTag(T2('MY NOTES','MOJE NOTATKI'))}${name?`<label for="tcStuName">${T2('Name','Imię')}</label><input id="tcStuName" class="auth-in" maxlength="30" value="${_te(s.nm.name)}" autocomplete="off">`:''}
   <label for="tcStuNote">${T2('Note (only you can see it)','Notatka (widzisz ją tylko Ty)')}</label><textarea id="tcStuNote" class="auth-in" rows="5" maxlength="2000" placeholder="${T2('e.g. Unit 3 done, practise past simple','np. Dział 3 zrobiony, poćwiczyć past simple')}">${_te(s.nm.note)}</textarea><button class="btn btn-gold tc-small" onclick="tcSaveNote('${s.nm.id}')">${T2('Save','Zapisz')}</button></div>`;
const tcConnectCard=s=>`<div class="panel tc-card">${zoneTag(T2('CONNECT AN ACCOUNT LATER','POŁĄCZ KONTO PÓŹNIEJ'))}<p class="tc-none">${T2(`When ${tcRaw(s.name)} makes an account, send this personal invite. Their own lessons then appear here too, and everything saved so far stays.`,`Gdy ${tcRaw(s.name)} założy konto, wyślij to osobiste zaproszenie. Wtedy pojawią się tu też samodzielne lekcje, a wszystko, co już zapisano, zostanie.`)}</p><button class="btn secondary tc-small" onclick="tcShare('${s.nm.id}')">📨 ${T2('Send the invite','Wyślij zaproszenie')}</button></div>`;
/* homework on the student's page: start it together, or tick it for a student without an account */
const tcHwDo=(s,o)=>{const k=o.x.rs.findIndex(r=>!r.ok);return `<div class="tc-do">${k>=0?`<button class="btn btn-gold tc-small" onclick="tcTeach('${o.x.ls[k]}','${s.id}')">▶ ${T2('Do it together','Zróbcie razem')}</button>`:''}${s.noacc?tcTick(s,o.h,o.x):''}</div>`;};
function tcStudentPage(c,s){
  const x=tcStats(s),t=localDay(),ds=[...Array(14)].map((_,i)=>_dayShift(t,i-13)),mins=ds.map(d=>Math.round((s.days[d]||0)/60)),mx=Math.max(10,...mins);
  const hs=tcFresh(c.homework).map(h=>({h,x:tcHwState(s,h)})).filter(o=>o.x.of),log=s.log.filter(e=>e.k!=='R'&&tcAnyLesson(e.l)).slice(0,12),ws=s.words.slice(0,24);
  return tcBack(tcRaw(c.name),`tcGo('${c.id}')`)+`<div class="panel tc-hero">${zoneTag(T2('STUDENT','UCZEŃ'))}<h2 class="title">${tcRaw(s.name)}</h2><p class="sub">${s.level?(s.track==='kids'?T2('Kids','Dzieci'):T2('Teens & Adults','Młodzież i dorośli'))+' · '+s.level+' · ':''}${s.noacc?T2('No account yet','Jeszcze bez konta')+' · ':''}${tcAgo(x)}</p>
    <p class="fr-note tc-how">${T2(`To save a lesson here, open any lesson and choose ${tcRaw(s.name)} in the bar at the top.`,`Aby zapisać tu lekcję, otwórz dowolną lekcję i na pasku u góry wybierz: ${tcRaw(s.name)}.`)}</p>
    <div class="tc-tiles">${tcTile(x.min+' min',T2('last 7 days','ostatnie 7 dni'))}${tcTile(x.wk,T2('lessons in 7 days','lekcje w 7 dni'))}${tcTile(x.avg==null?'–':x.avg+'%',T2('average of last 10','średnia z 10 lekcji'))}${tcTile(x.total,T2('lessons in total','lekcje łącznie'))}</div>
    <h3 class="tc-h">${T2('Minutes a day, last 14 days','Minuty dziennie, ostatnie 14 dni')}</h3><div class="tc-bars" role="img" aria-label="${ds.map((d,i)=>tcDate(d)+': '+mins[i]+' min').join(', ')}">${ds.map((d,i)=>`<div title="${tcDate(d)}: ${mins[i]} min"><em>${mins[i]||''}</em><i style="height:${Math.round(mins[i]/mx*64)}px"></i><small>${tcDate(d,{day:'numeric'})}</small></div>`).join('')}</div></div>
   <div class="tc-cols"><div class="panel tc-card">${zoneTag(T2('HOMEWORK','PRACE DOMOWE'))}${hs.length?hs.map(o=>`<div class="tc-line"><span><b>${o.x.ls.slice(0,2).map(id=>tcTitle(tcLesson(id))).join(', ')}${o.x.of>2?` +${o.x.of-2}`:''}</b><small>${tcDue(o.h)}</small></span><em class="${o.x.all?o.x.late?'late':'ok':o.x.over?'bad':''}">${o.x.all?'✓ '+(o.x.late?T2('late','po terminie'):T2('done','zrobione')):o.x.over?'✗ '+o.x.n+'/'+o.x.of:o.x.n+'/'+o.x.of}</em></div>${!o.x.all||(s.noacc&&s.nm.marks[o.h.id])?tcHwDo(s,o):''}`).join(''):`<p class="tc-none">${T2('Nothing set in the last 60 days.','Nic nie zadano w ostatnich 60 dniach.')}</p>`}<button class="btn secondary tc-small" onclick="tcHwNew('${s.id}')">＋ ${T2('Homework for the class','Zadaj całej klasie')}</button></div>
   ${wlStudentCard(c,s)}<div class="panel tc-card">${zoneTag(T2('LATEST LESSONS','OSTATNIE LEKCJE'))}${log.length?log.map(e=>{const l=tcAnyLesson(e.l);return `<div class="tc-line"><span><b>${tcTitle(l)}</b><small>${tcDate(e.d)} · ${tcPlace(l)}${e.m>=60?' · '+Math.round(e.m/60)+' min':''}${e.tg?' · '+T2('with you','z Tobą'):''}</small></span><em class="${e.p!=null&&e.p<60?'late':''}">${tcScore(e)}</em></div>`;}).join(''):`<p class="tc-none">${T2('No finished lessons yet. Lessons done before this update show only in the total.','Nie ma jeszcze ukończonych lekcji. Lekcje sprzed tej aktualizacji widać tylko w sumie.')}</p>`}</div>
   <div class="panel tc-card">${zoneTag(T2('WEAK WORDS','TRUDNE SŁOWA'))}${ws.length?tcWordList(ws)+`<div class="tc-do">${tcCopyBtn(ws)}${c.lists&&ws.length>=WL_MIN?`<button class="btn secondary tc-small" onclick="wlNew('${s.id}',TC_COPY)">🔤 ${T2('Make a word list','Zrób listę słów')}</button>`:''}</div>`:`<p class="tc-none">${T2('No weak words right now.','Teraz nie ma trudnych słów.')}</p>`}</div>
   ${s.noacc?'':`<div class="panel tc-card">${zoneTag(T2('ANSWERS TO PRACTISE','ODPOWIEDZI DO POĆWICZENIA'))}${s.fix.length?s.fix.slice(0,10).map(q=>`<div class="tc-fix"><span>${tcRaw(q.q)}</span><b>✓ ${tcRaw(q.a)}</b></div>`).join(''):`<p class="tc-none">${T2('No wrong grammar answers saved.','Nie ma zapisanych błędów gramatycznych.')}</p>`}</div>`}${s.nm?tcNoteCard(s,s.noacc):''}${s.noacc?tcConnectCard(s):''}</div>
   <div class="tc-foot dark"><button onclick="${s.noacc?`tcDelName('${s.nm.id}')`:`tcKick('${s.id}')`}">${T2('Remove from this class','Usuń z tej klasy')}</button></div>`;}

/* ---------- where it shows: menu, phone shortcuts, home card, settings ---------- */
const tcShown=()=>!!(TC_ME&&(TC_ME.teacher||(TC_ME.joined||[]).length));
const tcLabel=()=>TC_ME&&TC_ME.teacher?T2('My classes','Moje klasy'):T2('My class','Moja klasa');
const tcOpenPage=()=>{TC.form=null;TC.msg='';nav('class');};
function tcHomeCard(){const o=tcMyOpen()[0];if(!o)return '';const i=o.s.rs.findIndex(r=>!r.ok),l=tcLesson(o.s.ls[i]),all=tcMyOpen().reduce((a,x)=>a+x.s.of-x.s.n,0);
  return `<div class="dr-card tc-home ${o.s.over?'over':''}" onclick="tcOpenPage()"><span class="dr-ic">📌</span><div class="dr-txt"><small>${T2('HOMEWORK','PRACA DOMOWA')} · ${tcDue(o.h)}</small><b>${tcTitle(l)}</b>${all>1?`<p>${T2(`and ${all-1} more`,`i jeszcze ${all-1}`)}</p>`:''}</div><button class="btn btn-gold dr-go" onclick="event.stopPropagation();tcDo('${l.id}')">${T2('Start','Start')} →</button></div>`;}
(function(){
  const _rc=renderCourse;renderCourse=function(){
    if(VIEW.track==='class'){const at=String(VIEW.level||'').split('/');TC.cid=at[0]||null;TC.sid=at[1]||null;if(typeof PT!=='undefined')PT=null;document.body.classList.remove('mh-on','biz','biz-page');document.body.classList.toggle('adult',!!(PROF()&&PROF().track==='adults'));
      $('courseView').innerHTML=courseShell(testerBar()+`<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 Home</a><span>›</span><b>🎓 ${tcLabel()}</b></div><div class="tc">${tcDemo()?`<p class="tc-demo">🧪 ${T2('Example class. The students here are made up.','Przykładowa klasa. Uczniowie są wymyśleni.')}</p>`:''}${classPageHtml()}</div>`);
      if(LANG==='pl')applyLang();renderWallet();try{fitSideNav();}catch(e){}return;}
    const r=_rc.apply(this,arguments);
    try{const m=document.querySelector('#courseView .course-main.mh');if(m&&!m.querySelector('.tc-home')){const h=tcHomeCard(),at=m.querySelector('.my-hero');if(h&&at)at.insertAdjacentHTML('afterend',h);}}catch(e){console.warn('homework card',e);}
    return r;};
  const _sn=sideNav;sideNav=function(){const h=_sn.apply(this,arguments);if(!tcShown())return h;const n=tcMyOpen().length;
    const it=`<a href="#" class="sn-item ${VIEW.track==='class'?'on':''}" onclick="tcOpenPage();return false;"><span>🎓</span><b>${tcLabel()}</b>${n?`<small>📌 ${n}</small>`:''}</a>`,k=h.indexOf('</a>');
    return k<0?h:h.slice(0,k+4)+it+h.slice(k+4);};
  const _os=openSettings;openSettings=function(){const r=_os.apply(this,arguments);
    if(tcOn()&&!TC.setup){const l=document.querySelector('#authModal .set-list .set-row.danger');if(l)l.insertAdjacentHTML('beforebegin',`<div class="set-row"><b>🎓 ${T2('Class','Klasa')}</b><div class="set-ctl"><button class="seg" onclick="closeAuth();tcOpenPage()">${tcShown()?tcLabel():T2('Join with a code','Dołącz z kodem')}</button></div></div>`);}
    return r;};
  /* load after logging in; forget everything after logging out */
  const _ab=renderAccountBtn;renderAccountBtn=function(){const r=_ab.apply(this,arguments);
    if(cloudOn()){if(USER&&SUPA){if(TC.who!==USER.id){TC.who=USER.id;TC_ME=null;TC.view={};TC.at=0;tcRestore();setTimeout(()=>tcLoad(true),500);}}
      else if(TC.who){TC.who=null;TC_ME=null;TC.view={};}}
    return r;};
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-TC.at>12e4){tcLoad(true);if(TC.cid&&VIEW.track==='class')tcLoadClass(TC.cid,true);}});
  if(tcDemo())setTimeout(()=>tcLoad(true),0);
})();
Object.assign(PL_UI,{"🎓 My class":"🎓 Moja klasa","🎓 My classes":"🎓 Moje klasy"});

/* ---------- the example class (file copy and ?tester only) ---------- */
let TC_D=null;
function tcDemoData(){if(TC_D)return TC_D;
  const now=Date.now(),day=n=>_dayShift(localDay(),-n),A=trackLessons('kids').filter(l=>!l.unit.extra&&l.unit.level==='A1'),W=[...new Set(A.slice(0,6).flatMap(l=>(l.bonus||[]).map(w=>w.en)))];
  const stu=(i,name,lv,mins,scores,quiet)=>{const s={id:'demo-'+i,name,track:'kids',level:lv,seen:now,done:{},days:{},log:[],words:W.slice(i*3,i*3+8).concat(W.slice(0,3)).map((w,k)=>[w,5-Math.min(4,k)]),
      fix:[{y:'q',q:'She ___ to school every day.',o:['go','goes'],c:1},{y:'fix',s:'He have a dog.',ok:'has'}].slice(0,i%3)};
    mins.forEach((m,k)=>{if(m)s.days[day(k+quiet)]=m*60;});scores.forEach((p,k)=>{const l=A[k],d=quiet+k;s.done[l.id]=2;s.log.push({l:l.id,k:'L',d:day(d),t:now-d*864e5-36e5,s:p>85?3:p>60?2:1,p,m:420,w:[]});});return s;};
  const me=[stu(0,'Zosia','A1',[12,0,15,9,0,20,11,6,0,14],[92,88,75],0),stu(1,'Janek','A1',[8,5,0,0,10],[64,71],1),stu(2,'Maja','A1',[18,22,0,16,12,9,0,0,15],[97,90,95,83],0),stu(3,'Olek','A1',[6],[52],9)];
  return TC_D={teacher:true,joined:[],classes:[{id:'demo',name:T2('Tuesday group','Grupa wtorkowa'),teacher:'Anna',code:'ABC234',st:me,lists:[{id:'demo1',title:T2('At the airport','Na lotnisku'),track:'kids',student:null,at:now,words:[['airport','lotnisko'],['plane','samolot'],['passport','paszport'],['ticket','bilet'],['suitcase','walizka'],['gate','bramka'],['seat','miejsce'],['pilot','pilot'],['to fly','latać'],['to wait','czekać'],['late','spóźniony'],['boarding pass','karta pokładowa']]}],names:[{id:'d1',name:'Kuba',note:T2('Likes football. Practise he/she + s.','Lubi piłkę nożną. Ćwiczyć he/she + s.'),marks:{h0:1},code:'DEMOKUBA'}],homework:[{id:'h1',lessons:[A[0].id,A[1].id],note:T2('Say the new words out loud, please.','Proszę, powtarzaj nowe słowa na głos.'),due:day(-3),at:now-6*864e5},{id:'h0',lessons:[A[2].id],note:'',due:day(1),at:now-12*864e5}]}]};}
async function tcDemoCall(fn,a){const D=tcDemoData(),c=D.classes.find(x=>x.id===a.p_class);
  if(fn==='my_school')return JSON.parse(JSON.stringify({ok:true,teacher:true,joined:D.joined,classes:D.classes.map(x=>Object.assign({},x,{students:x.st.length+(x.names||[]).filter(n=>!n.user).length,st:undefined,names:undefined}))}));
  if(fn==='class_view')return {ok:true,students:c?c.st:[],names:c?JSON.parse(JSON.stringify(c.names||[])):[]};
  if(fn==='lesson_save'){let n=(c.names=c.names||[]).find(n=>n.id===a.p_student||n.user===a.p_student);
    if(!n){const x=c.st.find(x=>x.id===a.p_student);if(!x)return {ok:false,why:'notyours'};c.names.push(n={id:'u'+x.id,user:x.id,name:x.name,note:'',marks:{},code:''});}
    n.log=n.log||{};if(a.p_entry)n.log[a.p_key]=a.p_entry;else delete n.log[a.p_key];return {ok:true};}
  if(fn==='names_add'){c.names=(c.names||[]).concat(a.p_names.map((n,i)=>({id:'d'+Date.now()+i,name:n.slice(0,30),note:'',marks:{},code:'DEMO'+i})));return {ok:true};}
  if(/^name_/.test(fn)){const k=D.classes.find(x=>(x.names||[]).some(n=>n.id===a.p_id)),n=k&&k.names.find(n=>n.id===a.p_id);if(!n)return {ok:false};
    if(fn==='name_delete')k.names=k.names.filter(x=>x!==n);else if(fn==='name_mark'){if(a.p_done)n.marks[a.p_homework]=1;else delete n.marks[a.p_homework];}
    else{if(!a.p_name)return {ok:false,why:'name'};n.name=a.p_name;n.note=a.p_note;}return {ok:true};}
  if(fn==='class_save'){if(c){c.name=a.p_name;c.teacher=a.p_teacher;return {ok:true,id:c.id};}const id='demo'+D.classes.length;D.classes.push({id,name:a.p_name,teacher:a.p_teacher,code:'XYZ'+(234+D.classes.length),st:[],lists:[],homework:[]});return {ok:true,id};}
  if(fn==='class_new_code'){c.code='NEW'+(200+Math.floor(Math.random()*700));return {ok:true};}
  if(fn==='class_delete'){D.classes=D.classes.filter(x=>x!==c);return {ok:true};}
  if(fn==='class_remove_student'){c.st=c.st.filter(s=>s.id!==a.p_student);return {ok:true};}
  if(fn==='homework_add'){c.homework.unshift({id:'h'+Date.now(),lessons:a.p_lessons.slice(),note:a.p_note,due:a.p_due,at:Date.now()});const j=D.joined.find(x=>x.id===c.id);if(j)j.homework=c.homework;return {ok:true};}
  if(fn==='word_list_save'){D.classes.forEach(x=>{if(a.p_id)x.lists=(x.lists||[]).map(l=>l.id===a.p_id?Object.assign(l,{title:a.p_title,track:a.p_track,student:a.p_student,words:a.p_words}):l);});
    if(!a.p_id)(c.lists=c.lists||[]).unshift({id:'demo'+Date.now()+(c.lists.length||''),title:a.p_title,track:a.p_track,student:a.p_student,words:a.p_words,at:Date.now()});return {ok:true};}
  if(fn==='word_list_delete'){D.classes.forEach(x=>{x.lists=(x.lists||[]).filter(l=>l.id!==a.p_id);x.homework=x.homework.map(h=>Object.assign(h,{lessons:h.lessons.filter(i=>i!=='wl-'+a.p_id)})).filter(h=>h.lessons.length);});return {ok:true};}
  if(fn==='homework_delete'){D.classes.forEach(x=>{const i=x.homework.findIndex(h=>h.id===a.p_homework);if(i>=0)x.homework.splice(i,1);});return {ok:true};}
  const k=D.classes.find(x=>x.code===tcClean(a.p_code));
  if(fn==='class_peek')return k?{ok:true,name:k.name,teacher:k.teacher,already:D.joined.some(j=>j.id===k.id)}:{ok:false,why:'nocode'};
  if(fn==='class_join'){D.joined.push({id:k.id,name:k.name,teacher:k.teacher,me:a.p_name,homework:k.homework,lists:(k.lists||[]).filter(l=>!l.student)});return {ok:true,name:k.name};}
  if(fn==='class_leave'){D.joined=D.joined.filter(j=>j.id!==a.p_class);return {ok:true};}
  return {ok:false,why:'net'};}
