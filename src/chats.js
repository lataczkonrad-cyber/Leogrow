/* ---------- REAL-LIFE CHATS: a messaging app with one person. Pick a reply or type your own. Texts: chats_data.js ---------- */
const CT_BY=Object.fromEntries(CHATS.map(c=>[c.id,c]));
let CT={id:null}, CT_T=[];
let CT_TYPE=false;try{CT_TYPE=localStorage.getItem('lg_chat_type')==='1';}catch(e){}
const ctNorm=t=>' '+String(t).toLowerCase().replace(/[’'`´]/g,'').replace(/[^a-z0-9]+/g,' ').trim()+' ';
/* does a typed reply hold everything the task asks for? */
function ctFits(x,t){const n=ctNorm(t);return x.split(';').every(g=>g.split('|').some(a=>/^\d$/.test(a)?n.includes(a):n.includes(' '+a)));}
function ctListPage(){const L=PX_LEVELS(),bar=pxLevelBar(),ls=CHATS.filter(c=>L.includes(c.lv)&&(PX_F==='all'||c.lv===PX_F)),d=PXS().ch;
  return `${pxCrumbs(PX_HOME(),['💬 '+T2('Real-life chats','Rozmowy na czacie')])}<div class="panel px-hero">${zoneTag(T2('REAL-LIFE CHATS','ROZMOWY Z ŻYCIA'))}<h2 class="title">${T2('Practise before it happens','Przećwicz, zanim się wydarzy')} 💬</h2><p class="sub">${T2('Order food, check in at a hotel, talk to a doctor. Pick a reply or type your own.','Zamów jedzenie, zamelduj się w hotelu, porozmawiaj z lekarzem. Wybierz odpowiedź albo napisz własną.')}</p>${bar}</div>
  <div class="gc-list px-list">${ls.map(c=>pxRow([c.f,c.t,(d[c.id]?pxStars(d[c.id].n,c.s.length)+' ':'')+pxL(c.d),`nav('chats/${c.id}')`,!!d[c.id],c.lv])).join('')}</div>`;}
/* k = turn, log = bubbles [who, text, note], ok = right the first time, st = 'wait' (they are typing) | 'you' | 'end' */
function ctStart(id){CT={id,k:0,ok:0,miss:0,log:[],st:'wait',bad:new Set(),ord:null,fb:null,try:''};}
function ctPage(id){const c=CT_BY[id];if(!c)return ctListPage();if(CT.id!==id)ctStart(id);
  return `${pxCrumbs(PX_HOME(),['💬 '+T2('Chats','Czaty'),'chats'],[c.t])}<div class="ct-app"><div class="ct-head"><span class="ct-face">${c.f}</span><div><b class="tc-raw">${c.who}</b><small>${pxL(c.d)}</small></div><b class="lvl-pill">${c.lv}</b></div>
   <div class="ct-log" id="ctLog" role="log" aria-live="polite">${ctLog()}</div><div class="ct-foot" id="ctFoot">${ctFoot()}</div></div>`;}
const ctBub=([w,t,n])=>w==='note'?`<div class="px-tip">💡 <span class="tc-raw">${pxL(t)}</span></div>`:`<div class="px-msg ${w} ${n||''}">${w==='them'?`<button class="ct-say" aria-label="${T2('Listen','Posłuchaj')}" onclick="ctSay(this)">🔊</button>`:''}<div class="px-txt tc-raw" lang="en">${pxEsc(t)}</div></div>`;
const ctLog=()=>CT.log.map(ctBub).join('')+(CT.st==='wait'?`<div class="px-msg them"><div class="px-txt ct-dots" aria-label="${T2('is typing','pisze')}"><i></i><i></i><i></i></div></div>`:'');
function ctSay(b){try{const t=(b.parentElement.querySelector('.px-txt').textContent.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,''));speak(vText(t,vWoman(CT_BY[CT.id].who)));}catch(e){}}
function ctFoot(){const c=CT_BY[CT.id],n=c.s.length;
  if(CT.st==='wait')return `<p class="ct-task ct-idle">${pxEsc(c.who)} ${T2('is typing…','pisze…')}</p>`;
  if(CT.st==='end'){const L=PX_LEVELS(),left=CHATS.filter(x=>L.includes(x.lv)&&!PXS().ch[x.id]&&x.id!==c.id),nx=left.find(x=>x.lv===c.lv)||left[0];
    return `<div class="px-end"><h3>${CT.ok===n?T2('Perfect chat! 🎉','Rozmowa bez błędu! 🎉'):T2(`Right the first time: ${CT.ok} of ${n}`,`Dobrze za pierwszym razem: ${CT.ok} z ${n}`)}</h3>${pxCoins(CT.c)}<div class="px-btns"><button class="btn secondary" onclick="ctStart('${c.id}');pxDraw()">${T2('Once more','Jeszcze raz')}</button>${nx?`<button class="btn btn-gold tc-raw" onclick="nav('chats/${nx.id}')">${T2('Next','Następna')}: ${nx.t} →</button>`:`<button class="btn btn-gold" onclick="nav('chats')">${T2('All chats','Wszystkie rozmowy')}</button>`}</div></div>`;}
  const s=c.s[CT.k];if(!CT.ord)CT.ord=shuffle([0,1,2]);
  return `<div class="ct-bar"><p class="ct-task"><small>${CT.k+1}/${n}</small> ${pxL(s.k)}</p></div>
   ${CT_TYPE?`<form class="ct-form" onsubmit="event.preventDefault();ctType()"><input id="ctIn" class="gap-input tc-raw" lang="en" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" value="${pxEsc(CT.try)}" placeholder="${T2('Write in English…','Napisz po angielsku…')}" aria-label="${T2('Your reply','Twoja odpowiedź')}"><button class="btn btn-gold">${T2('Send','Wyślij')}</button></form>`
    :`<div class="px-opts">${CT.ord.map(j=>`<button class="px-opt tc-raw ${CT.bad.has(j)?'miss':''}" ${CT.bad.has(j)?'disabled':''} onclick="ctPick(${j})">${pxEsc(j?s.w[j-1][0]:s.r)}</button>`).join('')}</div>`}
   ${CT.fb?`<div class="px-why"><b>${T2('Not quite','Nie całkiem')}.</b> <span class="tc-raw">${CT.fb}</span></div>`:''}
   <button class="ct-mode" onclick="ctMode()">${CT_TYPE?T2('Show answers','Pokaż odpowiedzi'):T2('⌨️ Type it myself','⌨️ Napiszę samodzielnie')}</button>`;}
function ctPaint(what){const L=$('ctLog'),F=$('ctFoot');if(!L)return;if(what!=='foot'){L.innerHTML=ctLog();const m=L.lastElementChild;if(m&&!pxStill())m.classList.add('in');}F.innerHTML=ctFoot();try{emojify(L);emojify(F);}catch(e){}L.scrollTop=L.scrollHeight;
  const i=$('ctIn');if(i&&CT.st==='you'&&matchMedia('(hover:hover)').matches)i.focus({preventScroll:true});
  const b=F.getBoundingClientRect().bottom,o=innerHeight-(document.querySelector('.mob-nav')||{offsetHeight:0}).offsetHeight;if(b>o)scrollBy({top:b-o+12,behavior:pxStill()?'auto':'smooth'});}
const ctLater=(f,ms)=>{const id=CT.id;CT_T.push(setTimeout(()=>{if(CT.id===id&&$('ctLog'))f();},ms));};
/* their next message, after a moment of typing */
function ctThem(){const c=CT_BY[CT.id],end=CT.k>=c.s.length,t=end?c.z:c.s[CT.k].m;CT.st='wait';CT.ord=null;CT.bad=new Set();CT.fb=null;CT.miss=0;CT.try='';ctPaint();
  ctLater(()=>{CT.log.push(['them',t]);CT.st=end?'end':'you';if(end){const d=PXS().ch,o=d[c.id];d[c.id]={n:Math.max(CT.ok,(o&&o.n)||0),t:Date.now()};CT.c=pxDone('ch-'+c.id,15);if(CT.ok===c.s.length)burstConfetti();}ctPaint();try{sfxPop();}catch(e){}},pxStill()?200:Math.min(1700,600+t.length*14));}
function ctRight(t){if(!CT.miss)CT.ok++;CT.log.push(['me',t]);CT.k++;sfxCorrect();ctThem();}
function ctWrong(why){CT.miss++;CT.fb=why;sfxWrong();ctPaint('foot');}
function ctPick(j){if(CT.st!=='you')return;const s=CT_BY[CT.id].s[CT.k];if(j===0)return ctRight(s.r);CT.bad.add(j);ctWrong(pxL(s.w[j-1][1]));}
function ctType(){if(CT.st!=='you')return;const s=CT_BY[CT.id].s[CT.k],v=$('ctIn').value.trim();if(!v)return;CT.try=v;const w=s.w.find(x=>ctNorm(x[0])===ctNorm(v));
  if(w)return ctWrong(pxL(w[1]));
  if(ctFits(s.x,v)){const same=ctNorm(v)===ctNorm(s.r);if(!same){if(!CT.miss)CT.ok++;CT.log.push(['me',v],['note',`A natural way to say it: “${s.r}”¦Tak brzmi to naturalnie: „${s.r}”`]);CT.k++;sfxCorrect();ctThem();return;}return ctRight(v);}
  ctWrong(CT.miss<1?T2('Something is missing. Read the task again and include every part of it.','Czegoś brakuje. Przeczytaj zadanie jeszcze raz i uwzględnij każdą jego część.'):T2(`You can write: “${s.r}”`,`Możesz napisać: „${s.r}”`));}
function ctMode(){CT_TYPE=!CT_TYPE;CT.fb=null;try{localStorage.setItem('lg_chat_type',CT_TYPE?'1':'0');}catch(e){}ctPaint('foot');}
pxPart({id:'chats',learn:true,e:'💬',t:['Real-life chats','Rozmowy na czacie'],n:()=>{const L=PX_LEVELS(),ls=CHATS.filter(c=>L.includes(c.lv)),d=PXS().ch;return T2(`Done: ${ls.filter(c=>d[c.id]).length} of ${ls.length}`,`Ukończone: ${ls.filter(c=>d[c.id]).length} z ${ls.length}`);},page:id=>id?ctPage(id):ctListPage(),
  after:id=>{if(!id||!CT_BY[id])return;if(CT.st==='wait')ctThem();else{const L=$('ctLog');L.scrollTop=L.scrollHeight;}},
  off:()=>{CT_T.forEach(clearTimeout);CT_T=[];if(!/^chats\//.test(VIEW.track||''))CT={id:null};}});
