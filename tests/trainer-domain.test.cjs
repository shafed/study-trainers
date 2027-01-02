const test=require('node:test'),assert=require('node:assert/strict');
const Session=require('../shared/trainer-session.js'),Grades=require('../shared/trainer-grade-store.js'),Variants=require('../shared/trainer-variants.js');
const {execFileSync}=require('node:child_process'),path=require('node:path');
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
test('variant bundle reproducible from six independent source factories',()=>{
  assert.doesNotThrow(()=>execFileSync(process.execPath,[path.join(__dirname,'../tools/build-trainer-variants.cjs'),'--check']));
  const parser=require('../shared/variants/parser.js')();
  assert.deepEqual(parser.parse('N1',{resolveToken:id=>({kind:'p',id})}),Variants.parse('N1',{resolveToken:id=>({kind:'p',id})}));
});
test('session lifecycle callbacks, parse errors and restoration use original history',()=>{
  let n=0;const store=Variants.create({slug:'domain',storage:memory(),now:()=>1+n,uid:()=>String(++n),resolveEntry:()=>true,codeFor:e=>e.map(x=>x.id).join('-'),confirm:()=>true});
  const events=[],errors=[],before=[],after=[];
  const s=Session.create({store,parseOptions:{resolveToken:id=>id==='N1'||id==='N2'?{kind:'p',id}:null},render:x=>events.push(x),onError:(e,op)=>errors.push([e.message,op]),before:x=>before.push(x.operation),after:x=>after.push(x.operation)});
  assert.equal(s.parse('invalid'),false);assert.equal(events.length,0);assert.equal(errors[0][1],'parse');
  const first=s.parse('N1'),second=s.start([{kind:'p',id:'N2'}]);
  assert.equal(store.view.id,second.id);assert.equal(store.state.paused[0].id,first.id);
  assert.equal(s.open(first.id).id,first.id);assert.equal(s.close().id,first.id);assert.equal(store.view,null);
  assert.equal(s.parse('N1',{}, {preferredId:second.id}),false);
  assert.equal(s.restore(first.id).id,first.id);assert.equal(s.complete(),null);
  store.view.results['p:N1']={grade:2};assert.equal(store.save(),true);
  assert.equal(s.complete().id,first.id);assert.ok(store.view.finishedAt);
  const third=s.repeat(first.id);assert.notEqual(third.id,first.id);assert.equal(third.code,first.code);
  assert.ok(s.remove(third.id));assert.equal(s.restore(third.id),null);
  assert.deepEqual(events.map(x=>x.operation),after);
  assert.ok(before.includes('parse'));assert.equal(events.at(-1).view,null);
});
test('grade store preserves unrelated values and guards receipt-specific compensation',()=>{
  let doc={card:{grade:'ok',version:'old'},other:{unrelated:true}},fail=false;
  const g=Grades.create({read:k=>doc[k],write:(k,value,expected)=>{
    if(fail||!Grades.same(doc[k],expected))return false;
    if(value===undefined)delete doc[k];else doc[k]=value;return true;
  }});
  const first=g.commit('card',{version:'new',grade:'help'},{expected:{grade:'ok',version:'old'}});
  assert.equal(first.changed,true);assert.equal(g.commit('card',{grade:'bad'},{expected:first.before}),false);
  const second=g.commit('card',{grade:'bad',version:'newer'},{expected:first.after});
  assert.equal(g.rollback(first),false);assert.equal(doc.card.version,'newer');
  assert.equal(g.rollback(second),true);assert.equal(g.rollback(first),true);assert.deepEqual(doc.card,{grade:'ok',version:'old'});
  const added=g.commit('new',{grade:2});assert.equal(g.undo(added),true);assert.equal('new' in doc,false);
  fail=true;assert.equal(g.commit('card',{grade:1}),false);assert.deepEqual(doc.other,{unrelated:true});
  assert.equal(Grades.signature({b:{grade:1},a:{grade:2}},x=>x.grade===2),'[["a",{"grade":2}]]');
});
test('grade store variant compensation uses established transaction',()=>{
  const store=Variants.create({slug:'domain-compensation',storage:memory(),resolveEntry:()=>true,codeFor:e=>e[0].id,uid:()=> 'one'});
  store.start([{kind:'p',id:'N1'}]);const map=new Map(),g=Grades.create({read:k=>map.get(k),write:(k,v)=>{if(v===undefined)map.delete(k);else map.set(k,v);return true}});
  assert.equal(Grades.commitVariant(store,{applyCanonical:()=>g.commit('N1',2),rollbackCanonical:g.rollback,change:()=>false}),false);assert.equal(map.has('N1'),false);
  assert.equal(Grades.commitVariant(store,{applyCanonical:()=>g.commit('N1',2),rollbackCanonical:g.rollback,change:a=>{a.results['p:N1']={grade:2}}}),true);assert.equal(map.get('N1'),2);
});

