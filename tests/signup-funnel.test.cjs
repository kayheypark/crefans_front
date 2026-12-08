const test=require('node:test'),assert=require('node:assert/strict');
const {loadTypeScript}=require('./load-typescript.cjs');
const {createSignupFunnel}=loadTypeScript('lib/analytics/signup-funnel.ts');
function setup(enabled=true){const events=[];let time=0;return {events,advance:ms=>time+=ms,f:createSignupFunnel(enabled,(name,props)=>events.push({name,props}),()=>time)};}
test('records forward/back steps and deduplicates gate states, rejects arbitrary blocker text',()=>{
 const {f,events}=setup();f.step(0);f.gate(0,['email_unverified','private@email.invalid']);f.gate(0,['email_unverified']);f.gate(0,[]);f.step(1);f.step(0);f.gate(99,['email_unverified']);
 assert.deepEqual(events.map(e=>e.name),['signup_step_viewed','signup_gate_observed','signup_gate_observed','signup_step_viewed','signup_step_viewed']);assert.deepEqual(events[1].props.blockers,['email_unverified']);assert.ok(!JSON.stringify(events).includes('@'));
});
test('retries keep attempt outcomes and latency buckets without payload, unknown provider errors scrubbed',async()=>{
 const {f,events,advance}=setup();const result={success:false,errorCode:'email=private@email.invalid',errorMessage:'secret code 123456'};
 assert.equal(await f.run('email_verify',async()=>{advance(5001);return result}),result);
 await f.run('email_verify',async()=>({success:true,data:{proof:'secret'}}));
 assert.deepEqual(events.map(e=>e.name),['signup_operation_started','signup_operation_failed','signup_operation_started','signup_operation_succeeded']);assert.equal(events[1].props.reason,'request_failed');assert.equal(events[1].props.duration_bucket,'5_15s');assert.doesNotMatch(JSON.stringify(events),/private|secret|123456|proof/);
});
test('transport errors rethrow unchanged and analytics failures cannot break signup',async()=>{
 const {f,events}=setup();const error=Error('sensitive');await assert.rejects(f.run('create_account',async()=>{throw error}),e=>e===error);assert.equal(events[1].props.reason,'transport_or_unexpected');assert.ok(!JSON.stringify(events).includes('sensitive'));
 const broken=createSignupFunnel(true,()=>{throw Error('analytics')});assert.deepEqual(await broken.run('create_account',async()=>({success:true})),{success:true});
});
// 2026-12-08 이탈 분석: identity failures were all 'request_failed'; each known identity code now maps to its own fixed category.
test('identity_verify failures keep a fixed per-cause reason instead of request_failed',async()=>{
 const {f,events}=setup();
 const cases=[['POPUP_BLOCKED','popup_blocked'],['IDENTITY_INCOMPLETE','identity_incomplete'],['IDENTITY_FAILED','identity_failed'],['IDENTITY_PROVIDER_UNAVAILABLE','identity_failed'],['NETWORK_ERROR','request_failed']];
 for(const [code] of cases)await f.run('identity_verify',async()=>({success:false,errorCode:code,errorMessage:'본인인증 팝업을 허용해주세요.'}));
 const reasons=events.filter(e=>e.name==='signup_operation_failed').map(e=>e.props.reason);
 assert.deepEqual(reasons,cases.map(([,reason])=>reason));
 assert.doesNotMatch(JSON.stringify(events),/팝업|POPUP_BLOCKED|IDENTITY_/,'raw codes/messages never leave the page');
});
test('preview does not emit; unrecognized operation never sends caller text',async()=>{
 const {f,events}=setup(false);f.step(0);f.gate(0,[]);await f.run('email_send',async()=>({success:true}));assert.equal(events.length,0);
 const live=setup();await live.f.run('user private text',async()=>({success:true}));assert.equal(live.events.length,0);
});
