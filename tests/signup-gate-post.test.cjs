const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
// 2026-12-08 user decision (회원 게시물 가입 유도): signed-out visitors see a server-blurred preview of a member's post media with
// "'{작성자}'님의 게시글" and "회원가입하고 보기"; the last pressed post id goes with the signup.
function load(storage){
 const code=ts.transpileModule(fs.readFileSync('lib/api/funnel.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,module={exports:{}};
 new Function('module','exports','fetch','window','document',code)(module,module.exports,async()=>{},{sessionStorage:storage,location:{hostname:'crefans.com',search:'',pathname:'/service/feed'}},{referrer:''});
 return module.exports;
}
const memory=()=>{const map=new Map();return{getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v))};};
test('signup source carries the last pressed post id, and none before a press or when storage is blocked',()=>{
 const f=load(memory());
 assert.equal(f.signupSource().signupPostId,undefined);
 f.rememberSignupPost('11111111-1111-4111-8111-111111111111');f.rememberSignupPost('22222222-2222-4222-8222-222222222222');
 const source=f.signupSource();assert.equal(source.signupPostId,'22222222-2222-4222-8222-222222222222');assert.equal(source.landingPath,'/service/feed');
 const blocked=load({getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}});
 assert.doesNotThrow(()=>blocked.rememberSignupPost('x'));assert.equal(blocked.signupSource().signupPostId,undefined);
});
test('the gated card shows the author line and signup button, keeps no zoom, and the signup sends signupSource',()=>{
 const page=fs.readFileSync('components/crefans/SocialPages.tsx','utf8');
 const gate=page.slice(page.indexOf('if(post.signupGate)'),page.indexOf('// 2026-11-24: another creator'));
 assert.match(gate,/`'\$\{creator\?\.name\|\|'크리에이터'\}'님의 게시글`/);
 assert.match(gate,/>회원가입하고 보기<\/Link>/);
 // 2026-12-08 design (시안 A + 왼쪽 아바타, 고정 문구): lock, author avatar left of the name, fixed hint.
 assert.match(gate,/<Icon name="lock"/);assert.match(gate,/<span className=\{s\.signupGateAuthor\}><Avatar creator=\{creator\} size=\{30\}\/><strong>/);
 assert.match(gate,/<p>회원가입하면 사진과 영상을 바로 볼 수 있어요<\/p>/);
 assert.match(gate,/signupHref\(model\.basePath,path\)/);assert.match(gate,/onClick=\{\(\)=>rememberSignupPost\(post\.id\)\}/);
 assert.doesNotMatch(gate,/Zoomable|onOpen/,'a gated preview never opens the full-screen viewer');
 assert.ok(page.indexOf('if(locked)return')<page.indexOf('if(post.signupGate)'),'membership lock still wins');
 assert.match(fs.readFileSync('features/service/useServiceModel.ts','utf8'),/source:signupSource\(\)\}\);/);
});

// 2026-12-08 user request: the gated media has square corners; the signup button has a light-streak sweep that stops for reduced motion.
test('gated media corners are square and the signup button shines unless reduced motion',()=>{
 const css=fs.readFileSync('components/crefans/social.module.css','utf8');
 assert.match(css,/\.signupGate\{[^}]*border-radius:0[;}]/);assert.match(css,/\.signupGate \.postImage\{[^}]*border-radius:0[;}]/);
 assert.match(css,/\.signupGateCover \.subscribe::after\{[^}]*animation:signupShine 2\.8s/);assert.match(css,/@keyframes signupShine\{/);
 assert.match(css,/@media \(prefers-reduced-motion:reduce\)\{\.signupGateCover \.subscribe::after\{animation:none/);
});
