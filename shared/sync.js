(() => {
"use strict";

const config = Object.freeze({ url: "https://cdrlnohkndbhzfhkwikz.supabase.co", key: "sb_publishable_-4Mf0Lw3PE35ggsy8VVF4Q_xzJN765N" });
const OWNER = "trainers-cloud-browser-owner-v1";
const BASE = "trainers-cloud-base-v1";
const LOCK = "trainers-progress-sync";
const SYNC_DELAY = 900;
const OPEN_WAIT = 1800;
const POLL_INTERVAL = 30000;
const ITEM_BASE = new Map();

const KEYS=["trainers-journal-v1","du-exam-trainer-v1","euler-ladder-v2","du-learning-v3","du-theory-v1","matan-exam-trainer-2027-v1","ee-exam-trainer-v1","scilab-exam-trainer-v1","asds-credit-2026-v1","asds-credit-2026-quiz-v2"];
const labels={"trainers-journal-v1":"Журналы ошибок: электротехника, Scilab и АиСД","du-exam-trainer-v1":"ДУ: отметки","euler-ladder-v2":"ДУ: старые отметки","du-learning-v3":"ДУ: попытки, ошибки и настройки","du-theory-v1":"ДУ: теория","matan-exam-trainer-2027-v1":"Математический анализ","ee-exam-trainer-v1":"Электротехника","scilab-exam-trainer-v1":"Scilab","asds-credit-2026-v1":"АиСД: устный ответ","asds-credit-2026-quiz-v2":"АиСД: квиз"};
const read=(store,k,fallback)=>{try{return JSON.parse(store.getItem(k))??fallback}catch{return fallback}};
const allowed=k=>KEYS.includes(k)||/^du-draft-[\wа-яёА-ЯЁ.:_-]+$/u.test(k);
const plain=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const clean=(v)=>{if(Array.isArray(v))return v.map(clean);if(plain(v)){const out=Object.create(null);for(const [k,x] of Object.entries(v))if(!["__proto__","constructor","prototype"].includes(k))out[k]=clean(x);return out}return v};
const cleanSnapshot=v=>{if(!plain(v))throw Error("Некорректный формат прогресса.");const out=Object.create(null);for(const [k,x] of Object.entries(v))if(allowed(k)){if(k.startsWith("du-draft-")?typeof x!=="string":!plain(x))throw Error("Некорректные данные: "+k);out[k]=clean(x)}return out};
const snapshot=()=>{const out=Object.create(null);for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!allowed(k))continue;const raw=localStorage.getItem(k);try{out[k]=JSON.parse(raw)}catch{throw Error("Не удалось прочитать "+k+". Синхронизация остановлена.")}}return cleanSnapshot(out)};
const canonical=x=>x===undefined?"undefined":Array.isArray(x)?"["+x.map(canonical).join(",")+"]":plain(x)?"{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+canonical(x[k])).join(",")+"}":JSON.stringify(x);
const same=(a,b)=>canonical(a)===canonical(b);
function merge(base,local,remote,path,resolve){
 if(same(local,remote))return local;
 if(same(local,base))return remote;
 if(same(remote,base))return local;
 if(plain(local)&&plain(remote)&&(plain(base)||base===undefined)){
   const out=Object.create(null);
   for(const k of new Set([...Object.keys(base||{}),...Object.keys(local),...Object.keys(remote)])){
     if(["__proto__","constructor","prototype"].includes(k))continue;
     const v=merge(base?.[k],local[k],remote[k],path.concat(k),resolve);
     if(v!==undefined)out[k]=v;
   }return out;
 }
 return resolve(path,local,remote);
}

function apply(progress) {
 const existing = snapshot();
 for (const key of new Set([...Object.keys(existing), ...Object.keys(progress)])) {
   if (same(existing[key], progress[key])) continue;
   if (progress[key] === undefined) localStorage.removeItem(key);
   else localStorage.setItem(key, JSON.stringify(progress[key]));
   if (ITEM_BASE.has(key)) notifyReload();
 }
}

function resolveConflict(path, local, remote) {
 const name = labels[path[0]] || path[0];
 const field = path.slice(1).join(" → ");
 const display = value => (JSON.stringify(value) ?? "удалено").slice(0, 350);
 const choice = prompt(
   "Разные версии: " + name + "\n" + field +
   "\n\nТекущая правка: " + display(local) + "\nДругая версия: " + display(remote) +
   "\n\nВведите 2, чтобы оставить другую версию. Введите 1, чтобы оставить текущую. Отмена сохраняет обе версии.",
   ""
 );
 if (choice === "1") return local;
 if (choice === "2") return remote;
 throw Error("Синхронизация отменена. Данные не изменены.");
}

