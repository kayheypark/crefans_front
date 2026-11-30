const test=require('node:test'),a=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const styles=new Proxy({},{get:(_,k)=>k});
const {shareTitle,christmasShareTitle}=loadTypeScript('lib/crefans/shared-result.ts');
const {AiResultShare}=loadTypeScript('components/crefans/studio/AiResultShare.tsx',{'./ai-photo.module.css':{__esModule:true,default:styles},'@/components/ui/Primitives':{Dialog:({children})=>React.createElement('section',null,children)},'./AiFriendShare':{AiFriendShare:props=>React.createElement('friend-picker',props)}});
test('friend picker only reports a share after the server confirms delivery; cancellation and link copy do not grant attempts',async()=>{
 const url='https://crefans.com/r/'+'a'.repeat(32),reports=[],bonuses=[],copied=[];
 Object.defineProperty(global,'navigator',{configurable:true,value:{clipboard:{writeText:async data=>copied.push(data)}}});
 for(const title of [shareTitle,christmasShareTitle]){
  let tree;
  try{
   await act(async()=>{tree=create(React.createElement(AiResultShare,{item:{id:'m',url:'/private'},title,eligible:false,createLink:async()=>({url,friendSharing:true,sharesLeft:10}),onClose(){},onReport:r=>reports.push(r),onFriendSent:r=>bonuses.push(r)}));});
   const button=t=>tree.root.findAllByType('button').find(b=>b.props.children===t);
   const before=bonuses.length;
   await act(async()=>button('친구에게 공유하기').props.onClick());
   let picker=tree.root.findByType('friend-picker');a.equal(picker.props.title,title);a.equal(picker.props.code,'a'.repeat(32));
   await act(async()=>picker.props.onBack());await act(async()=>button('링크 복사').props.onClick());a.equal(bonuses.length,before);
   await act(async()=>button('친구에게 공유하기').props.onClick());
   await act(async()=>tree.root.findByType('friend-picker').props.onSent({sharesLeft:9,shareBonus:3}));
   a.equal(bonuses.length,before+1);
  }finally{if(tree)await act(async()=>tree.unmount());}
 }
 a.deepEqual(copied,[url,url]);a.equal(reports.filter(r=>r.method==='kakao').length,2);delete global.navigator;
});
test('failed result-link creation disables sending and never falls back to /s or file sharing',async()=>{let tree;try{await act(async()=>{tree=create(React.createElement(AiResultShare,{item:{id:'m',url:'/m'},eligible:false,createLink:async()=>{throw Error('공유할 수 없는 결과예요.');},onClose(){},onReport(){}}));});a.match(JSON.stringify(tree.toJSON()),/공유할 수 없는 결과/);for(let b of tree.root.findAllByType('button'))a.equal(b.props.disabled,true);}finally{if(tree)await act(async()=>tree.unmount());}});
test('Christmas preset survives draft restore and selects the seasonal title',()=>{
 const {saveGuestTrialDraft,loadGuestTrialDraft}=loadTypeScript('lib/crefans/guest-trial-draft.ts');const {shareTitleForPresets}=loadTypeScript('lib/crefans/shared-result.ts');const {aiPhotoCostumes}=loadTypeScript('lib/crefans/ai-photo-costumes.ts');const christmas=aiPhotoCostumes.find(c=>c.category==='christmas').image;const store=new Map();global.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 try{saveGuestTrialDraft('g',{media:[{id:'m',url:'/m',type:'image',aiGenerated:true,aiSharePresets:[christmas,'https://evil.test/a.webp','/brand/ai-photo/../a.webp']}],title:'',body:''});const draft=loadGuestTrialDraft('g');a.deepEqual(draft.media[0].aiSharePresets,[christmas]);a.equal(shareTitleForPresets(draft.media[0].aiSharePresets),christmasShareTitle);}finally{delete global.localStorage;}
});
