const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
// 2026-11-18: funnel view steps are sent once per tab session, carry only the step name, and fail silently.
function load(storage,page={}){
 const code=ts.transpileModule(fs.readFileSync('lib/api/funnel.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,calls=[],module={exports:{}};
 new Function('module','exports','fetch','window','document',code)(module,module.exports,async(url,options)=>{calls.push({url,options});throw Error('offline');},{sessionStorage:storage,location:{hostname:'crefans.com',search:page.search||'',pathname:page.pathname||'/service/feed'}},{referrer:page.referrer||''});
 return{...module.exports,calls};
}
const memory=()=>{const map=new Map();return{getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v))};};
test('each step is posted once per tab session with only the step name',async()=>{
 const {reportFunnelStep,calls}=load(memory());
 reportFunnelStep('landing_view');reportFunnelStep('landing_view');reportFunnelStep('signup_view');await new Promise(r=>setImmediate(r));
 assert.equal(calls.length,2);assert.equal(calls[0].url,'/api/v1/telemetry/funnel');assert.deepEqual(JSON.parse(calls[0].options.body),{step:'landing_view'});assert.deepEqual(JSON.parse(calls[1].options.body),{step:'signup_view'});
 assert.equal(calls[0].options.credentials,'same-origin');
});
test('blocked storage still sends (approximate count) and never throws',async()=>{
 const {reportFunnelStep,calls}=load({getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}});
 assert.doesNotThrow(()=>{reportFunnelStep('guest_consent_view');reportFunnelStep('guest_consent_view');});await new Promise(r=>setImmediate(r));assert.equal(calls.length,2);
});
test('the landing, consent screen and live signup form report their step',()=>{
 assert.match(fs.readFileSync('components/service/AiPhotoLanding.tsx','utf8'),/useFunnelStep\('landing_view'\)/);
 assert.match(fs.readFileSync('components/service/GuestTrialPage.tsx','utf8'),/useFunnelStep\('guest_consent_view',!model\.signedIn&&!done&&guest\.session\?\.active===false\)/);
 assert.match(fs.readFileSync('components/service/ServiceRouter.tsx','utf8'),/useFunnelStep\('signup_view',!loading&&!model\.signedIn&&screen==='signup'&&id!=='complete'\)/);
});
// 2026-11-18 랜딩 방문 알림: only the external referrer host and utm_source go with landing_view; never the full URL.
test('landing_view carries only an external referrer host and a valid utm_source',async()=>{
 const first=load(memory(),{referrer:'https://m.search.naver.com/search.naver?query=secret',search:'?utm_source=insta_bio&x=1'});first.reportFunnelStep('landing_view');first.reportFunnelStep('signup_view');await new Promise(r=>setImmediate(r));
 assert.deepEqual(JSON.parse(first.calls[0].options.body),{step:'landing_view',referrerHost:'m.search.naver.com',utmSource:'insta_bio'});
 assert.deepEqual(JSON.parse(first.calls[1].options.body),{step:'signup_view'},'other steps stay step-only');
 const internal=load(memory(),{referrer:'https://crefans.com/service/x?a=b',search:'?utm_source=bad%20value!'});internal.reportFunnelStep('landing_view');await new Promise(r=>setImmediate(r));
 assert.deepEqual(JSON.parse(internal.calls[0].options.body),{step:'landing_view'},'same-site referrer and invalid utm are not sent');
 const broken=load(memory(),{referrer:'not a url'});broken.reportFunnelStep('landing_view');await new Promise(r=>setImmediate(r));
 assert.deepEqual(JSON.parse(broken.calls[0].options.body),{step:'landing_view'});
});
// 2026-11-18 당근 캠페인: utm_medium and utm_campaign go with landing_view the same way; invalid values are dropped one by one.
test('landing_view also carries valid utm_medium and utm_campaign',async()=>{
 const page=load(memory(),{search:'?utm_source=daangn&utm_medium=cpc&utm_campaign=daangn_202611&utm_term=x'});page.reportFunnelStep('landing_view');await new Promise(r=>setImmediate(r));
 assert.deepEqual(JSON.parse(page.calls[0].options.body),{step:'landing_view',utmSource:'daangn',utmMedium:'cpc',utmCampaign:'daangn_202611'});
 const ad=load(memory(),{search:'?utm_source=daangn&utm_campaign=daangn_202611&utm_content=2'});ad.reportFunnelStep('landing_view');await new Promise(r=>setImmediate(r));
 assert.deepEqual(JSON.parse(ad.calls[0].options.body),{step:'landing_view',utmSource:'daangn',utmCampaign:'daangn_202611',utmContent:'2'});
 const bad=load(memory(),{search:'?utm_source=daangn&utm_medium=c%20pc&utm_campaign='+'a'.repeat(41)});bad.reportFunnelStep('landing_view');await new Promise(r=>setImmediate(r));
 assert.deepEqual(JSON.parse(bad.calls[0].options.body),{step:'landing_view',utmSource:'daangn'});
});

