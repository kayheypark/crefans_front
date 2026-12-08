// Existing /studio/questions route now opens the public anonymous chat; legacy API remains private.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
test('profile chat tab excludes mock previews and studio chat route remains reachable',()=>{
 const page=read('components/crefans/CreatorPages.tsx'),shell=read('components/crefans/studio/StudioShell.tsx'),router=read('components/service/StudioRouter.tsx'),route=read('app/service/studio/[[...screen]]/page.tsx');
 assert.ok(page.includes("useChatAvailability(model.mode==='mock'?undefined:id)"));assert.ok(page.includes("chatAvailable?[['채팅',null]"));
 assert.match(page,/tab==='채팅'&&chatAvailable\?<ProfileQuestions creatorId=\{creator\.id\}/);
 assert.match(shell,/\{label:'익명 채팅',path:'questions'\}/);
 assert.match(route,/questions:'익명 채팅'/);
 assert.match(router,/screen==='questions'\?<StudioQuestionsPage basePath=\{basePath\}\/>/);
});
