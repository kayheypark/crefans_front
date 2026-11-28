const test=require('node:test');
const assert=require('node:assert/strict');
const React=require('react');
const {create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const el=React.createElement;
const rules=loadTypeScript('lib/crefans/ai-photo.ts');
const {mockAiPhotoEdit}=loadTypeScript('components/preview/studio/ai-photo-fixtures.ts');
const dialog=props=>el('section',null,props.children);
const paintedMask=new Blob(['painted-mask'],{type:'image/png'});
let maskCalls=[];
let waitingProps;
const {AiPhotoDialog}=loadTypeScript('components/crefans/studio/AiPhotoDialog.tsx',{'./AiPhotoWaiting':{AiPhotoWaiting:props=>{waitingProps=props;React.useEffect(()=>{props.onGameActive?.(true);},[]);return el('div',{'data-waiting-game':true},props.generating?'생성 중':'사진 준비 게임 중');}},'react-dom':{createPortal:children=>children},'@/components/crefans/studio/useAiPhotoNewExpiry':{useAiPhotoNewExpiry(){}},'next/link':({href,children,...props})=>el('a',{href,...props},children),'./ShopPage':{ShopPage:()=>el('div',null,'상점')},'./AiPhotoMask':{AiPhotoMask:props=>el('div',{'data-mask-editor':true,...props}),buildAiMask:async(...args)=>{maskCalls.push(args);return paintedMask;}},'./ai-photo.module.css':{__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})},'@/components/ui/Primitives':{Chip:({children,...props})=>el('button',props,children),Dialog:({open,children,title,onClose})=>open?el('section',{role:'dialog','aria-label':title,onClose},children):null,TextAreaField:({label,labelAction,...props})=>el(React.Fragment,null,labelAction,el('textarea',{'aria-label':label,...props})),Field:({label,...props})=>el('input',{'aria-label':label,label,...props})}});
const text=node=>typeof node==='string'?node:[true,'true'].includes(node?.props?.['aria-hidden'])?'':(Array.isArray(node)?node:node?.children||[]).map(text).join('');
const photo={id:'p1',type:'image',url:'/p1.png'};
const base={prompt:'벚꽃 아래 앉은 포즈',consent:true,kind:'pose',hasMask:false,remaining:3};

test('completed photo and heart settlement wait for the current game, then show results',async()=>{
 let resolveEdit,r;const events=[];const result=new Promise(resolve=>resolveEdit=resolve);
 await act(async()=>{r=create(el(AiPhotoDialog,{open:true,onClose(){},images:[photo],quota:{remaining:10,limit:10},room:9,onEdit:async input=>{assert.equal(input.deferGameSettlement,true);return result;},onAdd(){},onHeartGame:async input=>{events.push(input.action);return{success:true,data:input.action==='start'?{id:'g',kinds:['heart','heart','heart']}:{earned:0,hearts:0}};}}));});
 const click=async label=>act(async()=>{r.root.find(n=>n.type==='button'&&(text(n)===label||n.props['aria-label']===label)).props.onClick();});
 await click('여성');await click('만들기');await click('이 사진으로 만들기');assert.deepEqual(events,['start']);
 await act(async()=>{resolveEdit({success:true,data:{images:[{id:'made',url:'/made.png',type:'image'}],remaining:9}});});
 assert.match(text(r.toJSON()),/사진 준비 게임 중/);assert.deepEqual(events,['start']);assert.equal(r.root.findAll(n=>n.props['aria-label']==='결과 1').length,0);
 await act(async()=>{waitingProps.onGameActive(false);});assert.deepEqual(events,['start','finish']);assert.match(text(r.toJSON()),/사진이 완성됐어요/);assert.equal(r.root.findAllByProps({'data-waiting-game':true}).length,0);
 await act(async()=>r.unmount());
});
