'use client';
import {useEffect,useId,useState,useRef} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import type {StudioMedia,ShareReport} from '@/types/crefans-studio-management';
import s from './ai-photo.module.css';
import {platformRequest} from '@/lib/api/platform';
import {prepareKakaoShare,shareResultToKakao} from '@/lib/browser/post-share';
import type {AiTimingAttempts} from '@/types/crefans-studio-management';
import {shareTitleForPresets} from '@/lib/crefans/shared-result';

export function friendShareBubble(ticketAvailable:boolean,attemptsAvailable:boolean){
 if(attemptsAvailable)return ticketAvailable?'친구에게 1:1로 보내면 10초 맞추기 3회 + AI 이용권 1장':'친구에게 1:1로 보내면 10초 맞추기 3회';
 return ticketAvailable?'공유하고 이용권 1장 받기':'카카오톡으로 결과 보내기';
}

export function AiResultShare({item,eligible,createLink,onReport,onClose,onFriendSent,onTicketGranted,title}:{item:StudioMedia;title?:string;onTicketGranted?:()=>void;eligible:boolean;createLink:()=>Promise<{url:string;friendSharing:boolean;sharesLeft:number}>;onFriendSent?:(attempts:AiTimingAttempts)=>void;onReport:(report:ShareReport)=>void;onClose:()=>void}){
 const [intent,setIntent]=useState('');
 const [waiting,setWaiting]=useState(false);
 const [retry,setRetry]=useState(0);
 const [setupError,setSetupError]=useState(false);
 const callbacks=useRef({onReport,onFriendSent,onTicketGranted});
 callbacks.current={onReport,onFriendSent,onTicketGranted};
 const resultTitle=title||shareTitleForPresets(item.aiSharePresets||[]);
 const [share,setShare]=useState<{url:string;friendSharing:boolean;sharesLeft:number}|null>(null);
 const link=share?.url||'';
 // 2026-12-06 share analytics: each finished share also names its link code so the console counts it per link.
 const shareCode=/\/r\/([a-f0-9]{32})(?:[?#]|$)/.exec(link)?.[1];
 const report=(r:Extract<ShareReport,{where:'ai_result'}>)=>callbacks.current.onReport(shareCode?{...r,code:shareCode}:r);
 const [notice,setNotice]=useState('');
 const [busy,setBusy]=useState(false);
 const rewardId=useId(),termsId=useId();
 useEffect(()=>{
  let alive=true;
  void createLink().then(result=>{if(alive)setShare(result);},error=>{if(alive)setNotice(error.message);});
  return()=>{alive=false;};
  // The parent mounts a fresh sheet for each selected result; its file cache survives.
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[item,eligible]);

 useEffect(()=>{
  if(!link||!share?.friendSharing)return;
  let active=true,timer:ReturnType<typeof setTimeout>;
  setIntent('');setSetupError(false);
  async function prepare(){
   const code=new URL(link).pathname.split('/').pop();
   const [,reply]=await Promise.all([prepareKakaoShare(),platformRequest<{intent:string;expires:number}>('/media/friend-share/intent',{code})]);
   if(!active)return;
   if(!reply.success)throw Error(reply.errorMessage);
   setIntent(reply.data.intent);
   timer=setTimeout(()=>{setWaiting(false);setRetry(n=>n+1);},Math.max(0,reply.data.expires-Date.now()));
  }
  prepare().catch(()=>{if(active)setSetupError(true);});
  return ()=>{active=false;clearTimeout(timer);};
 },[link,share?.friendSharing,retry]);

 useEffect(()=>{
  if(!waiting||!intent)return;
  let active=true,polling=false,n=0;
  async function check(){
   if(!active||polling||document.hidden)return;
   polling=true;
   try{
    const r=await platformRequest<{status:string;ticketGranted:boolean;attempts:AiTimingAttempts}>('/media/friend-share/status',{intent});
    if(!active)return;
    if(r.success&&r.data.status!=='waiting'){
     active=false;setWaiting(false);setShare(prev=>prev&&({...prev,sharesLeft:r.data.attempts.sharesLeft}));
     setNotice(r.data.status==='granted'?'친구에게 전송했어요. 도전 3회를 받았어요.':'전송됐어요. 이번 공유의 추가 도전 보상은 이미 사용했어요.');
     report({where:'ai_result',method:'kakao',outcome:'done'});
     if(r.data.ticketGranted)callbacks.current.onTicketGranted?.();
     if(r.data.status==='granted')callbacks.current.onFriendSent?.(r.data.attempts);
    }else if(++n>=20){setWaiting(false);setNotice('전송 완료가 확인되면 보상이 반영돼요.');}
   }finally{polling=false;}
  }
  const timer=setInterval(()=>void check(),3000);
  window.addEventListener('focus',check);
  return ()=>{active=false;clearInterval(timer);window.removeEventListener('focus',check);};
 },[waiting,intent]);
 async function kakao(){
  try{await shareResultToKakao({title:resultTitle,url:link},intent);setNotice('카카오톡에서 받을 친구를 선택해 주세요.');setWaiting(true);}
  catch{setNotice('카카오톡 공유 화면을 열지 못했어요. 다시 시도해 주세요.');}
 }

 async function copy(){
  try{await navigator.clipboard.writeText(link);setNotice('링크를 복사했어요.');report({where:'ai_result',method:'copy',outcome:'done'});}
  catch{setNotice('아래 링크를 선택해 복사해 주세요.');report({where:'ai_result',method:'copy',outcome:'failed'});}
 }

 async function send(){
  if(!link||busy)return;
  const data={url:link,title:resultTitle};
  if(typeof navigator.share!=='function'){await copy();return;}
  setBusy(true);
  try{
   await navigator.share(data);
   report({where:'ai_result',method:'native',outcome:'done'});
  }catch(error){
   const cancelled=error instanceof Error&&error.name==='AbortError';
   report({where:'ai_result',method:'native',outcome:cancelled?'cancelled':'failed'});
   if(!cancelled)setNotice('결과를 공유하지 못했어요. 링크 복사로 공유해 주세요.');
  }finally{setBusy(false);}
 }

 return <Dialog open onClose={onClose} title="친구에게 공유하기" sheet className={s.resultShareSheet}>
  <div className={s.resultShareCard}>
   {/* eslint-disable-next-line @next/next/no-img-element -- private result preview, loaded with the viewer's session */}
   <img src={item.url} alt="공유할 AI 결과 사진"/>
   <div><strong>{resultTitle}</strong><small>결과 사진과 문구를 한 카드로 공유해요.</small></div>
  </div>
  <div className={s.resultShareActions}>
   <span id={rewardId} className={s.resultShareBubble}>{friendShareBubble(eligible,!!share?.friendSharing&&share.sharesLeft>0)}</span>
   <button type="button" className={s.resultSharePrimary} disabled={!intent||!share?.sharesLeft||busy} aria-describedby={eligible?`${rewardId} ${termsId}`:undefined} onClick={()=>void kakao()}>카카오톡으로 친구에게 보내기</button>
   {setupError&&<button type="button" className={s.resultShareCopy} onClick={()=>setRetry(n=>n+1)}>카카오톡 공유 다시 연결</button>}
   {share&&<div className={s.resultShareTerms} aria-live="polite">
    {share.friendSharing?<span>사진당 1회 · 오늘 남은 공유 {share.sharesLeft}/10회</span>:'현재 친구 공유 보너스를 확인할 수 없어요.'}
   </div>}
   <button type="button" className={s.resultShareCopy} disabled={!link||busy} onClick={()=>void send()}>결과 링크 공유</button>
   <button type="button" className={s.resultShareCopy} disabled={!link} onClick={()=>void copy()}>링크 복사</button>
  </div>
  {eligible&&<p className={s.resultShareTerms} id={termsId}>카카오톡 친구와의 1:1 전송이 확인되면 하루 한 번 이용권 1장을 드려요.</p>}
  {notice&&<p className={s.resultShareTerms} role="status">{notice}</p>}
  {notice.startsWith('아래 링크')&&<input aria-label="복사할 체험 링크" className={s.resultShareLink} readOnly value={link} onFocus={event=>event.currentTarget.select()}/>}
 </Dialog>;
}
