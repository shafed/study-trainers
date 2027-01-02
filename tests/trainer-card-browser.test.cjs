// CHROMIUM=... KATEX_DIST=... CARD_SHOTS=... node tests/trainer-card-browser.test.cjs
// Test each real trainer at its Pages URL with a temporary guest profile.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const repo=path.resolve(__dirname,'..'),vendor=process.env.KATEX_DIST,shots=process.env.CARD_SHOTS;
const mime=f=>({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.pdf':'application/pdf'}[path.extname(f)]||'application/octet-stream');
const server=http.createServer((req,res)=>{
 let rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\/study-trainers\/session\//,'');
 if(rel.endsWith('/')||!rel)rel+='index.html';
 const file=rel.startsWith('shared/vendor/katex-0.16.9/')&&vendor?path.join(vendor,rel.slice('shared/vendor/katex-0.16.9/'.length)):path.join(repo,rel);
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',mime(file));fs.createReadStream(file).pipe(res);
});
(async()=>{let b;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const root='http://127.0.0.1:'+server.address().port+'/study-trainers/session/';
 b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 for(const width of [1280,390]){
  const ctx=await b.newContext({viewport:{width,height:900},colorScheme:'light',permissions:['clipboard-read','clipboard-write']}),p=await ctx.newPage(),error=[];
  p.on('pageerror',e=>error.push(e.message));
  await p.route('**/*',async r=>{
    const u=new URL(r.request().url());if(u.hostname==='127.0.0.1')return r.continue();
    const katexPath=u.pathname.includes('/katex@0.16.9/dist/')?u.pathname.split('/katex@0.16.9/dist/')[1]:u.pathname.includes('/ajax/libs/KaTeX/0.16.9/')?u.pathname.split('/ajax/libs/KaTeX/0.16.9/')[1]:null;
    if(vendor&&katexPath){
      const f=path.join(vendor,katexPath);if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f,contentType:mime(f)});
    }return r.abort();
  });
  const go=async path=>{await p.goto(root+path,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);};
  const shot=async(card,name)=>{if(shots){fs.mkdirSync(shots,{recursive:true});await card.screenshot({path:path.join(shots,name+'-'+width+'.png')})}};
  const fold=(card,kind)=>card.locator('details[data-trainer-fold="'+kind+'"]').first();
  const open=async d=>{if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click()};
  const unifiedVariant=async(name)=>{
    const tab=p.locator('[data-trainer-tab=variants]');assert.equal(await tab.count(),1,name+' canonical variant tab');
    assert.equal(await tab.evaluate(e=>[...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim())?.textContent.trim()),'Варианты',name+' canonical caption');
    const header=p.locator('.trainer-variant-header:visible');assert.equal(await header.count(),1,name+' common header');
    const finish=p.getByRole('button',{name:'Завершить вариант',exact:true});assert.equal(await finish.count(),1,name+' sole finish');assert.equal(await finish.isEnabled(),false,name+' incomplete disabled');
    assert.ok(await header.getByRole('button',{name:'Закрыть вариант',exact:true}).isVisible(),name+' close in common header');const status=header.locator('.trainer-variant-status:visible');assert.equal(await status.count(),1,name+' single progress line');assert.match(await status.innerText(),/^Оценено 0 из [1-9]\d*$/,name+' only canonical progress');
    assert.equal(await p.getByRole('button',{name:'Свернуть',exact:true}).count()>0?await p.getByRole('button',{name:'Свернуть',exact:true}).first().isVisible():false,false,name+' no redundant picker toggle');
    await shot(header,name+'-variant-header');
  };
  const projection=async(name)=>p.evaluate(name=>{
    const j=k=>JSON.parse(localStorage.getItem(k)||'{}');
    if(name==='matan')return Object.values(j('matan-exam-trainer-2027-v1').study?.attempts||{}).map(x=>[x.grade,x.hints]);
    if(name==='diffeq')return Object.values(j('du-learning-v3').events||{}).filter(x=>x.kind==='attempt').map(x=>[x.grade,x.hints]);
    if(name==='mots')return Object.values(j('trainers-journal-v1').motsRatings||{}).map(x=>[x-1,0]);
    if(name==='electrical')return Object.values(j('ee-exam-trainer-v1')).filter(x=>typeof x==='string').map(x=>[['bad','guided','ok'].indexOf(x),0]);
    const d=j('scilab-exam-trainer-v1');return [...Object.values(d.th||{}),...Object.values(d.tk||{})].map(x=>[['bad','help','ok'].indexOf(x),0]);
  },name);
  const manualGrade=async(card,name,baseline)=>{
    const subject=name.split('-')[0];
    assert.deepEqual(await projection(subject),baseline,name+' reveal/copy changes no canonical grade');
    assert.equal(await card.getByRole('button',{name:'Сбросить просмотр подсказок',exact:true}).count(),0,name+' no redundant reset button');
    if(name.endsWith('-variant'))assert.match(await p.locator('.trainer-variant-status:visible').innerText(),/^Оценено 0 из /);
    await card.locator('[data-assessment-grade="2"]').click();
    assert.deepEqual(await projection(subject),[...baseline,[2,0]],name+' explicit independent grade after comparison');
    if(name.endsWith('-variant'))assert.match(await p.locator('.trainer-variant-status:visible').innerText(),/^Оценено 1 из /);
    await card.getByRole('button',{name:'Отменить оценку',exact:true}).click();
    assert.deepEqual(await projection(subject),baseline,name+' undo restores canonical progress');
    if(name.endsWith('-variant'))assert.match(await p.locator('.trainer-variant-status:visible').innerText(),/^Оценено 0 из /);
  };
  const compact=async(card,name)=>{
    const baseline=await projection(name.split('-')[0]);
    const a=fold(card,'answer'),s=fold(card,'solution');await a.waitFor();await s.waitFor();
    const allFolds=card.locator('details[data-trainer-fold="hint"],details[data-trainer-fold="answer"],details[data-trainer-fold="solution"],details[data-trainer-journal]');
    assert.equal(await card.locator('details[data-trainer-journal]').count(),1,name+' common error journal');
    assert.equal(await card.locator('details[data-trainer-journal]').evaluate(e=>e.open),false,name+' journal closed initially');
    {
      const styles=await allFolds.evaluateAll(nodes=>nodes.map(el=>{
        const pick=(node,props)=>Object.fromEntries(props.map(prop=>[prop,getComputedStyle(node)[prop]]));
        return {panel:pick(el,['backgroundColor','borderTopWidth','borderTopStyle','borderTopColor','paddingTop','paddingRight','paddingBottom','paddingLeft']),
          heading:pick(el.querySelector(':scope > summary'),['backgroundColor','fontSize','fontWeight','fontFamily','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','color','minHeight'])};
      }));
      assert.ok(styles.length>=3,name+' answer, breakdown, journal present');
      for(const style of styles.slice(1))assert.deepEqual(style,styles[0],name+' all disclosures including journal have the same appearance');
    }
    assert.equal(await a.evaluate(e=>e.open),false,name+' fresh answer closed');
    assert.equal(await s.evaluate(e=>e.open),false,name+' fresh breakdown closed');
    assert.equal(await s.locator('.trainer-fold-body').first().isVisible(),false,name+' all controls hidden');
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,name+' no page overflow');
    assert.equal(await card.locator('.katex-error').count(),0,name+' valid math');assert.equal(await p.evaluate(()=>!!window.katex),true,name+' KaTeX actually loaded');
    await shot(card,name+'-compact');
    const copy=a.locator('summary .theorem-copy,summary [data-ee-copy]').first();if(await copy.count()){await copy.click();await p.waitForTimeout(100);}
    await open(a);assert.ok((await a.locator('.trainer-fold-body').first().innerText()).trim(),name+' nonempty visible answer');assert.equal(await s.evaluate(e=>e.open),false,name+' separate answer');
    await a.locator(':scope > summary').click();await open(s);
    assert.equal(await a.evaluate(e=>e.open),false,name+' separate breakdown');
    assert.equal(await s.locator('.trainer-fold-body').first().isVisible(),true,name+' full breakdown visible');
    const gradeButtons=card.locator('[data-assessment-grade]');const labels=await gradeButtons.allTextContents();
    assert.deepEqual(labels.map(t=>t.trim()).sort(),['Повторить','С подсказкой','Самостоятельно'].sort(),name+' exact three common grades');
    assert.equal(await gradeButtons.evaluateAll(nodes=>nodes.every(n=>n.classList.contains('trainer-assessment-button'))),true,name+' shared module renders controls');assert.equal(await gradeButtons.evaluateAll(nodes=>nodes.every(n=>{const style=getComputedStyle(n),panel=getComputedStyle(n.closest('.trainer-assessment-panel'));return style.borderTopWidth==='1px'&&style.borderTopColor===panel.borderTopColor;})),true,name+' thin neutral assessment borders');
    assert.equal(await card.locator('button,label').filter({hasText:/Закончил сам|Воспроизвёл самостоятельно до сверки|действительно воспроизвёл материал/}).count(),0);
    await manualGrade(card,name,baseline);
    assert.equal(await s.locator('button').filter({hasText:/Показать (все )?шаги?|Открыть все подсказки|Скрыть все шаги/}).count(),0,name+' no step control');

  };
  // One opening of an ordinary card keeps one attempt: another button replaces the grade, undo
  // returns the grade from before the opening, and a newer attempt from another tab survives.
  const attempts=(subject,id)=>p.evaluate(([subject,id])=>{
    const j=k=>JSON.parse(localStorage.getItem(k)||'{}');
    return (subject==='matan'?Object.values(j('matan-exam-trainer-2027-v1').study?.attempts||{}).filter(x=>x.key===id):Object.values(j('du-learning-v3').events||{}).filter(x=>x.kind==='attempt'&&x.id===id)).sort((a,b)=>a.time-b.time);
  },[subject,id]);
  const oneGrade=async(card,name,id,reopen,leaveAndReturn=async()=>{})=>{
    const subject=name.split('-')[0],press=g=>card.locator('[data-assessment-grade="'+g+'"]').click(),undo=()=>card.getByRole('button',{name:'Отменить оценку',exact:true}).click();
    const saved=async(expected,what)=>assert.deepEqual((await attempts(subject,id)).map(x=>[x.grade,x.hints]),expected,name+' '+what);
    await reopen();await saved([],'starts ungraded');
    await press(2);await saved([[2,0]],'first grade');assert.equal(await card.locator('[data-assessment-grade]:disabled').count(),0,name+' grades stay available');
    await leaveAndReturn();await press(0);await saved([[0,0]],'another grade replaces the first');
    assert.deepEqual(await card.locator('[data-assessment-grade][aria-pressed=true]').evaluateAll(nodes=>nodes.map(n=>n.dataset.assessmentGrade)),['0'],name+' shows the current grade');
    const same=await attempts(subject,id);await press(0);assert.deepEqual(await attempts(subject,id),same,name+' same grade changes nothing');
    await undo();await saved([],'undo returns the ungraded card');
    await press(1);await reopen();await press(2);await saved([[1,0],[2,0]],'a new opening adds an attempt');
    await press(0);await saved([[1,0],[0,0]],'only the attempt of this opening is replaced');
    await undo();await saved([[1,0]],'undo returns the grade from before the opening');
    await press(2);const last=(await attempts(subject,id)).at(-1);
    await p.evaluate(([subject,id,last])=>{
      const k=subject==='matan'?'matan-exam-trainer-2027-v1':'du-learning-v3',v=JSON.parse(localStorage.getItem(k)),key='other-tab '+id,entry={...last,time:last.time+1000,grade:0};
      if(subject==='matan')v.study.attempts[key]=entry;else v.events[key]={...entry,key};localStorage.setItem(k,JSON.stringify(v));
    },[subject,id,last]);
    const newer=await attempts(subject,id);assert.equal(newer.length,3);
    await press(1);assert.deepEqual(await attempts(subject,id),newer,name+' conflict keeps the newer attempt');
    assert.match(await card.locator('.trainer-assessment-panel [role=status]').innerText(),/^Не удалось изменить оценку/,name+' conflict is reported');
    await undo();assert.deepEqual(await attempts(subject,id),newer,name+' undo keeps the newer attempt');
  };
  // A grade in an active variant remains editable after other cards and a page reload.
  const variantEdit=async(subject,selector,id,otherId)=>{
    const cards=p.locator(selector),first=cards.nth(0),second=cards.nth(1);
    const press=(card,g)=>card.locator('[data-assessment-grade="'+g+'"]').click();
    const before=(await attempts(subject,id)).length,otherBefore=(await attempts(subject,otherId)).length;
    await press(first,2);await press(second,1);
    assert.equal((await attempts(subject,id)).length,before+1);
    await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);
    assert.equal(await first.locator('[data-assessment-grade]:disabled').count(),0,subject+' editable after reload');
    assert.equal(await first.locator('[data-assessment-grade="2"]').getAttribute('aria-pressed'),'true');
    await first.getByRole('button',{name:'Отменить оценку',exact:true}).click();
    assert.equal((await attempts(subject,id)).length,before,subject+' any card can be cancelled after reload');
    assert.equal(await first.locator('[data-assessment-grade][aria-pressed=true]').count(),0);
    assert.equal((await attempts(subject,otherId)).length,otherBefore+1);
    assert.match(await p.locator('.trainer-variant-status:visible').innerText(),/^Оценено 1 из /);
    await press(first,2);await press(first,0);
    const corrected=await attempts(subject,id);
    assert.equal(corrected.length,before+1,subject+' correction does not duplicate attempt');
    assert.equal(corrected.at(-1).grade,0);
    assert.equal(await first.locator('[data-assessment-grade="0"]').getAttribute('aria-pressed'),'true');
    assert.equal((await attempts(subject,otherId)).length,otherBefore+1);
    assert.equal((await attempts(subject,otherId)).at(-1).grade,1);
    await press(first,0);assert.deepEqual(await attempts(subject,id),corrected,subject+' same grade is no-op');
    await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);
    await first.getByRole('button',{name:'Отменить оценку',exact:true}).click();
    assert.equal((await attempts(subject,id)).length,before,subject+' cancelling a corrected grade removes only this attempt');
    assert.equal(await first.locator('[data-assessment-grade][aria-pressed=true]').count(),0);
    assert.match(await p.locator('.trainer-variant-status:visible').innerText(),/^Оценено 1 из /);
  };
  await go('matan/');
  await p.locator('[data-card="Д31"]').click();const mt=p.locator('#thcard');
  assert.equal(await fold(mt,'statement').evaluate(e=>e.open),false);assert.equal(await fold(mt,'proof').evaluate(e=>e.open),false);
  await shot(mt,'matan-theory');await open(fold(mt,'statement'));assert.equal(await fold(mt,'proof').evaluate(e=>e.open),false);
  await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A1"]').click();const mp=p.locator('#pcard');
  await compact(mp,'matan-practice');assert.ok(await mp.locator('.step').count()>1);assert.equal(await fold(mp,'solution').evaluate(e=>e.open),true);await shot(mp,'matan-breakdown');
  await go('matan/');await p.locator('[data-tab="practice"]').click();
  await oneGrade(mp,'matan-practice','p:A1:problem',()=>p.locator('[data-card="A1"]').click(),async()=>{await p.locator('[data-tab="theory"]').click();await p.locator('[data-card="Ф1"]').click();await p.locator('[data-tab="practice"]').click()});
  await p.locator('[data-tab="theory"]').click();
  await oneGrade(mt,'matan-theory','th:31:proof',()=>p.locator('[data-card="Д31"]').click(),async()=>{await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A2"]').click();await p.locator('[data-tab="theory"]').click()});
  await go('matan/?ticket=I9-E8');await unifiedVariant('matan');await compact(p.locator('#tickets [data-ticket-card]').first(),'matan-variant');await variantEdit('matan','#tickets [data-ticket-card]','p:I9:problem','p:E8:problem');
  await go('diffeq/');await p.locator('[data-trainer-tab=theory]').click();await p.locator('#t3').click();const dt=p.locator('#prob3');
  assert.equal(await fold(dt,'statement').evaluate(e=>e.open),false);assert.equal(await fold(dt,'proof').evaluate(e=>e.open),false);
  await shot(dt,'diffeq-theory');await open(fold(dt,'statement'));assert.equal(await fold(dt,'proof').evaluate(e=>e.open),false);await shot(dt,'diffeq-theory-formulation');
  await p.locator('[data-trainer-tab=practice]').click();await p.locator('#t1').click();await compact(p.locator('#prob1'),'diffeq-practice');
  await oneGrade(p.locator('#prob1'),'diffeq-practice','B2',()=>p.locator('#tasks1 [data-card="B2"]').click(),async()=>{await p.locator('#t2').click();await p.locator('#tasks2 [data-card^=C]').first().click();await p.locator('#t1').click()});
  await p.locator('[data-trainer-tab=theory]').click();
  await oneGrade(dt,'diffeq-theory','К2',()=>p.locator('#tgrid [data-card="К2"]').click(),async()=>{await p.locator('[data-trainer-tab=practice]').click();await p.locator('#tasks1 [data-card^=B]').first().click();await p.locator('[data-trainer-tab=theory]').click()});
  await p.locator('#t5').click();await oneGrade(p.locator('#broadCard'),'diffeq-questions','Q2',async()=>{await p.locator('#broadSelect').selectOption('Q1');await p.locator('#broadSelect').selectOption('Q2')});
  await go('diffeq/?ticket=E3-F5-T:K7');await unifiedVariant('diffeq');await compact(p.locator('#tickets [data-ticket-entry]').first(),'diffeq-variant');await variantEdit('diffeq','#tickets [data-ticket-entry]','E3','F5');
  await go('mots/');await p.locator('#tabs button').filter({hasText:'Задачи'}).click();await p.locator('#search').fill('40');const m=p.locator('#view article');await compact(m,'mots-practice');
  assert.equal(await fold(m,'hint').evaluate(e=>e.open),false);assert.ok(await fold(m,'solution').locator('.work').count()>0);await shot(m,'mots-breakdown');
  // Check every real practice answer, including a named concluding section.
  const checkFordGraph=async(card,n,mode)=>{
    const condition=card.locator('svg.mots-ford-graph').first(),a=fold(card,'answer'),s=fold(card,'solution');
    assert.ok(await condition.isVisible(),'Ford #'+n+' visible directed graph in condition');
    const edges=condition.locator('g[data-from]');
    assert.equal(await edges.count(),n===3?27:4,'Ford graph source edge count');
    assert.equal(await condition.locator('g.shortest[data-from],rect').count(),0,'no answer leak or rectangular backgrounds');
    await open(a);await open(s);
    const answer=a.locator('svg.mots-ford-graph.ford-final'),solution=s.locator('svg.mots-ford-graph.ford-final');
    const stages=s.locator('svg.mots-ford-graph.ford-stage');assert.equal(await stages.count(),n===3?4:3,'Ford relaxation stages');assert.equal(await a.locator('.ford-stage').count(),0,'answer contains final graph only');
    const expected=n===3?['7','14','11','20']:['9','9','6'];
    assert.deepEqual(await stages.evaluateAll(nodes=>nodes.map(x=>x.querySelector('[data-vertex="'+(x.classList.contains('graph-3')?'t':'T')+'"]').dataset.label)),n===3?['∞','∞','∞','20']:expected,'target labels at each stage');
    assert.ok(await stages.evaluateAll(nodes=>nodes.every(x=>x.querySelectorAll('g.relaxed[data-from]').length>0)),'each stage highlights improved edges');
    assert.equal(await answer.innerHTML(),await solution.innerHTML(),'identical highlighted Ford paths');
    assert.equal(await answer.locator('g.shortest[data-from]').count(),n===3?5:3);
    const length=await answer.locator('g.shortest[data-from]').evaluateAll(nodes=>nodes.reduce((sum,node)=>sum+Number(node.dataset.weight),0));
    assert.equal(length,n===3?20:6,'highlighted Ford path length');
    assert.equal(await answer.locator('g[data-from]').count(),await edges.count(),'answer retains all edges');
    await shot(condition,'mots-'+mode+'-ford-condition-'+n);await shot(answer,'mots-'+mode+'-ford-answer-'+n);
  };
  const answerPlots={37:'locus',39:'phase',45:'nyquist'};
  const checkAnswerPlot=async(card,name)=>{
    const a=fold(card,'answer'),s=fold(card,'solution'),canvas=a.locator('canvas[data-plot="'+name+'"]');
    assert.equal(await canvas.count(),1,name+' graph in answer');
    assert.equal(await canvas.isVisible(),false,name+' hidden before answer');
    assert.equal(await s.evaluate(e=>e.open),false,name+' solution closed');
    await open(a);
    assert.equal(await canvas.isVisible(),true,name+' visible in answer');
    assert.ok(await canvas.evaluate(e=>e.getContext('2d').getImageData(0,0,e.width,e.height).data.some((v,i)=>i%4===3&&v>0)),name+' canvas actually drawn');
    assert.equal(await s.evaluate(e=>e.open),false,name+' still no solution open');
    await open(s);
    const solutionCanvas=s.locator('canvas[data-plot="'+name+'"]');
    assert.equal(await solutionCanvas.count(),1,name+' graph also in breakdown');
    assert.equal(await solutionCanvas.isVisible(),true,name+' visible in breakdown');
    assert.equal(await canvas.evaluate(e=>e.toDataURL()),await solutionCanvas.evaluate(e=>e.toDataURL()),name+' both graphs identical');
    await shot(solutionCanvas,'mots-breakdown-'+name);
    await shot(a,'mots-answer-'+name);
  };
  const freqKinds={44:'mikhailov',54:'inertial',55:'bode',56:'allpass',57:'integral',58:'delay',59:'mikhailov'};
  const sourceExpected={54:2,55:3,56:5,57:6,58:7};
  const checkFrequencyPlot=async(card,n,mode)=>{
    const a=fold(card,'answer'),s=fold(card,'solution'),plot=a.locator('.trainer-frequency-plots[data-frequency-kind="'+freqKinds[n]+'"]');
    assert.equal(await plot.count(),1,'frequency graph belongs to answer #'+n);
    assert.equal(await plot.first().isVisible(),false,'hidden before answer #'+n);
    assert.equal(await s.evaluate(e=>e.open),false,'solution closed #'+n);
    await open(a);
    assert.equal(await plot.first().isVisible(),true,'frequency graph visible #'+n);
    assert.equal(await plot.locator('svg.trainer-frequency-plot').count(),({54:4,55:2,59:2})[n]||1,'frequency SVG rendered #'+n);
    const size=await plot.first().boundingBox(),bounds=await card.boundingBox();
    assert.ok(size.width<=bounds.width&&size.width<=width,'frequency graph fits layout #'+n);
    assert.equal(await s.evaluate(e=>e.open),false,'still no solution open #'+n);
    await open(s);
    const solutionPlot=s.locator('.trainer-frequency-plots[data-frequency-kind="'+freqKinds[n]+'"]');
    assert.equal(await solutionPlot.count(),1,'one graph in breakdown #'+n);
    assert.ok(await solutionPlot.isVisible(),'breakdown graph visible #'+n);
    assert.equal(await plot.innerHTML(),await solutionPlot.innerHTML(),'identical data-driven graphs #'+n);
    await shot(solutionPlot,'mots-'+mode+'-breakdown-frequency-'+n);
    if(n===54){
      const expressions=await s.locator('annotation[encoding="application/x-tex"]').allTextContents();
      assert.ok(expressions.some(x=>x.includes('P(\\omega)=\\frac{k}')));
      assert.ok(expressions.some(x=>x.includes('Q(\\omega)=-\\frac{kT\\omega}')));
      assert.ok(expressions.some(x=>x.includes('A(\\omega)=\\sqrt')&&x.includes('=\\frac{k}{\\sqrt')));
      assert.ok(expressions.some(x=>x.includes('=-\\arctan(T\\omega)')));
      assert.ok(expressions.some(x=>x.includes('L(\\omega)=20\\lg A(\\omega)')&&x.includes('-10\\lg')));
      assert.equal(await s.locator('.katex-error').count(),0);
      assert.ok((await a.locator('annotation[encoding="application/x-tex"]').allTextContents()).some(x=>x.includes('L=20\\lg k-10\\lg')));
    }
    if(sourceExpected[n]){
      const source=card.locator('.meta a').filter({hasText:'Практика 12, с. 1 · №'+sourceExpected[n]});
      assert.equal(await source.count(),1,'practice source #'+n);
      assert.match(decodeURIComponent(await source.getAttribute('href')),/Практики\/Пр\.12РР\.pdf#page=1$/);
    }
    if(n===59){
      const source=card.locator('.meta a').filter({hasText:'Лекция 13, с. 3–4 · пример №2'});
      assert.equal(await source.count(),1,'lecture source #'+n);
      assert.match(decodeURIComponent(await source.getAttribute('href')),/Лекции\/Лекция 13Р\.pdf#page=3$/);
    }
    await shot(a,'mots-'+mode+'-frequency-'+n);
  };
  for(let n=1;n<=91;n++){
    await p.locator('#search').fill(String(n));
    const a=fold(p.locator('#view article'),'answer');
    if(n===3||n===4)await checkFordGraph(p.locator('#view article'),n,'practice');
    else if(answerPlots[n])await checkAnswerPlot(p.locator('#view article'),answerPlots[n]);
    else if(freqKinds[n])await checkFrequencyPlot(p.locator('#view article'),n,'practice');
    else await open(a);
    assert.ok((await a.locator('.trainer-fold-body').innerText()).trim(),'МОТС №'+n+' visible answer');
    if(n===48){assert.match(await a.locator('.trainer-fold-body').textContent(),/глобальным минимумом/);await shot(p.locator('#view article'),'mots-48-answer');}
    if(n===52){const card=p.locator('#view article'),plot=fold(card,'solution').locator('.trainer-linear-plot');assert.equal(await plot.isVisible(),false);await open(fold(card,'solution'));assert.equal(await plot.isVisible(),true);assert.match(await plot.getAttribute('aria-label'),/\(3; 1\).*11/);const size=await plot.boundingBox(),bounds=await card.boundingBox();assert.ok(size.width<=bounds.width&&size.width<=width,'LP graph fits layout');await shot(card,'mots-52-graph');}

    const practiceCard=p.locator('#view article'),full=fold(practiceCard,'solution');
    await open(full);
    assert.ok((await full.locator('.trainer-fold-body').innerText()).trim(),'МОТС №'+n+' visible breakdown');
    const result=full.locator('.work.result').last();
    assert.equal(await result.locator('h3').innerText(),'Ответ','МОТС №'+n+' explicit final answer in breakdown');
    assert.equal(await result.evaluate(e=>e.nextElementSibling?.classList.contains('work')||false),false,'МОТС №'+n+' result is last');
    const answerText=el=>{const copy=el.cloneNode(true);copy.querySelectorAll('h3,.proof-footnote,.katex-html,canvas,svg').forEach(n=>n.remove());return copy.textContent.trim();};
    const original=await a.locator('.work.result').last().evaluate(answerText);
    const repeated=await result.evaluate(answerText);
    assert.equal(repeated,original,'МОТС №'+n+' final result uses identical answer content');
    assert.equal(await practiceCard.locator('.katex-error').count(),0,'МОТС №'+n+' valid KaTeX');
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,'МОТС №'+n+' page fits viewport');
  }
  for(const n of [3,4]){await go('mots/?ticket=Z'+n);await checkFordGraph(p.locator('#paper article').first(),n,'variant')};
  for(const [n,name] of Object.entries(answerPlots)){
    await go('mots/?ticket=Z'+n);
    await checkAnswerPlot(p.locator('#paper article').first(),name);
  }
  for(const n of Object.keys(freqKinds).map(Number)){
    await go('mots/?ticket=Z'+n);
    await checkFrequencyPlot(p.locator('#paper article').first(),n,'variant');
  }
  await go('mots/?ticket=T%3AD11');const phaseCard=p.locator('#paper article').first(),phaseMaterial=fold(phaseCard,'material');await open(phaseMaterial);
  const phaseNote=phaseMaterial.locator('.mots-math-note-phase .proof-footnote');assert.equal(await phaseNote.innerText(),'1');
  const phaseFormula=phaseMaterial.locator('.mots-math-note-phase .katex-display');
  assert.ok(await phaseFormula.evaluate(e=>e.scrollWidth<=e.clientWidth+1),'phase formula must fit, including mobile');
  assert.ok((await phaseFormula.locator('annotation[encoding="application/x-tex"]').allTextContents()).some(x=>x.includes('\\arg W(j\\omega)')),'phase argument visible');
  await phaseNote.click();const phaseDialog=p.locator('.proof-note-dialog[open]');assert.ok(await phaseDialog.isVisible());
  assert.ok((await phaseDialog.locator('annotation[encoding="application/x-tex"]').allTextContents()).some(x=>x.includes('begin{cases}')&&x.includes('mathrm{IV}')));
  assert.equal(await phaseDialog.locator('.katex-error').count(),0);
  await shot(phaseDialog,'mots-d11-phase-note');await phaseDialog.locator('.proof-note-close').click();assert.equal(await p.locator('.proof-note-dialog[open]').count(),0);
  await go('mots/?ticket=Z48');await unifiedVariant('mots');await compact(p.locator('#paper article').first(),'mots-variant');
  const mc=p.locator('#paper article').first(),mBefore=await projection('mots');
  await mc.locator('[data-assessment-grade="2"]').click();await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);
  await mc.locator('[data-assessment-grade="0"]').click();await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);
  await mc.getByRole('button',{name:'Отменить оценку',exact:true}).click();
  assert.deepEqual(await projection('mots'),mBefore,'MOTS cancel after reload restores earlier canonical grade');
  assert.match(await p.locator('.trainer-variant-status:visible').innerText(),/^Оценено 0 из /);
  assert.match(await fold(p.locator('#paper article').first(),'answer').locator('.trainer-fold-body').textContent(),/глобальным минимумом/);
  await go('mots/?ticket=Z52');const lpCard=p.locator('#paper article').first(),lpPlot=fold(lpCard,'solution').locator('.trainer-linear-plot');assert.equal(await lpPlot.isVisible(),false);await open(fold(lpCard,'solution'));assert.equal(await lpPlot.isVisible(),true);assert.match(await lpPlot.getAttribute('aria-label'),/\(3; 1\).*11/);await open(fold(lpCard,'answer'));assert.equal(await fold(lpCard,'answer').locator('.trainer-linear-plot').innerHTML(),await lpPlot.innerHTML());
  // Simulate editing only the condition in bank.js; the old explanation stays unchanged.
  const lpSource=fs.readFileSync(path.join(repo,'mots/bank.js'),'utf8'),lpEdited=lpSource.split('\n').map(line=>line.startsWith('["З52"')?line.replace('F=3x+2y','F=x+4y').replace('y\\\\le3','y\\\\le2'):line).join('\n');
  assert.notEqual(lpEdited,lpSource);
  const lpRoute='**/mots/bank.js*';await p.route(lpRoute,r=>r.fulfill({body:lpEdited,contentType:'application/javascript'}));
  await go('mots/?ticket=Z52');const changedCard=p.locator('#paper article').first();await open(fold(changedCard,'solution'));assert.match(await fold(changedCard,'solution').locator('.trainer-linear-plot').getAttribute('aria-label'),/\(2; 2\).*10/);
  await p.unroute(lpRoute);

  await go('electrical/');await p.locator('#tiles button[data-card="19"]').click();const ep=p.locator('#task');await compact(ep,'electrical-practice');assert.ok(await ep.locator('#steps .step').count()>1);assert.equal(await ep.locator('.ee-card-meta a').filter({hasText:'Шпаргалка'}).count(),1);await shot(ep,'electrical-breakdown');await ep.locator('[data-manual-grade="1"]').click();assert.equal(await ep.locator('#practice-grade-status').textContent(),'Оценка: С подсказкой');assert.equal(await ep.locator('#feedback').textContent(),'');assert.equal(await ep.locator('#practice-undo').textContent(),'Отменить оценку');assert.ok(await ep.locator('#practice-rating #practice-grade-status').count());await ep.locator('#practice-undo').click();assert.equal(await ep.locator('#practice-grade-status').textContent(),'Не оценено');
  await ep.locator('[data-manual-grade="1"]').click();await ep.locator('[data-manual-grade="2"]').click();await ep.locator('#practice-undo').click();assert.equal(await ep.locator('#practice-grade-status').textContent(),'Оценка: С подсказкой','electrical undo returns the previous grade');assert.equal(await ep.locator('#practice-undo').isVisible(),false);await p.evaluate(()=>localStorage.removeItem('ee-exam-trainer-v1'));
  await go('electrical/?ticket=N48');await unifiedVariant('electrical');await compact(p.locator('#mcard-19'),'electrical-variant');const ecard=p.locator('#mcard-19');await ecard.locator('[data-ticket-grade="1"]').click();assert.equal(await ecard.locator('.mfeedback').textContent(),'Оценка: С подсказкой');assert.equal(await ecard.locator('[data-ticket-undo]').textContent(),'Отменить оценку');assert.ok(await ecard.locator('.trainer-assessment-panel .mfeedback').count());await ecard.locator('[data-ticket-undo]').click();assert.equal(await ecard.locator('.mfeedback').textContent(),'Не оценено');
  await go('scilab/');await p.locator('#t2').click();await compact(p.locator('#tkcard'),'scilab-practice');
  await go('scilab/?ticket=B1-G2');await unifiedVariant('scilab');await compact(p.locator('#tt'),'scilab-variant');
  assert.deepEqual(error,[],width+' page errors');await ctx.close();
  console.log('Compact card parity, all five trainers: '+width+'px');
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
