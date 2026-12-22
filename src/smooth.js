
/* ===== Smoother motion (2026-12-20) =====
   - each new course page fades in (its blocks then rise one by one, see motion.js)
   - a popped balloon stays where it was tapped instead of jumping off the field */
(function(){
  const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const EASE='cubic-bezier(.2,.8,.2,1)';
  function enter(el,dy,ms){
    if(!el||RM.matches||!el.animate)return;
    try{
      if(el._lgEnter)el._lgEnter.cancel();
      const kf=dy?[{opacity:0,transform:'translateY('+dy+'px)'},{opacity:1,transform:'none'}]:[{opacity:0},{opacity:1}];
      el._lgEnter=el.animate(kf,{duration:ms||260,easing:EASE});
      el._lgEnter.onfinish=()=>{el._lgEnter=null;};
    }catch(e){}
  }
  window.lgEnter=enter;

  // (lesson steps: see motion.js)

  // course pages: animate only when the page really changes (not on small refreshes)
  if(typeof renderCourse==='function'){
    const _rc=renderCourse;let lastKey=null;
    renderCourse=function(){const r=_rc.apply(this,arguments);
      try{
        const v=(typeof VIEW!=='undefined'&&VIEW)||{};
        const key=[v.track,v.level,v.tab,v.unit,document.body.className.indexOf('in-lesson')>=0].join('|');
        if(key!==lastKey){
          if(lastKey!==null&&v.track!=='business'){   // Business pages bring themselves in (biz.js)
            const m=document.querySelector('#courseView .course-main')||document.getElementById('courseView');enter(m,0,220);if(window.mtPage)mtPage(m);}
          lastKey=key;
        }
      }catch(e){}
      return r;};
    const _sc=showCourse;
    showCourse=function(){const r=_sc.apply(this,arguments);
      const m=document.querySelector('#courseView .course-main')||document.getElementById('courseView');enter(m,0,220);if(window.mtPage)mtPage(m);return r;};
  }

  // balloon pop: freeze the balloon at its current height before the pop animation replaces the rise
  if(typeof bpPick==='function'){
    const _bp=bpPick;
    bpPick=function(idx,el){
      try{if(el&&!(typeof BP!=='undefined'&&BP.answered)){const t=getComputedStyle(el).translate;if(t&&t!=='none')el.style.translate=t;}}catch(e){}
      return _bp.apply(this,arguments);};
  }
})();
