'use client';
import {useEffect,useRef,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {prepareKakaoShare,shareServiceToKakao} from '@/lib/browser/post-share';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action} from '../ServiceUI';
import {reportCoupangClick} from '@/lib/api/coupang-click';
import {COSTUME_SHOP_LINKS,COSTUME_SHOP_NOTICE} from '@/lib/crefans/costume-shop-links';
import s from './ai-photo.module.css';

// 2026-12-11 user decision: the +1 guide also offers "쿠팡 링크 보고 이용권 1장" (once a day, separate from the costume link reward).
// No general Partners link exists yet, so it reuses the 세일러 코스튬 Partners link.
const COUPANG_GUIDE_LINK=COSTUME_SHOP_LINKS['80974e'];

export function ServiceInviteDialog({share=true,coupang,onClose,onConfirmed}:{share?:boolean;coupang?:{claim:()=>Promise<boolean>};onClose:()=>void;onConfirmed:(paid:boolean)=>void}){
 const [coupangState,setCoupangState]=useState<''|'granted'|'failed'>('');
 const [intent,setIntent]=useState(''),[waiting,setWaiting]=useState(false),[retry,setRetry]=useState(0),[message,setMessage]=useState('');
 const confirmed=useRef(onConfirmed);
 confirmed.current=onConfirmed;
 useEffect(()=>{
  if(!share)return;
  let active=true,timer:ReturnType<typeof setTimeout>;
  setIntent('');setWaiting(false);setMessage('');
  Promise.all([prepareKakaoShare(),platformRequest<{intent:string;expires:number}>('/media/friend-share/intent',{purpose:'service-invite'})]).then(([,r])=>{
   if(!active)return;
   if(!r.success)throw Error(r.errorMessage);
   setIntent(r.data.intent);
   timer=setTimeout(()=>setRetry(n=>n+1),Math.max(0,r.data.expires-Date.now()));
  }).catch(()=>{if(active)setMessage('카카오톡 연결 실패. 다시 시도해 주세요.');});
  return()=>{active=false;clearTimeout(timer);};
 },[retry,share]);
 useEffect(()=>{
  if(!waiting)return;
  let active=true,busy=false,checks=0;
  async function check(){
   if(!active||busy||document.hidden)return;
   busy=true;
   try{
    const r=await platformRequest<{status:string;ticketGranted:boolean}>('/media/friend-share/status',{intent});
    if(!active)return;
    if(r.success&&r.data.status!=='waiting'){active=false;confirmed.current(r.data.ticketGranted);return;}
   }finally{
    busy=false;
    if(active&&++checks>=20){setWaiting(false);setMessage('아직 전송 확인 전이에요. 확인되면 이용권이 반영돼요.');}
   }
  }
  void check();const timer=setInterval(()=>void check(),3000);
  window.addEventListener('focus',check);document.addEventListener('visibilitychange',check);
  return()=>{active=false;clearInterval(timer);window.removeEventListener('focus',check);document.removeEventListener('visibilitychange',check);};
 },[waiting,intent]);
 async function send(){
  setMessage('');
  try{await shareServiceToKakao(intent);setWaiting(true);}catch{setMessage('카카오톡을 열지 못했어요. 다시 시도해 주세요.');}
 }
 function openCoupang(){
  reportCoupangClick('guide');
  if(!coupang||coupangState==='granted')return;
  void coupang.claim().then(paid=>setCoupangState(paid?'granted':'failed'),()=>setCoupangState('failed'));
 }
 return <Dialog open onClose={onClose} title={share&&!coupang?'친구에게 공유하기':'이용권 1장 받기'}><div className={`${s.shareRewardDone} ${s.inviteCompact}`}>
  {/* eslint-disable-next-line @next/next/no-img-element -- decorative ticket */}
  <img src="/brand/ai-photo/share-ticket-v1.webp" alt="" width={72} height={72}/>
  {share&&<><p>카톡 친구 1명에게 보내면 하루 1장</p>
  <small>나에게·그룹·오픈채팅 제외</small>
  <p role="status">{waiting?'친구에게 전송됐는지 확인하고 있어요…':message}</p></>}
  {coupang&&<div className={s.coupangGuide}>
   <p>쿠팡 둘러보면 하루 1장</p>
   <a className={s.coupangGuideLink} href={COUPANG_GUIDE_LINK} target="_blank" rel="sponsored noopener noreferrer" data-testid="coupang-guide-link" onClick={openCoupang}>{/* eslint-disable-next-line @next/next/no-img-element -- small brand icon, same asset as the costume card */}<img src="/brand/coupang-app-icon-v1.jpg" alt="" width={22} height={22}/>쿠팡 링크 보고 이용권 1장 받기</a>
   <p role="status">{coupangState==='granted'?'이용권 1장을 받았어요!':coupangState==='failed'?'오늘은 이미 받았어요.':''}</p>
   <small className={s.coupangNotice}>{COSTUME_SHOP_NOTICE}</small>
  </div>}
 </div><DialogActions><Action type="button" variant="secondary" onClick={onClose}>닫기</Action>
 {!share?null:message&&!intent?<Action type="button" onClick={()=>setRetry(n=>n+1)}>다시 연결하기</Action>:<Action type="button" disabled={!intent||waiting} onClick={()=>void send()}>카카오톡으로 친구에게 보내기</Action>}
 </DialogActions></Dialog>;
}
