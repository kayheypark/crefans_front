// 2026-12-11 user decision: the +1 floating guide offers "쿠팡 링크 보고 이용권 1장" once a day, separate from the costume link.
const test=require('node:test'),assert=require('node:assert/strict'),React=require('react');
const {create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
const h=React.createElement;
const load=()=>loadTypeScript('components/crefans/studio/ServiceInviteDialog.tsx',{
 '@/lib/api/platform':{platformRequest:()=>new Promise(()=>{})},
 '@/lib/browser/post-share':{prepareKakaoShare:async()=>{},shareServiceToKakao:async()=>{}},
 '@/components/ui/Primitives':{Dialog:({title,children})=>h('section',{'aria-label':title},children)},
 '@/components/ui/DialogActions':{DialogActions:({children})=>h('footer',null,children)},
 '../ServiceUI':{Action:({children,...props})=>h('button',props,children)},
 './ai-photo.module.css':new Proxy({},{get:(_,k)=>String(k)}),
});
const text=node=>node.children.map(c=>typeof c==='string'?c:text(c)).join('');
test('Coupang guide link opens a sponsored Partners link with the notice and claims one credit once',async()=>{
 const sent=[];global.fetch=async(u,o)=>{sent.push(JSON.parse(o.body).where);return{ok:true};};
 const {ServiceInviteDialog}=load();let claims=0;let tree;
 act(()=>{tree=create(h(ServiceInviteDialog,{share:false,coupang:{claim:async()=>{claims++;return true;}},onClose(){},onConfirmed(){}}));});
 const link=tree.root.findByProps({'data-testid':'coupang-guide-link'});
 assert.match(link.props.href,/^https:\/\/link\.coupang\.com\/a\//);assert.equal(link.props.target,'_blank');assert.equal(link.findByType('img').props.src,'/brand/coupang-app-icon-v1.jpg');assert.match(link.props.rel,/sponsored/);
 assert.match(text(tree.root.findByType('section')),/쿠팡 파트너스 활동의 일환/);
 assert.equal(tree.root.findByType('section').props['aria-label'],'이용권 1장 받기');
 assert.equal(tree.root.findAllByType('button').filter(b=>text(b).includes('카카오톡')).length,0,'no Kakao share when the share reward is used');
 await act(async()=>{link.props.onClick();});
 assert.match(text(tree.root.findByType('section')),/이용권 1장을 받았어요!/);
 await act(async()=>{tree.root.findByProps({'data-testid':'coupang-guide-link'}).props.onClick();});
 assert.equal(claims,1,'a second click does not claim again');
 assert.deepEqual(sent,['guide','guide'],'every click is reported');
});
test('without the Coupang reward the dialog keeps only the Kakao share',()=>{
 const {ServiceInviteDialog}=load();let tree;
 act(()=>{tree=create(h(ServiceInviteDialog,{onClose(){},onConfirmed(){}}));});
 assert.equal(tree.root.findAllByProps({'data-testid':'coupang-guide-link'}).length,0);
 assert.equal(tree.root.findByType('section').props['aria-label'],'친구에게 공유하기');
});
