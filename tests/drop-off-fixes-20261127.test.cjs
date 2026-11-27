// 2026-11-27 이탈 분석 수정안 2·3·5의 회귀 검사.
// 2) 계속 보정(AI 결과가 편집 원본)에서 UNSAFE_INPUT이 나면 결과 사진 전용 안내와 [원본으로 돌아가기]를 준다. 원본 사진에서 난
//    UNSAFE_INPUT은 기존 안내([다른 사진 고르기])를 유지한다.
// 3) 같은 요청이 OUTPUT_MATERIAL_BLOCKED·PROVIDER_OUTPUT_BLOCKED로 2번 연속 막히면 [네](같은 요청 다시) 대신 [옵션 바꾸기]를 준다.
//    요청(프리셋·입력)을 바꾸면 다시 첫 번째로 센다.
// 5) 랜딩 프리셋 탐색기의 탭 전환·카드 선택을 고정 이벤트(kind만)로 남긴다.
const test=require('node:test');
const assert=require('node:assert/strict');
const React=require('react');
const {create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const el=React.createElement;
const styles={__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})};
const text=node=>typeof node==='string'?node:(Array.isArray(node)?node:node?.children||[]).map(text).join('');

const {AiPhotoDialog}=loadTypeScript('components/crefans/studio/AiPhotoDialog.tsx',{'next/link':({href,children,...props})=>el('a',{href,...props},children),'./ShopPage':{ShopPage:()=>el('div',null,'상점')},'./AiPhotoMask':{AiPhotoMask:props=>el('div',props),buildAiMask:async()=>new Blob(['m'],{type:'image/png'})},'./ai-photo.module.css':styles,'@/components/ui/Primitives':{Chip:({children,...props})=>el('button',props,children),Dialog:({open,children,title,onClose})=>open?el('section',{role:'dialog','aria-label':title,onClose},children):null,TextAreaField:({label,...props})=>el('textarea',{'aria-label':label,...props}),Field:({label,...props})=>el('input',{'aria-label':label,label,...props})}});

/** onEdit answers from the queue (one entry per call); every call's source id is recorded. */
async function editor(queue){
 let r,n=0;const calls=[];
 const onEdit=async input=>{calls.push(input.source.id);const next=queue.shift();if(next==='ok'){n++;return {success:true,data:{images:[{id:`a${n}`,type:'image',url:`/a${n}.png`}],remaining:9},errorMessage:null,errorCode:null};}return {success:false,data:null,errorMessage:next.message,errorCode:next.code};};
 await act(async()=>{r=create(el(AiPhotoDialog,{open:true,onClose(){},images:[{id:'p1',type:'image',url:'/p1.png'}],quota:{remaining:10,limit:10},room:9,onEdit,onAdd(){}}));});
 const click=async(name,root=r.root)=>act(async()=>{root.find(node=>node.type==='button'&&(text(node).includes(name)||String(node.props['aria-label']||'').includes(name))).props.onClick();});
 await click('여성');await click('일반 모드');
 await act(async()=>r.root.find(node=>node.type==='button'&&node.props.role==='tab'&&text(node)==='포즈').props.onClick());
 const prompt=async value=>act(async()=>r.root.findByProps({'aria-label':'커스텀 프롬프트'}).props.onChange({target:{value}}));
 const generate=async(value='밝은 조명')=>{await prompt(value);await click('만들기');await click('이 사진으로 만들기');};
 const notice=()=>r.root.findAll(node=>node.props?.role==='dialog'&&node.props['aria-label']==='AI 사진 편집 안내')[0];
 const buttons=root=>root.findAll(node=>node.type==='button').map(text);
 return {r,calls,click,generate,notice,buttons,done:()=>act(()=>r.unmount())};
}
const UNSAFE={code:'UNSAFE_INPUT',message:'안전 기준에 맞지 않는 사진이나 요청이라 만들 수 없어요.'};

test('2: UNSAFE_INPUT after 계속 보정 offers 원본으로 돌아가기, which returns to the uploaded original without generating',async()=>{
 const t=await editor(['ok',UNSAFE,'ok']);
 try{
  await t.generate();await t.click('계속 보정');
  await t.generate('조명만 바꿔줘');
  assert.deepEqual(t.calls,['p1','a1'],'the second request edited the AI result');
  const n=t.notice();assert.ok(n,'notice open');
  assert.equal(text(n.find(x=>x.type==='h3')),'AI로 만든 사진은다시 편집하지 못했어요');
  assert.deepEqual(t.buttons(n),['원본으로 돌아가기','닫기']);
  assert.equal(text(n.find(x=>x.type==='small')),'이번 시도로 기회는 차감되지 않았어요.');
  await t.click('원본으로 돌아가기',n);
  assert.equal(t.notice(),undefined,'notice closed');
  assert.equal(t.calls.length,2,'no automatic generation');
  assert.equal(t.r.root.findAll(node=>node.type==='img'&&node.props.alt==='원본 사진'&&node.props.src==='/p1.png').length,1,'the edit target is the original again');
  await t.generate();assert.deepEqual(t.calls,['p1','a1','p1'],'the next request uses the original');
 }finally{t.done();}
});

