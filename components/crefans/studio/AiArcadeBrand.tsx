import s from './ai-photo.module.css';
export function AiArcadeBrand(){
 return <span className={s.arcadeBrand}>
  {/* eslint-disable-next-line @next/next/no-img-element -- same existing brand mark as the custom prompt title */}
  <img src="/brand/crefans-mark.svg" width={20} height={20} alt="" aria-hidden="true"/>
  <span>크레팬스 아케이드</span>
 </span>;
}
