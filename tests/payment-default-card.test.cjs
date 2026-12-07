// 2026-12-07 user decision: checkout starts with card, not bank transfer.
const test=require('node:test'),assert=require('node:assert/strict'),{loadTypeScript}=require('./load-typescript.cjs');
const stub=()=>null,{defaultPaymentMethod}=loadTypeScript('components/crefans/BankTransfer.tsx',{'@/components/ui/Field':{Field:stub},'@/components/ui/Choice':{Checkbox:stub,Radio:stub},'@/components/ui/Toast':{Toast:stub},'@/components/ui/SnackbarProvider':{useSnackbarMessage:stub},'@/lib/crefans/bank-transfer':{bankTransferFormErrors:stub,kstDateTime:stub,refundAccountErrors:stub}});
test('checkout starts with card when card is open; bank transfer only when card is not',()=>{
 assert.equal(defaultPaymentMethod({card:true,bankTransfer:true}),'card');
 assert.equal(defaultPaymentMethod({card:false,bankTransfer:true}),'bank_transfer');
 assert.equal(defaultPaymentMethod({card:true,bankTransfer:false}),'card');
 assert.equal(defaultPaymentMethod(null),null);
});
