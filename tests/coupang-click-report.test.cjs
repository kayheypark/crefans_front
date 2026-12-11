// 2026-12-11 user request: Coupang clicks report their place (guide/result/banner) to the operations Telegram.
const test=require('node:test'),assert=require('node:assert/strict'),React=require('react');
const {create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
const h=React.createElement,css=new Proxy({},{get:(_,k)=>String(k)});
function capture(){const sent=[];global.fetch=async(url,o)=>{sent.push([url,JSON.parse(o.body).where,o.keepalive]);return{ok:true};};return sent;}
test('result costume link reports "result" and still runs its own click handler',()=>{
 const sent=capture();let own=0;
 const {CostumeShopCard}=loadTypeScript('components/crefans/studio/CostumeShopCard.tsx',{'next/image':props=>h('img',props),'./ai-photo.module.css':css});
 let tree;act(()=>{tree=create(h(CostumeShopCard,{shopLink:{name:'세일러',image:'/a.webp',url:'https://link.coupang.com/a/x',affiliate:true},onClick:()=>own++}));});
 act(()=>tree.root.findByProps({'data-testid':'costume-shop-link'}).props.onClick());
 assert.deepEqual(sent,[['/api/v1/telemetry/coupang','result',true]]);assert.equal(own,1);
});
test('the dynamic banner reports "banner" only when the window loses focus to its iframe',()=>{
 const sent=capture(),listeners={};const frame={};
 const prev={window:global.window,document:global.document,RO:global.ResizeObserver};
 global.window={addEventListener:(t,f)=>{listeners[t]=f;},removeEventListener:()=>{}};global.document={activeElement:null};
 global.ResizeObserver=class{constructor(cb){this.cb=cb;}observe(){this.cb([{contentRect:{width:320}}]);}disconnect(){}};
 try{
  const {CoupangFeedBanner}=loadTypeScript('components/crefans/CoupangFeedBanner.tsx',{'./social.module.css':css});
  let tree;act(()=>{tree=create(h(CoupangFeedBanner),{createNodeMock:el=>el.type==='iframe'?frame:{}});});
  listeners.blur();assert.equal(sent.length,0,'blur elsewhere is not a banner click');
  global.document.activeElement=frame;listeners.blur();
  assert.deepEqual(sent,[['/api/v1/telemetry/coupang','banner',true]]);
  act(()=>tree.unmount());
 }finally{global.window=prev.window;global.document=prev.document;global.ResizeObserver=prev.RO;}
});
