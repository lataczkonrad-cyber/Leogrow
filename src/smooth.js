
/* ===== Smoother motion (2026-12-20) =====
   - each new lesson step and each new course page glides in (short fade + small rise)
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

  // lesson steps
  if(typeof go==='function'){
    const _go=go;
    go=function(i){const before=current;const r=_go.apply(this,arguments);
      const biz=typeof bzOn==='function'&&bzOn();   // Business lessons bring in their own cards (biz.js), the tabs stay still
      if(current!==before&&!biz)enter(document.getElementById('panel'),12,280);return r;};
  }

  // course pages: animate only when the page really changes (not on small refreshes)
  if(typeof renderCourse==='function'){
    const _rc=renderCourse;let lastKey=null;
    renderCourse=function(){const r=_rc.apply(this,arguments);
      try{
        const v=(typeof VIEW!=='undefined'&&VIEW)||{};
        const key=[v.track,v.level,v.tab,v.unit,document.body.className.indexOf('in-lesson')>=0].join('|');
        if(key!==lastKey){
          if(lastKey!==null&&v.track!=='business'){const m=document.querySelector('#courseView .course-main')||document.getElementById('courseView');enter(m,8,240);}
          lastKey=key;
        }
      }catch(e){}
      return r;};
    const _sc=showCourse;
    showCourse=function(){const r=_sc.apply(this,arguments);
      enter(document.querySelector('#courseView .course-main')||document.getElementById('courseView'),8,260);return r;};
  }

  // balloon pop: freeze the balloon at its current height before the pop animation replaces the rise
  if(typeof bpPick==='function'){
    const _bp=bpPick;
    bpPick=function(idx,el){
      try{if(el&&!(typeof BP!=='undefined'&&BP.answered)){const t=getComputedStyle(el).translate;if(t&&t!=='none')el.style.translate=t;}}catch(e){}
      return _bp.apply(this,arguments);};
  }
})();
