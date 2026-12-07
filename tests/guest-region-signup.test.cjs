// 2026-12-07 user decision: a signed-out edit refused outside Korea (GUEST_REGION_BLOCKED) shows the server message and the sign-up offer.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
test('GUEST_REGION_BLOCKED opens the sign-up offer like the other guest limits',()=>{
 const src=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8');
 assert.match(src,/if\(noHearts&&\([^)]*result\.errorCode==='GUEST_REGION_BLOCKED'\)\)setSignupOffer\(true\)/);
});
test('try page: GUEST_REGION_BLOCKED shows the Korea-only screen (English first) with sign-up and log-in, not the retry button',()=>{
 const model=fs.readFileSync('features/service/useGuestTrialModel.ts','utf8'),page=fs.readFileSync('components/service/GuestTrialPage.tsx','utf8');
 assert.match(model,/setErrorCode\(r\.errorCode\|\|''\)/);assert.match(model,/session,error,errorCode,/);
 const i=page.indexOf("guest.errorCode==='GUEST_REGION_BLOCKED'"),j=page.indexOf('다시 불러오기');assert.ok(i>=0&&i<j,'region screen is checked before the generic retry');
 const block=page.slice(i,j);
 for(const s of ['The guest trial is','available in Korea only','비회원 체험은 한국 전용 서비스예요','Sign up to keep using it anywhere.','회원가입하면 어디서든 이용할 수 있어요.','href="/service/signup"','href="/service/login"'])assert.ok(block.includes(s),s);
 assert.ok(block.indexOf('lang="en"')<block.indexOf('비회원 체험은'),'English title comes first');
});
