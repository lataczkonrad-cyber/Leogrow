/* ---------- LEO'S WORLD: every finished unit adds something to Leo's forest ----------
   The world is worked out from the finished units (nothing is stored), so it is the same on every device.
   FW_ITEMS[n] = what the (n+1)-th finished unit brings: [id, picture, English, Polish, x%, y%, size%, motion]
   Pictures without a place (x = null) are drawn in the landscape itself: see fwScene(). After the list every unit plants a flower. */
const FW_ITEMS=[
 ['flowers','🌷','a flower bed','klomb z kwiatami',null],['river','🏞️','a river','rzeka',null],['butterfly','🦋','a butterfly','motyl',47,45,4,'fly'],
 ['bridge','🌉','a bridge','most',null],['bush','🫐','blueberries','jagody',29.5,83,5,''],['treehouse','🏡','a treehouse','domek na drzewie',null],
 ['owl','🦉','an owl','sowa',19.5,24,5,'bob'],['fire','🔥','a campfire','ognisko',54.5,82,6,'flick'],['fox','🦊','a fox','lis',60,78,6.5,'bob'],
 ['lanterns','🏮','lanterns','lampiony',null],['boat','⛵','a sailing boat','żaglówka',71,82,6.5,'sail'],['rabbit','🐇','a rabbit','królik',52.5,92,6,'hop'],
 ['swing','🪢','a swing','huśtawka',null],['mushrooms','🍄','mushrooms','grzyby',6,87,6,''],['tent','⛺','a tent','namiot',92,91,11,''],
 ['hedgehog','🦔','a hedgehog','jeż',47,99,5.5,'bob'],['waterfall','💦','a waterfall','wodospad',null],['picnic','🧺','a picnic basket','kosz piknikowy',57,98,6,''],
 ['bird','🐦','a singing bird','śpiewający ptak',58,22,4.5,'fly'],['garden','🥕','a vegetable garden','ogródek warzywny',null],['deer','🦌','a deer','jeleń',53,70,8,'bob'],
 ['telescope','🔭','a telescope','teleskop',83,98,7,''],['mill','🌾','a windmill','wiatrak',null],['balloon','🎈','a balloon','balon',36,14,6,'float'],
 ['guitar','🎸','a guitar','gitara',59,90,5,''],['duck','🦆','a duck','kaczka',69,94,5,'sail'],['books','📚','a little library','mała biblioteka',20,97,5,''],
 ['bee','🐝','a bee','pszczoła',33,72,3.5,'fly'],['turtle','🐢','a turtle','żółw',62.5,99.5,6,'bob'],['rainbow','🌈','a rainbow','tęcza',null],
 ['squirrel','🐿️','a squirrel','wiewiórka',5,50,5,'hop'],['kite','🪁','a kite','latawiec',68,12,6,'float'],['snail','🐌','a snail','ślimak',12,98,4.5,''],
 ['trophy','🏆','a golden cup','złoty puchar',76.5,99,6,'']];
