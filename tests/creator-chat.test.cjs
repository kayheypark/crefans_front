const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');global.IS_REACT_ACT_ENVIRONMENT=true;
const items=[{id:'1',body:'익명 메시지',nickname:'노래하는별_07',isCreator:false,createdAt:'2026-12-08T10:00:00Z'},{id:'2',body:'크리에이터 메시지',nickname:'',isCreator:true,createdAt:'2026-12-08T10:01:00Z'}];
let isOwner=false,enabled=true,active=true,blocked_=false,sent=[],settings=[];
const chat={loading:false,sending:false,error:'',saving:false,setActive:async value=>{settings.push({active:value});return true;},setEnabled:async value=>{settings.push(value);return true;},load:async()=>{},send:async(body)=>{sent.push(body);return true;},remove:async()=>true,report:async(id,reason)=>{reports.push({id,reason});return true;},block:async id=>{blocked.push(id);return true;},blocks:async()=>[],unblock:async()=>true};
const reports=[],blocked=[];
const {ProfileQuestions,StudioQuestionsPage}=loadTypeScript('components/crefans/CreatorQuestions.tsx',{'@/components/ui/Primitives':{Dialog:({open,children,title})=>open?React.createElement('dialog',{'aria-label':title},children):null},'next/link':{__esModule:true,default:({href,children,...props})=>React.createElement('a',{href,...props},children)},'./creator-questions.module.css':{__esModule:true,default:new Proxy({},{get:(_,k)=>String(k)})},'@/features/creator-chat/useCreatorChat':{useCreatorChat:()=>({...chat,room:{items,nextCursor:null,name:'밍손',nickname:'노래하는별_07',isOwner,enabled,active,blocked:blocked_}})}});
const el=React.createElement,flatten=n=>typeof n==='string'?n:(n?.children||[]).map(flatten).join('');
for(const owner of [false,true])test(`viewpoint ${owner?'creator':'anonymous'} sets message sides, names and simple composer`,async()=>{isOwner=owner;let r;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});try{const bubbles=r.root.findAll(n=>n.type==='article');assert.equal(bubbles.length,2);assert.equal(flatten(bubbles[1].find(n=>n.type==='span'&&n.props.className==='badge')),owner?'나':'크리에이터');assert.equal(String(bubbles[0].props.className).includes('right'),!owner);assert.equal(String(bubbles[1].props.className).includes('right'),owner);assert.match(flatten(r.toJSON()),/노래하는별_07/);assert.doesNotMatch(flatten(r.toJSON()),/의 대화방|참여 중|내 익명 닉네임/);const form=r.root.findByType('form');assert.ok(form.findAll(n=>n.type==='svg').length,'member icon before input');const input=r.root.findByType('textarea');await act(async()=>input.props.onChange({target:{value:'보낼 글'}}));await act(async()=>r.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(sent.at(-1),'보낼 글');assert.equal(r.root.findByType('textarea').props.value,'');}finally{await act(async()=>r.unmount());}});
test('failed send keeps the draft',async()=>{isOwner=false;chat.send=async()=>false;let r;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});try{await act(async()=>r.root.findByType('textarea').props.onChange({target:{value:'잃으면 안 되는 글'}}));await act(async()=>r.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(r.root.findByType('textarea').props.value,'잃으면 안 되는 글');}finally{await act(async()=>r.unmount());}});

test('switch is studio-owner only and requests the desired value',async()=>{isOwner=true;enabled=true;let r;await act(async()=>{r=create(el(StudioQuestionsPage,{basePath:'/studio'}));});try{assert.equal(r.root.findAll(n=>n.type==='input'&&n.props.role==='switch').length,0);await act(async()=>r.root.findByProps({'aria-label':'익명 채팅 설정'}).props.onClick());const toggle=r.root.findAll(n=>n.type==='input'&&n.props.role==='switch')[0];assert.equal(toggle.props.checked,true);await act(async()=>toggle.props.onChange({target:{checked:false}}));assert.equal(settings.at(-1),false);}finally{await act(async()=>r.unmount());}});
test('disabled room keeps history, disables composer, and has no switch for visitors',async()=>{isOwner=false;enabled=true;active=false;let r;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});try{assert.equal(r.root.findByType('textarea').props.disabled,true);assert.equal(r.root.findAll(n=>n.props.role==='switch').length,0);assert.equal(r.root.findAllByType('article').length,2);assert.match(flatten(r.toJSON()),/지금은 대화만 볼 수 있어요/);}finally{enabled=true;active=true;await act(async()=>r.unmount());}});

