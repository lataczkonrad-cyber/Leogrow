/* =====================================================================
   EXAM PREP (Teens & Adults): egzamin ósmoklasisty and matura (podstawowa and rozszerzona).
   Content: exam_data_e8.js, exam_data_mp.js, exam_data_mr.js (original tasks in the format of the official papers).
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
 mr:{id:'mr',lv:'B2',min:150,date:'2027-05-07',e:'🏅',data:EX_MR,words:[200,250],low:160,abc:4,
  name:"Matura, extended level¦Matura rozszerzona",sub:"The extended written exam in English, level B2¦Rozszerzony egzamin pisemny z angielskiego, poziom B2",
  crit:[["Following the task¦Zgodność z poleceniem",5],["Order and logic¦Spójność i logika",2],["Range of language¦Zakres środków językowych",3],["Correct language¦Poprawność językowa",3]],
  tips:["Do everything the task asks for and keep to the form: an essay needs a thesis, an article needs a title.¦Zrealizuj wszystkie części polecenia i trzymaj się formy: rozprawka ma tezę, a artykuł tytuł.","One idea in each paragraph. Link them with furthermore, however, as a result.¦Jedna myśl w każdym akapicie. Łącz je wyrażeniami furthermore, however, as a result.","Use B2 structures: conditionals, the passive, participles, and precise words.¦Używaj konstrukcji z poziomu B2: trybów warunkowych, strony biernej, imiesłowów, oraz dokładnych słów.","Leave five minutes to check tenses, he/she + s, articles and spelling.¦Zostaw pięć minut na sprawdzenie czasów, końcówek czasowników, przedimków i pisowni."],
  parts:[["L","Listening¦Rozumienie ze słuchu","🎧"],["R","Reading¦Rozumienie tekstów","📖"],["G","Grammar and vocabulary¦Środki językowe","🧩"],["W","Writing¦Wypowiedź pisemna","✍️"]],
  tasks:[
   ["t1","L",6,"Three recordings","You will hear three recordings. Choose the right answer to each question.¦Usłyszysz trzy nagrania. Do każdego pytania wybierz właściwą odpowiedź."],
   ["t2","L",5,"Who says it?","You will hear five people. Match a sentence to each of them. One sentence is extra.¦Usłyszysz pięć osób. Do każdej wypowiedzi dopasuj zdanie. Jedno zdanie jest dodatkowe."],
   ["t3","L",4,"Complete the note","Listen and complete the notes in English.¦Posłuchaj nagrania i uzupełnij notatkę po angielsku."],
   ["t4","R",5,"Which paragraph?","Read the text and match a paragraph to each question. One paragraph answers two questions.¦Przeczytaj tekst i do każdego pytania dopasuj właściwą część. W jednej części są odpowiedzi na dwa pytania."],
   ["t5","R",5,"Missing sentences","Five sentences are missing from the text. Choose the right one for each gap. One sentence is extra.¦Z tekstu usunięto pięć zdań. Dopasuj zdanie do każdej luki. Jedno zdanie jest dodatkowe."],
   ["t6","R",8,"Two longer texts","Read text 1 and choose the right answers. Then read text 2 and complete the summary.¦Przeczytaj tekst 1 i wybierz właściwe odpowiedzi. Potem przeczytaj tekst 2 i uzupełnij streszczenie."],
   ["t7","G",6,"Choose the missing words","Choose the right words for each gap.¦Do każdej luki wybierz właściwe wyrazy."],
   ["t8","G",4,"Make a new word","Change the word in brackets so that it fits the gap. Write one word. The spelling must be correct.¦Przekształć wyraz podany w nawiasie tak, aby pasował do luki. Wpisz jeden wyraz. Pisownia musi być poprawna."],
   ["t9","G",4,"Complete the sentences","Write up to five words in each gap. Use the words in brackets in the right form and keep their order. If there is a word in capitals, make the second sentence mean the same and don't change that word.¦W każdą lukę wpisz najwyżej pięć wyrazów. Użyj wyrazów z nawiasu w odpowiedniej formie i zachowaj ich kolejność. Jeśli podano wyraz wielkimi literami, drugie zdanie ma znaczyć to samo, a tego wyrazu nie zmieniaj."],
   ["t10","W",13,"Essay, article or letter","Write 200 to 250 words in English in the form you are asked for.¦Napisz po angielsku od 200 do 250 wyrazów w formie podanej w poleceniu."],
  ]},
};
Object.assign(PL_UI,{"Which paragraph?":"Która część tekstu?","Two longer texts":"Dwa dłuższe teksty","Choose the missing words":"Wybierz brakujące wyrazy","Make a new word":"Słowotwórstwo","Complete the sentences":"Uzupełnij zdania","Essay, article or letter":"Rozprawka, artykuł lub list","Short recordings":"Krótkie nagrania","Who says it?":"Kto to mówi?","What do you answer?":"Co odpowiesz?","Complete the note":"Uzupełnij notatkę","What do you say in this situation?":"Co powiesz w tej sytuacji?","Finish the dialogue":"Dokończ dialog","Headings":"Nagłówki","Missing sentences":"Brakujące zdania","Three texts, four questions":"Trzy teksty, cztery pytania","Notes in Polish":"Notatka po polsku","Words in a text":"Wyrazy w tekście","Choose the translation":"Wybierz tłumaczenie","Put it in the right form":"Wpisz właściwą formę","E-mail or blog post":"E-mail lub wpis na blogu","Three recordings":"Trzy nagrania","Four texts and a message":"Cztery teksty i wiadomość","A longer story":"Dłuższy tekst","Short dialogues":"Krótkie dialogi","Same meaning":"To samo znaczenie","Words in the right form":"Wyrazy we właściwej formie","Mock test":"Próbny egzamin","How it is marked":"Jak to jest oceniane"});
EXAMS.e8.tasks[4][3]="What do you say in this situation?";

/* ---------- turning the data into tasks: every task has items (= points) and the page mixes the options the same way each time ---------- */
const EX_AZ='ABCDEFGHIJKLM';
function exMix(n,seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const a=[...Array(n).keys()];
  for(let i=n-1;i>0;i--){h=(Math.imul(h^(h>>>13),1274126177)+i)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const exLines=r=>r.map(s=>({v:s[0],t:s.slice(3)}));
function exGaps(text){const g=[];return {html:text.replace(/\[([^\]]+)\]/g,(m,a)=>{g.push(a);return `{{${g.length-1}}}`;}),g};}
function exTask(X,paper,row,n){
  const [id,part,pts,label,ins]=row,d=X.data[paper][id],seed=X.id+paper+id,T={id,part,label,ins,n,items:[],d};
  const mc=(s,i,rec)=>{const f=s.split('|'),o=f.slice(1,-1),mx=exMix(o.length,seed+i);T.items.push({k:'c',q:f[0],o:mx.map(j=>o[j]),a:mx.indexOf(0),w:f[f.length-1],rec});};
  const list=(L,count,w,get)=>{const mx=exMix(L.length,seed);T.L=mx.map(j=>L[j]);for(let i=0;i<count;i++)T.items.push(Object.assign({k:'s',a:mx.indexOf(i),w:w[i]},get?get(i):{}));};
  const key=X.id+'.'+id;
  if(key==='e8.t1')d.forEach((x,i)=>mc(x.q,i,exLines(x.r)));
  else if(key==='e8.t2'||key==='e8.t3'||key==='mp.t1'||key==='mr.t2'){T.lead=d.lead;list(d.L,d.r.length,d.w,i=>({rec:exLines(d.r[i])}));}
  else if(key==='mp.t2'||key==='mr.t1')d.forEach((x,i)=>x.qs.forEach((q,j)=>mc(q,i+'-'+j,j?null:exLines(x.r))));
  else if(key==='e8.t4'||key==='mp.t3'||key==='mr.t3'){if(d.ins)T.ins=d.ins;T.rec=exLines(d.r);const g=exGaps(d.text);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1}));}
  else if(key==='e8.t5'||key==='e8.t12'||key==='mp.t8'||key==='mp.t9')d.forEach((s,i)=>mc(s,i));
  else if(key==='e8.t6'||key==='e8.t13')d.forEach(s=>{const f=s.split('|');T.items.push({k:'x',q:f[0],a:f[1],w:f[2]});});
  else if(key==='mp.t11')d.forEach(s=>{const f=s.split('|');T.items.push({k:'x',first:f[0],key:f[1],q:f[2],a:f[3],w:f[4]});});
  else if(key==='e8.t7'||key==='mp.t4'){T.title=d.title;list(d.L,d.p.length,d.w,i=>({para:d.p[i]}));}
  else if(key==='e8.t8'||key==='mp.t7'||key==='mr.t5'||key==='e8.t11'){T.title=d.title;T.text=d.text.replace(/\[(\d)\]/g,(m,k)=>`{{${k-1}}}`);list(d.L,d.w.length,d.w);T.words=key==='e8.t11';}
  else if(key==='e8.t9'){T.cards=d.texts.map((x,i)=>['ABC'[i]+'. '+x[0],x[1]]);T.letters=3;d.items.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:f[0],a:+f[1],w:f[2]});});}
  else if(key==='e8.t10'){T.title=d.title;T.text=d.text;const g=exGaps(d.note);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1,pl:1}));}
  else if(key==='mr.t4'){T.title=d.title;T.lead=d.lead;T.cards=d.texts;T.letters=4;d.items.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:'… '+f[0],a:+f[1],w:f[2]});});}
  else if(key==='mr.t6'){T.title=d.a.title;T.text=d.a.p.map(p=>`<p>${p}</p>`).join('');d.a.qs.forEach((s,i)=>mc(s,i));T.title2=d.b.title;T.text2=d.b.p.map(p=>`<p>${p}</p>`).join('');T.noteIns=d.b.sumi;
    const g=exGaps(d.b.sum),n0=T.items.length;T.note=g.html.replace(/\{\{(\d+)\}\}/g,(m,k)=>`{{${+k+n0}}}`);g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.b.w[i],open:1}));}
  else if(key==='mr.t7'){T.title=d.title;T.text=d.text.replace(/\[(\d)\]/g,(m,k)=>`{{${k-1}}}`);d.g.forEach((s,i)=>mc('|'+s,i));}
  else if(key==='mr.t8'){T.title=d.title;const g=exGaps(d.text.replace(/\(([A-Z]+)\)/g,'<b class="ex-w">($1)</b>'));T.text=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i]}));}
  else if(key==='mr.t9')d.forEach(s=>{const f=s.split('|');T.items.push(f.length>3?{k:'x',first:f[0],key:f[1],q:f[2],a:f[3],w:f[4]}:{k:'x',q:f[0],a:f[1],w:f[2]});});
  else if(key==='mp.t5'){T.cards=d.texts;T.letters=4;d.items.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:f[0],a:+f[1],w:f[2]});});
    const g=exGaps(d.msg),n0=T.items.length;T.note=g.html.replace(/\{\{(\d+)\}\}/g,(m,k)=>`{{${+k+n0}}}`);T.noteIns=d.msgi;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1}));}
  else if(key==='mp.t6'){T.title=d.title;T.text=d.p.map(p=>`<p>${p}</p>`).join('');d.qs.forEach((s,i)=>mc(s,i));}
  else if(key==='mp.t10'){T.title=d.title;T.box=d.box;const g=exGaps(d.text);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i]}));}
  T.pts=T.items.length||pts;
  return T;
}
/* a writing task */
const exWrite=(X,row,n,d)=>({id:row[0],part:'W',label:row[3],ins:row[4],n,items:[],pts:row[2],alts:Array.isArray(d)?d:null,get d(){return this.alts?this.alts[(EXS.ch&&EXS.ch[this.id])||0]:d;},wr:X});
const exEls=d=>d.el||d.p;
function exPaper(X,paper){return X.tasks.map((row,i)=>row[1]==='W'?exWrite(X,row,i+1,X.abc?X.data[paper][row[0]]:X.data[paper][row[0]][0]):exTask(X,paper,row,i+1));}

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
const exGot=T=>T.items.filter((x,i)=>exOk(T,i)).length*(T.wt||1);   // wt = points for one question (Cambridge papers)
const exTasks=()=>activeLesson.exam.tasks;
const exT=id=>exTasks().find(t=>t.id===id);