const FW_BLOOMS=[['🌻','a sunflower','słonecznik'],['🌼','a daisy','stokrotka'],['🌺','a hibiscus','hibiskus'],['🌹','a rose','róża'],['🍀','a lucky clover','czterolistna koniczyna'],['🌸','a cherry blossom','kwiat wiśni'],['🪻','a hyacinth','hiacynt']];
const fwUnits=()=>COURSE.units.filter(u=>!u.extra&&u.lessons.length&&(u.track==='kids'||u.track==='adults'));
const fwDone=()=>fwUnits().filter(u=>u.lessons.every(l=>lessonDone(l.id))).length;
const fwItem=n=>n<FW_ITEMS.length?{id:FW_ITEMS[n][0],e:FW_ITEMS[n][1],en:FW_ITEMS[n][2],pl:FW_ITEMS[n][3]}:(b=>({id:'b'+n,e:b[0],en:b[1],pl:b[2]}))(FW_BLOOMS[(n-FW_ITEMS.length)%FW_BLOOMS.length]);
/* the unit that brings the next thing: the one with the next lesson */
function fwNextUnit(){const p=PROF();if(!p)return null;const l=nextInLevel(p.track,p.level);return l?l.unit:fwUnits().find(u=>u.track===p.track&&!u.lessons.every(x=>lessonDone(x.id)))||null;}
const fwSeason=m=>m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn';
const FW_LOOK={ // sky top, sky bottom, far hills, near hills, grass, grass shade, leaves, leaves light
 spring:['#8fd0f2','#e9f7ee','#a9d8a9','#8ccb8b','#7cc26d','#5fa957','#5fb46a','#86cf83'],summer:['#69bff0','#dff3fb','#8ccf98','#68b974','#5fb257','#458f45','#3f9a55','#64b86c'],
 autumn:['#9cc6dc','#fdeacb','#dcbd77','#c79c56','#b9a24f','#93803c','#d9822f','#efab4c'],winter:['#9fc3e6','#eef5fc','#dbe8f4','#c9dbec','#f3f8fd','#cfdfef','#5f8f80','#e6f1f8']};
