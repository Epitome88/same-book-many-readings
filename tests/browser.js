// Browser tests for the built website. Serve the repo root first:
//   python3 -m http.server 8765 &   then   node tests/browser.js http://localhost:8765/
// Set CHROME_PATH to use a particular Chromium; otherwise Playwright's own browser is used.
const {chromium,devices}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path');
const BASE=process.argv[2]||'http://localhost:8765/';
const TABS=["compare","churches","passages","find","lineage","life","angels","saints","books","jewish","catechism","notes"];
let failures=0;
const ok=(cond,msg)=>{console.log((cond?'  ok   ':'  FAIL ')+msg);if(!cond)failures++};
async function ctx(b,opts={}){
  const c=await b.newContext(opts);
  await c.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort()); // tests shouldn't depend on Google Fonts
  return c;
}
function watch(p){const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_|net::/.test(m.text()))errs.push(m.text())});return errs}

(async()=>{
const b=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});

console.log('Layout on phone and desktop, light and dark, both Bibles');
for(const ver of ['dr','kjv'])for(const [dev,dark] of [['iPhone 13',false],['iPhone 13',true],['Desktop Chrome',false]]){
  const c=await ctx(b,{...devices[dev],colorScheme:dark?'dark':'light'});
  await c.addInitScript(v=>{try{localStorage.setItem('bibleVersion',v)}catch(e){}},ver);
  const p=await c.newPage();const errs=watch(p);
  await p.goto(BASE);await p.waitForFunction(()=>typeof BIBLE!=="undefined"&&BIBLE,null,{timeout:20000});
  const wide=[];
  for(const t of TABS){
    await p.evaluate(t=>document.querySelector(`.tab[data-tab="${t}"]`).click(),t);await p.waitForTimeout(120);
    if(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1))wide.push(t);
  }
  ok(!errs.length&&!wide.length,`${ver} ${dev}${dark?' dark':''}`+(errs.length?` errors: ${errs.join('; ')}`:'')+(wide.length?` sideways scroll on: ${wide.join(', ')}`:''));
  await c.close();
}

console.log('Verse comparisons');
{const c=await ctx(b);const p=await c.newPage();const errs=watch(p);
  await p.goto(BASE+'#passages');await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>({cards:document.querySelectorAll('#passageList article.passage').length,saved:P.length,
    links:[...document.querySelectorAll('#passageList .srcline a')].map(a=>[a.href,a.rel,a.target])}));
  ok(r.cards===r.saved&&r.cards>0,`all ${r.saved} saved passages show`);
  ok(r.links.length>0&&r.links.every(([h,rel,t])=>h.startsWith('https://')&&rel==='noopener noreferrer'&&t==='_blank'),`${r.links.length} source links are https and open safely in a new tab`);
  const t=await p.evaluate(()=>({name:document.querySelector('#today .tdname').textContent,href:document.querySelector('#today .tdlink a').href,
    fq:[...document.querySelectorAll('#passageList article.passage')].find(a=>a.querySelector('.ref').textContent.startsWith('Matthew 26:26')).querySelectorAll('.fathers .fq').length}));
  ok(t.name.length>3&&/^https:\/\/bible\.usccb\.org\/bible\/readings\/\d{6}\.cfm$/.test(t.href),`today's Mass readings card: ${t.name}`);
  ok(t.fq===2,'early Christian writers show on Matthew 26:26');
  ok(await p.evaluate(()=>!!document.querySelector('#passageList a[href="#jewish/four-cups"]')),'Matthew 26:26 links to the Four Cups study');
  ok(!errs.length,'no errors'+(errs.length?': '+errs.join('; '):''));await c.close();}

