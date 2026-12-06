const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
// 2026-12-06 share analytics: /r visit is counted for the link; the first AI generation and a signup in the same browser
// (within 30 days) are credited once each; finished share-button reports carry the link code.
function load(){
 const calls=[],store=new Map(),window={localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v))}};
 const fetchImpl=async(url,o)=>{calls.push({url,body:JSON.parse(o.body),keepalive:o.keepalive});};
 const code=ts.transpileModule(fs.readFileSync('lib/api/share-ref.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,module={exports:{}};
 new Function('module','exports','fetch','window',code)(module,module.exports,fetchImpl,window);return {...module.exports,calls,store};
}
const A='a'.repeat(32),B='b'.repeat(32);
test('visit posts once per page view; conversions only with a remembered link, once per kind',()=>{
 const m=load();
 m.reportShareConversion('signup');assert.equal(m.calls.length,0,'no link visited, nothing sent');
 m.reportShareVisit('not-a-code');assert.equal(m.calls.length,0);
 m.reportShareVisit(A);assert.deepEqual(m.calls[0],{url:`/api/v1/media/result-shares/${A}/events`,body:{kind:'visit'},keepalive:true});
 m.reportShareConversion('trial');m.reportShareConversion('trial');m.reportShareConversion('signup');
 assert.deepEqual(m.calls.slice(1).map(c=>[c.url.split('/')[5],c.body.kind]),[[A,'trial'],[A,'signup']]);
 m.reportShareVisit(B);m.reportShareConversion('trial');assert.deepEqual(m.calls.slice(-1).map(c=>[c.url.split('/')[5],c.body.kind]),[[B,'trial']],'a newer link takes over');
});
test('a link remembered more than 30 days ago is not credited',()=>{
 const m=load();m.store.set('crefans-share-ref',JSON.stringify({code:A,at:Date.now()-31*86400000,sent:[]}));
 m.reportShareConversion('signup');assert.equal(m.calls.length,0);
});
test('wiring: /r page, trial on guest and member generation success, signup on success, share reports carry the code',()=>{
 const page=fs.readFileSync('app/r/[code]/shared-result.tsx','utf8'),route=fs.readFileSync('app/r/[code]/page.tsx','utf8');
 assert.match(page,/useEffect\(\(\)=>\{reportShareVisit\(code\);\},\[code\]\);/);assert.match(route,/<SharedResult code=\{code\}/);
 assert.match(fs.readFileSync('features/service/useGuestTrialModel.ts','utf8'),/if\(result\.success\)\{reportShareConversion\('trial'\);/);
 assert.match(fs.readFileSync('features/service/useStudioModel.ts','utf8'),/if\(result\.success\)\{reportShareConversion\('trial'\);/);
 assert.match(fs.readFileSync('components/crefans/AccountPages.tsx','utf8'),/funnel\.current!\.run\('create_account'[^\n]*,\(\)=>\{reportShareConversion\('signup'\);/);
 const share=fs.readFileSync('components/crefans/studio/AiResultShare.tsx','utf8');
 assert.match(share,/const report=\(r:Extract<ShareReport,\{where:'ai_result'\}>\)=>callbacks\.current\.onReport\(shareCode\?\{\.\.\.r,code:shareCode\}:r\);/);
 assert.doesNotMatch(share,/[^.]onReport\(\{where/,'every result-sheet report goes through report()');
});