test('more menu offers edit only for own messages and save/cancel preserve text correctly',async()=>{
 isOwner=false;enabled=true;const edits=[];chat.edit=async(id,body)=>{edits.push({id,body});return true;};let r;
 await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});
 try{assert.equal(r.root.findAllByType('summary').length,2,'2026-12-09: every message has a menu (report)');assert.equal(r.root.findAll(n=>n.type==='button'&&flatten(n)==='수정').length,1);
 const edit=()=>r.root.find(n=>n.type==='button'&&flatten(n)==='수정');
 await act(async()=>edit().props.onClick({currentTarget:{closest:()=>null}}));
 let area=r.root.find(n=>n.type==='textarea'&&n.props['aria-label']==='메시지 수정');assert.equal(area.props.value,'익명 메시지');
 await act(async()=>area.props.onChange({target:{value:'고친 메시지'}}));
 await act(async()=>r.root.find(n=>n.type==='form'&&n.props.className==='editForm').props.onSubmit({preventDefault(){}}));
 assert.deepEqual(edits,[{id:'1',body:'고친 메시지'}]);assert.equal(r.root.findAll(n=>n.type==='textarea'&&n.props['aria-label']==='메시지 수정').length,0);
 await act(async()=>edit().props.onClick({currentTarget:{closest:()=>null}}));await act(async()=>r.root.find(n=>n.type==='button'&&flatten(n)==='취소').props.onClick());assert.equal(edits.length,1);
 }finally{await act(async()=>r.unmount());}
});


test('owner more menu can hide and restore a message; visitors cannot moderate',async()=>{
 isOwner=true;enabled=true;const changed=[];chat.setPrivate=async(id,value)=>{changed.push({id,value});return true;};let r;
 await act(async()=>{r=create(el(StudioQuestionsPage,{basePath:'/studio'}));});
 try{let button=r.root.findAll(n=>n.type==='button'&&flatten(n)==='나만 보기')[0];await act(async()=>button.props.onClick({currentTarget:{closest:()=>null}}));assert.deepEqual(changed,[{id:'1',value:true}]);
 items[0].isPrivate=true;await act(async()=>r.update(el(StudioQuestionsPage,{basePath:'/studio'})));button=r.root.find(n=>n.type==='button'&&flatten(n)==='다시 공개');await act(async()=>button.props.onClick({currentTarget:{closest:()=>null}}));assert.deepEqual(changed.at(-1),{id:'1',value:false});
 }finally{delete items[0].isPrivate;await act(async()=>r.unmount());}
 isOwner=false;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});try{assert.equal(r.root.findAll(n=>n.type==='button'&&['나만 보기','다시 공개'].includes(flatten(n))).length,0);}finally{await act(async()=>r.unmount());}
});


test('activation depends on use; unused public room renders no chat UI',async()=>{
 isOwner=true;enabled=false;active=false;let r;await act(async()=>{r=create(el(StudioQuestionsPage,{basePath:'/studio'}));});try{await act(async()=>r.root.findByProps({'aria-label':'익명 채팅 설정'}).props.onClick());const toggles=r.root.findAll(n=>n.type==='input'&&n.props.role==='switch');assert.equal(toggles.length,2);assert.equal(toggles[1].props.disabled,true);}finally{await act(async()=>r.unmount());}
 isOwner=false;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});try{assert.equal(r.toJSON(),null);}finally{enabled=true;active=true;await act(async()=>r.unmount());}
});


test('studio has no room identity header; settings modal closes without losing the draft',async()=>{
 isOwner=true;enabled=true;active=true;let r;await act(async()=>{r=create(el(StudioQuestionsPage,{basePath:'/studio'}));});try{assert.equal(r.root.findAll(n=>n.type==='header'&&n.props.className==='header').length,0);await act(async()=>r.root.findByType('textarea').props.onChange({target:{value:'작성 중인 메시지'}}));await act(async()=>r.root.findByProps({'aria-label':'익명 채팅 설정'}).props.onClick());assert.equal(r.root.findAll(n=>n.type==='input'&&n.props.role==='switch').length,2);await act(async()=>r.root.find(n=>n.type==='button'&&flatten(n)==='완료').props.onClick());assert.equal(r.root.findAll(n=>n.type==='input'&&n.props.role==='switch').length,0);assert.equal(r.root.findByType('textarea').props.value,'작성 중인 메시지');}finally{await act(async()=>r.unmount());}
});


