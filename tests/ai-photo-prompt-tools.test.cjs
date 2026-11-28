const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer');
const previousDocument=global.document;global.document={body:{}};test.after(()=>{if(previousDocument===undefined)delete global.document;else global.document=previousDocument;});
const {loadTypeScript}=require('./load-typescript.cjs');global.IS_REACT_ACT_ENVIRONMENT=true;
const el=React.createElement,text=node=>typeof node==='string'?node:[true,'true'].includes(node?.props?.['aria-hidden'])?'':(node?.children||[]).map(text).join('');
const {AiPhotoPromptTools}=loadTypeScript('components/crefans/studio/AiPhotoPromptTools.tsx',{
 'react-dom':{createPortal:children=>children},
 'next/link':({children,...props})=>el('a',props,children),'next/image':props=>el('img',props),
 '@/components/ui/Primitives':{Dialog:({open,title,onClose,children})=>open?el('section',{'aria-label':title,onClose},children):null,Field:({label,...props})=>el('input',{'aria-label':label,...props}),TextAreaField:({label,...props})=>el('textarea',{'aria-label':label,...props})},
 '@/components/ui/DelayedSpinner':{DelayedSpinner:()=>el('span',null,'loading')},
});
const ok=data=>({success:true,data,errorMessage:null,errorCode:null});
const button=(r,label)=>r.root.find(node=>node.type==='button'&&text(node).replace('›','').trim()===label);
async function mount({value='원문',member=true,model}={}){
 let r,change,latest=value;
 function View(){const [current,setValue]=React.useState(value);change=setValue;latest=current;return el(AiPhotoPromptTools,{value:current,onChange:setValue,member,model,signupHref:'/signup'});}
 await act(async()=>{r=create(el(View))});return{r,get value(){return latest},set:async value=>act(async()=>change(value)),click:async label=>{await act(async()=>button(r,label).props.onClick());if(/^(일본어|중국어|영어|한국어)(로 변경)?$/.test(label)){const confirm=r.root.findAll(n=>n.type==='button'&&text(n)==='변경하기');if(confirm.length)await act(async()=>confirm[0].props.onClick());}},close:async()=>act(async()=>r.unmount())};
}
function libraryModel(){let items=[{id:'00000000-0000-0000-0000-000000000001',title:'기본 자세',prompt:'얼굴은 유지하고 자세만 바꿔 줘.',updatedAt:'2026-11-28T00:00:00Z'}],calls=[];return {calls,get items(){return items},model:{owner:'member',translate:async({language})=>ok({prompt:'translated-'+language}),library:{list:async()=>{calls.push('list');return ok({items:[...items]})},save:async input=>{calls.push(input);const item={...input,id:input.id||'00000000-0000-0000-0000-000000000002',updatedAt:new Date().toISOString()};items=[item,...items.filter(old=>old.id!==item.id)];return ok({item})},remove:async id=>{calls.push({remove:id});items=items.filter(item=>item.id!==id);return ok({removed:true})}}}};}
test('language buttons stay visible, empty input disables them, and guest library opens the watermark-style member offer without API calls',async()=>{
 const store=libraryModel(),view=await mount({value:'',member:false,model:store.model});
 for(const label of ['일본어','중국어','한국어','영어'])assert.equal(button(view.r,label).props.disabled,true);
 await view.click('자주 쓰는 프롬프트');assert.match(text(view.r.toJSON()),/회원만 보관할 수 있어요/);assert.match(text(view.r.toJSON()),/회원가입하고 프롬프트 보관하기/);assert.deepEqual(store.calls,[]);
 await view.click('지금 쓰던 문장으로 계속하기');assert.equal(view.value,'');await view.close();
});
test('each language sends only current text and selected language, and applies successful translation',async()=>{
 const calls=[],view=await mount({model:{translate:async input=>{calls.push(input);return ok({prompt:'translated-'+input.language})}}});
 for(const [label,language] of [['일본어','ja'],['중국어','zh'],['한국어','ko'],['영어','en']]){const before=view.value;await view.click(label);assert.deepEqual(calls.at(-1),{prompt:before,language});assert.equal(view.value,'translated-'+language);}
 await view.close();
});
test('duplicate translate taps make one call and a late response cannot overwrite text edited during translation',async()=>{
 let release,calls=0;const view=await mount({model:{translate:()=>{calls++;return new Promise(resolve=>release=resolve)}}});
 await act(async()=>button(view.r,'일본어').props.onClick());const click=button(view.r,'변경하기').props.onClick;await act(async()=>{click();click()});assert.equal(calls,1);assert.equal(button(view.r,'영어').props.disabled,true);
 await view.set('새로 작성한 문장');await act(async()=>release(ok({prompt:'old response'})));assert.equal(view.value,'새로 작성한 문장');assert.match(text(view.r.toJSON()),/번역 결과를 적용하지 않았어요/);assert.equal(button(view.r,'영어').props.disabled,false);await view.close();
});
test('failed, thrown and oversized translation leave the original intact and allow retry',async()=>{
 let attempt=0;const view=await mount({model:{translate:async()=>{attempt++;if(attempt===1)return{success:false,errorMessage:'변환 실패'};if(attempt===2)throw Error('network');if(attempt===3)return ok({prompt:'x'.repeat(2001)});return ok({prompt:'done'})}}});
 for(let i=0;i<3;i++){await view.click('영어');assert.equal(view.value,'원문');assert.ok(view.r.root.findByProps({role:'alert'}));}
 await view.click('영어');assert.equal(view.value,'done');await view.close();
});
test('member can store current text, reopen persisted list, search, edit and remove with confirmation',async()=>{
 const store=libraryModel(),view=await mount({model:store.model});await view.click('자주 쓰는 프롬프트');await view.click('프롬프트 추가');
 const title=()=>view.r.root.findByProps({'aria-label':'프롬프트 이름'}),prompt=()=>view.r.root.findByProps({'aria-label':'보관할 프롬프트'});
 assert.equal(prompt().props.value,'원문');await act(async()=>title().props.onChange({target:{value:' 내 문장 '}}));await act(async()=>button(view.r,'보관하기').props.onClick());assert.equal(store.items[0].title,'내 문장');assert.equal(store.items[0].prompt,'원문');
 await act(async()=>view.r.root.findByProps({'aria-label':'자주 쓰는 프롬프트'}).props.onClose());await view.click('자주 쓰는 프롬프트');assert.equal(store.calls.filter(call=>call==='list').length,2);
 await act(async()=>view.r.root.findByProps({'aria-label':'프롬프트 검색'}).props.onChange({target:{value:'내 문장'}}));assert.doesNotMatch(text(view.r.toJSON()),/기본 자세/);
 await act(async()=>view.r.root.findByProps({'aria-label':'내 문장 수정'}).props.onClick());await act(async()=>title().props.onChange({target:{value:'수정 이름'}}));await act(async()=>button(view.r,'보관하기').props.onClick());assert.equal(store.items.length,2);assert.equal(store.items[0].title,'수정 이름');
 await act(async()=>view.r.root.findByProps({'aria-label':'프롬프트 검색'}).props.onChange({target:{value:''}}));await act(async()=>view.r.root.findByProps({'aria-label':'수정 이름 삭제'}).props.onClick());assert.equal(store.items.length,2);await view.click('취소');assert.equal(store.items.length,2);
 await act(async()=>view.r.root.findByProps({'aria-label':'수정 이름 삭제'}).props.onClick());await act(async()=>view.r.root.findByProps({'aria-label':'프롬프트 삭제'}).find(node=>node.type==='button'&&text(node)==='삭제').props.onClick());assert.equal(store.items.length,1);await view.close();
});
test('loading a saved prompt asks before replacing existing text and cancellation keeps the draft',async()=>{
 const store=libraryModel(),view=await mount({model:store.model});await view.click('자주 쓰는 프롬프트');const pick=()=>view.r.root.find(node=>node.type==='button'&&node.props['aria-label']==='기본 자세 불러오기');
 await act(async()=>pick().props.onClick());assert.equal(view.value,'원문');await view.click('취소');assert.equal(view.value,'원문');await act(async()=>pick().props.onClick());await view.click('문장 바꾸기');assert.equal(view.value,store.items[0].prompt);await view.close();
});
test('save failure preserves entered name/content and reports no completion',async()=>{
 const model={translate:async()=>ok({prompt:'x'}),library:{list:async()=>ok({items:[]}),save:async()=>({success:false,errorMessage:'저장 실패'}),remove:async()=>ok({removed:true})}},view=await mount({model});await view.click('자주 쓰는 프롬프트');await view.click('프롬프트 추가');await act(async()=>view.r.root.findByProps({'aria-label':'프롬프트 이름'}).props.onChange({target:{value:'초안'}}));await act(async()=>button(view.r,'보관하기').props.onClick());assert.equal(view.r.root.findByProps({'aria-label':'프롬프트 이름'}).props.value,'초안');assert.equal(view.r.root.findByProps({'aria-label':'보관할 프롬프트'}).props.value,'원문');assert.match(text(view.r.toJSON()),/저장 실패/);assert.doesNotMatch(text(view.r.toJSON()),/프롬프트를 보관했어요/);await view.close();
});

