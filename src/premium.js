
/* ---------- Leogrow Premium (Stripe) ----------
   Free:    the whole A0 level of every track + the first lesson of every other unit, up to 3 lessons a day.
   Premium: every lesson and unit test, no daily limit. 7 days free for every new account.
   Payments: Netlify functions in netlify/functions (checkout, billing-portal, stripe-webhook).
   The webhook writes public.premium in Supabase; the app reads the learner's own row. */
const PREMIUM={
  freeLevels:['A0'], freeLessonsPerUnit:1, dailyFree:3, trialDays:0,   // no free trial on sign-up: the 7 free days come only with the monthly subscription (Stripe trial)
  price:{month:'24,99 zł',year:'199 zł'},
  // 'contact' = no online payment: the Premium window asks people to e-mail the owner, who turns Premium on by hand.
  // 'stripe'  = Stripe checkout (also set SALES_OPEN=true in netlify/lib/leogrow.mjs).
  sales:'contact', contact:'konradlatacz.office@gmail.com',
  row:null, loadedFor:null,
};
const _todayKey=()=>localDay();
function premiumUntil(){
  const r=PREMIUM.row; if(!r) return 0;
  return Math.max(r.sub_until?Date.parse(r.sub_until):0, r.paid_until?Date.parse(r.paid_until):0);
}
function trialUntil(){
  if(!USER||!USER.created_at) return 0;
  return Date.parse(USER.created_at)+PREMIUM.trialDays*864e5;
}
const paidPremium=()=>premiumUntil()>Date.now();
const subTrial=()=>!!(PREMIUM.row&&PREMIUM.row.sub_status==='trialing');
const onTrial=()=>!paidPremium()&&trialUntil()>Date.now();
function isPremium(){
  if(TESTER||!cloudOn()) return true;          // tester tools and offline copies see everything
  return paidPremium()||onTrial();
}
function freeLesson(l){
  if(!l||l.review) return true;
  const u=l.unit; if(PREMIUM.freeLevels.includes(u.level)) return true;
  return u.lessons.indexOf(l)<PREMIUM.freeLessonsPerUnit;
}
const needsPremium=l=>!isPremium()&&!freeLesson(l);
/* daily limit for the free plan: distinct lessons opened today */
function dailyOpened(){try{const d=JSON.parse(localStorage.getItem('leogrowDaily')||'null');if(d&&d.d===_todayKey())return d.ids||[];}catch(e){}return [];}
function markOpened(id){const ids=dailyOpened();if(ids.includes(id))return;ids.push(id);try{localStorage.setItem('leogrowDaily',JSON.stringify({d:_todayKey(),ids}));}catch(e){}}
const freeLeftToday=()=>Math.max(0,PREMIUM.dailyFree-dailyOpened().length);

const _openLessonFree=openLesson;
openLesson=function(id){
  const l=typeof id==='object'?id:ALL_LESSONS.find(x=>x.id===id);
  if(l&&!isPremium()&&!(typeof hwOpen==='function'&&hwOpen(l.id))){   // homework from a teacher is always open
    if(!freeLesson(l)){openPremium('lesson');return;}
    const key=l.review?'review-'+l.unit.track:l.id, resume=C.active&&C.active.id===l.id;
    if(!resume&&!dailyOpened().includes(key)&&freeLeftToday()<=0){openPremium('daily');return;}
    if(l.review||lessonUnlocked(l.id)) markOpened(key);
  }
  return _openLessonFree.apply(this,arguments);
};

