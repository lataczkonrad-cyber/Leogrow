/* =====================================================================
   CAMBRIDGE EXAM PREP: the eight Cambridge English exams from Pre A1 Starters to C2 Proficiency, part by part.
   Idea from the user (2026-12-29): a section like engexam.info. All tasks, texts and pictures are Leogrow's own.
   Content: cam_data_yl.js, cam_data_ab.js, cam_data_b2.js, cam_data_c1.js. The tasks run on the exam engine (exam.js).
   Pages:   nav('cambridge') = all exams, nav('cambridge/fce') = one exam (open to Kids and to Teens & Adults).
   Lessons: 'ex-fce-R|L|W|S|V' = practice with the reason for every answer, speaking, words;
            'ex-fce-tR|tL|tW' = the same paper with a clock, answers at the end.
   ===================================================================== */
/* a type of task: [what it is made of, name, instruction, how to do it] */
const CA_TY={
 tick:['yn',"Right or wrong?¦Prawda czy fałsz?","Look and read. Is the sentence right?¦Popatrz i przeczytaj. Czy zdanie pasuje do obrazka?","Say the English word for the picture first. Then read the sentence.¦Najpierw nazwij obrazek po angielsku, a potem przeczytaj zdanie."],
 scyn:['yn',"Look at the picture¦Popatrz na obrazek","Look at the picture and read. Choose yes or no.¦Popatrz na obrazek i przeczytaj zdania. Wybierz yes albo no.","Check every word: the thing, the number and the place. One wrong word makes the answer 'no'.¦Sprawdź każde słowo: rzecz, liczbę i miejsce. Jedno złe słowo i odpowiedź to 'no'."],
 spell:['ty',"Spell the word¦Ułóż wyraz","Look at the picture and the letters. Write the word.¦Popatrz na obrazek i litery. Napisz wyraz.","Count the letters. Use every letter once.¦Policz litery. Każdej użyj jeden raz."],
 box:['words',"Words in a text¦Wyrazy w tekście","Read the text. Choose a word from the box for each gap. Some words are extra.¦Przeczytaj tekst. Do każdej luki wybierz wyraz z ramki. Kilka wyrazów jest dodatkowych.","Look at the word before the gap. After 'a' you need a thing, after 'to' or a name often a verb.¦Popatrz na wyraz przed luką. Po 'a' potrzebna jest rzecz, a po imieniu często czasownik."],
 story1:['ty',"Read the pictures¦Historyjka obrazkowa","Look at the pictures and answer the questions. Write one word.¦Popatrz na obrazki i odpowiedz na pytania. Wpisz jeden wyraz.","The question word helps: Where? = a place, How many? = a number, What colour? = a colour.¦Pomaga słowo pytające: Where? = miejsce, How many? = liczba, What colour? = kolor."],
 story3:['ty',"Finish the sentences¦Dokończ zdania","Read the story. Write one, two, three or four words to finish each sentence.¦Przeczytaj historyjkę. Dokończ zdania. Wpisz od jednego do czterech wyrazów.","The sentences follow the order of the story. Copy the words exactly.¦Zdania są w tej samej kolejności co tekst. Przepisz wyrazy dokładnie."],
 scty:['ty',"Write about the picture¦Napisz o obrazku","Look at the picture. Finish the sentences and answer the questions.¦Popatrz na obrazek. Dokończ zdania i odpowiedz na pytania.","Read the words around the gap. They tell you what is missing.¦Przeczytaj wyrazy obok luki. Podpowiedzą, czego brakuje."],
 defs:['defs',"Words and meanings¦Wyrazy i znaczenia","Read the descriptions and choose the right word. Some words are extra.¦Przeczytaj opisy i wybierz właściwy wyraz. Kilka wyrazów jest dodatkowych.","Decide first: is it a person, a place or a thing?¦Najpierw zdecyduj: to osoba, miejsce czy rzecz?"],
 dlg:['mc',"Finish the conversation¦Dokończ rozmowę","Read the conversation and choose the best answer.¦Przeczytaj rozmowę i wybierz najlepszą odpowiedź.","Look at the question word and the tense: did → past, are → am or is.¦Zwróć uwagę na słowo pytające i czas: did → przeszłość, are → am lub is."],
 dlgl:['gaps',"Finish the conversation¦Dokończ rozmowę","Choose the right answer for each gap. Some answers are extra.¦Do każdej luki wybierz właściwą odpowiedź. Kilka jest dodatkowych.","Read the next line, too. It often shows what the answer was.¦Czytaj też następną kwestię. Często zdradza, jaka była odpowiedź."],
 factmc:['gapmc',"Choose the word¦Wybierz wyraz","Read the text and choose the right word for each gap.¦Przeczytaj tekst i wybierz właściwy wyraz do każdej luki.","These are little grammar words. Read the whole sentence aloud with your answer.¦To małe słówka gramatyczne. Przeczytaj całe zdanie na głos z wybraną odpowiedzią."],
 signs:['signs',"Signs and messages¦Znaki i wiadomości","Read each text. What does it say? Choose the right answer.¦Przeczytaj każdy tekst i wybierz właściwą odpowiedź.","Ask yourself: who wrote it, for whom and why? The same word in the answer is often a trap.¦Zapytaj: kto to napisał, do kogo i po co? To samo słowo w odpowiedzi to często pułapka."],
 mm3:['cards',"Three people, seven questions¦Trzy osoby, siedem pytań","Read the texts about three people. Which person fits each question?¦Przeczytaj teksty o trzech osobach. Do każdego pytania dopasuj osobę.","Read the questions first and underline the important words. Then look for the same idea, not the same word.¦Najpierw przeczytaj pytania i znajdź ważne słowa. Potem szukaj tej samej myśli, a nie tego samego słowa."],
 long3:['text',"A longer text¦Dłuższy tekst","Read the text and choose the right answer to each question.¦Przeczytaj tekst i wybierz właściwą odpowiedź na każde pytanie.","The questions follow the order of the text. Find the place, read it twice, then look at the answers.¦Pytania idą w kolejności tekstu. Znajdź fragment, przeczytaj go dwa razy, a potem spójrz na odpowiedzi."],
 mcc3:['gapmc',"Multiple-choice gaps¦Luki z wyborem","Choose the right word for each gap.¦Do każdej luki wybierz właściwy wyraz.","Which word goes together with the words next to the gap? Learn words in pairs: spend time, hold hands.¦Który wyraz łączy się z tymi obok luki? Ucz się słów parami: spend time, hold hands."],
 mcc4:['gapmc',"Multiple-choice gaps¦Luki z wyborem","Choose the right word for each gap.¦Do każdej luki wybierz właściwy wyraz.","Look at the preposition after the gap: agree on, connected to. It often decides.¦Spójrz na przyimek po luce: agree on, connected to. Często to on rozstrzyga."],
 oc6:['cloze',"Open gaps¦Luki otwarte","Write one word in each gap.¦W każdą lukę wpisz jeden wyraz.","You need small grammar words: articles, prepositions, auxiliaries, than, so, who. Contractions count as two words.¦Brakuje małych słówek: przedimków, przyimków, operatorów, than, so, who. Formy skrócone liczą się jako dwa wyrazy."],
 oc:['cloze',"Open cloze¦Luki otwarte","Write one word in each gap.¦W każdą lukę wpisz jeden wyraz.","Read the whole text first. Then ask what kind of word is missing: a preposition, a pronoun, an auxiliary, a linking word?¦Najpierw przeczytaj cały tekst. Potem ustal, jakiego typu wyrazu brakuje: przyimka, zaimka, operatora, spójnika?"],
 ppl:['cards',"Matching people¦Dopasuj do osób","Read about the people and choose the best option for each of them. Some options are extra.¦Przeczytaj opisy osób i wybierz dla każdej najlepszą propozycję. Kilka jest dodatkowych.","Every person has about three needs. The right option meets ALL of them, the traps only one or two.¦Każda osoba ma około trzech wymagań. Właściwa opcja spełnia WSZYSTKIE, a pułapki tylko jedno lub dwa."],
 gap5:['gaps',"Missing sentences¦Brakujące zdania","Five sentences are missing. Choose the right one for each gap. Three are extra.¦Z tekstu usunięto pięć zdań. Dopasuj zdanie do każdej luki. Trzy są dodatkowe.","Look for links: he, she, they, this, that, then, so. They must point to something just before the gap.¦Szukaj powiązań: he, she, they, this, that, then, so. Muszą odnosić się do czegoś tuż przed luką."],
 mcc:['gapmc',"Multiple-choice cloze¦Luki z wyborem","Choose the word that best fits each gap.¦Do każdej luki wybierz najlepiej pasujący wyraz.","This part tests collocations, phrasal verbs and prepositions. All four words can mean almost the same, but only one fits the grammar around it.¦Ta część sprawdza kolokacje, phrasal verbs i przyimki. Wszystkie słowa mogą znaczyć prawie to samo, ale tylko jedno pasuje do otoczenia."],
 wf:['cloze',"Word formation¦Słowotwórstwo","Change the word in brackets so that it fits the gap. Write one word.¦Przekształć wyraz z nawiasu tak, aby pasował do luki. Wpisz jeden wyraz.","First decide: noun, verb, adjective or adverb? Then check: negative? plural? The spelling must be perfect.¦Najpierw ustal: rzeczownik, czasownik, przymiotnik czy przysłówek? Potem sprawdź: przeczenie? liczba mnoga? Pisownia musi być bezbłędna."],
 kwt:['kwt',"Key word transformations¦Transformacje ze słowem kluczem","Finish the second sentence so that it means the same as the first. Use the word in capitals without changing it. Write two to five words.¦Dokończ drugie zdanie tak, żeby znaczyło to samo co pierwsze. Użyj podanego wyrazu bez zmian. Wpisz od dwóch do pięciu wyrazów.","Never change the key word. Contractions count as two words. In the real exam a half-correct answer can get 1 of the 2 points; here only a full answer counts.¦Nie zmieniaj słowa klucza. Formy skrócone to dwa wyrazy. Na egzaminie za połowę odpowiedzi można dostać 1 z 2 punktów, tutaj liczy się tylko cała."],
 long:['text',"Multiple choice¦Tekst z pytaniami","Read the text and choose the best answer to each question.¦Przeczytaj tekst i wybierz najlepszą odpowiedź na każde pytanie.","Answer in your own words before you look at the options. Wrong options are often true in real life but not in the text.¦Odpowiedz własnymi słowami, zanim spojrzysz na opcje. Błędne bywają prawdziwe w życiu, ale nie w tekście."],
 gap:['gaps',"Gapped text¦Brakujące zdania","Choose the right sentence for each gap. One sentence is extra.¦Do każdej luki wybierz właściwe zdanie. Jedno jest dodatkowe.","Check both sides of the gap. The sentence must fit what comes before AND what comes after.¦Sprawdź obie strony luki. Zdanie musi pasować do tego, co jest przed nią ORAZ po niej."],
 gapp:['gaps',"Gapped text¦Brakujące akapity","Paragraphs are missing from the text. Choose the right one for each gap. One is extra.¦Z tekstu usunięto akapity. Dopasuj właściwy do każdej luki. Jeden jest dodatkowy.","Read the text without the gaps first and follow the story. Then use names, pronouns and time words as signposts.¦Najpierw przeczytaj tekst bez luk i śledź historię. Potem kieruj się imionami, zaimkami i określeniami czasu."],
 mm:['cards',"Multiple matching¦Dopasowywanie","Match a text to each question. You can use a text more than once.¦Do każdego pytania dopasuj tekst. Ten sam tekst może pasować więcej niż raz.","Read the questions before the texts. The answer says the same thing in different words.¦Najpierw przeczytaj pytania. Odpowiedź mówi to samo, ale innymi słowami."],
 cross:['cards',"Cross-text matching¦Porównywanie opinii","Compare the four opinions and match an expert to each question.¦Porównaj cztery opinie i do każdego pytania dopasuj osobę.","Make a small table: four people, three topics, plus or minus. Then the questions almost answer themselves.¦Zrób małą tabelę: cztery osoby, trzy tematy, plus albo minus. Potem odpowiedzi widać od razu."],
 lname:['who',"Who is who?¦Kto jest kim?","Listen and match a letter to each name. One person is extra.¦Posłuchaj i do każdego imienia dopasuj literę. Jedna osoba jest dodatkowa.","Look at the picture before you listen. What is every person doing?¦Zanim posłuchasz, popatrz na obrazek. Co robi każda osoba?"],
 lnote:['note',"Listen and write¦Posłuchaj i zapisz","Listen and write a word or a number in each gap.¦Posłuchaj i wpisz wyraz lub liczbę w każdą lukę.","Before you listen, guess what is missing: a day, a number, a name? Names are spelled aloud, so learn the alphabet well.¦Przed słuchaniem zgadnij, czego brakuje: dnia, liczby, nazwiska? Nazwiska są literowane, więc dobrze poznaj alfabet."],
 lpic:['rec',"Choose the picture¦Wybierz obrazek","Listen to the short recordings and choose the right picture.¦Posłuchaj krótkich nagrań i wybierz właściwy obrazek.","You will hear something about all three pictures. Wait for words like 'but', 'in the end' and 'now'.¦Usłyszysz coś o wszystkich trzech obrazkach. Czekaj na słowa 'but', 'in the end', 'now'."],
 lcol:['col',"Listen and colour¦Posłuchaj i pokoloruj","Listen and choose the right colour for each thing. On the exam you colour the picture.¦Posłuchaj i wybierz kolor każdej rzeczy. Na egzaminie koloruje się obrazek.","Sometimes the speakers change their mind. Wait for the end.¦Czasem ktoś zmienia zdanie. Poczekaj do końca."],
 lmatch:['lmatch',"Match the people¦Dopasuj do osób","Listen and match the right answer to each person. Some answers are extra.¦Posłuchaj i do każdej osoby dopasuj odpowiedź. Kilka jest dodatkowych.","The people come in the same order as in the list. The recording uses different words from the answers.¦Osoby pojawiają się w tej samej kolejności co na liście. W nagraniu padają inne słowa niż w odpowiedziach."],
 llong:['rall',"A longer conversation¦Dłuższa rozmowa","Listen and choose the right answer to each question.¦Posłuchaj i wybierz właściwą odpowiedź na każde pytanie.","Read the questions while you wait. They follow the order of the recording.¦Przeczytaj pytania przed słuchaniem. Są w kolejności nagrania."],
 lshort:['rec',"Short recordings¦Krótkie nagrania","Listen to the short recordings and choose the right answer.¦Posłuchaj krótkich nagrań i wybierz właściwą odpowiedź.","Each recording is a new situation. If you miss one, let it go and get ready for the next.¦Każde nagranie to nowa sytuacja. Jeśli coś ucieknie, odpuść i przygotuj się na następne."],
 lext:['rec',"Three short extracts¦Trzy krótkie nagrania","You will hear three short extracts. There are two questions for each one.¦Usłyszysz trzy krótkie nagrania. Do każdego są dwa pytania.","One question is often about facts and the other about opinion or attitude. Listen to the tone as well.¦Jedno pytanie zwykle dotyczy faktów, a drugie opinii lub nastawienia. Słuchaj też tonu."],
 lsent:['note',"Sentence completion¦Uzupełnij zdania","Listen and complete the sentences with a word or a short phrase.¦Posłuchaj i uzupełnij zdania wyrazem lub krótkim wyrażeniem.","Write exactly the words you hear, up to three. Check that the sentence is correct grammatically.¦Zapisz dokładnie to, co słychać, najwyżej trzy wyrazy. Sprawdź, czy zdanie jest poprawne gramatycznie."],
 lspk:['spk',"Five speakers¦Pięć osób","Match an answer to each speaker. Three answers are extra.¦Do każdej osoby dopasuj odpowiedź. Trzy są dodatkowe.","Listen for the main idea, not for single words. Every speaker mentions something that fits a wrong answer.¦Słuchaj głównej myśli, a nie pojedynczych słów. Każda osoba wspomina coś, co pasuje do błędnej odpowiedzi."],
};
const caP=(R,L,W,S)=>({R,L,W,S});
const CA_C={c:["Content¦Treść",5],a:["Communicative achievement¦Skuteczność przekazu",5],o:["Organisation¦Organizacja tekstu",5],l:["Language¦Język",5]};
/* lv = the learner's level in the app, show = the level of the exam, min = minutes for each paper, w2 = types of task with two points for an answer */
const CAMS={
 sta:{show:'Pre A1',app:'A0',track:'kids',e:'🐣',old:'YLE Starters',name:"Pre A1 Starters¦Pre A1 Starters",sub:"The very first exam, for children¦Pierwszy egzamin dla dzieci",min:{R:20,L:20},rate:.74,sp:"3–5",kid:1},
 mov:{show:'A1',app:'A1',track:'kids',e:'🚲',old:'YLE Movers',name:"A1 Movers¦A1 Movers",sub:"The second step for children¦Drugi krok dla dzieci",min:{R:30,L:25},rate:.8,sp:"5–7",kid:1},
 fly:{show:'A2',app:'A2',track:'kids',e:'🎈',old:'YLE Flyers',name:"A2 Flyers¦A2 Flyers",sub:"The last exam for children¦Ostatni egzamin dla dzieci",min:{R:40,L:25},rw:1,rate:.84,sp:"7–9",kid:1,crit:[["Story¦Historyjka",5]]},
 ket:{show:'A2',app:'A2',track:'adults',e:'🔑',old:'KET',name:"A2 Key¦A2 Key",sub:"Everyday English for teens and adults¦Angielski na co dzień, dla nastolatków i dorosłych",min:{R:60,L:30},rw:1,rate:.86,sp:"8–10",pass:67,crit:[CA_C.c,CA_C.o,CA_C.l]},
 pet:{show:'B1',app:'B1',track:'adults',e:'🧭',old:'PET',name:"B1 Preliminary¦B1 Preliminary",sub:"English for travel, school and work¦Angielski w podróży, szkole i pracy",min:{R:45,L:30,W:45},rate:.9,sp:"10–12",pass:70,crit:[CA_C.c,CA_C.a,CA_C.o,CA_C.l]},
 fce:{show:'B2',app:'B2',track:'adults',e:'🥇',old:'FCE',name:"B2 First¦B2 First",sub:"The best-known Cambridge exam¦Najpopularniejszy egzamin Cambridge",min:{R:75,L:40,W:80},use:1,w2:['kwt','long','gap'],rate:.95,sp:"14",pass:60,adult:1,crit:[CA_C.c,CA_C.a,CA_C.o,CA_C.l]},
 cae:{show:'C1',app:'C1',track:'adults',e:'🎓',old:'CAE',name:"C1 Advanced¦C1 Advanced",sub:"For university and professional life¦Na studia i do pracy",min:{R:90,L:40,W:90},use:1,w2:['kwt','long','cross','gapp'],rate:.98,sp:"15",pass:60,adult:1,crit:[CA_C.c,CA_C.a,CA_C.o,CA_C.l]},
 cpe:{show:'C2',app:'C1',track:'adults',e:'👑',old:'CPE',name:"C2 Proficiency¦C2 Proficiency",sub:"The highest level of all¦Najwyższy poziom",min:{R:90,L:40,W:90},use:1,w2:['kwt','long','gapp'],rate:1,sp:"16",pass:60,adult:1,crit:[CA_C.c,CA_C.a,CA_C.o,CA_C.l]},
};
const CA_NAME={R:"Reading¦Czytanie",RU:"Reading and Use of English¦Czytanie i Use of English",RW:"Reading and Writing¦Czytanie i pisanie",L:"Listening¦Słuchanie",W:"Writing¦Pisanie",S:"Speaking¦Mówienie",V:"Words from the tests¦Słówka z testów"},CA_ICO={R:'📖',L:'🎧',W:'✍️',S:'🗣️',V:'🔤'};
const caTh=X=>gcL(X.name);

