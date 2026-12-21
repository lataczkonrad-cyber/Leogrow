/* =====================================================================
   Shop 2.0 (2026-12-20): many more items and a clearer shop.
   - New items: power-ups (bundles, coin doubler, small energy), chests to buy,
     30 new drawn outfits for Leo, 10 themes, 12 frames, 26 badges,
     celebrations (what the confetti looks like) and profile titles.
   - New layout: a "For you" start page (today's deals, next goal, all sections,
     new items), section tabs with owned/total, filters and sorting.
   Loaded after rewards.js, chests.js and outfits.js (it wraps their shop functions).
   ===================================================================== */

/* ---------- new items ---------- */
const SHOP_MORE=[
 // power-ups
 {id:'energy5',cat:'power',now:true,icon:'🔋',price:12,en:'Energy snack +5',pl:'Przekąska energii +5',d:'Adds 5 ⚡ right away.',dp:'Od razu dodaje 5 ⚡.'},
 {id:'double3',cat:'power',give:['double',3],icon:'✖️',price:90,en:'Coin doubler ×3',pl:'Podwajacz monet ×3',d:'Your next 3 finished lessons pay double coins.',dp:'Kolejne 3 ukończone lekcje dają podwójne monety.'},
 {id:'double10',cat:'power',give:['double',10],icon:'💰',price:260,en:'Coin doubler ×10',pl:'Podwajacz monet ×10',d:'Double coins for your next 10 lessons. Best value!',dp:'Podwójne monety za 10 kolejnych lekcji. Najlepsza cena!'},
 {id:'hint15',cat:'power',give:['hint',15],icon:'🔦',price:100,en:'Big hint pack ×15',pl:'Duży pakiet podpowiedzi ×15',d:'15 hints for a better price.',dp:'15 podpowiedzi w lepszej cenie.'},
 {id:'spin10',cat:'power',give:['spin',10],icon:'🎰',price:70,en:'10 extra wheel spins',pl:'10 dodatkowych obrotów koła',d:'Lots of extra Fortune Wheel spins.',dp:'Dużo dodatkowych obrotów Koła Fortuny.'},
 {id:'freeze3',cat:'power',give:['freeze',3],icon:'🛡️',price:130,en:'Streak freeze ×3',pl:'Zamrożenie serii ×3',d:'Three days of streak protection.',dp:'Trzy dni ochrony serii.'},
 // chests you can buy
 {id:'k_wood',cat:'chestbuy',now:true,tier:'wood',q:'c',icon:'🧰',price:60,en:'Wooden chest',pl:'Drewniana skrzynia',d:'Open it right away. Coins, hints or a common prize.',dp:'Otwórz od razu. Monety, podpowiedzi albo zwykła nagroda.'},
 {id:'k_silver',cat:'chestbuy',now:true,tier:'silver',q:'u',icon:'🧰',price:130,en:'Silver chest',pl:'Srebrna skrzynia',d:'Better odds of a rare prize.',dp:'Większa szansa na rzadką nagrodę.'},
 {id:'k_gold',cat:'chestbuy',now:true,tier:'gold',q:'r',icon:'🧰',price:280,en:'Golden chest',pl:'Złota skrzynia',d:'Always at least Uncommon. Often Epic!',dp:'Zawsze co najmniej Niezwykła. Często Epicka!'},
 {id:'k_crystal',cat:'chestbuy',now:true,tier:'crystal',q:'e',icon:'🧰',price:390,en:'Crystal chest',pl:'Kryształowa skrzynia',d:'The best chest you can buy. Big chance of Epic and Legendary.',dp:'Najlepsza skrzynia do kupienia. Duża szansa na Epicką i Legendarną.'},
 // Leo's wardrobe: hats
 {id:'o_chef',cat:'leo',slot:'head',icon:'👨‍🍳',price:90,en:"Chef's hat",pl:'Czapka kucharza'},
 {id:'o_beret',cat:'leo',slot:'head',icon:'🎨',price:70,en:'French beret',pl:'Francuski beret'},
 {id:'o_cowboy',cat:'leo',slot:'head',icon:'🤠',price:140,en:'Cowboy hat',pl:'Kapelusz kowbojski'},
 {id:'o_fedora',cat:'leo',slot:'head',icon:'🕵️',price:130,en:'Detective hat',pl:'Kapelusz detektywa'},
 {id:'o_headphones',cat:'leo',slot:'head',icon:'🎧',price:110,en:'Pink headphones',pl:'Różowe słuchawki'},
 {id:'o_bunny',cat:'leo',slot:'head',icon:'🐰',price:100,en:'Bunny ears',pl:'Królicze uszy'},
 {id:'o_propeller',cat:'leo',slot:'head',icon:'🚁',price:120,en:'Propeller cap',pl:'Czapka ze śmigłem'},
 {id:'o_tiara',cat:'leo',slot:'head',icon:'💎',price:190,en:'Sparkly tiara',pl:'Błyszcząca tiara'},
 {id:'o_viking',cat:'leo',slot:'head',icon:'⚔️',price:210,en:'Viking helmet',pl:'Hełm wikinga'},
 {id:'o_halo',cat:'leo',slot:'head',icon:'😇',price:240,en:'Golden halo',pl:'Złota aureola'},
 {id:'o_santa',cat:'leo',slot:'head',icon:'🎅',price:150,en:'Santa hat',pl:'Czapka Mikołaja',season:true},
 {id:'o_witch',cat:'leo',slot:'head',icon:'🎃',price:160,en:'Witch hat',pl:'Kapelusz czarownicy',season:true},
 // glasses
 {id:'o_nerd',cat:'leo',slot:'face',icon:'🤓',price:70,en:'Big black glasses',pl:'Duże czarne okulary'},
 {id:'o_3d',cat:'leo',slot:'face',icon:'🎬',price:80,en:'3D cinema glasses',pl:'Okulary 3D'},
 {id:'o_heartglasses',cat:'leo',slot:'face',icon:'😍',price:110,en:'Heart glasses',pl:'Okulary w serca'},
 {id:'o_ski',cat:'leo',slot:'face',icon:'⛷️',price:140,en:'Ski goggles',pl:'Gogle narciarskie'},
 {id:'o_pixel',cat:'leo',slot:'face',icon:'😎',price:180,en:'Pixel shades',pl:'Pikselowe okulary'},
 {id:'o_monocle',cat:'leo',slot:'face',icon:'🧐',price:200,en:'Gold monocle',pl:'Złoty monokl'},
 // neck
 {id:'o_bandana',cat:'leo',slot:'neck',icon:'🤠',price:70,en:'Cowboy bandana',pl:'Kowbojska chusta'},
 {id:'o_whistle',cat:'leo',slot:'neck',icon:'📣',price:80,en:"Coach's whistle",pl:'Gwizdek trenera'},
 {id:'o_lei',cat:'leo',slot:'neck',icon:'🌺',price:110,en:'Flower necklace',pl:'Naszyjnik z kwiatów'},
 {id:'o_camera',cat:'leo',slot:'neck',icon:'📷',price:130,en:'Travel camera',pl:'Aparat podróżnika'},
 {id:'o_pearls',cat:'leo',slot:'neck',icon:'🦪',price:170,en:'Pearl necklace',pl:'Naszyjnik z pereł'},
 {id:'o_chain',cat:'leo',slot:'neck',icon:'⛓️',price:230,en:'Gold chain',pl:'Złoty łańcuch'},
 // back
 {id:'o_forestcape',cat:'leo',slot:'back',icon:'🍃',price:180,en:'Forest cape',pl:'Leśna peleryna'},
 {id:'o_butterfly',cat:'leo',slot:'back',icon:'🦋',price:200,en:'Butterfly wings',pl:'Skrzydła motyla'},
 {id:'o_starcape',cat:'leo',slot:'back',icon:'🌌',price:240,en:'Starry night cape',pl:'Peleryna gwiaździstej nocy'},
 {id:'o_angel',cat:'leo',slot:'back',icon:'🕊️',price:260,en:'Angel wings',pl:'Anielskie skrzydła'},
 {id:'o_dragon',cat:'leo',slot:'back',icon:'🐲',price:320,en:'Dragon wings',pl:'Smocze skrzydła'},
 {id:'o_bat',cat:'leo',slot:'back',icon:'🦇',price:170,en:'Bat wings',pl:'Skrzydła nietoperza',season:true},
 // themes
 {id:'t_mint',cat:'theme',icon:'🌿',price:120,en:'Mint',pl:'Mięta',sw:['#0d3b36','#7ef0c8']},
 {id:'t_coffee',cat:'theme',icon:'☕',price:120,en:'Coffee',pl:'Kawa',sw:['#2b1a12','#e8b77a']},
 {id:'t_royal',cat:'theme',icon:'👑',price:160,en:'Royal purple',pl:'Królewski fiolet',sw:['#1e0b4a','#f2c14e']},
 {id:'t_cherry',cat:'theme',icon:'🍒',price:160,en:'Cherry',pl:'Wiśnia',sw:['#3a0712','#ff8fa3']},
 {id:'t_jungle',cat:'theme',icon:'🌴',price:180,en:'Jungle',pl:'Dżungla',sw:['#0f2a0a','#b6e35a']},
 {id:'t_desert',cat:'theme',icon:'🏜️',price:180,en:'Desert',pl:'Pustynia',sw:['#3a2412','#ffcf7a']},
 {id:'t_midnight',cat:'theme',icon:'🌙',price:220,en:'Midnight',pl:'Północ',sw:['#07080f','#5ee3ff']},
 {id:'t_candy',cat:'theme',icon:'🍬',price:220,en:'Candy',pl:'Cukierek',sw:['#3b0b3f','#ff9ce6']},
 {id:'t_galaxy',cat:'theme',icon:'🪐',price:280,en:'Galaxy',pl:'Galaktyka',sw:['#120a3a','#c49bff']},
 {id:'t_autumn',cat:'theme',icon:'🍂',price:200,en:'Autumn leaves',pl:'Jesienne liście',sw:['#2e140a','#ff9a3c'],season:true},
 // frames
 {id:'f_candy',cat:'frame',icon:'🍭',price:70,en:'Candy stripes',pl:'Cukierkowe paski'},
 {id:'f_ocean',cat:'frame',icon:'🌊',price:90,en:'Ocean waves',pl:'Fale oceanu'},
 {id:'f_flower',cat:'frame',icon:'🌼',price:100,en:'Flower garden',pl:'Ogród kwiatów'},
 {id:'f_hearts',cat:'frame',icon:'💗',price:110,en:'Hearts',pl:'Serca'},
 {id:'f_sunset',cat:'frame',icon:'🌇',price:130,en:'Sunset',pl:'Zachód słońca'},
 {id:'f_bolt',cat:'frame',icon:'⚡',price:140,en:'Lightning',pl:'Błyskawica'},
 {id:'f_double',cat:'frame',icon:'🥇',price:160,en:'Double gold',pl:'Podwójne złoto'},
 {id:'f_neon',cat:'frame',icon:'💡',price:180,en:'Neon glow',pl:'Neonowy blask'},
 {id:'f_royal',cat:'frame',icon:'👑',price:200,en:'Royal',pl:'Królewska'},
 {id:'f_galaxy',cat:'frame',icon:'🌌',price:240,en:'Galaxy',pl:'Galaktyka'},
 {id:'f_diamond',cat:'frame',icon:'💎',price:300,en:'Diamond',pl:'Diamentowa'},
 {id:'f_snow',cat:'frame',icon:'❄️',price:150,en:'Snowflakes',pl:'Płatki śniegu',season:true},
 // badges
 {id:'g_bee',cat:'badge',icon:'🐝',price:60,en:'Busy bee',pl:'Pracowita pszczółka'},
 {id:'g_turtle',cat:'badge',icon:'🐢',price:60,en:'Slow and steady',pl:'Powoli, ale do celu'},
 {id:'g_pizza',cat:'badge',icon:'🍕',price:60,en:'Pizza fan',pl:'Fan pizzy'},
 {id:'g_coffee',cat:'badge',icon:'☕',price:60,en:'Coffee lover',pl:'Kawosz'},
 {id:'g_book',cat:'badge',icon:'📚',price:70,en:'Bookworm',pl:'Mól książkowy'},
 {id:'g_ball',cat:'badge',icon:'⚽',price:70,en:'Footballer',pl:'Piłkarz'},
 {id:'g_game',cat:'badge',icon:'🎮',price:70,en:'Gamer',pl:'Gracz'},
 {id:'g_music',cat:'badge',icon:'🎧',price:70,en:'Music fan',pl:'Fan muzyki'},
 {id:'g_paint',cat:'badge',icon:'🎨',price:80,en:'Artist',pl:'Artysta'},
 {id:'g_clover',cat:'badge',icon:'🍀',price:80,en:'Lucky clover',pl:'Koniczyna szczęścia'},
 {id:'g_fox',cat:'badge',icon:'🦊',price:90,en:'Clever fox',pl:'Sprytny lis'},
 {id:'g_panda',cat:'badge',icon:'🐼',price:90,en:'Panda',pl:'Panda'},
 {id:'g_owl',cat:'badge',icon:'🦉',price:90,en:'Night owl',pl:'Nocny marek'},
 {id:'g_puzzle',cat:'badge',icon:'🧩',price:90,en:'Puzzle solver',pl:'Mistrz łamigłówek'},
 {id:'g_guitar',cat:'badge',icon:'🎸',price:110,en:'Rock star',pl:'Gwiazda rocka'},
 {id:'g_dino',cat:'badge',icon:'🦖',price:110,en:'Dino',pl:'Dinozaur'},
 {id:'g_robot',cat:'badge',icon:'🤖',price:110,en:'Robot',pl:'Robot'},
 {id:'g_octo',cat:'badge',icon:'🐙',price:110,en:'Octopus',pl:'Ośmiornica'},
 {id:'g_bolt',cat:'badge',icon:'⚡',price:130,en:'Lightning fast',pl:'Szybki jak błyskawica'},
 {id:'g_alien',cat:'badge',icon:'👾',price:130,en:'Space invader',pl:'Kosmita'},
 {id:'g_moon',cat:'badge',icon:'🌙',price:140,en:'Moon walker',pl:'Spacer po Księżycu'},
 {id:'g_fire',cat:'badge',icon:'🔥',price:150,en:'On fire',pl:'W ogniu'},
 {id:'g_unicorn',cat:'badge',icon:'🦄',price:190,en:'Unicorn',pl:'Jednorożec'},
 {id:'g_trophy',cat:'badge',icon:'🏆',price:220,en:'Champion',pl:'Mistrz'},
 {id:'g_star',cat:'badge',icon:'🌟',price:260,en:'Superstar',pl:'Supergwiazda'},
 {id:'g_lemur',cat:'badge',icon:'🐒',price:350,en:"Leo's best friend",pl:'Najlepszy kumpel Leo'},
 // celebrations: what flies across the screen when you get something right
 {id:'fx_hearts',cat:'fx',icon:'💖',price:70,fx:['❤️','💖','💕','💗'],en:'Hearts',pl:'Serduszka'},
 {id:'fx_fruit',cat:'fx',icon:'🍓',price:70,fx:['🍓','🍉','🍌','🍒','🍍'],en:'Fruit salad',pl:'Sałatka owocowa'},
 {id:'fx_sport',cat:'fx',icon:'⚽',price:90,fx:['⚽','🏀','🎾','🏐','🏆'],en:'Sports day',pl:'Dzień sportu'},
 {id:'fx_nature',cat:'fx',icon:'🌻',price:100,fx:['🌸','🍀','🌻','🦋','🌷'],en:'Spring garden',pl:'Wiosenny ogród'},
 {id:'fx_stars',cat:'fx',icon:'🌟',price:120,fx:['⭐','🌟','✨','💫'],en:'Shooting stars',pl:'Spadające gwiazdy'},
 {id:'fx_sweets',cat:'fx',icon:'🧁',price:120,fx:['🍭','🍬','🧁','🍩','🍪'],en:'Sweet treats',pl:'Słodkości'},
 {id:'fx_party',cat:'fx',icon:'🎉',price:150,fx:['🎉','🥳','🎊','🎈'],en:'Party time',pl:'Impreza'},
 {id:'fx_space',cat:'fx',icon:'🚀',price:170,fx:['🚀','🪐','🌙','⭐','🛸'],en:'Space trip',pl:'Kosmiczna podróż'},
 {id:'fx_animals',cat:'fx',icon:'🐾',price:190,fx:['🐶','🐱','🐰','🦊','🐼'],en:'Animal parade',pl:'Parada zwierząt'},
 {id:'fx_gems',cat:'fx',icon:'💎',price:300,fx:['💎','👑','💍','✨'],en:'Royal treasure',pl:'Królewski skarb'},
 {id:'fx_snow',cat:'fx',icon:'❄️',price:120,fx:['❄️','⛄','🌨️','🎄'],en:'Snow day',pl:'Śnieżny dzień',season:true},
 // profile titles
 {id:'ti_explorer',cat:'title',icon:'🧭',price:60,en:'Word explorer',pl:'Odkrywca słów'},
 {id:'ti_chatter',cat:'title',icon:'💬',price:60,en:'Chatterbox',pl:'Gaduła'},
 {id:'ti_early',cat:'title',icon:'🐦',price:70,en:'Early bird',pl:'Ranny ptaszek'},
 {id:'ti_owl',cat:'title',icon:'🦉',price:70,en:'Night owl',pl:'Nocny marek'},
 {id:'ti_book',cat:'title',icon:'📖',price:90,en:'Bookworm',pl:'Mól książkowy'},
 {id:'ti_spell',cat:'title',icon:'🐝',price:100,en:'Spelling bee',pl:'Mistrz literowania'},
 {id:'ti_traveller',cat:'title',icon:'✈️',price:110,en:'World traveller',pl:'Podróżnik'},
 {id:'ti_grammar',cat:'title',icon:'🧠',price:140,en:'Grammar guru',pl:'Guru gramatyki'},
 {id:'ti_quiz',cat:'title',icon:'🏆',price:150,en:'Quiz champion',pl:'Mistrz quizów'},
 {id:'ti_wizard',cat:'title',icon:'🪄',price:200,en:'Word wizard',pl:'Czarodziej słów'},
 {id:'ti_polyglot',cat:'title',icon:'🌍',price:240,en:'Polyglot',pl:'Poliglota'},
 {id:'ti_legend',cat:'title',icon:'👑',price:400,en:'Legend of English',pl:'Legenda angielskiego'},
];
SHOP_MORE.forEach(i=>{i.isNew=true;});
/* keep each section together: put the new items right after the old ones of the same kind */
SHOP_MORE.forEach(it=>{let at=-1;SHOP_ITEMS.forEach((x,k)=>{if(x.cat===it.cat)at=k;});
  if(at<0)SHOP_ITEMS.push(it);else SHOP_ITEMS.splice(at+1,0,it);SHOP_BY[it.id]=it;});
