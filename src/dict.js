/* =====================================================================
   TAP-A-WORD DICTIONARY and "MY WORDS"
   Tap an English word in a reading text, a story or a chat: hear it, see the Polish, save it.
   Meanings: the app's own vocabulary (WORD_IDX) first, then DICT_RAW (dict_data.js).
   Not in tests, exams and mock tests, and never on buttons, answers or text fields.
   Saved words live in C.px.w (plus.js) and are practised in a short round of their own.
   ===================================================================== */
const DICT={}, DICT_FORM={};
DICT_RAW.split('\n').forEach(l=>l.split(';').forEach(x=>{x=x.trim();if(!x)return;let i=x.indexOf('=');if(i>0){DICT[x.slice(0,i).trim()]=x.slice(i+1).trim();return;}i=x.indexOf('>');if(i>0)DICT_FORM[x.slice(0,i).trim()]=x.slice(i+1).trim();}));
const dcNorm=s=>String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/^[^a-z0-9À-ž]+|[^a-z0-9À-ž]+$/g,'');
/* the forms a word may come from, best guess first: stopped → stop, making → make, cities → city */
function dcForms(w){const o=[w],f=DICT_FORM[w];if(f)o.push(f);
  const cut=(n,...add)=>{const b=w.slice(0,-n);if(b.length>1)add.forEach(a=>o.push(b+a));if(b.length>2&&b.at(-1)===b.at(-2)&&add.includes(''))o.push(b.slice(0,-1));};
  if(/'s$|s'$/.test(w))o.push(w.replace(/'s$|'$/,''));
  if(/ies$/.test(w))cut(3,'y','ie');if(/ves$/.test(w))cut(3,'f','fe');if(/es$/.test(w))cut(2,'e','');if(/[^s]s$/.test(w))cut(1,'');
  if(/ied$/.test(w))cut(3,'y');if(/ed$/.test(w))cut(2,'e','');if(/ing$/.test(w))cut(3,'e','');
  if(/iest$/.test(w))cut(4,'y');if(/est$/.test(w))cut(3,'e','');if(/ier$/.test(w))cut(3,'y');if(/er$/.test(w))cut(2,'e','');
  if(/ily$/.test(w))cut(3,'y');if(/ly$/.test(w))cut(2,'','le');
  return [...new Set(o)];}
/* {en, pl, emoji?} or null; 1 = only the exact word (used for phrases) */
function dcLook(w,exact){for(const f of exact?[w]:dcForms(w)){
    if(DICT[f])return {en:f,pl:DICT[f],emoji:(WORD_IDX.en[f]||{}).emoji};
    const x=WORD_IDX.en[f];if(x&&x.pl)return {en:x.en,pl:x.pl,emoji:x.emoji};}
  return null;}

/* ---------- the page side ---------- */
const DC_AREA='.px-read,.px-msg:not(.me) .px-txt,.reading-box', DC_SKIP='button,a,input,textarea,select,label,.gc-rule,.gc-text,.ex-text,.ex-prompt,.ex-mine,.px-pl,[data-nodict]';
const dcAllowed=()=>{const l=activeLesson;if(!l)return true;if(l.test||l.exam||(l.gram&&l.gram.mix)||document.body.classList.contains('biz'))return false;const z=zones[current];return !!z&&z.type==='reading';};
const DC_CH=/[\p{L}\p{N}'’-]/u;
/* the word under a point: {w, node, a, b} */
function dcAt(x,y){let n,o;
  if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(p){n=p.offsetNode;o=p.offset;}}
  else if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);if(r){n=r.startContainer;o=r.startOffset;}}
  if(!n||n.nodeType!==3)return null;const s=n.nodeValue;let a=o,b=o;
  while(a>0&&DC_CH.test(s[a-1]))a--;while(b<s.length&&DC_CH.test(s[b]))b++;
  while(a<b&&/['’-]/.test(s[a]))a++;while(b>a&&/['’-]/.test(s[b-1]))b--;
  if(a===b||!/\p{L}/u.test(s.slice(a,b)))return null;
  const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);
  return [...r.getClientRects()].some(q=>x>=q.left-5&&x<=q.right+5&&y>=q.top-5&&y<=q.bottom+5)?{w:s.slice(a,b),node:n,a,b}:null;}
