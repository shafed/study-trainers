/* Frequency-domain plots for the supported symbolic task statements.
   Rendering and sampling consume the same validated formula, never answer text. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.TrainerFrequencyPlot=api;
})(typeof window==='object'?window:null,function(){
  'use strict';
  const formulas={
    inertial:['Найди частотные характеристики апериодического звена: действительную и мнимую части, амплитуду и фазу.','$W(s)=\\frac{k}{Ts+1},\\quad k>0,\\ T>0$'],
    bode:['Построй логарифмические амплитудную и фазовую частотные характеристики апериодического звена.','$W(s)=\\frac{k}{Ts+1},\\quad k>0,\\ T>0$'],
    allpass:['Построй годографы двух звеньев при возрастании частоты от нуля до бесконечности.','$W_1(s)=\\frac{s-1}{s+1},\\qquad W_2(s)=\\frac{s+1}{s-1}$'],
    integral:['Построй годограф интегрирующего звена с инерцией при положительных частотах.','$W(s)=\\frac{k}{s(Ts+1)},\\quad k>0,\\ T>0$'],
    delay:['Найди частотные характеристики и построй годограф апериодического звена с запаздыванием.','$W(s)=\\frac{ke^{-\\tau s}}{Ts+1},\\quad k>0,\\ T>0,\\ \\tau>0$'],
    mikhailov3:['Проверь устойчивость по критерию Михайлова. Покажи, как годограф пересекает оси.','$D(s)=s^3+4s^2+5s+2'],
    mikhailov4:['Проверь устойчивость по критерию Михайлова. Построй годограф характеристического полинома.','$D(s)=4s^4+2s^3+3s^2+2s+1$']
  };
  // Strict known statements; whitespace around TeX spacing commands is harmless.
  // The missing closing dollar in the historical cubic card is explicitly supported.
  const norm=s=>s.trim().replace(/\\(qquad|quad)(?![A-Za-z])\s*/g,'\\$1').replace(/\\ +/g,'\\ ');
  function parseCondition(kind,lines){
    if(!Array.isArray(lines)||lines.length!==2||!lines.every(x=>typeof x==='string'))return null;
    const kinds=kind==='mikhailov'?['mikhailov3','mikhailov4']:
      ['inertial','bode','allpass','integral','delay'].includes(kind)?[kind]:[];
    for(const k of kinds){
      const [heading,formula]=formulas[k],f=norm(lines[1]),expected=norm(formula);
      const statement=lines[0].trim();
      const headingMatches=statement===heading||
        (k==='inertial'&&(statement===heading+' Дополнительно найди логарифмическую амплитудную характеристику.'||statement==='Найти частотные характеристики инерционного звена.'))||
        (k==='delay'&&statement==='Построить годограф Найквиста.');
      if(headingMatches&&(f===expected||(k==='mikhailov3'&&f===expected+'$')))return k;
    }
    return null;
  }
  const clean=x=>Object.is(x,-0)?0:x;
  function value(kind,t){
    if(typeof t!=='number'||Number.isNaN(t)||t<0||(!Number.isFinite(t)&&t!==Infinity))return null;
    if(kind==='mikhailov3'||kind==='mikhailov4'){
      if(!Number.isFinite(t))return null;
      const t2=t*t,p=kind==='mikhailov3'?2-4*t2:4*t2*t2-3*t2+1;
      const q=kind==='mikhailov3'?5*t-t*t2:2*t-2*t*t2;
      return Number.isFinite(p)&&Number.isFinite(q)?{p:clean(p),q:clean(q)}:null;
    }
    if(t===Infinity){
      if(kind==='allpass')return {p:1,q1:0,q2:0};
      if(kind==='integral')return {p:0,q:0};
      if(kind==='delay')return {p:0,q:0,amp:0,phase:-Infinity};
      return {p:0,q:0,amp:0,phase:-90,db:-Infinity,asymptote:-Infinity};
    }
    const a=1/Math.hypot(1,t),p=a*a,q=-(t*a)*a;
    if(kind==='allpass')return {p:clean(1-2*p),q1:clean(-2*q),q2:clean(2*q)};
    if(kind==='integral')return {p:-p,q:t===0?-Infinity:-p/t};
    if(kind==='delay'){
      // Illustrative ratio τ/T = 1: phase is −atan(Tω) − Tω.
      const phase=-Math.atan(t)-t;
      return {p:clean(a*Math.cos(phase)),q:clean(a*Math.sin(phase)),amp:a,phase:clean(phase*180/Math.PI)};
    }
    return {p:p,q:clean(q),amp:a,phase:clean(-Math.atan(t)*180/Math.PI),
      db:20*Math.log10(a),asymptote:t<=1?0:-20*Math.log10(t)};
  }
  function sample(kind,lines,t){
    const type=parseCondition(kind,lines);
    return type?value(type,t):null;
  }
  const ink='var(--ink,#282828)',soft='var(--soft,#888)',accent='var(--brick,#b35a45)',panel='var(--panel,#fff)',grid='var(--line,#ccc)';
  const fw=420,fh=300;
  const fmt=n=>String(Number(n.toFixed(5)));
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  function bounds({xmin,xmax,ymin,ymax,equal=false,width=fw,height=fh}){
    const l=48,r=width-22,t=30,b=height-42;
    let xscale=(r-l)/(xmax-xmin),yscale=(b-t)/(ymax-ymin);
    if(equal){
      const scale=Math.min(xscale,yscale);
      xmin-=(r-l-scale*(xmax-xmin))/(2*scale);
      xmax=xmin+(r-l)/scale;
      ymin-=(b-t-scale*(ymax-ymin))/(2*scale);
      ymax=ymin+(b-t)/scale;
      xscale=yscale=scale;
    }
    return {xmin,xmax,ymin,ymax,l,r,t,b,
      x:v=>l+(v-xmin)*xscale,y:v=>b-(v-ymin)*yscale};
  }
  function plot(config,draw){
    const chart=bounds(config),width=config.width||fw,height=config.height||fh;
    const {x,y,l,r,t,b,xmin,xmax,ymin,ymax}=chart;
    const xy=p=>fmt(x(p[0]))+','+fmt(y(p[1]));
    function line(p,q,style=''){
      return '<line x1="'+fmt(x(p[0]))+'" y1="'+fmt(y(p[1]))+'" x2="'+fmt(x(q[0]))+'" y2="'+fmt(y(q[1]))+'" '+style+'/>';
    }
    function text(p,label,dx=0,dy=0,align='start',color=ink){
      return '<text x="'+fmt(x(p[0])+dx)+'" y="'+fmt(y(p[1])+dy)+'" text-anchor="'+align+'" fill="'+color+'" paint-order="stroke" stroke="'+panel+'" stroke-width="2.5">'+esc(label)+'</text>';
    }
    function mark(p,label='',dx=7,dy=-8,align='start',color=accent,open=false){
      return '<circle'+(open?' class="trainer-frequency-limit"':'')+' cx="'+fmt(x(p[0]))+'" cy="'+fmt(y(p[1]))+'" r="3.3" fill="'+(open?panel:color)+'" stroke="'+(open?color:panel)+'" stroke-width="'+(open?'1.6':'1')+'"/>'+
        (label?text(p,label,dx,dy,align):'');
    }
    function curve(points,color=accent,dashed=false){
      if(points.length<2||points.some(p=>!p.every(Number.isFinite)))return '';
      return '<polyline points="'+points.map(xy).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"'+(dashed?' stroke-dasharray="6 4"':'')+'/>';
    }
    function arrow(p,q,color=accent){
      const [a,c]=[x(p[0]),y(p[1])],[d,e]=[x(q[0]),y(q[1])],len=Math.hypot(d-a,e-c);
      if(!Number.isFinite(len)||len<1e-8)return '';
      const ux=(d-a)/len,uy=(e-c)/len;
      return '<polygon class="trainer-frequency-direction" points="'+fmt(d)+','+fmt(e)+' '+fmt(d-9*ux+4*uy)+','+fmt(e-9*uy-4*ux)+' '+fmt(d-9*ux-4*uy)+','+fmt(e-9*uy+4*ux)+'" fill="'+color+'"/>';
    }
    const labelValue=v=>String(v).replace('-', '−').replace('.', ',');
    const tickValue=v=>Array.isArray(v)?v[0]:v,tickLabel=v=>Array.isArray(v)?v[1]:labelValue(v);
    const axes=[];
    for(const tick of config.xticks||[]){
      const v=tickValue(tick);
      if(v<xmin||v>xmax)continue;
      axes.push(line([v,ymin],[v,ymax],'stroke="'+grid+'" stroke-width=".8"'));
      axes.push('<text x="'+fmt(x(v))+'" y="'+(b+16)+'" fill="'+soft+'" text-anchor="middle">'+esc(tickLabel(tick))+'</text>');
    }
    for(const tick of config.yticks||[]){
      const v=tickValue(tick);
      if(v<ymin||v>ymax)continue;
      axes.push(line([xmin,v],[xmax,v],'stroke="'+grid+'" stroke-width=".8"'));
      axes.push('<text x="'+(l-7)+'" y="'+fmt(y(v)+4)+'" fill="'+soft+'" text-anchor="end">'+esc(tickLabel(tick))+'</text>');
    }
    const xaxis=ymin<=0&&ymax>=0?0:ymin,yaxis=!config.logx&&xmin<=0&&xmax>=0?0:xmin;
    axes.push(line([xmin,xaxis],[xmax,xaxis],'stroke="'+ink+'" stroke-width="1.25"'),
      arrow([xmax-1,xaxis],[xmax,xaxis],ink),
      line([yaxis,ymin],[yaxis,ymax],'stroke="'+ink+'" stroke-width="1.25"'),
      arrow([yaxis,ymax-1],[yaxis,ymax],ink));
    axes.push('<text x="'+r+'" y="'+(height-8)+'" text-anchor="end" fill="'+ink+'">'+esc(config.xlabel)+'</text>',
      '<text x="'+l+'" y="17" fill="'+ink+'">'+esc(config.ylabel)+'</text>');
    return '<svg class="trainer-frequency-plot" viewBox="0 0 '+width+' '+height+'" width="'+width+'" role="img" aria-label="'+esc(config.title+': '+config.desc)+'" style="display:block;width:100%;max-width:'+width+'px;height:auto;margin:0 auto;font:13px system-ui">'+
      '<title>'+esc(config.title)+'</title><desc>'+esc(config.desc)+'</desc>'+
      '<rect x="'+l+'" y="'+t+'" width="'+(r-l)+'" height="'+(b-t)+'" fill="'+panel+'" stroke="'+grid+'" stroke-width=".8"/>'+
      axes.join('')+draw({line,text,mark,curve,arrow})+'</svg>';
  }
  const linear=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
  const logarithmic=(a,b,n)=>linear(Math.log(a),Math.log(b),n).map(Math.exp);
  const get=(k,w)=>value(k,w);
  const pq=(k,w)=>{const v=get(k,w);return [v.p,v.q]};
  const f=(t,v)=>[t,v];
  const layout=(list,note,twoColumns=false)=>'<div class="trainer-frequency-plots" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px;'+(twoColumns?'max-width:860px;margin:12px auto':'margin:12px 0')+'">'+
    list.map(s=>'<div style="min-width:0;text-align:center;border:1px solid '+grid+';padding:6px;align-self:start">'+
      '<div style="font-size:.92em;font-weight:600;margin:2px 0 0">'+esc(s.title)+'</div>'+s.svg+'</div>').join('')+
    '</div>'+(note?'<p style="font-size:.9em">'+esc(note)+'</p>':'');
  function inertial(){
    const specs=[
      ['p','Действительная часть P/k',[-.08,1.08],[0,.5,1],'P/k','P/k убывает от 1 к 0.'],
      ['q','Мнимая часть Q/k',[-.6,.1],[-.5,-.25,0],'Q/k','Q/k отрицательна, при u=1 минимум −1/2, затем стремится к 0.'],
      ['amp','Амплитуда A/k',[-.08,1.08],[0,.5,1],'A/k','Амплитуда убывает от 1 к 0.'],
      ['phase','Фаза φ',[-100,10],[-90,-45,0],'φ, °','Фаза убывает от 0° к −90°.']
    ];
    return layout(specs.map(([field,title,ys,yticks,ylabel,desc])=>{
      const point=w=>f(w,get('inertial',w)[field]);
      const svg=plot({xmin:0,xmax:6.25,ymin:ys[0],ymax:ys[1],xticks:[0,1,2,4,6],yticks,xlabel:'u = Tω',ylabel,title,desc},
        ({curve,arrow,mark})=>curve(linear(0,6,150).map(point))+arrow(point(3.1),point(3.6))+
          arrow(point(5.8),point(6))+mark(point(1),field==='phase'?'−45°':field==='amp'?'1/√2':field==='q'?'−1/2':'1/2',6,field==='q'?18:-8));
      return {title,svg};
    }),'Нормировка u = Tω; показан конечный диапазон частот. При u → ∞: P/k, Q/k, A/k → 0, φ → −90°.',true);
  }
  function bode(){
    const specs=[
      ['db','Логарифмическая амплитудная характеристика',[-44,5],[-40,-20,0],'L−20 lg k, дБ','Точная характеристика и асимптоты; излом Tω=1, точная величина −3,01 дБ.'],
      ['phase','Логарифмическая фазовая характеристика',[-100,10],[-90,-45,0],'φ, °','Фаза убывает к −90°, при Tω=1 равна −45°.']
    ];
    return layout(specs.map(([field,title,ys,yticks,ylabel,desc])=>{
      const point=u=>f(u,get('bode',10**u)[field]);
      const svg=plot({xmin:-2.12,xmax:2.12,ymin:ys[0],ymax:ys[1],xticks:[[-2,'0,01'],[-1,'0,1'],[0,'1'],[1,'10'],[2,'100']],logx:true,yticks,xlabel:'Tω (лог. шкала)',ylabel,title,desc},
        ({curve,arrow,mark,line})=>{
          const cutoff=line([0,ys[0]],[0,ys[1]],'stroke="'+soft+'" stroke-dasharray="3 4"');
          return cutoff+(field==='db'?curve([-2,0,2].map(u=>f(u,get('bode',10**u).asymptote)),soft,true):'')+
            curve(linear(-2,2,160).map(point))+arrow(point(1.05),point(1.3))+
            mark(point(0),field==='db'?'−3,01 дБ':'−45°',8,field==='db'?17:-8);
        });
      return {title,svg};
    }),'L−20 lg k = 20 lg(A/k): точная кривая нормирована по k; пунктир — 0 дБ при Tω ≤ 1 и −20 lg(Tω) при Tω ≥ 1. Для ненормированной ЛАЧХ прибавьте 20 lg k.');
  }
  function allpass(){
    const point=(w,i)=>{const v=get('allpass',w);return [v.p,i===1?v.q1:v.q2]};
    const ts=linear(0,Math.PI/2,180).map(u=>u===Math.PI/2?Infinity:Math.tan(u));
    const title='Годографы W₁ и W₂';
    const svg=plot({xmin:-1.3,xmax:1.3,ymin:-1.25,ymax:1.25,equal:true,xticks:[-1,0,1],yticks:[-1,0,1],xlabel:'Re W',ylabel:'Im W',title,desc:'Единичная окружность: W₁ идёт по верхней полуокружности по часовой стрелке, W₂ по нижней против часовой; оба от −1 к +1.'},
      ({curve,arrow,mark,text})=>curve(ts.map(w=>point(w,1)))+curve(ts.map(w=>point(w,2)),ink,true)+
      arrow(point(.5,1),point(.8,1))+arrow(point(2,1),point(3,1))+
      arrow(point(.5,2),point(.8,2),ink)+arrow(point(2,2),point(3,2),ink)+
      mark([-1,0],'ω=0',-8,-9,'end',ink)+mark([1,0],'ω→∞',8,-9,'start',accent,true)+
      mark([0,1],'W₁ (ω=1)',8,16)+mark([0,-1],'W₂ (ω=1)',8,-8,'start',ink));
    return layout([{title,svg}],'W₁ — верхняя сплошная дуга, по часовой стрелке; W₂ — нижняя пунктирная дуга, против часовой. Частота возрастает от ω=0 до ω→∞.');
  }
  function integral(){
    const point=w=>pq('integral',w);
    const title='Годограф интегрирующего звена';
    const svg=plot({xmin:-1.2,xmax:.24,ymin:-3.2,ymax:.27,equal:true,width:310,height:420,xticks:[-1,-.5,0],yticks:[-3,-2,-1,-.5,0],xlabel:'P/(kT)',ylabel:'Q/(kT)',title,desc:'Третий квадрант; вертикальная асимптота P/(kT)=−1; при Tω=1 точка (−0,5; −0,5); с ростом Tω годограф идёт к нулю.'},
      ({curve,arrow,mark,text,line})=>line([-1,-3.2],[-1,.27],'stroke="'+soft+'" stroke-width="1.5" stroke-dasharray="6 4"')+
       curve(logarithmic(.30,30,260).map(point))+arrow(point(.36),point(.43))+arrow(point(.7),point(.85))+arrow(point(1.5),point(2))+
       mark(point(1),'Tω=1',9,-7)+mark([0,0],'ω→∞',9,-7,'start',accent,true)+
       text([-1,-2.8],'ω→0⁺',-8,-8,'end')+text([-1,0],'−1',-8,-8,'end'));
    return layout([{title,svg}],'Показаны только положительные частоты. Пунктир — вертикальная асимптота P/(kT)=−1; при ω→0⁺: Q/(kT)→−∞.');
  }
  function delay(){
    const point=w=>pq('delay',w),title='Годограф апериодического звена с запаздыванием';
    const svg=plot({xmin:-1.2,xmax:1.2,ymin:-1.1,ymax:1.1,equal:true,xticks:[-1,-.5,0,.5,1],yticks:[-1,-.5,0,.5,1],xlabel:'P/k',ylabel:'Q/k',title,desc:'Иллюстрация при τ/T=1. Нормированный годограф начинается в (1;0), вращается по часовой стрелке, бесконечно приближаясь к нулю.'},
      ({curve,arrow,mark,text})=>curve(linear(0,50,1800).map(point))+
        arrow(point(.25),point(.5))+arrow(point(1.5),point(1.8))+arrow(point(4),point(4.5))+arrow(point(7),point(7.7))+
        mark([1,0],'ω=0',9,-9));
    return layout([{title,svg}],'Иллюстрация для τ/T = 1. Показаны первые витки (до Tω = 50). При дальнейшем увеличении частоты спираль продолжает вращение по часовой стрелке и стремится к началу координат; число витков не ограничено.');
  }
  function mikhailov(k){
    const point=w=>pq(k,w);
    if(k==='mikhailov3'){
      const title='Годограф Михайлова';
      const svg=plot({xmin:-32,xmax:4,ymin:-10,ymax:7,equal:true,xticks:[-30,-20,-10,0],yticks:[-10,-5,0,5],xlabel:'Re D(jω)',ylabel:'Im D(jω)',title,
        desc:'Начало (2;0), пересечение положительной мнимой оси при ω=1/√2, отрицательной вещественной оси при ω=√5, затем третий квадрант; аргумент стремится к 3π/2.'},
        ({curve,mark,arrow})=>curve(linear(0,2.8,280).map(point))+arrow(point(.85),point(1.08))+
          arrow(point(1.6),point(1.8))+arrow(point(2.55),point(2.8))+
          mark(point(0),'ω=0',-8,20,'end')+mark([0,point(Math.SQRT1_2)[1]],'ω=1/√2',-7,-9,'end')+
          mark([-18,0],'ω=√5',-8,-8,'end'));
      return layout([{title,svg}],'При возрастании ω: I → II → III квадрант; за показанным диапазоном ω ≤ 2,8 кривая уходит на бесконечность, не возвращаясь к началу. Непрерывный аргумент → 3π/2.');
    }
    const title='Годограф Михайлова',detail='Начало и пересечение вещественной оси';
    const svg=plot({xmin:-.5,xmax:15.5,ymin:-5,ymax:3,equal:true,xticks:[0,2,4,8,12],yticks:[-4,-2,0,2],xlabel:'Re D(jω)',ylabel:'Im D(jω)',title,
      desc:'Начало (1;0); сначала первый квадрант, при ω=1 точка (2;0), затем четвёртый квадрант; действительная часть всегда положительна.'},
      ({curve,mark,arrow})=>curve(linear(0,1.5,250).map(point))+arrow(point(.2),point(.35))+
        arrow(point(.85),point(.95))+arrow(point(1.35),point(1.5))+
        mark(point(0),'ω=0',8,20)+mark(point(1),'ω=1',8,-9));
    const zoom=plot({xmin:0,xmax:2.5,ymin:-.4,ymax:1.1,equal:true,xticks:[0,.5,1,1.5,2],yticks:[-.25,0,.5,1],xlabel:'Re D(jω)',ylabel:'Im D(jω)',title:detail,
      desc:'Увеличено начало годографа; кривая начинается в (1;0), поднимается в первый квадрант, идёт вправо к (2;0) при ω=1.'},
      ({curve,mark,arrow})=>curve(linear(0,1.04,210).map(point))+arrow(point(.2),point(.38))+
        arrow(point(.8),point(.95))+mark(point(0),'ω=0',-8,17,'end')+mark(point(1),'ω=1',8,-9));
    return layout([{title,svg},{title:detail,svg:zoom}],'Весь годограф находится справа от мнимой оси. За показанным диапазоном ω ≤ 1,5 кривая уходит на бесконечность в IV квадранте; её аргумент стремится к 0 снизу.');
  }
  function render(kind,lines){
    const type=parseCondition(kind,lines);
    if(!type)return '';
    const html=type==='inertial'?inertial():type==='bode'?bode():type==='allpass'?allpass():
      type==='integral'?integral():type==='delay'?delay():mikhailov(type);
    return html.replace('class="trainer-frequency-plots"','class="trainer-frequency-plots" data-frequency-kind="'+kind+'"');
  }
  return Object.freeze({parseCondition,sample,render});
});
