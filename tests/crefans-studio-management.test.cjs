const test=require('node:test');
const assert=require('node:assert/strict');
const React=require('react');
const {create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
const styles=new Proxy({},{get:(_,key)=>String(key)});
const now='2026-09-12T09:00:00.000Z';
const initialContent={id:'draft1',title:'Draft title',body:'Draft body',media:[],commentsEnabled:true,accessPlanId:'plan1',status:'draft',scheduledAt:null,updatedAt:now};
const plan={id:'plan1',name:'Original plan',price:9900,benefits:['Original benefit'],active:true,version:1};
const subscriber={id:'person1',name:'Injected fan',handle:'injected',planId:'plan1',planSnapshot:{name:'Original plan',price:9900,benefits:['Original benefit'],version:1},status:'active',joinedAt:'2026-08-12',renewAt:'2026-10-12'};
function fixtureHook(){
  const {useMockManagement}=loadTypeScript('components/preview/studio/useMockManagement.ts',{
    'next/navigation':{useSearchParams:()=>new URLSearchParams('plan=plan1&member=person1')},
    './management-fixtures':{managementNow:now,managementContents:[initialContent],managementMemberships:[plan],managementSubscribers:[subscriber]},
  });
  let current,tree;
  function Probe(){current=useMockManagement();return null;}
  act(()=>{tree=create(React.createElement(Probe));});
  return {get model(){return current;},close(){act(()=>tree.unmount());}};
}
const pushed=[];
const {ContentManagementPage,ContentEditorPage,MembershipManagementPage,SubscriberManagementPage}=loadTypeScript('components/crefans/studio/ManagementPages.tsx',{
  './social.module.css':styles,'./chip-row.module.css':styles,'./content-post-preview.module.css':styles,'./phone-frame.module.css':styles,
  './management.module.css':styles,'./ai-photo.module.css':{__esModule:true,default:styles},'./benefits-field.module.css':styles,'./data-table.module.css':styles,'./pagination.module.css':styles,'./media-upload.module.css':styles,'./toggle.module.css':styles,'./dialog-actions.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./text-link.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./optional-image.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./image-upload.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./toggle.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./service.module.css':styles,'./ui.module.css':styles,'./avatar.module.css':styles,'./select.module.css':styles,'./field.module.css':styles,
  'next/link':({href,children,...props})=>React.createElement('a',{href,...props},children),
  'next/navigation':{useRouter:()=>({push:url=>pushed.push(url)}),useSearchParams:()=>new URLSearchParams()},
  '@/components/ui/Primitives':{
    ...loadTypeScript('components/ui/Primitives.tsx',{'./ui.module.css':styles,'./field.module.css':styles,'./select.module.css':styles,'./choice.module.css':styles}),
    Dialog:({open,title,children})=>open?React.createElement('section',{'data-dialog':title},children):null,
  },
});
const json=tree=>JSON.stringify(tree.toJSON());
function button(tree,name){return tree.root.findAllByType('button').find(node=>node.children.includes(name));}
function mount(Page,model,id){let tree;act(()=>{tree=create(React.createElement(Page,{model,basePath:'/studio',id}));});return tree;}

test('membership uses the post picker but uploads only one image through the membership action',async()=>{
 const probe=fixtureHook(),uploaded=[],discarded=[],saved=[];
 const model={...probe.model,memberships:[],actions:{...probe.model.actions,
  uploadMembershipImage:async file=>{uploaded.push(file);return {success:true,data:{image:'/cover.png'}};},
  discardMembershipImage:image=>discarded.push(image),
  saveMembership:async input=>{saved.push(input);return {success:true,data:{message:'저장 완료'}};},
 }};
 const tree=mount(MembershipManagementPage,model);
 try{
  act(()=>button(tree,'멤버십 만들기').props.onClick());
  const picker=()=>tree.root.findByProps({'aria-label':'멤버십 이미지 · 선택'});
  assert.equal(picker().props.multiple,false);assert.equal(picker().props.accept,'image/jpeg,image/png,image/webp');
  const file={name:'first.png',type:'image/png'},other={name:'second.png',type:'image/png'};
  await act(async()=>picker().props.onChange({currentTarget:{files:[file,other],value:'fakepath'}}));
  assert.deepEqual(uploaded,[file]);assert.equal(picker().props.disabled,true);assert.match(json(tree),/1\/1/);
  act(()=>tree.root.findByProps({'aria-label':'1번째 이미지 삭제'}).props.onClick());
  assert.equal(picker().props.disabled,false);assert.ok(discarded.includes('/cover.png'));
  await act(async()=>picker().props.onChange({currentTarget:{files:[file],value:'fakepath'}}));
  changeMembershipField(tree,'멤버십 이름','이미지 멤버십');changeMembershipField(tree,'월 구독료 (원)','9900');changeMembershipField(tree,'혜택 1','멤버십 혜택');
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(saved.length,1);assert.equal(saved[0].image,'/cover.png');
 }finally{act(()=>tree.unmount());probe.close();}
});

test('schedule switch and clear action reset the date; disabled scheduling cannot be submitted',async()=>{
  const probe=fixtureHook(),calls=[];
  const tree=mount(ContentEditorPage,{...probe.model,actions:{...probe.model.actions,saveContent:async input=>{calls.push(input);return {success:true,data:{message:'Saved',id:input.id}};}}},'draft1');
  const date=()=>tree.root.findByProps({type:'datetime-local'}),toggle=()=>tree.root.findAllByProps({role:'switch'})[0];
  assert.equal(toggle().props.checked,false);assert.equal(date().props.disabled,true);
  act(()=>toggle().props.onChange({target:{checked:true}}));
  act(()=>date().props.onChange({target:{value:'2026-09-13T19:30'}}));
  // A set time turns the main button into 예약하기 (no separate publish-now button) (2026-11-01).
  assert.equal(button(tree,'예약하기').props.disabled,false);assert.equal(button(tree,'지금 게시하기'),undefined);
  act(()=>tree.root.findByProps({'aria-label':'예약 게시 시각 지우기'}).props.onClick());
  assert.equal(date().props.value,'');assert.equal(button(tree,'예약하기'),undefined);assert.equal(button(tree,'지금 게시하기').props.disabled,true);
  act(()=>date().props.onChange({target:{value:'2026-09-13T19:30'}}));
  act(()=>toggle().props.onChange({target:{checked:false}}));
  assert.equal(date().props.value,'');assert.equal(date().props.disabled,true);
  assert.equal(button(tree,'예약하기'),undefined);assert.equal(button(tree,'지금 게시하기').props.disabled,false);assert.equal(calls.length,0);
  act(()=>toggle().props.onChange({target:{checked:true}}));assert.equal(date().props.value,'');
  act(()=>date().props.onChange({target:{value:'2026-09-13T19:30'}}));
  await act(async()=>button(tree,'예약하기').props.onClick());
  assert.equal(calls.length,1);assert.equal(calls[0].status,'scheduled');assert.equal(calls[0].scheduledAt,new Date('2026-09-13T19:30').toISOString());
  act(()=>tree.unmount());probe.close();
});

test('turning off a saved schedule keeps it on the server until an explicit draft save',async()=>{
  const probe=fixtureHook(),calls=[],scheduled={...initialContent,status:'scheduled',scheduledAt:'2026-09-13T09:00:00.000Z'};
  const tree=mount(ContentEditorPage,{...probe.model,contents:[scheduled],actions:{...probe.model.actions,saveContent:async input=>{calls.push(input);return {success:true,data:{message:'Saved',id:input.id}};}}},'draft1');
  const toggle=tree.root.findAllByProps({role:'switch'})[0];assert.equal(toggle.props.checked,true);
  act(()=>toggle.props.onChange({target:{checked:false}}));
  assert.equal(calls.length,0);assert.ok(button(tree,'예약 취소 후 임시저장'));
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(calls.length,1);assert.equal(calls[0].id,'draft1');assert.equal(calls[0].status,'draft');assert.equal(calls[0].scheduledAt,null);
  act(()=>tree.unmount());probe.close();
});

test('draft publication preserves its identifier and schedules only after injected now',async()=>{
  const probe=fixtureHook();let response;
  await act(async()=>{response=await probe.model.actions.saveContent({...initialContent,status:'scheduled',scheduledAt:'2026-09-12T08:59:00.000Z'});});
  assert.equal(response.success,false);assert.equal(probe.model.contents[0].status,'draft');
  await act(async()=>{response=await probe.model.actions.saveContent({...initialContent,status:'scheduled',scheduledAt:'2026-09-13T09:00:00.000Z'});});
  assert.equal(response.success,true);assert.equal(probe.model.contents[0].scheduledAt,'2026-09-13T09:00:00.000Z');
  await act(async()=>{response=await probe.model.actions.saveContent({...initialContent,status:'published',scheduledAt:null});});
  assert.equal(response.success,true);assert.equal(probe.model.contents.length,1);assert.equal(probe.model.contents[0].id,'draft1');
  assert.equal(probe.model.contents[0].status,'published');assert.equal(probe.model.contents[0].scheduledAt,null);
  probe.close();
});

test('invalid content and unsafe media addresses leave the existing content unchanged',async()=>{
  const probe=fixtureHook();const original=JSON.stringify(probe.model.contents);let result;
  for(const input of [{...initialContent,title:''},{...initialContent,status:'published',body:''},{...initialContent,media:[{id:'m1',type:'image',url:'javascript:alert(1)'}]},{...initialContent,media:Array.from({length:11},(_,index)=>({id:`m${index}`,type:'image',url:'/ok.png'}))},{...initialContent,media:[{id:'m1',type:'gif',url:'/ok.png'}]},{...initialContent,accessPlanId:'missing'}]){
    await act(async()=>{result=await probe.model.actions.saveContent(input);});
    assert.equal(result.success,false);assert.equal(JSON.stringify(probe.model.contents),original);
  }
  probe.close();
});

test('membership edits and archiving preserve existing subscriber contract snapshots',async()=>{
  const probe=fixtureHook();const original=JSON.stringify(probe.model.subscribers);let result;
  await act(async()=>{result=await probe.model.actions.saveMembership({id:'plan1',name:'New plan',price:19900,benefits:['New benefit']});});
  assert.equal(result.success,true);assert.equal(probe.model.memberships[0].version,2);assert.equal(probe.model.memberships[0].price,19900);
  assert.equal(JSON.stringify(probe.model.subscribers),original);
  await act(async()=>{result=await probe.model.actions.setMembershipActive('plan1',false);});
  assert.equal(result.success,true);assert.equal(probe.model.memberships[0].active,false);
  assert.equal(JSON.stringify(probe.model.subscribers),original);
  assert.equal(subscriber.planSnapshot.price,9900);assert.equal(plan.version,1);
  probe.close();
});

test('content deletion requires the exact title and passes it to the action',async()=>{
  const probe=fixtureHook(),calls=[];
  const model={...probe.model,actions:{...probe.model.actions,deleteContent:async(id,confirmation)=>{calls.push([id,confirmation]);return {success:true,data:{message:'Deleted by action'},errorMessage:null,errorCode:null};}}};
  const tree=mount(ContentManagementPage,model);
  assert.equal(calls.length,0);act(()=>button(tree,'삭제').props.onClick());assert.equal(calls.length,0);
  assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='게시물 삭제').length,1);
  for(const value of ['',initialContent.title+' ', 'Wrong title']){changeMembershipField(tree,'확인 문구',value);assert.equal(button(tree,'삭제하기').props.disabled,true);await act(async()=>button(tree,'삭제하기').props.onClick());assert.equal(calls.length,0);}
  changeMembershipField(tree,'확인 문구',initialContent.title);assert.equal(button(tree,'삭제하기').props.disabled,false);
  await act(async()=>button(tree,'삭제하기').props.onClick());
  assert.deepEqual(calls,[['draft1',initialContent.title]]);assert.match(json(tree),/Deleted by action/);
  act(()=>tree.unmount());probe.close();
});

