const test=require('node:test'),assert=require('node:assert/strict'),React=require('react');
const {create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
// 2026-12-09 user request: a signed-out visitor can like a post (the server identifies the browser by cookie and limits per network).
// Follow and save still ask to sign in.
const ok=data=>({success:true,data,errorMessage:null,errorCode:null}),failed={success:false,data:null,errorMessage:'x',errorCode:'X'};
const post={id:'p1',creatorId:'c1',title:'t',body:'b',image:'',requiredRank:0,likes:2,comments:0};
const boot=()=>({signedIn:false,ownCreatorIds:[],viewer:{name:'',handle:'',bio:'',image:''},data:{creators:[],posts:[post],creatorPlans:{},plans:[],notifications:[],paymentHistory:[],messages:{},faqs:[],categories:[],followers:[]},following:[],liked:[],saved:[],subscriptions:[],read:[],messagesByCreator:{},account:{stats:{posts:0,followers:0},preferences:{},blockedCreatorIds:[],paymentMethods:[],tickets:[],route:{profileTab:null}},accountActions:{},basePath:'/service',canAccess:()=>true});
test('signed-out like is sent and reflected; follow and save still need sign-in',async t=>{
 const previous=global.document;global.document={visibilityState:'visible',addEventListener(){},removeEventListener(){}};
 const calls=[];let value;
 const {useServiceModel}=loadTypeScript('features/service/useServiceModel.ts',{
  'next/navigation':{usePathname:()=>'/service/feed',useSearchParams:()=>new URLSearchParams('')},'./useDirectoryModel':{useDirectoryModel:()=>({})},
  '@/lib/api/identity':{verifyIdentity:async()=>failed},'@/lib/api/funnel':{rememberEntrySource(){},signupSource:()=>null},'@/lib/crefans/referral':{rememberReferral(){},storedReferral:()=>null},'@/lib/analytics/posthog':{captureEvent(){}},'./useGuestTrialModel':{clearGuestTrial(){},hasGuestTrial:()=>false},'@/lib/crefans/advisor':{advisorClientId:()=>''},'@/lib/api/billing':{startBillingRegistration:async()=>failed},
  '@/lib/api/platform':{platformRequest:async(path,body,method=body===undefined?'GET':'POST')=>{if(path.startsWith('/bootstrap'))return ok(boot());if(path==='/common')return ok({});if(method==='GET')return ok({posts:[post],creators:[],nextCursor:null});calls.push([path,method,body]);return ok({message:'저장했습니다.'});}}
 });
 function Probe(){value=useServiceModel();return null;}
 let tree;await act(async()=>{tree=create(React.createElement(Probe));});t.after(()=>{act(()=>tree.unmount());global.document=previous;});
 assert.equal(value.model.signedIn??value.state?.signedIn??false,false);
 await act(async()=>{value.model.toggleLike('p1');await new Promise(r=>setTimeout(r,0));});
 assert.equal(calls.length,1);assert.equal(calls[0][0],'/posts/p1/like');assert.ok(value.model.liked.includes('p1'));
 await act(async()=>{value.model.toggleSave('p1');value.model.toggleFollow('c1');await new Promise(r=>setTimeout(r,0));});
 assert.equal(calls.length,1,'save/follow not sent while signed out');
});
