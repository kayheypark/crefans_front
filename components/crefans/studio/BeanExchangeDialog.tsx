'use client';
// 2026-12-11 user decision: 프로모션콩 13개 → 네이버페이 포인트 1,000원, 1인 1회. 운영자가 쿠폰번호를 콘솔에 수기 입력하면
// 여기 '내 교환 내역'에 쿠폰번호가 보인다(서버 GET/POST /beans/exchange).
import {useEffect,useRef,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import {verifyIdentity} from '@/lib/api/identity';
import {PhoneCheckDialog} from '../PhoneCheckDialog';
import {BeanBalanceSummary} from '../BeanBalanceSummary';
import {REPLAY_BLOCK_CLASS} from '@/lib/analytics/posthog';
import {LoadingSpinner} from '@/components/ui/LoadingSpinner';
import {platformRequest as api} from '@/lib/api/platform';
import {Action} from '../ServiceUI';
import {useBeans} from '../BeanContext';
import s from './shop.module.css';

type Exchange={availableAt:string|null;id:string;quantity:number;pointWon:number;status:'requested'|'fulfilled'|'rejected';couponCode:string|null;rejectReason:string|null;createdAt:string};
type ExchangeStatus={recipient:{name:string;verified:boolean;phone:string|null};estimatedAvailableAt?:string|null;quantity:number;pointWon:number;promotionBeans:number;used:boolean;exchanges:Exchange[]};
const won=(n:number)=>`${n.toLocaleString('ko-KR')}원`,day=(d:string)=>new Date(d).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'});
const deliveryTime=(at:string)=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(at));
const STATUS={requested:'신청 접수 · 쿠폰 준비 중',fulfilled:'지급 완료',rejected:'반려'} as const;

const amounts=[1000,2000,3000,5000,10000];
const cost=(value:number)=>value/1000*13;
type Props={open:boolean;onClose:()=>void;onGuest?:()=>void;onNotice:(message:string)=>void};

