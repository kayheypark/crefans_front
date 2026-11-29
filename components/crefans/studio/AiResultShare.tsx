'use client';
import {useEffect,useId,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import type {StudioMedia,ShareReport} from '@/types/crefans-studio-management';
import s from './ai-photo.module.css';
import {kakaoJavaScriptKey,prepareKakaoShare,kakaoShareTemplate} from '@/lib/browser/post-share';
import {shareTitleForPresets} from '@/lib/crefans/shared-result';

export function AiResultShare({item,eligible,createLink,onReport,onClose,title}:{item:StudioMedia;title?:string;eligible:boolean;createLink:()=>Promise<string>;onReport:(report:ShareReport)=>void;onClose:()=>void}){
 const [kakaoReady,setKakaoReady]=useState(false);
 const resultTitle=title||shareTitleForPresets(item.aiSharePresets||[]);
 useEffect(()=>{if(!kakaoJavaScriptKey)return;let alive=true;void prepareKakaoShare().then(()=>{if(alive)setKakaoReady(true);},()=>{});return()=>{alive=false;};},[]);
 const [link,setLink]=useState('');
 const [notice,setNotice]=useState('');
 const [busy,setBusy]=useState(false);
 const rewardId=useId(),termsId=useId();
 useEffect(()=>{
  let alive=true;
  void createLink().then(url=>{if(alive)setLink(url);},error=>{if(alive)setNotice(error.message);});
  return()=>{alive=false;};
  // The parent mounts a fresh sheet for each selected result; its file cache survives.
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[item,eligible]);

 async function copy(){
  try{await navigator.clipboard.writeText(link);setNotice('링크를 복사했어요.');onReport({where:'ai_result',method:'copy',outcome:'done'});}
  catch{setNotice('아래 링크를 선택해 복사해 주세요.');onReport({where:'ai_result',method:'copy',outcome:'failed'});}
 }

 async function send(kakao=false){
  if(!link||busy)return;
  const data={url:link,title:resultTitle};
  if(!kakao&&typeof navigator.share!=='function'){await copy();return;}
  setBusy(true);
  try{
   if(kakao){
    if(!kakaoReady||!window.Kakao?.isInitialized())throw Error('KAKAO_UNAVAILABLE');
    const code=new URL(link).pathname.split('/').pop();
    const imageUrl=new URL('/api/v1/media/result-shares/'+code+'/preview.jpg',link).href;
    const template=kakaoShareTemplate(data,imageUrl);
    await window.Kakao.Share.sendDefault({...template,buttons:[{title:'결과 보기',link:template.content.link}]});
   }else await navigator.share(data);
   onReport({where:'ai_result',method:kakao?'kakao':'native',outcome:'done'});
  }catch(error){
   const cancelled=error instanceof Error&&error.name==='AbortError';
   onReport({where:'ai_result',method:kakao?'kakao':'native',outcome:cancelled?'cancelled':'failed'});
   if(!cancelled)setNotice('결과를 공유하지 못했어요. 링크 복사로 공유해 주세요.');
  }finally{setBusy(false);}
 }

 return <Dialog open onClose={onClose} title="이 결과 공유하기" sheet className={s.resultShareSheet}>
  <div className={s.resultShareCard}>
   {/* eslint-disable-next-line @next/next/no-img-element -- private result preview, loaded with the viewer's session */}
   <img src={item.url} alt="공유할 AI 결과 사진"/>
   <div><strong>{resultTitle}</strong><small>결과 사진과 문구를 한 카드로 공유해요.</small></div>
  </div>
  <div className={s.resultShareActions}>
   {eligible&&<span id={rewardId} className={s.resultShareBubble}>공유하고 이용권 3장 받기</span>}
   <button type="button" className={s.resultSharePrimary} disabled={!link||!kakaoReady||busy} aria-describedby={eligible?`${rewardId} ${termsId}`:undefined} onClick={()=>void send(true)}>{busy?'공유하는 중…':'카카오톡으로 결과 공유'}</button>
   {!kakaoReady&&<p className={s.resultShareTerms}>카카오톡 공유를 준비하지 못했어요. 결과 링크로 공유할 수 있어요.</p>}
   <button type="button" className={s.resultShareCopy} disabled={!link||busy} onClick={()=>void send()}>결과 링크 공유</button>
   <button type="button" className={s.resultShareCopy} disabled={!link} onClick={()=>void copy()}>링크 복사</button>
  </div>
  {eligible&&<p className={s.resultShareTerms} id={termsId}>결과를 공유하거나 링크를 복사하면 이용권 3장을 바로 받을 수 있어요(하루 한 번).</p>}
  {notice&&<p className={s.resultShareTerms} role="status">{notice}</p>}
  {notice.startsWith('아래 링크')&&<input aria-label="복사할 체험 링크" className={s.resultShareLink} readOnly value={link} onFocus={event=>event.currentTarget.select()}/>}
 </Dialog>;
}
