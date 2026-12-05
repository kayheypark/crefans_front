const test=require('node:test');
const assert=require('node:assert/strict');
const {loadTypeScript}=require('./load-typescript.cjs');
const links=loadTypeScript('lib/crefans/costume-shop-links.ts');
const {aiPhotoCostumes}=loadTypeScript('lib/crefans/ai-photo-costumes.ts');
const {aiPhotoPresetText}=loadTypeScript('lib/crefans/ai-photo.ts');

// 2026-11-21 user decision: every catalog costume, franchise ones included, opens its own Coupang Partners link.
test('every catalog costume opens its own Partners link with the commission notice',()=>{
 const seen=new Set();
 for(const costume of aiPhotoCostumes){
  const link=links.costumeShopLink([aiPhotoPresetText(costume.prompt)]);
  if(costume.id==='d8c347'){assert.equal(link.name,costume.name);assert.equal(link.url,links.costumeSearchUrl('남성 짐웨어 반팔 반바지 세트'));assert.equal(link.affiliate,false);continue;}
  if(costume.id==='93df04'){assert.equal(link.name,costume.name);assert.equal(link.url,links.costumeSearchUrl('여성 짐웨어 레깅스'));assert.equal(link.affiliate,false);continue;}
  if(costume.id==='c09d74'){assert.equal(link.name,'흰 튜브탑');assert.equal(new URL(link.url).searchParams.get('q'),'흰 튜브탑');assert.equal(link.affiliate,false);continue;}
  if(costume.category==='christmas'){assert.equal(link.name,costume.name);assert.equal(link.affiliate,false);assert.equal(new URL(link.url).searchParams.get('q'),costume.name+' 코스프레 의상');continue;}
  assert.equal(link.name,costume.name,costume.id);
  assert.equal(link.image,costume.image,costume.id);
  assert.equal(link.affiliate,true,costume.id);
  assert.match(link.url,/^https:\/\/link\.coupang\.com\/a\/\w{10}$/,costume.id);
  assert.ok(!seen.has(link.url),`duplicate link ${costume.id}`);seen.add(link.url);
 }
 assert.equal(Object.keys(links.COSTUME_SHOP_LINKS).length,aiPhotoCostumes.filter(c=>c.category!=='christmas'&&!['c09d74','93df04','d8c347'].includes(c.id)).length,'no link for a costume that is not in the catalog');
 assert.equal(links.costumeShopLink([]),null);
 assert.equal(links.costumeShopLink(['직접 입력한 의상']),null);
 assert.equal(links.COSTUME_SHOP_NOTICE,'이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.');
});

test('a costume without a link falls back to a Coupang search with spaces as %20',()=>{
 const rapi=aiPhotoCostumes.find(c=>c.id==='313a28'),saved=links.COSTUME_SHOP_LINKS[rapi.id];
 delete links.COSTUME_SHOP_LINKS[rapi.id];
 try{
  const link=links.costumeShopLink([aiPhotoPresetText(rapi.prompt)]);
  assert.equal(link.affiliate,false);
  assert.equal(link.url,'https://www.coupang.com/np/search?q='+['니케','라피 전술복','코스프레 의상'].join(' ').split(' ').map(encodeURIComponent).join('%20'));
  assert.ok(!link.url.includes('+'));
 }finally{links.COSTUME_SHOP_LINKS[rapi.id]=saved;}
});
