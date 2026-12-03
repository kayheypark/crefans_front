// 2026-11-16 AI 이용권 구독형(월 자동결제) | 횟수형 sections, subscription apply and management.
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
test('subscription plans sit in their own section; the 횟수형 list keeps only packs (kind missing → pack)',()=>{
 const t=render(model());
 try{
  const text=words(t.toJSON());
  assert.ok(text.indexOf('AI 이용권 개별 구매')<text.indexOf('AI 이용권 월 구독'));assert.match(text,/AI 이용권 월 구독/);assert.match(text,/AI 이용권 개별 구매/);assert.match(flat(t),/월3,000원/);assert.match(flat(t),/매달이용권30장/);assert.match(flat(t),/1개100원/);
  assert.equal(buttons(t).filter(b=>/ 상품 안내$/.test(b.props['aria-label']||'')).length,1,'only packs are purchasable');assert.ok(opener(t,pack.name));assert.equal(opener(t,plan.name),undefined);assert.match(text,/이용불가/);assert.match(text,/결제 시점부터 다음 결제 예정 시각 직전까지/);assert.match(text,/남은 이용권은 이월되지 않아요/);
 }finally{act(()=>t.unmount());}
 const old=render(model({subscriptions:null}));
 try{const text=words(old.toJSON());assert.doesNotMatch(text,/월 구독/,'older server: section hidden');assert.doesNotMatch(text,/월 30회 구독/);}finally{act(()=>old.unmount());}
});

test('products sorted by actual price within each section, subscription actions unavailable',()=>{
 const expensive={...pack,id:'p2',name:'큰 팩',amount:2000},cheapPlan={...plan,id:'m2',name:'작은 구독',amount:1500};
 const t=render(model({products:[plan,expensive,cheapPlan,pack]}));
 try{const names=t.root.findAllByType('h3').map(n=>words(n.props.children));
  assert.deepEqual(names,[pack.name,expensive.name,cheapPlan.name,plan.name]);assert.equal(opener(t,cheapPlan.name),undefined);
 }finally{act(()=>t.unmount());}
});
test('my subscription card: status, card, period, next charge, remaining, cancel and confirmed refund',async()=>{
 const done=[],item={id:'sub1',productId:'m1',name:'월 30회 구독',amount:6270,quantity:30,unitPrice:209,status:'active',statusLabel:'구독 중',cardLabel:'신한카드 1234',currentPeriodStart:'2026-11-16T03:00:00.000Z',currentPeriodEnd:'2026-12-16T03:00:00.000Z',nextChargeAt:'2026-12-16T03:00:00.000Z',remaining:0.5,lastFailureCode:null};
 const t=render(model({subscriptions:{available:true,items:[item,{...item,id:'old',status:'ended',statusLabel:'구독 종료'}]},refundSubscription:async id=>{done.push(['refund',id]);return ok({...item,status:'refunded'});},cancelSubscription:async id=>{done.push(['cancel',id]);return ok(item);}}));
 try{
  const text=words(t.toJSON());
  assert.match(text,/구독 중/);assert.match(text,/신한카드 1234/);assert.match(flat(t),/이용기간\(한국시간\)2026\.11\.1612:00:00~2026\.12\.1612:00:00/);assert.match(flat(t),/다음결제예정2026\.12\.1612:00:00/);assert.match(flat(t),/월구독잔여0\.5장/);assert.doesNotMatch(text,/구독 종료/,'ended subscriptions are not listed');
  act(()=>byText(t,'남은 이용권 환불').props.onClick());assert.equal(done.length,0,'refund waits for confirmation');
  assert.match(flat(t),/남은이용권0\.5개×1개209원=104원을결제한카드로환불/);
  await act(async()=>{await byText(t,'환불 요청').props.onClick();});assert.deepEqual(done,[['refund','sub1']]);
  act(()=>byText(t,'해지 예약').props.onClick());assert.match(flat(t),/2026\.12\.1612:00:00\(한국시간\)에만료돼요/);await act(async()=>{await buttons(t).filter(b=>words(b.props.children).trim()==='해지 예약').at(-1).props.onClick();});assert.deepEqual(done.at(-1),['cancel','sub1']);
 }finally{act(()=>t.unmount());}
 const none=render(model({subscriptions:{available:true,items:[{...item,status:'cancel_scheduled',statusLabel:'해지 예약',remaining:0,nextChargeAt:null}]}}));
 try{assert.equal(byText(none,'남은 이용권 환불'),undefined);assert.equal(buttons(none).filter(b=>words(b.props.children).trim()==='해지 예약').length,0);assert.doesNotMatch(flat(none),/다음결제예정2026/);}finally{act(()=>none.unmount());}
 const retry=render(model({subscriptions:{available:true,items:[{...item,status:'past_due',statusLabel:'결제 재시도 중',currentPeriodStart:null,currentPeriodEnd:null,remaining:0}]}}));
 try{assert.match(flat(retry),/결제재시도예정2026\.12\.1612:00:00/);assert.doesNotMatch(flat(retry),/이용기간\(한국시간\)/);}finally{act(()=>retry.unmount());}
});