/* ---------- pictures made of emoji ---------- */
const CA_BG={
 sky:'<rect width="160" height="90" fill="#cfeafc"/>',
 park:'<path d="M0 46Q40 34 82 44T160 40V90H0Z" fill="#a9d98a"/><path d="M0 60Q60 50 160 58V90H0Z" fill="#8fcb72"/>',
 garden:'<path d="M0 50H160V90H0Z" fill="#9bd27c"/><g fill="#fff" stroke="#d9dde8" stroke-width=".6">'+[...Array(20)].map((x,i)=>`<path d="M${i*8+1} 38l3-3 3 3v14h-6z"/>`).join('')+'</g>',
 farm:'<path d="M0 44Q50 32 100 42T160 38V90H0Z" fill="#dfe28a"/><path d="M0 58Q70 48 160 58V90H0Z" fill="#a5cf6d"/>',
 beach:'<path d="M0 34H160V62H0Z" fill="#6cc3e8"/><path d="M0 40q10-3 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#fff" stroke-opacity=".6"/><path d="M0 60Q40 54 80 59T160 56V90H0Z" fill="#f6dfa4"/>',
 street:'<g fill="#e7c9a8"><rect x="0" y="14" width="34" height="46"/><rect x="70" y="20" width="30" height="40"/><rect x="132" y="12" width="28" height="48"/></g><g fill="#c8d3ea"><rect x="34" y="22" width="36" height="38"/><rect x="100" y="16" width="32" height="44"/></g><g fill="#fff" fill-opacity=".75"><rect x="6" y="20" width="7" height="8"/><rect x="20" y="20" width="7" height="8"/><rect x="42" y="28" width="7" height="8"/><rect x="56" y="28" width="7" height="8"/><rect x="77" y="26" width="6" height="8"/><rect x="88" y="26" width="6" height="8"/><rect x="107" y="22" width="7" height="8"/><rect x="119" y="22" width="7" height="8"/><rect x="139" y="18" width="6" height="8"/><rect x="149" y="18" width="6" height="8"/></g><rect y="60" width="160" height="12" fill="#dcdde3"/><rect y="72" width="160" height="18" fill="#a9acb8"/>',
 room:'<rect width="160" height="90" fill="#f7e9d3"/><rect y="62" width="160" height="28" fill="#d9b48a"/><rect x="100" y="8" width="34" height="28" rx="2" fill="#cfeafc" stroke="#fff" stroke-width="2.4"/><path d="M117 8v28M100 22h34" stroke="#fff" stroke-width="1.6"/><ellipse cx="78" cy="78" rx="52" ry="8" fill="#e98f7d" fill-opacity=".5"/>'};