test('subscriber detail displays its injected historical price rather than the edited plan price',()=>{
  const probe=fixtureHook();const tree=mount(SubscriberManagementPage,{...probe.model,memberships:[{...plan,price:49900,version:2}]});
  assert.match(json(tree),/Injected fan/);assert.match(json(tree),/₩9,900/);assert.doesNotMatch(json(tree),/₩49,900/);
  assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='구독자 상세').length,1);
  assert.match(json(tree),/Original benefit/);
  act(()=>tree.update(React.createElement(SubscriberManagementPage,{model:{...probe.model,subscribers:[],memberships:[],selectedSubscriberId:'unknown'},basePath:'/studio'})));
  assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='구독자 상세').length,0);assert.match(json(tree),/조건에 맞는 구독자가 없어요/);
  act(()=>tree.unmount());probe.close();
});

test('unknown editor IDs and empty membership data render safe empty states',()=>{
  const probe=fixtureHook();const editor=mount(ContentEditorPage,probe.model,'unknown');
  assert.match(json(editor),/게시물을 찾을 수 없어요/);assert.equal(editor.root.findAllByType('form').length,0);
  const memberships=mount(MembershipManagementPage,{...probe.model,memberships:[],subscribers:[]});
  assert.match(json(memberships),/가입 가능한 멤버십이 없어요/);assert.doesNotMatch(json(memberships),/Original plan/);
  act(()=>{editor.unmount();memberships.unmount();});probe.close();
});

test('custom membership filter keeps the empty value as all memberships and delegates string values',()=>{
  const probe=fixtureHook();
  const secondPlan={...plan,id:'plan2',name:'Second plan'};
  const secondSubscriber={...subscriber,id:'person2',name:'Second fan',handle:'second',planId:'plan2',planSnapshot:{...subscriber.planSnapshot,name:'Second plan'}};
  const tree=mount(SubscriberManagementPage,{...probe.model,memberships:[plan,secondPlan],subscribers:[subscriber,secondSubscriber],selectedSubscriberId:null,selectedSubscriberPlanId:'plan1'});
  const filter=()=>tree.root.findAll(node=>node.type?.name==='SelectField'&&node.props.label==='멤버십 필터')[0];
  assert.deepEqual(filter().props.options[0],{value:'',label:'모든 멤버십'});
  assert.doesNotMatch(json(tree),/Second fan/);
  act(()=>filter().props.onChange(''));
  assert.match(json(tree),/Injected fan/);assert.match(json(tree),/Second fan/);
  act(()=>filter().props.onChange('plan2'));
  assert.doesNotMatch(json(tree),/Injected fan/);assert.match(json(tree),/Second fan/);
  act(()=>tree.unmount());probe.close();
});

function membershipField(tree,label){const control=tree.root.findAllByType('label').find(item=>item.children.includes(label));return tree.root.findAllByType('input').find(input=>input.props.id===control.props.htmlFor);}
function changeMembershipField(tree,label,value){act(()=>membershipField(tree,label).props.onChange({target:{value}}));}
const benefitAction=(tree,label)=>tree.root.findAllByType('button').find(item=>item.props['aria-label']===label);

test('membership editing saves individually edited, added and removed benefits as a trimmed array',async()=>{
 const probe=fixtureHook(),calls=[],original={...plan,benefits:['기존 혜택','삭제할 혜택']};
 const model={...probe.model,memberships:[original],actions:{...probe.model.actions,saveMembership:async input=>{calls.push(input);return {success:true,data:{id:original.id,message:'혜택 저장 완료'},errorMessage:null,errorCode:null};}}};
 const tree=mount(MembershipManagementPage,model);
 try{
  act(()=>button(tree,'수정').props.onClick());
  assert.equal(tree.root.findAllByType('textarea').length,0);
  assert.equal(membershipField(tree,'혜택 2').props.value,'삭제할 혜택');
  act(()=>benefitAction(tree,'혜택 2 삭제').props.onClick());
  changeMembershipField(tree,'혜택 1','  수정한 혜택  ');
  act(()=>benefitAction(tree,'혜택 추가').props.onClick());changeMembershipField(tree,'혜택 2',' 새 혜택 ');
  act(()=>benefitAction(tree,'혜택 추가').props.onClick());
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.deepEqual(calls,[{id:original.id,name:original.name,rank:1,price:original.price,benefits:['수정한 혜택','새 혜택']}]);
  assert.deepEqual(original.benefits,['기존 혜택','삭제할 혜택']);
  assert.equal(tree.root.findAllByType('form').length,0);
 }finally{act(()=>tree.unmount());probe.close();}
});

