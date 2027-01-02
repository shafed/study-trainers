// Real trainer pages share one PDF viewer. Source links retain native fallback.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'..'),vendor=process.env.KATEX_DIST;
const mime=f=>({'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.pdf':'application/pdf','.woff2':'font/woff2'}[path.extname(f)]||'application/octet-stream');
const server=http.createServer((req,res)=>{
 let rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\/study-trainers\/session\//,'');
 if(rel.endsWith('/')||!rel)rel+='index.html';
 const prefix='shared/vendor/katex-0.16.9/';
 const file=rel.startsWith(prefix)&&vendor?path.join(vendor,rel.slice(prefix.length)):path.join(root,rel);
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',mime(file));fs.createReadStream(file).pipe(res);
});
(async()=>{let b;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const base='http://127.0.0.1:'+server.address().port+'/study-trainers/session/';
 for(const width of [1280,390]){
  const context=await b.newContext({viewport:{width,height:900}}),p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1')return r.continue();
   const k=u.pathname.includes('/katex@0.16.9/dist/')?u.pathname.split('/katex@0.16.9/dist/')[1]:u.pathname.includes('/ajax/libs/KaTeX/0.16.9/')?u.pathname.split('/ajax/libs/KaTeX/0.16.9/')[1]:null;
   if(k&&vendor){const f=path.join(vendor,k);if(fs.existsSync(f))return r.fulfill({path:f,contentType:mime(f)})}return r.abort()});
  const go=async suffix=>{await p.goto(base+suffix,{waitUntil:'domcontentloaded'});await p.locator('.fv-dialog').waitFor({state:'attached'});};
  const open=async(link,expected)=>{
   const href=await link.getAttribute('href');assert.ok(href);
   await link.click();const dialog=p.locator('.fv-dialog[open]');await dialog.waitFor();
   const iframe=dialog.locator('iframe.fv-pdf');assert.equal(await iframe.count(),1);
   const src=decodeURIComponent(await iframe.getAttribute('src'));assert.match(src,expected);
   const response=await p.request.get(src.split('#')[0]);assert.equal(response.ok(),true);assert.match(response.headers()['content-type'],/application\/pdf/);
   assert.equal(await dialog.getByText('Открыть PDF в новой вкладке',{exact:true}).getAttribute('target'),'_blank');
   await dialog.locator('.fv-close').click();assert.equal(await p.locator('.fv-dialog[open]').count(),0);
   assert.equal(await link.evaluate(a=>document.activeElement===a),true);
  };
  // Actual MOTS practice, lecture and book links – no per-subject popup.
  await go('mots/?ticket=Z56-Z59-T%3AD11-Z3-Z84');
  await p.waitForFunction(()=>window.TrainerView?.ready===true);
  const cards=p.locator('#paper article');
  const direct=cards.nth(0).locator('.meta a').first();
  const pdfHref=await direct.getAttribute('href');
  await open(direct,/Пр\.12РР\.pdf#page=1&/);
  await open(cards.nth(1).locator('.meta a').first(),/Лекция 13Р\.pdf#page=3&/);
  const lecture=cards.nth(2).locator('.meta a').first();
  await p.waitForFunction(()=>document.querySelectorAll('#paper article')[2]?.querySelector('.meta a')?.href.includes('/archive/files/mots/'));
  await open(lecture,/Лекция 11Р\.pdf#page=1&/);
  assert.equal(await cards.nth(3).getAttribute('data-ticket-entry'),'p:З3');
  const fordLecture=cards.nth(3).locator('.meta a').first();
  const fordPractice=cards.nth(3).locator('.meta a').nth(1);
  await open(fordLecture,/Лекция 3Р\.pdf#page=12&/);
  await open(fordPractice,/Пр 4РР\.pdf#page=3&/);
  const book=cards.nth(4).locator('.meta a').first();
  await open(book,/Практикум Певзнера \(2013\)\.pdf#page=20&/);
  // All other trainer entry points share the handler, including future archive
  // links that don't carry legacy data-scan-pdf attributes.
  for(const subject of ['matan','diffeq','electrical','java','scilab','glossary']){
   await go(subject+'/');
   await p.evaluate(href=>{const a=document.createElement('a');a.id='source-test';a.href=href;a.textContent='Материал для проверки';document.body.prepend(a)},pdfHref);
   await open(p.locator('#source-test'),/Пр\.12РР\.pdf#page=1&/);
  }
  // Security/UX: no interception for downloads, modifier clicks or external URLs.
  const unhandled=await p.evaluate(href=>{
    const a=document.getElementById('source-test');
    const check=options=>{let accepted;const observer=e=>{accepted=e.defaultPrevented;e.preventDefault()};document.addEventListener('click',observer,{once:true});a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,...options}));return accepted};
    a.href=href;a.download='material.pdf';const download=check({});a.removeAttribute('download');
    const ctrl=check({ctrlKey:true});a.href='https://example.com/unknown.pdf';const external=check({});
    a.href='../archive/';const catalogue=check({});return {download,ctrl,external,catalogue};
  },pdfHref);
  assert.deepEqual(unhandled,{download:false,ctrl:false,external:false,catalogue:false});
  assert.deepEqual(errors,[]);await context.close();console.log('Shared source popup PASS',width);
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
