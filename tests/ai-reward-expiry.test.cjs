// 2026-12-07 user decision: members see when reward credits expire (approved design ①~④). Expiry is the KST midnight that ends the last usable day.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {loadTypeScript}=require('./load-typescript.cjs');
const m=loadTypeScript('components/crefans/studio/AiRewardExpiry.tsx',{'@/components/ui/Primitives':{Dialog:()=>null}});
const at=v=>Date.parse(v);
test('expiry line: date when far, days left within 7, today on the last day; amounts keep halves',()=>{
 const end='2027-03-07T15:00:00.000Z'; // 2027-03-08 00:00 KST: usable through 3월 7일
 assert.equal(m.expiryDay(end),'3월 7일');
 assert.deepEqual(m.rewardExpiryLine({expiresAt:end,amount:2.5,orLater:false},at('2027-02-20T12:00:00+09:00')),{soon:false,text:'3월 7일에 2.5장 만료'});
 assert.deepEqual(m.rewardExpiryLine({expiresAt:end,amount:2.5,orLater:false},at('2027-03-04T23:30:00+09:00')),{soon:true,text:'3일 후 2.5장 만료'});
 assert.deepEqual(m.rewardExpiryLine({expiresAt:end,amount:1,orLater:false},at('2027-03-07T23:59:00+09:00')),{soon:true,text:'오늘 자정 1장 만료'});
 assert.equal(m.rewardExpiryLine({expiresAt:end,amount:1,orLater:false},at('2027-02-28T12:00:00+09:00')).soon,true,'7 days left counts as soon');
 assert.equal(m.rewardExpiryLine({expiresAt:end,amount:1,orLater:false},at('2027-02-27T12:00:00+09:00')).soon,false,'8 days left does not');
});
test('purchased credits: exact expiry instant with time; today shows the time',()=>{
 const end='2027-03-07T05:23:00.000Z'; // 2027-03-07 14:23 KST
 assert.equal(m.expiryDay(end,'paid'),'3월 7일 14:23');
 assert.deepEqual(m.rewardExpiryLine({expiresAt:end,amount:2,orLater:false},at('2027-03-07T09:00:00+09:00'),'paid'),{soon:true,text:'오늘 14:23 2장 만료'});
 assert.deepEqual(m.rewardExpiryLine({expiresAt:end,amount:2,orLater:false},at('2027-02-01T09:00:00+09:00'),'paid'),{soon:false,text:'3월 7일 14:23에 2장 만료'});
});
test('a reward granted now is usable through the KST day 90 days later; nothing when rewards do not expire',()=>{
 assert.equal(m.rewardValidUntil(90,at('2026-12-07T11:40:00+09:00')),'2027년 3월 7일까지 사용할 수 있어요.');
 assert.equal(m.rewardValidUntil(90,at('2026-12-07T23:50:00+09:00')),'2027년 3월 7일까지 사용할 수 있어요.','late evening KST stays on the same day');
 assert.equal(m.rewardValidUntil(null),'');assert.equal(m.rewardValidUntil(undefined),'');
});
test('members only: dialog shows the row in edit and the reward notes; guests and the shared quota types carry the fields',()=>{
 const tsx=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8');
 assert.match(tsx,/stage==='edit'&&!noHearts&&<AiRewardExpiry expiries=\{quota\.rewardExpiries\|\|\[\]\} paidExpiries=\{quota\.paidExpiries\|\|\[\]\}/);
 assert.match(tsx,/validUntil=\{noHearts\?'':rewardValidUntil\(quota\.rewardValidDays\)\}/);
 assert.match(tsx,/v\.reward\?\.unit!=='tickets'&&!noHearts&&quota\.rewardValidDays/);
 for(const f of ['types/crefans-studio-management.ts','features/service/useStudioModel.ts'])assert.match(fs.readFileSync(f,'utf8'),/rewardExpiries\?:\{expiresAt:string;amount:number;orLater:boolean\}\[\];paidExpiries\?:\{expiresAt:string;amount:number;orLater:boolean\}\[\];rewardValidDays\?:number\|null;/,f);
});
