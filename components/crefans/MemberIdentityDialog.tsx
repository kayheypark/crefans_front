'use client';
// 2026-12-11 user request (기존 회원 실명인증, 시안대로): members who joined before PASS became required (2026-12-03) verify once.
// Opened from 설정 › 본인인증 and, once per browser session, after sign-in (MemberIdentityPrompt). Same PASS window as signup.
import {useEffect,useState} from 'react';
import Image from 'next/image';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action} from './ServiceUI';
import type {AccountActionResult} from '@/types/crefans-account';
import s from './account.module.css';
import hero from './member-identity-dialog.module.css';

export function MemberIdentityDialog({open,onClose,verified,verify,laterLabel='닫기'}:{open:boolean;onClose:()=>void;verified:boolean;verify:()=>Promise<AccountActionResult>;laterLabel?:string}){
 const [pending,setPending]=useState(false),[error,setError]=useState(''),[done,setDone]=useState(false);
 const close=()=>{if(pending)return;setError('');setDone(false);onClose();};
 async function start(){if(pending)return;setPending(true);setError('');try{const result=await verify();if(result.success)setDone(true);else setError(result.errorMessage||'본인인증을 완료하지 못했어요. 다시 시도해 주세요.');}catch{setError('본인인증을 완료하지 못했어요. 다시 시도해 주세요.');}finally{setPending(false);}}
 if(verified||done)return <Dialog open={open} onClose={close} title="본인인증 완료"><div className={s.dialogBody}>
  <div role="status" className={`${s.identityControl} ${s.identityDone}`}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12 4 4 10-10"/></svg>휴대폰 본인인증을 마친 계정이에요</div>
  <DialogActions><Action type="button" onClick={close}>확인</Action></DialogActions></div></Dialog>;
 return <Dialog open={open} onClose={close} title="본인인증을 완료해 주세요" className={hero.identityDialog} illustration={<Image src="/brand/member-identity-header-v1.webp" alt="" width={1200} height={480}/>}><div className={`${s.dialogBody} ${hero.body}`}>
  <p>12월 3일부터 모든 회원이 휴대폰 본인인증을 하고 있어요. 그 전에 가입하셨다면 한 번만 인증해 주세요.</p>
  <ul className={s.identityPoints}><li>만 19세 이상인지 확인해요</li><li>한 사람이 여러 계정을 만들지 않도록 확인해요</li><li>새 창에서 통신사와 인증 방법을 고르면 1분 안에 끝나요</li></ul>
  {error&&<p className={s.error} role="alert">{error}</p>}
  <DialogActions><Action type="button" variant="secondary" disabled={pending} onClick={close}>{laterLabel}</Action><Action type="button" disabled={pending} onClick={()=>void start()}>{pending?'인증 결과 확인 중…':'인증하기'}</Action></DialogActions>
 </div></Dialog>;
}

const PROMPT_KEY='crefans-member-identity-later';
/** After sign-in, once per browser session, for an account without PASS. Not on pages where a popup would interrupt a flow. */
// It waits until no other dialog is open (the feed's 커뮤니티 운영 안내 opens first), so two modals never stack.
const SKIP_SCREENS=['settings','signup','login','reset-password','checkout','payment','billing'];
export function MemberIdentityPrompt({verified,verify,screen}:{verified:boolean|undefined;verify?:()=>Promise<AccountActionResult>;screen:string}){
 const [open,setOpen]=useState(false),wanted=verified===false&&!!verify&&!SKIP_SCREENS.includes(screen);
 useEffect(()=>{
  if(!wanted||open)return;
  try{if(sessionStorage.getItem(PROMPT_KEY))return;}catch{}
  const timer=window.setInterval(()=>{if(!document.querySelector('dialog[open]')){window.clearInterval(timer);setOpen(true);}},700);
  return()=>window.clearInterval(timer);
 },[wanted,open]);
 if(!wanted||!verify)return null;
 return <MemberIdentityDialog open={open} verified={false} verify={verify} laterLabel="나중에" onClose={()=>{try{sessionStorage.setItem(PROMPT_KEY,'1');}catch{}setOpen(false);}}/>;
}
