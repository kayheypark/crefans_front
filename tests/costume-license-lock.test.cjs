// 2026-11-30 user request: a costume category under license review cannot be used; picking it shows a short alert.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),React=require('react'),{create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
const el=React.createElement;
function hookWith(response){
 const mod=loadTypeScript('lib/crefans/use-costume-license-options.ts',{'@/lib/api/platform':{platformRequest:()=>response}});
 let value;function Probe(){value=mod.useCostumeLicenseOptions();return null;}
 return {mod,render:async()=>{let r;await act(async()=>{r=create(el(Probe));});await act(async()=>{await Promise.resolve();});r.unmount();return value;}};
}
test('only categories outside the signed list are locked, once the list has loaded',async()=>{
 const {render,mod}=hookWith(Promise.resolve({success:true,data:['christmas','general']}));
 const value=await render();
 const original=loadTypeScript('lib/crefans/ai-photo-costumes.ts').costumePickerOptions().map(o=>o.value);
 const available=original.filter(v=>['christmas','general'].includes(v));
 assert.deepEqual(value.options.map(o=>o.value),[...available,...original.filter(v=>!available.includes(v))]);
 assert.equal(value.isLocked('christmas'),false);assert.equal(value.isLocked('general'),false);
 assert.equal(value.isLocked('bluearchive'),true);assert.equal(value.isLocked('nikke'),true);assert.equal(value.isLocked(undefined),false);
 assert.equal(value.options.find(o=>o.value==='nikke').status,mod.COSTUME_LICENSE_PENDING);assert.equal(value.options.find(o=>o.value==='christmas').status,undefined);
});
test('an unavailable status blocks nothing (signed categories never get stuck)',async()=>{
 const {render}=hookWith(Promise.reject(new Error('down')));
 const value=await render();assert.equal(value.isLocked('nikke'),false);assert.equal(value.isLocked('christmas'),false);
});
test('the alert says it is unavailable and offers Christmas or general costumes',async()=>{
 const Dialog=({open,title,children})=>open?el('section',{title},children):null;
 const {CostumeLicenseAlert}=loadTypeScript('components/crefans/studio/CostumeLicenseAlert.tsx',{'@/components/ui/Primitives':{Dialog},'@/components/ui/DialogActions':{DialogActions:({children})=>el('div',null,children)},'../ServiceUI':{Action:({children,variant,...props})=>el('button',props,children)}});
 let closed=0,christmas=0,r;
 await act(async()=>{r=create(el(CostumeLicenseAlert,{open:true,onClose:()=>closed++,onChristmas:()=>christmas++}));});
 const text=JSON.stringify(r.toJSON());assert.match(text,/현재 라이선스 확인 중이며 이용이 불가합니다/);assert.match(text,/크리스마스나 일반 의상을 사용해 보세요/);
 const buttons=r.root.findAllByType('button');await act(async()=>buttons.find(b=>b.children.includes('크리스마스 의상 보기')).props.onClick());assert.equal(christmas,1);
 await act(async()=>buttons.find(b=>b.children.includes('닫기')).props.onClick());assert.equal(closed,1);
});
test('editor and landing guard the category picker, costume picks and generation with the lock',()=>{
 const dialog=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8'),landing=fs.readFileSync('components/service/AiPhotoLanding.tsx','utf8');
 assert.match(dialog,/onChange=\{value=>\{if\(costumeLocked\(value\)\)\{setLicenseAlert\(true\);return;\}/);
 assert.match(dialog,/async function pickPreset\(value:string\)\{\n  if\(value!==AI_PHOTO_KEEP_ORIGINAL&&!isPresetSelected\(value\)&&lockedOutfit/);
 assert.match(dialog,/if\(lockedOutfit\(selectedPresets\)\)\{setLicenseAlert\(true\);return;\}/);
 assert.match(landing,/onChange=\{value=>\{if\(costumeLocked\(value\)\)\{setLicenseAlert\(true\);return;\}/);
 assert.match(landing,/costumeLocked\(costumes\.find\(item=>item\.prompt===value\)\?\.category\)\)\{setLicenseAlert\(true\);return;\}/);
 assert.match(landing,/useState<AiPhotoCostumeCategory>\('christmas'\)/);
});
