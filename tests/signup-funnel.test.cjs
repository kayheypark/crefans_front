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
test('preview does not emit; unrecognized operation never sends caller text',async()=>{
 const {f,events}=setup(false);f.step(0);f.gate(0,[]);await f.run('email_send',async()=>({success:true}));assert.equal(events.length,0);
 const live=setup();await live.f.run('user private text',async()=>({success:true}));assert.equal(live.events.length,0);
});