console.log('Life of Christ');
{const c=await ctx(b);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(BASE+'#life');await p.waitForTimeout(900);
  const n=await p.evaluate(()=>({ev:document.querySelectorAll('#lifeLine .lcev').length,want:LIFE.phases.reduce((n,p)=>n+p.events.length,0),ph:document.querySelectorAll('#lifeLine .lcphase').length,wph:LIFE.phases.length}));
  ok(n.ev===n.want&&n.ev>50&&n.ph===n.wph,`${n.ev} events in ${n.ph} parts on the timeline`);
  await p.click('#life-annunciation summary');await p.waitForTimeout(300);
  ok(/Gabriel/.test(await p.textContent('#life-annunciation .acctbody')),'a passage under an event opens with its text');
  const x0=await p.evaluate(()=>document.getElementById('lifeLine').scrollLeft);
  await p.click('#lifePhases .chip:last-child');await p.waitForTimeout(900);
  ok(await p.evaluate(()=>document.getElementById('lifeLine').scrollLeft)>x0+1000,'a part button scrolls the timeline to it');
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'the page itself does not scroll sideways');
  // the map follows the timeline, the slider, and Play
  ok(await p.evaluate(()=>document.querySelectorAll('#lmSvg .lmlake').length>=2&&!!document.querySelector('#lmSvg .lmriver')),'the map draws the Sea of Galilee, the Dead Sea and the Jordan');
  await p.evaluate(()=>lifeGo('transfiguration',true));await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>LMAP.steps[LMAP.cur].ev.id==='transfiguration'&&/Transfiguration/.test(document.getElementById('lmNow').textContent)),'scrolling the timeline moves the map to that event');
  await p.evaluate(()=>{const r=document.getElementById('lmTime');r.value=LMAP.steps.findIndex(s=>s.ev.id==='bartimaeus');r.dispatchEvent(new Event('input'))});await p.waitForTimeout(1600);
  ok(await p.evaluate(()=>/Jericho/.test(document.getElementById('lmNow').textContent)),'the time slider moves the marker to Jericho for Bartimaeus');
  ok(await p.evaluate(()=>{const b=document.getElementById('lifeLine'),e=document.getElementById('life-bartimaeus');const d=e.getBoundingClientRect().left-b.getBoundingClientRect().left;return d>-5&&d<b.clientWidth/2}),'the slider scrolls the timeline to the same event');
  const legs=await p.evaluate(()=>[...document.querySelectorAll('#lmSvg .lmseg')].filter(e=>e.style.display!=='none').length);
  ok(legs>10,`${legs} legs of the route are drawn so far`);
  const c0=await p.evaluate(()=>LMAP.cur);await p.click('#lmPlay');await p.waitForTimeout(3000);await p.click('#lmPlay');
  ok(await p.evaluate(()=>LMAP.cur)>c0,'Play moves forward through time');
  ok(!errs.length,'no errors'+(errs.length?': '+errs.join('; '):''));await c.close();}

console.log('Catechism');
{const c=await ctx(b);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(BASE+'#catechism/1324');await p.waitForTimeout(900);
  ok(!(await p.evaluate(()=>document.getElementById('catechism').hidden)),'#catechism/1324 opens the Catechism tab');
  const href=await p.evaluate(()=>{const a=document.querySelector('#cccOut a.btn');return a&&a.href});
  ok(href==='https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3.html','paragraph 1324 links to the Eucharist article on vatican.va');
  await p.fill('#cccNum','12');await p.click('#cccForm button');await p.waitForTimeout(200);
  ok(await p.evaluate(()=>/usccb\.org\/catechism\/prologue/.test(document.querySelector('#cccOut a.btn').href)&&location.hash==='#catechism/12'),'a Prologue paragraph links to the USCCB Prologue and updates the address');
  ok(await p.evaluate(()=>document.querySelectorAll('#cccTree details').length>=35),'the outline lists the parts, sections, chapters and articles');
  ok(await p.evaluate(()=>document.querySelectorAll('#cccUses li').length>30),'the tab lists where the app cites the Catechism');
  await p.goto(BASE+'#Genesis-3-15');await p.waitForTimeout(900);
  ok(await p.evaluate(()=>[...document.querySelectorAll('.srcline a')].some(a=>a.href==='https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_one/article_1.html'&&/410/.test(a.textContent))),'Catechism paragraph numbers in a passage\'s sources link to the right article');
  ok(!errs.length,'no errors'+(errs.length?': '+errs.join('; '):''));await c.close();}

