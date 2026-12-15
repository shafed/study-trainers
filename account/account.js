
(() => {
"use strict";
const $=id=>document.getElementById(id);
const CONFIG="trainers-cloud-config-v1", SESSION="trainers-cloud-session-v1";
const GOOGLE_CALLBACK = "google_callback";
const { config: googleConfig, labels, cleanSnapshot, snapshot, apply, merge, synchronize, loadGoogleAuth } = window.TrainerSync;
const googleEnabled = Boolean(googleConfig.url && googleConfig.key);
let googleAuth;

const read = (store, key, fallback) => {
 try { return JSON.parse(store.getItem(key)) ?? fallback; } catch { return fallback; }
};
function download(data,name){const a=document.createElement("a"),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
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
 googleAuth = await loadGoogleAuth();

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
async function sync() {
 await token();
 const result = await synchronize({ settings: cfg(), session, requireOwner: googleEnabled, manual: true });
 if (result === "consent") {
   status("Локальный прогресс сохранён. Когда будете готовы, нажмите «Синхронизировать все тренажёры».");
 } else if (result === "pending") {
   status("Облачная копия сохранена. Более свежие локальные правки будут отправлены при следующей синхронизации.");
 } else {
   status("Все тренажёры синхронизированы: " + new Date().toLocaleString("ru-RU"));
 }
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
