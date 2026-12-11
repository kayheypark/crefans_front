// 2026-12-11: OpenAI Ads measurement pixel stays off until a Pixel ID is set; with one, events carry the documented data types.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm');
const {loadTypeScript}=require('./load-typescript.cjs');
function withId(id){const file=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'oaiq-')),'openai-pixel.ts');
 fs.writeFileSync(file,fs.readFileSync('lib/analytics/openai-pixel.ts','utf8').replace('OPENAI_PIXEL_ID:string|null=null',`OPENAI_PIXEL_ID:string|null=${JSON.stringify(id)}`));return loadTypeScript(file);}
test('without a Pixel ID nothing loads and nothing is measured',()=>{
 const m=loadTypeScript('lib/analytics/openai-pixel.ts');const calls=[];global.window={oaiq:(...a)=>calls.push(a)};
 try{assert.equal(m.OPENAI_PIXEL_BASE_CODE,'');m.openaiEvent('page_viewed');m.openaiPurchase(5500,'shop-1');assert.equal(calls.length,0);}finally{delete global.window;}
});
test('base code queues init and loads the official SDK script',()=>{
 const m=withId('px_test');const inserted=[];
 const doc={createElement:()=>({}),getElementsByTagName:()=>[{parentNode:{insertBefore:el=>inserted.push(el)}}]};
 const ctx={window:{},document:doc};ctx.window=ctx;vm.runInNewContext(m.OPENAI_PIXEL_BASE_CODE,ctx);
 assert.equal(inserted[0].src,'https://bzrcdn.openai.com/sdk/oaiq.min.js');assert.equal(inserted[0].async,true);
 assert.deepEqual(JSON.parse(JSON.stringify(Array.from(ctx.oaiq.q[0]))),['init',{pixelId:'px_test'}]);
});
test('events use the documented data types; purchase is whole-won KRW with the order id as event_id, invalid amounts are dropped',()=>{
 const m=withId('px_test');const calls=[];global.window={oaiq:(...a)=>calls.push(a)};
 try{
  m.openaiEvent('page_viewed');m.openaiEvent('trial_started');m.openaiEvent('registration_completed');m.openaiPurchase(5500,'shop-abc');m.openaiPurchase(0,'shop-x');m.openaiPurchase(10.5,'shop-y');
  assert.deepEqual(JSON.parse(JSON.stringify(calls)),[['measure','page_viewed',{type:'contents'},{}],['measure','trial_started',{type:'plan_enrollment'},{}],['measure','registration_completed',{type:'customer_action'},{}],['measure','order_created',{type:'contents',amount:5500,currency:'KRW'},{event_id:'shop-abc'}]]);
 }finally{delete global.window;}
});
