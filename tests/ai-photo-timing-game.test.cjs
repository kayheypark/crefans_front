const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const css={'./ai-photo.module.css':{__esModule:true,default:new Proxy({},{get:(_,k)=>String(k)})}};
const {AiPhotoTimingGame,timingResult}=loadTypeScript('components/crefans/studio/AiPhotoTimingGame.tsx',css);
test('hundredth precision: exact, early, late and rounded boundary',()=>{
 assert.deepEqual(timingResult(10000),{seconds:'10.00',difference:'0.00',exact:true});
 assert.deepEqual(timingResult(9230),{seconds:'9.23',difference:'0.77',exact:false});
 assert.deepEqual(timingResult(11780),{seconds:'11.78',difference:'1.78',exact:false});
 assert.equal(timingResult(9994).exact,false);assert.equal(timingResult(9996).exact,true);assert.equal(timingResult(10006).exact,false);
});
test('start hides clock, stop uses monotonic elapsed, retry, hidden reset and cleanup',async()=>{
 const oldDoc=global.document,oldPerf=global.performance;let now=0,listener,r,removed=false;
 global.performance={now:()=>now};global.document={hidden:false,addEventListener:(name,fn)=>listener=fn,removeEventListener:(name,fn)=>{removed=listener===fn}};
 try{
  await act(async()=>{r=create(React.createElement(AiPhotoTimingGame))});
  const button=()=>r.root.findByType('button'),text=()=>JSON.stringify(r.toJSON());
  await act(async()=>button().props.onClick());assert.match(text(),/\?\?\.\?\?/);assert.equal(button().children[0],'멈추기');
  now=10000;await act(async()=>button().props.onClick());assert.match(text(),/정확히 10.00초/);
  now=20000;await act(async()=>button().props.onClick());now=29230;await act(async()=>button().props.onClick());assert.match(text(),/0.77초 빨랐어요/);
  await act(async()=>button().props.onClick());global.document.hidden=true;await act(async()=>listener());assert.match(text(),/도전이 초기화/);assert.equal(button().children[0],'다시 도전');
  global.document.hidden=false;now=50000;await act(async()=>button().props.onClick());now=61500;await act(async()=>button().props.onClick());assert.match(text(),/1.50초 늦었어요/);
  await act(async()=>r.unmount());assert.equal(removed,true);
 }finally{global.document=oldDoc;global.performance=oldPerf;}
});
test('waiting games switch without heart score mutation and stop spawning while timing game is selected',async()=>{
 const {AiPhotoWaiting}=loadTypeScript('components/crefans/studio/AiPhotoWaiting.tsx',css);
 const oldDoc=global.document,oldSet=global.setInterval,oldClear=global.clearInterval;let intervals=0,cleared=0,score=0,r;
 global.document={addEventListener(){},removeEventListener(){}};global.setInterval=()=>++intervals;global.clearInterval=()=>cleared++;
 try{
  await act(async()=>{r=create(React.createElement(AiPhotoWaiting,{elapsed:40,score:0,onCollect:d=>score+=d}))});
  const choice=name=>r.root.findAllByType('button').find(b=>b.children[0]===name);
  await act(async()=>choice('10초 맞추기').props.onClick());assert.equal(cleared,1);assert.equal(intervals,1);assert.equal(r.root.findAll(n=>n.props.className==='heartPlayfield').length,0);
  assert.match(JSON.stringify(r.toJSON()),/정확히/);assert.equal(score,0);
  await act(async()=>choice('하트 모으기').props.onClick());assert.equal(intervals,2);assert.equal(score,0);
  await act(async()=>r.unmount());assert.equal(cleared,2);
 }finally{global.document=oldDoc;global.setInterval=oldSet;global.clearInterval=oldClear;}
});
