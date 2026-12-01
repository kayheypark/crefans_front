'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useParams} from 'next/navigation';
import {platformRequest} from '@/lib/api/platform';
import s from '@/components/crefans/video-job.module.css';
export default function VideoResult(){
 const {job}=useParams<{job:string}>();
 const [result,setResult]=useState({title:'영상을 확인하고 있어요',url:''});
 useEffect(()=>{
  let live=true,timer:ReturnType<typeof setTimeout>;
  async function load(){
   const r=await platformRequest<{status:string;url?:string}>('/studio/ai-photo/video?job='+encodeURIComponent(job));
   if(!live)return;
   if(!r.success){setResult({title:r.errorMessage||'영상을 확인할 수 없어요',url:''});return;}
   if(r.data.status==='pending'){setResult({title:'영상을 만들고 있어요',url:''});timer=setTimeout(load,5000);return;}
   setResult({title:r.data.url?'영상이 완성됐어요':'영상을 만들지 못했어요',url:r.data.url||''});
   void platformRequest('/notifications/read',{ids:[job]},'PUT');
  }
  void load();return()=>{live=false;clearTimeout(timer);};
 },[job]);
 return <main className={s.result}><Link href="/service/notifications">‹ 알림센터</Link><h1>{result.title}</h1>{result.url&&<video src={result.url} controls playsInline preload="metadata"/>}<Link href="/service/feed">피드로 가기</Link></main>;
}
