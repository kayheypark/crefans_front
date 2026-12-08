// 2026-11-23 이탈 분석 수정안 1의 회귀 검사.
// 비회원 체험에서 같은 네트워크 한도(GUEST_IP_LIMIT)나 하루 전체 체험 마감(GUEST_DAILY_CLOSED)에 걸리면 서버 문구는
// "회원가입하면 계속 이용할 수 있어요"인데, 화면에는 '확인' 버튼만 있어 가입으로 갈 길이 없었다(01a20312).
// 이제 체험 이용권 소진(GUEST_AI_LIMIT)과 같이 오류 안내에 회원가입 링크를 함께 보여 주고, 생성 요청을 다시 보내지 않는다.
const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const el=React.createElement;
const text=node=>typeof node==='string'?node:(Array.isArray(node)?node:node?.children||[]).map(text).join('');
const {AiPhotoDialog}=loadTypeScript('components/crefans/studio/AiPhotoDialog.tsx',{'next/link':({href,children,...props})=>el('a',{href,...props},children),'./ShopPage':{ShopPage:()=>el('div',null,'상점')},'./AiPhotoMask':{AiPhotoMask:props=>el('div',{'data-mask-editor':true,...props}),buildAiMask:async()=>new Blob(['m'],{type:'image/png'})},'./ai-photo.module.css':{__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})},'@/components/ui/Primitives':{Chip:({children,...props})=>el('button',props,children),Dialog:({open,children,title,onClose})=>open?el('section',{role:'dialog','aria-label':title,onClose},children):null,TextAreaField:({label,...props})=>el('textarea',{'aria-label':label,...props}),Field:({label,...props})=>el('input',{'aria-label':label,label,...props})}});

async function failWith(errorCode,{noHearts=true}={}){
 const bonus=errorCode==='GUEST_CLOSURE_SIGNUP_BONUS'||errorCode==='GUEST_HOURLY_SIGNUP_BONUS';
 const message=bonus?'기본 10장 + 가입보상 7장':errorCode==='GUEST_HOURLY_CLOSED'?'이번 시간 비회원 체험이 마감됐어요. 15:00에 다시 열려요. 회원가입하면 바로 이어서 만들 수 있어요.':errorCode==='GUEST_IP_HOURLY_LIMIT'?'이 네트워크에서는 이번 시간 체험 횟수를 모두 썼어요. 15:00에 다시 이용할 수 있어요. 회원가입하면 바로 이어서 만들 수 있어요.':'이 네트워크에서는 오늘 체험 횟수를 모두 썼어요. 회원가입하면 계속 이용할 수 있어요.';
 let edits=0,r;
 const onEdit=async()=>{edits++;return{success:false,data:null,errorMessage:message,errorCode};};
 await act(async()=>{r=create(el(AiPhotoDialog,{open:true,onClose(){},images:[{id:'p1',type:'image',url:'/p1.png'}],quota:{remaining:5,limit:10},room:9,onEdit,onAdd(){},noHearts}));});
 const click=async name=>act(async()=>{r.root.find(n=>n.type==='button'&&(text(n).includes(name)||String(n.props['aria-label']||'').includes(name))).props.onClick();});
 await click('여성');await click('만들기');await click('이 사진으로 만들기');
 const notice=r.root.find(n=>n.props?.role==='dialog'&&n.props['aria-label']===(bonus?'비회원 체험 마감':'AI 사진 편집 안내'));
 const signup=notice.findAll(n=>n.type==='a'&&text(n)==='회원가입');
 return {r,edits,notice,signup};
}

for(const code of['GUEST_IP_LIMIT','GUEST_DAILY_CLOSED','GUEST_HOURLY_CLOSED','GUEST_IP_HOURLY_LIMIT'])test(`guest trial: ${code} shows the server message with a signup link and sends no further request`,async()=>{
 const {r,edits,notice,signup}=await failWith(code);
 try{
  assert.match(text(notice),/회원가입하면 (계속 이용|바로 이어서)/,'the server message is shown');
  assert.equal(signup.length,1,'a signup link is offered next to the message');
  assert.match(String(signup[0].props.href),/signup/);
  assert.equal(notice.findAll(n=>n.type==='button'&&text(n)==='확인').length,0,'not the plain confirm-only notice');
  assert.equal(notice.findAll(n=>n.type==='button'&&text(n)==='네').length,0,'no retry offer for a limit');
  assert.equal(edits,1,'no extra generation request was sent');
 }finally{await act(async()=>r.unmount());}
});

test('member editor: GUEST_IP_LIMIT never appears there, and a member error keeps the plain notice without signup',async()=>{
 const {r,signup,notice}=await failWith('GUEST_IP_LIMIT',{noHearts:false});
 try{
  assert.equal(signup.length,0,'members are not asked to sign up');
  assert.equal(notice.findAll(n=>n.type==='button'&&text(n)==='확인').length,1);
 }finally{await act(async()=>r.unmount());}
});

