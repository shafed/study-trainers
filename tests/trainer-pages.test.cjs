// Deterministic invariants of the published pages: shared template, tab wiring, asset uniqueness.
// Complements tests/trainer-audit.test.cjs (that one owns syntax/links/ids) with page-level rules.
// Run: node --test tests/trainer-pages.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');

const { ROOT, read, generatedTabs } = require('../tools/audit-trainers.cjs');
const fs = require('node:fs');
const path = require('node:path');

const SUBJECTS = ['diffeq', 'matan', 'mots', 'electrical', 'scilab', 'java', 'glossary'];
const PAGES = [...SUBJECTS.map(subject => `${subject}/index.html`), 'index.html', 'account/index.html', 'privacy.html', 'terms.html']
  .filter(page => fs.existsSync(path.join(ROOT, page)));

// Pages assembled from the canonical template. Every other page is a reference or service page.
const TEMPLATE_PAGES = ['diffeq/index.html', 'matan/index.html', 'mots/index.html', 'electrical/index.html', 'scilab/index.html'];
const TEMPLATE_MODULES = [
  'theme.css', 'escape.js', 'storage.js', 'dom.js', 'labels.js', 'trainer-overview.css', 'trainer-view.js', 'trainer-card.js', 'trainer-assessment.js',
  'trainer-shell.js', 'trainer-picker.js', 'trainer-journal.js', 'trainer-clipboard.js', 'trainer-variants.js', 'trainer-session.js', 'trainer-grade-store.js', 'voice.js', 'journal-store.js', 'journal-view.js', 'study.js', 'sync.js', 'editor-links.js', 'source-archive.js'
];

