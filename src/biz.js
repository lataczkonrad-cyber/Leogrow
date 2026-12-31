/* ---------- Leogrow Business: a premium Business English section ----------
   2026-11-24: first version (12 units, B1–C1). 2026-11-25: deeper and longer, in the style of the user's own
   "Business English B1" lessons: every lesson is a set of sections with tabs at the top (Warm-up, Dialogue,
   Vocabulary, Language, Listening, Writing, Speaking, Flashcards), each section a page of white cards.
   Content: biz_b1/b2/c1.js (phrases, notes, quizzes, texts), biz_dlg_*.js (dialogue, reading questions,
   "say it better", roleplay, writing task for every lesson) and biz_cases.js (one case study per unit).
   It stays calm on purpose: no coins, confetti, bonus pop-ups or Leo inside the lessons. */
const BZ_UNITS=[], BZ_LESSONS=[];
const BZ_LV={B1:['Working in English','Angielski w pracy','Calls, emails, your company, products, numbers, data and solving problems.','Telefony, e-maile, firma, produkty, liczby, dane i rozwiązywanie problemów.'],
  B2:['Leading the conversation','Prowadzisz rozmowę','Meetings, projects, marketing, money, negotiations and working across cultures.','Spotkania, projekty, marketing, finanse, negocjacje i praca w różnych kulturach.'],
  C1:['Influence and precision','Wpływ i precyzja','Strategy, crises, high-stakes deals, chairing, data stories, ethics and leadership.','Strategia, kryzysy, trudne negocjacje, prowadzenie spotkań, dane, etyka i przywództwo.']};
const BZ_UICON={bz1:'👋',bz2:'📞',bz3:'📧',bz4:'🎤',bz5:'🗓️',bz6:'📈',bz7:'🤝',bz8:'🛎️',bz9:'🚀',bz10:'📑',bz11:'🧭',bz12:'🎯',bz13:'🏢',bz14:'📦',bz15:'🔢',bz16:'📊',bz17:'🧩',bz18:'✈️',bz19:'🗂️',bz20:'📣',bz21:'🌍',bz22:'🏷️',bz23:'💶',bz24:'🏠',bz25:'🗺️',bz26:'🚨',bz27:'♟️',bz28:'🪑',bz29:'📉',bz30:'🌱'};
const BZ_FREE=1;                       // how many lessons (from the start of unit 1) are a free preview
let BZS={}, BZR={}, BZV={};            // exercise state, results ("section:exercise" → [ok,n,label]), sections already read
let BZ_F=null, BZ_SEED=0, BZ_FIN=false; // level shown on the section page, this run's shuffle seed, summary already reached
const bzOn=()=>!!(activeLesson&&activeLesson.biz);
const bzT=(en,pl)=>(typeof LANG!=='undefined'&&LANG==='pl')?pl:en;
const bzSay=t=>String(t).replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,'$1').replace(/\[[^\]]*\]/g,' ').replace(/\s*\(…\)|…|\.\.\./g,' ').replace(/\s*\/\s*/g,' or ').replace(/\s+/g,' ').trim();
let bzChain=0;                         // bumps when a new sound starts, so 'play the whole dialogue' stops
/* one line of a dialogue in the voice of its speaker; false = no clip */
function bzLine(e,r){const K=Object.keys(e.p),v=vCast(K.map(k=>e.p[k][0]))[K.indexOf(String(r[0]))]||{};return !!lgClip(vText(bzSay(r[1]),v.w),{tone:v.tone});}
function bzSpeak(t,e,r){   // the button that was pressed shows moving bars until the sound is over
  bzChain++;try{if('speechSynthesis' in window)speechSynthesis.cancel();}catch(e){}
  const ev=window.event,b=ev&&ev.type==='click'&&ev.target&&ev.target.closest?ev.target.closest('button'):null;if(ev&&b)ev.stopPropagation();
  if(!(e&&bzLine(e,r))&&typeof speak==='function')speak(bzSay(t));
  document.querySelectorAll('.bz-live').forEach(x=>x.classList.remove('bz-live'));
  if(b){b.classList.add('bz-live');bzAfter(bzChain,t,()=>b.classList.remove('bz-live'));}}