/* a longer phrase around the word that has a meaning of its own: "get up", "in the end" */
function dcPhrase(h){const s=h.node.nodeValue,W=[...s.matchAll(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)].map(m=>[m.index,m.index+m[0].length,m[0]]),i=W.findIndex(x=>x[0]<=h.a&&x[1]>=h.b);if(i<0)return null;
  for(let n=5;n>1;n--)for(let k=Math.max(0,i-n+1);k<=i&&k+n<=W.length;k++){const t=s.slice(W[k][0],W[k+n-1][1]);if(/[.,!?;:“”"()\n]/.test(t))continue;
    const q=t.split(/\s+/).map(dcNorm),e=dcLook(q.join(' '),1)||dcForms(q[0]).map(f=>dcLook([f,...q.slice(1)].join(' '),1)).find(Boolean);if(e)return {e,a:W[k][0],b:W[k+n-1][1]};}
  return null;}
const dcOne=w=>{const n=dcNorm(w),e=dcLook(n);if(e)return e;if(n.includes('-')){const p=n.split('-').map(x=>dcLook(x));if(p.every(Boolean))return {en:n,pl:p.map(x=>x.pl.split(',')[0]).join(' + ')};}return null;};
const dcSaved=en=>{const r=PXS().w[en];return !!r&&!r.x;};
let DC=null;
function dcClose(){if(!DC)return;DC.box.remove();DC.hl.remove();DC=null;}
function dcOpen(h){dcClose();
  const ph=dcPhrase(h),one=dcOne(h.w),name=!ph&&(DICT_NAMES.has(dcNorm(h.w).replace(/'s$/,''))||!one),e=ph?ph.e:one,area=h.node.parentElement.closest(DC_AREA);
  const r=document.createRange();r.setStart(h.node,ph?ph.a:h.a);r.setEnd(h.node,ph?ph.b:h.b);const R=[...r.getClientRects()].filter(q=>q.width);if(!R.length)return;
  const hl=document.createElement('div');hl.className='dc-hl';hl.innerHTML=R.map(q=>`<i style="left:${q.left+scrollX-3}px;top:${q.top+scrollY-1}px;width:${q.width+6}px;height:${q.height+2}px"></i>`).join('');
  const box=document.createElement('div'),say=ph?r.toString():h.w,sub=ph&&one&&!name?`<p class="dc-sub"><b>${pxEsc(one.en)}</b> ${pxEsc(one.pl)}</p>`:!ph&&e&&dcNorm(h.w)!==e.en.toLowerCase()?`<p class="dc-sub">${T2('from','od')} <b>${pxEsc(e.en)}</b></p>`:'';
  box.className='dc-pop';box.setAttribute('role','dialog');box.setAttribute('aria-label',T2('Dictionary','Słownik'));
  box.innerHTML=`<div class="dw-top"><button class="dc-say" aria-label="${T2('Listen','Posłuchaj')}">🔊</button><div class="tc-raw"><b>${pxEsc(ph?ph.e.en:say)}</b><p lang="pl">${name?(DICT_NAMES.has(dcNorm(h.w).replace(/'s$/,''))?T2('a name','imię lub nazwa własna'):T2('Not in the dictionary yet','Nie ma jeszcze w słowniku')):pxEsc(e.pl)}</p>${sub}</div></div>${name?'':'<button class="btn secondary dc-save"></button>'}`;
  document.body.append(hl,box);try{emojify(box);}catch(x){}
  const q=R[0],z=R[R.length-1],w=box.offsetWidth,ht=box.offsetHeight,vw=document.documentElement.clientWidth,up=q.top-ht-10>(document.querySelector('.topbar')||hl).getBoundingClientRect().bottom||z.bottom+ht+10>innerHeight&&q.top>innerHeight/2;
  box.style.left=Math.min(Math.max(10,q.left+q.width/2-w/2),vw-w-10)+scrollX+'px';box.style.top=(up?q.top-ht-10:z.bottom+10)+scrollY+'px';box.classList.toggle('up',up);
  DC={box,hl,e:name?null:e,area};const hear=()=>{try{speak(say.toLowerCase()==='i'?'I':say);}catch(x){}};
  box.querySelector('.dc-say').onclick=hear;const sv=box.querySelector('.dc-save');
  if(sv){const paint=()=>{const on=dcSaved(e.en);sv.innerHTML=on?'✓ '+T2('In my words','W moich słówkach'):'＋ '+T2('Save to my words','Dodaj do moich słówek');sv.classList.toggle('on',on);try{emojify(sv);}catch(x){}};
    sv.onclick=()=>{dcSave(e,dcSaved(e.en));paint();if(dcSaved(e.en))try{sfxPop();}catch(x){}};paint();}
  if(soundOn)hear();}
function dcSave(e,off){const w=PXS().w,o=w[e.en];w[e.en]=off?{t:Date.now(),x:1}:{pl:e.pl,e:e.emoji&&!/</.test(e.emoji)?e.emoji:'',t:Date.now(),k:(o&&!o.x&&o.k)||0};saveProgress();}
(function(){
  let down=null;
  document.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];if(DC&&!e.target.closest('.dc-pop')){dcClose();DC_JUST=Date.now();}},true);
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest(DC_AREA)||t.closest(DC_SKIP)||t.closest('.dc-pop')||!dcAllowed())return;
    if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>12)return;if(String(getSelection()).trim())return;
    const h=dcAt(e.clientX,e.clientY);if(h)dcOpen(h);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')dcClose();});
  addEventListener('resize',dcClose);
  const _rc=renderCourse;renderCourse=function(){dcClose();return _rc.apply(this,arguments);};
  const _go=go;go=function(){dcClose();return _go.apply(this,arguments);};
  /* a one-line hint above lesson texts */
  const _rz=renderZone;renderZone=function(i){let h=_rz.apply(this,arguments);const z=zones[i];
    if(z&&z.type==='reading'&&typeof h==='string'&&activeLesson&&!activeLesson.test)h=h.replace('<div class="reading-box',dcHint()+'<div class="reading-box');return h;};
})();
let DC_JUST=0;
const dcHint=()=>`<p class="dc-hint">👆 ${T2('Tap any word to hear it and see the meaning.','Dotknij dowolnego słowa, a usłyszysz je i zobaczysz znaczenie.')}</p>`;

