/* ---------- money sound for right answers (loaded after music.js) ----------
   sfxCorrect = coins dropping on each other and ringing; sfxCombo = a cash register "ka-ching" for answers in a row.
   Every exercise already calls these through addScore(), so new exercises get the sound by themselves.
   Made in the browser (no audio file), follows the Sound effects switch. */
// one coin: a few high, slightly out-of-tune rings that die at different speeds, like real metal
function _coin(ctx,out,at,f,gain,ring){
  [[1,1,1],[1.47,.55,.7],[2.09,.4,.5],[2.56,.22,.3]].forEach(([m,a,d])=>{
    const o=ctx.createOscillator(),g=ctx.createGain(),len=ring*d;
    o.type='sine';o.frequency.value=f*m;
    g.gain.setValueAtTime(0.0001,at);g.gain.exponentialRampToValueAtTime(gain*a,at+.003);g.gain.exponentialRampToValueAtTime(0.0001,at+len);
    o.connect(g);g.connect(out);o.start(at);o.stop(at+len+.02);});
}
// the short mechanical "k-chk" of a drawer
function _clack(ctx,out,at,gain,freq,len){
  const n=Math.floor(ctx.sampleRate*len),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
  s.buffer=b;f.type='bandpass';f.frequency.value=freq;f.Q.value=.8;g.gain.value=gain;s.connect(f);f.connect(g);g.connect(out);s.start(at);
}
function moneyCoins(ctx,out,t){
  const v=1+(Math.random()-.5)*.05;          // never exactly the same twice
  _coin(ctx,out,t,2350*v,.13,.16);
  _coin(ctx,out,t+.075,2790*v,.13,.18);
  _coin(ctx,out,t+.16,3140*v,.16,.5);
}
function moneyRegister(ctx,out,t){
  _clack(ctx,out,t,.5,1500,.05);_clack(ctx,out,t+.085,.6,900,.08);
  _coin(ctx,out,t+.17,2093,.15,.85);_coin(ctx,out,t+.17,2637,.12,.8);
  [.34,.42,.53].forEach((d,i)=>_coin(ctx,out,t+d,[3000,2600,3350][i],.06,.18));
}
let _moneyAt=-1e9;
function _money(make,delay){
  try{if(!soundOn)return;const ctx=_wakeActx();if(!ctx)return;make(ctx,ctx.destination,ctx.currentTime+.005+(delay||0));}catch(e){}
}
sfxCorrect=function(){const n=performance.now();if(n-_moneyAt<80)return;_moneyAt=n;_money(moneyCoins);};   // some steps ask for it twice
sfxCombo=function(){_money(moneyRegister,.3);};