/* lesson cards: show a ⭐ Premium button instead of Start on paid lessons */
const _renderCoursePlain=renderCourse;
renderCourse=function(){
  const r=_renderCoursePlain.apply(this,arguments);
  try{decoratePremium();}catch(e){console.warn('premium',e);}
  return r;
};
function decoratePremium(){
  if(!cloudOn()) return;
  const prem=isPremium();
  ALL_LESSONS.forEach(l=>{
    const card=document.getElementById('card-'+l.id); if(!card) return;
    if(prem||freeLesson(l)) return;
    card.classList.add('premium-lock');
    const unlocked=lessonUnlocked(l.id);
    card.onclick=null; card.removeAttribute('onclick');
    if(unlocked){
      card.setAttribute('onclick',"openPremium('lesson')");
      const btn=card.querySelector('.lc-bottom .lesson-btn');
      if(btn) btn.outerHTML=`<button class="btn btn-gold lesson-btn prem-btn" onclick="event.stopPropagation();openPremium('lesson')">⭐ Premium</button>`;
    }
    const tag=card.querySelector('.lc-title span'); if(tag&&!tag.querySelector('.prem-tag')) tag.insertAdjacentHTML('beforeend',' <b class="prem-tag">⭐ PREMIUM</b>');
  });
  const main=document.querySelector('#courseView .course-main');
  if(main&&!document.getElementById('premBanner')){
    let h='';
    if(paidPremium()) h='';
    else if(onTrial()){const d=Math.max(1,Math.ceil((trialUntil()-Date.now())/864e5));h=`<span>⭐ <b>${T2('Premium trial','Próbny Premium')}</b> · ${T2(d+(d===1?' day':' days')+' left','zostało dni: '+d)}</span><button class="btn btn-gold lesson-btn" onclick="openPremium()">${T2('Keep Premium','Zostań z Premium')}</button>`;}
    else{const n=freeLeftToday();h=`<span>🌱 <b>${T2('Free plan','Plan darmowy')}</b> · ${T2(n+' of '+PREMIUM.dailyFree+' lessons left today','zostało lekcji dziś: '+n+' z '+PREMIUM.dailyFree)}</span><button class="btn btn-gold lesson-btn" onclick="openPremium()">⭐ ${T2('Go Premium','Przejdź na Premium')}</button>`;}
    if(h) main.insertAdjacentHTML('afterbegin',`<div class="prem-banner" id="premBanner">${h}</div>`);
  }
}

