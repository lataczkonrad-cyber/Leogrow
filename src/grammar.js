/* =====================================================================
   GRAMMAR SECTION (Teens & Adults): every grammar point by topic, A0–C1, plus the C1 workouts.
   Content: grammar_data.js (new topics, workouts) + the grammar lessons that are already in the course (GC_COURSE).
   Pages: nav('grammar') = the list, nav('grammar/<id>') = one rule with its practice.
   Rules are free to read. Practice follows the normal plan: the first topic of every group is free (premium.js freeLesson).
   ===================================================================== */
const gcL=s=>{const p=String(s).split('¦');return LANG==='pl'&&p[1]?p[1]:p[0];};
const GC_GROUPS=[
 {id:"work",t:"C1 Workouts¦Treningi C1",e:"🏋️",b:"Use of English¦Use of English"},
 {id:"now",t:"Present tenses¦Czasy teraźniejsze",e:"☀️"},
 {id:"past",t:"Past & perfect tenses¦Czasy przeszłe i perfect",e:"🕰️"},
 {id:"fut",t:"The future¦Przyszłość",e:"🚀"},
 {id:"mod",t:"Modal verbs¦Czasowniki modalne",e:"🎛️"},
 {id:"con",t:"Conditionals & wishes¦Okresy warunkowe i życzenia",e:"🌠"},
 {id:"pas",t:"Passive & reported speech¦Strona bierna i mowa zależna",e:"📰"},
 {id:"ver",t:"Verb patterns¦Czasowniki: -ing czy to",e:"🧩"},
 {id:"que",t:"Questions¦Pytania",e:"❓"},
 {id:"nou",t:"Nouns, articles & amounts¦Rzeczowniki, przedimki i ilości",e:"📦"},
 {id:"adj",t:"Adjectives, adverbs & comparing¦Przymiotniki, przysłówki i porównania",e:"🎨"},
 {id:"pre",t:"Prepositions & phrasal verbs¦Przyimki i phrasal verbs",e:"📍"},
 {id:"cla",t:"Joining ideas¦Łączenie zdań",e:"🔗"},
 {id:"emp",t:"Emphasis & style¦Podkreślenie i styl",e:"✨"},
];
/* grammar already taught in Teens & Adults lessons: title of its rule box -> [group, short name] */
const GC_COURSE={
 "The verb 'to be'":["now","am, is, are"],"Present Simple · how often":["now","Present Simple"],"Present Continuous (now)":["now","Present Continuous"],
 "The Past Simple":["past","Past Simple"],"Present Perfect · ever / never":["past","Present Perfect: ever, never"],"Present Perfect vs Past Simple":["past","Present Perfect or Past Simple?"],
 "Past Continuous vs Past Simple":["past","Past Continuous"],"used to · would":["past","used to, would"],"Present Perfect Continuous":["past","Present Perfect Continuous"],
 "will (predictions, offers, decisions)":["fut","will"],"be going to · Present Continuous (future)":["fut","be going to"],"Future Continuous & Future Perfect":["fut","Future Continuous & Perfect"],
 "can / can't · imperatives":["mod","can, can't"],"should / shouldn't (advice)":["mod","should, shouldn't"],"should · must · have to":["mod","should, must, have to"],"Modals of deduction":["mod","must be, might be, can't be"],
 "First conditional · unless · when":["con","First conditional"],"2nd & 3rd conditionals · wish":["con","Second & third conditionals"],"Mixed conditionals":["con","Mixed conditionals"],"Subjunctive · it's time · would rather":["con","Subjunctive, it's time, would rather"],
 "The passive voice":["pas","The passive"],"Reported speech":["pas","Reported speech"],"have / get something done":["pas","have something done"],"Impersonal passive & hedging":["pas","It is said that…"],
 "Gerund or infinitive":["ver","-ing or to?"],"Can I have…? · How much is / are…?":["que","Can I have…? How much…?"],
 "Possessives: my, your… and 's":["nou","my, your and 's"],"this · that · these · those":["nou","this, that, these, those"],"Some, any & countable nouns":["nou","some, any"],"too · enough · quantifiers":["nou","too, enough"],
 "Comparatives & superlatives":["adj","bigger, the biggest"],"-ed vs -ing adjectives":["adj","bored or boring?"],
 "at · on · in (time)":["pre","at, on, in (time)"],"there is / are + prepositions of place":["pre","there is, there are"],
 "Relative clauses":["cla","who, which, that"],"Linking words of contrast":["cla","although, despite, however"],"Discourse markers":["cla","Having said that…"],
 "Cleft sentences & participle clauses":["emp","What I need is…"],"Ellipsis & substitution":["emp","So do I, I hope so"],"Formal nominalisation":["emp","Formal nouns"],"Inversion for emphasis":["emp","Never have I…"],
};
GRADED.add('gpr');
/* C1 units whose grammar lesson shows a rule from this section (units_more_c1b.js) */
Object.entries({cj1:'adv-rel',ck1:'whatever',cl1:'inv-cond'}).forEach(([u,topic])=>{const U=COURSE.units.find(x=>x.id===u);if(U)U.lessons.forEach(l=>l.zones.forEach((z,i)=>{if(z.type==='grammar')l.zones[i]={type:'grule',label:'The rule',topic};}));});
const GC_LV=["A0","A1","A2","B1","B2","C1"];
let GC_TOPICS=[], GC_BY={};
(function build(){
  const pick=(l,i)=>{ // the rule and the grammar tasks that follow it in its lesson (no word games)
    const out=[];for(let k=i+1;k<l.zones.length;k++){const z=l.zones[k];if(z.type==='grammar')break;
      if(z.type==='quiz'&&z.label!=='Word quiz'&&z.label!=='What does it mean?')out.push({type:'gpr',label:'Choose',mode:'q',items:z.qs.map(q=>[q.q,q.opts,q.correct,''])});
      else if(z.type==='fill'||z.type==='build'||z.type==='errors')out.push(z);}
    return out;};
  const seen={};
  ALL_LESSONS.forEach(l=>{if(l.unit.track!=='adults'||l.test)return;l.zones.forEach((z,i)=>{const m=z.type==='grammar'&&GC_COURSE[z.title];if(!m||seen[z.title])return;
    const tasks=pick(l,i);if(!tasks.length)return;seen[z.title]=1;
    GC_TOPICS.push({id:'c-'+l.id+(l.zones.findIndex(x=>x.type==='grammar')===i?'':'-'+i),g:m[0],lv:l.unit.level,t:m[1],e:l.emoji,src:l,rule:z,zones:[z,...tasks]});});});
  GC_NEW.forEach(n=>GC_TOPICS.push({id:n.id,g:n.g,lv:n.lv,t:n.t,e:n.e,d:n.d,n,zones:gcZones(n)}));
  GC_WORKOUTS.forEach(w=>GC_TOPICS.push({id:w.id,g:'work',lv:'C1',t:w.t,e:w.e,d:w.d,w,zones:gcWorkZones(w)}));
  const gi=g=>GC_GROUPS.findIndex(x=>x.id===g);
  GC_TOPICS=GC_TOPICS.map((t,i)=>[t,i]).sort(([a,i],[b,j])=>gi(a.g)-gi(b.g)||GC_LV.indexOf(a.lv)-GC_LV.indexOf(b.lv)||i-j).map(x=>x[0]);
  GC_GROUPS.forEach(G=>{const ts=GC_TOPICS.filter(t=>t.g===G.id),ls=[];G.topics=ts;
    ts.forEach(t=>{t.l={id:'gr-'+t.id,gram:t,lv:{track:'adults',level:t.lv},bonus_lesson:true,num:'',title:t.t,emoji:t.e,zones:t.zones,bonus:null,
      unit:{id:'gr-'+G.id,track:'adults',level:t.lv,topic:'Grammar',title:'Grammar',badge:gcL(G.t),extra:true,lessons:ls}};ls.push(t.l);GC_BY[t.id]=t;});});
})();
function gcZones(n){return [
  {type:'grule',label:'The rule',topic:n.id},
  {type:'gpr',label:'Choose',mode:'q',items:n.q.map(s=>{const p=s.split('|');return [p[0],p.slice(1,4),0,p[4]];})},
  {type:'gpr',label:'Type it',mode:'k',items:n.k.map(gcTyped)},
  {type:'build',label:'Build it',items:n.b.map(s=>{const p=s.split('|');return {s:p[0],pl:p[1]};})},
  {type:'errors',label:'Find the error',items:n.x.map(gcErr)},
];}
function gcTyped(s){const p=s.split('|');return [p[0],p[1].split('/'),0,p[2]||''];}
function gcErr(s){const p=s.split('|'),w=p[0].split(' ');return {s:p[0].replace(/\*/g,''),wrong:w.findIndex(x=>x.includes('*')),ok:p[1]};}
function gcWorkZones(w){return [
  {type:'gpr',label:'Collocations',mode:'q',sub:'Which word goes with it?¦Które słowo tu pasuje?',items:w.c.map(s=>{const p=s.split('|');return [p[0],p.slice(1,5),0,p[5]];})},
  {type:'gpr',label:'Word building',mode:'k',sub:'Change the word in capitals so that it fits.¦Zmień słowo zapisane wielkimi literami tak, żeby pasowało.',items:w.w.map(s=>{const p=s.split('|');return [p[0],p[2].split('/'),0,'',p[1]];})},
  {type:'gtext',label:'Gap text',title:w.o[0],text:w.o[1]},
  {type:'gpr',label:'Say it another way',mode:'k',sub:'Finish the second sentence so it means the same. Use the word in capitals and don\'t change it.¦Dokończ drugie zdanie tak, żeby znaczyło to samo. Użyj słowa zapisanego wielkimi literami, bez zmian.',items:w.k.map(s=>{const p=s.split('|');return [p[2],p[3].split('/'),0,p[4],p[1],p[0]];})},
];}

