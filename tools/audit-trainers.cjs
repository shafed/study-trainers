#!/usr/bin/env node
/*
 * Deterministic cleanliness audit for every trainer page and shared module.
 * No dependencies, read-only, safe in CI.
 *
 *   node tools/audit-trainers.cjs           # human report
 *   node tools/audit-trainers.cjs --json    # machine report
 *   node tools/audit-trainers.cjs --strict  # warnings also fail the run
 *
 * Severity:
 *   error   broken reference, invalid syntax, ambiguous duplicate ID, no tab semantics
 *   warning contract/style drift that breaks the shared template
 *   info    inventory and metrics that need a human eye, not an automatic fix
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const SHARED = path.join(ROOT, 'shared');
const SUBJECTS = ['diffeq', 'matan', 'mots', 'electrical', 'scilab', 'java', 'glossary'];
const EXTRA_PAGES = ['index.html', 'account/index.html', 'diffeq-theory/index.html', 'privacy.html', 'terms.html'];
// Assembled from npm by CI (trainer-pages.yml) and by tools/local-preview.py, never committed.
const CI_ASSETS = /^shared\/(vendor\/|.*\.v\d+\.css$)/;
const DYNAMIC_HREF = /['"+`]|\$\{/;

const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = file => fs.existsSync(path.join(ROOT, file));
const pages = () => [...SUBJECTS.map(s => `${s}/index.html`), ...EXTRA_PAGES].filter(exists);
// Subject runtime was formerly inline. Audit external literal banks/adapters
// with the same checks, including markup inside data strings.
const subjectScripts = () => SUBJECTS.flatMap(subject => ['bank.js','adapter.js'].map(name=>subject+'/'+name)).filter(exists);
const pageContent = page => [read(page),...subjectScripts().filter(file=>path.dirname(file)===path.dirname(page)).map(read)].join('\n');
const sharedScripts = () => fs.readdirSync(SHARED).filter(f => f.endsWith('.js')).sort();
const sharedStyles = () => fs.readdirSync(SHARED).filter(f => f.endsWith('.css')).sort();
const stripHtmlComments = html => html.replace(/<!--[\s\S]*?-->/g, '');

// Files kept on purpose for older cached pages. The audit reports them, never deletes them.
const ALLOWLIST_FILE = path.join(__dirname, 'audit-allowlist.json');
const POLICY = JSON.parse(fs.readFileSync(ALLOWLIST_FILE, 'utf8'));
const LEGACY = new Map((POLICY.unused || []).map(entry => [entry.file, entry.reason]));
// An unused compatibility script may keep its old contract, but reintroducing
// it into any actual page immediately restores the warning.
function strictSeverity(file,source,activePageSources,legacy=LEGACY){
 if(/['"]use strict['"]/.test(source))return null;
 return legacy.has(file)&&!activePageSources.some(html=>html.includes(file.split('/').at(-1)))?'info':'warning';
}

const findings = [];
function add(severity, check, file, message, hint) {
  findings.push({ severity, check, file, message, hint });
}

/* ---------- checks ---------- */

function checkSyntax() {
  for (const file of [...sharedScripts().map(f=>`shared/${f}`),...subjectScripts()]) {
    try {
      new vm.Script(read(file), { filename: file });
    } catch (error) {
      add('error', 'syntax', file, `Не разбирается как classic script: ${error.message.split('\n')[0]}`);
    }
  }
  for (const page of pages()) {
    const html = read(page);
    for (const match of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
      try {
        new vm.Script(match[1], { filename: page });
      } catch (error) {
        add('error', 'syntax', page, `Встроенный скрипт не разбирается: ${error.message.split('\n')[0]}`);
      }
    }
  }
}

