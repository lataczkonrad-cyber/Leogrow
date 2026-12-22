/* =====================================================================
   EXAM PREP (Teens & Adults): egzamin ósmoklasisty and matura podstawowa.
   Content: exam_data_e8.js, exam_data_mp.js (original tasks in the format of the official papers).
   Pages:   nav('exam') = choose the exam, nav('exam/e8') / nav('exam/mp') = practice and mock tests.
   Lessons: 'ex-<exam>-<part>' = practice, checked task by task with the reason for every answer;
            'ex-<exam>-M1' / 'M2' = mock tests with a clock. A mock test is saved on the device ('exm:' keys)
            until it is taken again; its result goes to the learning log like every lesson.
   ===================================================================== */
const EXAMS={
 e8:{id:'e8',lv:'A2',min:110,date:'2027-05-12',e:'🎒',data:EX_E8,words:[50,120],low:40,
  name:"Eighth-grade exam¦Egzamin ósmoklasisty",sub:"English after primary school, level A2¦Angielski na koniec podstawówki, poziom A2",
  crit:[["Content¦Treść",4],["Order and logic¦Spójność i logika",2],["Range of language¦Zakres środków językowych",2],["Correct language¦Poprawność językowa",2]],
  parts:[["L","Listening¦Rozumienie ze słuchu","🎧"],["F","Reacting in conversations¦Funkcje językowe","💬"],["R","Reading¦Rozumienie tekstów","📖"],["G","Grammar and vocabulary¦Środki językowe","🧩"],["W","Writing¦Wypowiedź pisemna","✍️"]],
  tasks:[
   ["t1","L",5,"Short recordings","You will hear five short recordings. Choose the right answer for each one.¦Usłyszysz pięć krótkich nagrań. Do każdego wybierz właściwą odpowiedź."],
   ["t2","L",4,"Who says it?","You will hear four people. Match a sentence to each of them. One sentence is extra.¦Usłyszysz cztery osoby. Do każdej wypowiedzi dopasuj zdanie. Jedno zdanie jest dodatkowe."],
   ["t3","L",4,"What do you answer?","You will hear four questions or sentences. Match the right reaction to each. One reaction is extra.¦Usłyszysz cztery pytania lub zdania. Do każdego dopasuj właściwą reakcję. Jedna reakcja jest dodatkowa."],
   ["t4","L",3,"Complete the note","Listen and complete the note in English.¦Posłuchaj nagrania i uzupełnij notatkę po angielsku."],
   ["t5","F",4,"What do you say?","Choose the right reaction for each situation.¦Do każdej sytuacji wybierz właściwą reakcję."],
   ["t6","F",2,"Finish the dialogue","Write one word in each gap.¦Wpisz jeden wyraz w każdą lukę."],
   ["t7","R",4,"Headings","Read the text. Match a heading to each part. One heading is extra.¦Przeczytaj tekst. Do każdej części dopasuj nagłówek. Jeden nagłówek jest dodatkowy."],
   ["t8","R",3,"Missing sentences","Three sentences are missing from the text. Choose the right one for each gap. One sentence is extra.¦Z tekstu usunięto trzy zdania. Dopasuj zdanie do każdej luki. Jedno zdanie jest dodatkowe."],
   ["t9","R",4,"Three texts, four questions","Read the texts and choose the right one for each question. You can use a text more than once.¦Przeczytaj teksty i do każdego pytania wybierz właściwy. Ten sam tekst może pasować więcej niż raz."],
   ["t10","R",3,"Notes in Polish","Read the text and complete the notes in Polish.¦Przeczytaj tekst i uzupełnij notatkę po polsku."],
   ["t11","G",3,"Words in a text","Choose the right word for each gap. Two words are extra.¦Do każdej luki wybierz właściwy wyraz. Dwa wyrazy są dodatkowe."],
   ["t12","G",3,"Choose the translation","Choose the right translation of the words in brackets.¦Wybierz właściwe tłumaczenie fragmentu w nawiasie."],
   ["t13","G",3,"Put it in the right form","Use the words in brackets in the right form and add what is missing. Write up to four words.¦Użyj wyrazów z nawiasu w odpowiedniej formie i dodaj to, czego brakuje. Wpisz najwyżej cztery wyrazy."],
   ["t14","W",10,"E-mail or blog post","Write 50 to 120 words in English and develop all three points. The words you are given at the start don't count.¦Napisz po angielsku od 50 do 120 wyrazów i rozwiń wszystkie trzy podpunkty. Podany początek nie wlicza się do limitu."],
  ]},
 mp:{id:'mp',lv:'B1',min:120,date:'2027-05-06',e:'🎓',data:EX_MP,words:[100,150],low:80,pass:18,
  name:"Matura, basic level¦Matura podstawowa",sub:"The written exam in English, level B1¦Egzamin pisemny z angielskiego, poziom B1",
  crit:[["Content¦Treść",5],["Order and logic¦Spójność i logika",2],["Range of language¦Zakres środków językowych",3],["Correct language¦Poprawność językowa",2]],
  parts:[["L","Listening¦Rozumienie ze słuchu","🎧"],["R","Reading¦Rozumienie tekstów","📖"],["G","Grammar and vocabulary¦Środki językowe","🧩"],["W","Writing¦Wypowiedź pisemna","✍️"]],
  tasks:[
   ["t1","L",5,"Who says it?","You will hear five people. Match a sentence to each of them. One sentence is extra.¦Usłyszysz pięć osób. Do każdej wypowiedzi dopasuj zdanie. Jedno zdanie jest dodatkowe."],
   ["t2","L",6,"Three recordings","You will hear three recordings. Choose the right answer to each question.¦Usłyszysz trzy nagrania. Do każdego pytania wybierz właściwą odpowiedź."],
   ["t3","L",4,"Complete the note","Listen and complete the text in English, as precisely as you can.¦Posłuchaj nagrania i uzupełnij tekst po angielsku, jak najdokładniej."],
   ["t4","R",4,"Headings","Read the text. Match a heading to each part. Two headings are extra.¦Przeczytaj tekst. Do każdej części dopasuj nagłówek. Dwa nagłówki są dodatkowe."],
   ["t5","R",7,"Four texts and a message","Read the four texts. First match a text to each sentence (one text is extra), then complete the message in English. Write up to six words in each gap.¦Przeczytaj cztery teksty. Najpierw dopasuj tekst do każdego zdania (jeden tekst jest dodatkowy), a potem uzupełnij wiadomość po angielsku. W każdą lukę wpisz najwyżej sześć wyrazów."],
   ["t6","R",5,"A longer story","Read the text and choose the right answer to each question.¦Przeczytaj tekst i do każdego pytania wybierz właściwą odpowiedź."],
   ["t7","R",4,"Missing sentences","Four sentences are missing from the text. Choose the right one for each gap. One sentence is extra.¦Z tekstu usunięto cztery zdania. Dopasuj zdanie do każdej luki. Jedno zdanie jest dodatkowe."],
   ["t8","G",3,"Short dialogues","Choose the missing line in each dialogue.¦W każdym dialogu wybierz brakującą wypowiedź."],
   ["t9","G",4,"Same meaning","Choose the answer that means the same as the underlined words.¦Wybierz odpowiedź, która znaczy to samo co podkreślony fragment."],
   ["t10","G",3,"Words in the right form","Put a word from the box in each gap, in the right form. One word is extra.¦W każdą lukę wpisz wyraz z ramki w odpowiedniej formie. Jeden wyraz jest dodatkowy."],
   ["t11","G",3,"Say it another way","Finish the second sentence so it means the same. Use the word in capitals and don't change it. Write up to four words.¦Dokończ drugie zdanie tak, żeby znaczyło to samo. Użyj wyrazu zapisanego wielkimi literami, bez zmian. Wpisz najwyżej cztery wyrazy."],
   ["t12","W",12,"E-mail or blog post","Write 100 to 150 words in English and develop all four points. The words you are given at the start don't count.¦Napisz po angielsku od 100 do 150 wyrazów i rozwiń wszystkie cztery podpunkty. Podany początek nie wlicza się do limitu."],
  ]},
};
Object.assign(PL_UI,{"Short recordings":"Krótkie nagrania","Who says it?":"Kto to mówi?","What do you answer?":"Co odpowiesz?","Complete the note":"Uzupełnij notatkę","What do you say in this situation?":"Co powiesz w tej sytuacji?","Finish the dialogue":"Dokończ dialog","Headings":"Nagłówki","Missing sentences":"Brakujące zdania","Three texts, four questions":"Trzy teksty, cztery pytania","Notes in Polish":"Notatka po polsku","Words in a text":"Wyrazy w tekście","Choose the translation":"Wybierz tłumaczenie","Put it in the right form":"Wpisz właściwą formę","E-mail or blog post":"E-mail lub wpis na blogu","Three recordings":"Trzy nagrania","Four texts and a message":"Cztery teksty i wiadomość","A longer story":"Dłuższy tekst","Short dialogues":"Krótkie dialogi","Same meaning":"To samo znaczenie","Words in the right form":"Wyrazy we właściwej formie","Mock test":"Próbny egzamin","How it is marked":"Jak to jest oceniane"});
EXAMS.e8.tasks[4][3]="What do you say in this situation?";

