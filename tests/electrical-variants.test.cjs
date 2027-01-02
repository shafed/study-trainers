// Real-browser regression. Requires playwright and Katex dist (KATEX_DIST optional).
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const root = process.env.TRAINER_ROOT ? path.resolve(process.env.TRAINER_ROOT) : path.resolve(__dirname, '..');
const mime = f => ({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.pdf':'application/pdf'}[path.extname(f)] || 'application/octet-stream');
const server = http.createServer((req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  let file = path.resolve(root, pathname.replace(/^\/study-trainers\/session\//,''));
  if (pathname.endsWith('/')) file = path.join(file,'index.html');
  if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':mime(file),'cache-control':'no-store'});res.end(fs.readFileSync(file));
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base=`http://127.0.0.1:${server.address().port}/study-trainers/session/electrical/`;
  const expectedOrder=[52,7,13,20,1,30,36,77,78,79,90,91,80,81,93,82,94,83,84,92,85,95,86,96,87,88,89,53,75,76,54,55,56,8,59,60,9,10,11,12,14,61,62,15,16,17,18,19,63,64,21,22,23,24,2,57,58,3,4,5,6,31,67,68,32,33,34,35,37,69,70,38,39,40,25,26,65,66,27,28,29,41,42,71,72,43,44,45,46,47,48,73,74,49,50,51];
  const n=id=>expectedOrder.indexOf(Number(id))+1,ncode=ids=>ids.map(id=>'N'+n(id)).join('-');
  let browser;
  try {
    browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
    const page=await browser.newPage({viewport:{width:390,height:850}}),errors=[],requests=[];
    page.on('pageerror',err=>errors.push(err.message));page.on('request',req=>requests.push(req.url()));
    await page.route('**/*',async r=>{
      const u=new URL(r.request().url());
      if(u.hostname==='127.0.0.1'&&u.pathname.includes('/shared/vendor/katex-0.16.9/')&&process.env.KATEX_DIST){
        const f=path.join(process.env.KATEX_DIST,u.pathname.split('/shared/vendor/katex-0.16.9/')[1]);
        if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f,contentType:mime(f)});
      }
      if(u.hostname==='127.0.0.1')return r.continue();
      return r.abort();
    });
    const history=()=>page.evaluate(()=>TrainerVariants.create({slug:'electrical',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state);
    const progress=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ee-exam-trainer-v1')||'{}'));
    const openFold=async fold=>{if(!await fold.evaluate(n=>n.open))await fold.locator('summary').first().click()};
    const ids=()=>page.locator('#mockbody .ticket-card').evaluateAll(nodes=>nodes.map(n=>n.id.slice(6)));
    const code=page.locator('#ticket-code-disclosure');
    const setCode=async value=>{if(!await code.evaluate(e=>e.open))await code.locator('summary').click();await page.locator('#ticket-code').fill(value);await page.locator('#ticket-code').press('Enter')};
    await page.goto(base+'?ticket=1-59');await page.locator('#mockbody .ticket-card').first().waitFor();
    assert.deepEqual(await ids(),['1','59']);
    assert.deepEqual(await page.locator('#ee-tabs .tab').evaluateAll(nodes=>nodes.map(n=>n.firstChild.textContent.trim())),['Задачи','Варианты','Шпаргалка','Разбор задач']);
    assert.deepEqual(await page.locator('#ee-tabs [role=tab]').evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('aria-controls'),document.getElementById(n.getAttribute('aria-controls')).getAttribute('aria-labelledby')])),[['practice','ee-tab-practice'],['mock','ee-tab-mock'],['ref','ee-tab-ref'],['examples','ee-tab-examples']]);
    assert.ok(await page.evaluate(()=>typeof TrainerGradeStore.create==='function'&&typeof TrainerSession.create==='function'&&typeof katex.renderToString==='function'));
    assert.ok(requests.some(url=>url.includes('/shared/vendor/katex-0.16.9/katex.min.js')));
    assert.ok(!requests.some(url=>/katex/i.test(url)&&new URL(url).hostname!=='127.0.0.1'));
    assert.equal(await page.locator('#finishMock').count(),1);assert.equal(await page.locator('#mockbody #finishMock').count(),0);
    assert.deepEqual(await page.locator('#mcard-1 [data-ticket-grade]').allTextContents(),['Повторить','С подсказкой','Самостоятельно']);assert.equal(await code.evaluate(e=>e.open),false);assert.match(await page.locator('#answer-precision').innerText(),/3 знаков после запятой/);assert.match(await page.locator('#answer-precision').innerText(),/1%.*0,001/);assert.equal(await page.locator('#answer-precision').isVisible(),true);assert.equal(await page.locator('#ticket-code').inputValue(),ncode([1,59]));assert.equal((await history()).active.code,'1-59');assert.equal(await page.evaluate(()=>Object.isFrozen(window.ElectricalDisplayOrder)),true);assert.deepEqual(await page.evaluate(()=>window.ElectricalDisplayOrder),expectedOrder);
    const timer=page.locator('#ticket-timer-toggle'),clock=page.locator('#clock');
    assert.equal(await timer.textContent(),'Запустить таймер');assert.equal(await clock.textContent(),'Таймер не запущен');await page.waitForTimeout(1100);assert.equal(await clock.textContent(),'Таймер не запущен');assert.equal((await history()).active.timerStarted,false);
    await timer.click();assert.equal(await timer.textContent(),'Пауза');await page.waitForTimeout(1200);await timer.click();assert.equal(await timer.textContent(),'Продолжить таймер');assert.match(await clock.textContent(),/пауза/);const elapsed=(await history()).active.timerElapsedMs;assert.ok(elapsed>=1000);await page.waitForTimeout(1100);assert.equal((await history()).active.timerElapsedMs,elapsed);
    await timer.click();await page.waitForTimeout(1200);await page.reload();await page.locator('#mcard-59').waitFor();assert.equal(await timer.textContent(),'Продолжить таймер');assert.match(await clock.textContent(),/пауза/);const resumedElapsed=(await history()).active.timerElapsedMs;assert.ok(resumedElapsed>=elapsed+1000);await page.waitForTimeout(1100);assert.equal((await history()).active.timerElapsedMs,resumedElapsed);
    await timer.click();await page.waitForTimeout(1100);await page.locator('[data-tab=practice]').click();await page.locator('[data-tab=mock]').click();assert.equal(await timer.textContent(),'Продолжить таймер');assert.match(await clock.textContent(),/пауза/);
    assert.equal(await page.locator('#ticket-code').isVisible(),false);assert.equal(await page.locator('#ticket-source-only').isChecked(),true);assert.equal(await page.locator('#ticket-source-only').isVisible(),true);assert.equal((await history()).completed.length,0);assert.deepEqual(await progress(),{});
    const first=page.locator('#mcard-1');assert.equal(await first.locator('.ticket-answer').first().evaluate(e=>e.open),false);
    assert.equal(await page.locator('#finishMock').isEnabled(),false);
    const fields=first.locator('.fields input');for(const [i,v] of ['8.5','-2.1666666667','0.75','1.4166666667'].entries())await fields.nth(i).fill(v);
    await first.locator('[data-ticket-check]').click();assert.equal((await history()).active.results['p:1'].grade,2);assert.equal((await progress())['1'],'ok');
    // Real journal entry is available on the same canonical task, no extra scope.
    assert.equal(await first.locator('.ticket-journal').evaluate(n=>n.open),false);await first.locator('.ticket-journal>summary').click();await first.locator('.trainer-journal textarea').fill('Контрольный тест: знак тока');await first.locator('[data-act=note-save]').click();
    await first.locator('.trainer-journal textarea').fill('Черновик EE');
    await page.locator('[data-tab=practice]').click();assert.equal(await page.locator('#answer-precision').isVisible(),true);await page.locator('#tiles button[data-card="1"]').click();assert.equal(await page.locator('#task h3').textContent(),await first.locator('h3').textContent());assert.equal(await page.locator('#task .schematic').innerHTML(),await first.locator('.schematic').innerHTML());assert.equal(await page.locator('#task .ee-condition').innerHTML(),await first.locator('.ee-condition').innerHTML());assert.equal(await page.locator('#practice-answer').evaluate(n=>n.open),false);await page.locator('#practice-answer summary').click();assert.equal(await page.locator('#practice-answer .formula').innerHTML(),await first.locator('.ticket-answer').first().locator('.formula').innerHTML());await openFold(page.locator('#practice-solution'));const ordinarySteps=await page.locator('#task #steps .step').evaluateAll(nodes=>nodes.map(n=>n.innerHTML));await page.locator('[data-tab=mock]').click();await openFold(first.locator('[data-trainer-fold=solution]'));assert.deepEqual(await first.locator('.ticket-answer').last().locator('.step').evaluateAll(nodes=>nodes.map(n=>n.innerHTML)),ordinarySteps);assert.equal(await first.locator('.ticket-answer').last().locator('.ee-solution-result').textContent(),'Ответ');await page.locator('[data-tab=practice]').click();const practiceJournal=page.locator('#task details:has(.trainer-journal)');assert.equal(await practiceJournal.count(),1);
    if(!await practiceJournal.evaluate(n=>n.open))await practiceJournal.locator('summary').click();
    assert.match(await page.locator('#task .trainer-journal').innerText(),/Контрольный тест: знак тока/);
    assert.equal(await page.locator('#task .trainer-journal textarea').inputValue(),'Черновик EE');
    await page.locator('[data-tab=mock]').click();assert.equal(await first.locator('.ticket-journal').evaluate(n=>n.open),true);
    await setCode('59,61');assert.deepEqual(await ids(),['59','61']);assert.equal(await clock.textContent(),'Таймер не запущен');let h=await history();assert.equal(h.paused.find(a=>a.code==='1-59')?.code,'1-59');assert.equal(h.paused.find(a=>a.code==='1-59').results['p:1'].grade,2);
    const bad=page.locator('#ticket-code-error');await setCode('59-59');assert.match(await bad.innerText(),/повторяться/);assert.deepEqual(await ids(),['59','61']);await setCode('T:59');assert.match(await bad.innerText(),/Неизвестный/);await setCode('999');assert.match(await bad.innerText(),/Неизвестный/);
    await setCode('N8-9');assert.match(await bad.innerText(),/Не смешивайте/);await setCode('N8-N8');assert.match(await bad.innerText(),/повторяться/);await setCode('N97');assert.match(await bad.innerText(),/Неизвестный/);await setCode(ncode([1,59]));assert.deepEqual(await ids(),['1','59']);assert.equal(await timer.textContent(),'Продолжить таймер');assert.equal((await history()).active.results['p:1'].grade,2);assert.equal(await fields.nth(1).inputValue(),'-2.1666666667');
    const second=page.locator('#mcard-59');assert.equal(await second.locator('[data-ticket-hint]').isVisible(),false);await openFold(second.locator('[data-trainer-fold=solution]'));assert.ok(await second.locator('.ticket-hints .step').count()>1);assert.ok(await second.locator('.katex').count()>0);assert.equal(await second.locator('.katex-error').count(),0);await second.locator('[data-ticket-grade="1"]').click();assert.equal((await progress())['59'],'guided');assert.equal((await history()).active.results['p:59'].grade,1);
    assert.equal(await page.locator('#finishMock').isEnabled(),true);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    await page.reload();await page.locator('#mcard-59').waitFor();assert.equal((await history()).active.results['p:59'].grade,1);assert.equal(await page.locator('#finishMock').isEnabled(),true);
    await page.locator('#finishMock').click();h=await history();assert.equal(h.active,null);assert.equal(h.completed.length,1);assert.equal(h.completed[0].code,'1-59');assert.ok(h.completed[0].finishedAt);assert.match(await page.locator('#ticket-status').innerText(),/Вариант завершён/);assert.equal(await page.locator('#finishMock').isEnabled(),false);
    await page.setViewportSize({width:1250,height:850});await page.goto(base+'?ticket=59-61');await page.locator('#mcard-61').waitFor();assert.equal((await history()).active.code,'59-61');assert.equal((await history()).completed.length,1);assert.equal(await code.evaluate(e=>e.open),false);
    await page.locator('#newMock').click();assert.equal((await ids()).length,5);assert.equal(await timer.textContent(),'Запустить таймер');assert.equal((await history()).active.timerStarted,false);assert.equal(new Set(await ids()).size,5);assert.ok((await ids()).every(id=>Number(id)>=77));assert.equal((await history()).paused.find(a=>a.code==='59-61')?.code,'59-61');assert.equal((await history()).completed.length,1);
    const sourceOnly=page.locator('#ticket-source-only');if(!await code.evaluate(e=>e.open))await code.locator('summary').click();await sourceOnly.uncheck();assert.equal(await page.evaluate(()=>localStorage.getItem('electrical-ticket-source-only-v1')),'no');await page.locator('#newMock').click();assert.equal((await ids()).length,5);assert.ok((await ids()).some(id=>Number(id)<77),'all-bank filter includes additional tasks');
    await page.goto(base+'?ticket=N8');await page.locator('#mcard-77').waitFor();assert.deepEqual(await ids(),['77']);assert.equal(await sourceOnly.isChecked(),false);if(!await code.evaluate(e=>e.open))await code.locator('summary').click();await sourceOnly.check();assert.equal(await page.evaluate(()=>localStorage.getItem('electrical-ticket-source-only-v1')),'yes');await page.goto(base+'?ticket=19');await page.locator('#mcard-19').waitFor();assert.deepEqual(await ids(),['19']);assert.equal(await sourceOnly.isChecked(),true);
    await page.locator('#ticket-history summary').click();const historyList=page.locator('#ticket-history-list');assert.ok((await historyList.innerText()).includes(ncode([1,59])));await historyList.locator('.ticket-history-entry').filter({hasText:ncode([1,59])}).getByRole('button',{name:'Открыть'}).click();assert.deepEqual(await ids(),['1','59']);assert.equal(await page.locator('#mcard-59 [data-ticket-grade="0"]').isEnabled(),false);
    // Reopening completed result is read-only and does not overwrite card grades or history.
    assert.equal((await history()).completed.length,1);assert.equal((await progress())['1'],'ok');assert.equal((await progress())['59'],'guided');
    for(const input of ['14','2-8-15','59-61-63-67-73','58-60-65-70-72']){await page.goto(base+'?ticket='+input);await page.locator('#mockbody .ticket-card').first().waitFor();assert.deepEqual(await ids(),input.split('-'));assert.equal(await code.evaluate(e=>e.open),false);assert.equal(await timer.textContent(),'Запустить таймер');assert.equal(await clock.textContent(),'Таймер не запущен')}
    await page.goto(base+'?ticket='+encodeURIComponent('<img src=x onerror=alert(1)>'));await page.locator('#ticket-code-error').waitFor();assert.equal((await ids()).length,0);assert.equal((await history()).active.code,'58-60-65-70-72');
    const thirty=Array.from({length:30},(_,i)=>String(i+1));await setCode(thirty.join('-'));assert.deepEqual(await ids(),thirty);
    // Legacy numeric links and N-coded equivalents always resolve the same stable bank entries;
    // reopening under the new code resumes the same attempt, not a second result.
    for(const stable of [[19],[20],[83],[80,81,82],[90,93,92,88,89],[91,94,95,96,87]]){
      await page.goto(base+'?ticket='+stable.join('-'));await page.locator('#mockbody .ticket-card').first().waitFor();assert.deepEqual(await ids(),stable.map(String));const before=(await history()).active;assert.equal(before.code,stable.join('-'));
      await page.goto(base+'?ticket='+ncode(stable));await page.locator('#mockbody .ticket-card').first().waitFor();assert.deepEqual(await ids(),stable.map(String));assert.equal((await history()).active.id,before.id);assert.equal((await history()).active.code,before.code);assert.equal(await page.locator('#ticket-code').inputValue(),ncode(stable));assert.equal(await page.evaluate(()=>new URL(location.href).searchParams.get('ticket')),ncode(stable));assert.match(await page.locator('#ticket-status').innerText(),/Оценено/);
      assert.deepEqual(await page.locator('#mockbody .ee-card-meta').evaluateAll(nodes=>nodes.map(el=>Number(el.dataset.displayNo))),stable.map(n));
    }
    // Simulate an existing pre-numbering assessment and error for permanent card 19.
    await page.evaluate(()=>{const progress=JSON.parse(localStorage.getItem('ee-exam-trainer-v1')||'{}');progress['19']='ok';localStorage.setItem('ee-exam-trainer-v1',JSON.stringify(progress));const j=JSON.parse(localStorage.getItem('trainers-journal-v1')||'{"notes":{},"drafts":{}}');j.notes.legacy19={scope:'electrical:19',text:'Старая ошибка №19',time:Date.now(),closed:false};localStorage.setItem('trainers-journal-v1',JSON.stringify(j));const h=TrainerVariants.create({slug:'electrical',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state;for(const k of Object.keys(localStorage))if(k.startsWith('trainer-ticket-history-v1:electrical:'))localStorage.removeItem(k);if(h.active)h.paused.unshift(h.active);h.paused=h.paused.filter(a=>a.code!=='19');h.active={id:'legacy-stable19',code:'19',startedAt:Date.now(),entries:[{kind:'p',id:'19'}],results:{'p:19':{grade:2,at:Date.now()}}};localStorage.setItem('trainer-ticket-history-v1:electrical',JSON.stringify(h))});
    await page.goto(base+'?ticket=N48');await page.locator('#mcard-19').waitFor();assert.equal((await history()).active.id,'legacy-stable19');assert.equal((await history()).active.results['p:19'].grade,2);assert.equal((await progress())['19'],'ok');assert.equal((await progress())['48'],undefined);await page.locator('#mcard-19 .ticket-journal>summary').click();assert.match(await page.locator('#mcard-19 .trainer-journal').innerText(),/Старая ошибка №19/);assert.match(await page.locator('#mcard-19 .ee-card-meta').innerText(),/задача №48/);

    // All original conditions retain their literal text while electrical symbols, expressions and units are rendered in KaTeX.
    const index=fs.readFileSync(path.join(root,'electrical/index.html'),'utf8');
    const source=/<meta name="trainer-card-source" content="bank.js">/.test(index)?fs.readFileSync(path.join(root,'electrical/bank.js'),'utf8'):index;
    const bank=JSON.parse(source.match(/const BANK=(\[[\s\S]*?\]);(?:\r?\n|$)/)[1]);
    for (const t of bank) { assert.equal(t.variantSteps.length,t.steps.length,'complete worked derivation '+t.id); assert.ok(t.variantSteps.every(step=>step[0]&&step[1]&&step[2]),'missing explanation/formula '+t.id); }
    await page.setViewportSize({width:390,height:850});await page.locator('[data-tab=practice]').click();
    const all=await page.evaluate(ids=>ids.map(id=>{
      document.querySelector('#tiles button[data-card="'+id+'"]').click();
      const task=document.querySelector('#task'),condition=task.querySelector('.ee-condition'),copy=condition.cloneNode(true);
      copy.querySelectorAll('.ee-inline-math').forEach(n=>n.replaceWith(document.createTextNode(n.dataset.source)));
      const givens=[...condition.querySelectorAll('.ee-given-values li')].map(n=>({name:n.dataset.variable,value:n.dataset.value,unit:n.dataset.unit}));const source=task.querySelector('.ee-card-meta a[data-scan-pdf]');
      const expressions=[...condition.querySelectorAll('.ee-inline-math')].map(n=>({raw:n.dataset.source,tex:n.querySelector('annotation')?.textContent}));
      task.querySelector('#practice-solution').open=true;return {id,displayNo:Number(task.querySelector('.ee-card-meta').dataset.displayNo),source:condition.dataset.source,sourceURL:source?.href,givens,target:copy.querySelector('.ee-find-context').textContent,conditionText:copy.textContent,expressions,errors:task.querySelectorAll('.katex-error').length,overflow:document.documentElement.scrollWidth>innerWidth+2,steps:task.querySelectorAll('#steps .ee-inline-math').length, resultTitle:task.querySelector('#practice-solution .ee-solution-result')?.textContent};
    }),bank.map(t=>t.id));
    assert.equal(all.length,96);for(const t of all){assert.equal(t.displayNo,n(t.id),'visible number '+t.id);assert.equal(t.source,bank.find(b=>b.id===t.id).desc,'condition '+t.id);assert.ok(t.givens.length,'no given values '+t.id);assert.ok(t.target&&t.target.trim(),'missing target '+t.id);if(t.id>=77){assert.equal(new URL(t.sourceURL).hash,'#page='+bank.find(b=>b.id===t.id).sourcePage);assert.match(decodeURIComponent(new URL(t.sourceURL).pathname),/#Материал для подготовки к защитам 2026/)}assert.ok(t.expressions.length,'no inline math for '+t.id);assert.ok(t.expressions.every(x=>x.tex),'unrendered inline math '+t.id);assert.equal(t.errors,0,'KaTeX errors '+t.id);assert.equal(t.resultTitle,'Ответ','final answer in worked card '+t.id);assert.equal(t.overflow,false,'mobile overflow '+t.id)}
    const expr19=all.find(t=>t.id===19).expressions;assert.ok(expr19.some(x=>x.raw==='Eэкв = Uab'&&x.tex.includes('E_{\\text{экв}}=U_{ab}')));assert.ok(expr19.some(x=>x.raw==='R3'&&x.tex==='R_{3}'));assert.ok(all.find(t=>t.id===19).steps>0);
    const expr68=all.find(t=>t.id===68).expressions;assert.ok(expr68.some(x=>x.raw.replace(/\s/g,'').includes('Uₘ=20√2В')&&x.tex.includes('U_{m}=20\\sqrt{2}')));assert.ok(expr68.some(x=>x.raw==='-45°'&&x.tex.includes('^{\\circ}')));
    const values=id=>Object.fromEntries(all.find(t=>t.id===id).givens.map(v=>[v.name,[v.value,v.unit]]));
    assert.deepEqual(values(19),{R1:['8','Ом'],R2:['7','Ом'],R3:['5','Ом'],E1:['12','В'],E2:['12','В']});assert.deepEqual(values(30),{R:['5','Ом'],XL:['7','Ом'],XC:['12','Ом'],U:['25∠0°','В']});assert.deepEqual(values(68)['Uₘ'],['20√2','В']);assert.ok(!('C' in values(73)),'required capacitance not given');assert.deepEqual(values(72).U,['100','В']);assert.deepEqual(values(72).I,['2','А']);assert.match(all.find(t=>t.id===72).conditionText,/опережает напряжение/);assert.match(all.find(t=>t.id===19).target,/без R3/);assert.match(all.find(t=>t.id===19).target,/после подключения/);assert.doesNotMatch(all.find(t=>t.id===19).conditionText,/R3 — нагрузка/);assert.doesNotMatch(all.find(t=>t.id===25).conditionText,/замени перемычкой/);assert.doesNotMatch(all.find(t=>t.id===65).conditionText,/заменяй перемычкой/);assert.ok(all.find(t=>t.id===19).expressions.some(x=>x.tex.includes('[\\text{Ом}]')));
    await page.setViewportSize({width:1250,height:850});await page.goto(base+'?ticket=19-68');await page.locator('#mcard-19').waitFor();assert.ok(await page.locator('#mcard-19 .ee-condition .ee-inline-math').count()>0);assert.ok(await page.locator('#mcard-68 .ee-condition .ee-inline-math').count()>0);await openFold(page.locator('#mcard-19 [data-trainer-fold=solution]'));assert.ok(await page.locator('#mcard-19 .ticket-answer').last().locator('.step .ee-inline-math').count()>0);assert.equal(await page.locator('#mcard-19 .katex-error').count(),0);
    await page.locator('[data-tab=examples]').click();await page.locator('#examples-thev>summary').click();assert.match(await page.locator('#examples-thev>summary').innerText(),/№4/);assert.match(await page.locator('#examples-thev .ee-condition').getAttribute('data-source'),/Найди/);assert.ok((await page.locator('#examples-thev .ee-math annotation').allTextContents()).some(t=>t.includes('\\frac{29}{17}')));assert.ok(await page.locator('#examples-thev .ee-inline-math').count()>0);assert.match(await page.locator('#examples-thev-19>summary').innerText(),/№48/);assert.equal(await page.locator('#examples-thev-19 .katex-error').count(),0);assert.equal(await page.locator('#examples-thev .katex-error').count(),0);assert.ok((await page.locator('#examples-thev .ee-math annotation').allTextContents()).some(t=>t.includes('\\sum I_k=0')&&t.includes('I_k=\\frac{U_{ab}-E_k}{R_k}')));await page.locator('[data-tab=ref]').click();await page.locator('#ref-two>summary').click();assert.ok((await page.locator('#ref-two .ee-math annotation').allTextContents()).some(t=>t.includes('\\sum_{k=1}^n I_k=0')&&t.includes('I_k=\\frac{U_{ab}-E_k}{R_k}')));
    // The 20 source tasks are first; old IDs remain available with honest related-example URLs.
    await page.locator('[data-tab=practice]').click();assert.equal(await page.locator('#tiles .ee-tier').first().getAttribute('data-tier'),'-1');assert.equal(await page.locator('#tiles .ee-tier[data-tier="-1"] button[data-card="20"]').count(),1);assert.equal(await page.locator('#tiles .ee-tier[data-tier="-1"] button[data-card]').count(),7);assert.equal(await page.locator('#tiles button[data-card="20"]').count(),1);assert.equal(await page.locator('#tiles .ee-tier[data-tier="0"] button[data-card]').count(),20);assert.equal(await page.locator('#tiles button[data-card]').count(),96);const tiles=await page.locator('#tiles button[data-card]').evaluateAll(nodes=>nodes.map(b=>({id:Number(b.dataset.card),text:b.firstChild.textContent})));assert.deepEqual(tiles.map(t=>t.id),expectedOrder);assert.deepEqual(tiles.map(t=>t.text),Array.from({length:96},(_,i)=>'№'+(i+1)));
    const topicFilter=page.locator('#filter');assert.equal(await topicFilter.locator('option').nth(1).textContent(),'Из методички');await topicFilter.selectOption('__handout__');assert.equal(await page.locator('#tiles button[data-card]').count(),20);assert.ok((await page.locator('#tiles button[data-card]').evaluateAll(nodes=>nodes.map(b=>Number(b.dataset.card)))).every(id=>id>=77));await page.locator('#picker-view-toggle').click();if(!await page.locator('#electrical-picker').evaluate(e=>e.open))await page.locator('#electrical-picker>summary').click();assert.equal(await page.locator('#tiles button[data-card]').count(),20);await page.locator('#nextWeak').click();assert.ok(Number(await page.locator('#task .ee-card-meta').getAttribute('data-display-no'))>=8&&Number(await page.locator('#task .ee-card-meta').getAttribute('data-display-no'))<=27);await page.locator('#task #next').click();assert.ok(Number(await page.locator('#task .ee-card-meta').getAttribute('data-display-no'))>=8&&Number(await page.locator('#task .ee-card-meta').getAttribute('data-display-no'))<=27);await page.reload();await page.locator('#task .ee-condition').waitFor();assert.equal(await topicFilter.inputValue(),'__handout__');assert.equal(await page.locator('#tiles button[data-card]').count(),20);if(!await page.locator('#electrical-picker').evaluate(e=>e.open))await page.locator('#electrical-picker>summary').click();await topicFilter.selectOption('');assert.equal(await page.locator('#tiles button[data-card]').count(),96);if(await page.locator('html').getAttribute('data-compact-picker')!==null)await page.locator('#picker-view-toggle').click();
    assert.equal(await page.locator('#tiles .ee-tier[data-tier="2"] button[data-card="25"]').count(),1);assert.equal(await page.locator('#tiles .ee-tier[data-tier="1"] button[data-card="19"]').count(),1);
    assert.ok(fs.existsSync(path.join(root,'archive/files/electrical/Экзамен/#Материал для подготовки к защитам 2026 (24.11.2026).pdf')));
    for(const id of [80,81,82,93,94])assert.equal((await progress())[String(id)],undefined,'symbolic answer display cannot grade '+id);
    await page.locator('#tiles button[data-card="80"]').click();assert.equal(await page.locator('#task #check').count(),0);assert.equal(await page.locator('#task .fields input').count(),0);assert.equal(await page.locator('#practice-answer').evaluate(n=>n.open),false);await page.locator('#practice-answer summary').click();assert.equal((await progress())['80'],undefined);await page.locator('#task [data-manual-grade="2"]').click();assert.equal((await progress())['80'],'ok');
    const sourceLink=page.locator('#task a[data-scan-pdf]');assert.equal(await sourceLink.evaluate(a=>a.parentElement.classList.contains('ee-card-meta')),true);assert.equal(await page.locator('#task a[data-scan-pdf]').count(),1);assert.equal(await page.locator('#task .ee-condition a[data-scan-pdf]').count(),0);const pdfURL=await sourceLink.evaluate(a=>a.href.split('#')[0]),pdfResponse=await page.request.get(pdfURL);assert.equal(pdfResponse.ok(),true);assert.match(pdfResponse.headers()['content-type'],/application\/pdf/);assert.match((await pdfResponse.body()).subarray(0,5).toString(),/%PDF-/);await sourceLink.click();await page.locator('dialog.fv-dialog[open]').waitFor();assert.match(await page.locator('dialog.fv-dialog iframe').getAttribute('src'),/#page=10/);await page.locator('dialog.fv-dialog .fv-close').click();
    await page.locator('#tiles button[data-card="78"]').click();assert.match(await page.locator('#task .ee-card-meta').innerText(),/задача №9 · Разбор №9 · Шпаргалка · Методичка, с. 6–7/);assert.match(await page.locator('#task .ee-method-source').getAttribute('href'),/#page=6$/);assert.equal(await page.locator('#task .ee-condition .ee-method-source').count(),0);await page.setViewportSize({width:390,height:850});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    await page.goto(base+'?ticket=80-77');await page.locator('#mcard-80').waitFor();assert.equal(await timer.textContent(),'Запустить таймер');assert.equal(await page.locator('#mcard-80 .ee-card-meta a[data-scan-pdf]').count(),1);assert.equal(await page.locator('#mcard-80 .ee-condition a[data-scan-pdf]').count(),0);assert.equal(await page.locator('#mcard-80 [data-ticket-check]').count(),0);await page.locator('#mcard-80 .ticket-answer').first().locator('summary').click();assert.equal((await history()).active.results['p:80'],undefined);assert.equal((await progress())['80'],'ok');await page.locator('#mcard-80 [data-ticket-grade="0"]').click();assert.equal((await history()).active.results['p:80'].grade,0);assert.equal((await progress())['80'],'bad');await page.locator('#mcard-77 .fields input').fill(String(3/7));await page.locator('#mcard-77 [data-ticket-check]').click();assert.equal((await progress())['77'],'ok');assert.equal(await page.locator('#finishMock').isEnabled(),true);
    await page.locator('[data-tab=examples]').click();assert.equal(await page.locator('#worked-list details[id^="examples-source-"]').count(),13);assert.match(await page.locator('#examples-thev>summary').innerText(),/№4 · Учебный разбор/);assert.ok(await page.evaluate(()=>Boolean(document.querySelector('#examples-thev').compareDocumentPosition(document.querySelector('#examples-source-83'))&Node.DOCUMENT_POSITION_FOLLOWING)));assert.ok(await page.evaluate(()=>Boolean(document.querySelector('#examples-source-84').compareDocumentPosition(document.querySelector('#examples-thev-19'))&Node.DOCUMENT_POSITION_FOLLOWING)));assert.equal(await page.locator('#examples-thev').count(),1);

    for(const width of [390,1250]){
      await page.setViewportSize({width,height:850});
      await page.evaluate(()=>{let p=JSON.parse(localStorage.getItem('ee-exam-trainer-v1')||'{}');p['19']='guided';localStorage.setItem('ee-exam-trainer-v1',JSON.stringify(p));localStorage.setItem('study-position-electrical-v1',JSON.stringify({tab:'practice',problem:19,filter:''}));localStorage.setItem('study-compact-view-electrical-v1','no');for(const k of Object.keys(localStorage))if(k==='trainer-ticket-history-v1:electrical'||k.startsWith('trainer-ticket-history-v1:electrical:'))localStorage.removeItem(k);window.history.replaceState(null,'',location.href)});
      await page.goto(base);await page.locator('#tiles button[data-card="19"]').first().waitFor();await page.locator('[data-tab=practice]').click();await page.locator('#tiles button[data-card="19"]').click();
      // A reloaded page has no receipt: the saved grade stays and undo is not offered.
      const undo=page.locator('#practice-undo'),manual=g=>page.locator('#task [data-manual-grade="'+g+'"]').click(),tileMark=()=>page.locator('#tiles button[data-card="19"]').getAttribute('data-progress-mark');
      assert.equal(await undo.isVisible(),false);assert.equal(await page.locator('#task [data-manual-grade="1"]').getAttribute('aria-pressed'),'true');
      const journal=await page.evaluate(()=>localStorage.getItem('trainers-journal-v1'));
      // Undo returns the previous grade once; the same grade pressed again is not a grade to return to.
      await manual(2);assert.equal((await progress())['19'],'ok');await undo.click();assert.equal((await progress())['19'],'guided');assert.equal(await tileMark(),'2');assert.equal(await undo.isVisible(),false);
      await manual(0);await manual(2);await undo.click();assert.equal((await progress())['19'],'bad');assert.equal(await tileMark(),'1');assert.equal(await undo.isVisible(),false);
      await manual(1);await manual(1);await undo.click();assert.equal((await progress())['19'],'bad');
      // A newer grade from another tab survives undo.
      await manual(1);await page.evaluate(()=>{const p=JSON.parse(localStorage.getItem('ee-exam-trainer-v1'));p['19']='ok';p.__gradeEvents['19']={id:'other-tab',status:'ok'};localStorage.setItem('ee-exam-trainer-v1',JSON.stringify(p))});
      await undo.click();assert.equal((await progress())['19'],'ok');assert.equal((await progress()).__gradeEvents['19'].id,'other-tab');assert.match(await page.locator('#feedback').textContent(),/уже изменилась/);assert.equal(await undo.isVisible(),false);
      // Undoing the first ever grade leaves the card ungraded.
      await page.evaluate(()=>{const p=JSON.parse(localStorage.getItem('ee-exam-trainer-v1'));delete p['19'];delete p.__gradeEvents['19'];localStorage.setItem('ee-exam-trainer-v1',JSON.stringify(p))});
      await manual(1);assert.equal((await progress())['19'],'guided');await undo.click();assert.equal((await progress())['19'],undefined);assert.equal(await tileMark(),'0');assert.equal(await undo.isVisible(),false);
      await openFold(page.locator('#practice-solution'));assert.equal((await progress())['19'],undefined);
      assert.equal(await page.locator('#practice-reset-hints').count(),0);
      await page.locator('#task [data-manual-grade="2"]').click();assert.equal((await progress())['19'],'ok');
      await page.locator('#practice-answer summary').click();assert.equal((await progress())['19'],'ok');assert.equal(await page.locator('#practice-reset-hints').count(),0);
      await page.locator('#task [data-manual-grade="1"]').click();assert.equal((await progress())['19'],'guided');await page.locator('#task [data-manual-grade="2"]').click();assert.equal((await progress())['19'],'ok');
      assert.equal(await page.evaluate(()=>localStorage.getItem('trainers-journal-v1')),journal);
      await page.goto(base+'?ticket=N48');await page.locator('#mcard-19').waitFor();
      const c=page.locator('#mcard-19');await openFold(c.locator('[data-trainer-fold=solution]'));assert.equal((await history()).active.results['p:19'],undefined);assert.equal((await progress())['19'],'ok');
      assert.equal(await c.locator('[data-ticket-reset-hints]').count(),0);
      await c.locator('[data-ticket-grade="1"]').click();assert.equal((await progress())['19'],'guided');assert.equal((await history()).active.results['p:19'].previousStatus,'ok');
      await page.reload();await c.locator('[data-ticket-undo]').waitFor();await c.locator('[data-ticket-undo]').click();assert.equal((await progress())['19'],'ok');assert.equal((await history()).active.results['p:19'],undefined);assert.equal(await page.locator('#finishMock').isEnabled(),false);
      assert.equal(await c.locator('[data-ticket-undo]').isVisible(),false);assert.equal(await page.evaluate(()=>localStorage.getItem('trainers-journal-v1')),journal);
    }

    // Closing pauses the active attempt and clears the direct code from the URL.
    // Deletion affects only its own attempt metadata, never grades or journal entries.
    for(const width of [390,1250]){
      await page.setViewportSize({width,height:850});
      await page.evaluate(()=>{for(const k of Object.keys(localStorage))if(k==='trainer-ticket-history-v1:electrical'||k.startsWith('trainer-ticket-history-v1:electrical:'))localStorage.removeItem(k);window.history.replaceState(null,'',location.href)});
      await page.goto(base+'?ticket=N48');await page.locator('#mcard-19').waitFor();
      assert.equal(await code.evaluate(e=>e.open),false);assert.equal(await sourceOnly.isVisible(),true);
      assert.equal(await page.locator('#mcard-19 .ticket-answer').last().locator('summary').textContent(),'Разбор');
      assert.equal(await page.locator('#practice-solution summary').textContent(),'Разбор');
      const a=(await history()).active.id;await page.locator('#mcard-19 [data-ticket-grade="2"]').click();
      await page.locator('#ticket-timer-toggle').click();await page.waitForTimeout(1100);await page.locator('#ticket-timer-reset').click();
      assert.equal((await history()).active.timerStarted,false);assert.equal((await history()).active.timerElapsedMs,0);assert.equal((await history()).active.results['p:19'].grade,2);assert.equal(await page.locator('#clock').textContent(),'Таймер не запущен');
      await page.reload();await page.locator('#mcard-19').waitFor();assert.equal((await history()).active.timerStarted,false);assert.equal(await page.locator('#clock').textContent(),'Таймер не запущен');
      const p=await progress(),journal=await page.evaluate(()=>localStorage.getItem('trainers-journal-v1'));
      await page.locator('#closeMock').click();assert.equal((await history()).active,null);assert.equal((await history()).paused[0].id,a);
      assert.equal(await ids().then(x=>x.length),0);assert.equal(await page.locator('#ticket-current').isVisible(),false);assert.equal(await page.evaluate(()=>new URL(location.href).searchParams.has('ticket')),false);
      await page.goBack();await page.locator('#mcard-19').waitFor();assert.equal((await history()).active.id,a);
      await page.goForward();await page.locator('#ticket-history-summary').waitFor();assert.equal(await ids().then(x=>x.length),0);
      await page.reload();await page.locator('#ticket-history-summary').waitFor();assert.equal(await ids().then(x=>x.length),0);
      if(!await page.locator('#ticket-history').evaluate(e=>e.open))await page.locator('#ticket-history summary').click();
      const entry=page.locator('.ticket-history-entry').filter({has:page.locator('[data-ticket-delete="'+a+'"]')});await entry.getByRole('button',{name:'Продолжить'}).click();assert.equal((await history()).active.id,a);
      await page.locator('#finishMock').click();assert.equal((await history()).completed[0].id,a);
      // Open an unrelated active variant, and cancel then confirm deletion of the completed one.
      await setCode('N8');const b=(await history()).active.id;assert.notEqual(a,b);
      if(!await page.locator('#ticket-history').evaluate(e=>e.open))await page.locator('#ticket-history summary').click();
      page.once('dialog',d=>d.dismiss());await entry.getByRole('button',{name:'Удалить'}).click();assert.equal((await history()).completed[0].id,a);
      page.once('dialog',d=>d.accept());await entry.getByRole('button',{name:'Удалить'}).click();assert.equal((await history()).completed.length,0);assert.equal((await history()).active.id,b);
      // Delete current direct-linked attempt, then refresh; do not generate it anew.
      await page.goto(base+'?ticket=N8');await page.locator('#mcard-77').waitFor();assert.equal((await history()).active.id,b);
      if(!await page.locator('#ticket-history').evaluate(e=>e.open))await page.locator('#ticket-history summary').click();
      page.once('dialog',d=>d.accept());await page.locator('.ticket-history-entry').filter({has:page.locator('[data-ticket-delete="'+b+'"]')}).getByRole('button',{name:'Удалить'}).click();
      assert.equal((await history()).active,null);assert.equal((await history()).paused.length,0);assert.equal(await page.evaluate(()=>new URL(location.href).searchParams.has('ticket')),false);
      await page.goBack();await page.waitForTimeout(100);assert.equal(await ids().then(x=>x.length),0);assert.equal((await history()).active,null);
      await page.goForward();await page.waitForTimeout(100);assert.equal(await ids().then(x=>x.length),0);
      await page.reload();await page.locator('#ticket-history-summary').waitFor();assert.equal(await ids().then(x=>x.length),0);assert.equal(await page.locator('#ticket-history-summary').textContent(),'История вариантов (0)');assert.deepEqual(await progress(),p);assert.equal(await page.evaluate(()=>localStorage.getItem('trainers-journal-v1')),journal);
    }
    // Audit regressions: exact worked card exposure is persisted without a grade;
    // a different similar card remains independent. Undo clears exposure for a retry.
    await page.evaluate(()=>{const p=JSON.parse(localStorage.getItem('ee-exam-trainer-v1'));delete p['77'];delete p.__gradeEvents?.['77'];localStorage.setItem('ee-exam-trainer-v1',JSON.stringify(p))});
    await page.goto(base);
    await page.locator('[data-tab=practice]').click();
    await page.locator('#tiles button[data-card="77"]').click();
    await page.locator('#task a[data-destination="examples"]').click();
    assert.equal(await page.locator('#worked-list .refcard').count(),24);
    assert.equal(await page.locator('#worked-count').textContent(),'24 примера по шагам');
    assert.equal((await progress())['77'],undefined);
    await page.locator('#examples-source-77 button[data-try="77"]').click();
    await page.reload();await page.locator('#task #check').waitFor();
    assert.equal(await page.locator('#practice-reset-hints').count(),0);
    await page.locator('#task .fields input').fill('0.429');await page.locator('#check').click();
    assert.equal((await progress())['77'],'guided');
    await page.locator('#practice-undo').click();
    await page.locator('#task .fields input').fill('0.429');await page.locator('#check').click();
    assert.equal((await progress())['77'],'ok');
    await page.locator('[data-tab=examples]').click();
    if(!await page.locator('#examples-basic').evaluate(n=>n.open))await page.locator('#examples-basic>summary').click();
    await page.locator('#examples-basic button[data-try="53"]').click();
    assert.equal(await page.locator('#practice-reset-hints').count(),0);
    // A same-grade independent mark is a distinct event and cannot be undone by this prior variant.
    await page.goto(base+'?ticket=N8');await page.locator('#mcard-77').waitFor();
    const card77=page.locator('#mcard-77');
    await card77.locator('[data-ticket-grade="1"]').click();
    const prior=(await history()).active.results['p:77'].appliedEvent.id;
    assert.equal((await progress())['77'],'guided');
    await page.locator('[data-tab=practice]').click();
    assert.equal(await page.evaluate(()=>new URL(location.href).searchParams.has('ticket')),false);
    await page.locator('#tiles button[data-card="77"]').click();
    await page.locator('#task [data-manual-grade="1"]').click();
    assert.notEqual((await progress()).__gradeEvents['77'].id,prior);
    await page.locator('[data-tab=mock]').click();
    assert.equal(await page.evaluate(()=>new URL(location.href).searchParams.get('ticket')),'N8');
    await card77.locator('[data-ticket-undo]').click();
    assert.equal((await progress())['77'],'guided');
    assert.equal((await history()).active.results['p:77'],undefined);
    // Simulate denied canonical and variant writes independently. Neither may leave
    // a one-sided grade. The shared core compensates only the exact revision it wrote.
    await page.goto(base+'?ticket=N9');await page.locator('#mcard-78').waitFor();
    const card78=page.locator('#mcard-78'),before78=await progress();
    const previous78=(await history()).active.results['p:78'];
    for(const failure of ['canonical','history']){
      await page.evaluate(failure=>{
        const original=Storage.prototype.setItem;
        Storage.prototype.setItem=function(k,v){
          if((failure==='canonical'&&k==='ee-exam-trainer-v1')||(failure==='history'&&k.startsWith('trainer-ticket-history-v1:electrical:op:')))throw new Error('test storage denied');
          return original.call(this,k,v);
        };window.eeTestRestore=()=>{Storage.prototype.setItem=original;delete window.eeTestRestore};
      },failure);
      await card78.locator('[data-ticket-grade="0"]').click();
      await page.evaluate(()=>window.eeTestRestore());
      assert.deepEqual(await progress(),before78);
      assert.deepEqual((await history()).active.results['p:78'],previous78);
      assert.match(await card78.locator('.mfeedback').textContent(),/Не удалось сохранить/);
    }
    await card78.locator('[data-ticket-grade="0"]').click();
    assert.equal((await progress())['78'],'bad');
    assert.equal((await history()).active.results['p:78'].grade,0);
    for(const width of [390,1250]){
      await page.setViewportSize({width,height:850});
      await page.locator('[data-tab=practice]').click();
      await page.locator('#tiles button[data-card="78"]').click();
      const svg=page.locator('#task svg[role="img"]').first();
      const signs=await svg.locator('text').evaluateAll(nodes=>nodes.filter(n=>['+','−'].includes(n.textContent)).map(n=>({label:n.textContent,x:Number(n.getAttribute('x')),y:Number(n.getAttribute('y'))})));
      assert.ok(signs.some(n=>n.label==='−'&&n.y===166&&n.x>30&&n.x<60));
      assert.ok(signs.some(n=>n.label==='+'&&n.y===166&&n.x<360&&n.x>330));
      assert.equal(await page.locator('#task .ee-find-context .ee-inline-math').first().evaluate(n=>getComputedStyle(n).overflowX),'visible');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
      await openFold(page.locator('#practice-solution'));assert.ok(await page.locator('#steps .ee-math').count());
      assert.equal(await page.locator('#steps .ee-math').first().evaluate(n=>getComputedStyle(n).overflowX),'auto');
      if(process.env.EE_SCREENSHOT_DIR)await page.locator('#task .ee-condition').screenshot({path:process.env.EE_SCREENSHOT_DIR+'/ee-audit-'+width+'.png'});
    }
    // Repeating a finished attempt through the shared session makes a fresh attempt,
    // without modifying the original grade metadata or canonical marks.
    await page.goto(base+'?ticket=N9');await page.locator('#mcard-78').waitFor();
    await page.locator('#mcard-78 [data-ticket-grade="2"]').click();
    const completedId=(await history()).active.id;await page.locator('#finishMock').click();
    const completed=(await history()).completed.find(a=>a.id===completedId),canonical=await progress();
    assert.ok(completed.finishedAt);assert.match(await page.locator('#ticket-status').innerText(),/Вариант завершён/);
    if(!await page.locator('#ticket-history').evaluate(n=>n.open))await page.locator('#ticket-history>summary').click();
    await page.locator('[data-ticket-repeat="'+completedId+'"]').click();const replay=(await history()).active;
    assert.notEqual(replay.id,completedId);assert.deepEqual(replay.entries,completed.entries);assert.deepEqual(replay.results,{});
    assert.deepEqual((await history()).completed.find(a=>a.id===completedId),completed);
    assert.deepEqual(await progress(),canonical);assert.equal(await page.evaluate(()=>new URL(location.href).searchParams.get('ticket')),'N9');
    assert.deepEqual(errors,[]);console.log('Electrical: 96 cards, 20 sourced tasks, all original task conditions, all worked solutions, source links, manual systems and existing variant/progress/journal/timer verified in mobile+desktop Chromium.');
  } finally {if(browser)await browser.close();server.close();}
})().catch(err=>{console.error(err);process.exit(1)});
