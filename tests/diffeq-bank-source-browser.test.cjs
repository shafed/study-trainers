// CHROMIUM=... KATEX_DIST=... node tests/diffeq-bank-source-browser.test.cjs
// Test raw and actual Pages-assembled DU bank, including safe live theory edits.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),os=require('node:os'),fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),vendor=process.env.KATEX_DIST;
assert.ok(vendor&&fs.existsSync(path.join(vendor,'katex.min.js')),'Provide pinned KATEX_DIST');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'du-bank-browser-')),session=path.join(temp,'session');
const revision=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const ctx={window:{},console};vm.runInNewContext(fs.readFileSync(path.join(root,'shared/cards.js'),'utf8'),ctx);
const cards=ctx.window.StudyCards;
const source=fs.readFileSync(path.join(root,'diffeq/bank.js'),'utf8'),parsed=cards.scan(source,'diffeq');
const theorem=parsed.find(c=>c.key==='К1'),title=theorem.fields.find(f=>f.label==='Название'),formula=theorem.fields.find(f=>f.label==='Формулировка · HTML'),practice=parsed.find(c=>c.key==='A1').fields.find(f=>f.label==='Кратко');
const oldName=source.slice(title.attr[0],title.attr[0]+title.attr[1]);
const editedTitle='Проверка живого заголовка',edited=cards.patch(source,'diffeq',parsed,new Map([[title,editedTitle],[formula,'Проверка живой формулировки '+formula.value],[practice,'Проверка задачи '+practice.value]]));
const malicious=source.slice(0,title.start)+title.value+'${globalThis.BAD_DU=true}$'+source.slice(title.end);
const articleCount=(cards.diffeqTheoryBlock(source).html.match(/<article class="q"/g)||[]).length;
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1'),local=decodeURIComponent(url.pathname).replace(/^\/study-trainers\//,''),inSession=local.startsWith('session/');
 const rel=(inSession?local.slice(8):local)+(local.endsWith('/')?'index.html':'');
 const prefix='shared/vendor/katex-0.16.9/';
 const file=rel.startsWith(prefix)?path.join(vendor,rel.slice(prefix.length)):path.join(inSession?session:root,rel);
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',MIME[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
(async()=>{let b;try{
 fs.mkdirSync(session);
 // Copy only runtime source files, without archive assets or large PDFs.
 for(const sub of ['shared',...Object.keys(cards.banks)]){
  fs.mkdirSync(path.join(session,sub),{recursive:true});
  for(const name of fs.readdirSync(path.join(root,sub))){
   const file=path.join(root,sub,name);
   if(/\.(?:html|js|css)$/.test(name)&&fs.statSync(file).isFile())fs.copyFileSync(file,path.join(session,sub,name));
  }
 }
 cp.execFileSync(process.execPath,['tools/build-live-trainers.cjs',session,revision],{cwd:root,stdio:'inherit'});
 const built=fs.readFileSync(path.join(session,'diffeq/index.html'),'utf8');
 assert.ok(built.includes('<!--trainer-live:'),'assembled static theory contains live patch anchors');
 assert.ok(!built.includes('const DU_THEORY_HTML=String.raw'),'assembled markup is not duplicated as JS');
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const origin='http://127.0.0.1:'+server.address().port+'/study-trainers/';
 for(const width of [1280,390]){
  const context=await b.newContext({viewport:{width,height:900}}),p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  let remote=edited;
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.hostname==='127.0.0.1')return r.continue();
   if(u.hostname==='raw.githubusercontent.com'&&u.pathname.endsWith('/diffeq/bank.js'))return r.fulfill({body:remote,contentType:'text/plain',headers:{'access-control-allow-origin':'*'}});
   return r.abort();
  });
  const go=async rel=>{await p.goto(origin+rel,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);};
  const check=async (expected,expectedName)=>{
   assert.equal(await p.locator('#theorySource .q').count(),articleCount);
   assert.equal(await p.locator('#theorySource #qk1 header h4').textContent(),expected);
   assert.equal(await p.locator('#theorySource #qk1').getAttribute('data-name'),expectedName);
   await p.locator('#du-theory-tab').click();await p.locator('#t3').click();await p.locator('#tgrid [data-card="К1"]').click();
   assert.ok((await p.locator('#prob3 h3').textContent()).includes(expectedName));
   assert.equal(await p.locator('#prob3 [data-act="simple-grade"]').count(),3);
  };
  await go('diffeq/');await check(title.value,oldName);
  await go('session/diffeq/');await check(editedTitle,editedTitle);
  assert.match(await p.locator('#theorySource #qk1 .f').textContent(),/Проверка живой формулировки/);
  await p.locator('#du-practice-tab').click();await p.locator('#t1').click();
  assert.match(await p.locator('#tasks1 [data-card="A1"]').getAttribute('title'),/Проверка задачи/);
  remote=malicious;
  await go('session/diffeq/');await check(title.value,oldName);
  assert.equal(await p.evaluate(()=>globalThis.BAD_DU),undefined);
  assert.deepEqual(errors,[]);
  await context.close();
  console.log('DU raw and live theory, practice and fail-closed injection: '+width+'px');
 }
}finally{await b?.close();server.close();fs.rmSync(temp,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1});
