// 2026-11-28 이탈 분석 수정안 2의 회귀 검사.
// 만들기(이 사진으로 만들기)를 연속으로 눌러도 생성 요청(onEdit)은 한 번만 나간다. 예전에는 busy가 상태값이라
// onReview.status()를 기다리는 동안(그리고 같은 렌더 안의 두 번째 탭에서) false여서 요청이 두 번 나가고 이용권이 두 번 차감될 수 있었다.
// 진행 중 표시는 성공·실패 뒤 모두 풀려서 다음 만들기는 정상으로 나간다.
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

/** Every onReview.status() call waits until release() (all pending calls are released), so 만들기 can be tapped again meanwhile. */
async function editor(queue){
 let r,n=0;const calls=[],waiting=[];
 const onEdit=async input=>{calls.push(input.source.id);const next=queue.shift();if(next==='ok'){n++;return {success:true,data:{images:[{id:`a${n}`,type:'image',url:`/a${n}.png`}],remaining:9},errorMessage:null,errorCode:null};}return {success:false,data:null,errorMessage:next.message,errorCode:next.code};};
 const onReview={status:()=>new Promise(resolve=>{waiting.push(()=>resolve({success:true,data:{eligible:false},errorMessage:null,errorCode:null}));}),submit:async()=>({success:true,data:{},errorMessage:null,errorCode:null})};
 await act(async()=>{r=create(el(AiPhotoDialog,{open:true,onClose(){},images:[{id:'p1',type:'image',url:'/p1.png'}],quota:{remaining:10,limit:10},room:9,onEdit,onReview,onAdd(){}}));});
 const find=name=>r.root.find(node=>node.type==='button'&&(text(node).includes(name)||String(node.props['aria-label']||'').includes(name)));
 const click=async name=>act(async()=>{find(name).props.onClick();});
 await click('여성');await click('일반 모드');
 await act(async()=>r.root.find(node=>node.type==='button'&&node.props.role==='tab'&&text(node)==='포즈').props.onClick());
 await act(async()=>r.root.findByProps({'aria-label':'커스텀 프롬프트'}).props.onChange({target:{value:'밝은 조명'}}));
 /** Opens the source confirm and returns its 이 사진으로 만들기 handler (captured once, as a fast double tap would hit it). */
 const confirmHandler=async()=>{await click('만들기');return find('이 사진으로 만들기').props.onClick;};
 return {r,calls,click,confirmHandler,release:()=>act(async()=>{for(const next of waiting.splice(0))next();}),done:()=>act(()=>r.unmount())};
}

test('2: tapping 이 사진으로 만들기 twice while the review status is pending sends one generation request',async()=>{
 const t=await editor(['ok','ok']);
 try{
  const go=await t.confirmHandler();
  await act(async()=>{go();go();});
  await t.release();
  assert.equal(t.calls.length,1,'only one onEdit call for a double tap');
  // The lock is released after success: the next 만들기 goes out normally.
  await t.click('계속 보정');
  await act(async()=>t.r.root.findByProps({'aria-label':'커스텀 프롬프트'}).props.onChange({target:{value:'조명만 바꿔줘'}}));
  const again=await t.confirmHandler();
  await act(async()=>{again();});
  await t.release();
  assert.equal(t.calls.length,2,'a later generation is not blocked');
 }finally{t.done();}
});

test('2 control: after a failed generation the lock is released and the next 만들기 sends a request',async()=>{
 const t=await editor([{code:'UNSAFE_OUTPUT',message:'만든 사진이 안전 기준에 맞지 않았어요.'},'ok']);
 try{
  const go=await t.confirmHandler();
  await act(async()=>{go();});
  await t.release();
  assert.equal(t.calls.length,1);
  const notice=t.r.root.findAll(node=>node.props?.role==='dialog'&&node.props['aria-label']==='AI 사진 편집 안내')[0];
  if(notice){const close=notice.findAll(node=>node.type==='button').find(node=>['확인','닫기','아니요'].includes(text(node)));if(close)await act(async()=>{close.props.onClick();});}
  const again=await t.confirmHandler();
  await act(async()=>{again();});
  await t.release();
  assert.equal(t.calls.length,2,'the failed run did not leave 만들기 locked');
 }finally{t.done();}
});
