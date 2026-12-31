// CHROMIUM=... KATEX_DIST=... node tests/trainer-storage-browser.test.cjs
// A save that the browser refuses, or a saved record that cannot be read, must never look like success.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),vendor=process.env.KATEX_DIST;
assert.ok(vendor&&fs.existsSync(path.join(vendor,'katex.min.js')),'Provide pinned KATEX_DIST');
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1),prefix='shared/vendor/katex-0.16.9/';
 const file=rel.startsWith(prefix)?path.join(vendor,rel.slice(prefix.length)):path.join(root,rel.endsWith('/')?rel+'index.html':rel);
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',MIME[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
const REFUSED=/Не удалось сохранить/,DAMAGED=/Сохранённый прогресс повреждён/;
(async()=>{let b;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const origin='http://127.0.0.1:'+server.address().port+'/';
 const open=async(rel,saved={})=>{
  const context=await b.newContext({viewport:{width:1000,height:900}}),p=await context.newPage(),errors=[],dialogs=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>{dialogs.push(d.message());d.accept(d.type()==='prompt'?'1':undefined)});
  await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  // The saved record is put in place once, before the page's own scripts; refused keys are chosen by the test.
  await p.addInitScript(saved=>{
   if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');for(const [k,v] of Object.entries(saved))localStorage.setItem(k,v)}
   window.refusedKeys=[];const write=Storage.prototype.setItem;
   Storage.prototype.setItem=function(k,v){if(window.refusedKeys.includes(k))throw new DOMException('full','QuotaExceededError');return write.call(this,k,v)};
  },saved);
  await p.goto(origin+rel,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);
  return {
   p,context,
   said:async pattern=>{for(let i=0;i<60&&!pattern.test(dialogs.at(-1)||'');i++)await p.waitForTimeout(50);assert.match(dialogs.at(-1)||'',pattern)},
   refuse:(...keys)=>p.evaluate(keys=>{window.refusedKeys=keys},keys),
   raw:key=>p.evaluate(key=>localStorage.getItem(key),key),
   copies:key=>p.evaluate(key=>Object.keys(localStorage).filter(k=>k.startsWith(key+':damaged:')).map(k=>localStorage.getItem(k)),key),
   close:async()=>{assert.deepEqual(errors,[]);await context.close()}
  };
 };
 const file=value=>({name:'progress.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(value))});

 { // Матан: заметка, сброс и импорт при отказе записи; журнал не раскрывается сам.
  const KEY='matan-exam-trainer-2027-v1',t=await open('matan/'),p=t.p,journal=p.locator('#pcard .compact-journal'),field=journal.locator('textarea');
  const saved=async()=>Object.values(Object.values(JSON.parse(await t.raw(KEY))).find(v=>v?.notes)?.notes||{}).filter(n=>!n.deleted).map(n=>n.text);
  await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A1"]').click();
  await p.locator('#pcard [data-grade="p:A1:problem:2"]').click();await p.locator('#pcard').getByRole('button',{name:'Отменить оценку'}).click();
  assert.equal(await journal.evaluate(n=>n.open),false,'отмена оценки не раскрывает журнал');
  await journal.locator('summary').click();await field.fill('первая');await journal.locator('[data-note-save]').click();
  assert.deepEqual(await saved(),['первая']);assert.equal(await journal.evaluate(n=>n.open),true);assert.equal(await field.inputValue(),'');
  await t.refuse(KEY);await field.fill('вторая');await journal.locator('[data-note-save]').click();
  assert.equal(await field.inputValue(),'вторая');assert.match(await journal.locator('.voice-status').innerText(),REFUSED);
  assert.doesNotMatch(await journal.innerText(),/вторая/);assert.deepEqual(await saved(),['первая']);
  await journal.locator('[data-note-delete]').click();assert.match(await journal.innerText(),/первая/);assert.deepEqual(await saved(),['первая']);
  await p.locator('#pcard [data-grade="p:A1:problem:2"]').click(); // a refused grade rereads the record; the typed text must survive that
  await p.locator('[data-tab="ref"]').click();await p.locator('#reset').click();await t.said(/Прогресс не сброшен/);
  await p.locator('#import').setInputFiles(file({th:{},p:{A2:'ok'},mode:{}}));await t.said(/Прежний прогресс не изменён/);assert.deepEqual(await saved(),['первая']);
  await t.refuse();await p.locator('[data-tab="practice"]').click();if(!await journal.evaluate(n=>n.open))await journal.locator('summary').click();
  assert.equal(await field.inputValue(),'вторая');await journal.locator('[data-note-save]').click();
  assert.deepEqual(await saved(),['первая','вторая']);await t.close();
 }
 { // Матан: повреждённая запись.
  const KEY='matan-exam-trainer-2027-v1',broken='{"p":{"A1":"ok"',t=await open('matan/',{[KEY]:broken}),p=t.p;
  assert.match(await p.locator('#storage-warning').innerText(),DAMAGED);
  await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A1"]').click();await p.locator('#pcard [data-grade="p:A1:problem:2"]').click();
  await p.locator('#pcard .compact-journal summary').click();await p.locator('#pcard .compact-journal textarea').fill('текст');await p.locator('#pcard [data-note-save]').click();
  assert.equal(await t.raw(KEY),broken);assert.equal(await p.locator('#pcard .compact-journal textarea').inputValue(),'текст');
  await p.locator('[data-tab="ref"]').click();await p.locator('#import').setInputFiles(file({th:{},p:{A2:'ok'},mode:{}}));await p.waitForFunction(()=>document.getElementById('storage-warning').hidden);
  assert.deepEqual(JSON.parse(await t.raw(KEY)).p,{A2:'ok'});assert.deepEqual(await t.copies(KEY),[broken]);
  assert.equal(JSON.parse(await t.raw(KEY)).study.drafts['note:p:A1'],'текст','набранный текст записан вместе с импортом');await t.close();
 }
 { // ДУ: заметка и импорт при отказе записи.
  const EKEY='du-learning-v3',KEY='du-exam-trainer-v1',t=await open('diffeq/'),p=t.p,notes=p.locator('#broadCard .u-notes'),field=notes.locator('textarea');
  const saved=async()=>Object.values(JSON.parse(await t.raw(EKEY)).events).map(e=>e.kind+':'+(e.text||''));
  await p.locator('#du-theory-tab').click();await p.locator('#t5').click();
  await notes.evaluate(n=>{for(let d=n;d;d=d.parentElement)if(d.tagName==='DETAILS')d.open=true});
  await field.fill('первая');await notes.locator('[data-act="note-save"]').click();assert.deepEqual(await saved(),['note:первая']);assert.equal(await field.inputValue(),'');
  await t.refuse(EKEY,KEY);await field.fill('вторая');await notes.locator('[data-act="note-save"]').click();
  assert.equal(await field.inputValue(),'вторая');assert.match(await notes.locator('.u-voice-status').innerText(),REFUSED);
  assert.doesNotMatch(await notes.innerText(),/вторая/);assert.deepEqual(await saved(),['note:первая']);
  const backup=file({version:3,events:{z:{key:'z',id:'Q1',kind:'note',time:1,text:'из файла'}},legacy:{A1:'know'},theoryLegacy:{},settings:{date:'2027-01-20',minutes:30}}),status=p.locator('#storeStatus');
  await p.locator('#importProgress').setInputFiles(backup);await p.waitForFunction(()=>/Не удалось/.test(document.getElementById('storeStatus').textContent));
  assert.doesNotMatch(await status.textContent(),/объединён/);assert.deepEqual(await saved(),['note:первая']);
  // Only the last of the three records is refused: the first two return to what they were, and nothing leaks into the next save.
  await t.refuse(EKEY);await p.locator('#storeStatus').evaluate(n=>{n.textContent=''});await p.locator('#importProgress').setInputFiles(backup);await p.waitForFunction(()=>/Не удалось/.test(document.getElementById('storeStatus').textContent));
  assert.equal(JSON.parse(await t.raw(KEY)).A1,undefined);await t.refuse();await notes.locator('[data-act="note-save"]').click();
  assert.deepEqual(await saved(),['note:первая','note:вторая']);assert.equal(JSON.parse(await t.raw(KEY)).A1,undefined);
  await p.locator('#importProgress').setInputFiles(backup);await p.waitForFunction(()=>/объединён/.test(document.getElementById('storeStatus').textContent));
  assert.deepEqual((await saved()).sort(),['note:вторая','note:из файла','note:первая']);assert.equal(JSON.parse(await t.raw(KEY)).A1,'know');await t.close();
 }
 { // ДУ: повреждённые записи не переписываются ни загрузкой, ни заметкой; «Начать заново» оставляет копии.
  const EKEY='du-learning-v3',KEY='du-exam-trainer-v1',events='{"events":{"a"',marks='{"A1":"kn',t=await open('diffeq/',{[EKEY]:events,[KEY]:marks}),p=t.p;
  const intact=async()=>assert.deepEqual([await t.raw(EKEY),await t.raw(KEY)],[events,marks]);
  assert.match(await p.locator('#storage-warning').innerText(),DAMAGED);await intact();
  await p.locator('#du-theory-tab').click();await p.locator('#t5').click();const notes=p.locator('#broadCard .u-notes');
  await notes.evaluate(n=>{for(let d=n;d;d=d.parentElement)if(d.tagName==='DETAILS')d.open=true});
  await notes.locator('textarea').fill('текст');await notes.locator('[data-act="note-save"]').click();await intact();
  await Promise.all([p.waitForNavigation({waitUntil:'domcontentloaded'}),p.locator('#storage-restart').click()]);await p.waitForFunction(()=>window.TrainerView?.ready===true);
  assert.equal(await p.locator('#storage-warning').isHidden(),true);assert.deepEqual([await t.copies(EKEY),await t.copies(KEY)],[[events],[marks]]);await t.close();
 }
 { // Верный JSON с неверной структурой: ключи массива JSON теряет молча, поэтому это тоже повреждение.
  const KEY='matan-exam-trainer-2027-v1';
  for(const broken of ['{"revision":6,"th":{},"p":[],"mode":{}}','{"revision":6,"th":{},"p":{},"mode":{},"study":{"attempts":[],"notes":{}}}','{"th":"text","p":{},"mode":{}}']){
   const t=await open('matan/',{[KEY]:broken}),p=t.p;assert.match(await p.locator('#storage-warning').innerText(),DAMAGED,broken);
   await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A1"]').click();await p.locator('#pcard [data-grade="p:A1:problem:2"]').click();
   assert.equal(await t.raw(KEY),broken);await t.close();
  }
  const EKEY='du-learning-v3',note={key:'n',id:'Q1',kind:'note',time:1,text:'целая'},events={n:note,empty:null,text:'мусор',bare:{},late:{key:'late',id:'Q1',kind:'attempt',time:'x',dim:'theory',grade:9}};
  const t=await open('diffeq/',{[EKEY]:JSON.stringify({events})}),p=t.p;assert.equal(await p.locator('#storage-warning').isHidden(),true);
  await p.locator('#du-theory-tab').click();await p.locator('#t5').click();const notes=p.locator('#broadCard .u-notes');
  await notes.evaluate(n=>{for(let d=n;d;d=d.parentElement)if(d.tagName==='DETAILS')d.open=true});
  assert.match(await notes.innerText(),/целая/);await notes.locator('textarea').fill('новая');await notes.locator('[data-act="note-save"]').click();
  const after=JSON.parse(await t.raw(EKEY)).events;for(const [k,v] of Object.entries(events))assert.deepEqual(after[k],v,'запись '+k+' не потеряна');
  assert.equal(Object.keys(after).length,Object.keys(events).length+1);await t.close();
  for(const broken of ['{"events":[]}','{"events":{},"settings":"text"}']){const t=await open('diffeq/',{[EKEY]:broken});assert.match(await t.p.locator('#storage-warning').innerText(),DAMAGED,broken);assert.equal(await t.raw(EKEY),broken);await t.close()}
 }
 { // Java: сброс двух записей целиком или никак.
  const KEY='asds-credit-2026-v1',QKEY='asds-credit-2026-quiz-v2',state='{"0":"known"}',quiz='{"0":{"attempts":1,"correct":1,"last":true}}',t=await open('java/',{[KEY]:state,[QKEY]:quiz}),p=t.p;
  await t.refuse(QKEY);await p.locator('#reset').click();assert.match(await p.locator('#storage').innerText(),/Прогресс не сброшен/);
  assert.deepEqual([await t.raw(KEY),await t.raw(QKEY)],[state,quiz]);
  await t.refuse();await p.locator('#quizMode').click();await p.locator('#qOptions button').first().click();assert.equal(await t.raw(KEY),state);
  await p.locator('#reset').click();assert.deepEqual([await t.raw(KEY),await t.raw(QKEY)],['{}','{}']);await t.close();
 }
 { // Java: пока первая вкладка открыта, вторая меняет оценки; неудачный сброс в первой их не трогает.
  const KEY='asds-credit-2026-v1',QKEY='asds-credit-2026-quiz-v2',quiz='{"0":{"attempts":1,"correct":1,"last":true}}';
  const t=await open('java/',{[KEY]:'{"0":"known"}',[QKEY]:quiz}),p=t.p,other=await t.context.newPage(),later='{"0":"review","5":"review"}';
  await other.goto(origin+'java/',{waitUntil:'domcontentloaded'});await other.evaluate(([k,v])=>localStorage.setItem(k,v),[KEY,later]);
  await t.refuse(QKEY);await p.locator('#reset').click();await t.said(/Введите 2/);assert.match(await p.locator('#storage').innerText(),/Прогресс не сброшен/);
  assert.deepEqual([await t.raw(KEY),await t.raw(QKEY)],[later,quiz]);
  // The page still knows which version it started from, so its next grade is added to the other tab's grades.
  await t.refuse();await p.locator('#recallMode').click();await p.locator('#next').click();await p.locator('#answer').click();await p.locator('#known').click();
  const {0:first,5:sixth,...added}=JSON.parse(await t.raw(KEY));assert.deepEqual([first,sixth,Object.values(added)],['review','review',['known']]);await t.close();
 }
 { // Java: повреждённая запись квиза переживает ответ и уходит в копию при сбросе.
  const KEY='asds-credit-2026-quiz-v2',broken='{"0":{"n"',t=await open('java/',{[KEY]:broken}),p=t.p;
  assert.match(await p.locator('#storage').innerText(),DAMAGED);
  await p.locator('#quizMode').click();await p.locator('#qOptions button').first().click();assert.equal(await t.raw(KEY),broken);
  await p.locator('#reset').click();assert.equal(await t.raw(KEY),'{}');assert.deepEqual(await t.copies(KEY),[broken]);assert.equal(await p.locator('#storage').innerText(),'');await t.close();
 }
 { // Электротехника: одна запись на заполненное поле, а не на каждую клавишу; ничего не теряется.
  const t=await open('electrical/?ticket=1-59'),p=t.p,first=p.locator('#mcard-1 .fields input');await first.first().waitFor();
  const operations=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('trainer-ticket-history-v1:electrical:op:')).length);
  const inputs=()=>p.evaluate(()=>TrainerVariants.create({slug:'electrical',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state.active.inputs);
  const before=await operations();await first.nth(0).pressSequentially('8.500');assert.equal(await operations(),before);
  await first.nth(0).press('Tab');assert.equal(await operations(),before+1);assert.equal((await inputs())['1'][0],'8.500');
  // The answer typed last is stored even when its button is pressed without leaving the field first.
  await first.nth(1).pressSequentially('-2.1666666667');await first.nth(1).press('Tab');await first.nth(2).pressSequentially('0.75');await first.nth(2).press('Tab');
  await first.nth(3).evaluate(n=>{n.value='1.4166666667';n.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#mcard-1 [data-ticket-check]').click()});
  assert.deepEqual((await inputs())['1'],['8.500','-2.1666666667','0.75','1.4166666667']);
  await p.locator('#mcard-59 .fields input').first().pressSequentially('1.2');await p.reload();await p.locator('#mcard-59 .fields input').first().waitFor();
  assert.equal(await p.locator('#mcard-59 .fields input').first().inputValue(),'1.2');assert.equal(await first.nth(3).inputValue(),'1.4166666667');await t.close();
 }
 { // Электротехника: ответ, который не удалось записать, записывается при следующей возможности; вторая вкладка не теряет поля.
  const t=await open('electrical/?ticket=1'),p=t.p,fields=p.locator('#mcard-1 .fields input');await fields.first().waitFor();
  const inputs=page=>page.evaluate(()=>TrainerVariants.create({slug:'electrical',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state.active.inputs['1']);
  await p.evaluate(()=>{const write=Storage.prototype.setItem;window.full=true;Storage.prototype.setItem=function(k,v){if(window.full)throw new DOMException('full','QuotaExceededError');return write.call(this,k,v)}});
  await fields.nth(0).fill('8.5');await fields.nth(0).press('Tab');assert.equal(await p.locator('#ticket-storage-message').isVisible(),true);
  await p.evaluate(()=>{window.full=false});await p.locator('#mcard-1 [data-assessment-grade="1"]').click();
  assert.equal((await inputs(p))[0],'8.5');assert.equal(await p.locator('#ticket-storage-message').isVisible(),false);
  const other=await t.context.newPage();await other.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await other.goto(p.url(),{waitUntil:'domcontentloaded'});const theirs=other.locator('#mcard-1 .fields input');await theirs.first().waitFor();
  await fields.nth(1).fill('2');await fields.nth(1).press('Tab');await theirs.nth(2).fill('3');await theirs.nth(2).press('Tab');
  assert.deepEqual((await inputs(other)).slice(0,3),['8.5','2','3']);
  // An answer refused in one variant is still in its field after another variant was open.
  await p.evaluate(()=>{window.full=true});await fields.nth(3).fill('4');await fields.nth(3).press('Tab');
  await p.locator('#closeMock').click();await p.locator('#ticket-history-summary').evaluate(n=>{n.closest('details').open=true});await p.locator('[data-ticket-resume]').first().click();
  assert.equal(await fields.nth(3).inputValue(),'4');await p.evaluate(()=>{window.full=false});await p.locator('#ticket-history-summary').click();assert.equal((await inputs(p))[3],'4');
  // A variant resumed after a refusal is the active one: its grade is accepted when space is back.
  await p.locator('#closeMock').click();await p.evaluate(()=>{window.full=true});await p.locator('#ticket-history-summary').evaluate(n=>{n.closest('details').open=true});await p.locator('[data-ticket-resume]').first().click();await fields.nth(3).fill('5');await fields.nth(3).press('Tab');
  await p.evaluate(()=>{window.full=false});await p.locator('#mcard-1 [data-assessment-grade="2"]').click();assert.match(await p.locator('#mcard-1 .mfeedback').innerText(),/Самостоятельно/);assert.equal((await inputs(p))[3],'5');
  // Refused here, then another field of the same task stored by the other tab: both answers stay.
  await p.evaluate(()=>{window.full=true});await fields.nth(0).fill('8.6');await fields.nth(0).press('Tab');await theirs.nth(1).fill('2.5');await theirs.nth(1).press('Tab');
  await p.evaluate(()=>{window.full=false});await p.locator('#ticket-history-summary').click();assert.deepEqual((await inputs(p)).slice(0,2),['8.6','2.5']);
  // Deleted in the other tab: the page says so by closing the variant, not by ignoring what is typed.
  other.on('dialog',d=>d.accept());await other.locator('#ticket-history-summary').evaluate(n=>{n.closest('details').open=true});await other.locator('[data-ticket-delete]').first().click();
  await fields.nth(0).fill('9');await fields.nth(0).press('Tab');await p.waitForFunction(()=>!document.querySelector('#mcard-1'));await t.close();
 }
 { // Электротехника: вариант, который не удалось записать, не пропадает от ввода и записывается целиком, когда место появилось.
  const t=await open('electrical/'),p=t.p;await p.evaluate(()=>{const write=Storage.prototype.setItem;window.full=true;Storage.prototype.setItem=function(k,v){if(window.full)throw new DOMException('full','QuotaExceededError');return write.call(this,k,v)}});
  await p.locator('.tab[data-tab="mock"]').click();await p.locator('#ticket-code-disclosure').evaluate(n=>{n.open=true});await p.locator('#ticket-code').fill('1');await p.locator('#ticket-code').press('Enter');
  const fields=p.locator('#mcard-1 .fields input');await fields.first().waitFor();await fields.nth(0).fill('8.5');await fields.nth(0).press('Tab');await fields.nth(1).fill('2');await fields.nth(1).press('Tab');
  await p.locator('#mcard-1 [data-assessment-grade="1"]').click();assert.match(await p.locator('#mcard-1 .mfeedback').innerText(),/Не удалось сохранить/);
  assert.equal(await fields.nth(0).inputValue(),'8.5');await p.evaluate(()=>{window.full=false});await fields.nth(2).fill('3');await fields.nth(2).press('Tab');
  assert.deepEqual(await p.evaluate(()=>TrainerVariants.create({slug:'electrical',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state.active.inputs['1'].slice(0,3)),['8.5','2','3']);
  // Finished in another tab: the answers are locked here too.
  await p.locator('#mcard-1 [data-assessment-grade="1"]').click();const other=await t.context.newPage();await other.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await other.goto(p.url(),{waitUntil:'domcontentloaded'});await other.locator('#mcard-1').waitFor();await other.locator('#finishMock').click();
  await fields.nth(3).fill('4');await fields.nth(3).press('Tab');await p.waitForFunction(()=>document.querySelector('#mcard-1 .fields input').disabled);await t.close();
 }
 { // Электротехника: повреждённый прогресс виден сразу, а сброс оставляет его копию.
  const KEY='ee-exam-trainer-v1';
  for(const broken of ['{"19":"ok"','{"__gradeEvents":[]}']){
   const t=await open('electrical/',{[KEY]:broken}),p=t.p;assert.match(await p.locator('#overall').innerText(),DAMAGED);
   await p.locator('#task [data-manual-grade="1"]').click();assert.equal(await t.raw(KEY),broken);
   await p.locator('#reset').click();await p.waitForFunction(k=>localStorage.getItem(k)==='{}',KEY);
   assert.deepEqual(await t.copies(KEY),[broken]);assert.doesNotMatch(await p.locator('#overall').innerText(),DAMAGED);await t.close();
  }
 }
 { // Аккаунт: повреждённая запись одного предмета названа, а страница работает.
  const context=await b.newContext(),p=await context.newPage();await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await p.addInitScript(()=>localStorage.setItem('matan-exam-trainer-2027-v1','{"p":[]}'));await p.goto(origin+'account/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>!document.getElementById('login').disabled);assert.match(await p.locator('#summary').innerText(),/Не удалось прочитать.*Математический анализ/);await context.close();
 }
 { // Синхронизация: повреждённая копия в облаке не заменяет исправную запись в браузере.
  const KEY='matan-exam-trainer-2027-v1',good='{"p":{"A1":"ok"}}',context=await b.newContext(),p=await context.newPage();
  await p.route('**/*',r=>{const url=new URL(r.request().url());if(url.pathname.endsWith('/trainer_progress'))return r.fulfill({headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify([{revision:1,payload:{[KEY]:{p:{A1:'ok'},study:{attempts:[]}}}}])});return url.hostname==='127.0.0.1'?r.continue():r.abort()});
  await p.addInitScript(({KEY,good})=>{
   const owner='https://cdrlnohkndbhzfhkwikz.supabase.co:u1';localStorage.setItem(KEY,good);localStorage.setItem('trainers-cloud-browser-owner-v1',owner);localStorage.setItem('trainers-cloud-base-v1:'+owner,JSON.stringify({[KEY]:JSON.parse(good)}));
   window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user:{id:'u1'},access_token:'t'}}})}})};
  },{KEY,good});
  await p.goto(origin+'matan/',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>/Не удалось прочитать.*Математический анализ.*в облаке/.test(document.querySelector('.trainer-sync-status')?.innerText));
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),KEY),good);await context.close();
 }
 console.log('Refused saves and damaged records: matan, diffeq, java, electrical, sync');
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
