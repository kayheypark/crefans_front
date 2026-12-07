'use client';
import {useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import s from './ai-photo.module.css';

// 2026-12-07 user decision ("회원 화면에 유효기간 표시", approved design): reward credits last 90 days, usable to the end of the
// KST expiry day. The server sends expiresAt as the KST midnight that ends that day, nearest first, at most 3 rows.
export type RewardExpiry={expiresAt:string;amount:number;orLater:boolean};
const DAY=86400000,KST=9*3600000;
const kstDay=(at:number)=>Math.floor((at+KST)/DAY);
const count=(n:number)=>`${Math.round(n*100)/100}장`;
/** The last usable KST day of an expiry instant, as "3월 7일". */
export function expiryDay(expiresAt:string,withYear=false){
 return new Date(Date.parse(expiresAt)-1).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',...(withYear?{year:'numeric'}:{}),month:'long',day:'numeric'});
}
/** Days from today (KST) to the last usable day: 0 = today. */
export function daysLeft(expiresAt:string,now=Date.now()){return kstDay(Date.parse(expiresAt)-1)-kstDay(now);}
/** "2027년 3월 7일까지 사용할 수 있어요." for a reward just granted; '' when rewards do not expire. */
export function rewardValidUntil(validDays?:number|null,now=Date.now()){
 if(!validDays)return '';
 const end=(kstDay(now+validDays*DAY)+1)*DAY-KST;
 return `${expiryDay(new Date(end).toISOString(),true)}까지 사용할 수 있어요.`;
}
export function rewardExpiryLine(first:RewardExpiry,now=Date.now()){
 const left=daysLeft(first.expiresAt,now);
 return {soon:left<=7,text:left<=0?`오늘 자정 ${count(first.amount)} 만료`:left<=7?`${left}일 후 ${count(first.amount)} 만료`:`${expiryDay(first.expiresAt)}에 ${count(first.amount)} 만료`};
}

export function AiRewardExpiry({expiries,reward,paid,remaining}:{expiries:RewardExpiry[];reward:number;paid:number;remaining:number}){
 const [open,setOpen]=useState(false);
 if(!expiries.length||!(reward>0))return null;
 const line=rewardExpiryLine(expiries[0]);
 return <div className={s.quota}>
  <span className={`${s.rewardExpiry} ${line.soon?s.rewardExpirySoon:''}`}>보상 이용권 <b>{count(reward)}</b> · {line.text}</span>
  <button type="button" className={s.rewardExpiryMore} onClick={()=>setOpen(true)}>자세히</button>
  <Dialog open={open} onClose={()=>setOpen(false)} title={`보유 이용권 ${count(remaining)}`}>
   <table className={s.rewardExpiryTable}><tbody>
    <tr><td>매일 무료 (오전 9시 충전)</td><td>{count(Math.max(0,remaining-paid-reward))}</td></tr>
    <tr><td>구매한 이용권</td><td>{count(paid)}</td></tr>
    <tr><td>보상 이용권 (하트·리뷰·이벤트)</td><td>{count(reward)}</td></tr>
    {expiries.map(row=><tr key={row.expiresAt} className={`${s.rewardExpiryRow} ${daysLeft(row.expiresAt)<=7?s.rewardExpirySoon:''}`}><td>{expiryDay(row.expiresAt)}{row.orLater?' 이후':''} 만료</td><td>{count(row.amount)}</td></tr>)}
   </tbody></table>
   <p className={s.rewardExpiryNote}>보상 이용권은 받은 날부터 90일 동안 쓸 수 있고, 만료일이 빠른 것부터 사용돼요. 매일 무료·구매한 이용권은 기존 기준을 따라요.</p>
  </Dialog>
 </div>;
}
