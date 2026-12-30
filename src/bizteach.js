/* ---------- Leogrow Business · the teacher panel (2026-12-30) ----------
   Only for an account in public.teachers (my_school().teacher, checked by the server); nobody else gets a button or the page.
   Page = VIEW {track:'business', level:'teacher'} or 'teacher/<lesson id>' (one lesson plan); drawn by renderCourse in biz.js.
     - students: Business lessons done, scores, phrases to repeat, the next lesson (data and "lesson together" = teacher.js)
     - a plan for every lesson: timing, what to do, questions to ask, all the answers, print, homework
     - my own note for a lesson: C.bt {lesson id: [minutes since 2026, text]}, the newest wins between devices
     - inside a lesson: a small "Answers" button on every exercise
   Nothing is written here twice: plans are read from the lessons, so new lessons get one on their own. */
const BT={lv:null,open:null,stu:'',all:false,key:new Set()};
const btDemo=()=>tcDemo()&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname);   // for tests; never on the website or in a file given to a student
const btOn=()=>!!(TC_ME&&TC_ME.teacher&&(!tcDemo()||btDemo()));
const btIs=()=>VIEW.track==='business'&&/^teacher(\/|$)/.test(VIEW.level||'');

/* ---- my notes ---- */
const btNote=id=>((C.bt||{})[id]||[0,''])[1];
function btNoteSave(id){const v=$('btNote').value.trim().slice(0,2000);C.bt=C.bt||{};if(!v&&!C.bt[id])return;
  C.bt[id]=[Math.max(Math.floor((Date.now()-Date.UTC(2026,0,1))/60000),(C.bt[id]||[0])[0]+1),v];saveProgress();_comboToastText(bzT('Note saved','Notatka zapisana'));}
(function(){
  const _lp=loadProgress;loadProgress=function(){_lp.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(d&&d.C&&d.C.bt)C.bt=d.C.bt;}catch(e){}};
  const _mp=mergeProgress;mergeProgress=function(a,b){const o=_mp.apply(this,arguments),m={};
    [a,b].forEach(s=>Object.entries((s.C&&s.C.bt)||{}).forEach(([k,x])=>{if(!m[k]||x[0]>m[k][0])m[k]=x;}));
    if(Object.keys(m).length)o.C.bt=m;return o;};
})();

/* ---- students: everybody from my classes, with only their Business results ---- */
function btStudents(){const out=[];let wait=false,err='';
  (TC_ME.classes||[]).forEach(c=>{if(!c.students)return;tcLoadClass(c.id);const v=TC.view[c.id]||{};if(v.st)v.st.forEach(s=>out.push({c,s,v:c.id+'|'+s.id}));else if(v.err)err=v.err;else wait=true;});
  return {list:out,wait,err};}
function btInfo(s){
  const log=s.log.filter(e=>bzLesson(e.l)),did=BZ_LESSONS.filter(l=>s.done[l.id]!==undefined),ps=log.filter(e=>e.p!=null).slice(0,10),last=log[0]||null;
  const lv=['B1','B2','C1'].includes(s.level)?s.level:'B1',at=last?BZ_LESSONS.indexOf(bzLesson(last.l)):did.length?BZ_LESSONS.indexOf(did[did.length-1]):BZ_LESSONS.findIndex(l=>l.unit.level===lv)-1;
  const next=BZ_LESSONS.slice(at+1).find(l=>!did.includes(l))||BZ_LESSONS.find(l=>!did.includes(l))||null,m={};
  log.slice(0,8).forEach(e=>e.w.forEach(([en,pl])=>{(m[en]=m[en]||{en,pl,n:0}).n++;}));
  return {n:did.length,avg:ps.length?Math.round(ps.reduce((a,e)=>a+e.p,0)/ps.length):null,last,next,weak:Object.values(m).sort((a,b)=>b.n-a.n)};}
/* start a lesson with a student; afterwards the student's page opens, like after every lesson together */
function btTeach(id,v){v=v||BT.stu;if(!v){bzOpen(id);return;}
  const [c,s]=v.split('|');BT.stu=v;TC.cid=c;TC.tab='students';TC.form=null;VIEW={track:'class',level:c+'/'+s};tcTeach(id,s);}
