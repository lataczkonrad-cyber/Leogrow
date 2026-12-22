
/* ---------- Learning log: what was finished, when and how it went ----------
   One entry per finished lesson, shared by teacher mode (teacher.js) and the weekly parent report.
   C.hist[id] = {l:lesson id, k:'L' normal | 'B' Business | 'R' review, d:'YYYY-MM-DD' local day, t:ms,
                 s:stars 1-3, p:percent of answers right (or null), m:seconds spent, f:1 = first time finished,
                 w:[[en,pl],…] words missed in that run (max 12)}
   Kept for 180 days and merged across devices. (C.ch.log stays as it is: chests and challenges count from it.) */
const HIST_DAYS=180, HIST_WORDS=12;
let _HL=null; // the lesson being done now: {id, first, ok, bad, w:Map, s0, key}
function HIST(){return C.hist=C.hist||{};}
function _histTrim(h){const keep=Date.now()-HIST_DAYS*864e5;Object.keys(h).forEach(k=>{if(!h[k]||(h[k].t||0)<keep)delete h[k];});return h;}
/* entries oldest first; days are 'YYYY-MM-DD' and both are optional and included */
function histList(from,to,C0){return Object.values((C0||C).hist||{}).filter(e=>(!from||e.d>=from)&&(!to||e.d<=to)).sort((a,b)=>a.t-b.t);}
/* words missed most in that time: [{en,pl,n}] */
function histWeak(from,to,max,C0){const m={};histList(from,to,C0).forEach(e=>(e.w||[]).forEach(([en,pl])=>{const x=m[en]||(m[en]={en,pl,n:0});x.n++;}));
  return Object.values(m).sort((a,b)=>b.n-a.n).slice(0,max||99);}
function _histSave(kind,stars,pct,words){
  const R=_HL,l=activeLesson;if(!R||!l||R.id!==l.id)return;
  const h=HIST();if(!R.key)R.key=_uid();
  h[R.key]={l:l.id,k:kind,d:localDay(),t:Date.now(),s:stars,p:pct,m:Math.max(0,(todayRec().s||0)-R.s0),f:R.first?1:0,w:words.slice(0,HIST_WORDS)};
  _histTrim(h);saveProgress();
}
(function(){
  const _ol=openLesson;openLesson=function(){const r=_ol.apply(this,arguments);
    const l=activeLesson;_HL=l?{id:l.id,first:!l.review&&!lessonDone(l.id),ok:0,bad:0,w:new Map(),s0:todayRec().s||0,key:null}:null;return r;};
  const _as=addScore;addScore=function(){if(_HL)_HL.ok++;return _as.apply(this,arguments);};
  const _rw=registerWrongAnswer;registerWrongAnswer=function(){if(_HL)_HL.bad++;return _rw.apply(this,arguments);};
  const _mw=missWord;missWord=function(w){if(_HL&&w&&w.en){const x=WORD_IDX.en[w.en.toLowerCase()]||w;if(x.pl)_HL.w.set(x.en,x.pl);}return _mw.apply(this,arguments);};
  const _fin=rLessonFinish;rLessonFinish=function(){
    const l=activeLesson,stars=l?lessonStarsNow():0,h=_fin.apply(this,arguments);
    if(l&&_HL&&!_HL.key){const n=_HL.ok+_HL.bad;_histSave(l.review?'R':'L',stars,n?Math.round(100*_HL.ok/n):null,[..._HL.w]);}
    return h;};
  /* Business lessons have their own finish page; going back and correcting answers updates the same entry */
  const _bf=bzFinish;bzFinish=function(){
    const h=_bf.apply(this,arguments);let ok=0,n=0,any=false;
    bzSecs().forEach((z,i)=>z.ex.forEach((e,j)=>{if(!e.g)return;const r=BZR[i+':'+j];if(r){any=true;ok+=r[0];n+=r[1];}else if(activeLesson.test)n+=bzItems(e);}));
    const p=any&&n?Math.round(100*ok/n):null;
    _histSave('B',p==null?1:p>=90?3:p>=70?2:1,p,BZ_MISS.map(x=>[x.en,x.pl]));
    return h;};
  const _lp=loadProgress;loadProgress=function(){_lp.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(d&&d.C&&d.C.hist)C.hist=d.C.hist;}catch(e){}};
  const _mp=mergeProgress;mergeProgress=function(a,b){const o=_mp.apply(this,arguments);
    const x=(a.C&&a.C.hist)||{},y=(b.C&&b.C.hist)||{},h=Object.assign({},y);
    Object.entries(x).forEach(([k,e])=>{if(!h[k]||(e.t||0)>=(h[k].t||0))h[k]=e;});
    o.C.hist=_histTrim(h);return o;};
})();