test('new membership rejects empty benefits and preserves entered rows when the injected save fails',async()=>{
 const probe=fixtureHook(),calls=[];
 const model={...probe.model,memberships:[],actions:{...probe.model.actions,saveMembership:async input=>{calls.push(input);return {success:false,data:null,errorMessage:'저장이 거절되었습니다.',errorCode:'DENIED'};}}};
 const tree=mount(MembershipManagementPage,model);
 try{
  act(()=>button(tree,'멤버십 만들기').props.onClick());
  changeMembershipField(tree,'멤버십 이름','새 멤버십');changeMembershipField(tree,'월 구독료 (원)','15000');
  act(()=>benefitAction(tree,'혜택 1 삭제').props.onClick());
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(calls.length,0);assert.match(json(tree),/혜택을 하나 이상 입력해주세요/);
  act(()=>benefitAction(tree,'혜택 추가').props.onClick());changeMembershipField(tree,'혜택 1','직접 입력한 혜택');
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.deepEqual(calls[0],{id:undefined,name:'새 멤버십',rank:1,price:15000,benefits:['직접 입력한 혜택']});
  assert.equal(membershipField(tree,'혜택 1').props.value,'직접 입력한 혜택');assert.match(json(tree),/저장이 거절되었습니다/);
 }finally{act(()=>tree.unmount());probe.close();}
});

test('membership deletion appears only when eligible and delegates only after confirmation',async()=>{
 const probe=fixtureHook(),calls=[];
 const model={...probe.model,memberships:[{...plan,canDelete:false}],actions:{...probe.model.actions,deleteMembership:async(id,confirmation)=>{calls.push([id,confirmation]);return {success:true,data:{message:'삭제 완료'},errorMessage:null,errorCode:null};}}};
 const tree=mount(MembershipManagementPage,model);
 try{
  assert.equal(button(tree,'삭제'),undefined);
  act(()=>tree.update(React.createElement(MembershipManagementPage,{model:{...model,memberships:[{...plan,canDelete:true}]},basePath:'/studio'})));
  act(()=>button(tree,'삭제').props.onClick());assert.deepEqual(calls,[]);
  act(()=>button(tree,'취소').props.onClick());assert.deepEqual(calls,[]);assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='멤버십을 삭제할까요?').length,0);
  act(()=>button(tree,'삭제').props.onClick());
  assert.equal(button(tree,'삭제하기').props.disabled,true);
  await act(async()=>button(tree,'삭제하기').props.onClick());assert.equal(calls.length,0);
  changeMembershipField(tree,'확인 문구',plan.name+' ');assert.equal(button(tree,'삭제하기').props.disabled,true);
  changeMembershipField(tree,'확인 문구',plan.name);assert.equal(button(tree,'삭제하기').props.disabled,false);
  await act(async()=>button(tree,'삭제하기').props.onClick());assert.deepEqual(calls,[[plan.id,plan.name]]);
 }finally{act(()=>tree.unmount());probe.close();}
});

test('membership activation delegates the shared switch value without altering subscribed contracts',async()=>{
 const probe=fixtureHook(),calls=[];
 const model={...probe.model,actions:{...probe.model.actions,setMembershipActive:async(id,active)=>{calls.push([id,active]);return {success:true,data:{message:'상태 변경 완료'},errorMessage:null,errorCode:null};}}};
 const tree=mount(MembershipManagementPage,model);
 try{
  const input=()=>tree.root.findAllByType('input').find(node=>node.props.role==='switch');
  assert.equal(input().props.checked,true);
  act(()=>input().props.onChange({target:{checked:false}}));
  assert.deepEqual(calls,[]);assert.equal(input().props.checked,true);
  assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='멤버십을 숨길까요?').length,1);
  act(()=>button(tree,'취소').props.onClick());assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='멤버십을 숨길까요?').length,0);assert.deepEqual(calls,[]);
  act(()=>input().props.onChange({target:{checked:false}}));
  await act(async()=>button(tree,'숨기기').props.onClick());assert.deepEqual(calls,[[plan.id,false]]);
  assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='멤버십을 숨길까요?').length,0);
  assert.match(json(tree),/기존 구독자의 가입 당시 조건과 이용 권한은 유지됩니다/);
 }finally{act(()=>tree.unmount());probe.close();}
});

test('editor comment toggle follows the studio-wide switch and saves the per-post flag',async()=>{
  const {loadTypeScript:load}=require('./load-typescript.cjs');
  const {postCommentsAllowed}=load('lib/crefans/comments.ts');
  assert.equal(postCommentsAllowed(true,true),true);assert.equal(postCommentsAllowed(true,false),false);assert.equal(postCommentsAllowed(false,true),false);assert.equal(postCommentsAllowed(true,undefined),true);
  const probe=fixtureHook(),saved=[];
  const model={...probe.model,actions:{...probe.model.actions,saveContent:async input=>{saved.push(input);return {success:true,data:{id:'draft1',message:'저장'},errorMessage:null,errorCode:null};}}};
  const tree=mount(ContentEditorPage,model,'draft1');
  try{
    const toggle=()=>tree.root.findAllByType('input').find(input=>input.props.role==='switch'&&input.parent.findByType('strong').children.includes('댓글 허용'));
    assert.equal(toggle().props.checked,true);assert.equal(toggle().props.disabled,false);
    act(()=>toggle().props.onChange({target:{checked:false}}));
    await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
    assert.equal(saved[0].commentsEnabled,false);
  }finally{act(()=>tree.unmount());}
  let locked;act(()=>{locked=create(React.createElement(ContentEditorPage,{model,basePath:'/studio',id:'draft1',commentsGloballyEnabled:false}));});
  try{
    const toggle=locked.root.findAllByType('input').find(input=>input.props.role==='switch'&&input.parent.findByType('strong').children.includes('댓글 허용'));
    assert.equal(toggle.props.disabled,true);assert.match(json(locked),/크리에이터 설정에서 먼저 켜 주세요/);
  }finally{act(()=>locked.unmount());}
  probe.close();
});


test('minimum-level content roundtrips without becoming public and rejects conflicting or invalid scopes',async()=>{
 const probe=fixtureHook();
 try{
  const tier={...initialContent,accessPlanId:null,accessLevel:2};let result;
  await act(async()=>{result=await probe.model.actions.saveContent(tier);});assert.equal(result.success,true);assert.equal(probe.model.contents[0].accessLevel,2);
  const tree=mount(ContentEditorPage,probe.model,'draft1');
  try{const field=tree.root.findAll(node=>node.type?.name==='SelectField'&&node.props.label==='공개 범위')[0];assert.equal(field.props.value,'level:2');assert.ok(field.props.options.some(o=>o.label==='레벨 2 이상'));await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(probe.model.contents[0].accessLevel,2);assert.equal(probe.model.contents[0].accessPlanId,null);}finally{act(()=>tree.unmount());}
  for(const accessLevel of [0,-1,101,1.5,'2']){await act(async()=>{result=await probe.model.actions.saveContent({...tier,accessLevel});});assert.equal(result.success,false);}
  await act(async()=>{result=await probe.model.actions.saveContent({...tier,accessPlanId:'plan1'});});assert.equal(result.success,false);
 }finally{probe.close();}
});
test('membership rank is validated and edits preserve subscriber snapshot',async()=>{
 const probe=fixtureHook(),original=JSON.stringify(probe.model.subscribers);let result;
 try{
  for(const rank of [0,-1,101,1.5,'2']){await act(async()=>{result=await probe.model.actions.saveMembership({...plan,rank});});assert.equal(result.success,false);}
  await act(async()=>{result=await probe.model.actions.saveMembership({...plan,rank:3});});assert.equal(result.success,true);assert.equal(probe.model.memberships[0].rank,3);assert.equal(JSON.stringify(probe.model.subscribers),original);
 }finally{probe.close();}
});