const bzE=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* one set of drawn line icons for the small places (tabs, card titles, stats); the 3D pictures stay for the big unit tiles */
const BZ_PATH={
  play:'<path fill="currentColor" stroke="none" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>',
  stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2.2" fill="currentColor" stroke="none"/>',
  ear:'<path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.4a8 8 0 0 1 0 11.2"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  check:'<path stroke-width="2.6" d="M5 12.5l4.5 4.5L19 7.5"/>', cross:'<path stroke-width="2.6" d="M7 7l10 10M17 7L7 17"/>',
  find:'<circle cx="10.500" cy="10.500" r="6.500"/><path stroke-width="2" d="M15.500 15.500L20.500 20.500"/>',
  lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  arrow:'<path stroke-width="2.2" d="M5 12h14M13 6l6 6-6 6"/>', back:'<path stroke-width="2.2" d="M19 12H5M11 6l-6 6 6 6"/>',
  warm:'<path d="M12 3c.6 3.2 5.5 5.3 5.5 10.2A5.6 5.6 0 0 1 12 20.500a5.600 5.600 0 0 1-5.500-7.300c.5-1.700 1.700-2.500 2.200-4 1 .5 1.600 1.300 1.900 2.300C11.700 9.700 12.600 6.500 12 3z"/>',
  dlg:'<path d="M4 6.500A2.500 2.500 0 0 1 6.500 4h7A2.500 2.500 0 0 1 16 6.500v3a2.500 2.500 0 0 1-2.500 2.500H9l-3.500 3v-3.200A2.500 2.500 0 0 1 4 9.500z"/><path d="M18.500 9A2 2 0 0 1 20 11v3.500a2.300 2.300 0 0 1-1.500 2.100V19.500L15.500 17H12"/>',
  read:'<path d="M6 3.500h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20z"/><path d="M14 3.500v4h4M9 12h6M9 15.500h6"/>',
  voc:'<path d="M5 5.500A2 2 0 0 1 7 3.500h11.500v14H7a2 2 0 0 0-2 2z"/><path d="M5 19.500a1.500 1.500 0 0 0 1.500 1.500h12v-3.500M9 8h6"/>',
  lang:'<path d="M3.500 18L8.200 6l4.700 12M5.200 14h6"/><circle cx="17" cy="14.500" r="3.200"/><path d="M20.200 11.200V18"/>',
  lis:'<path d="M4.500 14.500V12a7.500 7.500 0 0 1 15 0v2.500"/><rect x="3.500" y="13.500" width="4" height="6.500" rx="1.800"/><rect x="16.500" y="13.500" width="4" height="6.500" rx="1.800"/>',
  wri:'<path d="M4.500 19.500l1-4.200L16 4.800a1.900 1.900 0 0 1 2.700 0l.5.5a1.900 1.900 0 0 1 0 2.700L8.700 18.500z"/><path d="M14 7l3 3"/>',
  spk:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6"/>',
  fla:'<rect x="7.500" y="3.500" width="12.500" height="14" rx="2.200"/><path d="M16.500 20.500H6.200A2.200 2.200 0 0 1 4 18.300V8"/>',
  sit:'<circle cx="12" cy="12" r="8.500"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  txt:'<path d="M5 6h14M5 10.500h14M5 15h9M5 19.500h6"/>',
  bulb:'<path d="M9 17.500h6M10 20.500h4M12 3.500a5.800 5.800 0 0 0-3.400 10.500c.5.400.9 1.100.9 1.800h5c0-.7.4-1.400.9-1.800A5.800 5.800 0 0 0 12 3.500z"/>',
  target:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.200V12l3.200 2"/>',
  layers:'<path d="M12 3.500l8.500 4.700L12 13 3.500 8.200z"/><path d="M3.500 12.500L12 17.300l8.500-4.800M3.500 16.500L12 21.300l8.500-4.800"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><path stroke-width="2.600" d="M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',
  checks:'<circle cx="12" cy="12" r="8.500"/><path d="M8.300 12.300l2.600 2.600 4.900-5.300"/>',
  key:'<rect x="3" y="6.500" width="18" height="11.500" rx="2.200"/><path d="M7 10.500h.01M10.300 10.500h.01M13.700 10.500h.01M17 10.500h.01M8.500 14.300h7"/>',
  wand:'<path d="M5 19L15.500 8.500M13.500 6.500l4 4M18 3v3M19.500 4.500h-3M7 4.500V7M8.200 5.800H5.800M19 14v2.400M20.200 15.200h-2.400"/>',
  mail:'<rect x="3.500" y="5.500" width="17" height="13" rx="2.200"/><path d="M4.500 7.500L12 13l7.500-5.500"/>',
  user:'<circle cx="12" cy="8" r="3.800"/><path d="M4.800 20c.8-3.700 3.600-5.500 7.200-5.500s6.400 1.800 7.200 5.500"/>',
  flag:'<path d="M6 21V4M6 5c4-2.200 7 2.200 12 0v8.500c-5 2.200-8-2.200-12 0"/>',
  folder:'<path d="M3.500 7A1.500 1.500 0 0 1 5 5.500h4.200l2 2.300H19A1.500 1.500 0 0 1 20.500 9.300v8.200A1.500 1.500 0 0 1 19 19H5a1.500 1.500 0 0 1-1.500-1.500z"/><path d="M3.500 11h17"/>',
  test:'<rect x="5" y="4.500" width="14" height="16" rx="2.200"/><path d="M9 4.500V3h6v1.500M8.800 12.800l2.200 2.200 4.200-4.500"/>',
  redo:'<path d="M5 12a7 7 0 1 0 2.300-5.200M5 4.500v3.800h3.800"/>',
  chart:'<path d="M4.500 20V4M4.500 20H20M9 16.500v-4M13 16.500V8.500M17 16.500v-6"/>',
  crown:'<path d="M4 17.500L3 7.500l5 3.500 4-6 4 6 5-3.500-1 10zM4.500 20.500h15"/>',
};
const bzI=(n,z)=>`<svg class="bzi" viewBox="0 0 24 24" width="${z||18}" height="${z||18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BZ_PATH[n]||''}</svg>`;
const BZ_ICON={play:bzI('play',18),ear:bzI('ear',16),mic:bzI('mic',18),stop:bzI('stop',16),check:bzI('check',14),lock:bzI('lock',15),arrow:bzI('arrow',16),back:bzI('back',15)};
const BZ_KIC={think:'bulb',obj:'target',brief:'user',context:'sit',dialogue:'dlg',model:'read',doc:'read',mc:'checks',table:'voc',recall:'key',dict:'wri',listen:'lis',gaps:'txt',order:'list',fix:'wand',note:'lang',write:'mail',useful:'dlg',speak:'mic',self:'checks',flash:'fla'};
/* ---------- text helpers: phrase cores, normalising and comparing typed answers ---------- */
/* short tag codes in the unit files get a readable name for the learner */
const BZ_TAGEN={"ACK": "ACKNOWLEDGE", "PROG": "PROGRESS", "SCHED": "SCHEDULE", "MILE": "MILESTONE", "DEPT": "DEPARTMENT", "REC": "RECOMMENDATION", "CRIT": "CRITERION", "PCT": "PERCENTAGES", "S": "SITUATION", "T": "TASK (STAR)", "A": "ACTION (STAR)", "R": "RESULT", "OBJ": "OBJECTIVES", "MSG": "KEY MESSAGE", "CH": "CHANNELS", "BUD": "CAMPAIGN BUDGET", "EVAL": "EVALUATION", "TZ": "TIME ZONES", "MISS": "MISUNDERSTANDING", "TL": "TIMELINE", "CHAN": "SALES CHANNELS", "RESP": "RESPONSIBILITIES", "PRES": "PRESENTING", "QUEST": "TRICKY QUESTION", "FEED": "FEEDBACK", "REQ": "ASKING FOR FUNDS", "BREAK": "COST BREAKDOWN", "JUST": "JUSTIFICATION", "INV": "INVOICE", "REM": "PAYMENT REMINDER", "UPD": "STATUS UPDATE", "FYI": "FOR INFORMATION", "HAND": "HANDING OVER", "ETI": "ETIQUETTE", "VIS": "VISIBILITY", "DISC": "DISCUSSION", "PRIOR": "PRIORITIES", "MEAS": "MEASURES", "ANN": "ANNOUNCEMENT", "EMP": "EMPATHY WITH STAFF", "CTRL": "STAYING IN CONTROL", "ALT": "ALTERNATIVES", "INT": "INTERESTS", "TAC": "TACTICS", "MULTI": "SEVERAL PARTIES", "DOM": "DOMINANT SPEAKER", "CONF": "CONFLICT", "CONS": "CONSENSUS", "SUM": "SUMMING UP", "SOWHAT": "SO WHAT?", "ACT": "CALL TO ACT", "CTX": "BACKGROUND", "TENS": "TENSION", "RES": "RESOLUTION", "DEF": "DEFENDING DATA", "CHALL": "CHALLENGES", "GOV": "GOVERNANCE", "CHAL": "QUESTIONING A CLAIM", "DEAD": "NEW DEADLINE", "SUPER": "SUPERLATIVE", "AIR": "AIRPORT", "USP": "UNIQUE SELLING POINT", "Q&A": "QUESTIONS", "CASE": "BUSINESS CASE", "TECH": "TECHNICAL PROBLEM", "TURN": "TAKING TURNS"};
if(typeof BZ_PL!=='undefined')Object.entries(BZ_TAGEN).forEach(([a,b])=>{if(BZ_PL[a]&&!BZ_PL[b])BZ_PL[b]=BZ_PL[a];});
const bzTagOf=(t,k)=>t===k&&Object.prototype.hasOwnProperty.call(BZ_TAGEN,k)?BZ_TAGEN[k]:t;
/* tags too close in meaning to be offered as wrong answers for each other in "What function?" */
const BZ_NEAR=[["CLOSE", "THANK", "THANKS", "LEAVE", "SIGN-OFF"], ["CLOSE", "SUMMARY", "RECAP", "CONCLUDE", "CHECK", "CONFIRM", "NEXT", "SUM"], ["CHECK", "CLARIFY", "ASK", "QUESTION", "PROBE", "CONFIRM", "SPELL", "EXPLORE", "HOLD", "INT"], ["OPEN", "START", "WELCOME", "GREET", "GREETING", "INTRO", "RAPPORT", "PURPOSE", "AIM", "CONTEXT", "TOPIC", "APPROACH"], ["AGREE", "YES", "ACCEPT", "EMPATHY", "ACK", "CONCEDE", "PARTLY", "HONEST", "BUILD", "EMP"], ["DISAGREE", "DECLINE", "REJECT", "DOUBT", "LIMIT", "COUNTER", "CAUTION", "HONEST"], ["CAUSE", "EXPLAIN", "JUSTIFY", "EVIDENCE", "FACT", "PURPOSE", "REASON"], ["SUGGEST", "PROPOSE", "OFFER", "RECOMMEND", "REC", "CALL", "NEXT", "SOLVE", "RULE", "ACTION", "FIX"], ["GOAL", "AIM", "POSITION", "OBJ", "TARGET", "COMMIT"], ["TASK", "ROLE", "ROLES", "JOB", "TITLE", "RESP", "ACTION", "ASSIGN"], ["APOLOGISE", "OWN", "EMPATHY", "EXPLAIN", "SORRY"], ["MESSAGE", "LEAVE", "CALLER", "REASON"], ["CALM", "CHECK", "EMPATHY", "SOLVE", "HOLD"], ["STRUCTURE", "SEQUENCE", "AGENDA", "MOVE ON", "TIMING", "TIME", "TOPIC", "PLAN"], ["IMPACT", "EFFECT", "MEAN", "INTERPRET", "KEY", "KEY POINT", "FOCUS", "SHOW", "SLIDE", "DIRECT", "CLEAR", "FACT"], ["RISK", "STAKES", "PROBLEM", "DELAY", "GAP", "URGENCY", "PRESSURE", "ISSUE"], ["BENEFIT", "USP", "FEATURE", "PROMISE"], ["DATES", "BOOK", "CONFIRM", "ASK"], ["TRADE", "CONDITION", "CONCEDE", "PROPOSE"]];
/* phrases that fit each other's place in the same text: any of them is accepted there, each once */
const BZ_SWAP=[["Please let me know if you have any questions", "I look forward to hearing from you"], ["I'll keep you updated", "Thank you for your patience"], ["That brings me to the end of my presentation", "Thank you for your attention"], ["Right, let's get started", "Thanks for coming, everyone"], ["That's a good point", "I couldn't agree more"], ["rose sharply", "increased steadily"], ["roughly", "just over"], ["Our main priority is", "We're looking for"], ["I'm afraid that's not acceptable", "That would be difficult for us"], ["I'm sorry to hear that", "I can see why you're upset"], ["We have taken steps to make sure this does not happen again", "We value your business and hope to continue working with you", "Please do not hesitate to contact me directly"], ["That's a fair point", "I can see why you might think that"], ["However", "Furthermore"], ["There is some evidence to suggest that", "It would appear that", "It has been suggested that"], ["It has been suggested that", "It is recommended that"], ["How do you see it", "What support do you need from me"], ["I trust your judgement on this", "Let's touch base on Thursday to see how it's going"], ["just under", "Roughly", "almost", "in the region of"], ["This means that", "In other words"], ["whereas", "while"], ["That could work", "That's a good idea"], ["Yes, and we could also", "I suggest that we"], ["That's very kind of you", "Next time it's on me"], ["Maybe I didn't explain that clearly", "I can see why you thought that"], ["I'll confirm everything in writing after calls", "Please let me know if anything is unclear"], ["This wasn't an easy decision", "Some roles will be affected", "My door is always open"], ["I hear what you're saying", "I understand where you're coming from"], ["We got this wrong", "We have let you down"], ["I'm not in a position to agree to that today", "That's not something we can accept, I'm afraid", "We seem to have reached an impasse"], ["I can see there are strong feelings about this", "Let's focus on the issue, not the people"], ["What this tells us is that", "The implication is that"], ["But then something unexpected happened", "The numbers were telling a different story"], ["What exactly do you mean by 'eco-friendly'", "Is there independent evidence for that"], ["This could constitute a conflict of interest", "Just because it's legal doesn't mean it's right", "The short-term gain isn't worth the long-term risk"]];
function bzPhr(L){return L.groups.flatMap(g=>g[1].map(p=>({key:p[4]||p[0],tag:bzTagOf(p[0],p[4]||p[0]),en:p[1],note:p[2]||'',pl:p[3]||'',grp:g[0]})));}
let bzRng=Math.random;                 // seeded while a lesson is being built, so a saved lesson comes back with the same questions
function bzSeeded(n){let a=n>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
function bzShuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(bzRng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function bzPick(a,n){return bzShuf(a).slice(0,n);}
const bzLow=t=>String(t).replace(/^([A-ZĄĆĘŁŃÓŚŹŻ])(?=[a-ząćęłńóśźż])/,m=>m.toLowerCase());  // only the first letter, so names and 'KPIs' stay as they are
const bzTagName=t=>{t=String(t).toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1);};
function bzCores(en){ // the parts of a phrase you would actually see in a sentence ("I'm responsible for …" → "i'm responsible for")
  const out=[];String(en).split(/\s+\/\s+/).forEach(a=>{a.replace(/\([^)]*\)/g,' ').replace(/\[[^\]]*\]/g,'…').split(/…|\.\.\.|\+/).forEach(f=>{f=f.replace(/^[\s,.;:!?—–-]+|[\s,.;:!?—–-]+$/g,'').trim();if(f.split(/\s+/).length>=2&&f.length>=6)out.push(f);});});
  return out;
}
function bzNorm(s){
  return ' '+String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/won't/g,'will not').replace(/can't/g,'can not').replace(/n't\b/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/'d\b/g,' would').replace(/\b(it|that|what|there|here|he|she|let)'s\b/g,(m,a)=>a==='let'?'let us':a+' is')
    .replace(/[^a-z0-9ąćęłńóśźż' ]+/g,' ').replace(/\s+/g,' ').trim()+' ';
}
function bzLev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array(n+1).fill(0).map((_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
function bzSim(want,got){ // 0–1, also forgives extra words after the phrase ("I'm in charge of sales")
  const w=bzNorm(want).trim(),g=bzNorm(got).trim();if(!g)return 0;
  const r=(a,b)=>1-bzLev(a,b)/Math.max(a.length,b.length,1);
  return Math.max(r(w,g),r(w,g.slice(0,w.length)),g.includes(w)?1:0);
}
function bzAnswers(en){return String(en).split(/\s+\/\s+/).map(a=>a.replace(/\([^)]*\)/g,'').replace(/…|\.\.\./g,'').replace(/\s+([,.?!])/g,'$1').replace(/[\s,—–-]+$/,'').trim()).filter(Boolean);}
const bzTypable=p=>{const a=String(p.en).split(/\s+\/\s+/)[0];return !/\[|\+/.test(a)&&bzAnswers(p.en)[0].split(/\s+/).length>=2&&!/…\s*\S.*…|^…/.test(a)&&a.replace(/…/g,'').trim().split(/\s+/).length<=10&&!/…[^,.?!]*\S/.test(a.replace(/…\s*$/,''));};
const bzUsed=(txt,p)=>{const t=bzNorm(txt);return bzCores(p.en).some(c=>t.includes(bzNorm(c)));};

/* ---------- Polish mode: explanations come from BZ_PL / BZ_NOTE_PL (biz_pl.js); phrases, dialogues, texts and answers stay English ---------- */
const bzPl=t=>LANG==='pl'&&typeof BZ_PL!=='undefined'&&Object.prototype.hasOwnProperty.call(BZ_PL,t)?BZ_PL[t]:t;
const bzPlAll=a=>a&&a.map(bzPl);
function bzPlNote(n){let h=n.html;(BZ_NOTE_PL[n.h]||[]).concat(BZ_NOTE_ALL).forEach(([a,b])=>{h=h.split(a).join(b);});return {...n,h:bzPl(n.h),html:h};}
const bzPlTask=t=>t&&{...t,h:bzPl(t.h),intro:bzPl(t.intro),steps:t.steps&&t.steps.map(s=>[bzPl(s[0]),bzPl(s[1]).replace(/^Use: /,'Użyj: ')].concat(s.slice(2))),topics:bzPlAll(t.topics),check:bzPlAll(t.check)};
function bzLocL(L){
  if(LANG!=='pl')return L;
  return {...L,intro:bzPl(L.intro),groups:L.groups.map(g=>[bzPl(g[0]),g[1].map(p=>[bzPl(p[0]),p[1],bzPl(p[2]),p[3],p[0]])].concat(g.slice(2))),
    sample:L.sample&&{...L.sample,h:bzPl(L.sample.h),tip:bzPl(L.sample.tip),text:L.sample.text.replace(/\[\[([^|\]]+)\|/g,(m,t)=>'[['+bzPl(t)+'|')},
    note:L.note&&bzPlNote(L.note),mc:L.mc.map(q=>[bzPl(q[0])].concat(q.slice(1))),bank:L.bank&&{...L.bank,h:bzPl(L.bank.h)},
    order:L.order&&{...L.order,h:bzPl(L.order.h),sub:bzPl(L.order.sub)},task:bzPlTask(L.task)};
}
function bzLocX(X){
  if(LANG!=='pl'||!X)return X;
  return {...X,w:bzPlAll(X.w),c:bzPl(X.c),r:X.r&&{...X.r,h:bzPl(X.r.h),s:bzPl(X.r.s),b:bzPlAll(X.r.b)},wr:X.wr&&{...X.wr,h:bzPl(X.wr.h),s:bzPl(X.wr.s)}};
}
function bzLocK(K){
  if(LANG!=='pl')return K;const c=K.case;
  return {...K,intro:bzPl(K.intro),case:{...c,h:bzPl(c.h),role:bzPl(c.role),brief:bzPl(c.brief),doc:{...c.doc,meta:c.doc.meta.map(m=>[bzPl(m[0])].concat(m.slice(1)))}},task:bzPlTask(K.task)};
}

/* ---------- building the lessons ---------- */
const BZ_SEC={warm:['🔥','Warm-up','Rozgrzewka'],dlg:['💬','Dialogue','Dialog'],read:['📄','Reading','Czytanie'],voc:['📋','Vocabulary','Słownictwo'],lang:['📐','Language','Język'],
  lis:['🎧','Listening','Słuchanie'],wri:['✍️','Writing','Pisanie'],spk:['🎤','Speaking','Mówienie'],fla:['🃏','Flashcards','Fiszki'],sit:['🧭','Situations','Sytuacje'],txt:['📝','Texts','Teksty']};
function bzSec(k,min,title,sub,ex){const s=BZ_SEC[k];return {type:'bzx',sec:k,ico:s[0],name:s[1],namePl:s[2],label:s[1],min,title,sub,ex};}
function bzFuncItems(P,n){ // "What function?": quote → which job does it do
  const tags=new Map(P.map(p=>[p.tag,p.key]));if(tags.size<3)return [];
  const far=p=>[...tags].filter(([t,k])=>t!==p.tag&&!BZ_NEAR.some(g=>g.includes(k)&&g.includes(p.key))).map(x=>x[0]);
  return bzPick(P.filter(p=>(bzTypable(p)||p.en.length<70)&&far(p).length>=2),n).map(p=>{const o=bzShuf(far(p)).slice(0,3).concat(p.tag);const opts=bzShuf(o).map(bzTagName);return [`“${p.en}”`].concat(opts,[opts.indexOf(bzTagName(p.tag))]);});
}
function bzLessonZones(L,X,u){
  const P=bzPhr(L),T=P.filter(bzTypable),z=[];
  const dl=[];
  if(X&&X.d)dl.push({k:'context',t:bzT('Context','Kontekst'),ic:'📖',d:X.c},{k:'dialogue',t:bzT('Read the dialogue','Przeczytaj dialog'),ic:'🗣️',p:X.p,d:X.d,P,tag:bzT('Tap underlined phrases for meaning','Dotknij podkreślonych zwrotów')});
  if(L.sample)dl.push({k:'model',t:L.sample.h,ic:'📄',d:L.sample,tag:bzT('Model text','Wzór')});
  if(X&&X.q)dl.push({k:'mc',t:bzT('Comprehension','Zrozumienie'),ic:'✅',sub:bzT('Choose the correct answer.','Wybierz poprawną odpowiedź.'),items:X.q,g:1});
  if(dl.length)z.push(bzSec('dlg',10,bzT('Dialogue','Dialog')+': '+L.t,bzT('Read the conversation carefully, then answer the questions.','Przeczytaj uważnie rozmowę, a potem odpowiedz na pytania.'),dl));
  const vo=[{k:'table',t:bzT('Phrase bank','Bank zwrotów'),ic:'📚',P,tip:bzT('<b>How</b> you say something is as important as <b>what</b> you say. Notice how polite and indirect these phrases are — this is key in English-language business culture.','W biznesie <b>jak</b> coś mówisz jest równie ważne jak <b>co</b> mówisz. Zwróć uwagę, jak grzeczne i pośrednie są te zwroty.')}];
  const fi=bzFuncItems(P,6);if(fi.length)vo.push({k:'mc',t:bzT('What function?','Jaka funkcja?'),ic:'🔗',tag:bzT('Choose the correct label','Wybierz etykietę'),sub:bzT('Read each phrase. What is the speaker doing?','Przeczytaj każdy zwrot. Co robi mówiący?'),items:fi,g:1});
  if(T.length>=4)vo.push({k:'recall',t:bzT('Say it in English','Powiedz to po angielsku'),ic:'⌨️',tag:bzT('Type the phrase','Wpisz zwrot'),items:bzPick(T,Math.min(6,T.length)),g:1});
  if(L.bank)vo.push({k:'gaps',t:L.bank.h,ic:'✏️',tag:bzT('Type the missing words','Wpisz brakujące słowa'),d:L.bank,g:1});
  z.push(bzSec('voc',10,bzT('Vocabulary','Słownictwo')+': '+(L.groups[0]&&L.groups[0][0]||L.t),bzT('Key phrases and expressions — learn them, then practise.','Kluczowe zwroty — naucz się ich, potem ćwicz.'),vo));
  const la=[];
  if(L.note)la.push({k:'note',t:L.note.h,ic:'📖',d:L.note});
  la.push({k:'mc',t:bzT('Choose the best phrase','Wybierz najlepszy zwrot'),ic:'🎯',sub:bzT('Read each situation and pick what a professional would say.','Przeczytaj sytuację i wybierz, co powiedziałby profesjonalista.'),items:L.mc,g:1});
  if(X&&X.f)la.push({k:'fix',t:bzT('Rewrite to sound more professional','Przepisz bardziej profesjonalnie'),ic:'🪄',sub:bzT('Each sentence is too direct or simply wrong. Write a better version, then check — a sample answer is shown.','Każde zdanie jest zbyt bezpośrednie albo błędne. Napisz lepszą wersję i sprawdź — zobaczysz przykładową odpowiedź.'),items:X.f,g:1});
  if(L.order)la.push({k:'order',t:L.order.h,ic:'🧩',d:L.order,g:1});
  z.push(bzSec('lang',10,bzT('Language','Język')+': '+(L.note?L.note.h:bzT('Using the phrases well','Dobre użycie zwrotów')),bzT('The grammar and the tone that make you sound professional.','Gramatyka i ton, dzięki którym brzmisz profesjonalnie.'),la));
  const li=[{k:'listen',t:bzT('Listen and choose','Posłuchaj i wybierz'),ic:'🎧',items:bzPick(P,6),pool:P,g:1}];
  if(T.length>=4)li.push({k:'dict',t:bzT('Listen and type','Posłuchaj i zapisz'),ic:'✍️',tag:bzT('Dictation','Dyktando'),items:bzPick(T,4),g:1});
  z.push(bzSec('lis',8,bzT('Listening','Słuchanie')+': '+bzT('catch the phrases','wyłap zwroty'),bzT('Train your ear: first choose, then write down what you hear.','Ćwicz ucho: najpierw wybierz, potem zapisz, co słyszysz.'),li));
  const w=L.task&&L.task.kind==='write'?L.task:null,wx=X&&X.wr;
  if(w||wx)z.push(bzSec('wri',10,bzT('Writing','Pisanie')+': '+(w?w.h:wx.h),bzT('Put the language to work in a real piece of writing.','Użyj języka w prawdziwym tekście.'),[{k:'write',t:bzT('Writing task','Zadanie'),ic:'📋',w,x:wx,P}]));
  const sp=[{k:'useful',t:bzT('Useful language — quick reference','Przydatne zwroty — ściąga'),ic:'🗣️',P}];
  if(X&&X.r)sp.push({k:'speak',t:bzT('Roleplay','Scenka')+': '+X.r.h,ic:'🎯',r:X.r});
  if(L.task&&L.task.kind==='speak')sp.push({k:'speak',t:bzT('Speaking task','Zadanie')+': '+L.task.h,ic:'🎙️',task:L.task});
  sp.push({k:'self',t:bzT('Self-assessment','Samoocena'),ic:'✅',items:(L.task&&L.task.kind==='speak'?L.task.check:null)||L.groups.map(g=>bzT('I can use phrases for: ','Umiem używać zwrotów: ')+bzLow(g[0])).concat(X&&X.r?[bzT('I can handle this situation: ','Radzę sobie w sytuacji: ')+bzLow(X.r.h)]:[])});
  z.push(bzSec('spk',7,bzT('Speaking','Mówienie')+': '+(X&&X.r?X.r.h:L.t),bzT('Put it all together — say it out loud.','Połącz wszystko — powiedz to na głos.'),sp));
  z.push(bzSec('fla',0,bzT('Flashcards','Fiszki')+': '+L.t,bzT('Flip each card. Be honest — the ones you mark “See again” come back.','Odwróć każdą kartę. Oceniaj się szczerze — karty „Jeszcze raz” wrócą.'),[{k:'flash',t:bzT('Flashcards','Fiszki'),ic:'🃏',P}]));
  return z;
}
function bzWarm(L,X,P){
  const obj=[];
  if(X&&X.d)obj.push(bzT('Read and analyse a dialogue: ','Przeczytać i przeanalizować dialog: ')+X.c.split('.')[0]+'.');
  obj.push(bzT(`Learn ${P.length} key phrases for ${bzLow(L.t)}`,`Nauczyć się ${P.length} kluczowych zwrotów: ${bzLow(L.t)}`));
  if(L.note)obj.push(bzT('Language focus: ','Język: ')+L.note.h);
  if(X&&X.f)obj.push(bzT('Rewrite direct sentences to sound professional','Przepisać zbyt bezpośrednie zdania na profesjonalne'));
  if((L.task&&L.task.kind==='write')||(X&&X.wr))obj.push(bzT('Write: ','Pisanie: ')+bzLow((L.task&&L.task.kind==='write')?L.task.h:X.wr.h));
  if(X&&X.r)obj.push(bzT('Speak: ','Mówienie: ')+bzLow(X.r.h));
  return bzSec('warm',5,bzT('Warm-up','Rozgrzewka')+': '+L.t,bzT('Get ready — activate what you already know.','Przygotuj się — przypomnij sobie, co już wiesz.'),[{k:'think',t:bzT('Think first','Najpierw pomyśl'),ic:'🧠',intro:L.intro,qs:(X&&X.w)||[],prev:bzPick(P,8).map(p=>p.en.replace(/\s*\([^)]*\)/g,''))},{k:'obj',t:bzT("Today's objectives",'Cele lekcji'),ic:'🎯',items:obj}]);
}
function bzCaseZones(K){
  const z=[],c=K.case,doc=c.doc;
  const brief=bzSec('warm',5,bzT('Briefing','Odprawa')+': '+c.h,bzT('Read your role and the situation before you start.','Przeczytaj swoją rolę i sytuację, zanim zaczniesz.'),[
    {k:'brief',t:bzT('Your role','Twoja rola'),ic:'🧑‍💼',role:c.role,brief:c.brief,intro:K.intro},
    {k:'obj',t:bzT('In this case study you will','W tym studium przypadku'),ic:'🎯',items:[bzT('Read a realistic document and find the key facts','Przeczytać realistyczny dokument i znaleźć kluczowe fakty'),bzT(`Answer ${K.qs.length} detailed questions`,`Odpowiedzieć na ${K.qs.length} szczegółowych pytań`),bzT(`Rewrite ${K.fix.length} weak lines so they sound professional`,`Poprawić ${K.fix.length} słabych zdań`),(K.task.kind==='write'?bzT('Write: ','Pisanie: '):bzT('Speak: ','Mówienie: '))+bzLow(K.task.h)]}]);
  z.push(bzSec('read',15,bzT('Reading','Czytanie')+': '+c.h,bzT('Read carefully — the questions are about details.','Czytaj uważnie — pytania dotyczą szczegółów.'),[{k:'doc',t:c.h,ic:{email:'📧',chat:'💬',transcript:'🗣️',memo:'📄'}[doc.kind]||'📄',d:doc},{k:'mc',t:bzT('Check your understanding','Sprawdź, czy rozumiesz'),ic:'✅',sub:bzT('Choose the correct answer.','Wybierz poprawną odpowiedź.'),items:K.qs,g:1}]));
  z.push(bzSec('lang',10,bzT('Say it better','Powiedz to lepiej'),bzT('Every line below would hurt you at work. Fix it.','Każde z tych zdań zaszkodziłoby Ci w pracy. Popraw je.'),[{k:'fix',t:bzT('Rewrite to sound more professional','Przepisz bardziej profesjonalnie'),ic:'🪄',sub:bzT('Write your version, then check. A sample answer is shown after checking.','Napisz swoją wersję i sprawdź. Po sprawdzeniu zobaczysz przykład.'),items:K.fix,g:1}]));
  if(K.task.kind==='write')z.push(bzSec('wri',20,bzT('Writing','Pisanie')+': '+K.task.h,K.task.intro,[{k:'write',t:bzT('Writing task','Zadanie'),ic:'📋',w:K.task,P:[]}]));
  else z.push(bzSec('spk',20,bzT('Speaking','Mówienie')+': '+K.task.h,K.task.intro,[{k:'speak',t:K.task.h,ic:'🎯',task:K.task},{k:'self',t:bzT('Self-assessment','Samoocena'),ic:'✅',items:K.task.check}]));
  return {brief,zones:z};
}
function bzTestZones(S){
  S={...S,lessons:S.lessons.map(bzLocL)};
  const P=S.lessons.flatMap(bzPhr),T=P.filter(bzTypable),mc=S.lessons.flatMap(L=>L.mc),z=[];
  z.push(bzSec('sit',10,bzT('Situations','Sytuacje'),bzT('What would a professional say? 15 situations from the whole unit.','Co powiedziałby profesjonalista? 15 sytuacji z całego działu.'),[{k:'mc',t:bzT('Choose the best phrase','Wybierz najlepszy zwrot'),ic:'🎯',items:bzPick(mc,15),g:1}]));
  z.push(bzSec('voc',10,bzT('Vocabulary','Słownictwo'),bzT('Recognise the function, then produce the phrase yourself.','Rozpoznaj funkcję, a potem napisz zwrot z pamięci.'),[{k:'mc',t:bzT('What function?','Jaka funkcja?'),ic:'🔗',items:bzFuncItems(P,6),g:1},{k:'recall',t:bzT('Say it in English','Powiedz to po angielsku'),ic:'⌨️',items:bzPick(T,8),g:1}]));
  z.push(bzSec('lis',10,bzT('Listening','Słuchanie'),bzT('Choose what you hear, then write it down.','Wybierz, co słyszysz, potem to zapisz.'),[{k:'listen',t:bzT('Listen and choose','Posłuchaj i wybierz'),ic:'🎧',items:bzPick(P,8),pool:P,g:1},{k:'dict',t:bzT('Listen and type','Posłuchaj i zapisz'),ic:'✍️',items:bzPick(T,5),g:1}]));
  const tx=S.lessons.filter(L=>L.bank).map((L,i)=>({k:'gaps',t:L.bank.h,ic:'✏️',d:L.bank,g:1}));
  if(tx.length)z.push(bzSec('txt',10,bzT('Texts','Teksty'),bzT('Every text from the unit — type the missing phrases.','Wszystkie teksty z działu — wpisz brakujące zwroty.'),tx));
  return z;
}
(function bzMake(){
  if(typeof BIZ_UNITS_SRC==='undefined')return;
  const XX=typeof BIZ_X!=='undefined'?BIZ_X:{},CS=typeof BIZ_CASES!=='undefined'?BIZ_CASES:[];
  BIZ_UNITS_SRC.forEach((S,ui)=>{
    const u={id:S.id,level:S.level,track:'business',title:S.title,sub:S.sub,subPl:S.subPl||'',emoji:'',badge:S.title,n:ui+1,biz:true,lessons:[]};
    S.lessons.forEach((L,li)=>{const id=S.id+'l'+(li+1),X=XX[id];
      u.lessons.push({id,biz:true,unit:u,num:u.n+'.'+(li+1),kind:'lesson',title:L.t,emoji:'',intro:L.intro,phr:bzPhr(L),make(){const l=bzLocL(L),x=bzLocX(X);this.warm=bzWarm(l,x,bzPhr(l));this.zones=bzLessonZones(l,x,u);}});});
    const K=CS.find(k=>k.unit===S.id);
    if(K)u.lessons.push({id:S.id+'case',biz:true,unit:u,num:u.n+'.C',kind:'case',title:K.t,emoji:'',intro:K.intro,make(){const cz=bzCaseZones(bzLocK(K));this.warm=cz.brief;this.zones=cz.zones;}});
    u.lessons.push({id:S.id+'test',biz:true,test:true,kind:'test',unit:u,num:u.n+'.T',get title(){return u.title+' — '+bzT('Unit test','Test działu');},emoji:'',
      get intro(){return bzT('A long check of the whole unit: 15 situations, phrase functions, typing from memory, listening, dictation and every text from the lessons. Plan at least 30 minutes.','Długi test z całego działu: 15 sytuacji, funkcje zwrotów, pisanie z pamięci, słuchanie, dyktando i wszystkie teksty z lekcji. Zaplanuj co najmniej 30 minut.');},
      make(){this.warm=bzSec('warm',2,bzT('Unit test','Test działu')+': '+u.title,bzT('No hints, no phrase tables — show what you know.','Bez podpowiedzi i tabel — pokaż, co umiesz.'),[{k:'brief',t:bzT('How it works','Jak to działa'),ic:'📋',intro:bzT('A long check of the whole unit: 15 situations, phrase functions, typing from memory, listening, dictation and every text from the lessons. Take your time — your score is shown at the end.','Długi test z całego działu: 15 sytuacji, funkcje zwrotów, pisanie z pamięci, słuchanie, dyktando i wszystkie teksty z lekcji. Nie spiesz się — wynik zobaczysz na końcu.')}]);this.zones=bzTestZones(S);}});
    u.lessons.forEach(l=>l.make());
    BZ_UNITS.push(u);BZ_LESSONS.push(...u.lessons);
  });
})();
const bzLesson=id=>BZ_LESSONS.find(l=>l.id===id);
const bzFreeLesson=l=>(typeof hwOpen==='function'&&!!l&&hwOpen(l.id))||BZ_LESSONS.indexOf(l)>-1&&BZ_LESSONS.indexOf(l)<BZ_FREE;
const bzPrem=()=>typeof isPremium!=='function'||isPremium();
function bzMinutes(l){return (l.warm?l.warm.min:0)+l.zones.reduce((s,z)=>s+(z.min||0),0);}
function bzHM(m){return m>=60?`${Math.floor(m/60)} h${m%60?' '+(m%60)+' min':''}`:m+' min';}
const bzNext=()=>BZ_LESSONS.find(l=>!lessonDone(l.id))||null;

/* ---------- lesson frame: tabs, section header, cards ---------- */
const bzZ=i=>i===0?activeLesson.warm:zones[i];
function bzState(k,init){k=activeLesson.id+':'+k;if(!BZS[k])BZS[k]=init();return BZS[k];}
function bzRe(i,j){const id=`bzc${i}-${j}`,el=document.getElementById(id);if(!el)return null;el.outerHTML=bzCard(i,j);const n=document.getElementById(id);try{emojify(n);}catch(e){}bzNavPaint();bzRunSave();return n;}
function bzRecord(i,j,ok,n){const z=bzZ(i),e=z.ex[j];BZR[i+':'+j]=[ok,n,e.t];let a=0,b=0;Object.keys(BZR).forEach(k=>{if(k.split(':')[0]==String(i)){a+=BZR[k][0];b+=BZR[k][1];}});if(i===current)recordZoneStars(a,b);}
function bzScoreLine(ok,n,extra){const p=n?ok/n:0;return `<div class="bzx-score"><div class="bzx-sring" style="--p:${Math.round(100*p)}">${bzRing(100*p,44,5)}<b>${Math.round(100*p)}<i>%</i></b></div><div class="bzx-score-t"><b>${ok} / ${n}</b><span>${p>=.9?bzT('Excellent — this is ready to use at work.','Świetnie — możesz tego używać w pracy.'):p>=.7?bzT('Good. Look again at the ones you missed.','Dobrze. Wróć do tych, w których był błąd.'):bzT('Worth another round — read the phrase bank again first.','Warto powtórzyć — najpierw przejrzyj jeszcze raz bank zwrotów.')}</span></div>${extra||''}</div>`;}
function bzRing(p,r,w){const c=2*Math.PI*r,z=(r+w)*2;p=Math.max(0,Math.min(100,p));return `<svg class="bz-ring" viewBox="0 0 ${z} ${z}" aria-hidden="true"><circle cx="${z/2}" cy="${z/2}" r="${r}" stroke-width="${w}" class="t"/><circle cx="${z/2}" cy="${z/2}" r="${r}" stroke-width="${w}" class="f" ${p<=0?'style="opacity:0"':''} stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-p/100)).toFixed(1)}" data-c="${c.toFixed(1)}"/></svg>`;}
function bzExNo(i,j){let n=0;for(let a=0;a<=i;a++){const z=bzZ(a);if(!z||!z.ex)continue;z.ex.forEach((e,b)=>{if((a<i||b<=j)&&e.g)n++;});}return n;}
/* how far the learner really is: a section counts by its checked exercises, or as read once they move on */
function bzItems(e){return e.k==='gaps'?bzGapsOf(e.d).ans.length:e.k==='order'?e.d.items.length:(e.items||[]).length;}
function bzSecN(i){const z=bzZ(i),g=[];((z&&z.ex)||[]).forEach((e,j)=>{if(e.g)g.push(j);});return {n:g.length,d:g.filter(j=>BZR[i+':'+j]).length};}
const bzSecs=()=>[activeLesson.warm].concat(activeLesson.zones);
function bzSecDone(i){const g=bzSecN(i);return g.n?g.d===g.n:!!BZV[i];}
function bzPct(){const a=bzSecs();return Math.round(100*a.reduce((s,_,i)=>{const g=bzSecN(i);return s+(g.n?g.d/g.n:BZV[i]?1:0);},0)/a.length);}

/* ---------- a lesson is kept on this device while it is unfinished: answers, place and question order ----------
   key bzw:run:<lesson id>; everything that starts with 'bzw:' is cleared on log out. */
const BZ_RUN='bzw:run:';
const bzRunKey=id=>(typeof tlKey==='function'&&tlKey()?'bzw:stu:'+tlKey()+':':BZ_RUN)+id;   // a lesson done with a student has its own answers (teacher.js)
const bzSig=l=>[l.warm].concat(l.zones).map(z=>z.ex.map(e=>e.k+(e.g?bzItems(e):'')).join('.')).join('|');
function bzRunLoad(id){try{const d=JSON.parse(localStorage.getItem(bzRunKey(id))||'null');return d&&d.v===1?d:null;}catch(e){return null;}}
function bzRunSave(){
  if(!bzOn()||BZ_FIN||current<0||!zones[current]||zones[current].type==='finish')return;
  if(!current&&!Object.keys(BZR).length&&!Object.keys(BZV).length&&!Object.values(BZS).some(s=>s&&s.a&&Object.values(s.a).some(Boolean)))return;   // only looked at the first page
  try{localStorage.setItem(bzRunKey(activeLesson.id),JSON.stringify({v:1,seed:BZ_SEED,sig:bzSig(activeLesson),s:BZS,r:BZR,vis:BZV,cur:current,p:bzPct(),t:Date.now()}));}catch(e){}
}
function bzRunDrop(id){try{localStorage.removeItem(bzRunKey(id));}catch(e){}}
function bzRuns(){const o=[];try{Object.keys(localStorage).filter(k=>k.startsWith(BZ_RUN)).forEach(k=>{const id=k.slice(BZ_RUN.length),d=bzRunLoad(id);if(d&&bzLesson(id))o.push([id,d]);else localStorage.removeItem(k);});}catch(e){}return o.sort((a,b)=>b[1].t-a[1].t);}
let bzSaveT=0;
document.addEventListener('input',ev=>{if(bzOn()&&ev.target.closest&&ev.target.closest('#panel')){clearTimeout(bzSaveT);bzSaveT=setTimeout(bzRunSave,500);}});
window.addEventListener('pagehide',()=>bzRunSave());
document.addEventListener('visibilitychange',()=>{if(document.hidden)bzRunSave();});
function bzRestart(b){
  if(!b.dataset.sure){b.dataset.sure=1;b.lastElementChild.textContent=bzT('Tap again to clear your answers','Dotknij ponownie, aby wyczyścić odpowiedzi');setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.lastElementChild.textContent=bzT('Start this lesson again','Zacznij tę lekcję od nowa');}},3500);return;}
  const l=activeLesson;BZ_FIN=true;bzRunDrop(l.id);openLesson(l);
}

/* ---------- motion: everything moves with transform and opacity, and stands still for people who ask for less motion ---------- */
const BZ_EASE='cubic-bezier(.22,.8,.24,1)';
const bzStill=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function bzAnim(el,kf,ms,o){if(!el||!el.animate||bzStill())return null;try{return el.animate(kf,Object.assign({duration:ms,easing:BZ_EASE,fill:'backwards'},o||{}));}catch(e){return null;}}
const bzRise=(el,d,y,x)=>bzAnim(el,[{opacity:0,transform:`translate3d(${x||0}px,${y==null?16:y}px,0)`},{opacity:1,transform:'none'}],460,{delay:d||0});
const bzPop=el=>bzAnim(el,[{transform:'scale(.4)'},{transform:'scale(1.12)',offset:.6},{transform:'scale(1)'}],340);
const bzNudge=el=>bzAnim(el,[0,-5,4,-3,1,0].map(x=>({transform:`translateX(${x}px)`})),340,{easing:'ease-out'});
let bzIO=null;
function bzReveal(root,sel,x){   // what is on screen comes in one after another; the rest rises as it is scrolled to
  if(!root||bzStill())return;if(bzIO)bzIO.disconnect();
  const vh=innerHeight,els=[...root.querySelectorAll(sel)];let n=0;
  bzIO='IntersectionObserver' in window?new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(e.isIntersecting){bzIO.unobserve(e.target);bzRise(e.target,45*k++,22);}});},{rootMargin:'0px 0px 30px 0px'}):null;
  els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<vh)bzRise(el,Math.min(n++,7)*50,x?6:16,x||0);else if(bzIO)bzIO.observe(el);});
}
function bzCountUp(el,to,ms){if(!el||bzStill())return;const t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/ms),v=Math.round(to*(1-Math.pow(1-p,3)));if(!el.isConnected)return;el.firstChild.nodeValue=v;if(p<1)requestAnimationFrame(f);else el.firstChild.nodeValue=to;};el.firstChild.nodeValue=0;requestAnimationFrame(f);}
function bzRingIn(root,ms){if(root)root.querySelectorAll('.bz-ring .f').forEach(c=>bzAnim(c,[{strokeDashoffset:c.dataset.c},{strokeDashoffset:c.getAttribute('stroke-dashoffset')}],ms||900,{delay:120}));}
function bzBarsIn(root){if(root)root.querySelectorAll('.bzx-results em,.bzpl-row em').forEach((e,k)=>bzAnim(e,[{transform:'scaleX(0)'},{transform:'none'}],700,{delay:200+k*60}));}
function bzScoreIn(card){const s=card&&card.querySelector('.bzx-score');if(!s)return;bzRise(s,0,14);bzRingIn(s,800);const b=s.querySelector('.bzx-sring b');if(b)bzCountUp(b,parseInt(b.textContent,10)||0,750);
  const r=s.getBoundingClientRect();if(r.bottom>innerHeight-10)s.scrollIntoView({block:'nearest',behavior:bzStill()?'auto':'smooth'});}
