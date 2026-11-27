'use client';
import {useEffect,useRef,useState} from 'react';
import {motions,qualities,renderClip,type Motion} from './result-video';
import s from './result-video.module.css';

export function ResultVideoStudio({source}:{source:string}){
 const [motion,setMotion]=useState<Motion>('zoom'),[size,setSize]=useState(720),[seconds,setSeconds]=useState(5);
 const [progress,setProgress]=useState<number|null>(null),[clip,setClip]=useState<{url:string;ext:string}|null>(null),[error,setError]=useState('');
 const job=useRef<AbortController|null>(null);
 useEffect(()=>()=>job.current?.abort(),[]);
 useEffect(()=>()=>{if(clip)URL.revokeObjectURL(clip.url);},[clip]);
 function reset(){setClip(null);setError('');}
 async function start(){
  if(job.current)return;
  const controller=new AbortController();job.current=controller;reset();setProgress(0);
  try{const blob=await renderClip(source,motion,size,seconds,controller.signal,setProgress);
   if(!controller.signal.aborted)setClip({url:URL.createObjectURL(blob),ext:blob.type.includes('mp4')?'mp4':'webm'});
  }catch(e){if(!controller.signal.aborted)setError(e instanceof Error?e.message:'영상을 만들지 못했어요.');}
  finally{if(!controller.signal.aborted)setProgress(null);job.current=null;}
 }
 const busy=progress!==null;
 return <div className={s.studio}><div className={s.poster}>
  {clip?<video controls playsInline src={clip.url} aria-label="완성된 프리셋 영상"/>:<img src={source} alt="동영상으로 만들 결과 사진"/>}
  {!clip&&<span className={s.film}>{busy?'영상 만드는 중':'시작 사진'}</span>}
 </div><div className={s.settings}>
 <fieldset disabled={busy}><legend>움직임 프리셋</legend><div className={s.motions}>{motions.map(m=><button type="button" key={m.id} aria-pressed={motion===m.id} onClick={()=>{reset();setMotion(m.id);}}>
 <i aria-hidden="true">{m.mark}</i><strong>{m.name}</strong><small>{m.note}</small></button>)}</div></fieldset>
 <fieldset disabled={busy}><legend>영상 길이</legend><div className={s.row}>{[4,5,8].map(n=><button type="button" key={n} aria-pressed={seconds===n} onClick={()=>{reset();setSeconds(n);}}>{n}초</button>)}</div></fieldset>
 <fieldset disabled={busy}><legend>품질</legend><div className={s.row}>{qualities.map(q=><button type="button" key={q.size} aria-pressed={size===q.size} onClick={()=>{reset();setSize(q.size);}}>{q.label} <small>{q.size}p</small></button>)}</div></fieldset>
 <p className={s.note}>개발 체험에서는 사진에 카메라 움직임을 적용해 무음 영상을 만들어요. 이용권은 사용하지 않아요.</p>
 {error&&<p role="alert">{error}</p>}
 {busy?<div className={s.status} role="status">영상 만드는 중 · {progress}%<progress max={100} value={progress}/></div>:clip?<a className={s.primary} href={clip.url} download={'crefans-motion.'+clip.ext}>영상 저장하기 ↓</a>:<button type="button" className={s.primary} onClick={start}>{seconds}초 영상 만들기 →</button>}
 </div></div>;
}