function caScene(s){return `<div class="ca-sc tc-raw"><svg viewBox="0 0 160 90" preserveAspectRatio="none" aria-hidden="true">${s.bg==='room'?'':CA_BG.sky}${CA_BG[s.bg]}${s.pond?'<ellipse cx="124" cy="78" rx="33" ry="10.5" fill="#6cc3e8"/>':''}</svg>${s.i.map(([e,x,y,z,l])=>`<span style="left:${x}%;top:${y}%;--z:${z}">${e}${l?`<b>${l}</b>`:''}</span>`).join('')}</div>`;}
const caScenes=a=>`<div class="ca-scs n${a.length}">${a.map((s,i)=>`<figure>${caScene(s)}${a.length>1?`<figcaption>${i+1}</figcaption>`:''}</figure>`).join('')}</div>`;

/* ---------- the data of one part as a task of the exam engine ---------- */
function caTask(X,sk,d,n){
  const y=CA_TY[d.ty],k=y[0],id=X.id+sk+n,T={id,part:sk,cam:1,label:y[1].split('¦')[0],ins:d.ins||y[2],tip:y[3],n:n,items:[],d,wt:(X.w2||[]).includes(d.ty)?2:1};
  PL_UI[T.label]=y[1].split('¦')[1];
  const mc=(s,i,rec,x)=>{const f=s.split('|'),o=f.slice(1,-1),mx=exMix(o.length,id+i);T.items.push(Object.assign({k:'c',q:f[0],o:mx.map(j=>o[j]),a:mx.indexOf(0),w:f[f.length-1],rec},x));};
  const list=(w,get)=>{const mx=exMix(d.L.length,id);T.L=mx.map(j=>d.L[j]);w.forEach((x,i)=>T.items.push(Object.assign({k:'s',a:mx.indexOf(i),w:x},get?get(i):{})));};
  const gaps=t=>t.replace(/\[(\d)\]/g,(m,i)=>`{{${i-1}}}`),typed=(s,o)=>{const f=s.split('|');T.items.push({k:'x',q:f[0],a:f[1],w:f[2],open:o});};
  T.title=d.title;T.scenes=d.scene?[d.scene]:d.scenes;if(d.lead)T.ctx=d.lead;
  if(k==='yn')d.yn.forEach(s=>{const f=s.split('|');T.items.push({k:'c',q:f[0],o:['yes','no'],a:f[1]==='y'?0:1,w:f[2]});});
  else if(k==='mc'){T.ctx=d.title;T.title=null;d.qs.forEach((s,i)=>mc(s,i));}
  else if(k==='ty'){if(d.p)T.text=d.p.map(p=>`<p>${p}</p>`).join('');d.ty2.forEach(s=>typed(s,d.ty!=='spell'));}
  else if(k==='words'){T.text=gaps(d.text);list(d.w);T.words=1;if(d.extra)mc(d.extra,'x');}
  else if(k==='defs'){T.words=1;list(d.d.map(s=>s.split('|')[1]),i=>({q:d.d[i].split('|')[0]}));}
  else if(k==='gaps'){T.text=gaps(d.text);list(d.w);}
  else if(k==='gapmc'){T.text=gaps(d.text);d.g.forEach((s,i)=>mc('|'+s,i));}
  else if(k==='cloze'){const g=exGaps(d.text.replace(/\(([A-Z]+)\)/g,'<b class="ex-w">($1)</b>'));T.text=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i]}));}
  else if(k==='kwt')d.kw.forEach(s=>{const f=s.split('|');T.items.push({k:'x',first:f[0],key:f[1],q:f[2],a:f[3],w:f[4]});});
  else if(k==='signs')d.it.forEach(([p,s],i)=>mc(s,i,null,{para:p}));
  else if(k==='text'){T.text=d.p.map(p=>`<p>${p}</p>`).join('');d.qs.forEach((s,i)=>mc(s,i));}
  else if(k==='cards'){T.cards=d.texts.map(([a,b],i)=>[EX_AZ[i]+'. '+a,b]);T.letters=d.texts.length;if(d.ty==='mm'||d.ty==='cross'){T.lead=d.lead.replace(/…$/,'');T.ctx=null;}d.it.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:(T.lead?'… ':'')+f[0],a:+f[1],w:f[2]});});}
  else if(k==='rec')d.rs.forEach((x,i)=>(x.qs||[x.q]).forEach((q,j)=>mc(q,i+'-'+j,j?null:exLines(x.r))));
  else if(k==='rall'){T.rec=exLines(d.r);d.qs.forEach((s,i)=>mc(s,i));}
  else if(k==='note'){T.rec=exLines(d.r);const g=exGaps(d.text);T.note=g.html;g.g.forEach((a,i)=>T.items.push({k:'x',a,w:d.w[i],open:1}));}
  else if(k==='who'){T.rec=exLines(d.r);T.letters=d.n;d.who.forEach(s=>{const f=s.split('|');T.items.push({k:'s',q:f[0],a:EX_AZ.indexOf(f[1]),w:f[2]});});}
  else if(k==='col'){T.rec=exLines(d.r);const o=d.o||["🔴 red","🔵 blue","🟢 green","🟡 yellow","🟣 purple"];d.col.forEach(s=>{const f=s.split('|');T.items.push({k:'c',q:f[0].replace(/^\d\. /,''),o,a:+f[1],w:f[2]});});}
  else if(k==='lmatch'){T.rec=exLines(d.r);list(d.w,i=>({q:d.who[i]}));}
  else if(k==='spk'){const R=(d.ro?X.src.L.find(t=>t.id2===d.ro):d).r;if(d.ro)T.ro=X.id+sk+(n-1);list(d.w,i=>({rec:exLines(R[i])}));}
  T.pts=T.items.length*T.wt;
  return T;
}
/* two tasks on one recording are parts 4a and 4b, like on the paper */
function caPaper(X,sk){const ds=X.src[sk],T=ds.map((d,i)=>caTask(X,sk,d,i+1)),two=ds.findIndex(d=>d.ro);if(two>0){T[two].n=two+'b';T[two-1].n=two+'a';}return T;}
function caWrite(X,d,id,n){const f=(Array.isArray(d)?d[0]:d),T=exWrite(Object.assign(Object.create(X),{words:f.words,low:0}),[id,'W',5*X.crit.length,'',''],n,d);T.cam=1;return T;}
/* practice: every text on its own; with a clock: like on the exam, with a choice in the last part */
function caWritePr(X){return X.src.W.map((d,i)=>{const T=caWrite(X,d,X.id+'W'+(i+1),/Part (\d)/.test(d.form)?+/Part (\d)/.exec(d.form)[1]:1),f=d.form.split('¦');T.label=f[0].replace(/^Part \d: /,'').replace(/^an? /,'').replace(/^./,c=>c.toUpperCase());PL_UI[T.label]=(f[1]||f[0]).replace(/^Część \d: /,'').replace(/^./,c=>c.toUpperCase());
  T.n=X.id==='fly'?7:T.n;T.ins=T2ins(d);return T;});}
