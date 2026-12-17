/* ---------- background music that keeps playing (loaded last, overrides the older helpers) ----------
   - Music notes go through their own volume knob (_musicBus), so they can be turned down
     while the lesson voice (Alyx clips or browser voice) is speaking, then back up.
   - iPhone/iPad Safari puts the sound engine into 'interrupted' or 'suspended' after another
     sound (voice clip, browser voice, a call...). The old code only woke it from 'suspended'
     and only when a sound effect played, so the music went silent. Now every music beat and
     every tap wakes it up again, and a closed engine is rebuilt. */
const MUSIC_DUCK=0.12;            // how loud the music is while the voice speaks (12%)
let _musicBus=null,_musicBusCtx=null,_musicDucked=false,_musicDuckOff=0;
const _voiceEls=new Set();

function _getActx(){
  if(_actx&&_actx.state!=='closed') return _actx;
  try{ _actx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ _actx=null; return null; }
  _musicBus=null;
  return _actx;
}
function _wakeActx(){
  const ctx=_getActx(); if(!ctx) return null;
  if(ctx.state!=='running'){ try{ const p=ctx.resume(); if(p&&p.catch) p.catch(()=>{}); }catch(e){} }
  return ctx;
}
function _getMusicBus(){
  const ctx=_wakeActx(); if(!ctx) return null;
  if(!_musicBus||_musicBusCtx!==ctx){
    _musicBus=ctx.createGain(); _musicBusCtx=ctx;
    _musicBus.gain.value=_musicDucked?MUSIC_DUCK:1;
    _musicBus.connect(ctx.destination);
  }
  return _musicBus;
}
// one music note: like _tone, but into the music volume knob
function _mTone(freq,start,dur,type,gain){
  try{
    if(!soundOn) return;
    const bus=_getMusicBus(); if(!bus) return;
    const ctx=_musicBusCtx, t=ctx.currentTime+start;
    const osc=ctx.createOscillator(), g=ctx.createGain();
    osc.type=type||'sine';
    osc.frequency.setValueAtTime(freq,t);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(gain||0.05,t+0.015);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    osc.connect(g); g.connect(bus);
    osc.start(t); osc.stop(t+dur+0.03);
  }catch(e){}
}

// is the lesson voice speaking right now? (voice clips + browser voice)
function _voiceSpeaking(){
  try{ if('speechSynthesis' in window && speechSynthesis.speaking && !speechSynthesis.paused) return true; }catch(e){}
  for(const a of _voiceEls){ if(!a.paused&&!a.ended) return true; }
  return false;
}
// remember every <audio> that plays (voice clips are made with new Audio(), never in the page)
(function(){
  const P=window.HTMLMediaElement&&HTMLMediaElement.prototype; if(!P||P._lgPlay) return;
  const orig=P.play; P._lgPlay=true;
  P.play=function(){
    _voiceEls.add(this);
    if(!this._lgHooked){
      this._lgHooked=true;
      const upd=()=>_musicDuckUpdate();
      ['playing','pause','ended','error'].forEach(ev=>this.addEventListener(ev,upd));
    }
    const r=orig.apply(this,arguments);
    _musicDuckUpdate();
    return r;
  };
})();
function _musicDuckUpdate(){
  const talk=_voiceSpeaking();
  if(talk){ _musicDuckOff=0; if(!_musicDucked) _musicSetDuck(true); }
  else if(_musicDucked){
    // wait a moment after the voice stops, so short gaps between lines stay quiet
    if(!_musicDuckOff) _musicDuckOff=Date.now();
    else if(Date.now()-_musicDuckOff>350){ _musicDuckOff=0; _musicSetDuck(false); }
  }
}
function _musicSetDuck(on){
  _musicDucked=on;
  if(!_musicBus||!_musicBusCtx) return;
  try{
    const g=_musicBus.gain,t=_musicBusCtx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value,t);
    g.setTargetAtTime(on?MUSIC_DUCK:1,t,on?0.06:0.25);
  }catch(e){ _musicBus.gain.value=on?MUSIC_DUCK:1; }
}

// iPhone: a 'playback' audio session plays music like a music app, so a voice clip
// doesn't switch the phone's sound mode and cut the music off
function _musicSession(){
  try{ if(navigator.audioSession) navigator.audioSession.type=musicOn&&soundOn?'playback':'auto'; }catch(e){}
}

const ADULT_CHORDS_M=[[220,277.18,329.63],[0],[196,246.94,293.66],[0],[174.61,220,261.63],[0],[164.81,207.65,246.94],[0]];
function _musicTick(){
  if(!musicOn||!soundOn) return;
  _musicDuckUpdate();
  if(document.body.classList.contains('adult')){
    if(musicStep%4===0){const ch=ADULT_CHORDS_M[(musicStep/4)%ADULT_CHORDS_M.length];ch.forEach(f=>{if(f)_mTone(f,0,1.6,'sine',0.03);});}
    if(musicStep%8===6){_mTone(ADULT_CHORDS_M[0][2]*2,0,0.5,'sine',0.015);}
    musicStep++; return;
  }
  const freq=MUSIC_PATTERN[musicStep%MUSIC_PATTERN.length];
  if(freq) _mTone(freq,0,0.16,'triangle',0.045);
  musicStep++;
}
function toggleMusic(){
  if(!soundOn && !musicOn) return;
  musicOn=!musicOn;
  const btn=$('musicToggle');
  if(btn) btn.classList.toggle('active', musicOn);
  if(musicTimer){ clearInterval(musicTimer); musicTimer=null; }
  if(musicOn){ musicTimer=setInterval(_musicTick,220); _wakeActx(); }
  _musicSession();
  saveProgress();
}
// sound off also stops the music
function toggleSound(){
  soundOn=!soundOn;
  const btn=$('soundToggle');
  if(btn) btn.textContent=soundOn?'\ud83d\udd0a':'\ud83d\udd07';
  if(!soundOn && musicOn) toggleMusic();
  _musicSession();
  saveProgress();
}
// any tap (or coming back to the app) wakes the sound engine if the phone paused it
['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{if(musicOn&&soundOn){_wakeActx();if(!musicTimer)musicTimer=setInterval(_musicTick,220);}},{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&musicOn&&soundOn)_wakeActx();});
window.addEventListener('pageshow',()=>{if(musicOn&&soundOn)_wakeActx();});
setTimeout(_musicSession,0);
