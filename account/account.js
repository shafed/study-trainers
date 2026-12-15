
(() => {
"use strict";
const $=id=>document.getElementById(id);
const CONFIG="trainers-cloud-config-v1", SESSION="trainers-cloud-session-v1", BASE="trainers-cloud-base-v1";
const OWNER = "trainers-cloud-browser-owner-v1";
const GOOGLE_CALLBACK = "google_callback";
const googleConfig = $("account-config")?.dataset ?? {};
const googleEnabled = Boolean(googleConfig.url && googleConfig.key);
let googleAuth;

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
function download(data,name){const a=document.createElement("a"),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function apply(s){const existing=snapshot();for(const k of Object.keys(s))localStorage.setItem(k,JSON.stringify(s[k]));for(const k of Object.keys(existing))if(!(k in s))localStorage.removeItem(k)}
const saved=read(localStorage,CONFIG,read(localStorage,"du-cloud-config-v1",{}));
$("url").value=saved.url||"";$("key").value=saved.key||"";
let session = googleEnabled ? null : read(sessionStorage, SESSION, null);
let busy = false;
if ($("google")) $("google").hidden = !googleEnabled;
$("legacy").hidden = googleEnabled;
const status=t=>$("status").textContent=t;
function cfg(){
 const settings = googleEnabled ? googleConfig : { url: $("url").value, key: $("key").value };
 const url = settings.url.trim().replace(/\/$/, "");
 const key = settings.key.trim();
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url))throw Error("Укажите URL проекта Supabase.");
 if(!key)throw Error("Укажите публичный ключ проекта.");
 if(!key.startsWith("sb_publishable_")){try{const role=JSON.parse(atob(key.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role;if(role!=="anon")throw Error()}catch{throw Error("Допустим только публичный publishable или anon key.")}}
 return {url,key};
}
function active(){try{const c=cfg();return session?.access_token&&session?.project===c.url&&session?.user?.id}catch{return false}}
function render(){
 $("identity").textContent=active()?"Вы вошли: "+(session.user.email||"аккаунт Supabase"):"Вы не вошли. Локальный режим доступен.";
 $("sync").disabled=busy||!active();$("logout").disabled=busy||!active();$("login").disabled=busy;$("signup").disabled=busy;
 if ($("google")) {
   $("google").hidden = !googleEnabled || Boolean(active());
   $("google").disabled = busy || !googleAuth;
 }
 $("summary").textContent="Локальные данные: "+Object.keys(snapshot()).map(k=>labels[k]||"Черновик ДУ").filter((v,i,a)=>a.indexOf(v)===i).join(" · ");
}
async function request(path,opt={},token){const c=cfg();const res=await fetch(c.url+path,{...opt,headers:{apikey:c.key,"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{}),...(opt.headers||{})}});const raw=await res.text();let j;try{j=JSON.parse(raw)}catch{j=raw}if(!res.ok)throw Error(j?.msg||j?.message||j?.error_description||("HTTP "+res.status));return j}
function keep(r,c){if(!r?.access_token||!r?.user?.id)throw Error("Сервер не вернул сессию.");session={...r,project:c.url,expires_at:r.expires_at||Math.floor(Date.now()/1000)+(r.expires_in||3600)};if (!googleEnabled) sessionStorage.setItem(SESSION,JSON.stringify(session));}
async function loadGoogleAuth() {
 const config = cfg();
 await new Promise((resolve, reject) => {
   const script = document.createElement("script");
   script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0";
   script.onload = resolve;
   script.onerror = () => reject(Error("Не удалось загрузить вход через Google. Обновите страницу."));
   document.head.append(script);
 });
 googleAuth = window.supabase.createClient(config.url, config.key, {
   auth: { flowType: "pkce", detectSessionInUrl: false, persistSession: true },
 }).auth;
}

async function startGoogle() {
 const callback = new URL(location.pathname, location.origin);
 callback.searchParams.set(GOOGLE_CALLBACK, "1");
 const { error } = await googleAuth.signInWithOAuth({
   provider: "google",
   options: { redirectTo: callback.href },
 });
 if (error) throw error;
}

async function restoreGoogleSession() {
 const callback = new URL(location.href);
 const returning = callback.searchParams.has(GOOGLE_CALLBACK);
 const code = callback.searchParams.get("code");
 const providerError = callback.searchParams.get("error_description");
 if (returning) history.replaceState(null, "", callback.pathname);
 await loadGoogleAuth();

 if (returning && !code) throw Error(providerError || "Google не завершил вход. Попробуйте ещё раз.");
 const { data, error } = returning
   ? await googleAuth.exchangeCodeForSession(code)
   : await googleAuth.getSession();
 if (error) throw error;
 if (data.session) {
   keep(data.session, cfg());
   status("Вход выполнен. Можно синхронизировать прогресс.");
   if (returning) await sync();
 } else {
   status("Войдите через Google, чтобы синхронизировать прогресс.");
 }
}

async function token(){
 if (googleEnabled) {
   const { data, error } = await googleAuth.getSession();
   if (error) throw error;
   if (!data.session) {
     session = null;
     throw Error("Сессия истекла. Войдите через Google.");
   }
   keep(data.session, cfg());
   return session.access_token;
 }
if(!active())throw Error("Сначала войдите.");if(session.expires_at*1000<Date.now()+60000){keep(await request("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:session.refresh_token})}),cfg())}return session.access_token}
async function auth(signup){const c=cfg(),email=$("email").value.trim(),password=$("password").value;if(!email||password.length<6)throw Error("Введите email и пароль (не менее 6 символов).");const r=await request(signup?"/auth/v1/signup":"/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email,password})});$("password").value="";localStorage.setItem(CONFIG,JSON.stringify(c));if(!r.access_token){status("Подтвердите email, затем войдите.");return}keep(r,c);status("Вход выполнен. Нажмите «Синхронизировать все тренажёры».")}
async function sync(){
 const t=await token(),c=cfg(),uid=session.user.id,local=snapshot(),baseKey=BASE+":"+c.url+":"+uid;
 const owner = c.url + ":" + uid;
 if (googleEnabled) {
   const previousOwner = localStorage.getItem(OWNER);
   if (previousOwner && previousOwner !== owner) {
     throw Error("Прогресс в этом браузере уже связан с другим аккаунтом. Откройте тренажёры в отдельном профиле браузера для нового аккаунта.");
   }
   if (!previousOwner && Object.keys(local).length &&
       !confirm("Объединить прогресс в этом браузере с прогрессом аккаунта " + (session.user.email || "Google") + "?")) {
     status("Локальный прогресс сохранён. Когда будете готовы, нажмите «Синхронизировать все тренажёры».");
     return;
   }
 }
 const rows=await request("/rest/v1/trainer_progress?select=revision,payload&user_id=eq."+encodeURIComponent(uid),{},t);
 if(!Array.isArray(rows)||rows.length>1)throw Error("Некорректный ответ сервера.");
 const row=rows[0],remote=cleanSnapshot(row?.payload||{}),base=cleanSnapshot(read(localStorage,baseKey,{}));
 let conflicts=0;
 const combined=cleanSnapshot(merge(base,local,remote,[],(path,l,r)=>{
   conflicts++;const msg="Изменения на обоих устройствах: "+(labels[path[0]]||path[0])+"\n"+path.slice(1).join(" → ")+"\n\nЛокально: "+(JSON.stringify(l)??"удалено").slice(0,350)+"\nОблако: "+(JSON.stringify(r)??"удалено").slice(0,350)+"\n\nВведите 1 — локальное, 2 — облачное; отмена прерывает синхронизацию.";
   const choice=prompt(msg,"");if(choice==="1")return l;if(choice==="2")return r;throw Error("Синхронизация отменена. Данные не изменены.");
 }));
 if(!same(local,snapshot()))throw Error("Данные изменились в другой вкладке. Повторите синхронизацию.");
 if (googleEnabled) {
   const previousOwner = localStorage.getItem(OWNER);
   if (previousOwner && previousOwner !== owner) throw Error("Прогресс уже связан с другим аккаунтом.");
   localStorage.setItem(OWNER, owner);
 }
 if(row&&!same(combined,remote)){
  const changed=await request("/rest/v1/trainer_progress?user_id=eq."+encodeURIComponent(uid)+"&revision=eq."+encodeURIComponent(row.revision),{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({revision:Number(row.revision)+1,payload:combined,updated_at:new Date().toISOString()})},t);
  if(!Array.isArray(changed)||changed.length!==1)throw Error("Облако изменилось на другом устройстве. Повторите синхронизацию.");
 }else if(!row){await request("/rest/v1/trainer_progress",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({user_id:uid,revision:1,payload:combined})},t)}
 if(!same(local,snapshot()))throw Error("Локальные данные изменились во время запроса. Облако сохранено; повторите синхронизацию.");
 apply(combined);localStorage.setItem(baseKey,JSON.stringify(combined));status("Все тренажёры синхронизированы: "+new Date().toLocaleString("ru-RU")+(conflicts?" · разрешено конфликтов: "+conflicts:""));
}
async function run(fn){if(busy)return;busy=true;render();try{await fn()}catch(e){status("Ошибка: "+e.message)}finally{busy=false;render()}}
if ($("google")) $("google").onclick = () => run(startGoogle);
$("login").onclick = () => run(() => auth(false));
$("signup").onclick = () => run(() => auth(true));
$("sync").onclick = () => run(sync);
$("logout").onclick = () => run(async () => {
 if (googleEnabled) {
   const { error } = await googleAuth.signOut({ scope: "local" });
   if (error) throw error;
 } else {
   if (active()) await request("/auth/v1/logout", { method: "POST" }, session.access_token);
   sessionStorage.removeItem(SESSION);
 }
 session = null;
 status("Вы вышли. Локальный прогресс сохранён.");
});
$("backup").onclick=()=>{try{download({version:1,progress:snapshot()},"all-trainers-progress.json");status("Резервная копия подготовлена.")}catch(e){status(e.message)}};
$("import").onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const j=JSON.parse(await f.text());if(j.version!==1)throw Error("Неверная версия файла");const remote=cleanSnapshot(j.progress),local=snapshot();const combined=merge({},local,remote,[],(p,l,r)=>{const a=prompt("Конфликт "+(labels[p[0]]||p[0])+" / "+p.slice(1).join(" → ")+"\n1 — локальные данные, 2 — файл, отмена — прервать","");if(a==="1")return l;if(a==="2")return r;throw Error("Импорт отменён")});apply(cleanSnapshot(combined));status("Прогресс объединён. Откройте тренажёры заново.");render()}catch(err){status(err.message)}finally{e.target.value=""}};
$("url").oninput = $("key").oninput = render;
if (googleEnabled) {
 status("Подключаем вход через Google…");
 run(restoreGoogleSession);
} else {
 render();
}
})();