const T2ins=d=>`Write ${d.words[0]} to ${d.words[1]} words in English.¦Napisz po angielsku od ${d.words[0]} do ${d.words[1]} wyrazów.`;
function caWriteEx(X){const W=X.src.W,out=[],n1=X.id==='fly'?7:X.id==='ket'?6:1;const add=(d,k)=>{const T=caWrite(X,d,X.id+'WX'+(k+1),n1+k),f=(Array.isArray(d)?"Choose your task¦Wybierz zadanie":d.form.replace(/^Part \d: an? /,'').replace(/¦Część \d: /,'¦')).split('¦');T.label=f[0].replace(/^./,c=>c.toUpperCase());PL_UI[T.label]=(f[1]||f[0]).replace(/^./,c=>c.toUpperCase());T.ins=T2ins(Array.isArray(d)?d[0]:d);out.push(T);};
  if(W.length<3)W.forEach(add);else{add(W[0],0);add(W.slice(1),1);}return out;}

/* ---------- how a text is marked: 1, 3 or 5 points (2 and 4 are in between, as on the Cambridge scale) ---------- */
const CA_LV={
 a:["The reader can follow only parts of it¦Czytelnik rozumie tylko fragmenty","The right form and tone most of the time¦Forma i ton są w większości właściwe","Holds the reader's attention; form and tone fit the task¦Przyciąga uwagę, a forma i ton pasują do zadania"],
 o:["Sentences stand alone, few linking words¦Zdania są luźne, mało słów łączących","Clear, with simple linking words and paragraphs¦Jasny układ, proste słowa łączące i akapity","Well planned, every paragraph leads to the next¦Dobrze zaplanowany, akapity wynikają z siebie"],
 l:["Simple words, mistakes get in the way¦Proste słowa, błędy przeszkadzają","Good everyday language, mistakes don't hide the meaning¦Dobry język codzienny, błędy nie zasłaniają sensu","A wide range of words and grammar, few mistakes¦Bogate słownictwo i gramatyka, mało błędów"]};
