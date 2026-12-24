/* ---------- MONTHLY CERTIFICATE: a picture (1080×1350) with the learner's month, to send or post ----------
   Days come from C.days, minutes from C.hab.daily, lessons and words from C.hist (learnlog.js, since Dec 2026) and saved words. */
const CM_PL=['styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'],CM_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
let CM=null;
const cmKey=()=>localDay().slice(0,7);
const cmTitle=k=>{const [y,m]=k.split('-');return (LANG==='pl'?CM_PL:CM_EN)[m-1]+' '+y;};
const cmMonths=()=>[...new Set([cmKey(),...(C.days||[]).map(d=>d.slice(0,7))])].sort().reverse().slice(0,6);
function cmStats(k){const days=(C.days||[]).filter(d=>d.startsWith(k)).length,sec=Object.entries(HAB().daily).filter(([d])=>d.startsWith(k)).reduce((s,[,r])=>s+(r.s||0),0),runs=histList(k+'-01',k+'-31'),W=new Set(),L=new Set();
  runs.forEach(e=>{if(e.k==='R')return;L.add(e.l);const l=ALL_LESSONS.find(x=>x.id===e.l);if(l)l.zones.forEach(z=>z.type==='cards'&&z.cards.forEach(c=>c&&c.en&&W.add(c.en.toLowerCase())));});
  mwAll().forEach(w=>{const d=new Date(w.t);if(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`===k)W.add(w.en.toLowerCase());});
  return {days,min:Math.round(sec/60),lessons:L.size,words:W.size};}
const cmName=()=>{let n='';try{n=localStorage.getItem('lg_cert_name')||'';}catch(e){}return n||(USER?userName().trim().split(/\s+/)[0]:'');};
function cmPage(){if(!CM||!cmMonths().includes(CM))CM=cmKey();const s=cmStats(CM),ok=s.days>0;
  return `${pxCrumbs(PX_HOME(),['🏅 '+T2('Certificate','Dyplom')])}<div class="cm-grid"><div class="panel px-hero cm-form">${zoneTag(T2('MONTHLY CERTIFICATE','DYPLOM MIESIĄCA'))}<h2 class="title">${T2('Show what you learned','Pochwal się postępami')} 🏅</h2>
    <p class="sub">${T2('A picture of your month. Send it to your family or post it on Instagram.','Obrazek z Twoim miesiącem nauki. Wyślij go rodzinie albo wrzuć na Instagram.')}</p>
    ${cmMonths().length>1?`<div class="gc-lv px-lv" role="group" aria-label="${T2('Month','Miesiąc')}">${cmMonths().map(k=>`<button class="seg ${k===CM?'on':''}" onclick="CM='${k}';pxDraw(1)">${cmTitle(k)}</button>`).join('')}</div>`:''}
    <label class="cm-name"><span>${T2('Name on the certificate','Imię na dyplomie')}</span><input id="cmIn" class="gap-input tc-raw" maxlength="24" value="${pxEsc(cmName())}" placeholder="${T2('Your name','Twoje imię')}" oninput="cmSet(this.value)" autocomplete="off"></label>
    ${ok?`<div class="px-btns"><button class="btn btn-gold" onclick="cmShare()">${T2('Share','Udostępnij')}</button><button class="btn secondary" onclick="cmSave()">${T2('Save the picture','Zapisz obrazek')}</button></div>`:`<p class="px-note">${T2('Learn for one day this month and your certificate will be ready.','Wystarczy jeden dzień nauki w tym miesiącu, a dyplom będzie gotowy.')}</p>`}</div>
   <canvas id="cmCv" class="cm-cv ${ok?'':'off'}" width="1080" height="1350" role="img" aria-label="${T2('Your certificate','Twój dyplom')}: ${cmTitle(CM)}"></canvas></div>`;}
let CM_T=0;
function cmSet(v){try{localStorage.setItem('lg_cert_name',v.trim());}catch(e){}clearTimeout(CM_T);CM_T=setTimeout(cmDraw,120);}
const cmImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
async function cmDraw(){const cv=$('cmCv');if(!cv)return;const p=PROF()||{track:'kids',level:'A1'},st=leoStage(p.track,p.level),eq=leoEq(true),k=CM,s=cmStats(k);
  try{await Promise.all(['800 60px "Baloo 2"','700 30px Montserrat'].map(f=>document.fonts.load(f,'Aż')));}catch(e){}
  const leo=st&&await cmImg(_eqAny(eq)?leoDressedSrc(st.rig,'w',eq):st.rig.w);if($('cmCv')!==cv||k!==CM)return;
  const x=cv.getContext('2d'),W=1080,H=1350,B=(z,w)=>`${w||800} ${z}px "Baloo 2",sans-serif`,M=(z,w)=>`${w||600} ${z}px Montserrat,sans-serif`,box=(a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);};
  const fit=(t,f,z,max)=>{do{x.font=f(z);z-=2;}while(x.measureText(t).width>max&&z>20);};
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1250');g.addColorStop(1,'#050a30');x.fillStyle=g;x.fillRect(0,0,W,H);
  const r=x.createRadialGradient(W/2,560,40,W/2,560,560);r.addColorStop(0,'rgba(236,184,58,.34)');r.addColorStop(1,'rgba(236,184,58,0)');x.fillStyle=r;x.fillRect(0,0,W,H);
  [[110,200,7],[940,170,9],[180,520,5],[930,480,6],[90,760,6],[985,730,8],[250,330,4],[840,330,5]].forEach(([a,b,z])=>{x.fillStyle='rgba(255,216,115,.75)';x.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,R=i%2?z*.8:z*2.4;x.lineTo(a+Math.cos(q)*R,b+Math.sin(q)*R);}x.fill();});
  x.textAlign='center';x.fillStyle='#ffd873';x.font=B(44);x.fillText('Leogrow',W/2,104);
  x.fillStyle='#fff';const name=cmName()||T2('Leo’s student','Uczeń Leo');fit(name,z=>B(z),96,900);x.fillText(name,W/2,222);
  x.fillStyle='#cdd3f3';x.font=M(34);x.fillText(T2('learned English in ','Angielski: ')+cmTitle(k),W/2,278);
  if(leo){const h=560,w=Math.min(640,h*leo.width/leo.height);x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(W/2,853,w*.27,15,0,0,7);x.fill();x.drawImage(leo,W/2-w/2,316,w,w*leo.height/leo.width);}
  const main=[[s.days,LANG==='pl'?(s.days===1?'dzień nauki':'dni nauki'):s.days===1?'day of learning':'days of learning']];
  if(s.words)main.push([s.words,T2(s.words===1?'word':'words','słówek')]);else if(s.min)main.push([s.min,T2('minutes','minut')]);main.push([p.level,T2('level','poziom')]);
  const gap=26,cw=(W-120-gap*(main.length-1))/main.length;main.forEach(([v,t],i)=>{const a=60+i*(cw+gap);x.fillStyle='#fdfaf0';box(a,920,cw,216,38);x.fill();x.fillStyle='#050a30';x.font=B(100);x.fillText(String(v),a+cw/2,1036);x.fillStyle='#565b7d';fit(t,z=>M(z,700),30,cw-30);x.fillText(t,a+cw/2,1092);});
  const more=[s.lessons&&T2(`${s.lessons} lesson${s.lessons>1?'s':''}`,`lekcje: ${s.lessons}`),s.words&&s.min&&T2(`${s.min} min of practice`,`${s.min} min ćwiczeń`)].filter(Boolean).join('  ·  ');
  x.fillStyle='#cdd3f3';x.font=M(32);if(more)x.fillText(more,W/2,1206);x.fillStyle='#ffd873';x.font=M(28,700);x.fillText('leogrow.netlify.app',W/2,1282);}
const cmFile=()=>new Promise(r=>$('cmCv').toBlob(b=>r(new File([b],`leogrow-${CM}.png`,{type:'image/png'})),'image/png'));
async function cmSave(f){f=f instanceof File?f:await cmFile();const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);_comboToastText(T2('Picture saved','Obrazek zapisany'));}
async function cmShare(){const f=await cmFile();if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});}catch(e){if(e&&e.name!=='AbortError')cmSave(f);}}else cmSave(f);}
pxPart({id:'cert',e:'🏅',t:['Certificate','Dyplom'],n:()=>cmTitle(cmKey()),page:cmPage,after:cmDraw});