/* ---------- turning the data into tasks: every task has items (= points) and the page mixes the options the same way each time ---------- */
function exMix(n,seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const a=[...Array(n).keys()];
  for(let i=n-1;i>0;i--){h=(Math.imul(h^(h>>>13),1274126177)+i)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const exLines=r=>r.map(s=>({v:s[0],t:s.slice(3)}));
function exGaps(text){const g=[];return {html:text.replace(/\[([^\]]+)\]/g,(m,a)=>{g.push(a);return `{{${g.length-1}}}`;}),g};}
function exTask(X,paper,row,n){
  const [id,part,pts,label,ins]=row,d=X.data[paper][id],seed=X.id+paper+id,T={id,part,label,ins,n,items:[],d};
  const mc=(s,i,rec)=>{const f=s.split('|'),o=f.slice(1,4),mx=exMix(3,seed+i);T.items.push({k:'c',q:f[0],o:mx.map(j=>o[j]),a:mx.indexOf(0),w:f[4],rec});};
  const list=(L,count,w,get)=>{const mx=exMix(L.length,seed);T.L=mx.map(j=>L[j]);for(let i=0;i<count;i++)T.items.push(Object.assign({k:'s',a:mx.indexOf(i),w:w[i]},get?get(i):{}));};
  const key=X.id+'.'+id;
  if(key==='e8.t1')d.forEach((x,i)=>mc(x.q,i,exLines(x.r)));
  else if(key==='e8.t2'||key==='e8.t3'||key==='mp.t1')list(d.L,d.r.length,d.w,i=>({rec:exLines(d.r[i])}));
  else if(key==='mp.t2')d.forEach((x,i)=>x.qs.forEach((q,j)=>mc(q,i+'-'+j,j?null:exLines(x.r))));
  else if(key==='e8.t4'||key==='mp.t3'){T.rec=exLines(d.r);const g=exGaps(d.text);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1}));}
  else if(key==='e8.t5'||key==='e8.t12'||key==='mp.t8'||key==='mp.t9')d.forEach((s,i)=>mc(s,i));
  else if(key==='e8.t6'||key==='e8.t13')d.forEach(s=>{const f=s.split('|');T.items.push({k:'x',q:f[0],a:f[1],w:f[2]});});
  else if(key==='mp.t11')d.forEach(s=>{const f=s.split('|');T.items.push({k:'x',first:f[0],key:f[1],q:f[2],a:f[3],w:f[4]});});
  else if(key==='e8.t7'||key==='mp.t4'){T.title=d.title;list(d.L,d.p.length,d.w,i=>({para:d.p[i]}));}
  else if(key==='e8.t8'||key==='mp.t7'||key==='e8.t11'){T.title=d.title;T.text=d.text.replace(/\[(\d)\]/g,(m,k)=>`{{${k-1}}}`);list(d.L,d.w.length,d.w);T.words=key==='e8.t11';}
  else if(key==='e8.t9'){T.cards=d.texts.map((x,i)=>['ABC'[i]+'. '+x[0],x[1]]);T.letters=3;d.items.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:f[0],a:+f[1],w:f[2]});});}
  else if(key==='e8.t10'){T.title=d.title;T.text=d.text;const g=exGaps(d.note);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1,pl:1}));}
  else if(key==='mp.t5'){T.cards=d.texts;T.letters=4;d.items.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:f[0],a:+f[1],w:f[2]});});
    const g=exGaps(d.msg),n0=T.items.length;T.note=g.html.replace(/\{\{(\d+)\}\}/g,(m,k)=>`{{${+k+n0}}}`);T.noteIns=d.msgi;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1}));}
  else if(key==='mp.t6'){T.title=d.title;T.text=d.p.map(p=>`<p>${p}</p>`).join('');d.qs.forEach((s,i)=>mc(s,i));}
  else if(key==='mp.t10'){T.title=d.title;T.box=d.box;const g=exGaps(d.text);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i]}));}
  T.pts=T.items.length||pts;
  return T;
}
/* a writing task */
const exWrite=(X,row,n,d)=>({id:row[0],part:'W',label:row[3],ins:row[4],n,items:[],pts:row[2],d,wr:X});
function exPaper(X,paper){return X.tasks.map((row,i)=>row[1]==='W'?exWrite(X,row,i+1,X.data[paper][row[0]][0]):exTask(X,paper,row,i+1));}

/* ---------- checking ---------- */
function exForms(a){return a.split('/').flatMap(s=>{let o=[s];while(o.some(x=>x.includes('(')))o=o.flatMap(x=>/\(/.test(x)?[x.replace(/\(([^)]*)\)/,'$1'),x.replace(/\([^)]*\)/,'')]:[x]);return o.map(x=>x.replace(/\s+/g,' ').trim());});}
const exPlain=s=>String(s||'').toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function exRight(it,v){if(v==null||v==='')return false;if(it.k!=='x')return v===it.a;const f=exForms(it.a);
  return it.pl?f.some(x=>exPlain(x)===exPlain(v)):gcSame(v,f);}

/* ---------- the state of the open lesson: practice lives in memory, a mock test is saved on the device ---------- */
let EXS={}, EX_TICK=null, EX_LAST=0, EX_PLAY=null;
const exKey=()=>'exm:'+((typeof TL!=='undefined'&&TL.stu)||'')+':'+activeLesson.id;
const exIsMock=()=>!!(activeLesson&&activeLesson.exam&&activeLesson.exam.mock);
function exFresh(){return {ph:'intro',a:{},ov:{},pl:{},done:{},self:{},part:0,left:0};}
function exSave(){if(!exIsMock())return;try{localStorage.setItem(exKey(),JSON.stringify(EXS));}catch(e){}}
function exLoad(){EXS=exFresh();if(!exIsMock())return;try{const d=JSON.parse(localStorage.getItem(exKey())||'null');if(d&&d.a)EXS=Object.assign(exFresh(),d);}catch(e){}}
const exId=(T,i)=>T.id+'.'+i;
const exOk=(T,i)=>exRight(T.items[i],EXS.a[exId(T,i)])||!!EXS.ov[exId(T,i)];
const exGot=T=>T.items.filter((x,i)=>exOk(T,i)).length;
const exTasks=()=>activeLesson.exam.tasks;
const exT=id=>exTasks().find(t=>t.id===id);

/* ---------- recordings ---------- */
function exVoice(v){let vs=[];try{vs=speechSynthesis.getVoices();}catch(e){}
  const en=vs.filter(x=>/^en[-_]GB/i.test(x.lang)),all=en.length?en:vs.filter(x=>/^en/i.test(x.lang));if(!all.length)return null;
  const fem=/female|sonia|libby|maisie|kate|serena|martha|hazel|susan|stephanie|samantha|zira|jenny|aria/i,man=/\bmale|daniel|ryan|george|arthur|oliver|thomas|jamie|david|guy|alex/i;
  const w=all.filter(x=>fem.test(x.name)),m=all.filter(x=>man.test(x.name)&&!fem.test(x.name));
  return v==='W'?(w[0]||all[0]):v==='G'?(w[1]||w[0]||all[1]||all[0]):v==='M'?(m[0]||all[0]):(m[1]||m[0]||all[0]);}