test('2 control: UNSAFE_INPUT on the uploaded original keeps the existing notice and 다른 사진 고르기',async()=>{
 const t=await editor([UNSAFE]);
 try{
  await t.generate();
  const n=t.notice();
  assert.equal(text(n.find(x=>x.type==='h3')),'이 사진으로는AI 편집을 할 수 없어요');
  assert.deepEqual(t.buttons(n),['다른 사진 고르기','닫기']);
 }finally{t.done();}
});

const MATERIAL={code:'OUTPUT_MATERIAL_BLOCKED',message:'의상 소재가 이미지 서버에서 허용되지 않을 수 있어요. 기회는 차감되지 않았어요. 다시 시도해 볼까요?'};
const PROVIDER={code:'PROVIDER_OUTPUT_BLOCKED',message:'만든 사진이 이미지 서버의 정책에 걸렸어요. 기회는 차감되지 않았어요. 다시 시도해 볼까요?'};

test('3: the same request blocked twice in a row stops offering 네 and asks to change the options',async()=>{
 const t=await editor([MATERIAL,MATERIAL]);
 try{
  await t.generate();
  assert.deepEqual(t.buttons(t.notice()),['아니요','네'],'first block still offers one retry');
  await t.click('네',t.notice());
  assert.equal(t.calls.length,2);
  const n=t.notice();assert.ok(n);
  assert.deepEqual(t.buttons(n),['닫기','옵션 바꾸기']);
  assert.match(text(n),/기회는 차감되지 않았어요\./,'server wording about the try is kept');
  assert.match(text(n),/같은 조합으로 연속해서 막혔어요/);
  assert.doesNotMatch(text(n),/다시 시도해 볼까요/,'no retry question without a retry button');
  await t.click('옵션 바꾸기',n);
  assert.equal(t.notice(),undefined);assert.equal(t.calls.length,2,'nothing resent');
  assert.ok(t.r.root.findAll(node=>node.props?.['aria-label']==='커스텀 프롬프트').length,'back on the edit screen');
 }finally{t.done();}
});

test('3: changing the request starts the count again',async()=>{
 const t=await editor([PROVIDER,PROVIDER]);
 try{
  await t.generate('밝은 조명');
  await act(async()=>t.notice().find(node=>node.type==='button'&&text(node)==='아니요').props.onClick());
  await t.generate('어두운 조명');
  assert.deepEqual(t.buttons(t.notice()),['아니요','네'],'a different request is a first block');
 }finally{t.done();}
});

test('5: landing tab changes and newly picked cards report the catalog kind only',async()=>{
 const events=[];
 const page=loadTypeScript('components/service/AiPhotoLanding.tsx',{'./ai-photo-landing.module.css':styles,'@/components/crefans/studio/ai-photo.module.css':styles,'next/link':({href,children,...props})=>el('a',{href,...props},children),'@/components/crefans/Brand':{Brand:()=>el('span',null,'crefans')},'@/components/ui/Primitives':{Dialog:({open,title,children})=>open?el('section',{'data-dialog':title},children):null},'@/components/ui/DialogActions':{DialogActions:({children})=>el('div',null,children)},'@/features/service/useFunnelStep':{useFunnelStep:()=>{}},'@/features/service/useLandingCta':{trackLandingCta(){},trackLandingBrowse:(name,kind)=>events.push([name,kind])},'@/lib/crefans/ai-photo-handoff':{saveAiPhotoHandoff(){},readAiPhotoHandoff:()=>[]},'@/lib/crefans/preset-access':{guestPresetAccess:async()=>true}});
 let tree;await act(async()=>{tree=create(el(page.default));});
 try{
  const tab=label=>tree.root.findAll(node=>node.props.role==='tab').find(node=>node.findAllByType('span').some(span=>span.props.children===label));
  await act(async()=>tab('포즈').props.onClick());
  await act(async()=>tab('포즈').props.onClick());
  assert.deepEqual(events,[['landing_tab_changed','pose']],'reopening the same tab is not a change');
  const card=()=>tree.root.find(node=>node.type==='button'&&node.props['aria-label']==='소품 어깨에 메기');
  await act(async()=>card().props.onClick());
  assert.deepEqual(events.at(-1),['landing_preset_clicked','pose']);
  await act(async()=>card().props.onClick());
  assert.equal(events.filter(([name])=>name==='landing_preset_clicked').length,1,'unselecting is not a pick');
 }finally{await act(async()=>tree.unmount());}
});

test('5: trackLandingBrowse sends only the kind to PostHog, and the events are in the event list',()=>{
 const calls=[];const {trackLandingBrowse}=loadTypeScript('features/service/useLandingCta.ts',{'@/lib/analytics/posthog':{captureEvent:(name,props)=>calls.push([name,props])}});
 trackLandingBrowse('landing_tab_changed','pose');trackLandingBrowse('landing_preset_clicked','outfit');
 assert.deepEqual(calls,[['landing_tab_changed',{kind:'pose'}],['landing_preset_clicked',{kind:'outfit'}]]);
 assert.match(require('fs').readFileSync('lib/analytics/posthog.ts','utf8'),/AnalyticsEvent=[^;]*'landing_tab_changed'\|'landing_preset_clicked'/);
});
