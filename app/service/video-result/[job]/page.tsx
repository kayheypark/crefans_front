'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {useParams} from 'next/navigation';
import {platformRequest} from '@/lib/api/platform';
import {servicePhotoLibrary} from '@/lib/api/photo-library';
import {videoPostHref} from '@/lib/crefans/video-post-draft';
import Icon from '@/components/crefans/Icon';
import {videoNoticeDetails} from '@/components/crefans/VideoJobNotice';
import s from '@/components/crefans/video-job.module.css';

export default function VideoResult(){
 const {job}=useParams<{job:string}>();
 return <Result key={job} job={job}/>;
}
function Result({job}:{job:string}){
 const [result,setResult]=useState({title:'영상을 확인하고 있어요',url:'',summary:'',pending:false});
 const [saveState,setSaveState]=useState<'idle'|'saving'|'saved'>('idle');
 const [message,setMessage]=useState('');
 const saving=useRef(false);
 const [editorHref,setEditorHref]=useState('');
 useEffect(()=>setEditorHref(videoPostHref(job)),[job]);
 useEffect(()=>{
  let live=true,timer:ReturnType<typeof setTimeout>;
  async function load(){
   const r=await platformRequest<{status:string;url?:string;noticeHref?:string}>('/studio/ai-photo/video?job='+encodeURIComponent(job));
   if(!live)return;
   if(!r.success){setResult({title:r.errorMessage||'영상을 확인할 수 없어요',url:'',summary:'',pending:false});return;}
   const pending=r.data.status==='pending';
   setResult({title:pending?'영상을 만들고 있어요':r.data.url?'영상이 완성됐어요':'영상을 만들지 못했어요',url:r.data.url||'',summary:videoNoticeDetails(r.data.noticeHref||'').summary,pending});
   if(pending){timer=setTimeout(load,5000);return;}
   void platformRequest('/notifications/read',{ids:[job]},'PUT');
  }
  void load();return()=>{live=false;clearTimeout(timer);};
 },[job]);
 const mediaId=result.url.match(/^\/api\/v1\/media\/([0-9a-f-]{36})\/file$/)?.[1];
 async function save(){
  if(!mediaId||saving.current||saveState==='saved')return;
  saving.current=true;setSaveState('saving');setMessage('');
  try{
   const r=await servicePhotoLibrary.save({id:mediaId,category:'video',title:result.summary||'AI 영상'});
   setSaveState(r.success?'saved':'idle');
   if(!r.success)setMessage(r.errorMessage||'잠시 후 다시 저장해 주세요.');
  }finally{saving.current=false;}
 }
 return <main className={s.result}><div className={s.sheet}>
  <header className={s.header}><Link href="/service/notifications" aria-label="알림센터로 돌아가기"><Icon name="arrowLeft" width={22}/></Link><strong>내 영상</strong><img src="/brand/crefans-logo.svg" alt="크레팬스"/></header>
  <section className={s.content} aria-labelledby="video-result-title">
   <h1 id="video-result-title">{result.url&&<span className={s.tick}><Icon name="check" width={16}/></span>}{result.title}</h1>
   {result.url?<><video className={s.player} controls playsInline preload="metadata" src={result.url+'#t=0.001'} aria-label="완성된 영상"/>
    {result.summary&&<div className={s.details}>{result.summary.split(' · ').map(part=><span key={part}>{part}</span>)}</div>}
   </>:result.pending&&<p className={s.hint}>다른 화면을 둘러보셔도 돼요. 영상이 완성되면 알려드릴게요.</p>}
   <div className={s.actions}>{mediaId&&editorHref&&<Link className={s.primary} href={editorHref}><Icon name="plus" width={20}/>이 영상으로 게시글 이어쓰기</Link>}{mediaId&&<button className={s.secondary} disabled={saveState!=='idle'} onClick={save}><Icon name={saveState==='saved'?'check':'folder'} width={20}/>{saveState==='saving'?'저장 중…':saveState==='saved'?'보관함에 저장됐어요':'내 보관함에 저장'}</button>}
    {!mediaId&&<Link className={s.secondary} href="/service/feed">피드로 돌아가기</Link>}</div>
   {message&&<p role="alert" className={s.hint}>{message}</p>}
  </section></div></main>;
}