function caCrit(T,k,s){const c=T.wr.crit[k],key=Object.keys(CA_C).find(x=>CA_C[x]===c),v=s['c'+k],o=CA_LV[key];
  return `<h4>${gcL(c[0])} <b>${v==null?'…':v} / 5</b></h4><div class="ex-lvs ca-lvs">${[1,2,3,4,5].map(p=>`<button class="seg ${v===p?'on':''} ${p%2?'':'mid'}" aria-pressed="${v===p}" onclick="exMark('${T.id}','c${k}',${p})"><b>${p}</b> ${p%2?gcL(o[(p-1)/2]):T2('in between','pomiędzy')}</button>`).join('')}</div>`;}
function caInfo(){const X=activeLesson.exam.X,C2={c:["Do everything the task asks for. Tick each point when you have written about it.¦Zrealizuj wszystko, o co prosi polecenie. Odhacz każdy punkt, gdy już o nim napiszesz."],a:["Think about the reader. A friend gets a friendly tone, a report is formal and has headings.¦Pomyśl o czytelniku. Do znajomych piszesz swobodnie, a raport jest formalny i ma nagłówki."],o:["Plan for five minutes. One idea in each paragraph, and linking words between them.¦Planuj przez pięć minut. Jedna myśl w akapicie i słowa łączące pomiędzy nimi."],l:["Show what you know: precise words, different tenses, longer sentences. Then check your usual mistakes.¦Pokaż, co umiesz: dokładne słowa, różne czasy, dłuższe zdania. Potem sprawdź swoje typowe błędy."]};
  const PH=X.adult?EX_PHR_MR:EX_PHR;
  return `<div class="ex">${zoneTag(gcUp('How it is marked'))}<h2 class="title">${T2('What do you get points for?','Za co są punkty?')}</h2><p class="sub">${T2(`Every text gets up to ${5*X.crit.length} points.`,`Za każdy tekst można dostać do ${5*X.crit.length} punktów.`)}</p>
   <div class="ex-crit">${X.crit.map(c=>{const k=Object.keys(CA_C).find(x=>CA_C[x]===c);return `<div><b>5</b><span><strong>${gcL(c[0])}</strong>${k?gcL(C2[k][0]):T2('Write about all three pictures. Short, simple sentences are fine if the story is clear.','Napisz o wszystkich trzech obrazkach. Krótkie, proste zdania wystarczą, jeśli historia jest zrozumiała.')}</span></div>`;}).join('')}</div>
   ${X.kid?'':`<h3 class="ex-h3">${T2('Useful phrases','Przydatne zwroty')}</h3><div class="ex-phr">${PH.map(([t,ps])=>`<div class="reading-box"><h4>${gcL(t)}</h4>${ps.map(p=>{const [a,b]=p.split('¦');return `<p><b class="tc-raw">${a}</b><small class="tc-raw">${b}</small></p>`;}).join('')}</div>`).join('')}</div>`}${navRow(true)}</div>`;}

/* ---------- after a paper with a clock ---------- */
function caBand(X,rows){const auto=rows.filter(r=>r.ok);if(!auto.length)return '';const g=auto.reduce((a,r)=>a+r.g,0),m=auto.reduce((a,r)=>a+r.m,0),p=Math.round(100*g/m);
  if(X.kid){const n=p>=88?5:p>=70?4:p>=50?3:p>=30?2:1;return `<div class="ca-shields" role="img" aria-label="${n} / 5">${[1,2,3,4,5].map(i=>`<span class="${i<=n?'':'off'}">🛡️</span>`).join('')}</div><p class="ex-pass">${T2('About this many shields. There is no pass or fail: every child gets a certificate.','Mniej więcej tyle tarcz. Tego egzaminu nie da się nie zdać: każde dziecko dostaje certyfikat.')}</p>`;}
  return `<p class="ex-pass">${p>=X.pass?'✅ '+T2(`On the exam, about ${X.pass}% is usually enough for ${X.show}. You are there!`,`Na egzaminie na poziom ${X.show} zwykle wystarcza około ${X.pass}%. Ten wynik na to pozwala!`):T2(`On the exam, about ${X.pass}% is usually enough for ${X.show}. Not there yet, so look at the reasons below.`,`Na egzaminie na poziom ${X.show} zwykle wystarcza około ${X.pass}%. Jeszcze trochę brakuje, więc przejrzyj wyjaśnienia poniżej.`)}</p>`;}

/* ---------- speaking: questions, sample answers, phrases, and a recording that stays on the device ---------- */
let CA_REC=null;const CA_OPEN=new Set();
function caSpeak(i){const z=zones[i],X=activeLesson.exam.X,k=z.k,d=X.src.S[k];
  return `<div class="ex ca-spk">${zoneTag(`${T2('SPEAKING','MÓWIENIE')} · ${gcL(d.m.replace('about','about¦ok.').replace(/^about¦ok\.(.*)$/,'about$1¦ok.$1').replace(/ each/g,'').replace(', then discussion',''))}`)}<h2 class="title">${gcL(d.l)}</h2><p class="sub ex-ins">${gcL(d.about)}</p>
   ${d.scene?caScenes([d.scene]):d.scenes?caScenes(d.scenes):''}${d.cards?`<div class="ca-cards tc-raw">${d.cards.map(c=>`<div>${c}</div>`).join('')}</div>`:''}
   <div class="ca-qs">${d.q.map(([q,a],j)=>{const key=X.id+k+'-'+j,on=CA_OPEN.has(key);return `<div class="ca-qa"><p class="ex-qt tc-raw">${q} <button class="ca-say" aria-label="${T2('Listen','Posłuchaj')}" onclick="speak(caPlain(${k},${j},0))">🔊</button></p>
     <div class="ca-row"><span class="ca-rec" id="caR-${j}">${caRecHtml(j)}</span><button class="seg" aria-expanded="${on}" onclick="caShow(${k},${j},this)">${on?T2('Hide the sample answer','Ukryj przykład'):T2('Show a sample answer','Pokaż przykładową odpowiedź')}</button></div>
     <div class="ca-a tc-raw" id="caA-${j}" ${on?'':'hidden'}>${a}</div></div>`;}).join('')}</div>
   ${d.phr?`<h3 class="ex-h3">${T2('Useful phrases','Przydatne zwroty')}</h3><div class="reading-box ex-phr1">${d.phr.map(p=>{const [a,b]=p.split('¦');return `<p><b class="tc-raw">${a}</b><small class="tc-raw">${b}</small></p>`;}).join('')}</div>`:''}
   <p class="ca-note">🔒 ${T2('Your recording stays on this device and disappears when you leave the page.','Nagranie zostaje na tym urządzeniu i znika po wyjściu ze strony.')}</p>${navRow(true)}</div>`;}
