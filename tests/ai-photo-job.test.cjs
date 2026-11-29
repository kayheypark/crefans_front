const test=require('node:test'),assert=require('node:assert/strict'),{loadTypeScript}=require('./load-typescript.cjs');
const {requestAiPhotoJob}=loadTypeScript('lib/api/ai-photo-job.ts',{'@/lib/api/platform':{platformRequest:()=>{throw Error('unmocked')}}});
const ok=data=>({success:true,data,errorCode:null,errorMessage:null}),fail=errorCode=>({success:false,data:null,errorCode,errorMessage:'test'});
function storage(){const map=new Map();global.sessionStorage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};return map;}
function body(){const b=new FormData();b.set('sourceId','source');return b;}
test('network failure while polling is retried as a read and never as a new generation',async()=>{
 storage();const calls=[];let gets=0,visible=0;const result={images:[{id:'m'}],remaining:1};const r=await requestAiPhotoJob('/guest/ai-photo/edit',body(),async(path,b)=>{calls.push({path,b});if(b)return ok({job:b.get('clientJobId'),status:'pending'});return ++gets===1?fail('NETWORK_ERROR'):ok({job:'j',status:'done',result});},async()=>{},async()=>{visible++;});assert.deepEqual(r.data,result);assert.equal(calls.filter(x=>x.b).length,1);assert.equal(gets,2);assert.equal(visible,2);delete global.sessionStorage;
});
test('lost acceptance retries the same client job ID, avoiding a second billable generation',async()=>{
 storage();const ids=[];let gets=0;await requestAiPhotoJob('/studio/ai-photo/edit',body(),async(path,b)=>{if(b){ids.push(b.get('clientJobId'));return fail('NETWORK_ERROR');}return ++gets===1?fail('AI_JOB_NOT_FOUND'):ok({job:'j',status:'done',result:{images:[],remaining:1}});},async()=>{},async()=>{});assert.equal(ids.length,2);assert.equal(new Set(ids).size,1);delete global.sessionStorage;
});
test('saved receipt resumes by status without POST; real generation failure reaches the caller',async()=>{
 const map=storage(),key='crefans:pending-photo:/guest/ai-photo/edit';map.set(key,JSON.stringify({job:'f1111111-1111-4111-8111-111111111111',source:'source',at:Date.now()}));let posts=0;const r=await requestAiPhotoJob('/guest/ai-photo/edit',body(),async(path,b)=>{if(b)posts++;return ok({job:'j',status:'failed',error:{code:'PROVIDER_TIMEOUT',message:'timeout'}});},async()=>{},async()=>{});assert.equal(posts,0);assert.equal(r.errorCode,'PROVIDER_TIMEOUT');assert.equal(map.size,0);delete global.sessionStorage;
});
test('background page waits for visibility before sending or polling',async()=>{
 storage();let listener;global.document={visibilityState:'hidden',addEventListener:(n,fn)=>listener=fn,removeEventListener:()=>{}};let calls=0;const task=requestAiPhotoJob('/guest/ai-photo/edit',body(),async()=>{calls++;return ok({job:'j',status:'done',result:{images:[],remaining:1}});},async()=>{});await Promise.resolve();assert.equal(calls,0);document.visibilityState='visible';listener();await task;assert.equal(calls,1);delete global.document;delete global.sessionStorage;
});

test('standard face generation polls existing edit-status and never re-posts after acceptance',async()=>{storage();const calls=[];await requestAiPhotoJob('/studio/ai-photo/face-profile/generate',body(),async(path,b)=>{calls.push(path);return b?ok({job:b.get('clientJobId'),status:'pending'}):ok({job:'j',status:'done',result:{images:[],remaining:1}});},async()=>{},async()=>{});assert.match(calls[1],/^\/studio\/ai-photo\/edit-status\?job=/);assert.equal(calls.length,2);delete global.sessionStorage;});
