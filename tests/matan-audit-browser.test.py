#!/usr/bin/env python3
"""MatAn regression on the same /study-trainers/session/ projection used in publication.
Requires Python Playwright, Chromium (CHROME_BINARY optional), and vendored KaTeX 0.16.9.
KATEX_DIST may point at the pinned npm package dist when testing a source archive.
MATAN_CORE_REF may name the independent shared-core branch before the two fixes merge.
"""
import functools
import http.server
import io
import json
import os
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile
import threading
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
CHROME = os.environ.get('CHROME_BINARY') or shutil.which('chromium') or shutil.which('google-chrome')
HISTORY = 'trainer-ticket-history-v1:matan'
PROGRESS = 'matan-exam-trainer-2027-v1'

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

def run(page):
    screenshots=os.environ.get('MATAN_SCREENSHOT_DIR')
    def shot(name, width):
        if screenshots and page.viewport_size['width']==width:
            output=Path(screenshots);output.mkdir(parents=True,exist_ok=True);page.screenshot(path=output/name)
    page.wait_for_function('()=>window.TrainerView?.ready && !!window.katex && !!window.TrainerShell && !!window.TrainerJournal && !!window.TrainerClipboard && !!window.TrainerSession && !!window.TrainerGradeStore', timeout=120000)
    assert page.evaluate('()=>katex.version')=='0.16.9'
    assert page.evaluate("()=>performance.getEntriesByType('resource').some(r=>r.name.includes('/shared/vendor/katex-0.16.9/katex.min.js'))")
    assert not page.evaluate("()=>performance.getEntriesByType('resource').some(r=>r.name.includes('cdn.jsdelivr.net/npm/katex'))")
    for id in ['theory','practice','ticket','review','ref']:
        tab=page.locator('#matan-tabs [data-tab="'+id+'"]')
        assert tab.get_attribute('role')=='tab' and tab.get_attribute('aria-controls')==id
        assert page.locator('#'+id).get_attribute('aria-labelledby')==tab.get_attribute('id')
    labels=['Повторить','С подсказкой','Самостоятельно']
    tabs=page.locator('#matan-tabs [data-tab]').all_inner_texts()
    assert [t.split('\n')[0] for t in tabs]==['Теория','Задачи','Варианты','Прогресс','Источники'],tabs
    def assert_grades(host):
        assert host.locator('[data-assessment-grade]').all_inner_texts()==labels
    def read_copy(button, math_expected=True):
        button.click()
        page.wait_for_function('()=>!!window.copiedMath')
        text=page.evaluate('()=>{const t=window.copiedMath;window.copiedMath=null;return t}')
        assert text and (not math_expected or '$' in text),text
        return text
    # Capture real writeText calls without requiring system clipboard permission in headless mode.
    page.evaluate('()=>{Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{window.copiedMath=text}}})}')
    page.locator('[data-card="Д31"]').click()
    proof = page.locator('#thcard details').filter(has=page.locator('summary', has_text='Доказательство')).first
    proof.locator('summary').click()
    heading = proof.get_by_role('heading', name='3. Коэффициент при синусе')
    heading.scroll_into_view_if_needed()
    assert proof.locator('.katex').count() > 15
    assert proof.locator('.katex-error').count() == 0
    plain = proof.evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('.katex,.proof-note-bank').forEach(n=>n.remove());return c.textContent}")
    assert '$' not in plain and '\\int' not in plain and 'нулю' in plain and 'нул3ю' not in plain, plain[-800:]
    assert proof.get_by_role('button', name='Почему синус и косинус ортогональны при любых частотах').count() == 2
    assert_grades(page.locator('#thcard'));shot('matan-template-theory.png',1366)
    proof.get_by_role('button', name='Почему остаётся только частота m').last.click()
    assert page.get_by_role('dialog').is_visible()
    page.keyboard.press('Escape')
    page.locator('[data-card="Д36"]').click()
    refs = page.locator('#thcard .matan-scan-source').first
    assert refs.get_by_role('link', name='Пискунов', exact=False).get_attribute('href').endswith('NGnF1PX5bb55s')
    assert refs.get_by_role('link', name='Тихонов, Самарский', exact=False).get_attribute('href').endswith('pFkSAmhejIbzU')
    assert refs.get_by_role('link', name='Лекция №14', exact=False).get_attribute('href').endswith('#page=3')
    refs.get_by_role('link',name='Тихонов, Самарский',exact=False).click()
    assert page.get_by_role('dialog').get_by_text('Тихонов, Самарский, с. 82',exact=True).is_visible()
    page.keyboard.press('Escape')
    page.locator('[data-card="Ф32"]').click()
    refs=page.locator('#thcard .matan-scan-source').first
    assert refs.get_by_role('link', name='Фихтенгольц', exact=False).get_attribute('href').endswith('4xdJjwkeLXujC')
    assert refs.get_by_role('link', name='Пискунов', exact=False).get_attribute('href').endswith('NGnF1PX5bb55s')
    # Fresh worked example is a genuinely independent attempt; answer and solution are closed.
    page.locator('[data-tab="practice"]').click()
    page.locator('[data-card="A1"]').click()
    assert page.locator('#pcard .problem-answer').get_attribute('open') is None
    assert page.locator('#pcard [data-problem-solution]').get_attribute('open') is None
    assert not page.locator('#pcard .step').first.is_visible()
    assert_grades(page.locator('#pcard'))
    assert page.locator('#pcard .compact-journal').get_attribute('open') is None
    assert not page.locator('#pcard [data-reset-help]').is_visible()
    condition=read_copy(page.locator('#pcard [data-copy-section] .theorem-copy'))
    assert 'Исследовать' in condition and 'frac' in condition,condition
    assert not page.locator('#pcard [data-reset-help]').is_visible()
    answer=read_copy(page.locator('#pcard .problem-answer .theorem-copy'), math_expected=False)
    assert 'расходится' in answer or 'сходится' in answer,answer
    assert page.locator('#pcard [data-reset-help]').is_visible()
    assert page.locator('#pcard .problem-answer').get_attribute('open') is None
    assert page.evaluate('()=>!Object.keys(JSON.parse(localStorage.getItem("matan-exam-trainer-2027-v1")||"{}").study?.attempts||{}).length')
    page.locator('#pcard [data-reset-help]').click()
    solution=read_copy(page.locator('#pcard [data-problem-solution] .theorem-copy'))
    assert 'Шаг 1' in solution and 'Шаг 4' in solution,solution
    assert page.locator('#pcard [data-problem-solution]').get_attribute('open') is None
    assert page.locator('#pcard [data-reset-help]').is_visible()
    page.locator('#pcard [data-reset-help]').click()
    page.locator('#pcard .compact-journal summary').click()
    page.locator('#pcard .compact-journal textarea').fill('Тест ошибки шаблона')
    page.locator('#pcard .compact-journal [data-note-save]').click()
    assert 'Тест ошибки шаблона' in page.locator('#pcard .compact-journal').inner_text()
    assert '1' in page.locator('#pcard .compact-journal summary').inner_text()
    page.locator('#pcard .compact-journal [data-note-delete]').click()
    assert 'Тест ошибки шаблона' not in page.locator('#pcard .compact-journal').inner_text()
    if page.locator('#pcard .compact-journal').get_attribute('open') is not None:
        page.locator('#pcard .compact-journal summary').click()
    page.locator('#pcard').scroll_into_view_if_needed();shot('matan-template-practice.png',393)
    page.locator('#pcard [data-problem-solution] summary').click()
    assert page.locator('#pcard .step').first.is_visible()
    assert page.locator('#pcard .step').count() == 4
    assert page.locator('#pcard [data-problem-solution]').get_attribute('open') is not None
    page.locator('#psearch').fill('I9')
    assert page.locator('#pmap [data-card]').count() == 1
    assert page.locator('#pmap [data-card="I9"]').is_visible()
    shot('matan-group-search.png',1366)
    page.locator('#psearch').press('Enter')
    assert page.locator('#pcard [data-problem-solution]').get_attribute('open') is None
    page.locator('#pcard [data-problem-solution] summary').click()
    page.locator('#pcard [data-matan-note-card="36"]').click()
    assert page.locator('[data-return-problem]').is_visible()
    page.locator('[data-return-problem]').scroll_into_view_if_needed();shot('matan-return-from-d36.png',393)
    page.locator('[data-return-problem]').click()
    assert page.locator('#pcard .step').count() == 5
    assert page.locator('#pcard [data-problem-solution]').get_attribute('open') is not None
    page.locator('#psearch').fill('Тейлор')
    assert page.locator('#pmap [data-card]').count() >= 6
    assert page.locator('#pmap h3', has_text='Тейлор').is_visible()
    page.locator('#psearch').press('Escape')
    assert page.locator('#pmap [data-card]').count() == 66
    # Opening the ticket tab is read-only; user explicitly starts a ticket.
    page.locator('[data-tab="ticket"]').click()
    assert page.locator('#ticket-history-count').inner_text() == '(0)'
    assert page.locator('#ticket-empty').is_visible()
    assert page.locator('#tickets article').count() == 0
    assert not page.locator('#picker-view-toggle').is_visible()
    page.locator('#newticket').click()
    assert page.locator('#tickets article').count() == 9
    assert page.locator('#finish-ticket').is_disabled()
    assert page.get_by_role('button',name='Завершить вариант',exact=True).count()==1
    assert page.locator('#ticket-finish-bottom').count()==0
    assert '0' in page.locator('#ticket-status').inner_text() and '9' in page.locator('#ticket-status').inner_text()
    page.locator('#ticket-header').scroll_into_view_if_needed();shot('matan-template-variant-header.png',1366)
    assert page.locator('#ticket-history-count').inner_text() == '(1)'
    def stored(key):
        return page.evaluate("key=>key.startsWith('trainer-ticket-history')?TrainerVariants.create({slug:'matan',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state:JSON.parse(localStorage.getItem(key))", key)
    def code(value):
        if page.locator('#ticket-code-disclosure').get_attribute('open') is None:
            page.locator('#ticket-code-summary').click()
        page.locator('#ticket-code').fill(value)
        page.locator('#ticket-code-submit').click()
    random_id = stored(HISTORY)['active']['id']
    code('T:Z999')
    assert page.locator('#ticket-code-error').is_visible()
    assert stored(HISTORY)['active']['id'] == random_id
    code('I9-E8')
    fixed_id=stored(HISTORY)['active']['id']
    assert fixed_id != random_id
    assert page.locator('#tickets article').count() == 2
    assert page.locator('#tickets [data-ticket-solution][open]').count() == 0
    assert not page.locator('#tickets .step').first.is_visible()
    first=page.locator('#tickets [data-ticket-card="0"]')
    assert_grades(first)
    assert first.locator('.compact-journal').get_attribute('open') is None
    read_copy(first.locator('[data-copy-section] .theorem-copy'))
    assert not first.locator('[data-reset-help]').is_visible()
    read_copy(first.locator('details[data-trainer-fold="answer"] .theorem-copy'))
    assert first.locator('[data-reset-help]').is_visible()
    assert stored(HISTORY)['active']['results']=={}
    first.locator('[data-reset-help]').click()
    solution=read_copy(first.locator('[data-ticket-solution] .theorem-copy'))
    assert 'Шаг 1' in solution and 'Шаг 5' in solution,solution
    assert first.locator('[data-ticket-solution]').get_attribute('open') is None
    assert first.locator('[data-reset-help]').is_visible()
    assert stored(HISTORY)['active']['results']=={}
    first.locator('[data-reset-help]').click()
    first.scroll_into_view_if_needed();shot('matan-template-variant-card.png',393)
    page.locator('#tickets [data-ticket-solution] summary').first.click()
    page.locator('#tickets [data-matan-note-card="36"]').click()
    assert 'ticket' not in parse_qs(urlparse(page.url).query)
    page.locator('[data-return-problem]').click()
    assert stored(HISTORY)['active']['id'] == fixed_id
    assert parse_qs(urlparse(page.url).query)['ticket']==['I9-E8']
    assert page.locator('#tickets [data-ticket-solution]').first.locator('.step').count() == 5
    # Failure injection in this isolated browser: neither canonical card nor ticket may record half a grade.
    def fail(key):
        page.evaluate("key=>{window.originalSetItem ||= Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===key||k.startsWith(key+':'))throw new DOMException('test quota','QuotaExceededError');return window.originalSetItem.call(this,k,v)}}",key)
    def restore(): page.evaluate('()=>{Storage.prototype.setItem=window.originalSetItem}')
    page.locator('#tickets [data-reset-help]').first.click()
    grade=page.locator('[data-ticket-grade="0:2"]')
    fail(HISTORY)
    page.locator('#newticket').click()
    assert stored(HISTORY)['active']['id'] == fixed_id
    assert page.locator('#tickets article').count() == 2
    grade.click()
    assert stored(HISTORY)['active']['results'] == {}
    assert not ((stored(PROGRESS) or {}).get('study',{}).get('attempts',{}))
    assert grade.is_enabled()
    restore()
    fail(PROGRESS)
    grade.click()
    assert stored(HISTORY)['active']['results'] == {}
    assert not ((stored(PROGRESS) or {}).get('study',{}).get('attempts',{}))
    restore()
    grade.click()
    assert stored(HISTORY)['active']['results']['p:I9']['grade'] == 2
    assert stored(PROGRESS)['p']['I9'] == 'ok'
    fail(HISTORY)
    page.locator('[data-ticket-undo="0"]').click()
    assert stored(HISTORY)['active']['results']['p:I9']['grade'] == 2
    assert stored(PROGRESS)['p']['I9'] == 'ok'
    restore()
    page.locator('[data-ticket-undo="0"]').click()
    assert stored(HISTORY)['active']['results'] == {}
    assert 'I9' not in stored(PROGRESS)['p']
    page.locator('[data-tab="review"]').click()
    assert 'ticket' not in parse_qs(urlparse(page.url).query)
    assert 'Повторить: 0' in page.locator('#reviewcard').inner_text()
    assert 'Не проверено: 100' in page.locator('#reviewcard').inner_text()
    # Refresh a non-ticket tab must not unexpectedly return to the ticket.
    page.reload(wait_until='domcontentloaded')
    page.wait_for_function('()=>window.TrainerView?.ready',timeout=120000)
    assert page.locator('#review').is_visible()
    assert not page.locator('#picker-view-toggle').is_visible()
    page.locator('[data-tab="ticket"]').click()
    assert stored(HISTORY)['active']['id'] == fixed_id
    page.locator('#close-ticket').click()
    assert page.locator('#ticket-empty').is_visible()
    page.locator('#ticket-history-summary').click()
    page.locator('[data-ticket-delete]').last.click()
    assert page.locator('#ticket-history-count').inner_text() == '(1)'
    # Completed variant has one repeat lifecycle action; repeat preserves history and resets cards.
    page.locator('[data-ticket-resume]').click()
    assert stored(HISTORY)['active']['id']==fixed_id
    for i in [0,1]:
        card = page.locator(f'#tickets [data-ticket-card="{i}"]')
        if card.locator('[data-reset-help]').is_visible(): card.locator('[data-reset-help]').click()
        card.locator('[data-ticket-grade="'+str(i)+':2"]').click()
    assert page.locator('#finish-ticket').is_enabled()
    page.locator('#finish-ticket').click()
    assert stored(HISTORY)['completed'][-1]['id']==fixed_id
    assert page.locator('#ticket-repeat').is_visible()
    assert page.locator('#finish-ticket').is_hidden()
    page.locator('#ticket-repeat').click()
    active=stored(HISTORY)['active']
    assert active['id']!=fixed_id and active['results']=={}
    assert page.locator('#tickets [data-ticket-solution][open]').count()==0
    assert page.locator('#finish-ticket').is_disabled()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+2')