SLOT_OF.fx='fx';SLOT_OF.title='title';

/* the shop's sections */
const SHOP_SECTIONS=[
 {id:'home',icon:'⭐',en:'For you',pl:'Dla Ciebie'},
 {id:'power',icon:'⚡',en:'Power-ups',pl:'Wzmocnienia',d:'Things that help in lessons. You can buy them again and again.',dp:'Rzeczy, które pomagają w lekcjach. Możesz je kupować wiele razy.'},
 {id:'chestbuy',icon:'🎁',en:'Chests',pl:'Skrzynie',d:'Buy a chest and open it straight away. Each one has a surprise inside.',dp:'Kup skrzynię i otwórz ją od razu. W każdej jest niespodzianka.'},
 {id:'leo',icon:'👒',en:"Leo's wardrobe",pl:'Szafa Leo',d:'Hats, glasses, necklaces, capes and wings. Tap a picture to try it on.',dp:'Czapki, okulary, naszyjniki, peleryny i skrzydła. Dotknij obrazka, żeby przymierzyć.'},
 {id:'theme',icon:'🎨',en:'App themes',pl:'Motywy aplikacji',d:'Change the colours of the whole app.',dp:'Zmień kolory całej aplikacji.'},
 {id:'frame',icon:'🖼️',en:'Profile frames',pl:'Ramki profilu',d:'A frame around your profile picture.',dp:'Ramka wokół Twojego zdjęcia profilowego.'},
 {id:'badge',icon:'🏷️',en:'Profile badges',pl:'Odznaki profilu',d:'A little sticker on your profile picture.',dp:'Mała naklejka na Twoim zdjęciu profilowym.'},
 {id:'title',icon:'📛',en:'Profile titles',pl:'Tytuły profilu',d:'A title under your name in the menu and the shop.',dp:'Tytuł pod Twoim imieniem w menu i w sklepie.'},
 {id:'fx',icon:'🎉',en:'Celebrations',pl:'Celebracje',d:'Choose what flies across the screen when you get something right. Tap the picture to see it.',dp:'Wybierz, co leci przez ekran, gdy coś Ci się uda. Dotknij obrazka, żeby zobaczyć.'},
 {id:'lesson',icon:'📚',en:'Bonus lessons',pl:'Lekcje bonusowe',d:'Extra lessons on fun topics. Each level is bought separately.',dp:'Dodatkowe lekcje na ciekawe tematy. Każdy poziom kupujesz osobno.'},
];
const COLLECT_CATS=['leo','theme','frame','badge','title','fx','lesson'];
SHOP_TAB='home';
let SHOP_F={show:'all',sort:'price',slot:'all'};
function shopSetF(k,v){SHOP_F[k]=v;sfxPop();renderCourse();}

