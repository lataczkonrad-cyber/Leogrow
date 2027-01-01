import os
HERE=os.path.dirname(os.path.abspath(__file__))
SITE=os.environ.get('SITE_DIR',os.path.join(HERE,'..','site'))
import re
import glob as _glob
SRC=os.path.join(HERE,'lesson-technology.html')
OUT=os.path.join(SITE,'lingrow-academy.html')
src=open(SRC).read()
css_course=open(os.path.join(HERE,'course.css')).read()+open(os.path.join(HERE,'habits.css')).read()+open(os.path.join(HERE,'rewards.css')).read()+open(os.path.join(HERE,'premium.css')).read()+open(os.path.join(HERE,'chests.css')).read()+open(os.path.join(HERE,'friends.css')).read()+open(os.path.join(HERE,'leofocus.css')).read()+open(os.path.join(HERE,'onboard.css')).read()+open(os.path.join(HERE,'lessonfit.css')).read()+open(os.path.join(HERE,'leogrows.css')).read()+open(os.path.join(HERE,'outfits.css')).read()+open(os.path.join(HERE,'mobilehome.css')).read()+open(os.path.join(HERE,'battle.css')).read()+open(os.path.join(HERE,'biz.css')).read()+open(os.path.join(HERE,'dailyreview.css')).read()+open(os.path.join(HERE,'teacher.css')).read()+open(os.path.join(HERE,'bizteach.css')).read()+open(os.path.join(HERE,'grammar.css')).read()+open(os.path.join(HERE,'exam.css')).read()+open(os.path.join(HERE,'cam.css')).read()+open(os.path.join(HERE,'wordlists.css')).read()+open(os.path.join(HERE,'shop2.css')).read()+open(os.path.join(HERE,'leocard.css')).read()+open(os.path.join(HERE,'weekreport.css')).read()+open(os.path.join(HERE,'smooth.css')).read()+open(os.path.join(HERE,'motion.css')).read()+open(os.path.join(HERE,'clean.css')).read()+open(os.path.join(HERE,'plus.css')).read()+open(os.path.join(HERE,'leolive.css')).read()+"\nbody:not(.in-lesson) .lemur-corner{display:none;}\n"+open(os.path.join(HERE,'player.css')).read()+open(os.path.join(HERE,'exampro.css')).read()
course_js=open(os.path.join(HERE,'course.js')).read()+'\n'+open(os.path.join(HERE,'habits.js')).read()+'\n'+open(os.path.join(HERE,'push.js')).read()+'\n'+open(os.path.join(HERE,'rewards.js')).read()+'\n'+open(os.path.join(HERE,'premium.js')).read()+'\n'+open(os.path.join(HERE,'chests.js')).read()+'\n'+open(os.path.join(HERE,'friends.js')).read()+'\n'+open(os.path.join(HERE,'leofocus.js')).read()+'\n'+open(os.path.join(HERE,'onboard.js')).read()+'\n'+open(os.path.join(HERE,'lessonfit.js')).read()+'\n'+open(os.path.join(HERE,'leogrows.js')).read()+'\n'+open(os.path.join(HERE,'outfits.js')).read()+'\n'+open(os.path.join(HERE,'mobilehome.js')).read()+'\n'+open(os.path.join(HERE,'battle.js')).read()+'\n'+''.join(open(f).read()+'\n' for f in sorted(_glob.glob(os.path.join(HERE,'biz_*.js'))))+open(os.path.join(HERE,'biz.js')).read()+'\n'+open(os.path.join(HERE,'steps_more.js')).read()+'\n'+open(os.path.join(HERE,'player.js')).read()+'\n'+open(os.path.join(HERE,'xmas_steps.js')).read()+'\n'+open(os.path.join(HERE,'dailyreview.js')).read()+'\n'+open(os.path.join(HERE,'learnlog.js')).read()+'\n'+open(os.path.join(HERE,'teacher.js')).read()+'\n'+open(os.path.join(HERE,'bizteach.js')).read()+'\n'+open(os.path.join(HERE,'music.js')).read()+'\n'+open(os.path.join(HERE,'moneysound.js')).read()+'\n'+open(os.path.join(HERE,'grammar_data.js')).read()+'\n'+open(os.path.join(HERE,'grammar.js')).read()+'\n'+open(os.path.join(HERE,'exam_data_e8.js')).read()+'\n'+open(os.path.join(HERE,'exam_data_mp.js')).read()+'\n'+open(os.path.join(HERE,'exam_data_mr.js')).read()+'\n'+open(os.path.join(HERE,'exam.js')).read()+'\n'+open(os.path.join(HERE,'cam_data_yl.js')).read()+'\n'+open(os.path.join(HERE,'cam_data_ab.js')).read()+'\n'+open(os.path.join(HERE,'cam_data_b2.js')).read()+'\n'+open(os.path.join(HERE,'cam_data_c1.js')).read()+'\n'+open(os.path.join(HERE,'cam.js')).read()+'\n'+open(os.path.join(HERE,'wordlists.js')).read()+'\n'+open(os.path.join(HERE,'shop2.js')).read()+'\n'+open(os.path.join(HERE,'leocard.js')).read()+'\n'+open(os.path.join(HERE,'weekreport.js')).read()+'\n'+open(os.path.join(HERE,'smooth.js')).read()+'\n'+open(os.path.join(HERE,'motion.js')).read()+'\n'+open(os.path.join(HERE,'trylesson.js')).read()+'\n'+open(os.path.join(HERE,'plus.js')).read()+'\n'+open(os.path.join(HERE,'dict_data.js')).read()+'\n'+open(os.path.join(HERE,'dict.js')).read()+'\n'+open(os.path.join(HERE,'stories_data.js')).read()+'\n'+open(os.path.join(HERE,'stories.js')).read()+'\n'+open(os.path.join(HERE,'chats_data.js')).read()+'\n'+open(os.path.join(HERE,'chats.js')).read()+'\n'+open(os.path.join(HERE,'five.js')).read()+'\n'+open(os.path.join(HERE,'forest.js')).read()+'\n'+open(os.path.join(HERE,'cert.js')).read()+'\n'+open(os.path.join(HERE,'seasons.js')).read()+'\n'+open(os.path.join(HERE,'leolive.js')).read()+'\n'+open(os.path.join(HERE,'exampro.js')).read()
# more topic units (units_*.js) go in just before the CEFR levels block, so they are sorted, scaled and numbered like the rest
import glob as _glob
_more=''.join(open(f).read()+'\n' for f in sorted(_glob.glob(os.path.join(HERE,'units_*.js'))))
assert course_js.count('/* ---------- CEFR levels')==1
course_js=course_js.replace('/* ---------- CEFR levels',_more+'/* ---------- CEFR levels',1)


