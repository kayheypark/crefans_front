'use client';
import {useEffect,useRef,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {prepareKakaoShare,shareServiceToKakao} from '@/lib/browser/post-share';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action} from '../ServiceUI';
import s from './ai-photo.module.css';

export function ServiceInviteDialog({onClose,onConfirmed}:{onClose:()=>void;onConfirmed:(paid:boolean)=>void}){
 const [intent,setIntent]=useState(''),[waiting,setWaiting]=useState(false),[retry,setRetry]=useState(0),[message,setMessage]=useState('');
 const confirmed=useRef(onConfirmed);
 confirmed.current=onConfirmed;
 useEffect(()=>{
  let active=true,timer:ReturnType<typeof setTimeout>;
  setIntent('');setWaiting(false);setMessage('');
  Promise.all([prepareKakaoShare(),platformRequest<{intent:string;expires:number}>('/media/friend-share/intent',{purpose:'service-invite'})]).then(([,r])=>{
   if(!active)return;
   if(!r.success)throw Error(r.errorMessage);
   setIntent(r.data.intent);
   timer=setTimeout(()=>setRetry(n=>n+1),Math.max(0,r.data.expires-Date.now()));
  }).catch(()=>{if(active)setMessage('카카오톡 연결을 준비하지 못했어요. 다시 시도해 주세요.');});
  return()=>{active=false;clearTimeout(timer);};
 },[retry]);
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
 return <Dialog open onClose={onClose} title="이 서비스 친구에게 공유하기"><div className={s.shareRewardDone}>
  {/* eslint-disable-next-line @next/next/no-img-element -- decorative ticket */}
  <img src="/brand/ai-photo/share-ticket-v1.webp" alt="" width={120} height={120}/>
  <p>카카오톡으로 친구 한 명에게 크레팬스를 보내세요. 1:1 전송이 확인되면 하루 한 번 AI 이용권 1장을 드려요.</p>
  <small>나에게 보내기·그룹 채팅·오픈채팅은 제외돼요.</small>
  <p role="status">{waiting?'친구에게 전송됐는지 확인하고 있어요…':message}</p>
 </div><DialogActions><Action type="button" variant="secondary" onClick={onClose}>닫기</Action>
 {message&&!intent?<Action type="button" onClick={()=>setRetry(n=>n+1)}>다시 연결하기</Action>:<Action type="button" disabled={!intent||waiting} onClick={()=>void send()}>카카오톡으로 친구에게 보내기</Action>}
 </DialogActions></Dialog>;
}
