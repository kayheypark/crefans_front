'use client';
// 2026-12-11 user decision: 프로모션콩 13개 → 네이버페이 포인트 1,000원, 1인 1회. 운영자가 쿠폰번호를 콘솔에 수기 입력하면
// 여기 '내 교환 내역'에 쿠폰번호가 보인다(서버 GET/POST /beans/exchange).
import {useEffect,useRef,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {LoadingSpinner} from '@/components/ui/LoadingSpinner';
import {platformRequest as api} from '@/lib/api/platform';
import {Action} from '../ServiceUI';
import {useBeans} from '../BeanContext';
import s from './shop.module.css';

type Exchange={availableAt:string|null;id:string;quantity:number;pointWon:number;status:'requested'|'fulfilled'|'rejected';couponCode:string|null;rejectReason:string|null;createdAt:string};
type ExchangeStatus={estimatedAvailableAt?:string|null;quantity:number;pointWon:number;promotionBeans:number;used:boolean;exchanges:Exchange[]};
const won=(n:number)=>`${n.toLocaleString('ko-KR')}원`,day=(d:string)=>new Date(d).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'});
const deliveryTime=(at:string)=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(at));
const STATUS={requested:'신청 접수 · 쿠폰 준비 중',fulfilled:'지급 완료',rejected:'반려'} as const;

export function BeanExchangeDialog({open,onClose,onGuest,onNotice}:{open:boolean;onClose:()=>void;onGuest?:()=>void;onNotice:(message:string)=>void}){
 const model=useBeans(),signedIn=!!model?.signedIn,[data,setData]=useState<ExchangeStatus|null>(null),[error,setError]=useState(''),[pending,setPending]=useState(false),key=useRef('');
 async function load(){const r=await api<ExchangeStatus>('/beans/exchange');if(r.success)setData(r.data);else setError(r.errorMessage||'교환 정보를 불러오지 못했어요.');}
 useEffect(()=>{if(!open)return;setError('');key.current=crypto.randomUUID();if(signedIn)void load();},[open,signedIn]);// eslint-disable-line react-hooks/exhaustive-deps
 async function exchange(){if(pending)return;setPending(true);setError('');const r=await api<Exchange>('/beans/exchange',{requestId:key.current});if(!r.success){setPending(false);setError(r.errorMessage||'교환을 신청하지 못했어요.');return;}await load();setPending(false);void model?.refresh();onNotice('교환을 신청했어요. 쿠폰이 준비되면 알림으로 알려 드릴게요.');}
 const need=data?.quantity??13,point=data?.pointWon??1000,enough=!!data&&data.promotionBeans>=need;
 return <Dialog open={open} onClose={()=>{if(!pending)onClose();}} title="포인트 교환 신청" className={s.exchangeDialog}>
  <div className={s.exchange}>
   <div className={s.exchangeHero}>
    <img src="/brand/beans/npay-1000.jpg" width={104} height={104} alt=""/>
    <div><small>네이버페이 포인트</small><strong>{point}원권 / {need}콩</strong></div>
   </div>
   <div className={s.exchangeBalance}><span>보유 프로모션콩</span><strong>{!signedIn?'로그인 후 확인':data?`${data.promotionBeans.toLocaleString('ko-KR')}콩`:'확인 중…'}</strong></div>
   {signedIn&&!data&&!error&&<LoadingSpinner/>}
   {data&&data.exchanges.length>0&&<section className={s.exchangeHistory} aria-label="내 교환 내역"><h4>내 교환 내역</h4><ul>{data.exchanges.map(x=><li key={x.id}>
    <div><span data-state={x.status}>{STATUS[x.status]}</span><time dateTime={x.createdAt}>{day(x.createdAt)}</time></div>
    <p>프로모션콩 {x.quantity}콩 → 네이버페이 포인트 {won(x.pointWon)}</p>
    {x.status==='requested'&&x.availableAt&&<p>지급 가능 시각 · <strong>{deliveryTime(x.availableAt)}</strong> (한국 시간)</p>}
    {x.couponCode&&<div className={s.exchangeCoupon}><code>{x.couponCode}</code><button type="button" onClick={()=>{void navigator.clipboard?.writeText(x.couponCode!);onNotice('쿠폰번호를 복사했어요.');}}>복사</button></div>}
    {x.status==='rejected'&&x.rejectReason&&<p className={s.exchangeReject}>반려 사유: {x.rejectReason} · 콩은 돌려드렸어요.</p>}
   </li>)}</ul></section>}
   <p className={s.exchangeNotes}>프로모션콩 전용 · 1인 1회 · 1영업일 후 지급 가능{signedIn&&!data?.used&&data?.estimatedAvailableAt&&<span className={s.exchangeEstimate}>예상 지급 가능 시각 (한국 시간)<strong><time dateTime={data.estimatedAvailableAt}>{deliveryTime(data.estimatedAvailableAt)}</time></strong></span>}</p>
   {error&&<p role="alert">{error}</p>}
   <DialogActions>
    {!signedIn?<Action onClick={()=>{onClose();onGuest?.();}}>로그인하고 신청하기</Action>:data?.used?<Action disabled>{data.exchanges.some(x=>x.status==='fulfilled')?'쿠폰 지급 완료':'교환 신청 접수됨'}</Action>:<Action disabled={!enough||pending} onClick={()=>void exchange()}>{pending?'신청 중…':enough?`${need}콩으로 교환 신청`:'프로모션콩이 부족해요'}</Action>}
   </DialogActions>
  </div>
 </Dialog>;
}
