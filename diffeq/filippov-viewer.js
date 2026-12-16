// Static page images; no PDF.js, upload, download, or browser storage.
const BOOK='https://djvu.online/file/5ajKi0yqEf74d';
const REMOTE='https://djvu.online/jpg1/5/a/j/5ajKi0yqEf74d/';
const dialog=document.createElement('dialog');
dialog.className='fv-dialog';
dialog.setAttribute('aria-labelledby','fv-title');
dialog.innerHTML='<header class="fv-header"><strong id="fv-title"></strong><button class="fv-close" type="button">Закрыть</button></header><div class="fv-pages"></div>';
document.body.append(dialog);
const pages=dialog.querySelector('.fv-pages');
let previous;
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{pages.replaceChildren();if(previous?.isConnected)previous.focus()});
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
document.addEventListener('click',e=>{
  const a=e.target.closest('a.filippov-ref[data-filippov]');
  if(!a||e.defaultPrevented)return;
  e.preventDefault();previous=a;
  document.getElementById('fv-title').textContent=a.textContent.trim();
  const numbers=[...new Set(a.dataset.filippov.split(',').map(Number))].filter(n=>Number.isInteger(n)&&n>=1&&n<=242).sort((a,b)=>a-b);
  pages.replaceChildren();
  for(const n of numbers){
    const figure=document.createElement('figure');
    const caption=document.createElement('figcaption');caption.textContent='Филиппов, с. '+(n-1);
    const img=document.createElement('img');img.alt='Скан страницы '+(n-1);img.width=734;img.height=1164;img.decoding='async';
    const name=String(n).padStart(3,'0')+'.webp';
    img.addEventListener('error',()=>{const p=document.createElement('p');p.textContent='Не удалось загрузить скан страницы '+(n-1)+'. ';const link=document.createElement('a');link.href=BOOK;link.target='_blank';link.rel='noopener';link.textContent='Открыть учебник';p.append(link);img.replaceWith(p)},{once:true});
    figure.append(caption,img);pages.append(figure);img.src=REMOTE+name;
  }
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
});
