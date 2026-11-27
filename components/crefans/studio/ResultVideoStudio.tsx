'use client';
import {useEffect,useRef,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {motions,qualities,renderClip,type Motion} from './result-video';
import s from './result-video.module.css';

export function ResultVideoStudio({source,sourceId,guest=false,onChangePhoto}:{source:string;sourceId?:string;guest?:boolean;onChangePhoto?:()=>void}){
 const [motion,setMotion]=useState<Motion>('wave'),[size,setSize]=useState(720),[seconds,setSeconds]=useState(5);
 const [progress,setProgress]=useState<number|null>(null),[clip,setClip]=useState<{url:string;ext:string}|null>(null),[error,setError]=useState('');
 const job=useRef<AbortController|null>(null);
 useEffect(()=>()=>job.current?.abort(),[]);
 useEffect(()=>()=>{if(clip?.url.startsWith('blob:'))URL.revokeObjectURL(clip.url);},[clip]);
 function reset(){setClip(null);setError('');}
 async function start(){
  if(job.current)return;
  const controller=new AbortController();job.current=controller;reset();setProgress(0);
  try{
   if(sourceId){
    const path=(guest?'/guest':'/studio')+'/ai-photo/video';
    const storageKey='crefans.video.'+sourceId+':'+[motion,size,seconds].join('.');
    let pending=sessionStorage.getItem(storageKey);
    if(!pending){
     const submitted=await platformRequest<{job:string}>(path,{sourceId,motion,size,seconds});
     if(!submitted.success)throw Error(submitted.errorMessage||'영상 요청에 실패했어요.');
     pending=submitted.data.job;sessionStorage.setItem(storageKey,pending);
    }
    for(let i=0;i<180;i++){
     if(controller.signal.aborted)return;
     const check=await platformRequest<{status:string;url?:string}>(path+'?job='+encodeURIComponent(pending));
     if(controller.signal.aborted)return;
     if(!check.success){if(check.errorCode==='VIDEO_NOT_FOUND')sessionStorage.removeItem(storageKey);throw Error(check.errorMessage||'영상 상태를 확인하지 못했어요.');}
     if(check.data.status==='done'&&check.data.url){
      setClip({url:check.data.url,ext:'mp4'});sessionStorage.removeItem(storageKey);return;
     }
     if(check.data.status==='failed'){sessionStorage.removeItem(storageKey);throw Error('영상 생성이 끝나지 않았어요. 다른 사진으로 시도해 주세요.');}
     await new Promise(resolve=>setTimeout(resolve,4000));
    }
    throw Error('아직 영상을 만들고 있어요. 같은 설정으로 다시 눌러 진행 상태를 확인해 주세요.');
   }
   if(motion==='wave'||motion==='clap')return;
   const blob=await renderClip(source,motion,size,seconds,controller.signal,setProgress);
   if(!controller.signal.aborted)setClip({url:URL.createObjectURL(blob),ext:blob.type.includes('mp4')?'mp4':'webm'});
  }catch(e){if(!controller.signal.aborted)setError(e instanceof Error?e.message:'영상을 만들지 못했어요.');}
  finally{if(!controller.signal.aborted)setProgress(null);job.current=null;}
 }
 const busy=progress!==null;
 const waveDemo=!sourceId&&motion==='wave';
 return <div className={s.studio}><div className={s.poster}>
  {waveDemo?<video controls playsInline preload="metadata" poster="/brand/ai-photo/pose-mascot/pose-01-v1.webp" src="/illustrations/landing/ai-photo/seedance-wave.mp4" aria-label="Seedance 2.5 마스코트 손 흔들기 예시"/>:clip?<video controls playsInline src={clip.url} aria-label="완성된 프리셋 영상"/>:<img src={source} alt="동영상으로 만들 결과 사진"/>}
  {!clip&&!waveDemo&&<span className={s.film}>{busy?'영상 만드는 중':'시작 사진'}</span>}
 </div><div className={s.settings}>
 <fieldset disabled={busy}><legend>움직임 프리셋</legend>{(['인물 동작','카메라'] as const).map(category=><div key={category} className={s.group} role="group" aria-label={category}>
 <h3>{category}</h3><div className={s.motions}>{motions.filter(m=>m.category===category).map(m=><button type="button" key={m.id} aria-pressed={motion===m.id} onClick={()=>{reset();setMotion(m.id);}}>
 <img src={'/brand/video-presets/'+m.id+'.webp'} alt=""/><strong>{m.name}</strong>{motion===m.id&&<span aria-hidden="true">✓</span>}</button>)}</div></div>)}</fieldset>
 {!waveDemo&&<><fieldset disabled={busy}><legend>영상 길이</legend><div className={s.row}>{[4,5,8].map(n=><button type="button" key={n} aria-pressed={seconds===n} onClick={()=>{reset();setSeconds(n);}}>{n}초</button>)}</div></fieldset>
 <fieldset disabled={busy}><legend>품질</legend><div className={s.row}>{qualities.map(q=><button type="button" key={q.size} aria-pressed={size===q.size} onClick={()=>{reset();setSize(q.size);}}>{q.label} <small>{q.size}p</small></button>)}</div></fieldset>
 </>}
 <p className={s.note}>{waveDemo?'Seedance 2.5로 만든 5초 손 흔들기 영상이에요.':sourceId?'선택한 사진을 Seedance에 보내 무음 영상을 만들어요.':'샘플에서는 카메라 움직임을 미리 볼 수 있어요. 내 사진을 올리면 인물 동작도 만들 수 있어요.'}</p>
 {error&&<div className={s.feedback}><p role="alert">{error}</p>{onChangePhoto&&<button type="button" onClick={onChangePhoto}>다른 사진 선택</button>}</div>}
 {busy?<div className={s.status} role="status">{sourceId?'AI가 영상을 만들고 있어요…':'영상 만드는 중 · '+progress+'%'}<progress max={100} value={sourceId?undefined:progress}/></div>:clip?<a className={s.primary} href={clip.url} target={sourceId?'_blank':undefined} rel="noreferrer" download={sourceId?undefined:'crefans-motion.'+clip.ext}>{sourceId?'원본 영상 열기':'영상 저장하기 ↓'}</a>:!sourceId&&(motion==='wave'||motion==='clap')?<a className={s.primary} href="/service/landing-ai-image-generation">내 사진으로 체험하기</a>:<button type="button" className={s.primary} onClick={start}>{error?'다시 시도하기':seconds+'초 영상 만들기 →'}</button>}
 </div></div>;
}