function bzTabs(){
  const l=activeLesson,u=l.unit,all=bzSecs(),tot=all.reduce((s,z)=>s+(z.min||0),0),pct=bzPct();
  return `<div class="bzx-top"><div class="bzx-brand"><b>${bzT('Unit','Dział')} ${u.n} · ${u.title}</b><span class="bzx-pill">${u.level} ${l.kind==='case'?bzT('CASE STUDY','STUDIUM PRZYPADKU'):l.test?bzT('UNIT TEST','TEST'):'BUSINESS'}</span><span class="bzx-pill">${tot} MIN</span></div>
   <div class="bzx-prog"><span>${bzT('PROGRESS','POSTĘP')}</span><i><em style="transform:scaleX(${pct/100})"></em></i><b>${pct}%</b></div>
   <nav class="bzx-tabs">${all.map((z,k)=>{const d=k!==current&&bzSecDone(k);return `<button class="bzx-tab ${k===current?'on':''} ${d?'done':''}" ${k===current?'aria-current="step"':''} onclick="go(${k})"><span class="bzx-ti ${d?'ok':''}">${d?bzI('check',11):bzI(z.sec,16)}</span><b>${bzT(z.name,z.namePl)}</b><small>${z.min?z.min+' min':bzT('bonus','bonus')}</small></button>`;}).join('')}<span class="bzx-ink"></span></nav></div>`;
}
/* after an exercise is checked: the progress bar and the counter next to the buttons move on, nothing else is redrawn */
function bzNavPaint(){
  if(!bzOn())return;const p=bzPct(),em=document.querySelector('.bzx-prog em'),b=document.querySelector('.bzx-prog b'),c=document.getElementById('bzNavN');
  if(em)em.style.transform=`scaleX(${p/100})`;if(b)b.textContent=p+'%';if(c)c.innerHTML=bzNavTxt(current);
}
function bzNavTxt(i){const g=bzSecN(i);if(!g.n)return '';const all=g.d===g.n;return `<span class="${all?'all':''}">${all?bzI('check',13):''}${g.d} / ${g.n} ${bzT(g.n===1?'exercise done':'exercises done','ćwiczeń zrobionych')}</span>`;}
function bzSection(i){
  const z=bzZ(i),all=bzSecs(),prev=all[i-1],next=all[i+1];
  return `<div class="bzx">${bzTabs()}<div class="bzx-body">
   <header class="bzx-head"><span class="bzx-hico">${bzI(z.sec,22)}</span><div><h2>${z.title}</h2><p>${z.sub}</p></div><span class="bzx-chip">${z.min?z.min+' min':'Bonus'}</span></header>
   ${z.ex.map((e,j)=>bzCard(i,j)).join('')}
   <div class="bzx-nav">${prev?`<button class="bzx-btn out" onclick="go(${i-1})">${BZ_ICON.back}<span>${bzT(prev.name,prev.namePl)}</span></button>`:(bzPct()>0?`<button class="bzx-btn ghost" onclick="bzRestart(this)">${bzI('redo',15)}<span>${bzT('Start this lesson again','Zacznij tę lekcję od nowa')}</span></button>`:'<span></span>')}
    <div class="bzx-navn" id="bzNavN">${bzNavTxt(i)}</div>
    <button class="bzx-btn gold" onclick="go(${i+1})"><span>${next?(i===0?bzT('Start','Start')+': ':'')+bzT(next.name,next.namePl):bzT('Finish','Zakończ')}</span>${next?BZ_ICON.arrow:bzI('flag',16)}</button></div></div></div>`;
}
function bzCard(i,j){
  const e=bzZ(i).ex[j],no=e.g?bzExNo(i,j):0;
  const head=`<div class="bzx-ct"><span class="bzx-ki">${bzI(BZ_KIC[e.k]||'txt',16)}</span><b>${no?`<i>${bzT('Exercise','Ćwiczenie')} ${no}</i>`:''}${e.t}</b>${e.tag?`<em class="bzx-tag">${e.tag}</em>`:''}</div>${e.sub?`<p class="bzx-cs">${e.sub}</p>`:''}`;
  let b='';
  try{b=({think:bzThink,obj:bzObj,brief:bzBrief,context:bzContext,dialogue:bzDialogue,model:bzModel,doc:bzDoc,mc:bzMC,table:bzTable,recall:bzRecall,dict:bzDict,listen:bzListen,gaps:bzGaps,order:bzOrder,fix:bzFix,note:bzNote,write:bzWrite,useful:bzUseful,speak:bzSpeakCard,self:bzSelf,flash:bzFlash})[e.k](i,j,e);}catch(err){console.warn('biz card',e.k,err);b='';}
  return `<section class="bzx-card k-${e.k}" id="bzc${i}-${j}">${head}${b}</section>`;
}