const LinearPlot=require('../shared/trainer-linear-plot.js');
test('linear plot solves bounded LP vertices and optimum from numeric inputs',()=>{
  const constraints=[[-1,0,0],[1,0,3],[0,-1,0],[0,1,3],[1,1,4]];
  const options={constraints,objective:[3,2]};
  const result=LinearPlot.solve(options);
  assert.deepEqual(result.vertices.map(p=>p.map(x=>Math.round(x))),[[0,0],[3,0],[3,1],[1,3],[0,3]]);
  assert.equal(result.optimum,11);
  assert.deepEqual(result.optimal.map(p=>p.map(x=>Math.round(x))),[[3,1]]);
  assert.equal(LinearPlot.solve({...options,sense:'min'}).optimum,0);
  assert.equal(LinearPlot.solve({...options,objective:[1,1]}).optimal.length,2);
  assert.equal(LinearPlot.solve({...options,constraints:constraints.slice(0,3)}),null);
  assert.equal(LinearPlot.render({...options,objective:['<script>',2]}),'');
  const svg=LinearPlot.render(options);
  assert.match(svg,/viewBox="0 0 420 310"/);
  assert.match(svg,/stroke-dasharray="6 4"/);
  assert.match(svg,/F = 11/);
  assert.match(svg,/max-width:100%/);
  assert.doesNotMatch(svg,/<script|NaN|Infinity|onload=/);
});

test('linear plot follows the current bank condition and fails closed on unsupported input',()=>{
  const condition=['Реши задачу линейного программирования графически: найди максимум целевой функции.','$F=3x+2y\\to\\max$','$x+y\\le4,\\qquad0\\le x\\le3,\\qquad0\\le y\\le3$'];
  const options=LinearPlot.parseCondition(condition);
  assert.equal(LinearPlot.solve(options).optimum,11);
  const changed=LinearPlot.parseCondition([condition[0],'$F=x+4y\\to\\max$',condition[2].replace('y\\le3','y\\le2')]);
  assert.equal(LinearPlot.solve(changed).optimum,10);
  assert.deepEqual(LinearPlot.solve(changed).optimal,[[2,2]]);
  assert.notEqual(LinearPlot.render(options),LinearPlot.render(changed));
  assert.equal(LinearPlot.parseCondition([condition[0]+'; дополнительно x≤1',condition[1],condition[2]]),null);
  assert.equal(LinearPlot.parseCondition(['Реши задачу; дополнительно x≤1',condition[1],condition[2]]),null);
  assert.equal(LinearPlot.parseCondition([condition[0],'$F=1 2x+2y\\to\\max$',condition[2]]),null);
  assert.equal(LinearPlot.parseCondition([condition[0],'$F=1\\quad2x+2y\\to\\max$',condition[2]]),null);
  assert.equal(LinearPlot.parseCondition([condition[0],condition[1].replace('\\max','\\min'),condition[2]]),null);
  assert.equal(LinearPlot.parseCondition([condition[0].replace('максимум','минимум'),condition[1],condition[2]]),null);
  const minimum=LinearPlot.parseCondition([condition[0].replace('максимум','минимум'),condition[1].replace('\\max','\\min'),condition[2]]);
  assert.equal(LinearPlot.solve(minimum).optimum,0);
  assert.match(LinearPlot.render(changed),/F = 10/);
  assert.equal(LinearPlot.parseCondition([...condition,'$x^2\\le4$']),null);
  assert.equal(LinearPlot.parseCondition([condition[0],'$F=x y\\to\\max$',condition[2]]),null);
  assert.equal(LinearPlot.parseCondition([condition[0],condition[1],'$x+y\\le4,0\\le x\\le3,unsupported$']),null);
});

