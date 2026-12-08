// 2026-12-08 첫구매 특가 상품: highlighted card, purchase breakdown, its own refund rules, order refund follows the server amount.
const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
const el=React.createElement,css=new Proxy({},{get:(_,k)=>String(k)}),words=n=>n==null?'':typeof n==='string'?n:Array.isArray(n)?n.map(words).join(' '):(n.children||[]).map(words).join(' ');
const ui={Action:({children,variant,...p})=>el('button',p,children),Empty:({title})=>el('section',null,title),PageTitle:({children,action})=>el('header',null,el('h1',null,children),action)};
const submitted=[];
const mocks={'../ServiceUI':ui,'@/components/ui/Primitives':{Dialog:({open,title,children})=>open?el('div',{role:'dialog','aria-label':title},children):null,Chip:({children,selected,...p})=>el('button',{...p,'aria-pressed':!!selected},children)},'@/components/ui/Toast':{Toast:()=>null},'@/components/ui/LoadingSpinner':{LoadingSpinner:()=>null},'@/components/ui/useDelayedLoading':{useDelayedLoading:()=>false},'@/components/ui/DialogActions':{DialogActions:({children})=>el('div',null,children)},'../BackButton':{BackButton:()=>null},'./shop.module.css':{__esModule:true,default:css},'./AdvertisingPage':{AdvertisingPage:()=>null},'@/lib/crefans/payment-window':{submitPaymentWindow:w=>submitted.push(w)}};
const {ShopPage}=loadTypeScript('components/crefans/studio/ShopPage.tsx',mocks);
const {submitPaymentWindow}=loadTypeScript('lib/crefans/payment-window.ts');
const ok=data=>({success:true,data,errorMessage:null,errorCode:null});
const pack={id:'p1',name:'AI 사진 10회권',description:'',benefit:'AI 사진 10회 생성',amount:1000,validityLabel:'결제 완료 후 90일',terms:'',termsVersion:'v1',onSale:true,version:1};
const plan={...pack,id:'m1',name:'월 30회 구독',kind:'subscription',kindLabel:'월 구독',amount:3000,quantity:30,unitPrice:100,validityDays:30,version:2};
const model=patch=>({products:[pack,plan],orders:[],loading:false,error:'',refresh:async()=>{},purchase:async()=>({success:false}),refund:async()=>({success:false}),subscriptions:{available:true,items:[]},...patch});
const flat=t=>words(t.toJSON()).replace(/\s+/g,'');
const buttons=t=>t.root.findAll(n=>n.type==='button');const byText=(t,s)=>buttons(t).find(b=>words(b.props.children).trim()===s);
const render=m=>{let t;act(()=>{t=create(el(ShopPage,{model:m,basePath:'/service/studio'}));});return t;};
const opener=(t,name)=>buttons(t).find(b=>b.props['aria-label']===`${name} 상품 안내`);
const first={...pack,id:'f1',name:'AI 이용권 10장 + 10장',benefit:'AI 이용권 10장 + 보너스 10장',amount:2200,quantity:10,bonusQuantity:10,oncePerMember:true,unitPrice:220,termsVersion:'2026-12-08.first-pack.1'};
const ten={...pack,id:'p10',name:'AI 이용권 10회',amount:2200,quantity:10,unitPrice:220};
test('first pack sits above the 개별 구매 list with its badge, total credits, 50% reference price and its own button',()=>{
 const t=render(model({products:[ten,first],subscriptions:null}));
 try{
  const text=words(t.toJSON()),f=flat(t);
  assert.ok(text.indexOf('첫구매 특가 상품')>-1&&text.indexOf('첫구매 특가 상품')<text.indexOf('AI 이용권 개별 구매'),'card above the regular list');
  assert.match(f,/총20장·1장110원/);assert.match(f,/4,400원50%/,'reference = 220원 × 20장');
  assert.equal(opener(t,first.name),undefined,'not repeated in the regular list');assert.ok(opener(t,ten.name));
  act(()=>byText(t,'첫 구매 혜택 받기').props.onClick());
  const dialog=t.root.find(n=>n.props?.role==='dialog'),all=flat(t);
  assert.equal(dialog.props['aria-label'],'첫 구매 이용권 확인');
  assert.match(all,/구매이용권10장/);assert.match(all,/첫구매보너스\+10장/);assert.match(all,/받는이용권총20장/);
  assert.match(all,/결제후7일안에는쓰지않은구매이용권을1장220원으로환불하고남은보너스는회수돼요/);assert.match(all,/이상품은한번만살수있어요/);
  assert.doesNotMatch(all,/쓰지않은이용권은유효기간과관계없이/,'regular refund rule is not shown for the first pack');
 }finally{act(()=>t.unmount());}
});
test('regular packs keep their rules; once bought the card is gone (server hides it)',()=>{
 const t=render(model({products:[ten],subscriptions:null}));
 try{assert.doesNotMatch(words(t.toJSON()),/첫구매 특가 상품/);act(()=>opener(t,ten.name).props.onClick());assert.match(flat(t),/쓰지않은이용권은유효기간과관계없이/);}finally{act(()=>t.unmount());}
});
test('first-pack orders: refund button only when the server reports a refundable amount, dialog shows that amount and the bonus withdrawal',()=>{
 const base={id:'o1',name:first.name,amount:2200,benefit:first.benefit,createdAt:'2026-12-08T00:00:00Z',quantity:10,bonusQuantity:10,status:'paid',statusLabel:'구매 완료',method:'card',expiresAt:'2027-03-08T00:00:00Z'};
 const none=render(model({products:[],orders:[{...base,remaining:8,refundableAmount:0}],subscriptions:null}));
 try{act(()=>byText(none,'구매 내역').props.onClick());assert.equal(byText(none,'잔여 이용권 환불'),undefined);assert.match(flat(none),/환불할수있는구매이용권이없어요/);}finally{act(()=>none.unmount());}
 const some=render(model({products:[],orders:[{...base,remaining:17,refundableAmount:1540}],subscriptions:null}));
 try{act(()=>byText(some,'구매 내역').props.onClick());act(()=>byText(some,'잔여 이용권 환불').props.onClick());const f=flat(some);assert.match(f,/1,540원을원래결제수단으로환불/);assert.match(f,/남은보너스이용권은함께회수돼요/);}finally{act(()=>some.unmount());}
});
