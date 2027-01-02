/* Illustrations for MOTS exam theory. Parameters are fixed normalized examples, not task data.
   All plotted coordinates are evaluated from the formulas, with independent Bode scales.
   Sources: L. D. Pevzner, Theory of Control Systems (2013), §§5.4–5.5, 6.3–6.4, 7.2. */
(function(root,factory){
  const api=factory();
  if (typeof module==='object'&&module.exports) module.exports=api;
  if (root) root.MotsExamCharacteristics=api;
})(typeof window==='object'?window:null,function(){
  'use strict';
  const W=360, ink='var(--ink, currentColor)', soft='var(--soft, currentColor)', accent='var(--brick, #c8371e)', grid='var(--line, #888)';
  const r=n=>Math.round(n*100)/100;
  const esc=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  const seq=(lo,hi,n=180)=>Array.from({length:n+1},(_,i)=>lo+(hi-lo)*i/n);
  const logs=(lo=-2,hi=2)=>seq(lo,hi,220).map(e=>10**e);
  const fmt=n=>String(r(n)).replace('-', '−').replace('.', ',');
  const label=(x,y,t,opts={})=>'<text x="'+r(x)+'" y="'+r(y)+'" fill="'+(opts.color||ink)+'" font-size="'+(opts.size||11.5)+'" text-anchor="'+(opts.align||'start')+'">'+esc(t)+'</text>';
  const stroke=(x1,y1,x2,y2,c=ink,dash='',width=1)=>'<line x1="'+r(x1)+'" y1="'+r(y1)+'" x2="'+r(x2)+'" y2="'+r(y2)+'" stroke="'+c+'" stroke-width="'+width+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  function plot({top=0,height=185,xrange,yrange,xticks,yticks,xlabel,ylabel,title,log=false,equal=false}){
    let x0=49,y0=top+36,w=288,h=height-68;
    const tx=log?Math.log10:x=>x; let [a,b]=xrange.map(tx),[c,d]=yrange;
    if(equal){let u=Math.min(w/(b-a),h/(d-c)); x0+=(w-u*(b-a))/2; y0+=(h-u*(d-c))/2; w=u*(b-a); h=u*(d-c);}
    const X=x=>x0+(tx(x)-a)*w/(b-a),Y=y=>y0+(d-y)*h/(d-c);
    let s=label(12,top+14,title,{size:13});
    const bot=y0+h;
    for(const x of xticks){if(X(x)<x0-.01||X(x)>x0+w+.01)continue;s+=stroke(X(x),y0,X(x),bot,grid,'2 4');s+=label(X(x),bot+14,fmt(x),{color:soft,align:'middle'});}
    for(const y of yticks){if(Y(y)<y0-.01||Y(y)>bot+.01)continue;s+=stroke(x0,Y(y),x0+w,Y(y),grid,'2 4');s+=label(x0-5,Y(y)+4,fmt(y),{color:soft,align:'end'});}
    const ax=!log&&xrange[0]<=0&&xrange[1]>=0?X(0):x0, ay=yrange[0]<=0&&yrange[1]>=0?Y(0):bot;
    s+=stroke(x0,ay,x0+w,ay,soft);s+=stroke(ax,y0,ax,bot,soft);
    s+=label(x0+w,bot+28,xlabel,{align:'end',color:soft});
    s+=label(x0,y0-5,ylabel,{color:soft});
    function path(points,color=accent,dash='',width=2){return '<polyline points="'+points.map(([x,y])=>r(X(x))+','+r(Y(y))).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
    function arrow(points,index,color=accent){
      const a=points[index-1],b=points[index];if(!a||!b)return '';
      let x=X(b[0]),y=Y(b[1]),dx=x-X(a[0]),dy=y-Y(a[1]),norm=Math.hypot(dx,dy);if(norm<.0001)return '';
      dx/=norm;dy/=norm;
      return '<path d="M '+r(x-dx*7-dy*3.5)+' '+r(y-dy*7+dx*3.5)+' L '+r(x)+' '+r(y)+' L '+r(x-dx*7+dy*3.5)+' '+r(y-dy*7-dx*3.5)+'" fill="none" stroke="'+color+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    function dot(x,y,t='',opts={}){
      return '<circle cx="'+r(X(x))+'" cy="'+r(Y(y))+'" r="3" fill="'+(opts.color||accent)+'"/>'+ (t?label(X(x)+(opts.dx||5),Y(y)+(opts.dy||-6),t,{align:opts.align,color:opts.color,size:11}):'');
    }
    function line(x1,y1,x2,y2,color=soft,dash='3 3',width=1.2){return stroke(X(x1),Y(y1),X(x2),Y(y2),color,dash,width);}
    function note(x,y,t,opts){return label(X(x),Y(y),t,opts);}
    return {s,X,Y,path,arrow,dot,line,note};
  }
  const svg=(h,body,title)=>'<svg xmlns="http://www.w3.org/2000/svg" class="mots-exam-characteristic" viewBox="0 0 '+W+' '+h+'" width="100%" role="img" aria-label="'+esc(title)+'" style="display:block;width:100%;height:auto;max-width:560px;margin:12px auto;font-family:system-ui,sans-serif;overflow:visible"><title>'+esc(title)+'</title>'+body+'</svg>';
  const z=.4,beta=Math.sqrt(1-z*z);
  const step=t=>1-Math.exp(-z*t)*(Math.cos(beta*t)+z/beta*Math.sin(beta*t));
  const links={
    gain:{name:'Пропорциональное',v:w=>[1,0],phase:w=>0,h:t=>1,kind:'delta',ranget:5},
    integrator:{name:'Интегрирующее',v:w=>[0,-1/w],phase:w=>-90,h:t=>t,ranget:5},
    differentiator:{name:'Дифференцирующее',v:w=>[0,w],phase:w=>90,kind:'onlydelta'},
    lead:{name:'Форсирующее',v:w=>[1,w],phase:w=>Math.atan(w)*180/Math.PI,h:t=>1,kind:'lead'},
    inertial:{name:'Инерционное',v:w=>[1/(1+w*w),-w/(1+w*w)],phase:w=>-Math.atan(w)*180/Math.PI,h:t=>1-Math.exp(-t),g:t=>Math.exp(-t),ranget:5},
    oscillatory:{name:'Колебательное',v:w=>{const a=1-w*w,b=2*z*w,d=a*a+b*b;return [a/d,-b/d]},phase:w=>-Math.atan2(2*z*w,1-w*w)*180/Math.PI,h:step,g:t=>Math.exp(-z*t)*Math.sin(beta*t)/beta,ranget:15},
    doublelead:{name:'Дважды форсирующее',v:w=>[1-w*w,2*z*w],phase:w=>Math.atan2(2*z*w,1-w*w)*180/Math.PI,h:t=>1,kind:'doublelead'},
    delay:{name:'Запаздывание',v:w=>[Math.cos(w),-Math.sin(w)],phase:w=>-w*180/Math.PI,h:t=>t>=1?1:0,kind:'delay',ranget:4},
    loop:{name:'Петля 4/(s+1)³',v:w=>{const a=1-3*w*w,b=3*w-w*w*w,d=a*a+b*b;return [4*a/d,-4*b/d]},phase:w=>-3*Math.atan(w)*180/Math.PI}
  };
  function time(key){
    const l=links[key],T=l.ranget||4,h=225,ymax=key==='integrator'?5.7:key==='oscillatory'?1.5:1.28;
    const p=plot({height:h,xrange:[0,T],yrange:[key==='oscillatory'?-.45:0,ymax],xticks:key==='oscillatory'?[0,5,10,15]:[0,1,2,3,4,...(T===5?[5]:[])],yticks:key==='integrator'?[0,1,2,3,4,5]:[0,.5,1],title:'Временные характеристики',xlabel:'t, с',ylabel:'h(t), g(t)'});
    let body=p.s;
    if(l.h){
      let values=seq(0,T).map(t=>[t,l.h(t)]);
      if(key==='delay')values=[[0,0],[1,0],[1,1],[T,1]];
      body+=p.path(values);
    }
    if(l.g)body+=p.path(seq(0,T).map(t=>[t,l.g(t)]),ink,'5 3',1.8);
    if(key==='integrator')body+=p.path([[0,1],[T,1]],ink,'5 3',1.8);
    if(l.h&&key!=='integrator'&&key!=='delay')body+=p.line(0,1,T,1,soft,'2 4');
    if(l.kind==='delay') body+=p.line(1,0,1,1.18,ink,'2 2',1.6)+p.arrow([[1,0],[1,1.18]],1,ink)+p.note(1.05,1.17,'δ(t−1)',{color:ink});
    if(l.kind==='delta')body+=p.line(0,0,0,1.15,ink,'2 2',1.6)+p.note(.12,1.16,'δ(t)',{color:ink});
    if(l.kind==='lead')body+=p.note(.18,.62,'h(t): дополнительно δ(t)',{color:ink})+p.note(.18,.38,'g(t): δ(t)+δ′(t)',{color:ink});
    if(l.kind==='doublelead')body+=p.note(.18,.62,'h: 0,8δ(t)+δ′(t) дополнительно',{color:ink})+p.note(.18,.38,'g: δ(t)+0,8δ′(t)+δ″(t)',{color:ink});
    if(l.kind==='onlydelta')body+=p.note(.18,.8,'h(t)=δ(t), g(t)=δ′(t)',{color:ink})+p.note(.18,.5,'Обычные функции при t>0 равны 0.',{color:ink});
    body+=label(49,h+13,'h(t) — переходная',{color:accent})+((l.g||key==='integrator')?label(190,h+13,'g(t) — импульсная',{color:ink}):'');
    return svg(h+20,body,l.name+': временные характеристики (нормированный пример)');
  }
  function freq(key){
    const l=links[key];let range,yt,xr,yr,xt,pts;
    if(key==='lead'){xr=[-.25,1.7];yr=[-.3,3.8];xt=[0,1];yt=[0,1,2,3];range=seq(0,3.5);}
    if(key==='doublelead'){xr=[-5,1.6];yr=[-.6,2.6];xt=[-4,-2,0,1];yt=[0,1,2];range=seq(0,2.4);}
    if(key==='inertial'){xr=[-.18,1.18];yr=[-.65,.18];xt=[0,.5,1];yt=[-.5,0];range=[0,...logs(-2,3)];}
    if(key==='oscillatory'){xr=[-1.0,1.3];yr=[-1.6,.25];xt=[-1,-.5,0,.5,1];yt=[-1.5,-1,-.5,0];range=[0,...logs(-2,3)];}
    if(key==='delay'){xr=[-1.35,1.35];yr=[-1.35,1.35];xt=[-1,0,1];yt=[-1,0,1];range=seq(0,2*Math.PI);}
    if(key==='gain'){xr=[-.15,1.4];yr=[-.4,.4];xt=[0,1];yt=[0];range=[0,1];}
    if(key==='integrator'){xr=[-.7,.7];yr=[-3.5,.4];xt=[0];yt=[-3,-2,-1,0];range=logs(-.5,2);}
    if(key==='differentiator'){xr=[-.7,.7];yr=[-.4,3.5];xt=[0];yt=[0,1,2,3];range=seq(0,3);}
    const H=245,p=plot({height:H,xrange:xr,yrange:yr,xticks:xt,yticks:yt,title:'Годограф W(jω), ω ≥ 0',xlabel:'P = Re W',ylabel:'Q = Im W',equal:true});
    pts=range.map(l.v);
    let body=p.s+p.path(pts);
    if(key!=='gain'){const i=key==='inertial'||key==='oscillatory'?Math.floor(pts.length*.40):Math.floor(pts.length*.65);body+=p.arrow(pts,i);}
    if(['inertial','oscillatory','delay','lead','doublelead','gain'].includes(key))body+=p.dot(1,0,'ω=0',{dx:5,dy:-7,align:'start'});
    if(['inertial','oscillatory','integrator'].includes(key))body+=p.dot(0,0,'ω→∞',{color:soft,dx:5,dy:-7});
    if(key==='differentiator')body+=p.dot(0,0,'ω=0');
    if(key==='delay')body+=label(12,H+9,'Один оборот: 0 ≤ ω ≤ 2π; далее повторяется.',{color:soft,size:11});
    else if(['lead','doublelead','differentiator'].includes(key))body+=label(12,H+9,'Ветвь продолжается с ростом ω.',{color:soft,size:11});
    else if(key==='integrator')body+=label(12,H+9,'При ω→0⁺ мнимая часть стремится к −∞.',{color:soft,size:11});
    return svg(['lead','doublelead','differentiator','integrator','delay'].includes(key)?H+17:H,body,l.name+': годограф');
  }
  function bode(key,withMargins=false){
    const l=links[key],lo=withMargins?-1:-2,hi=withMargins||key==='delay'?1:2,ws=logs(lo,hi),xt=[...(lo===-2?[.01]:[]),.1,1,10,...(hi===2?[100]:[])];
    const amp=w=>20*Math.log10(Math.hypot(...l.v(w)));
    const ys=ws.map(amp),ps=ws.map(l.phase);
    const bound=(arr,step)=>[Math.floor((Math.min(...arr)-step*.12)/step)*step,Math.ceil((Math.max(...arr)+step*.12)/step)*step];
    const ar=bound(ys,20),pr=bound(ps,key==='delay'?180:45);
    const ticks=(rng,st)=>seq(rng[0],rng[1],Math.round((rng[1]-rng[0])/st));
    const q1=plot({top:0,height:175,xrange:[10**lo,10**hi],yrange:ar,xticks:xt,yticks:ticks(ar,20),xlabel:'ω, рад/с (лог.)',ylabel:'L, дБ',title:'ЛАЧХ — амплитуда',log:true});
    const q2=plot({top:184,height:175,xrange:[10**lo,10**hi],yrange:pr,xticks:xt,yticks:ticks(pr,key==='delay'?180:45),xlabel:'ω, рад/с (лог.)',ylabel:'φ, °',title:'ЛФЧХ — развёрнутая фаза',log:true});
    let body=q1.s+q1.path(ws.map(w=>[w,amp(w)]))+q2.s+q2.path(ws.map(w=>[w,l.phase(w)]));
    if(withMargins){const wc=Math.sqrt(4**(2/3)-1),wp=Math.sqrt(3),ph=l.phase(wc),db=amp(wp);
      body+=q1.line(wc,ar[0],wc,0)+q1.line(wp,db,wp,0,ink,'',2)+q1.dot(wc,0,'ωc',{dx:-6,dy:-10,align:'end'})+q1.dot(wp,db,'ωπ',{dx:7,dy:14});
      body+=q2.line(wc,pr[0],wc,ph)+q2.line(wc,-180,wc,ph,ink,'',2)+q2.line(wp,pr[0],wp,-180)+q2.dot(wc,ph,'ωc',{dx:-7,dy:7,align:'end'})+q2.dot(wp,-180,'ωπ',{dx:8,dy:14});
      body+=label(12,375,'Запас усиления: '+fmt(-db)+' дБ; запас фазы: '+fmt(180+ph)+'°',{size:11.5});
    }
    return svg(withMargins?388:363,body,l.name+': диаграммы Боде');
  }
  function basic(){
    const a=plot({height:205,xrange:[.01,100],yrange:[-45,45],xticks:[.01,.1,1,10,100],yticks:[-40,-20,0,20,40],title:'ЛАЧХ простейших звеньев',xlabel:'ω, рад/с (лог.)',ylabel:'L, дБ',log:true});
    const ws=logs(),body=a.s+a.path(ws.map(w=>[w,0]),soft,'2 3')+a.path(ws.map(w=>[w,-20*Math.log10(w)]),ink,'5 3')+a.path(ws.map(w=>[w,20*Math.log10(w)]))+a.note(.014,-32,'ks',{color:accent})+a.note(.014,32,'k/s',{color:ink})+a.note(10,4,'k',{color:soft});
    return svg(205,body,'Пропорциональное, интегрирующее и дифференцирующее звенья при k=1');
  }
  function nyquist(){
    const p=plot({height:260,xrange:[-1.3,1.25],yrange:[-.65,.65],xticks:[-1,0,1],yticks:[-.5,0,.5],title:'Полный годограф Найквиста',xlabel:'Re W',ylabel:'Im W',equal:true});
    const l=links.inertial,positive=[0,...logs(-3,4)].map(l.v),negative=positive.map(([x,y])=>[x,-y]).reverse();
    let body=p.s+p.path(negative,ink,'4 3',1.5)+p.path(positive)+p.arrow(negative,Math.floor(negative.length/2),ink)+p.arrow(positive,Math.floor(positive.length/2))+p.dot(1,0,'ω=0',{dx:5})+p.dot(-1,0,'−1+j0',{color:ink,dx:0,dy:-8,align:'middle'})+p.dot(0,0,'ω→±∞',{color:soft});
    body+=label(12,269,'Сплошная: ω≥0; пунктир: ω≤0. Охватов точки −1 нет.',{color:soft,size:11});
    return svg(278,body,'Найквист W(s)=1/(s+1), полный годограф');
  }
  function mikhailov(){
    const p=plot({height:265,xrange:[-9,2],yrange:[-5,3],xticks:[-8,-6,-4,-2,0,2],yticks:[-4,-2,0,2],title:'Годограф Михайлова',xlabel:'R(ω)',ylabel:'I(ω)',equal:true});
    const f=w=>[1-2*w*w,3*w-w*w*w],pts=seq(0,2.2).map(f);
    let body=p.s+p.path(pts)+p.arrow(pts,40)+p.arrow(pts,110)+p.arrow(pts,165)+p.dot(1,0,'ω=0',{dx:6,dy:12})+p.dot(...f(1/Math.sqrt(2)),'ω=1/√2',{dx:7,dy:-4})+p.dot(...f(Math.sqrt(3)),'ω=√3',{dx:-5,dy:-7,align:'end'});
    body+=label(12,276,'При ω→∞: arg → 3π/2.',{color:soft});
    return svg(285,body,'Михайлов: Δ(s)=s³+2s²+3s+1');
  }
  function dsplit(){
    const p=plot({height:245,xrange:[0,4],yrange:[0,4],xticks:[0,1,2,3,4],yticks:[0,1,2,3,4],title:'D-разбиение: ab=1',xlabel:'a',ylabel:'b',equal:true});
    const pts=seq(.25,4).map(a=>[a,1/a]),shade=[[.25,4],[4,4],...pts.slice().reverse()];
    let body=p.s+'<polygon points="'+shade.map(([x,y])=>r(p.X(x))+','+r(p.Y(y))).join(' ')+'" fill="'+accent+'" opacity=".12"/>'+p.path(pts)+p.dot(2,2,'(2; 2)',{dx:6,dy:-6})+p.note(1.8,3.15,'D(3): ab>1',{color:accent})+p.note(.35,.38,'ab<1',{color:soft});
    return svg(245,body,'Граница устойчивости кубического полинома s³+as²+bs+1, первая четверть');
  }
  function rootLocus(){
    const p=plot({height:265,xrange:[-8,3],yrange:[-5,5],xticks:[-8,-6,-4,-2,0,2],yticks:[-4,-2,0,2,4],title:'Корневой годограф при K≥0',xlabel:'Re s',ylabel:'Im s',equal:true});
    const split=(-5+Math.sqrt(7))/3,rr=-5-2*split;
    const branch=seq(rr,-7.2).map(r0=>{const k=-r0*(r0+2)*(r0+3),a=(-5-r0)/2;return [a,Math.sqrt(Math.max(0,-k/r0-a*a))]});
    let body=p.s+p.path([[0,0],[split,0]])+p.arrow([[0,0],[split*.65,0]],1)+p.path([[-2,0],[split,0]])+p.arrow([[-2,0],[-1.28,0]],1)+p.path([[-3,0],[-8,0]])+p.arrow([[-3,0],[-6.3,0]],1)+p.path(branch)+p.arrow(branch,90)+p.path(branch.map(([x,y])=>[x,-y]))+p.arrow(branch.map(([x,y])=>[x,-y]),90);
    for(const a of [0,-2,-3]){const x=p.X(a),y=p.Y(0);body+=stroke(x-3,y-3,x+3,y+3,ink,'',1.7)+stroke(x-3,y+3,x+3,y-3,ink,'',1.7);}
    body+=p.dot(0,Math.sqrt(6),'K=30',{dx:6})+p.dot(0,-Math.sqrt(6),'K=30',{dx:6,dy:13})+p.dot(-5,0,'K=30',{dx:-4,align:'end'});
    body+=label(12,276,'× — полюса при K=0; стрелки — рост K.',{color:soft});
    return svg(285,body,'Корневой годограф W(s)=K/[s(s+2)(s+3)]');
  }
  function quality(){
    const H=240,p=plot({height:H,xrange:[0,15],yrange:[0,1.4],xticks:[0,3,6,9,12,15],yticks:[0,.5,1,1.25],title:'Переходная характеристика: показатели качества',xlabel:'t, с',ylabel:'h(t)'});
    const ts=seq(0,30,30000).filter(t=>Math.abs(step(t)-1)>.05).pop(),peak=Math.PI/beta,pts=seq(0,15,300).map(t=>[t,step(t)]);
    let body=p.s+p.line(0,1,15,1,soft,'3 3')+p.line(0,1.05,15,1.05,ink,'2 3')+p.line(0,.95,15,.95,ink,'2 3')+p.path(pts)+p.line(ts,0,ts,step(ts),soft,'3 3')+p.dot(ts,step(ts),'tₚ≈'+fmt(ts)+' с',{dx:5,dy:16})+p.dot(peak,step(peak),'hmax',{dx:5,dy:-7})+p.line(peak,1,peak,step(peak),ink,'',1.5)+p.note(peak+1.8,1.24,'σ≈25,4%',{color:ink})+p.note(14.7,.8,'полоса ±5%',{align:'end',color:soft});
    return svg(H,body,'Показатели переходного процесса, модель второго порядка ζ=0,4, T=1');
  }
  const renders={basic,nyquist,mikhailov,dsplit,rootLocus,quality,margins:()=>bode('loop',true)};
  for(const key of Object.keys(links).filter(k=>k!=='loop')){renders[key+'-time']=()=>time(key);renders[key+'-nyquist']=()=>freq(key);renders[key+'-bode']=()=>bode(key);}
  function render(key){return Object.prototype.hasOwnProperty.call(renders,key)?renders[key]():'';}
  return Object.freeze({render,keys:Object.freeze(Object.keys(renders))});
});
