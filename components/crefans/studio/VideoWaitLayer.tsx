'use client';
import {useEffect,useRef,useState} from 'react';
import s from './result-video.module.css';

export function VideoWaitLayer({phase,average,source}:{phase:string;average:number|null;source:string}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [seconds,setSeconds]=useState(0);
 useEffect(()=>{
  const layer=dialog.current!;
  layer.showModal();
  const since=Date.now();
  const timer=setInterval(()=>setSeconds(Math.floor((Date.now()-since)/1000)),500);
  return ()=>{clearInterval(timer);layer.close();};
 },[]);
 return <dialog ref={dialog} aria-label="영상 생성 중" className={s.waitLayer} onCancel={e=>e.preventDefault()}>
  <div className={s.waitContent}><div className={s.waitFrame}><img src={source} alt=""/><i/></div>
  <h2 role="status">{phase}</h2><p>시작한 지 {Math.floor(seconds/60)}분 {seconds%60}초</p>
  {average!==null&&<small>최근 AI 영상 생성 평균 {average}초</small>}</div>
 </dialog>;
}
