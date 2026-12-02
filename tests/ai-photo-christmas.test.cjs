const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),{loadTypeScript}=require('./load-typescript.cjs');
const C=loadTypeScript('lib/crefans/ai-photo-costumes.ts');
test('Christmas collection binds pink bunny Santa, Santa bikini and six original costumes and preserves existing categories',()=>{
 const releases=loadTypeScript('lib/crefans/ai-photo-releases.ts').aiPhotoPresetReleases;
 const items=C.aiPhotoCostumes.filter(c=>c.category==='christmas');
 assert.deepEqual(items.map(c=>c.name),['핑크 바니 산타','산타 비키니','산타걸','산타할아버지','루돌프','성냥팔이소녀','장발장','파티복']);
 assert.deepEqual(C.aiPhotoCostumeCategories.filter(c=>c.value!=='christmas').map(c=>c.value),['general','bluearchive','genshin','nikke','chainsaw-man','overwatch','aot','demon-slayer','jujutsu','diablo']);
 assert.equal(new Set(C.aiPhotoCostumes.map(c=>c.id)).size,C.aiPhotoCostumes.length);
 for(const item of items){
  assert.ok(releases.some(r=>r.kind==='costume'&&r.key===item.id&&r.category==='christmas'&&r.addedAt&&r.active));
  assert.equal(C.isFranchiseCostume(item),false);assert.match(item.id,/^[a-f0-9]{6}$/);
  assert.ok(fs.existsSync('public'+item.image));
  const result=C.aiPhotoCostumeRequest([{kind:'outfit',prompt:item.prompt}]);
  assert.deepEqual(result.costumeIds,[item.id]);
  assert.equal(result.presets[0].prompt,['의상 참조 사진 1의 코디를 적용해줘.',item.generationDetail].filter(Boolean).join(' '));
 }
 assert.equal(C.isFranchiseCostume(C.aiPhotoCostumes.find(c=>c.category==='nikke')),true);
});

test('male appearance switches garments without changing costume IDs or female choices',()=>{
 const items=C.aiPhotoCostumes.filter(c=>c.category==='christmas');
 assert.deepEqual(items.filter(c=>C.aiPhotoCostumeAvailable(c,'male')).map(c=>C.aiPhotoCostumeAppearance(c,'male').name),['산타할아버지','루돌프','성냥팔이소년','장발장','파티 정장']);
 for(const c of items){
  assert.deepEqual(C.aiPhotoCostumeAppearance(c,'female'),{name:c.name,image:c.image});
  assert.deepEqual(C.aiPhotoCostumeAppearance(c,'original'),{name:c.name,image:c.image});
  assert.ok(fs.existsSync('public'+C.aiPhotoCostumeAppearance(c,'male').image));
 }
 const other=C.aiPhotoCostumes.find(c=>c.category==='nikke');
 assert.deepEqual(C.aiPhotoCostumeAppearance(other,'male'),{name:other.name,image:other.image});
 assert.match(fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8'),/<AiPhotoWardrobe .*targetGender=\{targetGender\}/);
});

test('male confirmation labels and result shopping match menswear',()=>{
 const {aiPhotoSelectionLabels}=loadTypeScript('lib/crefans/ai-photo-labels.ts');
 const {costumeShopLink}=loadTypeScript('lib/crefans/costume-shop-links.ts');
 const party=C.aiPhotoCostumes.find(c=>c.id==='3324f9');
 assert.deepEqual(aiPhotoSelectionLabels([{kind:'outfit',prompt:party.prompt}],[],'male'),['파티 정장']);
 const male=costumeShopLink([party.prompt],'male');assert.equal(male.name,'파티 정장');assert.match(male.image,/party-male/);assert.match(new URL(male.url).searchParams.get('q'),/파티 정장/);
 const female=costumeShopLink([party.prompt],'female');assert.equal(female.name,'파티복');assert.equal(female.image,party.image);
});

test('Santa girl is female-only while Santa Claus stays available to both',()=>{
 const girl=C.aiPhotoCostumes.find(c=>c.id==='b464fe'),santa=C.aiPhotoCostumes.find(c=>c.id==='299249');
 assert.equal(C.aiPhotoCostumeGender(girl),'female');assert.equal(C.aiPhotoCostumeGender(santa),'both');
 assert.equal(C.aiPhotoCostumeAvailable(girl,'male'),false);assert.equal(C.aiPhotoCostumeAvailable(girl,'female'),true);
 for(const gender of ['male','female'])assert.equal(C.aiPhotoCostumeAvailable(santa,gender),true);
 assert.equal(santa.name,'산타할아버지');
});
