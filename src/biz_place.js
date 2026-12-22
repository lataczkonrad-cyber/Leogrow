/* ---------- Business English placement test (free, ~12 min) ----------
   36 questions, 12 per level (B1 → B2 → C1). Grammar for work, the right
   phrase for a situation, tone/register and business vocabulary (4 per level).
   Wrong answers are always close to the right one (same form or meaning).
   Result = the first level you haven't mastered (under 8/12), saved to C.placed.business. */
const BZP_Q=[
 /* ---- B1 ---- */
 {lv:'B1',k:'Grammar',q:'Our sales ___ by 12% last quarter.',o:['rose','have risen','are rising','rise'],c:0},
 {lv:'B1',k:'Phrase',q:'You want to start a meeting. What do you say?',o:["Right, let's get started.","Right, let's wrap up.","Right, let's move on.","Right, let's take a break."],c:0},
 {lv:'B1',k:'Email',q:"The best first line of a reply to a customer's email:",o:['Thank you for your email.','Thank you in advance.','I look forward to your email.','Further to my email,'],c:0},
 {lv:'B1',k:'Vocabulary',q:'All the money a company receives from sales, before costs, is its…',o:['revenue','profit','margin','budget'],c:0},
 {lv:'B1',k:'Grammar',q:'I ___ for this company since 2019.',o:['have worked','work','am working','worked'],c:0},
 {lv:'B1',k:'Phrase',q:'You did not understand a number on the call. You say:',o:['Sorry, could you repeat that figure?','Sorry, could you repeat me that figure?','Sorry, could you say again that figure?','Sorry, could you tell that figure again?'],c:0},
 {lv:'B1',k:'Vocabulary',q:'A document asking a client to pay for work you have done is an…',o:['invoice','receipt','quote','order form'],c:0},
 {lv:'B1',k:'Grammar',q:'Our new model is ___ than the old one.',o:['cheaper','more cheap','more cheaper','cheapest'],c:0},
 {lv:'B1',k:'Meetings',q:'"Let\'s move on to the next point on the ___."',o:['agenda','minutes','memo','timetable'],c:0},
 {lv:'B1',k:'Phrase',q:'In a presentation, you want to show a chart. You say:',o:['If you look at this chart, you can see…','If you look to this chart, you can see…','If you see at this chart, you can look…','If you watch this chart, you can see…'],c:0},
 {lv:'B1',k:'Vocabulary',q:'A company that sells you the materials or goods you need is your…',o:['supplier','client','competitor','consumer'],c:0},
 {lv:'B1',k:'Vocabulary',q:'The final date by which a piece of work must be finished is the…',o:['deadline','timeline','milestone','schedule'],c:0},
 /* ---- B2 ---- */
 {lv:'B2',k:'Grammar',q:'If we ___ the price, we would lose our margin.',o:['lowered','lower','had lowered','would lower'],c:0},
 {lv:'B2',k:'Negotiating',q:'You want to offer something only on a condition. Best phrase:',o:["We could agree to that, provided that you sign for two years.","We could agree to that, unless you sign for two years.","We could agree to that, even if you sign for two years.","We could agree to that, so that you sign for two years."],c:0},
 {lv:'B2',k:'Tone',q:'Which sentence is the most polite way to disagree?',o:["I see your point, but I'm not sure that would work.","I see your point, but that simply won't work.","I see your point, but you're wrong about this.","I see your point, and that's why it won't work."],c:0},
 {lv:'B2',k:'Vocabulary',q:'The part of a market that a company controls is its market…',o:['share','stake','quota','portion'],c:0},
 {lv:'B2',k:'Grammar',q:'The report ___ by the finance team before Friday.',o:['will be checked','will check','will have checked','will be checking'],c:0},
 {lv:'B2',k:'Trends',q:'Sales went up quickly and suddenly. They…',o:['soared','levelled off','dipped','stagnated'],c:0},
 {lv:'B2',k:'Email',q:'A good way to remind someone politely:',o:['Just a quick reminder that the report is due on Friday.','I must remind you that the report is due on Friday.',"Don't forget, the report is due on Friday!",'You are reminded that the report was due on Friday.'],c:0},
 {lv:'B2',k:'Grammar',q:'By the end of the year, we ___ three new offices.',o:['will have opened','will open','will be opening','have opened'],c:0},
 {lv:'B2',k:'Problem-solving',q:'"We need to find the ___ cause of the problem, not just fix the symptoms."',o:['root','ground','base','stem'],c:0},
 {lv:'B2',k:'Vocabulary',q:'A person who owns shares in a company is a…',o:['shareholder','stakeholder','stockbroker','trustee'],c:0},
 {lv:'B2',k:'Vocabulary',q:'The regular costs of running a business, like rent, electricity and insurance, are…',o:['overheads','assets','turnover','dividends'],c:0},
 {lv:'B2',k:'Vocabulary',q:'A company cuts jobs to reduce costs. It is…',o:['downsizing','upselling','onboarding','benchmarking'],c:0},
 /* ---- C1 ---- */
 {lv:'C1',k:'Grammar',q:'___ we known about the delay, we would have informed the client.',o:['Had','If','Should','Were'],c:0},
 {lv:'C1',k:'Tone',q:'The most diplomatic way to say "Your plan won\'t work":',o:['I wonder whether the plan might need a little more work on the timeline.',"I'm afraid the plan will need much more work on the timeline.",'Frankly, the plan needs a lot more work on the timeline.','Obviously, the plan needs more work on the timeline.'],c:0},
 {lv:'C1',k:'Grammar',q:'Not only ___ the target, but we also cut costs.',o:['did we meet','we met','we did meet','met we'],c:0},
 {lv:'C1',k:'Vocabulary',q:'"The merger will create ___ that save us €2m a year."',o:['synergies','liabilities','overheads','write-offs'],c:0},
 {lv:'C1',k:'Leadership',q:'You give feedback on weak work. Which is best?',o:["The structure works well; the data section could be stronger if we add sources.","The structure works well, but the data section is weak and must be redone.","The data section is weak, but I suppose the structure is fine.","Great work overall! The data section is fine as it is."],c:0},
 {lv:'C1',k:'Idiom',q:'"We need to ___ on this decision now; waiting costs money."',o:['pull the trigger','pull the plug','pull our weight','pull strings'],c:0},
 {lv:'C1',k:'Grammar',q:'It is essential that every manager ___ the new policy.',o:['follow','follows','followed','is following'],c:0},
 {lv:'C1',k:'Crisis',q:'A public apology after a data leak should start with:',o:['We sincerely apologise and take full responsibility.','We sincerely apologise if anyone felt affected.','We apologise, although the fault lies with our provider.','We regret that some customers have chosen to complain.'],c:0},
 {lv:'C1',k:'Hedging',q:'Which sentence sounds most cautious and professional?',o:['The figures would appear to suggest a slight slowdown.','The figures clearly show a slight slowdown.','The figures prove that there is a slowdown.','The figures definitely suggest a slowdown.'],c:0},
 {lv:'C1',k:'Vocabulary',q:'Thinking about the long-term future of the business, not just this quarter:',o:['strategic','tactical','operational','logistical'],c:0},
 {lv:'C1',k:'Vocabulary',q:'Careful checks on a company before you buy it or invest in it are called due…',o:['diligence','process','care','caution'],c:0},
 {lv:'C1',k:'Vocabulary',q:'A company that cannot pay its debts when they are due is facing…',o:['insolvency','liquidity','solvency','leverage'],c:0}
];
const BZP_PASS=8, BZP_STOP=6;
let BZP=null;   // {q:[shuffled per level], i, ans:{idx:true/false/null}, done}
function bzpShuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function bzpStart(){
  const q=[];['B1','B2','C1'].forEach(lv=>bzpShuf(BZP_Q.filter(x=>x.lv===lv)).forEach(x=>{const ord=bzpShuf(x.o.map((t,k)=>k));q.push({x,ord});}));
  BZP={q,i:0,ans:{},pick:null,done:false,stop:false};
  BZ_PAGE='';nav('business','placement');try{window.scrollTo(0,0);}catch(e){}
}
function bzpScore(lv){let ok=0,n=0;BZP.q.forEach((it,k)=>{if(it.x.lv!==lv)return;n++;if(BZP.ans[k]===true)ok++;});return {ok,n};}
function bzpLevel(){
  for(const lv of ['B1','B2','C1']){if(bzpScore(lv).ok<BZP_PASS)return lv;}
  return 'C1+';
}
function bzpPick(k){   // the answer lights up in place, then the next card slides in
  if(!BZP||BZP.done||BZP.pick!==null)return;
  const it=BZP.q[BZP.i],good=it.ord[k]===it.x.c;BZP.pick=k;BZP.ans[BZP.i]=good;
  const c=document.getElementById('bzplCard');if(!c){renderCourse();}
  else c.querySelectorAll('.bzx-opt').forEach((b,x)=>{const l=b.querySelector('.bzx-let');b.disabled=true;
    if(it.ord[x]===it.x.c){b.classList.add('ok');l.innerHTML=bzI('check',15);bzPop(l);}else if(x===k){b.classList.add('no');l.innerHTML=bzI('cross',15);bzNudge(b);}else b.classList.add('dim');});
  const at=BZP;setTimeout(()=>{if(BZP===at&&BZP.pick!==null)bzpNext();},good?650:1100);
}
function bzpSkip(){if(!BZP||BZP.pick!==null)return;BZP.ans[BZP.i]=null;bzpNext();}
function bzpNext(){
  if(!BZP)return;
  BZP.pick=null;
  const cur=BZP.q[BZP.i],nxt=BZP.q[BZP.i+1];
  // end of a level block: if this level was clearly too hard, stop here
  if(nxt&&nxt.x.lv!==cur.x.lv&&bzpScore(cur.x.lv).ok<BZP_STOP){BZP.stop=true;bzpFinish();return;}
  if(!nxt){bzpFinish();return;}
  BZP.i++;
  const c=document.getElementById('bzplCard');if(!c){renderCourse();return;}
  const show=()=>{const it=BZP.q[BZP.i];c.innerHTML=bzpCardHtml(it);const n=BZP.q.length;
    const pill=document.getElementById('bzplPill'),em=document.querySelector('.bzpl-prog em'),sm=document.querySelector('.bzpl-prog small');
    if(pill)pill.textContent=it.x.lv+' · '+it.x.k;if(em)em.style.transform=`scaleX(${BZP.i/n})`;if(sm)sm.textContent=`${BZP.i+1} / ${n}`;
    [...c.querySelectorAll('.bzx-q,.bzx-opt,.bzpl-foot')].forEach((x,k)=>bzRise(x,k*35,0,34));};
  const a=bzAnim(c.firstElementChild,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-34px)'}],170,{fill:'forwards',easing:'ease-in'});
  if(a){c.inert=true;a.onfinish=()=>{c.inert=false;show();};}else show();
}
/* A–D or 1–4 on a keyboard */
document.addEventListener('keydown',ev=>{
  if(!BZP||BZP.done||ev.ctrlKey||ev.metaKey||ev.altKey||!document.getElementById('bzplCard')||document.getElementById('bzplCard').inert||/INPUT|TEXTAREA/.test((ev.target&&ev.target.tagName)||'')||document.getElementById('authModal'))return;
  const k='abcd'.indexOf(ev.key.toLowerCase()),n='1234'.indexOf(ev.key),x=k>-1?k:n;if(ev.key.length===1&&x>-1)bzpPick(x);
});
function bzpFinish(){
  BZP.done=true;
  const lv=bzpLevel();
  C.placed=C.placed||{};C.placed.business=lv;
  try{saveProgress();}catch(e){}
  BZ_F=lv==='C1+'?'C1':lv;
  renderCourse();try{window.scrollTo(0,0);}catch(e){}
  const p=document.querySelector('.bz-page');bzReveal(p,'.bzp-hero,.bzx-card');if(p){bzAnim(p.querySelector('.bzpl-big b'),[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],620,{delay:260});bzBarsIn(p);}
}
function bzpGo(){
  const r=(C.placed&&C.placed.business)||'B1',lv=r==='C1+'?'C1':r;
  BZ_F=lv;BZP=null;
  const u=BZ_UNITS.filter(x=>x.level===lv).find(x=>x.lessons.some(l=>!lessonDone(l.id)))||BZ_UNITS.find(x=>x.level===lv);
  nav('business',u?u.id:null);try{window.scrollTo(0,0);}catch(e){}
}
function bzpHomeBtn(){
  const r=C.placed&&C.placed.business;
  return `<button class="bzx-btn outw" onclick="bzpStart()">${bzI('target',16)}<span>${r?`${bzT('Your level','Twój poziom')}: ${r} · ${bzT('retake the test','powtórz test')}`:bzT('Find your level · 12 min','Sprawdź swój poziom · 12 min')}</span></button>`;
}
function bzpCardHtml(it){
  return `<div class="bzpl-in"><div class="bzx-q"><span class="bzx-qn">${BZP.i+1}</span><b>${it.x.q}</b></div>
     <div class="bzx-opts">${it.ord.map((oi,k)=>`<button class="bzx-opt" onclick="bzpPick(${k})"><span class="bzx-let">${'ABCD'[k]}</span><span>${it.x.o[oi]}</span></button>`).join('')}</div>
     <div class="bzpl-foot"><button class="bzx-btn sm out" onclick="bzpSkip()">${bzT("I don't know, skip","Nie wiem, pomiń")}</button></div></div>`;
}
function bzPlaceHtml(){
  const back=`<button class="bz-backlink" onclick="BZP=null;nav('business')">${BZ_ICON.back}<span>Business English</span></button>`;
  if(!BZP||!BZP.q)return back+bzpIntroHtml();
  if(BZP.done)return back+bzpResultHtml();
  if(BZP.pick!==null){BZP.pick=null;delete BZP.ans[BZP.i];}   // the page was redrawn (language switch) in the middle of an answer
  const it=BZP.q[BZP.i],n=BZP.q.length;
  return back+`<section class="bzp-hero bzpl-hero run"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand"><span class="bzp-uic big">${bzI('target',26)}</span><b>${bzT('Placement test','Test poziomujący')}</b></div><span class="bzp-pill" id="bzplPill">${it.x.lv} · ${it.x.k}</span></div>
     <div class="bzpl-prog"><i><em style="transform:scaleX(${BZP.i/n})"></em></i><small>${BZP.i+1} / ${n}</small></div></div></section>
   <section class="bzx-card bzpl-card" id="bzplCard">${bzpCardHtml(it)}</section>`;
}
function bzpIntroHtml(){
  return `<section class="bzp-hero bzpl-hero"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand"><span class="bzp-uic big">${bzI('target',26)}</span><b>${bzT('Placement test','Test poziomujący')}</b></div><span class="bzp-pill on">${BZ_ICON.check}${bzT('Free','Za darmo')}</span></div>
    <h1>${bzT('Find your Business English level','Sprawdź swój poziom Business English')}</h1>
    <p>${bzT('Grammar for work, the right phrase for a situation, polite tone and business vocabulary. If you don\'t know an answer, just skip it.','Gramatyka w pracy, właściwy zwrot do sytuacji, uprzejmy ton i słownictwo biznesowe. Jeśli nie znasz odpowiedzi, po prostu pomiń.')}</p>
    <div class="bzp-facts">${bzFact('checks',36,bzT('short questions','krótkich pytań'))}${bzFact('clock','12 min','')}${bzFact('chart','B1 – C1','')}</div>
    <div class="bzp-cta"><button class="bzx-btn gold big" onclick="bzpStart()"><span>${bzT('Start the test','Zacznij test')}</span>${BZ_ICON.arrow}</button></div></div></section>`;
}
function bzpResultHtml(){
  const r=bzpLevel(),lv=r==='C1+'?'C1':r;
  const u=BZ_UNITS.filter(x=>x.level===lv).find(x=>x.lessons.some(l=>!lessonDone(l.id)))||BZ_UNITS.find(x=>x.level===lv);
  const msg={
    'B1':[bzpScore('B1').ok<BZP_STOP?'Start with B1. Business English is easiest after general English at about B1, so the Teens & Adults course can help too.':'Start with B1: you know the basics, now make them sound professional.',
          bzpScore('B1').ok<BZP_STOP?'Zacznij od B1. Business English najlepiej idzie po ogólnym angielskim na poziomie około B1, więc pomocny może być też kurs Teens & Adults.':'Zacznij od B1: znasz podstawy, teraz nadaj im profesjonalny ton.'],
    'B2':['Start with B2: you handle everyday work English, now negotiate, persuade and write with confidence.','Zacznij od B2: radzisz sobie z codziennym angielskim w pracy, teraz negocjuj, przekonuj i pisz pewnie.'],
    'C1':['Start with C1: lead, influence and handle difficult conversations with nuance.','Zacznij od C1: prowadź, wpływaj na innych i prowadź trudne rozmowy z wyczuciem.'],
    'C1+':['Excellent! You passed every level. Go to C1 for the most advanced lessons and case studies.','Świetnie! Wszystkie poziomy zaliczone. Wybierz C1, gdzie są najbardziej zaawansowane lekcje i studia przypadków.']}[r];
  const rows=['B1','B2','C1'].map(l=>{const s=bzpScore(l),asked=BZP.q.some((it,k)=>it.x.lv===l&&k<=BZP.i);
    return `<div class="bzpl-row ${s.ok>=BZP_PASS?'pass':''}"><span class="bzp-lvb">${l}</span><i><em style="width:${asked?Math.round(100*s.ok/s.n):0}%"></em></i><b>${asked?`${s.ok} / ${s.n}`:bzT('not tested','nie sprawdzono')}</b></div>`;}).join('');
  return `<section class="bzp-hero bzpl-hero"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand"><span class="bzp-uic big">${bzI('flag',26)}</span><b>${bzT('Your result','Twój wynik')}</b></div><span class="bzp-pill on">${BZ_ICON.check}${bzT('Saved','Zapisano')}</span></div>
    <div class="bzpl-big"><span>${bzT('Your Business English level','Twój poziom Business English')}</span><b>${r==='C1+'?'C1':r}</b></div>
    <p>${bzT(msg[0],msg[1])}</p>
    <div class="bzp-cta"><button class="bzx-btn gold big" onclick="bzpGo()"><span>${bzT('Start','Zacznij')}: ${lv}${u?` · ${u.title}`:''}</span>${BZ_ICON.arrow}</button><button class="bzx-btn outw" onclick="bzpStart()">${bzI('redo',15)}<span>${bzT('Retake','Powtórz')}</span></button></div></div></section>
   <section class="bzx-card"><div class="bzx-ct"><span class="bzx-ki">${bzI('chart',16)}</span><b>${bzT('Score by level','Wynik na poziomach')}</b></div><div class="bzpl-rows">${rows}</div>
    <p class="bzpl-note">${bzT(`You pass a level with ${BZP_PASS} of 12. ${BZP.stop?'The test stopped early because the next level would be too hard for now.':''}`,`Poziom zaliczasz przy ${BZP_PASS} z 12. ${BZP.stop?'Test zakończył się wcześniej, bo kolejny poziom byłby na razie za trudny.':''}`)}</p></section>`;
}
