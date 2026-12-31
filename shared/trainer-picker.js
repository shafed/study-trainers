/* Card picker: topic tiles or a compact list, and the switch between them.
 * The page supplies the cards of each topic and what choosing a card does. */
(function(root,factory){
  const api=factory(root);
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.TrainerPicker=api;
})(typeof window==='object'?window:null,function(root){
  'use strict';
  // By mark: 0 not checked, 1 repeat, 2 with a hint, 3 on one's own.
  const icons=['','↻','◐','✓'];
  // `key` stores the chosen view; each [data-study-overview-toggle] button names its <details> in aria-controls.
  function create({key,onChange=()=>{}}){
    const doc=root.document,page=doc.documentElement,toggles=[...doc.querySelectorAll('[data-study-overview-toggle]')];
    const compact=()=>page.hasAttribute('data-compact-picker');
    function apply(value){
      page.toggleAttribute('data-compact-picker',value);
      for(const toggle of toggles){
        toggle.textContent=value?'Развернуть':'Свернуть';toggle.setAttribute('aria-pressed',String(value));
        doc.getElementById(toggle.getAttribute('aria-controls')).open=!value;
      }
    }
    let saved=false;try{saved=root.localStorage.getItem(key)==='yes'}catch{}
    apply(saved);
    for(const toggle of toggles)toggle.addEventListener('click',()=>{
      const value=!compact();apply(value);
      try{root.localStorage.setItem(key,value?'yes':'no')}catch{}
      onChange();
    });
    function element(tag,className,text=''){const el=doc.createElement(tag);if(className)el.className=className;el.textContent=text;return el}
    // item: {id, title, label, mark, current}; the page may add its own fields for `choose`.
    function button(box,item,choose){
      const el=element('button','trainer-picker-row '+(compact()?'study-picker-item':'trainer-topic-tile'));
      el.type='button';el.dataset.progressMark=item.mark;el.setAttribute('aria-current',String(Boolean(item.current)));
      el.title=[item.title,item.label].filter(Boolean).join(' · ');
      el.setAttribute('aria-label',[item.id,el.title].filter(Boolean).join(' · '));
      const icon=element('span','picker-status trainer-progress-glyph',icons[item.mark]);icon.setAttribute('aria-hidden','true');
      el.append(element('span','',item.id),...(compact()?[element('span','study-picker-title',item.title)]:[]),icon);
      el.addEventListener('click',()=>{
        const picker=box.closest('.compact-picker'),card=picker?.nextElementSibling;
        if(compact()&&picker)picker.open=false;
        choose(item);
        if(card?.matches('article')){card.focus({preventScroll:true});card.scrollIntoView({block:'start',behavior:root.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
      });
      return el;
    }
    // groups: {title, items} in order; a topic without cards is not shown.
    function render(box,groups,choose){
      box.replaceChildren(...groups.filter(({items})=>items.length).map(({title,items})=>{
        const section=element('section','trainer-topic'),grid=element('div','trainer-topic-grid');
        grid.append(...items.map(item=>button(box,item,choose)));section.append(element('h3','',title),grid);
        return section;
      }));
    }
    return {render};
  }
  return Object.freeze({create});
});
