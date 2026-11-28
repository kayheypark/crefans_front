'use client';
import {useEffect,useRef,useState} from 'react';
import s from './ai-photo.module.css';

// Compare the displayed hundredth of a second, without interval-based drift.
export function timingResult(milliseconds:number){
 const hundredths=Math.round(Math.max(0,milliseconds)/10);
 return {seconds:(hundredths/100).toFixed(2),difference:(Math.abs(hundredths-1000)/100).toFixed(2),exact:hundredths===1000};
}
export function AiPhotoTimingGame(){
 const started=useRef<number|null>(null);
 const [running,setRunning]=useState(false),[result,setResult]=useState<ReturnType<typeof timingResult>|null>(null),[interrupted,setInterrupted]=useState(false);
 useEffect(()=>{
  function visibility(){if(document.hidden&&started.current!==null){started.current=null;setRunning(false);setInterrupted(true);}}
  document.addEventListener('visibilitychange',visibility);
  return()=>{started.current=null;document.removeEventListener('visibilitychange',visibility);};
 },[]);
 function play(){
  if(started.current===null){started.current=performance.now();setRunning(true);setResult(null);setInterrupted(false);}
  else{const duration=performance.now()-started.current;started.current=null;setRunning(false);setResult(timingResult(duration));}
 }
 return <section className={s.timingGame} aria-label="정확히 10초 맞추기">
  <h4>정확히 <span>10초</span> 맞추기</h4>
  <p>시작을 누르고 마음속으로 10초를 센 뒤 멈춰 보세요.</p>
  <div className={s.timingReadout} role="status" aria-live="polite">
   <strong>{running?'??.??':result?result.seconds:'10.00'}<small>초</small></strong>
   <span>{running?'지금이다 싶을 때 멈추세요!':result?result.exact?'정확히 10.00초! 대단해요!':`10초보다 ${result.difference}초 ${Number(result.seconds)<10?'빨랐어요':'늦었어요'}`:interrupted?'화면을 벗어나 도전이 초기화됐어요.':'당신의 시간 감각은?'}</span>
  </div>
  <button className={s.timingButton} type="button" onClick={play}>{running?'멈추기':result||interrupted?'다시 도전':'시작하기'}</button>
  <p className={s.waitingNote}>재미로 즐기는 게임이에요. 하트는 적립되지 않아요.</p>
 </section>;
}
