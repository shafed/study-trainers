/* Shared study UI. No external dependencies; local keys of existing trainers remain intact. */
(() => {
"use strict";
const KEY="trainers-journal-v1";
const INTERVALS=Object.freeze([900000,86400000,259200000,604800000,1209600000,2592000000]);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random().toString(36).slice(2);
let speech=null, worker=null;
const voiceWorkerUrl=new URL("voice-worker.js?v=4",document.currentScript.src);
let preferLocal=false;
function appendSpeech(target,text){
 if(!target.isConnected||!text.trim())return false;
 target.value+=(target.value?" ":"")+text.trim();
 target.dispatchEvent(new Event("input",{bubbles:true}));return true;
}
function keyboardFallback(target,status,message){
 status.textContent=message+" Откройте сайт в Chrome или используйте микрофон клавиатуры.";
 target.focus();
}
async function transcribeLocal(audio,status){
 if(!worker)worker=new Worker(voiceWorkerUrl,{type:"module"});
 const w=worker;
 return new Promise((resolve,reject)=>{
  const finish=(error,text)=>{clearTimeout(timer);w.onmessage=null;w.onerror=null;if(error){w.terminate();if(worker===w)worker=null;reject(error)}else resolve(text)};
  const timer=setTimeout(()=>finish(new Error("Превышено время распознавания")),300000);
  w.onmessage=e=>{const m=e.data;if(m.type==="status")status.textContent=m.text;else if(m.type==="done")finish(null,m.text);else if(m.type==="error")finish(new Error(m.text))};
  w.onerror=()=>finish(new Error("Не удалось загрузить модель"));
  try{w.postMessage({audio},[audio.buffer])}catch(e){finish(e)}
 });
}
async function localDictate(target,button,status){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder||!(window.AudioContext||window.webkitAudioContext)||!window.Worker){
  keyboardFallback(target,status,"Этот браузер не предоставляет доступ к записи звука.");return;
 }
 const original=button.textContent;
 let stream,rec,timer,context,cancelled=false;
 const session={stop(){if(rec?.state==="recording"){rec.stop()}else if(!rec){cancelled=true;finish("Запись отменена.")}}};
 function finish(message){clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());if(context)context.close().catch(()=>{});if(speech===session){speech=null;button.textContent=original;status.textContent=message}}
 speech=session;button.textContent="Отменить";status.textContent="Разрешите микрофон. При первом распознавании загрузится модель Whisper Base.";
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  if(cancelled||!target.isConnected){finish("Запись отменена.");return}
  context=new (window.AudioContext||window.webkitAudioContext)();
  rec=new MediaRecorder(stream);const chunks=[];
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onerror=()=>{cancelled=true;finish("Ошибка записи. Попробуйте снова.")};
  rec.onstop=async()=>{
   clearTimeout(timer);stream.getTracks().forEach(t=>t.stop());
   if(cancelled||!target.isConnected){finish("Запись отменена.");return}
   button.textContent="Распознаю…";status.textContent="Подготовка записи…";
   try{
    if(!chunks.length){finish("Нет записи. Попробуйте снова.");return}
    const data=await new Blob(chunks,{type:rec.mimeType}).arrayBuffer();
    const decoded=await context.decodeAudioData(data);
    const offline=new OfflineAudioContext(1,Math.max(1,Math.ceil(decoded.duration*16000)),16000);
    const source=offline.createBufferSource();source.buffer=decoded;source.connect(offline.destination);source.start();
    const samples=(await offline.startRendering()).getChannelData(0);
    let peak=0,sum=0;for(const sample of samples){peak=Math.max(peak,Math.abs(sample));sum+=sample*sample}
    if(samples.length<4000||peak<0.003||Math.sqrt(sum/samples.length)<0.0005){finish("Запись слишком тихая или короткая. Проверьте микрофон и повторите.");return}
    if(peak<0.5){const gain=Math.min(8,0.8/peak);for(let i=0;i<samples.length;i++)samples[i]*=gain}
    const text=await transcribeLocal(samples,status);
    finish(appendSpeech(target,text)?"Whisper Base: текст добавлен; проверьте его.":"Речь не распознана или поле закрыто.");
   }catch(e){finish("Локальная диктовка не удалась: "+e.message+". Попробуйте снова или используйте микрофон клавиатуры.")}
  };
  rec.start();button.textContent="Остановить";status.textContent="Whisper Base: говорите… Нажмите «Остановить» для распознавания (до 2 минут).";
  timer=setTimeout(()=>{if(rec.state==="recording")rec.stop()},120000);
 }catch(e){finish("Микрофон недоступен: "+e.message+". Проверьте разрешения.");if(target.isConnected)target.focus()}
}
function dictate(target,button,status,{continuous=true}={}){
 if(speech){try{speech.stop()}catch{}return}
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR||preferLocal){localDictate(target,button,status);return}
 const original=button.textContent;
 try{
  let fallback=false,received=false;
  const rec=new SR();speech=rec;rec.lang="ru-RU";rec.continuous=continuous;rec.interimResults=false;
  button.textContent="Остановить";status.textContent="Запрашиваю микрофон…";
  rec.onstart=()=>{status.textContent="Системная диктовка: говорите…"};
  rec.onresult=e=>{if(!target.isConnected){try{rec.stop()}catch{}return}const words=[];for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)words.push(e.results[i][0].transcript);if(words.length&&appendSpeech(target,words.join(" "))){received=true;status.textContent="Системная диктовка: текст добавлен; проверьте его."}};
  rec.onerror=e=>{if(e.error==="aborted"){status.textContent="Запись отменена.";return}preferLocal=true;fallback=!received&&target.isConnected&&e.error!=="no-speech";status.textContent="Системное распознавание: "+e.error+". "+(fallback?"Переключаюсь на Whisper…":"Следующая диктовка будет локальной.")};
  rec.onend=()=>{if(speech===rec)speech=null;button.textContent=original;if(fallback&&target.isConnected){localDictate(target,button,status);return}if(status.textContent==="Системная диктовка: говорите…"||status.textContent==="Запрашиваю микрофон…")status.textContent="Запись завершена."};
  rec.start();
 }catch{speech=null;button.textContent=original;preferLocal=true;localDictate(target,button,status)}
}
const notice="Если распознавание браузера недоступно, используется локальный Whisper Base. При первом запуске нужна загрузка модели. Системная диктовка может использовать сервис браузера.";
function buttons(mode,scope){
 if(mode==="matan")return {voice:'data-voice="note"',save:'data-note-save="'+esc(scope)+'"',close:k=>'data-note-close="'+esc(k)+'"',del:k=>'data-note-delete="'+esc(k)+'"'};
 return {voice:'data-act="voice-note"',save:'data-act="note-save"',close:k=>'data-act="note-close" data-key="'+esc(k)+'"',del:k=>'data-act="note-delete" data-key="'+esc(k)+'"'};
}
function journalEntries(entries,{mode="common",scope=""}={}){
 const a=buttons(mode,scope);
 return entries.map(n=>'<div class="trainer-entry u-entry entry"><small>'+esc(new Date(n.time).toLocaleDateString("ru-RU"))+' · '+(n.closed?"исправлена":"открыта")+'</small><p class="study-text">'+esc(n.text)+'</p><div class="trainer-actions controls">'+(!n.closed?'<button type="button" class="btn u-btn" '+a.close(n.key)+'>Исправил без подсказки</button>':'')+'<button type="button" class="btn u-btn" '+a.del(n.key)+'>Удалить</button></div></div>').join("")||'<p class="mode">Пока нет записей.</p>';
}
function journalMarkup(entries,{mode="common",scope="",draft=""}={}){
 const a=buttons(mode,scope),cls=mode==="matan"?"study":mode==="diffeq"?"u-notes enhance":"";
 return '<section class="trainer-journal '+cls+'"><h4>Журнал ошибок · '+entries.filter(n=>!n.closed).length+' открытых</h4><label>Что именно не получилось?<textarea class="u-note-input" '+(mode==="matan"?'data-note-draft="'+esc(scope)+'"':'')+' placeholder="Например: выбрал неверный метод, перепутал знак.">'+esc(draft)+'</textarea></label><div class="trainer-actions u-row controls"><button type="button" class="btn u-btn" '+a.save+'>Сохранить ошибку</button><small class="voice-status u-voice-status" role="status"></small></div><div class="u-note-list">'+journalEntries(entries,{mode,scope})+'</div></section>';
}
function read(){const raw=(window.TrainerSync ?? localStorage).getItem(KEY);const v=raw?JSON.parse(raw):{notes:{},drafts:{}};if(!v||typeof v!=="object"||Array.isArray(v)||!v.notes||!v.drafts||typeof v.notes!=="object"||typeof v.drafts!=="object"||Array.isArray(v.notes)||Array.isArray(v.drafts))throw Error("Некорректный журнал; сохраните резервную копию.");return v}
function mountJournal(host,scope){
 if(!host)return;host.querySelector(".trainer-journal")?.remove();if(!scope)return;
 let state;try{state=read()}catch{const p=document.createElement("p");p.className="trainer-journal";p.textContent="Журнал недоступен: проверьте локальное хранилище.";host.append(p);return}
 const list=s=>Object.entries(s.notes).filter(([,n])=>n?.scope===scope&&!n.deleted).map(([key,n])=>({...n,key})).sort((a,b)=>b.time-a.time);
 host.insertAdjacentHTML("beforeend",journalMarkup(list(state),{draft:state.drafts[scope]||""}));
 const el=host.lastElementChild,t=el.querySelector("textarea"),status=el.querySelector(".voice-status");
 function mutate(fn){try{const s=read();fn(s);(window.TrainerSync ?? localStorage).setItem(KEY,JSON.stringify(s));return s}catch{status.textContent="Не удалось сохранить в браузере.";return null}}
 t.addEventListener("input",()=>mutate(s=>{s.drafts[scope]=t.value}));
 el.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act;
 if(act==="voice-note"){dictate(t,b,status);return}
 if(act==="note-save"){const value=t.value.trim();if(!value)return;state=mutate(s=>{s.notes[uid()]={scope,text:value,time:Date.now(),closed:false};delete s.drafts[scope]});if(state)t.value=""}
 else if(act==="note-close"||act==="note-delete"){if(!confirm(act==="note-close"?"Самостоятельно исправил ошибку?":"Удалить запись?"))return;state=mutate(s=>{const n=s.notes[b.dataset.key];if(n?.scope===scope){if(act==="note-close")n.closed=true;else n.deleted=true}})}
 else return;
 if(state){const entries=list(state);el.querySelector(".u-note-list").innerHTML=journalEntries(entries);el.querySelector("h4").textContent="Журнал ошибок · "+entries.filter(n=>!n.closed).length+" открытых";status.textContent="Сохранено в браузере."}
 });
}
// Load course-source routing independently of the progress system.
const archivedSources=document.createElement("script");
archivedSources.src=new URL("source-archive.js?v=1",document.currentScript.src).href;
archivedSources.onload=()=>window.StudyArchive?.mountTrainer();
document.head.append(archivedSources);
window.TrainerShared=Object.freeze({dictate,journalMarkup,journalEntries,mountJournal,intervals:INTERVALS,uid,esc});
})();
