// 2026-12-07 user decision: a signed-out edit refused outside Korea (GUEST_REGION_BLOCKED) shows the server message and the sign-up offer.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
test('GUEST_REGION_BLOCKED opens the sign-up offer like the other guest limits',()=>{
 const src=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8');
 assert.match(src,/if\(noHearts&&\([^)]*result\.errorCode==='GUEST_REGION_BLOCKED'\)\)setSignupOffer\(true\)/);
});