// 2026-12-09 moderation: visitors report others' messages with a reason; owners block anonymous writers; a blocked visitor cannot type.
test('visitor reports only others\' messages with a chosen reason; no block for visitors',async()=>{
 isOwner=false;enabled=true;active=true;reports.length=0;let r;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});
 try{const report=r.root.findAll(n=>n.type==='button'&&flatten(n)==='신고');assert.equal(report.length,1,'own message has no report');assert.equal(r.root.findAll(n=>n.type==='button'&&flatten(n)==='작성자 차단').length,0);
  await act(async()=>report[0].props.onClick({currentTarget:{closest:()=>null}}));
  const submit=()=>r.root.find(n=>n.type==='button'&&flatten(n)==='신고하기');assert.equal(submit().props.disabled,true,'reason required');
  await act(async()=>r.root.find(n=>n.type==='input'&&n.props.value==='HARASSMENT').props.onChange());await act(async()=>submit().props.onClick());
  assert.deepEqual(reports,[{id:'2',reason:'HARASSMENT'}]);assert.ok(r.root.findAll(n=>n.type==='dialog'&&n.props['aria-label']==='신고를 접수했어요').length===1);
 }finally{await act(async()=>r.unmount());}
});
test('owner blocks an anonymous writer after confirming; cannot block own messages or report',async()=>{
 isOwner=true;enabled=true;active=true;blocked.length=0;let r;await act(async()=>{r=create(el(StudioQuestionsPage,{basePath:'/studio'}));});
 try{const block=r.root.findAll(n=>n.type==='button'&&flatten(n)==='작성자 차단');assert.equal(block.length,1);assert.equal(r.root.findAll(n=>n.type==='button'&&flatten(n)==='신고').length,0);
  await act(async()=>block[0].props.onClick({currentTarget:{closest:()=>null}}));assert.deepEqual(blocked,[]);
  await act(async()=>r.root.find(n=>n.type==='button'&&flatten(n)==='차단').props.onClick());assert.deepEqual(blocked,['1']);
 }finally{await act(async()=>r.unmount());}
});
test('blocked visitor reads the room but the composer is disabled with a notice',async()=>{
 isOwner=false;enabled=true;active=true;blocked_=true;let r;await act(async()=>{r=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});
 try{assert.equal(r.root.findByType('textarea').props.disabled,true);assert.match(flatten(r.toJSON()),/메시지를 보낼 수 없게 했어요/);assert.equal(r.root.findAll(n=>n.type==='article').length,2);}finally{blocked_=false;await act(async()=>r.unmount());}
});

// 2026-12-09 user request: in the studio, until 익명 채팅 사용 and 익명 채팅 활성화 are both on, a layer covers the room naming both
// switches, and a black bouncing bubble under 설정 says "여기서 사용설정을 켜세요". The bubble hides while the settings modal is open.
test('studio setup layer and settings bubble until both switches are on',async()=>{
 const layer=r=>r.root.findAll(n=>n.type==='div'&&n.props.className==='setupLayer'),hint=r=>r.root.findAll(n=>n.type==='span'&&n.props.className==='settingsHint');
 for(const [en,ac,shown] of [[false,false,true],[true,false,true],[true,true,false]]){
  isOwner=true;enabled=en;active=ac;let r;await act(async()=>{r=create(el(StudioQuestionsPage,{basePath:'/studio'}));});
  try{
   assert.equal(layer(r).length,shown?1:0,`layer ${en}/${ac}`);assert.equal(hint(r).length,shown?1:0,`hint ${en}/${ac}`);
   if(shown){
    const text=flatten(layer(r)[0]);assert.match(text,/설정 > 익명 채팅 사용/);assert.match(text,/설정 > 익명 채팅 활성화/);
    assert.deepEqual(layer(r)[0].findAllByType('em').map(flatten),[en?'켜짐':'꺼짐',ac?'켜짐':'꺼짐']);assert.equal(flatten(hint(r)[0]),'여기서 사용설정을 켜세요');
    await act(async()=>layer(r)[0].findAll(n=>n.type==='button'&&flatten(n)==='설정 열기')[0].props.onClick());
    assert.ok(r.root.findAll(n=>n.type==='dialog'&&n.props['aria-label']==='익명 채팅 설정').length,'설정 열기 opens the modal');assert.equal(hint(r).length,0,'bubble hides while modal is open');
   }
  }finally{await act(async()=>r.unmount());}
 }
 isOwner=false;enabled=false;active=false;let v;await act(async()=>{v=create(el(ProfileQuestions,{creatorId:'c',name:'밍손'}));});try{assert.equal(layer(v).length,0,'visitors never see the setup layer');}finally{await act(async()=>v.unmount());}
 enabled=true;active=true;
});