/* ---------- My words ---------- */
const mwAll=()=>Object.entries(PXS().w).filter(([,r])=>r&&!r.x&&r.pl).map(([en,r])=>({en,pl:r.pl,emoji:r.e||'',t:r.t||0,k:r.k||0})).sort((a,b)=>b.t-a.t);
const mwPic=w=>w.emoji||'📝';
function mwPage(){const ws=mwAll();
  return `${pxCrumbs(PX_HOME(),['🔖 '+T2('My words','Moje słówka')])}<div class="panel px-hero">${zoneTag(T2('MY WORDS','MOJE SŁÓWKA'))}<h2 class="title">${ws.length?T2(`Saved words: ${ws.length}`,`Zapisane słówka: ${ws.length}`):T2('Your own word collection','Twoja własna kolekcja słówek')} 🔖</h2>
   <p class="sub">${ws.length?T2('Three gold dots mean that you know the word well.','Trzy złote kropki oznaczają, że dobrze znasz to słowo.'):T2('Open a story, tap a word you don’t know and save it. It will wait for you here.','Otwórz opowiadanie, dotknij nieznanego słowa i zapisz je. Będzie tu na Ciebie czekać.')}</p>
   ${ws.length>=4?`<button class="btn btn-gold" onclick="mwPractise()">${T2('Practise my words','Poćwicz moje słówka')} →</button>`:ws.length?`<p class="px-note">${T2(`Save ${4-ws.length} more to practise them.`,`Zapisz jeszcze ${4-ws.length}, żeby móc je ćwiczyć.`)}</p>`:`<button class="btn btn-gold" onclick="nav('stories')">📖 ${T2('Find a story','Wybierz opowiadanie')}</button>`}</div>
   ${ws.length?`<div class="panel mw-list">${ws.map((w,i)=>`<div class="mw-row"><button class="mw-say" aria-label="${T2('Listen','Posłuchaj')}: ${pxEsc(w.en)}" onclick="speak(mwAll()[${i}].en)">🔊</button><div class="tc-raw"><b>${pxEsc(w.en)}</b><small lang="pl">${pxEsc(w.pl)}</small></div><span class="mw-k" title="${w.k}/3">${[1,2,3].map(n=>`<i class="${w.k>=n?'on':''}"></i>`).join('')}</span><button class="mw-x" aria-label="${T2('Remove','Usuń')}: ${pxEsc(w.en)}" onclick="mwDrop(${i})">✕</button></div>`).join('')}</div>`:''}`;}
