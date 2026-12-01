'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {motions} from './studio/result-video';
import s from './video-job.module.css';

const prefix='crefans.video-notify.';
const pending=new Set<string>();
const validJob=(id:string)=>/^video-[a-f0-9]{64}$/.test(id);
type Notice={id:string;href:string;text:string};
export function trackVideoJob(id:string){
 if(!validJob(id))return;
 pending.add(id);
 try{localStorage.setItem(prefix+id,String(Date.now()));}catch{}
 window.dispatchEvent(new CustomEvent('video-job-tracked',{detail:id}));
}
export function videoNoticeDetails(href:string){
 const params=new URLSearchParams(href.split('?')[1]||'');
 const clip=params.get('clip');
 const summary=[motions.find(m=>m.id===params.get('preset'))?.name,params.has('seconds')?params.get('seconds')+'초':'',params.has('size')?params.get('size')+'p':''].filter(Boolean).join(' · ');
 return {summary,preview:clip&&/^[a-f0-9-]{36}$/.test(clip)?'/api/v1/media/'+clip+'/file#t=0.1':null};
}
export function VideoNoticeThumb({href}:{href:string}){
 const {preview}=videoNoticeDetails(href);
 return preview?<video className={s.thumb} aria-hidden muted playsInline preload="metadata" src={preview}/>:<span className={s.thumb} aria-hidden>▶</span>;
}
export function VideoJobNotice(){
 const [queue,setQueue]=useState<Notice[]>([]);
 const notice=queue[0],surface=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let live=true,busy=false;
  async function check(){
   if(!live||busy||document.hidden)return;
   busy=true;
   try{
    try{for(const key of Object.keys(localStorage))if(key.startsWith(prefix)){
     if(Date.now()-Number(localStorage.getItem(key))>86400000*2)localStorage.removeItem(key);
     else if(validJob(key.slice(prefix.length)))pending.add(key.slice(prefix.length));
    }}catch{}
    for(const id of Array.from(pending)){
     const r=await platformRequest<{status:string;noticeHref?:string}>('/studio/ai-photo/video?job='+id);
     if(!live)return;
     if(!r.success){
      if(['VIDEO_NOT_FOUND','VIDEO_NOT_ALLOWED'].includes(r.errorCode||'')){pending.delete(id);try{localStorage.removeItem(prefix+id);}catch{}}
      continue;
     }
     if(!['done','failed'].includes(r.data.status))continue;
     pending.delete(id);
     try{localStorage.removeItem(prefix+id);
      for(const key of Object.keys(sessionStorage))if(key.startsWith('crefans.video.')&&sessionStorage.getItem(key)===id){sessionStorage.removeItem(key);sessionStorage.removeItem(key+'.request');}
     }catch{}
     const href=r.data.noticeHref||'/service/video-result/'+id;
     const item={id,href,text:r.data.status==='done'?'영상이 완성됐어요':'영상을 만들지 못했어요'};
     window.dispatchEvent(new CustomEvent('video-job-finished',{detail:item}));
     setQueue(old=>old.some(n=>n.id===id)?old:[...old,item]);
    }
   }finally{busy=false;}
  }
  void check();const timer=setInterval(check,5000);
  window.addEventListener('video-job-tracked',check);document.addEventListener('visibilitychange',check);
  return()=>{live=false;clearInterval(timer);window.removeEventListener('video-job-tracked',check);document.removeEventListener('visibilitychange',check);};
 },[]);
 useEffect(()=>{
  if(!notice)return;
  const el=surface.current;el?.showPopover?.();
  const timer=setTimeout(()=>setQueue(q=>q.slice(1)),5000);
  return()=>{clearTimeout(timer);el?.hidePopover?.();};
 },[notice]);
 if(!notice)return null;
 return <div ref={surface} popover="manual" className={s.toast} role="status"><VideoNoticeThumb href={notice.href}/><div className={s.copy}><strong>{notice.text}</strong><small>{videoNoticeDetails(notice.href).summary}</small></div><Link className={s.view} href={notice.href} onClick={()=>setQueue(q=>q.slice(1))}>보기</Link><button className={s.close} aria-label="알림 닫기" onClick={()=>setQueue(q=>q.slice(1))}>×</button></div>;
}
