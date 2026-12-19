(()=>{const dialog=document.createElement('dialog');dialog.className='proof-note-dialog';dialog.setAttribute('aria-label','Пояснение к доказательству');dialog.innerHTML='<div class="proof-note-frame"><div class="proof-note-panel"><button type="button" class="proof-note-close">Закрыть</button><div class="proof-note-content"></div></div></div>';document.body.append(dialog);let previous;dialog.querySelector('button').onclick=()=>dialog.close();
let backdropPress=false;
// The dialog itself is the full-screen native scroller; only the panel is interactive.
const onBackdrop=e=>{
 if(e.target!==dialog)return false;
 const b=dialog.getBoundingClientRect();
 return e.clientX>=b.left+dialog.clientLeft&&e.clientX<b.left+dialog.clientLeft+dialog.clientWidth
  &&e.clientY>=b.top+dialog.clientTop&&e.clientY<b.top+dialog.clientTop+dialog.clientHeight;
};
dialog.addEventListener('pointerdown',e=>{backdropPress=e.button===0&&onBackdrop(e)});
dialog.addEventListener('pointercancel',()=>{backdropPress=false});
dialog.addEventListener('click',e=>{
 const dismiss=backdropPress&&e.button===0&&onBackdrop(e);
 backdropPress=false;
 if(dialog.open&&dismiss)dialog.close();
});
dialog.addEventListener('close',()=>{dialog.querySelector('.proof-note-content').replaceChildren();if(previous?.isConnected)previous.focus({preventScroll:true})});document.addEventListener('click',e=>{const b=e.target.closest('button[data-proof-note]');if(!b||e.defaultPrevented)return;const bank=b.closest('.proof-with-notes')?.querySelector('.proof-note-bank');const note=bank?.querySelector('[data-note="'+b.dataset.proofNote+'"]');if(!note)return;e.preventDefault();previous=b;const target=dialog.querySelector('.proof-note-content');target.innerHTML=note.innerHTML;if(window.renderMathInElement)window.renderMathInElement(target,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});if(!dialog.open)dialog.showModal();dialog.scrollTop=0;});})();
