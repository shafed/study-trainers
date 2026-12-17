(function(root){
'use strict';
const norm=v=>String(v??'').toLowerCase().replace(/ё/g,'е').replace(/<[^>]+>|&(?:lt|gt|amp|quot|nbsp);|\\[a-z]+/gi,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function build(items,fields){
 const idx=new Map(items.map(item=>{const x=fields(item),title=norm(x.title),statement=norm(x.statement);return [item,{title,statement,full:[title,statement,norm(x.proof)].join(' '),id:norm(x.id).replace(/\s/g,'')}]}));
 return (query,bank=items)=>{
  const q=norm(query);if(!q)return bank;
  const n=q.match(/^(?:[кk]\s*)?(\d+)$/);
  if(n)return bank.filter(item=>idx.get(item).id.replace(/^[кk]/,'')===String(Number(n[1])));
  const words=q.split(' ');
  return bank.map(item=>{const {title,statement,full}=idx.get(item);return {item,score:!words.every(w=>full.includes(w))?0:title===q?5:title.includes(q)?4:words.every(w=>title.includes(w))?3:statement.includes(q)?2:1}}).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.item);
 };
}
function mount({input,status,target,items,fields,id,label,selected,attribute,redraw,first,open}){
 let find;const active=()=>Boolean(norm(input.value));
 const filter=(bank=items)=>active()?(find ||= build(items,fields))(input.value,bank):bank;
 input.addEventListener('input',redraw);
 input.addEventListener('keydown',event=>{
  if(event.isComposing)return;
  if(event.key==='Escape'){event.preventDefault();input.value='';redraw();}
  if(event.key==='Enter'&&active()){const item=first();if(item){event.preventDefault();open(item);}}
 });
 function render(matches){
  const on=active();target.classList.toggle('th-results',on);
  status.textContent=!on?'':matches.length?'Найдено: '+matches.length:'Ничего не найдено';
  if(!on)return false;
  target.replaceChildren(...matches.map(item=>{const b=document.createElement('button');b.type='button';b.className='btn';b.setAttribute(attribute,id(item));b.setAttribute('aria-current',String(selected(item)));b.textContent=label(item);return b;}));
  return true;
 }
 return {active,filter,render};
}
root.TheoremSearch=Object.freeze({build,mount});
})(window);
