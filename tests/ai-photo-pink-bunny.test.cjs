const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),{loadTypeScript}=require('./load-typescript.cjs');
const C=loadTypeScript('lib/crefans/ai-photo-costumes.ts'),S=loadTypeScript('lib/crefans/shared-result.ts');
test('pink bunny Santa is a female Christmas preset with complete accessories and share title',()=>{
 const c=C.aiPhotoCostumes.find(c=>c.id==='b36814');a.equal(c.name,'핑크 바니 산타');a.equal(c.category,'christmas');a.equal(C.aiPhotoCostumeGender(c),'female');a.equal(C.aiPhotoCostumeAvailable(c,'male'),false);a.equal(C.aiPhotoCostumeAvailable(c,'female'),true);
 a.match(c.prompt,/폼폼 두 개/);a.match(c.headwear,/토끼 귀/);a.match(c.accessories,/초커.*롱장갑/);a.equal(S.shareTitleForPresets([c.image]),S.christmasShareTitle);a.ok(fs.existsSync('public'+c.image));a.deepEqual(C.aiPhotoCostumeRequest([{kind:'outfit',prompt:c.prompt}]).costumeIds,['b36814']);a.match(C.aiPhotoCostumeRequest([{kind:'outfit',prompt:c.prompt}]).presets[0].prompt,/어깨에 끈이나 진주 장식을 추가하지 말고/);
});
