/* =====================================================================
   CHRISTMAS GAMES — used by the Christmas bonus lessons (units_zz_xmas.js)
   and by the Christmas standalone lessons (branch claude/project-thread-ntnwbe)
   "advent"  — Advent calendar: tap a door, answer, the door opens
   "tree"    — Decorate the tree: every right answer hangs a bauble, the star lights at the end
   "gifts"   — What's in the present? Clues one by one, fewer clues = more points
   "sort"    — Santa's sacks: put every present (word / sentence) in the right sack
   "cracker" — Christmas crackers: pull, read the joke, choose the punchline, learn the wordplay
   The final test can be untimed (zone flag untimed:true).
   ===================================================================== */
(function(){
const PX={};const pst=(i,init)=>PX[i]||(PX[i]=init());
const _olp=openLesson;openLesson=function(){for(const k in PX)delete PX[k];return _olp.apply(this,arguments);};
function rp(){const y=window.scrollY;setPanel(renderZone(current));try{emojify($('panel'));}catch(e){}window.scrollTo(0,y);}
const ok=()=>{try{sfxCorrect();}catch(e){try{sfx('ok');}catch(_){}}};
const miss=()=>{try{sfxWrong();}catch(e){}try{registerWrongAnswer();}catch(e){}};
const pts=n=>{try{addScore(n);}catch(e){}};
const say=t=>{try{speak(t);}catch(e){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const plain=s=>String(s).replace(/<[^>]+>/g,'');
const rnd=(k,a,b)=>{const x=Math.sin(k*9301+49297)*233280;return a+(x-Math.floor(x))*(b-a);};
const mix=(k,n)=>{const a=Array.from({length:n},(_,j)=>j);for(let j=n-1;j>0;j--){const r=Math.floor(rnd(k*31+j,0,j+1));[a[j],a[r]]=[a[r],a[j]];}return a;};
const head=(tag,z,sub)=>`${zoneTag(tag)}<h2 class="title">${z.title}</h2>${sub!==false&&z.sub?`<p class="sub">${z.sub}</p>`:''}`;
function finish(i,tag,okN,n,msg,extra){const z=zones[i],s=PX[i];if(!s.rec){s.rec=1;recordZoneStars(okN,n);}
  return `${head(tag,z,false)}${extra||''}<div class="xg-done"><div class="xg-big">🎉</div>${msg||`Right the first time: <b>${okN} / ${n}</b>`}</div><div class="xg-row"><button class="btn secondary" onclick="XG_again(${i})">🔁 Play again</button></div>${navRow(true)}`;}
window.XG_again=i=>{delete PX[i];rp();};
const optsHtml=(i,fn,opts,ord,wrong,extraCls)=>`<div class="xg-opts ${extraCls||''}">${ord.map(j=>`<button class="xg-opt${wrong&&wrong[j]?' wrong':''}" ${wrong&&wrong[j]?'disabled':''} onclick="${fn}(${i},${j})">${opts[j]}</button>`).join('')}</div>`;

/* ---------- advent calendar ---------- */
function adRender(i){const z=zones[i],D=z.doors,n=D.length,s=pst(i,()=>({open:{},cur:null,miss:{},wrong:{},ok:0,ord:{}}));
  const opened=Object.keys(s.open).length;
  if(opened>=n)return finish(i,'ADVENT CALENDAR',s.ok,n,`You opened all ${n} doors! 🎄<br>Right the first time: <b>${s.ok} / ${n}</b>`,adGrid(i,true));
  let q='';
  if(s.cur==null)q=`<div class="ad-q idle">👆 Tap a door with a number. Answer the question and the door opens!</div>`;
  else{const d=D[s.cur],ord=s.ord[s.cur]||(s.ord[s.cur]=shuffle(d.opts.map((_,j)=>j)));
    q=`<div class="ad-q"><span class="ad-day">${s.cur+1}</span><div class="ad-qt">${d.q}${d.say?` <button class="xg-say" onclick="AD_say(${i})">🔊</button>`:''}</div>${optsHtml(i,'AD_pick',d.opts,ord,s.wrong[s.cur],d.opts.join('').length>60?'':'row')}</div>`;}
  return `${head('ADVENT CALENDAR',z)}<div class="xg-bar"><span>🚪 ${opened} / ${n} doors open</span></div>${q}${adGrid(i,false)}${navRow(true)}`;}
function adGrid(i,all){const z=zones[i],D=z.doors,n=D.length,s=PX[i],ord=mix(n+7,n);
  return `<div class="ad-cal">${ord.map(d=>{const o=s.open[d]||all;return `<button class="ad-door${o?' open':''}${s.fresh===d?' fresh':''}${s.cur===d&&!o?' cur':''}" ${o?'disabled':''} onclick="AD_open(${i},${d})" style="--r:${rnd(d,-2.5,2.5).toFixed(1)}deg"><span class="ad-num">${d+1}</span>${o?`<span class="ad-pic">${D[d].pic||'⭐'}</span><small>${D[d].show||plain(D[d].opts[0])}</small>${s.fresh===d?`<i class="ad-leaf">${d+1}</i>`:''}`:''}</button>`;}).join('')}</div>`;}
window.AD_open=(i,d)=>{PX[i].cur=d;try{sfx('tap');}catch(e){}rp();};
window.AD_say=i=>{const s=PX[i];say(zones[i].doors[s.cur].say);};
window.AD_pick=(i,j)=>{const s=PX[i],d=s.cur,door=zones[i].doors[d];
  if(j===0){s.open[d]=1;s.fresh=d;setTimeout(()=>{const e=document.querySelector('.ad-door.fresh'),F=fx();if(e&&F){const [x,y]=mid(e);F.sparks(x,y,{n:16,pow:380});F.ring(x,y,{to:64,w:6});}},260);if(!s.miss[d]){s.ok++;pts(5);}ok();s.cur=null;say(door.speak||plain(door.opts[0]));}
  else{(s.wrong[d]=s.wrong[d]||{})[j]=1;s.miss[d]=1;miss();}rp();s.fresh=null;};

/* ---------- decorate the tree ---------- */
const TR_SLOTS=[[50,30],[41,42],[60,44],[33,56],[52,58],[68,57],[27,70],[43,72],[60,73],[75,71],[36,84],[66,85],[50,86],[22,83],[80,84],[50,46]];
const TR_COL=['#e63946','#ffd23f','#3fa7ff','#ff7ac6','#a26bff','#ff9f1c','#2ec4b6','#ffffff'];
function trTree(n,lit,fresh){let b='';for(let k=0;k<n;k++){const [x,y]=TR_SLOTS[k%TR_SLOTS.length],c=TR_COL[k%TR_COL.length];
    b+=`<g class="tr-b${!lit&&k===fresh?' new':''}" style="animation-delay:${k===fresh?0:-(k%5)*.6}s"><line x1="${x}" y1="${y-4}" x2="${x}" y2="${y-2.2}" stroke="#c9a227" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="3.2" fill="${c}" stroke="#00000033" stroke-width=".4"/><circle cx="${x}" cy="${y}" r="3.2" fill="url(#trSh)"/><circle cx="${x-1}" cy="${y-1}" r=".9" fill="#fff" opacity=".7"/></g>`;}
  let lights='';if(lit)for(let k=0;k<22;k++){const t=k/22;const y=26+t*62,w=6+t*30,x=50+Math.sin(k*2.3)*w;lights+=`<circle class="tr-l" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.1" fill="${['#fff6a8','#ff9aa5','#a8e6ff'][k%3]}" style="animation-delay:${(k%4)*.3}s"/>`;}
  return `<svg class="tr-svg" viewBox="0 0 100 104"><defs><radialGradient id="trSh" cx=".34" cy=".3" r=".8"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient><linearGradient id="trG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f9a5f"/><stop offset=".45" stop-color="#1f7a47"/><stop offset="1" stop-color="#0e4a2a"/></linearGradient></defs><rect x="45" y="90" width="10" height="10" rx="1.5" fill="#7a4a24"/>
  <path d="M50 14 L26 46 H37 L18 70 H31 L12 92 H88 L69 70 H82 L63 46 H74Z" fill="url(#trG)" stroke="#0f5530" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M50 14 L40 30 M50 14 L60 30 M30 52 Q50 60 70 52 M24 76 Q50 84 76 76" stroke="#2c9c5c" stroke-width="1.2" fill="none" opacity=".7"/>
  ${lights}${b}<path class="tr-star${lit?' on':''}" d="M50 2l3 6.3 6.9.8-5.1 4.7 1.4 6.8L50 17.2l-6.2 3.4 1.4-6.8-5.1-4.7 6.9-.8z" fill="${lit?'#ffd23f':'#d9d2b8'}" stroke="#b88a00" stroke-width=".8"/></svg>`;}
function trRender(i){const z=zones[i],I=z.items,n=I.length,s=pst(i,()=>({k:0,ok:0,miss:false,wrong:{},ord:{}}));
  if(s.k>=n)return finish(i,'DECORATE THE TREE',s.ok,n,`The tree is ready — the star is shining! ⭐<br>Right the first time: <b>${s.ok} / ${n}</b>`,`<div class="tr-wrap done">${trTree(n,true)}</div>`);
  const it=I[s.k],ord=s.ord[s.k]||(s.ord[s.k]=shuffle(it.opts.map((_,j)=>j)));
  return `${head('DECORATE THE TREE',z)}<div class="tr-wrap"><div class="tr-side">${trTree(s.k,false,s.fresh)}<div class="xg-bar"><span>🎄 ${s.k} / ${n} baubles</span></div></div>
  <div class="tr-q"><div class="tr-qt">${it.q}${it.say?` <button class="xg-say" onclick="TR_say(${i})">🔊</button>`:''}</div>
  <div class="tr-balls">${ord.map((j,k)=>`<button class="tr-ball${s.wrong[j]?' wrong':''}" ${s.wrong[j]?'disabled':''} style="--c:${TR_COL[(j+s.k)%TR_COL.length]}" onclick="TR_pick(${i},${j})"><i></i><span>${it.opts[j]}</span></button>`).join('')}</div>
  <p class="xg-msg">${s.msg||''}</p></div></div>${navRow(true)}`;}
window.TR_say=i=>say(zones[i].items[PX[i].k].say);
window.TR_pick=(i,j)=>{const s=PX[i],it=zones[i].items[s.k];
  if(j===0){if(!s.miss){s.ok++;pts(5);}ok();if(it.speak!==false)say(it.speak||plain(it.full||it.opts[0]));s.fresh=s.k;s.k++;s.miss=false;s.wrong={};s.msg=it.why?`✅ ${it.why}`:'';}
  else{s.wrong[j]=1;s.miss=true;miss();s.msg='❌ Try another bauble!';}rp();if(s.fresh!=null){s.fresh=null;setTimeout(()=>{const e=document.querySelector('.tr-b.new'),F=fx();if(e&&F){const [x,y]=mid(e);F.sparks(x,y,{n:12,pow:260});F.ring(x,y,{to:34,w:4});}},430);}};

/* ---------- what's in the present? ---------- */
function gfRender(i){const z=zones[i],R=z.rounds,n=R.length,s=pst(i,()=>({k:0,c:1,score:0,wrong:{},got:false}));
  const max=n*3;
  if(s.k>=n){const okN=Math.round(s.score/3);return finish(i,"WHAT'S IN THE PRESENT?",okN,n,`Presents opened: <b>${n}</b> · points: <b>${s.score} / ${max}</b> 🎁`);}
  const r=R[s.k],C=z.choices;
  const clues=r.clues.slice(0,s.got?r.clues.length:s.c).map((c,k)=>`<li><b>${k+1}</b> ${c}</li>`).join('');
  const ans=C.find(c=>c[0]===r.a)||[r.a,'🎁'];
  return `${head("WHAT'S IN THE PRESENT?",z)}<div class="xg-bar"><span>🎁 ${s.k+1} / ${n}</span><span>⭐ ${s.score} points</span></div>
  <div class="gf-top"><div class="gf-box${s.got?' open':''}">${s.got?`<span class="gf-ray"></span><span class="gf-in">${ans[1]}</span><span class="gf-body"></span><span class="gf-lid"></span><span class="gf-bow">🎀</span>`:'<span class="gf-lid"></span><span class="gf-body"></span><span class="gf-bow">🎀</span>'}</div>
  <div class="gf-clues"><ol>${clues}</ol>${s.got?`<div class="gf-yes">✅ It's ${z.article===false?'':(/^[aeiou]/i.test(r.a)?'an ':'a ')}<b>${r.a}</b>! ${s.pts?`+${s.pts} ⭐`:''}</div>`:`<div class="gf-hint">${s.c<r.clues.length?`Guess now for <b>${4-s.c}</b> ⭐ — or wrong guess = next clue`:'Last clue! 1 ⭐'}</div>`}</div></div>
  ${s.got?`<div class="xg-row"><button class="btn btn-gold" onclick="GF_next(${i})">${s.k+1<n?'Next present →':'Finish ✔'}</button></div>`:
  `<div class="gf-ch">${C.map((c,j)=>`<button class="gf-c${s.wrong[j]?' wrong':''}" ${s.wrong[j]?'disabled':''} onclick="GF_pick(${i},${j})"><span>${c[1]}</span><b>${c[0]}</b></button>`).join('')}</div>`}
  ${navRow(true)}`;}
window.GF_pick=(i,j)=>{const z=zones[i],s=PX[i],r=z.rounds[s.k];
  if(z.choices[j][0]===r.a){s.got=true;s.pts=Math.max(1,4-s.c);s.score+=s.pts;pts(s.pts*2);ok();say((z.article===false?'':(/^[aeiou]/i.test(r.a)?'It\'s an ':'It\'s a '))+r.a+'!');setTimeout(()=>{const e=document.querySelector('.gf-box.open'),F=fx();if(e&&F){const [x,y,b]=mid(e);F.flash(x,y,{to:120});F.sparks(x,y,{n:24,up:-90,spread:120,pow:640});F.fan(x,y,{n:22,cols:['#c8102e','#1f7a47','#ffd873','#ffffff'],pow:620,ribbons:4,spread:90,life:.8});}},180);}
  else{s.wrong[j]=1;miss();if(s.c<r.clues.length)s.c++;}rp();};
window.GF_next=i=>{const s=PX[i];s.k++;s.c=1;s.wrong={};s.got=false;s.pts=0;rp();};

/* ---------- Santa's sacks ---------- */
function soRender(i){const z=zones[i],I=z.items,n=I.length,s=pst(i,()=>({k:0,ok:0,miss:false,cnt:{},ord:shuffle(I.map((_,j)=>j)),msg:''}));
  const sacks=b=>`<div class="so-sacks">${z.bins.map((b,j)=>`<button class="so-sack${s.bad===j?' wrong':''}" ${s.k>=n?'disabled':''} onclick="SO_pick(${i},${j})"><span class="so-e">${b.e}</span><b>${partName(b.n)}</b><small>${s.cnt[j]||0} inside</small></button>`).join('')}</div>`;
  if(s.k>=n)return finish(i,"SANTA'S SACKS",s.ok,n,`Every present is in the right sack! 🛷<br>Right the first time: <b>${s.ok} / ${n}</b>`,sacks());
  const it=I[s.ord[s.k]];
  return `${head("SANTA'S SACKS",z)}<div class="xg-bar"><span>🎁 ${s.k+1} / ${n}</span></div>
  <div class="so-belt"><div class="so-gift" style="--h:${Math.round(rnd(s.k,0,360))}"><span class="so-tag">${it[0]}</span>${z.say?`<button class="xg-say" onclick="SO_say(${i})">🔊</button>`:''}</div></div>
  <p class="xg-msg">${s.msg}</p>${sacks()}${navRow(true)}`;}
window.SO_say=i=>{const s=PX[i];say(plain(zones[i].items[s.ord[s.k]][0]));};
window.SO_pick=(i,j)=>{const z=zones[i],s=PX[i],it=z.items[s.ord[s.k]];
  const gift=document.querySelector('.so-gift'),sack=document.querySelectorAll('.so-sack')[j],hit=it[1]===j;let fly=null;if(hit&&gift&&sack&&!still()){const g=gift.getBoundingClientRect(),[tx,,b]=mid(sack);fly={el:gift.cloneNode(true),g,dx:tx-g.left-g.width/2,dy:b.top+16-g.top-g.height/2};}
  if(it[1]===j){if(!s.miss){s.ok++;pts(3);}s.cnt[j]=(s.cnt[j]||0)+1;s.k++;s.miss=false;s.bad=null;s.msg=it[2]?`✅ ${it[2]}`:'';ok();}
  else{s.miss=true;s.bad=j;s.msg=`❌ Not in “${partName(z.bins[j].n)}”. Try again!`;miss();}rp();
  if(fly){const e=fly.el;e.style.cssText+=`;position:fixed;left:${fly.g.left}px;top:${fly.g.top}px;width:${fly.g.width}px;height:${fly.g.height}px;max-width:none;margin:0;z-index:90;animation:none;pointer-events:none`;document.body.appendChild(e);
    const a=e.animate([{transform:'none',easing:'cubic-bezier(.2,.7,.5,1)'},{transform:`translate(${fly.dx*.45}px,${Math.min(fly.dy*.2,0)-70}px) rotate(-9deg) scale(.7)`,offset:.45,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:`translate(${fly.dx}px,${fly.dy}px) rotate(12deg) scale(.18)`}],{duration:520,fill:'both'});
    a.onfinish=()=>{e.remove();const k=document.querySelectorAll('.so-sack')[j],F=fx();if(!k)return;k.animate([{transform:'none'},{transform:'scale(1.08,.88)',offset:.25},{transform:'translateY(-7px) scale(.96,1.07)',offset:.55},{transform:'none'}],{duration:460,easing:'ease-in-out'});if(F){const [x,,b]=mid(k);F.sparks(x,b.top+14,{n:12,up:-90,spread:110,pow:380});}};}};

/* ---------- Christmas crackers ----------
   Drawn as two real halves (rounded card tube, foil bands, pleated crepe ends) that only meet in the middle, so the
   bang can tear them apart. crPlay() is the pull: mittens grab both ends, the paper stretches, BANG, the halves are
   thrown back, the paper crown flies up, turns over and lands, and the joke opens like a rolled-up slip. */
const CR_PAL=[['#e23346','#a50d24','#ff8791','#5e0413'],['#1f8f55','#0d5a33','#74d6a0','#063019'],['#3550c8','#1a2a86','#93a9ff','#0b1450'],['#8b3fc0','#561c86','#d09bf5','#2d0a4c'],['#e07a1f','#a24c08','#ffc083','#582603']];
const CR_ZIG=[[280,56],[271,66],[288,76],[273,87],[290,98],[272,108],[287,119],[274,130],[284,140],[280,144]];
function crHalf(side,k){const c=CR_PAL[k%CR_PAL.length],L=side==='l',id='cr'+side+k,m=x=>L?x:560-x,X=(...a)=>a.map((v,j)=>j%2?v:m(v));
  const zig=L?CR_ZIG:CR_ZIG.slice();const far=L?178:382;
  const barrel=`M${zig.map(p=>p.join(' ')).join(' L')} L${far} 144 Q${L?far-9:far+9} 100 ${far} 56 Z`;
  /* pleats of the paper end: a fan from the tied neck to a zigzag edge */
  const N=9;let fan='',edge=[];for(let i=0;i<=N;i++){const t=i/N;edge.push([62-(i%2?0:13)+Math.pow(Math.abs(t-.5)*2,2)*10,38+t*124]);}
  for(let i=0;i<N;i++){const y0=88+i/N*24,y1=88+(i+1)/N*24,f=(i+.5)/N,sh=i%2?.0:.26,li=f<.35?(.35-f)*.8:0;
    const d=`M${m(158)} ${y0.toFixed(1)} L${m(edge[i][0])} ${edge[i][1].toFixed(1)} L${m(edge[i+1][0])} ${edge[i+1][1].toFixed(1)} L${m(158)} ${y1.toFixed(1)}Z`;
    fan+=`<path d="${d}" fill="url(#${id}e)"/><path d="${d}" fill="${c[3]}" opacity="${(sh+(f>.7?(f-.7)*.9:0)).toFixed(2)}"/>${li?`<path d="${d}" fill="#fff" opacity="${li.toFixed(2)}"/>`:''}`;}
  const trim=edge.map(p=>m(p[0])+' '+p[1].toFixed(1)).join(' L');
  const neck=`M${X(188,60).join(' ')} C${X(172,64,170,84,157,87).join(' ')} L${X(157,113).join(' ')} C${X(170,116,172,136,188,140).join(' ')} Z`;
  const band=x=>`<path d="M${m(x)} 56 Q${m(x-9)} 100 ${m(x)} 144 L${m(x+15)} 144 Q${m(x+6)} 100 ${m(x+15)} 56Z" fill="url(#${id}g)"/><path d="M${m(x+15)} 56 Q${m(x+6)} 100 ${m(x+15)} 144" stroke="#8a5f08" stroke-opacity=".5" stroke-width="1.2" fill="none"/>`;
  let deco='';[[214,78],[232,104],[212,126],[250,72],[254,130]].forEach(([x,y],i)=>{const r=i%2?3.2:5.4;deco+=i%2?`<circle cx="${m(x)}" cy="${y}" r="${r}" fill="#fff" opacity=".75"/>`:`<path d="M${m(x)} ${y-r}V${y+r}M${m(x)-r*.87} ${y-r/2}L${m(x)+r*.87} ${y+r/2}M${m(x)+r*.87} ${y-r/2}L${m(x)-r*.87} ${y+r/2}" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".85"/>`;});
  return `<svg class="cr-half ${side}" viewBox="0 0 560 200" aria-hidden="true"><defs>
   <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset=".13" stop-color="${c[0]}"/><stop offset=".27" stop-color="${c[2]}"/><stop offset=".42" stop-color="${c[0]}"/><stop offset=".78" stop-color="${c[1]}"/><stop offset=".93" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
   <linearGradient id="${id}e" x1="${L?1:0}" y1="0" x2="${L?0:1}" y2="0"><stop offset="0" stop-color="${c[1]}"/><stop offset=".45" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
   <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8740a"/><stop offset=".25" stop-color="#fff0b8"/><stop offset=".45" stop-color="#ecb83a"/><stop offset=".85" stop-color="#8f6208"/><stop offset="1" stop-color="#c9921c"/></linearGradient></defs>
   <g class="cr-in"><ellipse cx="${L?276:284}" cy="100" rx="15" ry="42" fill="${c[3]}"/><ellipse cx="${L?276:284}" cy="100" rx="15" ry="42" fill="none" stroke="#d9c49a" stroke-width="3"/><ellipse cx="${L?279:281}" cy="104" rx="8" ry="30" fill="#1a0a08" opacity=".55"/></g>
   ${fan}<path d="M${trim}" fill="none" stroke="#ffd873" stroke-width="3.4" stroke-linejoin="round"/>
   <path d="${neck}" fill="url(#${id}b)"/><path d="M${X(184,72,164,92).join(' ')} M${X(184,86,162,97).join(' ')} M${X(184,114,162,103).join(' ')} M${X(184,128,164,108).join(' ')}" stroke="${c[3]}" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
   <path d="${barrel}" fill="url(#${id}b)"/>${deco}${band(186)}
   <path d="M${zig.map(p=>p.join(' ')).join(' L')}" class="cr-tear" fill="none" stroke="#fff7e6" stroke-width="3" stroke-linejoin="round"/>
   <ellipse cx="${m(157)}" cy="100" rx="6.5" ry="15" fill="url(#${id}g)"/><path d="M${X(157,96).join(' ')} q${L?-16:16} -20 ${L?-4:4} -24 q${L?14:-14} 4 ${L?4:-4} 24 M${X(157,104).join(' ')} q${L?-18:18} 18 ${L?-8:8} 24 q${L?14:-14} -2 ${L?8:-8} -24" fill="#ecb83a" stroke="#8f6208" stroke-width="1"/></svg>`;}
const CR_CROWNS=[['#8b3fc0','#c98cf0','#561c86'],['#e0a020','#ffe08a','#9a6a08'],['#e23346','#ff919b','#96102a'],['#1f9a8a','#86e2d5','#0c5a50'],['#3550c8','#9db1ff','#1a2a86']];
const crCrown=k=>{const c=CR_CROWNS[k%CR_CROWNS.length];return `<svg class="cr-crown" viewBox="0 0 120 96" aria-hidden="true"><defs><linearGradient id="crw${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c[2]}"/><stop offset=".22" stop-color="${c[0]}"/><stop offset=".42" stop-color="${c[1]}"/><stop offset=".66" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs>
  <path d="M12 74 L18 34 L34 54 L48 26 L60 50 L72 26 L86 54 L102 34 L108 74 Q60 56 12 74Z" fill="${c[2]}"/>
  <path d="M8 76 L4 26 L26 52 L36 12 L52 50 L60 4 L68 50 L84 12 L94 52 L116 26 L112 76 Q60 98 8 76Z" fill="url(#crw${k})"/>
  <path d="M26 52 L29 84 M52 50 L53 88 M68 50 L67 88 M94 52 L91 84" stroke="${c[2]}" stroke-opacity=".45" stroke-width="1.6"/>
  <path d="M8 66 Q60 88 112 66 L112 76 Q60 98 8 76Z" fill="#ffd873"/><path d="M8 66 Q60 88 112 66" fill="none" stroke="#fff3c4" stroke-width="1.6"/>
  <g fill="#fff"><circle cx="36" cy="13" r="4"/><circle cx="60" cy="6" r="4.6"/><circle cx="84" cy="13" r="4"/><circle cx="5" cy="27" r="3.6"/><circle cx="115" cy="27" r="3.6"/></g></svg>`;};
const crMitt=(side,c,d)=>`<svg class="cr-mitt ${side}" viewBox="0 0 120 100" aria-hidden="true"><defs><radialGradient id="crm${side}" cx=".55" cy=".25" r=".9"><stop offset="0" stop-color="${c[1]}"/><stop offset=".45" stop-color="${c[0]}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs>
  <path d="M2 30 Q16 24 32 26 V76 Q16 78 2 72 Q-4 50 2 30Z" fill="url(#crm${side})"/><path d="M40 22 Q78 10 100 28 Q116 42 108 58 Q100 78 66 80 L40 80Z" fill="url(#crm${side})"/><path d="M58 40 Q80 44 92 62 Q98 76 86 80 Q74 82 66 68 Q58 58 52 58Z" fill="${c[0]}" stroke="${d}" stroke-width="2.4" stroke-linejoin="round"/><path d="M64 48 Q80 54 87 67" stroke="${c[1]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  <g fill="#fff" stroke="#c3cbe0" stroke-width="1.4"><circle cx="38" cy="20" r="10"/><circle cx="32" cy="34" r="11"/><circle cx="38" cy="50" r="11"/><circle cx="32" cy="66" r="11"/><circle cx="38" cy="82" r="10"/></g><g fill="#cfd6e8" opacity=".8"><circle cx="29" cy="38" r="6"/><circle cx="34" cy="55" r="6"/><circle cx="29" cy="71" r="6"/></g></svg>`;
const crArt=(k,open)=>`<div class="cr-art">${crHalf('l',k)}${crHalf('r',k)}${open?'':`<span class="cr-shine"><i></i></span>`}<span class="cr-label">PULL!</span></div>`;
function crRender(i){const z=zones[i],I=z.items,n=I.length,s=pst(i,()=>({k:0,ok:0,pulled:false,wrong:{},miss:false,done:false,ord:{}}));
  if(s.k>=n)return finish(i,'CHRISTMAS CRACKERS',s.ok,n,`All ${n} crackers pulled! 👑<br>Right the first time: <b>${s.ok} / ${n}</b>`);
  const it=I[s.k];let body;
  if(!s.pulled)body=`<div class="cr-wrap"><button class="cr-stage" onclick="CR_pull(${i})" aria-label="Pull the cracker"><span class="cr-shadow"></span>${crArt(s.k)}</button><p class="xg-msg">Tap the cracker to pull it! 💥</p></div>`;
  else{const ord=s.ord[s.k]||(s.ord[s.k]=shuffle(it.a.map((_,j)=>j)));
    body=`<div class="cr-wrap pulled"><div class="cr-stage open"><span class="cr-shadow"></span>${crArt(s.k,true)}<span class="cr-cshadow"></span><span class="cr-crownbox">${crCrown(s.k)}</span></div></div>
    <div class="cr-joke"><span>📜</span><div>${it.q} <button class="xg-say" onclick="CR_say(${i})">🔊</button></div></div>
    <div class="cr-next">${s.done?`<div class="cr-ans">😂 <b>${it.a[0]}</b></div><div class="cr-why">💡 ${it.why}</div><div class="xg-row"><button class="btn btn-gold" onclick="CR_next(${i})">${s.k+1<n?'Next cracker →':'Finish ✔'}</button></div>`
      :`<p class="xg-msg">Which answer is the punchline?</p>${optsHtml(i,'CR_pick',it.a,ord,s.wrong)}`}</div>`;}
  return `${head('CHRISTMAS CRACKERS',z)}<div class="xg-bar"><span>💥 ${s.k+1} / ${n}</span></div>${body}${navRow(true)}`;}
const still=()=>!window.Element.prototype.animate||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const fx=()=>typeof FX!=='undefined'?FX:null;
const mid=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r];};
function crBang(){try{_noiseBurst(.32,.42,900);_noiseBurst(.07,.4,3200);_sweep(210,48,.26,.3,'sine');}catch(e){try{sfx('pop');}catch(_){}}}
function crPlay(){
  const st=document.querySelector('.cr-stage.open');if(!st||still()){crBang();return;}
  const q=x=>st.querySelector(x),w=st.getBoundingClientRect().width,u=w/560,A=[],T0=880,all=[];
  const an=(el,kf,o)=>{if(!el)return;const a=el.animate(kf,Object.assign({fill:'both',easing:'ease-in-out'},o));A.push(a);return a;};
  st.insertAdjacentHTML('beforeend',crMitt('l',['#2c9c63','#7fdcac'],'#0f5a35')+crMitt('r',['#e23346','#ff919b'],'#8e0b21'));
  st.classList.add('playing');const nx=document.querySelector('.cr-next'),jk=document.querySelector('.cr-joke');if(nx)nx.style.pointerEvents='none';
  const t=(x,y,r,s)=>`translate(${(x*u).toFixed(1)}px,${(y*u).toFixed(1)}px) rotate(${r||0}deg) scale(${s||'1'})`;
  /* the pull: grip, squeeze in, then two tugs that get stronger */
  const art=q('.cr-art'),D=1500;
  an(art,[{transform:'none'},{transform:'scale(.965,1.03)',offset:.26},{transform:'scale(1.025,.985) rotate(-1.2deg)',offset:.4},{transform:'scale(1.01,.995) rotate(.8deg)',offset:.5},{transform:'scale(1.045,.96) rotate(1.5deg)',offset:.68},{transform:'scale(1.05,.955) rotate(-1.3deg)',offset:.78},{transform:'scale(1.065,.945) rotate(1.1deg)',offset:.88},{transform:'scale(1.085,.93)'}],{duration:T0,fill:'none'});
  [['l',-1],['r',1]].forEach(([c,d])=>{
    const h=q('.cr-half.'+c),m=q('.cr-mitt.'+c);
    /* the halves stay joined (0) until the bang, are thrown back, then settle where the page keeps them */
    const rest=getComputedStyle(h).transform;
    an(h,[{transform:t(0,0)},{transform:t(0,0),offset:T0/(T0+900),easing:'cubic-bezier(.1,.8,.3,1)'},{transform:t(d*78,-14,d*17,'1.07'),offset:(T0+240)/(T0+900)},{transform:t(d*30,6,d*4,'.985'),offset:(T0+560)/(T0+900)},{transform:rest}],{duration:T0+900});
    an(h.querySelector('.cr-in'),[{opacity:0},{opacity:0,offset:.98},{opacity:1}],{duration:T0+20});
    an(h.querySelector('.cr-tear'),[{opacity:0},{opacity:0,offset:.6},{opacity:.9}],{duration:T0,easing:'linear'});
    const f=c==='r'?'scaleX(-1) ':'';
    an(m,[{transform:t(d*170,34,0)+f,opacity:0},{transform:t(d*-4,0,0)+f,opacity:1,offset:.17,easing:'cubic-bezier(.4,0,.6,1)'},{transform:t(d*5,0,d*-2)+f,offset:.24},{transform:t(d*14,-2,d*3)+f,offset:.34},{transform:t(d*7,1,d*-2)+f,offset:.4},{transform:t(d*22,-3,d*4)+f,offset:.51},{transform:t(d*24,0,0)+f,opacity:1,offset:.587,easing:'cubic-bezier(.1,.7,.4,1)'},{transform:t(d*150,-30,d*24)+f,opacity:1,offset:.76},{transform:t(d*230,40,d*10)+f,opacity:0}],{duration:D});});
  an(q('.cr-label'),[{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-50%,-50%) scale(1.06,.94)',opacity:1,offset:.45,easing:'cubic-bezier(.1,.7,.5,1)'},{transform:`translate(-50%,-50%) translate(${40*u}px,${-120*u}px) rotate(200deg) scale(1.25)`,opacity:1,offset:.72,easing:'ease-in'},{transform:`translate(-50%,-50%) translate(${90*u}px,${70*u}px) rotate(420deg) scale(.8)`,opacity:0}],{duration:T0/.45});
  an(q('.cr-shadow'),[{transform:'none',opacity:1},{transform:'none',opacity:1,offset:.5},{transform:'scale(1.35,.8)',opacity:.45,offset:.66},{transform:'none',opacity:1}],{duration:T0*2});
  /* the crown: up, over, down, two soft bounces */
  const cr=q('.cr-crownbox');
  const up=[[0,30,.25,0,0],[.1,-40,.7,-60,1],[.3,-128,1.22,-205,1],[.42,-140,1.26,-262,1],[.66,-4,1.02,-360,1],[.74,3,1.1,-360,1],[.84,-20,.98,-354,1],[.93,1,1.03,-361,1],[1,0,1,-360,1]];
  an(cr,up.map(([o,y,s,r,a],j)=>({offset:o,opacity:a,transform:`translate(0,${(y*u).toFixed(1)}px) rotate(${r}deg) scale(${j===5?s+','+(.86):s})`,easing:j<3?'cubic-bezier(.2,.6,.5,1)':'cubic-bezier(.5,0,.75,.6)'})),{duration:1250,delay:T0});
  an(q('.cr-cshadow'),[{opacity:0,transform:'scale(.3)'},{opacity:.35,transform:'scale(.55)',offset:.42},{opacity:1,transform:'none',offset:.68},{opacity:.7,transform:'scale(.85)',offset:.84},{opacity:1,transform:'none'}],{duration:1250,delay:T0});
  /* the whole stage takes the bang */
  an(st,[{translate:'0px 0px'},{translate:'-7px 4px'},{translate:'6px -4px'},{translate:'-4px -2px'},{translate:'2px 2px'},{translate:'0px 0px'}],{duration:330,delay:T0,easing:'linear',fill:'none'});
  /* the joke opens from the middle, then the answers arrive */
  if(jk){an(jk,[{opacity:0,clipPath:'inset(0 49% 0 49% round 16px)',translate:`0px ${-70*u}px`,scale:'.8'},{opacity:1,clipPath:'inset(0 47% 0 47% round 16px)',translate:'0px 0px',scale:'1',offset:.4,easing:'cubic-bezier(.2,.8,.2,1)'},{opacity:1,clipPath:'inset(-8px -8px -8px -8px round 16px)',translate:'0px 0px',scale:'1'}],{duration:820,delay:T0+620});}
  if(nx)[...nx.querySelectorAll('.xg-msg,.xg-opt')].forEach((e,j)=>an(e,[{opacity:0,translate:'0px 20px',scale:'.96'},{opacity:1,translate:'0px 0px',scale:'1'}],{duration:480,delay:T0+1180+j*70,easing:'cubic-bezier(.16,1,.3,1)'}));
  if(nx)setTimeout(()=>{const r=nx.getBoundingClientRect(),o=r.bottom-innerHeight+24;if(st.isConnected&&o>0)window.scrollBy({top:Math.min(o,st.getBoundingClientRect().top-70),behavior:'smooth'});},T0+1000);
  try{[330,470,600,700,780,840].forEach((d,j)=>_tone(170+j*26,d/1000,.035,'sawtooth',.035));}catch(e){}
  let done=false;const boom=()=>{if(done||!st.isConnected)return;done=true;crBang();const F=fx();if(!F)return;const [x,y]=mid(q('.cr-art')),c=CR_PAL[PX[current]?PX[current].k%CR_PAL.length:0];
    F.flash(x,y,{to:240*u+60});F.smoke(x,y,{n:12});F.ring(x,y,{to:190*u+30,w:12});F.ring(x,y,{to:120*u+20,w:5,c:'#ffffff',life:.36});F.sparks(x,y,{n:34,pow:860});
    F.fan(x,y,{n:46,cols:[c[0],c[2],'#ffd873','#ecb83a','#ffffff'],pow:880,spread:200,ribbons:9,g:560});
    try{_tone(880,.62,.12,'sine',.07);_tone(1318,.72,.2,'sine',.06);}catch(e){}};
  const bt=setTimeout(boom,T0);
  const end=()=>{if(nx)nx.style.pointerEvents='';st.classList.remove('playing');st.onclick=null;A.forEach(a=>{try{a.cancel();}catch(e){}});st.querySelectorAll('.cr-mitt').forEach(m=>m.remove());};
  const et=setTimeout(end,T0+1900);
  /* in a hurry? tap the cracker again to jump to the joke */
  st.onclick=()=>{clearTimeout(bt);clearTimeout(et);boom();end();};}
window.CR_pull=i=>{if(PX[i].pulled)return;PX[i].pulled=true;rp();crPlay();};
window.CR_say=i=>say(plain(zones[i].items[PX[i].k].q));
window.CR_pick=(i,j)=>{const s=PX[i],it=zones[i].items[s.k];
  if(j===0){s.done=true;if(!s.miss){s.ok++;pts(5);}ok();say(plain(it.q)+' '+plain(it.a[0]));}
  else{s.wrong[j]=1;s.miss=true;miss();}rp();};
window.CR_next=i=>{const s=PX[i];s.k++;s.pulled=false;s.done=false;s.wrong={};s.miss=false;rp();};

/* ---------- wire them in ---------- */
const R={advent:adRender,tree:trRender,gifts:gfRender,sort:soRender,cracker:crRender};
Object.keys(R).forEach(t=>GRADED.add(t));
const _rz=renderZone;
renderZone=function(i){const z=zones[i];
  if(z&&R[z.type])return R[z.type](i);
  let h=_rz.apply(this,arguments);
  if(z&&z.type==='unittest'&&z.untimed){
    h=h.replace(` · ${z.minutes} minutes`,' · no time limit')
       .replace(/⏱️ The clock starts[^<]*<b>Start the test<\/b>[^<]*/,'🕊️ There is no clock — take your time. Tap <b>Finish the test</b> when you are ready.')
       .replace(/<span id="shtClock" class="sht-clock">[^<]*<\/span>/,`<span class="sht-clock">${/✔ Finished/.test(h)?'✔ Finished':'🕊️ No time limit'}</span>`)
       .replace('Start the test ⏱️','Start the test ▶');}
  return h;};
const _st=window.SH_utStart;
window.SH_utStart=function(i){const z=zones[i];if(z&&z.untimed){const m=z.minutes;z.minutes=1e6;try{_st(i);}finally{z.minutes=m;}}else _st(i);};
const _zt=zoneTasks;
zoneTasks=function(z){switch(z.type){case'advent':return z.doors.length;case'tree':case'sort':case'cracker':return z.items.length;case'gifts':return z.rounds.length*2;}return _zt(z);};

/* ---------- gentle snow while a Christmas lesson is open (transform/opacity only) ---------- */
function snowOn(on){let sn=document.getElementById('xmSnow');
  if(!on){if(sn)sn.remove();document.body.classList.remove('xmas-lesson');return;}
  document.body.classList.add('xmas-lesson');if(sn)return;
  sn=document.createElement('div');sn.id='xmSnow';sn.setAttribute('aria-hidden','true');let h='';
  for(let k=0;k<30;k++){const x=(k*37)%100,z=k%3,s=[7,12,20][z]+(k*7)%5,d=[21,14,9][z]+(k*5)%4,dl=-((k*2.7)%d),dx=((k*13)%60)-30;
    h+=`<i style="left:${x}%;font-size:${s}px;animation-duration:${d}s;animation-delay:${dl}s;--dx:${dx}px;opacity:${[.4,.7,.85][z]}">${z<2?'•':'❄'}</i>`;}
  sn.innerHTML=h;document.body.prepend(sn);}
const _olx=openLesson;openLesson=function(){const r=_olx.apply(this,arguments);try{const x=!!(activeLesson&&activeLesson.xmas);snowOn(x);if(x)CONFETTI.splice(0,CONFETTI.length,'❄️','🎄','⭐','🎁','🔔');}catch(e){}return r;};
if(typeof showCourse==='function'){const _sc=showCourse;showCourse=function(){try{snowOn(false);}catch(e){}return _sc.apply(this,arguments);};}

const css=document.createElement('style');css.textContent=`
body:not(.in-lesson) #xmSnow{display:none}
#xmSnow{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
#xmSnow i{position:absolute;top:-24px;color:#fff;font-style:normal;text-shadow:0 0 4px #9ab;animation:xmFall linear infinite;will-change:transform}
@keyframes xmFall{0%{transform:translate3d(0,-4vh,0)}25%{transform:translate3d(calc(var(--dx)*1.1),24vh,0) rotate(50deg)}50%{transform:translate3d(calc(var(--dx)*-.3),53vh,0) rotate(120deg)}75%{transform:translate3d(calc(var(--dx)*1.3),82vh,0) rotate(200deg)}100%{transform:translate3d(var(--dx),111vh,0) rotate(280deg)}}
@media (prefers-reduced-motion:reduce){#xmSnow{display:none}}
img.ffp{width:1.1em;height:1.1em;vertical-align:-.2em;object-fit:contain;display:inline-block}
.xg-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:12px 0}
.xg-msg{text-align:center;font-weight:800;min-height:22px;margin:8px 0;color:var(--navy)}
.xg-done{background:var(--gold-pale);border:2px solid var(--gold);border-radius:16px;padding:12px;text-align:center;font-size:17px;margin:12px 0;color:var(--navy)}
.xg-big{font-size:46px;line-height:1.1}
.xg-bar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0 10px}
.xg-bar span{background:var(--navy);color:#fff;border-radius:999px;padding:5px 14px;font-weight:800;font-size:14px}
.xg-say{border:2px solid var(--gold);background:#fff;border-radius:999px;cursor:pointer;font-size:16px;padding:2px 8px;vertical-align:middle}
.xg-opts{display:grid;gap:8px;margin:10px 0}.xg-opts.row{grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}
.xg-opt{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:12px 14px;font:inherit;font-weight:800;font-size:17px;color:var(--navy);cursor:pointer;transition:transform .1s;text-align:center}
.xg-opt:hover:not(:disabled){border-color:var(--gold);transform:translateY(-1px)}
.xg-opt.wrong,.tr-ball.wrong,.gf-c.wrong,.so-sack.wrong{border-color:#e0475b!important;background:#ffe3e3!important;opacity:.7;animation:xgShake .5s ease-in-out}
@keyframes xgShake{14%{transform:translateX(-8px) rotate(-1.1deg)}32%{transform:translateX(7px) rotate(.9deg)}50%{transform:translateX(-5px)}68%{transform:translateX(3px)}84%{transform:translateX(-1.5px)}}
/* advent */
.ad-q{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center;background:var(--gold-pale);border:2px solid var(--gold);border-radius:18px;padding:12px 16px;margin:0 0 14px}
.ad-q.idle{display:block;text-align:center;font-weight:800;color:var(--navy)}
.ad-q .xg-opts{grid-column:1/-1;margin:4px 0 0}
.ad-day{width:52px;height:52px;border-radius:14px;background:#c8102e;color:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',sans-serif}
.ad-qt{font-weight:800;font-size:19px;color:var(--navy)}
.ad-cal{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:14px;border-radius:22px;background:linear-gradient(160deg,var(--navy2),var(--navy));box-shadow:inset 0 0 0 4px var(--gold)}
.ad-door{position:relative;aspect-ratio:1/1.05;border:2px dashed #ffffff88;border-radius:12px;background:linear-gradient(160deg,#c8102e,#8e0b21);color:#fff;font:inherit;cursor:pointer;transform:rotate(var(--r));transition:transform .15s;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:4px}
.ad-door:nth-child(3n+2){background:linear-gradient(160deg,#1f7a47,#0f5530)}.ad-door:nth-child(4n+3){background:linear-gradient(160deg,#d9a21b,#a8740a)}
.ad-door:hover:not(:disabled){transform:rotate(0) scale(1.06)}
.ad-door.cur{box-shadow:0 0 0 4px #fff,0 0 18px #fff;transform:scale(1.06)}
/* the door is a leaf on a hinge; gold light comes out from behind it */
.ad-door.fresh{overflow:visible;z-index:3;perspective:420px}
.ad-door.fresh::before{content:"";position:absolute;inset:-34%;border-radius:50%;background:radial-gradient(closest-side,#ffe9a8,#ffd87366 55%,transparent);animation:adLight 1.1s ease-out both;pointer-events:none}
.ad-door.fresh .ad-pic{position:relative;animation:adPic .7s cubic-bezier(.3,1.5,.45,1) .3s both}
.ad-leaf{position:absolute;inset:-2px;border-radius:12px;display:flex;align-items:center;justify-content:center;font:800 28px 'Baloo 2',sans-serif;color:#fff;background:linear-gradient(160deg,#c8102e,#8e0b21);border:2px solid #ffffff66;transform-origin:0 50%;animation:adLeaf .95s cubic-bezier(.45,0,.25,1) both;pointer-events:none;box-shadow:6px 4px 12px #0005}
.ad-door:nth-child(3n+2) .ad-leaf{background:linear-gradient(160deg,#1f7a47,#0f5530)}.ad-door:nth-child(4n+3) .ad-leaf{background:linear-gradient(160deg,#d9a21b,#a8740a)}
@keyframes adLeaf{0%{transform:rotateY(0)}12%{transform:rotateY(5deg)}70%{transform:rotateY(-128deg);opacity:1}82%{transform:rotateY(-118deg);opacity:1}100%{transform:rotateY(-122deg);opacity:0}}
@keyframes adLight{0%{opacity:0;transform:scale(.5)}40%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}}
@keyframes adPic{from{opacity:0;transform:scale(.3) translateY(12px)}}
.ad-num{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:28px;text-shadow:0 2px 0 #0004}
.ad-door.open{background:#fffdf6!important;border:2px solid var(--gold);color:var(--navy);cursor:default}
.ad-door.open .ad-num{position:absolute;top:2px;left:6px;font-size:13px;text-shadow:none;color:#c8102e}
.ad-pic{font-size:34px;line-height:1}.ad-pic img.emj{width:36px;height:36px}
.ad-door small{font-weight:800;font-size:11px;line-height:1.1;text-align:center;margin-top:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis}
/* tree */
.tr-wrap{display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:18px;align-items:center}
.tr-wrap.done{display:block;max-width:340px;margin:0 auto}
.tr-svg{width:100%;display:block;filter:drop-shadow(0 8px 14px #0003)}
.tr-b{animation:trSwing 2.6s ease-in-out infinite;transform-origin:center top;transform-box:fill-box}
@keyframes trSwing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
.tr-b.new{animation:trDrop 1.5s both}
@keyframes trDrop{0%{opacity:0;transform:translateY(-34px) scale(1.7);animation-timing-function:cubic-bezier(.5,0,.8,.6)}10%{opacity:1}30%{transform:translateY(2px) scale(1,.9);animation-timing-function:ease-out}42%{transform:translateY(-5px) rotate(-14deg);animation-timing-function:ease-in-out}58%{transform:rotate(11deg);animation-timing-function:ease-in-out}74%{transform:rotate(-7deg);animation-timing-function:ease-in-out}88%{transform:rotate(3deg)}100%{transform:rotate(-4deg)}}
.tr-l{animation:trTw 1.8s ease-in-out infinite}@keyframes trTw{50%{opacity:.25}}
.tr-star.on{filter:drop-shadow(0 0 4px #ffd23f)}
.tr-qt{font-weight:800;font-size:20px;color:var(--navy);background:var(--gold-pale);border:2px solid var(--gold);border-radius:16px;padding:12px 16px;text-align:center}
.tr-balls{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:16px}
.tr-ball{position:relative;border:none;background:none;cursor:pointer;font:inherit;padding:0;display:flex;flex-direction:column;align-items:center;min-width:110px;transition:transform .15s}
.tr-ball i{width:26px;height:10px;background:linear-gradient(#e6c75a,#b88a00);border-radius:4px 4px 2px 2px;margin-bottom:-3px;z-index:1}
.tr-ball span{min-width:110px;min-height:70px;border-radius:999px;background:radial-gradient(circle at 32% 28%,#fff9 0 10%,transparent 34%),var(--c);border:3px solid #0002;display:flex;align-items:center;justify-content:center;padding:10px 16px;font-weight:900;font-size:16px;color:#1b1b2f;text-shadow:0 1px 0 #fff8;box-shadow:0 6px 12px #0002}
.tr-ball:hover:not(:disabled){transform:translateY(-3px) rotate(-3deg)}
.tr-ball.wrong{background:none!important}.tr-ball.wrong span{filter:grayscale(1);opacity:.5}
/* gifts */
.gf-top{display:grid;grid-template-columns:170px 1fr;gap:18px;align-items:center;margin:4px 0 12px}
.gf-box{position:relative;height:160px;display:flex;align-items:flex-end;justify-content:center}
@media (prefers-reduced-motion:reduce){.gf-box.open .gf-lid,.gf-box.open .gf-bow{display:none}}
.gf-body{transform-origin:50% 100%;width:130px;height:100px;border-radius:10px;background:linear-gradient(90deg,transparent 44%,var(--gold) 44% 56%,transparent 56%),linear-gradient(160deg,#e63946,#a4161a);box-shadow:0 8px 14px #0003}
.gf-lid{position:absolute;transform-origin:80% 100%;bottom:96px;width:146px;height:30px;border-radius:8px;background:linear-gradient(90deg,transparent 45%,var(--gold) 45% 55%,transparent 55%),linear-gradient(160deg,#ff5d6c,#c8102e);animation:gfWob 2s ease-in-out infinite;z-index:1}
.gf-bow{position:absolute;bottom:112px;font-size:44px;z-index:2;animation:gfWob 2s ease-in-out infinite}.gf-bow img.emj{width:48px;height:48px}
@keyframes gfWob{50%{transform:translateY(-4px) rotate(2deg)}}
.gf-in{position:absolute;bottom:62px;font-size:84px;line-height:1;animation:gfRise .95s cubic-bezier(.25,1.35,.4,1) .16s both}.gf-in img.emj{width:92px;height:92px}
.gf-box.open .gf-body{position:relative;animation:gfBox .6s ease-in-out both}
.gf-box.open .gf-lid{animation:gfLid .9s cubic-bezier(.2,.6,.5,1) both}.gf-box.open .gf-bow{animation:gfLid .9s cubic-bezier(.2,.6,.5,1) both}
.gf-ray{position:absolute;left:50%;bottom:20px;width:190px;height:190px;margin-left:-95px;border-radius:50%;background:radial-gradient(closest-side,#ffe9a8,#ffd87355 55%,transparent);animation:gfRay 1s ease-out both}
@keyframes gfRise{0%{opacity:0;transform:translateY(70px) scale(.4)}30%{opacity:1}100%{opacity:1;transform:none}}
@keyframes gfBox{0%{transform:none}20%{transform:scale(1.07,.84)}48%{transform:scale(.96,1.07)}75%{transform:scale(1.02,.98)}100%{transform:none}}
@keyframes gfLid{0%{transform:none;opacity:1}14%{transform:translateY(7px) scale(1.04,.9)}60%{opacity:1}100%{transform:translate(78px,-120px) rotate(105deg) scale(.8);opacity:0}}
@keyframes gfRay{0%{opacity:0;transform:scale(.3)}35%{opacity:1}100%{opacity:.55;transform:none}}
@keyframes gfPop{from{opacity:0;transform:translateX(-14px) scale(.94)}}
.gf-clues ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.gf-clues li{background:#fff;border:2px solid #e4e1f0;border-radius:14px;padding:10px 14px;font-weight:700;font-size:17px;color:var(--navy);animation:gfPop .4s cubic-bezier(.16,1,.3,1)}.gf-clues li:not(:last-child){animation:none}
.gf-clues li b{display:inline-block;width:26px;height:26px;border-radius:50%;background:var(--gold);color:var(--navy);text-align:center;line-height:26px;margin-right:6px;font-size:14px}
.gf-hint{margin-top:8px;font-weight:700;color:#6b6f8e;font-size:14px}.gf-yes{margin-top:10px;font-size:20px;font-weight:800;color:#1f7a47}
.gf-ch{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.gf-c{border:2px solid #e4e1f0;background:#fff;border-radius:14px;padding:8px 6px;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--navy);transition:transform .1s}
.gf-c:hover:not(:disabled){border-color:var(--gold);transform:translateY(-2px)}.gf-c span{font-size:30px;line-height:1.1}.gf-c span img.emj{width:32px;height:32px}.gf-c b{font-size:14px}
/* sort */
.so-belt{background:repeating-linear-gradient(90deg,#d9d2c3 0 18px,#cbc2b0 18px 36px);border-radius:16px;padding:18px 12px;display:flex;justify-content:center;box-shadow:inset 0 -6px 0 #0001}
.so-gift{position:relative;min-width:220px;max-width:560px;border-radius:14px;padding:18px 22px;background:linear-gradient(90deg,transparent 46%,#fff8 46% 54%,transparent 54%),hsl(var(--h),70%,55%);color:#fff;font-weight:900;font-size:21px;text-align:center;text-shadow:0 2px 2px #0005;box-shadow:0 8px 14px #0003;animation:soIn .55s cubic-bezier(.2,.7,.3,1)}
.so-gift .xg-say{position:absolute;right:-10px;top:-12px}
.so-tag{display:inline-block;background:#fff;color:var(--navy);text-shadow:none;border-radius:10px;padding:6px 12px;font-size:19px;line-height:1.3}
@keyframes soIn{0%{transform:translateX(-90px) rotate(-5deg);opacity:0}60%{opacity:1;transform:translateX(6px) rotate(1.2deg)}100%{transform:none}}
.so-sacks{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:6px}
.so-sack{transform-origin:50% 100%;border:3px solid #8a5a2b;border-radius:28px 28px 18px 18px;background:linear-gradient(180deg,#c99a63,#9c6a37);color:#fff;font:inherit;cursor:pointer;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;transition:transform .12s;text-shadow:0 1px 2px #0006}
.so-sack:hover:not(:disabled){transform:translateY(-3px)}.so-e{font-size:34px;line-height:1.1}.so-e img.emj{width:36px;height:36px}.so-sack b{font-size:16px}.so-sack small{font-weight:700;opacity:.9}
/* crackers */
.cr-wrap{display:flex;flex-direction:column;align-items:center;margin:8px 0}
.cr-stage{position:relative;display:block;width:min(500px,100%);margin-top:22px;aspect-ratio:560/200;border:none;background:none;padding:0;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.cr-stage.open{cursor:default;z-index:3}
.cr-art{position:absolute;inset:0;will-change:transform}
.cr-half,.cr-mitt{position:absolute;overflow:visible;will-change:transform}
.cr-half{inset:0;width:100%;height:100%}
.cr-half.l{transform-origin:32% 50%}.cr-half.r{transform-origin:68% 50%}
.cr-in,.cr-tear{opacity:0}
.cr-stage.open .cr-in{opacity:1}.cr-stage.open .cr-tear{opacity:.9}
.cr-stage.open .cr-half.l{transform:translate(-4.5%,6%) rotate(-9deg) scale(.84)}.cr-stage.open .cr-half.r{transform:translate(4.5%,6%) rotate(9deg) scale(.84)}
.cr-stage.open:not(.playing) .cr-label{display:none}
.cr-label{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;padding:.28em .9em;border-radius:.5em;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:clamp(17px,4.6vw,26px);line-height:1.2;letter-spacing:.09em;color:#5a3a00;
  background:linear-gradient(180deg,#d9a52c,#fff0b8 26%,#ecb83a 52%,#b57f12);box-shadow:0 5px 10px #0005,inset 0 0 0 2px #fff6d077,inset 0 -3px 5px #7a520055;text-shadow:0 1px 0 #fff8}
.cr-shadow{position:absolute;left:14%;right:14%;bottom:-3%;height:15%;border-radius:50%;background:radial-gradient(closest-side,rgba(5,10,48,.34),transparent)}
.cr-shine{position:absolute;left:35%;right:35%;top:28%;height:44%;overflow:hidden;border-radius:8px;mix-blend-mode:screen}
.cr-shine i{position:absolute;top:0;bottom:0;left:-45%;width:38%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);animation:crShine 3.4s ease-in-out infinite}
@keyframes crShine{0%,45%{transform:translateX(0)}85%,100%{transform:translateX(420%)}}
.cr-stage:not(.open) .cr-art{animation:crIdle 3.4s ease-in-out infinite}
.cr-stage:not(.open) .cr-shadow{animation:crIdleS 3.4s ease-in-out infinite}
@keyframes crIdle{0%,100%{transform:translateY(0) rotate(-1.6deg)}50%{transform:translateY(-5%) rotate(1.6deg)}}
@keyframes crIdleS{0%,100%{transform:none;opacity:1}50%{transform:scale(.9);opacity:.7}}
.cr-stage:not(.open):hover .cr-label{filter:brightness(1.06)}
.cr-stage:not(.open):active{transform:scale(.97)}
.cr-crownbox{position:absolute;left:40.5%;width:19%;top:22%;z-index:2;will-change:transform}
.cr-crown{display:block;width:100%;overflow:visible}
.cr-stage.open:not(.playing) .cr-crown{animation:crCrown 3s ease-in-out infinite}
@keyframes crCrown{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6%) rotate(2deg)}}
.cr-cshadow{position:absolute;left:42%;width:16%;bottom:9%;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(5,10,48,.36),transparent)}
.cr-mitt{width:21%;top:27%;z-index:4}.cr-mitt.l{left:2%}.cr-mitt.r{right:2%}
@media (prefers-reduced-motion:reduce){.cr-art,.cr-shadow,.cr-shine i,.cr-crown{animation:none!important}}
.cr-joke{display:flex;gap:12px;align-items:center;background:#fffdf3;border:2px dashed var(--gold);border-radius:16px;padding:14px 18px;font-size:20px;font-weight:800;color:var(--navy);max-width:720px;margin:0 auto}
.cr-joke>span{font-size:34px}
.cr-ans{text-align:center;font-size:21px;margin:14px 0 6px;color:#1f7a47}
.cr-why{background:var(--gold-pale);border-radius:14px;padding:10px 14px;max-width:720px;margin:0 auto;color:var(--navy);font-weight:600}
@media (min-width:1000px){.ad-cal{grid-template-columns:repeat(8,1fr)}.ad-door{aspect-ratio:1/1}}
@media (max-width:700px){
 .ad-cal{grid-template-columns:repeat(4,1fr);gap:7px;padding:9px}.ad-num{font-size:22px}.ad-pic{font-size:26px}.ad-pic img.emj{width:28px;height:28px}.ad-door small{font-size:9px}
 .tr-wrap{grid-template-columns:1fr}.tr-side{max-width:230px;margin:0 auto}.tr-ball,.tr-ball span{min-width:96px}.tr-ball span{font-size:15px;min-height:60px}
 .gf-top{grid-template-columns:110px 1fr;gap:10px}.gf-box{height:120px;transform:scale(.75);transform-origin:center bottom}.gf-clues li{font-size:15px}
 .cr-joke{font-size:17px}
 .so-gift{min-width:0;font-size:18px}.so-sacks{grid-template-columns:repeat(2,1fr)}
}`;document.head.appendChild(css);
})();
