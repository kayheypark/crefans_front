const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
// 2026-12-07 user decision: the publish offer has no "post" button; its only button closes the offer.
test('publish offer: single close button, no post-intent button',()=>{
 const tsx=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8');
 assert.doesNotMatch(tsx,/게시도 생각이 있어요/);
 assert.match(tsx,/<Action type="button" variant="brand" onClick=\{\(\)=>setPublishOffer\(false\)\}>알겠어요, 일단 하던거 할게요<\/Action>/);
 const offer=tsx.slice(tsx.indexOf('className={s.publishOfferActions}'),tsx.indexOf('</div>',tsx.indexOf('className={s.publishOfferActions}')));
 assert.equal((offer.match(/<Action /g)||[]).length,1,'only one button in the offer');
});