test('content timestamps agree between UTC servers and Korean browser timezones',()=>{
 const prior=process.env.TZ,probe=fixtureHook(),values=[];
 try{for(const timezone of ['UTC','Asia/Seoul']){process.env.TZ=timezone;const tree=mount(ContentManagementPage,probe.model);const label=tree.root.findAllByType('span').find(node=>typeof node.props.children==='string'&&node.props.children.endsWith(' 수정'));assert.ok(label);values.push(label.props.children);act(()=>tree.unmount());}assert.equal(values[0],values[1]);assert.match(values[0],/오후 06:00/);}finally{if(prior===undefined)delete process.env.TZ;else process.env.TZ=prior;probe.close();}
});
test('a new post shows no status badge until saved and uses plain placeholders (2026-11-01)',()=>{
 const probe=fixtureHook();
 const fresh=mount(ContentEditorPage,probe.model,undefined),saved=mount(ContentEditorPage,probe.model,'draft1');
 try{
  const badges=tree=>tree.root.findAll(node=>node.props?.['data-status']!==undefined&&typeof node.type==='string');
  assert.equal(badges(fresh).length,0);assert.equal(badges(saved).length,1);
  const placeholders=fresh.root.findAll(node=>typeof node.type==='string'&&node.props.placeholder).map(node=>node.props.placeholder);
  assert.ok(placeholders.includes('제목을 입력하세요'));assert.ok(placeholders.includes('내용을 입력하세요'));
 }finally{act(()=>fresh.unmount());act(()=>saved.unmount());}
});
test('publishing or scheduling returns to the content list; a draft save keeps editing (2026-11-01)',async()=>{
  const probe=fixtureHook(),calls=[];pushed.length=0;
  const model={...probe.model,actions:{...probe.model.actions,saveContent:async input=>{calls.push(input);return {success:true,data:{message:'Saved',id:'draft1'}};}}};
  let tree=mount(ContentEditorPage,model,'draft1');
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(calls.at(-1).status,'draft');assert.deepEqual(pushed,[]);
  await act(async()=>button(tree,'지금 게시하기').props.onClick());assert.equal(calls.at(-1).status,'published');assert.deepEqual(pushed,['/studio/content']);
  act(()=>tree.unmount());pushed.length=0;tree=mount(ContentEditorPage,model,'draft1');
  act(()=>tree.root.findAllByProps({role:'switch'})[0].props.onChange({target:{checked:true}}));act(()=>tree.root.findByProps({type:'datetime-local'}).props.onChange({target:{value:'2026-09-13T19:30'}}));
  await act(async()=>button(tree,'예약하기').props.onClick());assert.equal(calls.at(-1).status,'scheduled');assert.deepEqual(pushed,['/studio/content']);
  act(()=>tree.unmount());probe.close();
});
test('an uploaded iPhone video shows its own thumbnail while converting, is polled, and the label goes when done (2026-11-01)',async t=>{
  t.mock.timers.enable({apis:['setInterval']});
  const previous=global.URL.createObjectURL,revoked=[];global.URL.createObjectURL=()=>'blob:own-video';const revoke=global.URL.revokeObjectURL;global.URL.revokeObjectURL=url=>revoked.push(url);
  t.after(()=>{global.URL.createObjectURL=previous;global.URL.revokeObjectURL=revoke;});
  const probe=fixtureHook(),saved=[];let state='processing';
  const model={...probe.model,actions:{...probe.model.actions,uploadContentMedia:async()=>({success:true,data:{id:'v1',type:'video',url:'/api/v1/media/v1/file',processing:true}}),mediaStatus:async()=>({success:true,data:{status:state}}),saveContent:async input=>{saved.push(input);return {success:true,data:{message:'Saved',id:'draft1'}};}}};
  const tree=mount(ContentEditorPage,model,'draft1');
  await act(async()=>tree.root.findByProps({type:'file'}).props.onChange({currentTarget:{files:[{name:'IMG.MOV',type:'video/quicktime',size:10}],value:'x'}}));
  assert.ok(tree.root.findAllByType('video').some(v=>v.props.src==='blob:own-video#t=0.001'));assert.match(json(tree),/영상 최적화 중/);
  await act(async()=>{t.mock.timers.tick(5000);await Promise.resolve();});assert.match(json(tree),/영상 최적화 중/,'still converting');
  state='completed';await act(async()=>{t.mock.timers.tick(5000);await Promise.resolve();await Promise.resolve();});
  assert.doesNotMatch(json(tree),/영상 최적화 중/,'label gone everywhere once converted');
  assert.ok(tree.root.findAllByType('video').some(v=>v.props.src==='/api/v1/media/v1/file#t=0.001'));assert.deepEqual(revoked,['blob:own-video']);
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.deepEqual(Object.keys(saved[0].media.at(-1)).sort(),['id','type','url'],'local preview never sent');
  act(()=>tree.unmount());probe.close();
});
test('a failed conversion blocks saving with a clear instruction instead of a server error (2026-11-01)',async()=>{
  const probe=fixtureHook(),calls=[];
  const model={...probe.model,actions:{...probe.model.actions,saveContent:async input=>{calls.push(input);return {success:true,data:{message:'Saved',id:'draft1'}};}},contents:[{...initialContent,media:[{id:'v9',type:'video',url:'/api/v1/media/v9/file',failed:true}]}]};
  const tree=mount(ContentEditorPage,model,'draft1');
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(calls.length,0);assert.match(json(tree),/변환에 실패한 동영상을 지우고 다시 올려 주세요/);
  act(()=>tree.unmount());probe.close();
});

// 2026-11-01: on narrow screens the editor's fan preview opens in its own dialog from an outlined button placed right
// above the save/schedule buttons (the side preview is hidden by CSS below 1000px).
test('editor preview button sits above the save buttons and opens the fan preview dialog',()=>{
  const probe=fixtureHook(),tree=mount(ContentEditorPage,probe.model,'draft1');
  try{
    const preview=button(tree,'미리보기');assert.ok(preview,'preview button');assert.equal(preview.props.type,'button');
    const order=tree.root.findAllByType('button').map(node=>node.children.join(''));
    assert.ok(order.indexOf('미리보기')<order.findIndex(label=>/임시저장/.test(label)),'preview button comes before the save buttons');
    assert.equal(tree.root.findAll(node=>node.props?.['data-dialog']==='팬 화면 미리보기').length,0,'closed at first');
    act(()=>preview.props.onClick());
    assert.equal(tree.root.findAll(node=>node.props?.['data-dialog']==='팬 화면 미리보기').length,1,'dialog opens');
  }finally{act(()=>tree.unmount());}
});

test('membership pricing displays the applied creator rate and concise per-payment revenue',()=>{
 const probe=fixtureHook(),tree=mount(MembershipManagementPage,{...probe.model,creatorTerms:{platformFeeBps:1550}});
 try{act(()=>button(tree,'멤버십 만들기').props.onClick());changeMembershipField(tree,'월 구독료 (원)','10000');assert.match(json(tree),/나의 공제율: 15.5% · 예상 수익: 8,450원/);assert.doesNotMatch(json(tree),/원천징수/);changeMembershipField(tree,'월 구독료 (원)','20000');assert.match(json(tree),/예상 수익: 16,900원/);}finally{act(()=>tree.unmount());probe.close();}
});

 test('preview deletion also rejects an incorrect confirmation without removing the post',async()=>{const probe=fixtureHook();try{let result;await act(async()=>{result=await probe.model.actions.deleteContent(initialContent.id,'wrong');});assert.equal(result.success,false);assert.equal(probe.model.contents.length,1);await act(async()=>{result=await probe.model.actions.deleteContent(initialContent.id,initialContent.title);});assert.equal(result.success,true);assert.equal(probe.model.contents.length,0);}finally{probe.close();}});

