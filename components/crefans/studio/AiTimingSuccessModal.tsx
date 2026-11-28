'use client';
import {Dialog} from '@/components/ui/Primitives';
import type {AiTimingSettlement} from '@/types/crefans-studio-management';
import {AiArcadeBrand} from './AiArcadeBrand';
import s from './ai-photo.module.css';
export function AiTimingSuccessModal({open,onClose,onClaim,ready,busy=false,receipt,error}:{open:boolean;onClose:()=>void;onClaim?:()=>void;ready:boolean;busy?:boolean;receipt?:AiTimingSettlement|null;error?:string}){
 const granted=receipt?.awarded===5;
 return <Dialog open={open} onClose={()=>{if(!busy)onClose();}} title={granted?'이용권 5장을 받았어요!':'10.00초 성공!'} persistent className={s.timingSuccessModal}>
  <div className={s.timingWinBody}>
   <AiArcadeBrand/>
   <div className={s.timingWinArt} aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span>
    {/* eslint-disable-next-line @next/next/no-img-element -- existing service reward ticket illustration */}
    <img src="/brand/ai-photo/share-ticket-v1.webp" width={120} height={120} alt=""/><b>{receipt&&!granted?'기록 저장':'+5'}</b>
   </div>
   <strong className={s.timingWinTime}>10.00<small>SEC</small></strong>
   <h3>{granted?'완벽한 타이밍, 보상도 도착!':'완벽한 타이밍!'}</h3>
   <p role="status">{granted?'받은 이용권으로 사진을 더 만들어 보세요.':receipt?.capped?'오늘의 보상은 이미 받았어요. 멋진 기록은 그대로 남아요.':receipt?'이번 기록은 보상 기준으로 확인되지 않았어요.':!onClaim?'연습 화면이에요. 실제 이용권은 지급되지 않아요.':ready?'정확히 맞췄어요. 이용권 5장을 받아 가세요.':'사진이 완성되면 이용권 5장을 받을 수 있어요.'}</p>
   {error&&<p className={s.timingWinError} role="alert">{error}</p>}
   {receipt||!onClaim?<button type="button" className={s.timingButton} onClick={onClose}>계속하기</button>:<button type="button" className={s.timingButton} onClick={onClaim} disabled={!ready||busy}>{busy?'보상을 확인하고 있어요…':ready?'이용권 5장 받기':'사진 완성을 기다리고 있어요…'}</button>}
   <small className={s.timingWinLimit}>몇 번째 도전이든 성공하면 · 보상은 하루 1회</small>
  </div>
 </Dialog>;
}
