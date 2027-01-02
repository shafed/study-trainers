/* Original vector illustrations for the MOTS examination theory cards.
   Source conventions: Pevzner, lecture 9, Fig. 10–12; theory cards on
   structural transformations, errors, regulators, and observers. */
(function (root) {
  'use strict';
  const ink='var(--ink,#141312)', soft='var(--soft,#5c5853)', accent='var(--brick,#c8371e)';
  const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function diagram(w,h,description,draw) {
    const parts=[];
    function t(x,y,label,opt={}) {
      parts.push(`<text x="${x}" y="${y}" fill="${opt.color||ink}" text-anchor="${opt.anchor||'middle'}" dominant-baseline="middle" font-size="${opt.size||16}" font-weight="${opt.weight||500}" font-style="${opt.italic?'italic':'normal'}">${e(label)}</text>`);
    }
    function line(points,opt={}) {
      const color=opt.color||ink, thickness=opt.width||1.7;
      const ps=points.map(p=>p.join(',')).join(' ');
      parts.push(`<polyline points="${ps}" fill="none" stroke="${color}" stroke-width="${thickness}" stroke-linejoin="round" stroke-linecap="round"${opt.dashed?' stroke-dasharray="5 3"':''}/>`);
      if(opt.arrow===false)return;
      const p=points[points.length-1],prev=points[points.length-2],len=Math.hypot(p[0]-prev[0],p[1]-prev[1]);
      if(len===0)return;
      const dx=(p[0]-prev[0])/len,dy=(p[1]-prev[1])/len,a=8,b=3.8;
      const pp=[p,[p[0]-a*dx+b*dy,p[1]-a*dy-b*dx],[p[0]-a*dx-b*dy,p[1]-a*dy+b*dx]];
      parts.push(`<polygon points="${pp.map(v=>v.map(n=>n.toFixed(2)).join(',')).join(' ')}" fill="${color}"/>`);
    }
    function block(x,y,w0,h0,label,opt={}) {
      const color=opt.color||ink;
      parts.push(`<rect x="${x}" y="${y}" width="${w0}" height="${h0}" rx="2" fill="none" stroke="${color}" stroke-width="1.7"/>`);
      const arr=Array.isArray(label)?label:[label],mid=y+h0/2,step=opt.step||19;
      arr.forEach((v,i)=>t(x+w0/2,mid+step*(i-(arr.length-1)/2),v,{size:opt.size||16,color}));
    }
    function sum(x,y,inputs) {
      parts.push(`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${ink}" stroke-width="1.7"/>`);
      t(x,y+0.5,'Σ',{size:14});
      for(const [side,sign] of Object.entries(inputs)) {
        const pos={left:[x-22,y-11],right:[x+22,y-11],top:[x+12,y-22],bottom:[x+13,y+21]}[side];
        t(...pos,sign,{size:15,weight:600,color:sign==='−'?accent:ink});
      }
    }
    function junction(x,y,color=ink){parts.push(`<circle cx="${x}" cy="${y}" r="2.9" fill="${color}"/>`);}
    function caption(x,y,label){t(x,y,label,{size:15,color:soft});}
    const api={t,line,block,sum,junction,caption};draw(api);
    return `<svg class="mots-exam-structure" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${e(description)}" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;height:auto;max-width:${Math.min(600,w*1.35)}px;margin:12px auto;overflow:hidden;font-family:system-ui,sans-serif;background:transparent" preserveAspectRatio="xMidYMid meet"><title>${e(description)}</title>${parts.join('')}</svg>`;
  }
  const drawings=Object.create(null);
  function canonical(ref='R(s)'){
    return diagram(420,185,'Каноническая структура отрицательной единичной обратной связи: задание, ошибка, регулятор W1, входное возмущение, объект W0 и выход.',({t,line,block,sum,junction,caption})=>{
      const y=76;
      line([[14,y],[65-12,y]]); t(29,55,ref,{italic:true}); sum(65,y,{left:'+',bottom:'−'});
      line([[77,y],[117,y]]); t(97,52,'E(s)',{italic:true}); block(117,57,62,38,'W₁(s)');
      line([[179,y],[226-12,y]]); t(196,52,'W₁E',{italic:true,size:14}); sum(226,y,{left:'+',top:'+'});
      line([[226,12],[226,y-12]]);t(253,22,'F(s)',{italic:true});
      line([[238,y],[266,y]]);block(266,57,71,38,'W₀(s)'); line([[337,y],[406,y]]);t(384,55,'Y(s)',{italic:true});
      junction(360,y);line([[360,y],[360,137],[65,137],[65,y+12]],{color:accent});caption(210,150,'единичная обратная связь');caption(210,171,'W₁ — регулятор, W₀ — объект, F — возмущение');
    });
  }
  drawings['canonical-r']=()=>canonical('R(s)');
  drawings['canonical-u']=()=>canonical('U(s)');
  drawings['state']=()=>diagram(410,170,'Внутренняя модель: вход u через B и обратная ветвь A·x складываются, интегратор формирует состояние x, матрица C формирует выход y.',({t,line,block,sum,junction,caption})=>{
    const y=63;line([[10,y],[49,y]]);t(25,41,'u');block(49,44,43,38,'B');line([[92,y],[127,y]]);sum(139,y,{left:'+',bottom:'+'});line([[151,y],[186,y]]);t(169,40,'ẋ');block(186,44,59,38,'1/s');line([[245,y],[300,y]]);t(270,40,'x');block(300,44,49,38,'C');line([[349,y],[399,y]]);t(390,40,'y');junction(270,y);
    line([[270,y],[270,125],[232,125]]);block(177,106,55,38,'A');line([[177,125],[139,125],[139,y+12]]);caption(210,159,'ẋ = Ax + Bu;  y = Cx');t(217,28,'интегратор',{size:14,color:soft});
  });
  drawings['transfer']=()=>diagram(340,76,'Внешняя модель: сигнал u проходит через передаточную функцию W(s), формируя выход y.',({t,line,block})=>{line([[15,40],[95,40]]);t(45,21,'U(s)');block(95,18,150,44,'W(s)');line([[245,40],[325,40]]);t(296,21,'Y(s)');});
  drawings['scalar-graph']=()=>diagram(400,206,'Граф модели: u через b и x через −a суммируются перед интегратором, x через c образует y. При нулевых условиях эквивалентная внешняя модель bc/(s+a).',({t,line,block,sum,junction,caption})=>{
    const y=52;line([[10,y],[46,y]]);t(23,31,'u');block(46,34,41,36,'b');line([[87,y],[115,y]]);sum(127,y,{left:'+',bottom:'−'});line([[139,y],[177,y]]);t(156,30,'ẋ');block(177,34,58,36,'1/s');line([[235,y],[302,y]]);t(260,30,'x');block(302,34,39,36,'c');line([[341,y],[388,y]]);t(378,30,'y');junction(260,y);line([[260,y],[260,104],[206,104]]);block(159,86,47,36,'a');line([[159,104],[127,104],[127,y+12]]);caption(200,135,'Эквивалентная внешняя модель');line([[26,175],[106,175]]);t(48,155,'U(s)');block(106,156,188,38,'bc/(s+a)');line([[294,175],[374,175]]);t(350,155,'Y(s)');
  });
  drawings['realization-modes']=()=>diagram(414,272,'Аддитивная реализация: два параллельных модальных звена с выходными коэффициентами c₁, c₂. Мультипликативная реализация: последовательное соединение модальных звеньев.',({t,line,block,sum,junction,caption})=>{
    caption(207,16,'Аддитивное представление');
    line([[12,89],[49,89]],{arrow:false});t(26,69,'u');junction(49,89);line([[49,89],[49,50],[92,50]]);line([[49,89],[49,128],[92,128]]);
    block(92,30,112,40,'1/(s−λ₁)');block(92,108,112,40,'1/(s−λ₂)');line([[204,50],[245,50]]);t(224,29,'x₁');line([[204,128],[245,128]]);t(224,107,'x₂');block(245,30,46,40,'c₁');block(245,108,46,40,'c₂');line([[291,50],[328,50],[328,77]]);line([[291,128],[328,128],[328,101]]);sum(328,89,{top:'+',bottom:'+'});line([[340,89],[401,89]]);t(390,68,'y');
    caption(207,186,'Мультипликативное представление');
    line([[12,235],[82,235]]);t(38,213,'u');block(82,215,112,40,'1/(s−λ₁)');line([[194,235],[240,235]]);t(217,213,'x₁');block(240,215,112,40,'1/(s−λ₂)');line([[352,235],[400,235]]);t(381,213,'x₂=y');
  });
  drawings['integrator-chain']=()=>diagram(420,265,'Каноническая реализация второго порядка: два интегратора, обратные ветви −a₁x₂ и −a₀x₁, выход y=b₁x₂+b₀x₁.',({t,line,block,sum,junction,caption})=>{
    const y=76;line([[10,y],[52,y]]);t(25,55,'u');sum(64,y,{left:'+',bottom:'−',top:'−'});line([[76,y],[104,y]]);block(104,58,54,36,'1/s');line([[158,y],[217,y]]);t(186,55,'x₂');block(217,58,54,36,'1/s');line([[271,y],[407,y]]);t(330,55,'x₁');junction(186,y);junction(300,y);
    line([[186,y],[186,29],[144,29]]);block(101,12,43,34,'a₁');line([[101,29],[64,29],[64,y-12]],{color:accent});
    line([[300,y],[300,129],[144,129]]);block(101,112,43,34,'a₀');line([[101,129],[64,129],[64,y+12]],{color:accent});
    caption(210,166,'Формирование выхода из x₁ и x₂');
    line([[20,201],[97,201]]);t(39,180,'x₂');block(97,184,59,34,'b₁');line([[156,201],[282,201],[282,213]]);
    line([[20,245],[97,245]]);t(39,225,'x₁');block(97,228,59,34,'b₀');line([[156,245],[282,245],[282,237]]);sum(282,225,{top:'+',bottom:'+'});line([[294,225],[406,225]]);t(391,204,'y');
  });
  drawings['series-parallel']=()=>diagram(390,238,'Последовательное соединение W1 затем W2: общее W2W1. Параллельное соединение: общий вход, сумма выходов W1 и W2.',({t,line,block,sum,junction,caption})=>{
    caption(195,16,'Последовательное');line([[16,62],[76,62]]);t(36,41,'U');block(76,43,68,38,'W₁');line([[144,62],[225,62]]);block(225,43,68,38,'W₂');line([[293,62],[375,62]]);t(355,41,'Y');caption(195,95,'W = W₂W₁');
    caption(195,116,'Параллельное');line([[16,180],[58,180]],{arrow:false});t(34,159,'U');junction(58,180);line([[58,180],[58,150],[118,150]]);line([[58,180],[58,210],[118,210]]);block(118,132,72,36,'W₁');block(118,192,72,36,'W₂');line([[190,150],[276,150],[276,168]]);line([[190,210],[276,210],[276,192]]);sum(276,180,{top:'+',bottom:'+'});line([[288,180],[375,180]]);t(355,159,'Y');
  });
  function loop(sign){return diagram(376,133,`Структура ${sign==='−'?'отрицательной':'положительной'} обратной связи: сигнал Y проходит через W2 и суммируется с U, затем W1 формирует Y.`,({t,line,block,sum,junction,caption})=>{
    const y=44;line([[12,y],[70-12,y]]);t(30,22,'U');sum(70,y,{left:'+',bottom:sign});line([[82,y],[146,y]]);block(146,25,72,38,'W₁');line([[218,y],[364,y]]);t(350,22,'Y');junction(310,y);line([[310,y],[310,106],[218,106]],{color:accent});block(146,87,72,38,'W₂',{color:accent});line([[146,106],[70,106],[70,y+12]],{color:accent});
  });}
  drawings['negative-feedback']=()=>loop('−');drawings['positive-feedback']=()=>loop('+');
  drawings['move-sum']=()=>diagram(388,234,'Перенос сумматора после звена W: боковой сигнал V также проходит через W. Обратный перенос требует обратного оператора W⁻¹.',({t,line,block,sum,caption})=>{
    caption(194,16,'До переноса: Y = W(U+V)');line([[12,76],[67-12,76]]);t(31,54,'U');sum(67,76,{left:'+',top:'+'});line([[67,32],[67,64]]);t(81,31,'V');line([[79,76],[171,76]]);block(171,57,62,38,'W');line([[233,76],[373,76]]);t(356,55,'Y');
    caption(194,122,'После переноса: Y = WU+WV');line([[12,169],[91,169]]);t(31,148,'U');block(91,150,62,38,'W');line([[153,169],[270-12,169]]);sum(270,169,{left:'+',bottom:'+'});line([[282,169],[373,169]]);t(356,148,'Y');line([[12,211],[91,211]]);t(32,191,'V');block(91,192,62,38,'W',{color:accent});line([[153,211],[270,211],[270,181]],{color:accent});
  });
  drawings['move-branch']=()=>diagram(388,236,'Перенос точки ветвления после звена W: для сохранения ответвляемого U добавляют W⁻¹. Обратный перенос требует W.',({t,line,block,junction,caption})=>{
    caption(194,16,'До переноса: ответвляется U');line([[12,62],[144,62]]);t(32,41,'U');block(144,43,68,38,'W');line([[212,62],[373,62]]);t(356,41,'Y');junction(94,62);line([[94,62],[94,105],[350,105]]);t(366,105,'U');
    caption(194,133,'После переноса: U = W⁻¹Y');line([[12,173],[144,173]]);t(32,151,'U');block(144,154,68,38,'W');line([[212,173],[373,173]]);t(356,151,'Y');junction(267,173);line([[267,173],[267,215],[239,215]],{color:accent});block(165,196,74,38,'W⁻¹',{color:accent});line([[165,215],[38,215]],{color:accent});t(16,215,'U');
  });
  drawings['controllability']=()=>diagram(400,99,'Схема состояния: воздействие u изменяет x через матрицу B, а измерение y получается из x через C. Управляемость оценивает влияние u, наблюдаемость — возможность восстановления x из измерений.',({t,line,block})=>{
    line([[12,49],[88,49]],{color:accent});t(26,27,'u');t(49,75,'через B',{color:accent,size:14});block(88,28,72,42,'x');line([[160,49],[240,49]]);t(200,27,'через C',{color:soft,size:14});block(240,28,72,42,'y');line([[312,49],[388,49]]);t(352,27,'измерение',{size:14,color:soft});
  });
  drawings['freq-loop']=()=>diagram(404,128,'Частотный синтез: регулирующая цепь C(s) и объект W₀(s) последовательно, выход с единичной отрицательной обратной связью.',({t,line,block,sum,junction,caption})=>{
    const y=43;line([[12,y],[54-12,y]]);t(25,21,'r');sum(54,y,{left:'+',bottom:'−'});line([[66,y],[115,y]]);t(89,21,'e');block(115,24,80,38,'C(s)');line([[195,y],[250,y]]);block(250,24,83,38,'W₀(s)');line([[333,y],[390,y]]);t(379,21,'y');junction(352,y);line([[352,y],[352,100],[54,100],[54,y+12]],{color:accent});caption(203,114,'L(s) = C(s)W₀(s)');
  });
  drawings['pid']=()=>diagram(390,211,'ПИД-регулятор: одна ошибка подаётся параллельно в пропорциональное, интегральное и дифференциальное звенья, результаты складываются.',({t,line,block,sum,junction,caption})=>{
    line([[12,100],[55,100]],{arrow:false});t(26,80,'e');junction(55,100);line([[55,100],[55,32],[116,32]]);line([[55,100],[116,100]]);line([[55,100],[55,168],[116,168]]);block(116,12,105,40,'Kₚ');block(116,80,105,40,'Kᵢ/s');block(116,148,105,40,'K_d s');
    line([[221,32],[284,32],[284,88]]);line([[221,100],[272,100]]);line([[221,168],[284,168],[284,112]]);sum(284,100,{left:'+',top:'+',bottom:'+'});line([[296,100],[378,100]]);t(366,80,'u');caption(200,202,'u = uₚ + uᵢ + u_d');
  });
  drawings['state-feedback']=()=>diagram(402,145,'Обратная связь по состоянию без задающего сигнала: объект ẋ=Ax+Bu, измеряемое состояние x проходит через коэффициент K и меняет знак, формируя u=−Kx.',({t,line,block,junction,caption})=>{
    block(100,20,198,62,['объект','ẋ = Ax + Bu'],{size:16,step:21});t(54,30,'u = −Kx',{size:14});line([[298,51],[389,51]]);t(363,30,'x');junction(340,51);line([[340,51],[340,120],[248,120]],{color:accent});block(154,102,94,36,'−K',{color:accent});line([[154,120],[18,120],[18,51],[100,51]],{color:accent});
  });
  drawings['observer']=()=>diagram(410,198,'Асимптотический наблюдатель полного порядка: управление u подаётся объекту и наблюдателю, измеряемый y поступает в наблюдатель для коррекции по невязке y−C x̂. Выход наблюдателя — оценка x̂.',({t,line,block,junction,caption})=>{
    block(111,16,178,54,['объект','ẋ = Ax + Bu','y = Cx'],{size:14,step:15});line([[14,43],[111,43]]);t(34,22,'u');line([[289,43],[398,43]]);t(385,22,'y');junction(62,43);junction(340,43);
    line([[62,43],[62,135],[111,135]]);t(92,115,'u');
    block(111,107,178,56,['наблюдатель','G(y−C x̂)'],{size:15,step:20});
    line([[340,43],[340,88],[200,88],[200,107]],{color:accent});t(322,71,'y',{color:accent});
    line([[289,135],[398,135]]);t(384,113,'x̂');caption(205,179,'коррекция по измеряемому выходу');
  });
  drawings['observer-loop']=()=>diagram(416,200,'Замкнутая система с наблюдателем: регулятор −K преобразует оценку состояния x̂ в управление u. u поступает объекту и наблюдателю, измеряемый выход y поступает наблюдателю.',({t,line,block,junction,caption})=>{
    block(112,19,188,53,['объект','ẋ=Ax+Bu','y=Cx'],{size:14,step:15});line([[17,45],[112,45]]);t(48,24,'u');line([[300,45],[402,45]]);t(386,24,'y');junction(75,45);junction(343,45);
    block(140,106,162,60,['наблюдатель','ẋ̂=A x̂+Bu+G(y−C x̂)'],{size:12.5,step:18});line([[75,45],[75,125],[140,125]]);t(105,107,'u');line([[343,45],[343,147],[302,147]]);t(329,128,'y');
    line([[140,149],[107,149]],{color:accent});t(121,169,'x̂');block(47,131,60,36,'−K',{color:accent});line([[47,149],[17,149],[17,45]],{color:accent});caption(208,188,'u = −K x̂');
  });
  root.MotsExamStructures=Object.freeze({render:key=>typeof drawings[key]==='function'?drawings[key]():'',keys:()=>Object.keys(drawings)});
})(typeof window==='undefined'?globalThis:window);
