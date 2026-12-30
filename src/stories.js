/* ---------- SHORT STORIES: read (or listen), tap words, answer three questions. Texts: stories_data.js ---------- */
const ST_BY=Object.fromEntries(STORIES.map(s=>[s.id,s]));
const stWords=s=>s.p.join(' ').split(/\s+/).length;
let ST={id:null,a:[],q:false,o:[]}, ST_PLAY=null;
function stListPage(){const L=PX_LEVELS();const bar=pxLevelBar(),ls=STORIES.filter(s=>L.includes(s.lv)&&(PX_F==='all'||s.lv===PX_F)),d=PXS().st;
  return `${pxCrumbs(PX_HOME(),['📖 '+T2('Stories','Opowiadania')])}<div class="panel px-hero">${zoneTag(T2('SHORT STORIES','KRÓTKIE OPOWIADANIA'))}<h2 class="title">${T2('A story in two minutes','Opowiadanie na dwie minuty')} 📖</h2><p class="sub">${T2('Read or listen, tap the words you don’t know, then answer three questions.','Czytaj lub słuchaj, dotykaj nieznanych słów, a potem odpowiedz na trzy pytania.')}</p>${bar}</div>
  <div class="gc-list px-list">${ls.map(s=>pxRow([s.e,s.t,d[s.id]?pxStars(d[s.id].n,3):`${stWords(s)} ${T2('words','słów')}`,`nav('stories/${s.id}')`,!!d[s.id],s.lv])).join('')}</div>`;}
function stPage(id){const s=ST_BY[id];if(!s)return stListPage();
  if(ST.id!==id)ST={id,a:[],q:false,o:s.q.map(q=>shuffle([0,1,2]))};
  return `${pxCrumbs(PX_HOME(),['📖 '+T2('Stories','Opowiadania'),'stories'],[s.t])}
  <div class="panel st-panel"><div class="st-head"><span class="st-pic">${s.e}</span><div><b class="lvl-pill">${s.lv}</b><h2 class="title tc-raw">${s.t}</h2></div>${'speechSynthesis' in window?`<button class="btn secondary st-play" id="stPlay" onclick="stListen()"></button>`:''}</div>
   ${dcHint()}<div class="px-read tc-raw" lang="en">${s.p.map((p,i)=>`<p data-p="${i}">${p}</p>`).join('')}</div>
   <div id="stQ">${stQHtml()}</div></div>`;}
function stQHtml(){const s=ST_BY[ST.id];if(!ST.q)return `<div class="px-go"><button class="btn btn-gold" onclick="stAsk()">${T2('I’ve read it. Ask me!','Przeczytane. Pytania proszę!')} →</button></div>`;
  const n=ST.a.length,h=s.q.map((q,i)=>{if(i>n||(i===n&&n>2))return '';const v=ST.a[i],done=v!==undefined;
    return `<div class="st-q" data-q="${i}"><h3><small>${i+1}/3</small> <span class="tc-raw">${q[0]}</span></h3><div class="px-opts">${ST.o[i].map(j=>`<button class="px-opt tc-raw ${done?(j===0?'good':j===v?'miss':'off'):''}" ${done?'disabled':''} onclick="stPick(${j})">${q[1+j]}</button>`).join('')}</div>
     ${done?`<div class="px-why ${v===0?'ok':''}"><b>${v===0?T2('Correct','Dobrze'):T2('Not quite','Nie całkiem')}.</b> <span class="px-pl tc-raw">${pxL(q[4])}</span></div>`:''}</div>`;}).join('');
  if(n<3)return h;const ok=ST.a.filter(x=>x===0).length,L=PX_LEVELS(),ls=STORIES.filter(x=>L.includes(x.lv)),left=ls.filter(x=>!PXS().st[x.id]&&x.id!==s.id),nx=left.find(x=>x.lv===s.lv)||left[0];
  return h+`<div class="px-end"><h3>${ok===3?T2('All three right! 🎉','Trzy na trzy! 🎉'):T2(`${ok} of 3 right`,`Wynik: ${ok} z 3`)}</h3>${pxCoins(ST.c)}<div class="px-btns"><button class="btn secondary" onclick="nav('stories')">${T2('All stories','Wszystkie opowiadania')}</button>${nx?`<button class="btn btn-gold tc-raw" onclick="nav('stories/${nx.id}')">${T2('Next','Następne')}: ${nx.t} →</button>`:''}</div></div>`;}