def run_legacy(page,url):
    """Existing v5 progress, old snapshot variant, and conflict-aware undo without migration loss."""
    legacy={
        'revision':5,'th':{'31':'ok'},'p':{'E8':'bad'},'mode':{'31':'proof','32':'proof'},'preserveMe':{'future':True},
        'study':{'attempts':{'legacy-e8':{'key':'p:E8:problem','time':1700000000000,'grade':1,'hints':1},'legacy-d31':{'key':'th:31:proof','time':1700000000000,'grade':2,'hints':0}},
        'notes':{'legacy-note':{'kind':'p','id':'E8','text':'Старая ошибка','time':1700000000000,'closed':False}},
        'drafts':{'note:p:E8':'старый черновик'},'settings':{'date':'2027-01-13','minutes':55}}
    }
    history={'version':1,'active':{'id':'legacy-active','code':'E8-I9','source':'code','startedAt':1700000000000,'entries':[{'kind':'p','id':'E8'},{'kind':'p','id':'I9'}],'results':{'p:E8':{'grade':1,'at':1700000000000,'attemptId':'legacy-e8'}},'legacyExtra':'keep'},'paused':[],'completed':[]}
    fixture={PROGRESS:legacy,HISTORY:history,'study-position-matan-v1':{'tab':'ticket','problem':'E8'}}
    page.add_init_script("""(()=>{if(localStorage.getItem('matan-fixture-initialized'))return;for(const [key,value] of Object.entries("""+json.dumps(fixture,ensure_ascii=False)+"""))localStorage.setItem(key,JSON.stringify(value));localStorage.setItem('matan-fixture-initialized','yes')})()""")
    page.goto(url,wait_until='domcontentloaded',timeout=120000)
    page.wait_for_function('()=>window.TrainerView?.ready && !!window.TrainerSession && !!window.TrainerGradeStore',timeout=120000)
    def progress(): return page.evaluate('key=>JSON.parse(localStorage.getItem(key))',PROGRESS)
    def active(): return page.evaluate("()=>TrainerVariants.create({slug:'matan',resolveEntry:()=>true,codeFor:es=>es.map(e=>e.id).join('-')}).state.active")
    def preserved(p):
        assert p['th']['31']==legacy['th']['31'] and p['p']['E8']==legacy['p']['E8']
        assert p['preserveMe']==legacy['preserveMe']
        assert p['study']['notes']==legacy['study']['notes'] and p['study']['drafts']==legacy['study']['drafts']
        assert p['study']['settings']==legacy['study']['settings']
        for k,v in legacy['study']['attempts'].items(): assert p['study']['attempts'][k]==v
    assert page.locator('#ticket').is_visible() and active()['id']=='legacy-active'
    assert active()['results']['p:E8']['attemptId']=='legacy-e8' and active()['legacyExtra']=='keep'
    assert page.locator('#tickets [data-ticket-card="0"] .grade-status').inner_text()=='Оценка: С подсказкой'
    page.locator('[data-ticket-grade="1:2"]').click()
    saved=progress();preserved(saved)
    assert saved['revision']==6 and saved['mode']['32']=='statement' and saved['p']['I9']=='ok'
    assert active()['results']['p:I9']['grade']==2
    page.locator('[data-ticket-undo="1"]').click()
    saved=progress();preserved(saved)
    assert 'I9' not in saved['p'] and saved['study']['attempts']==legacy['study']['attempts']
    assert active()['results']==history['active']['results']
    # Normal card grade uses the very same shared receipt; old card-grade, note and draft stay intact.
    page.locator('[data-tab="practice"]').click();page.locator('[data-card="A2"]').click()
    page.locator('#pcard [data-assessment-grade="0"]').click()
    saved=progress();preserved(saved);assert saved['p']['A2']=='bad'
    page.locator('#pcard [data-undo-grade]').click()
    assert 'A2' not in progress()['p'];preserved(progress())
    # Simulate another tab writing a later attempt for the same card. Undo must refuse rather than erase it.
    page.locator('[data-tab="ticket"]').click();page.locator('[data-ticket-grade="1:2"]').click()
    previous=active()['results']['p:I9']['attemptId']
    page.evaluate("key=>{const p=JSON.parse(localStorage.getItem(key));p.study.attempts['concurrent-i9']={key:'p:I9:problem',grade:0,hints:0,time:Date.now()+1000};p.p.I9='bad';localStorage.setItem(key,JSON.stringify(p))}",PROGRESS)
    page.locator('[data-ticket-undo="1"]').click()
    saved=progress();preserved(saved)
    assert saved['p']['I9']=='bad' and saved['study']['attempts']['concurrent-i9']['grade']==0 and previous in saved['study']['attempts']
    assert active()['results']['p:I9']['attemptId']==previous
    print('MatAn legacy snapshot, progress/notes/drafts, ordinary grade/undo and concurrent undo conflict PASS',flush=True)

