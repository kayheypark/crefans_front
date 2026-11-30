// 2026-11-30 user request: /go/<code> short inflow links redirect to a landing with campaign tags.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {loadTypeScript}=require('./load-typescript.cjs');
class NextResponse{constructor(body,init){this.status=init.status;this.headers=new Map(Object.entries(init.headers));}}
const route=loadTypeScript('app/go/[code]/route.ts',{'next/server':{NextResponse}});
const go=async code=>route.GET(new Request('http://internal/go/'+code),{params:Promise.resolve({code})});
test('xmas opens the Christmas landing with the Instagram caption tags',async()=>{
 for(const code of ['xmas','XMAS']){const r=await go(code);assert.equal(r.status,302);
  assert.equal(r.headers.get('location'),'/service/landing-ai-image-generation/christmas?utm_source=instagram&utm_medium=social&utm_campaign=christmas_carousel&utm_content=caption');
  assert.equal(r.headers.get('Cache-Control'),'no-store');assert.equal(r.headers.get('X-Robots-Tag'),'noindex');}
});
test('an unknown code opens the AI photo landing untagged',async()=>{
 const r=await go('nope');assert.equal(r.status,302);assert.equal(r.headers.get('location'),'/service/landing-ai-image-generation');
});