/* ---------- mixed tests: a fresh mix from every new topic of a level, then the topics to go back to ---------- */
const GC_TESTS=[{id:'m-b1',lv:'B1',from:['A2','B1'],t:'Mixed grammar test A2–B1'},{id:'m-b2',lv:'B2',from:['B2'],t:'Mixed grammar test B2'},{id:'m-c1',lv:'C1',from:['C1'],t:'Mixed grammar test C1'}];
GC_TESTS.forEach(T=>{const t={id:T.id,g:'test',lv:T.lv,t:T.t,e:'📝',mix:T,d:'15 new questions every time, then a list of what to practise.¦Za każdym razem 15 innych pytań, a na koniec lista tematów do powtórki.'};
  t.l={id:'gr-'+T.id,gram:t,lv:{track:'adults',level:T.lv},bonus_lesson:true,test:false,num:'',title:T.t,emoji:'📝',zones:[],bonus:null,unit:{id:'gr-test',track:'adults',level:T.lv,topic:'Grammar',title:'Grammar',badge:'',extra:true,lessons:[{id:'__gt'}]}};GC_BY[T.id]=t;});
function gcMix(T){const ts=GC_TOPICS.filter(t=>t.n&&T.from.includes(t.lv)),q=[],k=[];
  ts.forEach(t=>{t.zones[1].items.forEach(x=>q.push([t.id,x]));t.zones[2].items.forEach(x=>k.push([t.id,x]));});
  const spread=(a,n)=>{const by={},out=[];shuffle(a).forEach(x=>(by[x[0]]=by[x[0]]||[]).push(x));const ks=shuffle(Object.keys(by));for(let i=0;out.length<n;i++){const b=by[ks[i%ks.length]];if(b.length)out.push(b.pop());}return out;};
  const Q=spread(q,10),K=spread(k,5);
  return [{type:'gpr',label:'Choose',mode:'q',items:Q.map(x=>x[1]),tp:Q.map(x=>x[0])},{type:'gpr',label:'Type it',mode:'k',items:K.map(x=>x[1]),tp:K.map(x=>x[0])},{type:'gweak',label:'What next?'}];}