const FrequencyPlot=require('../shared/trainer-frequency-plot.js');
const frequencyCases=[
  [
    "inertial",
    [
      "Найди частотные характеристики апериодического звена: действительную и мнимую части, амплитуду и фазу.",
      "$W(s)=\\frac{k}{Ts+1},\\quad k>0,\\ T>0$"
    ]
  ],
  [
    "bode",
    [
      "Построй логарифмические амплитудную и фазовую частотные характеристики апериодического звена.",
      "$W(s)=\\frac{k}{Ts+1},\\quad k>0,\\ T>0$"
    ]
  ],
  [
    "allpass",
    [
      "Построй годографы двух звеньев при возрастании частоты от нуля до бесконечности.",
      "$W_1(s)=\\frac{s-1}{s+1},\\qquad W_2(s)=\\frac{s+1}{s-1}$"
    ]
  ],
  [
    "integral",
    [
      "Построй годограф интегрирующего звена с инерцией при положительных частотах.",
      "$W(s)=\\frac{k}{s(Ts+1)},\\quad k>0,\\ T>0$"
    ]
  ],
  [
    "delay",
    [
      "Найди частотные характеристики и построй годограф апериодического звена с запаздыванием.",
      "$W(s)=\\frac{ke^{-\\tau s}}{Ts+1},\\quad k>0,\\ T>0,\\ \\tau>0$"
    ]
  ],
  [
    "mikhailov",
    [
      "Проверь устойчивость по критерию Михайлова. Покажи, как годограф пересекает оси.",
      "$D(s)=s^3+4s^2+5s+2"
    ]
  ],
  [
    "mikhailov",
    [
      "Проверь устойчивость по критерию Михайлова. Построй годограф характеристического полинома.",
      "$D(s)=4s^4+2s^3+3s^2+2s+1$"
    ]
  ]
];
const sampleFrequency=(i,t)=>FrequencyPlot.sample(...frequencyCases[i],t);
const closeFrequency=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' != '+b);

