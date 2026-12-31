// Native editing is the primary entry point; the web editor stays available as a fallback.
(() => {
 "use strict";
 const subject=location.pathname.match(/^\/study-trainers\/session\/(matan|diffeq|mots|electrical|java|scilab|glossary)\//)?.[1];
 if(!subject)return;
 function mountEditor(){
  const panel=document.querySelector('.trainer-session');
  if(!panel||panel.querySelector('[data-edit-card]'))return;
  const protocol='study-cards://'+subject+'/';
  const web='../shared/editor.html?subject='+subject;
  function link(label,href,external=false){
   const el=document.createElement('a');
   el.textContent=label;el.href=href;el.dataset.editCard='';
   if(external){el.target='_blank';el.rel='noopener noreferrer'}
   return el;
  }
  panel.append(' · ',link('Редактор',protocol+'pick/0'),' · ',link('Веб-редактор',web,true));
  const selector={matan:'#thcard,#pcard',diffeq:'.prob,#broadCard',mots:'#view article',electrical:'#task',scilab:'#thcard,#tkcard',java:'#practice article,#qPrompt',glossary:'article.card'}[subject];
  function attach(){
   for(const node of document.querySelectorAll(selector)){
    const card=node.id==='qPrompt'?node.closest('article'):node;
    if(!card||card.querySelector('[data-edit-card]')||!card.children.length)continue;
    const a=link('✎ Редактировать',protocol+'pick/0');
    a.style.cssText='display:block;width:fit-content;margin:0 0 8px auto;font-size:14px;color:var(--soft);grid-column:1/-1';
    const setTarget=()=>{
     const heading=card.querySelector('.tag,.ph h3,.meta,h3,h2,.t,#qPrompt')?.textContent.trim()||'';
     let id='';
     if(subject==='matan')id=card.querySelector('.tag')?.textContent.split(' ')[0].replace(/^[ДФ]/,'№');
     if(subject==='diffeq'||subject==='scilab')id=heading.match(/^(?:Задача )?([A-ZА-Я]\d+)/)?.[1].replace(/^Q/,'СДО ');
     if(subject==='mots')id=heading.match(/(?:^|· )([ТДЗ№]\d+)/)?.[1].replace('№','З');
     const title=card.querySelector('#qPrompt,#question,.t,h3,h2')?.textContent.trim()||heading;
     a.href=id?protocol+encodeURIComponent(id)+'/1':title?protocol+'title/'+encodeURIComponent(title.slice(0,110)):protocol+'pick/0';
    };
    setTarget();a.addEventListener('click',setTarget);a.addEventListener('contextmenu',setTarget);
    card.prepend(a);
   }
  }
  let pending=false;
  new MutationObserver(records=>{
   if(pending||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.hasAttribute('data-edit-card'))))return;
   pending=true;requestAnimationFrame(()=>{pending=false;attach()});
  }).observe(document.body,{childList:true,subtree:true});
  attach();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountEditor,{once:true});else mountEditor();
})();
