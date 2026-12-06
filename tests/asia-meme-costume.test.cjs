const {test}=require('node:test'),assert=require('node:assert/strict');
const {loadTypeScript}=require('./load-typescript.cjs');
test('Asian meme set is selectable as female cosplay and keeps original pose',()=>{
 const c=loadTypeScript('lib/crefans/ai-photo-costumes.ts');
 const category=c.costumePickerOptions().find(x=>x.value==='asia-meme');assert.equal(category.label,'아시아 밈');
 const outfit=c.cosplayCostumes.find(x=>x.id==='a80e17');assert.ok(outfit);assert.equal(outfit.category,'asia-meme');
 assert.equal(c.aiPhotoCostumeGender(outfit),'female');assert.equal(c.aiPhotoCostumeAvailable(outfit,'male'),false);assert.equal(c.aiPhotoCostumeAvailable(outfit,'female'),true);
 assert.equal(c.isFranchiseCostume(outfit),false);
 const request=c.aiPhotoCostumeRequest([{kind:'outfit',prompt:outfit.prompt}]);assert.deepEqual(request.costumeIds,['a80e17']);assert.equal(request.presets[0].kind,'outfit');assert.equal(request.presets[0].prompt,'의상 참조 사진 1의 코디를 적용해줘.');
});
test('Chinese fire performer is a female Asian meme costume with a torch and independent selection ID',()=>{
 const c=loadTypeScript('lib/crefans/ai-photo-costumes.ts'),outfit=c.cosplayCostumes.find(x=>x.id==='0f9fcb');
 assert.equal(outfit.name,'중국 파이리');assert.equal(outfit.category,'asia-meme');assert.equal(c.aiPhotoCostumeGender(outfit),'female');assert.equal(c.aiPhotoCostumeAvailable(outfit,'male'),false);assert.equal(c.isFranchiseCostume(outfit),false);assert.match(outfit.accessories,/횃불/);
 const request=c.aiPhotoCostumeRequest([{kind:'outfit',prompt:outfit.prompt}]);assert.deepEqual(request.costumeIds,['0f9fcb']);assert.equal(request.presets[0].prompt,'의상 참조 사진 1의 코디를 적용해줘.');
});
