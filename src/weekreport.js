/* =====================================================================
   Weekly parent report: time spent, words learned and what to practise, one calm page a week.
   - wrBuild(C, weekStartDay, name) reads any learner's saved progress and returns a small plain object R.
     Time comes from C.hab.daily, lessons from C.hist (learnlog.js), tricky words from C.review.
   - wrSheet(R) draws R. The same drawing is used in the app, on paper and for the parent's link.
   - The parent's link carries R inside the address after "#report=". That part of an address is never sent
     to a server, so nothing is stored anywhere and the parent needs no account. Everything read from a link
     is checked in wrDecode(): only the name is free text, words and lessons must exist in the course.
   ===================================================================== */
const WR_WORDS=24, WR_TRICKY=8, WR_NAME_KEY='leogrowReportName', WR_SEEN_KEY='leogrowReportSeen';
let WR_WEEK=null, WR_LINK=null; // chosen week in the app · report opened from a parent's link

/* ---------- small helpers ---------- */
function wrPl(n,one,few,many){const a=n%10,b=n%100;return n===1?one:a>=2&&a<=4&&(b<12||b>14)?few:many;}
function wrTime(min){const h=Math.floor(min/60),m=min%60;return h?`${h} ${T2('h','godz.')}${m?` ${m} min`:''}`:`${m} min`;}
function wrDate(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12);}
function wrRange(ws){const a=wrDate(ws),b=wrDate(_dayShift(ws,6)),loc=LANG==='pl'?'pl-PL':'en-GB',full={day:'numeric',month:'long'};
  return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.toLocaleDateString(loc,full)}`:`${a.toLocaleDateString(loc,full)} – ${b.toLocaleDateString(loc,full)}`;}
function wrLesson(id){return wlLesson(id)||ALL_LESSONS.find(l=>l.id===id)||BONUS_LESSONS.find(l=>l.id===id)||(/^gr-/.test(id)&&GC_BY[id.slice(3)]?GC_BY[id.slice(3)].l:EX_BY[id]||bzLesson(id)||null);}
function wrWordsOf(l){return l&&!l.test?(l.bonus||[]).concat(...l.zones.filter(z=>z.type==='cards').map(z=>z.cards)).filter(w=>w&&w.en&&w.pl):[];}
const wrWord=en=>WORD_IDX.en[String(en).toLowerCase()];

/* ---------- the numbers ---------- */
function wrBuild(c,ws,name){
  const days=weekDays(ws),inWeek=new Set(days),daily=(c.hab&&c.hab.daily)||{},prof=c.profile||{};
  const mins=ds=>ds.map(d=>Math.round(((daily[d]||{}).s||0)/60));
  const week=histList(ws,days[6],c);
  const log=Object.values((c.ch&&c.ch.log)||{}).filter(e=>inWeek.has(e.d)&&!e.r); // counts lessons from before the lesson log existed
  const runs=week.filter(e=>e.k!=='R');
  /* one line per lesson, with its best result this week */
  const best={};runs.forEach(e=>{const o=best[e.l]||(best[e.l]={s:0,f:0});o.s=Math.max(o.s,e.s||0);if(e.f)o.f=1;});
  /* new words: taught in lessons finished for the first time, not met in an earlier lesson, not on the tricky list */
  const review=c.review||{},old=new Set(),seen=new Set(),fresh=[];
  Object.keys(c.lessons||{}).forEach(id=>{if(c.lessons[id].done&&!(best[id]&&best[id].f))wrWordsOf(wrLesson(id)).forEach(w=>old.add(w.en.toLowerCase()));});
  Object.keys(best).filter(id=>best[id].f).forEach(id=>wrWordsOf(wrLesson(id)).forEach(w=>{const k=w.en.toLowerCase();
    if(old.has(k)||seen.has(k)||review[w.en])return;seen.add(k);fresh.push(w.en);}));
  /* tricky words: the ones missed this week first, then the ones missed most often */
  const missed=new Set();week.forEach(e=>(e.w||[]).forEach(w=>missed.add(String(w[0]).toLowerCase())));
  const tricky=Object.keys(review).filter(en=>(!prof.track||review[en].t===prof.track)&&wrWord(en)&&wrWord(en).pl)
    .sort((a,b)=>missed.has(b.toLowerCase())-missed.has(a.toLowerCase())||(review[b].n||0)-(review[a].n||0)).slice(0,WR_TRICKY);
  const active=days.filter(d=>(daily[d]||{}).s>=60||week.some(e=>e.d===d)||log.some(e=>e.d===d)).length;
  return {v:1,n:String(name||'').slice(0,20),t:prof.track||'kids',lv:prof.level||'',w:ws,m:mins(days),
    pm:mins(weekDays(_dayShift(ws,-7))).reduce((a,b)=>a+b,0),a:active,c:Math.max(runs.length,log.length),
    ls:Object.keys(best).map(id=>[id,best[id].s]),nw:fresh.length,nl:fresh.slice(0,WR_WORDS),k:tricky};
}
const wrTotal=R=>R.m.reduce((a,b)=>a+b,0);
const wrEmpty=R=>!wrTotal(R)&&!R.c&&!R.a;

/* ---------- the parent's link ---------- */
function wrEncode(R){const b=new TextEncoder().encode(JSON.stringify(Object.assign({l:LANG},R)));let s='';b.forEach(x=>s+=String.fromCharCode(x));
  return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function wrDecode(s){
  try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
    const int=(x,max)=>Math.max(0,Math.min(max,Math.floor(Number(x))||0)),list=x=>Array.isArray(x)?x:[];
    if(o.v!==1||!/^\d{4}-\d\d-\d\d$/.test(o.w)||isNaN(wrDate(o.w)))return null;
    const t=TRACKS.find(x=>x.id===o.t)||TRACKS[0];
    return {v:1,l:o.l==='pl'?'pl':'en',n:String(o.n||'').slice(0,20),t:t.id,lv:t.levels.includes(o.lv)?o.lv:'',w:o.w,
      m:[0,1,2,3,4,5,6].map(i=>int(list(o.m)[i],1440)),pm:int(o.pm,10080),a:int(o.a,7),c:int(o.c,999),
      ls:list(o.ls).slice(0,60).filter(x=>Array.isArray(x)).map(x=>[String(x[0]),int(x[1],3)]),
      nw:int(o.nw,9999),nl:list(o.nl).slice(0,WR_WORDS).filter(wrWord),k:list(o.k).slice(0,WR_TRICKY).filter(wrWord)};
  }catch(e){return null;}
}
const wrUrl=R=>siteUrl()+'#report='+wrEncode(R);

/* ---------- drawing ---------- */
function wrChart(R){
  const max=Math.max(...R.m,10),names=LANG==='pl'?['Pn','Wt','Śr','Cz','Pt','So','Nd']:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],today=localDay();
  return `<div class="wr-chart" role="img" aria-label="${T2('Minutes of learning each day','Minuty nauki każdego dnia')}: ${R.m.map((m,i)=>names[i]+' '+m).join(', ')}">${R.m.map((m,i)=>{const later=_dayShift(R.w,i)>today;
    return `<div class="wr-col${later?' later':''}" title="${names[i]}: ${m} min"><div class="wr-plot"><b>${later?'':m}</b><i style="height:calc((100% - 28px)*${(m/max).toFixed(3)})"></i></div><small>${names[i]}</small></div>`;}).join('')}</div>`;
}
function wrDelta(R){if(!R.pm)return '';const d=wrTotal(R)-R.pm;
  if(R.w===weekStart())return T2(`${wrTime(R.pm)} last week`,`${wrTime(R.pm)} w zeszłym tygodniu`);
  return !d?T2('same as the week before','tyle co tydzień wcześniej'):T2(`${wrTime(Math.abs(d))} ${d>0?'more':'less'} than the week before`,`${wrTime(Math.abs(d))} ${d>0?'więcej':'mniej'} niż tydzień wcześniej`);}
function wrSummary(R){
  if(wrEmpty(R))return T2('No learning this week yet. One short lesson is enough to get going.','W tym tygodniu nie było jeszcze nauki. Na początek wystarczy jedna krótka lekcja.');
  const d=R.a;
  return d>=4?T2(`Learned on ${d} days. That is a strong, steady rhythm.`,`Nauka przez ${d} dni. To świetny, regularny rytm.`)
    :T2(`Learned on ${d} ${d===1?'day':'days'} this week.`,`Nauka przez ${d} ${d===1?'dzień':'dni'} w tym tygodniu.`);
}
function wrTips(R){
  const out=[],kid=R.t==='kids';
  if(R.k.length)out.push(kid?T2('Say the Polish word and ask for the English one. Five words at breakfast or in the car is plenty.','Powiedz słowo po polsku i zapytaj, jak jest po angielsku. Pięć słów przy śniadaniu lub w samochodzie w zupełności wystarczy.')
    :T2('The daily review in Leogrow brings these words back at the right time. It takes about 5 minutes.','Codzienna powtórka w Leogrow przypomina te słowa we właściwym momencie. Zajmuje około 5 minut.'));
  const weak=R.ls.map(([id,s])=>[wrLesson(id),s]).filter(x=>x[0]&&x[1]===1)[0];
  if(weak)out.push(T2(`Play the lesson “<span class="wr-en">${_fe(weak[0].title)}</span>” again. It was the hardest one this week.`,`Warto powtórzyć lekcję „<span class="wr-en">${_fe(weak[0].title)}</span>”. W tym tygodniu była najtrudniejsza.`));
  if(R.a<3)out.push(T2('Short and often works best: 10 minutes on four days beats one long session.','Najlepiej działa krótko, a często: 10 minut przez cztery dni daje więcej niż jedna długa sesja.'));
  if(!out.length)out.push(T2('Nothing to catch up on. Keep the same rhythm next week.','Nie ma zaległości. W przyszłym tygodniu wystarczy utrzymać ten rytm.'));
  return `<ul class="wr-tips">${out.slice(0,3).map(x=>`<li>${x}</li>`).join('')}</ul>`;
}
function wrChips(list,cls){return `<div class="wr-words ${cls||''}">${list.map(en=>{const w=wrWord(en);return `<span class="wr-en"><b>${_fe(w.en)}</b> ${_fe(w.pl)}</span>`;}).join('')}</div>`;}
function wrSheet(R){
  exNames(); // exam lessons are named in the language of the report
  const st=typeof leoStage==='function'&&R.lv&&leoStage(R.t,R.lv),lessons=R.ls.map(([id,s])=>[wrLesson(id),s]).filter(x=>x[0]);
  const tile=(v,label,sub)=>`<div class="wr-tile"><b>${v}</b><span>${label}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  const more=R.nw-R.nl.length;
  return `<article class="wr-sheet">
    <header class="wr-head">${frLeoImg(st?st.key:'kid','big')}<div><small>${T2('Weekly English report','Tygodniowy raport z angielskiego')}</small>
      <h2>${_fe(R.n)||T2('Learner','Uczeń')}</h2><p>${wrRange(R.w)}${R.lv?` · ${T2('level','poziom')} ${R.lv}`:''}</p></div></header>
    <p class="wr-sum">${wrSummary(R)}</p>
    <div class="wr-tiles">${tile(wrTime(wrTotal(R)),T2('time spent','czas nauki'),wrDelta(R))}
      ${tile(R.c,T2(R.c===1?'lesson finished':'lessons finished',wrPl(R.c,'ukończona lekcja','ukończone lekcje','ukończonych lekcji')))}
      ${tile(R.nw,T2(R.nw===1?'new word':'new words',wrPl(R.nw,'nowe słowo','nowe słowa','nowych słów')))}</div>
    <section><h3>${T2('Minutes each day','Minuty każdego dnia')}</h3>${wrChart(R)}</section>
    <section class="wr-practise"><h3>${T2('What to practise','Co warto poćwiczyć')}</h3>${R.k.length?wrChips(R.k,'hard'):''}${wrTips(R)}</section>
    ${R.nl.length?`<section><h3>${T2('Words learned','Poznane słowa')}</h3>${wrChips(R.nl)}${more>0?`<p class="wr-more">${T2(`and ${more} more`,`i jeszcze ${more}`)}</p>`:''}</section>`:''}
    ${lessons.length?`<section><h3>${T2('Lessons','Lekcje')}</h3><ul class="wr-lessons">${lessons.map(([l,s])=>`<li><span class="wr-en">${_fe(l.title)}</span><em aria-label="${s}/3">${'★'.repeat(s)}<i>${'★'.repeat(3-s)}</i></em></li>`).join('')}</ul></section>`:''}
    <footer>Leogrow · ${location.host||'leogrow.netlify.app'}</footer></article>`;
}