// 2026-11-16 user decision: only partner creators (verified badge) can open a new membership.
test('without the partner contract the membership page disables 멤버십 만들기 and offers the contract request',()=>{
 const probe=fixtureHook();
 const locked=mount(MembershipManagementPage,{...probe.model,membershipPartner:false});
 try{
  assert.equal(button(locked,'멤버십 만들기').props.disabled,true);
  assert.match(json(locked),/파트너 계약 후 멤버십을 열 수 있어요/);
  assert.ok(locked.root.findAll(n=>n.type==='button'&&n.props.children==='파트너 계약 요청하기').length===1,'request button');
 }finally{act(()=>locked.unmount());}
 const open=mount(MembershipManagementPage,{...probe.model,membershipPartner:true});
 try{assert.notEqual(button(open,'멤버십 만들기').props.disabled,true);assert.doesNotMatch(json(open),/파트너 계약 후 멤버십을 열 수 있어요/);}
 finally{act(()=>open.unmount());probe.close();}
});

// 2026-11-16 (/pilot-work): reopening a paused membership needs the contract too, so its switch is off without the badge.
test('without the partner contract a paused membership cannot be switched back on; an active one can still be paused',()=>{
 const probe=fixtureHook(),paused={...plan,id:'p-off',name:'Paused plan',active:false},live={...plan,id:'p-on',name:'Live plan',active:true};
 const toggles=t=>t.root.findAll(n=>n.props?.label==='멤버십 활성화'&&typeof n.props.onChange==='function');
 const locked=mount(MembershipManagementPage,{...probe.model,memberships:[live],membershipPartner:false});
 try{assert.equal(toggles(locked)[0].props.disabled,false,'pausing stays possible');}finally{act(()=>locked.unmount());}
 const lockedArchived=mount(MembershipManagementPage,{...probe.model,memberships:[paused],membershipPartner:false});
 try{act(()=>button(lockedArchived,'비활성화').props.onClick());assert.equal(toggles(lockedArchived)[0].props.disabled,true,'reopening needs the badge');}finally{act(()=>lockedArchived.unmount());}
 const partner=mount(MembershipManagementPage,{...probe.model,memberships:[paused],membershipPartner:true});
 try{act(()=>button(partner,'비활성화').props.onClick());assert.equal(toggles(partner)[0].props.disabled,false);}finally{act(()=>partner.unmount());probe.close();}
});

// 2026-11-16 user decisions: the guest trial starts with the AI photo; the title/body fields appear only after an AI photo is added,
// with an 'AI로 내용 작성' button that fills them from the chosen item names and request text. The visitor edits and publishes.
test('guest trial: fields appear after an AI photo; the AI button fills title/body; publishing needs both',async()=>{
 const probe=fixtureHook(),saved=[],captions=[];
 const made={id:'ai1',type:'image',url:'/media/ai1.webp',aiGenerated:true};
 const model={...probe.model,contents:[],actions:{...probe.model.actions,aiEditPhoto:async()=>({success:true,data:{images:[]}}),saveContent:async input=>{saved.push(input);return {success:true,data:{message:'게시',id:'g1'}};}}};
 const guest={backHref:'/service/feed',doneHref:'/service/try/done',notice:'notice',caption:async input=>{captions.push(input);return {success:true,data:{title:'오늘은 마법사로 변신',body:'판타지 마법사 의상으로 만들어 봤어요',source:'ai'}};}};
 let tree;act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest}));});
 try{
  assert.equal(tree.root.findAllByProps({label:'제목'}).length,0,'no title field before an AI photo');assert.match(json(tree),/AI 사진을 만들면 제목과 내용을 쓸 수 있어요/);assert.equal(button(tree,'AI로 내용 작성'),undefined);
  assert.equal(button(tree,'지금 게시하기').props.disabled,true);
  const dialog=tree.root.findAll(node=>typeof node.props.onAdd==='function'&&node.props.room!==undefined)[0];
  act(()=>dialog.props.onAdd([made],{labels:['판타지 마법사','스튜디오 배경'],prompt:'신비로운 분위기'}));
  act(()=>dialog.props.onAdd([],{labels:['판타지 마법사'],prompt:''}));
  const text=json(tree);assert.ok(text.indexOf('파일 업로드')<text.indexOf('제목'),'the photo comes before the text fields');assert.match(text,/고른 항목 이름과 요청 문장만 OpenAI/);
  assert.equal(button(tree,'지금 게시하기').props.disabled,true,'title/body are still required');
  // 2026-11-17: the caption button is nudged (bubble + pink pulse) until pressed once; then the publish button once both are filled.
  assert.match(json(tree),/여기를 눌러 빠르게 작성하세요/);assert.match(button(tree,'AI로 내용 작성').props.className,/aiNudge/);assert.doesNotMatch(json(tree),/이제 게시하기를 눌러/);
  await act(async()=>button(tree,'AI로 내용 작성').props.onClick());
  assert.doesNotMatch(json(tree),/여기를 눌러 빠르게 작성하세요/);assert.doesNotMatch(button(tree,'AI로 내용 작성').props.className,/aiNudge/);
  assert.match(json(tree),/이제 게시하기를 눌러 올려 보세요/);assert.match(button(tree,'지금 게시하기').props.className,/aiNudge/);
  act(()=>tree.root.findByProps({label:'본문'}).props.onChange({target:{value:'  '}}));assert.doesNotMatch(json(tree),/이제 게시하기를 눌러/,'needs a non-empty body');
  act(()=>tree.root.findByProps({label:'본문'}).props.onChange({target:{value:'판타지 마법사 의상으로 만들어 봤어요'}}));assert.match(json(tree),/이제 게시하기를 눌러/,'typed text counts too');
  assert.deepEqual(captions,[{items:['판타지 마법사','스튜디오 배경'],prompt:'신비로운 분위기'}]);assert.equal(saved.length,0,'writing does not publish');
  assert.equal(tree.root.findByProps({label:'제목'}).props.value,'오늘은 마법사로 변신');assert.equal(tree.root.findByProps({label:'본문'}).props.value,'판타지 마법사 의상으로 만들어 봤어요');
  act(()=>tree.root.findByProps({label:'제목'}).props.onChange({target:{value:'내가 고친 제목'}}));
  await act(async()=>button(tree,'지금 게시하기').props.onClick());
  assert.equal(saved.length,1);assert.equal(saved[0].title,'내가 고친 제목');assert.equal(saved[0].body,'판타지 마법사 의상으로 만들어 봤어요');assert.equal(saved[0].status,'published');assert.deepEqual(saved[0].media.map(m=>m.id),['ai1']);
 }finally{act(()=>tree.unmount());probe.close();}
});