def main():
    with tempfile.TemporaryDirectory(prefix='matan-audit-site-') as tmp:
        root=Path(tmp); session=root/'study-trainers'/'session'; session.mkdir(parents=True)
        rev=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
        archive=subprocess.check_output(['git','archive',rev],cwd=ROOT)
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar: tar.extractall(session,filter='data')
        if core:=os.environ.get('MATAN_CORE_REF'):
            files=subprocess.check_output(['git','diff','--name-only',rev,core,'--','shared'],cwd=ROOT,text=True).splitlines()
            for path in files:
                (session/path).parent.mkdir(parents=True,exist_ok=True)
                (session/path).write_bytes(subprocess.check_output(['git','show',f'{core}:{path}'],cwd=ROOT))
        vendor=session/'shared/vendor/katex-0.16.9'
        if not (vendor/'katex.min.js').exists():
            fixture=Path(os.environ.get('KATEX_DIST',str(ROOT/'shared/vendor/katex-0.16.9')))
            if not (fixture/'katex.min.js').exists(): raise RuntimeError('Set KATEX_DIST to pinned KaTeX 0.16.9 dist')
            shutil.copytree(fixture,vendor,dirs_exist_ok=True)
        subprocess.run(['node','tools/build-live-trainers.cjs',str(session),rev],cwd=ROOT,check=True)
        server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=root))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                proxy=os.environ.get('HTTPS_PROXY')
                opts={'proxy':{'server':proxy,'bypass':'localhost,127.0.0.1'}} if proxy else {}
                browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--ignore-certificate-errors'],**opts)
                for width,height in [(1366,768),(393,852)]:
                    ctx=browser.new_context(viewport={'width':width,'height':height},ignore_https_errors=True)
                    page=ctx.new_page(); errors=[]
                    page.on('dialog',lambda d:d.accept());page.on('pageerror',lambda e: errors.append(str(e)))
                    page.goto(f'http://127.0.0.1:{server.server_port}/study-trainers/session/matan/',wait_until='domcontentloaded',timeout=120000)
                    run(page)
                    assert not errors,errors
                    print(f'MatAn {width}x{height}: proof, sources, search, disclosures, ticket URL, grade compensation, history PASS',flush=True)
                    ctx.close()
                ctx=browser.new_context(viewport={'width':1366,'height':768},ignore_https_errors=True)
                page=ctx.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('dialog',lambda d:d.accept())
                run_legacy(page,f'http://127.0.0.1:{server.server_port}/study-trainers/session/matan/')
                assert not errors,errors
                ctx.close();browser.close()
        finally: server.shutdown()

if __name__=='__main__': main()