export function BeanExchangeDialog(props:Props){
 return props.open?<ExchangeForm {...props}/>:null;
}
function ExchangeForm({onClose,onGuest,onNotice}:Props){
 const model=useBeans(),signedIn=!!model?.signedIn;
 const [data,setData]=useState<ExchangeStatus|null>(null),[point,setPoint]=useState(1000);
 const [step,setStep]=useState<'list'|'confirm'|'done'>('list'),[receipt,setReceipt]=useState<Exchange|null>(null);
 const [error,setError]=useState(''),[busy,setBusy]=useState(false),[phoneOpen,setPhoneOpen]=useState(false);
 const key=useRef(''),inFlight=useRef(false);
 async function load(){
  const r=await api<ExchangeStatus>('/beans/exchange');
  if(r.success){setData(r.data);setError('');}else setError(r.errorMessage||'교환 정보를 불러오지 못했어요.');
 }
 useEffect(()=>{if(signedIn)void load();},[signedIn]);
 async function proceed(){
  if(!signedIn){onClose();onGuest?.();return;}
  if(!data||inFlight.current)return;
  if(step==='list'){setStep('confirm');setError('');return;}
  if(data.recipient.verified&&!data.recipient.phone){setPhoneOpen(true);return;}
  inFlight.current=true;setBusy(true);setError('');
  try{
   if(!data.recipient.verified){
    const r=await verifyIdentity('member-verify');
    if(r.success)await load();else setError(r.errorMessage||'본인인증을 완료하지 못했어요.');
   }else{
    if(!key.current)key.current=crypto.randomUUID();
    const r=await api<Exchange>('/beans/exchange',{requestId:key.current,pointWon:point});
    if(!r.success){setError(r.errorMessage||'교환을 신청하지 못했어요.');return;}
    setReceipt(r.data);setStep('done');void model?.refresh();
   }
  }catch{setError('요청 결과를 확인할 수 없어요. 다시 시도해 주세요.');}
  finally{inFlight.current=false;setBusy(false);}
 }
 const wallet=model?.wallet;
 const total=wallet?.accounts.filter(a=>['purchased','promotion','earned-paid','earned-promotion','reserved-paid'].includes(a.bucket)).reduce((sum,a)=>sum+Number(a.balance),0);
 const balances=signedIn&&<section className={s.exchangeWallet} aria-label="내 보유 콩">
  <div><strong>내 보유 콩</strong><b>{total===undefined?'확인 중…':total.toLocaleString('ko-KR')+'콩'}</b></div>
  <div><span>교환 가능한 프로모션콩</span><b>{data?data.promotionBeans.toLocaleString('ko-KR')+'콩':'확인 중…'}</b></div>
  {wallet&&<BeanBalanceSummary key={step} wallet={wallet} loading={!!model?.loading} detailsOpen={step==='confirm'} compact/>}
 </section>;
 const enough=!!data&&data.promotionBeans>=cost(point);
 const label=!signedIn?'로그인하고 신청하기':data?.used?'신청 내역 확인':!data?'확인 중…':!enough?'프로모션콩이 부족해요':step==='list'?'선택한 금액권으로 계속':!data.recipient.verified?'본인인증하고 계속':!data.recipient.phone?'휴대폰 번호 확인':'교환 신청';
 const date=step==='done'?receipt?.availableAt:data?.estimatedAvailableAt;
 const title=step==='list'?'포인트 교환 신청':step==='confirm'?'교환 신청 확인':'교환 신청을 접수했어요';
 return <><Dialog open={!phoneOpen} onClose={()=>{if(!busy)onClose();}} title={title} className={s.exchangeDialog+' '+REPLAY_BLOCK_CLASS+(step==='done'?' '+s.exchangeDone:'')}>
  <div className={s.exchange}>
   {step==='list'&&<>{balances}<div><strong>네이버페이 포인트</strong><p className={s.exchangeNotes}>교환할 금액권을 선택해 주세요.</p></div>
    <fieldset className={s.exchangeChoices} aria-label="금액권 선택">{amounts.map(n=><label key={n}><input type="radio" name="exchange-point" checked={point===n} onChange={()=>{setPoint(n);key.current='';}}/><img src={'/brand/beans/sendbee-'+n+'.jpg'} width={54} height={54} alt=""/><b>{won(n)}권</b><small>{cost(n)}콩</small></label>)}</fieldset>
   {data&&data.exchanges.length>0&&<section className={s.exchangeHistory} aria-label="내 교환 내역"><h4>내 교환 내역</h4><ul>{data.exchanges.map(x=><li key={x.id}>
    <div><span data-state={x.status}>{STATUS[x.status]}</span><time dateTime={x.createdAt}>{day(x.createdAt)}</time></div>
    <p>프로모션콩 {x.quantity}콩 → 네이버페이 포인트 {won(x.pointWon)}</p>
    {x.status==='requested'&&x.availableAt&&<p>쿠폰 발송 예정일: <strong>{deliveryTime(x.availableAt)}</strong> (한국 시간)</p>}
    {x.couponCode&&<div className={s.exchangeCoupon}><code>{x.couponCode}</code><button type="button" onClick={()=>{void navigator.clipboard?.writeText(x.couponCode!);onNotice('쿠폰번호를 복사했어요.');}}>복사</button></div>}
    {x.status==='rejected'&&x.rejectReason&&<p className={s.exchangeReject}>반려 사유: {x.rejectReason} · 콩은 돌려드렸어요.</p>}
   </li>)}</ul></section>}
   </>}
   {step==='confirm'&&<><div className={s.exchangeProduct}><img src={'/brand/beans/sendbee-'+point+'.jpg'} width={76} height={76} alt=""/><div><small>네이버페이 포인트</small><strong>{won(point)}권 / {cost(point)}콩</strong></div></div>
    {balances}<section className={s.exchangeMember}><strong>내 회원정보</strong><div>이름<b>{data?.recipient.name}</b></div><div>휴대폰 번호<b>{data?.recipient.phone||'번호 확인 필요'}</b></div></section>
    {data?.recipient.verified?<>{date&&<div className={s.exchangeSchedule}><small>쿠폰 발송 예정일</small><strong>{deliveryTime(date)} 이후</strong><p>쿠폰은 카카오톡 또는 문자메시지로 보내드려요.</p></div>}<p className={s.exchangeNotes}>신청하면 프로모션콩 {cost(point)}개가 차감돼요.</p></>:<p className={s.exchangeNotes}>교환 신청을 위해 휴대폰 본인인증이 필요해요.</p>}
   </>}
   {step==='done'&&<div className={s.exchangeReceipt}><span aria-hidden="true">✓</span><h3>{title}</h3><p>쿠폰 발송 예정일: <b>{date?day(date):'확인 중'}</b><br/>카카오톡 또는 문자메시지로 보내드려요.</p></div>}
   {step==='list'&&<p className={s.exchangeNotes}>프로모션콩 전용 · 1인 1회 · 1영업일 후 발송 가능</p>}
   {error&&<p role="alert">{error}</p>}
   {step==='done'||data?.used?<Action onClick={onClose}>확인</Action>:error&&!data?<Action onClick={()=>void load()}>다시 확인하기</Action>:<Action disabled={busy||(signedIn&&!enough)} onClick={()=>void proceed()}>{busy?'처리 중…':label}</Action>}
   {step==='confirm'&&<button type="button" className={s.changeValue} disabled={busy} onClick={()=>setStep('list')}>금액권 다시 선택</button>}
  </div>
 </Dialog>{phoneOpen&&model?.phoneCheck&&<PhoneCheckDialog open check={model.phoneCheck} onClose={()=>setPhoneOpen(false)} onVerified={()=>void load()} intro="쿠폰을 받을 휴대폰 번호를 확인해 주세요."/>}</>;
}
