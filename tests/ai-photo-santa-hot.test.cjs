const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),{loadTypeScript}=require('./load-typescript.cjs');
const C=loadTypeScript('lib/crefans/ai-photo-costumes.ts'),S=loadTypeScript('lib/crefans/shared-result.ts');
test('hot Santa variants inherit Christmas NEW/share rules and keep the requested genders',()=>{
 const girl=C.aiPhotoCostumes.find(c=>c.id==='3e501b'),daddy=C.aiPhotoCostumes.find(c=>c.id==='751f69');
 a.equal(girl.name,'산타 핫걸');a.equal(daddy.name,'산타 핫라버지');a.equal(C.aiPhotoCostumeGender(girl),'female');a.equal(C.aiPhotoCostumeGender(daddy),'both');
 for(const c of [girl,daddy]){a.equal(c.category,'christmas');a.equal(C.isFranchiseCostume(c),false);a.equal(S.shareTitleForPresets([c.image]),S.christmasShareTitle);a.ok(fs.existsSync('public'+c.image));a.deepEqual(C.aiPhotoCostumeRequest([{kind:'outfit',prompt:c.prompt}]).costumeIds,[c.id]);}
 a.equal(C.aiPhotoCostumeAvailable(girl,'male'),false);a.equal(C.aiPhotoCostumeAvailable(girl,'female'),true);
 for(const g of ['male','female'])a.equal(C.aiPhotoCostumeAvailable(daddy,g),true);
 a.equal(new Set(C.aiPhotoCostumes.map(c=>c.id)).size,C.aiPhotoCostumes.length);
});
