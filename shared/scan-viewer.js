// Shared textbook scan dialog. Source links retain their normal href as fallback.
const books={
 'Hq97zYagWRIpG':{name:'Араманович, Лунц, Эльсгольц',folder:'jpg1',offset:0,max:416,spread:n=>Math.floor(n/2)+2,pages:i=>(2*i-4)+'–'+(2*i-3)},
 '5ajKi0yqEf74d':{name:'Филиппов',folder:'jpg1',offset:1,max:242},
 '4xdJjwkeLXujC':{name:'Фихтенгольц',folder:'jpg1',offset:1,max:465},
 'NGnF1PX5bb55s':{name:'Пискунов',folder:'jpg',offset:0,max:560},
 'Mli2uIpfPiihl':{name:'Кудрявцев',folder:'jpg',offset:0,max:400},
 'pFkSAmhejIbzU':{name:'Тихонов, Самарский',folder:'jpg',offset:0,max:732}
};
const dialog=document.createElement('dialog');
dialog.className='fv-dialog';
dialog.setAttribute('aria-labelledby','fv-title');
dialog.innerHTML='<header class="fv-header"><strong id="fv-title"></strong><button class="fv-close" type="button">Закрыть</button></header><div class="fv-pages"></div>';
document.body.append(dialog);
const pages=dialog.querySelector('.fv-pages');
let previous;
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{pages.replaceChildren();if(previous?.isConnected)previous.focus()});
let backdropPress=false;
const onBackdrop=e=>{
 if(e.target!==dialog)return false;
 const b=dialog.getBoundingClientRect();
 return e.clientX<b.left||e.clientX>=b.right||e.clientY<b.top||e.clientY>=b.bottom;
};
dialog.addEventListener('pointerdown',e=>{backdropPress=e.button===0&&onBackdrop(e)});
dialog.addEventListener('pointercancel',()=>{backdropPress=false});
dialog.addEventListener('click',e=>{
 const dismiss=backdropPress&&e.button===0&&onBackdrop(e);
 backdropPress=false;
 if(dialog.open&&dismiss)dialog.close();
});
function showPdfSource(a,e){
 const url=new URL(a.href), page=Number(url.hash.slice(6));
 if(url.origin!=='https://mph1.phys.spbu.ru'||url.pathname!=='/~ivanov/3kypc/Files/s5_Lectures.pdf'||!/^#page=\d+$/.test(url.hash)||page<99||page>102)return;
 e.preventDefault();
 previous=a;
 document.getElementById('fv-title').textContent=a.textContent.trim();
 const external=document.createElement('a');
 external.href=url.href;
 external.target='_blank';
 external.rel='noopener noreferrer';
 external.textContent='Открыть PDF в новой вкладке';
 const frame=document.createElement('iframe');
 frame.className='fv-pdf';
 frame.title='Лекции Пожарского, страница '+page;
 frame.referrerPolicy='no-referrer';
 url.hash+='&view=FitH&navpanes=0';
 frame.src=url.href;
 pages.replaceChildren(external,frame);
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-scan-pdf],a[data-scan-pages],a.filippov-ref[data-filippov],a[data-scan-group]');
 if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(a.hasAttribute('data-scan-pdf')){showPdfSource(a,e);return;}
 let refs;
 try{refs=a.dataset.scanGroup?JSON.parse(a.dataset.scanGroup):[[a.href,a.textContent.trim(),a.dataset.filippov||a.dataset.scanPages]];}catch{return}
 const legacy=Boolean(a.dataset.filippov),groups=new Map();
 for(const [href,label,range] of refs){
  const url=new URL(href,location.href),id=url.pathname.split('/').pop(),book=books[id];
  if(url.origin!=='https://djvu.online'||!book||!range)continue;
  const numbers=range.split(',').map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n+(legacy?0:book.offset)<=book.max);
  if(!numbers.length)continue;
  if(!groups.has(id))groups.set(id,{url,book,label,numbers:new Set()});
  numbers.forEach(n=>groups.get(id).numbers.add(n));
 }
 if(!groups.size)return;
 e.preventDefault();previous=a;
 document.getElementById('fv-title').textContent=a.textContent.trim();
 pages.replaceChildren();
 for(const [id,{url,book,label,numbers}] of groups){
  if(groups.size>1){const heading=document.createElement('h4');heading.textContent=label;heading.style.margin='0';pages.append(heading);}
  const seen=new Set();
  for(const n of [...numbers].sort((a,b)=>a-b)){
   const printed=legacy?n-book.offset:n;
   const scan=book.spread ? book.spread(printed) : (legacy?n:n+book.offset);
   if(seen.has(scan))continue;
   seen.add(scan);
   const printedLabel=book.spread ? book.pages(scan) : String(printed);
   const figure=document.createElement('figure');
   const caption=document.createElement('figcaption');caption.textContent=book.name+', с. '+printedLabel;
   const img=document.createElement('img');img.alt='Скан, с. '+printedLabel;img.decoding='async';img.loading='lazy';
   img.addEventListener('error',()=>{const p=document.createElement('p');p.textContent='Не удалось загрузить скан, с. '+printedLabel+'. ';const link=document.createElement('a');link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Открыть учебник';p.append(link);img.replaceWith(p)},{once:true});
   figure.append(caption,img);pages.append(figure);
   img.src='https://djvu.online/'+book.folder+'/'+id.slice(0,3).split('').join('/')+'/'+id+'/'+String(scan).padStart(3,'0')+'.webp';
  }
  const external=document.createElement('a');external.href=url.href;external.target='_blank';external.rel='noopener noreferrer';external.textContent='Открыть учебник целиком';pages.append(external);
 }
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
});
