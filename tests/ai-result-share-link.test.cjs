// 2026-11-19 user request: short AI result share link (/s). 2026-11-20 user decision: the share reward is paid at the first share
// (share sheet finished or link copied), so links carry no code and visits pay nothing.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const React=require('react');
const {create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
const styles=new Proxy({},{get:(_,key)=>String(key)});

test('/s and old /s/<code> links redirect (302, noindex) to the landing with share tags and no code',async()=>{
 const nextServer={NextResponse:class{constructor(body,init){this.status=init.status;this.headers=new Map(Object.entries(init.headers));}}};
 const route=loadTypeScript('app/s/[[...code]]/route.ts',{'next/server':nextServer});
 const r=await route.GET();assert.equal(r.status,302);assert.equal(r.headers.get('X-Robots-Tag'),'noindex');
 assert.equal(r.headers.get('location'),'/service/landing-ai-image-generation?utm_source=crefans_share&utm_medium=share&utm_campaign=ai_photo&utm_content=result');
 assert.equal(fs.existsSync('lib/api/ai-result-share.ts'),false,'no share token or visit report code is left');
 assert.doesNotMatch(fs.readFileSync('features/service/useFunnelStep.ts','utf8'),/ShareVisit/);
});

test('the guest model pays the share reward through share-done and refreshes the session',async()=>{
 const sent=[];let state=null;
 const mocks={react:{useState:init=>[init,next=>{state=next;}],useCallback:fn=>fn,useEffect:()=>{}},
  '@/lib/api/platform':{platformRequest:async(path,body)=>{sent.push([path,body]);return path==='/guest/ai-photo/share-done'?{success:true,data:{granted:true}}:{success:true,data:{active:true,shareRewardClaimed:true}};}},
  '@/lib/design/image-upload':{imageUploadMaxBytes:1,imageUploadMaxLabel:'1B'},'@/lib/design/image-optimize':{optimizeImage:async f=>f},
  './useStudioModel':{aiPhotoEditBody:x=>x},'@/lib/analytics/posthog':{aiProps:()=>({}),captureEvent(){},setReplayUnmasked(){}},'@/lib/api/share-report':{reportShare(){}}};
 const guest=loadTypeScript('features/service/useGuestTrialModel.ts',mocks).useGuestTrialModel(false);
 assert.equal(await guest.shareDone('m1'),true);
 assert.deepEqual(sent,[['/guest/ai-photo/share-done',{mediaId:'m1'}],['/guest/session',undefined]]);assert.equal(state.shareRewardClaimed,true);
});

test('result link mode shares the selected result URL and never falls back to the landing on failure',async()=>{
 const {AiResultShare}=loadTypeScript('components/crefans/studio/AiResultShare.tsx',{'./ai-photo.module.css':{__esModule:true,default:styles},'@/components/ui/Primitives':{Dialog:({children})=>React.createElement('section',null,children)}});
 const url='https://example.test/r/'+'a'.repeat(32),copied=[],reports=[];
 Object.defineProperty(global,'navigator',{value:{clipboard:{writeText:async text=>copied.push(text)}},configurable:true});
 const props={item:{id:'result',url:'/private'},eligible:false,prepare:()=>{throw Error('link sharing must not fetch a file');},onReport:r=>reports.push(r),onClose(){}};
 let tree;
 try{
  await act(async()=>{tree=create(React.createElement(AiResultShare,{...props,createLink:async()=>({url,friendSharing:true,sharesLeft:10})}));});
  const share=()=>tree.root.findAllByType('button').find(b=>b.props.children==='결과 링크 공유');
  await act(async()=>share().props.onClick());
  assert.deepEqual(copied,[url]);assert.equal(reports[0].method,'copy');
  const shared=[];navigator.share=async payload=>shared.push(payload);
  await act(async()=>share().props.onClick());assert.deepEqual(shared,[{url,title:'나 이런 옷도 잘 어울려? 👀'}]);
  await act(async()=>tree.unmount());
  await act(async()=>{tree=create(React.createElement(AiResultShare,{...props,createLink:async()=>{throw Error('공유할 수 없는 결과예요.');}}));});
  assert.equal(share().props.disabled,true);assert.match(JSON.stringify(tree.toJSON()),/공유할 수 없는 결과/);
 }finally{if(tree)await act(async()=>tree.unmount());delete global.navigator;}
});

test('share incentive shows one ticket in both the bubble and the terms',async()=>{const {AiResultShare}=loadTypeScript('components/crefans/studio/AiResultShare.tsx',{'./ai-photo.module.css':{__esModule:true,default:styles},'./ReplaySafePhoto':{ReplaySafePhoto:props=>React.createElement('img',props)},'@/components/ui/Primitives':{Dialog:({children})=>React.createElement('section',null,children)},'@/lib/api/share-report':{reportShare(){}}});let tree;try{await act(async()=>{tree=create(React.createElement(AiResultShare,{item:{id:'result',url:'/synthetic',type:'image'},eligible:true,createLink:async()=>({url:'/r/synthetic',friendSharing:false,sharesLeft:10}),onClose(){},onReport(){}}));});const text=JSON.stringify(tree.toJSON());assert.match(text,/공유하고 이용권 1장 받기/);assert.match(text,/이용권 1장을 바로 받을/);assert.doesNotMatch(text,/이용권 3장/);}finally{if(tree)await act(async()=>tree.unmount());}});
