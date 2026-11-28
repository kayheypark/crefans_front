import s from './ai-photo.module.css';
export function AiArcadeBrand(){
 return <span className={s.arcadeBrand}>
  {/* eslint-disable-next-line @next/next/no-img-element -- dedicated arcade joystick mark */}
  <img src="/brand/crefans-arcade-mark.svg" width={24} height={24} alt="" aria-hidden="true"/>
  <span>크레팬스 아케이드</span>
 </span>;
}