console.log('Links to a view');
{const c=await ctx(b);
  for(const [h,check] of [['#John-3-16',"fBook.value==='John'&&fCh.value==='3'&&fVs.value==='16'"],['#1-Corinthians-13-8',"fBook.value==='1 Corinthians'"],
      ['#saints/francis',"sCur&&sCur.id==='francis'"],['#compare/salvation',"topic==='salvation'"],['#lineage/peter',"document.querySelector('#lineage .chip[aria-selected=true]').dataset.ap==='peter'"],
      ['#find/Melchizedek',"q2.value==='Melchizedek'"],['#notes',"!document.getElementById('notes').hidden"],['#life/supper',"!document.getElementById('life').hidden&&(()=>{const b=document.getElementById('lifeLine'),e=document.getElementById('life-supper');const d=e.getBoundingClientRect().left-b.getBoundingClientRect().left;return d>-5&&d<b.clientWidth/2})()"],['#study/four-cups',"!document.getElementById('jewish').hidden&&!!document.getElementById('study-four-cups')"],['#jewish/feasts',"jewCur==='feasts'&&!document.getElementById('jewish').hidden&&document.getElementById('passages').hidden&&document.querySelectorAll('#jewBody .jitem').length>5"],['#jewish/four-cups',"document.getElementById('study-four-cups').querySelectorAll('a.vref').length>=10"]]){
    const p=await c.newPage();await p.goto(BASE+h);await p.waitForTimeout(700);
    ok(await p.evaluate(check),`${h} opens the right view`);await p.close();
  }
  const p=await c.newPage();await p.goto(BASE);await p.waitForTimeout(700);
  ok(await p.evaluate(()=>location.hash)==='','a plain visit keeps a plain address');
  await p.click('[data-tab=saints]');await p.evaluate(()=>openSaint(SAINTS.find(s=>s.id==='andrew')));
  ok(await p.evaluate(()=>location.hash)==='#saints/andrew','the address follows navigation');
  await c.close();}

console.log('Notes backup and restore');
{const c=await ctx(b,{acceptDownloads:true});const p=await c.newPage();const errs=watch(p);p.on('dialog',d=>d.accept());
  await p.goto(BASE);await p.evaluate(()=>{localStorage.setItem('mr-notes-v1',JSON.stringify([{id:'a1',title:'Grace',ref:'Romans 3:28',body:'faith',created:1000,updated:2000}]))});
  await p.reload();await p.waitForTimeout(1200);await p.click('[data-tab=notes]');
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#nExport')]);
  const j=JSON.parse(fs.readFileSync(await d.path(),'utf8'));ok(j.notes.length===1&&j.notes[0].ref==='Romans 3:28','backup file holds the note');
  const f=path.join(os.tmpdir(),'sbmr-notes-test.json');
  fs.writeFileSync(f,JSON.stringify({app:'same-book-many-readings',notes:[{id:'a1',title:'Grace (edited)',ref:'Romans 3:28',body:'x',created:1000,updated:3000},{id:'<x>',title:'<img src=x onerror=alert(1)>',ref:'John 3:16',body:'b',created:5,updated:6},42]}));
  await p.setInputFiles('#nImport',f);await p.waitForTimeout(400);
  await p.setInputFiles('#nImport',f);await p.waitForTimeout(400);
  const titles=await p.$$eval('#nList .nmain b',x=>x.map(e=>e.textContent));
  ok(titles.length===2,'restoring twice adds no duplicates');
  ok(await p.$$eval('#nList img',x=>x.length)===0,'restored text is never treated as code');
  fs.writeFileSync(f,'not a backup');await p.setInputFiles('#nImport',f);await p.waitForTimeout(300);
  ok(/isn't a notes backup/.test(await p.textContent('#nIoMsg')),'a bad file is rejected with a clear message');
  ok(!errs.length,'no errors'+(errs.length?': '+errs.join('; '):''));await c.close();}

console.log('Offline');
{const c=await ctx(b);const p=await c.newPage();
  await p.goto(BASE);await p.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller,null,{timeout:20000}).catch(()=>{});
  await p.waitForFunction(()=>typeof BIBLE!=="undefined"&&BIBLE,null,{timeout:20000});await p.waitForTimeout(500);
  await c.setOffline(true);await p.reload();
  const t=await p.waitForFunction(()=>typeof BIBLE!=="undefined"&&BIBLE&&getVerse("John",3,16),null,{timeout:15000}).then(()=>true).catch(()=>false);
  ok(t,'the page and Bible text open with no connection after one visit');await c.close();}

await b.close();
console.log(failures?`\n${failures} test(s) failed`:'\nAll browser tests passed');process.exit(failures?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