test('submitPaymentWindow builds a hidden POST form with the given action and fields',()=>{
 const made=[],node=tag=>{const n={tag,children:[],appendChild:c=>n.children.push(c),submit:()=>made.push(n)};return n;};
 const doc={createElement:node,body:{appendChild:()=>{}}};
 const form=submitPaymentWindow({action:'https://stdpay.inicis.com/payMain/pay',fields:{mid:'INIBillTst',price:'3000'}},doc);
 assert.equal(form.method,'POST');assert.equal(form.action,'https://stdpay.inicis.com/payMain/pay');assert.equal(form.hidden,true);assert.deepEqual(made,[form]);
 assert.deepEqual(form.children.map(i=>[i.type,i.name,i.value]),[['hidden','mid','INIBillTst'],['hidden','price','3000']]);
 assert.throws(()=>submitPaymentWindow({action:'http://evil.example/',fields:{}},doc));
});

test('mixed history keeps each paid order’s source, original expiration, balance and refund route',ctx=>{
 ctx.mock.method(Date,'now',()=>Date.parse('2026-12-01T04:00:00Z'));
 const order={id:'s',name:'이전 구독 상품',amount:3000,benefit:'이용권 30장',createdAt:'2026-11-16T06:00:00Z',quantity:30,remaining:12,expiresAt:'2027-02-27T16:12:45Z',status:'paid',statusLabel:'구매 완료',method:'card'};
 const t=render(model({products:[pack,plan],orders:[
  {...order,subscription:true},
  {...order,id:'p',name:pack.name,remaining:3,createdAt:'2026-11-15T16:20:00Z',paidAt:'2026-11-15T16:20:00Z',expiresAt:'2027-11-15T16:20:00Z'},
  {...order,id:'expired',remaining:2,expiresAt:'2026-11-28T08:30:00Z'},
  {...order,id:'given',method:'admin_grant',amount:0,statusLabel:'운영 지급'},
  {...order,id:'legacy',method:undefined,environment:'admin',amount:0,statusLabel:'구매 완료'},
 ]}));
 try{
  act(()=>byText(t,'구매 내역').props.onClick());
  const rows=t.root.findAllByType('article').map(row=>words(row).replace(/\s+/g,''));
  assert.match(rows[0],/월구독·구매완료.*잔여12장.*2027\.02\.2801:12:45만료/);
  assert.match(rows[0],/구독관리에서환불할수있어요/);
  assert.match(rows[1],/개별구매·구매완료.*잔여3장.*2027\.11\.1601:20:00만료/);assert.match(rows[1],/잔여이용권환불/);
  assert.match(rows[2],/기간만료·미사용2장/);assert.match(rows[2],/잔여이용권환불/);
  for(const row of rows.slice(3)){assert.match(row,/운영지급/);assert.doesNotMatch(row,/개별구매|월구독|잔여이용권환불|구매완료|구매상품/);}
 }finally{act(()=>t.unmount());}
});

test('individual purchase confirmation uses each product’s validity, without applying it to monthly tickets',()=>{
 const short={...pack,id:'short',name:'기간 한정 이용권',validityLabel:'결제 완료 후 30일'};
 const t=render(model({products:[short,plan,pack]}));
 try{
  for(const product of [pack,short]){
   act(()=>opener(t,product.name).props.onClick());
   const dialog=t.root.findByProps({role:'dialog'});
   assert.equal(dialog.props['aria-label'],'이용권 개별 구매 확인');
   assert.ok(words(dialog).includes(product.validityLabel));
   act(()=>byText(t,'닫기').props.onClick());
  }
  const monthly=t.root.findByProps({'aria-label':'AI 이용권 월 구독'});
  assert.match(words(monthly),/다음 결제 예정 시각 직전까지/);assert.doesNotMatch(words(monthly),/365일|90일|30일/);
 }finally{act(()=>t.unmount());}
});

for(const errorCode of ['PRODUCT_CHANGED','PAYMENT_TERMS_REQUIRED']){
 test(`a rejected 365-day offer (${errorCode}) requires new consent for the 90-day pack`,async()=>{
  const old={...pack,validityLabel:'결제 완료 후 365일',version:1,termsVersion:'old'};
  const current={...pack,validityLabel:'결제 완료 후 90일',version:2,termsVersion:'new'};
  const sent=[];
  const checkout=product=>model({products:[product],paymentMethods:{card:true,bankTransfer:false},
   purchase:async offer=>{sent.push([offer.version,offer.termsVersion]);return offer===old?
    {success:false,data:null,errorMessage:'상품 조건을 다시 확인해 주세요.',errorCode}:ok({message:'주문을 만들었어요.'});},
   refresh:async()=>{tree.update(el(ShopPage,{model:checkout(current),basePath:'/service/studio'}));},
  });
  const tree=render(checkout(old));
  const agree=()=>tree.root.findByProps({type:'checkbox'}).props.onChange({target:{checked:true}});
  const pay=()=>byText(tree,'1,000원 결제하기');
  try{
   act(()=>opener(tree,old.name).props.onClick());assert.match(words(tree.root.findByProps({role:'dialog'})),/365일/);
   act(agree);await act(async()=>{await pay().props.onClick();});
   assert.equal(tree.root.findAllByProps({role:'dialog'}).length,0);assert.deepEqual(sent,[[1,'old']]);
   act(()=>opener(tree,current.name).props.onClick());assert.match(words(tree.root.findByProps({role:'dialog'})),/90일/);
   assert.equal(pay().props.disabled,true);
   act(agree);await act(async()=>{await pay().props.onClick();});
   assert.deepEqual(sent,[[1,'old'],[2,'new']]);
  }finally{act(()=>tree.unmount());}
 });
}