function stPaint(){const b=$('stQ');b.innerHTML=stQHtml();try{emojify(b);}catch(e){}}
const stTo=e=>{if(e)e.scrollIntoView({behavior:pxStill()?'auto':'smooth',block:'nearest'});};
function stAsk(){ST.q=true;stStop();stPaint();sfxWhoosh();stTo(document.querySelector('.st-q'));}
function stPick(j){const i=ST.a.length;if(i>2)return;ST.a.push(j);if(j===0)sfxCorrect();else sfxWrong();
  if(ST.a.length===3){const ok=ST.a.filter(x=>x===0).length,d=PXS().st,o=d[ST.id];d[ST.id]={n:Math.max(ok,(o&&o.n)||0),t:Date.now()};ST.c=pxDone('st-'+ST.id,10);if(ok===3)burstConfetti();}
  stPaint();setTimeout(()=>stTo(ST.a.length===3?document.querySelector('.px-end'):document.querySelector(`.st-q[data-q="${i+1}"]`)),60);}
/* reading aloud, sentence by sentence (long texts stop by themselves in Chrome) */
function stStop(){const p=ST_PLAY;ST_PLAY=null;if(p){clearTimeout(p.w);if(p.au)try{p.au.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}}document.querySelectorAll('.px-read p.on').forEach(x=>x.classList.remove('on'));stBtn();}
function stBtn(){const b=$('stPlay');if(!b)return;b.innerHTML=ST_PLAY?'⏹ '+T2('Stop','Stop'):'🔊 '+T2('Listen','Posłuchaj');try{emojify(b);}catch(e){}}
function stListen(){if(ST_PLAY){stStop();return;}const s=ST_BY[ST.id],q=[];s.p.forEach((p,i)=>lgHasClip(p)?q.push([i,vText(p,s.w),1]):(p.match(/[^.!?]+[.!?]+[”’"]*\s*|[^.!?]+$/g)||[p]).forEach(t=>q.push([i,t.trim()])));
  const P=ST_PLAY={k:0},v=exVoice('W'),rate={A0:.8,A1:.85,A2:.9}[s.lv]||.97;stBtn();
  const next=()=>{if(ST_PLAY!==P)return;clearTimeout(P.w);if(P.k>=q.length){stStop();return;}const [i,t,c]=q[P.k++];
    document.querySelectorAll('.px-read p').forEach((x,n)=>x.classList.toggle('on',n===i));
    if(c){P.au=lgClip(t,{onend:()=>setTimeout(next,350),onfail:next});return;}
    const u=P.u=new SpeechSynthesisUtterance(t.replace(/[“”]/g,''));u.lang='en-GB';if(v)u.voice=v;u.rate=rate;let gone=false;const go=()=>{if(!gone){gone=true;next();}};u.onend=go;u.onerror=go;P.w=setTimeout(go,4000+t.length*130);speechSynthesis.speak(u);};
  try{speechSynthesis.cancel();}catch(e){}next();}
pxPart({id:'stories',learn:true,e:'📖',t:['Stories','Opowiadania'],n:()=>{const L=PX_LEVELS(),ls=STORIES.filter(s=>L.includes(s.lv)),d=PXS().st;return T2(`Read: ${ls.filter(s=>d[s.id]).length} of ${ls.length}`,`Przeczytane: ${ls.filter(s=>d[s.id]).length} z ${ls.length}`);},page:id=>id?stPage(id):stListPage(),after:stBtn,off:()=>{stStop();if(!/^stories\//.test(VIEW.track||''))ST={id:null,a:[],q:false,o:[]};}});