const caPlain=(k,j,w)=>activeLesson.exam.X.src.S[k].q[j][w].replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/\p{Extended_Pictographic}/gu,'');
function caShow(k,j,b){const key=activeLesson.exam.X.id+k+'-'+j,a=$('caA-'+j),on=a.hidden;a.hidden=!on;on?CA_OPEN.add(key):CA_OPEN.delete(key);b.setAttribute('aria-expanded',on);b.textContent=on?T2('Hide the sample answer','Ukryj przykład'):T2('Show a sample answer','Pokaż przykładową odpowiedź');if(on)exSlide(a,0,-6);}
function caRecHtml(j){const R=CA_REC&&CA_REC.j===j?CA_REC:null;if(!(navigator.mediaDevices&&window.MediaRecorder))return `<small>${T2('Say your answer aloud.','Powiedz odpowiedź na głos.')}</small>`;
  if(R&&R.mr)return `<button class="btn btn-gold ca-mic" onclick="caStop()">⏹️ <span id="caT">0:00</span></button>`;
  return `<button class="btn ${R&&R.url?'secondary':'btn-gold'} ca-mic" onclick="caRec(${j})">🎙️ ${R&&R.url?T2('Again','Jeszcze raz'):T2('Record your answer','Nagraj odpowiedź')}</button>${R&&R.url?`<audio controls src="${R.url}"></audio>`:''}`;}
const caRecPaint=j=>{const b=$('caR-'+j);if(b){b.innerHTML=caRecHtml(j);exEmo(b);}};
async function caRec(j){caDrop();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){_comboToastText(T2('The microphone is blocked. Say your answer aloud instead.','Mikrofon jest zablokowany. Powiedz odpowiedź na głos.'));return;}
  if(!$('caR-'+j)){st.getTracks().forEach(t=>t.stop());return;}
  try{speechSynthesis.cancel();}catch(e){}
  const ch=[],mr=new MediaRecorder(st),R=CA_REC={j,mr,t0:Date.now()};mr.ondataavailable=e=>ch.push(e.data);
  mr.onstop=()=>{clearInterval(R.tm);st.getTracks().forEach(t=>t.stop());if(CA_REC!==R)return;R.mr=null;R.url=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}));caRecPaint(j);};
  R.tm=setInterval(()=>{const s=Math.floor((Date.now()-R.t0)/1000),e=$('caT');if(e)e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s>=240)caStop();},500);mr.start();caRecPaint(j);}
function caStop(){if(CA_REC&&CA_REC.mr&&CA_REC.mr.state!=='inactive')CA_REC.mr.stop();}
function caDrop(){const R=CA_REC;if(!R)return;CA_REC=null;clearInterval(R.tm);if(R.mr&&R.mr.state!=='inactive')R.mr.stop();if(R.url)URL.revokeObjectURL(R.url);caRecPaint(R.j);}

/* ---------- words ---------- */
const caWords=X=>X.src.V.split(';').map(s=>s.split('|'));
function caVoc(){const X=activeLesson.exam.X;return `<div class="ex">${zoneTag(T2('WORDS','SŁÓWKA'))}<h2 class="title">${T2('Words from the tests','Słówka z testów')}</h2><p class="sub">${T2('Tap a word to hear it. Tap the box to hide or show the Polish.','Dotknij słowa, aby je usłyszeć. Dotknij tłumaczenia, aby je ukryć lub pokazać.')}</p>
  <div class="ca-voc tc-raw">${caWords(X).map(([a,b],i)=>`<div><button class="ca-w" onclick="speak(caWords(activeLesson.exam.X)[${i}][0].replace(/ \\(.*\\)/,'').replace(/\\bsth\\b/,'something').replace(/\\bsb\\b/,'somebody'))">🔊 <b>${a}</b></button><button class="ca-pl" aria-label="${T2('Hide or show','Ukryj lub pokaż')}" onclick="this.classList.toggle('hid')"><span>${b}</span></button></div>`).join('')}</div>${navRow(true)}</div>`;}
function caVocTask(X){const W=caWords(X),T={id:X.id+'V1',part:'V',cam:1,n:1,label:'Which word is it?',ins:"Choose the English word.¦Wybierz angielski wyraz.",items:[],wt:1};PL_UI['Which word is it?']='Jaki to wyraz?';
  W.forEach(([a,b],i)=>{const v=/^to /.test(a),o=exMix(W.length,X.id+'v'+i).filter(j=>j!==i&&/^to /.test(W[j][0])===v).slice(0,3).map(j=>W[j][0]);if(o.length<3)exMix(W.length,X.id+i).forEach(j=>{if(o.length<3&&j!==i&&!o.includes(W[j][0]))o.push(W[j][0]);});
    const all=[a,...o],mx=exMix(4,X.id+'o'+i);T.items.push({k:'c',q:`„${b}”`,o:mx.map(j=>all[j]),a:mx.indexOf(0),w:`${a} = ${b}`});});T.pts=T.items.length;return T;}