/* ---- warm-up, briefing, objectives, context ---- */
function bzThink(i,j,e){const s=bzState(i+':'+j,()=>({a:{}}));
  return `<div class="bzx-ibox">${e.intro}</div>${e.qs.map((q,k)=>`<div class="bzx-q"><span class="bzx-qn">${k+1}</span><b>${q}</b></div><textarea class="bzx-ta" rows="3" placeholder="${bzT('Write 2–3 sentences…','Napisz 2–3 zdania…')}" oninput="bzState('${i}:${j}',()=>({a:{}})).a[${k}]=this.value">${bzE(s.a[k]||'')}</textarea>`).join('')}
   <div class="bzx-wbox"><div class="bzx-lbl">${bzT('Quick preview — what do you already know?','Szybki podgląd — co już znasz?')}</div><div class="bzx-chips">${e.prev.map(p=>`<span>${bzE(p)}</span>`).join('')}</div></div>`;}
function bzObj(i,j,e){return `<ul class="bzx-obj">${e.items.map(t=>`<li><i>${bzI('check',12)}</i><span>${t}</span></li>`).join('')}</ul>`;}
function bzBrief(i,j,e){return `${e.role?`<div class="bzx-ibox"><b>${bzT('Your role:','Twoja rola:')}</b> ${e.role}</div>`:''}${e.brief?`<div class="bzx-wbox"><div class="bzx-lbl">${bzT('The situation','Sytuacja')}</div>${e.brief}</div>`:''}${!e.role&&e.intro?`<div class="bzx-ibox">${e.intro}</div>`:''}`;}
function bzContext(i,j,e){return `<div class="bzx-ibox"><b>${bzT('Situation:','Sytuacja:')}</b> ${e.d}</div>`;}

/* ---- dialogue with tap-to-translate phrases ---- */
function bzMarkPhrases(text,P){
  const fr=[];P.forEach((p,k)=>bzCores(p.en).forEach(c=>fr.push([c,k])));fr.sort((a,b)=>b[0].length-a[0].length);
  let t=bzE(text);const found=[];
  fr.forEach(([c,k])=>{const re=new RegExp('(^|[^\\w\\u0001])('+bzE(c).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,"['’]")+')(?![\\w])','i');
    const m=t.match(re);if(m&&!/\u0001[^\u0002]*$/.test(t.slice(0,m.index+m[1].length))){found.push([m[2],k]);t=t.replace(re,(a,pre)=>pre+'\u0001'+(found.length-1)+'\u0002');}});
  return t.replace(/\u0001(\d+)\u0002/g,(a,n)=>{const [w,k]=found[+n],p=P[k];return `<mark class="bzx-hw" tabindex="0" onclick="this.classList.toggle('open')">${w}<span class="bzx-tip"><b>${bzE(p.pl)}</b>${p.note?`<small>${bzE(p.note)}</small>`:''}</span></mark>`;});
}
function bzDialogue(i,j,e){
  const s=bzState(i+':'+j,()=>({role:null})),who=[...new Set(e.d.map(r=>r[0]))].filter(r=>e.p[r]);
  const ini=n=>String(n).split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  return `<div class="bzx-dbar">${s.role==null?bzPlayer(i,j,e):`<button class="bzx-btn navy sm bzx-pall" onclick="bzPlayAll(${i},${j})">${BZ_ICON.play}<span>${bzT('Start the conversation','Zacznij rozmowę')}</span></button>`}
    <div class="bzx-roles"><span>${bzT('Play a part:','Zagraj rolę:')}</span>${who.map(r=>`<button class="${s.role===r?'on':''}" aria-pressed="${s.role===r}" onclick="bzRole(${i},${j},${r})">${bzE(e.p[r][0])}</button>`).join('')}</div></div>
   <p class="bzx-rolehint" ${s.role==null?'hidden':''}>${bzT('Your lines are hidden. Say them out loud when it is your turn, then tap a line to check it.','Twoje kwestie są ukryte. Powiedz je na głos, gdy przyjdzie Twoja kolej, a potem dotknij, aby sprawdzić.')}</p>
   <div class="bzx-dlg">${e.d.map((r,k)=>{const sp=e.p[r[0]]||['?',''],side=r[0]?'b':'a';
    return `<div class="bzx-row ${side} ${s.role===r[0]?'mine':''}" data-r="${r[0]}" onclick="if(this.classList.contains('mine'))this.classList.add('open')"><span class="bzx-av av-${side}">${ini(sp[0])}</span><div class="bzx-bw"><span class="bzx-who">${sp[0]}${sp[1]?` <i>(${sp[1]})</i>`:''}</span><div class="bzx-bub"><span class="bzx-txt">${bzMarkPhrases(r[1],e.P)}</span><button class="bzx-say" title="${bzT('Listen','Posłuchaj')}" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(bzZ(${i}).ex[${j}].d[${k}][1],bzZ(${i}).ex[${j}],bzZ(${i}).ex[${j}].d[${k}])">${BZ_ICON.ear}</button></div></div></div>`;}).join('')}</div>`;
}
function bzRole(i,j,r){const s=bzState(i+':'+j,()=>({}));bzHush();s.role=s.role===r?null:r;const c=bzRe(i,j);if(c)c.querySelectorAll('.bzx-row.mine .bzx-bub').forEach((b,k)=>bzAnim(b,[{opacity:.3,transform:'scale(.98)'},{opacity:1,transform:'none'}],320,{delay:k*30}));}
/* sound: is anything being said right now, wait for the end of a line, stop everything */
function bzTalking(){try{return !!window._voiceBusy||('speechSynthesis' in window&&(speechSynthesis.speaking||speechSynthesis.pending));}catch(e){return false;}}
function bzHush(){bzChain++;try{if(typeof _vAud!=='undefined'&&_vAud&&!_vAud.paused)_vAud.pause();}catch(e){}try{if('speechSynthesis' in window)speechSynthesis.cancel();}catch(e){}}
function bzAfter(my,text,cb){   // runs cb when the line is over (or after a sensible limit if the browser never says so)
  const t0=Date.now(),max=2500+String(text).split(/\s+/).length*750;let on=false;
  const tm=setInterval(()=>{const t=Date.now()-t0,busy=bzTalking();if(busy)on=true;if(my!==bzChain||(on&&!busy)||(!on&&t>1500)||t>max){clearInterval(tm);cb(my!==bzChain);}},90);
}
/* the whole dialogue in the player for long recordings (player.js); the line being said is lit up */
function bzPlayer(i,j,e){const K=Object.keys(e.p),V=vCast(K.map(k=>e.p[k][0]));
  return lpHtml(`${activeLesson.id}:bz${i}-${j}`,e.d.map(r=>{const v=V[K.indexOf(String(r[0]))]||{},t=bzSay(r[1]);return {t:vText(t,v.w),tone:v.tone,say:{t}};}),{name:()=>bzT('The whole dialogue','Cały dialog'),seg:k=>{
    const c=document.getElementById(`bzc${i}-${j}`),rows=c?[...c.querySelectorAll('.bzx-row')]:[];rows.forEach((x,n)=>x.classList.toggle('now',n===k));if(rows[k])bzSee(rows[k]);}});}
function bzSee(row){const b=row.getBoundingClientRect(),top=(parseInt(document.body.style.getPropertyValue('--bz-tbh'),10)||0)+120;if(b.top<top||b.bottom>innerHeight-30)scrollTo({top:scrollY+b.top-innerHeight*.4,behavior:bzStill()?'auto':'smooth'});}
/* playing a part, line by line: the player waits while the learner speaks */
let BZ_PLAY=null;
function bzPlayAll(i,j){
  const card=document.getElementById(`bzc${i}-${j}`),btn=card&&card.querySelector('.bzx-pall');if(!btn)return;
  if(BZ_PLAY===i+'-'+j){bzHush();return;}
  bzHush();const e=bzZ(i).ex[j],s=bzState(i+':'+j,()=>({})),rows=[...card.querySelectorAll('.bzx-row')],my=bzChain,keep=btn.innerHTML;let k=0;
  BZ_PLAY=i+'-'+j;btn.classList.add('live');btn.innerHTML=BZ_ICON.stop+`<span>${bzT('Stop','Zatrzymaj')}</span>`;rows.forEach(r=>r.classList.remove('open'));
  const end=()=>{rows.forEach(r=>r.classList.remove('now','turn'));if(my===bzChain||BZ_PLAY===i+'-'+j)BZ_PLAY=null;if(btn.isConnected){btn.classList.remove('live');btn.innerHTML=keep;}};
  const next=()=>{
    if(my!==bzChain||k>=e.d.length||!card.isConnected)return end();
    const r=e.d[k],row=rows[k],mine=s.role===r[0];k++;
    rows.forEach(x=>x.classList.toggle('now',x===row));row.classList.toggle('turn',mine);
    bzSee(row);
    const line=bzSay(r[1]);
    if(mine){const ms=1300+line.split(/\s+/).length*430,bar=row.querySelector('.bzx-bub');bar.style.setProperty('--turn',ms+'ms');setTimeout(()=>{if(my===bzChain){row.classList.add('open');row.classList.remove('turn');}next();},ms);}
    else{if(!bzLine(e,r))speak(line);bzAfter(my,line,()=>setTimeout(next,my===bzChain?320:0));}
  };
  next();
}
function bzModel(i,j,e){
  const d=e.d,tags=[];
  const txt=bzE(d.text).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(m,t,p)=>{let k=tags.indexOf(t);if(k<0){tags.push(t);k=tags.length-1;}return `<mark class="bz-hl c${k%6}"><small>${t}</small>${p}</mark>`;});
  return `<div class="bz-legend">${tags.map((t,k)=>`<span class="bz-key c${k%6}">${t}</span>`).join('')}</div>
   <blockquote class="bz-model">${txt.split(/\n\n/).map(p=>`<p>${p.replace(/\n/g,'<br>')}</p>`).join('')}</blockquote>
   ${lpHtml(`${activeLesson.id}:bm${i}-${j}`,[{t:bzSay(d.text)}],{cls:'bzx-model-lp',name:()=>bzT('Listen to the model','Posłuchaj wzoru')})}${d.tip?`<div class="bzx-ibox tip">${d.tip}</div>`:''}`;
}
/* ---- a case study document: email, chat, transcript or memo ---- */
function bzDoc(i,j,e){
  const d=e.d,meta=`<div class="bzx-meta">${d.meta.map(m=>`<div><span>${m[0]}:</span><b>${bzE(m[1])}</b></div>`).join('')}</div>`;
  if(d.kind==='email'||d.kind==='memo')return `<div class="bzx-doc ${d.kind}"><div class="bzx-docbar"><i></i><i></i><i></i><span>${d.kind==='email'?bzT('Inbox','Skrzynka'):bzT('Document','Dokument')}</span></div>${meta}<div class="bzx-doctext">${bzE(d.text).split(/\n\n/).map(p=>`<p>${p.replace(/\n/g,'<br>')}</p>`).join('')}</div></div>`;
  const lines=d.text.split('\n'),who=[];
  const rows=lines.map(l=>{const m=l.match(/^([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż ]{1,22}):\s*(.*)$/);if(!m)return `<div class="bzx-note">${bzE(l)}</div>`;let k=who.indexOf(m[1]);if(k<0){who.push(m[1]);k=who.length-1;}const side=k%2?'b':'a';
    return `<div class="bzx-row ${side}"><span class="bzx-av av-${side}">${bzE(m[1]).slice(0,2).toUpperCase()}</span><div class="bzx-bw"><span class="bzx-who">${bzE(m[1])}</span><div class="bzx-bub">${bzE(m[2])}</div></div></div>`;}).join('');
  return `<div class="bzx-doc ${d.kind}">${meta}<div class="bzx-dlg">${rows}</div></div>`;
}

