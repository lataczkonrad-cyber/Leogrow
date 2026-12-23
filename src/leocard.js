/* ---------- Leo profile card (2026-12-21, user picked it from mockups) ----------
   Leo has no navy square of his own any more (his pictures are clear cut-outs, see lemurs.py).
   Where the app shows "your Leo" (shop, right column) he stands inside a navy card with a thin gold
   outline, next to his name, level and progress to the next Leo. Elsewhere his picture sits in a
   small navy card with the same gold outline (leocard.css). */
const LEO_N={baby:1,little:2,kid:3,teen:3,adult:4,senior:5};          // which of the five Leos
const LEO_ACC={baby:'#2f8f6b',little:'#2a6fd0',kid:'#e8b43a',teen:'#e8b43a',adult:'#e0705a',senior:'#9b7be8'};
const LEO_SIZE={baby:.58,little:.7,kid:.86,teen:.86,adult:1,senior:1};  // Leo grows from card to card
/* the levels that share this Leo, how far the learner is through them, and the next Leo */
function leoCardInfo(track,level){
  const t=TRACKS.find(x=>x.id===track),s=t&&leoStage(track,level);if(!s)return null;
  const lvls=t.levels.filter(l=>{const x=leoStage(track,l);return x&&x.rig.w===s.rig.w;});
  const ls=lvls.flatMap(l=>levelUnitsLessons(track,l)),done=ls.filter(l=>lessonDone(l.id)).length;
  const st=leoTrackStages(t),ci=st.findIndex(x=>x.rig.w===s.rig.w);
  return {t,s,lvls,pct:ls.length?Math.round(done/ls.length*100):0,next:st[ci+1]||null};
}
function leoCardHtml(track,level,cls){
  const I=leoCardInfo(track,level);if(!I)return '';const {s,lvls,pct,next}=I;
  const range=lvls.length>1?lvls[0]+'–'+lvls[lvls.length-1]:lvls[0];
  const goal=next?T2(`${pct}% to ${next.name}`,`${pct}% do: ${next.name}`):T2('Top level · all grown up','Najwyższy poziom · Leo jest dorosły');
  return `<div class="leo-card ${cls||''}" style="--acc:${LEO_ACC[s.key]||'#e8b43a'};--lk:${LEO_SIZE[s.key]||1}" ${/lcd-lesson/.test(cls||'')?'':`onclick="nav('${track}','${level}')" role="button" tabindex="0"`}>
    <div class="lcd-txt"><span class="lcd-chip"><i></i>${range} · ${T2(`${LEO_N[s.key]||1} OF 5`,`${LEO_N[s.key]||1} Z 5`)}</span>
      <b class="lcd-name">${s.name}</b>
      <div class="lcd-bar"><i style="width:${next?pct:100}%"></i></div><small class="lcd-goal">${goal}</small></div>
    <img class="lcd-leo" src="${s.rig.w}" alt="${s.name}" draggable="false"></div>`;
}
/* cut out one <div …>…</div> (with everything inside it), starting at `from` */
function _divSpan(h,from){const a=h.indexOf(from);if(a<0)return null;let d=0,i=a;const re=/<\/?div\b/g;re.lastIndex=a;let m;
  while((m=re.exec(h))){d+=m[0]==='<div'?1:-1;if(d===0){const e=h.indexOf('>',m.index)+1;return [a,e];}}return null;}
(function(){
  /* shop: the card instead of the Leo picture in the hero */
  if(typeof s2Hero==='function'){const _h=s2Hero;s2Hero=function(){let h=_h.apply(this,arguments);const p=PROF(),sp=p&&_divSpan(h,'<div class="rw-hero-leo">');
    if(sp)h=h.slice(0,sp[0])+`<div class="rw-hero-leo lcd-wrap">${leoCardHtml(p.track,p.level)}</div>`+h.slice(sp[1]);return h;};}
  /* right column (tablet/PC): the card instead of the old "Your Leo" box */
  const _sp=sidePanels;sidePanels=function(){let h=_sp.apply(this,arguments);const p=PROF(),sp=p&&_divSpan(h,'<div class="sp-card sp-leo"');
    if(sp)h=h.slice(0,sp[0])+leoCardHtml(p.track,p.level,'sm sp-lcd')+h.slice(sp[1]);return h;};
})();
/* lessons: the start page shows Leo standing beside the title on a tree stump, with his name and
   progress to the next Leo (user picked "option 1" 2026-12-21; the navy card looked out of place there) */
const LW_LEAVES=[['7%','72%','21%','-152deg','0s'],['8%','70%','17%','-112deg','-1.7s'],['93%','73%','20%','-24deg','-3.1s'],['92%','71%','15%','-66deg','-.8s']].map(l=>`<i style="--x:${l[0]};--y:${l[1]};--w:${l[2]};--r:${l[3]};--d:${l[4]}"></i>`).join('');
(function(){const _rl=renderLemur;renderLemur=function(id){const h=_rl.apply(this,arguments);
  const u=id==='big'&&typeof activeLesson!=='undefined'&&activeLesson&&activeLesson.unit;if(!u)return h;
  const I=leoCardInfo(u.track,u.level);if(!I)return h;const {s,pct,next}=I;
  return `<div class="lw-spot" style="--acc:${LEO_ACC[s.key]||'#e8b43a'}"><div class="lw-stage"><span class="lw-glow"></span><span class="lw-floor">${LW_LEAVES}</span>${h}</div>
    <div class="lw-name"><b>${s.name}</b><span class="lw-lv">${LEO_N[s.key]||1}/5</span></div>
    <div class="lw-prog"><div class="lw-bar"><i style="width:${next?pct:100}%"></i></div><small>${next?T2(`${pct}% to ${next.name}`,`${pct}% do: ${next.name}`):T2('All grown up','Leo jest dorosły')}</small></div></div>`;};})();
