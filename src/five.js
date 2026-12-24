/* ---------- 5-MINUTE MODE: one button on the home page. A few old words, one new thing and one game, different every time ---------- */
const FV_GAMES=['memory','wheel','spell','balloon'];
function fvPlan(){const p=PROF();if(!p)return null;const tid=p.track,ok=w=>w&&w.en&&w.pl&&!/</.test(w.emoji||'');
  const cards=l=>[].concat(...l.zones.filter(z=>z.type==='cards').map(z=>z.cards)).filter(ok),nx=nextInLevel(tid,p.level),ls=levelUnitsLessons(tid,p.level);
  let old=pxDistinct([...shuffle(drDueWords(tid)).slice(0,3),...shuffle(mwAll()).slice(0,2).map(w=>({en:w.en,pl:w.pl,emoji:mwPic(w)})),...drRefreshWords(tid,[],6)].filter(ok),5);
  const have=new Set(old.map(w=>w.en.toLowerCase())),pool=shuffle(cards(nx||ls[Math.floor(Math.random()*ls.length)]||{zones:[]})).filter(w=>!have.has(w.en.toLowerCase())&&!old.some(o=>o.pl===w.pl));
  const fresh=pxDistinct(pool,Math.max(3,6-old.length));if(old.length+fresh.length<4)return null;return {old,fresh,all:old.concat(fresh)};}
function openFive(){const P=fvPlan();if(!P){const n=nextInLevel(PROF().track,PROF().level);if(n)openLesson(n.id);return;}
  const all=P.all,pic=all.filter(w=>w.emoji),letters=all.filter(w=>/^[a-z]{3,10}$/i.test(w.en)),z=[];
  let n=0;try{n=+localStorage.getItem('lg_five')||0;localStorage.setItem('lg_five',n+1);}catch(e){}
  const can={memory:all.length>=4,wheel:all.length>=6,spell:letters.length>=3,balloon:pic.length>=5&&pxKids()},games=FV_GAMES.filter(g=>can[g]),g=games[n%games.length];
  if(P.old.length>=4)z.push({type:'find',label:T2('Warm-up','Rozgrzewka'),cards:P.old,rounds:P.old.length,title:T2('Do you remember these? 🔎','Pamiętasz te słówka? 🔎')});
  z.push({type:'cards',label:T2('New words','Nowe słówka'),title:T2('Something new','Coś nowego'),cards:P.fresh});
  z.push({type:'match',label:T2('Match','Połącz'),pairs:all.slice(0,8)});
  z.push(g==='wheel'?{type:'wheel',label:T2('Fortune Wheel','Koło fortuny'),items:all}:g==='spell'?{type:'spell',label:T2('Spell it','Przeliteruj'),words:letters.slice(0,5).map(w=>({word:w.en,emoji:w.emoji||'📝'}))}
    :g==='balloon'?{type:'balloon',label:T2('Balloon Pop','Baloniki'),cards:pic,rounds:6}:{type:'memory',label:'Memory',pairs:all.slice(0,6).map(w=>({emoji:w.pl,word:w.en})),sub:T2('Flip two cards. The word and its meaning must match.','Odkryj dwie karty. Słowo i jego znaczenie muszą do siebie pasować.')});
  const names={memory:T2('a memory game','gra memory'),wheel:T2('the fortune wheel','koło fortuny'),spell:T2('a spelling game','gra w literowanie'),balloon:T2('balloon pop','baloniki')};
  pxOpen({id:'five',tag:['5 minutes','5 minut'],title:T2('Five minutes of English','Pięć minut angielskiego'),emoji:'⏱️',intro:T2('Short, mixed and different every time.','Krótko, różnorodnie i za każdym razem inaczej.'),words:all,zones:z,
    hello:`${P.old.length>=4?`<span>🔁 <b>${P.old.length}</b> ${T2('words you know','znane słówka')}</span>`:''}<span>✨ <b>${P.fresh.length}</b> ${T2('new words','nowe słówka')}</span><span>🎲 ${names[g]}</span>`,
    done:()=>({c:pxDone('five-'+localDay(),5)})});}
(function(){
  const _rc=renderCourse;renderCourse=function(){const r=_rc.apply(this,arguments);try{
    const b=document.querySelector('#courseView .my-hero .my-continue');if(b&&!VIEW.track&&!document.querySelector('.fv-btn')&&PROF()){b.insertAdjacentHTML('afterend',`<button class="btn secondary fv-btn" onclick="openFive()">⏱️ ${T2('Only 5 minutes? Quick mix','Masz tylko 5 minut? Szybki miks')}</button>`);emojify(document.querySelector('.fv-btn'));}
  }catch(e){console.warn('five',e);}return r;};
})();