/* ---- multiple choice, all questions on one card ---- */
function bzMC(i,j,e){
  const s=bzState(i+':'+j,()=>({a:{},ord:e.items.map(q=>shuffle(q.slice(1,-1).map((_,k)=>k)))}));
  return `<div class="bzx-qs">${e.items.map((q,k)=>{const opts=q.slice(1,-1),ci=q[q.length-1],a=s.a[k];
    return `<div class="bzx-qb" data-q="${k}"><div class="bzx-q"><span class="bzx-qn">${k+1}</span><b>${q[0]}</b></div><div class="bzx-opts">${s.ord[k].map((oi,x)=>`<button class="bzx-opt ${a!=null?(oi===ci?'ok':oi===a?'no':'dim'):''}" data-o="${oi}" ${a!=null?'disabled':''} onclick="bzMCA(${i},${j},${k},${oi})"><span class="bzx-let">${a!=null&&oi===ci?bzI('check',13):a!=null&&oi===a?bzI('cross',13):'ABCD'[x]}</span><span>${opts[oi]}</span></button>`).join('')}</div></div>`;}).join('')}</div>
   <div class="bzx-mcf">${bzMCFoot(i,j,e,s)}</div>`;
}
function bzMCFoot(i,j,e,s){
  const n=e.items.length,done=Object.keys(s.a).length,ok=e.items.filter((q,k)=>s.a[k]===q[q.length-1]).length;
  if(done<n)return `<div class="bzx-count"><i><em style="transform:scaleX(${done/n})"></em></i><span>${done} / ${n} ${bzT('answered','odpowiedzi')}</span></div>`;
  return bzScoreLine(ok,n,ok<n?`<button class="bzx-btn outw sm" onclick="bzMCAgain(${i},${j})">${bzI('redo',14)}<span>${bzT('Fix my mistakes','Popraw błędy')}</span></button>`:'');
}
function bzMCAgain(i,j){const e=bzZ(i).ex[j],s=bzState(i+':'+j,()=>({}));let first=null;e.items.forEach((q,k)=>{if(s.a[k]!==q[q.length-1]){delete s.a[k];if(first==null)first=k;}});
  const c=bzRe(i,j),q=c&&c.querySelector(`[data-q="${first}"]`);if(q){q.scrollIntoView({block:'center',behavior:bzStill()?'auto':'smooth'});c.querySelectorAll('.bzx-qb').forEach(b=>{if(b.querySelector('.bzx-opt:not([disabled])'))bzRise(b,0,8);});}}
function bzMCA(i,j,k,oi){
  const e=bzZ(i).ex[j],s=bzState(i+':'+j,()=>({}));if(s.a[k]!=null)return;s.a[k]=oi;
  const n=e.items.length,all=Object.keys(s.a).length===n,ci=e.items[k][e.items[k].length-1];
  if(all&&!s.scored){s.scored=1;bzRecord(i,j,e.items.filter((q,x)=>s.a[x]===q[q.length-1]).length,n);}
  const card=document.getElementById(`bzc${i}-${j}`),q=card&&card.querySelector(`[data-q="${k}"]`);
  if(q)q.querySelectorAll('.bzx-opt').forEach(b=>{const o=+b.dataset.o,l=b.querySelector('.bzx-let');b.disabled=true;
    if(o===ci){b.classList.add('ok');l.innerHTML=bzI('check',13);bzPop(l);}else if(o===oi){b.classList.add('no');l.innerHTML=bzI('cross',13);bzNudge(b);}else b.classList.add('dim');});
  const f=card&&card.querySelector('.bzx-mcf');
  if(f){const em=f.querySelector('.bzx-count em');if(!all&&em){em.style.transform=`scaleX(${Object.keys(s.a).length/n})`;f.querySelector('.bzx-count span').textContent=`${Object.keys(s.a).length} / ${n} ${bzT('answered','odpowiedzi')}`;}else{f.innerHTML=bzMCFoot(i,j,e,s);bzScoreIn(card);}}
  bzNavPaint();bzRunSave();
}
/* ---- phrase bank table, quick reference ---- */
function bzTable(i,j,e){
  const s=bzState(i+':'+j,()=>({hide:''})),seg=[['',bzT('Show both','Pokaż oba')],['pl',bzT('Hide Polish','Ukryj polski')],['en',bzT('Hide English','Ukryj angielski')]];
  return `${e.tip?`<div class="bzx-wbox"><div class="bzx-lbl">${bzT('Study tip','Wskazówka')}</div>${e.tip}</div>`:''}
   <div class="bzx-seg" role="group">${seg.map(g=>`<button class="${s.hide===g[0]?'on':''}" onclick="bzHide(${i},${j},'${g[0]}')">${g[1]}</button>`).join('')}</div>
   <div class="bzx-tw"><table class="bzx-tbl bank ${s.hide?'hide-'+s.hide:''}"><thead><tr><th>${bzT('Function','Funkcja')}</th><th>${bzT('English phrase','Zwrot po angielsku')}</th><th>${bzT('Polish meaning','Po polsku')}</th></tr></thead><tbody>
   ${e.P.map((p,k)=>`<tr onclick="this.classList.toggle('peek')"><td class="cat">${bzE(p.tag)}</td><td class="en"><div class="bzx-ph"><button class="bzx-say in" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(bzZ(${i}).ex[${j}].P[${k}].en)">${BZ_ICON.ear}</button><span><b>${bzE(p.en)}</b>${p.note?`<small>${bzE(p.note)}</small>`:''}</span></div></td><td class="pl"><span>${bzE(p.pl)}</span></td></tr>`).join('')}</tbody></table></div>`;
}
function bzHide(i,j,m){const s=bzState(i+':'+j,()=>({}));s.hide=m;const c=document.getElementById(`bzc${i}-${j}`);if(!c)return;const t=c.querySelector('.bzx-tbl');t.classList.remove('hide-pl','hide-en');if(m)t.classList.add('hide-'+m);
  t.querySelectorAll('.peek').forEach(r=>r.classList.remove('peek'));[...c.querySelectorAll('.bzx-seg button')].forEach((b,k)=>b.classList.toggle('on',['','pl','en'][k]===m));bzRunSave();}
function bzUseful(i,j,e){
  const by={};e.P.forEach(p=>{(by[p.tag]=by[p.tag]||[]).push(p.en);});
  return `<div class="bzx-tw"><table class="bzx-tbl two"><thead><tr><th>${bzT('You want to…','Cel')}</th><th>${bzT('Say this','Powiedz')}</th></tr></thead><tbody>${Object.keys(by).map(t=>`<tr><td>${bzTagName(t)}</td><td>“${by[t].slice(0,2).map(bzE).join('” / “')}”</td></tr>`).join('')}</tbody></table></div>`;
}

/* ---- typing: from Polish, and dictation ---- */
function bzTypeCard(i,j,e,mode){
  const s=bzState(i+':'+j,()=>({v:{},chk:false,hint:{}}));
  const res=k=>{const it=e.items[k],v=s.v[k]||'';return Math.max(...bzAnswers(it.en).map(a=>bzSim(a,v)));};
  const ok=s.chk?e.items.filter((_,k)=>res(k)>=.86).length:0;
  return `<div class="bzx-typ">${e.items.map((it,k)=>{const r=s.chk?res(k):0,st=s.chk?(r>=.86?'ok':r>=.7?'near':'no'):'',ans=bzAnswers(it.en)[0];
    const hint=ans.split(/\s+/).map(w=>w[0]+w.slice(1).replace(/[a-zA-Z]/g,'_')).join(' ');
    return `<div class="bzx-ti-row ${st}"><span class="bzx-qn">${k+1}</span><div class="bzx-ti-b">
      ${mode==='dict'?`<button class="bzx-btn navy sm" onclick="bzSpeak(bzZ(${i}).ex[${j}].items[${k}].en)">${BZ_ICON.play}<span>${bzT('Play','Odtwórz')}</span></button>`:`<div class="bzx-pl">🇵🇱 ${bzE(it.pl)}</div>`}
      <input class="bzx-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${bzE(s.v[k]||'')}" placeholder="${mode==='dict'?bzT('Type what you hear…','Wpisz, co słyszysz…'):bzT('Type it in English…','Wpisz po angielsku…')}" oninput="bzState('${i}:${j}',()=>({v:{}})).v[${k}]=this.value" onkeydown="if(event.key==='Enter'){const n=this.closest('.bzx-ti-row').nextElementSibling;if(n&&n.querySelector('input'))n.querySelector('input').focus();}">
      ${s.chk?`<div class="bzx-fb">${r>=.86?bzI('check',13)+' '+bzT('Correct','Dobrze'):r>=.7?bzT('Almost — check the spelling:','Prawie — sprawdź pisownię:'):bzT('The phrase is:','Zwrot to:')} ${r>=.86&&r<1?'<b>'+bzE(it.en)+'</b>':r<.86?'<b>'+bzE(it.en)+'</b>':''}</div>`:(s.hint[k]&&mode!=='dict'?`<div class="bzx-hint">${bzE(hint)}</div>`:'')}
      ${!s.chk&&mode!=='dict'&&!s.hint[k]?`<button class="bzx-link" onclick="bzState('${i}:${j}',()=>({})).hint[${k}]=1;bzRe(${i},${j})">${bzI('bulb',14)} ${bzT('Hint','Podpowiedź')}</button>`:''}</div></div>`;}).join('')}</div>
   <div class="bzx-actions"><button class="bzx-btn navy" onclick="bzTypeCheck(${i},${j})">${bzT('Check answers','Sprawdź')}</button><button class="bzx-btn out" onclick="delete BZS[activeLesson.id+':${i}:${j}'];bzRe(${i},${j})">${bzT('Reset','Od nowa')}</button></div>
   ${s.chk?bzScoreLine(ok,e.items.length):''}`;
}
const bzRecall=(i,j,e)=>bzTypeCard(i,j,e,'recall');
const bzDict=(i,j,e)=>bzTypeCard(i,j,e,'dict');
function bzTypeCheck(i,j){const e=bzZ(i).ex[j],s=bzState(i+':'+j,()=>({v:{}}));document.querySelectorAll(`#bzc${i}-${j} .bzx-in`).forEach((el,k)=>s.v[k]=el.value);s.chk=true;
  if(!s.scored){s.scored=1;bzRecord(i,j,e.items.filter((it,k)=>Math.max(...bzAnswers(it.en).map(a=>bzSim(a,s.v[k]||'')))>=.86).length,e.items.length);}bzScoreIn(bzRe(i,j));}

/* ---- listen and choose (one phrase at a time) ---- */
function bzListen(i,j,e){
  const s=bzState(i+':'+j,()=>({k:0,ok:0,a:null,opts:null})),n=e.items.length;
  if(s.k>=n)return bzScoreLine(s.ok,n)+`<div class="bzx-actions"><button class="bzx-btn out" onclick="delete BZS[activeLesson.id+':${i}:${j}'];bzRe(${i},${j})">${bzT('Try again','Jeszcze raz')}</button></div>`;
  const it=e.items[s.k];
  const pi=e.pool.indexOf(it);if(!s.opts){const others=shuffle(e.pool.map((_,x)=>x).filter(x=>e.pool[x].en!==it.en)).slice(0,3);s.opts=shuffle([pi].concat(others));}
  return `<div class="bzx-lis"><button class="bzx-play" onclick="bzSpeak(bzZ(${i}).ex[${j}].items[${s.k}].en)">${BZ_ICON.play}</button><div><b>${bzT('Play the phrase and choose what you hear','Odtwórz zwrot i wybierz, co słyszysz')}</b><small>${s.k+1} / ${n}</small><i class="bzx-dots">${e.items.map((_,x)=>`<i class="${x<s.k?((s.w||[]).includes(x)?'no':'ok'):x===s.k?'on':''}"></i>`).join('')}</i></div></div>
   <div class="bzx-opts">${s.opts.map((o,x)=>`<button class="bzx-opt ${s.a!=null?(o===pi?'ok':x===s.a?'no':'dim'):''}" ${s.a!=null?'disabled':''} onclick="bzListenPick(${i},${j},${x})"><span class="bzx-let">${s.a!=null&&o===pi?bzI('check',13):s.a!=null&&x===s.a?bzI('cross',13):'ABCD'[x]}</span><span>${bzE(e.pool[o].en)}</span></button>`).join('')}</div>
   ${s.a!=null?`<p class="bzx-meta2">🇵🇱 ${bzE(it.pl)}</p><div class="bzx-actions"><button class="bzx-btn navy" onclick="bzListenNext(${i},${j})">${s.k+1<n?bzT('Next phrase','Następny'):bzT('See result','Wynik')} ${BZ_ICON.arrow}</button></div>`:''}`;
}
function bzListenPick(i,j,x){const s=bzState(i+':'+j,()=>({})),e=bzZ(i).ex[j];if(s.a!=null)return;s.a=x;const good=s.opts[x]===e.pool.indexOf(e.items[s.k]);if(good)s.ok++;else(s.w=s.w||[]).push(s.k);
  const c=bzRe(i,j);if(c){bzPop(c.querySelector('.bzx-opt.ok .bzx-let'));if(!good)bzNudge(c.querySelector('.bzx-opt.no'));bzRise(c.querySelector('.bzx-actions'),80,8);}}
function bzListenNext(i,j){const s=bzState(i+':'+j,()=>({})),e=bzZ(i).ex[j];s.k++;s.a=null;s.opts=null;if(s.k>=e.items.length)bzRecord(i,j,s.ok,e.items.length);const c=bzRe(i,j);if(s.k>=e.items.length)bzScoreIn(c);else if(c)c.querySelectorAll('.bzx-opt').forEach((o,x)=>bzRise(o,x*45,0,26));const nx=e.items[s.k],my=bzChain;if(nx)setTimeout(()=>{if(my===bzChain&&c&&c.isConnected)bzSpeak(nx.en);},300);}

/* ---- text with gaps: type the missing phrases (word bank shown) ---- */
function bzGapsOf(d){const p=d.text.split(/\{([^}]+)\}/);return {parts:p,ans:p.filter((_,k)=>k%2)};}
const bzGapFit=(a,v)=>bzSim(a,v)>=.9&&bzNorm(v).trim().length>=bzNorm(a).trim().length-2;
function bzGapMarks(G,v){ // which gaps are right; swappable phrases count in each other's place, but only once each
  const used=new Set(),r=G.ans.map((a,k)=>{const y=bzGapFit(a,v[k]||'');if(y)used.add(k);return y;}),low=s=>String(s).toLowerCase();
  G.ans.forEach((a,k)=>{if(r[k])return;const m=G.ans.findIndex((b,q)=>q!==k&&!used.has(q)&&BZ_SWAP.some(g=>{const l=g.map(low);return l.includes(low(a))&&l.includes(low(b));})&&bzGapFit(b,v[k]||''));if(m>=0){r[k]=true;used.add(m);}});
  return r;}
