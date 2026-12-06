const fs=require('node:fs'),test=require('node:test'),assert=require('node:assert/strict'),{loadTypeScript}=require('./load-typescript.cjs');
const {aiPhotoCatalog}=loadTypeScript('lib/crefans/ai-photo-catalog.ts');
const {aiPhotoCostumes}=loadTypeScript('lib/crefans/ai-photo-costumes.ts');
// 2026-11-21: the console preset screen shows every preset with its image, label, prompt and (costumes) Coupang link.
test('catalog lists every costume with image, prompt and Partners link, and every preset kind',()=>{
 const {groups}=aiPhotoCatalog(),byKey=Object.fromEntries(groups.map(g=>[g.key,g]));
 assert.deepEqual(groups.map(g=>g.key).sort(),['costume','coordi','outfit','pose','makeup','hair','contacts','skin','expression','camera','lens','background'].sort());
 assert.deepEqual(byKey.skin.items.map(item=>item.title),['물광','오일','흰색페인트','검정페인트','은색페인트','금색페인트']);
 const gymwear=aiPhotoCostumes.filter(c=>c.category==='gymwear');
 assert.equal(gymwear.length,2);
 assert.equal(byKey.costume.items.length,aiPhotoCostumes.length-gymwear.length-1);
 assert.ok(!byKey.costume.categories.some(c=>c.value==='gymwear'));
 const tube=groups.flatMap(g=>g.items.filter(i=>i.id==='c09d74').map(i=>[g.key,i.category,i.referenceId]));
 assert.deepEqual(tube,[['coordi','럭셔리','c09d74']]);
 for(const c of gymwear){
  const matches=groups.flatMap(g=>g.items.filter(i=>i.id===c.id).map(i=>[g.key,i]));
  assert.equal(matches.length,1);const [[group,item]]=matches;
  assert.equal(group,'coordi');assert.equal(item.category,'짐웨어');assert.equal(item.referenceId,c.id);assert.ok(item.shopOffer);
 }
 for(const g of groups)for(const it of g.items){assert.ok(Number.isFinite(Date.parse(it.addedAt)),`${g.key} ${it.id} addedAt`);assert.ok(it.title,`${g.key} ${it.id} title`);assert.ok(it.prompt,`${g.key} ${it.id} prompt`);assert.match(it.image,/^\/brand\/ai-photo\/.+\.(webp|png)$/,`${g.key} ${it.id}`);assert.ok(fs.existsSync('public'+it.image),`missing ${it.image}`);
  if(g.categories.length)assert.ok(g.categories.some(c=>c.value===it.category),`${g.key} ${it.id} category ${it.category}`);}
 assert.ok(byKey.costume.items.every(it=>it.shopUrl===null?it.shopOffer.url.startsWith('https://www.coupang.com/np/search?q='):/^https:\/\/link\.coupang\.com\/a\/\w{10}$/.test(it.shopUrl)));
 assert.equal(new Set(groups.flatMap(g=>g.items.map(it=>g.key+it.id))).size,groups.reduce((n,g)=>n+g.items.length,0),'ids unique');
});
test('coordi gender: original sets are women-only, catalog-costume coordi keep their tag, and the picker follows the target gender',()=>{
 const K=loadTypeScript('lib/crefans/ai-photo-coordi.ts');
 const gender=Object.fromEntries(K.coordiSets.map(set=>[set.id,K.coordiGender(set.id)]));
 for(const set of K.coordiSets.filter(set=>typeof set.id==='number'))assert.equal(gender[set.id],'female',set.name);
 assert.equal(gender.c09d74,'female');assert.equal(gender['93df04'],'female');assert.equal(gender.d8c347,'male');
 assert.deepEqual(K.coordiSets.filter(set=>K.coordiAvailable(set.id,'male')).map(set=>set.id),['d8c347']);
 assert.equal(K.coordiSets.some(set=>set.id==='d8c347'&&K.coordiAvailable(set.id,'female')),false);
 assert.equal(K.coordiSets.filter(set=>K.coordiAvailable(set.id,'female')).length,K.coordiSets.length-1);
 assert.equal(K.coordiSets.some(set=>K.coordiGender(set.id)==='both'),false);
});