let authPromise;
function loadGoogleAuth() {
 if (!authPromise) {
   authPromise = new Promise((resolve, reject) => {
     const script = document.createElement("script");
     script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0";
     script.async = true;
     script.onload = () => resolve(window.supabase);
     script.onerror = () => {
       script.remove();
       reject(Error("Не удалось загрузить вход через Google."));
     };
     document.head.append(script);
   }).then(sdk => sdk.createClient(config.url, config.key, {
     auth: { flowType: "pkce", detectSessionInUrl: false, persistSession: true },
   }).auth).catch(error => {
     authPromise = null;
     throw error;
   });
 }
 return authPromise;
}

function request({ url, key }, token) {
 return async (path, options = {}) => {
   const response = await fetch(url + path, {
     ...options,
     signal: AbortSignal.timeout(6000),
     headers: {
       apikey: key,
       Authorization: "Bearer " + token,
       "Content-Type": "application/json",
       ...options.headers,
     },
   });
   const raw = await response.text();
   let data;
   try { data = JSON.parse(raw); } catch { data = raw; }
   if (!response.ok) {
     const error = Error(data?.msg || data?.message || "HTTP " + response.status);
     error.status = response.status;
     throw error;
   }
   return data;
 };
}

class SyncConflict extends Error {}
class SyncRetry extends Error {}

async function synchronize({ settings = config, session, requireOwner, manual }) {
 const work = async () => {
   const uid = session.user.id;
   const owner = settings.url + ":" + uid;
   const baseKey = BASE + ":" + owner;
   const local = snapshot();
   const previousOwner = localStorage.getItem(OWNER);

   if (requireOwner && previousOwner && previousOwner !== owner) {
     throw Error("Этот браузер связан с другим аккаунтом. Используйте отдельный профиль браузера.");
   }
   if (requireOwner && !previousOwner && !manual) return "consent";
   if (requireOwner && !previousOwner && Object.keys(local).length &&
       !confirm("Объединить прогресс в этом браузере с прогрессом аккаунта " + (session.user.email || "Google") + "?")) {
     return "consent";
   }

   const send = request(settings, session.access_token);
   const endpoint = "/rest/v1/trainer_progress";
   const userQuery = "?user_id=eq." + encodeURIComponent(uid);
   const rows = await send(endpoint + userQuery + "&select=revision,payload");
   if (!Array.isArray(rows) || rows.length > 1) throw Error("Некорректный ответ сервера.");
   const row = rows[0];
   const remote = cleanSnapshot(row?.payload || {});
   const base = cleanSnapshot(read(localStorage, baseKey, {}));
   const combined = cleanSnapshot(merge(base, local, remote, [], (path, current, other) => {
     if (!manual) throw new SyncConflict("На устройствах есть разные версии прогресса.");
     return resolveConflict(path, current, other);
   }));

   if (!same(local, snapshot())) throw new SyncRetry("Локальный прогресс изменился.");
   if (requireOwner) {
     const currentOwner = localStorage.getItem(OWNER);
     if (currentOwner && currentOwner !== owner) throw Error("Прогресс связан с другим аккаунтом.");
     localStorage.setItem(OWNER, owner);
   }

   if (row && !same(combined, remote)) {
     const revision = encodeURIComponent(row.revision);
     const updated = await send(endpoint + userQuery + "&revision=eq." + revision, {
       method: "PATCH",
       headers: { Prefer: "return=representation" },
       body: JSON.stringify({ revision: Number(row.revision) + 1, payload: combined, updated_at: new Date().toISOString() }),
     });
     if (!Array.isArray(updated) || updated.length !== 1) throw new SyncRetry("Облако изменилось на другом устройстве.");
   } else if (!row) {
     try {
       await send(endpoint, {
         method: "POST",
         headers: { Prefer: "return=minimal" },
         body: JSON.stringify({ user_id: uid, revision: 1, payload: combined }),
       });
     } catch (error) {
       if (error.status === 409) throw new SyncRetry("Облако изменилось на другом устройстве.");
       throw error;
     }
   }

   // Edits made while the server was writing must remain pending for the next sync.
   const latest = snapshot();
   apply(cleanSnapshot(merge(local, latest, combined, [], (_path, current) => current)));
   localStorage.setItem(baseKey, JSON.stringify(combined));
   return same(latest, local) ? "done" : "pending";
 };
 return navigator.locks ? navigator.locks.request(LOCK, work) : work();
}

let message, accountLink, reloadButton;
let running, timer, interval, needsReload = false, conflict = false, pending = false;

function display(text, link = false) {
 if (!message) return;
 message.parentElement.hidden = !text && !needsReload;
 message.textContent = text;
 accountLink.hidden = !link;
 reloadButton.hidden = !needsReload;
}

function notifyReload() {
 if (!message || needsReload) return;
 needsReload = true;
 display(message.textContent, !accountLink.hidden);
}