function btHomework(id){const cs=TC_ME.classes||[],c=BT.stu?BT.stu.split('|')[0]:cs.length?cs[0].id:null,l=bzLesson(id);
  if(!c){_comboToastText(bzT('Add a student first','Najpierw dodaj ucznia'));btGo();return;}
  TC.cid=c;TC.hw={track:'business',level:l.unit.level,sel:[id],note:'',due:_dayShift(localDay(),7)};TC.form='hw';TC.tab='homework';TC.msg='';nav('class',c);}
/* new names go to the class called Business; it is made the first time */
async function btAdd(b){const i=$('btNew'),ns=i.value.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);if(!ns.length){i.focus();return;}if(b.disabled)return;b.disabled=true;
  try{let c=(TC_ME.classes||[]).find(x=>x.name.trim().toLowerCase()==='business'),id=c&&c.id;
    if(!id){const r=await tcAct('class_save',{p_class:null,p_name:'Business',p_teacher:((TC_ME.classes||[])[0]||{}).teacher||frMyName()});if(!r)return;id=r.id;}
    const r=await tcAct('names_add',{p_class:id,p_names:ns},bzT('Added: ','Dodano: ')+ns.join(', '));
    if(r)i.value='';i.blur();await tcLoad(true);await tcLoadClass(id,true);if(btIs())renderCourse();
  }finally{b.disabled=false;}}

