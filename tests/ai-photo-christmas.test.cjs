const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),{loadTypeScript}=require('./load-typescript.cjs');
const C=loadTypeScript('lib/crefans/ai-photo-costumes.ts');
test('Christmas collection binds six original costumes and preserves existing categories',()=>{
 const releases=loadTypeScript('lib/crefans/ai-photo-releases.ts').aiPhotoPresetReleases;
 const items=C.aiPhotoCostumes.filter(c=>c.category==='christmas');
 assert.deepEqual(items.map(c=>c.name),['산타걸','산타','루돌프','성냥팔이소녀','장발장','파티복']);
 assert.deepEqual(C.aiPhotoCostumeCategories.filter(c=>c.value!=='christmas').map(c=>c.value),['general','bluearchive','genshin','nikke','chainsaw-man','overwatch','aot','demon-slayer','jujutsu','diablo']);
 assert.equal(new Set(C.aiPhotoCostumes.map(c=>c.id)).size,C.aiPhotoCostumes.length);
 for(const item of items){
  assert.ok(releases.some(r=>r.kind==='costume'&&r.key===item.id&&r.category==='christmas'&&r.addedAt&&r.active));
  assert.equal(C.isFranchiseCostume(item),false);assert.match(item.id,/^[a-f0-9]{6}$/);
  assert.ok(fs.existsSync('public'+item.image));
  const result=C.aiPhotoCostumeRequest([{kind:'outfit',prompt:item.prompt}]);
  assert.deepEqual(result.costumeIds,[item.id]);
  assert.equal(result.presets[0].prompt,'의상 참조 사진 1의 코디를 적용해줘.');
 }
 assert.equal(C.isFranchiseCostume(C.aiPhotoCostumes.find(c=>c.category==='nikke')),true);
});
