/* Shared links to the public course-material catalogue; Moodle remains the fallback. */
(() => {
"use strict";
const subjectKeys=["matan","diffeq","mots","java","electrical","scilab"];
const currentScript=document.currentScript;
const root=new URL("../archive/",currentScript.src);
const safePath=path=>typeof path==="string"&&path.length>0&&path.length<4096&&!path.startsWith("/")&&!path.includes("\\")&&!path.includes("\0")&&!path.split("/").some(part=>!part||part===".."||part===".")&&!/^[a-z]:/i.test(path);
function pageNumber(v){const n=Number(v);return Number.isSafeInteger(n)&&n>0?n:null}
function sourceLink(value,explicitPage){
 let url;try{url=new URL(value)}catch{return null}
 if(url.origin!=="https://online-edu.mirea.ru"||!/^\/mod\/(?:resource|folder)\/view\.php$/.test(url.pathname))return null;
 const id=url.searchParams.get("id");
 if(!id||!/^\d+$/.test(id))return null;
 return {id,folder:url.pathname.includes("/folder/"),page:pageNumber(explicitPage)||pageNumber(new URLSearchParams(url.hash.slice(1)).get("page"))};
}
function catalogueLink(course,{id,page,file}={}){
 const url=new URL(root);
 if(subjectKeys.includes(course))url.searchParams.set("course",course);
 if(id)url.searchParams.set("id",id);
 if(pageNumber(page))url.searchParams.set("page",String(page));
 if(file)url.searchParams.set("file",file);
 return url.href;
}
function fileLink(f,page){
 if(!safePath(f.path))throw Error("Некорректный путь к материалу.");
 const url=new URL("files/"+f.path.split("/").map(encodeURIComponent).join("/"),root);
 if(/\.pdf$/i.test(f.path)&&pageNumber(page))url.hash="page="+pageNumber(page);
 return url.href;
}
function parseManifest(manifest){
 if(manifest?.format!=="mirea-study-archive-v1"||!manifest.courses||!Array.isArray(manifest.files))throw Error("Некорректный каталог материалов.");
 const files=[],seen=new Set(),byId=new Map();
 for(const f of manifest.files){
  if(!f||!subjectKeys.includes(f.course)||!Object.hasOwn(manifest.courses,f.course)||!safePath(f.path)||!f.path.startsWith(f.course+"/")||seen.has(f.path)||typeof f.name!=="string"||typeof f.category!=="string"||!Number.isSafeInteger(f.size_bytes)||f.size_bytes<0)throw Error("Некорректная запись каталога.");
  seen.add(f.path);files.push(f);
  for(const id of new Set(Array.isArray(f.source_ids)?f.source_ids.map(String).filter(id=>/^\d+$/.test(id)):[])){
   if(!byId.has(id))byId.set(id,[]);
   byId.get(id).push(f);
  }
 }
 return {manifest,files,byId};
}
let pending;
function load(){
 return pending??=(async()=>{
  const response=await fetch(new URL("manifest.json",root),{cache:"no-cache"});
  if(!response.ok)throw Error("Каталог пока недоступен.");
  return parseManifest(await response.json());
 })();
}
function mountTrainer(){
 const path=location.pathname.split("/").filter(Boolean);
 const course=path.includes("index.html")?path.at(-2):path.at(-1);
 if(!subjectKeys.includes(course))return;
 load().then(archive=>{
  function convert(a){
   const original=a.href===a.dataset.archiveHref?a.dataset.originalMoodleHref:a.href;
   const source=sourceLink(original,a.dataset.archivePage);
   if(!source)return;
   const files=archive.byId.get(source.id);
   if(!files?.length)return;
   const exact=a.dataset.archiveFile?files.find(f=>f.path===a.dataset.archiveFile):null;
   const f=exact||files[0];
   // Folder links must list the available documents rather than choose one arbitrarily.
   const href=(exact||!source.folder&&files.length===1)&&/\.pdf$/i.test(f.path)?fileLink(f,source.page):catalogueLink(course,source);
   if(a.href===href)return;
   a.dataset.originalMoodleHref=original;a.dataset.archiveHref=href;a.href=href;
  }
  function visit(n){
   if(n.nodeType!==1)return;
   if(n.matches("a[href]"))convert(n);
   n.querySelectorAll("a[href]").forEach(convert);
  }
  visit(document.documentElement);
  new MutationObserver(records=>{
   for(const r of records){
    if(r.type==="attributes")visit(r.target);
    else r.addedNodes.forEach(visit);
   }
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["href","data-archive-page","data-archive-file"]});
 }).catch(()=>{/* The original Moodle links still work. */});
}
globalThis.StudyArchive=Object.freeze({subjectKeys,pageNumber,sourceLink,catalogueLink,fileLink,parseManifest,load,mountTrainer});
})();
