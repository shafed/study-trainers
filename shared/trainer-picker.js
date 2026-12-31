/* Card picker: topic tiles or a compact list, and the switch between them.
 * The page supplies the cards of each topic and what choosing a card does. */
(function(root,factory){
  const api=factory(root);
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.TrainerPicker=api;
})(typeof window==='object'?window:null,function(root){
  'use strict';
  const common=(typeof module==='object'&&module.exports?require('./labels.js'):root.TrainerLabels);
  // By mark: 0 not checked, 1 repeat, 2 with a hint, 3 on one's own.
  const icons=['','↻','◐','✓'],names=['Не проверено',...common.grades];
  // `key` stores the chosen view; each [data-study-overview-toggle] button names its <details> elements in aria-controls.
  function create({key,onChange=()=>{}}){
    const doc=root.document,page=doc.documentElement,toggles=[...doc.querySelectorAll('[data-study-overview-toggle]')];
    const compact=()=>page.hasAttribute('data-compact-picker');
    function apply(value){
      page.toggleAttribute('data-compact-picker',value);
      for(const toggle of toggles){
        toggle.textContent=value?'Развернуть':'Свернуть';toggle.setAttribute('aria-pressed',String(value));
        for(const id of toggle.getAttribute('aria-controls').split(' '))doc.getElementById(id).open=!value;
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
    // item: {id, title, mark, current, badge, note, label}; the page may add its own fields for `choose`.
    // `badge` is shown next to the id, `note` says it in words, `label` replaces the grade name of the mark.
    function button(box,item,choose,row=compact()){
      const {id,title,mark,current,badge,note=badge,label=names[mark]}=item;
      const el=element('button','trainer-picker-row '+(row?'study-picker-item':'trainer-topic-tile')),number=element('span','',id);
      el.type='button';el.dataset.card=id;el.dataset.progressMark=mark;el.setAttribute('aria-current',String(Boolean(current)));
      el.title=[title,note,label].filter(Boolean).join(' · ');
      el.setAttribute('aria-label',[id,el.title].filter(Boolean).join(' · '));
      if(badge)number.append(' ',element('small','',badge));
      const icon=element('span','picker-status trainer-progress-glyph',icons[mark]);icon.setAttribute('aria-hidden','true');
      el.append(number,...(row?[element('span','study-picker-title',title)]:[]),icon);
      el.addEventListener('click',()=>{
        const picker=box.closest('.compact-picker'),card=picker?.nextElementSibling;
        if(compact()&&picker)picker.open=false;
        choose(item);
        if(card?.matches('article')){card.focus({preventScroll:true});card.scrollIntoView({block:'start',behavior:root.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
      });
      return el;
    }
    // groups: {title, note, items} in order; a topic without cards is not shown.
    function render(box,groups,choose){
      box.classList.remove('th-results');
      box.replaceChildren(...groups.filter(({items})=>items.length).map(({title,note,items})=>{
        const section=element('section','trainer-topic'),grid=element('div','trainer-topic-grid'),heading=element('h3','',title);
        grid.append(...items.map(item=>button(box,item,choose)));
        if(note){const header=element('header');header.append(heading,element('p','trainer-topic-note',note));section.append(header,grid)}
        else section.append(heading,grid);
        return section;
      }));
    }
    // What a search has found: one list in the given order, in either view.
    function results(box,items,choose){
      box.classList.add('th-results');box.replaceChildren(...items.map(item=>button(box,item,choose,true)));
    }
    return {render,results};
  }
  return Object.freeze({create});
});