/* ---------- movement: only opacity/transform, and nothing for people who switched motion off ---------- */
const exStill=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
function exAnim(el,kf,o){if(!el||exStill()||!el.animate)return null;try{return el.animate(kf,Object.assign({duration:320,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'},o));}catch(e){return null;}}
const exSlide=(el,x,y)=>exAnim(el,[{opacity:0,transform:`translate(${x||0}px,${y||0}px)`},{opacity:1,transform:'none'}]);
const exEmo=el=>{try{if(el)emojify(el);}catch(e){}};
/* redraw without a jump: what the reader is looking at stays at the same height on the screen */
function exHold(draw){const id=[...document.querySelectorAll('#panel [data-h]')].find(e=>e.getBoundingClientRect().bottom>innerHeight*.3),k=id&&id.dataset.h,y=id&&id.getBoundingClientRect().top;
  draw();const n=k&&document.querySelector(`#panel [data-h="${k}"]`);if(n){const d=n.getBoundingClientRect().top-y;if(Math.abs(d)>1)window.scrollBy({top:d,behavior:'instant'});}}
const exTo=(y,smooth)=>window.scrollTo({top:Math.max(0,y),behavior:smooth&&!exStill()?'smooth':'instant'});
/* a ring that fills up; [data-n] numbers count up with it */
const exRing=(p,txt,mark)=>`<span class="ex-ring" data-p="${p}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="r" cx="50" cy="50" r="43" pathLength="100" stroke-dasharray="${p} 100" ${p?'':'style="opacity:0"'}/>${mark?`<line x1="50" y1="1" x2="50" y2="14" transform="rotate(${mark*3.6} 50 50)"/>`:''}</svg><b>${txt}</b></span>`;
function exReveal(box){if(!box||exStill())return;
  box.querySelectorAll('.ex-ring').forEach(r=>{const p=+r.dataset.p,c=r.querySelector('.r');if(p)exAnim(c,[{strokeDasharray:'0 100'},{strokeDasharray:p+' 100'}],{duration:1100});});
  box.querySelectorAll('.ex-rows em').forEach((e,i)=>exAnim(e,[{transform:'scaleX(0)'},{transform:'none'}],{duration:800,delay:200+i*90}));
  box.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n,t0=performance.now();const f=t=>{if(!e.isConnected)return;const k=Math.min(1,(t-t0)/1000);e.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);};e.textContent=0;requestAnimationFrame(f);setTimeout(()=>{e.textContent=n;},1200);});}
/* a sheet from the bottom on phones, a small window on bigger screens */
let EX_SHEET=null;
function exSheet(title,html,off){exSheetOff(true);const back=document.activeElement,d=document.createElement('div');d.className='ex-sheet';
  d.innerHTML=`<div class="ex-shade"></div><div class="ex-shbox" role="dialog" aria-modal="true" aria-label="${exEsc(title)}" tabindex="-1"><div class="ex-shh"><h3>${title}</h3><button class="ex-x" aria-label="${T2('Close','Zamknij')}">✕</button></div><div class="ex-shc">${html}</div></div>`;
  document.body.appendChild(d);exEmo(d);const box=d.querySelector('.ex-shbox');EX_SHEET={d,box,back,off};
  d.querySelector('.ex-shade').onclick=d.querySelector('.ex-x').onclick=()=>exSheetOff();
  d.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();exSheetOff();}else if(e.key==='Tab'){const f=[...box.querySelectorAll('button')],i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus();}}};
  exAnim(d.querySelector('.ex-shade'),[{opacity:0},{opacity:1}],{duration:220});exAnim(box,innerWidth<700?[{transform:'translateY(100%)'},{transform:'none'}]:[{opacity:0,transform:'translateY(18px) scale(.97)'},{opacity:1,transform:'none'}],{duration:340});
  (box.querySelector('.ex-pk.on')||box).focus({preventScroll:true});}