/* the Premium window */
function openPremium(why){
  if(!cloudOn()) return;
  const reason=why==='lesson'?T2('This lesson is part of Leogrow Premium.','Ta lekcja jest częścią Leogrow Premium.')
              :why==='daily'?T2('You\'ve used today\'s '+PREMIUM.dailyFree+' free lessons. Come back tomorrow, or go Premium for unlimited learning.','Wykorzystałeś dziś '+PREMIUM.dailyFree+' darmowe lekcje. Wróć jutro albo przejdź na Premium i ucz się bez limitu.')
              :T2('Learn every level from A0 to C1, with no limits.','Ucz się na każdym poziomie od A0 do C1, bez limitów.');
  const feats=[
    ['📚',T2('All '+ALL_LESSONS.length+' lessons, Kids A0–A2 and Teens & Adults A0–C1','Wszystkie lekcje ('+ALL_LESSONS.length+'): Dzieci A0–A2 oraz Młodzież i Dorośli A0–C1')],
    ['📐',T2('Practice for every grammar topic, plus C1 workouts and mixed tests','Ćwiczenia do każdego tematu gramatycznego, treningi C1 i testy mieszane')],
    ['🎯',T2('Exam prep: egzamin ósmoklasisty and matura, with mock tests','Przygotowanie do egzaminu ósmoklasisty i matury z próbnymi testami')],
    ['♾️',T2('Unlimited lessons every day','Nielimitowane lekcje każdego dnia')],
    ['🏆',T2('Every unit test and final test','Wszystkie testy działów i testy końcowe')],
    ['🔁',T2('Unlimited review of your missed words','Nielimitowane powtórki trudnych słówek')],
  ].map(([e,t])=>`<li><span>${e}</span>${t}</li>`).join('');
  let body;
  if(paidPremium()){
    body=`<p class="prem-state">✅ ${subTrial()?T2('Free days — your first payment is on','Darmowe dni — pierwsza płatność')+' ':''}${subTrial()?'':T2('You have Premium until','Masz Premium do')} <b>${new Date(premiumUntil()).toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB')}</b>.</p>${manageBtn()}`;
  }else if(PREMIUM.sales==='contact'){
    body=premContactBody();
  }else if(!USER){
    body=`<p class="prem-state">${T2('Create a free account first, then pick a plan. Both plans start with <b>3 days free</b>.','Najpierw załóż darmowe konto, potem wybierz plan. Oba plany zaczynają się od <b>3 dni za darmo</b>.')}</p>
      <button class="btn btn-gold auth-go" onclick="openAuth('up')">${T2('Create free account →','Załóż darmowe konto →')}</button>
      <button class="btn secondary auth-go" onclick="openAuth('in')">${T2('I have an account','Mam już konto')}</button>`;
  }else{
    const t=onTrial()?`<p class="prem-state">⭐ ${T2('Your free trial ends on','Twój okres próbny kończy się')} <b>${new Date(trialUntil()).toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB')}</b>.</p>`:'';
    body=t+`<label class="prem-consent"><input type="checkbox" id="premConsent" onchange="const m=$('premMsg');if(m&&this.checked)m.textContent=''"><span>${T2(
      'I accept the <a href="terms.html?lang=en" target="_blank">Terms</a> and the <a href="privacy.html?lang=en" target="_blank">Privacy policy</a>. I want Premium to start right away and I understand that I lose my 14-day right of withdrawal once it starts.',
      'Akceptuję <a href="terms.html?lang=pl" target="_blank">Regulamin</a> i <a href="privacy.html?lang=pl" target="_blank">Politykę prywatności</a>. Chcę, aby Premium zaczęło działać od razu, i przyjmuję do wiadomości, że z chwilą rozpoczęcia tracę prawo odstąpienia od umowy w ciągu 14 dni.')}</span></label>
    <div class="prem-plans">
      <button class="prem-plan" onclick="buyPremium('year',this)"><i>${T2('BEST VALUE · 34% LESS','NAJLEPSZA CENA · 34% TANIEJ')}</i><b>${PREMIUM.price.year}</b><small>${T2('a year · first 3 days free','rocznie · pierwsze 3 dni za darmo')}</small><em>${T2('About 16,58 zł a month · 34% less than paying monthly · Card, Apple Pay, Google Pay','Ok. 16,58 zł miesięcznie · 34% taniej niż co miesiąc · Karta, Apple Pay, Google Pay')}</em></button>
      <button class="prem-plan" onclick="buyPremium('month',this)"><i>${T2('MONTHLY','MIESIĘCZNIE')}</i><b>${PREMIUM.price.month}</b><small>${T2('a month · first 3 days free','miesięcznie · pierwsze 3 dni za darmo')}</small><em>${T2('Card, Apple Pay, Google Pay','Karta, Apple Pay, Google Pay')}</em></button>
    </div>
    <button class="prem-once" onclick="buyPremium('yearOnce',this)">💳 ${T2('Prefer BLIK? Pay '+PREMIUM.price.year+' once for 1 year (BLIK, Przelewy24, card · no trial, no renewal)','Wolisz BLIK? Zapłać '+PREMIUM.price.year+' jednorazowo za 1 rok (BLIK, Przelewy24, karta · bez okresu próbnego i odnawiania)')}</button><p class="auth-msg" id="premMsg"></p>
    <p class="auth-note">${T2('Secure payment by Stripe. Premium unlocks on all your devices.','Bezpieczna płatność przez Stripe. Premium działa na wszystkich Twoich urządzeniach.')}</p>`;
  }
  authModal(`<button class="auth-x" onclick="closeAuth()">✕</button>${zoneTag('LEOGROW PREMIUM')}
    <h2 class="title">⭐ Leogrow Premium</h2><p class="sub">${reason}</p><ul class="prem-feats">${feats}</ul>${body}`);
}
function premContactBody(){
  const em=PREMIUM.contact;
  const subj=encodeURIComponent(T2('Leogrow Premium','Leogrow Premium'));
  const txt=encodeURIComponent(T2('Hi, I would like Leogrow Premium.\nMy Leogrow account e-mail: ','Dzień dobry, chcę kupić Leogrow Premium.\nE-mail mojego konta Leogrow: ')+((USER&&USER.email)||'')+'\n');
  const acc=USER?`<p class="prem-state">${T2('Write to us and we\'ll turn Premium on for your account','Napisz do nas, a włączymy Premium na Twoim koncie')}${USER.email?` (<b>${String(USER.email).replace(/</g,"&lt;")}</b>)`:''}.</p>`
    :`<p class="prem-state">${T2('Create a free account first, then write to us and we\'ll turn Premium on for it.','Najpierw załóż darmowe konto, a potem napisz do nas – włączymy na nim Premium.')}</p>
      <button class="btn secondary auth-go" onclick="openAuth('up')">${T2('Create free account →','Załóż darmowe konto →')}</button>`;
  return acc+`<a class="btn btn-gold auth-go prem-mail" href="mailto:${em}?subject=${subj}&body=${txt}">✉️ ${T2('Write to us to get Premium','Napisz do nas, aby kupić Premium')}</a>
    <p class="auth-note">${T2('E-mail','E-mail')}: <b>${em}</b></p>`;
}
function manageBtn(){
  const r=PREMIUM.row;
  return r&&r.stripe_subscription_id?`<button class="btn secondary auth-go" onclick="managePremium(this)">${T2('Manage or cancel subscription','Zarządzaj subskrypcją lub ją anuluj')}</button><p class="auth-msg" id="premMsg"></p>`:'';
}
async function _premFetch(path,body){
  const {data}=await SUPA.auth.getSession(); const tok=data.session&&data.session.access_token;
  if(!tok) throw new Error(T2('Please log in again.','Zaloguj się ponownie.'));
  const r=await fetch('/.netlify/functions/'+path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+tok},body:JSON.stringify(body||{})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.url) throw new Error(j.error||T2('Payments are not available right now. Please try again later.','Płatności są teraz niedostępne. Spróbuj ponownie później.'));
  return j.url;
}
async function buyPremium(plan,btn){
  if(PREMIUM.sales==='contact') return openPremium();
  const msg=$('premMsg'), ok=$('premConsent');
  if(ok&&!ok.checked){ if(msg) msg.textContent=T2('Please tick the box above first.','Najpierw zaznacz pole powyżej.'); ok.parentNode.classList.add('need'); return; }
  document.querySelectorAll('.prem-plan,.prem-once').forEach(b=>b.disabled=true); if(msg) msg.textContent='…';
  try{ await pushNow(true); location.href=await _premFetch('checkout',{plan,lang:LANG,consent:true}); }
  catch(e){ if(msg) msg.textContent=e.message; document.querySelectorAll('.prem-plan,.prem-once').forEach(b=>b.disabled=false); }
}
async function managePremium(btn){
  const msg=$('premMsg'); btn.disabled=true;
  try{ location.href=await _premFetch('billing-portal',{lang:LANG}); }
  catch(e){ if(msg) msg.textContent=e.message; btn.disabled=false; }
}