test('closing/reopening the library ignores an earlier list response that arrives last',async()=>{
 const requests=[],model={translate:async()=>ok({prompt:'x'}),library:{list:()=>new Promise(resolve=>requests.push(resolve)),save:async()=>{},remove:async()=>{}}};
 const view=await mount({model});await view.click('자주 쓰는 프롬프트');assert.equal(button(view.r,'프롬프트 추가').props.disabled,true);
 await act(async()=>view.r.root.findByProps({'aria-label':'자주 쓰는 프롬프트'}).props.onClose());await view.click('자주 쓰는 프롬프트');
 await act(async()=>requests[1](ok({items:[{id:'new',title:'최신 목록',prompt:'new',updatedAt:'now'}]})));await act(async()=>requests[0](ok({items:[{id:'old',title:'오래된 목록',prompt:'old',updatedAt:'before'}]})));
 assert.match(text(view.r.toJSON()),/최신 목록/);assert.doesNotMatch(text(view.r.toJSON()),/오래된 목록/);await view.close();
});

test('controls follow original, Japanese, Chinese, English, Korean order and original restores the first pre-translation text',async()=>{
 let count=0;const view=await mount({value:'처음 쓴 문장',model:{translate:async({language})=>{count++;return ok({prompt:'translated-'+language})}}});
 const group=view.r.root.findByProps({role:'group'});assert.deepEqual(group.findAllByType('button').map(text),['원본','일본어','중국어','영어','한국어']);assert.equal(button(view.r,'원본').props.disabled,true);
 await view.click('일본어');await view.click('영어');assert.equal(view.value,'translated-en');await view.click('원본');assert.equal(view.value,'처음 쓴 문장');assert.equal(count,2);await view.close();
});
test('restoring original cancels a pending translation so its late result cannot replace the restored text',async()=>{
 let count=0,release;const view=await mount({value:'보존할 원문',model:{translate:async()=>++count===1?ok({prompt:'first translation'}):new Promise(resolve=>release=resolve)}});
 await view.click('일본어');await view.click('중국어');await view.click('원본');assert.equal(view.value,'보존할 원문');await act(async()=>release(ok({prompt:'late translation'})));assert.equal(view.value,'보존할 원문');assert.equal(count,2);await view.close();
});

test('language click only opens confirmation; cancel makes no API call or edit and confirm translates once',async()=>{
 const calls=[],view=await mount({value:'보존할 문장',model:{translate:async input=>{calls.push(input);return ok({prompt:'translated'})}}});
 for(const label of ['일본어','중국어','영어','한국어']){
  await act(async()=>button(view.r,label).props.onClick());assert.equal(calls.length,0);assert.equal(view.value,'보존할 문장');assert.match(text(view.r.toJSON()),new RegExp('현재 입력한 내용을 '+label+'로 변경하시겠어요'));assert.match(text(view.r.toJSON()),/원본.*번역 전 문장/);await view.click('취소');assert.equal(calls.length,0);assert.equal(view.value,'보존할 문장');
 }
 await act(async()=>button(view.r,'영어').props.onClick());await view.click('변경하기');assert.equal(calls.length,1);assert.deepEqual(calls[0],{prompt:'보존할 문장',language:'en'});assert.equal(view.value,'translated');await view.close();
});
