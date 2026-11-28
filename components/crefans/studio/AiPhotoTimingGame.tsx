'use client';
import {useEffect,useRef,useState} from 'react';
import s from './ai-photo.module.css';
import {AiTimingReward} from './AiTimingReward';
import {AiArcadeBrand} from './AiArcadeBrand';

export const TIMING_RESULT_HOLD_MS=3000;

// Compare the displayed hundredth of a second, without interval-based drift.
export function timingResult(milliseconds:number){
 const hundredths=Math.round(Math.max(0,milliseconds)/10);
 return {seconds:(hundredths/100).toFixed(2),difference:(Math.abs(hundredths-1000)/100).toFixed(2),exact:hundredths===1000};
}
export type AiTimingEvent=(action:'timing-start'|'timing-stop'|'timing-cancel',elapsedMs?:number)=>void;
export type AiTimingResult=ReturnType<typeof timingResult>;
export function AiPhotoTimingGame({onActive,onResult,onTimingEvent,canStart=true}:{onTimingEvent?:AiTimingEvent;onActive?:(active:boolean)=>void;onResult?:(result:AiTimingResult)=>void;canStart?:boolean}){
 const attempted=useRef(false),rewardRound=useRef(false),events=useRef(onTimingEvent);events.current=onTimingEvent;
 const started=useRef<number|null>(null);
 const [running,setRunning]=useState(false),[result,setResult]=useState<ReturnType<typeof timingResult>|null>(null),[interrupted,setInterrupted]=useState(false),[elapsed,setElapsed]=useState(0),[holding,setHolding]=useState(false);
 const notify=useRef(onActive);notify.current=onActive;
 useEffect(()=>{notify.current?.(running||holding);},[running,holding]);
 useEffect(()=>{if(!holding)return;const timer=setTimeout(()=>setHolding(false),TIMING_RESULT_HOLD_MS);return()=>clearTimeout(timer);},[holding]);
 useEffect(()=>{if(!running)return;let frame:number;function update(){if(started.current!==null)setElapsed(performance.now()-started.current);frame=requestAnimationFrame(update);}frame=requestAnimationFrame(update);return()=>cancelAnimationFrame(frame);},[running]);
 useEffect(()=>{
  function visibility(){if(document.hidden&&started.current!==null){if(rewardRound.current)events.current?.('timing-cancel');started.current=null;setRunning(false);setInterrupted(true);}}
  document.addEventListener('visibilitychange',visibility);
  return()=>{started.current=null;notify.current?.(false);document.removeEventListener('visibilitychange',visibility);};
 },[]);
 function play(){
  if(holding)return;
  if(started.current===null){if(!canStart)return;rewardRound.current=!attempted.current;attempted.current=true;if(rewardRound.current)events.current?.('timing-start');started.current=performance.now();setElapsed(0);setRunning(true);setResult(null);setInterrupted(false);}
  else{const duration=performance.now()-started.current;if(rewardRound.current)events.current?.('timing-stop',duration);started.current=null;setRunning(false);const record=timingResult(duration);setResult(record);setElapsed(duration);setHolding(true);onResult?.(record);}
 }
 return <section className={s.timingGame} aria-label="정확히 10초 맞추기">
  <div className={s.timingHeader}><AiArcadeBrand/><h4>정확히 <span>10초</span> 맞추기</h4></div>
  <p>흐르는 시간을 보고 10.00초에 멈춰 보세요.</p>
  <div className={s.timingDial}>
   <svg className={s.timingDialSvg} viewBox="0 0 240 240" aria-hidden="true">
    <circle className={s.timingDialTrack} cx="120" cy="120" r="110"/>
    <circle className={s.timingDialProgress} cx="120" cy="120" r="110" pathLength="100" strokeDasharray="100" style={{strokeDashoffset:100-Math.min(100,elapsed/100)}}/>
   </svg>
  <div className={s.timingReadout}>
   <small className={s.timingTarget}>목표 10.00초</small>
   <strong>{running?timingResult(elapsed).seconds:result?result.seconds:'0.00'}<small>초</small></strong>
   <span role="status" aria-live="polite">{running?'지금이다 싶을 때 멈추세요!':result?result.exact?'정확히 10.00초! 대단해요!':`10초보다 ${result.difference}초 ${Number(result.seconds)<10?'빨랐어요':'늦었어요'}`:interrupted?'화면을 벗어나 도전이 초기화됐어요.':'당신의 시간 감각은?'}</span>
  </div>
  </div>
  <button className={s.timingButton} type="button" disabled={holding||(!running&&!canStart)} onClick={play}>{running?'멈추기':holding?'기록 확인 중…':result||interrupted?'다시 도전':'시작하기'}</button>
  {onTimingEvent&&<AiTimingReward state={attempted.current&&!rewardRound.current?'practice':result?.exact&&rewardRound.current?'checking':'available'}/>}
  <p className={s.waitingNote}>{onTimingEvent?'생성당 첫 도전만 보상 대상 · 정확히 성공하면 5장 · 하루 1회':'연습 게임이에요. 이용권은 지급되지 않아요.'}{attempted.current&&!running&&!holding&&' · 다시 도전은 연습이에요'}</p>
 </section>;
}
