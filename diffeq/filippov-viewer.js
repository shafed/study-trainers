import { CROPS } from './filippov-crops.js';
// Static image fragments: crop the existing page images to verified PDF coordinates.
const BOOK='https://djvu.online/file/5ajKi0yqEf74d';
const REMOTE='https://djvu.online/jpg1/5/a/j/5ajKi0yqEf74d/';
const PAGE_SIZE={18:[372,536.52],25:[371.64,536.52]};
function fragments(keys){
  const byPage=new Map();
  for(const key of keys){
    if(!CROPS[key])throw Error('Неизвестный фрагмент: '+key);
    for(const segment of CROPS[key].split(',')){
      const [p,range]=segment.split(':');
      const n=Number(p),[top,bottom]=range.split('-').map(Number);
      if(!byPage.has(n))byPage.set(n,[]);
      byPage.get(n).push([top,bottom]);
    }
  }
  const result=[];
  for(const [n,ranges] of [...byPage].sort((a,b)=>a[0]-b[0])){
    const merged=[];
    for(const [top,bottom] of ranges.sort((a,b)=>a[0]-b[0])){
      const last=merged[merged.length-1];
      if(last&&top<=last[1])last[1]=Math.max(last[1],bottom);
      else merged.push([top,bottom]);
    }
    for(const [top,bottom] of merged)result.push({n,top,bottom});
  }
  return result;
}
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
  const a=e.target.closest('a.filippov-ref[data-crop]');
  if(!a||e.defaultPrevented)return;
  e.preventDefault();previous=a;
  document.getElementById('fv-title').textContent=a.textContent.trim();
  pages.replaceChildren();
  for(const {n,top,bottom} of fragments(a.dataset.crop.split(','))){
    const [w,h]=PAGE_SIZE[n]||[371.88,536.64];
    const height=bottom-top;
    const figure=document.createElement('figure');
    const caption=document.createElement('figcaption');caption.textContent='Филиппов, с. '+(n-1);
    const crop=document.createElement('div');crop.className='fv-crop';crop.style.aspectRatio=w+' / '+height;
    const img=document.createElement('img');img.alt='Фрагмент страницы '+(n-1);img.decoding='async';
    img.style.top=(-100*top/height)+'%';img.style.height=(100*h/height)+'%';
    img.addEventListener('error',()=>{const p=document.createElement('p');p.textContent='Не удалось загрузить фрагмент страницы '+(n-1)+'. ';const link=document.createElement('a');link.href=BOOK;link.target='_blank';link.rel='noopener';link.textContent='Открыть учебник';p.append(link);crop.replaceWith(p)},{once:true});
    crop.append(img);figure.append(caption,crop);pages.append(figure);
    img.src=REMOTE+String(n).padStart(3,'0')+'.webp';
  }
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
});