function bzGaps(i,j,e){
  const d=e.d,G=bzGapsOf(d),s=bzState(i+':'+j,()=>({v:{},chk:false,show:false,bank:shuffle(G.ans.concat(d.extra||[]))}));
  const mk=bzGapMarks(G,s.v),st=g=>s.show?'ok':s.chk?(mk[g]?'ok':'no'):'';
  let g=-1;
  const body=G.parts.map((t,k)=>{if(k%2===0)return bzE(t).replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');g++;const w=Math.max(6,G.ans[g].length+2);
    return `<span class="bzx-gap ${st(g)}"><sup>${g+1}</sup><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${w}ch" value="${bzE(s.show?G.ans[g]:(s.v[g]||''))}" ${s.show?'disabled':''} oninput="bzState('${i}:${j}',()=>({v:{}})).v[${g}]=this.value"></span>`;}).join('');
  const ok=mk.filter(Boolean).length;
  return `${e.k&&!bzZ(i).ex[j].noBank?`<div class="bzx-wbox"><div class="bzx-lbl">${bzT('Word bank','Bank słów')}</div><div class="bzx-chips">${s.bank.map(b=>`<span>${bzE(b)}</span>`).join('')}</div></div>`:''}
   <div class="bzx-text"><p>${body}</p></div>
   <div class="bzx-actions"><button class="bzx-btn navy" onclick="bzGapCheck(${i},${j})" ${s.show?'disabled':''}>${bzT('Check answers','Sprawdź')}</button><button class="bzx-btn out" onclick="bzGapShow(${i},${j})">${bzT('Show answers','Pokaż odpowiedzi')}</button><button class="bzx-btn out" onclick="delete BZS[activeLesson.id+':${i}:${j}'];bzRe(${i},${j})">${bzT('Reset','Od nowa')}</button></div>
   ${s.chk?bzScoreLine(ok,G.ans.length):''}`;
}
function bzGapRead(i,j){const s=bzState(i+':'+j,()=>({v:{}}));document.querySelectorAll(`#bzc${i}-${j} .bzx-gap input`).forEach((el,k)=>s.v[k]=el.value);return s;}
function bzGapScore(i,j,s){const G=bzGapsOf(bzZ(i).ex[j].d);if(!s.scored){s.scored=1;bzRecord(i,j,bzGapMarks(G,s.v).filter(Boolean).length,G.ans.length);}}
function bzGapCheck(i,j){const s=bzGapRead(i,j);s.chk=true;bzGapScore(i,j,s);bzScoreIn(bzRe(i,j));}
function bzGapShow(i,j){const s=bzGapRead(i,j);bzGapScore(i,j,s);s.show=true;s.chk=false;bzRe(i,j);}

/* ---- put in order ---- */
function bzOrder(i,j,e){
  const d=e.d,s=bzState(i+':'+j,()=>({mix:shuffle(d.items.map((_,k)=>k)),seq:[],chk:false})),n=d.items.length,full=s.seq.length===n;
  return `<p class="bzx-cs">${d.sub||bzT('Tap the parts in the right order. Tap a placed part to take it back.','Dotykaj części we właściwej kolejności. Dotknij ułożonej części, aby ją cofnąć.')}</p>
   <ol class="bz-seq">${s.seq.map((k,p)=>`<li class="${s.chk?(k===p?'ok':'no'):''}" onclick="bzUnplace(${i},${j},${p})"><span>${p+1}</span>${d.items[k]}</li>`).join('')}${full?'':`<li class="bz-slot"><span>${s.seq.length+1}</span>${bzT('Choose the next part below','Wybierz kolejną część poniżej')}</li>`}</ol>
   <div class="bz-pool">${s.mix.filter(k=>!s.seq.includes(k)).map(k=>`<button class="bz-part" onclick="bzPlace(${i},${j},${k})">${d.items[k]}</button>`).join('')}</div>
   ${full?`<div class="bzx-actions"><button class="bzx-btn navy" onclick="bzOrderCheck(${i},${j})">${bzT('Check','Sprawdź')}</button><button class="bzx-btn out" onclick="delete BZS[activeLesson.id+':${i}:${j}'];bzRe(${i},${j})">${bzT('Start again','Od nowa')}</button></div>`:''}
   ${s.chk?bzScoreLine(s.seq.filter((k,p)=>k===p).length,n):''}`;
}
function bzPlace(i,j,k){const s=bzState(i+':'+j,()=>({}));if(s.chk)return;s.seq.push(k);const c=bzRe(i,j);if(c)bzRise(c.querySelectorAll('.bz-seq li')[s.seq.length-1],0,14);}
function bzUnplace(i,j,p){const s=bzState(i+':'+j,()=>({}));if(s.chk)return;s.seq.splice(p,1);bzRe(i,j);}
function bzOrderCheck(i,j){const s=bzState(i+':'+j,()=>({}));s.chk=true;if(!s.scored){s.scored=1;bzRecord(i,j,s.seq.filter((k,p)=>k===p).length,s.seq.length);}bzScoreIn(bzRe(i,j));}

/* ---- rewrite to sound professional: typed, checked against key words, sample shown ---- */
function bzFix(i,j,e){
  const s=bzState(i+':'+j,()=>({v:{},chk:false}));
  const good=k=>{const t=bzNorm(s.v[k]||'');return e.items[k][2].some(w=>t.includes(bzNorm(w)));};
  const ok=s.chk?e.items.filter((_,k)=>good(k)).length:0;
  return `<div class="bzx-fix">${e.items.map((it,k)=>`<div class="bzx-fx ${s.chk?(good(k)?'ok':'no'):''}"><div class="bzx-q"><span class="bzx-qn">${k+1}</span><b>${bzT('Direct:','Zbyt bezpośrednio:')} <i>“${bzE(it[0])}”</i></b></div>
     <textarea class="bzx-ta sm" rows="2" placeholder="${bzT('Your professional version…','Twoja profesjonalna wersja…')}" oninput="bzState('${i}:${j}',()=>({v:{}})).v[${k}]=this.value">${bzE(s.v[k]||'')}</textarea>
     ${s.chk?`<div class="bzx-sample"><span>${good(k)?bzT('Good — you used a key expression.','Dobrze — jest tu kluczowe wyrażenie.'):bzT('Compare with the sample:','Porównaj z przykładem:')}</span><b>${bzE(it[1])}</b></div>`:''}</div>`).join('')}</div>
   <div class="bzx-actions"><button class="bzx-btn navy" onclick="bzFixCheck(${i},${j})">${bzT('Check and show sample answers','Sprawdź i pokaż przykłady')}</button>${s.chk?`<button class="bzx-btn out" onclick="bzState('${i}:${j}',()=>({})).chk=false;bzRe(${i},${j})">${bzT('Hide','Ukryj')}</button>`:''}</div>
   ${s.chk?bzScoreLine(ok,e.items.length):''}`;
}
function bzFixCheck(i,j){const e=bzZ(i).ex[j],s=bzState(i+':'+j,()=>({v:{}}));document.querySelectorAll(`#bzc${i}-${j} textarea`).forEach((el,k)=>s.v[k]=el.value);s.chk=true;
  if(!s.scored&&e.items.some((_,k)=>(s.v[k]||'').trim())){s.scored=1;bzRecord(i,j,e.items.filter((it,k)=>{const t=bzNorm(s.v[k]||'');return it[2].some(w=>t.includes(bzNorm(w)));}).length,e.items.length);}bzScoreIn(bzRe(i,j));}

function bzNote(i,j,e){return `<div class="bzx-ibox note">${e.d.html}</div>`;}

/* ---- writing: an email form, word count and the lesson phrases that light up when you use them ---- */
function bzWrite(i,j,e){
  const w=e.w,x=e.x||{},key='bzw:'+activeLesson.id;let saved='',subj='';try{saved=localStorage.getItem(key)||'';subj=localStorage.getItem(key+':s')||'';}catch(err){}
  const min=(w&&w.min)||x.min||80,P=(e.P||[]).filter(p=>bzCores(p.en).length).slice(0,10);
  const steps=w?w.steps:null;
  return `<div class="bzx-ibox"><b>${bzT('Situation:','Sytuacja:')}</b> ${w?w.intro:x.s}</div>
   ${steps?`<div class="bzx-wbox"><div class="bzx-lbl">${bzT('You must include in your text','W tekście musi się znaleźć')}</div><ol class="bzx-must">${steps.map(st=>`<li><b>${st[0]}</b> — ${st[1]}</li>`).join('')}</ol></div>`
     :`<div class="bzx-wbox"><div class="bzx-lbl">${bzT('You must include','Musisz użyć')}</div>${bzT(`At least <b>4 phrases</b> from this lesson (they light up below when you use them) · a clear purpose · a polite closing · at least <b>${min} words</b>.`,`Co najmniej <b>4 zwroty</b> z tej lekcji (podświetlą się poniżej) · jasny cel · grzeczne zakończenie · co najmniej <b>${min} słów</b>.`)}</div>`}
   ${P.length?`<div class="bzx-lbl sp">${bzT('Phrases from this lesson','Zwroty z tej lekcji')}</div><div class="bzx-used" id="bzUsed">${P.map((p,k)=>`<span class="${bzUsed(saved,p)?'on':''}" data-k="${k}">${bzE(p.en)}</span>`).join('')}</div>`:''}
   <div class="bzx-mail"><div class="bzx-mrow"><span>${bzT('To:','Do:')}</span><b>${bzE(x.to||bzT('the person in the task','osoba z zadania'))}</b></div>
    <div class="bzx-mrow"><span>${bzT('Subject:','Temat:')}</span><input type="text" value="${bzE(subj||'')}" placeholder="${bzE(x.su||bzT('Subject…','Temat…'))}" oninput="try{localStorage.setItem('${key}:s',this.value)}catch(e){}"></div>
    <textarea class="bzx-ta big" id="bzWrite" rows="11" placeholder="${bzT('Dear …,\n\nI am writing to …','Dear …,\n\nI am writing to …')}" oninput="bzWords(${i},${j},this)">${bzE(saved)}</textarea></div>
   <p class="bzx-wc" id="bzWc">${bzWcTxt(saved,min,P)}</p>
   ${w&&w.check?`<div class="bzx-lbl sp">${bzT('Self-check','Sprawdź siebie')}</div>`+bzChecks(i,j,w.check):''}`;
}
const bzWc=t=>(String(t).trim().match(/\S+/g)||[]).length;
function bzWcTxt(t,min,P){const n=bzWc(t),u=P.filter(p=>bzUsed(t,p)).length;return `<b class="${n>=min?'ok':''}">${n}</b> ${bzT('words','słów')} (${bzT('aim for','cel:')} ${min}+)${P.length?` · <b class="${u>=4?'ok':''}">${u}</b> ${bzT('lesson phrases used','użytych zwrotów')}`:''}`;}
function bzWords(i,j,el){const e=bzZ(i).ex[j],min=(e.w&&e.w.min)||(e.x&&e.x.min)||80,P=(e.P||[]).filter(p=>bzCores(p.en).length).slice(0,10);
  try{localStorage.setItem('bzw:'+activeLesson.id,el.value);}catch(err){}
  const c=document.getElementById('bzWc');if(c)c.innerHTML=bzWcTxt(el.value,min,P);
  document.querySelectorAll('#bzUsed span').forEach(s=>s.classList.toggle('on',bzUsed(el.value,P[+s.dataset.k])));}

/* ---- speaking: a scenario card, a recorder and self-assessment ---- */
let BZ_REC=null;
function bzSpeakCard(i,j,e){
  const r=e.r,t=e.task;
  return `<div class="bzx-scn"><div class="bzx-lbl">${bzT('Scenario','Scenariusz')}</div><p>${r?r.s:t.intro}</p><ul>${(r?r.b:t.steps.map(s=>`<b>${s[0]}:</b> ${s[1]}`)).map(b=>`<li>→ ${b}</li>`).join('')}</ul>${t&&t.topics?`<div class="bzx-lbl">${bzT('Ideas','Pomysły')}</div><ul>${t.topics.map(x=>`<li>→ ${x}</li>`).join('')}</ul>`:''}</div>
   <div class="bzx-rec" id="bzRec${i}-${j}">${bzRecHtml(i,j)}</div>${t&&t.check&&bzZ(i).ex.every(x=>x.k!=='self')?`<div class="bzx-lbl sp">${bzT('Self-check','Sprawdź siebie')}</div>`+bzChecks(i,j,t.check):''}`;
}
function bzSelf(i,j,e){return bzChecks(i,j,e.items);}
function bzChecks(i,j,items){const s=bzState(i+':'+j+':c',()=>({}));return `<div class="bzx-checks">${items.map((c,k)=>`<label class="${s[k]?'on':''}"><input type="checkbox" ${s[k]?'checked':''} onchange="bzState('${i}:${j}:c',()=>({}))[${k}]=this.checked;this.parentNode.classList.toggle('on',this.checked)"><span>${c}</span></label>`).join('')}</div>`;}
function bzRecHtml(i,j){
  const R=BZ_REC&&BZ_REC.at===i+'-'+j?BZ_REC:null,can=!!(navigator.mediaDevices&&window.MediaRecorder);
  if(!can)return `<span class="bzx-meta2">${bzT('Say it out loud — recording is not available in this browser.','Powiedz to na głos — nagrywanie nie działa w tej przeglądarce.')}</span>`;
  if(R&&R.state==='rec')return `<button class="bzx-btn red" onclick="bzRecStop()">${BZ_ICON.stop}<span>${bzT('Stop','Stop')}</span></button><span class="bzx-wave" id="bzRecW">${'<i></i>'.repeat(18)}</span><b class="bzx-rect" id="bzRecT">0:00</b>`;
  return `<button class="bzx-btn navy" onclick="bzRecStart(${i},${j})">${BZ_ICON.mic}<span>${R&&R.url?bzT('Record again','Nagraj ponownie'):bzT('Record yourself','Nagraj siebie')}</span></button>${R&&R.url?`<audio controls src="${R.url}"></audio>`:`<span class="bzx-meta2">${bzT('Then play it back and tick the self-assessment. Nothing is sent anywhere.','Potem odsłuchaj i zaznacz samoocenę. Nic nie jest nigdzie wysyłane.')}</span>`}`;
}
async function bzRecStart(i,j){
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st),ch=[],at=i+'-'+j;
    if(BZ_REC&&BZ_REC.url)URL.revokeObjectURL(BZ_REC.url);
    BZ_REC={state:'rec',mr,t0:Date.now(),at};mr.ondataavailable=ev=>ch.push(ev.data);
    const box=()=>document.getElementById('bzRec'+at);
    mr.onstop=()=>{if(BZ_REC.ax)try{BZ_REC.ax.close();}catch(e){}st.getTracks().forEach(t=>t.stop());BZ_REC={state:'done',at,url:URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}))};const r=box();if(r)r.innerHTML=bzRecHtml(i,j);};
    mr.start();const r=box();if(r)r.innerHTML=bzRecHtml(i,j);
    bzWave(st);
    BZ_REC.tm=setInterval(()=>{const el=document.getElementById('bzRecT');if(!el||!BZ_REC||BZ_REC.state!=='rec'){clearInterval(BZ_REC&&BZ_REC.tm);return;}const s=Math.floor((Date.now()-BZ_REC.t0)/1000);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');},500);
  }catch(err){_comboToastText(bzT('Microphone is blocked — you can still practise out loud.','Mikrofon jest zablokowany — nadal możesz ćwiczyć na głos.'));}
}
function bzWave(st){   // the bars follow the learner's voice, newest on the right
  try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const ax=BZ_REC.ax=new A(),an=ax.createAnalyser();an.fftSize=512;ax.createMediaStreamSource(st).connect(an);
    const d=new Uint8Array(an.fftSize),v=Array(18).fill(.08);let last=0;
    const f=t=>{const w=document.getElementById('bzRecW');if(!w||!BZ_REC||BZ_REC.state!=='rec')return;requestAnimationFrame(f);if(t-last<70)return;last=t;
      an.getByteTimeDomainData(d);let m=0;for(const x of d)m=Math.max(m,Math.abs(x-128));v.shift();v.push(Math.min(1,.08+m/70));[...w.children].forEach((b,k)=>b.style.transform=`scaleY(${v[k].toFixed(2)})`);};
    requestAnimationFrame(f);}catch(e){}
}
function bzRecStop(){if(BZ_REC&&BZ_REC.mr){clearInterval(BZ_REC.tm);BZ_REC.mr.stop();}}

