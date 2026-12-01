import Image from 'next/image';
import s from './ai-photo.module.css';

export function SignupTicketBanner({onClick,video=false}:{onClick:()=>void;video?:boolean}){
 return <button type="button" className={s.signupNudge} onClick={onClick}>
     <Image src="/illustrations/try/guest-ticket-v1.webp" width={42} height={42} alt=""/>
     <span className={s.signupNudgeCopy}><small>{video?'회원가입하면 AI 사진':'회원가입하면'}</small><strong>매일 <em>10장</em> 무료</strong></span>
     <span className={s.signupNudgeGo}>가입하기 <span aria-hidden="true">›</span></span>
    </button>;
}
