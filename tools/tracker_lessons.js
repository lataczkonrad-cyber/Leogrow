/* Makes site/tracker/lessons.json: the name and section of every lesson, for the accounts tracker.
   Run after building the site when lessons were added:  node tools/tracker_lessons.js
   (A lesson missing from the file is still counted; the tracker just shows its id.) */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const site=path.join(__dirname,'..','site');
(async()=>{
  const srv=http.createServer((q,r)=>{const f=path.join(site,decodeURIComponent(q.url.split('?')[0]));
    if(!f.startsWith(site)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}
    r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(0);
  const b=await chromium.launch(),p=await b.newPage();
  await p.route(u=>u.hostname!=='localhost',r=>r.abort());
  await p.goto(`http://localhost:${srv.address().port}/lingrow-academy.html`,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>typeof ALL_LESSONS!=='undefined'&&ALL_LESSONS.length>0);
  const out=await p.evaluate(()=>{
    LANG='en';try{exNames();}catch(e){}
    const o={},clean=s=>String(s||'').replace(/<[^>]*>/g,'').trim();
    const add=(l,g)=>{if(l&&l.id&&!o[l.id])o[l.id]=[clean(l.title),g];};
    BONUS_LESSONS.forEach(l=>add(l,'Bonus lessons'));
    ALL_LESSONS.forEach(l=>{const u=l.unit||{};if(u.extra)return add(l,'Bonus lessons');
      add(l,(u.track==='kids'?'Kids ':'Teens & Adults ')+u.level);});
    BZ_LESSONS.forEach(l=>add(l,'Business '+((l.unit&&l.unit.level)||'')));
    GC_TOPICS.forEach(t=>add(t.l,'Grammar'));
    Object.values(EX_BY).forEach(l=>add(l,'Exams'));
    return o;});
  const f=path.join(site,'tracker','lessons.json');fs.writeFileSync(f,JSON.stringify(out));
  const n={};Object.values(out).forEach(([t,g])=>n[g]=(n[g]||0)+1);console.log(Object.keys(out).length,n);
  await b.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1);});
