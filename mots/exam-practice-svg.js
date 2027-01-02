/* Graphs for Pevzner's original practice tasks (2016).
 * Mathematical coordinates are projected into a responsive SVG; labels use
 * offsets relative to their anchor. No white backgrounds or outline strokes.
 * The optional condition argument prevents stale graphs after manual edits.
 */
(function(root){
  'use strict';
  const ink='var(--ink,currentColor)', accent='var(--brick,#b84c3b)', grid='var(--line,#9a9a9a)';
  const rect={left:62,right:448,top:21,bottom:275}, W=490,H=312;
  const n=x=>Math.round(x*100)/100;
  const minus=x=>String(x).replace('-','−');
  function canvas(xMin,xMax,yMin,yMax){
    const x=x=>rect.left+(x-xMin)/(xMax-xMin)*(rect.right-rect.left);
    const y=y=>rect.bottom-(y-yMin)/(yMax-yMin)*(rect.bottom-rect.top);
    const parts=[];
    const p=(a,b)=>n(x(a))+','+n(y(b));
    function line(a,b,c,d,style='stroke:'+ink+';stroke-width:1.2'){
      parts.push('<line x1="'+n(x(a))+'" y1="'+n(y(b))+'" x2="'+n(x(c))+'" y2="'+n(y(d))+'" style="'+style+'"/>');
    }
    function label(a,b,txt,dx=0,dy=0,align='middle',style=''){
      parts.push('<text x="'+n(x(a)+dx)+'" y="'+n(y(b)+dy)+'" text-anchor="'+align+'" dominant-baseline="middle" style="fill:'+ink+';font:14px system-ui;'+style+'">'+txt+'</text>');
    }
    function point(a,b,r=3,fill=accent){
      parts.push('<circle cx="'+n(x(a))+'" cy="'+n(y(b))+'" r="'+r+'" fill="'+fill+'"/>');
    }
    function cross(a,b,r=4){
      const xy=[x(a),y(b)];
      parts.push('<path d="M'+n(xy[0]-r)+','+n(xy[1]-r)+' L'+n(xy[0]+r)+','+n(xy[1]+r)+' M'+n(xy[0]-r)+','+n(xy[1]+r)+' L'+n(xy[0]+r)+','+n(xy[1]-r)+'" fill="none" stroke="'+accent+'" stroke-width="2.2"/>');
    }
    function path(points,style='fill:none;stroke:'+accent+';stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round'){
      parts.push('<path d="'+points.map((pt,i)=>(i?'L':'M')+p(...pt)).join(' ')+'" style="'+style+'"/>');
    }
    function arrow(a,b,c,d,color=accent){
      const dx=x(c)-x(a),dy=y(d)-y(b),m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m;
      const ex=x(c),ey=y(d),back=8,side=4;
      parts.push('<path d="M'+n(ex-back*ux-side*uy)+','+n(ey-back*uy+side*ux)+' L'+n(ex)+','+n(ey)+' L'+n(ex-back*ux+side*uy)+','+n(ey-back*uy-side*ux)+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round"/>');
    }
    function svg(title){
      return '<svg class="mots-exam-graph" role="img" aria-label="'+title+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="display:block;width:100%;max-width:660px;height:auto;margin:12px auto;color:'+ink+'"><title>'+title+'</title>'+parts.join('')+'</svg>';
    }
    return {x,y,line,label,point,cross,path,arrow,svg};
  }
  function nichols(){
    const a=canvas(-270,-90,-70,50), gridStyle='stroke:'+grid+';stroke-width:.7;opacity:.5';
    for(let d=-270;d<=-90;d+=30){
      a.line(d,-70,d,50,gridStyle);
      a.label(d,-70,minus(d)+'°',0,15);
    }
    for(let L=-60;L<=40;L+=20){
      a.line(-270,L,-90,L,gridStyle);
      a.label(-270,L,minus(L),-8,0,'end');
    }
    a.line(-270,0,-90,0);
    a.line(-180,-70,-180,50,'stroke:'+ink+';stroke-width:1;stroke-dasharray:4 4');
    const q=[];
    const coord=w=>[-90-(Math.atan(.2*w)+Math.atan(.02*w))*180/Math.PI,20*Math.log10(10/(w*Math.hypot(1,.2*w)*Math.hypot(1,.02*w)))];
    for(let i=0;i<1000;i++){
      const w=10**(-2+i*5/999),pt=coord(w);
      if(pt[1]>=-70&&pt[1]<=50)q.push(pt);
    }
    a.path(q);
    const A=coord(Math.sqrt(250)),B=coord(5),C=coord(6);
    a.arrow(...B,...C);
    a.cross(-180,0,5);
    a.point(...A);
    a.label(-180,0,'Критическая точка',-10,-12,'end','font-size:13px');
    a.label(...A,'−14,81 дБ',12,12,'start','font-weight:600;fill:'+accent);
    a.label(-270,50,'L, дБ',-6,-10,'end');
    a.label(-90,-70,'φ',15,-3,'start');
    return a.svg('Диаграмма Никольса: частотная кривая пересекает фазу −180° на уровне −14,81 дБ.');
  }
  function dRegion(){
    const a=canvas(-1,4,-12,48);
    const gridStyle='stroke:'+grid+';stroke-width:.7;opacity:.5';
    for(let m=-1;m<=4;m++)a.line(m,-12,m,48,gridStyle);
    for(let v=-10;v<=40;v+=10)a.line(-1,v,4,v,gridStyle);
    a.path([[0,0],[4,44],[4,0],[0,0]],'fill:'+accent+';fill-opacity:.13;stroke:none');
    a.line(-1,0,4,0);a.arrow(3.8,0,4,0,ink);
    a.line(0,-12,0,48);a.arrow(0,45,0,48,ink);
    a.line(-1,-11,4,44,'stroke:'+accent+';stroke-width:2;stroke-dasharray:6 4');
    a.line(0,0,4,0,'stroke:'+accent+';stroke-width:2;stroke-dasharray:6 4');
    for(let m=-1;m<=4;m++)if(m!==0)a.label(m,0,minus(m),0,13);
    for(let v=-10;v<=40;v+=10)if(v!==0)a.label(0,v,minus(v),-8,0,'end');
    a.label(0,0,'0',-15,11,'end');
    a.label(4,0,'μ',14,0);
    a.label(0,48,'ν',-10,0,'end');
    a.label(3,33,'ν = 11μ',-8,-10,'end','font-weight:600');
    a.label(3.3,0,'ν = 0',0,-11);
    a.label(2.7,16,'Устойчивая область',0,0,'middle','font-weight:600;fill:'+accent);
    return a.svg('D-разбиение: устойчивый открытый клин между ν=0 и ν=11μ при μ>0. Границы пунктирные.');
  }
  function rootLocus(){
    const a=canvas(-2.2,1.8,-1.315,1.315),gridStyle='stroke:'+grid+';stroke-width:.7;opacity:.5';
    // Equal metric: width/4 equals height/2.63, up to rounding from rect dimensions.
    for(let p=-2;p<=1.5;p+=.5)a.line(p,-1.315,p,1.315,gridStyle);
    for(let p=-1;p<=1;p+=.5)a.line(-2.2,p,1.8,p,gridStyle);
    a.line(-2.2,0,1.8,0);a.arrow(1.6,0,1.8,0,ink);
    a.line(0,-1.315,0,1.315);a.arrow(0,1.15,0,1.315,ink);
    for(let p=-2;p<=1.5;p+=.5)if(p!==0)a.label(p,0,minus(p).replace('.',','),p===-.5?-7:0,15,p===-.5?'end':'middle');
    for(let p=-1;p<=1;p+=.5)if(p!==0)a.label(0,p,minus(p).replace('.',','),10,0,'start');
    a.label(0,0,'0',10,14,'start');a.label(1.8,0,'Re(s)',0,-13,'end');a.label(0,1.315,'Im(s)',10,0,'start');
    const style='stroke:'+accent+';stroke-width:3;stroke-linecap:round';
    a.line(-1,0,0,0,style);a.line(-.5,-1.315,-.5,1.315,style);
    a.arrow(-.93,0,-.7,0);a.arrow(-.07,0,-.3,0);
    a.arrow(-.5,.4,-.5,.82);a.arrow(-.5,-.4,-.5,-.82);
    a.cross(-1,0,5);a.cross(0,0,5);a.point(-.5,0,4);
    a.label(-.5,.28,'μ = 1/4',-9,-7,'end','font-weight:600');
    a.label(-1,0,'μ = 0',-8,-14,'end');
    a.label(0,0,'μ = 0',10,-14,'start');
    return a.svg('Корневой годограф: полюса −1 и 0 движутся к −1/2, затем расходятся по вертикали.');
  }

  let autoSequence=0;
  function automaton88(){
    const nodes={q0:[82,122],q1:[220,54],q2:[358,122]}, R=20, uid='mots-automaton-'+(++autoSequence);
    const parts=[], label=(x,y,text,size=15)=>parts.push('<text x="'+n(x)+'" y="'+n(y)+'" text-anchor="middle" dominant-baseline="middle" fill="'+ink+'" font-size="'+size+'">'+text+'</text>');
    const path=(d)=>parts.push('<path d="'+d+'" fill="none" stroke="'+ink+'" stroke-width="1.7" marker-end="url(#'+uid+')" stroke-linecap="round"/>');
    function directed(from,to,bend,dy,text){
      const [x,y]=nodes[from],[u,v]=nodes[to],dx=u-x,delta=v-y,len=Math.hypot(dx,delta),nx=-delta/len,ny=dx/len;
      const cx=(x+u)/2+bend*nx,cy=(y+v)/2+bend*ny;
      const l1=Math.hypot(cx-x,cy-y),l2=Math.hypot(cx-u,cy-v);
      const start=[x+R*(cx-x)/l1,y+R*(cy-y)/l1],end=[u+R*(cx-u)/l2,v+R*(cy-v)/l2];
      path('M'+start.map(n).join(' ')+' Q'+n(cx)+' '+n(cy)+' '+end.map(n).join(' '));
      const mx=(start[0]+2*cx+end[0])/4,my=(start[1]+2*cy+end[1])/4;
      label(mx+dy*nx,my+dy*ny,text,14);
    }
    function loop(key,side,text){
      const [x,y]=nodes[key],a=x+side*13;
      path('M'+a+' '+(y-15)+' C'+(x+side*65)+' '+(y-62)+' '+(x+side*65)+' '+(y+62)+' '+a+' '+(y+15));
      label(x+side*48,y-40,text,14);
    }
    // Same transition table as the condition; opposite edges curve into opposite half-planes.
    directed('q0','q1',26,11,'y/b, z/b');
    directed('q1','q0',26,10,'x/b, z/b');
    directed('q1','q2',26,11,'y/a');
    directed('q2','q1',26,10,'y/b');
    directed('q2','q0',-26,-11,'x/a');
    loop('q0',-1,'x/a');loop('q2',1,'z/a');
    for(const [key,[x,y]] of Object.entries(nodes)){parts.push('<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="none" stroke="'+ink+'" stroke-width="1.7"/>');label(x,y,{'q0':'q₀','q1':'q₁','q2':'q₂'}[key],17);}
    // Initial state annotation, anchored to q0 rather than absolute screenshot coordinates.
    const [x,y]=nodes.q0;path('M'+x+' '+(y+56)+' L'+x+' '+(y+R+2));label(x,y+64,'начало',12);
    return '<svg class="mots-exam-practice" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 202" role="img" aria-label="Граф Мили: q0 — x/a в себя, y/b и z/b в q1; q1 — x/b и z/b в q0, y/a в q2; q2 — x/a в q0, y/b в q1, z/a в себя." style="display:block;width:100%;height:auto;max-width:560px;margin:12px auto;font-family:system-ui,sans-serif"><defs><marker id="'+uid+'" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L6 3 L0 6 Z" fill="'+ink+'"/></marker></defs>'+parts.join('')+'</svg>';
  }

  function equilibrium93(){
    const a=canvas(-.5,6.2,-2.2,2.2),g='stroke:'+grid+';stroke-width:.7;opacity:.5';
    for(let i=0;i<=6;i++){a.line(i,-2.2,i,2.2,g);if(i)a.label(i,0,String(i),0,13);}
    for(let i=-2;i<=2;i++){a.line(-.5,i,6.2,i,g);if(i)a.label(0,i,minus(i),-8,0,'end');}
    a.line(-.5,0,6.2,0);a.arrow(5.9,0,6.2,0,ink);
    a.line(0,-2.2,0,2.2);a.arrow(0,1.9,0,2.2,ink);
    a.label(6.2,0,'x₁',-4,-15,'end');a.label(0,2.2,'x₂',10,0,'start');a.label(0,0,'0',-9,15,'end');
    const points=Array.from({length:201},(_,i)=>{const c=-2.2+4.4*i/200;return [c*c,c]});
    a.path(points);a.point(0,0);a.label(3,1.55,'x₁ = x₂²',4,-12,'start','font-weight:600');a.label(3,-1.7,'множество равновесий',15,12,'start');
    return a.svg('Множество особых точек — парабола x₁=x₂², а не траектория движения.');
  }
  const graphDefinitions={
    'З93':{render:equilibrium93,check:"$\\begin{cases}\\dot x_1=x_1-x_2^2,\\\\\\dot x_2=x_2(x_1-x_2^2).\\end{cases}$"},
    'З88':{render:automaton88,check:"$\\begin{array}{c|ccc}&x&y&z\\\\\\hline q_0&q_0/a&q_1/b&q_1/b\\\\q_1&q_0/b&q_2/a&q_0/b\\\\q_2&q_0/a&q_1/b&q_2/a\\end{array}$"},
    'З71':{render:nichols,check:String.raw`\frac{10}{s(0.2s+1)(0.02s+1)}`},
    'З73':{render:dRegion,check:String.raw`s^3+\mu s^2+11s+\nu`},
    'З74':{render:rootLocus,check:String.raw`\frac{\mu}{s(s+1)}`}
  };
  function render(key,condition){
    const graph=graphDefinitions[key];
    if(!graph)return '';
    if(condition!==undefined&&!String(Array.isArray(condition)?condition.join(' '):condition).includes(graph.check))return '';
    return graph.render();
  }
  root.MotsExamPractice=Object.freeze({render});
})(typeof window==='undefined'?globalThis:window);