test('member editor keeps writing its own title/body: no AI caption and publishing still needs both',()=>{
 const probe=fixtureHook();const tree=mount(ContentEditorPage,{...probe.model,contents:[]});
 try{assert.equal(button(tree,'지금 게시하기').props.disabled,true);assert.doesNotMatch(json(tree),/AI로 내용 작성|OpenAI/);act(()=>tree.root.findByProps({label:'제목'}).props.onChange({target:{value:'제목'}}));act(()=>tree.root.findByProps({label:'본문'}).props.onChange({target:{value:'본문'}}));assert.doesNotMatch(json(tree),/이제 게시하기를 눌러/,'member editor has no nudge');assert.ok(json(tree).indexOf('제목')<json(tree).indexOf('파일 업로드'));}
 finally{act(()=>tree.unmount());probe.close();}
});
// 2026-11-24 user request: signed-in members get the trial's 'AI로 내용 작성' (studio model writeCaption) once an AI photo is in the
// post, new or edited; no nudge. A title/body the member already wrote is replaced only after a confirmation.
test('member editor: AI caption button after an AI photo, no nudge, confirmation before replacing written text',async()=>{
 const probe=fixtureHook(),captions=[];
 const writeCaption=async input=>{captions.push(input);return {success:true,data:{title:'AI 제목',body:'AI 본문',source:'ai'}};};
 const model={...probe.model,contents:[],actions:{...probe.model.actions,aiEditPhoto:async()=>({success:true,data:{images:[]}}),writeCaption}};
 let tree;act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/studio',memberMode:true}));});
 const title=()=>tree.root.findByProps({label:'제목'}).props.value,body=()=>tree.root.findByProps({label:'본문'}).props.value;
 try{
  assert.equal(button(tree,'AI로 내용 작성'),undefined,'no button before an AI photo');
  const dialog=tree.root.findAll(node=>typeof node.props.onAdd==='function'&&node.props.room!==undefined)[0];
  act(()=>dialog.props.onAdd([{id:'ai1',type:'image',url:'/media/ai1.webp',aiGenerated:true}],{labels:['메이드복'],prompt:'귀엽게'}));
  assert.doesNotMatch(button(tree,'AI로 내용 작성').props.className||'',/aiNudge/);assert.doesNotMatch(json(tree),/여기를 눌러 빠르게 작성하세요/);
  await act(async()=>button(tree,'AI로 내용 작성').props.onClick());
  assert.deepEqual(captions,[{items:['메이드복'],prompt:'귀엽게'}]);assert.equal(title(),'AI 제목');assert.equal(body(),'AI 본문');
  act(()=>tree.root.findByProps({label:'제목'}).props.onChange({target:{value:'내가 쓴 제목'}}));
  await act(async()=>button(tree,'AI로 내용 작성').props.onClick());
  assert.equal(captions.length,1,'written text: asks first');assert.match(json(tree),/쓴 글을 AI로 다듬을까요/);assert.doesNotMatch(json(tree),/AI 글로 바꿀까요/);
  await act(async()=>button(tree,'취소').props.onClick());assert.equal(captions.length,1);assert.equal(title(),'내가 쓴 제목');
  await act(async()=>button(tree,'AI로 내용 작성').props.onClick());await act(async()=>button(tree,'다듬기').props.onClick());
  // 2026-11-24 user decision: confirming polishes the written title/body (sent along) instead of writing a new caption.
  assert.equal(captions.length,2);assert.deepEqual(captions[1],{items:['메이드복'],prompt:'귀엽게',title:'내가 쓴 제목',body:'AI 본문'});assert.equal(title(),'AI 제목');
 }finally{act(()=>tree.unmount());}
 // Editing a saved post with an AI photo shows the button too; without writeCaption (e.g. the preview mock) it stays hidden.
 const saved={...initialContent,media:[{id:'m1',type:'image',url:'/m1.webp',aiGenerated:true}]};
 const edit=mount(ContentEditorPage,{...model,contents:[saved]},'draft1');
 try{assert.ok(button(edit,'AI로 내용 작성'));}finally{act(()=>edit.unmount());}
 const none=mount(ContentEditorPage,{...model,contents:[saved],actions:{...model.actions,writeCaption:undefined}},'draft1');
 try{assert.equal(button(none,'AI로 내용 작성'),undefined);}finally{act(()=>none.unmount());probe.close();}
});
test('2026-11-18: a game/anime costume photo locks visibility to 전체 공개 and turns tips off in the editor; general photos do not',async()=>{
 for(const franchise of [true,false]){
  const probe=fixtureHook(),calls=[];
  const content={...initialContent,accessPlanId:'plan1',media:[{id:'m1',type:'image',url:'/m1.webp',aiGenerated:true,...(franchise?{franchiseCostume:true}:{})}]};
  const model={...probe.model,contents:[content],actions:{...probe.model.actions,saveContent:async input=>{calls.push(input);return {success:true,data:{message:'Saved',id:input.id}};}}};
  const tree=mount(ContentEditorPage,model,'draft1');
  try{
   const field=tree.root.findAll(node=>node.type?.name==='SelectField'&&node.props.label==='공개 범위')[0];
   const tips=tree.root.findAll(node=>node.type?.name==='Checkbox'&&node.props.label==='이 게시물에서 후원 받기')[0];
   if(franchise){assert.equal(field.props.value,'');assert.equal(field.props.disabled,true);assert.match(field.props.hint,/게임·애니메이션 의상 사진이 있어 전체 공개로만/);assert.equal(tips.props.disabled,true);assert.equal(tips.props.checked,false);assert.match(tips.props.description,/후원을 받을 수 없어요/);}
   else{assert.equal(field.props.value,'plan1');assert.equal(field.props.disabled,false);assert.equal(field.props.hint,undefined);assert.equal(tips.props.disabled,false);}
   await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
   assert.equal(calls[0].accessPlanId,franchise?null:'plan1');assert.equal(calls[0].accessLevel,null);
  }finally{act(()=>tree.unmount());probe.close();}
 }
});

// 2026-12-09 user request: the creator editor offers "비회원에게도 공개" under the tips checkbox; it is sent only for 전체 공개 and
// is locked (unchecked) for plan/level-only posts. Members (memberMode) never see it.
test('2026-12-09: 비회원에게도 공개 checkbox saves guestVisible for public posts only',async()=>{
 for(const plan of ['', 'plan1']){
  const probe=fixtureHook(),calls=[];
  const content={...initialContent,accessPlanId:plan||null,guestVisible:false,media:[{id:'m1',type:'image',url:'/m1.webp'}]};
  const model={...probe.model,contents:[content],actions:{...probe.model.actions,saveContent:async input=>{calls.push(input);return {success:true,data:{message:'Saved',id:input.id}};}}};
  const tree=mount(ContentEditorPage,model,'draft1');
  try{
   const box=()=>tree.root.findAll(node=>node.type?.name==='Checkbox'&&node.props.label==='비회원에게도 공개')[0];
   assert.ok(box(),'checkbox shown to creators');assert.equal(box().props.checked,false);
   if(plan){assert.equal(box().props.disabled,true);assert.match(box().props.description,/전체 공개 게시물만/);}
   else{assert.equal(box().props.disabled,false);await act(async()=>box().props.onChange(true));assert.equal(box().props.checked,true);}
   await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
   assert.equal(calls[0].guestVisible,!plan);
  }finally{act(()=>tree.unmount());probe.close();}
 }
});

// 2026-11-20 user request: while the share reward is still available, a floating ticket (bottom right) reopens the share-reward guide
// once every sheet/modal is closed; the guide leads to the AI photo editor. Without the reward there is no ticket.
test('guest trial: the floating share ticket reopens the share-reward guide and hides while a modal is open',async()=>{
 const probe=fixtureHook();
 const model={...probe.model,contents:[],aiPhotoQuota:{remaining:1,limit:3},actions:{...probe.model.actions,aiEditPhoto:async()=>({success:true,data:{images:[]}})}};
 const base={backHref:'/service/feed',doneHref:'/service/try/done',notice:'notice'};
 const fab=tree=>tree.root.findAll(n=>n.type==='button'&&n.props['aria-label']==='공유하고 이용권 3장 받기 안내');
 const guide=tree=>tree.root.findAll(n=>n.type==='section'&&n.props['data-dialog']==='공유하고 이용권 3장 받기');
 let tree;act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:{...base,shareReward:{refresh:async()=>{},claim:async()=>true}}}));});
 try{
  assert.equal(fab(tree).length,1);assert.equal(guide(tree).length,0);
  act(()=>fab(tree)[0].props.onClick());
  assert.equal(guide(tree).length,1);assert.equal(fab(tree).length,0,'hidden while the guide is open');assert.ok(guide(tree)[0].findAll(n=>n.type==='p'&&String(n.props.children).includes('링크를 복사하면 이용권 3장을 바로 받을 수 있어요')).length===1);
  act(()=>button(tree,'AI 사진 만들러 가기').props.onClick());
  assert.equal(guide(tree).length,0);assert.equal(fab(tree).length,0,'hidden while the AI editor is open');
  const editor=tree.root.findAll(n=>typeof n.props.onAdd==='function'&&n.props.room!==undefined)[0];assert.equal(editor.props.open,true);
  act(()=>editor.props.onClose());assert.equal(fab(tree).length,1,'back after every modal is closed');
 }finally{act(()=>tree.unmount());}
 act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:base}));});
 try{assert.equal(fab(tree).length,0,'no ticket once the reward is used');}finally{act(()=>tree.unmount());}
 // 2026-11-21 user request: signed-out visitors get no 미리보기 button.
 act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:base}));});
 try{assert.equal(tree.root.findAll(n=>n.type==='button'&&n.props.children==="미리보기").length,0,"no preview button for guests");}finally{act(()=>tree.unmount());}
 // 2026-11-20 user request: only when vouchers run low (≤1 left), like the editor's publish-reward offer.
 for(const [remaining,shown] of [[3,0],[1.5,0],[1,1],[0.5,1],[0,0]]){act(()=>{tree=create(React.createElement(ContentEditorPage,{model:{...model,aiPhotoQuota:{remaining,limit:3}},basePath:'/service/try',guest:{...base,shareReward:{refresh:async()=>{},claim:async()=>true}}}));});try{assert.equal(fab(tree).length,shown,`remaining ${remaining}`);}finally{act(()=>tree.unmount());}}
});