import base64,io
from PIL import Image
def _uri(name,size,q=88):
    im=Image.open(os.path.join(HERE,'brand',name)).convert('RGBA');im.thumbnail((size,size),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
import sys as _sys; _sys.path.insert(0,HERE)
def _imuri(im,size=480,q=86):
    im=im.copy();im.thumbnail((size,size),Image.LANCZOS);b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
# Leo the lemur at five ages (brand/lemurs/, see lemurs.py): layers for the tail sway + eye boxes for blinking
import lemurs
_RIGS=lemurs.make_all(512); _done={}
def _rig(r):
    k=id(r)
    if k not in _done: _done[k]={'h':_imuri(r['h'],128,q=86),'c':_imuri(r['c'],360,q=84),'w':_imuri(r['w']),'t':_imuri(r['t'],720,q=86),'f':_imuri(r['f'],720,q=86),'m':r['m'],'p':r['p'],'e':r['e'],'o':r['o'],'oh':r['oh']}
    return _done[k]
LEO_AGES={n:_rig(r) for n,r in _RIGS.items()}
_first={}; _alias=''
for n,r in _RIGS.items():
    if id(r) in _first: _alias+='LEO_AGES.%s=LEO_AGES.%s;'%(n,_first[id(r)])
    else: _first[id(r)]=n
def _tree(n,size): b=io.BytesIO();im=Image.open(os.path.join(HERE,'brand','tree',n));im.thumbnail(size,Image.LANCZOS);im.save(b,'WEBP',quality=80,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
css_course=css_course.replace('TREE_STUMP',_tree('stump.png',(700,357)))   # the tree stump Leo stands on in lessons (tree_art.py)
LEO_LINEUP=_imuri(lemurs.lineup(300),1400,q=84)
course_js=course_js.replace('const LEO_AGES={};','const LEO_AGES='+__import__('json').dumps({n:v for n,v in LEO_AGES.items() if n in _first.values()})+';for(const k in LEO_AGES)LEO_AGES[k].b=LEO_AGES[k].f;'+_alias+'const LEO_LINEUP="'+LEO_LINEUP+'";'+'const LEO_FULL='+__import__('json').dumps({st:_imuri(lemurs.full(lemurs.STAGES[st]),420,q=86) for st in ['baby','little','kid','adult','senior']})+';',1)
LEO_NEW=LEO_AGES['adult']['w']; BADGE=_uri('badge-mini.png',256); BADGE_SM=_uri('badge-mini.png',96)
course_js,_k=re.subn(r'const LEO_ADULT="[^"]+"',lambda m:'const LEO_ADULT="%s"'%BADGE,course_js,count=1); assert _k==1
head,rest=src.split('<body>',1)
head=head.replace('<title>Leogrow — Unit 3: Technology for All</title>','<title>Leogrow — English A0–C1</title>')
head=head.replace('</style>',css_course+'</style>',1)
# Business English: Inter for text, Fraunces for the few big titles (Georgia when offline)
head=head.replace('</head>','<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap" rel="stylesheet">\n</head>',1)

logo=re.search(r'<div class="brand-mark">\s*<img src="(data:image[^"]+)"',src).group(1)
body=f'''<body>
<div class="sparkle-field" id="sparkleField"></div>
<div class="app">
  <div class="topbar">
    <div class="brand">
      <div class="brand-mark">
        <img src="{BADGE_SM}" alt="Leogrow">
      </div>
      <div class="brand-text"><span class="wm-leo">Leo</span><span class="wm-grow">grow</span><span class="wm-biz">Business</span></div>
    </div>
    <div class="topbar-controls">
      <button class="back-course" onclick="showCourse()" title="Back to the course">🗺️ Course</button>
      <button class="back-course skip-btn" onclick="skipLesson()" title="Tester: jump to the end of this lesson">⏭ Skip</button>
      <button class="sound-toggle" id="musicToggle" onclick="toggleMusic()" title="Background music">🎵</button>
      <button class="sound-toggle" id="soundToggle" onclick="toggleSound()" title="Sound effects">🔊</button>
      <div class="timer-pill" id="timerPill">A0 → C1</div>
    </div>
  </div>
  <div id="courseView"></div>
  <div id="lessonView" style="display:none">
    <div class="xp-bar-row"><div class="xp-bar-wrap"><div class="xp-bar-fill" id="xpBarFill"></div></div><div class="xp-bar-label" id="xpBarLabel">0%</div><div class="score-hud" id="scoreHud">0 pts</div></div>
    <div class="trail" id="trail"></div>
    <div class="panel" id="panel"></div>
  </div>
</div>
<div class="confetti" id="confetti"></div>
<div class="lemur-corner" id="lemurCornerSlot"></div>
<script>
'''
script=rest.split('<script>',1)[1]
start=script.index('const LEO_IDLE')
end=script.index("const zones=[")
engine=script[start:end]

def rep(old,new,count=1):
    global engine
    assert old in engine, old[:60]
    engine=engine.replace(old,new,count)

rep('const CONFETTI=["💻","📱","✨","🎧","📷"];','const CONFETTI=["⏰","🥣","🚌","⚽","🌙","✨"];')
rep('const lemurWelcomeMsgs=["Hi! I\'m Leo! 👋","Let\'s talk tech! 💻","Ready to explore?","Log in and let\'s go!"];','const lemurWelcomeMsgs=["Hi! I\'m Leo! 👋","Short and sweet — let\'s go!","Ready? 🚀","You can do it! 💪"];')
rep('const lemurCertMsgs=["Amazing work today!","You\'re a tech expert! 💻","See you next time!","I\'m proud of you!"];','const lemurCertMsgs=["Amazing work today!","See you next time!","I\'m proud of you!"];')
# persistence is replaced by the course layer
rep("Which activity is it?","Which one is it?")
# leaving the wheel while it spins must not write into the next lesson
rep("const item=FORTUNE_ITEMS[idx];\n    card.innerHTML","const item=FORTUNE_ITEMS[idx];if(!item||!card.isConnected)return;\n    card.innerHTML")
s=engine.index("const SAVE_KEY='lingrowTechProgress_v1';")
e=engine.index("const $=id=>")
engine=engine[:s]+engine[e:]
# bonus round uses the current lesson's words
rep("const item=techCards[Math.floor(Math.random()*techCards.length)];\n  const wrongPool=shuffle(techCards.filter(c=>c!==item)).slice(0,2);",
    "const item=BONUS_POOL[Math.floor(Math.random()*BONUS_POOL.length)];\n  const wrongPool=shuffle(BONUS_POOL.filter(c=>c!==item)).slice(0,2);")
# zones are data-driven per lesson
rep("setPanel(renderers[z.key]());","setPanel(renderZone(i));")
rep("function rTechBalloon(){return bpInit(techCards,8);}\n","")
rep("${zoneTag('WHACK-A-CLOCK')}<h2 class=\"title\">Whack-a-Clock! 🔨</h2>","${zoneTag('WHACK-A-LEO')}<h2 class=\"title\">Whack-a-Leo! 🔨</h2>")
rep("doneScreen('WHACK-A-CLOCK',","doneScreen('WHACK-A-LEO',")
rep("<h2 class=\"title\">Free Time Wordle ${WD.emoji}</h2>","<h2 class=\"title\">Wordle ${WD.emoji}</h2>")
rep("Spin the wheel, then type in English what activity you landed on!","Spin the wheel, then type in English what you landed on!")
# a word list has meanings instead of pictures (wordlists.js)
rep("Flip two cards — the picture and the word must match.</p>","${MM.sub||'Flip two cards — the picture and the word must match.'}</p>")
rep("Write it in English:</div>","Write it in English:${item.ask?` <b class=\"tc-raw\">${item.ask}</b>`:''}</div>")
# stars for exercise types that didn't record them
rep('TFS={items,labels:labels||["True ✅","False ❌"]};','TFS={items,labels:labels||["True ✅","False ❌"],n:0,ok:0};')
rep("if(j===it.answer){el.classList.add('correct');addScore(4);}else{el.classList.add('wrong');o[it.answer].classList.add('correct');}o.forEach(x=>x.style.pointerEvents='none');}",
    "TFS.n++;if(j===it.answer){el.classList.add('correct');TFS.ok++;addScore(4);}else{el.classList.add('wrong');o[it.answer].classList.add('correct');}o.forEach(x=>x.style.pointerEvents='none');if(TFS.n===TFS.items.length)recordZoneStars(TFS.ok,TFS.n);}")
rep("R:shuffle(pairs.map((_,i)=>i)),msg:''};","R:shuffle(pairs.map((_,i)=>i)),msg:'',miss:0};")
rep("MG.msg=MG.done.size===MG.pairs.length?\"All matched! 🎉\":\"Great! ✅\";}else{MG.sel=null;MG.msg=\"Try again! 🔄\";}",
    "MG.msg=MG.done.size===MG.pairs.length?\"All matched! 🎉\":\"Great! ✅\";if(MG.done.size===MG.pairs.length)recordZoneStars(MG.pairs.length,MG.pairs.length+MG.miss);}else{MG.sel=null;MG.miss++;registerWrongAnswer();MG.msg=\"Try again! 🔄\";}")
rep("MM={pairs,tag,title,cards:[],flipped:[],matched:new Set(),lock:false};","MM={pairs,tag,title,cards:[],flipped:[],matched:new Set(),lock:false,miss:0};")
rep("MM.matched.add(MM.cards[a].id);addScore(5);","MM.matched.add(MM.cards[a].id);addScore(5);if(MM.matched.size===MM.pairs.length)recordZoneStars(MM.pairs.length,MM.pairs.length+Math.floor(MM.miss/2));")
rep("}else{setTimeout(()=>{MM.flipped=[];","}else{MM.miss++;setTimeout(()=>{MM.flipped=[];")
rep("if(won){ WD.done=true; WD.won=true; addScore(10); }","if(won){ WD.done=true; WD.won=true; addScore(10); recordZoneStars(1,1); }")
rep("else if(WD.guesses.length>=WD.maxGuesses){ WD.done=true; WD.won=false; registerWrongAnswer(); }","else if(WD.guesses.length>=WD.maxGuesses){ WD.done=true; WD.won=false; registerWrongAnswer(); recordZoneStars(1,2); }")

boot='''
let zones=[];
let FORTUNE_ITEMS=[];
'''+course_js+'''
document.getElementById('lemurCornerSlot').innerHTML=renderLemur('corner',lemurCornerMsgs,118);
(function initSparkleField(){
  const field = document.getElementById('sparkleField');
  if(!field) return;
  const leafIcons = ['⏰','🌙'];
  let html = '';
  for(let i=0;i<8;i++){
    const left = Math.round(Math.random()*100);
    const duration = (14 + Math.random()*10).toFixed(1);
    const delay = (Math.random()*-20).toFixed(1);
    const dx = Math.round((Math.random()-0.5)*80);
    const size = (14 + Math.random()*10).toFixed(0);
    const style = `left:${left}%;--dx:${dx}px;animation-duration:${duration}s;animation-delay:${delay}s;`;
    if(i % 3 === 2){ html += `<span style="${style}font-size:${size}px;">${leafIcons[i%2]}</span>`; }
    else { const s=(size*1.2).toFixed(0); html += `<img class="sparkle-lemur" src="${LEMUR_COIN}" alt="" style="${style}width:${s}px;height:${s}px;">`; }
  }
  field.innerHTML = html;
})();
const _panelObserver = new MutationObserver(muts=>{
  for(const m of muts){
    if(m.type==='attributes' && m.attributeName==='class'){
      const el=m.target;
      if(el.classList && (el.classList.contains('wrong')||el.classList.contains('bad'))){
        if(!window._lastWrongAt || Date.now()-window._lastWrongAt>250){
          window._lastWrongAt=Date.now();
          registerWrongAnswer();
        }
      }
    }
  }
});
_panelObserver.observe($('panel'), {attributes:true, attributeFilter:['class'], subtree:true});
loadProgress();
renderScoreHud();
const soundBtn=$('soundToggle'); if(soundBtn) soundBtn.textContent=soundOn?'🔊':'🔇';
const musicBtn=$('musicToggle'); if(musicBtn) musicBtn.classList.toggle('active', musicOn);
if(musicOn){ musicOn=false; toggleMusic(); }
updateTimer=()=>{};
document.body.classList.toggle('tester',TESTER);
renderCourse();
</script>
</body>
</html>
'''
import re as _re
_lc=open(os.path.join(HERE,'leo_centered.js')).read()
for _o in ["img.src = LEO_CHEER;","img.src = LEO_IDLE;"]:
    assert engine.count(_o)==1,_o; engine=engine.replace(_o,"if(!img.dataset.age) "+_o)
for _n,_v in [('LEO_IDLE',LEO_NEW),('LEO_CHEER',LEO_NEW),('LEMUR_COIN',BADGE)]:
    engine,_k=_re.subn(r'const %s = "[^"]+"'%_n,lambda m:'const %s = "%s"'%(_n,_v),engine,count=1); assert _k==1,_n

# --- voice clips (tools/voice_gen.py) : play the user's recorded voice, browser voice as fallback
_VDIR=os.path.join(HERE,'voice'); _vidx=os.path.join(_VDIR,'index.json')
VOICE_CLIPS=__import__('json').load(open(_vidx)) if os.path.exists(_vidx) else {}
VOICE_CLIPS={k:v for k,v in VOICE_CLIPS.items() if os.path.exists(os.path.join(_VDIR,v))}
# how long each clip is, in tenths of a second, in the order of the sorted file names (player.js shows the time of a recording)
def _mp3len(p):
    d=open(p,'rb').read(); i=0; t=0.0
    if d[:3]==b'ID3': i=10+((d[6]<<21)|(d[7]<<14)|(d[8]<<7)|d[9])
    br1=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]; br2=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160]
    while i+4<=len(d):
        if d[i]!=0xFF or d[i+1]&0xE6!=0xE2: i+=1; continue
        v=(d[i+1]>>3)&3; b=d[i+2]>>4; s=(d[i+2]>>2)&3
        if v==1 or b in (0,15) or s==3: i+=1; continue
        sr=[44100,48000,32000][s]//{3:1,2:2,0:4}[v]; n=1152 if v==3 else 576
        i+=n//8*(br1 if v==3 else br2)[b]*1000//sr+((d[i+2]>>1)&1); t+=n/sr
    return t
