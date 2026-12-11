// 2026-11-30 user request: /go/<code> short inflow links redirect to a landing with campaign tags.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {loadTypeScript}=require('./load-typescript.cjs');
class NextResponse{constructor(body,init){this.status=init.status;this.headers=new Map(Object.entries(init.headers));}}
const route=loadTypeScript('app/go/[code]/route.ts',{'next/server':{NextResponse}});
const go=async(code,query='')=>route.GET(new Request('http://internal/go/'+code+query),{params:Promise.resolve({code})});
test('xmas opens the Christmas landing with the Instagram caption tags',async()=>{
 for(const code of ['xmas','XMAS']){const r=await go(code);assert.equal(r.status,302);
  assert.equal(r.headers.get('location'),'/service/landing-ai-image-generation/christmas?utm_source=instagram&utm_medium=social&utm_campaign=christmas_carousel&utm_content=caption');
  assert.equal(r.headers.get('Cache-Control'),'no-store');assert.equal(r.headers.get('X-Robots-Tag'),'noindex');}
});
test('an unknown code opens the AI photo landing untagged',async()=>{
 const r=await go('nope');assert.equal(r.status,302);assert.equal(r.headers.get('location'),'/service/landing-ai-image-generation');
});
test('utm tags on the incoming link replace the code default set and other params are kept',async()=>{
 const r=await go('xmas','?utm_source=x&utm_medium=paid_social&utm_campaign=xmas_bob_bright_20261204&twclid=abc');
 assert.equal(r.headers.get('location'),'/service/landing-ai-image-generation/christmas?utm_source=x&utm_medium=paid_social&utm_campaign=xmas_bob_bright_20261204&twclid=abc');
 const k=await go('xmas','?twclid=abc');assert.equal(k.headers.get('location'),'/service/landing-ai-image-generation/christmas?utm_source=instagram&utm_medium=social&utm_campaign=christmas_carousel&utm_content=caption&twclid=abc');
 const f=await go('nope','?utm_source=x');assert.equal(f.headers.get('location'),'/service/landing-ai-image-generation?utm_source=x');
});