/* ---------- the rule ---------- */
function gcRuleHtml(t){
  if(t.n)return `<div class="reading-box gc-rule">${t.n.r.map(x=>{
    if(Array.isArray(x)){const rows=x.map(r=>r.split('|').map(gcL)),[h,...b]=rows;
      return `<div class="gc-tw"><table class="gc-t"><tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>${b.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;}
    return x[0]==='!'?`<p class="gc-warn"><span>⚠️</span><span>${gcL(x.slice(1))}</span></p>`:`<p>${gcL(x)}</p>`;}).join('')}</div>`;
  let h=t.rule.html;const pl=LANG==='pl'&&GRAMMAR_PL[t.rule.title];if(pl)pl.forEach(([a,b])=>{h=h.split(a).join(b);});
  return `<div class="reading-box gc-rule">${h}</div>`;
}

/* ---------- practice steps: choose / type, always with the reason ---------- */
let GP={};
/* answers match with or without contractions; 'd can be had or would */
function gcForms(s){let v=String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
  v=v.replace(/\bcan't\b|\bcan not\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/\bi'm\b/g,'i am').replace(/^'m\b/,'am');
  let out=[v];[["'d",[' had',' would']],["'s",[' is',' has',"'s"]]].forEach(([a,bs])=>{out=out.flatMap(x=>x.includes(a)?bs.map(b=>x.split(a).join(b).trim()):[x]);});return out;}
function gcSame(v,answers){const f=gcForms(v);return !!f[0]&&answers.some(a=>gcForms(a).some(x=>f.includes(x)));}
const gcFill=(q,a)=>q.replace(/ ?___/,m=>(m[0]===' '&&!/^['’]/.test(a)?' ':'')+`<b class="gc-ans">${a}</b>`);
function gprInit(i){const z=zones[i];GP={i,k:0,ok:0,done:false,ord:null,miss:[]};return gprRender();}
function gprRender(){
  const z=zones[GP.i],n=z.items.length,tag=zoneTag(gcUp(z.label));
  if(GP.k>=n){recordZoneStars(GP.ok,n);
    return `${tag}<h2 class="title">${GP.ok===n?T2('Perfect! 🎉','Bezbłędnie! 🎉'):T2('Done! 🎯','Gotowe! 🎯')}</h2><p class="sub">${T2('Score','Wynik')}: <b>${GP.ok} / ${n}</b></p>${GP.miss.length?`<h3 class="gc-h3">${T2('Look at these again','Spójrz na nie jeszcze raz')}</h3><ul class="gc-miss">${GP.miss.map(m=>`<li>${m}</li>`).join('')}</ul>`:''}${navRow(true)}`;}
  const [q,opts,c,why,key,first]=z.items[GP.k];
  if(z.mode==='q'&&!GP.ord)GP.ord=shuffle(opts.map((o,j)=>j));
  const gap=/___/.test(q)?q.replace(/___/,'<span class="blank-slot">&nbsp;</span>'):q;
  return `${tag}<h2 class="title">${T2('Question','Pytanie')} ${GP.k+1} / ${n}</h2>${z.sub?`<p class="sub">${gcL(z.sub)}</p>`:''}
    ${first?`<p class="gc-first">${first}</p>`:''}${key?`<p class="gc-key"><span>${key}</span></p>`:''}
    <p class="gc-q" id="gcQ">${gap}</p>
    ${z.mode==='q'?`<div class="opts gc-opts">${GP.ord.map(j=>`<button class="opt" data-j="${j}" onclick="gprPick(${j})">${opts[j]}</button>`).join('')}</div>`
      :`<div class="gc-type"><input type="text" class="gap-input" id="gcIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T2('Your answer','Twoja odpowiedź')}" placeholder="${T2('Type the missing words','Wpisz brakujące słowa')}" onkeydown="if(event.key==='Enter'){event.preventDefault();gprType();}"><button class="btn btn-gold" id="gcChk" onclick="gprType()">${T2('Check','Sprawdź')}</button></div>`}
    <div id="gcFb" aria-live="polite"></div>`;
}
function gprEnd(ok,given){
  const z=zones[GP.i],[q,opts,c,why]=z.items[GP.k],a=z.mode==='q'?opts[c]:opts[0],full=/___/.test(q)?gcFill(q,a):`${q} <b class="gc-ans">${a}</b>`;
  GP.done=true;if(ok){GP.ok++;addScore(5);}else{GP.miss.push(full);if(z.tp)(activeLesson.weak=activeLesson.weak||new Set()).add(z.tp[GP.k]);}
  const g=$('gcQ');if(g)g.innerHTML=ok&&given&&/___/.test(q)?gcFill(q,given):full;
  const alt=z.mode==='k'&&!ok&&opts.length>1?`<small>${T2('Also correct','Także poprawnie')}: ${opts.slice(1).join(', ')}</small>`:'';
  $('gcFb').innerHTML=`<div class="gc-fb ${ok?'ok':'no'}"><div><b>${ok?T2('Correct','Dobrze'):T2('Not quite','Nie całkiem')}</b>${why?`<p>${gcL(why)}</p>`:''}${alt}</div><button class="btn btn-gold" id="gcNext" onclick="gprNext()">${T2('Next','Dalej')} →</button></div>`;
  const b=$('gcNext');if(b){b.focus({preventScroll:true});const r=b.getBoundingClientRect();if(r.bottom>innerHeight)b.scrollIntoView({block:'end',behavior:'smooth'});}
}
function gprPick(j){if(GP.done)return;const z=zones[GP.i],[q,opts,c]=z.items[GP.k],ok=j===c;
  document.querySelectorAll('.gc-opts .opt').forEach(o=>{o.disabled=true;const k=+o.dataset.j;if(k===c)o.classList.add('correct');else if(k===j)o.classList.add('wrong');});gprEnd(ok);}
function gcEsc(s){return String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));}
function gprType(){if(GP.done)return;const inp=$('gcIn'),v=inp.value.trim();if(!v){inp.focus();return;}
  const ok=gcSame(v,zones[GP.i].items[GP.k][1]);inp.classList.add(ok?'correct':'wrong');inp.disabled=true;$('gcChk').style.display='none';gprEnd(ok,gcEsc(v));}
function gprNext(){if(!GP.done)return;GP.k++;GP.done=false;GP.ord=null;setPanel(gprRender());const i=$('gcIn');if(i&&matchMedia('(hover:hover)').matches)i.focus({preventScroll:true});}
const gcUp=s=>(LANG==='pl'&&PL_UI[s]?PL_UI[s]:s).toUpperCase();

/* one-word gaps in a text */
GRADED.add('gtext');
function gtextRender(i){const z=zones[i];let k=0;
  const h=z.text.replace(/\[([^\]]+)\]/g,()=>{const n=k++;return `<span class="gc-gap"><i>${n+1}</i><input type="text" id="gcT${n}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T2('Gap','Luka')} ${n+1}"></span>`;});
  return `${zoneTag(gcUp(z.label))}<h2 class="title">${z.title}</h2><p class="sub">${T2('Write one word in each gap.','Wpisz jedno słowo w każdą lukę.')}</p><div class="reading-box gc-text">${h}</div>
   <div id="gcTfb" aria-live="polite"></div><div class="gc-tbtn"><button class="btn btn-gold" id="gcTchk" onclick="gtextCheck(${i})">${T2('Check my answers','Sprawdź odpowiedzi')}</button></div>${navRow(true)}`;}
function gtextCheck(i){const ans=[...zones[i].text.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1].split('/'));
  const ins=ans.map((a,n)=>$('gcT'+n));if(ins[0].disabled)return;
  if(ins.every(x=>!x.value.trim())){ins[0].focus();return;}
  let ok=0;ans.forEach((a,n)=>{const x=ins[n],g=gcSame(x.value,a);x.disabled=true;x.classList.add(g?'good':'miss');if(g)ok++;else x.parentElement.insertAdjacentHTML('beforeend',`<b>${a.join(' / ')}</b>`);});
  if(ok)addScore(ok*4);if(ok<ans.length)registerWrongAnswer();recordZoneStars(ok,ans.length);$('gcTchk').style.display='none';
  $('gcTfb').innerHTML=`<p class="gc-tscore">${T2('Score','Wynik')}: <b>${ok} / ${ans.length}</b></p>`;}

/* after a mixed test: what to go back to */
function gweakRender(){const w=[...(activeLesson.weak||[])].map(id=>GC_BY[id]);
  return `${zoneTag(T2('WHAT NEXT?','CO DALEJ?'))}<h2 class="title">${w.length?T2('Practise these next','Poćwicz teraz te tematy'):T2('Nothing to fix here! 🏆','Nie ma nic do poprawy! 🏆')}</h2><p class="sub">${w.length?T2('You missed a question on each of them.','W każdym z nich pojawił się błąd.'):T2('Every answer you gave was right.','Wszystkie Twoje odpowiedzi były poprawne.')}</p>
  <div class="gc-list gc-weak">${w.map(t=>gcRow(t,`gcLeave('${t.id}')`)).join('')}</div>${navRow(true)}`;}
function gcLeave(id){showCourse();nav('grammar/'+id);}
(function(){const _rz=renderZone;renderZone=function(i){const z=zones[i];if(z){
  if(z.type==='gpr')return gprInit(i);if(z.type==='gtext')return gtextRender(i);if(z.type==='gweak')return gweakRender();
  if(z.type==='grule'){const t=GC_BY[z.topic];return `${zoneTag(T2('THE RULE','ZASADA'))}<h2 class="title">${t.t}</h2>${gcRuleHtml(t)}${navRow(true,T2('Got it →','Rozumiem →'))}`;}}
  return _rz.apply(this,arguments);};
  const _zt=zoneTasks;zoneTasks=function(z){return z.type==='grule'?4:z.type==='gtext'?9:z.type==='gweak'?1:z.type==='gpr'?(z.mode==='k'?z.items.length*2:z.items.length):_zt(z);};
})();

/* ---------- opening and leaving a practice ---------- */
(function(){
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return /^gr-/.test(String(id))&&GC_BY[String(id).slice(3)]?true:_lu(id);};
  const _ol=openLesson;openLesson=function(id){
    let l=typeof id==='object'?id:null;if(!l&&/^gr-/.test(String(id))){const t=GC_BY[String(id).slice(3)];if(t)l=t.l;}
    if(!l||!l.gram)return _ol.apply(this,arguments);
    const t=l.gram;l.weak=new Set();if(t.mix)l.zones=gcMix(t.mix);
    l.intro=gcIntro(t);
    const r=_ol.call(this,l);
    if(activeLesson===l){bonusShown=true;$('timerPill').textContent=T2('Grammar','Gramatyka')+' · '+t.lv;}
    return r;};
  // leaving practice goes back to the grammar page (or the student's page, when it was done with a student) and never changes the learner's level or what is unlocked
  const _sc=showCourse;showCourse=function(){const l=activeLesson,g=l&&l.gram;if(!g)return _sc.apply(this,arguments);
    const keep=JSON.stringify([C.profile||null,C.placed||{}]);const r=_sc.apply(this,arguments);[C.profile,C.placed]=JSON.parse(keep);saveProgress();
    if(VIEW.track!=='class'){VIEW={track:g.mix?'grammar':'grammar/'+g.id,level:null};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();}return r;};
  const _rw=rLessonWelcome;rLessonWelcome=function(){let h=_rw.apply(this,arguments);if(activeLesson&&activeLesson.gram)h=h.replace('BONUS LESSON',T2('GRAMMAR','GRAMATYKA'));return h;};
  const _fin=rLessonFinish;rLessonFinish=function(){const l=activeLesson,g=l&&l.gram;let h=_fin.apply(this,arguments);if(!g)return h;
    const G=GC_GROUPS.find(x=>x.id===g.g),n=G&&G.topics[G.topics.indexOf(g)+1];
    h=h.replace(/<p class="sub">You finished <b>[^<]*<\/b>[^]*?<\/p>/,`<p class="sub">${T2('You finished','Ukończono')} <b>${g.t}</b></p>`).replace('🗺️ Back to course','📐 '+T2('Back to grammar','Wróć do gramatyki'));
    if(n)h=h.replace(/(<button class="btn secondary" onclick="showCourse\(\)">[^<]*<\/button>)/,`$1<button class="btn btn-gold" onclick="gcLeave('${n.id}')">${T2('Next topic','Następny temat')}: ${n.t} →</button>`);
    return h;};
  const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments);const l=activeLesson;if(l&&l.gram){l.intro=gcIntro(l.gram);
    if(!current||zones[current].type==='grule'||zones[current].type==='gweak'||(zones[current].type==='gpr'&&!GP.done)){if(zones[current].type==='gpr')setPanel(gprRender());else setPanel(renderZone(current));}$('timerPill').textContent=T2('Grammar','Gramatyka')+' · '+l.gram.lv;}return r;};
})();
function gcIntro(t){return t.d?gcL(t.d):T2('Read the rule again, then practise it.','Przypomnij sobie zasadę, a potem ją przećwicz.');}

/* ---------- pages ---------- */
let GC_F=null,GC_S='';                       // level filter, search text
const gcAdult=()=>{const p=PROF();return TESTER||!p||p.track==='adults';};
const gcLocked=t=>typeof needsPremium==='function'&&needsPremium(t.l);
function gcStars(t){const r=C.lessons['gr-'+t.id];return r&&r.done?`<span class="gc-coins" title="${r.stars}/3">${coinRow(r.stars,18)}</span>`:'';}
function gcRow(t,act,grp){return `<button class="gc-row ${lessonDone('gr-'+t.id)?'done':''}" onclick="${act||`nav('grammar/${t.id}')`}"><span class="gc-e">${t.e}</span><span class="gc-n">${grp?`<em>${grp}</em>`:''}<b>${t.t}</b>${t.d?`<small>${gcL(t.d)}</small>`:''}</span>${gcStars(t)}<span class="lvl-pill">${t.lv}</span></button>`;}
function gcListHtml(){
  const s=GC_S.trim().toLowerCase(),hit=t=>(GC_F==='all'||t.lv===GC_F)&&(!s||(t.t+' '+(t.d||'')+' '+(t.rule?t.rule.title:'')+' '+(t.n?t.n.r.flat().join(' ').replace(/<[^>]+>/g,''):'')).toLowerCase().includes(s));
  let h='';
  if(!s){const T=GC_TESTS.filter(x=>GC_F==='all'||x.lv===GC_F||x.from.includes(GC_F));if(T.length)h+=`<section class="gc-group"><h3>📝 ${T2('Mixed tests','Testy mieszane')}</h3><div class="gc-list">${T.map(x=>gcRow(GC_BY[x.id],`openLesson('gr-${x.id}')`)).join('')}</div></section>`;}
  // one level: a single list (most groups would hold one card); all levels: a heading per topic group
  if(GC_F!=='all'&&!s){const ts=GC_TOPICS.filter(t=>hit(t)&&!t.w),d=ts.filter(t=>lessonDone('gr-'+t.id)).length,W=GC_TOPICS.filter(t=>t.w&&hit(t));
    if(W.length)h+=`<section class="gc-group"><h3>🏋️ ${gcL(GC_GROUPS[0].t)}</h3><div class="gc-list">${W.map(t=>gcRow(t)).join('')}</div></section>`;
    return h+`<section class="gc-group"><h3>📐 ${T2('Topics','Tematy')} ${GC_F} <small>${d}/${ts.length}</small></h3><div class="gc-list">${ts.map(t=>gcRow(t,'',gcL(GC_GROUPS.find(g=>g.id===t.g).t))).join('')}</div></section>`;}
  GC_GROUPS.forEach(G=>{const ts=G.topics.filter(hit);if(!ts.length)return;const d=ts.filter(t=>lessonDone('gr-'+t.id)).length;
    h+=`<section class="gc-group"><h3>${G.e} ${gcL(G.t)} <small>${d}/${ts.length}</small></h3><div class="gc-list">${ts.map(t=>gcRow(t)).join('')}</div></section>`;});
  return h||`<p class="gc-empty">${T2('No topic found. Try another word or choose All.','Nie ma takiego tematu. Wpisz inne słowo albo wybierz Wszystkie.')}</p>`;
}
function gcHomeHtml(){
  if(!GC_F){const p=PROF();GC_F=p&&p.track==='adults'?p.level:'all';}
  const n=GC_TOPICS.length,d=GC_TOPICS.filter(t=>lessonDone('gr-'+t.id)).length;
  return `<div class="panel gc-hero">${zoneTag(T2('GRAMMAR','GRAMATYKA'))}<h2 class="title">${T2('Grammar by topic','Gramatyka według tematów')} 📐</h2>
    <p class="sub">${T2('Read a short rule, then practise it for five minutes.','Przeczytaj krótką zasadę, a potem ćwicz przez pięć minut.')}</p>
    <div class="course-bar"><div style="width:${Math.round(d/n*100)}%"></div></div><p class="track-meta">${T2(`${d} of ${n} topics practised`,`Przećwiczone tematy: ${d} z ${n}`)}</p>
    <div class="gc-tools"><div class="gc-lv" role="group" aria-label="${T2('Level','Poziom')}">${['all',...GC_LV].map(x=>`<button class="seg ${GC_F===x?'on':''}" onclick="gcFilter('${x}')">${x==='all'?T2('All','Wszystkie'):x}</button>`).join('')}</div>
    <input type="search" class="gc-search" id="gcSearch" value="${gcEsc(GC_S)}" placeholder="${T2('Search: wish, passive, since…','Szukaj: wish, passive, since…')}" aria-label="${T2('Search grammar','Szukaj w gramatyce')}" oninput="gcFind(this.value)"></div></div>
    <div id="gcList">${gcListHtml()}</div>`;
}
function gcPaint(){const b=$('gcList');if(!b)return;b.innerHTML=gcListHtml();try{emojify(b);}catch(e){}}
function gcFilter(x){GC_F=x;document.querySelectorAll('.gc-lv .seg').forEach((b,i)=>b.classList.toggle('on',['all',...GC_LV][i]===x));gcPaint();}
function gcFind(v){GC_S=v;if(v.trim()&&GC_F!=='all')gcFilter('all');else gcPaint();}
function gcTopicHtml(t){
  const G=GC_GROUPS.find(x=>x.id===t.g),i=G.topics.indexOf(t),a=G.topics[i-1],b=G.topics[i+1],lock=gcLocked(t),done=lessonDone('gr-'+t.id);
  const chips=t.zones.filter(z=>z.type!=='grule'&&z.type!=='grammar').map(z=>`<span class="lesson-chip">${z.label}</span>`).join('');
  return `<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 ${T2('Home','Start')}</a><span>›</span><a href="#" onclick="nav('grammar');return false;">📐 ${T2('Grammar','Gramatyka')}</a><span>›</span><b>${gcL(G.t)}</b></div>
  <div class="panel gc-topic"><div class="gc-th"><b class="lvl-pill">${t.lv}</b>${gcStars(t)}</div><h2 class="title">${t.t} ${t.e}</h2>${t.d?`<p class="sub">${gcL(t.d)}</p>`:''}
    ${t.w?'':gcRuleHtml(t)}
    <div class="gc-go"><div class="lesson-chips">${chips}</div><button class="btn btn-gold" onclick="openLesson('gr-${t.id}')">${lock?'⭐ Premium: ':''}${done?T2('Practise again','Poćwicz jeszcze raz'):T2('Practise','Poćwicz')} · ~${zoneMinutes(t.l)} min →</button></div>
    ${t.src?`<p class="gc-src">${T2('From the lesson','Z lekcji')} ${t.src.num} ${t.src.title}</p>`:''}</div>
  <div class="level-nav">${a?`<button class="btn secondary" onclick="nav('grammar/${a.id}')">← ${a.t}</button>`:'<span></span>'}${b?`<button class="btn secondary" onclick="nav('grammar/${b.id}')">${b.t} →</button>`:'<span></span>'}</div>`;
}
(function(){
  const _rc=renderCourse;renderCourse=function(){
    const m=VIEW&&/^grammar(?:\/(.+))?$/.exec(VIEW.track||'');
    if(!m){const r=_rc.apply(this,arguments);try{gcHomeLinks();}catch(e){console.warn('grammar',e);}return r;}
    if(typeof PT!=='undefined')PT=null;const t=m[1]&&GC_BY[m[1]];if(m[1]&&(!t||t.mix)){VIEW.track='grammar';}
    document.body.classList.remove('mh-on','biz','biz-page');document.body.classList.add('adult');
    $('courseView').innerHTML=courseShell(testerBar()+`<div class="gc-page">${t&&!t.mix?gcTopicHtml(t):gcHomeHtml()}</div>`);
    try{emojify($('courseView'));}catch(e){}try{if(LANG==='pl')applyLang($('courseView'));}catch(e){}};
  const _sn=sideNav;sideNav=function(){let h=_sn.apply(this,arguments);if(!gcAdult())return h;
    const it=`<a href="#" class="sn-item gc-sn ${VIEW&&/^grammar/.test(VIEW.track||'')?'on':''}" onclick="PT=null;nav('grammar');return false;"><span>📐</span><b>${T2('Grammar','Gramatyka')}</b></a>`;
    const k=h.indexOf('</a>');return k>-1?h.slice(0,k+4)+it+h.slice(k+4):h;};
})();
/* phones: one more round shortcut on the home page */
function gcHomeLinks(){if(!gcAdult()||VIEW.track)return;const d=document.querySelector('#courseView .mh-dock');if(!d||d.querySelector('.gc-tile'))return;
  d.insertAdjacentHTML('afterbegin',`<button class="mh-tile gc-tile" onclick="nav('grammar')"><span class="mh-ic">📐</span><small>${T2('Grammar','Gramatyka')}</small></button>`);
  d.style.setProperty('--n',d.children.length);d.classList.toggle('gc-two',d.children.length>6);}
Object.assign(PL_UI,{"The rule":"Zasada","Choose":"Wybierz","Type it":"Wpisz","Collocations":"Kolokacje","Word building":"Słowotwórstwo","Gap text":"Tekst z lukami","Say it another way":"Powiedz inaczej","What next?":"Co dalej?"});
