#!/usr/bin/env python3
"""Real browser regression for MOTS ticket codes; uses an isolated headless Chrome profile."""
import base64
import contextlib
import functools
import http.server
import json
import os
from pathlib import Path
import shutil
import socket
import subprocess
import tempfile
import threading
import time
from urllib.request import Request, urlopen
from urllib.error import URLError


ROOT = Path(__file__).resolve().parents[1]
CHROME = os.environ.get("CHROME_BINARY") or shutil.which("chromium") or shutil.which("google-chrome") or "/opt/helium-browser-bin/chrome"
DRIVER = os.environ.get("CHROMEDRIVER") or shutil.which("chromedriver") or "/opt/helium-browser-bin/chromedriver"
HISTORY = "trainer-ticket-history-v1:mots"
JOURNAL = "trainers-journal-v1"


from mots_browser_support import Handler, load_variant, require_katex


def free_port():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def run(size):
    require_katex()
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=ROOT))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    port = free_port()
    base = f"http://127.0.0.1:{port}"
    page = f"http://127.0.0.1:{server.server_port}/mots/"

    def request(method, path, data=None):
        body = json.dumps(data).encode() if data is not None else None
        with urlopen(Request(base + path, data=body, method=method, headers={"Content-Type": "application/json"}), timeout=30) as resp:
            return json.load(resp)["value"]

    try:
        with tempfile.TemporaryDirectory(prefix="mots-ticket-chrome-") as profile:
            driver = subprocess.Popen([DRIVER, f"--port={port}", "--allowed-ips=127.0.0.1"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            session = None
            try:
                for _ in range(50):
                    try:
                        request("GET", "/status")
                        break
                    except URLError:
                        time.sleep(.1)
                width, height = size
                result = request("POST", "/session", {"capabilities": {"alwaysMatch": {"browserName": "chrome", "goog:chromeOptions": {"binary": CHROME, "args": ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--no-sandbox", f"--user-data-dir={profile}", f"--window-size={width},{height}"]}, "goog:loggingPrefs":{"browser":"ALL"}}}})
                session = result["sessionId"]
                endpoint = "/session/" + session
                request("POST", endpoint + "/window/rect", {"width":width,"height":height})

                def js(script, *args):
                    return request("POST", endpoint+"/execute/sync", {"script":script, "args":args})

                def wait(expr):
                    for _ in range(100):
                        value = js("return "+expr)
                        if value:
                            return value
                        time.sleep(.1)
                    raise AssertionError("waiting for "+expr)

                def load(code):
                    load_variant(request, endpoint, page, js, code)

                def history():
                    return js("return TrainerVariants.create({slug:'mots',resolveEntry:e=>e,codeFor:es=>es.map(e=>e.id).join('-')}).state", HISTORY)

                def journal():
                    return js("return JSON.parse(localStorage.getItem(arguments[0])||'{}')", JOURNAL)

                def code(value):
                    js("document.querySelector('#ticket-code-disclosure').open=true;document.querySelector('#ticket-code').value=arguments[0];document.querySelector('#ticket-code-form button').click()",value)

                def click(selector):
                    js("document.querySelector(arguments[0]).click()", selector)

                def entries():
                    return js("return [...document.querySelectorAll('#paper article')].map(e=>e.dataset.ticketEntry)")

                def shot(name,selector):
                    dest=os.environ.get("MOTS_TEMPLATE_SHOTS")
                    if dest:
                        js("document.querySelector(arguments[0]).scrollIntoView({block:'center'})",selector)
                        out=Path(dest);out.mkdir(parents=True,exist_ok=True)
                        (out/f"{width}x{height}-{name}.png").write_bytes(base64.b64decode(request("GET",endpoint+"/screenshot")))

                load("T:T38-T:D1-Z11-Z48")
                assert entries() == ["statement:Т38","statement:Д1","p:З11","p:З48"]
                assert js("return innerWidth") <= width+10
                assert history()["active"]["results"] == {}
                assert "motsRatings" not in journal()
                assert js("return !document.querySelector('#ticket-code-disclosure').open && document.querySelector('#finish').disabled && !document.querySelector('#paper .answer[open]')")
                assert js("return typeof katex==='object' && document.querySelector('#paper .katex')!==null")
                assert not js("return Boolean(document.querySelector('#paper .katex-error'))")
                assert js("return document.documentElement.scrollWidth <= innerWidth+1")
                assert js("return [...document.querySelectorAll('#tabs button')].map(e=>e.textContent.trim()).join('|')==='Теория|Задачи|Варианты'")
                assert js("return document.querySelectorAll('#finish').length===1 && document.querySelector('#ticket-header').contains(document.querySelector('#finish')) && document.querySelector('#finish').compareDocumentPosition(document.querySelector('#paper'))&Node.DOCUMENT_POSITION_FOLLOWING")
                assert js("return document.querySelector('#pool').options.length===2 && document.querySelector('#finish').disabled")
                assert js("return [...document.querySelectorAll('#paper article')].every(a=>[...a.querySelectorAll('[data-assessment-grade]')].map(b=>b.textContent.trim()).join('|')==='Повторить|С подсказкой|Самостоятельно'&&!a.querySelector('.log').open)")
                shot('variant-header','#ticket-header')
                task='#paper article:nth-child(3)'
                js("window.copyCapture=[];Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.copyCapture.push(text)}})")
                click(task+' [data-copy-section] .theorem-copy');wait("window.copyCapture.length===1")
                copied=js("return window.copyCapture[0]");assert '№11' in copied and '$' in copied,copied
                assert history()['active']['results']=={} and 'motsRatings' not in journal()
                click(task+' .answer .theorem-copy');wait("window.copyCapture.length===2")
                assert '$' in js("return window.copyCapture[1]")
                assert history()['active']['results']=={} and 'motsRatings' not in journal()
                wait("Array.from(document.querySelectorAll('#paper article:nth-child(3) button')).some(b=>b.textContent==='Сбросить просмотр подсказок'&&!b.hidden)")
                shot('assessment',task+' .trainer-assessment-panel')
                js("Array.from(document.querySelectorAll(arguments[0]+' button')).find(b=>b.textContent==='Сбросить просмотр подсказок').click()",task)
                assert history()['active']['results']=={} and 'motsRatings' not in journal()
                click("#paper article:nth-child(1) .answer summary")
                assert js("return document.querySelector('#paper article:nth-child(1) .answer').open")
                click("#paper article:nth-child(1) [data-score='3']")
                assert journal()["motsRatings"]["Т38"]==3
                assert history()["active"]["results"]["statement:Т38"]["grade"]==2
                assert js("return document.querySelector('#finish').disabled")
                click("#paper article:nth-child(1) [data-undo-grade]")
                assert "Т38" not in journal()["motsRatings"]
                assert history()["active"]["results"]=={}
                click("#paper article:nth-child(1) [data-score='3']")
                original_id=history()["active"]["id"]
                click("#paper article:nth-child(3) .log summary")
                wait("document.querySelector('#paper article:nth-child(3) .trainer-journal')")
                js("const t=document.querySelector('#paper article:nth-child(3) textarea');t.value='Тест ошибки';t.dispatchEvent(new Event('input',{bubbles:true}));")
                click("#paper article:nth-child(3) [data-act='note-save']")
                assert len([n for n in journal()["notes"].values() if n["scope"]=="mots:З11" and n["text"]=="Тест ошибки"])==1

                wait("document.querySelector('#paper article:nth-child(3) [data-journal-count]').textContent==='(1)'")
                request("POST",endpoint+"/refresh",{})
                wait("window.TrainerView?.ready")
                assert history()["active"]["id"]==original_id
                assert history()["active"]["results"]["statement:Т38"]["grade"]==2
                assert js("return document.querySelector('#paper article:nth-child(1) [data-score=\"3\"]').getAttribute('aria-pressed')==='true'")
                code("З11-11")
                assert js("return !document.querySelector('#ticket-code-error').hidden")
                assert history()["active"]["id"]==original_id
                code("T:T99")
                assert js("return !document.querySelector('#ticket-code-error').hidden")
                assert history()["active"]["id"]==original_id

                code("-".join([f"T:T{i}" for i in range(1,16)]+["Z19"]))
                assert len(entries())==16 and entries()[-1]=="p:З19"
                assert history()["active"]["results"]=={}
                assert any(a["id"]==original_id for a in history()["paused"])
                code("Т38 Д1, 11 З48")
                assert history()["active"]["id"]==original_id
                assert len(entries())==4
                for i,n in [(2,1),(3,2),(4,3)]:
                    click(f"#paper article:nth-child({i}) [data-score='{n}']")
                assert not js("return document.querySelector('#finish').disabled")
                click("#finish")
                assert history()["active"] is None
                assert history()["completed"][-1]["id"]==original_id
                assert history()["completed"][-1]["finishedAt"]>=history()["completed"][-1]["startedAt"]
                assert js("return !document.querySelector('#ticket-repeat').hidden")
                assert js("return document.querySelector('#paper article:nth-child(3) [data-score=\"2\"]').disabled")
                click("#ticket-repeat")
                assert history()["active"]["id"]!=original_id
                assert history()["active"]["results"]=={}
                click("#paper article:nth-child(1) [data-score='3']")
                assert history()["active"]["results"]["statement:Т38"]["grade"]==2
                assert journal()["motsRatings"]["Т38"]==3
                assert len([n for n in journal()["notes"].values() if n["scope"]=="mots:З11"])==1
                click("#tabs button:nth-child(1)")
                js("document.querySelector('#search').value='Т38';document.querySelector('#search').dispatchEvent(new Event('input',{bubbles:true}));")
                assert js("return document.querySelector('#view [data-score=\"3\"]').getAttribute('aria-pressed')==='true'")
                click("#tabs button[data-mode='3']")
                click("#new")
                assert len(entries())==5 and sum(x.startswith("p:") for x in entries())==3
                assert history()["active"]["results"]=={} and history()["active"]["source"]=="random"
                code("T:T37-T:T38-T:T39-T:T40-Z40-Z11-Z48")
                assert len(entries())==7 and history()["active"]["results"]=={}
                assert len(history()["completed"])==1
                # Graph conditions, full inline solution, copying and source links are original cards.
                code("Z3-T:T20-Z4")
                assert len(entries())==3
                assert js("return document.querySelectorAll('#paper article:nth-child(1) canvas').length>=1")
                assert js("return [...document.querySelectorAll('#paper article:nth-child(1) > details.hint > summary,#paper article:nth-child(1) > details.answer > summary,#paper article:nth-child(1) > details.solution > summary')].map(e=>e.firstChild.textContent.trim()).join('|')==='Подсказка|Ответ|Разбор'")
                click("#paper article:nth-child(1) .answer summary")
                assert js("return document.querySelector('#paper article:nth-child(1) .answer').open && document.querySelector('#paper article:nth-child(1) .answer .work.result') && !document.querySelector('#paper article:nth-child(1) .solution').open")
                click("#paper article:nth-child(1) .solution > summary")
                assert js("return document.querySelector('#paper article:nth-child(1) .solution').open && document.querySelectorAll('#paper article:nth-child(1) .solution .work').length>1 && document.querySelectorAll('#paper article:nth-child(1) .work.result').length===1")
                assert js("return document.querySelectorAll('#paper article:nth-child(1) [data-copy-title]').length>=3 && document.querySelector('#paper article:nth-child(1) .meta a')")
                variant_steps=js("return document.querySelector('#paper article:nth-child(1) .solution .trainer-fold-body').innerHTML")
                variant_answer=js("return document.querySelector('#paper article:nth-child(1) .answer').innerHTML")
                click("#tabs button:nth-child(2)")
                js("document.querySelector('#search').value='З3';document.querySelector('#search').dispatchEvent(new Event('input',{bubbles:true}));")
                assert js("return document.querySelector('#view .hint summary').firstChild.textContent.trim()==='Подсказка'")
                assert js("return document.querySelector('#view .answer').innerHTML")==variant_answer
                assert js("return document.querySelector('#view .solution .trainer-fold-body').innerHTML")==variant_steps
                click("#tabs button[data-mode='3']")

                # Browser back/forward resolve actual attempt IDs rather than copying progress.
                previous_id=history()["active"]["id"]
                time.sleep(.25)
                code("T:D13")
                next_id=history()["active"]["id"]
                time.sleep(.25)
                request("POST",endpoint+"/back",{})
                wait("document.querySelectorAll('#paper article').length===3")
                assert history()["active"]["id"]==previous_id
                request("POST",endpoint+"/forward",{})
                wait("document.querySelectorAll('#paper article').length===1")
                assert history()["active"]["id"]==next_id
                # Closing only pauses the attempt; reload must not reopen it or lose grades.
                assert js("return new URLSearchParams(location.search).get('ticket')")== "T:D13"
                before=journal()
                click("#ticket-close")
                assert history()["active"] is None
                assert any(a["id"]==next_id for a in history()["paused"])
                assert entries()==[] and js("return !new URLSearchParams(location.search).has('ticket')")
                request("POST",endpoint+"/refresh",{})
                wait("window.TrainerView?.ready")
                assert entries()==[] and history()["active"] is None
                js("document.querySelector('#ticket-history').open=true")
                assert js("return document.querySelector('#ticket-history-count').textContent")==f"({len(history()['paused'])+len(history()['completed'])})"
                click(f'#ticket-history-list [data-ticket-resume="{next_id}"]')
                assert history()["active"]["id"]==next_id
                assert entries()==["statement:Д13"]
                js("document.querySelector('#ticket-history').open=true;window.confirm=()=>false")
                click(f'#ticket-history-list [data-ticket-delete="{next_id}"]')
                assert history()["active"]["id"]==next_id
                js("window.confirm=()=>true")
                click(f'#ticket-history-list [data-ticket-delete="{next_id}"]')
                assert history()["active"] is None and not any(a["id"]==next_id for a in history()["paused"])
                assert entries()==[] and journal()==before and js("return !new URLSearchParams(location.search).has('ticket')")
                time.sleep(.25)
                request("POST",endpoint+"/back",{})
                wait("document.querySelectorAll('#paper article').length===0")
                assert not any(a["id"]==next_id for a in history()["paused"])
                assert history()["active"] is None
                request("POST",endpoint+"/forward",{})
                wait("document.querySelectorAll('#paper article').length===0")
                request("POST",endpoint+"/refresh",{})
                wait("window.TrainerView?.ready")
                assert entries()==[] and not any(a["id"]==next_id for a in history()["paused"])
                js("document.querySelector('#ticket-history').open=true;window.confirm=()=>true")
                remaining_ids={a["id"] for a in history()["paused"]}
                click(f'#ticket-history-list [data-ticket-delete="{original_id}"]')
                assert history()["completed"]==[] and {a["id"] for a in history()["paused"]}==remaining_ids
                assert journal()==before
                # Pre-module history schema and old direct link resume without duplicating the attempt.
                old={"id":"pre-module-legacy","code":"T:T2-Z5","startedAt":1700000000000,
                     "entries":[{"kind":"statement","id":"Т2"},{"kind":"p","id":"З5"}],
                     "results":{"statement:Т2":{"grade":1,"at":1700000000001,"attemptId":"pre-module-legacy"}}}
                saved=history();saved["active"]=old;saved.pop("viewClosed",None)
                js("const key=arguments[0];Object.keys(localStorage).filter(k=>k===key||k.startsWith(key+':')).forEach(k=>localStorage.removeItem(k));localStorage.setItem(key,JSON.stringify(arguments[1]))",HISTORY,saved)
                load("T:T2-Z5")
                assert history()["active"]["id"]==old["id"]
                assert history()["active"]["results"]==old["results"]
                assert entries()==["statement:Т2","p:З5"]
                assert js("return document.querySelector('#paper article:nth-child(1) [data-score=\"2\"]').getAttribute('aria-pressed')==='true'")
                assert journal()==before
                # Explicit URL works even when browser reload retains the previous history.state and session view.
                first=history()['active']['id']
                js("const u=new URL(location.href);u.searchParams.set('ticket','Z31-Z32');history.replaceState(history.state,'',u)")
                request("POST",endpoint+"/refresh",{})
                wait("window.TrainerView?.ready && document.querySelectorAll('#paper article').length===2")
                assert entries()==['p:З31','p:З32'] and history()['active']['code']=='Z31-Z32'
                second=history()['active']['id']
                assert second!=first and any(a['id']==first for a in history()['paused'])
                request("POST",endpoint+"/refresh",{});wait("window.TrainerView?.ready")
                assert history()['active']['id']==second and entries()==['p:З31','p:З32']
                load('Z33-Z34');assert entries()==['p:З33','p:З34']
                third=history()['active']['id'];assert third!=second
                load('Z31-Z32');assert history()['active']['id']==second
                assert any(a['id']==third for a in history()['paused'])
                assert journal()==before
                print(f"MOTS shared variants, legacy code, closure, deletion, and card parity verified at {width}×{height}")
            finally:
                if session:
                    with contextlib.suppress(Exception):
                        request("DELETE","/session/"+session)
                driver.terminate()
                with contextlib.suppress(subprocess.TimeoutExpired):
                    driver.wait(timeout=5)
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    for viewport in [(1280,900),(390,844)]:
        run(viewport)
