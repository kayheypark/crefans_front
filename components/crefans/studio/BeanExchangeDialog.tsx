'use client';
// 2026-12-11 user decision: 이벤트 콩 13콩 → 네이버페이 포인트 1,000원, 1인 1회. 운영자가 쿠폰번호를 콘솔에 수기 입력하면
// 여기 '내 교환 내역'에 쿠폰번호가 보인다(서버 GET/POST /beans/exchange).
import {useEffect,useRef,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {LoadingSpinner} from '@/components/ui/LoadingSpinner';
import {platformRequest as api} from '@/lib/api/platform';
import {Action} from '../ServiceUI';
import {useBeans} from '../BeanContext';
import s from './shop.module.css';

type Exchange={id:string;quantity:number;pointWon:number;status:'requested'|'fulfilled'|'rejected';couponCode:string|null;rejectReason:string|null;createdAt:string};
type ExchangeStatus={quantity:number;pointWon:number;promotionBeans:number;used:boolean;exchanges:Exchange[]};
const won=(n:number)=>`${n.toLocaleString('ko-KR')}원`,day=(d:string)=>new Date(d).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'});
const STATUS={requested:'쿠폰 준비 중',fulfilled:'지급 완료',rejected:'반려'} as const;

export function BeanExchangeDialog({open,onClose,onGuest,onNotice}:{open:boolean;onClose:()=>void;onGuest?:()=>void;onNotice:(message:string)=>void}){
 const model=useBeans(),signedIn=!!model?.signedIn,[data,setData]=useState<ExchangeStatus|null>(null),[error,setError]=useState(''),[pending,setPending]=useState(false),key=useRef('');
 async function load(){const r=await api<ExchangeStatus>('/beans/exchange');if(r.success)setData(r.data);else setError(r.errorMessage||'교환 정보를 불러오지 못했어요.');}
 useEffect(()=>{if(!open)return;setError('');key.current=crypto.randomUUID();if(signedIn)void load();},[open,signedIn]);// eslint-disable-line react-hooks/exhaustive-deps
 async function exchange(){if(pending)return;setPending(true);setError('');const r=await api<Exchange>('/beans/exchange',{requestId:key.current});setPending(false);if(!r.success){setError(r.errorMessage||'교환을 신청하지 못했어요.');return;}await load();void model?.refresh();onNotice('교환을 신청했어요. 쿠폰이 준비되면 알림으로 알려 드릴게요.');}
 const need=data?.quantity??13,point=data?.pointWon??1000,enough=!!data&&data.promotionBeans>=need;
 return <Dialog open={open} onClose={()=>{if(!pending)onClose();}} title="네이버페이 포인트 교환">
  <div className={s.exchange}>
   <div className={s.exchangeHero} aria-hidden="true">
    <img src="/brand/beans/soft3d-v6/30.png" width={88} height={88} alt=""/>
    <span className={s.exchangeArrow}>→</span>
    <span className={s.exchangePoint}><b>P</b><small>네이버페이<br/>포인트</small></span>
   </div>
   <div className={s.exchangeBalance}><span>보유 이벤트 콩</span><strong>{!signedIn?'로그인 후 확인':data?`${data.promotionBeans.toLocaleString('ko-KR')}콩`:'확인 중…'}</strong></div>
   <div className={s.exchangeOptions}><div className={s.exchangeOption} aria-label={`이벤트 콩 ${need}콩으로 네이버페이 포인트 ${won(point)} 교환`}><strong>{won(point)}</strong><span><img src="/brand/beans/soft3d-v2/10.png" width={16} height={16} alt=""/>{need}콩</span></div></div>
   {signedIn&&!data&&!error&&<LoadingSpinner/>}
   {data&&data.exchanges.length>0&&<section className={s.exchangeHistory} aria-label="내 교환 내역"><h4>내 교환 내역</h4><ul>{data.exchanges.map(x=><li key={x.id}>
    <div><span data-state={x.status}>{STATUS[x.status]}</span><time dateTime={x.createdAt}>{day(x.createdAt)}</time></div>
    <p>이벤트 콩 {x.quantity}콩 → 네이버페이 포인트 {won(x.pointWon)}</p>
    {x.couponCode&&<div className={s.exchangeCoupon}><code>{x.couponCode}</code><button type="button" onClick={()=>{void navigator.clipboard?.writeText(x.couponCode!);onNotice('쿠폰번호를 복사했어요.');}}>복사</button></div>}
    {x.status==='rejected'&&x.rejectReason&&<p className={s.exchangeReject}>반려 사유: {x.rejectReason} · 콩은 돌려드렸어요.</p>}
   </li>)}</ul></section>}
   <ul className={s.exchangeNotes}>
    <li>이벤트로 받은 콩만 교환할 수 있고, 충전한 콩은 쓰이지 않아요.</li>
    <li>1인 1회만 교환할 수 있어요. 쿠폰이 준비되면 알림으로 알려 드려요.</li>
    <li>쿠폰번호는 네이버페이에서 등록해 사용하세요.</li>
   </ul>
   {error&&<p role="alert">{error}</p>}
   <DialogActions>
    <Action variant="secondary" disabled={pending} onClick={onClose}>닫기</Action>
    {!signedIn?<Action onClick={()=>{onClose();onGuest?.();}}>로그인하고 교환하기</Action>:data?.used?<Action disabled>교환 완료</Action>:<Action disabled={!enough||pending} onClick={()=>void exchange()}>{pending?'신청 중…':enough?`${need}콩 교환하기`:'이벤트 콩이 부족해요'}</Action>}
   </DialogActions>
  </div>
 </Dialog>;
}