/* load the learner's Premium row whenever the logged-in account changes */
async function loadPremium(){
  if(!SUPA||!USER){PREMIUM.row=null;PREMIUM.loadedFor=null;return;}
  const uid=USER.id;
  try{
    const {data,error}=await SUPA.from('premium').select('sub_until,paid_until,sub_status,stripe_subscription_id').eq('user_id',uid).maybeSingle();
    if(error) throw error;
    if(!USER||USER.id!==uid) return;
    PREMIUM.row=data||null; PREMIUM.loadedFor=uid;
    try{localStorage.setItem('leogrowPremium',JSON.stringify({u:uid,row:PREMIUM.row}));}catch(e){}
  }catch(e){console.warn('premium',e);}
  if(!activeLesson) renderCourse();
}
try{const c=JSON.parse(localStorage.getItem('leogrowPremium')||'null');if(c&&c.row)PREMIUM.cached=c;}catch(e){}
const _renderAccountBtnPlain=renderAccountBtn;
renderAccountBtn=function(){
  const r=_renderAccountBtnPlain.apply(this,arguments);
  const uid=USER&&USER.id||null;
  if(uid!==PREMIUM.loadedFor){
    PREMIUM.loadedFor=uid;
    PREMIUM.row=uid&&PREMIUM.cached&&PREMIUM.cached.u===uid?PREMIUM.cached.row:null;   // works offline too
    if(uid) loadPremium(); else if(!activeLesson) renderCourse();
  }
  return r;
};
/* account window: show the plan */
const _openAccountPlain=openAccount;
openAccount=function(){
  const r=_openAccountPlain.apply(this,arguments);
  const box=document.querySelector('#authModal .auth-box'); if(!box) return r;
  let h;
  if(paidPremium()) h=`<p class="prem-state">⭐ <b>Premium</b> ${subTrial()?T2('free until','za darmo do'):T2('until','do')} ${new Date(premiumUntil()).toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB')}</p>${manageBtn()}`;
  else if(onTrial()) h=`<p class="prem-state">⭐ ${T2('Premium trial until','Próbny Premium do')} ${new Date(trialUntil()).toLocaleDateString(LANG==='pl'?'pl-PL':'en-GB')}</p><button class="btn btn-gold auth-go" onclick="openPremium()">⭐ ${T2('See Premium plans','Zobacz plany Premium')}</button>`;
  else h=`<p class="prem-state">🌱 ${T2('Free plan','Plan darmowy')}</p><button class="btn btn-gold auth-go" onclick="openPremium()">⭐ ${T2('Go Premium','Przejdź na Premium')}</button>`;
  const sync=box.querySelector('button[onclick^="syncNowBtn"]');
  if(sync) sync.insertAdjacentHTML('beforebegin',`<div class="prem-acc">${h}</div>`); else box.insertAdjacentHTML('beforeend',h);
  return r;
};
/* back from Stripe */
(function(){
  const q=new URLSearchParams(location.search), p=q.get('premium'); if(!p) return;
  q.delete('premium'); history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);
  if(p==='cancel'){setTimeout(()=>_comboToastText(T2('Payment cancelled — nothing was charged.','Płatność anulowana — nic nie zostało pobrane.')),900);return;}
  if(p!=='ok') return;
  setTimeout(()=>_comboToastText(T2('🎉 Thank you! Unlocking Premium…','🎉 Dziękujemy! Odblokowujemy Premium…')),900);
  let tries=0; const tick=async()=>{ tries++;
    if(USER){ await loadPremium(); if(paidPremium()){ _comboToastText(T2('⭐ Premium is on. Enjoy every lesson!','⭐ Premium włączone. Miłej nauki!')); return; } }
    if(tries<15) setTimeout(tick,2000);
    else _comboToastText(T2('Payment received. Premium will appear in a minute — refresh the page.','Płatność otrzymana. Premium pojawi się za chwilę — odśwież stronę.'));
  }; setTimeout(tick,1500);
})();