/* ---------- lessons ---------- */
Object.entries(CAMS).forEach(([id,X])=>{
  X.id=id;X.cam=1;X.src=CAM[id];X.lv=X.app;X.crit=X.crit||[];X.words=[0,0];X.low=0;
  const unit={id:'ex-'+id,track:X.track,level:X.app,topic:'Cambridge',title:X.name.split('¦')[0],badge:'Cambridge',extra:true,lessons:[]};X.lessons=unit.lessons;
  const add=(k,E,zs,e)=>{const l={id:'ex-'+id+'-'+k,exam:Object.assign({X,id:k,tasks:[]},E),lv:{track:X.track,level:X.app},bonus_lesson:true,num:'',title:'',emoji:e,zones:zs,bonus:null,unit};unit.lessons.push(l);EX_BY[l.id]=l;};
  const zs=Ts=>Ts.map(T=>({type:'ext',label:T.label,task:T.id})),rn=X.use?CA_NAME.RU:CA_NAME.R;
  const R=caPaper(X,'R'),L=caPaper(X,'L');X.tR=R;X.tL=L;
  add('R',{head:rn,part:rn,tasks:R,intro:"Every part of the paper. Check each one and read why the answer is right.¦Wszystkie części tego arkusza. Sprawdź każdą i przeczytaj, skąd taka odpowiedź."},zs(R),'📖');
  add('L',{head:CA_NAME.L,part:CA_NAME.L,tasks:L,intro:"Listen as many times as you like. After checking you can read the recording.¦Słuchaj bez limitu. Po sprawdzeniu możesz przeczytać treść nagrania."},zs(L),'🎧');
  if(X.src.W){const W=caWritePr(X);X.tW=W;add('W',{head:CA_NAME.W,part:CA_NAME.W,tasks:W,intro:"See what you get points for, write your texts and compare them with examples.¦Zobacz, za co są punkty, napisz teksty i porównaj je z przykładami."},[{type:'cainfo',label:'How it is marked'},...zs(W)],'✍️');}
  add('S',{head:CA_NAME.S,part:CA_NAME.S,intro:"The questions of every part, sample answers and useful phrases. Record yourself and listen.¦Pytania z każdej części, przykładowe odpowiedzi i przydatne zwroty. Nagraj się i posłuchaj."},X.src.S.map((d,k)=>{const [a,b]=d.l.split('¦');PL_UI[a]=b;return {type:'caspk',label:a,k};}),'🗣️');
  const V=caVocTask(X);add('V',{head:CA_NAME.V,part:CA_NAME.V,tasks:[V],intro:"The most useful words from the tests, then a quiz.¦Najbardziej przydatne słówka z testów, a potem quiz."},[{type:'cavoc',label:'Words'},...zs([V])],'🔤');
  /* the same papers with a clock */
  const timed=(k,nm,Ts,parts,min,e)=>{const Y=Object.assign(Object.create(X),{min,parts});add(k,{X:Y,mock:true,paper:k,head:nm,part:nm,tasks:Ts,intro:"The whole paper with a clock. You see the answers at the end.¦Cały arkusz na czas. Odpowiedzi zobaczysz na końcu."},[{type:'exmock',label:'With a clock'}],e);};
  const pR=['R',rn,'📖'],pL=['L',CA_NAME.L,'🎧'],pW=['W',CA_NAME.W,'✍️'],wx=X.src.W?caWriteEx(X):[];
  if(X.rw)timed('tR',CA_NAME.RW,[...caPaper(X,'R'),...wx],[pR,pW],X.min.R,'⏱️');else timed('tR',rn,caPaper(X,'R'),[pR],X.min.R,'⏱️');
  if(wx.length&&!X.rw)timed('tW',CA_NAME.W,wx,[pW],X.min.W,'⏱️');
  timed('tL',CA_NAME.L,caPaper(X,'L'),[pL],X.min.L,'⏱️');
});
PL_UI['With a clock']='Na czas';PL_UI['Words']=PL_UI['Words']||'Słówka';
exNames();
(function(){
  const _rz=renderZone;renderZone=function(i){const z=zones[i];if(z){if(z.type==='caspk')return caSpeak(i);if(z.type==='cavoc')return caVoc();if(z.type==='cainfo')return caInfo();}return _rz.apply(this,arguments);};
  const _zt=zoneTasks;zoneTasks=function(z){return z.type==='caspk'?18:z.type==='cavoc'?12:z.type==='cainfo'?10:_zt(z);};
  const _go=go;go=function(){caDrop();return _go.apply(this,arguments);};
  const _sc=showCourse;showCourse=function(){caDrop();return _sc.apply(this,arguments);};
  const isC=()=>activeLesson&&activeLesson.exam&&activeLesson.exam.X.cam;
  const _rw=rLessonWelcome;rLessonWelcome=function(){let h=_rw.apply(this,arguments);if(isC())h=h.replace(/(A0|A1|A2|B1|B2|C1) · (EXAM PREP|EGZAMINY)/,activeLesson.exam.X.show+' · CAMBRIDGE');return h;};
  const _rt=renderTrail;renderTrail=function(){const r=_rt.apply(this,arguments);if(isC()){const s=document.querySelector('#trail .th-txt small');if(s)s.textContent=activeLesson.exam.X.show+' · Cambridge';}return r;};
})();
/* open a lesson at one of its parts */
function caOpen(id,z){openLesson(id);if(activeLesson&&activeLesson.id===id)go(z);}

/* ---------- pages ---------- */
const caKids=()=>{const p=PROF();return !!p&&p.track==='kids';};
const caMine=()=>{const p=PROF();if(!p)return '';return p.track==='kids'?({A0:'sta',A1:'mov',A2:'fly'})[p.level]||'':({A0:'ket',A1:'ket',A2:'ket',B1:'pet',B2:'fce',C1:'cae'})[p.level]||'';};
const caQs=X=>[...X.tR,...X.tL].reduce((a,t)=>a+t.items.length,0);
const caPrac=X=>X.lessons.filter(l=>!l.exam.mock),caTimed=X=>X.lessons.filter(l=>l.exam.mock);
function caCard(X){const P=caPrac(X),d=P.filter(l=>lessonDone(l.id)).length,me=caMine()===X.id;
  return `<button class="ex-card ca-card ${me?'me':''}" onclick="nav('cambridge/${X.id}')"><span class="ca-top"><i class="ca-lv">${X.show}</i><span class="ex-ce">${X.e}</span></span><b class="tc-raw">${caTh(X)}</b><span>${gcL(X.sub)}</span><small>${X.old} · ${caQs(X)} ${T2('questions','pytań')}</small>${exBar(100*d/P.length)}<em>${me?T2('Your level','Twój poziom')+' · ':''}${d?T2(`${d} of ${P.length} done`,`Ukończone: ${d} z ${P.length}`):T2('Start','Zacznij')} →</em></button>`;}
const caNote=()=>T2('All texts, tasks and pictures were made for Leogrow in the format of the exams. Leogrow is not connected with Cambridge University Press & Assessment, and these are not official papers. Before your exam, check the current rules and sample papers at cambridgeenglish.org.','Wszystkie teksty, zadania i obrazki powstały dla Leogrow w formacie egzaminów. Leogrow nie jest powiązane z Cambridge University Press & Assessment, a to nie są oficjalne arkusze. Przed egzaminem sprawdź aktualne zasady i przykładowe arkusze na cambridgeenglish.org.');
function caHome(){const all=Object.values(CAMS),kid=all.filter(x=>x.kid),big=all.filter(x=>!x.kid);
  const sec=(t,s,L)=>`<section class="gc-group"><h3>${t}</h3><p class="ca-sub">${s}</p><div class="ex-pick">${L.map(caCard).join('')}</div></section>`;
  const A=sec('🧒 '+T2('For children','Dla dzieci'),T2('No pass or fail. Every child collects shields.','Tych egzaminów nie da się nie zdać. Każde dziecko zbiera tarcze.'),kid),B=sec('🎯 '+T2('For teens and adults','Dla nastolatków i dorosłych'),T2('From everyday English to the highest level.','Od angielskiego na co dzień po najwyższy poziom.'),big);
  return `<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 ${T2('Home','Start')}</a><span>›</span><b>Cambridge</b></div>
  <div class="panel gc-hero">${zoneTag('CAMBRIDGE ENGLISH')}<h2 class="title">${T2('Cambridge exams from A0 to C2','Egzaminy Cambridge od A0 do C2')} 📜</h2><p class="sub">${T2('Choose your exam and practise it part by part: reading, listening, writing and speaking. Every answer comes with a reason.','Wybierz egzamin i ćwicz go część po części: czytanie, słuchanie, pisanie i mówienie. Każda odpowiedź ma wyjaśnienie.')}</p></div>
  ${caKids()?A+B:B+A}<p class="gc-src ca-foot">${caNote()}</p>`;}