// 2026-11-22 user report: with no vouchers left, the guide's 'AI 사진 만들러 가기' dead-ended. With an AI result in the editor the
// guide now opens that result's share sheet directly.
test('guest trial: with no vouchers left the share guide opens the AI result share sheet',async()=>{
 const probe=fixtureHook();
 const content={...initialContent,status:'draft',media:[{id:'ai1',type:'image',url:'/ai1.webp',aiGenerated:true}]};
 const model={...probe.model,contents:[content],aiPhotoQuota:{remaining:0,limit:3},actions:{...probe.model.actions,aiEditPhoto:async()=>({success:true,data:{images:[]}})}};
 const guest={backHref:'/service/feed',doneHref:'/service/try/done',notice:'notice',shareReward:{refresh:async()=>{},claim:async()=>true}};
 const fab=tree=>tree.root.findAll(n=>n.type==='button'&&n.props['aria-label']==='공유하고 이용권 3장 받기 안내');
 const windowPrev=global.window;global.window={...(windowPrev||{}),location:{origin:'https://crefans.com',href:'https://crefans.com/service/try',pathname:'/service/try'}};
 let tree;act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',id:'draft1',guest}));});
 try{
  assert.equal(fab(tree).length,1,'fab');act(()=>fab(tree)[0].props.onClick());
  assert.equal(tree.root.findAll(n=>n.type==='button'&&n.props.children==='AI 사진 만들러 가기').length,0,'no dead-end button');
  act(()=>button(tree,'결과 사진 공유하기').props.onClick());
  const sheet=tree.root.findAll(n=>n.type==='section'&&n.props['data-dialog']==='친구에게 공유하기');
  assert.equal(sheet.length,1,'share sheet opens');
  assert.equal(tree.root.findAll(n=>n.type==='section'&&n.props['data-dialog']==='공유하고 이용권 3장 받기').length,0);
 }finally{act(()=>tree.unmount());probe.close();global.window=windowPrev;}
 // No AI result and no vouchers: nothing to share, so no ticket.
 act(()=>{tree=create(React.createElement(ContentEditorPage,{model:{...model,contents:[{...content,media:[]}]},basePath:'/service/try',id:'draft1',guest}));});
 try{assert.equal(fab(tree).length,0);}finally{act(()=>tree.unmount());}
});

// 2026-11-20 user request: a visitor who goes back to the feed to check and returns keeps the trial draft from this browser.
test('guest trial draft: restored on return without a new sample, saved on change, cleared after publishing, expired or other-trial drafts ignored',async()=>{
 const store=new Map(),prev=global.localStorage;global.localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
 const KEY='crefans:guest-trial-draft',probe=fixtureHook(),uploads=[],saved=[];
 const model={...probe.model,contents:[],actions:{...probe.model.actions,aiEditPhoto:async()=>({success:true,data:{images:[]}}),uploadContentMedia:async file=>{uploads.push(file);return {success:true,data:{id:'s1',type:'image',url:'/api/v1/media/s1/file'}};},saveContent:async input=>{saved.push(input);return {success:true,data:{message:'게시',id:'g1'}};}}};
 const guest={authorId:'guest-a',backHref:'/service/feed',doneHref:'/service/try/done',notice:'notice',samplePhotos:[{url:'/sample.webp',name:'sample.webp'},{url:'/male.webp',name:'male.webp'}]};
 const draft={at:Date.now(),owner:'guest-a',media:[{id:'up1',type:'image',url:'/api/v1/media/up1/file'},{id:'ai1',type:'image',url:'/api/v1/media/ai1/file',aiGenerated:true},{id:'bad',type:'image',url:'https://evil.example/x'}],title:'마법사 변신',body:'오늘의 코스프레'};
 store.set(KEY,JSON.stringify(draft));
 const fetchPrev=global.fetch;global.fetch=async()=>({ok:true,blob:async()=>new Blob(['x'],{type:'image/webp'})});
 let tree;
 try{
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest}));});
  await act(async()=>{await new Promise(r=>setTimeout(r,20));});
  assert.equal(uploads.length,0,'no new sample photo when a draft is restored');
  const title=tree.root.findAllByProps({label:'제목'})[0];assert.ok(title,'title field shown');assert.equal(title.props.value,'마법사 변신');
  assert.match(json(tree),/작성하던 내용을 이어서 불러왔어요/);
  const kept=JSON.parse(store.get(KEY));assert.deepEqual(kept.media.map(m=>m.id),['up1','ai1'],'only well-formed local media are kept');assert.equal(kept.media[1].aiGenerated,true);
  await act(async()=>title.props.onChange({target:{value:'마법사 변신 2'}}));assert.equal(JSON.parse(store.get(KEY)).title,'마법사 변신 2','saved on change');
  await act(async()=>button(tree,'지금 게시하기').props.onClick());await act(async()=>{await new Promise(r=>setTimeout(r,20));});
  assert.equal(saved.length,1);assert.deepEqual(saved[0].media.map(m=>m.id),['ai1']);assert.equal(store.has(KEY),false,'cleared after publishing');
 }finally{if(tree)await act(async()=>tree.unmount());}
 // An expired draft is dropped and the sample photo is added as before.
 store.set(KEY,JSON.stringify({...draft,at:Date.now()-25*3600000}));uploads.length=0;
 try{
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest}));});
  await act(async()=>{await new Promise(r=>setTimeout(r,20));});
  assert.equal(uploads.length,2,'both samples added');assert.ok(!json(tree).includes('작성하던 내용을 이어서 불러왔어요'));
 }finally{if(tree)await act(async()=>tree.unmount());}
 // A draft from another trial (cookie changed: signup, cleared cookies, another person) is dropped: its photos would not open.
 for(const owner of ['guest-b',undefined]){
  store.set(KEY,JSON.stringify({...draft,owner}));uploads.length=0;
  try{
   await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest}));});
   await act(async()=>{await new Promise(r=>setTimeout(r,20));});
   assert.equal(uploads.length,2,`both samples added (${owner})`);assert.ok(!json(tree).includes('작성하던 내용을 이어서 불러왔어요'));
   assert.equal(JSON.parse(store.get(KEY)).owner,'guest-a','the new draft belongs to the current trial');
  }finally{if(tree)await act(async()=>tree.unmount());}
 }
 // Without the trial's id nothing is saved or restored.
 store.set(KEY,JSON.stringify({...draft,owner:'guest-a'}));uploads.length=0;
 try{
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:{...guest,authorId:undefined}}));});
  await act(async()=>{await new Promise(r=>setTimeout(r,20));});
  assert.ok(!json(tree).includes('작성하던 내용을 이어서 불러왔어요'));assert.equal(store.has(KEY),false);
 }finally{if(tree)await act(async()=>tree.unmount());global.localStorage=prev;global.fetch=fetchPrev;}
});

