// 2026-12-08 user request (익명 질문함): profile '질문' tab sends anonymous questions and lists answered ones; studio inbox answers/deletes.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
const ui=read('components/crefans/CreatorQuestions.tsx'),page=read('components/crefans/CreatorPages.tsx'),shell=read('components/crefans/studio/StudioShell.tsx'),router=read('components/service/StudioRouter.tsx'),route=read('app/service/studio/[[...screen]]/page.tsx');
test('profile has a 질문 tab (not in the mock preview) that renders the question box',()=>{
 assert.match(page,/model\.mode==='mock'\?\[\]:\[\['질문',null\]/);
 assert.match(page,/tab==='질문'\?<ProfileQuestions creatorId=\{creator\.id\}/);
});
test('profile sends only the question text and lists the public answered page',()=>{
 assert.match(ui,/platformRequest<\{ok:boolean\}>\(`\/creators\/\$\{encodeURIComponent\(creatorId\)\}\/questions`,\{body:text\}\)/);
 assert.match(ui,/useQuestionPages\(`\/creators\/\$\{encodeURIComponent\(creatorId\)\}\/questions`\)/);
 assert.match(ui,/누가 보냈는지 크리에이터에게 알려지지 않아요/);
});
test('studio menu and router open the inbox; answer and delete hit the studio API',()=>{
 assert.match(shell,/\{label:'익명 질문',path:'questions'\}/);
 assert.match(route,/comments:'댓글',questions:'익명 질문',/,'the studio page allows /studio/questions (404 otherwise)');
 assert.match(router,/screen==='questions'\?<StudioQuestionsPage basePath=\{basePath\}\/>/);
 assert.match(ui,/`\/studio\/questions\/\$\{item\.id\}\/answer`,\{answer:text\}/);
 assert.match(ui,/`\/studio\/questions\/\$\{item\.id\}`,undefined,'DELETE'/);
});
