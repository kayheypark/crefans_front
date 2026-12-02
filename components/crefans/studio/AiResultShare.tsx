'use client';
import {useEffect,useId,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import type {StudioMedia,ShareReport} from '@/types/crefans-studio-management';
import s from './ai-photo.module.css';
import {AiFriendShare} from './AiFriendShare';
import type {AiTimingAttempts} from '@/types/crefans-studio-management';
import {shareTitleForPresets} from '@/lib/crefans/shared-result';

export function AiResultShare({item,eligible,createLink,onReport,onClose,onFriendSent,title}:{item:StudioMedia;title?:string;eligible:boolean;createLink:()=>Promise<{url:string;friendSharing:boolean;sharesLeft:number}>;onFriendSent?:(attempts:AiTimingAttempts)=>void;onReport:(report:ShareReport)=>void;onClose:()=>void}){
 const [choosing,setChoosing]=useState(false);
 const resultTitle=title||shareTitleForPresets(item.aiSharePresets||[]);
 const [share,setShare]=useState<{url:string;friendSharing:boolean;sharesLeft:number}|null>(null);
 const link=share?.url||'';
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

 async function copy(){
  try{await navigator.clipboard.writeText(link);setNotice('링크를 복사했어요.');onReport({where:'ai_result',method:'copy',outcome:'done'});}
  catch{setNotice('아래 링크를 선택해 복사해 주세요.');onReport({where:'ai_result',method:'copy',outcome:'failed'});}
 }

 async function send(){
  if(!link||busy)return;
  const data={url:link,title:resultTitle};
  if(typeof navigator.share!=='function'){await copy();return;}
  setBusy(true);
  try{
   await navigator.share(data);
   onReport({where:'ai_result',method:'native',outcome:'done'});
  }catch(error){
   const cancelled=error instanceof Error&&error.name==='AbortError';
   onReport({where:'ai_result',method:'native',outcome:cancelled?'cancelled':'failed'});
   if(!cancelled)setNotice('결과를 공유하지 못했어요. 링크 복사로 공유해 주세요.');
  }finally{setBusy(false);}
 }

 return <Dialog open onClose={onClose} title="친구에게 공유하기" sheet className={s.resultShareSheet}>
  <div className={s.resultShareCard}>
   {/* eslint-disable-next-line @next/next/no-img-element -- private result preview, loaded with the viewer's session */}
   <img src={item.url} alt="공유할 AI 결과 사진"/>
   <div><strong>{resultTitle}</strong><small>결과 사진과 문구를 한 카드로 공유해요.</small></div>
  </div>
  {choosing?<AiFriendShare code={new URL(link).pathname.split('/').pop()!} title={resultTitle} rewardHint={eligible && <span className={s.resultShareBubble}>공유하고 이용권 1장 받기</span>} onBack={()=>setChoosing(false)} onSent={attempts=>{
   setChoosing(false);setShare(r=>r&&({...r,sharesLeft:attempts.sharesLeft}));setNotice('친구에게 전송했어요. 도전 3회를 받았어요.');
   onReport({where:'ai_result',method:'kakao',outcome:'done'});onFriendSent?.(attempts);
  }}/>:<div className={s.resultShareActions}>
   {eligible&&<span id={rewardId} className={s.resultShareBubble}>공유하고 이용권 1장 받기</span>}
   <button type="button" className={s.resultSharePrimary} disabled={!share?.friendSharing||!share.sharesLeft||busy} aria-describedby={eligible?`${rewardId} ${termsId}`:undefined} onClick={()=>setChoosing(true)}>친구에게 공유하기</button>
   {share&&<p className={s.resultShareTerms}>{!share.sharesLeft?'오늘 친구 공유 기회 10번을 모두 사용했어요.':share.friendSharing?'카카오톡 친구와의 1:1 대화에 전송하면 도전 3회를 받아요. 하루 최대 10번, 사진당 1번이에요. 나에게 보내기·오픈채팅·링크 복사는 제외돼요.':'현재 친구 공유 보너스를 확인할 수 없어요.'}</p>}
   <button type="button" className={s.resultShareCopy} disabled={!link||busy} onClick={()=>void send()}>결과 링크 공유</button>
   <button type="button" className={s.resultShareCopy} disabled={!link} onClick={()=>void copy()}>링크 복사</button>
  </div>}
  {eligible&&<p className={s.resultShareTerms} id={termsId}>결과를 공유하거나 링크를 복사하면 이용권 1장을 바로 받을 수 있어요(하루 한 번).</p>}
  {notice&&<p className={s.resultShareTerms} role="status">{notice}</p>}
  {notice.startsWith('아래 링크')&&<input aria-label="복사할 체험 링크" className={s.resultShareLink} readOnly value={link} onFocus={event=>event.currentTarget.select()}/>}
 </Dialog>;
}