const _isLevelled=it=>it.cat==='lesson'&&it.levels&&it.levels.length>1;
function itemOwned(it){return _isLevelled(it)?it.levels.every(l=>owned(l.buy)):owned(it.id);}
const _repeatable=it=>!!(it.give||it.now);
function catItems(cat){return SHOP_ITEMS.filter(i=>i.cat===cat&&!i.free);}
function catCount(cat){const a=catItems(cat);return {own:a.filter(itemOwned).length,all:a.length};}
function collectCount(){let o=0,a=0;COLLECT_CATS.forEach(c=>{const n=catCount(c);o+=n.own;a+=n.all;});return {own:o,all:a};}
function myTitle(){const t=W().eq.title,it=t&&SHOP_BY[t];return it?it:null;}

/* ---------- today's deals: 3 items, cheaper until midnight (same on every device) ---------- */
function _dayHash(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function shopDeals(){const day=localDay(),pools=[
   SHOP_ITEMS.filter(i=>i.cat==='leo'),
   SHOP_ITEMS.filter(i=>['theme','frame','badge','title','fx'].includes(i.cat)&&!i.free),
   SHOP_ITEMS.filter(i=>i.cat==='chestbuy'||(i.cat==='power'&&i.price>=40))];
  /* skip things owned before today, so buying something today does not change today's deals */
  const start=new Date();start.setHours(0,0,0,0);const w=W(),old=new Set();
  for(const key in w.p){const t=parseInt(key.slice(0,-4),36);if(!(t>=start.getTime()))old.add(w.p[key][0]);}
  return pools.map((p,k)=>{const can=p.filter(i=>_repeatable(i)||!old.has(i.id)&&!(i.free));const list=can.length?can:p;
    const it=list[_dayHash(day+':'+k)%list.length],off=k===2?25:30;
    return {it,off,price:Math.max(5,Math.round(it.price*(100-off)/100/5)*5)};});}
function dealPrice(id){const d=shopDeals().find(x=>x.it.id===id);return d?d.price:null;}
function _msToMidnight(){const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);return m-n;}
function _hm(ms){const h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60;return h?T2(`${h} h ${m} min`,`${h} godz. ${m} min`):T2(`${m} min`,`${m} min`);}
/* run f with today's deal price in place of the normal one (rank stays from the normal price) */
function _withDeal(id,f){const it=SHOP_BY[id],dp=it&&dealPrice(id);if(!dp)return f();
  const p=it.price,q=it.q,hadQ=Object.prototype.hasOwnProperty.call(it,'q');it.q=itemRarity(it);it.price=dp;
  try{return f();}finally{it.price=p;if(hadQ)it.q=q;else delete it.q;}}

