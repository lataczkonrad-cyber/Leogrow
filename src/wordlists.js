/* =====================================================================
   Word lists: the teacher types 10–20 words, Leogrow turns them into games and a quiz.
   A list belongs to a class and is for everybody in it or for one student (table word_lists,
   functions word_list_save / word_list_delete; the lists arrive with my_school()).
   Lesson id: 'wl-<list id>'. It behaves like any other lesson, so homework, "Lesson for…" and the
   learning log need nothing extra. The steps depend only on the list (a half-done lesson can go on
   where it stopped); the order of the questions is new every time.
   Words come from people, so they are cleaned (wlClean) before they get near the page.
   ===================================================================== */
const WL_MIN=4, WL_MAX=30;
const wlClean=(s,n)=>String(s==null?'':s).replace(/[<>"`]/g,'').replace(/&(?=[#\w]+;)/g,'').replace(/\s+/g,' ').trim().slice(0,n);
const wlTok=s=>String(s).toLowerCase().split(/\s*[,;\/]\s*/).filter(Boolean);          // "duży, wielki" = two meanings
const wlBare=s=>String(s).toLowerCase().replace(/^(to|an?|the) (?=\S)/,'');
const wlFirst=s=>String(s).split(/\s*\/\s*/)[0].replace(/\s*\([^)]*\)\s*/g,' ').trim()||String(s);   // "autumn / fall" is read and spelled as "autumn"
const wlSame=(a,b)=>{const x=wlTok(a);return wlTok(b).some(t=>x.includes(t));};
const wlPic=w=>`<span class="wl-ask">${w.pic?`<span>${w.pic}</span>`:''}<b class="tc-raw">${w.pl}</b></span>`;

/* ---------- the app's own vocabulary: fills in meanings, pictures and similar wrong answers ---------- */
let WL_DICT=null;
function wlDict(){if(WL_DICT)return WL_DICT;const en={},pl={},all={kids:[],adults:[]},seen={kids:new Set(),adults:new Set()};
  ALL_LESSONS.forEach(l=>(l.bonus||[]).concat(...l.zones.filter(z=>z.type==='cards').map(z=>z.cards)).forEach(w=>{
    if(!w||!w.en||!w.pl||/[<>…]|\.\.\./.test(w.en+w.pl))return;const k=wlBare(w.en),t=l.unit.track;
    if(!en[k])en[k]=w;wlTok(w.pl).forEach(p=>{if(!pl[p])pl[p]=w;});
    if(all[t]&&!seen[t].has(k)){seen[t].add(k);all[t].push(w);}}));
  return WL_DICT={en,pl,all};}
const wlKnown=(txt,k)=>{const d=wlDict(),t=wlClean(txt,80).toLowerCase();return !t?null:k?d.pl[t]||null:d.en[wlBare(t)]||null;};

/* ---------- lists → lessons ---------- */
let WL_C={},WL_AT=null;
function wlAll(){const o=[];if(TC_ME){(TC_ME.classes||[]).forEach(c=>(c.lists||[]).forEach(x=>o.push([x,c,false])));(TC_ME.joined||[]).forEach(c=>(c.lists||[]).forEach(x=>o.push([x,c,true])));}return o;}
/* new lists came in: forget old lessons and teach the app's review these words too */
function wlSync(){if(WL_AT===TC_ME)return;WL_AT=TC_ME;const old=WL_C;WL_C={};
  wlAll().forEach(([x])=>{const id='wl-'+String(x.id).replace(/[^\w-]/g,''),key=JSON.stringify([x.title,x.track,x.words]);
    const l=WL_C[id]=old[id]&&old[id].wl.key===key?old[id]:wlBuild(id,x,key);
    l.wl.words.forEach(w=>{const k=w.en.toLowerCase();if(!WORD_IDX.en[k])WORD_IDX.en[k]={en:w.en,pl:w.pl,emoji:w.pic};});});}
function wlLesson(id){if(!/^wl-/.test(String(id)))return null;wlSync();return WL_C[id]||null;}
const wlMine=id=>/^wl-/.test(String(id))&&wlAll().some(([x,,j])=>j&&'wl-'+x.id===id);              // given to me by my teacher
const wlGone=id=>({id,wl:{},title:T2('Word list (deleted)','Lista słów (usunięta)'),emoji:'🔤',zones:[],unit:{level:'',track:'kids'}});
function wlBuild(id,x,key){
  const ws=[],have=new Set();
  (Array.isArray(x.words)?x.words:[]).filter(Array.isArray).forEach(p=>{const en=wlClean(p[0],60),pl=wlClean(p[1],80),k=en.toLowerCase();if(!en||!pl||have.has(k))return;have.add(k);
    const d=wlDict().en[wlBare(en)];ws.push({en,pl,say:wlFirst(en),pic:d&&d.emoji&&!/</.test(d.emoji)&&wlSame(d.pl,pl)?d.emoji:''});});
  ws.forEach(w=>{if(w.pic&&ws.some(v=>v!==w&&v.pic===w.pic))ws.forEach(v=>{if(v!==w&&v.pic===w.pic)v.pic='';});});   // one picture = one word
  ws.forEach(w=>{w.emoji=w.pic;});
  const one=[];ws.forEach(w=>{if(!one.some(v=>wlSame(v.pl,w.pl)))one.push(w);});                     // for games where every meaning must fit one word
  const big=one.map(w=>({en:w.en,pl:w.pl,emoji:wlPic(w)})),kids=x.track!=='adults';
  const letters=ws.filter(w=>/^[a-z]{3,10}$/i.test(w.say)),wd=letters.filter(w=>w.say.length>=4&&w.say.length<=8);
  const z=[{type:'cards',label:'Words',title:'Your words',cards:ws}];
  if(one.length>=4){
    z.push({type:'find',label:'Find it',cards:one,rounds:Math.min(12,one.length)});
    z.push({type:'wlq',label:'Listen',mode:'l',ws,n:Math.min(10,ws.length)});
    for(let i=0,m=one.length>10?2:1,s=Math.min(8,Math.ceil(one.length/m));i<m;i++)z.push({type:'match',label:i?'Match 2':'Match',pairs:one.slice(i*s,i*s+s)});
    if(kids&&one.length>=5)z.push({type:'balloon',label:'Balloon Pop',cards:big,rounds:8});
    z.push({type:'memory',label:'Memory',pairs:one.slice(-8).map(w=>({emoji:w.pl,word:w.en})),sub:'Flip two cards. The word and its meaning must match.'});}
  if(letters.length>=3)z.push({type:'spell',label:'Spell it',words:letters.slice(0,10).map(w=>({word:w.say,emoji:wlPic(w)}))});
  z.push({type:'wlq',label:'Write it',mode:'w',ws,n:Math.min(12,ws.length)});
  if(wd.length>=3)z.push({type:'wordle',label:'Wordle',words:wd.map(w=>({word:w.say,emoji:w.pic}))});
  if(one.length>=4)z.push({type:'wheel',label:'Fortune Wheel',items:one.slice(0,12).map((w,i)=>({en:w.say,pl:w.pl,emoji:w.pic||String(i+1),ask:w.pl}))});
  z.push({type:'wlq',label:'Quiz',mode:'q',ws,n:ws.length});
  const t=kids?'kids':'adults',lv=kids?'A1':'B1';   // only for the look (which Leo, calm or playful)
  return {id,wl:{key,words:ws},lv:{track:t,level:lv},bonus_lesson:true,num:'',title:wlClean(x.title,60),emoji:'🔤',intro:'',zones:z,bonus:null,
    unit:{id:'wl',track:t,level:lv,topic:'Word list',title:'Word list',badge:'',extra:true,lessons:[{id:'__wl'}]}};}
const wlIntro=l=>T2(`${l.wl.words.length} words from your teacher: games first, then a quiz.`,`Słowa od nauczyciela (${l.wl.words.length}): najpierw gry, potem quiz.`);

/* ---------- wrong answers close to the right one: same kind of phrase, similar spelling ---------- */
function wlLev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q;}return p[b.length];}
function wlNear(w,ws,f,n){
  const cut=v=>v.toLowerCase().replace(/^(an?|the) (?=\S)/,''),a=cut(w[f]),wc=a.split(' ').length,to=/^to /.test(w.en.toLowerCase());
  const ok=v=>!wlSame(v.pl,w.pl)&&!wlSame(wlBare(v.en),wlBare(w.en));
  const rank=L=>L.filter(ok).map(v=>{const b=cut(v[f]);let s=wlLev(a,b)/Math.max(a.length,b.length)+Math.abs(b.split(' ').length-wc)*.5;
    if(b[0]===a[0])s-=.15;if(b.slice(-2)===a.slice(-2))s-=.12;if(/^to /.test(v.en.toLowerCase())!==to)s+=.6;return [s,v];}).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  const out=[],take=(L,k)=>{for(const v of L){if(k<=0||out.length>=n)break;if(out.some(o=>!(!wlSame(o.pl,v.pl)&&o.en.toLowerCase()!==v.en.toLowerCase())))continue;out.push(v);k--;}};
  const mine=rank(ws);take(mine,n-1);take(rank(wlDict().all[activeLesson&&activeLesson.unit.track]||[]),1);take(mine,n);return out;}

