const test=require('node:test'),assert=require('node:assert/strict'),{loadTypeScript}=require('./load-typescript.cjs');
const S=loadTypeScript('lib/crefans/shared-result.ts'),C=loadTypeScript('lib/crefans/ai-photo-costumes.ts');
test('Christmas titles follow the shared result preset, including male cards',()=>{
 for(const costume of C.aiPhotoCostumes.filter(c=>c.category==='christmas'))for(const image of [costume.image,C.aiPhotoCostumeAppearance(costume,'male').image])assert.equal(S.shareTitleForPresets([image]),S.christmasShareTitle);
 assert.equal(S.shareTitleForPresets([]),S.shareTitle);
 assert.equal(S.shareTitleForPresets(['/unknown/christmas.jpg']),S.shareTitle);
 assert.equal(S.shareTitleForPresets([C.aiPhotoCostumes.find(c=>c.category==='nikke').image]),S.shareTitle);
});

test('result page metadata applies the Christmas title to page, Open Graph and Twitter',async()=>{
 const result={presets:[C.aiPhotoCostumes.find(c=>c.category==='christmas').image]};
 const saved=global.fetch;global.fetch=async()=>({ok:true,status:200,json:async()=>({data:result})});
 try{
  const page=loadTypeScript('app/r/[code]/page.tsx',{'next/headers':{headers:async()=>new Map([['host','www-dev.crefans.com']]),cookies:async()=>new Map()},'next/navigation':{notFound(){throw Error('404');}},react:{cache:fn=>fn},'./shared-result':{__esModule:true,default:()=>null}});
  const metadata=await page.generateMetadata({params:Promise.resolve({code:'a'.repeat(32)})});
  assert.equal(metadata.title,S.christmasShareTitle);assert.equal(metadata.openGraph.title,S.christmasShareTitle);assert.equal(metadata.twitter.title,S.christmasShareTitle);
  result.presets=[];const normal=await page.generateMetadata({params:Promise.resolve({code:'b'.repeat(32)})});assert.equal(normal.title,S.shareTitle);assert.equal(normal.openGraph.title,'내 사진으로 AI 필터 써봤어. 어때? | 크레팬스');
 }finally{global.fetch=saved;}
});