/* ---------- buying: deals, chests, energy snack ---------- */
(function(){
  const _buy=buyItem;buyItem=function(id){const it=SHOP_BY[id];if(!it)return _buy.apply(this,arguments);
    if(id==='energy5'&&!energyFree()&&energyNow()>=EN_MAX){_comboToastText(T2('⚡ Your energy is already full','⚡ Energia jest już pełna'));return;}
    if(id==='energy5'&&energyFree()){_comboToastText(T2('⚡ Premium: your energy never runs out','⚡ Premium: energia nigdy się nie kończy'));return;}
    const before=Object.keys(W().p).length;
    const r=_withDeal(id,()=>_buy.call(this,id));
    if(Object.keys(W().p).length>before){
      if(id==='energy5')energySet(energyNow()+5);
      if(it.cat==='chestbuy'&&typeof _give==='function'){const cid='shop:'+_uid();_give(cid,it.tier,'shop');saveProgress();setTimeout(()=>openChest(cid),350);}
    }
    return r;};
  const _why=chestWhy;chestWhy=function(id){const g=CH().got[id]||{};if(g.w==='shop')return T2('Bought in the shop','Kupiona w sklepie');return _why.apply(this,arguments);};
})();

/* ---------- coin doubler ---------- */
let _DBL=0;
(function(){
  const _earn=shopEarn;shopEarn=function(n,why){
    if(why&&/^L:/.test(String(why))&&shopCount('double')>0&&!W().e[String(why)]){n=Math.round(+n||0)*2;W().u[_uid()]='double';_DBL=1;}
    return _earn.call(this,n,why);};
  const _fin=rLessonFinish;rLessonFinish=function(){_DBL=0;let h=_fin.apply(this,arguments);
    if(_DBL)h=h.replace('<div class="rw-earn"><span>🪙</span><div><b>',`<div class="rw-earn"><span>🪙</span><div><b><em class="s2-x2">×2</em> `);
    return h;};
})();

/* ---------- celebrations: swap the confetti pieces ---------- */
(function(){
  if(typeof burstConfetti!=='function'||typeof CONFETTI==='undefined')return;
  const _bc=burstConfetti;burstConfetti=function(){const f=_FX_PREVIEW||(W().eq.fx&&SHOP_BY[W().eq.fx]);
    if(!f||!f.fx)return _bc.apply(this,arguments);
    const keep=CONFETTI.slice();CONFETTI.splice(0,CONFETTI.length,...f.fx);try{return _bc.apply(this,arguments);}finally{CONFETTI.splice(0,CONFETTI.length,...keep);}};
})();
let _FX_PREVIEW=null;
function previewFx(id){_FX_PREVIEW=SHOP_BY[id];try{burstConfetti();setTimeout(()=>burstConfetti(),260);}finally{_FX_PREVIEW=null;}sfxPop();}