/* ---- flashcards: flip, then "I knew it" or "See again" ---- */
function bzFlash(i,j,e){
  const s=bzState(i+':'+j,()=>({q:shuffle(e.P.map((_,k)=>k)),flip:false,known:0,again:0,seen:0})),n=e.P.length;
  if(!s.q.length)return `<div class="bzx-fdone"><div class="bzx-sring big">${bzRing(100*s.known/n,44,5)}<b>${s.known}<i>/${n}</i></b></div><b>${bzT('Deck complete','Talia ukończona')}</b><span>${bzT(`You knew ${s.known} of ${n} phrases the first time.`,`Znane od razu zwroty: ${s.known} z ${n}.`)}</span><button class="bzx-btn out" onclick="delete BZS[activeLesson.id+':${i}:${j}'];bzRe(${i},${j})">${bzI('redo',15)}<span>${bzT('Start again','Od nowa')}</span></button></div>`;
  const p=e.P[s.q[0]];
  return `<p class="bzx-cs">${bzT('Say the Polish meaning, then flip the card. Phrases you did not know come back at the end.','Powiedz znaczenie po polsku i odwróć kartę. Nieznane zwroty wrócą na końcu.')}</p>
   <div class="bzx-fstat"><span>${bzT('Cards left','Zostało')} <b>${s.q.length}</b></span><i><em style="transform:scaleX(${1-s.q.length/n})"></em></i><span class="k">${bzI('check',12)} <b>${s.known}</b></span><span class="a">${bzI('redo',12)} <b>${s.again}</b></span></div>
   <div class="bzx-deck ${s.q.length>2?'d3':s.q.length>1?'d2':''}"><div class="bzx-fc ${s.flip?'flip':''}" role="button" tabindex="0" aria-label="${bzT('Flip the card','Odwróć kartę')}" onclick="bzFlip(${i},${j},this)" onkeydown="bzFlKey(event,${i},${j},this)"><div class="bzx-fin">
     <div class="bzx-ff front"><span class="bzx-ftag">${bzE(p.tag)}</span><b>${bzE(p.en)}</b><small>${bzT('tap to flip','dotknij, aby odwrócić')}</small></div>
     <div class="bzx-ff back"><span class="bzx-ftag">${bzT('In Polish','Po polsku')}</span><b>${bzE(p.pl)}</b>${p.note?`<small>${bzE(p.note)}</small>`:''}</div></div></div></div>
   <div class="bzx-factions"><button class="bzx-fbtn again" ${s.flip?'':'disabled'} onclick="bzFl(${i},${j},0)">${bzI('redo',15)}<span>${bzT('See again','Jeszcze raz')}</span></button><button class="bzx-fbtn skip" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(bzZ(${i}).ex[${j}].P[${s.q[0]}].en)">${bzI('ear',18)}</button><button class="bzx-fbtn knew" ${s.flip?'':'disabled'} onclick="bzFl(${i},${j},1)">${bzI('check',15)}<span>${bzT('I knew it','Znam')}</span></button></div>`;
}
function bzFlip(i,j,el){const s=bzState(i+':'+j,()=>({}));if(el._out)return;s.flip=!s.flip;el.classList.toggle('flip',s.flip);const c=document.getElementById(`bzc${i}-${j}`);if(c)c.querySelectorAll('.again,.knew').forEach(b=>b.disabled=!s.flip);}
function bzFlKey(ev,i,j,el){const s=bzState(i+':'+j,()=>({}));if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();bzFlip(i,j,el);}else if(s.flip&&(ev.key==='ArrowRight'||ev.key==='ArrowLeft')){ev.preventDefault();bzFl(i,j,ev.key==='ArrowRight'?1:0,true);}}
function bzFl(i,j,ok,key){   // the card slides off to its side, the next one rises from the deck
  const s=bzState(i+':'+j,()=>({})),card=document.getElementById(`bzc${i}-${j}`),fc=card&&card.querySelector('.bzx-fc');if(!s.flip||(fc&&fc._out))return;
  const done=()=>{const k=s.q.shift();if(ok){if(!s.miss||!s.miss[k])s.known++;}else{s.again++;s.miss=s.miss||{};s.miss[k]=1;s.q.push(k);}s.flip=false;
    const c=bzRe(i,j);if(!c)return;const f=c.querySelector('.bzx-fc');if(f){bzAnim(f,[{opacity:.4,transform:'translateY(14px) scale(.95)'},{opacity:1,transform:'none'}],340);if(key)f.focus({preventScroll:true});}else{bzRise(c.querySelector('.bzx-fdone'),0,14);bzRingIn(c,900);}};
  const a=fc&&bzAnim(fc,[{transform:'none',opacity:1},{transform:`translateX(${ok?'':'-'}70%) rotate(${ok?7:-7}deg)`,opacity:0}],280,{easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});
  if(a){fc._out=true;a.onfinish=done;}else done();
}
/* ---- the end of a lesson: a quiet summary, no coins or confetti ---- */
function bzMissed(){   // phrases that went wrong while typing, listening or on the cards
  const out=new Map();bzSecs().forEach((z,i)=>z.ex.forEach((e,j)=>{const s=BZS[activeLesson.id+':'+i+':'+j];if(!s)return;
    if((e.k==='recall'||e.k==='dict')&&s.scored)e.items.forEach((it,k)=>{if(Math.max(...bzAnswers(it.en).map(a=>bzSim(a,s.v[k]||'')))<.86)out.set(it.en,it);});
    if(e.k==='listen')(s.w||[]).forEach(k=>out.set(e.items[k].en,e.items[k]));
    if(e.k==='flash'&&s.miss)Object.keys(s.miss).forEach(k=>out.set(e.P[k].en,e.P[k]));}));
  return [...out.values()];
}
let BZ_MISS=[];
function bzFinish(){
  const l=activeLesson,rows=[];let ok=0,n=0,left=0,tot=0;
  bzSecs().forEach((z,i)=>z.ex.forEach((e,j)=>{if(!e.g)return;tot++;const r=BZR[i+':'+j];if(!r)left++;
    if(r){ok+=r[0];n+=r[1];}else if(l.test)n+=bzItems(e);      // a unit test counts what was left out
    rows.push([e.t,r?r[0]:null,r?r[1]:bzItems(e),i,j]);}));
  const any=rows.some(r=>r[1]!=null),pct=any&&n?Math.round(100*ok/n):null,stars=pct==null?1:pct>=90?3:pct>=70?2:1;
  const prev=C.lessons[l.id]||{stars:0,points:0,done:false};
  const _today=localDay();C.days=C.days||[];if(!C.days.includes(_today))C.days.push(_today);
  C.lessons[l.id]={done:true,stars:Math.max(prev.stars||0,stars),points:Math.max(prev.points||0,pct||0)};
  BZ_FIN=true;bzRunDrop(l.id);
  C.active=null;saveProgress();
  const nx=BZ_LESSONS[BZ_LESSONS.indexOf(l)+1],miss=BZ_MISS=bzMissed().slice(0,8);
  const say=pct==null?bzT('You have read this lesson. Go back to a section and check some exercises to see your score.','Lekcja przeczytana. Wróć do wybranej części i sprawdź ćwiczenia, aby zobaczyć wynik.'):pct>=90?bzT('Excellent work. You can use this language with confidence.','Świetna robota. Możesz używać tego języka bez obaw.'):pct>=70?bzT('Good work. A quick look at the weaker parts will fix the rest.','Dobra robota. Wystarczy wrócić na chwilę do słabszych części.'):bzT('A useful first round. Read the phrase bank again, then repeat the exercises below.','Dobry początek. Przejrzyj bank zwrotów i powtórz ćwiczenia poniżej.');
  return `<div class="bzx"><div class="bzx-body bzx-finish">
   <section class="bzx-fhero"><div class="bzx-sring xl">${pct!=null?bzRing(pct,44,5)+`<b>${pct}<i>%</i></b>`:bzRing(100,44,5)+`<b class="ic">${bzI('check',40)}</b>`}</div>
    <div><small>${l.unit.level} · ${l.num}</small><h2>${l.test?bzT('Unit test complete','Test ukończony'):l.kind==='case'?bzT('Case study complete','Studium przypadku ukończone'):bzT('Lesson complete','Lekcja ukończona')}</h2><p>${say}</p>
    ${pct!=null?`<div class="bzx-fnum"><span><b>${ok} / ${n}</b>${bzT('correct answers','poprawnych odpowiedzi')}</span><span><b>${tot-left} / ${tot}</b>${bzT('exercises done','zrobionych ćwiczeń')}</span></div>`:''}</div></section>
   ${rows.length&&any?`<section class="bzx-card"><div class="bzx-ct"><span class="bzx-ki">${bzI('chart',16)}</span><b>${bzT('Your results','Twoje wyniki')}</b><em class="bzx-tag">${bzT('Tap to go back','Dotknij, aby wrócić')}</em></div><div class="bzx-results">${rows.map(r=>{const p=r[1]==null?0:Math.round(100*r[1]/r[2]);return `<button class="${r[1]==null?'skip':p>=70?'':'low'}" onclick="bzGoCard(${r[3]},${r[4]})"><span>${r[0]}</span><i><em style="width:${p}%"></em></i><b>${r[1]==null?bzT('not done','pominięte'):r[1]+' / '+r[2]}</b></button>`;}).join('')}</div></section>`:''}
   ${miss.length?`<section class="bzx-card"><div class="bzx-ct"><span class="bzx-ki">${bzI('redo',16)}</span><b>${bzT('Phrases to look at again','Zwroty do powtórki')}</b></div><div class="bzx-miss">${miss.map((p,k)=>`<div><button class="bzx-say in" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(BZ_MISS[${k}].en)">${BZ_ICON.ear}</button><span><b>${bzE(p.en)}</b><small>${bzE(p.pl)}</small></span></div>`).join('')}</div></section>`:''}
   <div class="bzx-nav"><button class="bzx-btn out" onclick="bzBackToUnit()">${BZ_ICON.back}<span>${bzT('Back to the unit','Wróć do działu')}</span></button><span></span>${nx?`<button class="bzx-btn gold" onclick="bzOpen('${nx.id}')"><span>${bzT('Next','Dalej')}: ${nx.title}</span>${BZ_ICON.arrow}</button>`:''}</div></div></div>`;
}
function bzGoCard(i,j){go(i);setTimeout(()=>{const c=document.getElementById(`bzc${i}-${j}`);if(c)c.scrollIntoView({block:'center',behavior:bzStill()?'auto':'smooth'});},380);}
function bzBackToUnit(){const u=activeLesson&&activeLesson.unit;showCourse();if(u){VIEW={track:'business',level:u.id};renderCourse();}}

const _bzRZ=renderZone;
renderZone=function(i){
  if(!bzOn())return _bzRZ.apply(this,arguments);
  const z=zones[i];
  if(z.type==='finish')return bzFinish();
  if(i===0||z.type==='bzx')return bzSection(i);
  return _bzRZ.apply(this,arguments);
};
/* no bonus pop-ups inside Business lessons; Business sections paint their own emoji after go() */
(function(){const _mb=maybeShowBonus;maybeShowBonus=function(){if(bzOn())return;return _mb.apply(this,arguments);};
  const _go=go;go=function(i){
    if(!bzOn())return _go.apply(this,arguments);
    const from=current,p=$('panel'),t0=p.querySelector('.bzx-tabs'),o0=t0&&t0.querySelector('.bzx-tab.on');
    const was=o0?{x:o0.offsetLeft,w:o0.offsetWidth,s:t0.scrollLeft}:null,e0=p.querySelector('.bzx-prog em'),pr=e0?e0.style.transform:null;
    if(from!==i){bzHush();clearTimeout(bzSaveT);if(from>=0&&i>from&&zones[from]&&zones[from].type!=='finish')BZV[from]=1;}
    const r=_go.apply(this,arguments);if(!bzOn())return r;
    bzTbh();try{emojify(p);}catch(e){}
    const t=p.querySelector('.bzx-tabs'),o=t&&t.querySelector('.bzx-tab.on'),ink=t&&t.querySelector('.bzx-ink');
    if(o){const to=o.offsetLeft-(t.clientWidth-o.offsetWidth)/2;if(ink){ink.style.width=o.offsetWidth+'px';ink.style.transform=`translateX(${o.offsetLeft}px)`;}
      if(was&&from!==current&&!bzStill()){t.scrollLeft=was.s;t.scrollTo({left:to,behavior:'smooth'});bzAnim(ink,[{transform:`translateX(${was.x}px) scaleX(${was.w/o.offsetWidth})`},{transform:`translateX(${o.offsetLeft}px)`}],420);}else t.scrollLeft=to;}
    if(from!==current){
      const em=p.querySelector('.bzx-prog em');if(em&&pr!=null)bzAnim(em,[{transform:pr},{transform:em.style.transform}],600);
      if(zones[current].type==='finish'){bzReveal(p,'.bzx-fhero,.bzx-card,.bzx-nav');const h=p.querySelector('.bzx-fhero');bzRingIn(h,1100);bzBarsIn(p);const b=h&&h.querySelector('.bzx-sring b:not(.ic)');if(b)bzCountUp(b,parseInt(b.textContent,10)||0,1000);}
      else bzReveal(p,'.bzx-head,.bzx-card,.bzx-nav',from<0?0:current>from?26:-26);
      bzRunSave();
    }
    try{if(LANG==='pl')applyLang(p);}catch(e){}
    return r;};
  /* changing the language inside a lesson rebuilds it in that language, with the same questions and answers */
  const _sl=setLang;setLang=function(){const r0=LANG;LANG=arguments[0];if(bzOn()){bzBuild(activeLesson,BZ_SEED);zones.splice(1,zones.length-2,...activeLesson.zones.map(z=>({...z,key:z.type})));}LANG=r0;
    const r=_sl.apply(this,arguments);if(bzOn()&&zones[current]&&(zones[current].type==='finish'||!current))go(current);return r;};
})();
function bzBuild(l,seed){bzRng=bzSeeded(seed);try{l.make();}finally{bzRng=Math.random;}}
/* opening a Business lesson: Premium check, then the normal lesson frame in the Business look */
function bzOpen(id){
  const l=typeof id==='object'?id:bzLesson(id);if(!l)return;
  if(!bzPrem()&&!bzFreeLesson(l)){openPremium('business');return;}
  if(activeLesson)showCourse();
  openLesson(l);
}
(function(){
  const _ol=openLesson;
  openLesson=function(id){
    const l=typeof id==='object'?id:bzLesson(id);
    if(!l||!l.biz){document.body.classList.remove('biz');return _ol.apply(this,arguments);}
    if(!bzPrem()&&!bzFreeLesson(l)){openPremium('business');return;}
    document.body.classList.add('biz');
    const run=bzRunLoad(l.id),at=C.active&&C.active.id===l.id?C.active.current:0;   // answers are kept on this device, the place in the lesson also syncs
    BZS={};BZR={};BZV={};BZ_FIN=false;BZ_SEED=run?run.seed:Math.floor(Math.random()*2147483647);bzBuild(l,BZ_SEED);
    const same=run&&run.sig===bzSig(l);if(same){BZS=run.s||{};BZR=run.r||{};BZV=run.vis||{};}
    const r=_ol(l);
    if(activeLesson&&activeLesson.biz){$('timerPill').textContent='Business '+l.num;bonusShown=true;
      const to=Math.min(same?run.cur:lessonDone(l.id)?0:at||0,zones.length-2);
      if(to>0){go(to);setTimeout(()=>_comboToastText(bzT('Welcome back. Your answers are saved.','Witaj ponownie. Twoje odpowiedzi są zapisane.')),500);}}
    else document.body.classList.remove('biz');
    return r;
  };
  const _lu=lessonUnlocked;lessonUnlocked=function(id){return bzLesson(id)?true:_lu.apply(this,arguments);};
  const _ia=isAdult;isAdult=function(l){l=l||activeLesson;return !!(l&&l.biz)||_ia.apply(this,arguments);};
  const _sc=showCourse;
  showCourse=function(){
    const was=activeLesson&&activeLesson.biz?activeLesson.unit:null;
    if(BZ_REC&&BZ_REC.state==='rec')bzRecStop();
    if(bzOn()){bzRunSave();bzHush();}
    const r=_sc.apply(this,arguments);
    if(was){VIEW={track:'business',level:was.id};try{localStorage.setItem('lingrowView',JSON.stringify(VIEW));}catch(e){}renderCourse();}
    return r;
  };
  /* Premium window: say what Business English is when it was opened from here */
  const _op=openPremium;openPremium=function(why){const r=_op.apply(this,arguments);
    try{const m=document.getElementById('authModal');if(m){
      if(why==='business'){const s=m.querySelector('.sub');if(s)s.textContent=bzT('Business English is part of Leogrow Premium.','Business English jest częścią Leogrow Premium.');}
      const ul=m.querySelector('.prem-feats');if(ul&&!ul.querySelector('.bz-feat'))ul.insertAdjacentHTML('afterbegin',`<li class="bz-feat"><span>💼</span>${bzT('Business English: '+BZ_UNITS.length+' units from B1 to C1 — long lessons, case studies, meetings, emails, negotiations, presentations','Business English: '+BZ_UNITS.length+' działów od B1 do C1 — długie lekcje, studia przypadków, spotkania, e-maile, negocjacje, prezentacje')}</li>`);}}catch(e){}
    return r;};
})();