test('server-confirmed closure bonus shows the reward bubble and one resume signup CTA',async()=>{
 const {r,edits,notice}=await failWith('GUEST_CLOSURE_SIGNUP_BONUS');
 try{
  assert.match(text(notice),/지금 당신에게만 보이는 혜택기본 10장 \+ 가입보상 7장/);
  assert.equal(notice.findAll(n=>n.type==='a').length,1);
  const cta=notice.find(n=>n.type==='a'&&text(n)==='10초 가입하고 이어서 만들기');
  assert.match(cta.props.href,/signup/);
  assert.equal(edits,1);
 }finally{await act(async()=>r.unmount());}
});

// 2026-12-08 user decision: the hourly close offers the same signup bonus and names the next o'clock (KST) instead of 09:00.
test('hourly closure bonus says this hour closed, names the next KST hour and keeps the resume CTA',async()=>{
 const realNow=Date.now;Date.now=()=>Date.parse('2026-12-08T14:20:00+09:00');
 let opened;
 try{
  opened=await failWith('GUEST_HOURLY_SIGNUP_BONUS');
  const t=text(opened.notice);
  assert.match(t,/이번 시간 무료 체험이 마감됐어요/);assert.match(t,/무료 체험은 15:00에 다시 열려요/);assert.doesNotMatch(t,/오전 9시/);
  assert.match(t,/기본 10장 \+ 가입보상 7장/);
  assert.match(opened.notice.find(n=>n.type==='a'&&text(n)==='10초 가입하고 이어서 만들기').props.href,/signup/);
  assert.equal(opened.edits,1);
 }finally{Date.now=realNow;if(opened)await act(async()=>opened.r.unmount());}
 const daily=await failWith('GUEST_CLOSURE_SIGNUP_BONUS');
 try{assert.match(text(daily.notice),/오늘 무료 체험이 마감됐어요/);assert.match(text(daily.notice),/오전 9시/);}finally{await act(async()=>daily.r.unmount());}
});

test('after an hourly close the guest draft is kept for signup and reopens with the same prompt',async()=>{
 const storage=new Map();global.sessionStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 const {readSignupEdit,bindSignupEdit}=loadTypeScript('lib/crefans/signup-photo-edit.ts');
 let edits=0,r;
 const props={open:true,onClose(){},images:[{id:'p1',type:'image',url:'/p1.png'}],quota:{remaining:5,limit:10},room:9,onAdd(){}};
 const click=async name=>act(async()=>{r.root.find(n=>n.type==='button'&&(text(n).includes(name)||String(n.props['aria-label']||'').includes(name))).props.onClick();});
 try{
  await act(async()=>{r=create(el(AiPhotoDialog,{...props,noHearts:true,videoDraftOwner:'guest.example',onEdit:async()=>{edits++;return{success:false,data:null,errorMessage:'기본 10장 + 가입보상 7장',errorCode:'GUEST_HOURLY_SIGNUP_BONUS'};}}));});
  await click('여성');
  await act(async()=>r.root.find(n=>n.type==='textarea').props.onChange({target:{value:'벚꽃 아래 벤치'}}));
  await click('만들기');await click('이 사진으로 만들기');
  r.root.find(n=>n.props?.role==='dialog'&&n.props['aria-label']==='비회원 체험 마감');
  assert.equal(edits,1);
  const draft=readSignupEdit();assert.equal(draft.customPrompt,'벚꽃 아래 벤치');assert.equal(draft.sourceId,'p1');
  bindSignupEdit(draft,{memberId:'me',sourceId:'p1'});
  await act(async()=>r.unmount());
  await act(async()=>{r=create(el(AiPhotoDialog,{...props,onEdit(){throw Error('unexpected generation');},resumeEdit:readSignupEdit('member.me')}));});
  assert.equal(r.root.find(n=>n.type==='textarea').props.value,'벚꽃 아래 벤치');
 }finally{if(r)await act(async()=>r.unmount());delete global.sessionStorage;}
});

test('guest edit survives signup and opens with the same prompt, without generating',async()=>{
 const storage=new Map();global.sessionStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 const {readSignupEdit,bindSignupEdit}=loadTypeScript('lib/crefans/signup-photo-edit.ts');
 const props={open:true,onClose(){},images:[{id:'p1',type:'image',url:'/p1.png'}],quota:{remaining:5,limit:10},room:9,onEdit(){throw Error('unexpected generation');},onAdd(){}};
 let r;
 try{
  await act(async()=>{r=create(el(AiPhotoDialog,{...props,noHearts:true,videoDraftOwner:'guest.example'}));});
  await act(async()=>r.root.find(n=>n.type==='button'&&text(n)==='여성').props.onClick());
  const entry=()=>r.root.find(n=>n.type==='textarea');
  await act(async()=>entry().props.onChange({target:{value:'배경은 눈 내리는 밤'}}));
  const draft=readSignupEdit();assert.equal(draft.customPrompt,'배경은 눈 내리는 밤');
  bindSignupEdit(draft,{memberId:'me',sourceId:'p1'});
  assert.equal(readSignupEdit('member.other'),null);
  await act(async()=>r.unmount());
  await act(async()=>{r=create(el(AiPhotoDialog,{...props,resumeEdit:readSignupEdit('member.me')}));});
  assert.equal(entry().props.value,'배경은 눈 내리는 밤');
 }finally{if(r)await act(async()=>r.unmount());delete global.sessionStorage;}
});
