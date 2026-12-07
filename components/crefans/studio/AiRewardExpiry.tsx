'use client';
import {useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import s from './ai-photo.module.css';

// 2026-12-07 user decision ("회원 화면에 유효기간 표시", approved design; "구매한 이용권도 만료일 있을 수 있잖아"): members see
// when reward and purchased credits expire. Reward expiresAt is the KST midnight that ends the last usable day; purchased
// expiresAt is the order's exact expiry instant. Both arrive nearest first, at most 3 rows each.
export type RewardExpiry={expiresAt:string;amount:number;orLater:boolean};
type Kind='reward'|'paid';
const DAY=86400000,KST=9*3600000;
const kstDay=(at:number)=>Math.floor((at+KST)/DAY);
const count=(n:number)=>`${Math.round(n*100)/100}장`;
const kstText=(at:number,options:Intl.DateTimeFormatOptions)=>new Date(at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',...options});
/** Last usable moment: the end of the KST day for rewards, the exact instant for purchases. */
const lastUsable=(expiresAt:string,kind:Kind)=>Date.parse(expiresAt)-(kind==='reward'?1:0);
/** "3월 7일" for rewards (usable all day), "3월 7일 14:23" for purchases. */
export function expiryDay(expiresAt:string,kind:Kind='reward',withYear=false){
 const at=lastUsable(expiresAt,kind),day=kstText(at,{...(withYear?{year:'numeric'}:{}),month:'long',day:'numeric'});
 return kind==='paid'?`${day} ${kstText(Date.parse(expiresAt),{hour:'2-digit',minute:'2-digit',hour12:false})}`:day;
}
/** Days from today (KST) to the last usable day: 0 = today. */
export function daysLeft(expiresAt:string,now=Date.now(),kind:Kind='reward'){return kstDay(lastUsable(expiresAt,kind))-kstDay(now);}
/** "2027년 3월 7일까지 사용할 수 있어요." for a reward just granted; '' when rewards do not expire. */
export function rewardValidUntil(validDays?:number|null,now=Date.now()){
 if(!validDays)return '';
 const end=(kstDay(now+validDays*DAY)+1)*DAY-KST;
 return `${expiryDay(new Date(end).toISOString(),'reward',true)}까지 사용할 수 있어요.`;
}
export function rewardExpiryLine(first:RewardExpiry,now=Date.now(),kind:Kind='reward'){
 const left=daysLeft(first.expiresAt,now,kind),time=kind==='paid'?kstText(Date.parse(first.expiresAt),{hour:'2-digit',minute:'2-digit',hour12:false}):'';
 return {soon:left<=7,text:left<=0?`오늘 ${kind==='paid'?time:'자정'} ${count(first.amount)} 만료`:left<=7?`${left}일 후 ${count(first.amount)} 만료`:`${expiryDay(first.expiresAt,kind)}에 ${count(first.amount)} 만료`};
}

export function AiRewardExpiry({expiries,paidExpiries=[],reward,paid,remaining}:{expiries:RewardExpiry[];paidExpiries?:RewardExpiry[];reward:number;paid:number;remaining:number}){
 const [open,setOpen]=useState(false);
 const rewards=reward>0?expiries:[],purchases=paid>0?paidExpiries:[];
 if(!rewards.length&&!purchases.length)return null;
 // The line shows whichever kind runs out first.
 const kind:Kind=!rewards.length||(purchases.length&&lastUsable(purchases[0].expiresAt,'paid')<lastUsable(rewards[0].expiresAt,'reward'))?'paid':'reward';
 const line=rewardExpiryLine(kind==='paid'?purchases[0]:rewards[0],Date.now(),kind);
 const rows=(items:RewardExpiry[],k:Kind)=>items.map(row=><tr key={k+row.expiresAt} className={`${s.rewardExpiryRow} ${daysLeft(row.expiresAt,Date.now(),k)<=7?s.rewardExpirySoon:''}`}><td>{expiryDay(row.expiresAt,k)}{row.orLater?' 이후':''} 만료</td><td>{count(row.amount)}</td></tr>);
 return <div className={s.quota}>
  <span className={`${s.rewardExpiry} ${line.soon?s.rewardExpirySoon:''}`}>{kind==='paid'?'구매한 이용권':'보상 이용권'} <b>{count(kind==='paid'?paid:reward)}</b> · {line.text}</span>
  <button type="button" className={s.rewardExpiryMore} onClick={()=>setOpen(true)}>자세히</button>
  <Dialog open={open} onClose={()=>setOpen(false)} title={`보유 이용권 ${count(remaining)}`}>
   <table className={s.rewardExpiryTable}><tbody>
    <tr><td>매일 무료 (오전 9시 충전)</td><td>{count(Math.max(0,remaining-paid-reward))}</td></tr>
    <tr><td>구매한 이용권</td><td>{count(paid)}</td></tr>
    {rows(purchases,'paid')}
    <tr><td>보상 이용권 (하트·리뷰·이벤트)</td><td>{count(reward)}</td></tr>
    {rows(rewards,'reward')}
   </tbody></table>
   <p className={s.rewardExpiryNote}>구매한 이용권은 상품마다 정해진 기간까지, 보상 이용권은 받은 날부터 90일 동안 쓸 수 있어요. 같은 종류 안에서는 만료일이 빠른 것부터 사용돼요.</p>
  </Dialog>
 </div>;
}
