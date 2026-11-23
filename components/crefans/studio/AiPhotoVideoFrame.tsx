'use client';

import {useRef,useState} from 'react';
import {fitWithin} from '@/lib/design/image-optimize';
import {Action} from '../ServiceUI';
import s from './photo-library.module.css';

const timeLabel=(seconds:number)=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;

export function AiPhotoVideoFrame({src,name,onSelect}:{src:string;name:string;onSelect:(frame:File)=>void}){
 const player=useRef<HTMLVideoElement>(null);
 const [duration,setDuration]=useState(0),[position,setPosition]=useState(0);
 const [ready,setReady]=useState(false),[capturing,setCapturing]=useState(false),[error,setError]=useState('');
 const lastPosition=Math.max(0,duration-0.05);
 function seek(next:number){
  const video=player.current;if(!video)return;
  setPosition(next);
  if(Math.abs(video.currentTime-next)<0.001)return;
  setReady(false);video.currentTime=next;
 }
 async function capture(){
  const video=player.current;
  if(!video||!ready||capturing||video.seeking||video.readyState<2||!video.videoWidth||!video.videoHeight)return;
  setCapturing(true);setError('');
  try{
   const {width,height}=fitWithin(video.videoWidth,video.videoHeight);
   const canvas=document.createElement('canvas');
   canvas.width=width;canvas.height=height;
   const context=canvas.getContext('2d');
   if(!context)throw new Error('No canvas context');
   context.drawImage(video,0,0,width,height);
   const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/jpeg',0.9));
   if(!blob)throw new Error('No frame image');
   if(player.current!==video)return;
   onSelect(new File([blob],`${name.replace(/\.[^.]+$/,'')||'video'}-thumbnail.jpg`,{type:'image/jpeg'}));
  }catch{
   setError('장면을 가져오지 못했어요. 다른 위치에서 다시 선택해 주세요.');
  }finally{setCapturing(false);}
 }
 return <section className={s.videoFrame} aria-label="썸네일 선택">
  <strong>썸네일 선택</strong>
  <p className={s.note}>선택한 장면을 사진으로 저장해요. 운영자는 원본 동영상을 확인할 수 있어요.</p>
  <video ref={player} className={s.preview} src={src} muted playsInline preload="auto" aria-label="동영상 장면 미리보기"
   onLoadedMetadata={e=>{
    const video=e.currentTarget;
    if(!Number.isFinite(video.duration)||!video.videoWidth){setError('이 동영상에서 장면을 가져올 수 없어요. 다른 파일을 선택해 주세요.');return;}
    setDuration(video.duration);
   }}
   onLoadedData={e=>{if(!e.currentTarget.seeking)setReady(true);}}
   onCanPlay={e=>{if(!e.currentTarget.seeking)setReady(true);}}
   onSeeking={()=>setReady(false)}
   onSeeked={e=>setReady(e.currentTarget.readyState>=2)}
   onError={()=>{setReady(false);setError('이 기기에서 동영상을 열 수 없어요. 다른 파일을 선택해 주세요.');}}/>
  <label className={s.videoTimeline}>장면 위치
   <input type="range" min={0} max={lastPosition} step="0.01" value={position} aria-valuetext={timeLabel(position)} disabled={!duration||capturing} onChange={e=>seek(e.currentTarget.valueAsNumber)}/>
   <span aria-hidden="true">{timeLabel(position)} / {timeLabel(duration)}</span>
  </label>
  {error&&<p className={s.note} role="alert">{error}</p>}
  <Action type="button" variant="secondary" disabled={!ready||!duration||capturing} onClick={()=>void capture()}>이 장면으로 활용할래요</Action>
 </section>;
}