VOICE_LEN=[round(_mp3len(os.path.join(_VDIR,f))*10) for f in sorted(set(VOICE_CLIPS.values()))]
assert all(VOICE_LEN)
_old_speak="function speak(t){try{if(!('speechSynthesis' in window))return false;"
assert engine.count(_old_speak)==1
_VOICE_JS=("const VOICE_CLIPS="+__import__('json').dumps(VOICE_CLIPS,ensure_ascii=False)+";\nconst VOICE_LEN="+__import__('json').dumps(VOICE_LEN,separators=(',',':'))+";\n"
 # one reusable player per clip: no reload delay, so the first sound isn't swallowed
 "const _vCache={};let _vAud=null;window._voiceBusy=false;\n"
 "function _vGet(f){let a=_vCache[f];if(!a){a=new Audio('voice/'+f);a.preload='auto';"
 "a.addEventListener('ended',()=>{if(_vAud===a)window._voiceBusy=false;});"
 "a.addEventListener('pause',()=>{if(_vAud===a)window._voiceBusy=false;});_vCache[f]=a;}return a;}\n"
 # which voice: a line in a dialogue or recording starts with "w:" (woman) or "m:" (man) and keeps that voice;
 # every other line follows the choice in Settings (lgVoice: 'w' or 'm', nothing chosen = the man, Alyx)
 "function voicePick(){try{return localStorage.getItem('lgVoice')||'';}catch(e){return '';}}\n"
 "function voiceFile(t){const k=String(t||'').trim().toLowerCase().split(/\\s+/).join(' ');"
 "if(k.startsWith('m:'))return VOICE_CLIPS[k.slice(2).trim()];if(k.startsWith('w:'))return VOICE_CLIPS[k]||VOICE_CLIPS[k.slice(2).trim()];"
 "return (voicePick()==='w'&&VOICE_CLIPS['w:'+k])||VOICE_CLIPS[k];}\n"
 "function speak(t){const f=voiceFile(t);"
 "if(f){try{if('speechSynthesis' in window)speechSynthesis.cancel();const a=_vGet(f);"
 # tapping again while the same clip is still playing lets it finish instead of cutting it
 "if(_vAud===a&&!a.paused&&!a.ended)return true;"
 "if(_vAud&&_vAud!==a){_vAud.pause();}_vAud=a;a.currentTime=0;window._voiceBusy=true;"
 "const p=a.play();if(p&&p.catch)p.catch(()=>{window._voiceBusy=false;_ttsSpeak(t);});return true;}catch(e){}}return _ttsSpeak(t);}\n"
 "function _ttsSpeak(t){t=String(t||'').replace(/^[wm]:/,'');try{if(!('speechSynthesis' in window))return false;")
engine=engine.replace(_old_speak,_VOICE_JS,1)
# background music keeps playing and only gets quieter while the voice speaks: see music.js
# Leo has no voice of his own: only the lesson voice speaks (owner's voice removed on request)
import shutil as _sh
_sv=os.path.join(os.path.dirname(OUT),'voice'); _sh.rmtree(_sv,ignore_errors=True)
if VOICE_CLIPS:
    os.makedirs(_sv); [_sh.copy(os.path.join(_VDIR,v),_sv) for v in set(VOICE_CLIPS.values())]
print('voice clips:',len(VOICE_CLIPS))
open(OUT,'w').write(head+body+engine+boot)
print('ok',len(head+body+engine+boot))