/* ---------- the section page ---------- */
function bzLeoHead(){try{const r=(LEO_AGES.senior||LEO_AGES.adult);return r&&r.h?`<img class="bz-leo" src="${r.h}" alt="Leo" draggable="false">`:'';}catch(e){return '';}}
function bzPremLine(){
  if(bzPrem())return `<span class="bzp-pill on">${BZ_ICON.check}${bzT('Included in your Premium','W ramach Twojego Premium')}</span>`;
  return `<span class="bzp-pill">${BZ_ICON.lock}${bzT('Premium · first lesson free','Premium · pierwsza lekcja za darmo')}</span>`;
}
function bzStats(ls){const d=ls.filter(l=>lessonDone(l.id)).length;return {d,n:ls.length,p:ls.length?Math.round(100*d/ls.length):0};}
const BZ_FLOW=['warm','dlg','voc','lang','lis','wri','spk','fla'];
/* what to do next: the lesson left unfinished, or the first new one at the learner's level */
function bzUpNext(){
  const r=bzRuns()[0];if(r)return {l:bzLesson(r[0]),run:r[1]};
  const pl=C.placed&&C.placed.business,lv=pl==='C1+'?'C1':pl,from=lv?BZ_LESSONS.findIndex(l=>l.unit.level===lv):0;
  const l=BZ_LESSONS.slice(Math.max(0,from)).find(l=>!lessonDone(l.id))||bzNext();return l?{l,run:null}:null;
}
const bzLvNow=()=>{if(!['B1','B2','C1'].includes(BZ_F)){const n=bzUpNext();BZ_F=n?n.l.unit.level:'B1';}return BZ_F;};
function bzNextCard(n){
  if(!n)return `<div class="bzp-next"><small>${bzT('All done','Wszystko ukończone')}</small><b>${bzT('You have finished every Business lesson.','Masz za sobą wszystkie lekcje Business.')}</b></div>`;
  const {l,run}=n,sec=run?[l.warm].concat(l.zones)[run.cur]:null,p=run?run.p||0:0;
  return `<div class="bzp-next"><small>${run?bzT('Continue where you stopped','Wróć do przerwanej lekcji'):bzStats(BZ_LESSONS).d?bzT('Next lesson','Następna lekcja'):bzT('Start here','Zacznij tutaj')}</small>
    <b>${l.kind==='test'?l.unit.title+': '+bzT('Unit test','Test działu'):l.title}</b><span>${l.unit.level} · ${bzT('Unit','Dział')} ${l.unit.n} · ${sec?bzT(sec.name,sec.namePl):bzHM(bzMinutes(l))}</span>
    ${run?`<i class="bzp-line"><em style="transform:scaleX(${p/100})"></em></i>`:''}
    <button class="bzx-btn gold big" onclick="bzOpen('${l.id}')"><span>${run?bzT('Continue','Kontynuuj'):bzT('Start lesson','Zacznij lekcję')}</span>${BZ_ICON.arrow}</button></div>`;
}
const bzFact=(ic,b,t)=>`<span>${bzI(ic,17)}<b>${b}</b> ${t}</span>`;
function bzHomeHtml(){
  const all=bzStats(BZ_LESSONS),mins=BZ_LESSONS.reduce((s,l)=>s+bzMinutes(l),0),cases=BZ_LESSONS.filter(l=>l.kind==='case').length,lv=bzLvNow(),pl=C.placed&&C.placed.business;
  return `<section class="bzp-hero home"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand">${bzLeoHead()}<b>Leogrow<i>Business</i></b></div>${bzPremLine()}</div>
    <div class="bzp-split"><div class="bzp-say"><h1>Business English</h1>
     <p>${bzT('Real situations from work: dialogues, key phrases, the right tone, listening, writing and speaking. From B1 to C1.','Prawdziwe sytuacje z pracy: dialogi, kluczowe zwroty, właściwy ton, słuchanie, pisanie i mówienie. Od B1 do C1.')}</p>
     <div class="bzp-facts">${bzFact('layers',BZ_UNITS.length,bzT('units','działów'))}${bzFact('test',BZ_LESSONS.length,bzT('lessons, cases and tests','lekcji, case study i testów'))}${bzFact('clock',Math.round(mins/60)+' h',bzT('of learning','nauki'))}${all.d?bzFact('checks',all.d,bzT('done','ukończonych')):''}</div>
     <div class="bzp-cta">${bzPrem()?'':`<button class="bzx-btn outw" onclick="openPremium('business')">${bzI('lock',15)}<span>${bzT('Unlock Business English','Odblokuj Business English')}</span></button>`}${bzpHomeBtn()}</div></div>
    ${bzNextCard(bzUpNext())}</div></div></section>
  <section class="bzp-flow"><div class="bzp-flow-h"><b>${bzT('Every lesson, about 60 minutes','Każda lekcja, około 60 minut')}</b><small>${bzT(`plus ${cases} case studies and ${BZ_UNITS.length} unit tests`,`oraz ${cases} studiów przypadku i ${BZ_UNITS.length} testów`)}</small></div>
   <div class="bzp-steps">${BZ_FLOW.map(k=>`<div><span>${bzI(k,19)}</span><b>${bzT(BZ_SEC[k][1],BZ_SEC[k][2])}</b></div>`).join('')}</div></section>
  ${btCardHtml()}${bzvCardHtml()}
  <div class="bzp-lvs" role="tablist">${['B1','B2','C1'].map(k=>{const st=bzStats(BZ_UNITS.filter(u=>u.level===k).flatMap(u=>u.lessons));
    return `<button class="bzp-lvt ${k===lv?'on':''}" role="tab" aria-selected="${k===lv}" data-lv="${k}" onclick="bzLevel('${k}')"><span class="bzp-lvr">${bzRing(st.p,21,3)}<b>${k}</b></span><span class="bzp-lvx"><b>${bzT(BZ_LV[k][0],BZ_LV[k][1])}</b><small>${st.d?`${st.d} / ${st.n} ${bzT('done','ukończone')}`:bzT('10 units','10 działów')}${pl&&(pl===k||(pl==='C1+'&&k==='C1'))?` · <i>${bzT('your level','Twój poziom')}</i>`:''}</small></span></button>`;}).join('')}</div>
  <div id="bzLvPanel">${bzLvHtml(lv)}</div>`;
}
function bzLvHtml(lv){
  const us=BZ_UNITS.filter(u=>u.level===lv);
  return `<p class="bzp-lvd">${bzT(BZ_LV[lv][2],BZ_LV[lv][3])}</p><div class="bzp-units">${us.map(u=>{const s=bzStats(u.lessons),m=u.lessons.reduce((a,l)=>a+bzMinutes(l),0);
    return `<button class="bzp-unit ${s.d===s.n?'done':''}" onclick="nav('business','${u.id}')">
      <div class="bzp-uh"><span class="bzp-uic">${BZ_UICON[u.id]||'📘'}</span><div><small>${bzT('Unit','Dział')} ${u.n}</small><b>${u.title}</b></div></div>
      <p>${bzT(u.sub,u.subPl||u.sub)}</p>
      <div class="bzp-uf"><span class="bzp-pips">${u.lessons.map(l=>`<i class="${lessonDone(l.id)?'ok':bzRunLoad(l.id)?'half':''}"></i>`).join('')}</span><small>${s.d===s.n?bzT('Complete','Ukończony'):`${s.d} / ${s.n}`} · ${bzHM(m)}</small></div></button>`;}).join('')}</div>`;
}
function bzLevel(lv){   // only the units change; the page itself stays still
  if(lv===BZ_F)return;const o=['B1','B2','C1'],x=o.indexOf(lv)>o.indexOf(BZ_F)?30:-30;BZ_F=lv;
  document.querySelectorAll('.bzp-lvt').forEach(b=>{const on=b.dataset.lv===lv;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});
  const p=document.getElementById('bzLvPanel');if(!p)return renderCourse();p.innerHTML=bzLvHtml(lv);try{emojify(p);}catch(e){}bzReveal(p,'.bzp-lvd,.bzp-unit',x);
}
function bzUnitHtml(u){
  const s=bzStats(u.lessons),i=BZ_UNITS.indexOf(u),pv=BZ_UNITS[i-1],nx=BZ_UNITS[i+1],prem=bzPrem(),m=u.lessons.reduce((a,l)=>a+bzMinutes(l),0);
  const runs=Object.fromEntries(u.lessons.map(l=>[l.id,bzRunLoad(l.id)])),act=u.lessons.filter(l=>runs[l.id]).sort((a,b)=>runs[b.id].t-runs[a.id].t)[0]||u.lessons.find(l=>!lessonDone(l.id));
  const ph=u.lessons.filter(l=>l.phr).flatMap(l=>l.phr.filter(p=>p.en.length<46).slice(0,2));BZ_UPH=ph;
  let h=`<button class="bz-backlink" onclick="nav('business')">${BZ_ICON.back}<span>Business English</span></button>
   <section class="bzp-hero unit"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand"><span class="bzp-uic big">${BZ_UICON[u.id]||'📘'}</span><b>${u.level} · ${bzT('Unit','Dział')} ${u.n}</b></div>${bzPremLine()}</div>
    <div class="bzp-split u"><div class="bzp-say"><h1>${u.title}</h1><p>${bzT(u.sub,u.subPl||u.sub)}</p><div class="bzp-facts">${bzFact('test',u.lessons.length,bzT('parts','części'))}${bzFact('clock',bzHM(m),bzT('in total','razem'))}</div></div>
     <div class="bzx-sring xl">${bzRing(s.p,44,5)}<b>${s.p}<i>%</i></b></div></div></div></section>
   ${ph.length?`<section class="bzx-card bzp-goals"><div class="bzx-ct"><span class="bzx-ki">${bzI('dlg',16)}</span><b>${bzT('Phrases you will use after this unit','Zwroty, których będziesz używać po tym dziale')}</b></div><div class="bzx-miss">${ph.map((p,k)=>`<div><button class="bzx-say in" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(BZ_UPH[${k}].en)">${BZ_ICON.ear}</button><span><b>${bzE(p.en)}</b><small>${bzE(p.pl)}</small></span></div>`).join('')}</div>${bzvUnitLink(u)}</section>`:''}${btUnitLink(u)}
   <div class="bzp-lessons">`;
  u.lessons.forEach(l=>{const d=lessonDone(l.id),r=C.lessons[l.id],lock=!prem&&!bzFreeLesson(l),run=runs[l.id],secs=[l.warm].concat(l.zones),sec=run&&secs[run.cur];
    h+=`<button class="bzp-lesson ${d?'done':''} k-${l.kind} ${lock?'locked':''} ${act===l?'act':''}" onclick="bzOpen('${l.id}')">
      <span class="bzp-ln">${d?bzI('check',22):l.kind==='test'?bzI('test',24):l.kind==='case'?bzI('folder',24):l.num}</span>
      <span class="bzp-lb"><small>${l.kind==='test'?bzT('Unit test','Test działu'):l.kind==='case'?bzT('Case study · harder','Studium przypadku · trudniejsze'):bzT('Lesson','Lekcja')+' '+l.num}</small><b>${l.kind==='test'?bzT('Check the whole unit','Sprawdź cały dział'):l.title}</b><em>${bzPl(l.intro)}</em>
       <span class="bzp-secs"><span class="t">${bzI('clock',14)}${bzHM(bzMinutes(l))}</span>${run?`<span class="run">${sec?bzT(sec.name,sec.namePl):''} · ${run.p||0}%</span>`:`<span class="ics">${secs.map(z=>`<i title="${bzT(z.name,z.namePl)}">${bzI(z.sec,15)}</i>`).join('')}</span>`}${d&&r&&r.points?`<span class="bzp-best">${bzT('best score','najlepszy wynik')} ${r.points}%</span>`:''}</span></span>
      <span class="bzp-st">${lock?`<i class="lk">${BZ_ICON.lock}</i>`:`<i class="go ${act===l?'main':''}">${run?bzT('Continue','Dalej'):d?bzT('Repeat','Powtórz'):bzT('Start','Start')}</i>`}</span></button>`;});
  h+=`</div><div class="bzp-unav">${pv?`<button class="bzx-btn outw" onclick="nav('business','${pv.id}')">${BZ_ICON.back}<span>${pv.title}</span></button>`:'<span></span>'}${nx?`<button class="bzx-btn outw" onclick="nav('business','${nx.id}')"><span>${nx.title}</span>${BZ_ICON.arrow}</button>`:''}</div>`;
  return h;
}
let BZ_UPH=[],BZ_PAGE='';
/* side menu: its own item; on phones a round icon on the home page (mobilehome.js) */
(function(){
  const _rc=renderCourse;
  renderCourse=function(){
    if(VIEW&&VIEW.track==='business'){
      if(typeof PT!=='undefined')PT=null;
      document.body.classList.remove('adult','mh-on');document.body.classList.add('biz','biz-page');
      const u=VIEW.level&&BZ_UNITS.find(x=>x.id===VIEW.level);
      $('courseView').innerHTML=courseShell((typeof testerBar==='function'?testerBar():'')+`<div class="bz-page">${VIEW.level==='placement'?bzPlaceHtml():VIEW.level==='vocab'?bzvHtml():btIs()&&btOn()?btHtml():u?bzUnitHtml(u):bzHomeHtml()}</div>`);
      try{emojify($('courseView'));}catch(e){}
      try{if(LANG==='pl')applyLang($('courseView'));}catch(e){}
      // a page comes in piece by piece when it is opened, and stays still when it is only refreshed
      const pg='p:'+(VIEW.level||''),cv=$('courseView');if(pg!==BZ_PAGE){BZ_PAGE=pg;bzReveal(cv.querySelector('.bz-page'),'.bzp-hero,.bzp-flow,.bzv-link,.bt>.bzx-card,.bt-sec,.bzp-lvt,.bzv-bar,.bzv-sum,.bzv-g,.bzp-lvd,.bzp-unit,.bzp-goals,.bzp-lesson,.bzpl-card,.bzp-unav');bzRingIn(cv.querySelector('.bz-page'),1000);}
      return;
    }
    if(!activeLesson)document.body.classList.remove('biz');
    document.body.classList.remove('biz-page');BZ_PAGE='';
    return _rc.apply(this,arguments);
  };
  const _sn=sideNav;
  sideNav=function(){let h=_sn.apply(this,arguments);const on=VIEW&&VIEW.track==='business';
    const it=`<a href="#" class="sn-item bz-sn ${on?'on':''}" onclick="nav('business');return false;"><span>💼</span><b>Business</b><small class="bz-sn-tag">PRO</small></a>`;
    const k=h.indexOf('</a>');if(k>-1)h=h.slice(0,k+4)+it+h.slice(k+4);
    return h;};
})();

/* one box in Business lessons: the lesson tabs stick right under the top bar */
function bzTbh(){try{const t=document.querySelector('.topbar');if(t)document.body.style.setProperty('--bz-tbh',Math.round(t.getBoundingClientRect().height)+'px');}catch(e){}}
window.addEventListener('resize',()=>{if(document.body.classList.contains('biz'))bzTbh();});
try{const _t=document.querySelector('.topbar');if(_t&&window.ResizeObserver)new ResizeObserver(()=>{if(document.body.classList.contains('biz'))bzTbh();}).observe(_t);}catch(e){}