function fwScene(n,when){
  const d=when||new Date(),S=fwSeason(d.getMonth()),K=FW_LOOK[S],h=d.getHours(),night=h>=20||h<6,has=id=>FW_ITEMS.findIndex(x=>x[0]===id)<n,snow=S==='winter';
  const tree=(x,y,s,fir)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="46" ry="9" fill="#0b2a1c" opacity=".16"/><path d="M-9 0C-7-30-7-50-8-70H8C7-50 7-30 9 0Z" fill="url(#fwBark)"/>${fir?[0,1,2].map(i=>`<path d="M0 ${-190+i*38}C14 ${-150+i*38} 34 ${-128+i*38} ${44+i*12} ${-108+i*38}C20 ${-100+i*38}-20 ${-100+i*38} ${-44-i*12} ${-108+i*38}C-34 ${-128+i*38}-14 ${-150+i*38} 0 ${-190+i*38}Z" fill="${i%2?K[6]:'url(#fwLeaf)'}"/>`).reverse().join('')+(snow?'<path d="M0-190C10-164 22-148 34-136 14-142-14-142-34-136-22-148-10-164 0-190Z" fill="#fff" opacity=".92"/>':'')
      :`<g fill="url(#fwLeaf)"><circle cx="-34" cy="-92" r="38"/><circle cx="34" cy="-94" r="40"/><circle cx="0" cy="-130" r="50"/><circle cx="0" cy="-86" r="38"/></g><circle cx="-16" cy="-146" r="22" fill="${K[7]}" opacity=".55"/>${snow?'<path d="M-46-134C-34-184 30-190 48-134 30-146 12-138 0-144-14-138-30-146-46-134Z" fill="#fff" opacity=".92"/>':''}`}</g>`;
  const cloud=(x,y,s,c)=>`<g class="fw-cloud ${c}"><g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${night?.16:.86}"><circle cx="0" cy="0" r="26"/><circle cx="32" cy="-12" r="34"/><circle cx="70" cy="0" r="26"/><rect x="-24" y="0" width="118" height="26" rx="13"/></g></g>`;
  const tulip=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0V-20" stroke="#3f8a45" stroke-width="3.4" stroke-linecap="round"/><path d="M0-6C8-8 11-13 11-17 5-16 1-12 0-6Z" fill="#4f9d52"/><path d="M-8-32L-4-27 0-34 4-27 8-32C10-22 6-17 0-17S-10-22-8-32Z" fill="${c}"/></g>`;
  const windows='#ffd978';
  let s=`<svg class="fw-svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
   <linearGradient id="fwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?'#0b1240':K[0]}"/><stop offset="1" stop-color="${night?'#39457f':K[1]}"/></linearGradient>
   <linearGradient id="fwGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K[4]}"/><stop offset="1" stop-color="${K[5]}"/></linearGradient>
   <linearGradient id="fwBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4527"/><stop offset=".55" stop-color="#93643a"/><stop offset="1" stop-color="#5b391f"/></linearGradient>
   <radialGradient id="fwLeaf" cx=".36" cy=".28" r=".95"><stop offset="0" stop-color="${snow?'#7fae9c':K[7]}"/><stop offset="1" stop-color="${K[6]}"/></radialGradient>
   <linearGradient id="fwWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${snow?'#b9dcf2':'#8fd6f0'}"/><stop offset="1" stop-color="${snow?'#7fb3da':'#3f9fd4'}"/></linearGradient>
   <radialGradient id="fwGlow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffc94d" stop-opacity="0"/></radialGradient></defs>
   <rect width="1200" height="720" fill="url(#fwSky)"/>`;
  if(night)s+=Array.from({length:46},(_,i)=>`<circle cx="${(i*263)%1200}" cy="${(i*97)%300}" r="${1+i%3*.7}" fill="#fff" opacity="${.45+i%4*.15}"/>`).join('')+`<circle cx="1010" cy="104" r="46" fill="#fdf3cf"/><circle cx="1030" cy="92" r="40" fill="#1a2358"/>`;
  else s+=`<circle cx="1010" cy="110" r="120" fill="url(#fwGlow)"/><circle cx="1010" cy="110" r="44" fill="#ffdf82"/>`;
  if(has('rainbow'))s+=`<g fill="none" stroke-width="13" opacity="${night?.35:.62}">${['#ef6b5e','#f6a94a','#f7dc5b','#74c878','#5aa9e6','#8f7bd8'].map((c,i)=>`<path d="M${250+i*13} 460A${360-i*13} ${330-i*13} 0 0 1 ${970-i*13} 460" stroke="${c}"/>`).join('')}</g>`;
  s+=cloud(120,110,1.05,'a')+cloud(560,70,.8,'b')+cloud(820,190,.7,'a');
  s+=`<path d="M0 400C120 300 230 300 330 370 420 290 560 270 660 360 760 280 900 260 1000 350 1080 300 1150 300 1200 330V720H0Z" fill="${K[2]}"/>`;
  if(has('waterfall'))s+=`<path d="M820 330C850 300 930 300 956 334L966 470H812Z" fill="#8d95a8"/><path d="M820 330C850 300 930 300 956 334L950 350C920 326 860 326 830 350Z" fill="${snow?'#fff':K[3]}"/><path d="M856 326H922L932 474H846Z" fill="url(#fwWater)"/><g class="fw-fall" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M868 336V372M886 350V392M906 334V366M876 404V436M898 412V450M914 392V424"/></g>`;
  s+=`<path d="M0 470C160 390 330 410 470 460 640 400 820 410 940 462 1040 420 1130 420 1200 446V720H0Z" fill="${K[3]}"/>`;
  if(has('mill'))s+=`<g transform="translate(395 430)"><path d="M-26 20L-16-74H16L26 20Z" fill="#fbf4e4"/><path d="M-19-74C-14-98 14-98 19-74Z" fill="#c65b46"/><rect x="-8" y="-12" width="16" height="32" rx="8" fill="#7b4b2a"/><circle cx="0" cy="-48" r="6" fill="#7b4b2a"/><g transform="translate(0 -76)"><g class="fw-sails">${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0 0V-66" stroke="#7b4b2a" stroke-width="4"/><path d="M2-18H18V-64H2Z" fill="#fff" stroke="#d8cbb0" stroke-width="1.5"/></g>`).join('')}<circle r="5" fill="#5b391f"/></g></g></g>`;
  s+=tree(60,480,.78,1)+tree(300,474,.62,1)+tree(545,466,.62,1)+tree(700,456,.55,1)+tree(1010,462,.6,1)+tree(1130,474,.86,1);
  s+=`<path d="M0 520C200 470 420 490 640 512 860 486 1040 494 1200 512V720H0Z" fill="url(#fwGrass)"/>`;
  if(has('river')){s+=`<path d="M${has('waterfall')?'846 470 932 470':'880 492 918 492'}C980 510 900 530 860 548 790 580 1010 590 1000 640 992 680 900 700 880 720H640C690 690 800 670 800 640 800 610 660 600 730 556 770 530 850 512 ${has('waterfall')?'846 470':'880 492'}Z" fill="url(#fwWater)"/>
    <g class="fw-flow" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"><path d="M770 566H812M860 590H912M850 634H930M760 690H820M880 540H905"/></g>`;}
  if(has('bridge'))s+=`<g transform="translate(872 628)"><path d="M-112 20C-60-34 60-34 112 20" fill="none" stroke="#6b4527" stroke-width="16"/><path d="M-112 14C-60-40 60-40 112 14" fill="none" stroke="#a9744a" stroke-width="9"/><g stroke="#7b4b2a" stroke-width="7" stroke-linecap="round"><path d="M-100 6V-32M-52-20V-60M0-28V-70M52-20V-60M100 6V-32"/></g><path d="M-100-30C-60-76 60-76 100-30" fill="none" stroke="#8b5a35" stroke-width="7"/></g>`;
  /* the big tree on the left: treehouse, swing and lanterns belong to it */
  s+=`<ellipse cx="178" cy="600" rx="120" ry="18" fill="#0b2a1c" opacity=".18"/><path d="M128 604C158 560 152 440 146 330H212C206 440 204 560 236 604 210 596 196 600 182 606 166 600 150 598 128 604Z" fill="url(#fwBark)"/><path d="M200 400C260 380 300 372 344 372" stroke="#7d5230" stroke-width="20" stroke-linecap="round" fill="none"/>
    <g fill="url(#fwLeaf)"><circle cx="70" cy="260" r="78"/><circle cx="290" cy="262" r="84"/><circle cx="180" cy="176" r="112"/><circle cx="180" cy="286" r="74"/><circle cx="350" cy="336" r="46"/></g><circle cx="140" cy="130" r="48" fill="${K[7]}" opacity=".5"/>
    ${snow?'<path d="M78 156C96 62 262 54 286 160 262 138 232 152 206 138 176 154 134 134 78 156Z" fill="#fff" opacity=".94"/><path d="M2 232C14 176 70 170 96 194 60 200 40 208 2 232ZM270 190C320 174 366 200 372 250 344 216 312 206 270 190Z" fill="#fff" opacity=".9"/>':''}`;
  if(has('treehouse'))s+=`<g><rect x="98" y="396" width="176" height="14" rx="5" fill="#8b5a35"/><path d="M112 410L150 448M262 410L214 448" stroke="#6b4527" stroke-width="9" stroke-linecap="round"/><rect x="118" y="306" width="136" height="92" rx="6" fill="#c68a55"/><g stroke="#a66f40" stroke-width="3"><path d="M118 328H254M118 351H254M118 374H254"/></g><path d="M100 312L186 250 272 312Z" fill="${snow?'#fff':'#b8503f'}"/><path d="M100 312L186 250 272 312 258 316 186 266 114 316Z" fill="#8d3a2d"/><rect x="172" y="342" width="34" height="56" rx="16" fill="#6b4527"/><circle cx="199" cy="372" r="3" fill="#ffd978"/><rect x="130" y="332" width="30" height="28" rx="6" fill="${windows}"/><rect x="218" y="332" width="26" height="28" rx="6" fill="${windows}"/><path d="M145 332V360M130 346H160M231 332V360M218 346H244" stroke="#8b5a35" stroke-width="3"/><g stroke="#8b5a35" stroke-width="5" stroke-linecap="round"><path d="M176 410V592M202 410V592M176 440H202M176 470H202M176 500H202M176 530H202M176 560H202"/></g></g>`;
  if(has('swing'))s+=`<g class="fw-swing"><path d="M296 376V520M340 374V520" stroke="#e9dcc0" stroke-width="4"/><rect x="284" y="516" width="68" height="11" rx="5" fill="#a9744a"/></g>`;
  if(has('lanterns'))s+=`<path d="M262 330C330 400 420 392 492 300" fill="none" stroke="#5b4a36" stroke-width="3"/>${[[300,362,'#f27d6b'],[348,381,'#ffc94d'],[398,378,'#7cc6f2'],[444,352,'#9fd67d']].map(([x,y,c],i)=>`<g class="fw-lamp l${i}"><circle cx="${x}" cy="${y+14}" r="30" fill="url(#fwGlow)" opacity="${night?1:.4}"/><rect x="${x-10}" y="${y}" width="20" height="27" rx="9" fill="${c}"/><path d="M${x-6} ${y}H${x+6}M${x-6} ${y+27}H${x+6}" stroke="#5b4a36" stroke-width="3"/></g>`).join('')}`;
  if(has('lanterns'))s+=tree(500,520,1.15,0);
  if(has('garden'))s+=`<g transform="translate(1010 556)"><path d="M-84 0L-62-26H62L84 0Z" fill="#7a4d2c"/><path d="M-72-6H72M-68-15H68" stroke="#5f3a20" stroke-width="4"/>${[-52,-26,0,26,52].map((x,i)=>`<g transform="translate(${x} -14)"><path d="M0 0C-8-10-9-16-7-22 0-16 2-10 0 0ZM0 0C8-10 9-16 7-22 0-16-2-10 0 0Z" fill="#4c9a4c"/>${i%2?'<circle cy="-1" r="6" fill="#e2563f"/>':'<path d="M-5-2H5L0 9Z" fill="#f08b35"/>'}</g>`).join('')}</g>`;
  if(has('flowers'))s+=[[392,596,'#f0655c'],[414,606,'#ffc94d'],[436,595,'#c987e8'],[458,607,'#f78fb3'],[480,597,'#f0655c'],[404,620,'#c987e8'],[428,622,'#ff9b54'],[452,624,'#ffc94d'],[476,620,'#f78fb3']].map(([x,y,c])=>tulip(x-148,y+56,c)).join('');
  return s+'</svg>';}