// 2026-11-20 AI 사진 체험 관리 유입 경로: the tab's first page and source are kept and reused (first touch), then sent with the consent.
test('entry source: first page of the tab is remembered and reused; only host, utm_* and path',()=>{
 const storage=memory();
 const first=load(storage,{referrer:'https://www.daangn.com/ads/123?x=1',search:'?utm_source=daangn&utm_campaign=ai_photo&email=a@b.c',pathname:'/service/landing-ai-image-generation'});
 const before=Date.now(),{firstSeenAt,...entry}=first.rememberEntrySource();
 assert.deepEqual(entry,{referrerHost:'www.daangn.com',utmSource:'daangn',utmCampaign:'ai_photo',landingPath:'/service/landing-ai-image-generation'});
 // 2026-11-23 가입 시 첫 유입 utm 저장: the first page's time is kept as an ISO string with the entry.
 assert.match(firstSeenAt,/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);assert.ok(Math.abs(Date.parse(firstSeenAt)-before)<5000);
 const later=load(storage,{search:'',pathname:'/service/try'});
 assert.equal(later.rememberEntrySource().utmSource,'daangn','a later page in the same tab keeps the first entry');
 assert.equal(later.rememberEntrySource().firstSeenAt,firstSeenAt,'and its first time');
 assert.match(fs.readFileSync('features/service/useGuestTrialModel.ts','utf8'),/'\/guest\/session',\{consent:true,version:GUEST_CONSENT_VERSION,source:rememberEntrySource\(\),/);
 assert.match(fs.readFileSync('features/service/useServiceModel.ts','utf8'),/useEffect\(\(\)=>\{rememberEntrySource\(\);\},\[\]\);/);
});
// 2026-11-23 user decision (가입 시 첫 유입 utm 저장): the signup request carries the same first entry of the tab.
test('signup sends the tab first entry as source',()=>{
 assert.match(fs.readFileSync('features/service/useServiceModel.ts','utf8'),/api(<[^>]*>)?\('\/auth\/signup',\{\.\.\.input,.*referralCode:storedReferral\(\),source:signupSource\(\)\}\)/);// 2026-12-08: signupSource = the tab's first entry + the last pressed member post.
});
// 2026-12-10 user request (홈 방문 알림): home_view goes once when the tab's first page is the home feed, with the source fields.
test('home_view: first page /service/feed sends once with referrer host and utm; a tab that started elsewhere sends nothing',async()=>{
 const home=load(memory(),{pathname:'/service/feed',referrer:'https://chatgpt.com/c/abc',search:'?utm_source=chatgpt&utm_medium=cpc'});
 home.reportHomeVisit();home.reportHomeVisit();await new Promise(r=>setImmediate(r));
 assert.equal(home.calls.length,1);assert.deepEqual(JSON.parse(home.calls[0].options.body),{step:'home_view',referrerHost:'chatgpt.com',utmSource:'chatgpt',utmMedium:'cpc'});
 const storage=memory(),landing=load(storage,{pathname:'/service/landing-ai-image-generation'});landing.reportFunnelStep('landing_view');
 const later=load(storage,{pathname:'/service/feed'});later.reportHomeVisit();await new Promise(r=>setImmediate(r));
 assert.equal(later.calls.length,0,'moving to the feed inside a tab that began on the landing is not a home visit');
 assert.match(fs.readFileSync('components/crefans/SocialPages.tsx','utf8'),/useEffect\(\(\)=>\{if\(model\.mode==='live'\)reportHomeVisit\(\);\},\[model\.mode\]\);/);
});
