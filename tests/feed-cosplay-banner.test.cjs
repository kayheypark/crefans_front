// 2026-11-22 user request: on the feed, the cosplay banner and 'AI 사진 편집 더 알아보기' both open the AI photo landing,
// and the banner action reads '로그인 없이 0원 체험'.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),React=require('react'),{create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const el=React.createElement;
const {GuestCosplayBanner}=loadTypeScript('components/crefans/GuestCosplayBanner.tsx',{'next/link':({href,children,...props})=>el('a',{href,...props},children),'next/image':({src})=>el('img',{src})});
const text=node=>typeof node==='string'?node:(Array.isArray(node)?node:node?.children||[]).map(text).join('');
test('banner action reads 로그인 없이 0원 체험',()=>{
 let r;act(()=>{r=create(el(GuestCosplayBanner,{href:'/x',aboutHref:'/y'}));});
 const body=text(r.toJSON());assert.match(body,/로그인 없이 0원 체험/);assert.doesNotMatch(body,/무료 체험/);
});
test('feed passes the AI photo landing to both links (not /try)',()=>{
 const src=fs.readFileSync(path.join(__dirname,'../components/crefans/SocialPages.tsx'),'utf8');
 assert.match(src,/<GuestCosplayBanner href="\/service\/landing-ai-image-generation\/christmas" aboutHref="\/service\/landing-ai-image-generation\/christmas"\/>/);
});

test('member and guest share the Christmas artwork and theme, with a member writing action',()=>{
 const render=member=>{let r;act(()=>{r=create(el(GuestCosplayBanner,{member,href:member?'/service/studio/content/new':'/service/landing-ai-image-generation/christmas'}));});return r;};
 const member=render(true),guest=render(false);
 try{
  for(const r of [member,guest])assert.equal(r.root.findByType('a').props['data-christmas'],true);
  assert.deepEqual(member.root.findAllByType('img').map(n=>n.props.src),guest.root.findAllByType('img').map(n=>n.props.src));
  assert.match(text(member.toJSON()),/작성하러 가기/);
  assert.equal(member.root.findByType('a').props.href,'/service/studio/content/new');
 }finally{act(()=>{member.unmount();guest.unmount();});}
});
