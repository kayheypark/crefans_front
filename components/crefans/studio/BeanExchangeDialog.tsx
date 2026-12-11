'use client';
// 2026-12-11 user request: shop banner → 콩을 네이버페이 포인트로 교환 모달(dev 디자인). 교환 API·교환 비율은 미정이라
// 신청은 아직 실제로 보내지 않는다. EXCHANGE_OPTIONS 의 콩 수량은 임시값(사업자 결정 필요).
import {useEffect,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action} from '../ServiceUI';
import {useBeans} from '../BeanContext';
import s from './shop.module.css';

const EXCHANGE_OPTIONS=[{won:1000,beans:10},{won:3000,beans:30},{won:5000,beans:50}];
const won=(n:number)=>`${n.toLocaleString('ko-KR')}원`;

export function BeanExchangeDialog({open,onClose,onGuest,onNotice}:{open:boolean;onClose:()=>void;onGuest?:()=>void;onNotice:(message:string)=>void}){
 const model=useBeans(),[pick,setPick]=useState(0);
 useEffect(()=>{if(open&&model?.signedIn)void model.refresh();},[open]);// eslint-disable-line react-hooks/exhaustive-deps
 const balance=model?.wallet?.spendableBeans??null,option=EXCHANGE_OPTIONS[pick],enough=balance!==null&&balance>=option.beans;
 return <Dialog open={open} onClose={onClose} title="네이버페이 포인트 교환">
  <div className={s.exchange}>
   <div className={s.exchangeHero} aria-hidden="true">
    <img src="/brand/beans/soft3d-v6/30.png" width={88} height={88} alt=""/>
    <span className={s.exchangeArrow}>→</span>
    <span className={s.exchangePoint}><b>P</b><small>네이버페이<br/>포인트</small></span>
   </div>
   <div className={s.exchangeBalance}><span>보유 콩</span><strong>{model?.signedIn?balance===null?'확인 중…':`${balance.toLocaleString('ko-KR')}콩`:'로그인 후 확인'}</strong></div>
   <div className={s.exchangeOptions} role="radiogroup" aria-label="교환할 포인트">
    {EXCHANGE_OPTIONS.map((o,i)=><button key={o.won} type="button" role="radio" aria-checked={pick===i} className={s.exchangeOption} onClick={()=>setPick(i)}>
     <strong>{won(o.won)}</strong><span><img src="/brand/beans/soft3d-v2/10.png" width={16} height={16} alt=""/>{o.beans}콩</span>
    </button>)}
   </div>
   <ul className={s.exchangeNotes}>
    <li>포인트는 휴대폰 번호로 받는 네이버페이 포인트 쿠폰으로 보내 드려요.</li>
    <li>교환한 콩은 되돌릴 수 없어요.</li>
   </ul>
   <DialogActions>
    <Action variant="secondary" onClick={onClose}>닫기</Action>
    {model?.signedIn?<Action disabled={!enough} onClick={()=>{onClose();onNotice('교환 신청은 곧 열려요.');}}>{enough?`${option.beans}콩 교환하기`:'콩이 부족해요'}</Action>:<Action onClick={()=>{onClose();onGuest?.();}}>로그인하고 교환하기</Action>}
   </DialogActions>
  </div>
 </Dialog>;
}
