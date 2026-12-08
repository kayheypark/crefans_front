// 2026-12-09 user request: 알림센터의 새 게시물 알림에 그 회원의 활동명(닉네임)을 텍스트로 보여 준다.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const page=fs.readFileSync('components/crefans/SocialPages.tsx','utf8');
test('new-post notices name the poster; other notices keep their stored text',()=>{
 assert.match(page,/const creator=data\.creators\.find\(creator=>creator\.id===item\.creatorId\)/);
 assert.match(page,/<MarqueeText text=\{creator&&item\.type==='새 게시물'\?`\$\{creator\.name\}님이 새 게시물을 발행했어요\.`:item\.text\}\/>/);
});
