const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
// 2026-12-07 user decision (KG이니시스 사전심사 필수 항목 3): the AI ticket detail states service period, exchange, refund and cancellation.
test('shop purchase dialog lists service period, exchange, refund and cancellation rules',()=>{
 const tsx=fs.readFileSync('components/crefans/studio/ShopPage.tsx','utf8');
 for(const label of ['서비스 제공기간','교환','환불','취소'])assert.match(tsx,new RegExp(`<dt>${label}</dt>`),label);
 assert.match(tsx,/배송이 없는 디지털 이용권이에요/);
 assert.match(tsx,/\{selected\.validityLabel\}까지 쓸 수 있어요/);
 assert.match(tsx,/영업일 기준 \{days\}일 안에 보내 드려요/);
 assert.match(tsx,/\{methods\?\.deadlineHours\?\?24\}시간 안에 입금하지 않으면 자동으로 취소/);
});
