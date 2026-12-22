/* ===== Deeper motion (2026-12-22) =====
   FX       one canvas for every burst in the app: paper that tumbles in 3D light, streamers, sparks, smoke, rings.
            It only runs while something is flying, and removes itself from the page's work when it is done.
   mtStage  staged entrances: a new step, a new question or a new page comes in piece by piece.
   Tiles, memory cards and Wordle rows really move now (the lesson panel is redrawn on every tap,
   so their CSS transitions never had anything to run on).
   Rule: endless animations use transform / opacity only. The Business section keeps its own calm motion. */
const FX=(function(){
  const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const MAX=340,TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a);
  let cv=null,cx=null,W=0,H=0,D=1,list=[],raf=0,last=0;
  const glows={},sprites={};
  function size(){D=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;}
  function ready(){
    if(!cv){cv=document.createElement('canvas');cv.id='fxCanvas';cv.setAttribute('aria-hidden','true');cx=cv.getContext('2d');document.body.appendChild(cv);
      addEventListener('resize',()=>{if(cv.style.display!=='none')size();});cv.style.display='none';}
    if(cv.style.display==='none'){cv.style.display='';size();}
    if(!raf){last=performance.now();raf=requestAnimationFrame(tick);}
  }
  const rgb=c=>{const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255];};
  const mix=(c,t,k)=>'rgb('+rgb(c).map((v,i)=>Math.round(v+(t[i]-v)*k)).join(',')+')';
  const shades={};const shade=c=>shades[c]||(shades[c]=[mix(c,[255,255,255],.38),c,mix(c,[5,10,48],.34)]);
  /* soft round light, drawn once per colour */
  function glow(c){if(glows[c])return glows[c];const g=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d'),a=rgb(c).join(',');
    const r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${a},1)`);r.addColorStop(.25,`rgba(${a},.55)`);r.addColorStop(1,`rgba(${a},0)`);x.fillStyle=r;x.fillRect(0,0,64,64);return glows[c]=g;}
  /* an emoji (or a picture address) as something to throw */
  function sprite(e){if(sprites[e])return sprites[e];const s=sprites[e]={im:null,t:null};
    if(/^(data:|https?:|emoji\/)/.test(e)){const im=new Image();im.onload=()=>{s.im=im;};im.src=e;return s;}
    let src='';try{const sp=document.createElement('span');emojiFill(sp,e);const i=sp.querySelector('img');src=i&&i.src||'';}catch(x){}
    if(src){const im=new Image();im.onload=()=>{s.im=im;};im.src=src;}
    const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='46px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ecb83a';x.fillText(e,32,35);s.t=c;return s;}
  /* z = distance: near pieces are bigger, faster and drawn last */
  function add(p){if(RM.matches)return;if(list.length>=MAX)list.shift();p.t=0;p.z=p.z||R(.65,1.45);p.r=p.r||0;p.vr=p.vr||0;p.f=R(0,TAU);p.vf=p.vf||R(5,13);p.w=R(0,TAU);list.push(p);p.srt=1;}
  function draw(p){
    const k=p.t/p.life,z=p.z;let a=k<.7?1:1-(k-.7)/.3;
    if(p.k==='paper'){const c=Math.cos(p.f),sh=shade(p.c)[c>.45?0:c>-.35?1:2],co=Math.cos(p.r),si=Math.sin(p.r),s=z*D;
      cx.globalAlpha=a;cx.setTransform(co*s,si*s,-si*s*c,co*s*c,p.x*D,p.y*D);cx.fillStyle=sh;
      if(p.round){cx.beginPath();cx.arc(0,0,p.s*.55,0,TAU);cx.fill();}else cx.fillRect(-p.s/2,-p.s*.32,p.s,p.s*.64);}
    else if(p.k==='ribbon'){cx.globalAlpha=a;cx.setTransform(D,0,0,D,0,0);cx.lineWidth=p.s*z*.36;cx.lineCap='round';cx.lineJoin='round';const h=p.tr;if(h.length<4)return;
      const sh=shade(p.c);for(let q=0;q<2;q++){cx.strokeStyle=sh[q?0:2];cx.beginPath();for(let i=0;i<h.length;i+=2){const o=Math.sin(i*.55+p.f)*p.s*.7*z*(i/h.length+.25);const x=h[i]+o,y=h[i+1]-q*p.s*.12*z;i?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();if(!q)cx.lineWidth*=.62;}}
    else if(p.k==='spark'){a*=a;cx.globalCompositeOperation='lighter';cx.globalAlpha=a;const v=Math.hypot(p.vx,p.vy)||1,l=Math.min(34,v*.035)*z+p.s,an=Math.atan2(p.vy,p.vx);
      cx.setTransform(Math.cos(an)*D,Math.sin(an)*D,-Math.sin(an)*D,Math.cos(an)*D,p.x*D,p.y*D);cx.drawImage(glow(p.c),-l,-p.s*z,l*1.6,p.s*2*z);cx.drawImage(glow('#ffffff'),-l*.3,-p.s*.45*z,l*.7,p.s*.9*z);cx.globalCompositeOperation='source-over';}
    else if(p.k==='smoke'||p.k==='glow'){const e=1-Math.pow(1-k,3),s=(p.s+(p.to-p.s)*e)*z;cx.globalAlpha=p.a*(1-k)*(1-k);cx.setTransform(D,0,0,D,p.x*D,p.y*D);if(p.k==='glow')cx.globalCompositeOperation='lighter';
      cx.drawImage(glow(p.c),-s,-s,s*2,s*2);cx.globalCompositeOperation='source-over';}
    else if(p.k==='ring'){const e=1-Math.pow(1-k,3);cx.globalAlpha=(1-k)*p.a;cx.setTransform(D,0,0,D,p.x*D,p.y*D);cx.strokeStyle=p.c;cx.lineWidth=Math.max(.5,p.s*(1-e));cx.beginPath();cx.ellipse(0,0,p.to*e,p.to*e*(p.flat||1),0,0,TAU);cx.stroke();}
    else if(p.k==='pic'){const s=sprite(p.e),im=s.im||s.t;if(!im)return;const c=p.coin?Math.cos(p.f*.6):1,w=p.s*z,co=Math.cos(p.r),si=Math.sin(p.r);
      cx.globalAlpha=a;cx.setTransform(co*D*c,si*D*c,-si*D,co*D,p.x*D,p.y*D);cx.drawImage(im,-w/2,-w/2,w,w);}
  }
  function tick(now){
    const dt=Math.min(.034,Math.max(.001,(now-last)/1000));last=now;
    cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.clearRect(0,0,cv.width,cv.height);
    if(list.some(p=>p.srt)){list.sort((a,b)=>(a.o||0)-(b.o||0)||a.z-b.z);list.forEach(p=>{p.srt=0;});}
    let n=0;
    for(let i=0;i<list.length;i++){const p=list[i];
      if(p.wait>0){p.wait-=dt;list[n++]=p;continue;}
      p.t+=dt;if(p.t>=p.life||p.y>H+60)continue;
      const dr=Math.exp(-(p.drag||0)*dt);p.vx*=dr;p.vy=p.vy*dr+(p.g||0)*dt;
      p.f+=p.vf*dt;p.w+=dt*3.2;p.r+=p.vr*dt;
      p.x+=((p.vx||0)+(p.sway?Math.sin(p.w)*p.sway:0))*p.z*dt;p.y+=(p.vy||0)*p.z*dt;
      if(p.tr){p.tr.unshift(p.x,p.y);if(p.tr.length>44)p.tr.length=44;}
      draw(p);list[n++]=p;}
    list.length=n;
    if(n)raf=requestAnimationFrame(tick);else{raf=0;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cv.style.display='none';}
  }
  const go=()=>{if(!RM.matches)ready();};
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  /* fan(x,y,{n,cols,pics,up,spread,pow}) — pieces thrown from one point; up is the direction in degrees (-90 = up) */
  function fan(x,y,o){o=o||{};const n=o.n||24,cols=o.cols||GOLD;
    for(let i=0;i<n;i++){const a=((o.up==null?-90:o.up)+R(-.5,.5)*(o.spread==null?110:o.spread))*Math.PI/180,v=R(.35,1)*(o.pow||620);
      const b={x:x+R(-6,6),y:y+R(-6,6),vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g||620,drag:R(1.5,2.4),sway:R(10,46),r:R(0,TAU),vr:R(-5,5),life:R(1.5,2.5)*(o.life||1),wait:o.wait?R(0,o.wait):0};
      if(o.pics&&o.pics.length&&Math.random()<(o.picRate||.3)){const e=pick(o.pics);add(Object.assign(b,{k:'pic',e,s:R(17,26),coin:e===COIN(),vr:R(-2.4,2.4),drag:1.7}));}
      else if(o.ribbons&&i<o.ribbons)add(Object.assign(b,{k:'ribbon',c:pick(cols),s:R(8,12),tr:[],drag:2.2,g:430,life:b.life+.5}));
      else add(Object.assign(b,{k:'paper',c:pick(cols),s:R(7,13),round:Math.random()<.22}));}
    go();}
  function sparks(x,y,o){o=o||{};for(let i=0;i<(o.n||18);i++){const a=o.up==null?R(0,TAU):(o.up+R(-.5,.5)*(o.spread||90))*Math.PI/180,v=R(.25,1)*(o.pow||520);
      add({k:'spark',o:2,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g==null?380:o.g,drag:3.2,s:R(2.5,5.5),c:pick(o.cols||['#ffd873','#ecb83a','#ffb347']),life:R(.35,.85)*(o.life||1)});}go();}
  function smoke(x,y,o){o=o||{};for(let i=0;i<(o.n||10);i++){const a=R(0,TAU),v=R(20,150);add({k:'smoke',o:-1,x:x+R(-14,14),y:y+R(-8,8),vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-24,drag:2.4,s:R(10,20),to:R(46,96)*(o.size||1),a:o.a||.34,c:o.c||'#ffffff',life:R(.7,1.4)});}go();}
  function ring(x,y,o){o=o||{};add({k:'ring',o:1,z:1,x,y,s:o.w||9,to:o.to||110,flat:o.flat,a:o.a||.85,c:o.c||'#ffd873',life:o.life||.5});go();}
  function flash(x,y,o){o=o||{};add({k:'glow',o:3,z:1,x,y,s:o.s||30,to:o.to||170,a:1,c:o.c||'#fff1c4',life:o.life||.38});go();}
  const GOLD=['#ecb83a','#ffd873','#fff3d6','#1c2670','#3c4bc0'];
  const COIN=()=>typeof LEMUR_COIN!=='undefined'?LEMUR_COIN:'';
  return {fan,sparks,smoke,ring,flash,GOLD,COIN,sprite,get still(){return RM.matches;},get busy(){return list.length;}};
})();

/* ---------- helpers ---------- */
const MT_OUT='cubic-bezier(.16,1,.3,1)',MT_SPRING='cubic-bezier(.3,1.45,.45,1)',MT_IO='cubic-bezier(.6,0,.3,1)';
function mtAnim(el,kf,o){if(!el||!el.animate||FX.still)return null;try{return el.animate(kf,Object.assign({duration:400,easing:MT_OUT,fill:'backwards'},o));}catch(e){return null;}}
const mtMid=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r];};
const mtBiz=()=>document.body.classList.contains('biz')||document.body.classList.contains('biz-page');
/* where the last tap was, so rewards come out of the thing that was tapped */
const MT_TAP={x:0,y:0,t:-1e9,rect:null};
addEventListener('pointerdown',e=>{MT_TAP.x=e.clientX;MT_TAP.y=e.clientY;MT_TAP.t=performance.now();
  const p=e.target.closest&&e.target.closest('.unscramble-tile,.tile,.wordbank-word');MT_TAP.rect=p&&!p.classList.contains('built')?p.getBoundingClientRect():null;},{capture:true,passive:true});
const mtTapped=ms=>performance.now()-MT_TAP.t<(ms||900);

/* staged entrance: each piece rises and settles a moment after the one before. Uses translate/scale/opacity,
   so a piece that has its own transform keeps it. */
function mtStage(els,o){o=o||{};const step=o.step==null?38:o.step,vh=innerHeight+80;let k=0;
  els.forEach(el=>{if(!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();if(!r.width||r.top>vh||r.bottom<-80)return;
    mtAnim(el,[{opacity:0,translate:`${o.x||0}px ${o.y==null?18:o.y}px`,scale:String(o.s||.97)},{opacity:1,offset:.55},{opacity:1,translate:'0px 0px',scale:'1'}],{duration:o.ms||520,delay:(o.delay||0)+Math.min(k++,o.max||12)*step});});}

/* ---------- celebrations ---------- */
(function(){
  const PLAIN=['⏰🥣🚌⚽🌙✨','✦·✧'],XMAS=['#c8102e','#1f7a47','#ffd873','#ffffff','#ecb83a'],KID=['#ecb83a','#ffd873','#ff6b8b','#3fa7ff','#4fc47a','#fff3d6'],ADULT=['#ecb83a','#ffd873','#fff3d6','#c99a2e'];
  let small=false;
  burstConfetti=function(){
    if(FX.still||mtBiz())return;
    const adult=document.body.classList.contains('adult'),key=typeof CONFETTI!=='undefined'?CONFETTI.join(''):'',plain=PLAIN.includes(key)||!key;
    const cols=document.body.classList.contains('xmas-lesson')?XMAS:adult?ADULT:KID,pics=plain?(adult?[]:[FX.COIN()]):CONFETTI.slice();
    if(small){
      const p=document.getElementById('panel'),r=p&&p.getBoundingClientRect(),t=mtTapped();
      const x=t?MT_TAP.x:r?r.left+r.width/2:innerWidth/2,y=t?MT_TAP.y:innerHeight*.45;
      FX.ring(x,y,{to:adult?46:62,w:5});FX.sparks(x,y,{n:adult?8:12,pow:380});
      FX.fan(x,y,{n:adult?12:22,cols,pics,picRate:plain?.16:.4,pow:adult?430:540,spread:130,life:.75});return;}
    /* a big moment: two cannons from the bottom corners */
    const n=Math.round((adult?34:58)*(innerWidth<600?.75:1)),pow=Math.min(1650,900+innerHeight*.8);
    FX.fan(-10,innerHeight*.94,{n,cols,pics,picRate:plain?.14:.4,up:-62,spread:36,pow,ribbons:adult?3:7,wait:.14,life:1.5});
    FX.fan(innerWidth+10,innerHeight*.94,{n,cols,pics,picRate:plain?.14:.4,up:-118,spread:36,pow,ribbons:adult?3:7,wait:.14,life:1.5});
  };
  /* keep the pieces bought in the shop (shop2.js swaps CONFETTI around the call) */
  const _bc=burstConfetti;burstConfetti=function(){let f=null;try{f=_FX_PREVIEW||(W().eq.fx&&SHOP_BY[W().eq.fx]);}catch(e){}
    if(!f||!f.fx)return _bc();const keep=CONFETTI.slice();CONFETTI.splice(0,CONFETTI.length,...f.fx);try{return _bc();}finally{CONFETTI.splice(0,CONFETTI.length,...keep);}};
  const _as=addScore;addScore=function(){small=true;try{return _as.apply(this,arguments);}finally{small=false;}};
})();
/* the coin flies in an arc from the right answer to the points, turning as it goes */
flyLemurToScore=function(hud){
  if(!hud||FX.still)return;const [ex,ey,hr]=mtMid(hud);if(!hr.width)return;
  const p=document.getElementById('panel'),pr=p&&p.getBoundingClientRect(),t=mtTapped();
  const sx=t?MT_TAP.x:pr?pr.left+pr.width/2:innerWidth/2,sy=t?MT_TAP.y:innerHeight*.45;
  const el=document.createElement('img');el.src=LEMUR_COIN;el.alt='';el.className='score-fly mt-coin';el.style.left=sx+'px';el.style.top=sy+'px';document.body.appendChild(el);
  const mx=(ex-sx)*.35+(ex>sx?-60:60),my=Math.min(-90,(ey-sy)*.2-120),kf=[],N=16;
  for(let i=0;i<=N;i++){const u=i/N,v=u*u*(3-2*u),x=2*(1-v)*v*mx+v*v*(ex-sx),y=2*(1-v)*v*my+v*v*(ey-sy),s=u<.25?.4+u*3.4:1.25-(u-.25)*.95;
    kf.push({transform:`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)}) rotateY(${Math.round(u*720)}deg)`,opacity:u<.08?u*12:1});}
  const a=mtAnim(el,kf,{duration:600,easing:'linear',fill:'both'});
  const end=()=>{el.remove();FX.sparks(ex,ey,{n:9,pow:240});};if(a)a.onfinish=end;else el.remove();
};
/* progress bar: slides instead of being re-laid-out, with a light that runs along it */
(function(){const _u=updateXpBar;let lastP=-1;updateXpBar=function(){const r=_u.apply(this,arguments),f=document.getElementById('xpBarFill');if(!f)return r;
  const p=parseFloat(f.style.width)||0;f.style.width='100%';f.style.transform=`translate3d(${p-100}%,0,0)`;
  if(lastP>=0&&p>lastP){f.classList.remove('run');void f.offsetWidth;f.classList.add('run');}lastP=p;return r;};})();

/* ---------- the lesson panel ---------- */
(function(){
  const P=()=>document.getElementById('panel');
  const PIECES='.opts .opt,.match-item,.memory-card,.flash,.xg-opt,.ad-door,.tr-ball,.gf-c,.so-sack,.unscramble-tile,.wordbank-word,.tile:not(.built),.chip,.mole-hole,.pic-card,.tf-card,.gap-card,.opinion-card,.duel-p,.wordle-row,.wordle-kb-row';
  const DONE='.match-item.matched,.unscramble-slot.filled,.tile.built,.opt.correct,.chip.right,.xg-opt.wrong,.memory-card.matched,.badge-pill';
  let sig='',step=-2,dir=1,mm=null,wd=null,seen=new Set();
  const names=p=>{const m={},s=new Set();p.querySelectorAll(DONE).forEach(e=>{const k=e.className+'|'+e.textContent;m[k]=(m[k]||0)+1;s.add(k+'#'+m[k]);e._mk=k+'#'+m[k];});return s;};
  const _sp=setPanel;setPanel=function(h){
    const p=P(),from=MT_TAP.rect&&mtTapped(500)?MT_TAP.rect:null,wasFilled=p?p.querySelectorAll('.unscramble-slot.filled,.tile.built').length:0;
    if(p)seen=names(p);
    const r=_sp.apply(this,arguments);
    try{after(p,from,wasFilled);}catch(e){}
    return r;};
  function after(p,from,wasFilled){
    if(!p||FX.still)return;
    const cur=typeof current!=='undefined'?current:0,q=p.querySelector('.sub'),h2=p.querySelector('h2.title,h1');
    const s=cur+'|'+(h2?h2.textContent:'')+'|'+(q?q.textContent:'')+'|'+((p.querySelector('.mole-question,.balloon-target,.ad-qt,.tr-qt,.xg-bar')||{}).textContent||'');
    const newStep=cur!==step,newQ=s!==sig;sig=s;
    if(newStep){dir=cur>=step?1:-1;step=cur;mm=wd=null;}
    /* things that were already right do not jump again on every redraw */
    if(!newStep){names(p);p.querySelectorAll(DONE).forEach(e=>{if(seen.has(e._mk))e.style.animation='none';});}
    if(mtBiz()){if(newStep)mtAnim(p,[{opacity:0,translate:'0px 10px'},{opacity:1,translate:'0px 0px'}],{duration:300});return;}
    const pieces=[...p.querySelectorAll(PIECES)].filter(e=>!e.parentElement.closest(PIECES));
    if(newStep){
      mtAnim(p,[{opacity:0,translate:`${dir*26}px 0px`,scale:'.985'},{opacity:1,translate:'0px 0px',scale:'1'}],{duration:420});
      const kids=[...p.children].filter(c=>!pieces.length||!c.matches('.opts,.card-grid,.memory-grid'));
      mtStage(kids,{x:dir*14,y:14,step:45,delay:40,max:9});mtStage(pieces,{y:16,s:.93,step:26,delay:150,max:16});
      if(p.querySelector('.certif'))finale(p);
    }else if(newQ){
      mtStage(p.querySelectorAll('.balloon-target,.mole-question,.fc-card,.sp-card,.ad-q,.tr-qt,.so-gift'),{y:-10,s:.9,ms:460});
      mtStage(pieces.filter(e=>!e.matches('.ad-door,.so-sack,.wordle-row,.wordle-kb-row')),{y:14,s:.93,step:24,max:14,ms:440});
    }
    /* a tapped tile glides into its place */
    if(!newStep&&from){const f=[...p.querySelectorAll('.unscramble-slot.filled,.tile.built')];
      if(f.length>wasFilled){const el=f[f.length-1],b=el.getBoundingClientRect(),dx=from.left+from.width/2-b.left-b.width/2,dy=from.top+from.height/2-b.top-b.height/2;
        el.style.animation='none';mtAnim(el,[{translate:`${dx}px ${dy}px`,scale:'1.04'},{translate:`${dx*.35}px ${dy*.35-16}px`,scale:'1.2',offset:.5},{translate:'0px 0px',scale:'1'}],{duration:360,easing:MT_IO});}
      MT_TAP.rect=null;}
    memory(p);wordle(p);
  }
  /* memory: cards turn over in 3D, both ways */
  function memory(p){const g=[...p.querySelectorAll('.memory-card')];if(!g.length||typeof MM==='undefined'){mm=null;return;}
    const now=g.map(c=>c.classList.contains('flipped'));
    if(mm&&mm.cards===MM.cards)g.forEach((c,i)=>{if(now[i]===mm.now[i])return;const a=now[i]?0:180,b=180-a,inn=c.querySelector('.memory-inner');
      mtAnim(inn,[{transform:`rotateY(${a}deg) translateZ(0)`},{transform:`rotateY(${(a+b)/2}deg) scale(1.12)`,offset:.45},{transform:`rotateY(${b}deg) scale(1)`}],{duration:460,easing:MT_IO});});
    if(mm&&mm.cards===MM.cards)g.forEach((c,i)=>{if(c.classList.contains('matched')&&!mm.done[i])mtAnim(c,[{scale:'1'},{scale:'1.14',offset:.4},{scale:'1'}],{duration:520,delay:300,easing:'ease-in-out'});});
    mm={cards:MM.cards,now,done:g.map(c=>c.classList.contains('matched'))};}
  /* Wordle: the row turns over letter by letter */
  function wordle(p){const rows=p.querySelectorAll('.wordle-row');if(!rows.length||typeof WD==='undefined'){wd=null;return;}
    const n=WD.guesses.length,len=WD.current.length;
    if(wd&&wd.word===WD.word){
      if(n>wd.n){[...rows[n-1].children].forEach((c,i)=>{const s=getComputedStyle(c),bg=s.backgroundColor,co=s.color,bo=s.borderTopColor,o={backgroundColor:'#fff',color:'#050a30',borderColor:'#1c2670'};
          mtAnim(c,[Object.assign({transform:'perspective(300px) rotateX(0deg)'},o),Object.assign({transform:'perspective(300px) rotateX(-90deg)',offset:.5},o),{transform:'perspective(300px) rotateX(-90deg)',backgroundColor:bg,color:co,borderColor:bo,offset:.501},{transform:'perspective(300px) rotateX(0deg)',backgroundColor:bg,color:co,borderColor:bo}],{duration:460,delay:i*110,easing:'ease-in-out'});});
        if(WD.won)[...rows[n-1].children].forEach((c,i)=>mtAnim(c,[{translate:'0px 0px'},{translate:'0px -14px',offset:.4},{translate:'0px 0px'}],{duration:480,delay:700+i*80,easing:'ease-in-out',fill:'none'}));}
      else if(len>wd.len&&rows[n]&&rows[n].children[len-1])mtAnim(rows[n].children[len-1],[{scale:'.7'},{scale:'1.14',offset:.5},{scale:'1'}],{duration:220});}
    wd={word:WD.word,n,len};}
  /* the end of a lesson: medal, then the coins drop in one by one */
  function finale(p){const cs=[...p.querySelectorAll('.star-row .star-lemur')],adult=document.body.classList.contains('adult');
    mtAnim(p.querySelector('.medal'),[{opacity:0,transform:'scale(.2) rotate(-40deg)'},{opacity:1,transform:'scale(1.18) rotate(8deg)',offset:.55},{transform:'scale(.96) rotate(-3deg)',offset:.78},{opacity:1,transform:'none'}],{duration:900,delay:120,easing:'ease-out'});
    cs.forEach((c,i)=>{const dim=c.classList.contains('dim'),d=620+i*230;
      if(dim){mtAnim(c,[{opacity:0},{opacity:.5}],{duration:300,delay:d,fill:'backwards'});return;}
      mtAnim(c,[{opacity:0,transform:'translateY(-70px) scale(2.1) rotateY(0deg)'},{opacity:1,transform:'translateY(4px) scale(.9) rotateY(540deg)',offset:.62},{transform:'translateY(-7px) scale(1.08) rotateY(720deg)',offset:.8},{opacity:1,transform:'none'}],{duration:640,delay:d,easing:'ease-in'});
      setTimeout(()=>{if(!c.isConnected)return;const [x,y]=mtMid(c);FX.sparks(x,y,{n:adult?8:16,pow:330});FX.ring(x,y,{to:38,w:4});},d+400);});}
})();
/* flashcards lift off the table as they turn */
document.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('.flash');if(f)mtAnim(f,[{translate:'0px 0px',scale:'1'},{translate:'0px -12px',scale:'1.06',offset:.4},{translate:'0px 0px',scale:'1'}],{duration:620,easing:'ease-in-out',fill:'none'});});

/* ---------- pages of the course: the visible blocks come in one after another ---------- */
window.mtPage=function(m){if(!m||FX.still||mtBiz())return;let k=[...m.children].filter(e=>e.offsetWidth);let g=0;
  while(k.length&&k.length<3&&g++<3)k=k.flatMap(e=>e.children.length?[...e.children]:[e]).filter(e=>e.offsetWidth);
  mtStage(k.filter(e=>getComputedStyle(e).position!=='fixed'),{y:16,s:.985,step:42,max:9,ms:560});};

/* ---------- balloons, whack-a-Leo, wheel ---------- */
(function(){
  if(typeof bpPick==='function'){const _b=bpPick;bpPick=function(i,el){const was=el&&(el.classList.contains('pop-correct')||el.classList.contains('pop-wrong'));const c=el&&el.style.getPropertyValue('--c').trim(),m=el&&mtMid(el);
    const r=_b.apply(this,arguments);
    if(el&&!was&&m){const good=el.classList.contains('pop-correct');if(good||el.classList.contains('pop-wrong')){const col=/^#[0-9a-f]{6}$/i.test(c)?c:'#ecb83a';
      FX.ring(m[0],m[1],{to:78,w:7,c:good?'#ffd873':'#ffffff'});FX.fan(m[0],m[1],{n:good?20:12,cols:[col,col,'#ffffff'],spread:360,pow:460,g:900,life:.55});
      if(good)mtAnim(document.querySelector('.balloon-target'),[{scale:'1',rotate:'0deg'},{scale:'1.28',rotate:'-6deg',offset:.35},{scale:'.95',rotate:'3deg',offset:.7},{scale:'1',rotate:'0deg'}],{duration:560,easing:'ease-in-out'});}}
    return r;};}
  if(typeof wmPick==='function'){const _w=wmPick;wmPick=function(i,el){const had=el&&el.classList.contains('mole-correct')||el&&el.classList.contains('mole-wrong');const r=_w.apply(this,arguments);
    if(el&&!had){const [x,,b]=mtMid(el),y=b.top+18;if(el.classList.contains('mole-correct')){FX.ring(x,y,{to:80,w:8,flat:.5});FX.sparks(x,y,{n:20,up:-90,spread:170,pow:560});}else if(el.classList.contains('mole-wrong'))FX.smoke(x,b.top+b.height*.6,{n:7,c:'#c9a987',size:.7});}
    return r;};}
  if(typeof rFortuneWheel==='function'){const _r=rFortuneWheel;rFortuneWheel=function(){
    const bulbs=[...Array(20)].map((_,i)=>`<i style="--a:${i*18}deg" class="${i%2?'b':''}"></i>`).join('');
    return _r.apply(this,arguments).replace('<div class="wheel-hub">',`<div class="mt-rim" aria-hidden="true">${bulbs}</div><div class="wheel-hub">`);};}
  if(typeof spinWheel==='function'){const _s=spinWheel;spinWheel=function(){const was=FW.spinning,r=_s.apply(this,arguments);if(was||!FW.spinning||FX.still)return r;
    const svg=document.getElementById('wheelSvg'),pt=document.querySelector('.wheel-pointer'),box=document.querySelector('.wheel-pointer-box');if(!svg||!pt)return r;
    box.classList.add('spin');const st=360/FORTUNE_ITEMS.length;let seg=null,lastK=0;
    (function look(){if(!svg.isConnected)return;
      if(!FW.spinning){box.classList.remove('spin');const [x,y]=mtMid(pt);FX.ring(x,y+10,{to:70,w:6});FX.sparks(x,y+10,{n:16,up:90,spread:200,pow:360});return;}
      const m=new DOMMatrixReadOnly(getComputedStyle(svg).transform),a=(Math.atan2(m.b,m.a)*180/Math.PI+360)%360,s=Math.floor(a/st),now=performance.now();
      if(seg!==null&&s!==seg&&now-lastK>55){lastK=now;mtAnim(pt,[{rotate:'0deg'},{rotate:'-24deg',offset:.25},{rotate:'5deg',offset:.7},{rotate:'0deg'}],{duration:190,easing:'ease-out',fill:'none'});}
      seg=s;requestAnimationFrame(look);})();return r;};}
})();

/* ---------- chests: light and coins burst out of the lid, the prize lands with its own colour ---------- */
(function(){
  if(typeof chestWhoosh==='function'){const _w=chestWhoosh;chestWhoosh=function(){const b=document.getElementById('chBox');if(b&&b.getBoundingClientRect().width){const [x,y,r]=mtMid(b);const t=y-r.height*.12;
    FX.flash(x,t,{to:r.width*1.1});FX.ring(x,t,{to:r.width*.9,w:10,flat:.55});FX.sparks(x,t,{n:34,up:-90,spread:120,pow:820});FX.fan(x,t,{n:22,pics:[FX.COIN()],picRate:.55,cols:['#ffd873','#ecb83a','#fff3d6'],spread:75,pow:760,life:.8});}
    return _w.apply(this,arguments);};}
  if(typeof chestTick==='function'){const _t=chestTick;chestTick=function(){const k=document.querySelector('.ch-mark');if(k)mtAnim(k,[{scale:'1 1',opacity:1},{scale:'2 1.03',opacity:.8,offset:.3},{scale:'1 1',opacity:1}],{duration:150,easing:'ease-out',fill:'none'});return _t.apply(this,arguments);};}
  if(typeof _reveal==='function'){const _r=_reveal;_reveal=function(id,card){const r=_r.apply(this,arguments);if(card&&card.classList.contains('win')){const [x,y]=mtMid(card),q=RAR_ORDER.find(k=>card.classList.contains('q-'+k))||'c',c=RAR[q].col,n=RAR_ORDER.indexOf(q);
    FX.flash(x,y,{c,to:120+n*26});FX.ring(x,y,{c,to:120+n*22,w:9});FX.sparks(x,y,{n:14+n*9,cols:[c,'#ffffff'],pow:460+n*70});}return r;};}
})();
/* ---------- Leo grows up: a white-light copy instead of live filters (those made phones stutter) ---------- */
(function(){if(typeof leoGrowUp!=='function')return;const _g=leoGrowUp;leoGrowUp=function(){const r=_g.apply(this,arguments),el=document.getElementById('leoGrow');if(!el||el.classList.contains('lg-end'))return r;
  const o=el.querySelector('.lg-old'),n=el.querySelector('.lg-new'),mk=(im,c)=>{const d=document.createElement('div');d.className='lg-lit '+c;d.style.webkitMaskImage=d.style.maskImage=`url("${im.src}")`;im.after(d);};
  mk(o,'a');mk(n,'b');
  setTimeout(()=>{if(!el.isConnected||el.classList.contains('lg-end'))return;const [x,y,b]=mtMid(el.querySelector('.lg-stage'));FX.flash(x,y,{to:b.width*.9,life:.6});FX.sparks(x,y,{n:46,pow:980,life:1.5});FX.fan(x,y,{n:46,spread:360,pow:900,cols:['#ffd873','#ecb83a','#ffffff','#3c4bc0'],ribbons:6,life:1.2});},1560);
  return r;};})();
