const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),{loadTypeScript}=require('./load-typescript.cjs');
test('guest editor model creates selected result URL and exposes failures without a landing fallback',async()=>{
 const sent=[];let fail=false;global.window={location:{origin:'https://www-dev.crefans.com'}};
 const mocks={react:{useState:init=>[init,()=>{}],useCallback:fn=>fn,useEffect(){}},'@/lib/api/platform':{platformRequest:async(path,body)=>{sent.push({path,body});return fail?{success:false,errorMessage:'링크 생성 실패'}:{success:true,data:{code:'a'.repeat(32)}};}},'@/lib/api/funnel':{rememberEntrySource:()=>({utmCampaign:'christmas'})},'@/lib/design/image-upload':{imageUploadMaxBytes:1,imageUploadMaxLabel:'1B'},'@/lib/design/image-optimize':{optimizeImage:async f=>f},'./useStudioModel':{aiPhotoEditBody:x=>x},'@/lib/analytics/posthog':{aiProps:()=>({}),captureEvent(){},setReplayUnmasked(){}},'@/lib/api/share-report':{reportShare(){}}};
 try{const model=loadTypeScript('features/service/useGuestTrialModel.ts',mocks).useGuestTrialModel(false);a.equal(await model.createResultLink('selected-result'),'https://www-dev.crefans.com/r/'+'a'.repeat(32));a.deepEqual(sent[0],{path:'/media/result-shares',body:{mediaId:'selected-result',campaign:'christmas'}});fail=true;await a.rejects(model.createResultLink('selected-result'),/링크 생성 실패/);}finally{delete global.window;}
});
test('service and editor inject result link into the existing share sheet independently of reward eligibility',()=>{
 a.match(fs.readFileSync('components/service/GuestTrialPage.tsx','utf8'),/createResultLink:guest.createResultLink/);
 a.match(fs.readFileSync('components/crefans/studio/ManagementPages.tsx','utf8'),/createLink=\{guest\?\.createResultLink\?\(\)=>guest.createResultLink!\(editorShare.id\):undefined\}/);
});
