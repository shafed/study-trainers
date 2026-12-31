// Opt-in real browser regression: old cached Pages HTML must run against the
// newly assembled Pages asset tree, and new HTML must pin every local dependency.
// KATEX_DIST=... [SUPABASE_DIST=...] CHROMIUM=... node tests/trainer-versioned-pages-browser.test.cjs
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path');
const fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto'),vm=require('node:vm'),cp=require('node:child_process');
const {chromium}=require('playwright');
const repo=path.resolve(__dirname,'..');
const {LEGACY_SESSION,LEGACY_STABLE}=require('../tools/version-shared-assets.cjs');
const git=(...args)=>cp.execFileSync('git',args,{cwd:repo,maxBuffer:40*1024*1024});
const revision=git('rev-parse','HEAD').toString().trim();
const subjects=['matan','diffeq','mots','electrical','scilab','java','glossary'];
const vendor=process.env.KATEX_DIST,supabase=process.env.SUPABASE_DIST;
assert.ok(vendor&&fs.existsSync(path.join(vendor,'katex.min.js')),'Provide pinned KATEX_DIST');
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const nameDigest=/\.([0-9a-f]{12,64})\.(?:js|css)$/;
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'trainer-versioned-pages-')),site=path.join(temp,'site'),session=path.join(site,'session'),oldSession=path.join(temp,'old','session');
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.svg':'image/svg+xml'};
function archive(rev,to){
  // Archive exact public runtime source files, not unrelated PDFs or test code.
  const paths=git('ls-tree','-r','--name-only',rev).toString().trim().split('\n').filter(f=>
    /\.(html|js|css|json)$/.test(f)&&(/^(?:shared|account|archive|matan|diffeq|diffeq-theory|mots|electrical|scilab|java|glossary)\//.test(f)||/^[^/]+\.html$/.test(f))&&!f.startsWith('archive/files/'));
  const tar=path.join(temp,sha(to)+'.tar');fs.mkdirSync(to,{recursive:true});
  git('archive','--output='+tar,rev,'--',...paths);
  cp.execFileSync('tar',['-xf',tar,'-C',to]);fs.unlinkSync(tar);
}
function visit(root,callback){
  for(const entry of fs.readdirSync(root,{withFileTypes:true})){
    if(entry.name==='session')continue;
    const file=path.join(root,entry.name);if(entry.isDirectory())visit(file,callback);else if(entry.isFile())callback(file);
  }
}
function resolveAsset(root,relative){
  const prefix='shared/vendor/katex-0.16.9/';
  if(relative.startsWith(prefix))return path.join(vendor,relative.slice(prefix.length));
  const sup='shared/vendor/supabase-2.120.0/';
  if(relative.startsWith(sup)&&supabase)return path.join(supabase,relative.slice(sup.length));
  return path.join(root,relative);
}
function staticCheck(root,rev){
  let count=0;visit(root,file=>{
    if(!file.endsWith('.html'))return;
    const rel=path.relative(root,file).split(path.sep).join('/'),html=fs.readFileSync(file,'utf8');
    // Match only real tags, not script string literals containing pseudo-tags.
    for(const m of html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<link\b[^>]*>/gi)){
      const tag=m[0].match(/^<[^>]+>/)?.[0]||'',value=tag.match(/\b(?:src|href)\s*=\s*["']([^"']+)["']/i)?.[1];
      if(!value||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value))continue;
      const resolved=path.posix.normalize(path.posix.join(path.posix.dirname(rel),decodeURIComponent(value.split(/[?#]/)[0])));
      if(!/\.(?:js|css)$/.test(resolved))continue;
      // Supabase editor is not exercised in this test unless its pinned vendor is available.
      if(resolved.startsWith('shared/vendor/supabase-2.120.0/')&&!supabase)continue;
      const target=resolveAsset(root,resolved);assert.ok(fs.existsSync(target),rel+' missing '+resolved);
      if(resolved.startsWith('shared/vendor/'))continue;
      const digest=resolved.match(nameDigest)?.[1];
      assert.ok(digest,rel+' unversioned local script/stylesheet '+resolved);
      assert.equal(sha(fs.readFileSync(target)).slice(0,digest.length),digest,rel+' digest matches served bytes');
      count++;
      if(/voice\.[a-f0-9]+\.js$/.test(resolved)){
        const worker=tag.match(/data-worker-src="([^"]+)"/)?.[1];assert.ok(worker,rel+' worker pinned');
        const workerPath=path.posix.join(path.posix.dirname(resolved),worker),h=workerPath.match(nameDigest)?.[1];
        assert.ok(h,rel+' worker hash');assert.equal(sha(fs.readFileSync(path.join(root,workerPath))).slice(0,h.length),h,rel+' worker bytes');
      }
    }
    const meta=html.match(/<meta name="trainer-live"[^>]+>/)?.[0];
    if(meta){const mrev=meta.match(/data-revision="([^"]+)"/)?.[1],digest=meta.match(/data-manifest="([^"]+)"/)?.[1];
      assert.equal(mrev,rev);const body=fs.readFileSync(path.join(path.dirname(file),'trainer-live.'+rev+'.json'));
      assert.equal(sha(body),digest);const parsed=JSON.parse(body);
      assert.equal(parsed.revision,rev);assert.equal(parsed.source,meta.match(/data-source="([^"]+)"/)?.[1]);assert.ok(parsed.fields.length>0);
      assert.equal(fs.existsSync(path.join(path.dirname(file),'trainer-live.json')),false,'no unsafe raw manifest');
    }
  });assert.ok(count>20,'public assets checked');return count;
}
function rawLegacy(root,rev){
  let count=0;
  for(const f of git('ls-tree','-r','--name-only',rev).toString().trim().split('\n')){
    if(!/^(?:shared|account|archive|matan|diffeq|diffeq-theory|mots|electrical|scilab|java|glossary)\//.test(f)||!(/\.(js|css)$/.test(f))||f.startsWith('archive/files/'))continue;
    assert.deepEqual(fs.readFileSync(path.join(root,f)),git('show',rev+':'+f),'frozen historical raw path '+f);count++;
  }
  assert.ok(count>10);return count;
}
let legacy=false;
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://127.0.0.1'),url=decodeURIComponent(u.pathname);
  const local=url.replace(/^\/study-trainers\//,'');
  const inSession=local.startsWith('session/'),relative=(inSession?local.slice(8):local)+(local.endsWith('/')?'index.html':'');
  const root=inSession?session:site;
  const file=legacy&&inSession&&relative.endsWith('.html')?path.join(oldSession,relative):resolveAsset(root,relative);
  if(!file.startsWith(temp+'/')&&!relative.startsWith('shared/vendor/')){res.writeHead(403);res.end();return}
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
  res.setHeader('content-type',MIME[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
(async()=>{let b;try{
  archive(LEGACY_STABLE,site);archive(revision,session);archive(LEGACY_SESSION,oldSession);
  // Cached old HTML uses historical build-live projection and pre-migration raw dependencies.
  const builder=path.join(temp,'legacy-build.cjs');fs.writeFileSync(builder,git('show',LEGACY_SESSION+':tools/build-live-trainers.cjs'));
  cp.execFileSync(process.execPath,[builder,oldSession,LEGACY_SESSION],{cwd:repo,stdio:'inherit'});
  const oldTheme=fs.readFileSync(path.join(oldSession,'shared/theme.css')),themeName='theme.'+sha(oldTheme).slice(0,12)+'.css';
  visit(oldSession,f=>{if(f.endsWith('.html')){const body=fs.readFileSync(f,'utf8');fs.writeFileSync(f,body.replaceAll('shared/theme.css"','shared/'+themeName+'"'))}});
  cp.execFileSync(process.execPath,['tools/build-live-trainers.cjs',session,revision],{cwd:repo,stdio:'inherit'});
  cp.execFileSync(process.execPath,['tools/version-shared-assets.cjs',site,LEGACY_STABLE,revision],{cwd:repo,stdio:'inherit'});
  const staticCount=staticCheck(site,LEGACY_STABLE)+staticCheck(session,revision);
  const rawCount=rawLegacy(site,LEGACY_STABLE)+rawLegacy(session,LEGACY_SESSION);
  assert.deepEqual(fs.readFileSync(path.join(session,'shared',themeName)),oldTheme,'historical 12-digit theme retained');
  console.log('Verified '+staticCount+' fingerprinted references and '+rawCount+' exact historical raw assets');
  // Simulate compatible data-only change without committing or contacting remote service.
  const sandbox={window:{},console};
  vm.runInNewContext(fs.readFileSync(path.join(repo,'shared/cards.js'),'utf8'),sandbox);
  const sourcePaths=Object.fromEntries(subjects.map(subject=>[subject,sandbox.window.StudyCards.sourcePath(subject,git('show',revision+':'+subject+'/index.html').toString('utf8'))]));
  const raw=git('show',revision+':'+sourcePaths.matan).toString('utf8');
  const cards=sandbox.window.StudyCards.scan(raw,'matan'),field=cards.find(c=>c.key==='A1').fields.find(f=>f.label==='Название');
  const changedTitle=field.value+' — контроль манифеста';
  const edited=sandbox.window.StudyCards.patch(raw,'matan',cards,new Map([[field,changedTitle]]));
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port+'/study-trainers/';
  b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  for(const width of [1280,390]){
    const ctx=await b.newContext({viewport:{width,height:900}}),p=await ctx.newPage(),errors=[],failedAssets=[],requests=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('request',req=>requests.push(req.url()));
    p.on('response',res=>{if(res.status()>=400&&res.url().startsWith(origin)&&/\.(js|css)(?:\?|$)/.test(res.url()))failedAssets.push(res.url())});
    let corruptManifest=false;
    await p.route('**/*',async r=>{
      const u=new URL(r.request().url());
      if(u.hostname==='127.0.0.1'){
        if(corruptManifest&&u.pathname.endsWith('trainer-live.'+revision+'.json'))return r.fulfill({contentType:'application/json',body:'{"subject":"matan","revision":"wrong"}'});
        return r.continue();
      }
      if(u.hostname==='raw.githubusercontent.com'&&u.pathname.endsWith('/'+sourcePaths.matan))return r.fulfill({body:edited,contentType:'text/plain',headers:{'access-control-allow-origin':'*'}});
      if(u.hostname==='raw.githubusercontent.com'&&subjects.some(s=>u.pathname.endsWith('/'+s+'/index.html')||u.pathname.endsWith('/'+sourcePaths[s]))){
        const subject=subjects.find(s=>u.pathname.endsWith('/'+s+'/index.html')||u.pathname.endsWith('/'+sourcePaths[s]));const requested=u.pathname.endsWith('/'+sourcePaths[subject])?sourcePaths[subject]:subject+'/index.html';return r.fulfill({body:git('show',revision+':'+requested).toString(),contentType:'text/plain',headers:{'access-control-allow-origin':'*'}});
      }
      const k=u.pathname.includes('/katex@0.16.9/dist/')?u.pathname.split('/katex@0.16.9/dist/')[1]:u.pathname.includes('/ajax/libs/KaTeX/0.16.9/')?u.pathname.split('/ajax/libs/KaTeX/0.16.9/')[1]:null;
      if(k){const f=path.join(vendor,k);if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f,contentType:MIME[path.extname(f)]||'application/octet-stream'});}
      return r.abort();
    });
    const go=async(url)=>{await p.goto(origin+url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.TrainerView?.ready===true);};
    legacy=true;
    for(const s of subjects.filter(s=>s!=='matan')){await go('session/'+s+'/');assert.ok(await p.evaluate(()=>!!document.body.innerText.trim()),'legacy '+s+' loads');}
    await go('session/matan/?ticket=I9-E8');
    const card=p.locator('#tickets [data-ticket-card]').first();await card.waitFor();await card.locator('[data-assessment-grade="2"]').click();
    assert.match(await p.locator('#ticket-status').innerText(),/Оценено 1 из 2/);
    const oldState=await p.evaluate(()=>({mark:JSON.parse(localStorage.getItem('matan-exam-trainer-2027-v1')).p.I9,id:history.state.matanTicketAttemptId}));
    assert.equal(oldState.mark,'ok');assert.ok(oldState.id);
    // New HTML must restore exactly the same attempt and mark with new fingerprinted assets.
    legacy=false;await go('session/matan/?ticket=I9-E8');
    assert.match(await p.locator('#ticket-status').innerText(),/Оценено 1 из 2/);
    assert.deepEqual(await p.evaluate(()=>({mark:JSON.parse(localStorage.getItem('matan-exam-trainer-2027-v1')).p.I9,id:history.state.matanTicketAttemptId})),oldState);
    const newScripts=await p.locator('script[src]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('src')));
    assert.ok(newScripts.some(x=>/trainer-session\.[a-f0-9]+\.js/.test(x)),'new session module actually loaded');
    await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A1"]').click();
    assert.match(await p.locator('#pcard h3').textContent(),/контроль манифеста/);
    assert.ok(requests.some(u=>u.endsWith('/trainer-live.'+revision+'.json')),'pinned live manifest actually requested');
    corruptManifest=true;await go('session/matan/');await p.locator('[data-tab="practice"]').click();await p.locator('[data-card="A1"]').click();
    assert.doesNotMatch(await p.locator('#pcard h3').textContent(),/контроль манифеста/,'invalid manifest failed closed to embedded bank');
    corruptManifest=false;await go('session/diffeq/');
    assert.ok(await p.evaluate(()=>!!window.TrainerGradeStore&&!!window.TrainerSession),'new DU dependencies loaded');
    const workerResult=await p.evaluate(async()=>{
      const s=[...document.querySelectorAll('script[data-worker-src]')][0];if(!s)return null;
      const url=new URL(s.dataset.workerSrc,s.src),res=await fetch(url);const w=new Worker(url,{type:'module'});w.terminate();return {url:url.href,ok:res.ok};
    });assert.ok(workerResult?.ok);assert.match(workerResult.url,/voice-worker\.[a-f0-9]{16}\.js$/);
    for(const s of ['mots','electrical','scilab','java','glossary']){await go('session/'+s+'/');assert.ok(await p.evaluate(()=>!!document.body.innerText.trim()));}
    await go('matan/');assert.ok(await p.locator('#thcard').count(),'stable root still works');
    assert.deepEqual(failedAssets,[]);assert.deepEqual(errors,[]);
    await ctx.close();console.log('Versioned Pages + cached raw legacy + data-only pin: '+width+'px');
  }
}finally{await b?.close();server.close();fs.rmSync(temp,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1});
