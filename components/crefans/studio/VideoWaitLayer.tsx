'use client';
import {useEffect,useRef,useState} from 'react';
import {AiPhotoWaiting} from './AiPhotoWaiting';
import s from './result-video.module.css';

export function VideoWaitLayer({phase,average,source,arcade,ready,onActive,onView,onLeave}:{onLeave?:()=>void;arcade:boolean;ready:boolean;onActive:(active:boolean)=>void;onView:()=>void;phase:string;average:number|null;source:string}){
 const [score,setScore]=useState(0);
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
  {arcade?<div className={s.videoArcade}>{onLeave&&<button type="button" className={s.viewVideo} onClick={onLeave}>게임 닫고 둘러보기</button>}<h2>{ready?'영상이 준비됐어요':phase}</h2>
   <AiPhotoWaiting video practiceOnly generating={!ready} elapsed={seconds} typical={average} score={score} onCollect={delta=>setScore(n=>n+delta)} onGameActive={onActive}/>
   <button type="button" className={s.viewVideo} style={{visibility:ready?'visible':'hidden'}} disabled={!ready} onClick={onView}>완성된 영상 보기</button>
  </div>:<div className={s.waitContent}><div className={s.waitFrame}><img src={source} alt=""/><i/></div>
  <h2 role="status">{phase}</h2><p>시작한 지 {Math.floor(seconds/60)}분 {seconds%60}초</p>
  {average!==null&&<small>최근 AI 영상 생성 평균 {average}초</small>}</div>}
 </dialog>;
}
