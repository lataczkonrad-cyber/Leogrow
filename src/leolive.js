/* ---------- Leo moves like a real animal (2026-12-23) ----------
   The five Leo pictures are bent with WebGL instead of being moved as flat pictures: the chest breathes, the head
   turns in depth and follows the finger, the eyes look around and blink, the ears twitch, the waving Leos wave from the
   elbow and wrist, the weight shifts from foot to foot (the feet stay on the ground) and the tail bends along its length.
   - Where to bend each Leo: MOVES in lemurs.py (rig.m). Clothes are drawn on the same mesh, so they follow him.
   - One hidden WebGL canvas (GL) draws every Leo; each place on the page gets a small 2D canvas (.leo-live) on top of
     its still picture. No WebGL, or "reduce motion" switched on: the still picture stays.
   - The eyes and eyebrows move inside the picture, in the fragment shader. His mouth never moves: it is always the drawn one
     (user, 2026-12-27: "bliking is okay, eyes are okay, delete mouth shit").
   - CHAR: every Leo has his own character. He gets sleepy when nobody touches the screen.
   - A "mind" (LeoMind) decides what he does. It outlives redraws of the page, so a re-render never makes him jump. */
const LeoLive=(function(){
  const off={poke(){},feel(){},scan(){},items:[]};
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return off;
  const clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a),ease=t=>t*t*t*(t*(t*6-15)+10),bump=(t,c,w)=>Math.exp(-(t-c)*(t-c)/w/w),step=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));

  /* ===== drawing ===== */
  /* the mesh covers more than the picture's square: room for the tail, tall hats and jumps */
  const DOM={x0:-.2,y0:-.5,x1:1.2,y1:1.06},WEAR={x:-25,y:-50,s:150},BONES=9;
  const VS_BODY=`attribute vec2 aP;attribute vec4 aW;attribute vec4 aV;varying vec2 vP;varying float vFur,vCap;
    uniform vec4 uView,uHead,uEar,uArm,uBody,uPose,uTurn,uLimb;uniform vec2 uNeck,uSh;uniform float uCape,uHat,uCapA,uLayer;uniform vec4 uCap;
    vec2 rot(vec2 p,vec2 c,float a){float s=sin(a),k=cos(a);p-=c;return c+vec2(p.x*k-p.y*s,p.x*s+p.y*k);}
    // the whole-body part: breathing, leaning, crouching, jumping (the feet stay where they are)
    vec2 whole(vec2 p){float h=clamp((uBody.w-p.y)/(uBody.w-uHead.y),0.,1.25);
      float chest=smoothstep(uBody.z,mix(uBody.z,uBody.y,.55),p.y)*(1.-smoothstep(uBody.y+.02,uBody.y-.06,p.y));
      p.x+=(p.x-uBody.x)*chest*uPose.x*.05;p.y-=uPose.x*.0075*smoothstep(0.,.75,h);
      p.x+=uPose.y*pow(h,1.5)-uPose.y*.55*exp(-(h-.42)*(h-.42)/.04);p.y+=abs(uPose.y)*.12*h;
      p.x=mix(p.x,uBody.x+(p.x-uBody.x)*(1.+uPose.z*.45),1.);p.y=uBody.w+(p.y-uBody.w)*(1.-uPose.z);p.y-=uPose.w;return p;}
    void main(){vec2 p=aP;vP=aP;
      // the cap is stiff: every point of it makes the same move, so it never squashes and its badge never bends (uHat = a hat from the shop)
      vec2 c=(rot(aP,uCap.xy,-uCapA)-uCap.xy)/uCap.zw;c*=c;float cap=max(uHat,1.-smoothstep(1.04,1.8,sqrt(sqrt(dot(c,c))))),hd=max(uHat,aW.x*(1.-uLayer));
      p=rot(p,uEar.xy,uTurn.w*aW.y*(1.-cap)*(1.-uLayer));p=rot(p,uEar.zw,uLimb.w*aW.z*(1.-cap)*(1.-uLayer));
      p=rot(p,uArm.zw,uLimb.y*aV.x*uLayer);p=rot(p,uArm.xy,uLimb.x*aW.w*uLayer);p=rot(p,uSh,uLimb.z*aV.y*uLayer);
      // the head is an egg shape turned in depth: the nose moves most, the ears a little the other way
      vec2 q=(aP-uHead.xy)/uHead.zw;float r=dot(q,q);
      float z=sqrt(max(0.,1.-min(r,1.)))*.62-.16*smoothstep(.8,1.5,r)+aV.z*.42;
      vCap=cap;vFur=(1.-cap)*mix(.55*(1.-aV.x)*(1.-aW.w*.6)*smoothstep(uBody.w,uBody.w-.12,aP.y),smoothstep(.5,1.,r),aW.x*(1.-uLayer));
      p+=hd*uHead.zw*mix(vec2(z*uTurn.x-(1.-cos(uTurn.x))*q.x,z*uTurn.y-(1.-cos(uTurn.y))*q.y),vec2(.38,.46)*uTurn.xy,cap);
      p=rot(p,uNeck,uTurn.z*hd);
      p.x+=uCape*aV.w;
      p=whole(p);gl_Position=vec4((p-uView.xy)/uView.zw*2.-1.,0.,1.);gl_Position.y*=-1.;}`;
  const VS_TAIL=`attribute vec2 aP;attribute float aU;varying vec2 vP;varying float vFur,vCap;uniform vec4 uView,uBone[${BONES}];uniform vec2 uRest[${BONES}];
    vec2 b(int i,vec2 p){vec2 d=p-uRest[i];vec4 t=uBone[i];return t.xy+vec2(d.x*t.z-d.y*t.w,d.x*t.w+d.y*t.z);}
    void main(){vP=aP;vCap=0.;vFur=.5+aU*.09;float f=clamp(aU,0.,${BONES-1}.);int i=int(min(floor(f),${BONES-2}.));vec2 p=mix(b(i,aP),b(i+1,aP),f-float(i));
      gl_Position=vec4((p-uView.xy)/uView.zw*2.-1.,0.,1.);gl_Position.y*=-1.;}`;
  /* the eyes: the iris slides inside the dark eye patch, and the lids close over it */
  const FS=`precision highp float;varying vec2 vP;varying float vFur,vCap;uniform vec4 uBrow,uAir;uniform float uWide,uPart;uniform float uCheek,uCapA;uniform vec4 uCap;uniform vec2 uLine[6];
    // the raised arm is a layer of its own, cut out along uLine, so it can pass in front of his face (uPart: 1 = only the arm, -1 = all but the arm)
    float armSide(vec2 p){float x=uLine[0].y;for(int i=0;i<5;i++)x=mix(x,mix(uLine[i].y,uLine[i+1].y,clamp((p.y-uLine[i].x)/(uLine[i+1].x-uLine[i].x),0.,1.)),step(uLine[i].x,p.y));
      float d=p.x-x,low=smoothstep(uPart>0.?uLine[1].x+.02:9.,uLine[1].x+.05,p.y)*.016;return uPart>0.?1.-smoothstep(low-.001,low+.002,d):smoothstep(-.002,.001,d);}
    // the eyebrows are the dark fur above the eyes: up (uBrow.x) or inner ends up (uBrow.y). uWide = eyes wide open
    vec2 brow(vec2 u,vec4 e,float side){vec2 q=(vP-e.xy)/e.zw;vec2 k=vec2(q.x/1.7,(q.y+1.75)/.95);k*=k;float g=exp(-k.x*k.x-k.y)*(1.-vCap);
      u.y+=g*e.w*(uBrow.x*.5+uBrow.y*side*clamp(q.x,-1.3,1.3)*.42);u-=(vP-e.xy)*uWide*.17*(1.-smoothstep(.95,1.75,length(q)));return u;}
    uniform sampler2D uTex,uWear;uniform vec4 uEye[2];uniform vec4 uLook;uniform vec3 uKind;
    vec4 eye(vec4 c,vec4 e,float shut){vec2 q=(vP-e.xy-uLook.xy*e.zw*.5)/(e.zw*vec2(1.42,1.42));float r=length(q);
      // the lid stays inside the dark eye patch: white fur next to it is left alone
      float in1=(1.-smoothstep(.93,1.08,r))*(1.-smoothstep(.74,.9,r)*smoothstep(.25,.6,min(c.r,min(c.g,c.b))));
      float curve=.34*(1.-q.x*q.x),top=mix(-1.25,.14+curve,shut),low=mix(mix(1.3,.52+.3*(q.x*q.x-1.)*.4,uCheek),.18+curve,shut);
      float lid=max(1.-smoothstep(top-.07,top+.07,q.y),smoothstep(low-.05,low+.05,q.y))*in1*step(.002,shut+uCheek);
      float ly=(q.y-top)/.085,lash=exp(-ly*ly)*in1*shut;
      vec3 skin=mix(vec3(.07,.06,.062),vec3(.36,.31,.29),smoothstep(-.95,.4,q.y)*(1.-smoothstep(.35,1.,abs(q.x))));skin*=mix(1.,.42,smoothstep(top,top+.2,q.y));
      c.rgb=mix(c.rgb,skin*c.a,lid*.97);c.rgb*=1.-.8*lash;return c;}
    void main(){vec2 u=vP;vec4 c=vec4(0.);
      if(uKind.x<1.5){
        // fur: a light breeze, and it trails a little behind every movement
        float sy=sin(u.y*43.+uAir.x*1.7+sin(u.x*31.)*1.3);u+=vFur*(uAir.yz*(.65+.35*sin(u.x*90.+u.y*70.))+vec2(sy,sin(u.x*47.-uAir.x*1.3+u.y*23.)*.6)*.0021);
        if(uKind.x>.5){u=brow(u,uEye[0],1.);u=brow(u,uEye[1],-1.);}
        if(uKind.x>.5)for(int i=0;i<2;i++){vec4 e=uEye[i];float d=length((vP-e.xy)/e.zw);u-=uLook.xy*e.zw*(1.-smoothstep(.95,1.95,d));}
        if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)c=texture2D(uTex,u);
        if(uKind.x>.5){c=eye(c,uEye[0],uLook.z);c=eye(c,uEye[1],uLook.w);}
      }
      if(uPart!=0.)c*=armSide(vP);
      // under a hat from the shop his own cap is taken off, or it would stick out behind it
      if(uBrow.z>.5){vec2 d=vP-uCap.xy;float s=sin(uCapA),k=cos(uCapA);d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/uCap.zw;c*=1.-(1.-smoothstep(1.12,1.2,abs(d.x)))*(1.-smoothstep(.0,.12,d.y))*step(-2.,d.y);}
      // light falling through leaves, only on the lesson pages
      if(uAir.w>0.){vec2 g=vP*vec2(6.5,5.)+vec2(uAir.x*.16,uAir.x*.05);float s=sin(g.x+1.3*sin(g.y*.9+uAir.x*.21))*sin(g.y+1.1*sin(g.x*.8-uAir.x*.17));
        c.rgb=min(c.rgb*mix(vec3(1.),mix(vec3(.90,.92,.93),vec3(1.10,1.07,.99),smoothstep(-.25,.65,s)),uAir.w),vec3(c.a));}
      if(uKind.y>.5){vec2 w=(vP*100.-vec2(${WEAR.x}.,${WEAR.y}.))/${WEAR.s}.;vec4 o=texture2D(uWear,w);c=o+c*(1.-o.a);}
      gl_FragColor=c;}`;
  let gl=null,cv=null,PB=null,PT=null,dead=false,two=false;
  function prog(vs,fs,attrs){const p=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
      if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw new Error(gl.getShaderInfoLog(o));gl.attachShader(p,o);});
    attrs.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;
    for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(p,k);}return {p,u};}
  function start(){if(gl)return true;if(dead)return false;
    try{cv=document.createElement('canvas');cv.width=cv.height=256;const o={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'};
      gl=cv.getContext('webgl2',o);two=!!gl;if(!gl)gl=cv.getContext('webgl',o);if(!gl){dead=true;return false;}
      PB=prog(VS_BODY,FS,['aP','aW','aV']);PT=prog(VS_TAIL,FS,['aP','aU']);
      gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.SCISSOR_TEST);
      // the phone took the graphics memory back: show the still pictures, start again when it returns
      cv.addEventListener('webglcontextlost',e=>{e.preventDefault();items.slice().forEach(drop);RIGS.clear();gl=null;dead=true;});
      cv.addEventListener('webglcontextrestored',()=>{dead=false;gl=null;setTimeout(scan,50);});
      return true;}
    catch(e){console.warn('Leo stays still:',e.message);dead=true;gl=null;return false;}}
  function texture(im){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    if(two)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,two?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return t;}
  const picture=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(()=>ok(i),()=>ok(i)):ok(i);i.onerror=no;i.src=src;});
  function buffer(data,type){const b=gl.createBuffer(),t=type||gl.ARRAY_BUFFER;gl.bindBuffer(t,b);gl.bufferData(t,data,gl.STATIC_DRAW);return b;}

  /* one Leo picture ready to move: two meshes with how strongly each point follows each joint */
  const RIGS=new Map();
  const lerpLine=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}return L[L.length-1][1];};
  /* full = every cell; lean = only the cells with something of Leo in them (about a third), used when he wears nothing extra */
  function grid(x0,y0,x1,y1,nx,ny,f,seen){const at=[],ix=[],lean=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)f(x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny,at);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1,c=[a,b,a+1,a+1,b,b+1];ix.push(...c);if(!seen||seen(x0+(x1-x0)*(i+.5)/nx,y0+(y1-y0)*(j+.5)/ny))lean.push(...c);}
    return {v:buffer(new Float32Array(at)),full:{i:buffer(new Uint16Array(ix),gl.ELEMENT_ARRAY_BUFFER),n:ix.length},lean:{i:buffer(new Uint16Array(lean),gl.ELEMENT_ARRAY_BUFFER),n:lean.length}};}
  /* where a picture is not empty, on a coarse 64 x 64 map with a margin of one square */
  function mapOf(im){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,64,64);const d=x.getImageData(0,0,64,64).data;
    // iPhones sometimes draw nothing here the first time: then every piece of the mesh is used, or his body would be left out
    let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;if(n<60)return null;
    return (u,v)=>{const a=Math.floor(u*64),b=Math.floor(v*64);for(let j=b-1;j<=b+1;j++)for(let i=a-1;i<=a+1;i++)if(i>=0&&j>=0&&i<64&&j<64&&d[(j*64+i)*4+3]>0)return true;return false;};}
  function bodyMesh(m,n,seen){const H=m.head,E=m.ears,N=m.nose,A=m.arm;
    return grid(DOM.x0,DOM.y0,DOM.x1,DOM.y1,n,Math.round(n*(DOM.y1-DOM.y0)/(DOM.x1-DOM.x0)),(x,y,o)=>{
      let arm=0,wrist=0,sh=0;
      if(A){const dx=A[2]-A[0],dy=A[3]-A[1],L=Math.hypot(dx,dy),t=((x-A[0])*dx+(y-A[1])*dy)/L/L;
        arm=step(-.25,.75,t);{const ex=A[0]-m.sh[0],ey=A[1]-m.sh[1];sh=step(.08,1.15,((x-m.sh[0])*ex+(y-m.sh[1])*ey)/(ex*ex+ey*ey));sh=Math.max(sh,arm);}wrist=step(.8,1.35,t);}
      const head=1-step(m.hy[0],m.hy[1],y);
      const ear=([a,b,c,d])=>{const dx=c-a,dy=d-b,L=Math.hypot(dx,dy),t=((x-a)*dx+(y-b)*dy)/L/L,s=((x-a)*dy-(y-b)*dx)/L/L;return step(0,.9,t)*Math.exp(-Math.pow(s/.75,4));};
      const g=(c,rx,ry)=>Math.exp(-Math.pow((x-c[0])/rx,2)-Math.pow((y-c[1])/ry,2));
      const cape=step(m.body[1],m.foot,y)*step(0,.16,Math.abs(x-m.body[0]))+.5*step(m.body[1],m.foot,y);
      o.push(x,y,head,ear(E[0]),ear(E[1]),arm,wrist,sh,g(N,N[2],N[2])*head,cape);},seen);}
  function tailMesh(m,seen){ // resample the middle line into evenly spaced joints, then tie every point to its nearest place on it
    const T=m.tail,seg=[];let tot=0;for(let i=1;i<T.length;i++){const l=Math.hypot(T[i][0]-T[i-1][0],T[i][1]-T[i-1][1]);seg.push(l);tot+=l;}
    const J=[];for(let k=0;k<BONES;k++){let d=tot*k/(BONES-1),i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++;}const t=clamp(d/seg[i],0,1);J.push([T[i][0]+(T[i+1][0]-T[i][0])*t,T[i][1]+(T[i+1][1]-T[i][1])*t]);}
    const xs=T.map(p=>p[0]),ys=T.map(p=>p[1]),pad=.13,x0=Math.min(...xs)-pad,x1=Math.max(...xs)+pad,y0=Math.min(...ys)-pad,y1=Math.max(...ys)+pad;
    const near=(x,y)=>{let w=0,s=0;for(let i=0;i<BONES-1;i++){const [a,b]=[J[i],J[i+1]],dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);
        const d=Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t),k=Math.exp(-d*70);w+=k;s+=k*(i+t);}return w>1e-9?s/w:0;};
    return {J,mesh:grid(x0,y0,x1,y1,30,Math.round(30*(y1-y0)/(x1-x0)),(x,y,o)=>o.push(x,y,near(x,y)),seen)};}
  const tries=new Map(); // how many times a Leo came out empty
  function loadRig(rig){let R=RIGS.get(rig);if(R)return R;R={rig,m:rig.m,ready:false,wear:new Map()};RIGS.set(rig,R);
    R.p=Promise.all([picture(rig.t),picture(rig.f)]).then(async([t,f])=>{ // one piece at a time, so getting Leo ready never holds up the page
      const seen=mapOf(f);for(const job of [()=>{R.tail=texture(t);},()=>{R.front=texture(f);},()=>{R.big=bodyMesh(rig.m,110,seen);},()=>{R.small=bodyMesh(rig.m,48,seen);R.tm=tailMesh(rig.m,mapOf(t));}]){
        await new Promise(r=>setTimeout(r,0));if(!start()||RIGS.get(rig)!==R)return;job();}
      R.ready=true;}).catch(()=>{R.bad=true;});return R;}
  /* clothes: drawn once into a picture that covers the mesh, then worn like a skin */
  function loadWear(R,eq){const k=JSON.stringify([eq.head,eq.face,eq.neck,eq.back]);let w=R.wear.get(k);if(w)return w;w={ready:false};
    if(R.wear.size>12){const [k0,old]=R.wear.entries().next().value;[old.front,old.back,old.hat].forEach(t=>t&&gl.deleteTexture(t));R.wear.delete(k0);}
    R.wear.set(k,w);
    const draw=slots=>{const s=outfitSvg(R.rig.o,eq,slots);if(!s)return Promise.resolve(null);
      return picture('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WEAR.x} ${WEAR.y} ${WEAR.s} ${WEAR.s}" width="1024" height="1024">${OUTFIT_DEFS}${s}</svg>`))
        .then(im=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=7;x.shadowOffsetY=5;x.drawImage(im,0,0,1024,1024);return c;});};
    Promise.all([draw(['back']),draw(['neck','face']),draw(['head'])]).then(([b,f,h])=>{if(!gl)return;w.back=b&&texture(b);w.front=f&&texture(f);w.hat=h&&texture(h);w.ready=true;}).catch(()=>{w.ready=true;});return w;}

  /* ===== what Leo does ===== */
  /* a spring whose goal glides instead of jumping (r = how quickly), so no movement ever starts or stops with a jerk */
  const spring=(s,to,k,d,dt,r)=>{if(s.g===undefined)s.g=to;s.g+=(to-s.g)*(1-Math.exp(-dt*(r||9)));s.v+=((s.g-s.x)*k-s.v*d)*dt;s.x+=s.v*dt;return s.x;};
  /* every Leo has his own character: how quickly he does things (pace), how far he looks around (look),
     how sure he is on his feet (wob) and what he likes to do when nothing happens */
  const CHAR={
    baby:{pace:1.1,look:1.15,wob:1.7,quiet:[5,10],likes:['wobble','tilt','tilt','sniff','perk','rub']},
    little:{pace:1.15,look:1.1,wob:1.25,quiet:[5,10],likes:['wave','hop','tilt','scratch','shake','perk','sniff']},
    kid:{pace:.9,look:.85,wob:.9,quiet:[7,13],likes:['cool','cool','tilt','shake','nod','curl']},
    adult:{pace:1,look:1,wob:1,quiet:[7,13],likes:['wave','wave','scratch','curl','tilt','shake','sniff','perk']},
    senior:{pace:.78,look:.75,wob:.7,quiet:[8,15],likes:['nod','curl','curl','tilt','sniff']}};
  CHAR.teen=CHAR.kid;
  let touched=performance.now();const SLEEPY=28;   // seconds without a touch before he gets sleepy
  class LeoMind{
    constructor(m,key){this.m=m;this.t=rnd(0,20);const who=(/^[a-z]+/.exec(key)||[''])[0];this.C=CHAR[who]||CHAR.adult;this.seat=who==='baby';
      for(const k of ['yaw','pitch','roll','sway','earL','earR','arm','wrist','lift','crouch','mood','cape','wide','brow','worry','cheek'])this[k]={x:0,v:0};
      this.eye={x:0,y:0};this.gaze={x:0,y:0};this.twitch={l:9,r:9};this.look={x:0,y:0};this.follow=0;this.lean=0;this.blink=-1;this.next={blink:rnd(.6,3),look:rnd(.8,2.5),shift:rnd(2,5),ear:rnd(1,5),act:rnd(5,9),tail:rnd(3,8)};
      this.ex={yaw:{x:0,v:0},pitch:{x:0,v:0},roll:{x:0,v:0}};this.act=null;this.jump=0;this.rise=0;this.flick=0;this.tail=Array.from({length:BONES},()=>({x:0,v:0}));this.wave=0;this.breath=0;this.shut=0;this.drow=0;this.sleep=0;this.seen=0;this.h={yaw:0,pitch:0,roll:0,yawV:0,pitchV:0};}
    play(n){if(!this.m.arm)n={wave:'nod',scratch:'rub'}[n]||n;if(this.act&&this.act.n===n&&this.act.t<.35)return;if(this.act&&this.now)this.left={...this.now,t:0};this.act={n,t:0,s:Math.random()<.5?-1:1};} // what is left of the move he was in fades out under the new one
    /* something happened: a tap, a right or a wrong answer, three in a row, the end of a lesson */
    feel(n){this.sleep=0;const N=this.next;if(this.act&&/cheer|party/.test(this.act.n)&&n!=='bad'&&n!=='party')return; // nothing cuts a celebration short
      if(n==='good'){this.play(Math.random()<.55?'hop':'nod');N.act=rnd(5,10);}
      else if(n==='bad'){this.play('sad');N.act=rnd(6,10);}
      else if(n==='cheer'||n==='party'){this.play(n);N.act=rnd(6,10);}
      else if(n==='hello')this.play('wave');
      else{const a=this.m.arm?['wave','hop','tilt','laugh','surprise','scratch']:['hop','tilt','laugh','nod','surprise'];let k;do k=a[Math.floor(Math.random()*a.length)];while(k===this.lastTap);this.lastTap=k;this.play(k);}}
    lookAt(x,y,s){this.follow=s||2.2;this.look.x=x;this.look.y=y;}
    update(dt){const C=this.C;this.t+=dt;const t=this.t,N=this.next;for(const k in N)N[k]-=dt*(k==='blink'?1:C.pace);
      /* nobody there? he slowly gets sleepy; the first touch wakes him up */
      const tired=(performance.now()-touched)/1000>SLEEPY&&!this.act;
      if(tired){this.sleep=Math.min(1,this.sleep+dt/7);}
      else if(this.sleep>0&&(performance.now()-touched)/1000<SLEEPY){if(this.sleep>.3)this.play('wake');this.sleep=0;}
      const zz=this.zz=(this.zz||0)+(ease(this.sleep)-(this.zz||0))*(1-Math.exp(-dt*(this.sleep?1.5:6)));
      /* now and then, on his own */
      if(this.follow>0)this.follow-=dt;
      else if(N.look<=0){const spot=Math.random()<.4&&this.aim&&this.aim(),home=Math.random()<.45;
        this.look.x=spot?spot[0]:home?0:clamp(rnd(-1,1)*C.look,-1,1);this.look.y=spot?spot[1]:home?0:rnd(-.55,.6);N.look=spot?rnd(1.4,2.4):home?rnd(1.6,4):rnd(.8,2.6);if(Math.abs(this.look.x)>.6&&Math.random()<.6)N.blink=Math.min(N.blink,.05);}
      if(N.blink<=0){this.blink=0;N.blink=Math.random()<.16?.3:rnd(2,5.5);}
      if(N.shift<=0){this.lean=rnd(-1,1)*(this.seat?.55:1);N.shift=rnd(3.5,8);}
      if(N.ear<=0){this.twitch[Math.random()<.5?'l':'r']=0;N.ear=Math.random()<.3?.42:rnd(2.5,7);}
      if(N.tail<=0){this.flick=1;N.tail=rnd(5,12);}
      if(N.act<=0&&!this.act){if(this.sleep===0){let a;do a=C.likes[Math.floor(Math.random()*C.likes.length)];while(a===this.lastAct);this.lastAct=a;this.play(a);}N.act=rnd(...C.quiet);}
      /* small movements */
      const W=this.twitch,tw=k=>{W[k]+=dt;return W[k]<.4?Math.pow(Math.sin(Math.PI*W[k]/.4),2)*.2:0;};let yaw=this.look.x*.24,pitch=this.look.y*.17,roll=this.look.x*.035+this.lean*-.03,sway=this.lean*.012*C.wob,earL=-tw('l'),earR=tw('r'),arm=Math.sin(t*1.3)*.03,wrist=Math.sin(t*1.3-.7)*.05,cr=0,mood=.25,jump=0,dr=0,curl=0,lift=0;
      /* the face: wide eyes, eyebrows up, worried eyebrows, happy eyes (cheek). Never the mouth */
      const F={wide:0,brow:Math.max(0,-this.look.y)*.35,worry:0,cheek:0},X={yaw:0,pitch:0,roll:0};
      const face=(k,o)=>{for(const n in o)F[n]+=(o[n]-F[n])*k;},hop=(a,at,h)=>{const u=(a-at)/.52;return u>0&&u<1?Math.pow(Math.sin(Math.PI*u),1.4)*h:0;},dip=(a,at)=>.052*bump(a,at-.07,.1)-.03*bump(a,at+.15,.12)+.045*bump(a,at+.59,.1)-.008*bump(a,at+.83,.12);
      const A=this.act;if(A){A.t+=dt*(.5+.5*C.pace);const a=A.t,s=A.s,up=this.seat?.035:.06,on=(l,i,o)=>Math.min(step(0,i,a),1-step(l-o,l,a));let end=2;
        if(A.n==='wave'){end=2.9;const k=on(2.9,.55,.8);arm=k*(Math.sin(a*6)*.24-.03);wrist=k*Math.sin(a*6-1)*.28;roll+=k*.06;pitch-=k*.03;mood=1;face(k,{cheek:.45,brow:.5});this.look.x*=Math.exp(-dt*1.5);}
        else if(A.n==='hop'){end=1.5;cr=dip(a,.27);jump=hop(a,.27,up);const k=on(1.5,.3,.6);earL-=k*.12;earR+=k*.12;mood=1.4;face(k,{cheek:.7,brow:.7});}
        else if(A.n==='cheer'){end=2.5;cr=dip(a,.3)+dip(a,1.12);jump=hop(a,.3,up*1.1)+hop(a,1.12,up*1.25);const k=on(2.5,.3,.6);arm=k*Math.sin(a*7)*.22;wrist=k*Math.sin(a*7-1)*.28;earL-=k*.14;earR+=k*.14;X.roll=k*Math.sin(a*5)*.04;mood=1.6;face(k,{cheek:.85,brow:.9});}
        else if(A.n==='party'){end=5;for(const at of [.35,1.15,1.95]){cr+=dip(a,at);jump+=hop(a,at,up*1.25);}const k=on(5,.3,.9),w=step(2.6,3.1,a)*k;arm=k*Math.sin(a*6.4)*.25;wrist=k*Math.sin(a*6.4-1)*.3;earL-=k*.12;earR+=k*.12;X.roll=k*Math.sin(a*4.2)*.055;sway+=k*Math.sin(a*2.6)*.012;pitch-=w*.08;mood=1.7;face(k,{cheek:.9,brow:.9});this.look.x*=Math.exp(-dt*2);}
        else if(A.n==='nod'){end=1.7;const k=on(1.7,.35,.6);pitch+=k*Math.sin(a*6.2)*.17;mood=.9;face(k,{cheek:.4});}
        else if(A.n==='tilt'){end=2.5;const k=on(2.5,.7,.8);roll+=k*s*.17;yaw+=k*s*.06;pitch-=k*.03;earL+=k*.1;earR-=k*.1;face(k,{brow:.7,wide:.35,worry:.2});}
        else if(A.n==='laugh'){const k=on(2,.4,.7),q=Math.sin(a*9.5);cr=k*.005*q;pitch-=k*.12;roll+=k*.05*Math.sin(a*4);mood=1.3;face(k,{cheek:1,brow:.5});}
        else if(A.n==='sniff'){end=1.8;const k=on(1.8,.5,.6);pitch-=k*(.1+.025*Math.sin(a*8));face(k,{brow:.35});}
        else if(A.n==='perk'){const k=on(2,.35,.7);cr=-k*.014;pitch-=k*.05;earL-=k*.13;earR+=k*.13;yaw*=1+k*.4;face(k,{wide:.6,brow:.8});}
        else if(A.n==='surprise'){const k=on(2,.34,.8);cr=-k*.014;pitch-=k*.07;earL-=k*.16;earR+=k*.16;mood=1;face(k,{wide:1,brow:1.1});if(a>1.1)face(step(1.1,1.5,a),{wide:.2,cheek:.4});}
        else if(A.n==='wake'){end=2;const k=on(2,.4,.8);cr=-k*.016;pitch-=k*.06;earL-=k*.16;earR+=k*.16;X.yaw=on(1.5,.4,.7)*Math.sin(a*11)*.06;face(k,{wide:.8,brow:1});}
        /* a mistake: sorry for a moment, then a kind look that says "try again" */
        else if(A.n==='sad'){end=3.2;const k=on(3.2,.4,.8),kind=step(1.2,1.9,a);pitch+=k*(.13-.13*kind);yaw+=k*(1-kind)*Math.sin(a*4)*(1-step(.7,1.4,a))*.13;roll+=k*kind*s*.12;earL-=k*(.2-.12*kind);earR+=k*(.2-.12*kind);cr=k*.014*(1-kind);dr=k*.18*(1-kind);mood=.05+.6*kind;face(k,{worry:1.1-.6*kind,brow:.25,cheek:.35*kind});}
        else if(A.n==='shake'){end=2.2;const k=on(2.2,.6,.8),q=Math.sin(a*12);X.roll=k*q*.07;X.yaw=k*Math.sin(a*12+.9)*.09;earL+=k*Math.sin(a*12-1)*.2;earR+=k*Math.sin(a*12-1)*.2;sway-=k*q*.004;dr=k*.95;pitch+=k*.05;face(k,{cheek:.5});}
        /* the arm lifts from the shoulder until the fingers reach the head, he leans into it, eyes half shut, and scratches */
        else if(A.n==='scratch'){end=4;const k=on(4,1.1,1.1),q=step(.95,1.4,a)*(1-step(2.75,3.15,a)),z=Math.sin((a-.95)*12);lift=k*this.m.reach[0];arm=k*this.m.reach[1]+q*z*.045;wrist=k*.1+q*Math.sin((a-.95)*12-.9)*.13;roll-=k*.09;yaw+=k*.04;pitch+=k*.03;X.roll=q*z*.006;earL+=k*.04+q*z*.045;dr=k*.6;mood=1;face(k,{cheek:.6});}
        else if(A.n==='rub'){end=2.6;const k=on(2.6,.6,.7);roll+=k*(.16+.05*Math.sin(a*5.5));pitch+=k*.05;earR-=k*.12;dr=k*.85;mood=1.1;face(k,{cheek:.6});}
        /* he brings his tail round and has a look at it */
        else if(A.n==='curl'){end=4.2;const k=on(4.2,1.1,1.2);curl=k;yaw+=k*(this.m.tail[4][0]>this.m.body[0]?1:-1)*.2;pitch+=k*.07;this.look.x*=1-k*.05;face(k,{brow:.3});mood=.5;}
        /* he almost loses his balance, and looks surprised */
        else if(A.n==='wobble'){end=3;const k=on(1.7,.35,.6);sway+=k*Math.sin(a*4.6)*.026;X.roll=k*Math.sin(a*4.6-.7)*.075;earL-=k*.12;earR+=k*.12;face(k,{wide:.9,brow:1});const g=step(1.4,1.8,a)*(1-step(2.4,3,a));face(g,{cheek:.9});}
        else if(A.n==='cool'){end=2.6;const k=on(2.6,.6,.8);pitch-=k*.07;roll+=k*s*.05;yaw+=k*s*.05;dr=k*.42;face(k,{brow:.25});}
        if(a>end)this.act=null;}
      for(const k in X)X[k]=spring(this.ex[k],X[k],420,38,dt,34);
      const O=this.left;if(O){O.t+=dt;const f=1-step(0,.38,O.t);cr+=O.cr*f;jump+=O.jump*f;if(f<=0)this.left=null;}
      this.now={cr,jump};
      if(zz>.001){pitch+=zz*(.12+.02*Math.sin(t*.9));roll+=zz*.05*Math.sin(t*.45);dr=Math.max(dr,zz*(.72+.2*Math.sin(t*.8)));mood*=1-zz*.7;earL+=zz*-.1;earR+=zz*.1;face(zz,{brow:0,wide:0});}
      /* the eyes jump first, the head follows, ears and tail come last: that order is what makes him look alive */
      const fast=1-Math.exp(-dt*26),G=this.gaze,glide=1-Math.exp(-dt*30);const hx=this.yaw.x/.24,hy=this.pitch.x/.17;
      G.x+=(clamp(this.look.x*.34+(this.look.x-hx)*.2,-.34,.34)-G.x)*glide;G.y+=(clamp(this.look.y*.2+(this.look.y-hy)*.14,-.24,.24)-G.y)*glide;
      this.eye.x+=(G.x-this.eye.x)*fast;this.eye.y+=(G.y-this.eye.y)*fast;
      const n=(f,p)=>Math.sin(t*f+p)*.6+Math.sin(t*f*1.73+p*2.1)*.4,was=this.h;
      const h=this.h={yaw:spring(this.yaw,yaw+n(.5,1)*.018,46,12,dt,8)+X.yaw,pitch:spring(this.pitch,pitch+n(.62,4)*.014,75,14,dt,A&&A.n==='nod'?22:9)+X.pitch,roll:spring(this.roll,roll+n(.41,2)*.012,38,10.5,dt,7)+X.roll};
      const q=1-Math.exp(-dt*14);h.yawV=was.yawV+((h.yaw-was.yaw+(h.roll-was.roll)*.8)/dt-was.yawV)*q;h.pitchV=was.pitchV+((h.pitch-was.pitch)/dt-was.pitchV)*q;
      spring(this.sway,sway+n(.33,3)*.0028*C.wob,9,5.4,dt,3);
      spring(this.earL,earL-this.yaw.v*.05,190,20,dt,22);spring(this.earR,earR-this.yaw.v*.05,190,20,dt,22);
      spring(this.arm,arm,200,26,dt,24);spring(this.wrist,wrist-this.arm.v*.02,150,20,dt,22);spring(this.lift,lift,60,15,dt,9);spring(this.mood,mood,3,3,dt);
      for(const k in F)spring(this[k],F[k],130,23,dt,k==='wide'||k==='brow'?20:14);
      this.rise+=((jump-this.jump)/dt-this.rise)*q;this.crouch.x=cr;this.jump=jump;spring(this.cape,-this.sway.v*.8+n(.7,1)*.006,26,4,dt);
      this.drow+=(dr-this.drow)*(1-Math.exp(-dt*9));
      this.lung=(this.lung||0)+dt/(3.7+1.6*zz);const b=this.lung%1;this.breath=b<.42?ease(b/.42):1-ease((b-.42)/.58);
      let shut=0;if(this.blink>=0){this.blink+=dt;const a=this.blink;shut=a<.09?ease(a/.09):a<.12?1:1-ease((a-.12)/.2);if(a>.32){this.blink=-1;shut=0;}}
      this.shut=Math.max(clamp(shut,0,1),this.drow);
      /* the tail: a slow wave runs from root to tip, quicker when he is happy; a flick snaps the tip */
      this.wave+=dt*(1.15+this.mood.x*1.9)*(.4+.6*C.pace);if(this.flick>0)this.flick=Math.max(0,this.flick-dt*1.1);
      const T=this.m.tail,dir=T[4][0]>this.m.body[0]?-1:1,amp=.035+.03*this.mood.x,push=-this.sway.v*1.4-this.yaw.v*.012,fu=1-this.flick,fl=Math.sin(fu*8)*Math.pow(Math.sin(Math.PI*fu),2)*.12;
      for(let i=0;i<BONES;i++){const u=i/(BONES-1);spring(this.tail[i],amp*(.35+u*1.1)*Math.sin(this.wave-u*2.7)+.02*Math.sin(t*.37+u*2)+fl*u*u+push*u+curl*dir*.17*(.4+u),62-24*u,12-3*u,dt,16);}}
  }
  const minds=new Map();
  function mindFor(rig,key){let k=key,i=0;const now=performance.now();while(minds.has(k)&&minds.get(k).busy)k=key+'#'+(++i);
    let m=minds.get(k);if(!m||now-m.seen>4000){m=new LeoMind(rig.m,key);minds.set(k,m);m.hello=true;}m.busy=true;return m;}

  /* ===== the Leos on this page ===== */
  const items=[],KNOWN=new Map(),short=s=>s.length+s.slice(-48);
  function know(){for(const k in LEO_AGES){const r=LEO_AGES[k];if(!r||!r.m||KNOWN.has(short(r.w)))continue;
      KNOWN.set(short(r.w),{rig:r,kind:'w',age:k});KNOWN.set(short(r.h),{rig:r,kind:'h',age:k});if(typeof LEO_FULL!=='undefined'&&LEO_FULL[k])KNOWN.set(short(LEO_FULL[k]),{rig:r,kind:'full',age:k});}}
  {const _ds=leoDressedSrc;leoDressedSrc=function(rig,kind,eq){const s=_ds.apply(this,arguments),base=KNOWN.get(short(rig.w));
    if(base&&!KNOWN.has(short(s)))KNOWN.set(short(s),{rig,kind,age:base.age,eq:{...eq},ext:outfitTop(kind==='h'?rig.oh:rig.o,eq)/100});return s;};}
  /* pictures that come alive: menus, level pages, the profile card, the shop and the welcome screen */
  const SEL='.leo-rig,img.lcd-leo,.lt-leo img,.lh-leo img,img.sn-leo,img.lc-leo,.th-leo img,img.ow-big,.ow-leo img,.ob-mate img,.px-leo img';
  const seer='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{const it=e.target._leo;if(it)it.on=e.isIntersecting;}),{rootMargin:'40px'}):null;
  /* the part of Leo's square that a picture shows: [x, y, width, height], then how much room to add around it */
  function viewOf(k){const m=k.rig.m;let v;
    if(k.kind==='h'){const [x,y,s]=m.vh,e=(k.ext||0)*s;v=[x-e/2,y-e,s+e,s+e];}
    else if(k.kind==='full')v=m.vf;else{const e=k.ext||0;v=[-e/2,-e,1+e,1+e];}
    return v;}
  function add(el){if(el._leo||!el.isConnected||el.closest('.lemur-corner'))return;const isRig=el.classList.contains('leo-rig');let k;
    if(isRig){const im=el.querySelector('.lemur-img'),age=im&&im.dataset.age,rig=LEO_AGES[age];if(!rig||!rig.m)return;const eq=typeof leoEq==='function'?leoEq(true):{};k={rig,kind:'w',age,eq:_eqAny(eq)&&el.classList.contains('dressed')?eq:null};}
    else{const s=el.getAttribute('src')||'';k=KNOWN.get(short(s));if(!k)return;}
    if(!start())return;
    const it={el,isRig,k,R:loadRig(k.rig),on:!seer,cv:null};if(k.eq)it.W=null;el._leo=it;items.push(it);if(seer)seer.observe(el);
    it.mind=mindFor(k.rig,k.age+(isRig?':rig':':'+k.kind+el.className+'|'+el.parentNode.className.split(' ')[0]));
    if(el.closest('.leo-peek'))it.mind.hello=false; // he pops up to cheer, not to say hello
    if(isRig){const w=el.closest('.lemur-wrap');if(w)it.wrap=w;const st=el.closest('.lw-stage');if(st){it.sun=true;it.shade=st.querySelector('.lw-shade');it.end=!!st.closest('.certif')||!!document.querySelector('#panel .certif');}}
    /* now and then he looks at the button that comes next */
    it.mind.aim=()=>{const b=it.cv&&document.querySelector('#panel .nav-row .btn:not(.secondary),#panel .btn.gold,.ob-next');if(!b||!b.offsetWidth)return null;const r=b.getBoundingClientRect();return toward(it,r.left+r.width/2,r.top+r.height/2);};}
  const toward=(it,x,y)=>{const r=it.cv.getBoundingClientRect(),dx=x-(r.left+r.width*.45),dy=y-(r.top+r.height*.32),d=Math.hypot(dx,dy)+1,k=Math.min(1,d/(r.width*.8+60));return [dx/d*k,clamp(dy/d*k,-.8,.8)];};
  function drop(it){const i=items.indexOf(it);if(i>=0)items.splice(i,1);it.mind.busy=false;it.el._leo=null;if(seer)seer.unobserve(it.el);if(it.cv)it.cv.remove();
    it.el.classList.remove('live','leo-still');if(it.wrap)it.wrap.classList.remove('alive');}
  /* put the canvas exactly over the picture */
  function place(it){const {el,k,isRig}=it,v=viewOf(k),head=k.kind==='h';
    const pad=head?[0,0,0,0]:[.13,k.eq&&k.eq.head?.34:.09,.15,.03],P=[v[0]-pad[0],v[1]-pad[1],v[2]+pad[0]+pad[2],v[3]+pad[1]+pad[3]];
    let x=0,y=0,w,h;if(isRig){w=el.offsetWidth;h=el.offsetHeight;}else{x=el.offsetLeft;y=el.offsetTop;w=el.offsetWidth;h=el.offsetHeight;}
    if(!w||!h)return false;
    if(k.kind==='full'){const s=Math.min(w/v[2],h/v[3]),W=v[2]*s,H=v[3]*s;x+=(w-W)/2;y+=h-H;w=W;h=H;} // object-fit: contain, standing on the floor
    const s=w/v[2],box=[x-pad[0]*s,y-pad[1]*s,P[2]*s,P[3]*s],r=el.getBoundingClientRect(),z=r.width/(el.offsetWidth||1)||1;
    const px=Math.min(1000,Math.round(box[2]*z*Math.min(2,window.devicePixelRatio||1))),py=Math.max(1,Math.round(px*P[3]/P[2]));
    if(!it.cv){it.cv=document.createElement('canvas');it.cv.className='leo-live';it.cv.setAttribute('aria-hidden','true');it.cx=it.cv.getContext('2d');}
    const key=box.map(n=>n.toFixed(1)).join()+px;if(key!==it.key){it.key=key;it.cv.width=px;it.cv.height=py;it.dirty=true;const st=it.cv.style;st.left=box[0]+'px';st.top=box[1]+'px';st.width=box[2]+'px';st.height=box[3]+'px';}
    it.view=P;it.px=px;it.py=py;it.small=px<200;return true;}
  function show(it){if(it.cv.isConnected)return;if(it.isRig){it.el.appendChild(it.cv);it.el.classList.add('live');if(it.wrap)it.wrap.classList.add('alive');}
    else{it.el.after(it.cv);it.el.classList.add('leo-still');}
    const M=it.mind,now=performance.now();if(it.end&&now-(M.feted||-1e9)>20000){M.feted=now;M.hello=false;setTimeout(()=>M.feel('party'),450);} // the end of a lesson
    if(it.mind.hello){it.mind.hello=false;if(!it.small)setTimeout(()=>it.mind.play('wave'),rnd(500,900));}}

  const BB=new Float32Array(BONES*4),RR=new Float32Array(BONES*2);
  function bones(R,M){const J=R.tm.J,b=M.m.body,foot=M.m.foot,h=clamp((foot-J[0][1])/(foot-M.m.head[1]),0,1);
    // the root rides on the body, then every joint turns a little more than the one before
    let x=J[0][0]+M.sway.x*(Math.pow(h,1.5)-.55*Math.exp(-Math.pow((h-.42)/.2,2))),y=foot+(J[0][1]-foot)*(1-M.crouch.x)-M.jump,a=0;
    for(let i=0;i<BONES;i++){if(i){const dx=J[i][0]-J[i-1][0],dy=J[i][1]-J[i-1][1],c=Math.cos(a),s=Math.sin(a);x+=dx*c-dy*s;y+=dx*s+dy*c;}
      a+=M.tail[i].x+(i<2?0:M.jump*.9);BB.set([x,y,Math.cos(a),Math.sin(a)],i*4);RR.set(J[i],i*2);}}
  function bind(mesh,sizes,part){gl.bindBuffer(gl.ARRAY_BUFFER,mesh.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,part.i);const st=sizes.reduce((a,b)=>a+b)*4;let o=0;
    for(let i=0;i<3;i++){if(i<sizes.length){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,sizes[i],gl.FLOAT,false,st,o);o+=sizes[i]*4;}else gl.disableVertexAttribArray(i);}}
  function paint(it,x,y){const R=it.R,M=it.mind,m=R.m,V=it.view,W=it.W,back=W&&W.back,front=W&&W.front,hat=W&&W.hat;
    gl.viewport(x,y,it.px,it.py);gl.scissor(x,y,it.px,it.py);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    const mesh=it.small?R.small:R.big,U=PB.u;
    const bare=hat&&!/flowers|party/.test(it.k.eq.head);
    const air=u=>gl.uniform4f(u.uAir,M.t,clamp(M.h.yawV*.004+M.sway.v*.05,-.008,.008),clamp(M.h.pitchV*.003-M.rise*.012,-.008,.008),it.sun?1:0);
    const body=(tex,wear,kind,layer)=>{gl.useProgram(PB.p);const part=wear?mesh.full:mesh.lean;bind(mesh,[2,4,4],part);gl.uniform4fv(U.uView,V);gl.uniform4fv(U.uHead,m.head);gl.uniform4f(U.uEar,m.ears[0][0],m.ears[0][1],m.ears[1][0],m.ears[1][1]);
      gl.uniform4fv(U.uArm,m.arm||[0,0,0,0]);gl.uniform4f(U.uBody,m.body[0],m.body[1],m.body[2],m.foot);gl.uniform2fv(U.uNeck,m.np);
      gl.uniform4f(U.uPose,M.breath,M.sway.x,M.crouch.x,M.jump);gl.uniform4f(U.uTurn,M.h.yaw,M.h.pitch,M.h.roll,M.earL.x);gl.uniform4f(U.uLimb,M.arm.x,M.wrist.x,M.lift.x,M.earR.x);gl.uniform2fv(U.uSh,m.sh||[0,0]);gl.uniform1f(U.uCape,layer==='cape'?M.cape.x*4:0);gl.uniform4f(U.uCap,...m.cap.slice(0,4));gl.uniform1f(U.uCapA,m.cap[4]);gl.uniform1f(U.uHat,layer==='hat'?1:0);gl.uniform1f(U.uLayer,layer==='arm'?1:0);if(m.arm)gl.uniform2fv(U.uLine,m.armline.flat());
      gl.uniform4fv(U.uEye,m.eyes.flat());gl.uniform4f(U.uLook,M.eye.x,M.eye.y,M.shut,M.shut);gl.uniform3f(U.uKind,kind,wear?1:0,0);
      gl.uniform1f(U.uWide,M.wide.x);gl.uniform1f(U.uPart,layer==='arm'?1:layer==='rest'?-1:0);gl.uniform4f(U.uBrow,M.brow.x,M.worry.x,bare?1:0,0);gl.uniform1f(U.uCheek,clamp(M.cheek.x,0,1));air(U);
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,wear||R.front);gl.uniform1i(U.uWear,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.uTex,0);
      gl.drawElements(gl.TRIANGLES,part.n,gl.UNSIGNED_SHORT,0);};
    if(it.k.kind!=='h'){if(back)body(R.front,back,2,'cape');
      const T=PT.u;gl.useProgram(PT.p);bind(R.tm.mesh,[2,1],R.tm.mesh.lean);bones(R,M);gl.uniform4fv(T.uView,V);gl.uniform4fv(T.uBone,BB);gl.uniform2fv(T.uRest,RR);gl.uniform3f(T.uKind,0,0,0);air(T);
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,R.tail);gl.uniform1i(T.uWear,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,R.tail);gl.uniform1i(T.uTex,0);gl.drawElements(gl.TRIANGLES,R.tm.mesh.lean.n,gl.UNSIGNED_SHORT,0);}
    const up=!!m.arm;body(R.front,front,1,up?'rest':'');if(hat)body(R.front,hat,2,'hat');if(up)body(R.front,null,1,'arm');}
  /* is he really there? Looks at one point of the face and one of the chest. Asked before he is shown and then once a second */
  function there(it,x,y){const m=it.R.m,V=it.view,p=new Uint8Array(4),at=(a,b)=>{gl.readPixels(Math.round(x+(a-V[0])/V[2]*it.px),Math.round(y+(1-(b-V[1])/V[3])*it.py),1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return p[3]>60;};
    return !gl.isContextLost()&&at(m.head[0],m.head[1])&&(it.k.kind==='h'||at(m.body[0],(m.body[1]+m.body[2])/2));}
  /* he came out empty: back to the still picture at once, then a fresh start (new pictures, new mind), at most three times */
  function redo(it){const R=it.R,n=(tries.get(R.rig)||0)+1;tries.set(R.rig,n);items.filter(o=>o.R===R).forEach(o=>{drop(o);for(const [k,m] of minds)if(m===o.mind)minds.delete(k);});
    if(n>3){R.bad=true;return;}
    if(RIGS.get(R.rig)===R)RIGS.delete(R.rig);R.bad=true;if(gl&&!gl.isContextLost()){[R.tail,R.front].forEach(t=>t&&gl.deleteTexture(t));R.wear.forEach(w=>[w.front,w.back,w.hat].forEach(t=>t&&gl.deleteTexture(t)));}
    setTimeout(scan,600*n);}
  function copy(it,x,y){const c=it.cx,w=it.px,h=it.py;c.clearRect(0,0,w,h);
    if(it.k.kind==='h'){ // a round navy badge; a hat may stick out at the top
      const [vx,vy,vs]=it.R.m.vh,V=it.view,s=w/V[2],cx=(vx-V[0]+vs/2)*s,cy=(vy-V[1]+vs/2)*s,r=vs/2*s;c.save();c.fillStyle='#000b3b';c.beginPath();c.arc(cx,cy,r,0,7);c.fill();
      c.beginPath();c.arc(cx,cy,r,0,7);if(it.k.eq&&it.k.eq.head)c.rect(0,0,w,cy*.72);c.clip();}
    c.drawImage(cv,x,cv.height-y-h,w,h,0,0,w,h);if(it.k.kind==='h')c.restore();it.dirty=false;}
  /* draw all of them: as many as fit side by side on the hidden canvas, then hand each its piece */
  function render(list){const W=Math.max(1024,...list.map(it=>it.px));let x=0,y=0,row=0,w=0,h=0,batch=[];
    const flush=()=>{if(!batch.length)return;const up=n=>Math.ceil(n/128)*128; // the hidden canvas is only as big as needed: a smaller one is quicker to hand over
      if(cv.width<w||cv.height<h){cv.width=Math.max(cv.width,up(w));cv.height=Math.max(cv.height,up(h));}
      batch.forEach(([it,a,b])=>paint(it,a,b));gl.flush();
      const gone=batch.filter(([it,a,b])=>it.probe!==false&&!there(it,a,b)).map(b=>b[0]);batch.forEach(([it,a,b])=>{it.probe=false;if(gone.includes(it))return;copy(it,a,b);show(it);});gone.forEach(it=>{if(it.el._leo===it)redo(it);});batch=[];x=y=row=w=h=0;};
    list.forEach(it=>{if(x+it.px>W){x=0;y+=row+2;row=0;}if(y+it.py>2048)flush();batch.push([it,x,y]);x+=it.px+2;row=Math.max(row,it.py);w=Math.max(w,x);h=Math.max(h,y+row);});flush();}

  /* ===== the clock: runs only while a Leo is on the screen, and slows down on weak phones ===== */
  let raf=0,last=0,beat=1/60,cost=0,every=1,held=0,tick=0,check=0;
  const ready=it=>it.R.ready&&!it.R.bad&&(!it.k.eq||(it.W=loadWear(it.R,it.k.eq)).ready);
  function frame(now){raf=0;if(!gl||document.hidden)return;
    for(const it of items.slice())if(!it.el.isConnected)drop(it);
    if(!items.length)return;
    raf=requestAnimationFrame(frame);
    // the time step is evened out, so an uneven frame does not show up as a jerk
    beat+=(Math.min(.05,Math.max(.001,(now-last)/1000))-beat)*.25;last=now;tick++;held+=beat;if(tick%every)return;const dt=Math.min(.1,held);held=0;
    const t0=performance.now(),re=now-check>1000;if(re)check=now;
    const list=[];for(const it of items){if(!it.on||!ready(it))continue;if((re||!it.key)&&!place(it))continue;if(re)it.probe=true;
      it.mind.seen=t0;const n=Math.ceil(dt*120);for(let i=0;i<n;i++)it.mind.update(dt/n);list.push(it);
      if(it.shade){const M=it.mind;it.shade.style.transform=`translateX(${(M.sway.x*60-M.h.roll*8).toFixed(2)}%) scale(${(1-M.jump*5).toFixed(3)})`;it.shade.style.opacity=(1-M.jump*9).toFixed(3);}}
    if(list.length)try{render(list);}catch(e){console.warn('Leo stays still:',e.message);dead=true;items.slice().forEach(drop);gl=null;return;}
    cost=cost*.95+(performance.now()-t0)*.05;every=cost>16?3:cost>(every>1?6:10)?2:1;}
  /* a phone can throw away the next step of the clock when the app goes to the background: if nothing came for half a second, start it again */
  function wake(){if(raf&&performance.now()-last>500){cancelAnimationFrame(raf);raf=0;}if(!raf&&items.length&&!document.hidden){last=performance.now()-16;held=0;raf=requestAnimationFrame(frame);}}
  function scan(root){(root||document).querySelectorAll(SEL).forEach(add);
    // a redraw of the page shows the moving Leo straight away, without a flash of the still picture
    if(gl){const l=items.filter(it=>!it.key&&it.mind.h&&ready(it)&&place(it));if(l.length)try{render(l);}catch(e){}}wake();}
  know();
  new MutationObserver(ms=>{let hit=false;for(const m of ms){for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches(SEL)||n.querySelector(SEL))){hit=true;break;}
      if(hit)break;}if(hit){items.slice().forEach(it=>{if(!it.el.isConnected)drop(it);});scan();}}).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;check=0; // back in the app: look at every Leo again, and give the still ones a new chance
    for(const [r,n] of tries)if(n>3){const R=RIGS.get(r);if(R&&R.bad){items.filter(o=>o.R===R).forEach(drop);RIGS.delete(r);}}tries.clear();scan();});
  window.addEventListener('resize',()=>{check=0;});
  ['pageshow','focus','pointerdown'].forEach(n=>window.addEventListener(n,wake,{passive:true}));
  /* he looks at the mouse or the finger */
  const see=e=>{touched=performance.now();for(const it of items){if(!it.on||!it.cv)continue;const v=toward(it,e.clientX,e.clientY);it.mind.lookAt(v[0],v[1],e.type==='pointerdown'?2.6:1.6);}};
  let seen=0;window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||e.timeStamp-seen<60)return;seen=e.timeStamp;see(e);},{passive:true});
  window.addEventListener('pointerdown',see,{passive:true});
  ['keydown','scroll','wheel','touchmove'].forEach(n=>window.addEventListener(n,()=>{touched=performance.now();},{passive:true,capture:true}));
  setTimeout(scan,0);
  const each=(f,root)=>items.forEach(it=>{if(it.on&&it.cv&&(!root||root.contains(it.el)))f(it.mind);});
  return {poke(root){each(m=>m.feel('tap'),root);},feel(n){each(m=>m.feel(n));},scan,items,tries,Mind:LeoMind};
})();
/* a tap on Leo: he waves, hops, laughs or tilts his head; right and wrong answers move him too */
(function(){
  const _lw=lemurWave;lemurWave=function(id){const r=_lw.apply(this,arguments);LeoLive.poke(document.getElementById('lemurWrap-'+id)||null);return r;};
  let quiet=0;const _rw=registerWrongAnswer;registerWrongAnswer=function(){quiet=performance.now();LeoLive.feel('bad');return _rw.apply(this,arguments);};
  /* three right answers in a row (then every fifth): he cheers, and pops up at the bottom of the screen for a moment */
  function peek(){const old=document.querySelector('.leo-peek');if(old)old.remove();const u=typeof activeLesson!=='undefined'&&activeLesson&&activeLesson.unit;
    if(!u||!LeoLive.items||document.body.classList.contains('biz')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
    const s=leoStage(u.track,u.level);if(!s||!s.rig||!s.rig.m)return;const d=document.createElement('div');d.className='leo-peek';d.setAttribute('aria-hidden','true');
    d.innerHTML=`<div class="lt-leo"><img src="${typeof leoDressedSrc==='function'&&_eqAny(leoEq(true))?leoDressedSrc(s.rig,'w',leoEq(true)):s.rig.w}" alt=""></div>`;document.body.appendChild(d);
    setTimeout(()=>LeoLive.items.forEach(it=>{if(d.contains(it.el)){it.mind.hello=false;it.mind.feel('cheer');}}),380);setTimeout(()=>d.remove(),3300);}
  const _as=addScore;addScore=function(n){const right=n>0&&performance.now()-quiet>50,r=_as.apply(this,arguments);
    if(right){const row=typeof combo!=='undefined'&&combo>=3&&(combo===3||combo%5===0);LeoLive.feel(row?'cheer':'good');if(row)peek();}return r;};
})();