/* ---------- item cards ---------- */
(function(){
  const _card=shopItemCard;shopItemCard=function(it){
    let h=_withDeal(it.id,()=>_card(it));
    const dp=dealPrice(it.id);
    if(dp)h=h.replace(`🪙 ${dp}</button>`,`🪙 <s>${it.price}</s> ${dp}</button>`).replace('class="rw-item ','class="rw-item s2-deal ');
    if(it.cat==='chestbuy'&&typeof chestSvg==='function')h=h.replace(/<div class="rw-pic">[\s\S]*?<\/div>/,`<div class="rw-pic plain s2-chestpic">${chestSvg(it.tier,74)}</div>`);
    if(it.cat==='fx')h=h.replace(/<div class="rw-pic">[\s\S]*?<\/div>/,`<button class="rw-pic s2-fxpic" onclick="previewFx('${it.id}')" title="${T2('See it','Zobacz')}">${it.fx.slice(0,4).map((e,k)=>`<i style="--k:${k}">${e}</i>`).join('')}<span class="rw-try">${T2('See it','Zobacz')}</span></button>`);
    if(it.cat==='title')h=h.replace(/<div class="rw-pic">[\s\S]*?<\/div>/,`<div class="rw-pic plain s2-titlepic"><span class="s2-title">${it.icon} ${T2(it.en,it.pl)}</span></div>`);
    if(it.cat==='power'&&it.give&&it.give[0]==='double')h=h.replace(/<span class="rw-have">/,`<span class="rw-have">`);
    if(it.isNew&&!itemOwned(it)&&!_repeatable(it))h=h.replace(/(<div [^>]*class="rw-item [^"]*">)/,`$1<span class="s2-new">${T2('New','Nowe')}</span>`);
    if(dp)h=h.replace(/(<div [^>]*class="rw-item [^"]*">)/,`$1<span class="s2-off">−${shopDeals().find(x=>x.it.id===it.id).off}%</span>`);
    return h;};
})();

/* ---------- the new shop page ---------- */
function _cut(h,from,to){const a=h.indexOf(from);if(a<0)return '';const b=to?h.indexOf(to,a):h.length;return h.slice(a,b<0?h.length:b);}
function s2Tabs(){return `<div class="rw-tabs s2-tabs">${SHOP_SECTIONS.map(c=>{const n=c.id==='home'||c.id==='power'||c.id==='chestbuy'?null:catCount(c.id);
  return `<button class="rw-tab ${SHOP_TAB===c.id?'on':''}" onclick="shopTab('${c.id}')"><span>${c.icon}</span>${T2(c.en,c.pl)}${n?`<small>${n.own}/${n.all}</small>`:''}</button>`;}).join('')}</div>`;}
function s2Hero(prev){
  let hero=_cut(prev,'<div class="panel rw-shop-hero">','<div class="rw-tabs">');
  const t=myTitle(),cc=collectCount(),dbl=shopCount('double');
  hero=hero.replace(/<div class="rw-profile">([\s\S]*?)<small>[^<]*<\/small><\/div>/,(m,a)=>`<div class="rw-profile">${a}<div><b class="s2-name">${typeof frMyName==='function'?esc(frMyName()):T2('Learner','Uczeń')}</b>${t?`<span class="s2-title sm">${t.icon} ${T2(t.en,t.pl)}</span>`:`<small>${T2('Your profile picture','Twoje zdjęcie profilowe')}</small>`}</div></div>`);
  const extra=`<div class="s2-coll"><div class="s2-coll-top"><b>🗂️ ${T2('Your collection','Twoja kolekcja')}</b><span>${cc.own} / ${cc.all}</span></div><div class="ch-bar"><i style="width:${cc.all?cc.own/cc.all*100:0}%"></i></div></div>`
    +(dbl?`<p class="s2-active">💰 ${T2(`Coin doubler on: the next ${dbl} ${dbl===1?'lesson pays':'lessons pay'} double`,`Podwajacz monet: kolejne lekcje z podwójnymi monetami: ${dbl}`)}</p>`:'');
  return hero.replace('<p class="rw-small rw-how">',extra+'<p class="rw-small rw-how">');
}
function s2Home(){
  const deals=shopDeals(),c=coins();
  let h=`<div class="s2-block s2-deals"><div class="s2-head"><h3>🔥 ${T2("Today's deals","Dzisiejsze okazje")}</h3><small>⏳ ${T2('New deals in','Nowe okazje za')} ${_hm(_msToMidnight())}</small></div>
    <div class="rw-grid s2-row3">${deals.map(d=>shopItemCard(d.it)).join('')}</div></div>`;
  /* next goal: the cheapest thing to wear you cannot buy yet */
  const goal=SHOP_ITEMS.filter(i=>['leo','theme','frame','badge','title','fx'].includes(i.cat)&&!i.free&&!owned(i.id)&&i.price>c).sort((a,b)=>a.price-b.price)[0];
  if(goal)h+=`<div class="s2-goal" onclick="shopTab('${goal.cat}')"><span class="s2-goal-ic">${goal.icon}</span><div><small>${T2('YOUR NEXT GOAL','TWÓJ NASTĘPNY CEL')}</small><b>${T2(goal.en,goal.pl)}</b>
    <div class="ch-bar"><i style="width:${Math.min(100,c/goal.price*100)}%"></i></div><small>🪙 ${c} / ${goal.price} · ${T2(`${goal.price-c} more — about ${Math.max(1,Math.ceil((goal.price-c)/25))} lessons`,`brakuje ${goal.price-c} — ok. ${Math.max(1,Math.ceil((goal.price-c)/25))} lekcji`)}</small></div><span class="s2-goal-go">›</span></div>`;
  /* every section as a tile */
  h+=`<div class="s2-block"><div class="s2-head"><h3>🛍️ ${T2('All sections','Wszystkie działy')}</h3></div><div class="s2-tiles">${SHOP_SECTIONS.filter(s=>s.id!=='home').map(s=>{
    const items=SHOP_ITEMS.filter(i=>i.cat===s.id&&!i.free),n=COLLECT_CATS.includes(s.id)?catCount(s.id):null,from=Math.min(...items.map(i=>i.price));
    const pics=items.slice(0,4).map(i=>`<i>${i.icon}</i>`).join('');
    return `<button class="s2-tile" onclick="shopTab('${s.id}')"><span class="s2-tile-ic">${s.icon}</span><b>${T2(s.en,s.pl)}</b>
      <span class="s2-tile-pics">${pics}</span><small>${n?T2(`${n.own} of ${n.all} owned`,`${n.own} z ${n.all}`):T2(`${items.length} items`,`${items.length} rzeczy`)} · ${T2('from','od')} 🪙 ${from}</small>${n?`<div class="ch-bar sm"><i style="width:${n.all?n.own/n.all*100:0}%"></i></div>`:''}</button>`;}).join('')}</div></div>`;
  /* new in the shop */
  const fresh=SHOP_ITEMS.filter(i=>i.isNew&&!_repeatable(i)&&!owned(i.id)&&!dealPrice(i.id));
  const pick=[...fresh].sort((a,b)=>(b.feat?1:0)-(a.feat?1:0)||_dayHash(localDay()+a.id)-_dayHash(localDay()+b.id)).slice(0,6);
  if(pick.length)h+=`<div class="s2-block"><div class="s2-head"><h3>✨ ${T2('New in the shop','Nowości w sklepie')}</h3><small>${T2(`${fresh.length} new things to find`,`${fresh.length} nowych rzeczy do odkrycia`)}</small></div><div class="rw-grid">${pick.map(shopItemCard).join('')}</div></div>`;
  return h;
}
function s2Filters(cat){
  const chip=(k,v,label)=>`<button class="s2-chip ${SHOP_F[k]===v?'on':''}" onclick="shopSetF('${k}','${v}')">${label}</button>`;
  let h=`<div class="s2-filters">`;
  if(cat==='leo')h+=`<div class="s2-chips">${chip('slot','all',T2('All','Wszystko'))}${chip('slot','head','🎩 '+T2('Hats','Czapki'))}${chip('slot','face','👓 '+T2('Glasses','Okulary'))}${chip('slot','neck','🎀 '+T2('Neck','Szyja'))}${chip('slot','back','🦸 '+T2('Capes & wings','Peleryny i skrzydła'))}</div>`;
  if(!['power','chestbuy'].includes(cat))h+=`<div class="s2-chips">${chip('show','all',T2('Everything','Wszystko'))}${chip('show','new',T2('Not mine yet','Jeszcze nie moje'))}${chip('show','mine',T2('Mine','Moje'))}${chip('show','afford',T2('I can buy','Stać mnie'))}</div>`;
  h+=`<label class="s2-sort">${T2('Sort','Sortuj')}<select onchange="shopSetF('sort',this.value)">
    <option value="price" ${SHOP_F.sort==='price'?'selected':''}>${T2('Cheapest first','Od najtańszych')}</option>
    <option value="dear" ${SHOP_F.sort==='dear'?'selected':''}>${T2('Most expensive first','Od najdroższych')}</option>
    <option value="rank" ${SHOP_F.sort==='rank'?'selected':''}>${T2('Rarest first','Od najrzadszych')}</option>
    <option value="new" ${SHOP_F.sort==='new'?'selected':''}>${T2('Newest first','Od najnowszych')}</option></select></label></div>`;
  return h;
}
function s2Cat(cat,prev){
  const sec=SHOP_SECTIONS.find(s=>s.id===cat)||{},n=COLLECT_CATS.includes(cat)?catCount(cat):null,c=coins();
  let items=SHOP_ITEMS.filter(i=>i.cat===cat);
  if(cat==='leo'&&SHOP_F.slot!=='all')items=items.filter(i=>i.slot===SHOP_F.slot);
  if(!['power','chestbuy'].includes(cat)){
    if(SHOP_F.show==='new')items=items.filter(i=>!itemOwned(i));
    if(SHOP_F.show==='mine')items=items.filter(i=>itemOwned(i)||i.free);
    if(SHOP_F.show==='afford')items=items.filter(i=>!itemOwned(i)&&(dealPrice(i.id)||i.price)<=c);}
  const ri=it=>RAR_ORDER.indexOf(itemRarity(it));
  const srt={price:(a,b)=>a.price-b.price,dear:(a,b)=>b.price-a.price,rank:(a,b)=>ri(b)-ri(a)||b.price-a.price,new:(a,b)=>(b.isNew?1:0)-(a.isNew?1:0)||a.price-b.price}[SHOP_F.sort];
  items=items.map((it,k)=>[it,k]).sort((x,y)=>(x[0].free?-1:0)-(y[0].free?-1:0)||srt(x[0],y[0])||x[1]-y[1]).map(x=>x[0]);
  const bar=cat==='leo'?_cut(prev,'<div class="ow-bar">','<div class="rw-grid">'):'';
  return `<div class="s2-cathead"><div><h3>${sec.icon||''} ${T2(sec.en||'',sec.pl||'')}</h3>${sec.d?`<p>${T2(sec.d,sec.dp)}</p>`:''}</div>
    ${n?`<div class="s2-catcount"><b>${n.own}/${n.all}</b><small>${T2('owned','masz')}</small><div class="ch-bar sm"><i style="width:${n.all?n.own/n.all*100:0}%"></i></div></div>`:''}</div>
    ${bar}${s2Filters(cat)}
    ${items.length?`<div class="rw-grid">${items.map(shopItemCard).join('')}</div>`:`<div class="s2-empty">${T2('Nothing here with these filters.','Nic tu nie ma z tymi filtrami.')} <button class="btn secondary" onclick="SHOP_F.show='all';SHOP_F.slot='all';renderCourse()">${T2('Show everything','Pokaż wszystko')}</button></div>`}`;
}
(function(){
  const _shop=shopHtml;shopHtml=function(){
    if(!SHOP_SECTIONS.some(s=>s.id===SHOP_TAB))SHOP_TAB='home';
    const prev=_shop();
    return s2Hero(prev)+s2Tabs()+`<div class="s2-body">${SHOP_TAB==='home'?s2Home():s2Cat(SHOP_TAB,prev)}</div>`;};
  const _tab=shopTab;shopTab=function(c){SHOP_F.show='all';SHOP_F.slot='all';const r=_tab.apply(this,arguments);
    const t=document.querySelector('.s2-tabs');if(t){const on=t.querySelector('.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
      const y=t.getBoundingClientRect().top+window.scrollY-80;if(window.scrollY>y)window.scrollTo(0,y);}
    return r;};
  /* the title shows under your name in the side menu */
  const _sn=sideNav;sideNav=function(){let h=_sn.apply(this,arguments);const t=myTitle();
    if(t)h=h.replace(/(<div class="sn-who"><b>[\s\S]*?<\/b>)<small>[^<]*<\/small>/,`$1<small class="s2-sn-title">${t.icon} ${T2(t.en,t.pl)}</small>`);return h;};
})();
/* the side-panel shop card talks about the new things */
(function(){const _sp=sidePanels;sidePanels=function(){return _sp.apply(this,arguments).replace(T2('Spend your coins on outfits for Leo, themes, frames and hints.','Wydaj monety na stroje dla Leo, motywy, ramki i podpowiedzi.'),
  T2(`Today's deals, chests, ${SHOP_ITEMS.filter(i=>i.cat==='leo').length} outfits for Leo and much more.`,`Dzisiejsze okazje, skrzynie, ${SHOP_ITEMS.filter(i=>i.cat==='leo').length} strojów dla Leo i dużo więcej.`));};})();

/* ---------- drawings of the new outfits ---------- */
function _heart(cx,cy,s,extra){return `<path d="M${cx},${cy+s*.9} C${cx-s*1.35},${cy+s*.05} ${cx-s*.95},${cy-s*.95} ${cx},${cy-s*.38} C${cx+s*.95},${cy-s*.95} ${cx+s*1.35},${cy+s*.05} ${cx},${cy+s*.9} Z" ${extra||''}/>`;}
function _capeShape(L,R){return `M-46,-2 L-34,-18 Q0,-8 34,-18 L46,-2 C58,${L*.35} 70,${L*.75} ${R},${L} Q0,${L+16} ${-R},${L} C-70,${L*.75} -58,${L*.35} -46,-2 Z`;}
const _wingPair=(w)=>w+`<g transform="scale(-1,1)">${w}</g>`;
const _neckArc=(n,dy,f)=>{let s='';for(let i=0;i<n;i++){const t=i/(n-1),x=-58+116*t,y=-10+dy*Math.sin(t*Math.PI);s+=f(x.toFixed(1),y.toFixed(1),i);}return s;};
Object.assign(OUTFIT_ART,{
 /* hats: origin = middle of Leo's cap */
 o_chef:{top:-98,svg:()=>`<g fill="url(#lgCream)" ${_OL}><circle cx="-30" cy="-30" r="26"/><circle cx="30" cy="-30" r="26"/><circle cx="-14" cy="-62" r="28"/><circle cx="16" cy="-64" r="30"/></g>
  <path d="M-40,-24 Q0,-44 40,-24 L40,0 L-40,0 Z" fill="url(#lgCream)"/>
  <path d="M-44,-6 Q0,-12 44,-6 L42,20 Q0,26 -42,20 Z" fill="url(#lgCream)" ${_OL}/>
  ${[-26,-10,6,22].map(x=>`<path d="M${x},-4 L${x+1},20" stroke="rgba(0,0,0,.12)" stroke-width="2.5"/>`).join('')}<ellipse cx="-4" cy="-74" rx="10" ry="6" fill="#fff"/>`},
 o_beret:{top:-40,svg:()=>`<rect x="6" y="-44" width="7" height="12" rx="3" fill="url(#lgRedD)"/>
  <ellipse cx="6" cy="-8" rx="64" ry="28" transform="rotate(-8 6 -8)" fill="url(#lgRed)" ${_OL}/>
  <path d="M-46,8 Q0,0 46,8 L46,20 Q0,13 -46,20 Z" fill="url(#lgRedD)" ${_OL}/><ellipse cx="-16" cy="-22" rx="16" ry="7" transform="rotate(-8 -16 -22)" ${_SH}/>`},
 o_cowboy:{top:-60,svg:()=>`<path d="M-90,0 Q-84,24 -40,20 Q0,28 40,20 Q84,24 90,0 Q82,34 0,36 Q-82,34 -90,0 Z" fill="url(#lgBrown)" ${_OL}/>
  <path d="M-40,18 C-46,-26 -34,-58 -14,-50 Q0,-40 14,-50 C34,-58 46,-26 40,18 Q0,26 -40,18 Z" fill="url(#lgBrown)" ${_OL}/>
  <path d="M-12,-46 Q0,-30 12,-46" fill="none" stroke="rgba(60,30,10,.45)" stroke-width="3"/>
  <path d="M-42,4 Q0,12 42,4 L41,15 Q0,23 -41,15 Z" fill="#3a2414"/>${_star(0,10,7,'url(#lgGold)')}<ellipse cx="-22" cy="-24" rx="7" ry="12" ${_SH}/>`},
 o_fedora:{top:-56,svg:()=>`<ellipse cx="0" cy="14" rx="76" ry="15" fill="url(#lgGrey)" ${_OL}/>
  <path d="M-42,14 C-46,-28 -34,-52 0,-46 C34,-52 46,-28 42,14 Q0,22 -42,14 Z" fill="url(#lgGrey)" ${_OL}/>
  <path d="M-22,-46 Q0,-30 22,-46" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3"/>
  <path d="M-43,-2 Q0,6 43,-2 L42,11 Q0,19 -42,11 Z" fill="#1d1f26"/><path d="M28,0 Q44,-22 52,-30 Q46,-12 34,4 Z" fill="url(#lgRed)" ${_OL}/><ellipse cx="-22" cy="-24" rx="7" ry="12" ${_SH}/>`},
 o_headphones:{top:-52,svg:()=>`<path d="M-58,10 C-62,-58 62,-58 58,10" fill="none" stroke="#2a2a35" stroke-width="13" stroke-linecap="round"/>
  <path d="M-50,-14 C-44,-46 44,-46 50,-14" fill="none" stroke="url(#lgPink)" stroke-width="6" stroke-linecap="round"/>
  ${[-1,1].map(k=>`<rect x="${k<0?-78:50}" y="-8" width="28" height="44" rx="13" fill="url(#lgPink)" ${_OL}/><rect x="${k<0?-60:50}" y="-2" width="10" height="32" rx="5" fill="#2a2a35"/>`).join('')}`},
 o_bunny:{top:-112,svg:()=>[-1,1].map(k=>`<g transform="rotate(${k*14} ${k*22} -10)"><ellipse cx="${k*22}" cy="-62" rx="17" ry="48" fill="#fff" ${_OL}/><ellipse cx="${k*22}" cy="-58" rx="8" ry="34" fill="url(#lgPink)" opacity=".85"/></g>`).join('')
  +`<path d="M-54,10 C-54,-42 54,-42 54,10" fill="none" stroke="url(#lgPink)" stroke-width="10" stroke-linecap="round"/>`},
 o_propeller:{top:-74,svg:()=>`<rect x="-3" y="-60" width="6" height="22" rx="2" fill="#555"/>
  <ellipse cx="-24" cy="-62" rx="24" ry="6" fill="url(#lgRed)" ${_OL}/><ellipse cx="24" cy="-62" rx="24" ry="6" fill="url(#lgGold)" ${_OL}/><circle cx="0" cy="-62" r="5" fill="#333"/>
  <path d="M-50,14 C-52,-46 52,-46 50,14 Z" fill="url(#lgBlue)" ${_OL}/>
  <path d="M0,-38 C-14,-30 -18,-10 -16,14 L16,14 C18,-10 14,-30 0,-38 Z" fill="url(#lgGold)" opacity=".95"/>
  <path d="M-6,10 Q30,2 64,14 Q36,28 -4,22 Z" fill="url(#lgRed)" ${_OL}/><ellipse cx="-30" cy="-16" rx="7" ry="11" ${_SH}/>`},
 o_tiara:{top:-46,svg:()=>`<path d="M-44,10 L-32,-12 L-18,2 L0,-38 L18,2 L32,-12 L44,10 Q0,0 -44,10 Z" fill="url(#lgSilver)" ${_OL}/>
  <path d="M-48,8 Q0,-4 48,8 L46,18 Q0,8 -46,18 Z" fill="url(#lgSilver)" ${_OL}/>
  <path d="M0,-28 L7,-16 L0,-4 L-7,-16 Z" fill="#ff5fa8" stroke="#fff" stroke-width="1.2"/><circle cx="-32" cy="-4" r="4.5" fill="#5fd3ff" stroke="#fff" stroke-width="1"/><circle cx="32" cy="-4" r="4.5" fill="#5fd3ff" stroke="#fff" stroke-width="1"/>
  ${[-36,-18,0,18,36].map(x=>`<circle cx="${x}" cy="${12-Math.abs(x)*.04}" r="2.6" fill="#fff"/>`).join('')}`},
 o_viking:{top:-66,svg:()=>[-1,1].map(k=>`<path d="M${k*44},-10 C${k*72},-14 ${k*86},-36 ${k*82},-64 C${k*74},-44 ${k*62},-34 ${k*40},-28 Z" fill="url(#lgCream)" ${_OL}/><path d="M${k*58},-18 L${k*62},-28 M${k*68},-26 L${k*72},-38" stroke="rgba(120,100,70,.4)" stroke-width="2"/>`).join('')
  +`<path d="M-48,14 C-50,-46 50,-46 48,14 Z" fill="url(#lgSilver)" ${_OL}/><path d="M-7,-40 Q0,-42 7,-40 L8,14 L-8,14 Z" fill="url(#lgGold)"/>
  <path d="M-50,2 Q0,10 50,2 L50,16 Q0,24 -50,16 Z" fill="url(#lgGoldH)" ${_OL}/>${[-36,-18,18,36].map(x=>`<circle cx="${x}" cy="${9+Math.abs(x)*-.04}" r="3" fill="#7a4d00"/>`).join('')}<ellipse cx="-24" cy="-20" rx="8" ry="12" ${_SH}/>`},
 o_halo:{top:-74,svg:()=>`<ellipse cx="0" cy="-60" rx="44" ry="13" fill="none" stroke="#fff3b0" stroke-width="16" opacity=".45"/>
  <ellipse cx="0" cy="-60" rx="42" ry="11" fill="none" stroke="url(#lgGold)" stroke-width="7"/><path d="M-30,-66 Q-10,-72 10,-71" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`},
 o_santa:{top:-80,svg:()=>`<path d="M-48,8 C-44,-48 6,-74 54,-62 C66,-58 70,-50 64,-42 C40,-52 22,-30 46,8 Z" fill="url(#lgRed)" ${_OL}/>
  <circle cx="64" cy="-48" r="14" fill="url(#rgPom)" ${_OL}/><path d="M-56,0 Q0,-12 56,0 L56,22 Q0,32 -56,22 Z" fill="url(#lgCream)" ${_OL}/><ellipse cx="-18" cy="-30" rx="10" ry="6" ${_SH}/>`},
 o_witch:{top:-118,svg:()=>`<ellipse cx="0" cy="14" rx="80" ry="15" fill="#241a36" ${_OL}/>
  <path d="M-40,12 Q-24,-40 4,-88 Q22,-114 52,-106 Q24,-92 22,-52 Q26,-12 40,12 Q0,20 -40,12 Z" fill="url(#lgBat)" ${_OL}/>
  <path d="M-41,0 Q0,8 41,0 L40,12 Q0,20 -40,12 Z" fill="url(#lgOrange)"/><rect x="-9" y="-1" width="18" height="15" rx="2" fill="none" stroke="url(#lgGold)" stroke-width="3.5"/>${_star(-10,-40,6,'url(#lgGold)')}`},
 /* glasses: eyes at x = -50 and +50 */
 o_nerd:{svg:()=>`<g fill="rgba(210,235,255,.18)" stroke="#16161e" stroke-width="10"><rect x="-90" y="-30" width="74" height="58" rx="14"/><rect x="16" y="-30" width="74" height="58" rx="14"/></g>
  <path d="M-16,-8 Q0,-16 16,-8" fill="none" stroke="#16161e" stroke-width="8"/><rect x="-7" y="-16" width="14" height="12" rx="2" fill="#fff" stroke="#ccc" stroke-width="1"/>
  <path d="M-90,-14 L-108,-18 M90,-14 L108,-18" stroke="#16161e" stroke-width="7" stroke-linecap="round"/><path d="M-76,-18 L-62,-24 M30,-18 L44,-24" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`},
 o_3d:{svg:()=>`<path d="M-104,-30 L104,-30 L100,28 L14,28 Q0,10 -14,28 L-100,28 Z" fill="#fafafa" stroke="#333" stroke-width="3"/>
  <rect x="-86" y="-20" width="66" height="38" rx="6" fill="rgba(230,40,60,.82)"/><rect x="20" y="-20" width="66" height="38" rx="6" fill="rgba(30,190,230,.82)"/>
  <path d="M-74,-12 L-56,-12 M32,-12 L50,-12" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`},
 o_heartglasses:{svg:()=>_heart(-52,-2,34,`fill="url(#lgPink)" opacity=".92" ${_OL}`)+_heart(52,-2,34,`fill="url(#lgPink)" opacity=".92" ${_OL}`)
  +`<path d="M-18,-8 Q0,-18 18,-8" fill="none" stroke="#e0408f" stroke-width="6"/><path d="M-90,-10 L-106,-14 M90,-10 L106,-14" stroke="#e0408f" stroke-width="5" stroke-linecap="round"/>
  <circle cx="-64" cy="-14" r="5" fill="#fff" opacity=".75"/><circle cx="40" cy="-14" r="5" fill="#fff" opacity=".75"/>`},
 o_ski:{svg:()=>`<path d="M-124,-6 L124,-6" stroke="url(#lgBlue)" stroke-width="16" stroke-linecap="round"/>
  <path d="M-94,-28 Q0,-44 94,-28 Q104,8 84,30 Q40,40 0,22 Q-40,40 -84,30 Q-104,8 -94,-28 Z" fill="url(#lgOrange)" stroke="#22252e" stroke-width="7"/>
  <path d="M-70,-20 Q-20,-30 30,-24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`},
 o_pixel:{svg:()=>`<g fill="#111"><rect x="-100" y="-26" width="200" height="12"/><rect x="-90" y="-14" width="76" height="12"/><rect x="14" y="-14" width="76" height="12"/>
  <rect x="-84" y="-2" width="64" height="12"/><rect x="20" y="-2" width="64" height="12"/><rect x="-76" y="10" width="48" height="10"/><rect x="28" y="10" width="48" height="10"/></g>
  <g fill="#fff"><rect x="-80" y="-12" width="8" height="8"/><rect x="-70" y="-2" width="8" height="8"/><rect x="24" y="-12" width="8" height="8"/><rect x="34" y="-2" width="8" height="8"/></g>`},
 o_monocle:{svg:()=>`<circle cx="50" cy="0" r="32" fill="rgba(210,235,255,.18)" stroke="url(#lgGoldH)" stroke-width="7"/>
  <path d="M30,-14 Q40,-26 54,-26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <path d="M78,16 Q92,60 66,104" fill="none" stroke="url(#lgGold)" stroke-width="3" stroke-dasharray="5 4"/>`},
 /* neck: origin = middle of the neck */
 o_bandana:{svg:()=>`<path d="M-60,-12 Q0,6 60,-12 L56,6 L0,74 L-56,6 Z" fill="url(#lgRed)" ${_OL}/>
  ${[[-30,10],[0,22],[30,10],[-14,40],[14,40],[0,58],[-42,-2],[42,-2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" opacity=".9"/>`).join('')}
  <path d="M-58,-6 Q0,12 58,-6" fill="none" stroke="rgba(90,0,10,.35)" stroke-width="3"/>`},
 o_whistle:{svg:()=>`<path d="M-44,-12 L-6,44 M44,-12 L6,44" stroke="url(#lgBlue)" stroke-width="6" stroke-linecap="round"/>
  <rect x="-18" y="42" width="40" height="24" rx="12" fill="url(#lgSilver)" ${_OL}/><rect x="16" y="46" width="22" height="10" rx="3" fill="url(#lgSilver)" ${_OL}/><circle cx="-2" cy="54" r="5" fill="#333"/>`},
 o_lei:{svg:()=>_neckArc(11,44,(x,y,i)=>`<ellipse cx="${x}" cy="${+y+4}" rx="8" ry="4" fill="url(#lgGreen)" transform="rotate(${i%2?28:-28} ${x} ${+y+4})"/>`)
  +_neckArc(9,44,(x,y,i)=>_flower(+x,+y,12,['#ff6fae','#fff','#ffd23f','#ff9b5e','#b28dff'][i%5]))},
 o_camera:{svg:()=>`<path d="M-44,-12 L-26,44 M44,-12 L26,44" stroke="#24242c" stroke-width="6" stroke-linecap="round"/>
  <rect x="-34" y="38" width="68" height="44" rx="9" fill="#2c2d36" ${_OL}/><rect x="-14" y="30" width="22" height="12" rx="3" fill="#2c2d36"/>
  <circle cx="0" cy="60" r="16" fill="url(#lgLens)" stroke="url(#lgSilver)" stroke-width="4"/><circle cx="-5" cy="55" r="4" fill="#fff" opacity=".7"/><rect x="18" y="44" width="10" height="6" rx="2" fill="#ffd23f"/>`},
 o_pearls:{svg:()=>_neckArc(15,34,(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="url(#rgPom)" stroke="rgba(120,110,140,.5)" stroke-width="1"/>`)+`<circle cx="0" cy="34" r="10" fill="url(#rgPom)" stroke="rgba(120,110,140,.5)" stroke-width="1"/><circle cx="-3" cy="31" r="3" fill="#fff"/>`},
 o_chain:{svg:()=>_neckArc(17,40,(x,y,i)=>`<ellipse cx="${x}" cy="${y}" rx="5.5" ry="3.8" fill="none" stroke="url(#lgGold)" stroke-width="3" transform="rotate(${i%2?60:-30} ${x} ${y})"/>`)
  +`<circle cx="0" cy="56" r="17" fill="url(#rgMedal)" ${_OL}/><text x="0" y="63" text-anchor="middle" font-size="20" font-weight="900" font-family="Arial,sans-serif" fill="#7a4d00">L</text>`},
 /* back: origin = between the shoulders, 100 = shoulder width */
 o_forestcape:{svg:a=>{const L=a.L,R=74+L*.2;let leaves='';for(let i=0;i<9;i++){const t=i/8,x=-R+t*2*R,y=L+Math.sin(t*Math.PI)*12;leaves+=`<ellipse cx="${x.toFixed(1)}" cy="${(y+2).toFixed(1)}" rx="10" ry="5" fill="url(#lgGreen)" transform="rotate(${i%2?30:-30} ${x.toFixed(1)} ${(y+2).toFixed(1)})"/>`;}
  return `<path d="${_capeShape(L,R)}" fill="url(#lgDragon)" ${_OL}/>${leaves}<path d="M-34,-18 Q0,-8 34,-18 L30,-8 Q0,0 -30,-8 Z" fill="url(#lgBrown)"/>`;},
  front:()=>`<path d="M-40,-10 Q-20,-2 -6,-4 L-6,4 Q-24,6 -42,-2 Z M40,-10 Q20,-2 6,-4 L6,4 Q24,6 42,-2 Z" fill="url(#lgDragon)" ${_OL}/><ellipse cx="0" cy="0" rx="10" ry="6" fill="url(#lgGreen)" ${_OL}/>`},
 o_starcape:{svg:a=>{const L=a.L,R=74+L*.2;const st=[[-40,.3],[30,.25],[-10,.55],[50,.7],[-60,.8],[10,.85],[-30,.95],[40,.45]];
  return `<path d="${_capeShape(L,R)}" fill="url(#lgBlue)" ${_OL}/>${st.map(([x,t],i)=>_star(x*(1+t*.4),L*t,i%3?5:8,i%2?'#fff':'url(#lgGold)')).join('')}
  <path d="M-34,-18 Q0,-8 34,-18 L30,-8 Q0,0 -30,-8 Z" fill="url(#lgGold)"/>`;},
  front:()=>`<path d="M-40,-10 Q-20,-2 -6,-4 L-6,4 Q-24,6 -42,-2 Z M40,-10 Q20,-2 6,-4 L6,4 Q24,6 42,-2 Z" fill="url(#lgBlue)" ${_OL}/>${_star(0,0,10,'url(#lgGold)',_OL)}`},
 o_angel:{box:'-150 -110 300 260',svg:()=>_wingPair(`<path d="M-26,14 C-60,-40 -112,-62 -140,-38 C-124,-30 -136,-14 -142,-4 C-122,-2 -128,16 -132,28 C-108,26 -104,44 -100,56 C-74,48 -44,36 -26,14 Z" fill="url(#lgWing)" ${_OL}/>
  <path d="M-40,10 C-70,-10 -100,-20 -126,-24 M-46,22 C-80,12 -104,10 -124,10 M-50,32 C-74,30 -92,34 -106,42" fill="none" stroke="rgba(120,140,180,.45)" stroke-width="2.5" stroke-linecap="round"/>`)},
 o_butterfly:{box:'-150 -110 300 260',svg:()=>_wingPair(`<path d="M-18,8 C-56,-74 -150,-76 -132,-4 C-122,28 -62,30 -18,18 Z" fill="url(#lgBfly)" ${_OL}/>
  <path d="M-18,24 C-66,40 -112,98 -74,110 C-44,112 -24,72 -18,32 Z" fill="url(#lgBfly)" ${_OL}/>
  <circle cx="-86" cy="-20" r="12" fill="#fff" opacity=".55"/><circle cx="-112" cy="-6" r="6" fill="#fff" opacity=".55"/><circle cx="-62" cy="78" r="8" fill="#fff" opacity=".5"/>`)},
 o_dragon:{box:'-150 -110 300 260',svg:()=>_wingPair(`<path d="M-26,4 L-78,-70 L-148,-48 Q-128,-18 -138,14 Q-112,4 -108,36 Q-86,20 -78,54 Q-60,28 -28,30 Z" fill="url(#lgDragon)" ${_OL}/>
  <path d="M-78,-70 L-138,14 M-78,-70 L-108,36 M-78,-70 L-78,54" stroke="rgba(10,60,20,.5)" stroke-width="3.5" stroke-linecap="round"/><circle cx="-78" cy="-70" r="5" fill="#f5f0d0"/>`)},
 o_bat:{box:'-150 -110 300 260',svg:()=>_wingPair(`<path d="M-26,4 L-70,-56 L-144,-36 Q-124,-8 -132,20 Q-108,8 -102,36 Q-82,22 -74,50 Q-56,26 -28,28 Z" fill="url(#lgBat)" ${_OL}/>
  <path d="M-70,-56 L-132,20 M-70,-56 L-102,36 M-70,-56 L-74,50" stroke="rgba(160,140,200,.35)" stroke-width="3" stroke-linecap="round"/>`)},
});
Object.assign(PL_UI,{});
