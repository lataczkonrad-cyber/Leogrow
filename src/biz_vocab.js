/* ---------- Leogrow Business · the vocabulary page (2026-12-22) ----------
   Every phrase from every Business lesson in one place: tabs B1 / B2 / C1 and all levels together, by topic or A–Z,
   search in English and Polish, "I know this" marks and a short round of flashcards.
   Nothing is written here twice: the list is read from BIZ_UNITS_SRC, so new units appear on their own.
   Page = VIEW {track:'business',level:'vocab'}; drawn by renderCourse in biz.js. Styles: end of biz.css.
   Marks are kept in C.bv {phrase key: minutes since 2026, minus = taken back}, so the newest change wins between devices. */
const BZVO={tab:null,sort:'topic',q:'',show:'all',hide:'',open:{},deck:null,all:null};
const BZV_TABS=['B1','B2','C1','ALL'], BZV_DECK=15;
const bzvFold=s=>String(s).toLowerCase().replace(/[ąćęłńóśźż’]/g,c=>'acelnoszz\''['ąćęłńóśźż’'.indexOf(c)]);
function bzvKey(en){let h=5381;const t=String(en).toLowerCase();for(let i=0;i<t.length;i++)h=(Math.imul(h,33)^t.charCodeAt(i))>>>0;return h.toString(36);}
function bzvAll(){
  if(BZVO.all&&BZVO.lang===LANG)return BZVO.all;   // the notes that can be searched are the ones on screen, so they follow the language
  const out=[];
  BZ_UNITS.forEach(u=>u.lessons.forEach(l=>(l.phr||[]).forEach(p=>out.push({i:out.length,k:bzvKey(p.en),u,l,p,free:bzFreeLesson(l),
    az:p.en.replace(/^[^A-Za-z]+/,'').toLowerCase(),find:bzvFold([p.en,p.pl,bzPl(p.note),bzPl(p.tag),l.title,u.title].join(' \n '))}))));
  BZVO.lang=LANG;return BZVO.all=out;
}
/* ---- "I know this" ---- */
const bzvKnown=x=>!!(C.bv&&C.bv[x.k]>0);
function bzvSet(x,on){C.bv=C.bv||{};const t=Math.max(1,Math.floor((Date.now()-Date.UTC(2026,0,1))/60000),Math.abs(C.bv[x.k]||0)+1);C.bv[x.k]=on?t:-t;saveProgress();}
(function(){
  const _lp=loadProgress;loadProgress=function(){_lp.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(d&&d.C&&d.C.bv)C.bv=d.C.bv;}catch(e){}};
  const _mp=mergeProgress;mergeProgress=function(a,b){const o=_mp(a,b),m={};
    [a,b].forEach(s=>Object.entries((s.C&&s.C.bv)||{}).forEach(([k,t])=>{if(!m[k]||Math.abs(t)>Math.abs(m[k]))m[k]=t;}));
    if(Object.keys(m).length)o.C.bv=m;return o;};
})();
/* ---- what is on the list now ---- */
const bzvTab=()=>BZVO.tab||(BZVO.tab=bzLvNow());
const bzvCan=x=>x.free||bzPrem();
const bzvIn=t=>bzvAll().filter(x=>t==='ALL'||x.u.level===t);
const bzvUniq=a=>{const s=new Set();return a.filter(x=>!s.has(x.k)&&s.add(x.k));};
const bzvN=n=>n.toLocaleString(LANG==='pl'?'pl-PL':'en-GB');
const bzvPhr=n=>LANG!=='pl'?`${bzvN(n)} ${n===1?'phrase':'phrases'}`:`${bzvN(n)} ${n===1?'zwrot':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'zwroty':'zwrotów'}`;
function bzvStats(a){const u=bzvUniq(a),d=u.filter(bzvKnown).length;return {n:u.length,d,p:u.length?Math.round(100*d/u.length):0};}
const bzvQ=()=>{const q=bzvFold(BZVO.q).trim();return q.length>1?q.split(/\s+/):null;};
function bzvList(){
  const q=bzvQ();return bzvIn(bzvTab()).filter(x=>(!q||q.every(w=>x.find.includes(w)))&&(BZVO.show==='all'||bzvKnown(x)===(BZVO.show==='known')));
}
function bzvGroups(list){   // [{id, items, unit | letter}]
  const m=new Map(),az=BZVO.sort==='az';
  (az?bzvUniq(list.filter(bzvCan)).sort((a,b)=>a.az.localeCompare(b.az,'en')):list).forEach(x=>{const id=az?x.az[0].toUpperCase():x.u.id;if(!m.has(id))m.set(id,{id,unit:az?null:x.u,items:[]});m.get(id).items.push(x);});
  return [...m.values()];
}
const bzvIsOpen=(g,k)=>bzvQ()?true:BZVO.open[g.id]!=null?BZVO.open[g.id]:k===0;
/* ---- drawing ---- */
function bzvMark(t){   // shows where the search words are
  const q=bzvQ();if(!q)return bzE(t);
  const f=bzvFold(t),on=[];q.forEach(w=>{for(let i=f.indexOf(w);i>-1;i=f.indexOf(w,i+w.length))for(let k=0;k<w.length;k++)on[i+k]=1;});
  let h='',i=0;while(i<t.length){let j=i;while(j<t.length&&!!on[j]===!!on[i])j++;const s=bzE(t.slice(i,j));h+=on[i]?`<mark>${s}</mark>`:s;i=j;}return h;
}
function bzvRow(x){
  const p=x.p,k=bzvKnown(x),note=bzPl(p.note);
  return `<div class="bzv-row ${k?'known':''}" data-k="${x.k}" onclick="this.classList.toggle('peek')">
    <button class="bzx-say in" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(bzvAll()[${x.i}].p.en)">${BZ_ICON.ear}</button>
    <div class="bzv-tx"><div class="bzv-en"><b>${bzvMark(p.en)}</b></div><div class="bzv-pl"><span>${bzvMark(p.pl)}</span></div>
     <small><i>${bzE(bzTagName(bzPl(p.tag)))}</i>${note?' · '+bzvMark(note):''}</small></div>
    <button class="bzv-ok" aria-pressed="${k}" title="${bzT('I know this','Znam to')}" aria-label="${bzT('I know this','Znam to')}" onclick="event.stopPropagation();bzvToggle(${x.i})">${bzI('check',16)}</button></div>`;
}
function bzvBody(g){
  const can=g.items.filter(bzvCan),more=g.items.length-can.length;let last=null,h='';
  can.forEach(x=>{if(g.unit&&x.l!==last){last=x.l;h+=`<div class="bzv-les"><span><b>${x.l.num}</b> <span class="bzv-en">${x.l.title}</span></span><button class="bzx-link" onclick="bzOpen('${x.l.id}')">${bzT('Open lesson','Otwórz lekcję')} ${bzI('arrow',13)}</button></div>`;}h+=bzvRow(x);});
  if(more)h+=`<button class="bzv-more" onclick="openPremium('business')">${BZ_ICON.lock}<span>${bzT(`${bzvN(more)} more ${more===1?'phrase':'phrases'} with Premium`,`Jeszcze ${bzvPhr(more)} w Premium`)}</span></button>`;
  return h;
}
function bzvGroup(g,k){
  const open=bzvIsOpen(g,k),u=g.unit,s=bzvStats(g.items),lock=!g.items.some(bzvCan);
  return `<section class="bzv-g ${open&&!lock?'open':''} ${lock?'locked':''}" data-g="${g.id}">
    <div class="bzv-gh"><button class="bzv-gb" aria-expanded="${open&&!lock}" onclick="${lock?`openPremium('business')`:`bzvFold1('${g.id}')`}">${u?`<span class="bzp-uic">${BZ_UICON[u.id]||'📘'}</span>`:`<span class="bzp-uic bzv-let">${g.id}</span>`}
      <span class="bzv-gt">${u?`<small>${u.level} · ${bzT('Unit','Dział')} ${u.n}</small><b class="bzv-en">${u.title}</b>`:`<b>${bzvPhr(s.n)}</b>`}<em>${lock?bzvPhr(s.n):bzvCount(s,!u)}</em></span>
      <i class="bzv-ch">${lock?BZ_ICON.lock:bzI('arrow',16)}</i></button></div>
    <div class="bzv-b">${open&&!lock?bzvBody(g):''}</div></section>`;
}
const bzvCount=(s,short)=>`${short?'':bzvPhr(s.n)+' · '}${s.d?`${bzvN(s.d)} ${bzT('known','znane')}`:bzT('none known yet','jeszcze żaden nie jest znany')}`;
function bzvListHtml(){
  const list=bzvList(),gs=bzvGroups(list),n=bzvUniq(list.filter(bzvCan)).length,shut=bzvUniq(list.filter(x=>!bzvCan(x))).length,q=bzvQ(),az=BZVO.sort==='az';
  if(!gs.length&&!shut)return `<div class="bzx-card bzv-none"><b>${q?bzT('No phrases found','Nie znaleziono zwrotów'):BZVO.show==='known'?bzT('Nothing marked as known yet','Nie ma jeszcze znanych zwrotów'):bzT('You know every phrase here','Znasz tu wszystkie zwroty')}</b>
    <p>${q?(bzvTab()==='ALL'?bzT('Try a shorter word, in English or Polish.','Spróbuj krótszego słowa, po angielsku lub po polsku.'):bzT('Try a shorter word, or look in all levels.','Spróbuj krótszego słowa albo poszukaj na wszystkich poziomach.')):BZVO.show==='known'?bzT('Tap the tick next to a phrase, or practise with the cards.','Dotknij znacznika obok zwrotu albo poćwicz z kartami.'):bzT('Choose “All” to see the whole list again.','Wybierz „Wszystkie”, aby znów zobaczyć całą listę.')}</p>
    ${q&&bzvTab()!=='ALL'?`<button class="bzx-btn navy" onclick="bzvGoTab('ALL')">${bzT('Search all levels','Szukaj na wszystkich poziomach')}</button>`:''}</div>`;
  const all=gs.every((g,k)=>bzvIsOpen(g,k)||!g.items.some(bzvCan));
  return `<div class="bzv-sum"><span>${q?bzT('Found','Znaleziono')+': ':''}<b>${bzvPhr(n)}</b>${shut&&az?` · ${bzT(`${bzvN(shut)} more with Premium`,`jeszcze ${bzvN(shut)} w Premium`)}`:''}</span>${q||!n?'':`<button class="bzx-link" onclick="bzvOpenAll(${!all})">${all?bzT('Close all','Zwiń wszystkie'):bzT('Open all','Rozwiń wszystkie')}</button>`}</div>
   ${gs.map(bzvGroup).join('')}${shut&&az?`<button class="bzv-more out" onclick="openPremium('business')">${BZ_ICON.lock}<span>${bzT('Unlock Business English to see them all','Odblokuj Business English, aby zobaczyć wszystkie')}</span></button>`:''}`;
}
function bzvTabsHtml(){
  const t=bzvTab();
  return BZV_TABS.map(k=>{const s=bzvStats(bzvIn(k)),all=k==='ALL';return `<button class="bzp-lvt ${k===t?'on':''}" role="tab" aria-selected="${k===t}" data-lv="${k}" onclick="bzvGoTab('${k}')"><span class="bzp-lvr">${bzRing(s.p,21,3)}<b>${all?bzI('layers',20):k}</b></span><span class="bzp-lvx"><b>${all?bzT('All levels','Wszystkie'):bzT(BZ_LV[k][0],BZ_LV[k][1])}</b><small>${bzvPhr(s.n).replace(' ',' <span>')}</span></small></span></button>`;}).join('');
}
const bzvSeg=(name,cur,o)=>`<div class="bzx-seg" role="group">${o.map(([v,t])=>`<button class="${cur===v?'on':''}" aria-pressed="${cur===v}" onclick="bzvOpt('${name}','${v}')">${t}</button>`).join('')}</div>`;
function bzvSegs(){
  return bzvSeg('sort',BZVO.sort,[['topic',bzT('By topic','Tematami')],['az','A–Z']])
    +bzvSeg('show',BZVO.show,[['all',bzT('All','Wszystkie')],['new',bzT('Still learning','Do nauki')],['known',bzT('Known','Znane')]])
    +bzvSeg('hide',BZVO.hide,[['',bzT('Show both','Pokaż oba')],['pl',bzT('Hide Polish','Ukryj polski')],['en',bzT('Hide English','Ukryj angielski')]]);
}
function bzvHtml(){
  const s=bzvStats(bzvAll());
  return `<button class="bz-backlink" onclick="nav('business')">${BZ_ICON.back}<span>Business English</span></button>
   <section class="bzp-hero unit"><div class="bzp-hero-in"><div class="bzp-top"><div class="bzp-brand">${bzLeoHead()}<b>Leogrow<i>Business</i></b></div>${bzPremLine()}</div>
    <div class="bzp-split u"><div class="bzp-say"><h1>${bzT('Business vocabulary','Słownictwo biznesowe')}</h1><p>${bzT('Every phrase from every Business lesson, with its Polish meaning. Search it, listen to it and tick what you know.','Wszystkie zwroty z lekcji Business z polskim znaczeniem. Szukaj, słuchaj i zaznaczaj to, co już znasz.')}</p>
      <div class="bzp-facts">${bzFact('voc',bzvN(s.n),bzT('phrases','zwrotów'))}${bzFact('layers',BZ_UNITS.length,bzT('topics','tematów'))}<span id="bzvDone">${bzvDone(s)}</span></div></div>
     <div class="bzx-sring xl" id="bzvRing">${bzvRingHtml(s)}</div></div></div></section>
   <div class="bzp-lvs bzv-tabs" id="bzvTabs" role="tablist">${bzvTabsHtml()}</div>
   <div id="bzvMain">${bzvMainHtml()}</div>`;
}
const bzvDone=s=>`${bzI('checks',17)}<b>${bzvN(s.d)}</b> ${bzT('known','znanych')}`;
const bzvRingHtml=s=>`${bzRing(s.p,44,5)}<b>${s.p}<i>%</i></b>`;
function bzvMainHtml(){
  if(BZVO.deck)return bzvDeckHtml();
  return `<div class="bzx-card bzv-bar"><div class="bzv-find"><label>${bzI('find',18)}<input id="bzvQ" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" value="${bzE(BZVO.q)}" aria-label="${bzT('Search phrases','Szukaj zwrotów')}" placeholder="${bzT('Search in English or Polish','Szukaj po angielsku lub polsku')}" oninput="bzvType(this.value)"></label>
     <button class="bzx-btn gold" onclick="bzvStart()">${bzI('fla',17)}<span>${bzT('Practise with cards','Ćwicz z kartami')}</span></button></div><div class="bzv-segs" id="bzvSegs">${bzvSegs()}</div></div>
   <div id="bzvList" class="${BZVO.hide?'hide-'+BZVO.hide:''}">${bzvListHtml()}</div>`;
}
/* ---- small repaints: the search box keeps its focus, the page stays where it is ---- */
function bzvDone2(el){try{emojify(el);}catch(e){}try{if(LANG==='pl')applyLang(el);}catch(e){}}
function bzvPaint(rise){const l=document.getElementById('bzvList');if(!l)return;l.className=BZVO.hide?'hide-'+BZVO.hide:'';l.innerHTML=bzvListHtml();document.getElementById('bzvSegs').innerHTML=bzvSegs();bzvDone2(l);if(rise)bzReveal(l,'.bzv-sum,.bzv-g,.bzv-none',rise===true?0:rise);}
function bzvNums(){   // counts and rings after a phrase was ticked
  const s=bzvStats(bzvAll()),r=document.getElementById('bzvRing'),d=document.getElementById('bzvDone'),t=document.getElementById('bzvTabs');
  if(r)r.innerHTML=bzvRingHtml(s);if(d)d.innerHTML=bzvDone(s);if(t)t.innerHTML=bzvTabsHtml();
}
function bzvMain(){const m=document.getElementById('bzvMain');if(!m)return renderCourse();m.innerHTML=bzvMainHtml();bzvDone2(m);}
let bzvT=0;
function bzvType(v){clearTimeout(bzvT);BZVO.q=v;bzvT=setTimeout(()=>bzvPaint(),140);}
function bzvGoTab(t){
  const x=BZV_TABS.indexOf(t)-BZV_TABS.indexOf(bzvTab());if(!x&&!BZVO.deck)return;
  BZVO.tab=t;BZVO.deck=null;if(t!=='ALL')BZ_F=t;
  document.getElementById('bzvTabs').innerHTML=bzvTabsHtml();bzvMain();bzReveal(document.getElementById('bzvList'),'.bzv-sum,.bzv-g,.bzv-none',x>0?30:-30);
}
function bzvOpt(name,v){if(BZVO[name]===v)return;BZVO[name]=v;if(name==='sort')BZVO.open={};
  if(name==='hide'){const l=document.getElementById('bzvList');l.className=v?'hide-'+v:'';l.querySelectorAll('.peek').forEach(r=>r.classList.remove('peek'));document.getElementById('bzvSegs').innerHTML=bzvSegs();return;}
  bzvPaint(true);}
