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
  marks:[['В1','◐','2','С подсказкой'],['В3','','0','Не проверено']]},
 {page:'matan/',view:'study-compact-view-matan-v1',saved:{},open:'[data-tab="theory"]',box:'#theorymap',fold:'#th-picker',topics:4,cards:34,grade:'#thcard [data-assessment-grade="1"]',
  marks:[['Ф1','◐','2','С подсказкой'],['Ф24','','0','Доказательство больше не требуется · Не проверено']],badge:['Ф24','•'],search:'Коши',
  tasks:{open:'[data-tab="practice"]',box:'#pmap',cards:66,badges:['A1','B1','C1','D1','E1','F1','G1','H1','I1']}},
 {page:'diffeq/',view:'study-compact-view-diffeq-v1',saved:{},open:'#du-theory-tab',box:'#tgrid',fold:'#du-th-picker',topics:5,cards:20,grade:'#prob3 [data-assessment-grade="1"]',
  marks:[['К1','◐','2','Ключевой результат · С подсказкой'],['К2','','0','Не проверено']],badge:['К1','★'],search:'Коши',
  tasks:{open:'#du-practice-tab',box:'#tasks1',cards:9,badges:['A1','B1'],notes:2}},
 // The bank's own id in data-card differs from the number on the card.
 {page:'electrical/',view:'study-compact-view-electrical-v1',saved:{},open:'[data-tab="practice"]',box:'#tiles',fold:'#electrical-picker',topics:25,cards:96,opened:'#task',grade:'#task [data-assessment-grade="1"]',
  marks:[['52','◐','2','С подсказкой','№1'],['7','','0','Не проверено','№2']]},
 {page:'mots/',view:'study-compact-view-mots-v1',saved:{},open:'#mots-tab-theory',box:'#pick',fold:'#card-picker',topics:6,cards:36,opened:'#view',grade:'#view [data-assessment-grade="2"]',counts:['1 / 8','0 / 7'],
  marks:[['Э1','✓','3','Самостоятельно','№1'],['Э2','','0','Не проверено','№2']],oldView:['mots-compact-view-v1','1']}
];
(async()=>{let b;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 for(const spec of PAGES){
  const context=await b.newContext({viewport:{width:1000,height:900}}),p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await p.addInitScript(saved=>{if(!localStorage.length)for(const [k,v] of Object.entries(saved))localStorage.setItem(k,v)},spec.saved);
  await p.goto('http://127.0.0.1:'+server.address().port+'/'+spec.page,{waitUntil:'domcontentloaded'});
  const ready=()=>p.waitForFunction(()=>window.TrainerView?.ready===true),box=p.locator(spec.box),cards=box.locator('button'),fold=p.locator(spec.fold),toggle=p.locator(`[aria-controls~="${spec.fold.slice(1)}"]`);
  await ready();await p.locator(spec.open).first().click();if(spec.grade)await p.locator(spec.grade).click();
  const focused=()=>p.evaluate(opened=>document.activeElement.matches(opened),spec.opened||'article');
  const card=id=>box.locator(`[data-card="${id}"]`);
  // Tiles: every topic with its cards, marks and names for a screen reader.
  assert.equal(await toggle.innerText(),'Свернуть');assert.equal(await box.locator('.trainer-topic h3').count(),spec.topics);assert.equal(await cards.count(),spec.cards);
  for(const [id,icon,mark,label,number=id] of spec.marks){
   assert.equal(await card(id).locator('.picker-status').innerText(),icon);assert.equal(await card(id).getAttribute('data-progress-mark'),mark);
   assert.match(await card(id).getAttribute('aria-label'),new RegExp('^'+number+' · .+ · '+label+'$'));
  }
  if(spec.counts)assert.deepEqual((await box.locator('.trainer-topic h3 small').allInnerTexts()).slice(0,spec.counts.length),spec.counts);
  if(spec.badge)assert.equal(await card(spec.badge[0]).locator('small').innerText(),spec.badge[1]);
  assert.equal(await box.locator('.study-picker-title').count(),0);
  // A choice marks its card, and the opened card gets the focus.
  await cards.nth(4).click();assert.equal(await box.locator('[aria-current="true"]').count(),1);assert.equal(await cards.nth(4).getAttribute('aria-current'),'true');
  assert.ok(await focused());
  // The list view is remembered and folds after a choice.
  await toggle.click();assert.equal(await p.evaluate(k=>localStorage.getItem(k),spec.view),'yes');assert.equal(await fold.evaluate(n=>n.open),false);
  await p.reload({waitUntil:'domcontentloaded'});await ready();assert.equal(await toggle.innerText(),'Развернуть');assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await fold.evaluate(n=>{n.open=true});assert.equal(await box.locator('.study-picker-title').count(),spec.cards);
  // One look of a row on every page: the current card has a bar, a graded one is tinted.
  assert.match(await box.locator('[aria-current="true"]').evaluate(n=>getComputedStyle(n).boxShadow),/4px 0px 0px 0px inset/);
  assert.notEqual(await card(spec.marks[0][0]).evaluate(n=>getComputedStyle(n).backgroundColor),await box.locator('[data-progress-mark="0"]:not([aria-current="true"])').first().evaluate(n=>getComputedStyle(n).backgroundColor));
  await cards.nth(2).click();assert.equal(await fold.evaluate(n=>n.open),false);assert.equal(await cards.nth(2).getAttribute('aria-current'),'true');
  // A list opens at the current card, and a list with its own filter opens at the filter.
  await cards.last().evaluate(n=>n.click());await fold.evaluate(n=>{n.open=true});
  await p.waitForFunction(([fold,box])=>{
   const body=document.querySelector(fold+' .picker-body'),frame=body.getBoundingClientRect(),row=document.querySelector(box+' [aria-current="true"]').getBoundingClientRect();
   return body.querySelector('input,select')?body.scrollTop===0:row.height>0&&row.top>=frame.top-1&&row.bottom<=frame.bottom+1;
  },[spec.fold,spec.box]);
  await toggle.click();assert.equal(await p.evaluate(k=>localStorage.getItem(k),spec.view),'no');assert.equal(await box.locator('.study-picker-title').count(),0);
  // Tiles have nothing to open the fold with, so it does not stay closed.
  await fold.evaluate(n=>{n.open=false});await p.waitForFunction(q=>document.querySelector(q).open,spec.fold);
  if(spec.search){
   // A search lists what it has found in either view; Enter opens the first card and Escape returns the topics.
   const input=p.locator('#thsearch');await input.fill(spec.search);const found=await cards.count();
   assert.ok(found>1&&found<spec.cards);assert.equal(await p.locator('#thsearch-status').innerText(),'Найдено: '+found);
   assert.equal(await box.locator('.trainer-topic').count(),0);assert.equal(await box.locator('.study-picker-title').count(),found);
   const first=await cards.first().getAttribute('data-card');await input.press('Enter');assert.equal(await card(first).getAttribute('aria-current'),'true');assert.ok(await focused());
   // Typed with the list folded, a search opens it at the best match.
   if(await fold.evaluate(n=>!n.querySelector('#thsearch'))){
    await toggle.click();await fold.evaluate(n=>{n.open=true;n.querySelector('.picker-body').scrollTop=9999;n.open=false});await input.evaluate(n=>{n.value='е';n.dispatchEvent(new Event('input',{bubbles:true}))});
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));assert.equal(await fold.evaluate(n=>n.open&&n.querySelector('.picker-body').scrollTop),0);await toggle.click();
   }
   await input.fill('щщщ');assert.equal(await cards.count(),0);assert.equal(await p.locator('#thsearch-status').innerText(),'Ничего не найдено');
   await input.press('Escape');assert.equal(await box.locator('.trainer-topic').count(),spec.topics);assert.equal(await p.locator('#thsearch-status').innerText(),'');
  }
  if(spec.tasks){
   // Worked examples are marked next to the number, and one button switches the view of every picker of the page.
   await p.locator(spec.tasks.open).click();const tasks=p.locator(spec.tasks.box);assert.equal(await tasks.locator('button').count(),spec.tasks.cards);
   assert.deepEqual(await tasks.locator('button:has(small)').evaluateAll(nodes=>nodes.map(n=>n.dataset.card)),spec.tasks.badges);
   assert.equal(await tasks.locator('.trainer-topic-note').count(),spec.tasks.notes||0);
   await toggle.click();assert.equal(await tasks.evaluate(n=>n.closest('details').open),false);assert.equal(await fold.evaluate(n=>n.open),false);assert.equal(await tasks.locator('.study-picker-title').count(),spec.tasks.cards);
  }
  if(spec.oldView){
   // The view chosen before the shared picker is kept.
   await p.evaluate(([view,key,value])=>{localStorage.removeItem(view);localStorage.setItem(key,value)},[spec.view,...spec.oldView]);
   await p.reload({waitUntil:'domcontentloaded'});await ready();assert.equal(await toggle.innerText(),'Развернуть');assert.equal(await p.evaluate(k=>localStorage.getItem(k),spec.view),'yes');
  }
  if(spec.page==='java/'){await p.locator('#weak').click();assert.deepEqual(await box.locator('.trainer-topic h3').allInnerTexts(),['Списки, стек, дек и очередь'],'topics without cards are not shown')}
  assert.deepEqual(errors,[]);await context.close();
 }
 console.log('shared card picker browser PASS');
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