test('card and bank-transfer order requests carry the product and terms versions the member saw',async()=>{
 const requests=[];
 const {useShopModel}=loadTypeScript('features/service/useShopModel.ts',{
  '@/lib/api/platform':{platformRequest:async(path,body)=>{requests.push([path,body]);return {success:false,errorCode:'PRODUCT_CHANGED',errorMessage:'상품 조건이 변경되었습니다.'};}},
  './usePaymentMethods':{usePaymentMethods:()=>({})},
 });
 let shop,tree;
 function Harness(){shop=useShopModel(false);return null;}
 const previous=global.window;global.window={matchMedia:()=>({matches:true}),addEventListener(){},removeEventListener(){}};
 try{
  act(()=>{tree=create(el(Harness));});
  const shown={...pack,version:4,termsVersion:'accepted-365'};
  await shop.purchase(shown);
  await shop.purchase(shown,{method:'bank_transfer'});
  assert.deepEqual(requests.map(([path,body])=>[path,body.version,body.termsVersion,body.method]),[
   ['/studio/shop/orders',4,'accepted-365',undefined],['/studio/shop/orders',4,'accepted-365','bank_transfer'],
  ]);
 }finally{if(tree)act(()=>tree.unmount());if(previous===undefined)delete global.window;else global.window=previous;}
});

test('payment screen identifies the order before payment and on completion',()=>{
 let order={id:'prepared',name:'10장 상품',amount:2200,benefit:'AI 이용권 10장',status:'pending',statusLabel:'결제 대기'};
 const {ShopPayment}=loadTypeScript('components/service/ShopPayment.tsx',{
  '@/features/service/useShopPayment':{useShopPayment:()=>({order})},
  '@/components/crefans/ServiceUI':{...ui,ActionLink:({children})=>el('a',null,children)},
  '@/components/crefans/GuardPage':{GuardPage:({title,description})=>el('section',null,title,description)},
  '@/components/crefans/BankTransfer':{BankTransferInstructions:()=>null},
 });
 const render=()=>require('react-dom/server').renderToStaticMarkup(el(ShopPayment));
 assert.match(render(),/개별 구매 · AI 이용권 10장/);
 const previous=global.window;global.window={opener:null};
 try{
  order={...order,status:'paid'};assert.match(render(),/개별 구매 · AI 이용권 10장/);
  order={...order,subscription:true};assert.match(render(),/월 구독 · AI 이용권 10장/);
  order={...order,subscription:undefined,environment:'admin',amount:0};const receipt=render();assert.match(receipt,/운영 지급 · AI 이용권 10장/);assert.doesNotMatch(receipt,/구매가 완료|개별 구매/);
 }finally{if(previous===undefined)delete global.window;else global.window=previous;}
});

test('rows follow the 광고상품 list: reference price (highest 횟수형 1회 단가 × count) crossed out with the discount rate; the base pack shows none',()=>{
 const p10={...pack,id:'a',name:'AI 이용권 10회',amount:2200,quantity:10,unitPrice:220},p50={...pack,id:'b',name:'AI 이용권 50회',amount:10450,quantity:50,unitPrice:209},sub={...plan,id:'c',name:'구독 라이트',amount:8800,quantity:50,unitPrice:176};
 const t=render(model({products:[p10,p50,sub]}));
 try{
  const struck=t.root.findAll(n=>n.type==='s').map(n=>words(n.props.children));
  assert.deepEqual(struck,['11,000원','11,000원'],'50회 횟수형 and 구독 50회 compare with 220원 × 50');
  const text=flat(t);assert.match(text,/11,000원5%10,450원/);assert.match(text,/11,000원20%월8,800원/);assert.doesNotMatch(text,/%2,200원/,'the base pack has no discount');
  assert.equal(t.root.findAll(n=>n.type==='img'&&n.props.src==='/brand/ai-photo/review/ticket.webp').length,2,'ticket image on both packs');assert.equal(t.root.findAll(n=>n.type==='h2').flatMap(h=>h.findAllByType('img')).length,0,'2026-11-16: no icon beside section names');
 }finally{act(()=>t.unmount());}
});
