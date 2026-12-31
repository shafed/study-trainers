// CHROMIUM=... KATEX_DIST=... node tests/trainer-picker-browser.test.cjs
// The shared card picker: the same tiles, list, saved view and choice in every trainer that uses it.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),vendor=process.env.KATEX_DIST;
assert.ok(vendor&&fs.existsSync(path.join(vendor,'katex.min.js')),'Provide pinned KATEX_DIST');
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1),prefix='shared/vendor/katex-0.16.9/';
 const file=rel.startsWith(prefix)?path.join(vendor,rel.slice(prefix.length)):path.join(root,rel.endsWith('/')?rel+'index.html':rel);
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',MIME[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
const PAGES=[
 {page:'java/',view:'study-compact-view-java-v1',saved:{'asds-credit-2026-v1':'{"0":"known","1":"review"}'},open:'#recallMode',box:'#numbers',fold:'#recall-picker',topics:7,cards:30,
  marks:[['1','✓','3','Самостоятельно'],['2','↻','1','Повторить'],['3','','0','Не проверено']]},
 {page:'scilab/',view:'study-compact-view-scilab-v1',saved:{},open:'#scilab-tabs button',box:'#thgrid',fold:'#th-picker',topics:3,cards:10,grade:'#thcard [data-assessment-grade="1"]',
  marks:[['В1','◐','2','С подсказкой'],['В3','','0','Не проверено']]}
];
(async()=>{let b;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 for(const spec of PAGES){
  const context=await b.newContext({viewport:{width:1000,height:900}}),p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await p.addInitScript(saved=>{if(!localStorage.length)for(const [k,v] of Object.entries(saved))localStorage.setItem(k,v)},spec.saved);
  await p.goto('http://127.0.0.1:'+server.address().port+'/'+spec.page,{waitUntil:'domcontentloaded'});
  const ready=()=>p.waitForFunction(()=>window.TrainerView?.ready===true),box=p.locator(spec.box),cards=box.locator('button'),fold=p.locator(spec.fold),toggle=p.locator(`[aria-controls="${spec.fold.slice(1)}"]`);
  await ready();await p.locator(spec.open).first().click();if(spec.grade)await p.locator(spec.grade).click();
  const card=id=>box.locator('button',{has:p.locator('span:first-child',{hasText:new RegExp('^'+id+'$')})});
  // Tiles: every topic with its cards, marks and names for a screen reader.
  assert.equal(await toggle.innerText(),'Свернуть');assert.equal(await box.locator('.trainer-topic h3').count(),spec.topics);assert.equal(await cards.count(),spec.cards);
  for(const [id,icon,mark,label] of spec.marks){
   assert.equal(await card(id).locator('.picker-status').innerText(),icon);assert.equal(await card(id).getAttribute('data-progress-mark'),mark);
   assert.match(await card(id).getAttribute('aria-label'),new RegExp('^'+id+' · .+ · '+label+'$'));
  }
  assert.equal(await box.locator('.study-picker-title').count(),0);
  // A choice marks its card, and the opened card gets the focus.
  await cards.nth(4).click();assert.equal(await box.locator('[aria-current="true"]').count(),1);assert.equal(await cards.nth(4).getAttribute('aria-current'),'true');
  assert.equal(await p.evaluate(()=>document.activeElement.tagName),'ARTICLE');
  // The list view is remembered and folds after a choice.
  await toggle.click();assert.equal(await p.evaluate(k=>localStorage.getItem(k),spec.view),'yes');assert.equal(await fold.evaluate(n=>n.open),false);
  await p.reload({waitUntil:'domcontentloaded'});await ready();assert.equal(await toggle.innerText(),'Развернуть');assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await fold.evaluate(n=>{n.open=true});assert.equal(await box.locator('.study-picker-title').count(),spec.cards);
  await cards.nth(2).click();assert.equal(await fold.evaluate(n=>n.open),false);assert.equal(await cards.nth(2).getAttribute('aria-current'),'true');
  await toggle.click();assert.equal(await p.evaluate(k=>localStorage.getItem(k),spec.view),'no');assert.equal(await box.locator('.study-picker-title').count(),0);
  if(spec.page==='java/'){await p.locator('#weak').click();assert.deepEqual(await box.locator('.trainer-topic h3').allInnerTexts(),['Списки, стек, дек и очередь'],'topics without cards are not shown')}
  assert.deepEqual(errors,[]);await context.close();
 }
 console.log('shared card picker browser PASS');
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