// Vendor files are assembled by CI and may legitimately be preloaded and then executed.
const sharedAssets = html => [...html.matchAll(/(?:src|href)="(?:\.\.\/)*shared\/([\w./-]+\.(?:js|css|json))/g)]
  .map(match => match[1])
  .filter(asset => !asset.startsWith('vendor/'));

test('каждая страница — валидный самостоятельный документ', () => {
  for (const page of PAGES) {
    const html = read(page);
    assert.match(html, /<html[^>]*\blang="ru"/, `${page}: нет <html lang="ru">`);
    assert.equal((html.match(/<title>[^<]+<\/title>/g) || []).length, 1, `${page}: ожидается ровно один <title>`);
    assert.match(html, /<meta name="viewport" content="width=device-width/, `${page}: нет viewport`);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page}: ожидается ровно один <h1>`);
  }
});

test('один и тот же общий файл не подключается на странице дважды', () => {
  for (const page of PAGES) {
    const assets = sharedAssets(read(page));
    const duplicates = [...new Set(assets.filter((asset, index) => assets.indexOf(asset) !== index))];
    assert.deepEqual(duplicates, [], `${page}: повторное подключение ${duplicates.join(', ')}`);
  }
});

test('базовый слой темы подключается первым среди общих стилей', () => {
  for (const page of PAGES) {
    const styles = sharedAssets(read(page)).filter(asset => asset.endsWith('.css'));
    if (!styles.length) continue;
    assert.equal(styles[0], 'theme.css', `${page}: первым должен идти theme.css, а идёт ${styles[0]}`);
  }
});

test('пять тренажёров собраны из одного набора канонических модулей', () => {
  for (const page of TEMPLATE_PAGES) {
    const loaded = new Set(sharedAssets(read(page)));
    const missing = TEMPLATE_MODULES.filter(module => !loaded.has(module));
    assert.deepEqual(missing, [], `${page}: нет канонических модулей ${missing.join(', ')}`);
  }
});

test('каждый предмет использует один общий просмотрщик PDF-источников',()=>{
 for(const subject of SUBJECTS){
  const html=read(subject+'/index.html'),assets=sharedAssets(html);
  assert.equal(assets.filter(x=>x==='scan-viewer.js').length,1,subject);
  assert.equal(assets.filter(x=>x==='scan-viewer.css').length,1,subject);
  assert.match(html,/scan-viewer\.js\?v=11/,subject);
 }
});

test('модуль оценок подключён до модуля вариантов (он читает подписи оценок при инициализации)', () => {
  for (const page of TEMPLATE_PAGES) {
    const html = read(page);
    const assessment = html.indexOf('shared/trainer-assessment.js');
    const variants = html.indexOf('shared/trainer-variants.js');
    assert.ok(assessment > -1 && variants > -1, `${page}: не найдены trainer-assessment.js или trainer-variants.js`);
    assert.ok(assessment < variants, `${page}: trainer-variants.js подключён раньше trainer-assessment.js`);
  }
});

test('селекторы разделов, которые монтирует TrainerShell, существуют на странице', () => {
  for (const page of TEMPLATE_PAGES) {
    const html = read(page);
    const declared=generatedTabs(html);
    if(declared.length){
      assert.ok(declared.length>=2,page+': expected declared tabs');
      for(const {panel} of declared)assert.match(html,new RegExp(`id="${panel}"`),page+': missing panel');
      continue;
    }
    const script = html.slice(html.indexOf('TrainerShell.mount('));
    assert.ok(script, `${page}: нет вызова TrainerShell.mount`);
    const selectors = [...script.matchAll(/selector:\s*(['"])(.*?)\1/g)].map(match => match[2]);
    assert.ok(selectors.length >= 2, `${page}: не найдено описание разделов`);
    for (const selector of selectors) {
      if (selector.startsWith('#')) {
        const id = selector.slice(1);
        assert.match(html, new RegExp(`id="${id}"`), `${page}: раздел ${selector} не найден в разметке`);
        continue;
      }
      const attribute = selector.match(/^\[([\w-]+)="([^"]+)"\]$/);
      assert.ok(attribute, `${page}: незнакомый формат селектора ${selector}`);
      const [, name, value] = attribute;
      const inMarkup = html.includes(`${name}="${value}"`);
      // Some pages build tab buttons in JS, e.g. mots: b.dataset.mode = String(k).
      const camel = name.replace(/^data-/, '').replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      const inScript = html.includes(`${name}=`) || html.includes(`dataset.${camel}`);
      assert.ok(inMarkup || inScript, `${page}: раздел ${selector} не создаётся ни в разметке, ни в скрипте`);
    }
  }
});

test('страница с вариантами создаёт ровно одно хранилище и один набор контролов', () => {
  for (const page of TEMPLATE_PAGES) {
    const html = read(page);
    assert.equal((html.match(/TrainerVariants\.create\(/g) || []).length, 1, `${page}: ожидается один TrainerVariants.create`);
    const controls = (html.match(/TrainerVariants\.mountControls\(/g) || []).length +
      (html.match(/TrainerShell\.mountVariants\(/g) || []).length;
    assert.ok(controls >= 1, `${page}: контролы варианта не смонтированы`);
  }
});

test('версии общих файлов одинаковы на всех страницах', () => {
  const versions = new Map();
  for (const page of PAGES) {
    for (const match of read(page).matchAll(/(?:src|href)="(?:\.\.\/)*shared\/([\w./-]+\.(?:js|css))(?:\?v=([\w.]+))?"/g)) {
      const file = match[1];
      const version = match[2] ?? '(без версии)';
      if (!versions.has(file)) versions.set(file, new Map());
      if (!versions.get(file).has(version)) versions.get(file).set(version, []);
      versions.get(file).get(version).push(page);
    }
  }
  const conflicts = [...versions]
    .filter(([, byVersion]) => byVersion.size > 1)
    .map(([file, byVersion]) => `${file}: ${[...byVersion].map(([version, pages]) => `${version} (${pages.join(', ')})`).join(' vs ')}`);
  assert.deepEqual(conflicts, [], `Рассинхрон ?v=:\n${conflicts.join('\n')}`);
});

// Общие модули читают root.TrainerEscape/TrainerLabels/TrainerDom/TrainerStorage сразу при загрузке,
// поэтому утилиты обязаны идти раньше любого потребителя, а не только раньше trainer-assessment.js.
const UTILITY_CONSUMERS = {
  'trainer-card.js': ['escape.js', 'labels.js'],
  'trainer-assessment.js': ['escape.js', 'labels.js'],
  'trainer-clipboard.js': ['escape.js', 'labels.js'],
  'trainer-journal.js': ['escape.js', 'labels.js'],
  'trainer-shell.js': ['escape.js', 'labels.js', 'dom.js'],
  'trainer-picker.js': ['labels.js'],
  'trainer-variants.js': ['labels.js', 'dom.js'],
  'trainer-view.js': ['dom.js'],
  'journal-store.js': ['storage.js'],
  'journal-view.js': ['escape.js', 'journal-store.js', 'voice.js'],
  'study.js': ['escape.js', 'storage.js', 'voice.js', 'journal-store.js', 'journal-view.js']
};

test('ссылка «Редактировать» находит карточку на каждой странице', () => {
  const [, map] = read('shared/editor-links.js').match(/const selector=\{([^}]+)\}/);
  for (const [, subject, selectors] of map.matchAll(/(\w+):'([^']+)'/g)) {
    const html = read(`${subject}/index.html`);
    for (const [, id] of selectors.matchAll(/#([\w-]+)/g)) assert.ok(html.includes(`id="${id}"`), `${subject}: нет #${id}`);
  }
});

test('общие утилиты подключены раньше модулей, которые их используют', () => {
  const problems = [];
  for (const page of PAGES) {
    const html = read(page);
    for (const [consumer, utilities] of Object.entries(UTILITY_CONSUMERS)) {
      const at = html.indexOf(`shared/${consumer}`);
      if (at < 0) continue;
      for (const utility of utilities) {
        const utilityAt = html.indexOf(`shared/${utility}`);
        if (utilityAt < 0) problems.push(`${page}: ${consumer} подключён без ${utility}`);
        else if (utilityAt > at) problems.push(`${page}: ${utility} подключён после ${consumer}`);
      }
    }
  }
  assert.deepEqual(problems, [], `Нарушен порядок загрузки утилит:\n${problems.join('\n')}`);
});

test('active trainers mount shared grade and session controllers instead of copying policy',()=>{
 for(const page of TEMPLATE_PAGES){
  const html=read(page);
  assert.match(html,/TrainerSession\.create\(/,page);
  // DiffEq has a dedicated grade codec.
  const codec=page==='diffeq/index.html'?read('diffeq/grade-storage.js'):'';
  assert.match(html+codec,/TrainerGradeStore\.create\(/,page);
 }
});