function mwDrop(i){const w=mwAll()[i];if(!w)return;dcSave(w,true);pxDraw(1);_comboToastText(T2(`“${w.en}” removed`,`Usunięto „${w.en}”`));}
/* choose, match, spell, write: the least known words first */
function pxWordZones(ws){const z=[{type:'cards',label:T2('Words','Słówka'),title:T2('Look at the words','Przypomnij sobie słówka'),cards:ws},{type:'find',label:T2('Recognise','Rozpoznaj'),cards:ws,rounds:ws.length,title:T2('Which one is it? 🔎','Które to słowo? 🔎')}];
  if(ws.length>=4)z.push({type:'match',label:T2('Match','Połącz'),pairs:ws});
  z.push({type:'typed',label:T2('Write','Napisz'),tag:T2('TYPE IT','NAPISZ'),title:T2('Write it in English ✍️','Napisz po angielsku ✍️'),blocks:[{id:'px-t',label:'🇵🇱 → 🇬🇧 '+T2('Write the English word or phrase','Napisz angielskie słowo lub zwrot'),items:ws.map(w=>({prompt:`${w.emoji||''} ${w.pl}`,answers:[w.en]}))}]});return z;}
function pxDistinct(ws,n){const pl=new Set(),out=[];ws.forEach(w=>{if(out.length<n&&!pl.has(w.pl)){pl.add(w.pl);out.push(w);}});return out;}
function mwPractise(){const ws=pxDistinct(mwAll().sort((a,b)=>a.k-b.k||a.t-b.t),8).map(w=>({en:w.en,pl:w.pl,emoji:mwPic(w)}));if(ws.length<4)return;
  pxOpen({id:'words',tag:['My words','Moje słówka'],title:T2('My words','Moje słówka'),emoji:'🔖',intro:T2(`${ws.length} words you saved yourself.`,`Słówka zapisane przez Ciebie: ${ws.length}.`),words:ws,zones:pxWordZones(ws),back:'words',
    done:miss=>{const W=PXS().w;let up=0;ws.forEach(w=>{const r=W[w.en];if(!r||r.x)return;if(miss.has(w.en))r.k=Math.max(0,(r.k||0)-1);else{r.k=Math.min(3,(r.k||0)+1);up++;}});saveProgress();
      return {c:0,html:`<p class="px-note">${T2(`${up} of ${ws.length} words got a gold dot.`,`Złota kropka dla ${up} z ${ws.length} słówek.`)}</p>`};}});}
pxPart({id:'words',e:'🔖',t:['My words','Moje słówka'],n:()=>{const n=mwAll().length;return n?T2(`Saved: ${n}`,`Zapisane: ${n}`):T2('Save words while you read','Zapisuj słówka podczas czytania');},page:mwPage});