/* ---------- the list's own steps: listen, write and the quiz ---------- */
GRADED.add('wlq');
let WQ={};
function wlqInit(i){const z=zones[i],ws=shuffle(z.ws).slice(0,z.n),kinds=shuffle(['pick','write','listen','mean']);
  const can4=z.ws.length>=4;
  WQ={i,k:0,ok:0,done:false,miss:[],qs:ws.map((w,k)=>{const t=z.mode==='l'?'listen':z.mode==='w'?'write':can4?kinds[k%4]:'write';
    const q={t,w};if(t!=='write')q.o=shuffle([w,...wlNear(w,z.ws,t==='pick'?'en':'pl',3)]);return q;})};
  return wlqRender();}
const wlqTag=z=>z.mode==='l'?T2('LISTEN','POSŁUCHAJ'):z.mode==='w'?T2('WRITE IT','NAPISZ'):'QUIZ';
function wlqRender(){
  const z=zones[WQ.i],n=WQ.qs.length,tag=zoneTag(wlqTag(z));
  if(WQ.k>=n){recordZoneStars(WQ.ok,n);
    return `${tag}<h2 class="title">${WQ.ok===n?T2('Perfect! 🎉','Bezbłędnie! 🎉'):T2('Done! 🎯','Gotowe! 🎯')}</h2><p class="sub">${T2('Score','Wynik')}: <b>${WQ.ok} / ${n}</b></p>${WQ.miss.length?`<h3 class="gc-h3">${T2('Look at these again','Spójrz na nie jeszcze raz')}</h3><div class="tc-words wl-miss">${WQ.miss.map(w=>`<div><b class="tc-raw">${w.en}</b><span class="tc-raw">${w.pl}</span><button class="wl-spk" onclick="speak(this.dataset.t)" data-t="${w.say}" aria-label="${T2('Listen','Posłuchaj')}">🔊</button></div>`).join('')}</div>`:''}${navRow(true)}`;}
  const {t,w,o}=WQ.qs[WQ.k];if(t==='listen')setTimeout(()=>{if($('wlSpk')&&WQ.qs[WQ.k]&&WQ.qs[WQ.k].w===w&&!WQ.done)wlqSay();},400);
  const head=t==='listen'?`<button class="btn btn-navy wl-big" id="wlSpk" onclick="wlqSay()">🔊 ${T2('Listen','Posłuchaj')}</button><p class="wl-heard tc-raw" id="wlHeard" aria-live="polite"></p>`
    :t==='mean'?`<p class="wl-word tc-raw">${w.en}</p>`:`<p class="wl-word">${w.pic?`<span class="wl-pic">${w.pic}</span>`:''}<span class="tc-raw">${w.pl}</span></p>`;
  const ask=t==='listen'?T2('What does it mean?','Co to znaczy?'):t==='mean'?T2('What does it mean?','Co to znaczy?'):t==='pick'?T2('How do you say it in English?','Jak to powiedzieć po angielsku?'):T2('Write it in English.','Napisz to po angielsku.');
  return `${tag}<h2 class="title">${T2('Question','Pytanie')} ${WQ.k+1} / ${n}</h2><p class="sub">${ask}</p>${head}
    ${t==='write'?`<div class="gc-type"><input type="text" class="gap-input" id="wlIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T2('Your answer','Twoja odpowiedź')}" placeholder="${T2('Type the word','Wpisz słowo')}" onkeydown="if(event.key==='Enter'){event.preventDefault();wlqType();}"><button class="btn btn-gold" id="wlChk" onclick="wlqType()">${T2('Check','Sprawdź')}</button></div>`
      :`<div class="opts gc-opts tc-raw">${o.map((v,j)=>`<button class="opt" onclick="wlqPick(${j})">${t==='pick'?v.en:v.pl}</button>`).join('')}</div>`}
    <div id="wlFb" aria-live="polite"></div>`;}
