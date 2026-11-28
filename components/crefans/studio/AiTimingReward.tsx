import s from './ai-photo.module.css';
export type TimingRewardState='available'|'checking'|'granted'|'limit'|'error'|'practice';
export function AiTimingReward({state}:{state:TimingRewardState}){
 const text={practice:['연습 도전','보상은 첫 도전에만 지급돼요'],available:['10.00초 성공 보상','이용권 5장에 도전하세요'],checking:['정확히 10.00초!','보상을 확인하고 있어요'],granted:['10.00초 성공!','이용권 5장을 받았어요'],limit:['정확히 10.00초!','지급 한도를 모두 받았어요'],error:['정확히 10.00초!','보상 확인을 다시 시도해 주세요']}[state];
 return <div className={s.timingReward} data-state={state} role={state==='available'?undefined:'status'}>
  {/* eslint-disable-next-line @next/next/no-img-element -- existing service ticket illustration */}
  <img src="/brand/ai-photo/share-ticket-v1.webp" width={60} height={60} alt=""/>
  <div><small>{text[0]}</small><strong>{text[1]}</strong></div>
  <b aria-hidden="true">{state==='practice'?'연습':state==='granted'?'+5':'5장'}</b>
 </div>;
}