function bzvFold1(id){
  const el=document.querySelector(`.bzv-g[data-g="${id}"]`);if(!el)return;const on=!el.classList.contains('open'),b=el.querySelector('.bzv-b');
  BZVO.open[id]=on;el.classList.toggle('open',on);el.querySelector('.bzv-gb').setAttribute('aria-expanded',on);
  if(on){const g=bzvGroups(bzvList()).find(g=>g.id===id);b.innerHTML=g?bzvBody(g):'';bzvDone2(b);bzRise(b,0,-10);}else b.innerHTML='';
}
function bzvOpenAll(on){bzvGroups(bzvList()).forEach(g=>BZVO.open[g.id]=on);bzvPaint();}
function bzvToggle(i){
  const x=bzvAll()[i],on=!bzvKnown(x);bzvSet(x,on);
  document.querySelectorAll(`.bzv-row[data-k="${x.k}"]`).forEach(r=>{r.classList.toggle('known',on);const b=r.querySelector('.bzv-ok');b.setAttribute('aria-pressed',on);if(on)bzPop(b);
    const g=r.closest('.bzv-g'),e=g&&g.querySelector('.bzv-gt em');if(e){const gi=bzvIn(bzvTab()).filter(y=>BZVO.sort==='az'?y.az[0].toUpperCase()===g.dataset.g:y.u.id===g.dataset.g);e.textContent=bzvCount(bzvStats(BZVO.show==='all'&&!bzvQ()?gi:bzvList().filter(y=>gi.includes(y))),BZVO.sort==='az');}});
  bzvNums();
}
/* ---- flashcards from whatever is on the list ---- */
function bzvStart(){
  const can=bzvUniq(bzvList().filter(bzvCan)),fresh=can.filter(x=>!bzvKnown(x)),pool=fresh.length?fresh:can;
  if(!can.length){if(bzvList().length)openPremium('business');return;}
  const q=shuffle(pool).slice(0,BZV_DECK).map(x=>x.i);
  BZVO.deck={q,n:q.length,known:0,again:0,miss:{},flip:false};bzvMain();bzvDeckUp(true);
}
function bzvStop(){BZVO.deck=null;bzHush();bzvMain();}
function bzvDeckUp(first){
  const m=document.getElementById('bzvMain'),c=m&&m.querySelector('.bzx-fc');if(!c){bzRise(m&&m.querySelector('.bzx-fdone'),0,14);if(m)bzRingIn(m,900);return;}
  if(first){const r=m.getBoundingClientRect();if(r.top<70||r.top>innerHeight*.45)window.scrollTo({top:scrollY+r.top-90,behavior:bzStill()?'auto':'smooth'});}
  bzAnim(c,[{opacity:.4,transform:'translateY(14px) scale(.95)'},{opacity:1,transform:'none'}],340);
}
function bzvDeckHtml(){
  const s=BZVO.deck,head=`<div class="bzx-ct"><span class="bzx-ki">${bzI('fla',16)}</span><b>${bzT('Practise with cards','Ćwicz z kartami')}</b><button class="bzx-btn sm out bzv-x" onclick="bzvStop()">${bzT('Close','Zamknij')}</button></div>`;
  if(!s.q.length)return `<section class="bzx-card bzv-deck">${head}<div class="bzx-fdone"><div class="bzx-sring big">${bzRing(100*s.known/s.n,44,5)}<b>${s.known}<i>/${s.n}</i></b></div><b>${bzT('Round complete','Runda ukończona')}</b><span>${bzT(`You knew ${s.known} of ${s.n} the first time. They are ticked on your list.`,`Znane od razu: ${s.known} z ${s.n}. Są już zaznaczone na liście.`)}</span><div class="bzv-end"><button class="bzx-btn gold" onclick="bzvStart()"><span>${bzT('Next round','Następna runda')}</span>${BZ_ICON.arrow}</button></div></div></section>`;
  const x=bzvAll()[s.q[0]],p=x.p,note=bzPl(p.note);
  return `<section class="bzx-card bzv-deck">${head}
   <p class="bzx-cs">${bzT('Say the Polish meaning, then flip the card. Phrases you did not know come back at the end.','Powiedz znaczenie po polsku i odwróć kartę. Nieznane zwroty wrócą na końcu.')}</p>
   <div class="bzx-fstat"><span>${bzT('Cards left','Zostało')} <b>${s.q.length}</b></span><i><em style="transform:scaleX(${1-s.q.length/s.n})"></em></i><span class="k">${bzI('check',12)} <b>${s.known}</b></span><span class="a">${bzI('redo',12)} <b>${s.again}</b></span></div>
   <div class="bzx-deck ${s.q.length>2?'d3':s.q.length>1?'d2':''}"><div class="bzx-fc" role="button" tabindex="0" aria-label="${bzT('Flip the card','Odwróć kartę')}" onclick="bzvFlip()" onkeydown="bzvDeckKey(event)"><div class="bzx-fin">
     <div class="bzx-ff front"><span class="bzx-ftag">${bzE(bzPl(p.tag))}</span><b class="bzv-en">${bzE(p.en)}</b><small>${bzT('tap to flip','dotknij, aby odwrócić')}</small></div>
     <div class="bzx-ff back"><span class="bzx-ftag">${bzT('In Polish','Po polsku')}</span><b>${bzE(p.pl)}</b>${note?`<small>${bzE(note)}</small>`:''}</div></div></div></div>
   <div class="bzx-factions"><button class="bzx-fbtn again" disabled onclick="bzvNext(0)">${bzI('redo',15)}<span>${bzT('See again','Jeszcze raz')}</span></button><button class="bzx-fbtn skip" aria-label="${bzT('Listen','Posłuchaj')}" onclick="bzSpeak(bzvAll()[${x.i}].p.en)">${bzI('ear',18)}</button><button class="bzx-fbtn knew" disabled onclick="bzvNext(1)">${bzI('check',15)}<span>${bzT('I knew it','Znam to')}</span></button></div></section>`;
}
function bzvFlip(){
  const s=BZVO.deck,c=document.querySelector('.bzv-deck .bzx-fc');if(!s||!c||c._out)return;s.flip=!s.flip;c.classList.toggle('flip',s.flip);
  document.querySelectorAll('.bzv-deck .again,.bzv-deck .knew').forEach(b=>b.disabled=!s.flip);
}
function bzvDeckKey(ev){const f=BZVO.deck&&BZVO.deck.flip;if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();bzvFlip();}else if(f&&(ev.key==='ArrowRight'||ev.key==='ArrowLeft')){ev.preventDefault();bzvNext(ev.key==='ArrowRight'?1:0,true);}}
function bzvNext(ok,key){
  const s=BZVO.deck,c=document.querySelector('.bzv-deck .bzx-fc');if(!s||!s.flip||!c||c._out)return;
  const done=()=>{if(BZVO.deck!==s)return;const i=s.q.shift(),x=bzvAll()[i];
    if(ok){if(!s.miss[i]){s.known++;if(!bzvKnown(x))bzvSet(x,true);}}else{s.again++;s.miss[i]=1;s.q.push(i);if(bzvKnown(x))bzvSet(x,false);}
    s.flip=false;bzvNums();bzvMain();bzvDeckUp();if(key){const n=document.querySelector('.bzv-deck .bzx-fc,.bzv-end button');if(n)n.focus({preventScroll:true});}};
  const a=bzAnim(c,[{transform:'none',opacity:1},{transform:`translateX(${ok?'':'-'}70%) rotate(${ok?7:-7}deg)`,opacity:0}],280,{easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});
  if(a){c._out=true;a.onfinish=done;}else done();
}
/* ---- ways in: a card on the Business page, a link on every unit page ---- */
function bzvGo(unit){
  const u=unit&&BZ_UNITS.find(x=>x.id===unit);
  Object.assign(BZVO,{tab:u?u.level:bzLvNow(),deck:null,q:'',show:'all',sort:'topic',open:{}});
  if(u){BZ_UNITS.forEach(x=>BZVO.open[x.id]=x===u);}
  nav('business','vocab');
  if(u)setTimeout(()=>{const g=document.querySelector(`.bzv-g[data-g="${u.id}"]`);if(g)window.scrollTo({top:scrollY+g.getBoundingClientRect().top-90,behavior:bzStill()?'auto':'smooth'});},350);
}
function bzvCardHtml(){
  const s=bzvStats(bzvAll());
  return `<button class="bzv-link" onclick="bzvGo()"><span class="bzp-uic">${bzI('voc',24)}</span><span class="bzv-lt"><b>${bzT('Business vocabulary','Słownictwo biznesowe')}</b><small>${bzT(`All ${bzvPhr(s.n)} from the lessons, B1 to C1, to search, hear and practise`,`Wszystkie zwroty z lekcji (${bzvN(s.n)}), od B1 do C1: szukaj, słuchaj i ćwicz`)}${s.d?` · ${bzvN(s.d)} ${bzT('known','znanych')}`:''}</small></span><i>${BZ_ICON.arrow}</i></button>`;
}
const bzvUnitLink=u=>`<button class="bzx-link bzv-ul" onclick="bzvGo('${u.id}')">${bzT(`See all ${bzvPhr(bzvStats(bzvAll().filter(x=>x.u===u)).n)} from this unit`,`Zobacz wszystkie zwroty z tego działu (${bzvStats(bzvAll().filter(x=>x.u===u)).n})`)} ${bzI('arrow',14)}</button>`;
