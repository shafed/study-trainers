(() => {
"use strict";
const api=globalThis.StudyArchive,$=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const names={matan:"Математический анализ",diffeq:"Дифференциальные уравнения",mots:"МОТС",java:"АиСД",electrical:"Электротехника",scilab:"Scilab"};
let course=api.subjectKeys.includes(params.get("course"))?params.get("course"):"";
let sourceId=/^\d+$/.test(params.get("id")||"")?params.get("id"):"",requestedPage=api.pageNumber(params.get("page"));
let archive=null;
const mb=n=>(n/1024/1024).toLocaleString("ru-RU",{maximumFractionDigits:1})+" МБ";
const node=(tag,text,className)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(className)e.className=className;return e};
function saveRoute(){const u=new URL(location.href);for(const [k,v] of Object.entries({course,id:sourceId,page:requestedPage}))v?u.searchParams.set(k,v):u.searchParams.delete(k);history.replaceState(null,"",u)}
function categories(){
 const select=$("category"), old=select.value;
 select.replaceChildren(new Option("Все категории",""));
 const values=[...new Set(archive.files.filter(f=>!course||f.course===course).map(f=>f.category))].sort((a,b)=>a.localeCompare(b,"ru"));
 values.forEach(c=>select.add(new Option(c,c)));
 if(values.includes(old))select.value=old;
}
function subjects(){
 const target=$("subjects");target.replaceChildren();
 for(const key of ["",...api.subjectKeys]){
  const count=archive.files.filter(f=>!key||f.course===key).length;
  const b=node("button",(names[key]||"Все предметы")+" · "+count,"subject");
  if(key===course)b.setAttribute("aria-current","true");
  b.onclick=()=>{course=key;sourceId="";requestedPage=null;$("search").value="";$("category").value="";saveRoute();subjects();categories();render()};
  target.append(b);
 }
 const back=$("courseBack");back.hidden=!course;if(course)back.href="../"+course+"/";
}
function render(){
 if(!archive)return;
 const query=$("search").value.trim().toLocaleLowerCase("ru"),category=$("category").value,fromSource=sourceId?archive.byId.get(sourceId)||[]:archive.files;
 let list=fromSource.filter(f=>(!course||sourceId||f.course===course)&&(!category||f.category===category)&&(!query||[f.name,f.category,names[f.course]].join(" ").toLocaleLowerCase("ru").includes(query)));
 const container=$("fileList");container.replaceChildren();
 $("matchStatus").textContent=(sourceId?"Материалы по ссылке СДО · ":"")+"Найдено: "+list.length;
 $("resetSource").hidden=!sourceId;
 const order=["Лекции","Семинары","Практики","Лабораторные","Разбор типового расчёта","Экзамен","Экзаменационные варианты"];
 const groups=new Map();
 for(const f of list){
  const key=f.course+"\0"+f.category;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(f);
 }
 const groupOrder=(a,b)=>api.subjectKeys.indexOf(a[1][0].course)-api.subjectKeys.indexOf(b[1][0].course)||(order.includes(a[1][0].category)?order.indexOf(a[1][0].category):99)-(order.includes(b[1][0].category)?order.indexOf(b[1][0].category):99)||a[1][0].category.localeCompare(b[1][0].category,"ru");
 for(const [,files] of [...groups].sort(groupOrder)){
  const first=files[0];container.append(node("h3",(!course||course!==first.course?names[first.course]+" · ":"")+first.category));
  for(const f of files.sort((a,b)=>a.name.localeCompare(b.name,"ru",{numeric:true}))){
   const article=node("article"),left=node("div"),title=node("div",f.name),detail=node("div",mb(f.size_bytes),"meta");
   left.append(title,detail);const pdf=/\.pdf$/i.test(f.path),open=node("a",pdf?"Открыть PDF":"Скачать","button");
   open.href=api.fileLink(f,pdf&&sourceId&&list.length===1?requestedPage:null);
   if(pdf){open.target="_blank";open.rel="noopener"}else open.download=f.name;
   article.append(left,open);container.append(article);
  }
 }
 if(!list.length)container.append(node("p",sourceId?"В архиве нет материалов для этой ссылки.":"По заданным условиям ничего не найдено.","meta"));
}
$("search").oninput=render;$("category").onchange=render;
$("resetSource").onclick=()=>{sourceId="";requestedPage=null;saveRoute();render()};
api.load().then(a=>{
 archive=a;$("status").textContent="Документов: "+archive.files.length;
 $("catalog").hidden=false;subjects();categories();render();
}).catch(e=>{$("status").textContent="Архив ещё недоступен. "+e.message;$("status").setAttribute("data-error","")});
})();