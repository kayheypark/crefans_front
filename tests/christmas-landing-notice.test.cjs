// 2026-11-30 user request: the footer 'AI 사진 편집' link opens the Christmas landing, and the former trial landing
// shows a notice and then moves to the Christmas landing with the same query.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),React=require('react'),{create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const XMAS='/service/landing-ai-image-generation/christmas';
test('footer link points at the Christmas landing',()=>{
 assert.match(fs.readFileSync('components/crefans/ServiceLinks.tsx','utf8'),/\{path:'\/service\/landing-ai-image-generation\/christmas',label:'AI 사진 편집'\}/);
});
test('former landing renders the notice instead of the landing',()=>{
 const src=fs.readFileSync('app/service/landing-ai-image-generation/page.tsx','utf8');
 assert.match(src,/<ChristmasLandingNotice\/>/);assert.doesNotMatch(src,/<AiPhotoLanding/);
});
test('notice shows a message, then replaces the location keeping the query',()=>{
 const timers=[],replaced=[];
 global.window={location:{search:'?utm_source=daangn&utm_content=a',replace:u=>replaced.push(u)},setTimeout:(f,ms)=>{timers.push({f,ms});return timers.length;},clearTimeout:()=>{}};
 try{
  const {default:Notice}=loadTypeScript('components/service/ChristmasLandingNotice.tsx');
  let r;act(()=>{r=create(React.createElement(Notice));});
  const json=JSON.stringify(r.toJSON());
  assert.match(json,/크리스마스 테마로 바뀌었어요/);
  assert.equal(r.root.findByType('a').props.href,XMAS+'?utm_source=daangn&utm_content=a');
  assert.equal(replaced.length,0);assert.equal(timers.length,1);assert.ok(timers[0].ms>=1500&&timers[0].ms<=4000);
  timers[0].f();assert.deepEqual(replaced,[XMAS+'?utm_source=daangn&utm_content=a']);
  act(()=>r.unmount());
 }finally{delete global.window;}
});
