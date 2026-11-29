const test=require('node:test'),a=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const styles=new Proxy({},{get:(_,k)=>k});
const {shareTitle,christmasShareTitle}=loadTypeScript('lib/crefans/shared-result.ts');
const {kakaoShareTemplate}=loadTypeScript('lib/browser/post-share.ts');
const {AiResultShare}=loadTypeScript('components/crefans/studio/AiResultShare.tsx',{'./ai-photo.module.css':{__esModule:true,default:styles},'@/components/ui/Primitives':{Dialog:({children})=>React.createElement('section',null,children)},'@/lib/browser/post-share':{kakaoJavaScriptKey:'test-public-key',prepareKakaoShare:async()=>{},kakaoShareTemplate}});
test('result sharing sends exactly one Kakao feed card; generic shares contain URL and title only',async()=>{
 const sent=[],native=[],reports=[],url='https://crefans.com/r/'+'a'.repeat(32);
 global.window={Kakao:{isInitialized:()=>true,Share:{sendDefault:data=>sent.push(data)}}};Object.defineProperty(global,'navigator',{configurable:true,value:{share:async data=>native.push(data),clipboard:{writeText:async()=>{}}}});
 for(const title of [shareTitle,christmasShareTitle]){let tree;try{
  await act(async()=>{tree=create(React.createElement(AiResultShare,{item:{id:'m',url:'/private'},title,eligible:false,createLink:async()=>url,onClose(){},onReport:r=>reports.push(r)}));});
  const button=text=>tree.root.findAllByType('button').find(b=>b.props.children===text);
  await act(async()=>button('카카오톡으로 결과 공유').props.onClick());let data=sent.at(-1);a.equal(data.objectType,'feed');a.equal(data.content.title,title);a.equal(data.content.link.webUrl,url);a.equal(data.content.imageUrl,'https://crefans.com/api/v1/media/result-shares/'+'a'.repeat(32)+'/preview.jpg');a.equal(data.buttons.length,1);a.equal(data.buttons[0].title,'결과 보기');a.equal('files' in data,false);a.equal('text' in data,false);
  await act(async()=>button('결과 링크 공유').props.onClick());a.deepEqual(native.at(-1),{url,title});
 }finally{if(tree)await act(async()=>tree.unmount());}}
 a.equal(sent.length,2);a.equal(reports.filter(r=>r.method==='kakao').length,2);delete global.window;delete global.navigator;
});
test('failed result-link creation disables sending and never falls back to /s or file sharing',async()=>{let tree;try{await act(async()=>{tree=create(React.createElement(AiResultShare,{item:{id:'m',url:'/m'},eligible:false,createLink:async()=>{throw Error('공유할 수 없는 결과예요.');},onClose(){},onReport(){}}));});a.match(JSON.stringify(tree.toJSON()),/공유할 수 없는 결과/);for(let b of tree.root.findAllByType('button'))a.equal(b.props.disabled,true);}finally{if(tree)await act(async()=>tree.unmount());}});
test('Christmas preset survives draft restore and selects the seasonal title',()=>{
 const {saveGuestTrialDraft,loadGuestTrialDraft}=loadTypeScript('lib/crefans/guest-trial-draft.ts');const {shareTitleForPresets}=loadTypeScript('lib/crefans/shared-result.ts');const {aiPhotoCostumes}=loadTypeScript('lib/crefans/ai-photo-costumes.ts');const christmas=aiPhotoCostumes.find(c=>c.category==='christmas').image;const store=new Map();global.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 try{saveGuestTrialDraft('g',{media:[{id:'m',url:'/m',type:'image',aiGenerated:true,aiSharePresets:[christmas,'https://evil.test/a.webp','/brand/ai-photo/../a.webp']}],title:'',body:''});const draft=loadGuestTrialDraft('g');a.deepEqual(draft.media[0].aiSharePresets,[christmas]);a.equal(shareTitleForPresets(draft.media[0].aiSharePresets),christmasShareTitle);}finally{delete global.localStorage;}
});
