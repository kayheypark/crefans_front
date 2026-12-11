const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');global.IS_REACT_ACT_ENVIRONMENT=true;
const css={'./AiTimingSuccessModal':{AiTimingSuccessModal:props=>React.createElement('aside',{'data-win-modal':true,...props})},'./ai-photo.module.css':{__esModule:true,default:new Proxy({},{get:(_,k)=>String(k)})}};
const {AiPhotoTimingGame,timingResult}=loadTypeScript('components/crefans/studio/AiPhotoTimingGame.tsx',css);
test('hundredth precision exact/early/late boundaries',()=>{assert.equal(timingResult(10000).exact,true);assert.equal(timingResult(9994).exact,false);assert.equal(timingResult(9996).exact,true);assert.deepEqual(timingResult(9230),{seconds:'9.23',difference:'0.77',exact:false});assert.equal(timingResult(11000).difference,'1.00');});
test('live counter, stop, retry, background cancellation and RAF cleanup',async()=>{
 const old={doc:global.document,perf:global.performance,raf:global.requestAnimationFrame,cancel:global.cancelAnimationFrame,setTimeout:global.setTimeout,clearTimeout:global.clearTimeout};let now=0,frame,listener,r,cancelled=0,removed=false,release;const active=[],records=[],events=[];
 global.setTimeout=(fn,ms)=>{if(ms===3000){release=fn;return -1;}return old.setTimeout(fn,ms)};global.clearTimeout=id=>{if(id!==-1)old.clearTimeout(id)};
 global.performance={now:()=>now,mark(){},measure(){},clearMarks(){},clearMeasures(){}};global.requestAnimationFrame=fn=>{frame=fn;return 1};global.cancelAnimationFrame=()=>cancelled++;global.document={hidden:false,addEventListener:(n,fn)=>listener=fn,removeEventListener:(n,fn)=>removed=fn===listener};
 try{await act(async()=>r=create(React.createElement(AiPhotoTimingGame,{onActive:v=>active.push(v),onResult:v=>records.push(v),onTimingEvent:(...args)=>events.push(args)})));const button=()=>r.root.findByType('button'),text=()=>JSON.stringify(r.toJSON());
 await act(async()=>button().props.onClick());now=4560;await act(async()=>frame());assert.match(text(),/4.56/);assert.equal(r.root.findAllByType('circle').length,2);assert.ok(Math.abs(r.root.findAllByType('circle')[1].props.style.strokeDashoffset-54.4)<.001);assert.equal(active.at(-1),true);
 now=10000;await act(async()=>button().props.onClick());assert.match(text(),/정확히 10.00초/);assert.deepEqual(records,[{seconds:'10.00',difference:'0.00',exact:true}]);assert.equal(r.root.findAllByType('circle')[1].props.style.strokeDashoffset,0);assert.equal(active.at(-1),true);assert.equal(button().props.disabled,true);assert.equal(cancelled,1);await act(async()=>release());assert.equal(active.at(-1),true,'success modal holds the photo gate');await act(async()=>r.root.findByProps({'data-win-modal':true}).props.onClose());assert.equal(active.at(-1),false);
 await act(async()=>button().props.onClick());now=11000;await act(async()=>frame());assert.match(text(),/1.00/);global.document.hidden=true;await act(async()=>listener());assert.match(text(),/초기화/);assert.equal(active.at(-1),false);assert.equal(records.length,1,'interrupted round adds no completed record');assert.deepEqual(events,[['timing-start'],['timing-stop',10000],['timing-start'],['timing-cancel']],'every retry submits verified reward events');
 await act(async()=>r.unmount());assert.equal(removed,true);assert.equal(cancelled,2);
 }finally{global.document=old.doc;global.performance=old.perf;global.requestAnimationFrame=old.raf;global.cancelAnimationFrame=old.cancel;}
});
test('5 second choice defaults to timing even with heart random roll, permits selection, locks chosen game and reports active heart round',async()=>{
 const {AiPhotoWaiting}=loadTypeScript('components/crefans/studio/AiPhotoWaiting.tsx',css);const old={perf:global.performance,interval:global.setInterval,clear:global.clearInterval,random:Math.random,doc:global.document};let now=0,r;const ticks=new Map(),active=[];let id=0;
 global.performance={now:()=>now,mark(){},measure(){},clearMarks(){},clearMeasures(){}};global.setInterval=(fn,ms)=>{ticks.set(++id,{fn,ms});return id};global.clearInterval=id=>ticks.delete(id);Math.random=()=>0;global.document={addEventListener(){},removeEventListener(){}};
 try{await act(async()=>r=create(React.createElement(AiPhotoWaiting,{elapsed:0,score:0,onCollect(){},onGameActive:v=>active.push(v)})));const buttons=()=>r.root.findAllByType('button');const chosen=()=>buttons().find(b=>b.props['aria-pressed']);assert.ok(chosen().children.includes('10초 맞추기'));assert.equal(r.root.findByType('rect').props.style.strokeDashoffset,100);assert.equal(active.at(-1),true);
 await act(async()=>buttons().find(b=>b.props['aria-pressed']===false).props.onClick());now=4000;await act(async()=>[...ticks.values()].find(t=>t.ms===100).fn());assert.equal(r.root.findByType('strong').children.join(''),'1초');assert.ok(Math.abs(r.root.findByType('rect').props.style.strokeDashoffset-20)<.001);assert.equal(r.root.findByType('svg').props['aria-hidden'],'true');
 now=5001;await act(async()=>[...ticks.values()].find(t=>t.ms===100).fn());assert.equal(buttons().some(b=>'aria-pressed' in b.props),false);assert.equal(r.root.findAll(n=>n.props.className==='heartPlayfield').length,1);assert.equal(active.at(-1),true);assert.equal([...ticks.values()].some(t=>t.ms===100),false);
 await act(async()=>r.unmount());assert.equal(ticks.size,0);
 }finally{global.performance=old.perf;global.setInterval=old.interval;global.clearInterval=old.clear;Math.random=old.random;global.document=old.doc;}
});
test('photo completion waits for active round; idle, stop and cancellation release without another request',async()=>{
 const {createPhotoGameGate}=loadTypeScript('lib/crefans/ai-photo-game-gate.ts');const gate=createPhotoGameGate();await gate.wait();gate.setActive(true);let shown=false;const waiting=gate.wait().then(()=>shown=true);await Promise.resolve();assert.equal(shown,false);gate.setActive(false);await waiting;assert.equal(shown,true);gate.setActive(true);const cancelled=gate.wait();gate.cancel();await cancelled;
});
test('photo-ready keeps live button and layout slots mounted without ending the round',async()=>{
 const {AiPhotoWaiting}=loadTypeScript('components/crefans/studio/AiPhotoWaiting.tsx',css);
 const old={doc:global.document,set:global.setInterval,clear:global.clearInterval,raf:global.requestAnimationFrame,cancel:global.cancelAnimationFrame};let r;const active=[];
 global.document={addEventListener(){},removeEventListener(){}};global.setInterval=()=>1;global.clearInterval=()=>{};global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};
 const props={elapsed:25,score:0,onCollect(){},onGameActive:v=>active.push(v)};
 const topology=node=>!node||typeof node==='string'?null:{type:node.type,className:node.props.className,children:(node.children||[]).filter(n=>typeof n!=='string').map(topology)};
 try{
  await act(async()=>r=create(React.createElement(AiPhotoWaiting,{...props,generating:true})));
  await act(async()=>r.root.findAllByType('button').find(b=>b.children.includes('이 게임 시작하기')).props.onClick());
  await act(async()=>r.root.findAllByType('button').find(b=>b.children.includes('시작하기')).props.onClick());
  const button=r.root.findAllByType('button').find(b=>b.children.includes('멈추기')),before=topology(r.toJSON());assert.equal(active.at(-1),true);
  await act(async()=>r.update(React.createElement(AiPhotoWaiting,{...props,generating:false})));
  assert.equal(r.root.findAllByType('button').find(b=>b.children.includes('멈추기')),button);assert.equal(button.props.disabled,false);assert.equal(active.at(-1),true);assert.deepEqual(topology(r.toJSON()),before);
  assert.equal(r.root.findByProps({className:'waitingDots'}).props['data-generating'],false);
  assert.equal(r.root.findByProps({className:'waitingTime'}).props['data-visible'],false);assert.equal(r.root.findByProps({className:'photoReady'}).props['data-visible'],true);
  await act(async()=>button.props.onClick());assert.equal(active.at(-1),true);assert.equal(button.props.disabled,true);await act(async()=>r.unmount());assert.equal(active.at(-1),false);
 }finally{global.document=old.doc;global.setInterval=old.set;global.clearInterval=old.clear;global.requestAnimationFrame=old.raf;global.cancelAnimationFrame=old.cancel;}
});
test('record stays for 3000ms even when photo arrives during hold, and unmount clears hold timer',async()=>{
 const old={doc:global.document,perf:global.performance,timeout:global.setTimeout,clear:global.clearTimeout,raf:global.requestAnimationFrame,cancel:global.cancelAnimationFrame};let now=0,r,id=0,cleared=0;const timers=new Map(),active=[];
 global.document={addEventListener(){},removeEventListener(){}};global.performance={now:()=>now,mark(){},measure(){},clearMarks(){},clearMeasures(){}};global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};
 global.setTimeout=(fn,ms)=>{if(ms!==3000)return old.timeout(fn,ms);timers.set(++id,{fn,due:now+ms});return -id};global.clearTimeout=key=>{if(key<0){timers.delete(-key);cleared++;}else old.clear(key)};
 const props={onActive:v=>active.push(v)};const button=()=>r.root.findByType('button');async function advance(ms){now+=ms;await act(async()=>{for(const [key,t] of timers)if(t.due<=now){timers.delete(key);t.fn();}});}
 try{
  await act(async()=>r=create(React.createElement(AiPhotoTimingGame,props)));await act(async()=>button().props.onClick());now=10240;await act(async()=>button().props.onClick());assert.match(JSON.stringify(r.toJSON()),/0.24초 늦었어요/);assert.equal(active.at(-1),true);assert.equal(button().props.disabled,true);
  await advance(1500);await act(async()=>r.update(React.createElement(AiPhotoTimingGame,{...props,canStart:false})));assert.equal(active.at(-1),true);
  await advance(1499);assert.equal(active.at(-1),true);assert.match(JSON.stringify(r.toJSON()),/10.24/);await advance(1);assert.equal(active.at(-1),false);
  await act(async()=>r.update(React.createElement(AiPhotoTimingGame,props)));await act(async()=>button().props.onClick());now+=10000;await act(async()=>button().props.onClick());assert.equal(timers.size,1);await act(async()=>r.unmount());assert.equal(timers.size,0);assert.ok(cleared>=2);
 }finally{global.document=old.doc;global.performance=old.perf;global.setTimeout=old.timeout;global.clearTimeout=old.clear;global.requestAnimationFrame=old.raf;global.cancelAnimationFrame=old.cancel;}
});
test('second round exact opens success modal, claim failure retries and double tap pays once; gate waits for acknowledgement',async()=>{
 const old={doc:global.document,perf:global.performance,raf:global.requestAnimationFrame,cancel:global.cancelAnimationFrame,set:global.setTimeout,clear:global.clearTimeout};let now=0,r,release,resolve,claims=0;const events=[],active=[];
 global.performance={now:()=>now,mark(){},measure(){},clearMarks(){},clearMeasures(){}};global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};global.document={addEventListener(){},removeEventListener(){}};global.setTimeout=(fn,ms)=>{if(ms===3000){release=fn;return -1;}return old.set(fn,ms);};global.clearTimeout=id=>{if(id!==-1)old.clear(id);};
 const props={onTimingEvent:(...event)=>events.push(event),onActive:value=>active.push(value),onClaimTiming:async()=>{claims++;if(claims===1)throw Error('일시 오류, 다시 눌러 주세요');return new Promise(r=>resolve=r);}};
 try{await act(async()=>r=create(React.createElement(AiPhotoTimingGame,props)));const click=()=>r.root.findByType('button').props.onClick(),modal=()=>r.root.findByProps({'data-win-modal':true});await act(async()=>click());now=9910;await act(async()=>click());await act(async()=>release());await act(async()=>click());now+=10000;await act(async()=>click());assert.equal(modal().props.ready,false);await act(async()=>release());assert.equal(active.at(-1),true);await act(async()=>r.update(React.createElement(AiPhotoTimingGame,{...props,canStart:false})));await act(async()=>modal().props.onClaim());assert.match(modal().props.error,/다시 눌러/);await act(async()=>{modal().props.onClaim();modal().props.onClaim();});assert.equal(claims,2,'second synchronous tap does not add a claim');await act(async()=>resolve({awarded:5,capped:false,exact:true,status:'stopped'}));assert.equal(modal().props.receipt.awarded,5);assert.equal(active.at(-1),true);await act(async()=>modal().props.onClose());assert.equal(active.at(-1),false);assert.deepEqual(events,[['timing-start'],['timing-stop',9910],['timing-start'],['timing-stop',10000]]);await act(async()=>r.unmount());
 }finally{Object.assign(global,{document:old.doc,performance:old.perf,requestAnimationFrame:old.raf,cancelAnimationFrame:old.cancel,setTimeout:old.set,clearTimeout:old.clear});}
});
