/* ---------- LONG RECORDINGS: one player for exam recordings, dialogues, stories and model texts ----------
   A recording is a list of lines (each its own clip), shown as one: total time, pause, and a bar: tap or drag anywhere on it and the recording plays from there.
   lpHtml(key, lines, o) draws it. lines: [{t: text (a clip key), tone, say: {t, rate, pitch, v: ()=>voice} for the browser voice}].
   o: name() label · seg(k) line k is being said, -1 = none · fail() no sound at all · can() may it start · lock() no going back
      (exam tests, where the number of plays is limited) · began() a new play has started · cls. */
let LP=null;                       // what is playing now
const LP_DEF={}, LP_POS={}, LP_GAP=.25;   // recordings on the page; where each was paused {t, run: this play is already counted}
const lpFmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
let LP_LEN=null;                   // clip file → seconds (VOICE_LEN is written by assemble.py)
function lpLen(t){const f=voiceFile(t);if(!f)return 0;
  if(!LP_LEN){LP_LEN={};[...new Set(Object.values(VOICE_CLIPS))].sort().forEach((x,i)=>LP_LEN[x]=VOICE_LEN[i]/10);}return LP_LEN[f]||0;}
function lpSegs(lines){const S=[];let at=0;const add=s=>{s.at=at;at+=s.d+LP_GAP;S.push(s);};
  lines.forEach((l,k)=>{const n=lpLen(l.t),say=l.say||{},full=say.t||l.t;
    if(n)add({k,t:l.t,c:1,tone:l.tone||0,d:n/(l.tone||1),say,full});
    /* no clip: the browser voice, sentence by sentence (long texts get cut off); the time is an estimate */
    else(full.match(/[^.!?]+[.!?]+['"”’]*\s*|[^.!?]+$/g)||[full]).forEach(x=>{x=x.trim();if(x)add({k,say,full:x,d:Math.max(.8,x.length/14/(say.rate||.92))});});});
  return S;}
const lpDur=S=>S.length?S[S.length-1].at+S[S.length-1].d:0;
const lpTime=lines=>lpFmt(lpDur(lpSegs(lines)));
const lpSvg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
/* the voice was changed in Settings: the clips have other lengths */
function lpRevoice(){lpStop();for(const k in LP_DEF){const D=LP_DEF[k],S=lpSegs(D.lines),d=lpDur(S);if(d===D.dur)continue;D.S=S;D.dur=d;delete LP_POS[k];}lpPaint();}
function lpHtml(key,lines,o){const S=lpSegs(lines),dur=lpDur(S),D=LP_DEF[key]={key,lines,S,dur,o:o||{}};if(LP&&LP.D.key===key)LP.D=D;
  return `<div class="lp ${D.o.cls||''}" data-k="${key}"><button type="button" class="lp-b" onclick="lpToggle(this)">${lpSvg('<path class="pl" d="M7.5 5v14l11-7z"/><path class="pa" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.600z"/>')}</button>
    <div class="lp-m"><div class="lp-t"><small>${D.o.name?D.o.name():''}</small><time><b>0:00</b> / ${lpFmt(dur)}</time></div>
    <div class="lp-w" onpointerdown="lpDown(event,this)" onpointermove="lpMove(event,this)" onpointerup="lpUp(event,this)" onpointercancel="lpFree(this)"><input type="range" class="lp-r" min="0" max="${dur.toFixed(1)}" step="0.1" value="0" aria-label="${T2('Move through the recording','Przewiń nagranie')}" onkeydown="lpArrow(event,this)" oninput="lpDrag(this)" onchange="lpDrop(this)"></div></div></div>`;}
const lpKey=e=>e.closest('.lp').dataset.k;
function lpNow(){const P=LP,s=P.D.S[P.i],a=P.au;let e=P.off;if(a){if(P.t0&&a.readyState>0&&!a.seeking)e=a.currentTime/(s.tone||1);}else if(P.t0)e+=(Date.now()-P.t0)/1000;return s.at+Math.min(Math.max(0,e),s.d);}
const lpAt=key=>LP&&LP.D.key===key?lpNow():(LP_POS[key]||{t:0}).t;
const lpRun=key=>!!(LP&&LP.D.key===key?LP.run:(LP_POS[key]||{}).run);   // is a counted play in progress (or paused)?
const lpCan=D=>lpRun(D.key)||!D.o.can||D.o.can();
function lpPaint(only){document.querySelectorAll('.lp').forEach(b=>{const key=b.dataset.k,D=LP_DEF[key];if(!D||(only&&key!==only))return;
  const on=!!LP&&LP.D.key===key,r=b.querySelector('.lp-r'),drag=r.dataset.drag,t=drag?+r.value:lpAt(key),can=lpCan(D),pb=b.querySelector('.lp-b'),set=(e,k,v)=>{if(e[k]!==v)e[k]=v;};
  b.classList.toggle('on',on);set(pb,'disabled',!on&&!can);set(r,'disabled',!can);
  const lb=on?T2('Pause','Pauza'):T2('Play','Odtwórz')+(D.o.name?': '+D.o.name():'');if(pb.getAttribute('aria-label')!==lb)pb.setAttribute('aria-label',lb);
  if(!drag)r.value=t;r.style.setProperty('--p',(D.dur?Math.min(100,t/D.dur*100):0).toFixed(1)+'%');
  const s=lpFmt(t),tb=b.querySelector('time b');if(tb.textContent!==s){tb.textContent=s;r.setAttribute('aria-valuetext',`${s} / ${lpFmt(D.dur)}`);}
  if(D.o.name){const n=D.o.name(),e=b.querySelector('small');if(e.textContent!==n)e.textContent=n;}});}
const lpSeg=(D,k)=>{if(D.o.seg)try{D.o.seg(k);}catch(e){}};
function lpQuiet(P){clearTimeout(P.w);const a=P.au;P.au=null;if(a)try{a.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}}
/* pause = remember the place; playing again goes on from there */
function lpStop(){const P=LP;if(!P)return;if(lpNow()>P.D.dur-.4)return lpEnd();LP_POS[P.D.key]={t:lpNow(),run:P.run};LP=null;clearInterval(P.tick);lpQuiet(P);lpSeg(P.D,-1);lpPaint(P.D.key);}
function lpEnd(){const P=LP;if(!P)return;delete LP_POS[P.D.key];LP=null;clearInterval(P.tick);lpQuiet(P);lpSeg(P.D,-1);lpPaint(P.D.key);}
function lpForget(){lpStop();for(const k in LP_POS)delete LP_POS[k];}
function lpToggle(b){const key=lpKey(b);if(LP&&LP.D.key===key)lpStop();else lpPlay(key);}
function lpPlay(key){const D=LP_DEF[key];
  if(!lpCan(D))return;lpStop();const s=LP_POS[key]||{t:0,run:0},P=LP={D,run:s.run,n:0,off:0,i:0,t0:0};
  P.tick=setInterval(()=>{if(LP!==P)return clearInterval(P.tick);document.querySelector(`.lp[data-k="${key}"]`)?lpPaint(key):lpStop();},200);
  lpGo(s.t);if(LP===P)lpPaint(key);}
function lpGo(t){const P=LP,S=P.D.S,n=++P.n;lpQuiet(P);let i=S.length-1;while(i>0&&S[i].at>t+.01)i--;let off=Math.max(0,t-S[i].at);
  if(off>=S[i].d-.05){i++;off=0;}if(i>=S.length){lpEnd();return;}
  const s=S[i],live=()=>LP===P&&P.n===n;P.i=i;P.off=off;P.t0=0;lpSeg(P.D,s.k);
  const begin=()=>{if(!live()||P.t0)return;clearTimeout(P.w);P.t0=Date.now();if(!P.run){P.run=1;if(P.D.o.began)P.D.o.began();}if(!P.au)P.w=setTimeout(done,4000+s.full.length*130);lpPaint(P.D.key);},
    done=()=>{if(!live())return;clearTimeout(P.w);P.off=s.d;P.t0=0;P.au=null;P.w=setTimeout(()=>{if(!live())return;if(window._voiceBusy)lpStop();else if(i+1<S.length)lpGo(S[i+1].at);else lpEnd();},LP_GAP*1000);},
    fail=()=>{if(!live())return;const f=!P.run&&P.D.o.fail;lpStop();if(f)f();},
    tts=()=>{if(!live())return;clearTimeout(P.w);P.au=null;P.off=0;P.t0=0;if(!('speechSynthesis' in window))return fail();P.w=setTimeout(fail,6000);
      try{const u=P.u=new SpeechSynthesisUtterance(s.full.replace(/[“”]/g,''));u.lang='en-GB';u.rate=s.say.rate||.92;u.pitch=s.say.pitch||1;const v=s.say.v&&s.say.v();if(v)u.voice=v;
        u.onstart=begin;u.onend=done;u.onerror=e=>{if(live())/cancel|interrupt/.test(e.error||'')?lpStop():fail();};speechSynthesis.speak(u);}catch(e){fail();}};
  if(!s.c){tts();return;}
  P.w=setTimeout(fail,12000);const a=lgClip(s.t,{tone:s.tone,at:off*(s.tone||1),onstart:begin,onend:done,onfail:tts});if(!live())return;if(!a){tts();return;}P.au=a;
  /* another sound (a tapped word, a phone call) paused it */
  a.addEventListener('pause',()=>setTimeout(()=>{if(live()&&P.au===a&&a.paused&&!a.ended)lpStop();},0));}
function lpSeek(key,t){const D=LP_DEF[key],on=LP&&LP.D.key===key;if(!lpCan(D))return;if(D.o.lock&&D.o.lock()&&lpRun(key))t=Math.max(t,lpAt(key));
  t=Math.max(0,t);if(on)t>=D.dur-.4?lpEnd():lpGo(t);else LP_POS[key]={t:Math.min(t,Math.max(0,D.dur-1)),run:lpRun(key)};lpPaint(key);}
function lpDrag(r){const key=lpKey(r),D=LP_DEF[key];r.dataset.drag=1;if(D.o.lock&&D.o.lock()&&lpRun(key)&&+r.value<lpAt(key))r.value=lpAt(key);lpPaint(key);}
function lpDrop(r){const v=+r.value;delete r.dataset.drag;lpSeek(lpKey(r),v);}
/* finger or mouse on the bar (own code: on iPhones a tap on a range input does nothing, only its knob can be dragged) */
const lpIn=w=>w.querySelector('.lp-r');
function lpPoint(e,w){const r=lpIn(w),b=r.getBoundingClientRect(),k=18;r.value=Math.min(1,Math.max(0,(e.clientX-b.left-k/2)/(b.width-k)))*r.max;lpDrag(r);}
function lpDown(e,w){if(e.button||lpIn(w).disabled)return;try{w.setPointerCapture(e.pointerId);}catch(x){}lpPoint(e,w);}
function lpMove(e,w){if(lpIn(w).dataset.drag)lpPoint(e,w);}
function lpUp(e,w){const r=lpIn(w),key=lpKey(r);if(!r.dataset.drag)return;const was=LP&&LP.D.key===key;lpDrop(r);if(!was)lpPlay(key);}
function lpFree(w){const r=lpIn(w);delete r.dataset.drag;lpPaint(lpKey(r));}   // the finger scrolled the page instead
function lpArrow(e,r){const n={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key];if(n){e.preventDefault();lpSeek(lpKey(r),lpAt(lpKey(r))+n);}}
/* a freshly drawn player shows where it was paused */
const lpFresh=root=>{if((root||document).querySelector('.lp'))lpPaint();};
new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.classList.contains('lp')||n.querySelector('.lp')))))lpFresh();}).observe(document.documentElement,{childList:true,subtree:true});