/* ---- the answers of one exercise ---- */
const btOl=a=>`<ol>${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
function btAns(e){
  if(e.k==='mc')return btOl(e.items.map(q=>`<span>${q[0]}</span><b>${q[1+q[q.length-1]]}</b>`));
  if(/^(recall|dict|listen)$/.test(e.k))return btOl(e.items.map(p=>`<b>${bzE(p.en)}</b><span>${bzE(p.pl)}</span>`));
  if(e.k==='gaps')return btOl(bzGapsOf(e.d).ans.map(a=>`<b>${bzE(a)}</b>`));
  if(e.k==='order')return btOl(e.d.items.map(a=>`<b>${a}</b>`));
  if(e.k==='fix')return btOl(e.items.map(x=>`<span>“${bzE(x[0])}”</span><b>${bzE(x[1])}</b>`));
  return '';}
const btKeyIn=e=>`<small>${bzT('Only you can see this button. On a shared screen your student sees the answers too.','Ten przycisk widzisz tylko Ty. Na udostępnionym ekranie uczeń też zobaczy odpowiedzi.')}</small>${btAns(e)}`;
function btKey(i,j,b){const k=i+':'+j,on=!BT.key.has(k),x=document.getElementById(`btk${i}-${j}`);if(!x)return;on?BT.key.add(k):BT.key.delete(k);
  x.innerHTML=on?btKeyIn(bzZ(i).ex[j]):'';x.hidden=!on;b.setAttribute('aria-expanded',on);b.classList.toggle('on',on);if(on)bzRise(x,0,-8);}
(function(){
  const _bc=bzCard;bzCard=function(i,j){const h=_bc.apply(this,arguments);if(!btOn())return h;const e=bzZ(i).ex[j];if(!btAns(e))return h;
    const on=BT.key.has(i+':'+j),at=h.indexOf('</div>');   // the first </div> closes the card title
    return h.slice(0,at)+`<button class="bt-kb ${on?'on':''}" aria-expanded="${on}" onclick="btKey(${i},${j},this)">${bzI('test',15)}<span>${bzT('Answers','Odpowiedzi')}</span></button></div><div class="bt-key" id="btk${i}-${j}" ${on?'':'hidden'}>${on?btKeyIn(e):''}</div>`+h.slice(at+6);};
  const _ol=openLesson;openLesson=function(){BT.key.clear();return _ol.apply(this,arguments);};   // the next student never starts with open answers
})();

/* ---- pages ---- */
function btGo(unit){const u=unit&&BZ_UNITS.find(x=>x.id===unit);if(u){BT.lv=u.level;BT.open=u.id;}nav('business','teacher');
  if(u)setTimeout(()=>{const g=document.getElementById('btu-'+u.id);if(g)window.scrollTo({top:scrollY+g.getBoundingClientRect().top-90,behavior:bzStill()?'auto':'smooth'});},350);}
const btCardHtml=()=>btOn()?`<button class="bzv-link bt-link" onclick="btGo()"><span class="bzp-uic">${bzI('user',24)}</span><span class="bzv-lt"><b>${bzT('Teacher panel','Panel nauczyciela')}</b><small>${bzT('Your students, lesson plans and all the answers. Only you can see this.','Twoi uczniowie, plany lekcji i wszystkie odpowiedzi. Widzisz to tylko Ty.')}</small></span><i>${BZ_ICON.arrow}</i></button>`:'';
const btUnitLink=u=>btOn()?`<button class="bzv-link bt-link" onclick="btGo('${u.id}')"><span class="bzp-uic">${bzI('user',22)}</span><span class="bzv-lt"><b>${bzT('Teach this unit','Poprowadź ten dział')}</b><small>${bzT('Lesson plans and answers. Only you can see this.','Plany lekcji i odpowiedzi. Widzisz to tylko Ty.')}</small></span><i>${BZ_ICON.arrow}</i></button>`:'';
const btLName=l=>l.kind==='test'?bzT('Unit test','Test działu'):l.title;
const btHead=(ic,t,tag)=>`<div class="bzx-ct"><span class="bzx-ki">${bzI(ic,16)}</span><b>${t}</b>${tag?`<em class="bzx-tag">${tag}</em>`:''}</div>`;
function btHtml(){const l=bzLesson((VIEW.level||'').split('/')[1]);return `<div class="bt">${l?btPlanHtml(l):btMainHtml()}</div>`;}
function btMainHtml(){
  return `<button class="bz-backlink" onclick="nav('business')">${BZ_ICON.back}<span>Business English</span></button>
   <section class="bzp-hero bt-hero"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand">${bzLeoHead()}<b>Leogrow<i>Business</i></b></div><span class="bzp-pill on">${BZ_ICON.lock}${bzT('Only you can see this','Widzisz to tylko Ty')}</span></div>
    <h1>${bzT('Teacher panel','Panel nauczyciela')}</h1><p>${bzT('See where each student is, then open a plan with timing, questions and answers.','Sprawdź, na czym skończył każdy uczeń, i otwórz plan z czasem, pytaniami i odpowiedziami.')}</p></div></section>
   ${btStudentsHtml()}${btPlansHtml()}`;}
function btStudentsHtml(){
  const {list,wait,err}=btStudents(),X=list.map(o=>Object.assign(o,{x:btInfo(o.s)})),biz=X.filter(o=>o.x.n||o.x.last||o.c.name.trim().toLowerCase()==='business'),rest=X.length-biz.length,show=BT.all||!biz.length?X:biz;
  const row=({c,s,v,x})=>`<div class="bt-stu"><div class="bt-who"><button onclick="tcGo('${c.id}','students','${s.id}')"><b>${tcRaw(s.name)}</b>${bzI('arrow',14)}</button><small>${tcRaw(c.name)}</small></div>
     <div class="bt-nums"><span><b>${x.n}</b> ${bzT('done','ukończone')}</span><span><b>${x.avg==null?'–':x.avg+'%'}</b> ${bzT('average','średnia')}</span></div>
     <div class="bt-info">${x.last?`<p>${bzT('Last','Ostatnio')}: <b>${tcRaw(btLName(bzLesson(x.last.l)))}</b> · ${tcDate(x.last.d)}${x.last.p!=null?` · ${x.last.p}%`:''}</p>`:`<p>${bzT('No Business lessons yet','Jeszcze bez lekcji Business')}</p>`}
      ${x.weak.length?`<p>${bzT('Repeat','Do powtórki')}: ${x.weak.slice(0,3).map(w=>`<i class="tc-raw" title="${bzE(w.pl)}">${bzE(w.en)}</i>`).join(' ')}</p>`:''}${s.nm&&s.nm.note?`<p>${bzT('Note','Notatka')}: ${tcRaw(s.nm.note.slice(0,120))}</p>`:''}</div>
     ${x.next?`<div class="bt-next"><small>${bzT('Next','Dalej')}: ${x.next.unit.level} · ${x.next.num} ${tcRaw(btLName(x.next))}</small><div><button class="bzx-btn out sm" onclick="BT.stu='${v}';nav('business','teacher/${x.next.id}')">${bzT('Plan','Plan')}</button><button class="bzx-btn gold sm" onclick="btTeach('${x.next.id}','${v}')"><span>${bzT('Teach','Poprowadź')}</span>${BZ_ICON.arrow}</button></div></div>`:''}</div>`;
  return `<section class="bzx-card">${btHead('user',bzT('Students','Uczniowie'))}
    ${show.map(row).join('')}${wait?`<p class="bt-none">${bzT('Loading your students…','Wczytuję uczniów…')}</p>`:''}${err?`<p class="bt-none">${_te(err)}</p>`:''}
    ${!X.length&&!wait&&!err?`<p class="bt-none">${bzT('No students yet. Type a name below. Your student doesn\'t need an account.','Nie ma jeszcze uczniów. Wpisz imię poniżej. Uczeń nie potrzebuje konta.')}</p>`:''}
    ${biz.length&&rest?`<button class="bzx-link" onclick="BT.all=!BT.all;renderCourse()">${BT.all?bzT('Show only Business students','Pokaż tylko uczniów Business'):bzT(`Show my other students (${rest})`,`Pokaż pozostałych uczniów (${rest})`)}</button>`:''}
    <div class="bt-add"><label for="btNew">${bzT('Add a Business student','Dodaj ucznia Business')}</label><div><input id="btNew" maxlength="300" autocomplete="off" placeholder="${bzT('e.g. Anna, Marek','np. Anna, Marek')}" onkeydown="if(event.key==='Enter')btAdd(this.nextElementSibling)"><button class="bzx-btn navy" onclick="btAdd(this)">${bzT('Add','Dodaj')}</button></div>
     <small>${bzT('They go to a class called Business, which you also find in My classes.','Trafią do klasy o nazwie Business. Znajdziesz ją też w Moich klasach.')}</small></div></section>`;}
function btPlansHtml(){
  const lv=BT.lv||(BT.lv=bzLvNow());
  return `<section class="bzx-card">${btHead('list',bzT('Lesson plans and answers','Plany lekcji i odpowiedzi'))}
    <div class="bzx-seg" role="group">${['B1','B2','C1'].map(k=>`<button class="${k===lv?'on':''}" aria-pressed="${k===lv}" onclick="BT.lv='${k}';BT.open=null;renderCourse()">${k}</button>`).join('')}</div>
    ${BZ_UNITS.filter(u=>u.level===lv).map(u=>`<details class="bt-unit" id="btu-${u.id}" ${BT.open===u.id?'open':''} ontoggle="if(this.open)BT.open='${u.id}';else if(BT.open==='${u.id}')BT.open=null"><summary><span class="bzp-uic">${BZ_UICON[u.id]||'📘'}</span><span><small>${bzT('Unit','Dział')} ${u.n}</small><b>${u.title}</b></span>${bzI('arrow',16)}</summary>
      ${u.lessons.map(l=>`<button class="bt-les" onclick="nav('business','teacher/${l.id}')"><i>${l.kind==='test'?bzI('test',16):l.kind==='case'?bzI('folder',16):l.num}</i><span><b>${btLName(l)}</b><small>${bzHM(bzMinutes(l))}${btNote(l.id)?' · '+bzT('has your note','jest Twoja notatka'):''}</small></span>${bzI('arrow',14)}</button>`).join('')}</details>`).join('')}</section>`;}

/* what the teacher does in each part */
const BT_DO={
  warm:['Ask the questions out loud before anything is written. Don\'t correct yet, just note what is missing.','Zadaj pytania ustnie, zanim uczeń coś napisze. Jeszcze nie poprawiaj, tylko zanotuj, czego brakuje.'],
  dlg:['Listen once with the text hidden, then read it in roles and swap. Ask for proof from the text with each answer.','Najpierw posłuchajcie bez tekstu, potem przeczytajcie z podziałem na role i zamieńcie się. Przy każdej odpowiedzi poproś o dowód z tekstu.'],
  read:['Give 3 minutes to skim for the main point, then read for detail. Ask for proof from the text with each answer.','Daj 3 minuty na szybkie znalezienie głównej myśli, potem czytajcie dokładnie. Przy każdej odpowiedzi poproś o dowód z tekstu.'],
  voc:['Say each phrase, the student repeats it and makes it true for their own job. Then hide the English column.','Powiedz zwrot, uczeń powtarza i odnosi go do swojej pracy. Potem ukryjcie angielską kolumnę.'],
  lang:['Ask the student to explain the rule first. After each wrong answer ask why the other option sounds better.','Najpierw poproś ucznia o wyjaśnienie zasady. Po każdym błędzie zapytaj, dlaczego druga opcja brzmi lepiej.'],
  lis:['Play each phrase twice at most. If it was hard, say it slowly and then at normal speed.','Odtwórz każdy zwrot najwyżej dwa razy. Jeśli był trudny, powiedz go wolno, a potem w normalnym tempie.'],
  wri:['Plan it together for 2 minutes, then let the student write. Short on time? Set the writing as homework.','Zaplanujcie tekst razem przez 2 minuty, potem uczeń pisze. Brakuje czasu? Zadaj pisanie do domu.'],
  spk:['Take the other role yourself. Don\'t interrupt; write down 3 good phrases and 3 things to fix, then play it again.','Zagraj drugą rolę. Nie przerywaj; zapisz 3 dobre zwroty i 3 rzeczy do poprawy, a potem powtórzcie scenkę.'],
  fla:['A good last 3 minutes, or homework before the next lesson.','Dobre na ostatnie 3 minuty albo do domu przed następną lekcją.'],
  sit:['No help during the test. Go through the mistakes together afterwards.','Bez pomocy w trakcie testu. Błędy omówcie razem po nim.'],
  txt:['No help during the test. Go through the mistakes together afterwards.','Bez pomocy w trakcie testu. Błędy omówcie razem po nim.']};
function btEx(e,test){   // what the plan shows for one exercise
  const h=(b)=>b?`<div class="bt-ex"><h4>${e.t}</h4>${b}</div>`:'',ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  if(e.k==='think')return h(ul(e.qs));
  if(e.k==='brief')return h(`<p>${[e.role,e.brief||e.intro].filter(Boolean).join('<br>')}</p>`);
  if(e.k==='context')return h(`<p>${e.d}</p>`);
  if(e.k==='dialogue')return h(`<div class="bt-dlg">${e.d.map(r=>`<p><b>${bzE((e.p[r[0]]||['?'])[0])}:</b> ${bzE(r[1])}</p>`).join('')}</div>`);
  if(e.k==='doc')return h(`<div class="bt-dlg">${bzE(e.d.text).replace(/\n/g,'<br>')}</div>`);
  if(e.k==='table')return h(`<table>${e.P.map(p=>`<tr><td>${bzE(p.en)}</td><td>${bzE(p.pl)}</td><td>${bzE(bzTagName(p.tag))}</td></tr>`).join('')}</table>`);
  if(e.k==='note')return h(`<div class="bzx-ibox note">${e.d.html}</div>`);
  if(e.k==='speak'){const r=e.r,t=e.task;return h(`<p>${r?r.s:t.intro}</p>${ul(r?r.b:t.steps.map(s=>`<b>${s[0]}:</b> ${s[1]}`))}`);}
  if(e.k==='write'){const w=e.w,x=e.x||{};return h(`<p>${w?w.intro:x.s}</p>${w&&w.steps?ul(w.steps.map(s=>`<b>${s[0]}</b>: ${s[1]}`)):''}`);}
  /* these are drawn anew in every lesson, so a fixed list here would not match */
  if(/^(recall|dict|listen)$/.test(e.k)||(e.k==='mc'&&(test||/^“/.test(e.items[0][0]))))return h(`<p class="bt-rnd">${test?bzT('Questions change every time. Use the Answers button inside the test.','Pytania zmieniają się za każdym razem. Użyj przycisku Odpowiedzi w teście.'):bzT('Questions change every time and come from the phrase bank. Use the Answers button inside the lesson.','Pytania zmieniają się za każdym razem i pochodzą z banku zwrotów. Użyj przycisku Odpowiedzi w lekcji.')}</p>`);
  const a=btAns(e);return h(a&&`<div class="bt-key">${a}</div>`);}
function btPlanHtml(l){
  bzBuild(l,1);   // in the language of the page
  const secs=[l.warm].concat(l.zones),i=BZ_LESSONS.indexOf(l),pv=BZ_LESSONS[i-1],nx=BZ_LESSONS[i+1],{list}=btStudents();let t=0;
  if(BT.stu&&list.length&&!list.some(o=>o.v===BT.stu))BT.stu='';
  return `<button class="bz-backlink" onclick="btGo('${l.unit.id}')">${BZ_ICON.back}<span>${bzT('Teacher panel','Panel nauczyciela')}</span></button>
   <section class="bzp-hero bt-hero"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand"><b>${l.unit.level} · ${bzT('Unit','Dział')} ${l.unit.n} · ${l.unit.title}</b></div><span class="bzp-pill on">${BZ_ICON.lock}${bzT('Only you can see this','Widzisz to tylko Ty')}</span></div>
    <h1>${btLName(l)}</h1><div class="bzp-facts">${bzFact('clock',bzHM(bzMinutes(l)),bzT('in total','razem'))}${l.phr?bzFact('voc',l.phr.length,bzT('phrases','zwrotów')):''}</div>
    <div class="bt-start"><label for="btWho">${bzT('Lesson for','Lekcja dla')}</label><select id="btWho" onchange="BT.stu=this.value"><option value="">${bzT('Just me (no student)','Tylko ja (bez ucznia)')}</option>${list.map(o=>`<option value="${o.v}" ${BT.stu===o.v?'selected':''}>${_te(o.s.name)} · ${_te(o.c.name)}</option>`).join('')}</select>
     <button class="bzx-btn gold" onclick="btTeach('${l.id}')"><span>${bzT('Start the lesson','Zacznij lekcję')}</span>${BZ_ICON.arrow}</button></div>
    <div class="bt-more"><button class="bzx-btn outw sm" onclick="btHomework('${l.id}')">${bzI('flag',15)}<span>${bzT('Set as homework','Zadaj do domu')}</span></button><button class="bzx-btn outw sm" onclick="btPrint()">${bzI('read',15)}<span>${bzT('Print','Drukuj')}</span></button></div></div></section>
   <section class="bzx-card">${btHead('wri',bzT('My note for this lesson','Moja notatka do tej lekcji'))}<textarea id="btNote" class="bzx-ta" rows="3" maxlength="2000" aria-label="${bzT('My note for this lesson','Moja notatka do tej lekcji')}" placeholder="${bzT('What worked, what to change next time…','Co zadziałało, co zmienić następnym razem…')}">${bzE(btNote(l.id))}</textarea><button class="bzx-btn navy sm" onclick="btNoteSave('${l.id}')">${bzT('Save the note','Zapisz notatkę')}</button></section>
   <div id="btPlan">${secs.map(z=>{const a=t,m=z.min||0;t+=m;const d=BT_DO[z.sec];
     return `<section class="bzx-card bt-sec">${btHead(z.sec,bzT(z.name,z.namePl),m?`${a}–${t} min`:'bonus')}${d?`<p class="bt-do">${bzT(d[0],d[1])}</p>`:''}${z.ex.map(e=>btEx(e,l.test)).join('')}</section>`;}).join('')}</div>
   <div class="bzp-unav">${pv?`<button class="bzx-btn outw" onclick="nav('business','teacher/${pv.id}')">${BZ_ICON.back}<span>${btLName(pv)}</span></button>`:'<span></span>'}${nx?`<button class="bzx-btn outw" onclick="nav('business','teacher/${nx.id}')"><span>${btLName(nx)}</span>${BZ_ICON.arrow}</button>`:''}</div>`;}
/* only the plan goes on paper */
function btPrint(){const l=bzLesson((VIEW.level||'').split('/')[1]),p=$('btPlan');if(!l||!p)return;const o=$('btPaper');if(o)o.remove();
  const d=document.createElement('div');d.id='btPaper';d.className='bt';d.innerHTML=`<h1>${l.unit.level} · ${l.unit.title}: ${btLName(l)}</h1>${btNote(l.id)?`<p>${bzE(btNote(l.id)).replace(/\n/g,'<br>')}</p>`:''}${p.innerHTML}`;
  document.body.appendChild(d);document.body.classList.add('bt-print');
  const off=()=>{document.body.classList.remove('bt-print');d.remove();window.removeEventListener('afterprint',off);};window.addEventListener('afterprint',off);window.print();}
