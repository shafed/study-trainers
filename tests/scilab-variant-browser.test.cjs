// Run: CHROMIUM=/path/to/chromium KATEX_DIST=/path/to/katex-0.16.9/dist node tests/scilab-variant-browser.test.cjs
// Exercises the actual /study-trainers/session/ projection of this revision, in isolated browser contexts.
const assert=require("node:assert/strict"),http=require("node:http"),path=require("node:path"),fs=require("node:fs"),os=require("node:os"),cp=require("node:child_process"),crypto=require("node:crypto"),{chromium}=require("playwright");
const repo=path.resolve(__dirname,".."),temp=fs.mkdtempSync(path.join(os.tmpdir(),"scilab-preview-"));
const site=path.join(temp,"site"),session=path.join(site,"study-trainers","session");
fs.mkdirSync(session,{recursive:true});
const revision=cp.execFileSync("git",["rev-parse","HEAD"],{cwd:repo,encoding:"utf8"}).trim();
const archive=path.join(temp,"session.tar");
cp.execFileSync("git",["archive","--output="+archive,revision,"index.html","shared","account","matan","diffeq","mots","java","electrical","scilab","glossary"],{cwd:repo});
cp.execFileSync("tar",["-xf",archive,"-C",session]);fs.unlinkSync(archive);
// The subject branch may be tested with the sibling shared-component commit
// before the final integration merge; after merging this overlay is not needed.
if(process.env.SCILAB_CORE_REVISION){
  const core=process.env.SCILAB_CORE_REVISION;
  const coreArchive=path.join(temp,"core.tar");cp.execFileSync("git",["archive","--output="+coreArchive,core,"shared"],{cwd:repo});cp.execFileSync("tar",["-xf",coreArchive,"-C",session]);fs.unlinkSync(coreArchive);
}
// Overlay our working files as well, so it can also prove a patch before committing it.
for(const name of ["index.html","scilab/index.html","scilab/bank.js","scilab/adapter.js"])if(fs.existsSync(path.join(repo,name)))fs.copyFileSync(path.join(repo,name),path.join(session,name));
cp.execFileSync("node",["tools/build-live-trainers.cjs",session,revision],{cwd:repo,stdio:"inherit"});
// Serve the same pinned local KaTeX dist supplied by Pages/local-preview.
const vendor=path.join(session,"shared/vendor/katex-0.16.9");
if(!fs.existsSync(path.join(vendor,"katex.min.js"))){
  let dist=process.env.KATEX_DIST;
  if(!dist){
    const cached=path.join(process.env.XDG_CACHE_HOME||path.join(os.homedir(),".cache"),"study-trainers-local/vendor/katex-0.16.9.tgz");
    if(fs.existsSync(cached)&&crypto.createHash("sha256").update(fs.readFileSync(cached)).digest("hex")==="a0ccc017a6bff9e9dbc014b324e5203c52df16aeff105d971e916ce65b552733"){
      cp.execFileSync("tar",["-xzf",cached,"-C",temp,"package/dist"]);dist=path.join(temp,"package/dist");
    }
  }
  assert.ok(dist&&fs.existsSync(path.join(dist,"contrib/auto-render.min.js")),"Pinned KaTeX 0.16.9 missing; set KATEX_DIST");
  fs.mkdirSync(path.dirname(vendor),{recursive:true});fs.cpSync(dist,vendor,{recursive:true});
}
assert.ok(fs.existsSync(path.join(vendor,"fonts/KaTeX_Main-Regular.woff2")),"Pinned KaTeX fonts missing");
const server=http.createServer((req,res)=>{
 try{
  let file=path.resolve(site,decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname).replace(/^\//,""));
  if(!file.startsWith(site+"/")||!fs.existsSync(file)){res.writeHead(404);res.end();return}
  if(fs.statSync(file).isDirectory())file=path.join(file,"index.html");
  res.setHeader("content-type",({".js":"application/javascript",".html":"text/html",".css":"text/css",".json":"application/json",".woff2":"font/woff2",".woff":"font/woff"}[path.extname(file)]||"application/octet-stream"));res.end(fs.readFileSync(file));
 }catch{res.writeHead(404);res.end()}
});
(async()=>{
 let browser;
 try{
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const root="http://127.0.0.1:"+server.address().port+"/study-trainers/session/";
  browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
  const errors=[],mathRequests=[],context=await browser.newContext({viewport:{width:1280,height:800}}),p=await context.newPage();
  const KEY="scilab-exam-trainer-v1",JOURNAL="trainers-journal-v1";
  await context.addInitScript(({key,journal})=>{
    if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({th:{"В1":"ok","В2":"bad"},tk:{G2:"bad"},legacyMetadata:{version:"keep",unknown:[1,2,3]}}));
    if(!localStorage.getItem(journal))localStorage.setItem(journal,JSON.stringify({notes:{old:{scope:"scilab:task:G2",text:"Старая ошибка",time:1700000000000,closed:false}},drafts:{"scilab:task:G2":"Старый черновик"}}));
  },{key:KEY,journal:JOURNAL});
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  p.on("pageerror",e=>errors.push(e.message));p.on("dialog",d=>d.accept());p.on("request",r=>{if(/katex/i.test(r.url()))mathRequests.push(r.url())});
  const ready=async page=>page.waitForFunction(()=>window.TrainerView?.ready===true);
  const settle=()=>p.waitForTimeout(100);
  const headings=()=>p.locator("#ticket .card h3").allTextContents();
  const canonical=page=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
  const synced=page=>page.evaluate(key=>window.TrainerSync.snapshot()[key],KEY);
  const grade=(card,value)=>card.locator("[data-r="+value+"]").getAttribute("aria-pressed");
  const screenshot=async(page,name)=>{if(process.env.SCILAB_SCREENSHOTS){fs.mkdirSync(process.env.SCILAB_SCREENSHOTS,{recursive:true});await page.screenshot({path:path.join(process.env.SCILAB_SCREENSHOTS,name)})}};
  const count=()=>p.locator("#ticket-history-count").innerText();
  const code=()=>new URL(p.url()).searchParams.get("ticket");
  const selected=()=>p.locator("[role=tab][aria-selected=true]").getAttribute("id");
  await p.goto(root,{waitUntil:"domcontentloaded"});assert.match(await p.getByRole("link",{name:/МОТС/}).innerText(),/53 задачи/);
  await p.getByRole("link",{name:/Scilab и Xcos/}).click();await ready(p);
  assert.equal(await p.evaluate(()=>window.katex?.version),"0.16.9");
  assert.ok(mathRequests.some(url=>url.includes("/shared/vendor/katex-0.16.9/katex.min.js")));assert.ok(mathRequests.every(url=>url.startsWith(root+"shared/vendor/katex-0.16.9/")));
  assert.deepEqual(await p.locator("#scilab-tabs [role=tab]").evaluateAll(es=>es.map(e=>[e.id,e.dataset.trainerTab,e.getAttribute("aria-controls")])),[["t1","theory","p1"],["t2","practice","p2"],["t4","variants","p4"],["t3","reference","p3"]]);
  await p.locator("#t1").focus();await p.keyboard.press("ArrowRight");assert.equal(await selected(),"t2");assert.equal(await p.locator("#t2").getAttribute("tabindex"),"0");await p.keyboard.press("ArrowLeft");assert.equal(await selected(),"t1");
  // Legacy binary marks keep their meaning and metadata; opening never rewrites them.
  const th=p.locator("#thcard"),tk=p.locator("#tkcard");
  assert.equal(await grade(th,"ok"),"true");assert.equal(await grade(th,"bad"),"false");
  assert.deepEqual((await canonical(p)).th,{"В1":"ok","В2":"bad"});
  assert.equal(await th.locator("[data-assessment-grade='1']").innerText(),"С подсказкой");
  await th.locator("[data-r=help]").click();assert.equal(await grade(th,"help"),"true");assert.equal((await canonical(p)).th["В1"],"help");
  assert.equal((await synced(p)).th["В1"],"help");assert.deepEqual((await synced(p)).legacyMetadata,{version:"keep",unknown:[1,2,3]});
  await p.reload({waitUntil:"domcontentloaded"});await ready(p);assert.equal(await grade(th,"help"),"true");
  await th.locator("[data-undo-grade]").click();assert.equal(await grade(th,"ok"),"true");assert.equal((await canonical(p)).th["В2"],"bad");
  await th.locator("[data-r=help]").click();
  await p.locator("#t2").click();await p.getByRole("button",{name:/^G2 ·/}).click();assert.equal(await grade(tk,"bad"),"true");assert.ok(await tk.locator(".katex").count()>0);
  assert.equal(await tk.locator("textarea").isVisible(),false);await tk.getByText(/^Журнал ошибок/).first().click();assert.equal(await tk.locator("textarea").inputValue(),"Старый черновик");assert.match(await tk.innerText(),/Старая ошибка/);
  await tk.locator("textarea").fill("Новый черновик");await tk.getByText(/^Журнал ошибок/).first().click();assert.equal(await tk.locator("textarea").isVisible(),false);
  await tk.locator("[data-copy-section=condition] .theorem-copy").click();await tk.locator("[data-copy-section=condition] [data-copy-state=ok]").waitFor();assert.equal(await grade(tk,"bad"),"true");
  const condition=await p.evaluate(()=>navigator.clipboard.readText());assert.match(condition,/Найдите минимумы/);assert.equal(await tk.locator("[data-reset-help]").count(),0);
  await tk.locator("details[data-trainer-fold=answer] .theorem-copy").click();await tk.locator("details[data-trainer-fold=answer] [data-copy-state=ok]").waitFor();
  const answer=await p.evaluate(()=>navigator.clipboard.readText());assert.match(answer,/function \[y, g, ind\] = fmin/);assert.match(answer,/\n/);assert.equal(await grade(tk,"bad"),"true");assert.equal(await tk.locator("[data-reset-help]").count(),0);
  await tk.locator("[data-r=ok]").click();assert.equal(await grade(tk,"ok"),"true");assert.equal((await canonical(p)).tk.G2,"ok");await tk.locator("[data-undo-grade]").click();assert.equal(await grade(tk,"bad"),"true");
  await tk.locator("[data-r=help]").click();assert.equal(await grade(tk,"help"),"true");assert.equal((await canonical(p)).tk.G2,"help");
  await tk.locator("[data-r=bad]").click();assert.equal(await grade(tk,"bad"),"true");await tk.locator("[data-undo-grade]").click();assert.equal(await grade(tk,"help"),"true");
  await p.reload({waitUntil:"domcontentloaded"});await ready(p);assert.equal(await grade(tk,"help"),"true");await tk.getByText(/^Журнал ошибок/).first().click();assert.equal(await tk.locator("textarea").inputValue(),"Новый черновик");await tk.getByText(/^Журнал ошибок/).first().click();
  await tk.locator("[data-r=help]").scrollIntoViewIfNeeded();await screenshot(p,"01-scilab-assessment-desktop.png");
  // Ordinary selection and journal survived switching; enter an empty variant.

  await p.locator("#t4").click();await settle();assert.equal(await count(),"(0)");assert.deepEqual(await headings(),[]);assert.equal(code(),null);
  await p.reload({waitUntil:"domcontentloaded"});await ready(p);assert.equal(await selected(),"t4");assert.equal(await count(),"(0)");
  await p.locator("#newticket").click();await settle();const first=await headings(),firstCode=code();assert.equal(first.length,2);assert.ok(firstCode);assert.equal(await count(),"(1)");
  await p.locator("#tq [data-trainer-fold=answer] summary").click();await p.locator("#tq [data-r=help]").click();await p.locator("#tt details[data-trainer-fold=solution]").first().locator("summary").click();await settle();
  assert.match(await p.locator("#ticket-progress").innerText(),/1 из 2/);assert.equal(await p.locator("#tt ol.steps>li.hid").count(),0);assert.equal(await p.locator("#tt ol.steps>li").first().isVisible(),true);
  await p.reload({waitUntil:"domcontentloaded"});await ready(p);assert.equal(await selected(),"t4");assert.deepEqual(await headings(),first);assert.equal(code(),firstCode);assert.equal(await count(),"(1)");assert.match(await p.locator("#ticket-progress").innerText(),/1 из 2/);assert.equal(await p.locator("#tq .ans").isVisible(),true);assert.equal(await p.locator("#tt ol.steps>li.hid").count(),0);assert.equal(await p.locator("#tt ol.steps>li").first().isVisible(),true);
  await p.locator("#t1").click();await settle();assert.equal(code(),null);assert.equal(await selected(),"t1");
  await p.goBack();await settle();assert.equal(await selected(),"t4");assert.equal(code(),firstCode);assert.deepEqual(await headings(),first);
  await p.goForward();await settle();assert.equal(await selected(),"t1");assert.equal(code(),null);
  await p.locator("#t4").click();await settle();assert.deepEqual(await headings(),first);assert.equal(await count(),"(1)");
  await p.locator("#ticket-code-summary").click();await p.locator("#ticket-code").fill("B1-B2");await p.locator("#ticket-code-submit").click();assert.equal(await p.locator("#ticket-code-error").isVisible(),true);assert.equal(await count(),"(1)");
  const fixed=firstCode==="В1-G2"?"В2-G3":"В1-G2";await p.locator("#ticket-code").fill(fixed.replace("В","B"));await p.locator("#ticket-code-submit").click();await settle();assert.equal(code(),fixed);assert.equal(await count(),"(2)");
  const fixedHeadings=await headings(),fixedUrl=p.url();assert.notDeepEqual(fixedHeadings,first);assert.match(await p.locator("#ticket-progress").innerText(),/0 из 2/);assert.equal(await p.locator("#tq .ans").isVisible(),false);
  await p.goBack();await settle();assert.equal(code(),firstCode);assert.deepEqual(await headings(),first);assert.match(await p.locator("#ticket-progress").innerText(),/1 из 2/);
  await p.goForward();await settle();assert.equal(code(),fixed);assert.deepEqual(await headings(),fixedHeadings);
  const mobile=await browser.newPage({viewport:{width:390,height:844}});mobile.on("pageerror",e=>errors.push(e.message));await mobile.goto(fixedUrl,{waitUntil:"domcontentloaded"});await ready(mobile);assert.deepEqual(await mobile.locator("#ticket .card h3").allTextContents(),fixedHeadings);assert.equal(await mobile.locator("#ticket-history-count").innerText(),"(1)");assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
  await mobile.locator("#ticket-close").click();assert.equal(new URL(mobile.url()).searchParams.has("ticket"),false);await mobile.locator("#ticket-history-summary").click();await mobile.locator("[data-ticket-resume]").click();assert.deepEqual(await mobile.locator("#ticket .card h3").allTextContents(),fixedHeadings);
  await mobile.locator("#tq [data-r=ok]").click();await mobile.reload({waitUntil:"domcontentloaded"});await ready(mobile);await mobile.locator("#tq [data-undo-grade]").click();assert.match(await mobile.locator("#ticket-progress").innerText(),/0 из 2/);assert.match(await mobile.locator("#prog").innerText(),/Теория 0\/10/);await mobile.locator("#tq [data-r=ok]").click();await mobile.locator("#tt [data-r=help]").click();assert.equal((await canonical(mobile)).tk[fixed.split("-")[1]],"help");assert.equal(await mobile.locator("#ticket-finish").count(),1);await screenshot(mobile,"02-scilab-variant-mobile.png");await mobile.locator("#ticket-finish").click();assert.match(await mobile.locator("#ticket-progress").innerText(),/Вариант завершён/);assert.equal(await mobile.locator("#tq [data-r=ok]").isDisabled(),true);
  await mobile.locator("#ticket-repeat").click();assert.match(await mobile.locator("#ticket-progress").innerText(),/0 из 2/);assert.equal(await mobile.locator("#ticket-history-count").innerText(),"(2)");
  mobile.on("dialog",d=>d.accept());await mobile.locator("#ticket-close").click();await mobile.locator("#ticket-history-summary").click();await mobile.locator("[data-ticket-delete]").first().click();assert.equal(await mobile.locator("#ticket-history-count").innerText(),"(1)");assert.match(await mobile.locator("#prog").innerText(),/Теория 1\/10/);
  // Undo a ticket rating after the same canonical value is set by a later ordinary route.
  await p.locator("#t4").click();await p.locator("#ticket-code-summary").click();await p.locator("#ticket-code").fill("В1-G2");await p.locator("#ticket-code-submit").click();await p.locator("#tq [data-r=help]").click();
  const before=(await canonical(p)).assessmentRevisionV1["th:В1"];
  await p.locator("#t1").click();await p.getByRole("button",{name:/^В1 ·/}).click();await th.locator("[data-r=help]").click();
  const later=(await canonical(p)).assessmentRevisionV1["th:В1"];assert.notEqual(later,before);
  await p.locator("#t4").click();await p.locator("#tq [data-undo-grade]").click();assert.equal(await grade(p.locator("#tq"),"help"),"false");assert.equal((await canonical(p)).th["В1"],"help");assert.equal((await canonical(p)).assessmentRevisionV1["th:В1"],later);
  assert.deepEqual((await canonical(p)).legacyMetadata,{version:"keep",unknown:[1,2,3]});
  // Another real tab writes the same grade. Undo from the stale ordinary card must not remove it.
  await p.locator("#t1").click();await p.getByRole("button",{name:/^В1 ·/}).click();await th.locator("[data-r=help]").click();
  const stale=(await canonical(p)).assessmentRevisionV1["th:В1"];
  const q=await context.newPage();q.on("pageerror",e=>errors.push(e.message));await q.goto(root+"scilab/",{waitUntil:"domcontentloaded"});await ready(q);await q.locator("#t1").click();await q.getByRole("button",{name:/^В1 ·/}).click();await q.locator("#thcard [data-r=help]").click();
  const latest=(await canonical(q)).assessmentRevisionV1["th:В1"];assert.notEqual(stale,latest);
  await th.locator("[data-undo-grade]").click();assert.equal((await canonical(p)).assessmentRevisionV1["th:В1"],latest);assert.equal((await canonical(p)).th["В1"],"help");await q.close();
  await p.goto(root+"scilab/?ticket=INVALID",{waitUntil:"domcontentloaded"});await ready(p);assert.equal(await p.locator("#ticket-code-error").isVisible(),true);assert.deepEqual(await headings(),[]);
  // Every practical card has an independently usable, fully rendered solution.
  const ids=["M1","M2","M3","G1","G2","G3","S1","S2","S3","L1","L2","L3","L4","T1","T2","T3","T4","X1","X2","X3","X4","X5"];
  for (const page of [p,mobile]) {
    await page.goto(root+"scilab/",{waitUntil:"domcontentloaded"});await ready(page);
    await page.locator("#t2").click();
    for(const id of ids) {
      await page.getByRole("button",{name:new RegExp("^"+id+" ·")}).click();
      const card=page.locator("#tkcard");
      const a=card.locator("[data-trainer-fold=answer]"),s=card.locator("[data-trainer-fold=solution]");
      assert.equal(await a.evaluate(el=>el.open),false,id+" answer defaults closed");
      assert.equal(await s.evaluate(el=>el.open),false,id+" solution defaults closed");
      await s.locator("summary").click();
      assert.equal(await a.evaluate(el=>el.open),false,id+" folds independent");
      assert.ok(await s.locator("pre").isVisible(),id+" full code/diagram");
      assert.equal(await s.locator("h4").last().innerText(),"Ответ",id+" explicit conclusion");
      assert.equal(await card.locator(".katex-error").count(),0,id+" valid math");
      assert.equal(await s.locator(".out").innerHTML(),await a.locator(".out").innerHTML(),id+" same final result");
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,id+" no page overflow");
      if(id==="L2") {
        assert.match(await s.locator("pre").innerText(),/while 1\/n\^2 >= 1e-4/);
        assert.match(await s.locator(".out").innerText(),/100 слагаемых/);
      }
    }
  }
  assert.deepEqual(errors,[]);console.log("Scilab ticket lifecycle and all 22 exercises: desktop+390px mobile, code/diagram, conclusion, formula rendering, refresh, link, grading, reveal, validation, history and back/forward passed");
 }finally{await browser?.close();server.close();fs.rmSync(temp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
