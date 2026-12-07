// 2026-12-07 user decision: a signed-out edit refused outside Korea (GUEST_REGION_BLOCKED) shows the server message and the sign-up offer.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
test('GUEST_REGION_BLOCKED opens the sign-up offer like the other guest limits',()=>{
 const src=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8');
 assert.match(src,/if\(noHearts&&\([^)]*result\.errorCode==='GUEST_REGION_BLOCKED'\)\)setSignupOffer\(true\)/);
});
test('try page: GUEST_REGION_BLOCKED shows a generic network notice (region not revealed) with retry and sign-up',()=>{
 const model=fs.readFileSync('features/service/useGuestTrialModel.ts','utf8'),page=fs.readFileSync('components/service/GuestTrialPage.tsx','utf8');
 assert.match(model,/setErrorCode\(r\.errorCode\|\|''\)/);assert.match(model,/session,error,errorCode,/);
 const i=page.indexOf("guest.errorCode==='GUEST_REGION_BLOCKED'"),j=page.indexOf('다시 불러오기');assert.ok(i>=0&&i<j,'region screen is checked before the generic retry');
 const block=page.slice(i,j);
 for(const s of ['네트워크 연결이 원활하지 않아요','연결 상태를 확인하고 다시 시도해 주세요.','onClick={()=>void guest.refresh()}','href="/service/signup"'])assert.ok(block.includes(s),s);
 assert.ok(!/Korea|한국/.test(block),'the screen does not mention the region rule');assert.ok(!/[A-Za-z]{3,}<|lang="en"/.test(block),'Korean only');
});