function wlqSay(){if(!speak(WQ.qs[WQ.k].w.say)){const h=$('wlHeard');if(h)h.textContent=WQ.qs[WQ.k].w.say;}}   // no voice on this device: show the word
const wlNorm=s=>foldD(String(s).toLowerCase()).replace(/[’‘`´]/g,"'").replace(/[.,!?;:"()]/g,' ').replace(/-/g,' ').replace(/\s+/g,' ').trim();
/* everything that counts as right: each form of the word, other words of the list with the same meaning */
function wlForms(w){const o=new Set();zones[WQ.i].ws.filter(v=>v===w||wlSame(v.pl,w.pl)).forEach(v=>[v.en,v.say,...v.en.split('/')].forEach(s=>{const n=wlNorm(s);if(n){o.add(n);o.add(wlNorm(wlBare(s.trim())));}}));return [...o];}
function wlqEnd(ok,near){
  const {t,w}=WQ.qs[WQ.k];WQ.done=true;
  if(ok){WQ.ok++;addScore(5);}else{WQ.miss.push(w);missWord(w);}
  const h=$('wlHeard');if(h)h.textContent=w.en;
  $('wlFb').innerHTML=`<div class="gc-fb ${ok?'ok':'no'}"><div><b>${ok?T2('Correct','Dobrze'):near?T2('Almost! One letter is different.','Prawie! Różni się jedna litera.'):T2('Not quite','Nie całkiem')}</b><p class="tc-raw"><b>${w.en}</b> = ${w.pl}</p></div><button class="btn btn-gold" id="wlNext" onclick="wlqNext()">${T2('Next','Dalej')} →</button></div>`;
  if(t!=='listen')speak(w.say);
  const b=$('wlNext');if(b){b.focus({preventScroll:true});if(b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({block:'end',behavior:'smooth'});}}
function wlqPick(j){if(WQ.done)return;const {w,o}=WQ.qs[WQ.k];document.querySelectorAll('.gc-opts .opt').forEach((e,k)=>{e.disabled=true;if(o[k]===w)e.classList.add('correct');else if(k===j)e.classList.add('wrong');});wlqEnd(o[j]===w);}
function wlqType(){if(WQ.done)return;const i=$('wlIn'),v=wlNorm(i.value);if(!v){i.focus();return;}const f=wlForms(WQ.qs[WQ.k].w),ok=f.includes(v)||f.includes(wlBare(v));
  i.classList.add(ok?'correct':'wrong');i.disabled=true;$('wlChk').style.display='none';wlqEnd(ok,!ok&&f.some(x=>x.length>3&&wlLev(x,v)===1));}
function wlqNext(){if(!WQ.done)return;WQ.k++;WQ.done=false;setPanel(wlqRender());const i=$('wlIn');if(i&&matchMedia('(hover:hover)').matches)i.focus({preventScroll:true});}

/* ---------- opening and leaving ---------- */
let WL_BACK=null,WL_OLD=null;
/* while the lesson is open its own meanings win over the app's (the teacher may teach "bank" = brzeg) */
function wlIdx(l){if(WL_OLD){Object.entries(WL_OLD).forEach(([k,v])=>{if(v)WORD_IDX.en[k]=v;else delete WORD_IDX.en[k];});WL_OLD=null;}
  if(l&&l.wl){WL_OLD={};l.wl.words.forEach(w=>[w.en,w.say].forEach(s=>{const k=s.toLowerCase();if(!(k in WL_OLD))WL_OLD[k]=WORD_IDX.en[k]||null;WORD_IDX.en[k]={en:w.en,pl:w.pl,emoji:w.pic};}));}}
(function(){
  const _rz=renderZone;renderZone=function(i){const z=zones[i];return z&&z.type==='wlq'?wlqInit(i):_rz.apply(this,arguments);};
  const _zt=zoneTasks;zoneTasks=function(z){return z.type==='wlq'?(z.mode==='w'?z.n*1.5:z.n):_zt(z);};
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return !!wlLesson(id)||_lu(id);};
  const _ol=openLesson;openLesson=function(id){
    const l=typeof id==='object'?(id&&id.wl?id:null):wlLesson(id),a=C.active,stu=TL.stu||TL_NEXT;
    if(!l){const r=_ol.apply(this,arguments);if(!activeLesson||!activeLesson.wl)wlIdx(null);return r;}
    if(!activeLesson)WL_BACK=VIEW&&VIEW.track==='class'?VIEW.level:null;
    l.intro=wlIntro(l);const r=_ol.call(this,l);
    if(activeLesson===l){bonusShown=true;wlIdx(l);document.body.classList.add('in-wl');$('timerPill').textContent=T2('Word list','Lista słów');
      if(!stu&&a&&a.id===l.id&&a.current>0&&a.current<zones.length-1){zoneStars=a.zoneStars||{};lessonStartScore=a.startScore||0;go(a.current);setTimeout(()=>_comboToastText(T2('💾 Welcome back, you were here','💾 Tu była przerwa, lecimy dalej')),300);}}
    return r;};
  /* back to the class page; the learner's own course and level stay as they were */
  const _sc=showCourse;showCourse=function(){const l=activeLesson,W=l&&l.wl;document.body.classList.remove('in-wl');wlIdx(null);if(!W)return _sc.apply(this,arguments);
    const keep=JSON.stringify([C.profile||null,C.placed||{}]),r=_sc.apply(this,arguments);[C.profile,C.placed]=JSON.parse(keep);saveProgress();
    if(VIEW.track!=='class'){VIEW={track:'class',level:WL_BACK};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();}return r;};
  const _rw=rLessonWelcome;rLessonWelcome=function(){const h=_rw.apply(this,arguments),l=activeLesson;return l&&l.wl?h.replace(/(?:[ABC]\d · )?BONUS LESSON/,T2('WORD LIST','LISTA SŁÓW')).replace('<h2 class="title">','<h2 class="title tc-raw">'):h;};
  const _fin=rLessonFinish;rLessonFinish=function(){const l=activeLesson,h=_fin.apply(this,arguments);if(!l||!l.wl)return h;
    return h.replace(/<p class="sub">You finished <b>[^<]*<\/b>[^]*?<\/p>/,`<p class="sub">${T2('You finished','Ukończono')} <b class="tc-raw">${l.title}</b></p>`).replace('🗺️ Back to course','🎓 '+T2('Back to the class','Wróć do klasy'))
      .replace(/(<button class="btn secondary" onclick="showCourse\(\)">[^<]*<\/button>)/,m=>`${m}<button class="btn btn-gold" onclick="openLesson('${l.id}')">🔁 ${T2('Play again','Zagraj jeszcze raz')}</button>`);};
  const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments),l=activeLesson;if(l&&l.wl){l.intro=wlIntro(l);$('timerPill').textContent=T2('Word list','Lista słów');const z=zones[current];
    if(!current)setPanel(renderZone(0));else if(z.type==='wlq'&&!WQ.done)setPanel(wlqRender());}return r;};
})();

/* ---------- the teacher's pages (called from teacher.js) ---------- */
const wlOf=id=>{const x=(TC_ME.classes||[]).flatMap(c=>(c.lists||[]).map(l=>[l,c])).find(([l])=>l.id===id);return x||[];};
const wlFor=(s,x)=>!!x.student&&(s.id===x.student||!!(s.nm&&s.nm.id===x.student));                   // is this list for this student?
const wlStu=(c,x)=>((TC.view[c.id]||{}).st||[]).find(s=>wlFor(s,x));
const wlSid=s=>s.nm?s.nm.id:s.id;
const wlInHw=(c,id)=>(c.homework||[]).some(h=>h.lessons.includes('wl-'+id));
const wlRes=(s,id)=>s.log.filter(e=>e.l==='wl-'+id).reduce((a,b)=>!a||b.t>a.t?b:a,null);              // latest result
const wlPeek=x=>{const w=(x.words||[]).map(p=>wlClean(p[0],60));return tcRaw(w.slice(0,6).join(', ')+(w.length>6?'…':''));};
const wlCount=x=>tcN((x.words||[]).length,'word','words','słowo','słowa','słów');

function wlTabHtml(c,st){
  if(TC.form==='wl'&&TC.wl)return wlFormHtml();
  const L=c.lists||[];
  return `<div class="tc-row"><p class="sub">${T2('Type the words from your lesson. Leogrow makes games and a quiz from them.','Wpisz słowa z lekcji. Leogrow zrobi z nich gry i quiz.')}</p><button class="btn btn-gold tc-small" onclick="wlNew()">＋ ${T2('New list','Nowa lista')}</button></div>
  ${L.length?L.map(x=>{const s=x.student&&wlStu(c,x),res=st.map(k=>[k,wlRes(k,x.id)]).filter(r=>r[1]);
    return `<div class="wl-card"><div class="wl-top"><b>🔤 ${tcRaw(x.title)}</b><em>${x.student?s?tcRaw(s.name):T2('student removed','uczeń usunięty'):T2('whole class','cała klasa')}</em></div>
      <small>${wlCount(x)}: ${wlPeek(x)}</small>${res.length?`<div class="wl-res">${res.map(([k,e])=>`<i>${tcRaw(k.name)} <b>${tcScore(e)}</b></i>`).join('')}</div>`:''}
      <div class="wl-btns"><button class="btn btn-gold tc-small" onclick="${s?`tcTeach('wl-${x.id}','${s.id}')`:`openLesson('wl-${x.id}')`}">▶ ${T2('Start','Start')}</button>${x.student?'':`<button class="btn secondary tc-small" onclick="wlHw('${x.id}')">📌 ${T2('Homework','Zadaj')}</button>`}
      <button class="wl-lk" onclick="wlEdit('${x.id}')">✏️ ${T2('Edit','Edytuj')}</button><button class="wl-lk" onclick="wlEdit('${x.id}',true)">📄 ${T2('Copy','Kopiuj')}</button><button class="wl-lk bad" onclick="wlDel('${x.id}')">🗑️ ${T2('Delete','Usuń')}</button></div></div>`;}).join('')
   :tcEmpty(T2('No word lists yet. 10 to 20 words make a good lesson.','Nie ma jeszcze list słów. 10–20 słów to dobra lekcja.'))}`;}
/* on a student's page */
function wlStudentCard(c,s){if(!c.lists)return '';const L=c.lists.filter(x=>!x.student||wlFor(s,x)).slice(0,8);
  return `<div class="panel tc-card">${zoneTag(T2('WORD LISTS','LISTY SŁÓW'))}${L.map(x=>{const r=wlRes(s,x.id);return `<div class="tc-line"><span><b>🔤 ${tcRaw(x.title)}</b><small>${wlCount(x)}${x.student?'':' · '+T2('whole class','cała klasa')}</small></span>${r?`<em class="ok">${tcScore(r)}</em>`:''}<button class="btn ${r?'secondary':'btn-gold'} tc-small wl-go" onclick="tcTeach('wl-${x.id}','${s.id}')">▶ ${T2('Start','Start')}</button></div>`;}).join('')||`<p class="tc-none">${T2('Type the words from your lesson and practise them together.','Wpisz słowa z lekcji i przećwiczcie je razem.')}</p>`}
   <button class="btn secondary tc-small" onclick="wlNew('${s.id}')">＋ ${T2('New word list','Nowa lista słów')}</button></div>`;}
/* on the student's own class page */
function wlMyHtml(c,me){const L=(c.lists||[]).slice(0,20);if(!L.length)return '';
  return `<h3 class="tc-h">🔤 ${T2('Word lists from your teacher','Listy słów od nauczyciela')}</h3>${L.map(x=>{const r=wlRes(me,x.id);return `<div class="tc-les"><div><b>${tcRaw(x.title)}</b><small>${wlCount(x)}: ${wlPeek(x)}</small></div>${r?`<span class="tc-ok">✓ ${tcScore(r)}</span>`:''}<button class="btn ${r?'secondary':'btn-gold'} tc-small" onclick="tcDo('wl-${x.id}')">${r?T2('Again','Jeszcze raz'):T2('Start','Start')+' →'}</button></div>`;}).join('')}`;}
/* class lists among the homework lessons */
function wlHwPick(){const c=tcClass(),L=((c&&c.lists)||[]).filter(x=>!x.student);if(!L.length)return '';
  return `<details open><summary>🔤 ${T2('Your word lists','Twoje listy słów')}</summary><div>${L.map(x=>{const id='wl-'+x.id,l=wlLesson(id),on=TC.hw.sel.includes(id);return `<button class="tc-pick ${on?'on':''}" data-l="${id}" aria-pressed="${on}" onclick="tcPick('${id}')"><span>${tcTitle(l)}</span><small>~${zoneMinutes(l)} min</small></button>`;}).join('')}</div></details>`;}
function wlHw(id){TC.hw=null;tcHwNew();TC.hw.sel=['wl-'+id];renderCourse();}

/* ---------- the editor ---------- */
const wlBlank=n=>[...Array(n)].map(()=>['','',0]);
function wlOpen(W){TC.wl=W;TC.form='wl';TC.tab='lists';VIEW.level=W.cid;(TC_ME.classes||[]).forEach(c=>{if(c.students)tcLoadClass(c.id);});renderCourse();window.scrollTo({top:0,behavior:'smooth'});}
function wlNew(sid,words){const st=(TC.view[TC.cid]||{}).st||[],s=st.find(x=>x.id===sid),lv=s||st.find(x=>x.level)||{},last=(tcClass().lists||[])[0];
  const rows=(words||[]).slice(0,WL_MAX).map(w=>[wlClean(w.en,60),wlClean(w.pl,80),0]);
  wlOpen({id:null,cid:TC.cid,stu:s?wlSid(s):'',title:words?T2('Words to practise again','Słowa do powtórki'):'',track:lv.track==='adults'||lv.track==='kids'?lv.track:last?last.track:'kids',rows:rows.concat(wlBlank(Math.max(rows.length?1:0,10-rows.length)))});}
function wlEdit(id,copy){const [x,c]=wlOf(id);if(!x)return;const s=x.student&&wlStu(c,x);
  wlOpen({id:copy?null:id,cid:c.id,stu:copy?(s?wlSid(s):''):x.student||'',title:x.title,track:x.track,rows:x.words.map(p=>[p[0],p[1],0]).concat(wlBlank(1)),hw:!copy&&wlInHw(c,id)});}
async function wlDel(id){const [x,c]=wlOf(id);if(!x||!confirm(wlInHw(c,id)?T2(`Delete "${x.title}"? It will also disappear from homework.`,`Usunąć „${x.title}”? Zniknie też z pracy domowej.`):T2(`Delete "${x.title}"?`,`Usunąć „${x.title}”?`)))return;
  if(await tcAct('word_list_delete',{p_id:id})){await tcLoad(true);renderCourse();}}
function wlTargets(){const W=TC.wl,cs=(TC_ME.classes||[]).filter(c=>!W.id||c.id===W.cid),opt=(v,t,on)=>`<option value="${_te(v)}" ${on?'selected':''}>${_te(t)}</option>`;
  return cs.map(c=>{const st=W.hw?[]:((TC.view[c.id]||{}).st||[]);return `<optgroup label="${_te(c.name)}">${opt(c.id+'|',T2('Whole class','Cała klasa')+(cs.length>1?': '+c.name:''),c.id===W.cid&&!W.stu)}${st.map(s=>opt(c.id+'|'+wlSid(s),s.name,c.id===W.cid&&!!W.stu&&wlFor(s,{student:W.stu}))).join('')}</optgroup>`;}).join('');}
const wlRowHtml=(r,i)=>`<div class="wl-row"><span>${i+1}</span><input class="auth-in" lang="en" maxlength="60" value="${_te(r[0])}" aria-label="${T2('English word','Słowo po angielsku')} ${i+1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="true" enterkeyhint="next" data-r="${i}" data-c="0"><input class="auth-in ${r[2]?'auto':''}" lang="pl" maxlength="80" value="${_te(r[1])}" aria-label="${T2('Polish meaning','Znaczenie po polsku')} ${i+1}" autocomplete="off" autocapitalize="off" autocorrect="off" enterkeyhint="next" data-r="${i}" data-c="1"><button class="wl-x" onclick="wlCut(${i})" aria-label="${T2('Remove row','Usuń wiersz')} ${i+1}">✕</button></div>`;
function wlFormHtml(){const W=TC.wl;
  return `<div class="tc-form wl-form"><h3 class="tc-h">🔤 ${W.id?T2('Edit the word list','Edytuj listę słów'):T2('New word list','Nowa lista słów')}</h3>
   <div class="tc-two"><div><label for="wlTitle">${T2('Name of the list','Nazwa listy')}</label><input id="wlTitle" class="auth-in" maxlength="60" placeholder="${T2('e.g. At the airport','np. Na lotnisku')}" value="${_te(W.title)}" oninput="TC.wl.title=this.value" autocomplete="off"></div>
    <div><label for="wlFor">${T2('Who is it for?','Dla kogo?')}</label><select id="wlFor" class="auth-in" onchange="[TC.wl.cid,TC.wl.stu]=this.value.split('|')">${wlTargets()}</select></div></div>
   <div class="wl-look" role="group" aria-label="${T2('Style','Styl')}"><span>${T2('Style','Styl')}</span>${[['kids',T2('Kids','Dzieci')],['adults',T2('Teens & Adults','Młodzież i dorośli')]].map(([k,t])=>`<button class="seg ${W.track===k?'on':''}" aria-pressed="${W.track===k}" onclick="TC.wl.track='${k}';this.parentElement.querySelectorAll('.seg').forEach(b=>{b.classList.toggle('on',b===this);b.setAttribute('aria-pressed',b===this);})">${t}</button>`).join('')}</div>
   <div class="wl-heads"><span></span><b>${T2('English','Angielski')}</b><b>${T2('Polish','Polski')}</b><span></span></div>
   <div id="wlRows" oninput="wlInput(event)" onchange="wlFill(event)" onkeydown="wlKey(event)" onpaste="wlPaste(event)">${W.rows.map(wlRowHtml).join('')}</div>
   <button class="wl-lk" onclick="wlMore()">＋ ${T2('More rows','Więcej wierszy')}</button>
   <details class="tc-more"><summary>📋 ${T2('Paste a whole list','Wklej całą listę')}</summary><textarea id="wlBulk" class="auth-in" rows="6" placeholder="airport - lotnisko&#10;passport - paszport" aria-label="${T2('Paste a whole list','Wklej całą listę')}"></textarea><button class="btn secondary tc-small" onclick="wlBulkAdd()">${T2('Add these words','Dodaj te słowa')}</button></details>
   <p class="fr-note">${T2('Type one side. If Leogrow knows the word, it fills in the other side, and you can change it.','Wpisz jedną stronę. Jeśli Leogrow zna to słowo, uzupełni drugą, a Ty możesz ją zmienić.')}</p>
   <p class="fr-msg" id="wlMsg" role="alert"></p>
   <div class="fr-btns"><button class="btn btn-gold" id="wlSave" onclick="wlSave()">${T2('Save the list','Zapisz listę')} <span id="wlN">${wlReady()}</span></button><button class="btn secondary" onclick="TC.form=null;TC.wl=null;renderCourse()">${T2('Cancel','Anuluj')}</button></div></div>`;}
const wlReady=()=>{const n=TC.wl.rows.filter(r=>r[0].trim()&&r[1].trim()).length;return n?`(${n})`:'';};
const wlCell=(r,c)=>document.querySelector(`#wlRows [data-r="${r}"][data-c="${c}"]`);
function wlPaint(focus){const b=$('wlRows');if(!b)return;b.innerHTML=TC.wl.rows.map(wlRowHtml).join('');wlN();if(focus){const e=wlCell(...focus);if(e)e.focus();}}
function wlN(){const n=$('wlN');if(n)n.textContent=wlReady();}
function wlInput(e){const d=e.target.dataset;if(!d.r)return;const r=TC.wl.rows[+d.r];r[+d.c]=e.target.value;if(d.c==='1'||!e.target.value){r[2]=0;}e.target.classList.remove('bad','auto');wlN();}
/* one side typed: look the other one up */
function wlGuess(r,c){const o=1-c;if(!r[c].trim()||(r[o].trim()&&!r[2]))return false;const w=wlKnown(r[c],c);if(!w){if(r[2]){r[o]='';r[2]=0;return true;}return false;}r[o]=o?w.pl:w.en;r[2]=1;return true;}
function wlFill(e){const d=e.target.dataset;if(!d.r)return;const i=+d.r,c=+d.c,r=TC.wl.rows[i];if(!r||(r[2]&&c===1))return;
  if(wlGuess(r,c)){const o=wlCell(i,1-c);if(o){o.value=r[1-c];o.classList.toggle('auto',!!r[2]);o.classList.remove('bad');}wlN();}}
function wlKey(e){if(e.key!=='Enter')return;const d=e.target.dataset;if(!d.r)return;e.preventDefault();wlFill(e);const i=+d.r,W=TC.wl,done=W.rows[i][0].trim()&&W.rows[i][1].trim();
  if(d.c==='0'&&!done){wlCell(i,1).focus();return;}if(i+1>=W.rows.length)wlMore(1);const n=wlCell(i+1,0);if(n)n.focus();}
function wlMore(n){const W=TC.wl,k=Math.min(n||5,WL_MAX-W.rows.length);if(k<=0){$('wlMsg').textContent=T2(`One list can have ${WL_MAX} words at most.`,`Jedna lista może mieć najwyżej ${WL_MAX} słów.`);return;}const at=W.rows.length;W.rows.push(...wlBlank(k));wlPaint([at,0]);}
function wlCut(i){const W=TC.wl;W.rows.splice(i,1);if(!W.rows.length)W.rows=wlBlank(1);wlPaint();}
/* "airport - lotnisko", a table copied from a document, or just words separated by lines or commas */
function wlParse(txt){let L=String(txt).split(/\r?\n/).map(s=>s.replace(/^\s*(?:\d+[.)]|[•*·▪-])\s*/,'').trim()).filter(Boolean);
  const cut=s=>{const m=/^(.+?)\s*(?:\t|\s[-–—]+\s|[–—=:|])\s*(.+)$/.exec(s);return m?[m[1],m[2]]:[s];};
  if(L.length===1&&cut(L[0]).length===1)L=L[0].split(/\s*[,;]\s*/).filter(Boolean);
  return L.map(cut).map(p=>{let a=wlClean(p[0],80),b=wlClean(p[1]||'',80);
    if(b){const pl=/[ąćęłńóśźż]/i;if((pl.test(a)&&!pl.test(b))||(!wlKnown(a,0)&&wlKnown(b,0)&&!wlKnown(b,1)))[a,b]=[b,a];return [a.slice(0,60),b,0];}
    if(!wlKnown(a,0)&&(wlKnown(a,1)||/[ąćęłńóśźż]/i.test(a))){const r=['',a,0];wlGuess(r,1);return r;}
    const r=[a.slice(0,60),'',0];wlGuess(r,0);return r;});}
function wlInsert(add,at){const W=TC.wl,keep=r=>r[0].trim()||r[1].trim(),before=W.rows.slice(0,at).filter(keep),after=W.rows.slice(at).filter(keep),have=new Set(before.concat(after).map(r=>r[0].toLowerCase()).filter(Boolean));
  add=add.filter(r=>{const k=r[0].toLowerCase();if(!k)return true;if(have.has(k))return false;have.add(k);return true;});
  let all=before.concat(add,after);const over=all.length-WL_MAX;all=all.slice(0,WL_MAX);if(all.length<WL_MAX)all.push(...wlBlank(1));W.rows=all;wlPaint();
  $('wlMsg').textContent=over>0?T2(`One list can have ${WL_MAX} words, so the last ${over} were left out.`,`Lista może mieć ${WL_MAX} słów, więc ostatnie (${over}) pominięto.`):'';wlHoles();}
function wlPaste(e){const d=e.target.dataset,t=(e.clipboardData||{getData:()=>''}).getData('text');if(!d.r||!/[\n\t]| [-–—] |[–—=]/.test(t.trim()))return;e.preventDefault();wlInsert(wlParse(t),+d.r);}
function wlBulkAdd(){const b=$('wlBulk'),p=wlParse(b.value);if(!p.length){b.focus();return;}b.value='';wlInsert(p,TC.wl.rows.length);$('wlRows').scrollIntoView({block:'start',behavior:'smooth'});}
/* rows with only one side: mark them */
function wlHoles(){let n=0;TC.wl.rows.forEach((r,i)=>[0,1].forEach(c=>{const bad=!r[c].trim()&&!!r[1-c].trim(),e=wlCell(i,c);if(bad)n++;if(e)e.classList.toggle('bad',bad);}));return n;}
async function wlSave(){const W=TC.wl,m=$('wlMsg'),n=wlHoles();
  if(n){m.textContent=T2('Fill in the red boxes, or remove those rows.','Uzupełnij czerwone pola albo usuń te wiersze.');const e=document.querySelector('#wlRows .bad');if(e)e.focus();return;}
  const have=new Set(),ws=W.rows.map(r=>[wlClean(r[0],60),wlClean(r[1],80)]).filter(r=>r[0]&&r[1]&&!have.has(r[0].toLowerCase())&&have.add(r[0].toLowerCase()));
  if(ws.length<WL_MIN){m.textContent=tcWhy({why:'words'});return;}
  const b=$('wlSave');b.disabled=true;const title=wlClean(W.title,60)||T2('Words','Słowa')+' '+new Date().toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB',{day:'numeric',month:'long'});
  const r=await tcAct('word_list_save',{p_id:W.id,p_class:W.cid,p_student:W.stu||null,p_title:title,p_track:W.track,p_words:ws},T2('🔤 List saved','🔤 Lista zapisana'));
  b.disabled=false;if(!r)return;TC.wl=null;TC.form=null;await tcLoad(true);if(TC.cid!==W.cid)tcGo(W.cid,'lists');else renderCourse();window.scrollTo({top:0,behavior:'smooth'});}
Object.assign(PL_UI,{"Your words":"Twoje słowa","Write it":"Napisz","Match 2":"Połącz 2","Flip two cards. The word and its meaning must match.":"Odwróć dwie karty. Słowo i jego znaczenie muszą pasować.","🔤 Word list":"🔤 Lista słów"});