/* ---------- Terms & privacy links ---------- */
const legalLinks=()=>`<p class="legal-links"><a href="terms.html?lang=${LANG}" target="_blank">${T2('Terms','Regulamin')}</a> · <a href="privacy.html?lang=${LANG}" target="_blank">${T2('Privacy','Prywatność')}</a></p>`;
const _openSettingsPlain=openSettings;
// Terms + privacy as a proper Settings row, right under Language, so it's easy to find without scrolling
openSettings=function(){const r=_openSettingsPlain.apply(this,arguments);const l=document.querySelector('#authModal .set-list');
  if(l&&!l.querySelector('.set-legal')){const row=`<div class="set-row set-legal"><b>📄 ${T2('Terms & privacy','Regulamin i prywatność')}</b><div class="set-ctl"><a class="seg" href="terms.html?lang=${LANG}" target="_blank">${T2('Terms','Regulamin')}</a><a class="seg" href="privacy.html?lang=${LANG}" target="_blank">${T2('Privacy','Prywatność')}</a></div></div>`;
    const first=l.querySelector('.set-row');first?first.insertAdjacentHTML('afterend',row):l.insertAdjacentHTML('afterbegin',row);}
  return r;};
const _openAuthPlain=openAuth;
openAuth=function(mode){const r=_openAuthPlain.apply(this,arguments);const box=document.querySelector('#authModal .auth-box');
  if(box&&mode==='up'&&!box.querySelector('.legal-links'))box.insertAdjacentHTML('beforeend',`<p class="legal-links">${T2('By creating an account you accept the','Zakładając konto, akceptujesz')} <a href="terms.html?lang=${LANG}" target="_blank">${T2('Terms','Regulamin')}</a> ${T2('and','i')} <a href="privacy.html?lang=${LANG}" target="_blank">${T2('Privacy policy','Politykę prywatności')}</a>.</p>`);return r;};
const _openPremiumPlain=openPremium;
openPremium=function(){const r=_openPremiumPlain.apply(this,arguments);const box=document.querySelector('#authModal .auth-box');if(box&&!box.querySelector('.legal-links'))box.insertAdjacentHTML('beforeend',legalLinks());return r;};

/* top bar: a small gold Premium button next to Log in (user asked 2026-11-30); replaces the Premium box in the right column */
function renderPremTopBtn(){try{const ctl=document.querySelector('.topbar-controls');if(!ctl)return;
  let b=document.getElementById('premTopBtn');
  if(isPremium()){if(b)b.remove();return;}
  if(!b){b=document.createElement('button');b.id='premTopBtn';b.className='prem-top-btn';b.onclick=()=>openPremium();}
  const acc=document.getElementById('accountBtn');
  if(acc){if(acc.nextSibling!==b)acc.after(b);}else if(ctl.firstChild!==b)ctl.insertBefore(b,ctl.firstChild);
  b.innerHTML='⭐ Premium';b.title=T2('See Leogrow Premium','Zobacz Leogrow Premium');}catch(e){}}
(function(){const _ra=renderAccountBtn;renderAccountBtn=function(){const r=_ra.apply(this,arguments);renderPremTopBtn();return r;};
  const _rc=renderCourse;renderCourse=function(){const r=_rc.apply(this,arguments);renderPremTopBtn();return r;};})();