/* things standing in the scene, back to front; extra units plant blooms along the bottom */
function fwThings(n){const t=FW_ITEMS.slice(0,n).map((x,i)=>x[4]==null?null:{i,e:x[1],x:x[4],y:x[5],s:x[6],m:x[7]}).filter(Boolean);
  for(let i=FW_ITEMS.length;i<n;i++){const k=i-FW_ITEMS.length;t.push({i,e:fwItem(i).e,x:k%3===1?88+(k*5)%10:2+(k*11)%30,y:k%3===2?76+k%4:96+k%5,s:3.6,m:''});}
  return t.sort((a,b)=>a.y-b.y);}
function fwPage(){
  const n=TESTER&&FW_SHOW!=null?FW_SHOW:fwDone(),u=fwNextUnit(),nx=fwItem(n),p=PROF()||{track:'kids',level:'A1'},st=leoStage(p.track,p.level),left=u?u.lessons.filter(l=>!lessonDone(l.id)).length:0,eq=leoEq(true),snow=fwSeason(new Date().getMonth())==='winter';
  const src=st?(_eqAny(eq)?leoDressedSrc(st.rig,'w',eq):st.rig.w):'';
  return `${pxCrumbs(PX_HOME(),['🌳 '+T2('Leo’s world','Świat Leo')])}<div class="fw-wrap" id="fwWrap"><div class="fw-world" id="fwWorld">${fwScene(n)}
    ${fwThings(n).map(o=>`<button class="fw-it ${o.m?'fm-'+o.m:''}" style="left:${o.x}%;top:${o.y}%;font-size:calc(var(--fw)*${o.s/100});--d:${-(o.i*1.37%5).toFixed(2)}s" aria-label="${pxL(fwItem(o.i).en+'¦'+fwItem(o.i).pl)}" onclick="fwTap(${o.i},this)"><span>${o.e}</span></button>`).join('')}
    ${src?`<div class="fw-leo px-leo"><img src="${src}" alt="Leo"></div>`:''}${snow?`<div class="fw-snow" aria-hidden="true">${Array.from({length:26},(_,i)=>`<i style="left:${(i*39)%100}%;--s:${3+i%4*1.6}px;animation-duration:${7+i%5*1.7}s;animation-delay:${-(i*1.9)%12}s"></i>`).join('')}</div>`:''}</div></div>
   <div class="panel fw-info"><div><h2 class="title">${n?T2(`Things in the forest: ${n}`,`Rzeczy w lesie: ${n}`):T2('A forest that grows with you','Las, który rośnie razem z Tobą')} 🌳</h2>
     <p class="sub">${u?(T2(`Finish the unit “${u.title}” to add`,`Ukończ dział „${u.title}”, a w lesie pojawi się`)+` <b class="tc-raw">${T2(nx.en,nx.pl)}</b> ${nx.e}. ${T2(`Lessons left: ${left}.`,`Zostało lekcji: ${left}.`)}`):T2('You have finished every unit. This forest is all yours!','Wszystkie działy ukończone. Cały las jest Twój!')}</p></div>
     ${u&&nextInLevel(p.track,p.level)?`<button class="btn btn-gold" onclick="openLesson('${nextInLevel(p.track,p.level).id}')">${T2('Next lesson','Następna lekcja')} →</button>`:''}</div>
   ${n?`<div class="panel fw-bag"><h3>${T2('Tap to hear the English word','Dotknij, aby usłyszeć angielskie słowo')}</h3><div>${Array.from({length:n},(_,i)=>fwItem(i)).map((x,i)=>`<button onclick="fwTap(${i})"><span>${x.e}</span><b class="tc-raw">${x.en}</b>${LANG==='pl'?`<small class="tc-raw">${x.pl}</small>`:''}</button>`).join('')}</div></div>`:''}
   ${TESTER?`<div class="rw-tester">🧪 ${[0,6,14,24,34,45].map(k=>`<button class="btn secondary" onclick="FW_SHOW=${k};pxDraw(1)">${k}</button>`).join('')}</div>`:''}`;}