/* ---------- the page in the app ---------- */
function wrName(){let n='';try{n=localStorage.getItem(WR_NAME_KEY)||'';}catch(e){}return n||(USER?frMyName():'');}
function wrSetName(v){v=String(v).trim().slice(0,20);try{v?localStorage.setItem(WR_NAME_KEY,v):localStorage.removeItem(WR_NAME_KEY);}catch(e){}renderCourse();}
/* early in the week the finished week is the useful one, so it opens first until this week has something in it */
function wrPickWeek(){const now=weekStart(),prev=_dayShift(now,-7);if(WR_WEEK===now||WR_WEEK===prev)return WR_WEEK;
  return wrEmpty(wrBuild(C,now,''))&&!wrEmpty(wrBuild(C,prev,''))?prev:now;}
const wrCurrent=()=>wrBuild(C,wrPickWeek(),wrName());
function wrPageHtml(){
  const now=weekStart(),prev=_dayShift(now,-7),ws=wrPickWeek(),R=wrCurrent();
  const tab=(k,label)=>`<button class="seg ${ws===k?'on':''}" aria-pressed="${ws===k}" onclick="WR_WEEK='${k}';renderCourse()">${label}</button>`;
  const named=R.ls.length||!R.c;
  return `<div class="panel wr-bar"><div class="wr-bar-row"><div class="wr-tabs">${tab(now,T2('This week','Ten tydzień'))}${tab(prev,T2('Last week','Zeszły tydzień'))}</div>
      <label class="wr-name">${T2('Name on the report','Imię na raporcie')} <input class="auth-in" maxlength="20" autocomplete="off" value="${_fe(wrName())}" placeholder="${T2('First name','Imię')}" onchange="wrSetName(this.value)"></label></div>
    <div class="wr-btns"><button class="btn btn-gold" onclick="wrShare()">${T2('Send to a parent','Wyślij rodzicowi')}</button>
      <button class="btn secondary" onclick="wrPrint(wrCurrent())">${T2('Print or save as PDF','Drukuj lub zapisz PDF')}</button></div>
    <p class="wr-note">${T2('The parent opens a link and needs no account. Anyone who has the link can see this report.','Rodzic otwiera link i nie potrzebuje konta. Raport zobaczy każdy, kto ma ten link.')}${named?'':' '+T2('Lesson names and words appear for lessons finished from now on.','Nazwy lekcji i słowa pojawią się przy lekcjach ukończonych od teraz.')}</p></div>${wrSheet(R)}`;
}
async function wrShare(){
  const R=wrCurrent(),url=wrUrl(R),who=R.n?R.n+': ':'',n=R.nw,l=R.c;
  const text=who+T2(`English this week in Leogrow. ${wrTime(wrTotal(R))}, ${l} ${l===1?'lesson':'lessons'}, ${n} new ${n===1?'word':'words'}.`,
    `angielski w tym tygodniu w Leogrow. ${wrTime(wrTotal(R))}, ${l} ${wrPl(l,'lekcja','lekcje','lekcji')}, ${n} ${wrPl(n,'nowe słowo','nowe słowa','nowych słów')}.`);
  if(navigator.share){try{await navigator.share({title:T2('Weekly English report','Tygodniowy raport z angielskiego'),text,url});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  frCopy(text+' '+url,T2('📋 Report link copied. Paste it in a message.','📋 Link do raportu skopiowany. Wklej go w wiadomości.'));
}
function wrPrint(R){let p=document.getElementById('wrPrint');if(!p){p=document.createElement('div');p.id='wrPrint';document.body.appendChild(p);}
  p.innerHTML=wrSheet(R);document.body.classList.add('wr-printing');
  window.addEventListener('afterprint',()=>{document.body.classList.remove('wr-printing');p.innerHTML='';},{once:true});
  setTimeout(()=>window.print(),60);}

/* ---------- a report opened from a link ---------- */
function wrFromHash(){const m=location.hash.match(/^#report=([\w-]+)$/);return m?wrDecode(m[1]):null;}
function wrShowLink(){
  let o=document.getElementById('wrLink');if(!o){o=document.createElement('div');o.id='wrLink';document.body.appendChild(o);}
  const b=(l,t)=>`<button class="seg ${LANG===l?'on':''}" onclick="LANG='${l}';wrShowLink()">${t}</button>`;
  o.innerHTML=`<div class="wr-top"><div class="wr-tabs">${b('pl','Polski')}${b('en','English')}</div><button class="btn secondary" onclick="wrPrint(WR_LINK)">${T2('Print','Drukuj')}</button></div>
    ${wrSheet(WR_LINK)}<button class="btn btn-gold wr-open" onclick="wrCloseLink()">${T2('Open Leogrow','Otwórz Leogrow')}</button>`;
}
function wrOpenLink(){const R=wrFromHash();if(!R)return false;WR_LINK=R;LANG=R.l;document.documentElement.classList.add('wr-linked');wrShowLink();return true;}
function wrCloseLink(){WR_LINK=null;history.replaceState(null,'',location.pathname+location.search);const o=document.getElementById('wrLink');if(o)o.remove();
  document.documentElement.classList.remove('wr-linked');try{LANG=localStorage.getItem('lingrowLang')||'en';}catch(e){LANG='en';}restoreLang();markLang();if(!activeLesson)renderCourse();window.scrollTo(0,0);}
if(wrFromHash()){document.documentElement.classList.add('wr-linked');setTimeout(wrOpenLink,0);}
window.addEventListener('hashchange',wrOpenLink);

/* ---------- ways in: My progress, Settings, and one line on the kids' home on Sunday and Monday ---------- */
function wrOpen(ws){WR_WEEK=ws||null;if(typeof PT!=='undefined')PT=null;VIEW={track:'me',level:null,tab:'report'};renderCourse();window.scrollTo(0,0);}
function wrSeen(ws){try{if(ws)localStorage.setItem(WR_SEEN_KEY,ws);return localStorage.getItem(WR_SEEN_KEY)||'';}catch(e){return '';}}
function wrHomeLine(){
  const p=PROF(),day=new Date().getDay();if(!p||p.track!=='kids'||day>1)return '';
  const ws=day===0?weekStart():_dayShift(weekStart(),-7);if(wrSeen()>=ws||wrEmpty(wrBuild(C,ws,'')))return '';
  return `<div class="wr-line"><button class="wr-go" onclick="wrOpen('${ws}')"><b>${T2('The weekly report for parents is ready','Tygodniowy raport dla rodziców jest gotowy')}</b><span>${T2('See it','Zobacz')} →</span></button>
    <button class="wr-x" aria-label="${T2('Hide','Ukryj')}" onclick="wrSeen('${ws}');this.parentNode.remove()">✕</button></div>`;
}
(function(){
  /* the report is a tab of My progress, so the menu, right column and page motion work like on every other page */
  const _cr=crumbs;crumbs=function(){return VIEW.track==='me'&&VIEW.tab==='report'?`<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 ${T2('Home','Start')}</a><span>›</span><a href="#" onclick="nav('me');return false;">📊 ${T2('My progress','Mój postęp')}</a><span>›</span><b>${T2('Weekly report','Raport tygodniowy')}</b></div>`:_cr.apply(this,arguments);};
  const _rc=renderCourse;renderCourse=function(){
    const r=_rc.apply(this,arguments);
    if(!VIEW.track){const main=document.querySelector('#courseView .course-main.mh'),at=main&&(main.querySelector('.dr-card')||main.querySelector('.my-hero'));if(at&&!main.querySelector('.wr-line'))at.insertAdjacentHTML('afterend',wrHomeLine());}
    return r;};
  const _ph=progressHtml;progressHtml=function(){if(VIEW.tab==='report'){wrSeen(wrPickWeek());return wrPageHtml();}const h=_ph(),i=h.indexOf('<h2 class="section-title">'),
    card=`<div class="panel wr-card"><div><h3>${T2('Weekly report for parents','Tygodniowy raport dla rodziców')}</h3><p>${T2('Time spent, words learned and what to practise. Send it or print it.','Czas nauki, poznane słowa i co warto poćwiczyć. Do wysłania lub wydruku.')}</p></div><button class="btn btn-gold" onclick="wrOpen()">${T2('Open the report','Otwórz raport')}</button></div>`;
    return i<0?h+card:h.slice(0,i)+card+h.slice(i);};
  const _os=openSettings;openSettings=function(){_os.apply(this,arguments);const l=document.querySelector('#authModal .set-list');if(!l||!PROF())return;
    const r=document.createElement('div');r.className='set-row';r.innerHTML=`<b>📄 ${T2('Report for parents','Raport dla rodziców')}</b><div class="set-ctl"><button class="seg" onclick="closeAuth();wrOpen()">${T2('Open','Otwórz')}</button></div>`;l.appendChild(r);};
})();