function exSheetOff(now){const S=EX_SHEET;EX_SHEET=null;if(!S)return;if(S.off)S.off();try{if(S.back&&S.back.isConnected)S.back.focus({preventScroll:true});}catch(e){}
  S.d.style.pointerEvents='none';if(now||exStill()){S.d.remove();return;}
  exAnim(S.box,innerWidth<700?[{transform:'none'},{transform:'translateY(100%)'}]:[{opacity:1},{opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'});exAnim(S.d.querySelector('.ex-shade'),[{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});setTimeout(()=>S.d.remove(),190);}

/* quiet line icons for the exam pages (no emoji there) */
const XP_IC={L:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="6" rx="1.8"/><rect x="16.5" y="14" width="4.5" height="6" rx="1.8"/>',
 F:'<path d="M4 5h16v11H10l-4.5 4v-4H4z"/>',S:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
 R:'<path d="M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14c-3.5 0-6.5.5-8.5 2zM12 6.5v14"/>',
 G:'<path d="M4 6h16M4 12h10M4 18h7"/><path d="M15 17.5l2 2 4-4.5"/>',W:'<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"/><path d="M13.5 7l3.5 3.5"/>',
 V:'<path d="M3.5 18L8 6l4.5 12M5 14h6"/><circle cx="17.5" cy="15" r="3"/><path d="M20.5 11.5V18"/>',T:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
 P:'<path d="M7.5 5v14l11-7z" fill="currentColor"/>',Q:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5" fill="currentColor"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',go:'<path d="M9 5l7 7-7 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',snd:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/>'};
const xpIc=(k,c)=>`<svg class="xp-ic ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${XP_IC[k]}</svg>`;

/* ---------- recordings ---------- */
function exVoice(v){let vs=[];try{vs=speechSynthesis.getVoices();}catch(e){}
  const en=vs.filter(x=>/^en[-_]GB/i.test(x.lang)),all=en.length?en:vs.filter(x=>/^en/i.test(x.lang));if(!all.length)return null;
  const fem=/female|sonia|libby|maisie|kate|serena|martha|hazel|susan|stephanie|samantha|zira|jenny|aria/i,man=/\bmale|daniel|ryan|george|arthur|oliver|thomas|jamie|david|guy|alex/i;
  const w=all.filter(x=>fem.test(x.name)),m=all.filter(x=>man.test(x.name)&&!fem.test(x.name));
  return v==='W'?(w[0]||all[0]):v==='G'?(w[1]||w[0]||all[1]||all[0]):v==='M'?(m[0]||all[0]):(m[1]||m[0]||all[0]);}
const EX_PITCH={W:1,G:1.3,M:.8,B:1.12},EX_PITCH2={W:1,G:1.1,M:.85,B:.97};   // 2 = G and B are a second woman and man
function exStop(){const p=EX_PLAY;EX_PLAY=null;if(!p)return;clearTimeout(p.watch);try{speechSynthesis.cancel();}catch(e){}if(p.au)try{p.au.pause();}catch(e){}exPaintPlay();}
function exPaintPlay(){document.querySelectorAll('.ex-player').forEach(b=>{const id=b.dataset.r,on=!!EX_PLAY&&EX_PLAY.id===id,left=exLeft(id),n=on&&EX_PLAY.n?(EX_PLAY.k+(EX_PLAY.began?.5:0))/EX_PLAY.n:0,bt=b.querySelector('.ex-play');
  b.classList.toggle('on',on);bt.disabled=!on&&left===0;bt.setAttribute('aria-label',exPlayLabel(id,on));b.querySelector('.ex-pl em').style.transform=`scaleX(${n})`;b.querySelector('small').innerHTML=exPlayNote(id,on);});}
const exLeft=id=>exIsMock()&&EXS.ph==='run'?Math.max(0,2-(EXS.pl[id]||0)):null;
function exPlayLabel(id,on){const l=exLeft(id);return on?T2('Stop','Zatrzymaj'):T2('Play','Odtwórz')+(l===null?'':` · ${T2('plays left','zostało odtworzeń')}: ${l}`);}
function exPlayNote(id,on){const l=exLeft(id);if(on)return T2('Listen…','Słuchaj…');const k=id.split('.')[1],nm=T2('Recording','Nagranie')+(k==='all'?'':' '+exT(id.split('.')[0]).items.slice(0,+k+1).filter(x=>x.rec).length);return l===null?nm:l?`${nm} · ${T2('plays left','zostało odtworzeń')}: ${l}`:T2('No plays left','Brak odtworzeń');}
const exPlayBtn=id=>`<div class="ex-player" data-r="${id}"><button class="ex-play" aria-label="${exPlayLabel(id,false)}" ${exLeft(id)===0?'disabled':''} onclick="exPlay('${id}')">${xpIc('P','pl')}${xpIc('Q','st')}</button><div><small>${exPlayNote(id,false)}</small><span class="ex-pl" aria-hidden="true"><em></em></span></div></div><div class="ex-nosound" id="exNo-${id.replace('.','_')}"></div>`;
function exRec(id){const [t,i]=id.split('.'),T=exT(t);return i==='all'?T.rec:T.items[+i].rec;}
function exPlay(id){
  if(EX_PLAY&&EX_PLAY.id===id){exStop();return;}exStop();
  if(exLeft(id)===0)return;const lines=exRec(id),P=EX_PLAY={id};
  /* one queue: a studio clip when there is one, otherwise the browser voice, sentence by sentence (long texts get cut off) */
  const sp=activeLesson.exam.X.adult?{W:[1,0],G:[1,.94],M:[0,0],B:[0,.93]}:{W:[1,0],G:[1,1.09],M:[0,0],B:[1,.95]};   // [woman's voice?, tone]
  const q=[];lines.forEach(l=>{const s=sp[l.v]||sp.M,t=vText(l.t,s[0]);if(lgHasClip(t))q.push({c:1,t,tone:s[1]});else(l.t.match(/[^.!?]+[.!?]+['"]?\s*|[^.!?]+$/g)||[l.t]).forEach(t=>q.push({v:l.v,t:t.trim()}));});
  P.n=q.length;P.k=0;
  const began=()=>{if(P.began)return;P.began=1;clearTimeout(P.watch);if(exLeft(id)!==null){EXS.pl[id]=(EXS.pl[id]||0)+1;exSave();}exPaintPlay();};
  const fail=()=>{if(EX_PLAY!==P)return;exStop();if(P.began)return;const b=$('exNo-'+id.replace('.','_'));if(b)b.innerHTML=`<p>${T2('This device can\'t play the recording. Read it instead.','To urządzenie nie odtwarza nagrania. Przeczytaj je.')}</p>${exScript(lines)}`;};
  const next=()=>{if(EX_PLAY!==P)return;const x=q.shift();if(!x){exStop();return;}if(P.began){P.k=P.n-q.length-1;exPaintPlay();}
    if(x.c){P.au=lgClip(x.t,{tone:x.tone,onstart:began,onend:()=>setTimeout(next,250),onfail:fail});return;}
    try{const u=P.u=new SpeechSynthesisUtterance(x.t);u.lang='en-GB';const X=activeLesson.exam.X;u.rate=X.rate||({e8:.86,mr:.98})[X.id]||.92;u.pitch=(X.adult?EX_PITCH2:EX_PITCH)[x.v]||1;const v=exVoice(x.v);if(v)u.voice=v;
      u.onstart=began;u.onend=next;u.onerror=fail;speechSynthesis.speak(u);}catch(e){fail();}};
  P.watch=setTimeout(fail,6000);exPaintPlay();next();
}
const exScript=lines=>`<div class="ex-script tc-raw ${lines.length>1?'talk':''}">${lines.map(l=>`<p>${l.t}</p>`).join('')}</div>`;

/* ---------- drawing one task ---------- */
const exEsc=s=>gcEsc(s);
function exWhy(T,i){const it=T.items[i],ok=exOk(T,i),v=EXS.a[exId(T,i)],mine=it.k==='x'&&!exRight(it,v);
  const right=it.k==='c'?it.o[it.a]:it.k==='s'?(T.letters||!T.words?EX_AZ[it.a]:'')+(T.L?(T.words?'':'. ')+T.L[it.a]:''):exForms(it.a)[0];
  const flip=it.open&&mine&&v&&String(v).trim()?`<button class="ex-flip" onclick="exFlip('${T.id}',${i})">${EXS.ov[exId(T,i)]?T2('Undo: my answer is wrong','Cofnij: moja odpowiedź jest błędna'):T2('My answer means the same. Count it.','Moja odpowiedź znaczy to samo. Zalicz ją.')}</button>`:'';
  return `<div class="ex-why ${ok?'ok':'no'}"><b>${ok?'✓':'✕'}</b><div>${ok&&!mine?'':`<p>${T2('Answer','Odpowiedź')}: <b class="tc-raw">${right}</b></p>`}<p>${gcL(it.w)}</p>${flip}</div></div>`;}
function exChoice(T,i,done){const it=T.items[i],v=EXS.a[exId(T,i)];
  return `<div class="ex-opts tc-raw" role="group">${it.o.map((o,j)=>`<button class="ex-opt ${v===j?'on':''} ${done?(j===it.a?'good':v===j?'miss':''):''}" ${done?'disabled':''} aria-pressed="${v===j}" onclick="exPick(this,'${T.id}',${i},${j})"><i>${EX_AZ[j]}</i><span>${o}</span></button>`).join('')}</div>`;}
function exLetters(T,i,done){const it=T.items[i],v=EXS.a[exId(T,i)];
  if(T.L)return `<button class="ex-pick2 ${v!=null?'set':''} ${done?(exOk(T,i)?'good':'miss'):''}" id="exS-${T.id}-${i}" ${done?'disabled':''} aria-haspopup="dialog" onclick="exOpen('${T.id}',${i})">${exPicked(T,i)}</button>`;
  return `<div class="ex-let" role="group">${[...Array(T.letters).keys()].map(j=>`<button class="ex-l ${v===j?'on':''} ${done?(j===it.a?'good':v===j?'miss':''):''}" ${done?'disabled':''} aria-pressed="${v===j}" aria-label="${T2('Answer','Odpowiedź')} ${EX_AZ[j]}" onclick="exPick(this,'${T.id}',${i},${j})">${EX_AZ[j]}</button>`).join('')}</div><p class="ex-chosen tc-raw">${v!=null?exChosen(T,v):''}</p>`;}
const exInText=(T,i)=>!!((T.text&&T.text.includes(`{{${i}}}`))||(T.note&&T.note.includes(`{{${i}}}`)));
function exPicked(T,i){const v=EXS.a[exId(T,i)],inl=exInText(T,i);
  if(T.items[i].k==='c')return `<i>${i+1}</i><span class="${v==null?'':'tc-raw'}">${v==null?T2('choose','wybierz'):T.items[i].o[v]}</span>`;
  if(v==null)return inl?`<i>${i+1}</i><span>${T.words?T2('word','wyraz'):T2('choose a sentence','wybierz zdanie')}</span>`:`<span>${T2('Choose the answer','Wybierz odpowiedź')}</span>`;
  return `<i>${T.words?i+1:EX_AZ[v]}</i><span class="tc-raw">${T.L[v]}</span>`;}
function exOpen(t,i){const T=exT(t),own=T.items[i].k==='c',opts=own?T.items[i].o:T.L,v=EXS.a[exId(T,i)],by={};T.items.forEach((x,k)=>{const a=EXS.a[exId(T,k)];if(k!==i&&a!=null&&x.k==='s')by[a]=k+1;});
  exSheet(`${exInText(T,i)?T2('Gap','Luka'):T2('Number','Numer')} ${i+1}`,`<div class="ex-pks ${T.words?'w':''}">${opts.map((x,j)=>`<button class="ex-pk ${v===j?'on':''} ${by[j]?'used':''}" aria-pressed="${v===j}" onclick="exTake('${t}',${i},${j})">${T.words?'':`<i>${EX_AZ[j]}</i>`}<span class="tc-raw">${x}</span>${by[j]?`<small>${T2('used in','użyte w')} ${by[j]}</small>`:''}</button>`).join('')}</div>${v!=null?`<button class="ex-flip" onclick="exTake('${t}',${i},null)">${T2('Clear this answer','Usuń odpowiedź')}</button>`:''}`);}
function exTake(t,i,j){const T=exT(t);if(j===null)delete EXS.a[t+'.'+i];else EXS.a[t+'.'+i]=j;exSheetOff();const b=$(`exS-${t}-${i}`);if(b){b.innerHTML=exPicked(T,i);b.classList.toggle('set',j!==null);exAnim(b,[{opacity:.2},{opacity:1}],{duration:260});}
  exUsed(T);try{sfxPop();}catch(e){}exTouch(T);}
/* sentences and words that are already used turn pale in the list */
function exUsed(T){document.querySelectorAll(`.ex-list[data-t="${T.id}"] li`).forEach((l,j)=>l.classList.toggle('used',T.items.some((x,k)=>x.k==='s'&&EXS.a[exId(T,k)]===j)));}
const exChosen=(T,j)=>!T.L&&!T.cards?'':T.cards&&T.cards[j][0].length<2?'':EX_AZ[j]+'. '+(T.L?T.L[j]:T.cards[j][0].replace(/^[A-H]\. /,''));
function exInput(T,i,done){const v=EXS.a[exId(T,i)]||'',it=T.items[i];
  return `<input type="text" enterkeyhint="next" onkeydown="exEnter(event,this)" class="ex-in ${done?(exOk(T,i)?'good':'miss'):''}" value="${exEsc(v)}" ${done?'disabled':''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T2('Gap','Luka')} ${i+1}" style="--w:${Math.min(26,Math.max(8,exForms(it.a)[0].length+4))}ch" oninput="exType('${T.id}',${i},this.value)">`;}
function exSelect(T,i,done){return `<button class="ex-sel ${EXS.a[exId(T,i)]!=null?'set':''} ${done?(exOk(T,i)?'good':'miss'):''}" id="exS-${T.id}-${i}" ${done?'disabled':''} aria-haspopup="dialog" aria-label="${T2('Gap','Luka')} ${i+1}" onclick="exOpen('${T.id}',${i})">${exPicked(T,i)}</button>`;}
const exFillGaps=(T,h,done)=>h.replace(/\{\{(\d+)\}\}/g,(m,k)=>`<span class="ex-gap">${T.items[k].k==='x'?`<i>${+k+1}</i>`+exInput(T,+k,done):exSelect(T,+k,done)}</span>`);
const exList=T=>`<ul class="ex-list tc-raw" data-t="${T.id}">${T.L.map((x,j)=>`<li class="${T.items.some((y,k)=>y.k==='s'&&EXS.a[exId(T,k)]===j)?'used':''}">${T.words?'':`<i>${EX_AZ[j]}</i>`}<span>${x}</span></li>`).join('')}</ul>`;
function exBody(T,done){
  if(T.wr)return exWriteBody(T,done);
  const why=i=>done?exWhy(T,i):'',nums=T.items.length>1;let h='';
  if(T.ctx)h+=`<p class="ex-ctx tc-raw">${T.ctx}</p>`;
  if(T.rec)h+=`<div class="ex-rec">${exPlayBtn(T.id+'.all')}</div>${done?exScript(T.rec):''}`;
  if(T.scenes)h+=caScenes(T.scenes);
  if(T.cards&&T.title)h+=`<h4 class="tc-raw">${T.title}</h4>`;
  if(T.cards)h+=`<div class="ex-cards tc-raw">${T.cards.map(c=>`<div class="reading-box"><h4>${c[0]}</h4><p>${c[1]}</p></div>`).join('')}</div>`;
  if(T.words)h+=exList(T).replace('ex-list','ex-list ex-box');
  if(T.box)h+=`<ul class="ex-list ex-box tc-raw">${T.box.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>`;
  if(T.text)h+=`<div class="reading-box ex-text tc-raw" data-h="${T.id}-t">${T.title?`<h4>${T.title}</h4>`:''}${exFillGaps(T,T.text,done)}</div>`;
  const inText=i=>exInText(T,i);if(T.L&&!T.words&&!inText(0))h+=exList(T);
  /* a text with its questions: side by side on a wide screen */
  const split=T.text&&!inText(0)||(T.text&&T.note&&!/\{\{/.test(T.text)),lead=T.lead?`<p class="ex-qt tc-raw">${T.lead}…</p>`:'';if(T.cards)h+=lead;else if(T.L&&lead)h=h.replace('<ul class="ex-list',lead+'<ul class="ex-list');if(split)h=`<div class="ex-split"><div class="ex-left">${h}</div><div class="ex-right">`;
  T.items.forEach((it,i)=>{if(inText(i))return;
    if(it.rec&&T.items[i-1]&&!T.items[i-1].rec)h+='<hr class="ex-hr">';
    if(it.first){h+=`<div class="ex-q" data-h="${T.id}-${i}"><p class="ex-qt tc-raw"><b>${i+1}.</b> ${it.first}</p><p class="gc-key"><span class="tc-raw">${it.key}</span></p><p class="ex-qt tc-raw">${it.q.replace('___',`<span class="ex-gap">${exInput(T,i,done)}</span>`)}</p>${why(i)}</div>`;return;}
    const q=it.q?`<p class="ex-qt ${T.id==='t5'&&!T.letters?'':'tc-raw'}">${nums?`<b>${i+1}.</b> `:''}${it.k==='x'?it.q.replace('___',`<span class="ex-gap">${exInput(T,i,done)}</span>`):gcL(it.q)}</p>`:'';
    h+=`<div class="ex-q" data-h="${T.id}-${i}">${it.rec?`<div class="ex-rec">${it.q?'':`<b>${i+1}.</b> `}${exPlayBtn((T.ro||T.id)+'.'+i)}</div>${done?exScript(it.rec):''}`:''}${it.para?`<div class="reading-box ex-para"><b>${i+1}.</b> <span class="tc-raw">${it.para}</span></div>`:''}${q}${it.k==='c'?exChoice(T,i,done):it.k==='s'?exLetters(T,i,done):''}${why(i)}</div>`;});
  if(T.text2)h+=`</div></div><hr class="ex-hr"><div class="ex-split"><div class="ex-left"><div class="reading-box ex-text tc-raw" data-h="${T.id}-t2"><h4>${T.title2}</h4>${T.text2}</div></div><div class="ex-right">`;
  if(T.note)h+=`${T.noteIns?`<p class="sub ex-ins">${gcL(T.noteIns)}</p>`:''}<div class="reading-box ex-text ex-note tc-raw" data-h="${T.id}-n">${T.title&&!T.text&&T.box?`<h4>${T.title}</h4>`:''}${exFillGaps(T,T.note,done)}</div>`;
  if(done&&(T.text||T.note)){const k=T.items.map((x,i)=>i).filter(inText);if(k.length)h+=`<div class="ex-whys">${k.map(i=>`<div class="ex-wrow"><b>${i+1}.</b>${exWhy(T,i)}</div>`).join('')}</div>`;}
  return split?h+'</div></div>':h;
}
const exHead=(T,mock)=>`<p class="xp-k">${T.cam?T2('Part','Część'):T2('Task','Zadanie')} ${T.n} · ${T.pts} ${T2('pts','pkt')}</p><${mock?'h3':'h2'} class="title">${LANG==='pl'?PL_UI[T.label]||T.label:T.label}</${mock?'h3':'h2'}><p class="sub ex-ins">${gcL(T.ins)}</p>${T.tip&&!mock?`<details class="ca-tip"><summary>${T2('How to do this part','Jak robić tę część')}</summary><p>${gcL(T.tip)}</p></details>`:''}`;

/* ---------- answering ---------- */
function exPick(b,t,i,j){EXS.a[t+'.'+i]=j;b.parentElement.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});const c=b.parentElement.nextElementSibling;if(c&&c.classList.contains('ex-chosen'))c.textContent=exChosen(exT(t),j);try{sfxPop();}catch(e){}exTouch(exT(t));}
function exType(t,i,v){EXS.a[t+'.'+i]=v;exTouch(exT(t));}
function exEnter(e,el){if(e.key!=='Enter')return;e.preventDefault();const a=[...document.querySelectorAll('#panel .ex-in:not(:disabled)')],n=a[a.indexOf(el)+1];if(n)n.focus();else el.blur();}
function exTouch(T){if(exIsMock()){exSave();exPaintCount();}else if(T)exPaintFoot(T);}
const exEmpty=T=>T.wr?!String(EXS.a[T.id]||'').trim():T.items.some((x,i)=>{const v=EXS.a[exId(T,i)];return v==null||String(v).trim()==='';});
const exEmptyN=Ts=>Ts.reduce((n,T)=>n+(T.wr?(exEmpty(T)?1:0):T.items.filter((x,i)=>{const v=EXS.a[exId(T,i)];return v==null||String(v).trim()==='';}).length),0);

/* points without the "wrong answer" effects: an exam costs no energy */
function exScore(ok,n){if(ok>0)addScore(ok*4);if(_HL){_HL.ok+=ok-(ok>0?1:0);_HL.bad+=n-ok;}}

/* ---------- writing ---------- */
const exWords=s=>(String(s||'').trim().match(/[^\s]*[A-Za-z0-9À-ž][^\s]*/g)||[]).length;
const EX_LINK=/\b(and|but|because|so|when|while|after|before|although|however|unfortunately|luckily|first|then|finally|if|also|that's why|in the end|in my opinion|moreover|furthermore|in addition|what is more|nevertheless|therefore|consequently|as a result|on the one hand|on the other hand|firstly|first of all|secondly|to begin with|whereas|since|in conclusion|to sum up|to conclude|all in all)\b/gi;
function exWriteBody(T,done){const X=T.wr,d=T.d,v=EXS.a[T.id]||'',st=d.start?`<p class="tc-raw">${d.start}</p>`:'',pick=(EXS.ch&&EXS.ch[T.id])||0;
  let h=T.alts&&!done?`<p class="sub ex-ins">${T.alts.length>2?T2('Choose one of the topics.','Wybierz jeden z tematów.'):T2('Choose one of the two topics.','Wybierz jeden z dwóch tematów.')}</p><div class="ex-topics" id="exTop">${T.alts.map((x,j)=>`<button class="ex-topic ${j===pick?'on':''}" aria-pressed="${j===pick}" onclick="exTopic('${T.id}',${j})"><i>${j+1}</i><span><b>${gcL(x.form)}</b>${gcL(x.s)}${T.cam&&j===pick?`<ul>${x.p.map(y=>`<li>${gcL(y)}</li>`).join('')}</ul>`:''}</span></button>`).join('')}</div>`
    :`<div class="reading-box ex-prompt"><p>${gcL(d.s)}</p>${d.mail?`<div class="ca-mail tc-raw">${d.mail.map(x=>`<p>${x}</p>`).join('')}</div>`:''}${d.scenes?caScenes(d.scenes):''}${d.p?`<ul>${d.p.map(x=>`<li>${gcL(x)}</li>`).join('')}</ul>`:''}</div>`;
  if(!done)return h+`<div class="ex-paper">${st}<textarea id="exW" spellcheck="false" autocorrect="off" aria-label="${T2('Your text','Twój tekst')}" placeholder="${T2('Write here…','Pisz tutaj…')}" oninput="exWrote('${T.id}',this)">${exEsc(v)}</textarea></div><div class="word-count" id="exWc">${exCount(X,v)}</div>`;
  h+=`<div class="ex-two"><div><h4>${T2('Your text','Twój tekst')} <small>${exWords(v)} ${T2('words','wyr.')}</small></h4><div class="reading-box ex-mine tc-raw">${st}<p>${exEsc(v).replace(/\n/g,'<br>')||'…'}</p></div></div>
   <div><h4>${T2('Example answer','Przykładowa odpowiedź')} <small>${exWords(d.m.map(x=>x[0].replace(/<[^>]+>/g,' ')).join(' ').replace('XYZ',''))} ${T2('words','wyr.')}</small></h4><div class="reading-box ex-model">${st}${d.m.map(([t,k])=>`<p>${k?`<i title="${T2('Point','Podpunkt')} ${k}">${k}</i>`:''}<span class="tc-raw">${t}</span></p>`).join('')}</div></div></div>`;
  return h+(exWords(v)?exSelfHtml(T):`<p class="ex-tip">${T2('You left this task empty, so it gets 0 points. Read the example and try again later.','Zadanie jest puste, więc daje 0 punktów. Przeczytaj przykład i spróbuj później.')}</p>`);}
function exTopic(id,j){(EXS.ch=EXS.ch||{})[id]=j;if(exT(id).cam){if(exIsMock())exSave();exHold(()=>exIsMock()?exStage():exDraw());try{sfxPop();}catch(e){}return;}document.querySelectorAll('#exTop .ex-topic').forEach((b,k)=>{b.classList.toggle('on',k===j);b.setAttribute('aria-pressed',k===j);});try{sfxPop();}catch(e){}if(exIsMock())exSave();}
function exCount(X,v){const n=exWords(v),[a,b]=X.words,ok=n>=a&&n<=b;return `<b>${n}</b> ${T2('words','wyr.')} · ${T2('goal','cel')}: ${a}–${b} ${ok?'✓':n>b?T2('· too long','· za długo'):''}`;}
function exWrote(id,el){EXS.a[id]=el.value;const T=exT(id),w=$('exWc');if(w){w.innerHTML=exCount(T.wr,el.value);const n=exWords(el.value);w.classList.toggle('ok',n>=T.wr.words[0]&&n<=T.wr.words[1]);}exTouch(T);}
const EX_LV={
 1:["No plan: the ideas jump around¦Brak planu, myśli przeskakują","Mostly clear, with some jumps¦W większości jasno, z kilkoma przeskokami","Clear, and the sentences are linked¦Jasno, zdania są ze sobą połączone"],
 2:["Only very simple words, often repeated¦Tylko bardzo proste słowa, często powtarzane","Simple words, with a few more precise ones¦Proste słowa i kilka dokładniejszych","A good range of words and structures¦Różne słowa i konstrukcje"],
 3:["Mistakes make it hard to understand¦Błędy utrudniają zrozumienie","Some mistakes, but the meaning is clear¦Trochę błędów, ale sens jest jasny","Few mistakes¦Mało błędów"]};
const EX_LV3=["Only very simple words, often repeated¦Tylko bardzo proste słowa, często powtarzane","Mostly simple words¦Głównie proste słowa","Some precise words and different structures¦Trochę dokładnych słów i różne konstrukcje","Many precise words and varied structures¦Dużo dokładnych słów i zróżnicowane konstrukcje"];
const EX_LV33=["Mistakes often make it impossible to understand¦Błędy często uniemożliwiają zrozumienie","Many mistakes, sometimes they make it hard to understand¦Wiele błędów, czasem utrudniają zrozumienie","Some mistakes, but the meaning is always clear¦Trochę błędów, ale sens jest zawsze jasny","Few mistakes, and none of them disturb the reader¦Nieliczne błędy, które nie przeszkadzają w czytaniu"];
/* the content points follow the idea of the official scale: how many points are mentioned and how many are developed */
function exSelf(T){const s=EXS.self[T.id]||{},X=T.wr,n=exEls(T.d).length,v=EXS.a[T.id],full=[0,.5,1],low=exWords(v)<X.low;
  const pts=[...Array(n).keys()].map(i=>s['p'+i]),c=pts.every(x=>x!=null)?Math.floor(pts.reduce((a,x)=>a+full[x],0)/n*X.crit[0][1]+1e-9):null;
  const rest=X.crit.slice(1).map((c,i)=>low?0:s['c'+(i+1)]);const all=c!=null&&rest.every(x=>x!=null);
  return {c,rest,low,done:!exWords(v)||all,sum:exWords(v)?(c||0)+rest.reduce((a,x)=>a+(x||0),0):0};}
function exSelfHtml(T){const X=T.wr,s=EXS.self[T.id]||{},S=exSelf(T),v=EXS.a[T.id]||'',links=[...new Set((v.match(EX_LINK)||[]).map(x=>x.toLowerCase()))],n=exWords(v);
  const seg=(k,opts)=>`<div class="ex-segs" role="group">${opts.map((o,j)=>`<button class="seg ${s[k]===j?'on':''}" aria-pressed="${s[k]===j}" onclick="exMark('${T.id}','${k}',${j})">${o}</button>`).join('')}</div>`;
  return `<div class="ex-self" id="exSelf" data-h="self"><h3>${T2('Mark your text','Oceń swój tekst')}</h3><p class="sub">${T2('Compare it with the example and be honest. A teacher or examiner may see it a little differently.','Porównaj tekst z przykładem i oceń go uczciwie. Nauczyciel lub egzaminator może ocenić go trochę inaczej.')}</p>
   <ul class="ex-quick"><li>${n>=X.words[0]&&n<=X.words[1]?'✓':'–'} ${T2('Length','Długość')}: ${n} (${X.words[0]}–${X.words[1]})</li><li>${links.length>3?'✓':'–'} ${T2('Linking words','Słowa łączące')}: ${links.length?`<span class="tc-raw">${links.join(', ')}</span>`:T2('none found','brak')}</li></ul>
   <h4>${gcL(X.crit[0][0])} <b>${S.c==null?'…':S.c} / ${X.crit[0][1]}</b></h4>
   ${exEls(T.d).map((p,i)=>`<div class="ex-srow"><span>${gcL(p)}</span>${seg('p'+i,T.d.el?[T2('No','Nie'),T2('Partly','Częściowo'),T2('Yes','Tak')]:[T2('Missing','Brak'),T2('Mentioned','Wspomniany'),T2('Developed','Rozwinięty')])}</div>`).join('')}
   ${S.low?`<p class="ex-tip">${T2(`Your text has fewer than ${X.low} words, so on the exam only the content gets points.`,`Tekst ma mniej niż ${X.low} wyrazów, więc na egzaminie punkty daje tylko treść.`)}</p>`:X.crit.slice(1).map((c,i)=>i+1).map(k=>{if(X.cam)return caCrit(T,k,s);const mx=X.crit[k][1],o=mx===3?(k===3?EX_LV33:EX_LV3):EX_LV[k];return `<h4>${gcL(X.crit[k][0])} <b>${s['c'+k]==null?'…':s['c'+k]} / ${mx}</b></h4><div class="ex-lvs">${o.map((t,j)=>`<button class="seg ${s['c'+k]===j?'on':''}" aria-pressed="${s['c'+k]===j}" onclick="exMark('${T.id}','c${k}',${j})"><b>${j}</b> ${gcL(t)}</button>`).join('')}</div>`;}).join('')}
   <p class="ex-sum">${T2('Together','Razem')}: <b>${S.sum} / ${T.pts}</b>${S.done?'':` <small>${T2('Mark every line to finish.','Oceń każdy wiersz, aby zakończyć.')}</small>`}</p></div>`;}
function exMark(id,k,j){const s=EXS.self[id]=EXS.self[id]||{};s[k]=j;const T=exT(id),b=$('exSelf');
  if(b){const t=document.createElement('div');t.innerHTML=exSelfHtml(T);const n=t.firstElementChild;['.seg','h4 b','.ex-sum'].forEach(q=>{const a=b.querySelectorAll(q);n.querySelectorAll(q).forEach((x,i)=>{if(!a[i])return;if(q==='.seg'){a[i].className=x.className;a[i].setAttribute('aria-pressed',x.getAttribute('aria-pressed'));}else a[i].innerHTML=x.innerHTML;});});}
  if(exIsMock()){exSave();exResult();exHold(exResAgain);}
  else{const S=exSelf(T);if(S.done){recordZoneStars(S.sum,T.pts);if(!EXS.done[id+'w']){EXS.done[id+'w']=1;exScore(S.sum,T.pts);}}}}
/* the result box and the task map after a change, without the opening animation */
function exResAgain(){const r=$('exRes');if(r){r.outerHTML=exResHtml();exEmo($('exRes'));}exPaintChips();}

/* ---------- practice: one task on a page ---------- */
function exPractice(i){const z=zones[i],T=exT(z.task),done=EXS.done[T.id];
  return `<div class="ex">${xpTop(i)}${exHead(T)}${exBody(T,done)}<div id="exMsg" aria-live="polite"></div>
   <div class="ex-foot ${done&&T.wr?'flat':''}" id="exFoot" aria-live="polite">${exFoot(T,done)}</div>${xpNav(done)}</div>`;}
/* the line above a task: back to the list of tasks, and where you are */
const xpTop=i=>`<div class="xp-top"><button class="xp-back" onclick="go(0)">${xpIc('back')}${T2('All tasks','Wszystkie zadania')}</button><span>${i} / ${zones.length-2}</span></div>`;
/* Next turns gold when the task is checked, so there is always one gold button */
const xpNav=done=>`<div class="nav-row"><button class="btn secondary" onclick="go(current-1)">${T2('Back','Wstecz')}</button><button class="btn ${done?'btn-gold':'secondary'}" onclick="go(current+1)">${T2('Next','Dalej')}</button></div>`;
/* the bar that stays at the bottom of the screen: how much is filled in, then the score */
function exFoot(T,done){
  if(done){const again=`<button class="btn secondary" onclick="exAgain('${T.id}')">${T2('Again','Jeszcze raz')}</button>`;if(T.wr)return again;const g=exGot(T),n=(T.pts-g)/(T.wt||1);
    return `${exRing(Math.round(100*g/T.pts),`${g}/${T.pts}`)}<span class="ex-fs">${n?'':T2('All correct!','Wszystko dobrze!')}</span>${n?`<button class="btn secondary" onclick="exNextMiss()">${T2('Show mistakes','Pokaż błędy')}: ${n}</button>`:''}${again}`;}
  const n=T.items.length,k=n-(T.wr?0:exEmptyN([T]));
  return `${T.wr?'':`<span class="ex-fp"><b id="exFn">${k} / ${n}</b><i><em id="exFb" style="transform:scaleX(${k/n})"></em></i></span>`}<button class="btn btn-gold" onclick="exCheck('${T.id}')">${T.wr?T2('Compare with an example','Porównaj z przykładem'):T2('Check my answers','Sprawdź odpowiedzi')}</button>`;}
function exPaintFoot(T){const a=$('exFn'),b=$('exFb');if(!a||T.wr)return;const n=T.items.length,k=n-exEmptyN([T]);a.textContent=`${k} / ${n}`;b.style.transform=`scaleX(${k/n})`;const m=$('exMsg');if(m)m.innerHTML='';}
let EX_MISS=-1;
function exNextMiss(){const a=[...document.querySelectorAll('#panel .ex-why.no')];if(!a.length)return;EX_MISS=(EX_MISS+1)%a.length;const w=a[EX_MISS],q=w.closest('.ex-q')||w;exTo(q.getBoundingClientRect().top+scrollY-Math.max(20,Math.min(120,(innerHeight-q.offsetHeight)/3)),1);exAnim(w,[{transform:'none'},{transform:'scale(1.025)'},{transform:'none'}],{duration:520,delay:320,fill:'none'});}
const exScoreLine=T=>`<p class="ex-sum">${T2('Score','Wynik')}: <b>${exGot(T)} / ${T.pts}</b></p>`;
function exDraw(keep){const f=()=>{setPanel(renderZone(current));exEmo($('panel'));};if(keep)exHold(f);else f();}
/* right after checking: the ticks and reasons on the screen come in one after another */
function exShowMarks(){let k=0;document.querySelectorAll('#panel .ex-opt.good,#panel .ex-opt.miss,#panel .ex-l.good,#panel .ex-l.miss,#panel .ex-pick2,#panel .ex-why').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight*1.3)return;const d=Math.min(k++,10)*45;
    if(e.classList.contains('ex-why'))exAnim(e,[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:380,delay:d+80});else exAnim(e,[{transform:'scale(.97)'},{transform:'scale(1.02)'},{transform:'none'}],{duration:340,delay:d});});}
function exCheck(id){const T=exT(id);
  if(T.wr?exEmpty(T):exEmptyN([T])===T.items.length){$('exMsg').innerHTML=`<p class="ex-tip">${T.wr?T2('Write your text first.','Najpierw napisz swój tekst.'):T2('Answer at least one question first.','Najpierw odpowiedz przynajmniej na jedno pytanie.')}</p>`;exSlide($('exMsg'),0,8);return;}
  exStop();EXS.done[id]=1;EX_MISS=-1;
  if(!T.wr){const ok=exGot(T);recordZoneStars(ok,T.pts);if(!EXS.done[id+'s']){EXS.done[id+'s']=1;exScore(ok,T.pts);}}
  exDraw(!T.wr);if(T.wr){exTop();exSlide(document.querySelector('#panel .ex'),0,14);}else{exShowMarks();exReveal($('exFoot'));}}
function exTop(){const p=$('panel');exTo(Math.min(scrollY,p.getBoundingClientRect().top+scrollY-10));}
function exAgain(id){delete EXS.done[id];if(!exT(id).wr)Object.keys(EXS.a).forEach(k=>{if(k.startsWith(id+'.'))delete EXS.a[k];});Object.keys(EXS.ov).forEach(k=>{if(k.startsWith(id+'.'))delete EXS.ov[k];});delete EXS.self[id];exDraw();exTop();exSlide(document.querySelector('#panel .ex'),0,14);}
function exFlip(id,i){const k=id+'.'+i;if(EXS.ov[k])delete EXS.ov[k];else EXS.ov[k]=1;const T=exT(id);
  if(exIsMock()){exSave();exResult();exHold(()=>{exStage();exResAgain();});return;}
  recordZoneStars(exGot(T),T.pts);if(_HL){const d=EXS.ov[k]?1:-1;_HL.ok+=d;_HL.bad-=d;}exDraw(true);}

/* ---------- writing: how it is marked + useful phrases ---------- */
const EX_PHR=[
 ["Start and finish¦Początek i koniec",["How are you?¦Co u Ciebie?","I'm writing to tell you about…¦Piszę, żeby opowiedzieć Ci o…","Guess what!¦Nie uwierzysz!","I can't wait to hear from you.¦Nie mogę się doczekać odpowiedzi.","Write back soon!¦Odpisz szybko!"]],
 ["Tell a story¦Opowiadanie",["It all started when…¦Wszystko zaczęło się, gdy…","Suddenly…¦Nagle…","Luckily / Unfortunately…¦Na szczęście / Niestety…","In the end…¦W końcu…","While I was waiting, …¦Gdy czekałem/czekałam, …"]],
 ["Opinions and reasons¦Opinie i powody",["In my opinion, …¦Moim zdaniem…","I think it's worth it because…¦Myślę, że warto, bo…","What I liked most was…¦Najbardziej podobało mi się…","That's why…¦Dlatego…"]],
 ["Invite, suggest, advise¦Zaproszenie, propozycja, rada",["Would you like to come?¦Chcesz przyjechać?","How about going to…?¦A może pójdziemy do…?","Why don't we…?¦Może byśmy…?","If I were you, I'd…¦Na Twoim miejscu…","You should…¦Warto, żebyś…"]],
 ["Ask for something¦Prośby i pytania",["Could you help me with…?¦Czy możesz mi pomóc w…?","Can you give me some advice?¦Czy możesz mi coś poradzić?","What do you think about it?¦Co o tym myślisz?","Let me know if…¦Daj mi znać, czy…"]],
];
const EX_PHR_MR=[
 ["Essay: beginning and ending¦Rozprawka: początek i koniec",["It is often said that…¦Często mówi się, że…","This essay will look at both sides of the issue.¦W tej rozprawce przedstawię obie strony problemu.","In my view, …¦Moim zdaniem…","To sum up, …¦Podsumowując, …","I am convinced that…¦Jestem przekonany/przekonana, że…"]],
 ["Arguments¦Argumenty",["On the one hand, … On the other hand, …¦Z jednej strony… Z drugiej strony…","Furthermore, … / Moreover, …¦Co więcej, …","As a result, …¦W rezultacie…","Although it is true that…, …¦Chociaż to prawda, że…, …","This is mainly because…¦Dzieje się tak głównie dlatego, że…"]],
 ["Article¦Artykuł",["Have you ever wondered why…?¦Czy zastanawiało Cię kiedyś, dlaczego…?","Imagine a place where…¦Wyobraź sobie miejsce, w którym…","I will never forget the moment when…¦Nigdy nie zapomnę chwili, gdy…","The best thing about it is that…¦Najlepsze jest w tym to, że…","So why not give it a try?¦Może więc warto spróbować?"]],
 ["Formal letter¦List formalny",["Dear Sir or Madam, … Yours faithfully,¦Szanowni Państwo… Z poważaniem","I am writing to complain about…¦Piszę, aby złożyć skargę na…","I would like to suggest that…¦Chciałbym/Chciałabym zaproponować, aby…","I would be grateful if you could…¦Będę wdzięczny/wdzięczna, jeśli…","I look forward to hearing from you.¦Czekam na Państwa odpowiedź."]],
 ["B2 structures that impress¦Konstrukcje na poziomie B2",["If the library were closed, …¦Gdyby biblioteka została zamknięta, …","Not only does it…, but it also…¦Nie tylko…, ale także…","What worries me most is…¦Najbardziej martwi mnie…","It is high time we started…¦Najwyższy czas, żebyśmy zaczęli…","Having finished school, …¦Po ukończeniu szkoły…"]],
];
function exInfo(){const X=activeLesson.exam.X;
  return `<div class="ex">${xpTop(current)}<h2 class="title">${T2('What do you get points for?','Za co są punkty?')}</h2><p class="sub">${T2(`${X.crit.reduce((a,c)=>a+c[1],0)} points in four groups`,`${X.crit.reduce((a,c)=>a+c[1],0)} punktów w czterech kategoriach`)}</p>
   <div class="ex-crit">${X.crit.map(([n,p],i)=>`<div><b>${p}</b><span><strong>${gcL(n)}</strong>${X.tips?gcL(X.tips[i]):[T2('Write about every point and add details: who, when, why, how.','Napisz o każdym podpunkcie i dodaj szczegóły: kto, kiedy, dlaczego, jak.'),T2('One paragraph for each point. Join sentences with because, so, but, when.','Jeden akapit na każdy podpunkt. Łącz zdania słowami because, so, but, when.'),T2('Use precise words: exhausted instead of very tired.','Używaj dokładnych słów: exhausted zamiast very tired.'),T2('Leave three minutes to check tenses, he/she + s, and articles.','Zostaw trzy minuty na sprawdzenie czasów, końcówki -s i przedimków.')][i]}</span></div>`).join('')}</div>
   <p class="ex-tip">${T2(`Write ${X.words[0]} to ${X.words[1]} words. With fewer than ${X.low} words, only the content gets points.`,`Napisz od ${X.words[0]} do ${X.words[1]} wyrazów. Przy mniej niż ${X.low} wyrazach punkty daje tylko treść.`)}</p>
   <h3 class="ex-h3">${T2('Useful phrases','Przydatne zwroty')}</h3><div class="ex-phr">${(X.abc?EX_PHR_MR:EX_PHR).map(([t,ps])=>`<div class="reading-box"><h4>${gcL(t)}</h4>${ps.map(p=>{const [a,b]=p.split('¦');return `<p><b class="tc-raw">${a}</b><small class="tc-raw">${b}</small></p>`;}).join('')}</div>`).join('')}</div>${xpNav(1)}</div>`;}

/* ---------- the mock test ---------- */
const exClock=()=>{const s=Math.max(0,Math.ceil(EXS.left)),h=Math.floor(s/3600);return (h?h+':':'')+String(Math.floor(s%3600/60)).padStart(h?2:1,'0')+':'+String(s%60).padStart(2,'0');};
function exMock(i){const E=activeLesson.exam,X=E.X,all=exTasks(),max=all.reduce((a,t)=>a+t.pts,0);
  if(EXS.ph==='intro')return `<div class="ex"><h2 class="title">${gcL(X.name)}: ${X.cam?exTitle(activeLesson):T2('mock test','próbny egzamin')+' '+E.paper[1]}</h2><p class="sub">${all.length} ${X.cam?T2('parts','części'):T2('tasks','zadań')} · ${max} ${T2('points','punktów')} · ${X.min} ${T2('minutes','minut')}</p>
    <div class="ex-crit">${X.parts.map(([p,n,e])=>`<div class="xk-${p}"><b>${all.filter(t=>t.part===p).reduce((a,t)=>a+t.pts,0)}</b><span><strong>${gcL(n)}</strong>${X.cam?T2('Parts','Części'):T2('Tasks','Zadania')}: ${all.filter(t=>t.part===p).map(t=>t.n).join(', ')}</span></div>`).join('')}</div>
    <ul class="ex-rules"><li>${T2('You see the answers only at the end.','Odpowiedzi widać dopiero na końcu.')}</li><li>${T2('You can play every recording twice, like on the exam.','Każde nagranie można odtworzyć dwa razy, tak jak na egzaminie.')}</li><li>${T2('Your answers are saved on this device. When you close the test, the clock stops and you can come back later.','Odpowiedzi zapisują się na tym urządzeniu. Po zamknięciu testu zegar staje i można wrócić później.')}</li></ul>
    <div class="nav-row"><button class="btn secondary" onclick="showCourse()">${T2('Back','Wstecz')}</button><button class="btn btn-gold" onclick="exStart()">${T2('Start the test','Zacznij test')}</button></div></div>`;
  const done=EXS.ph==='done';
  return `<div class="ex ex-mock">${done?exResHtml():''}<div class="ex-bar ${done?'':'run'}" id="exBar">${done?`<h3 class="ex-h3">${T2('Your answers','Twoje odpowiedzi')}</h3>`:`<b class="ex-clock" id="exClock" role="timer">${xpIc('T')}<span id="exTime">${exClock()}</span></b><button class="btn btn-gold ex-end" onclick="exAsk()">${T2('Finish the test','Zakończ test')}</button><i class="ex-tb"><em id="exTb" style="transform:scaleX(${EXS.left/X.min/60})"></em></i>`}${exMap(X)}</div>
   <div id="exStage">${exStageHtml()}</div></div>`;}
/* the task being shown; tests saved before the task map only know the part */
const exAt=()=>{const all=exTasks();if(EXS.t==null||!all[EXS.t])EXS.t=Math.max(0,all.findIndex(t=>t.part===activeLesson.exam.X.parts[EXS.part||0][0]));return EXS.t;};
function exChip(T,k){const on=k===exAt();let c='',p=0,note='';
  if(EXS.ph==='done'){const r=exPartPts([T]);c=!r[2]?'':r[0]===r[1]?'full':r[0]?'some':'none';note=r[2]?`${r[0]} / ${r[1]}`:'?';}
  else{const n=T.wr?1:T.items.length;p=1-exEmptyN([T])/n;c=p===1?'full':'';note=T2(`${n-Math.round(p*n)} left`,`zostało ${n-Math.round(p*n)}`);}
  return {c:`ex-chip ${on?'on':''} ${c}`,p,label:`${T2('Task','Zadanie')} ${T.n}, ${note}`,on};}
const exMap=X=>`<div class="ex-map" id="exMap" role="group" aria-label="${T2('Tasks','Zadania')}">${X.parts.map(([p,n,e],k)=>`<div class="ex-grp xk-${p}"><small>${gcL(n)}</small><div>${exTasks().map((T,i)=>{if(T.part!==p)return '';const c=exChip(T,i);return `<button class="${c.c}" id="exC${i}" aria-current="${c.on}" aria-label="${c.label}" onclick="exGo(${i})" style="--p:${c.p}">${T.n}</button>`;}).join('')}</div></div>`).join('')}</div>`;
function exPaintChip(i){const T=exTasks()[i],b=$('exC'+i);if(!b)return;const c=exChip(T,i);b.className=c.c;b.style.setProperty('--p',c.p);b.setAttribute('aria-current',c.on);b.setAttribute('aria-label',c.label);}
const exPaintChips=()=>exTasks().forEach((T,i)=>exPaintChip(i));
function exPaintCount(){if(EXS.ph==='run')exPaintChip(exAt());}
function exSeeChip(smooth){const m=$('exMap');if(!m)return;const c=$('exC'+exAt());if(!c)return;const a=m.getBoundingClientRect(),b=c.getBoundingClientRect(),z=a.width/m.offsetWidth||1;m.scrollTo({left:m.scrollLeft+(b.left-a.left-(a.width-b.width)/2)/z,behavior:smooth&&!exStill()?'smooth':'instant'});}
function exStageHtml(){const all=exTasks(),i=exAt(),T=all[i],done=EXS.ph==='done',lab=k=>`${all[k].cam?T2('Part','Część'):T2('Task','Zadanie')} ${all[k].n}`;
  return `<section class="ex-task xk-${T.part}">${exHead(T,1)}${exBody(T,done)}${done&&!T.wr?exScoreLine(T):''}</section>
   <div class="nav-row">${i?`<button class="btn secondary" onclick="exGo(${i-1})">← ${lab(i-1)}</button>`:'<div></div>'}${i<all.length-1?`<button class="btn btn-gold" onclick="exGo(${i+1})">${lab(i+1)} →</button>`:done?`<button class="btn btn-gold" onclick="go(current+1)">${T2('Finish','Zakończ')} →</button>`:`<button class="btn btn-gold" onclick="exAsk()">${T2('Finish the test','Zakończ test')}</button>`}</div>`;}
function exStage(){const b=$('exStage');if(!b)return;b.innerHTML=exStageHtml();exEmo(b);}
/* only the task changes; the clock and the map stay where they are */
function exGo(i){exStop();exSheetOff();const was=exAt(),all=exTasks();i=Math.max(0,Math.min(all.length-1,i));EXS.t=i;EXS.part=activeLesson.exam.X.parts.findIndex(p=>p[0]===all[i].part);exSave();
  exStage();exPaintChips();exSeeChip(true);const b=$('exBar'),st=$('exStage');
  if(st){const top=st.getBoundingClientRect().top+scrollY-(b&&b.classList.contains('run')?b.offsetHeight*(b.getBoundingClientRect().height/b.offsetHeight||1):b?b.getBoundingClientRect().height+10:0)-(EXS.ph==='run'?10:0);if(scrollY>top||EXS.ph==='done')exTo(top,EXS.ph==='done');}
  exSlide(st,i===was?0:i>was?28:-28,0);}
const exPart=k=>exGo(exTasks().findIndex(t=>t.part===activeLesson.exam.X.parts[k][0]));
function exStart(){EXS=Object.assign(exFresh(),{ph:'run',left:activeLesson.exam.X.min*60});exSave();exDraw();exTo($('panel').getBoundingClientRect().top+scrollY-8,1);exSeeChip();exSlide(document.querySelector('#panel .ex'),0,18);exTickOn();}
/* only time with the test open counts; a sleeping phone or a hidden tab doesn't use it up */
function exTickOn(){clearInterval(EX_TICK);EX_LAST=Date.now();EX_TICK=setInterval(()=>{const now=Date.now(),d=Math.min(3,(now-EX_LAST)/1000);EX_LAST=now;
  if(!exIsMock()||EXS.ph!=='run'){clearInterval(EX_TICK);return;}if(!zones[current]||zones[current].type!=='exmock')return;
  EXS.left-=d;if(EXS.left<=0){EXS.left=0;exEnd(true);return;}const c=$('exTime');if(c)c.textContent=exClock();const tb=$('exTb');if(tb)tb.style.transform=`scaleX(${EXS.left/activeLesson.exam.X.min/60})`;const b=$('exClock');if(b)b.classList.toggle('late',EXS.left<600);
  if(Math.floor(EXS.left)%5===0)exSave();},1000);}
function exAsk(){const n=exEmptyN(exTasks());if(!n){exEnd();return;}
  const e=exTasks().map((T,i)=>[T,i]).filter(([T])=>exEmptyN([T]));
  exSheet(T2('Finish the test?','Zakończyć test?'),`<p class="ex-shp">${T2(`Answers still empty: ${n}. Tap a task to go back to it.`,`Puste odpowiedzi: ${n}. Dotknij zadania, aby do niego wrócić.`)}</p><div class="ex-em">${e.map(([T,i])=>`<button class="ex-chip" onclick="exGo(${i})" aria-label="${T2('Task','Zadanie')} ${T.n}" style="--p:0">${T.n}</button>`).join('')}</div><div class="ex-btns"><button class="btn secondary" onclick="exSheetOff()">${T2('Keep going','Pracuję dalej')}</button><button class="btn btn-gold" onclick="exEnd()">${T2('Finish','Zakończ')}</button></div>`);}
function exEnd(time){exStop();exSheetOff();clearInterval(EX_TICK);EXS.ph='done';EXS.part=0;EXS.t=0;EXS.time=time?1:0;exSave();const R=exResult();if(R.got>0)addScore(R.got*4);exResult();exDraw();exTop();const b=$('exRes');exSlide(b,0,18);exReveal(b);if(R.max&&R.got/R.max>=.8)setTimeout(()=>{try{burstConfetti();sfxBigWin();}catch(e){}},700);}
/* [points, out of, everything marked?] */
function exPartPts(Ts){let g=0,m=0,ok=true;Ts.forEach(T=>{m+=T.pts;if(T.wr){const S=exSelf(T);g+=S.sum;if(!S.done)ok=false;}else g+=exGot(T);});return [g,m,ok];}
/* the result so far, written to the learning log and the lesson's coins; until the text is marked it counts without it */
function exResult(){const all=exTasks(),A=exPartPts(all),auto=exPartPts(all.filter(t=>!t.wr)),R=A[2]?{got:A[0],max:A[1],full:true}:{got:auto[0],max:auto[1],full:false};
  if(!R.max)return R;   // only a text, not marked yet
  if(_HL){_HL.ok=R.got;_HL.bad=R.max-R.got;}recordZoneStars(R.got,R.max);
  try{_histSave('L',lessonStarsNow(),Math.round(100*R.got/R.max),[]);if(typeof TL!=='undefined'&&TL.stu)tlDone();}catch(e){console.warn('exam',e);}return R;}
function exResHtml(){const E=activeLesson.exam,X=E.X,R=(()=>{const all=exTasks(),A=exPartPts(all),a=exPartPts(all.filter(t=>!t.wr));return A[2]?{got:A[0],max:A[1],full:true}:{got:a[0],max:a[1]};})(),p=R.max?Math.round(100*R.got/R.max):0;
  const rows=X.parts.map(([k,n,e])=>{const r=exPartPts(exTasks().filter(t=>t.part===k));return {k,n,e,g:r[0],m:r[1],ok:r[2],p:Math.round(100*r[0]/r[1])};}),weak=rows.filter(r=>r.ok).sort((a,b)=>a.p-b.p)[0];
  const pass=X.pass&&R.full?(R.got>=X.pass?`${T2(`This would be a pass: you need ${X.pass} points (30%).`,`Taki wynik zdaje maturę: potrzeba ${X.pass} punktów (30%).`)}`:`${T2(`You need ${X.pass} points (30%) to pass. You are ${X.pass-R.got} short.`,`Do zdania potrzeba ${X.pass} punktów (30%). Brakuje jeszcze: ${X.pass-R.got}.`)}`):'';
  return `<div class="ex-res" id="exRes"><h2 class="title">${T2('Your result','Twój wynik')}</h2>${EXS.time?`<p class="sub">${T2('Time is up.','Czas minął.')}</p>`:''}<div class="ex-big"${R.max?'':' hidden'}>${exRing(p,`<u data-n="${p}">${p}</u>%`,X.pass&&R.full?30:0)}<span>${R.got} / ${R.max} ${T2('points','pkt')}${R.full?'':`<small>${T2('without the writing task','bez wypowiedzi pisemnej')}</small>`}</span></div>
   ${pass?`<p class="ex-pass">${pass}</p>`:''}${X.cam?caBand(X,rows):''}${R.full?'':`<p class="ex-tip">${T2(X.cam?'Compare your text with the example and mark it to see your result.':'Mark your text in the Writing part to see the full result.',X.cam?'Porównaj swój tekst z przykładem i oceń go, aby zobaczyć wynik.':'Oceń swój tekst w części Wypowiedź pisemna, aby zobaczyć pełny wynik.')} <button class="seg" onclick="exPart(${X.parts.length-1})">${T2('Mark it now','Oceń teraz')}</button></p>`}
   <div class="ex-rows">${rows.map((r,k)=>`<button class="xk-${r.k}" onclick="exPart(${k})"><span>${gcL(r.n)}</span><i><em style="width:${r.ok?r.p:0}%"></em></i><b>${r.ok?r.g:'?'} / ${r.m}</b></button>`).join('')}</div>
   <div class="ex-btns">${weak&&weak.p<90&&!X.cam?`<button class="btn btn-gold" onclick="exLeave('ex-${X.id}-${weak.k}')">${T2('Practise','Poćwicz')}: ${gcL(weak.n)} →</button>`:''}<button class="btn secondary" onclick="exRestart()">${T2('Take the test again','Rozwiąż test jeszcze raz')}</button></div></div>`;}
/* a new attempt is a new entry in the learning log */
function exRestart(){EXS=exFresh();exSave();if(_HL){_HL.key=null;_HL.ok=_HL.bad=0;_HL.s0=todayRec().s||0;}exDraw();exTop();exSlide(document.querySelector('#panel .ex'),0,14);}
function exLeave(id){if(typeof TL==='undefined'||!TL.stu)showCourse();openLesson(id);}   // with a student chosen, openLesson keeps the student (teacher.js)

/* ---------- lessons ---------- */
const EX_BY={};
Object.values(EXAMS).forEach(X=>{
  const unit={id:'ex-'+X.id,track:'adults',level:X.lv,topic:'Exam prep',title:X.name.split('¦')[0],badge:'Exam prep',extra:true,lessons:[]};X.lessons=unit.lessons;
  const add=(id,E,zs,e)=>{const l={id:'ex-'+X.id+'-'+id,exam:Object.assign({X,id},E),lv:{track:'adults',level:X.lv},bonus_lesson:true,num:'',title:'',emoji:e,zones:zs,bonus:null,unit};unit.lessons.push(l);EX_BY[l.id]=l;};
  X.parts.forEach(([p,n,e])=>{const rows=X.tasks.map((r,i)=>[r,i+1]).filter(([r])=>r[1]===p);
    const tasks=p==='W'?X.data.P[rows[0][0][0]].map((d,i)=>{const T=exWrite(X,rows[0][0],rows[0][1],d);T.id='w'+i;if(d.form){T.label=d.form.split('¦')[0];PL_UI[T.label]=d.form.split('¦')[1];}return T;}):rows.map(([r,k])=>exTask(X,'P',r,k));
    add(p,{part:n,tasks},[...(p==='W'?[{type:'exinfo',label:'How it is marked'}]:[]),...tasks.map(T=>({type:'ext',label:T.label,task:T.id}))],e);});
  ['M1','M2'].forEach(m=>add(m,{mock:true,paper:m,tasks:exPaper(X,m)},[{type:'exmock',label:'Mock test'}],'📝'));
});
const exTitle=l=>{const E=l.exam;return E.head?gcL(E.head):E.mock?`${T2('Mock test','Próbny egzamin')} ${E.paper[1]}`:gcL(E.part);};
function exNames(){Object.values(EX_BY).forEach(l=>{const E=l.exam;l.title=gcL(E.X.name)+': '+exTitle(l);if(E.intro){l.intro=gcL(E.intro);return;}
  l.intro=E.mock?T2(`A full test in the format of the exam: ${E.X.min} minutes, then your result and the reason for every answer.`,`Cały test w formacie egzaminu: ${E.X.min} minut, a potem wynik i wyjaśnienie każdej odpowiedzi.`):E.id==='W'?T2('See what you get points for, write your texts and compare them with examples.','Zobacz, za co są punkty, napisz teksty i porównaj je z przykładami.'):T2('Every type of task from this part of the exam. Check each one and read why.','Wszystkie typy zadań z tej części egzaminu. Sprawdź każde i przeczytaj wyjaśnienia.');});}
exNames();
GRADED.add('ext');GRADED.add('exmock');
(function(){
  const _rz=renderZone;renderZone=function(i){const z=zones[i];if(z){if(z.type==='ext')return exPractice(i);if(z.type==='exinfo')return exInfo();if(z.type==='exmock')return exMock(i);}return _rz.apply(this,arguments);};
  const _zt=zoneTasks;zoneTasks=function(z){if(z.type==='exinfo')return 10;if(z.type==='exmock')return Math.round((activeLesson&&activeLesson.exam?activeLesson.exam.X.min:115)*60/11);
    if(z.type==='ext'){const l=Object.values(EX_BY).find(l=>l.zones.some(x=>x.task===z.task&&x.label===z.label)),T=l&&l.exam.tasks.find(t=>t.id===z.task);return !T?5:T.wr?(({e8:82,mp:120,mr:220})[T.wr.id]||Math.round(T.wr.words[1]*.9)):T.items.length*2+(T.text||T.cards?6:0)+(T.items.some(x=>x.rec)?T.items.length*2:T.rec?6:0);}return _zt(z);};
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return EX_BY[id]?true:_lu(id);};
  const _ol=openLesson;openLesson=function(id){const l=typeof id==='object'?id:EX_BY[id];exStop();clearInterval(EX_TICK);
    if(!l||!l.exam)return _ol.apply(this,arguments);
    exNames();EXS=exFresh();const r=_ol.call(this,l);exSheetOff(true);
    if(activeLesson===l){bonusShown=true;exLoad();$('timerPill').textContent=(l.exam.X.cam?'Cambridge':T2('Exam prep','Egzaminy'))+' · '+(l.exam.X.show||l.lv.level);document.body.classList.add('in-exam');
      if(l.exam.mock){go(1);if(EXS.ph==='run')setTimeout(()=>_comboToastText(T2('Welcome back, your answers are here','Twoje odpowiedzi czekają')),300);}if(EXS.ph==='run')exTickOn();exSeeChip();}
    return r;};
  const _go=go;go=function(){exStop();exSheetOff(true);return _go.apply(this,arguments);};
  /* leaving goes back to the exam page and never changes the learner's level or what is unlocked */
  const _sc=showCourse;showCourse=function(){const l=activeLesson,E=l&&l.exam;exStop();exSheetOff(true);clearInterval(EX_TICK);if(E&&E.mock&&EXS.ph==='run')exSave();document.body.classList.remove('in-exam');
    if(!E)return _sc.apply(this,arguments);
    const keep=JSON.stringify([C.profile||null,C.placed||{}]);const r=_sc.apply(this,arguments);[C.profile,C.placed]=JSON.parse(keep);saveProgress();
    if(VIEW.track!=='class'){VIEW={track:(E.X.cam?'cambridge/':'exam/')+E.X.id,level:null};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();}return r;};
  const _rw=rLessonWelcome;rLessonWelcome=function(){let h=_rw.apply(this,arguments);if(activeLesson&&activeLesson.exam)h=h.replace('BONUS LESSON',T2('EXAM PREP','EGZAMINY'));return h;};
  const _fin=rLessonFinish;rLessonFinish=function(){const l=activeLesson,E=l&&l.exam;let h=_fin.apply(this,arguments);if(!E)return h;
    const ls=E.X.lessons,n=ls[ls.indexOf(l)+1];
    h=h.replace(/<p class="sub">You finished <b>[^<]*<\/b>[^]*?<\/p>/,`<p class="sub">${T2('You finished','Ukończono')} <b>${l.title}</b></p>`).replace('🗺️ Back to course','🎯 '+T2('Back to exam prep','Wróć do egzaminów'));
    if(n)h=h.replace(/(<button class="btn secondary" onclick="showCourse\(\)">[^<]*<\/button>)/,`$1<button class="btn btn-gold" onclick="exLeave('${n.id}')">${T2('Next','Dalej')}: ${exTitle(n)} →</button>`);return h;};
  const _sl=setLang;setLang=function(){LANG=arguments[0];exNames();return _sl.apply(this,arguments);};
})();

/* ---------- pages ---------- */
const exDays=X=>{const d=Math.ceil((new Date(X.date+'T09:00:00')-Date.now())/864e5);return d>0?d:0;};
function exWhen(X){const n=exDays(X);if(!n)return '';const d=new Date(X.date+'T09:00:00').toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB',{day:'numeric',month:'long',year:'numeric'});return `${d} · ${T2(n===1?'1 day left':n+' days left',n===1?'został 1 dzień':'zostało dni: '+n)}`;}
/* how well a part goes: the best result of its practice, in percent */
const exBest=id=>histList().reduce((m,e)=>e.l===id&&e.p!=null?Math.max(m,e.p):m,-1);
/* what to do now: an open test, then parts not done yet, then the mock tests, then the weakest part */
function exNext(X){const run=X.lessons.find(l=>{if(!l.exam.mock)return false;try{return (JSON.parse(localStorage.getItem('exm::'+l.id)||'{}')).ph==='run';}catch(e){return false;}});
  if(run)return [run,T2('Continue your test','Dokończ test')];const n=X.lessons.find(l=>!lessonDone(l.id));if(n)return [n,X.lessons.some(l=>lessonDone(l.id))?T2('Next step','Następny krok'):T2('Start here','Zacznij tutaj')];
  const w=X.lessons.filter(l=>!l.exam.mock).sort((a,b)=>exBest(a.id)-exBest(b.id))[0];return [w,T2('Practise your weakest part','Poćwicz najsłabszą część')];}
/* the last mock test results, oldest first */
function exTrend(X){const h=histList().filter(e=>e.p!=null&&EX_BY[e.l]&&EX_BY[e.l].exam.X===X&&EX_BY[e.l].exam.mock).slice(-8);if(h.length<2)return '';
  return `<div class="ex-trend"><h4>${T2('Your results so far','Twoje dotychczasowe wyniki')}</h4><div class="ex-tr">${h.map(e=>`<div><b>${e.p}%</b><i style="height:${Math.max(4,e.p*.7)}px"></i><small>${T2('Test','Test')} ${EX_BY[e.l].exam.paper[1]}</small></div>`).join('')}</div></div>`;}

/* The exam pages (2026-12-30, user: "more professional and user friendly, too much going on"):
   one light sheet, plain rows with a line between them, one gold button. Cambridge (cam.js) uses the same pieces. */
const xpLock=l=>typeof needsPremium==='function'&&needsPremium(l);
const xpRow=(ic,name,note,end,click,cls)=>`<button class="xp-row ${cls||''}" onclick="${click}">${ic}<span class="xp-n"><b>${name}</b>${note?`<small>${note}</small>`:''}</span>${end?`<span class="xp-e">${end}</span>`:''}${xpIc('go','xp-ch')}</button>`;
/* every level and every skill has its own colour (exampro.css) */
const xpLv=s=>'xl-'+(s==='Pre A1'?'A0':s);
const xpKind=E=>E.mock?'T':String(E.id)[0];
/* a lesson: what it is, and on the right the best result or "Premium" */
function xpLesson(l,note){const E=l.exam,r=C.lessons[l.id],bp=exBest(l.id);
  if(E.mock){let s=null;try{s=JSON.parse(localStorage.getItem('exm::'+l.id)||'null');}catch(e){}if(s&&s.ph==='run')note=`${T2('In progress, time left','Rozpoczęty, zostało')}: ${Math.ceil(s.left/60)} min`;}
  const end=xpLock(l)?`<i class="xp-pm">${xpIc('lock')}Premium</i>`:bp>=0?`<b>${bp}%</b>`:r&&r.done?xpIc('ok','xp-ok'):'';
  return xpRow(`<span class="xp-i">${xpIc(xpKind(E))}</span>`,exTitle(l),note,end,`openLesson('${l.id}')`,'xk-'+xpKind(E));}
const xpNote=l=>{const E=l.exam,n=E.tasks.length,q=E.tasks.reduce((a,t)=>a+t.items.length,0);
  return E.mock?`${E.tasks.reduce((a,t)=>a+t.pts,0)} ${T2('points','pkt')} · ${E.X.min} min`:E.id==='W'?T2(`${n} texts with examples`,`Teksty: ${n}, z przykładami`):`${T2('Tasks','Zadania')}: ${n} · ${T2('questions','pytania')}: ${q}`;};
/* the three parts of an exam page; the page opens on practice */
let XP_TAB={};
function xpTab(id,k){XP_TAB[id]=k;const b=$('xpBody');if(!b)return;const X=EXAMS[id]||CAMS[id];document.querySelectorAll('.xp-tabs button').forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});
  b.innerHTML=xpBody(X);exEmo(b);try{if(LANG==='pl')applyLang(b);}catch(e){}exSlide(b,0,8);}
function xpTabKey(e){if(!/^Arrow(Left|Right)$/.test(e.key))return;const a=[...document.querySelectorAll('.xp-tabs button')],n=a[(a.indexOf(document.activeElement)+(e.key==='ArrowRight'?1:-1)+a.length)%a.length];n.click();n.focus();}
const xpBody=X=>(X.cam?caBody:exBodyPage)(X,XP_TAB[X.id]||'p');
/* sheet for one exam: back, name, one line of facts, one gold button, three tabs */
function xpSheet(X,up,name,facts,next,tabs){const cur=XP_TAB[X.id]||'p',[l,t]=next;
  return `<div class="panel xp ${xpLv(X.show||X.lv)}"><div class="xp-hero"><button class="xp-back" onclick="nav('${up[0]}')">${xpIc('back')}${up[1]}</button>
   <header class="xp-h"><i class="xp-lv">${X.show||X.lv}</i><div><h2 class="tc-raw">${name}</h2><p>${facts}</p></div></header>
   <button class="btn btn-gold xp-go" onclick="openLesson('${l.id}')">${t}: ${exTitle(l)}</button></div>
   <div class="xp-tabs" role="tablist" onkeydown="xpTabKey(event)">${tabs.map(([k,n])=>`<button role="tab" data-k="${k}" aria-selected="${k===cur}" tabindex="${k===cur?0:-1}" aria-controls="xpBody" onclick="xpTab('${X.id}','${k}')">${n}</button>`).join('')}</div>
   <div id="xpBody" role="tabpanel">${xpBody(X)}</div></div>`;}
const xpDone=(d,n)=>d?`<small>${d} / ${n}</small>`:'';
function exHome(){return `<div class="panel xp xl-B1"><div class="xp-hero"><h2 class="xp-t">${T2('Exams','Egzaminy')}</h2><p class="xp-s">${T2('Choose your exam. Practise it part by part, then take a full test.','Wybierz swój egzamin. Ćwicz go część po części, a potem rozwiąż cały test.')}</p></div>
  <h3 class="xp-g">${T2('Polish school exams','Egzaminy szkolne')}</h3><div class="xp-list">${Object.values(EXAMS).map(X=>xpRow(`<i class="xp-lv">${X.lv}</i>`,gcL(X.name),exWhen(X),xpDone(X.lessons.filter(l=>lessonDone(l.id)).length,X.lessons.length),`nav('exam/${X.id}')`,xpLv(X.lv))).join('')}</div>
  <h3 class="xp-g">${T2('International exams','Egzaminy międzynarodowe')}</h3><div class="xp-list">${xpRow('<i class="xp-lv sm">A1–C2</i>','Cambridge English',T2('Eight exams, from Starters to Proficiency','Osiem egzaminów, od Starters do Proficiency'),'',"nav('cambridge')",'xl-C1')}</div></div>`;}
function exPage(X){return xpSheet(X,['exam',T2('Exams','Egzaminy')],gcL(X.name),exWhen(X)||gcL(X.sub),exNext(X),[['p',T2('Practice','Ćwiczenia')],['t',T2('Mock tests','Próbne testy')],['i',T2('About','O egzaminie')]]);}
function exBodyPage(X,k){const P=X.tasks.reduce((a,r)=>a+r[2],0);
  if(k==='p')return `<div class="xp-list">${X.lessons.filter(l=>!l.exam.mock).map(l=>xpLesson(l,xpNote(l))).join('')}</div>`;
  if(k==='t')return `<p class="xp-s">${T2('A full exam with a clock. You see your result and the reasons at the end.','Cały egzamin na czas. Wynik i wyjaśnienia zobaczysz na końcu.')}</p><div class="xp-list">${X.lessons.filter(l=>l.exam.mock).map(l=>xpLesson(l,xpNote(l))).join('')}</div>${exTrend(X)}`;
  return `<p class="xp-s">${X.tasks.length} ${T2('tasks','zadań')} · ${P} ${T2('points','punktów')} · ${X.min} ${T2('minutes','minut')}${exWhen(X)?` · ${T2('starts at 9:00','początek o 9:00')}`:''}</p>
   <dl class="xp-dl">${X.parts.map(([p,n])=>{const r=X.tasks.map((t,i)=>[t,i+1]).filter(([t])=>t[1]===p);return `<div class="xk-${p}"><dt>${gcL(n)}<small>${r.reduce((a,[t])=>a+t[2],0)} ${T2('points','pkt')}</small></dt><dd>${r.map(([t,i])=>`<span>${i}. ${LANG==='pl'?PL_UI[t[3]]||t[3]:t[3]}</span>`).join('')}</dd></div>`;}).join('')}</dl>
   <p class="gc-src">${T2('All tasks were written for Leogrow in the format of the exam. They are not official CKE papers. The number of tasks and points can change a little from year to year, so check the official information at cke.gov.pl before the exam.','Wszystkie zadania powstały dla Leogrow w formacie egzaminu. To nie są oficjalne arkusze CKE. Liczba zadań i punktów może się trochę zmieniać co roku, więc przed egzaminem sprawdź oficjalne informacje na cke.gov.pl.')}${X.id==='mp'?' '+T2('The matura also has a spoken part, which is not here yet.','Matura ma też część ustną, której tu jeszcze nie ma.'):''}${X.id==='mr'?' '+T2('There is no minimum score at the extended level. Universities look at your result in percent.','Na poziomie rozszerzonym nie ma progu zdania. Dla uczelni liczy się wynik w procentach.'):''}</p>`;}
(function(){
  const _rc=renderCourse;renderCourse=function(){const m=VIEW&&/^exam(?:\/(.+))?$/.exec(VIEW.track||'');
    document.body.classList.remove('xp-page');if(!m)return _rc.apply(this,arguments);
    if(typeof PT!=='undefined')PT=null;const X=m[1]&&EXAMS[m[1]];if(m[1]&&!X)VIEW.track='exam';
    document.body.classList.remove('mh-on','biz','biz-page');document.body.classList.add('adult','xp-page');
    $('courseView').innerHTML=courseShell(testerBar()+`<div class="gc-page ex-page">${X?exPage(X):exHome()}</div>`);
    try{emojify($('courseView'));}catch(e){}try{if(LANG==='pl')applyLang($('courseView'));}catch(e){}};
  const _sn=sideNav;sideNav=function(){let h=_sn.apply(this,arguments);if(!gcAdult())return h;
    const it=`<a href="#" class="sn-item ex-sn ${VIEW&&/^exam/.test(VIEW.track||'')?'on':''}" onclick="PT=null;nav('exam');return false;"><span>🎯</span><b>${T2('Exam prep','Egzaminy')}</b></a>`;
    const g=h.indexOf('gc-sn'),k=h.indexOf('</a>',g<0?0:g);return k>-1?h.slice(0,k+4)+it+h.slice(k+4):h;};
})();