let FW_SHOW=null;
function fwTap(i,el){const x=fwItem(i);try{speak(x.en);}catch(e){}_comboToastText(`${x.e} ${x.en}${LANG==='pl'?' = '+x.pl:''}`);if(el&&!pxStill()){const s=el.firstElementChild;s.getAnimations&&s.animate([{transform:'none'},{transform:'translateY(-14%) scale(1.18)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,1.4,.5,1)'});}}
pxPart({id:'forest',e:'🌳',t:['Leo’s world','Świat Leo'],n:()=>{const n=fwDone();return n?T2(`Things in the forest: ${n}`,`Rzeczy w lesie: ${n}`):T2('Grows with every unit','Rośnie z każdym działem');},page:fwPage,
  after:()=>{const w=$('fwWrap');if(w)w.scrollLeft=(w.scrollWidth-w.clientWidth)*.42;}});
/* the lesson that completes a unit shows what it brought */
(function(){const _fin=rLessonFinish;rLessonFinish=function(){const a=fwDone(),h=_fin.apply(this,arguments),l=activeLesson,b=fwDone();if(l&&b>a)l._fw=b-1;if(!l||l._fw==null)return h;const x=fwItem(l._fw);
  return h.replace('<div class="star-row">',`<div class="fw-new"><span>${x.e}</span><div><small>${T2('New in Leo’s world','Nowość w świecie Leo')}</small><b class="tc-raw">${T2(x.en,x.pl)}</b></div><button class="btn secondary" onclick="showCourse();nav('forest')">${T2('See it','Zobacz')}</button></div><div class="star-row">`);};})();