const EX_PITCH={W:1,G:1.3,M:.8,B:1.12};
function exStop(){const p=EX_PLAY;EX_PLAY=null;if(!p)return;clearTimeout(p.watch);try{speechSynthesis.cancel();}catch(e){}if(p.au)try{p.au.pause();}catch(e){}exPaintPlay();}
function exPaintPlay(){document.querySelectorAll('.ex-play').forEach(b=>{const on=!!EX_PLAY&&EX_PLAY.id===b.dataset.r,left=exLeft(b.dataset.r);b.classList.toggle('on',on);b.disabled=!on&&left===0;b.innerHTML=exPlayLabel(b.dataset.r,on);try{emojify(b);}catch(e){}});}
const exLeft=id=>exIsMock()&&EXS.ph==='run'?Math.max(0,2-(EXS.pl[id]||0)):null;
function exPlayLabel(id,on){const l=exLeft(id);return on?'⏹️ '+T2('Stop','Zatrzymaj'):'🔊 '+T2('Play','Odtwórz')+(l===null?'':` · ${T2('plays left','zostało odtworzeń')}: ${l}`);}
const exPlayBtn=id=>`<button class="btn btn-navy ex-play" data-r="${id}" onclick="exPlay('${id}')">${exPlayLabel(id,false)}</button><div class="ex-nosound" id="exNo-${id.replace('.','_')}"></div>`;
function exRec(id){const [t,i]=id.split('.'),T=exT(t);return i==='all'?T.rec:T.items[+i].rec;}
function exPlay(id){
  if(EX_PLAY&&EX_PLAY.id===id){exStop();return;}exStop();
  if(exLeft(id)===0)return;const lines=exRec(id),P=EX_PLAY={id};
  /* one queue: a studio clip when there is one, otherwise the browser voice, sentence by sentence (long texts get cut off) */
  const q=[];lines.forEach(l=>{const c=VOICE_CLIPS[l.t.trim().toLowerCase().split(/\s+/).join(' ')];if(c)q.push({c});else(l.t.match(/[^.!?]+[.!?]+['"]?\s*|[^.!?]+$/g)||[l.t]).forEach(t=>q.push({v:l.v,t:t.trim()}));});
  const began=()=>{if(P.began)return;P.began=1;clearTimeout(P.watch);if(exLeft(id)!==null){EXS.pl[id]=(EXS.pl[id]||0)+1;exSave();}exPaintPlay();};
  const fail=()=>{if(EX_PLAY!==P)return;exStop();if(P.began)return;const b=$('exNo-'+id.replace('.','_'));if(b)b.innerHTML=`<p>${T2('This device can\'t play the recording. Read it instead.','To urządzenie nie odtwarza nagrania. Przeczytaj je.')}</p>${exScript(lines)}`;};
  const next=()=>{if(EX_PLAY!==P)return;const x=q.shift();if(!x){exStop();return;}
    if(x.c){const a=_vGet(x.c);P.au=a;try{a.currentTime=0;}catch(e){}a.onended=()=>{a.onended=null;setTimeout(next,250);};a.onplaying=began;const p=a.play();if(p&&p.catch)p.catch(fail);return;}
    try{const u=P.u=new SpeechSynthesisUtterance(x.t);u.lang='en-GB';u.rate=activeLesson.exam.X.id==='e8'?.86:.92;u.pitch=EX_PITCH[x.v]||1;const v=exVoice(x.v);if(v)u.voice=v;
      u.onstart=began;u.onend=next;u.onerror=fail;speechSynthesis.speak(u);}catch(e){fail();}};
  P.watch=setTimeout(fail,6000);exPaintPlay();next();
}
const EX_WHO={W:'👩',M:'👨',G:'👧',B:'👦'};
const exScript=lines=>`<div class="ex-script tc-raw">${lines.map(l=>`<p><span>${EX_WHO[l.v]}</span>${l.t}</p>`).join('')}</div>`;

/* ---------- drawing one task ---------- */
const exEsc=s=>gcEsc(s);
function exWhy(T,i){const it=T.items[i],ok=exOk(T,i),v=EXS.a[exId(T,i)],mine=it.k==='x'&&!exRight(it,v);
  const right=it.k==='c'?it.o[it.a]:it.k==='s'?(T.letters||!T.words?'ABCDEF'[it.a]:'')+(T.L?(T.words?'':'. ')+T.L[it.a]:''):exForms(it.a)[0];
  const flip=it.open&&mine&&v&&String(v).trim()?`<button class="ex-flip" onclick="exFlip('${T.id}',${i})">${EXS.ov[exId(T,i)]?T2('Undo: my answer is wrong','Cofnij: moja odpowiedź jest błędna'):T2('My answer means the same. Count it.','Moja odpowiedź znaczy to samo. Zalicz ją.')}</button>`:'';
  return `<div class="ex-why ${ok?'ok':'no'}"><b>${ok?'✅':'❌'}</b><div>${ok&&!mine?'':`<p>${T2('Answer','Odpowiedź')}: <b class="tc-raw">${right}</b></p>`}<p>${gcL(it.w)}</p>${flip}</div></div>`;}
function exChoice(T,i,done){const it=T.items[i],v=EXS.a[exId(T,i)];
  return `<div class="ex-opts tc-raw" role="group">${it.o.map((o,j)=>`<button class="ex-opt ${v===j?'on':''} ${done?(j===it.a?'good':v===j?'miss':''):''}" ${done?'disabled':''} aria-pressed="${v===j}" onclick="exPick(this,'${T.id}',${i},${j})"><i>${'ABC'[j]}</i><span>${o}</span></button>`).join('')}</div>`;}
function exLetters(T,i,done){const it=T.items[i],v=EXS.a[exId(T,i)],n=T.letters||T.L.length;
  return `<div class="ex-let" role="group">${[...Array(n).keys()].map(j=>`<button class="ex-l ${v===j?'on':''} ${done?(j===it.a?'good':v===j?'miss':''):''}" ${done?'disabled':''} aria-pressed="${v===j}" aria-label="${T2('Answer','Odpowiedź')} ${'ABCDEF'[j]}" onclick="exPick(this,'${T.id}',${i},${j})">${'ABCDEF'[j]}</button>`).join('')}</div>${T.L||T.cards?`<p class="ex-chosen tc-raw">${v!=null?exChosen(T,v):''}</p>`:''}`;}
const exChosen=(T,j)=>'ABCDEF'[j]+'. '+(T.L?T.L[j]:T.cards[j][0].replace(/^[A-D]\. /,''));
function exInput(T,i,done){const v=EXS.a[exId(T,i)]||'',it=T.items[i];
  return `<input type="text" class="ex-in ${done?(exOk(T,i)?'good':'miss'):''}" value="${exEsc(v)}" ${done?'disabled':''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T2('Gap','Luka')} ${i+1}" style="--w:${Math.min(26,Math.max(8,exForms(it.a)[0].length+4))}ch" oninput="exType('${T.id}',${i},this.value)">`;}
function exSelect(T,i,done){const v=EXS.a[exId(T,i)],it=T.items[i],nm=j=>T.words?T.L[j]:'ABCDEF'[j]+'. '+T.L[j];
  return `<select class="ex-sel ${T.words?'':'short'} ${done?(exOk(T,i)?'good':'miss'):''}" ${done?'disabled':''} aria-label="${T2('Gap','Luka')} ${i+1}" onchange="exSel('${T.id}',${i},this.value)"><option value="">${i+1}…</option>${T.L.map((x,j)=>`<option value="${j}" ${v===j?'selected':''}>${nm(j)}</option>`).join('')}</select>`;}
const exFillGaps=(T,h,done)=>h.replace(/\{\{(\d+)\}\}/g,(m,k)=>`<span class="ex-gap">${T.items[k].k==='x'?`<i>${+k+1}</i>`+exInput(T,+k,done):exSelect(T,+k,done)}</span>`);
const exList=T=>`<ul class="ex-list tc-raw">${T.L.map((x,j)=>`<li>${T.words?'':`<i>${'ABCDEF'[j]}</i>`}<span>${x}</span></li>`).join('')}</ul>`;
function exBody(T,done){
  if(T.wr)return exWriteBody(T,done);
  const why=i=>done?exWhy(T,i):'',nums=T.items.length>1;let h='';
  if(T.rec)h+=`<div class="ex-rec">${exPlayBtn(T.id+'.all')}</div>${done?exScript(T.rec):''}`;
  if(T.cards)h+=`<div class="ex-cards tc-raw">${T.cards.map(c=>`<div class="reading-box"><h4>${c[0]}</h4><p>${c[1]}</p></div>`).join('')}</div>`;
  if(T.words)h+=exList(T).replace('ex-list','ex-list ex-box');
  if(T.box)h+=`<ul class="ex-list ex-box tc-raw">${T.box.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>`;
  if(T.text)h+=`<div class="reading-box ex-text tc-raw">${T.title?`<h4>${T.title}</h4>`:''}${exFillGaps(T,T.text,done)}</div>`;
  if(T.L&&!T.words)h+=exList(T);
  const inText=i=>(T.text&&T.text.includes(`{{${i}}}`))||(T.note&&T.note.includes(`{{${i}}}`));
  T.items.forEach((it,i)=>{if(inText(i))return;
    if(it.rec&&T.items[i-1]&&!T.items[i-1].rec)h+='<hr class="ex-hr">';
    if(it.first){h+=`<div class="ex-q"><p class="ex-qt tc-raw"><b>${i+1}.</b> ${it.first}</p><p class="gc-key"><span class="tc-raw">${it.key}</span></p><p class="ex-qt tc-raw">${it.q.replace('___',`<span class="ex-gap">${exInput(T,i,done)}</span>`)}</p>${why(i)}</div>`;return;}
    const q=it.q?`<p class="ex-qt ${T.id==='t5'&&!T.letters?'':'tc-raw'}">${nums?`<b>${i+1}.</b> `:''}${it.k==='x'?it.q.replace('___',`<span class="ex-gap">${exInput(T,i,done)}</span>`):gcL(it.q)}</p>`:'';
    h+=`<div class="ex-q">${it.rec?`<div class="ex-rec">${it.q?'':`<b>${i+1}.</b> `}${exPlayBtn(T.id+'.'+i)}</div>${done?exScript(it.rec):''}`:''}${it.para?`<div class="reading-box ex-para"><b>${i+1}.</b> <span class="tc-raw">${it.para}</span></div>`:''}${q}${it.k==='c'?exChoice(T,i,done):it.k==='s'?exLetters(T,i,done):''}${why(i)}</div>`;});
  if(T.note)h+=`${T.noteIns?`<p class="sub ex-ins">${gcL(T.noteIns)}</p>`:''}<div class="reading-box ex-text ex-note tc-raw">${T.title&&!T.text&&T.box?`<h4>${T.title}</h4>`:''}${exFillGaps(T,T.note,done)}</div>`;
  if(done&&(T.text||T.note)){const k=T.items.map((x,i)=>i).filter(inText);if(k.length)h+=`<div class="ex-whys">${k.map(i=>`<div class="ex-wrow"><b>${i+1}.</b>${exWhy(T,i)}</div>`).join('')}</div>`;}
  return h;
}
const exHead=(T,mock)=>`${zoneTag(`${T2('TASK','ZADANIE')} ${T.n} · ${T.pts} ${T2('pts','pkt')}`)}<${mock?'h3':'h2'} class="title">${LANG==='pl'?PL_UI[T.label]||T.label:T.label}</${mock?'h3':'h2'}><p class="sub ex-ins">${gcL(T.ins)}</p>`;

/* ---------- answering ---------- */
function exPick(b,t,i,j){EXS.a[t+'.'+i]=j;b.parentElement.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});const c=b.parentElement.nextElementSibling;if(c&&c.classList.contains('ex-chosen'))c.textContent=exChosen(exT(t),j);try{sfxPop();}catch(e){}exTouch();}
function exType(t,i,v){EXS.a[t+'.'+i]=v;exTouch();}
function exSel(t,i,v){if(v==='')delete EXS.a[t+'.'+i];else EXS.a[t+'.'+i]=+v;exTouch();}
function exTouch(){if(exIsMock()){exSave();exPaintCount();}}
const exEmpty=T=>T.wr?!String(EXS.a[T.id]||'').trim():T.items.some((x,i)=>{const v=EXS.a[exId(T,i)];return v==null||String(v).trim()==='';});
const exEmptyN=Ts=>Ts.reduce((n,T)=>n+(T.wr?(exEmpty(T)?1:0):T.items.filter((x,i)=>{const v=EXS.a[exId(T,i)];return v==null||String(v).trim()==='';}).length),0);

/* points without the "wrong answer" effects: an exam costs no energy */
function exScore(ok,n){if(ok>0)addScore(ok*4);if(_HL){_HL.ok+=ok-(ok>0?1:0);_HL.bad+=n-ok;}}

/* ---------- writing ---------- */
const exWords=s=>(String(s||'').trim().match(/[^\s]*[A-Za-z0-9À-ž][^\s]*/g)||[]).length;
const EX_LINK=/\b(and|but|because|so|when|while|after|before|although|however|unfortunately|luckily|first|then|finally|if|also|that's why|in the end|in my opinion)\b/gi;
function exWriteBody(T,done){const X=T.wr,d=T.d,v=EXS.a[T.id]||'';
  let h=`<div class="reading-box ex-prompt"><p>${gcL(d.s)}</p><ul>${d.p.map(x=>`<li>${gcL(x)}</li>`).join('')}</ul></div>`;
  if(!done)return h+`<div class="ex-paper"><p class="tc-raw">${d.start}</p><textarea id="exW" spellcheck="false" autocorrect="off" aria-label="${T2('Your text','Twój tekst')}" placeholder="${T2('Write here…','Pisz tutaj…')}" oninput="exWrote('${T.id}',this)">${exEsc(v)}</textarea></div><div class="word-count" id="exWc">${exCount(X,v)}</div>`;
  h+=`<div class="ex-two"><div><h4>${T2('Your text','Twój tekst')} <small>${exWords(v)} ${T2('words','wyr.')}</small></h4><div class="reading-box ex-mine tc-raw"><p>${d.start}</p><p>${exEsc(v).replace(/\n/g,'<br>')||'…'}</p></div></div>
   <div><h4>${T2('Example answer','Przykładowa odpowiedź')} <small>${exWords(d.m.map(x=>x[0].replace(/<[^>]+>/g,' ')).join(' ').replace('XYZ',''))} ${T2('words','wyr.')}</small></h4><div class="reading-box ex-model"><p class="tc-raw">${d.start}</p>${d.m.map(([t,k])=>`<p>${k?`<i title="${T2('Point','Podpunkt')} ${k}">${k}</i>`:''}<span class="tc-raw">${t}</span></p>`).join('')}</div></div></div>`;
  return h+(exWords(v)?exSelfHtml(T):`<p class="ex-tip">${T2('You left this task empty, so it gets 0 points. Read the example and try again later.','Zadanie jest puste, więc daje 0 punktów. Przeczytaj przykład i spróbuj później.')}</p>`);}
function exCount(X,v){const n=exWords(v),[a,b]=X.words,ok=n>=a&&n<=b;return `<b>${n}</b> ${T2('words','wyr.')} · ${T2('goal','cel')}: ${a}–${b} ${ok?'✅':n>b?T2('· too long','· za długo'):''}`;}
function exWrote(id,el){EXS.a[id]=el.value;const T=exT(id),w=$('exWc');if(w){w.innerHTML=exCount(T.wr,el.value);const n=exWords(el.value);w.classList.toggle('ok',n>=T.wr.words[0]&&n<=T.wr.words[1]);}exTouch();}
const EX_LV={
 1:["No plan: the ideas jump around¦Brak planu, myśli przeskakują","Mostly clear, with some jumps¦W większości jasno, z kilkoma przeskokami","Clear, and the sentences are linked¦Jasno, zdania są ze sobą połączone"],
 2:["Only very simple words, often repeated¦Tylko bardzo proste słowa, często powtarzane","Simple words, with a few more precise ones¦Proste słowa i kilka dokładniejszych","A good range of words and structures¦Różne słowa i konstrukcje"],
 3:["Mistakes make it hard to understand¦Błędy utrudniają zrozumienie","Some mistakes, but the meaning is clear¦Trochę błędów, ale sens jest jasny","Few mistakes¦Mało błędów"]};
const EX_LV3=["Only very simple words, often repeated¦Tylko bardzo proste słowa, często powtarzane","Mostly simple words¦Głównie proste słowa","Some precise words and different structures¦Trochę dokładnych słów i różne konstrukcje","Many precise words and varied structures¦Dużo dokładnych słów i zróżnicowane konstrukcje"];
/* the content points follow the idea of the official scale: how many points are mentioned and how many are developed */
function exSelf(T){const s=EXS.self[T.id]||{},X=T.wr,n=T.d.p.length,v=EXS.a[T.id],full=[0,.5,1],low=exWords(v)<X.low;
  const pts=[...Array(n).keys()].map(i=>s['p'+i]),c=pts.every(x=>x!=null)?Math.floor(pts.reduce((a,x)=>a+full[x],0)/n*X.crit[0][1]+1e-9):null;
  const rest=[1,2,3].map(k=>low?0:s['c'+k]);const all=c!=null&&rest.every(x=>x!=null);
  return {c,rest,low,done:!exWords(v)||all,sum:exWords(v)?(c||0)+rest.reduce((a,x)=>a+(x||0),0):0};}
function exSelfHtml(T){const X=T.wr,s=EXS.self[T.id]||{},S=exSelf(T),v=EXS.a[T.id]||'',links=[...new Set((v.match(EX_LINK)||[]).map(x=>x.toLowerCase()))],n=exWords(v);
  const seg=(k,opts)=>`<div class="ex-segs" role="group">${opts.map((o,j)=>`<button class="seg ${s[k]===j?'on':''}" aria-pressed="${s[k]===j}" onclick="exMark('${T.id}','${k}',${j})">${o}</button>`).join('')}</div>`;
  return `<div class="ex-self" id="exSelf"><h3>✍️ ${T2('Mark your text','Oceń swój tekst')}</h3><p class="sub">${T2('Compare it with the example and be honest. A teacher or examiner may see it a little differently.','Porównaj tekst z przykładem i oceń go uczciwie. Nauczyciel lub egzaminator może ocenić go trochę inaczej.')}</p>
   <ul class="ex-quick"><li>${n>=X.words[0]&&n<=X.words[1]?'✅':'⚠️'} ${T2('Length','Długość')}: ${n} (${X.words[0]}–${X.words[1]})</li><li>${links.length>3?'✅':'⚠️'} ${T2('Linking words','Słowa łączące')}: ${links.length?`<span class="tc-raw">${links.join(', ')}</span>`:T2('none found','brak')}</li></ul>
   <h4>${gcL(X.crit[0][0])} <b>${S.c==null?'…':S.c} / ${X.crit[0][1]}</b></h4>
   ${T.d.p.map((p,i)=>`<div class="ex-srow"><span>${gcL(p)}</span>${seg('p'+i,[T2('Missing','Brak'),T2('Mentioned','Wspomniany'),T2('Developed','Rozwinięty')])}</div>`).join('')}
   ${S.low?`<p class="ex-tip">${T2(`Your text has fewer than ${X.low} words, so on the exam only the content gets points.`,`Tekst ma mniej niż ${X.low} wyrazów, więc na egzaminie punkty daje tylko treść.`)}</p>`:[1,2,3].map(k=>{const mx=X.crit[k][1],o=mx===3?EX_LV3:EX_LV[k];return `<h4>${gcL(X.crit[k][0])} <b>${s['c'+k]==null?'…':s['c'+k]} / ${mx}</b></h4><div class="ex-lvs">${o.map((t,j)=>`<button class="seg ${s['c'+k]===j?'on':''}" aria-pressed="${s['c'+k]===j}" onclick="exMark('${T.id}','c${k}',${j})"><b>${j}</b> ${gcL(t)}</button>`).join('')}</div>`;}).join('')}
   <p class="ex-sum">${T2('Together','Razem')}: <b>${S.sum} / ${T.pts}</b>${S.done?'':` <small>${T2('Mark every line to finish.','Oceń każdy wiersz, aby zakończyć.')}</small>`}</p></div>`;}
function exMark(id,k,j){const s=EXS.self[id]=EXS.self[id]||{};s[k]=j;const T=exT(id),b=$('exSelf');if(b){b.outerHTML=exSelfHtml(T);try{emojify($('exSelf'));}catch(e){}}
  if(exIsMock()){exSave();exResult();const r=$('exRes');if(r){r.outerHTML=exResHtml();try{emojify($('exRes'));}catch(e){}}}
  else{const S=exSelf(T);if(S.done){recordZoneStars(S.sum,T.pts);if(!EXS.done[id+'w']){EXS.done[id+'w']=1;exScore(S.sum,T.pts);}}}}

/* ---------- practice: one task on a page ---------- */
function exPractice(i){const z=zones[i],T=exT(z.task),done=EXS.done[T.id];
  return `<div class="ex">${exHead(T)}${exBody(T,done)}<div id="exMsg" aria-live="polite">${done&&!T.wr?exScoreLine(T):''}</div>
   <div class="ex-btns">${done?`<button class="btn secondary" onclick="exAgain('${T.id}')">🔁 ${T2('Do it again','Zrób jeszcze raz')}</button>`:`<button class="btn btn-gold" onclick="exCheck('${T.id}')">${T.wr?T2('Compare with an example','Porównaj z przykładem'):T2('Check my answers','Sprawdź odpowiedzi')}</button>`}</div>${navRow(true)}</div>`;}
const exScoreLine=T=>`<p class="ex-sum">${T2('Score','Wynik')}: <b>${exGot(T)} / ${T.pts}</b></p>`;
function exDraw(keep){const y=scrollY;setPanel(renderZone(current));if(keep)window.scrollTo(0,y);}
function exCheck(id){const T=exT(id);
  if(T.wr?exEmpty(T):exEmptyN([T])===T.items.length){$('exMsg').innerHTML=`<p class="ex-tip">${T.wr?T2('Write your text first.','Najpierw napisz swój tekst.'):T2('Answer at least one question first.','Najpierw odpowiedz przynajmniej na jedno pytanie.')}</p>`;return;}
  exStop();EXS.done[id]=1;
  if(!T.wr){const ok=exGot(T);recordZoneStars(ok,T.pts);if(!EXS.done[id+'s']){EXS.done[id+'s']=1;exScore(ok,T.pts);}}
  exDraw(!T.wr);if(T.wr)window.scrollTo({top:0});}
function exAgain(id){delete EXS.done[id];if(!exT(id).wr)Object.keys(EXS.a).forEach(k=>{if(k.startsWith(id+'.'))delete EXS.a[k];});Object.keys(EXS.ov).forEach(k=>{if(k.startsWith(id+'.'))delete EXS.ov[k];});delete EXS.self[id];exDraw();window.scrollTo({top:0});}
function exFlip(id,i){const k=id+'.'+i;if(EXS.ov[k])delete EXS.ov[k];else EXS.ov[k]=1;const T=exT(id);
  if(exIsMock()){exSave();exResult();}else{recordZoneStars(exGot(T),T.pts);if(_HL){const d=EXS.ov[k]?1:-1;_HL.ok+=d;_HL.bad-=d;}}exDraw(true);}

/* ---------- writing: how it is marked + useful phrases ---------- */
const EX_PHR=[
 ["Start and finish¦Początek i koniec",["How are you?¦Co u Ciebie?","I'm writing to tell you about…¦Piszę, żeby opowiedzieć Ci o…","Guess what!¦Nie uwierzysz!","I can't wait to hear from you.¦Nie mogę się doczekać odpowiedzi.","Write back soon!¦Odpisz szybko!"]],
 ["Tell a story¦Opowiadanie",["It all started when…¦Wszystko zaczęło się, gdy…","Suddenly…¦Nagle…","Luckily / Unfortunately…¦Na szczęście / Niestety…","In the end…¦W końcu…","While I was waiting, …¦Gdy czekałem/czekałam, …"]],
 ["Opinions and reasons¦Opinie i powody",["In my opinion, …¦Moim zdaniem…","I think it's worth it because…¦Myślę, że warto, bo…","What I liked most was…¦Najbardziej podobało mi się…","That's why…¦Dlatego…"]],
 ["Invite, suggest, advise¦Zaproszenie, propozycja, rada",["Would you like to come?¦Chcesz przyjechać?","How about going to…?¦A może pójdziemy do…?","Why don't we…?¦Może byśmy…?","If I were you, I'd…¦Na Twoim miejscu…","You should…¦Warto, żebyś…"]],
 ["Ask for something¦Prośby i pytania",["Could you help me with…?¦Czy możesz mi pomóc w…?","Can you give me some advice?¦Czy możesz mi coś poradzić?","What do you think about it?¦Co o tym myślisz?","Let me know if…¦Daj mi znać, czy…"]],
];
function exInfo(){const X=activeLesson.exam.X;
  return `<div class="ex">${zoneTag(gcUp('How it is marked'))}<h2 class="title">${T2('What do you get points for?','Za co są punkty?')}</h2><p class="sub">${T2(`${X.crit.reduce((a,c)=>a+c[1],0)} points in four groups`,`${X.crit.reduce((a,c)=>a+c[1],0)} punktów w czterech kategoriach`)}</p>
   <div class="ex-crit">${X.crit.map(([n,p],i)=>`<div><b>${p}</b><span><strong>${gcL(n)}</strong>${[T2('Write about every point and add details: who, when, why, how.','Napisz o każdym podpunkcie i dodaj szczegóły: kto, kiedy, dlaczego, jak.'),T2('One paragraph for each point. Join sentences with because, so, but, when.','Jeden akapit na każdy podpunkt. Łącz zdania słowami because, so, but, when.'),T2('Use precise words: exhausted instead of very tired.','Używaj dokładnych słów: exhausted zamiast very tired.'),T2('Leave three minutes to check tenses, he/she + s, and articles.','Zostaw trzy minuty na sprawdzenie czasów, końcówki -s i przedimków.')][i]}</span></div>`).join('')}</div>
   <p class="ex-tip">${T2(`Write ${X.words[0]} to ${X.words[1]} words. With fewer than ${X.low} words, only the content gets points.`,`Napisz od ${X.words[0]} do ${X.words[1]} wyrazów. Przy mniej niż ${X.low} wyrazach punkty daje tylko treść.`)}</p>
   <h3 class="ex-h3">${T2('Useful phrases','Przydatne zwroty')}</h3><div class="ex-phr">${EX_PHR.map(([t,ps])=>`<div class="reading-box"><h4>${gcL(t)}</h4>${ps.map(p=>{const [a,b]=p.split('¦');return `<p><b class="tc-raw">${a}</b><small class="tc-raw">${b}</small></p>`;}).join('')}</div>`).join('')}</div>${navRow(true)}</div>`;}

/* ---------- the mock test ---------- */
const exClock=()=>{const s=Math.max(0,Math.ceil(EXS.left)),h=Math.floor(s/3600);return (h?h+':':'')+String(Math.floor(s%3600/60)).padStart(h?2:1,'0')+':'+String(s%60).padStart(2,'0');};
function exMock(i){const E=activeLesson.exam,X=E.X,all=exTasks(),max=all.reduce((a,t)=>a+t.pts,0);
  if(EXS.ph==='intro')return `<div class="ex">${zoneTag(gcUp('Mock test'))}<h2 class="title">${gcL(X.name)}: ${T2('mock test','próbny egzamin')} ${E.paper[1]}</h2><p class="sub">${all.length} ${T2('tasks','zadań')} · ${max} ${T2('points','punktów')} · ${X.min} ${T2('minutes','minut')}</p>
    <div class="ex-crit">${X.parts.map(([p,n,e])=>`<div><b>${all.filter(t=>t.part===p).reduce((a,t)=>a+t.pts,0)}</b><span><strong>${gcL(n)} ${e}</strong>${T2('Tasks','Zadania')}: ${all.filter(t=>t.part===p).map(t=>t.n).join(', ')}</span></div>`).join('')}</div>
    <ul class="ex-rules"><li>${T2('You see the answers only at the end.','Odpowiedzi widać dopiero na końcu.')}</li><li>${T2('You can play every recording twice, like on the exam.','Każde nagranie można odtworzyć dwa razy, tak jak na egzaminie.')}</li><li>${T2('Your answers are saved on this device. When you close the test, the clock stops and you can come back later.','Odpowiedzi zapisują się na tym urządzeniu. Po zamknięciu testu zegar staje i można wrócić później.')}</li></ul>
    <div class="nav-row"><button class="btn secondary" onclick="go(current-1)">← ${T2('Back','Wstecz')}</button><button class="btn btn-gold" onclick="exStart()">${T2('Start the test','Zacznij test')} ⏱️</button></div></div>`;
  const done=EXS.ph==='done',P=X.parts[EXS.part],Ts=all.filter(t=>t.part===P[0]);
  const tabs=`<div class="ex-tabs" role="tablist">${X.parts.map(([p,n,e],k)=>`<button role="tab" aria-selected="${k===EXS.part}" class="ex-tab ${k===EXS.part?'on':''}" onclick="exPart(${k})"><span>${e}</span><b>${gcL(n)}</b><small id="exN${k}">${exTabNote(X,k)}</small></button>`).join('')}</div>`;
  const last=EXS.part===X.parts.length-1;
  return `<div class="ex ex-mock">${done?exResHtml():''}<div class="ex-bar" id="exBar">${done?`<h3 class="ex-h3">${T2('Your answers','Twoje odpowiedzi')}</h3>`:`<b class="ex-clock" id="exClock" role="timer">⏱️ <span id="exTime">${exClock()}</span></b><button class="btn btn-gold ex-end" onclick="exAsk()">${T2('Finish the test','Zakończ test')}</button>`}${tabs}</div><div id="exAsk" aria-live="assertive"></div>
   ${Ts.map(T=>`<section class="ex-task">${exHead(T,1)}${exBody(T,done)}${done&&!T.wr?exScoreLine(T):''}</section>`).join('')}
   <div class="nav-row">${EXS.part?`<button class="btn secondary" onclick="exPart(${EXS.part-1})">← ${gcL(X.parts[EXS.part-1][1])}</button>`:'<div></div>'}${!last?`<button class="btn btn-gold" onclick="exPart(${EXS.part+1})">${gcL(X.parts[EXS.part+1][1])} →</button>`:done?`<button class="btn btn-gold" onclick="go(current+1)">${T2('Finish','Zakończ')} →</button>`:`<button class="btn btn-gold" onclick="exAsk()">${T2('Finish the test','Zakończ test')}</button>`}</div></div>`;}
function exTabNote(X,k){const Ts=exTasks().filter(t=>t.part===X.parts[k][0]);if(EXS.ph==='done'){const p=exPartPts(Ts);return `${p[2]?p[0]:'?'}/${p[1]}`;}
  const n=exEmptyN(Ts);return n?T2(`${n} left`,`zostało ${n}`):'✓';}
function exPaintCount(){if(EXS.ph!=='run')return;const X=activeLesson.exam.X,b=$('exN'+EXS.part);if(b)b.textContent=exTabNote(X,EXS.part);}
function exPart(k){exStop();EXS.part=k;exSave();exDraw();const b=$('exBar');if(b)window.scrollTo({top:Math.max(0,b.getBoundingClientRect().top+scrollY-10)});}
function exStart(){EXS=Object.assign(exFresh(),{ph:'run',left:activeLesson.exam.X.min*60});exSave();exDraw();window.scrollTo({top:0});exTickOn();}
/* only time with the test open counts; a sleeping phone or a hidden tab doesn't use it up */
function exTickOn(){clearInterval(EX_TICK);EX_LAST=Date.now();EX_TICK=setInterval(()=>{const now=Date.now(),d=Math.min(3,(now-EX_LAST)/1000);EX_LAST=now;
  if(!exIsMock()||EXS.ph!=='run'){clearInterval(EX_TICK);return;}if(!zones[current]||zones[current].type!=='exmock')return;
  EXS.left-=d;if(EXS.left<=0){EXS.left=0;exEnd(true);return;}const c=$('exTime');if(c)c.textContent=exClock();const b=$('exClock');if(b)b.classList.toggle('late',EXS.left<600);
  if(Math.floor(EXS.left)%5===0)exSave();},1000);}
function exAsk(){const n=exEmptyN(exTasks());if(!n){exEnd();return;}const b=$('exAsk');
  b.innerHTML=`<div class="ex-ask"><p>${T2(`Answers still empty: ${n}. Finish anyway?`,`Puste odpowiedzi: ${n}. Zakończyć mimo to?`)}</p><div><button class="btn secondary" onclick="$('exAsk').innerHTML=''">${T2('Keep going','Pracuję dalej')}</button><button class="btn btn-gold" onclick="exEnd()">${T2('Finish','Zakończ')}</button></div></div>`;b.scrollIntoView({block:'center',behavior:'smooth'});}
function exEnd(time){exStop();clearInterval(EX_TICK);EXS.ph='done';EXS.part=0;EXS.time=time?1:0;exSave();const R=exResult();if(R.got>0)addScore(R.got*4);exResult();exDraw();window.scrollTo({top:0});if(R.got/R.max>=.8)try{burstConfetti();sfxBigWin();}catch(e){}}
/* [points, out of, everything marked?] */
function exPartPts(Ts){let g=0,m=0,ok=true;Ts.forEach(T=>{m+=T.pts;if(T.wr){const S=exSelf(T);g+=S.sum;if(!S.done)ok=false;}else g+=exGot(T);});return [g,m,ok];}
/* the result so far, written to the learning log and the lesson's coins; until the text is marked it counts without it */
function exResult(){const all=exTasks(),A=exPartPts(all),auto=exPartPts(all.filter(t=>!t.wr)),R=A[2]?{got:A[0],max:A[1],full:true}:{got:auto[0],max:auto[1],full:false};
  if(_HL){_HL.ok=R.got;_HL.bad=R.max-R.got;}recordZoneStars(R.got,R.max);
  try{_histSave('L',lessonStarsNow(),Math.round(100*R.got/R.max),[]);if(typeof TL!=='undefined'&&TL.stu)tlDone();}catch(e){console.warn('exam',e);}return R;}
function exResHtml(){const E=activeLesson.exam,X=E.X,R=(()=>{const all=exTasks(),A=exPartPts(all),a=exPartPts(all.filter(t=>!t.wr));return A[2]?{got:A[0],max:A[1],full:true}:{got:a[0],max:a[1]};})(),p=Math.round(100*R.got/R.max);
  const rows=X.parts.map(([k,n,e])=>{const r=exPartPts(exTasks().filter(t=>t.part===k));return {k,n,e,g:r[0],m:r[1],ok:r[2],p:Math.round(100*r[0]/r[1])};}),weak=rows.filter(r=>r.ok).sort((a,b)=>a.p-b.p)[0];
  const pass=X.pass&&R.full?(R.got>=X.pass?`✅ ${T2(`This would be a pass: you need ${X.pass} points (30%).`,`Taki wynik zdaje maturę: potrzeba ${X.pass} punktów (30%).`)}`:`${T2(`You need ${X.pass} points (30%) to pass. You are ${X.pass-R.got} short.`,`Do zdania potrzeba ${X.pass} punktów (30%). Brakuje jeszcze: ${X.pass-R.got}.`)}`):'';
  return `<div class="ex-res" id="exRes">${zoneTag(T2('YOUR RESULT','TWÓJ WYNIK'))}${EXS.time?`<p class="sub">⏰ ${T2('Time is up.','Czas minął.')}</p>`:''}<div class="ex-big"><b>${p}%</b><span>${R.got} / ${R.max} ${T2('points','pkt')}${R.full?'':`<small>${T2('without the writing task','bez wypowiedzi pisemnej')}</small>`}</span></div>
   ${pass?`<p class="ex-pass">${pass}</p>`:''}${R.full?'':`<p class="ex-tip">${T2('Mark your text in the Writing part to see the full result.','Oceń swój tekst w części Wypowiedź pisemna, aby zobaczyć pełny wynik.')} <button class="seg" onclick="exPart(${X.parts.length-1})">✍️ ${T2('Mark it now','Oceń teraz')}</button></p>`}
   <div class="ex-rows">${rows.map(r=>`<div><span>${r.e} ${gcL(r.n)}</span><i><em style="width:${r.ok?r.p:0}%"></em></i><b>${r.ok?r.g:'?'} / ${r.m}</b></div>`).join('')}</div>
   <div class="ex-btns">${weak&&weak.p<90?`<button class="btn btn-gold" onclick="exLeave('ex-${X.id}-${weak.k}')">${T2('Practise','Poćwicz')}: ${gcL(weak.n)} →</button>`:''}<button class="btn secondary" onclick="exRestart()">🔁 ${T2('Take the test again','Rozwiąż test jeszcze raz')}</button></div></div>`;}
/* a new attempt is a new entry in the learning log */
function exRestart(){EXS=exFresh();exSave();if(_HL){_HL.key=null;_HL.ok=_HL.bad=0;_HL.s0=todayRec().s||0;}exDraw();window.scrollTo({top:0});}
function exLeave(id){showCourse();openLesson(id);}

/* ---------- lessons ---------- */
const EX_BY={};
Object.values(EXAMS).forEach(X=>{
  const unit={id:'ex-'+X.id,track:'adults',level:X.lv,topic:'Exam prep',title:X.name.split('¦')[0],badge:'Exam prep',extra:true,lessons:[]};X.lessons=unit.lessons;
  const add=(id,E,zs,e)=>{const l={id:'ex-'+X.id+'-'+id,exam:Object.assign({X,id},E),lv:{track:'adults',level:X.lv},bonus_lesson:true,num:'',title:'',emoji:e,zones:zs,bonus:null,unit};unit.lessons.push(l);EX_BY[l.id]=l;};
  X.parts.forEach(([p,n,e])=>{const rows=X.tasks.map((r,i)=>[r,i+1]).filter(([r])=>r[1]===p);
    const tasks=p==='W'?X.data.P[rows[0][0][0]].map((d,i)=>Object.assign(exWrite(X,rows[0][0],rows[0][1],d),{id:'w'+i})):rows.map(([r,k])=>exTask(X,'P',r,k));
    add(p,{part:n,tasks},[...(p==='W'?[{type:'exinfo',label:'How it is marked'}]:[]),...tasks.map(T=>({type:'ext',label:T.label,task:T.id}))],e);});
  ['M1','M2'].forEach(m=>add(m,{mock:true,paper:m,tasks:exPaper(X,m)},[{type:'exmock',label:'Mock test'}],'📝'));
});
const exTitle=l=>{const E=l.exam;return E.mock?`${T2('Mock test','Próbny egzamin')} ${E.paper[1]}`:gcL(E.part);};
function exNames(){Object.values(EX_BY).forEach(l=>{const E=l.exam;l.title=gcL(E.X.name)+': '+exTitle(l);
  l.intro=E.mock?T2(`A full test in the format of the exam: ${E.X.min} minutes, then your result and the reason for every answer.`,`Cały test w formacie egzaminu: ${E.X.min} minut, a potem wynik i wyjaśnienie każdej odpowiedzi.`):E.id==='W'?T2('See what you get points for, write two texts and compare them with examples.','Zobacz, za co są punkty, napisz dwa teksty i porównaj je z przykładami.'):T2('Every type of task from this part of the exam. Check each one and read why.','Wszystkie typy zadań z tej części egzaminu. Sprawdź każde i przeczytaj wyjaśnienia.');});}
exNames();
GRADED.add('ext');GRADED.add('exmock');
(function(){
  const _rz=renderZone;renderZone=function(i){const z=zones[i];if(z){if(z.type==='ext')return exPractice(i);if(z.type==='exinfo')return exInfo();if(z.type==='exmock')return exMock(i);}return _rz.apply(this,arguments);};
  const _zt=zoneTasks;zoneTasks=function(z){if(z.type==='exinfo')return 10;if(z.type==='exmock')return Math.round((activeLesson&&activeLesson.exam?activeLesson.exam.X.min:115)*60/11);
    if(z.type==='ext'){const l=Object.values(EX_BY).find(l=>l.zones.some(x=>x.task===z.task&&x.label===z.label)),T=l&&l.exam.tasks.find(t=>t.id===z.task);return !T?5:T.wr?(T.wr.id==='e8'?82:120):T.items.length*2+(T.text||T.cards?6:0)+(T.items.some(x=>x.rec)?T.items.length*2:T.rec?6:0);}return _zt(z);};
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return EX_BY[id]?true:_lu(id);};
  const _ol=openLesson;openLesson=function(id){const l=typeof id==='object'?id:EX_BY[id];exStop();clearInterval(EX_TICK);
    if(!l||!l.exam)return _ol.apply(this,arguments);
    exNames();EXS=exFresh();const r=_ol.call(this,l);
    if(activeLesson===l){bonusShown=true;exLoad();$('timerPill').textContent=T2('Exam prep','Egzaminy')+' · '+l.lv.level;document.body.classList.add('in-exam');
      if(EXS.ph!=='intro'){go(1);if(EXS.ph==='run')setTimeout(()=>_comboToastText(T2('💾 Welcome back, your answers are here','💾 Twoje odpowiedzi czekają')),300);}if(EXS.ph==='run')exTickOn();}
    return r;};
  const _go=go;go=function(){exStop();return _go.apply(this,arguments);};
  /* leaving goes back to the exam page and never changes the learner's level or what is unlocked */
  const _sc=showCourse;showCourse=function(){const l=activeLesson,E=l&&l.exam;exStop();clearInterval(EX_TICK);if(E&&E.mock&&EXS.ph==='run')exSave();document.body.classList.remove('in-exam');
    if(!E)return _sc.apply(this,arguments);
    const keep=JSON.stringify([C.profile||null,C.placed||{}]);const r=_sc.apply(this,arguments);[C.profile,C.placed]=JSON.parse(keep);saveProgress();
    if(VIEW.track!=='class'){VIEW={track:'exam/'+E.X.id,level:null};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();}return r;};
  const _rw=rLessonWelcome;rLessonWelcome=function(){let h=_rw.apply(this,arguments);if(activeLesson&&activeLesson.exam)h=h.replace('BONUS LESSON',T2('EXAM PREP','EGZAMINY'));return h;};
  const _fin=rLessonFinish;rLessonFinish=function(){const l=activeLesson,E=l&&l.exam;let h=_fin.apply(this,arguments);if(!E)return h;
    const ls=E.X.lessons,n=ls[ls.indexOf(l)+1];
    h=h.replace(/<p class="sub">You finished <b>[^<]*<\/b>[^]*?<\/p>/,`<p class="sub">${T2('You finished','Ukończono')} <b>${l.title}</b></p>`).replace('🗺️ Back to course','🎯 '+T2('Back to exam prep','Wróć do egzaminów'));
    if(n)h=h.replace(/(<button class="btn secondary" onclick="showCourse\(\)">[^<]*<\/button>)/,`$1<button class="btn btn-gold" onclick="exLeave('${n.id}')">${T2('Next','Dalej')}: ${exTitle(n)} →</button>`);return h;};
  const _sl=setLang;setLang=function(){LANG=arguments[0];exNames();return _sl.apply(this,arguments);};
})();

/* ---------- pages ---------- */
const exDays=X=>{const d=Math.ceil((new Date(X.date+'T09:00:00')-Date.now())/864e5);return d>0?d:0;};
function exWhen(X){const n=exDays(X);if(!n)return '';const d=new Date(X.date+'T09:00:00').toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB',{day:'numeric',month:'long',year:'numeric'});return `📅 ${d} · ${T2(n===1?'1 day left':n+' days left',n===1?'został 1 dzień':'zostało dni: '+n)}`;}
const exLast=id=>histList().filter(e=>e.l===id).pop();
function exRow(l){const E=l.exam,X=E.X,lock=typeof needsPremium==='function'&&needsPremium(l),r=C.lessons[l.id];let note;
  if(E.mock){let s=null;try{s=JSON.parse(localStorage.getItem('exm::'+l.id)||'null');}catch(e){}const h=exLast(l.id);
    note=s&&s.ph==='run'?`⏸️ ${T2('In progress, time left','Rozpoczęty, zostało')}: ${Math.ceil(s.left/60)} min`:h&&h.p!=null?`${T2('Last result','Ostatni wynik')}: ${h.p}%`:`${E.tasks.reduce((a,t)=>a+t.pts,0)} ${T2('points','pkt')} · ${X.min} min`;}
  else note=E.id==='W'?T2('2 texts, examples and phrases','2 teksty, przykłady i zwroty'):`${T2('Tasks','Zadania')}: ${E.tasks.length} · ${T2('questions','pytania')}: ${E.tasks.reduce((a,t)=>a+t.items.length,0)}`;
  return `<button class="gc-row ${r&&r.done?'done':''}" onclick="openLesson('${l.id}')"><span class="gc-e">${l.emoji}</span><span class="gc-n"><b>${exTitle(l)}</b><small>${note}</small></span>${r&&r.done?`<span class="gc-coins" title="${r.stars}/3">${coinRow(r.stars,18)}</span>`:''}${lock?'<span class="lvl-pill">⭐ Premium</span>':''}</button>`;}
function exHome(){return `<div class="panel gc-hero">${zoneTag(T2('EXAM PREP','EGZAMINY'))}<h2 class="title">${T2('Get ready for your exam','Przygotuj się do egzaminu')} 🎯</h2><p class="sub">${T2('Practise every type of task, then take a full mock test with a clock.','Przećwicz każdy typ zadania, a potem rozwiąż cały próbny egzamin na czas.')}</p></div>
  <div class="ex-pick">${Object.values(EXAMS).map(X=>{const d=X.lessons.filter(l=>lessonDone(l.id)).length;return `<button class="ex-card" onclick="nav('exam/${X.id}')"><span class="ex-ce">${X.e}</span><b>${gcL(X.name)}</b><span>${gcL(X.sub)}</span>${exWhen(X)?`<small>${exWhen(X)}</small>`:''}<em>${T2(`${d} of ${X.lessons.length} done`,`Ukończone: ${d} z ${X.lessons.length}`)} →</em></button>`;}).join('')}</div>`;}
function exPage(X){const P=X.tasks.reduce((a,r)=>a+r[2],0);
  return `<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 ${T2('Home','Start')}</a><span>›</span><a href="#" onclick="nav('exam');return false;">🎯 ${T2('Exam prep','Egzaminy')}</a><span>›</span><b>${gcL(X.name)}</b></div>
  <div class="panel gc-hero">${zoneTag(T2('LEVEL','POZIOM')+' '+X.lv)}<h2 class="title">${gcL(X.name)} ${X.e}</h2><p class="sub">${gcL(X.sub)}</p>
   <div class="ex-facts"><div><b>${X.tasks.length}</b><span>${T2('tasks','zadań')}</span></div><div><b>${P}</b><span>${T2('points','punktów')}</span></div><div><b>${X.min}</b><span>${T2('minutes','minut')}</span></div>${exDays(X)?`<div class="ex-cd"><b>${exDays(X)}</b><span>${T2('days left','dni do egzaminu')}</span></div>`:''}</div>${exWhen(X)?`<p class="track-meta">${exWhen(X).split(' · ')[0]}, 9:00</p>`:''}</div>
  <section class="gc-group"><h3>🎯 ${T2('Practice by part','Ćwiczenia według części')}</h3><div class="gc-list">${X.lessons.filter(l=>!l.exam.mock).map(exRow).join('')}</div></section>
  <section class="gc-group"><h3>⏱️ ${T2('Mock tests','Próbne egzaminy')}</h3><div class="gc-list">${X.lessons.filter(l=>l.exam.mock).map(exRow).join('')}</div></section>
  <section class="gc-group"><h3>📋 ${T2('What is in the exam?','Co jest na egzaminie?')}</h3><div class="panel ex-what"><div class="gc-tw"><table class="gc-t"><tr><th>${T2('Part','Część')}</th><th>${T2('Tasks','Zadania')}</th><th>${T2('Points','Punkty')}</th></tr>${X.parts.map(([p,n,e])=>{const r=X.tasks.map((t,i)=>[t,i+1]).filter(([t])=>t[1]===p);return `<tr><td>${e} ${gcL(n)}</td><td>${r.map(([t,i])=>`${i}. ${LANG==='pl'?PL_UI[t[3]]||t[3]:t[3]}`).join('<br>')}</td><td><b>${r.reduce((a,[t])=>a+t[2],0)}</b></td></tr>`;}).join('')}</table></div>
   <p class="gc-src">${T2('All tasks were written for Leogrow in the format of the exam. They are not official CKE papers. The number of tasks and points can change a little from year to year, so check the official information at cke.gov.pl before the exam.','Wszystkie zadania powstały dla Leogrow w formacie egzaminu. To nie są oficjalne arkusze CKE. Liczba zadań i punktów może się trochę zmieniać co roku, więc przed egzaminem sprawdź oficjalne informacje na cke.gov.pl.')}${X.id==='mp'?' '+T2('The matura also has a spoken part, which is not here yet.','Matura ma też część ustną, której tu jeszcze nie ma.'):''}</p></div></section>`;}
(function(){
  const _rc=renderCourse;renderCourse=function(){const m=VIEW&&/^exam(?:\/(.+))?$/.exec(VIEW.track||'');
    if(!m){const r=_rc.apply(this,arguments);try{exHomeLink();}catch(e){console.warn('exam',e);}return r;}
    if(typeof PT!=='undefined')PT=null;const X=m[1]&&EXAMS[m[1]];if(m[1]&&!X)VIEW.track='exam';
    document.body.classList.remove('mh-on','biz','biz-page');document.body.classList.add('adult');
    $('courseView').innerHTML=courseShell(testerBar()+`<div class="gc-page ex-page">${X?exPage(X):exHome()}</div>`);
    try{emojify($('courseView'));}catch(e){}try{if(LANG==='pl')applyLang($('courseView'));}catch(e){}};
  const _sn=sideNav;sideNav=function(){let h=_sn.apply(this,arguments);if(!gcAdult())return h;
    const it=`<a href="#" class="sn-item ex-sn ${VIEW&&/^exam/.test(VIEW.track||'')?'on':''}" onclick="PT=null;nav('exam');return false;"><span>🎯</span><b>${T2('Exam prep','Egzaminy')}</b></a>`;
    const g=h.indexOf('gc-sn'),k=h.indexOf('</a>',g<0?0:g);return k>-1?h.slice(0,k+4)+it+h.slice(k+4):h;};
})();
/* phones: one more round shortcut on the home page */
function exHomeLink(){if(!gcAdult()||VIEW.track)return;const d=document.querySelector('#courseView .mh-dock');if(!d||d.querySelector('.ex-tile'))return;
  const g=d.querySelector('.gc-tile'),b=`<button class="mh-tile ex-tile" onclick="nav('exam')"><span class="mh-ic">🎯</span><small>${T2('Exams','Egzaminy')}</small></button>`;
  if(g)g.insertAdjacentHTML('afterend',b);else d.insertAdjacentHTML('afterbegin',b);
  d.style.setProperty('--n',d.children.length);d.classList.toggle('gc-two',d.children.length>6);}