function checkLocalAssets() {
  for (const page of [...pages(),...subjectScripts()]) {
    const html = read(page);
    const seen = new Set();
    for (const match of html.matchAll(/(?:^|\s)(?:src|href)="([^"#]+)"/g)) {
      const raw = match[1];
      if (!raw || DYNAMIC_HREF.test(raw) || seen.has(raw)) continue;
      seen.add(raw);
      if (/^(?:https?:|mailto:|data:|javascript:|study-cards:|\/\/|#)/i.test(raw)) continue;
      const decoded = (() => { try { return decodeURIComponent(raw.split('?')[0]); } catch { return raw.split('?')[0]; } })();
      const target = path.relative(ROOT, path.resolve(ROOT, path.dirname(page), decoded)).normalize('NFC');
      if (exists(target.normalize('NFC'))) continue;
      if (page.startsWith('tools/') && !raw.includes('/')) continue;
      if (CI_ASSETS.test(target)) {
        add('info', 'assets', page, `Ссылка на собираемый CI файл: ${target}`, 'Локально отсутствует намеренно; в собранном сайте создаётся workflow.');
        continue;
      }
      add('error', 'assets', page, `Битая локальная ссылка: ${raw}`);
    }
  }
}

function checkDuplicateIds() {
  for (const page of pages()) {
    const seen = new Map();
    for (const match of pageContent(page).matchAll(/\sid="([^"]+)"/g)) {
      const id = match[1];
      seen.set(id, (seen.get(id) || 0) + 1);
    }
    for (const [id, count] of seen) {
      if (count > 1) add('error', 'ids', page, `id="${id}" встречается ${count} раза`);
    }
  }
}

function generatedTabs(html){
 const out=[];
 for(const m of html.matchAll(/TrainerShell\.tabs\(\s*([\w$]+)\s*\)/g)){
  const name=m[1].replace(/[$]/g,'\\$');
  const arr=html.match(new RegExp('const\\s+'+name+'\\s*=\\s*\\[([\\s\\S]*?)\\]\\s*;'))?.[1]||'';
  for(const item of arr.matchAll(/\{[^{}]*\}/g)){
   const id=item[0].match(/\bid\s*:\s*(['"])([\w-]+)\1/)?.[2];
   const panel=item[0].match(/\bpanel\s*:\s*(['"])([\w-]+)\1/)?.[2];
   if(id&&panel)out.push({id,panel});
  }
 }
 return out;
}
function checkTabSemantics() {
  for (const page of pages()) {
    const html = stripHtmlComments(pageContent(page));
    const tabs = [...html.matchAll(/<button\b[^>]*\brole="tab"[^>]*>/g)].map(m => m[0]);
    const tablists = (html.match(/role="tablist"/g) || []).length;
    const panels = [...html.matchAll(/<[a-z]+\b[^>]*\brole="tabpanel"[^>]*>/g)].map(m => m[0]);
    if (tabs.length && !tablists) add('error', 'tabs', page, 'Есть role="tab", но нет role="tablist"');
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
    const generated=generatedTabs(html);
    for(const entry of generated){
      if(ids.has(entry.id))add('error','tabs',page,`Дублированный id вкладки: ${entry.id}`);
      if(!ids.has(entry.panel))add('error','tabs',page,`Панель вкладки ${entry.id} не найдена: ${entry.panel}`);
      ids.add(entry.id);
    }
    for (const tag of tabs) {
      const controls = tag.match(/aria-controls="([^"]+)"/)?.[1];
      if (!controls) add('warning', 'tabs', page, 'role="tab" без aria-controls');
      else if (!ids.has(controls)) add('error', 'tabs', page, `aria-controls="${controls}" не указывает на существующий id`);
      if (!/aria-selected="/.test(tag)) add('warning', 'tabs', page, 'role="tab" без aria-selected');
    }
    for (const tag of panels) {
      const label = tag.match(/aria-labelledby="([^"]+)"/)?.[1];
      if (label && !ids.has(label)) add('error', 'tabs', page, `aria-labelledby="${label}" не указывает на существующий id`);
    }
    if (!tabs.length && !generated.length && tablists) add('info', 'tabs', page, 'Табы нарисованы без role="tab"', 'TrainerShell.tabs() даёт role="tab" и aria-selected.');
  }
}

function checkCustomProperties() {
  const sharedDefs = new Set();
  for (const file of sharedStyles()) {
    for (const m of read(`shared/${file}`).matchAll(/(--[\w-]+)\s*:/g)) sharedDefs.add(m[1]);
  }
  for (const page of pages()) {
    const html = pageContent(page);
    const localDefs = new Set([...html.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
    const dynamic = new Set([...html.matchAll(/setProperty\(\s*['"](--[\w-]+)['"]/g)].map(m => m[1]));
    const reported = new Set();
    for (const match of html.matchAll(/var\((--[\w-]+)/g)) {
      const token = match[1];
      if (sharedDefs.has(token) || localDefs.has(token) || dynamic.has(token) || reported.has(token)) continue;
      reported.add(token);
      add('warning', 'css-vars', page, `CSS-переменная ${token} используется, но нигде не определена в shared/*.css и в самой странице`, 'Опечатка или забытый токен в shared/theme.css.');
    }
  }
}

function checkAssetVersions() {
  const versions = new Map();
  for (const page of pages()) {
    for (const m of read(page).matchAll(/(?:src|href)="([^"]*?shared\/([\w./-]+?\.(?:js|css)))(?:\?v=([\w.]+))?"/g)) {
      const [, , asset, version] = m;
      if (!versions.has(asset)) versions.set(asset, new Map());
      const bucket = versions.get(asset);
      const key = version ?? '(без версии)';
      if (!bucket.has(key)) bucket.set(key, []);
      bucket.get(key).push(path.basename(page, '/index.html') || page);
    }
  }
  for (const [asset, bucket] of versions) {
    if (bucket.size < 2) continue;
    const summary = [...bucket].map(([version, files]) => `${version} → ${files.join(', ')}`).join('; ');
    add('warning', 'cache-busting', `shared/${asset}`, `Разные ?v= на одной и той же версии файла: ${summary}`,
      'Один файл под двумя URL = двойной кеш и риск устаревших стилей.');
  }
}

function checkModuleContracts() {
  const globals = new Map();
  for (const file of sharedScripts()) {
    const src = read(`shared/${file}`);
    const name = `shared/${file}`;
    const umd = /\(function\s*\(root\s*,\s*factory\s*\)/.test(src);
    const strict = /['"]use strict['"]/.test(src);
    const frozen = /Object\.freeze\s*\(/.test(src);
    const trainerModule = /^shared\/trainer-[\w-]+\.js$/.test(name) || name === 'shared/study.js' || name === 'shared/sync.js';
    if (!umd) add(trainerModule ? 'warning' : 'info', 'module-contract', name, 'Нет UMD-обёртки (root/factory)', 'Только такие модули можно require() в тестах и подключать <script>.');
    if (!strict) add(strictSeverity(name,src,pages().map(pageContent)), 'module-contract', name, 'Нет "use strict"',LEGACY.get(name));
    if (!frozen) add('info', 'module-contract', name, 'Экспорт не заморожен через Object.freeze');
    for (const m of src.matchAll(/root\.(Trainer[A-Za-z]+|Study[A-Za-z]+)\s*=\s*api\b/g)) {
      if (!globals.has(m[1])) globals.set(m[1], []);
      globals.get(m[1]).push(name);
    }
    for (const m of src.matchAll(/window\.(Trainer[A-Za-z]+|Study[A-Za-z]+)\s*=/g)) {
      if (!globals.has(m[1])) globals.set(m[1], []);
      globals.get(m[1]).push(name);
    }
    if (/console\.log\(|debugger/.test(src)) add('warning', 'module-contract', name, 'Отладочный вывод (console.log/debugger) в поставляемом файле');
    const todo = src.match(/\b(TODO|FIXME|XXX)\b/);
    if (todo) add('info', 'module-contract', name, `Маркер ${todo[1]} в коде`);
  }
  for (const [global, files] of globals) {
    if (files.length > 1) add('error', 'module-contract', files.join(' + '), `Глобальное имя ${global} объявляют несколько модулей`);
  }
}

function checkSharedDependencies() {
  // Hard runtime couplings between shared modules, discovered statically.
  const deps = {
    'trainer-shell.js': ['trainer-variants.js'],
    'trainer-journal.js': ['study.js'],
    'trainer-variants.js': ['trainer-assessment.js']
  };
  for (const page of pages()) {
    const html = read(page);
    const loaded = new Set([...html.matchAll(/shared\/([\w.-]+\.(?:js|css))/g)].map(m => m[1]));
    for (const dep of Object.keys(deps)) {
      if (!loaded.has(dep)) continue;
      for (const need of deps[dep]) {
        if (!loaded.has(need)) {
          add('error', 'module-deps', page, `${dep} требует ${need}, но страница его не подключает`);
        } else if (html.indexOf(`shared/${need}`) > html.indexOf(`shared/${dep}`)) {
          add('warning', 'module-deps', page, `${need} подключён после ${dep}`, 'Порядок <script> значим для UMD-глобалов.');
        }
      }
    }
  }
}

function deadCodeInventory() {
  const files = [
    ...sharedScripts().map(f => `shared/${f}`),
    ...sharedStyles().map(f => `shared/${f}`),
    ...subjectScripts().filter(f=>!f.startsWith('diffeq/')),
    ...(fs.existsSync(path.join(ROOT, 'diffeq'))
      ? fs.readdirSync(path.join(ROOT, 'diffeq')).filter(f => f.endsWith('.js')).map(f => `diffeq/${f}`)
      : [])
  ];
  return files;
}

function checkDeadSharedFiles() {
  // Every source that could reference an asset, keyed by its own path so a file
  // is never counted as referencing itself.
  // The allowlist, checker and its own tests only name legacy files as data, so they are
  // not consumers: counting them would make every allowlisted file look used.
  const notAConsumer = new Set(['tools/audit-allowlist.json', 'tools/audit-trainers.cjs', 'tests/trainer-audit.test.cjs']);
  const sources = [
    ...[...pages(),...subjectScripts()].map(page => [page, read(page)]),
    ...sharedScripts().map(f => [`shared/${f}`, read(`shared/${f}`)]),
    ...['tools', 'tests'].flatMap(dir =>
      fs.readdirSync(path.join(ROOT, dir))
        .filter(f => /\.(?:cjs|mjs|py|html|lua|json)$/.test(f))
        .map(f => [`${dir}/${f}`, read(`${dir}/${f}`)]))
      .filter(([file]) => !notAConsumer.has(file)),
    ['.github/workflows/trainer-pages.yml', read('.github/workflows/trainer-pages.yml')]
  ];
  for (const file of deadCodeInventory()) {
    const name = path.basename(file);
    if (name === 'voice-worker.js') continue; // loaded dynamically by study.js
    const subjectLocal=subjectScripts().includes(file);
    const referenced = subjectLocal
      ? sources.some(([sourcePath,text])=>sourcePath===path.dirname(file)+'/index.html'&&[...text.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)].some(m=>m[1].split('?')[0].replace(/^\.\//,'')===name))
      : sources.some(([sourcePath, text]) => sourcePath !== file && text.includes(name));
    if (referenced) continue;
    const reason = LEGACY.get(file);
    if (reason) add('info', 'dead-code', file, `Не подключается; оставлен намеренно: ${reason}`);
    else add('warning', 'dead-code', file, 'Файл нигде не подключается и не упоминается');
  }
}

// Recognize named grade-write policy declarations. Exceptions are exact reviewed
// function bodies, not files that happen to contain a shared-controller call.
function functionBody(source,start){
 let parens=0,braces=0,body=false,quote=null,comment=null;
 for(let i=source.indexOf('(',start);i>=0&&i<source.length;i++){
  const c=source[i],next=source[i+1];
  if(comment==='line'){if(c==='\n')comment=null;continue}
  if(comment==='block'){if(c==='*'&&next==='/'){comment=null;i++}continue}
  if(quote){if(c==='\\'){i++;continue}if(c===quote)quote=null;continue}
  if(c==='"'||c==="'"||c==="`"){quote=c;continue}
  if(c==='/'&&next==='/'){comment='line';i++;continue}
  if(c==='/'&&next==='*'){comment='block';i++;continue}
  if(!body){if(c==='(')parens++;else if(c===')')parens--;else if(c==='{'&&parens===0){body=true;braces=1}}
  else if(c==='{')braces++;
  else if(c==='}'&&--braces===0)return source.slice(start,i+1);
 }
 return null;
}
const digest=body=>crypto.createHash('sha256').update(body).digest('hex');
function gradeDeclarations(source){
 return [...source.matchAll(/\bfunction\s+(writeCanonical|writeGradeSnapshot|writeRating|rememberGrade)\s*\(/g)].map(m=>{
  const body=functionBody(source,m.index);return {name:m[1],sha256:body?digest(body):null};
 });
}
function gradeWriteFindings(file,source,exceptions=POLICY.gradeCodecs||[]){
 const remaining=exceptions.filter(x=>x.file===file);
 const result=[];
 for(const fn of gradeDeclarations(source)){
  const i=remaining.findIndex(x=>x.name===fn.name&&x.sha256===fn.sha256&&x.reason);
  if(i>=0){const [entry]=remaining.splice(i,1);result.push({severity:'info',message:`Проверенный кодек ${fn.name}: ${entry.reason}`});}
  else result.push({severity:'warning',message:`Непроверенная реализация записи оценки: ${fn.name}`});
 }
 for(const ex of remaining)result.push({severity:'warning',message:`Устарело исключение для кодека ${ex.name}`});
 return result;
}
function checkDuplicatedHelpers() {
  const files = [...sharedScripts().map(f => `shared/${f}`), ...pages(),...subjectScripts()];
  const patterns = {
    'escape-html': /replace\(\/\[&<>"'\]\/g/,
    'storage-fallback': /TrainerSync\s*\?\?\s*localStorage/,
    'position-store': /function\s+(?:readPosition|savePosition)\s*\(/
  };
  for (const [name, pattern] of Object.entries(patterns)) {
    const hits = files.filter(file => pattern.test(read(file)));
    if (hits.length > 1) add('warning', 'duplication', hits.join(', '), `Копия реализации «${name}» (${hits.length} мест)`,
      'Вынести в shared-модуль и оставить адаптеру только данные.');
  }
  for(const file of files)for(const finding of gradeWriteFindings(file,read(file)))add(finding.severity,'grade-write',file,finding.message);
}

function checkThirdPartyOrigins() {
  const origins = new Map();
  for (const page of pages()) {
    for (const m of pageContent(page).matchAll(/(?:src|href)="(https?:\/\/[^/"]+)/g)) {
      if (!origins.has(m[1])) origins.set(m[1], new Set());
      origins.get(m[1]).add(page);
    }
  }
  for (const [origin, files] of origins) {
    add('info', 'origins', origin, `Внешний origin на ${files.size} страниц(ах): ${[...files].join(', ')}`);
  }
  const katex = (file) => {
    const html = read(file);
    return { local: /shared\/vendor\/katex/.test(html), cdn: /cdn\.jsdelivr|cdnjs\.cloudflare/.test(html) };
  };
  const mix = pages().filter(p => p.split('/')[0] && SUBJECTS.includes(p.split('/')[0])).filter(p => {
    const k = katex(p);
    return k.local || k.cdn;
  });
  const local = mix.filter(p => katex(p).local).map(p => p.split('/')[0]);
  const cdn = mix.filter(p => katex(p).cdn).map(p => p.split('/')[0]);
  if (local.length && cdn.length) {
    add('warning', 'origins', 'katex', `KaTeX грузится по-разному: локально (${local.join(', ')}), с CDN (${cdn.join(', ')})`,
      'Один способ доставки = одинаковый CSP, офлайн-режим и кеш.');
  }
}

function checkInlineWeight() {
  for (const page of pages()) {
    const html = read(page);
    const js = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].reduce((n, m) => n + m[1].length, 0);
    const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].reduce((n, m) => n + m[1].length, 0);
    if (js > 60000 || css > 12000) {
      add('info', 'weight', page, `Встроено ${(js / 1024).toFixed(0)} КБ JS и ${(css / 1024).toFixed(1)} КБ CSS`,
        'Проверить, что это данные предмета, а не скопированная инфраструктура.');
    }
  }
}

function checkA11yBasics() {
  for (const page of pages()) {
    const html = pageContent(page);
    if (!/<html[^>]*\blang="/.test(html)) add('warning', 'a11y', page, 'У <html> нет lang');
    for (const m of html.matchAll(/<img\b[^>]*>/g)) {
      if (!/\balt=/.test(m[0])) add('warning', 'a11y', page, '<img> без alt');
    }
    const untyped = [...html.matchAll(/<button\b[^>]*>/g)].filter(m => !/\btype=/.test(m[0])).length;
    if (untyped) add('info', 'a11y', page, `${untyped} кнопок без type (в форме станут submit)`);
    for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
      if (!/rel="[^"]*noopener/.test(m[0])) add('warning', 'a11y', page, 'target="_blank" без rel="noopener"');
    }
  }
}

function checkStylesheetLayering() {
  const page = read('shared/math-layout.css');
  const base = read('shared/theme.css');
  const collide = [...page.matchAll(/(?:^|})([^{}@]+)\{/g)]
    .map(m => m[1].trim())
    .filter(sel => sel && !sel.includes(' '))
    .filter(sel => new RegExp(`(?:^|[,{])${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:[,{])`).test(base));
  if (collide.length) {
    add('warning', 'css-layering', 'shared/math-layout.css',
      `Базовые селекторы дублируются с theme.css: ${[...new Set(collide)].slice(0, 8).join(', ')}`,
      'Два слоя базовой типографики дают разный вид при разном порядке подключения.');
  }
}

function checkTrainerParity() {
  const canonical = ['theme.css', 'escape.js', 'storage.js', 'dom.js', 'labels.js', 'trainer-shell.js', 'trainer-picker.js', 'trainer-card.js', 'trainer-assessment.js', 'trainer-journal.js', 'trainer-clipboard.js', 'trainer-variants.js', 'trainer-session.js', 'trainer-grade-store.js', 'study.js', 'sync.js'];
  const roles=Object.fromEntries((POLICY.pageRoles||[]).map(role=>[role.subject,role]));
  for (const subject of SUBJECTS) {
    const page = `${subject}/index.html`;
    if (!exists(page)) continue;
    const html = read(page),role=roles[subject];
    const loaded = new Set([...html.matchAll(/shared\/([\w.-]+)/g)].map(m => m[1]));
    const missing = (role?.required??canonical).filter(file => !loaded.has(file));
    if (missing.length) add('warning', 'parity', page, `Нет канонических модулей: ${missing.join(', ')}`);
    else if(role) add('info','parity',page,`Осознанный тип страницы: ${role.kind}; ${role.reason}`);
  }
}

/* ---------- report ---------- */

const checks = [
  checkSyntax, checkLocalAssets, checkDuplicateIds, checkTabSemantics, checkCustomProperties,
  checkAssetVersions, checkModuleContracts, checkSharedDependencies, checkDeadSharedFiles,
  checkDuplicatedHelpers, checkThirdPartyOrigins, checkInlineWeight, checkA11yBasics, checkStylesheetLayering,
  checkTrainerParity
];

const severityOrder = { error: 0, warning: 1, info: 2 };

// Pure entry point: no output, no process.exit — safe to require from tests and tools.
function audit() {
  findings.length = 0;
  for (const check of checks) check();
  const counts = { error: 0, warning: 0, info: 0 };
  for (const f of findings) counts[f.severity]++;
  const sorted = [...findings].sort((a, b) =>
    severityOrder[a.severity] - severityOrder[b.severity] ||
    a.check.localeCompare(b.check) || a.file.localeCompare(b.file) || a.message.localeCompare(b.message));
  return { findings: sorted, counts };
}

function printReport({ findings: list, counts }) {
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ counts, findings: list }, null, 2));
    return;
  }
  const byCheck = new Map();
  for (const f of list) {
    if (!byCheck.has(f.check)) byCheck.set(f.check, []);
    byCheck.get(f.check).push(f);
  }
  for (const [check, entries] of byCheck) {
    console.log(`\n## ${check}`);
    for (const f of entries) {
      console.log(`- [${f.severity}] ${f.file}: ${f.message}`);
      if (f.hint) console.log(`    ↳ ${f.hint}`);
    }
  }
  console.log(`\nИтого: ${counts.error} ошибок, ${counts.warning} предупреждений, ${counts.info} заметок.`);
}

module.exports = {generatedTabs, gradeDeclarations, gradeWriteFindings, strictSeverity, audit, checks, ROOT, pages, read, sharedScripts, sharedStyles };

if (require.main === module) {
  const result = audit();
  printReport(result);
  const strict = process.argv.includes('--strict');
  process.exit(result.counts.error || (strict && result.counts.warning) ? 1 : 0);
}