// 2026-11-20 user decision (시안 B): the trial editor offers 결과 공유 next to 지금 게시하기 once an AI result is attached.
test('guest editor share button: shown only with an AI result, offers the share reward, opens the share sheet',async()=>{
 const store=new Map(),prev=global.localStorage;global.localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
 const probe=fixtureHook(),model={...probe.model,contents:[],actions:{...probe.model.actions,uploadContentMedia:async()=>({success:true,data:{id:'s1',type:'image',url:'/api/v1/media/s1/file'}})}};
 const base={authorId:'guest-a',backHref:'/service/feed',doneHref:'/service/try/done',notice:'notice',shareReward:{refresh:async()=>{},claim:async()=>true}};
 const fetchPrev=global.fetch;global.fetch=async()=>({ok:true,blob:async()=>new Blob(['x'],{type:'image/webp'})});
 const windowPrev=global.window;global.window={...(windowPrev||{}),location:{origin:'https://crefans.com',href:'https://crefans.com/service/try',pathname:'/service/try'}};
 const shareButton=tree=>tree.root.findAllByType('button').filter(node=>node.children.includes('친구에게 공유하기'));
 let tree;
 try{
  store.set('crefans:guest-trial-draft',JSON.stringify({at:Date.now(),owner:'guest-a',media:[{id:'up1',type:'image',url:'/api/v1/media/up1/file'}],title:'',body:''}));
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:base}));});
  assert.equal(shareButton(tree).length,0,'no AI result → no share button');
  await act(async()=>tree.unmount());
  store.set('crefans:guest-trial-draft',JSON.stringify({at:Date.now(),owner:'guest-a',media:[{id:'up1',type:'image',url:'/api/v1/media/up1/file'},{id:'ai1',type:'image',url:'/api/v1/media/ai1/file',aiGenerated:true}],title:'',body:''}));
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:base}));});
  assert.equal(shareButton(tree).length,1,'AI result → share button');
  assert.match(json(tree),/게시 대신 공유만 해도 이용권 3장/);
  await act(async()=>shareButton(tree)[0].props.onClick());
  assert.match(json(tree),/친구에게 공유하기/,'the share sheet opens');
  await act(async()=>tree.unmount());
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest:{...base,shareReward:undefined}}));});
  assert.equal(shareButton(tree).length,1,'sharing stays available after the reward');assert.ok(!json(tree).includes('게시 대신 공유만 해도'));
 }finally{if(tree)await act(async()=>tree.unmount());global.localStorage=prev;global.fetch=fetchPrev;global.window=windowPrev;}
});

// 2026-11-23 이탈 분석(PostHog 01a205ea…, 운영 게시물 d6d4e304 사진 0장): the publish-reward offer opened the title/body fields while
// the AI editor had no decided result; the visitor's own selfie was left out (trial posts carry AI photos only) and the post went out
// with no photo. A trial post now needs at least one decided AI photo; the visitor is told how.
test('guest trial: publishing without a decided AI photo is refused with guidance; own uploads alone are not enough',async()=>{
 const probe=fixtureHook(),saved=[];
 const model={...probe.model,contents:[],actions:{...probe.model.actions,aiEditPhoto:async()=>({success:true,data:{images:[]}}),
  uploadContentMedia:async()=>({success:true,data:{id:'own1',type:'image',url:'/media/own1.webp'}}),
  saveContent:async input=>{saved.push(input);return {success:true,data:{message:'게시',id:'g1'}};}}};
 const guest={backHref:'/service/feed',doneHref:'/service/try/done',notice:'notice',postReward:3,caption:async()=>({success:true,data:{title:'t',body:'b',source:'ai'}})};
 let tree;act(()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/service/try',guest}));});
 try{
  await act(async()=>{await tree.root.findAll(node=>typeof node.props.onFilesSelect==='function')[0].props.onFilesSelect([{name:'selfie.jpg',type:'image/jpeg',size:10}]);});
  const dialog=()=>tree.root.findAll(node=>typeof node.props.onAdd==='function'&&node.props.room!==undefined)[0];
  act(()=>dialog().props.publishReward.onWrite());// '게시글 작성하기' in the offer while no result is decided
  act(()=>tree.root.findByProps({label:'제목'}).props.onChange({target:{value:'제목'}}));
  act(()=>tree.root.findByProps({label:'본문'}).props.onChange({target:{value:'본문'}}));
  await act(async()=>button(tree,'지금 게시하기').props.onClick());
  assert.equal(saved.length,0,'nothing is published without an AI photo');assert.match(json(tree),/AI로 만든 사진을 한 장 이상 넣어야 게시할 수 있어요/);
  act(()=>dialog().props.onAdd([{id:'ai1',type:'image',url:'/media/ai1.webp',aiGenerated:true}]));
  await act(async()=>button(tree,'지금 게시하기').props.onClick());
  assert.equal(saved.length,1);assert.deepEqual(saved[0].media.map(m=>m.id),['ai1'],'only the AI photo goes into the trial post');
 }finally{act(()=>tree.unmount());probe.close();}
});

test('studio editor offers AI writing before upload and starts with two body lines',async()=>{
 const probe=fixtureHook(),calls=[];
 const model={...probe.model,contents:[],actions:{...probe.model.actions,writeCaption:async input=>{calls.push(input);return {success:true,data:{title:'오늘의 기록',body:'오늘도 반가워요.',source:'ai'}};}}};
 const tree=mount(ContentEditorPage,model);
 try{
  assert.equal(tree.root.findByProps({label:'본문'}).props.rows,2);
  await act(async()=>button(tree,'AI로 내용 작성').props.onClick());
  assert.equal(calls[0].category,'일상');
  assert.equal(tree.root.findByProps({label:'본문'}).props.value,'오늘도 반가워요.');
 }finally{act(()=>tree.unmount());probe.close();}
});

// 2026-11-23 user request (C 테스트, dev 실측: 가입 후 게시글 작성이 빈 화면): the trial draft linked at sign-up continues in the member's
// new post; it is removed only after a save succeeds. A trial draft that was not linked (still the guest's) is neither loaded nor removed.
test('member editor continues a trial draft linked at sign-up; an unlinked guest draft is left alone',async()=>{
 const KEY='crefans:guest-trial-draft',store=new Map(),prev=global.localStorage;global.localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
 const probe=fixtureHook(),saved=[];
 const model={...probe.model,contents:[],actions:{...probe.model.actions,saveContent:async input=>{saved.push(input);return {success:true,data:{message:'게시',id:'p1'}};}}};
 const draft={at:Date.now(),media:[{id:'up1',type:'image',url:'/api/v1/media/up1/file'},{id:'ai1',type:'image',url:'/api/v1/media/ai1/file',aiGenerated:true}],title:'체험 제목',body:'체험 본문'};
 let tree;
 try{
  store.set(KEY,JSON.stringify({...draft,owner:'guest:abc'}));
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/studio',memberMode:true,draftOwner:'m1'}));});
  assert.equal(tree.root.findByProps({label:'제목'}).props.value,'','a guest-owned draft is not loaded');assert.ok(store.has(KEY),'and not removed');
  await act(async()=>tree.unmount());
  store.set(KEY,JSON.stringify({...draft,owner:'member:m1'}));
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/studio',memberMode:true,draftOwner:'m1'}));});
  assert.equal(tree.root.findByProps({label:'제목'}).props.value,'체험 제목');assert.equal(tree.root.findByProps({label:'본문'}).props.value,'체험 본문');
  assert.match(json(tree),/체험에서 작성하던 내용을 이어서 불러왔어요/);
  await act(async()=>button(tree,'지금 게시하기').props.onClick());
  assert.equal(saved.length,1);assert.deepEqual(saved[0].media.map(m=>m.id),['up1','ai1'],'own photo and AI photo both go into the member post');assert.equal(saved[0].status,'published');
  assert.ok(!store.has(KEY),'cleared after the save');
  await act(async()=>tree.unmount());
  store.set(KEY,JSON.stringify({...draft,owner:'member:m2'}));
  await act(async()=>{tree=create(React.createElement(ContentEditorPage,{model,basePath:'/studio',memberMode:true,draftOwner:'m1'}));});
  assert.equal(tree.root.findByProps({label:'제목'}).props.value,'','another member\'s draft is not loaded');
 }finally{if(tree)await act(async()=>tree.unmount());probe.close();global.localStorage=prev;}
});
