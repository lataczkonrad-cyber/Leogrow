/* Lists the English words in stories, chats and lesson readings that the tap-a-word dictionary can't explain yet.
   Usage: node tools/dict_check.js [words.json]   (words.json: {o:{word:[pl]}, rd:[[lesson id, reading json]]} dumped from the built app) */
const fs=require('fs'),path=require('path'),S=path.join(__dirname,'../src');
const idx=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])):{o:{},rd:[]};
const raw=fs.existsSync(S+'/dict_data.js')?fs.readFileSync(S+'/dict_data.js','utf8'):'const DICT_RAW=``;';
const src=fs.readFileSync(S+'/dict.js','utf8').split('/* ---------- the page side')[0];
const WORD_IDX={en:Object.fromEntries(Object.entries(idx.o).map(([k,v])=>[k,{en:k,pl:v[0]}]))};
const D=new Function('WORD_IDX',raw+'\n'+src+';return {DICT_NAMES,dcLook,dcNorm,DICT,dcForms};')(WORD_IDX);
const get=(f,n)=>new Function(fs.readFileSync(S+'/'+f,'utf8')+';return '+n)();
const T=[];get('stories_data.js','STORIES').forEach(s=>T.push(['s:'+s.id,[s.t,...s.p].join(' ')]));
get('chats_data.js','CHATS').forEach(c=>T.push(['c:'+c.id,[c.t,c.z,...c.s.flatMap(x=>[x.m,x.r])].join(' ')]));
if(process.argv[3]!=='own')idx.rd.forEach(([id,j])=>{const z=JSON.parse(j);T.push(['r:'+id,(z.title+' '+z.paras.join(' ')).replace(/<b>[A-Z][^<]{0,20}:<\/b>/g,' ')]);});
const miss={},src1={},der={};T.forEach(([id,t])=>(t.replace(/<[^>]+>/g,' ').match(/[A-Za-zÀ-ž][A-Za-zÀ-ž'’-]*/g)||[]).forEach(w=>{const n=D.dcNorm(w);if(!n||n.length<2||D.DICT_NAMES.has(n.replace(/'s$/,'')))return;const d=D.dcLook(n);if(d&&d.en!==n)der[n]=d.en;
  if(D.dcLook(n)||n.includes('-')&&n.split('-').every(x=>D.dcLook(x)))return;const cap=/^[A-Z]/.test(w);miss[n]=miss[n]||{n:0,low:0};miss[n].n++;if(!cap)miss[n].low++;src1[n]=src1[n]||id;}));
const L=Object.keys(miss).sort();console.log(L.length+' unknown');console.log(L.map(w=>(miss[w].low?'':'^')+w).join(' '));
if(process.argv.includes('--forms'))console.log(Object.entries(der).map(x=>x.join('>')).sort().join(' '));