function caParts(l){return `<div class="ca-parts">${l.zones.map((z,i)=>{const T=l.exam.tasks.find(t=>t.id===z.task);return `<button onclick="caOpen('${l.id}',${i+1})">${T&&l.exam.id!=='V'?`<b>${T.n}</b>`:''}<span>${LANG==='pl'?PL_UI[z.label]||z.label:z.label.replace(/^Part \d: /,'').replace(/^./,c=>c.toUpperCase())}</span></button>`;}).join('')}</div>`;}
function caRow(l){const E=l.exam,X=E.X,lock=typeof needsPremium==='function'&&needsPremium(l),r=C.lessons[l.id],bp=exBest(l.id),n=E.tasks.reduce((a,t)=>a+t.items.length,0);let note;
  if(E.mock){let s=null;try{s=JSON.parse(localStorage.getItem('exm::'+l.id)||'null');}catch(e){}const h=exLast(l.id);note=s&&s.ph==='run'?`⏸️ ${T2('In progress, time left','Rozpoczęty, zostało')}: ${Math.ceil(s.left/60)} min`:h&&h.p!=null?`${T2('Last result','Ostatni wynik')}: ${h.p}%`:`${X.min} min`;}
  else note=E.id==='W'?T2(`Texts: ${E.tasks.length}, with examples`,`Teksty: ${E.tasks.length}, z przykładami`):E.id==='S'?T2(`Parts: ${l.zones.length}, with sample answers`,`Części: ${l.zones.length}, z przykładowymi odpowiedziami`):E.id==='V'?T2(`${n} words and a quiz`,`Słówka: ${n}, i quiz`):`${T2('Parts','Części')}: ${new Set(E.tasks.map(t=>String(t.n)[0])).size} · ${T2('questions','pytania')}: ${n}`;
  return `<div class="ca-item"><button class="gc-row ${r&&r.done?'done':''}" onclick="openLesson('${l.id}')"><span class="gc-e">${l.emoji}</span><span class="gc-n"><b>${exTitle(l)}</b><small>${note}</small>${bp>=0&&!E.mock?exBar(bp):''}</span>${bp>=0?`<b class="ex-pct">${bp}%</b>`:''}${r&&r.done?`<span class="gc-coins" title="${r.stars}/3">${coinRow(r.stars,18)}</span>`:''}${lock?'<span class="lvl-pill">⭐ Premium</span>':''}</button>${E.mock||E.id==='V'||lock?'':caParts(l)}</div>`;}
function caPage(X){const run=caTimed(X).find(l=>{try{return JSON.parse(localStorage.getItem('exm::'+l.id)||'{}').ph==='run';}catch(e){return false;}}),nx=run||caPrac(X).find(l=>!lessonDone(l.id))||caTimed(X).find(l=>!lessonDone(l.id))||caPrac(X)[0];
  const tot=X.min.R+X.min.L+(X.min.W||0),rows=[['R',X.use?CA_NAME.RU:X.rw?CA_NAME.RW:CA_NAME.R,X.rw?[...X.tR,...caWriteEx(X)]:X.tR,X.min.R],['L',CA_NAME.L,X.tL,X.min.L]];if(X.tW&&!X.rw)rows.push(['W',CA_NAME.W,caWriteEx(X),X.min.W]);
  const lab=T=>`${T.n}. ${LANG==='pl'?PL_UI[T.label]||T.label:T.label}${T.wr?'':` <small>(${T.items.length})</small>`}`;
  return `<div class="crumbs"><a href="#" onclick="nav();return false;">🏠 ${T2('Home','Start')}</a><span>›</span><a href="#" onclick="nav('cambridge');return false;">📜 Cambridge</a><span>›</span><b class="tc-raw">${caTh(X)}</b></div>
  <div class="ex-hero"><div class="ex-hh"><span class="ex-ce">${X.e}</span><div><small>${T2('LEVEL','POZIOM')} ${X.show} · ${X.old}</small><h2 class="tc-raw">${caTh(X)}</h2></div></div>
   <p>${T2(`${caQs(X)} questions · the real exam takes about ${tot} minutes plus ${X.sp} minutes of speaking`,`Pytania: ${caQs(X)} · prawdziwy egzamin trwa około ${tot} minut i ${X.sp} minut rozmowy`)}</p>
   <button class="ex-next" onclick="openLesson('${nx.id}')"><span>${nx.emoji}</span><span><small>${run?T2('Continue your test','Dokończ test'):X.lessons.some(l=>lessonDone(l.id))?T2('Next step','Następny krok'):T2('Start here','Zacznij tutaj')}</small><b>${exTitle(nx)}</b></span><em aria-hidden="true">→</em></button></div>
  <section class="gc-group"><h3>🎯 ${T2('Practice part by part','Ćwiczenia część po części')}</h3><div class="ca-list">${caPrac(X).map(caRow).join('')}</div></section>
  <section class="gc-group"><h3>⏱️ ${T2('The same papers with a clock','Te same arkusze na czas')}</h3><p class="ca-sub">${T2('The questions are the same as in the practice above, so take these first if you want an honest result.','Pytania są te same co w ćwiczeniach powyżej. Jeśli chcesz sprawdzić się uczciwie, zacznij od tych testów.')}</p><div class="gc-list">${caTimed(X).map(caRow).join('')}</div></section>
  <section class="gc-group"><h3>📋 ${T2('What is in the exam?','Co jest na egzaminie?')}</h3><div class="panel ex-what"><div class="gc-tw"><table class="gc-t"><tr><th>${T2('Paper','Arkusz')}</th><th>${T2('Parts (questions)','Części (pytania)')}</th><th>${T2('Time','Czas')}</th></tr>${rows.map(([k,n,Ts,m])=>`<tr><td>${CA_ICO[k]} ${gcL(n)}</td><td>${Ts.map(lab).join('<br>')}</td><td><b>${m} min</b></td></tr>`).join('')}<tr><td>🗣️ ${gcL(CA_NAME.S)}</td><td>${X.src.S.map((d,i)=>`${i+1}. ${gcL(d.l).replace(/^(Part|Część) \d: /,'').replace(/^./,c=>c.toUpperCase())}`).join('<br>')}</td><td><b>${X.sp} min</b></td></tr></table></div>
   <p class="gc-src">${caNote()}</p></div></section>`;}
const caBanner=()=>`<button class="ca-banner" onclick="nav('cambridge')"><span>📜</span><span><b>${T2('Cambridge exams','Egzaminy Cambridge')}</b><small>${T2('Eight exams from A0 to C2: Starters, Key, Preliminary, First, Advanced…','Osiem egzaminów od A0 do C2: Starters, Key, Preliminary, First, Advanced…')}</small></span><em aria-hidden="true">→</em></button>`;
(function(){
  const _rc=renderCourse;renderCourse=function(){const m=VIEW&&/^cambridge(?:\/(.+))?$/.exec(VIEW.track||'');
    if(!m)return _rc.apply(this,arguments);
    if(typeof PT!=='undefined')PT=null;const X=m[1]&&CAMS[m[1]];if(m[1]&&!X)VIEW.track='cambridge';
    document.body.classList.remove('mh-on','biz','biz-page');document.body.classList.toggle('adult',!caKids());
    $('courseView').innerHTML=courseShell(testerBar()+`<div class="gc-page ex-page ca-page">${X?caPage(X):caHome()}</div>`);
    try{emojify($('courseView'));}catch(e){}try{if(LANG==='pl')applyLang($('courseView'));}catch(e){}};
  const _sn=sideNav;sideNav=function(){const h=_sn.apply(this,arguments),it=`<a href="#" class="sn-item ca-sn ${VIEW&&/^cambridge/.test(VIEW.track||'')?'on':''}" onclick="PT=null;nav('cambridge');return false;"><span>📜</span><b>Cambridge</b></a>`;
    const g=h.indexOf('ex-sn'),k=h.indexOf('</a>',g<0?0:g);return k<0?h:h.slice(0,k+4)+it+h.slice(k+4);};
  const _mt=mhMoreTiles;mhMoreTiles=function(){const t=_mt.apply(this,arguments);t.unshift(['📜','Cambridge',T2('Exams from A0 to C2','Egzaminy od A0 do C2'),"nav('cambridge')"]);return t;};
})();