function schedule(delay = SYNC_DELAY) {
 if (!message) return;
 clearTimeout(timer);
 timer = setTimeout(background, delay);
}

async function background() {
 if (running) return running;
 if (!localStorage.getItem(OWNER)) return;
 if (!navigator.onLine) {
   display("Сохранено в браузере. Синхронизация продолжится при подключении.");
   return;
 }
 running = (async () => {
   try {
     const auth = await loadGoogleAuth();
     const { data, error } = await auth.getSession();
     if (error) throw error;
     if (!data.session) {
       display("Сохранено в браузере. Войдите для синхронизации.", true);
       return;
     }
     if (localStorage.getItem(OWNER) !== config.url + ":" + data.session.user.id) {
       display("Для синхронизации нужен аккаунт, связанный с этим браузером.", true);
       return;
     }
     if (conflict) return;
     const result = await synchronize({ session: data.session, requireOwner: true, manual: false });
     pending = result === "pending";
     if (pending) schedule();
     display(pending ? "Сохранено в браузере. Синхронизация продолжается." : quietSyncSuccess ? "" : "Прогресс синхронизирован.");
   } catch (error) {
     if (error instanceof SyncConflict) {
       conflict = true;
       display("На устройствах разные версии прогресса.", true);
     } else if (error instanceof SyncRetry) {
       schedule();
     } else {
       display("Сохранено в браузере. Облако недоступно, повторим при подключении.", true);
     }
   }
 })();
 try { await running; } finally { running = null; }
}

let quietSyncSuccess = false;

async function start() {
 const nav = document.querySelector(".trainer-nav");
 if (!nav) return;
 quietSyncSuccess = nav.hasAttribute("data-quiet-sync-success");
 const panel = document.createElement("p");
 panel.className = "trainer-sync-status";
 panel.hidden = true;
 message = document.createElement("span");
 message.setAttribute("role", "status");
 accountLink = document.createElement("a");
 accountLink.href = "../account/";
 accountLink.textContent = "Аккаунт и синхронизация";
 accountLink.hidden = true;
 reloadButton = document.createElement("button");
 reloadButton.type = "button";
 reloadButton.textContent = "Обновить прогресс на странице";
 reloadButton.hidden = true;
 reloadButton.onclick = () => location.reload();
 panel.append(message, accountLink, reloadButton);
 nav.after(panel);

 window.addEventListener("online", () => schedule(0));
 window.addEventListener("offline", () => { if (localStorage.getItem(OWNER)) void background(); });
 window.addEventListener("pagehide", () => clearInterval(interval));
 window.addEventListener("pageshow", ({ persisted }) => {
   if (persisted) {
     conflict = false;
     watch();
     schedule(0);
   }
 });
 window.addEventListener("storage", event => {
   if (event.key?.startsWith(BASE + ":")) {
     conflict = false;
     schedule();
   }
   if (ITEM_BASE.has(event.key) && event.oldValue !== event.newValue) notifyReload();
   if (event.key === OWNER) schedule(0);
 });
 document.addEventListener("visibilitychange", () => {
   if (document.visibilityState === "visible") schedule(0);
   else if (pending) void background();
 });

 function watch() {
   interval = setInterval(() => {
     if (document.visibilityState === "visible") void background();
   }, POLL_INTERVAL);
 }
 watch();
 let timeout;
 try {
   await Promise.race([background(), new Promise(resolve => { timeout = setTimeout(resolve, OPEN_WAIT); })]);
 } finally {
   clearTimeout(timeout);
 }
}

function getItem(key) {
 const value = localStorage.getItem(key);
 if (allowed(key)) ITEM_BASE.set(key, value);
 return value;
}

function setItem(key, value) {
 if (!allowed(key)) {
   localStorage.setItem(key, value);
   return;
 }
 const current = localStorage.getItem(key);
 const base = ITEM_BASE.get(key) ?? null;
 let combined = value;
 if (ITEM_BASE.has(key) && current !== base) {
   const parse = raw => raw === null ? undefined : JSON.parse(raw);
   combined = JSON.stringify(merge(parse(base), parse(value), parse(current), [key], resolveConflict));
 }
 if (combined === undefined) localStorage.removeItem(key);
 else if (current !== combined) localStorage.setItem(key, combined);
 // The caller's in-memory object still holds its own version.
 ITEM_BASE.set(key, value);
 if (current !== combined) {
   pending = true;
   if (message && localStorage.getItem(OWNER) && !conflict) display("Сохранено в браузере. Ожидает синхронизации.");
   schedule();
 }
}

window.TrainerSync = Object.freeze({
 config, labels, cleanSnapshot, snapshot, apply, merge, synchronize, loadGoogleAuth, start, getItem, setItem,
});
})();