test('frequency plots use the current formula and fail closed',()=>{
  assert.equal(Object.isFrozen(FrequencyPlot),true);
  frequencyCases.forEach(([kind,lines],i)=>{
    assert.ok(FrequencyPlot.parseCondition(kind,lines));
    const svg=FrequencyPlot.render(kind,lines), count=[4,2,1,1,1,1,2][i];
    assert.match(svg,/data-frequency-kind="[^"]+"/);
    assert.equal((svg.match(/<svg class="trainer-frequency-plot"/g)||[]).length,count);
    assert.equal((svg.match(/role="img" aria-label="/g)||[]).length,count);
    assert.match(svg,/class="trainer-frequency-direction"/);
    assert.doesNotMatch(svg,/<script|NaN|Infinity|onload=/);
    assert.equal(FrequencyPlot.render(kind,[lines[0],lines[1]+'x']),'');
    assert.equal(FrequencyPlot.render(kind,[lines[0]+'; дополнительное условие',lines[1]]),'');
    assert.equal(FrequencyPlot.render(kind,[...lines,'$x=1$']),'');
    assert.equal(FrequencyPlot.render(kind,[lines[0],'<svg onload="alert(1)">']),'');
    assert.equal(FrequencyPlot.sample(kind,lines,-0.1),null);
    assert.equal(FrequencyPlot.sample(kind,lines,NaN),null);
  });
  const extendedInertial=[frequencyCases[0][1][0]+' Дополнительно найди логарифмическую амплитудную характеристику.',frequencyCases[0][1][1]];
  assert.equal(FrequencyPlot.parseCondition('inertial',extendedInertial),'inertial');
  assert.equal(FrequencyPlot.render('inertial',extendedInertial),FrequencyPlot.render(...frequencyCases[0]));
  assert.equal(FrequencyPlot.parseCondition('inertial',[extendedInertial[0]+' Дополнительно x=0.',extendedInertial[1]]),null);
  assert.equal(FrequencyPlot.render('mikhailov3',frequencyCases[5][1]),'');
  assert.equal(FrequencyPlot.render('inertial',frequencyCases[1][1]),'');
  assert.equal(FrequencyPlot.render('delay',[frequencyCases[4][1][0],frequencyCases[4][1][1].replace('>0','<0')]),'');
  assert.ok(FrequencyPlot.parseCondition('mikhailov',[frequencyCases[5][1][0],frequencyCases[5][1][1]+'$']));
});

test('inertial and Bode curves use analytical normalized frequency characteristics',()=>{
  const zero=sampleFrequency(0,0),one=sampleFrequency(0,1),two=sampleFrequency(0,2),limit=sampleFrequency(0,Infinity);
  assert.deepEqual([zero.p,zero.q,zero.amp,zero.phase],[1,0,1,0]);
  closeFrequency(one.p,.5);closeFrequency(one.q,-.5);closeFrequency(one.amp,1/Math.sqrt(2));closeFrequency(one.phase,-45);
  assert.ok(two.p<one.p&&two.q>one.q&&two.amp<one.amp&&two.phase<one.phase);
  assert.deepEqual([limit.p,limit.q,limit.amp,limit.phase],[0,0,0,-90]);
  closeFrequency(sampleFrequency(1,1).db,-10*Math.log10(2));
  assert.equal(sampleFrequency(1,.1).asymptote,0);
  assert.equal(sampleFrequency(1,10).asymptote,-20);
  assert.equal(sampleFrequency(1,100).asymptote,-40);
  const bode=FrequencyPlot.render(...frequencyCases[1]);
  assert.match(bode,/−3,01 дБ/);
  assert.match(bode,/stroke-dasharray="6 4"/);
  assert.match(bode,/лог. шкала/);
});

test('allpass directions, integrating asymptote and delay spiral follow the equations',()=>{
  assert.deepEqual(sampleFrequency(2,0),{p:-1,q1:0,q2:0});
  assert.deepEqual(sampleFrequency(2,Infinity),{p:1,q1:0,q2:0});
  const h=sampleFrequency(2,1);
  closeFrequency(h.p,0);closeFrequency(h.q1,1);closeFrequency(h.q2,-1);
  for(const w of [.1,.5,1,2,10]){
    const v=sampleFrequency(2,w);
    closeFrequency(v.p*v.p+v.q1*v.q1,1);
    assert.ok(v.q1>0&&v.q2<0);
    const next=sampleFrequency(2,w+.1);
    assert.ok(Math.atan2(next.q1,next.p)<Math.atan2(v.q1,v.p));
    assert.ok(Math.atan2(next.q2,next.p)>Math.atan2(v.q2,v.p));
  }
  assert.deepEqual(sampleFrequency(3,0),{p:-1,q:-Infinity});
  assert.deepEqual(sampleFrequency(3,Infinity),{p:0,q:0});
  const i=sampleFrequency(3,1);
  closeFrequency(i.p,-.5);closeFrequency(i.q,-.5);
  for(const w of [.01,.1,1,10]){
    const v=sampleFrequency(3,w),next=sampleFrequency(3,w+.1);
    assert.ok(v.p<0&&v.q<0&&next.p>v.p&&next.q>v.q);
  }
  assert.match(FrequencyPlot.render(...frequencyCases[3]),/асимптота P\/\(kT\)=−1/);
  const zero=sampleFrequency(4,0),end=sampleFrequency(4,Infinity);
  assert.deepEqual([zero.p,zero.q,zero.amp,zero.phase],[1,0,1,0]);
  assert.deepEqual([end.p,end.q,end.amp],[0,0,0]);
  for(const w of [.1,1,10,30]){
    const v=sampleFrequency(4,w),next=sampleFrequency(4,w+.1);
    closeFrequency(Math.hypot(v.p,v.q),1/Math.hypot(1,w));
    assert.ok(next.phase<v.phase&&next.amp<v.amp);
  }
  const delay=FrequencyPlot.render(...frequencyCases[4]);
  assert.match(delay,/τ\/T = 1/);assert.match(delay,/число витков не ограничено/);
});

test('Mikhailov plots use the given polynomial and correctly cross the axes',()=>{
  assert.deepEqual(sampleFrequency(5,0),{p:2,q:0});
  closeFrequency(sampleFrequency(5,Math.SQRT1_2).p,0);
  closeFrequency(sampleFrequency(5,Math.SQRT1_2).q,4.5*Math.SQRT1_2);
  closeFrequency(sampleFrequency(5,Math.sqrt(5)).p,-18);
  closeFrequency(sampleFrequency(5,Math.sqrt(5)).q,0);
  const cubic=sampleFrequency(5,3);
  assert.ok(cubic.p<0&&cubic.q<0);
  assert.deepEqual(sampleFrequency(6,0),{p:1,q:0});
  assert.deepEqual(sampleFrequency(6,1),{p:2,q:0});
  closeFrequency(sampleFrequency(6,Math.sqrt(3/8)).p,7/16);
  for(const w of [.01,.1,.5,1,1.1,2,10]){
    const v=sampleFrequency(6,w);
    assert.ok(v.p>0);
    assert.ok(w===1?v.q===0:w<1?v.q>0:v.q<0);
  }
  assert.match(FrequencyPlot.render(...frequencyCases[5]),/ω=√5/);
  assert.match(FrequencyPlot.render(...frequencyCases[6]),/IV квадранте/);
});

test('all sampled SVG curves remain within their chart frames',()=>{
  for(const args of frequencyCases){
    const html=FrequencyPlot.render(...args);
    for(const [svg] of html.matchAll(/<svg[\s\S]*?<\/svg>/g)){
      const rect=svg.match(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/);
      assert.ok(rect);
      const [x,y,w,h]=rect.slice(1).map(Number);
      for(const path of svg.matchAll(/<polyline points="([^"]+)"/g)){
        const points=path[1].split(' ').map(p=>p.split(',').map(Number));
        assert.ok(points.length>=3);
        assert.ok(points.every(([px,py])=>px>=x-1e-5&&px<=x+w+1e-5&&py>=y-1e-5&&py<=y+h+1e-5));
      }
    }
  }
});

test('frequency diagrams distinguish limits from attained points and keep labels precise',()=>{
  const inertial=FrequencyPlot.render(...frequencyCases[0]);
  assert.match(inertial,/max-width:860px/);
  const bode=FrequencyPlot.render(...frequencyCases[1]);
  assert.match(bode,/L−20 lg k, дБ/);
  for(const i of [2,3]){
    const html=FrequencyPlot.render(...frequencyCases[i]);
    assert.match(html,/class="trainer-frequency-limit"/);
  }
  const delay=FrequencyPlot.render(...frequencyCases[4]);
  const delaySvg=delay.match(/<svg[\s\S]*?<\/svg>/)[0];
  assert.doesNotMatch(delaySvg,/<text[^>]*>ω→∞<\/text>|<text[^>]*>τ\/T = 1<\/text>/);
  assert.match(delay,/τ\/T = 1/);
  assert.match(delay,/стремится к началу координат/);
  const quartic=FrequencyPlot.render(...frequencyCases[6]);
  assert.equal((quartic.match(/<circle /g)||[]).length,4);
});

test('MOTS Ford graphs reproduce the lecture and fixed task-4 edge order',()=>{
  const fs=require('node:fs'),vm=require('node:vm');
  const graphs=JSON.parse(JSON.stringify(vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../mots/bank.js'),'utf8')+';fordGraphs')));
  const expected={'s>1':4,'s>6':7,'s>8':4,'1>2':6,'1>6':3,'2>3':5,'2>4':6,'6>4':7,'4>3':4,'4>5':4,'4>7':4,'3>5':6,'6>7':8,'6>9':3,'8>6':2,'8>9':6,'8>11':7,'11>9':9,'11>12':8,'9>7':2,'9>12':3,'7>5':3,'7>t':9,'7>10':5,'5>t':7,'12>10':4,'10>t':6};
  assert.equal(graphs.ford3.edges.length,27);
  assert.deepEqual(Object.fromEntries(graphs.ford3.edges.map(([a,b,w])=>[a+'>'+b,w])),expected);
  assert.deepEqual(graphs.ford4.edges.map(([a,b,w])=>[a,b,w]),[['B','T',2],['A','B',1],['S','A',3],['S','T',9]]);
  function enumerate(g){
    let best=Infinity,paths=[];
    function visit(u,route,length){
      if(u===g.target){if(length<best){best=length;paths=[]}if(length===best)paths.push(route);return}
      for(const [a,b,w] of g.edges)if(a===u&&!route.includes(b))visit(b,[...route,b],length+w);
    }
    visit(g.start,[g.start],0);return {best,paths};
  }
  assert.deepEqual(enumerate(graphs.ford3),{best:20,paths:[['s','8','6','9','7','t']]});
  assert.deepEqual(enumerate(graphs.ford4),{best:6,paths:[['S','A','B','T']]});
});


test('MOTS exam syllabus has independent IDs and exact verified practice pools',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const model=JSON.parse(JSON.stringify(vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../mots/bank.js'),'utf8')+';({rows,examPracticeByQuestion,examTaskSources,examSourceMap})')));
 const ids=model.rows.map(r=>r[0]);assert.equal(new Set(ids).size,187);assert.deepEqual(ids.filter(id=>id.startsWith('Э')),Array.from({length:36},(_,i)=>'Э'+(i+1)));
 assert.equal(ids.filter(id=>/^[ТД]/.test(id)).length,56);assert.deepEqual(ids.filter(id=>id.startsWith('З')),Array.from({length:95},(_,i)=>'З'+(i+1)));
 const eligible=new Set(Object.values(model.examPracticeByQuestion).flat());assert.equal(eligible.size,30);assert.ok(!eligible.has('З3'));assert.ok(!eligible.has('З4'));assert.ok(eligible.has('З59'));
 for(let n=60;n<=66;n++){assert.ok(eligible.has('З'+n));assert.match(model.examTaskSources['З'+n].url,/^https:\/\/online-edu\.mirea\.ru\/mod\/resource\/view\.php\?id=99434[12]#page=\d$/);assert.match(model.examTaskSources['З'+n].label,/Практика 1[01], №/)}
 for(let n=67;n<=80;n++){assert.ok(eligible.has('З'+n));assert.ok(model.examTaskSources['З'+n].url.includes('#page='));assert.match(model.examTaskSources['З'+n].label,/№/)}
 assert.ok(!eligible.has('З36'));assert.ok(!eligible.has('З37'));
 for(let n=1;n<=36;n++)assert.ok(model.examSourceMap['Э'+n].length);
});

test('MOTS exam diagrams have valid renderers and original task conditions',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const read=f=>fs.readFileSync(path.join(__dirname,'../mots',f),'utf8');
 const context=vm.createContext({});context.window=context;
 vm.runInContext(read('exam-structure-svg.js'),context);vm.runInContext(read('exam-characteristics-svg.js'),context);vm.runInContext(read('exam-practice-svg.js'),context);
 const rows=vm.runInContext(read('bank.js')+';rows',context);
 let theoryCount=0,taskCount=0;
 for(const row of rows){
  if(row[0].startsWith('Э'))for(const line of row[4]){
   const match=line.match(/^@(structure|mots-exam-svg):(.+)$/);if(!match)continue;
   const renderer=match[1]==='structure'?context.MotsExamStructures:context.MotsExamCharacteristics;const svg=renderer.render(match[2]);assert.match(svg,/<svg /);assert.match(svg,/role="img"/);theoryCount++;
  }
  if(row[0].startsWith('З'))for(const line of row[4].flat()){
   if(typeof line!=='string'||!line.startsWith('@exam-practice-'))continue;
   const key=line.slice('@exam-practice-'.length),svg=context.MotsExamPractice.render(key,row[2]);assert.match(svg,/<svg /);assert.equal(context.MotsExamPractice.render(key,['changed mathematical task']), '');taskCount++;
  }
 }
 assert.equal(theoryCount,46);assert.equal(taskCount,5);
 assert.match(context.MotsExamStructures.render('observer-loop'),/G\(y/);
 assert.doesNotMatch(context.MotsExamStructures.render('observer-loop'),/Lₒ/);
});

test('MOTS and TAU remain separate syllabuses with verified original practice pools',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const model=JSON.parse(JSON.stringify(vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../mots/bank.js'),'utf8')+';({rows,examPracticeByQuestion,motsOriginalTaskIds})')));
 assert.equal(model.rows.filter(r=>r[0].startsWith('Т')).length,40);
 assert.equal(model.rows.filter(r=>r[0].startsWith('Э')).length,36);
 assert.equal(model.rows.filter(r=>r[0].startsWith('Д')).length,16);
 const tau=new Set(Object.values(model.examPracticeByQuestion).flat()),mots=new Set(model.motsOriginalTaskIds);
 assert.equal(tau.size,30);assert.equal(mots.size,33);assert.ok(mots.has('З3'));assert.ok(!tau.has('З3'));
 assert.ok(!mots.has('З36'));assert.ok(!tau.has('З36'));assert.ok(!mots.has('З67'));assert.ok(tau.has('З67'));
});


test('MOTS frequency graphs accept the exact current Pevzner task conditions',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const rows=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../mots/bank.js'),'utf8')+';rows');
 const types={44:'mikhailov',54:'inertial',55:'bode',56:'allpass',57:'integral',58:'delay',59:'mikhailov'};
 for(const [number,kind] of Object.entries(types)){
  const row=rows.find(r=>r[0]==='З'+number);
  assert.ok(row,'task #'+number);
  const condition=Array.from(row[2]);
  assert.ok(FrequencyPlot.parseCondition(kind,condition),'exact original condition #'+number);
  assert.match(FrequencyPlot.render(kind,condition),/class="trainer-frequency-plots"/,'graph #'+number);
  const edited=[condition[0],condition[1]+' + 1'];
  assert.equal(FrequencyPlot.parseCondition(kind,edited),null,'reject changed formula #'+number);
  assert.equal(FrequencyPlot.render(kind,edited),'');
 }
 assert.equal(FrequencyPlot.parseCondition('inertial',['Другое условие',Array.from(rows.find(r=>r[0]==='З54')[2])[1]]),null);
});
