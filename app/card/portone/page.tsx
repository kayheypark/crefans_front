'use client';
import {useEffect,useState} from 'react';
import {requestIssueBillingKey} from '@portone/browser-sdk/v2';

type Registration={storeId:string;channelKey:string;issueId:string;customerId:string;buyer:{fullName:string;email:string}};
export default function CardWindow(){
  const [registration,setRegistration]=useState<Registration|null>(null),[phone,setPhone]=useState(''),
    [message,setMessage]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{
    const saved=sessionStorage.getItem('crefans-dev-card-window');
    if(saved){setRegistration(JSON.parse(saved));sessionStorage.removeItem('crefans-dev-card-window');}
    else setMessage('결제수단 관리에서 카드 등록을 다시 시작해 주세요.');
  },[]);
  async function open(){
    if(!registration||busy)return;
    setBusy(true);setMessage('');
    try{
      const result=await requestIssueBillingKey({storeId:registration.storeId,channelKey:registration.channelKey,
        billingKeyMethod:'CARD',issueId:registration.issueId,issueName:'크레팬스 카드 등록',displayAmount:0,currency:'KRW',
        customer:{...registration.buyer,customerId:registration.customerId,phoneNumber:phone.replace(/\D/g,'')},
        offerPeriod:{interval:'1m'},redirectUrl:location.origin+'/api/billing-return'});
      if(result?.billingKey&&!result.code){location.replace('/service/billing/success#'+new URLSearchParams({billingKey:result.billingKey}));return;}
      if(result?.code)setMessage('카드 등록을 완료하지 못했어요. '+result.code);
    }catch(error){setMessage('카드 등록창을 열지 못했어요. '+(error instanceof Error?error.message:''));}
    finally{setBusy(false);}
  }
  return <main className="ph-no-capture" style={{maxWidth:420,margin:'10vh auto',padding:24}}>
    <h1>정기결제 카드 등록</h1>
    {registration&&<form onSubmit={e=>{e.preventDefault();void open();}}>
      <label>구매자 연락처<input type="tel" autoComplete="tel" required minLength={9} maxLength={18} value={phone}
        onChange={e=>setPhone(e.target.value)} placeholder="010-0000-0000" style={{display:'block',width:'100%',padding:12,margin:'8px 0 16px'}}/></label>
      <p>이니시스 카드 등록에 사용할 연락처예요. 등록 시 청구 금액은 0원이에요.</p>
      <button type="submit" disabled={busy}>이니시스 카드 등록창 열기</button>
    </form>}
    <p role="status">{message}</p><a href="/service/payment-methods">결제수단 관리로 돌아가기</a>
  </main>;
}
