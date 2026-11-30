'use client';
import {useEffect,useRef,useState} from 'react';
import s from './ai-photo.module.css';
import type {AiTimingAttempts,AiTimingSettlement} from '@/types/crefans-studio-management';
import {AiTimingSuccessModal} from './AiTimingSuccessModal';
import {AiTimingReward} from './AiTimingReward';
import {AiArcadeBrand} from './AiArcadeBrand';

export const TIMING_RESULT_HOLD_MS=3000;

// Compare the displayed hundredth of a second, without interval-based drift.
export function timingResult(milliseconds:number){
 const hundredths=Math.round(Math.max(0,milliseconds)/10);
 return {seconds:(hundredths/100).toFixed(2),difference:(Math.abs(hundredths-1000)/100).toFixed(2),exact:hundredths===1000};
}
export type AiTimingClaim=()=>Promise<AiTimingSettlement>;
export type AiTimingEvent=(action:'timing-start'|'timing-stop'|'timing-cancel',elapsedMs?:number)=>void;
export type AiTimingResult=ReturnType<typeof timingResult>;
export function AiPhotoTimingGame({attempts,onActive,onResult,onTimingEvent,onClaimTiming,canStart=true}:{/** 2026-11-30: attempts left today; none left blocks a new start (sharing an own AI photo adds 3). */attempts?:AiTimingAttempts|null;onClaimTiming?:AiTimingClaim;onTimingEvent?:AiTimingEvent;onActive?:(active:boolean)=>void;onResult?:(result:AiTimingResult)=>void;canStart?:boolean}){
 const events=useRef(onTimingEvent);events.current=onTimingEvent;
 const claiming=useRef(false);
 const [won,setWon]=useState(false),[receipt,setReceipt]=useState<AiTimingSettlement|null>(null),[claimBusy,setClaimBusy]=useState(false),[claimError,setClaimError]=useState('');
 async function claim(){if(!onClaimTiming||claiming.current)return;claiming.current=true;setClaimBusy(true);setClaimError('');try{setReceipt(await onClaimTiming());}catch(error){setClaimError(error instanceof Error?error.message:'보상을 확인하지 못했어요. 다시 눌러 주세요.');}finally{claiming.current=false;setClaimBusy(false);}}
 const started=useRef<number|null>(null);
 const exhausted=!!attempts&&attempts.remaining<=0;
 const [running,setRunning]=useState(false),[result,setResult]=useState<ReturnType<typeof timingResult>|null>(null),[interrupted,setInterrupted]=useState(false),[elapsed,setElapsed]=useState(0),[holding,setHolding]=useState(false);
 const notify=useRef(onActive);notify.current=onActive;
 useEffect(()=>{notify.current?.(running||holding||won);},[running,holding,won]);
 useEffect(()=>{if(!holding)return;const timer=setTimeout(()=>setHolding(false),TIMING_RESULT_HOLD_MS);return()=>clearTimeout(timer);},[holding]);
 useEffect(()=>{if(!running)return;let frame:number;function update(){if(started.current!==null)setElapsed(performance.now()-started.current);frame=requestAnimationFrame(update);}frame=requestAnimationFrame(update);return()=>cancelAnimationFrame(frame);},[running]);
 useEffect(()=>{
  function visibility(){if(document.hidden&&started.current!==null){events.current?.('timing-cancel');started.current=null;setRunning(false);setInterrupted(true);}}
  document.addEventListener('visibilitychange',visibility);
  return()=>{started.current=null;notify.current?.(false);document.removeEventListener('visibilitychange',visibility);};
 },[]);
 function play(){
  if(holding)return;
  if(started.current===null){if(!canStart||exhausted)return;events.current?.('timing-start');started.current=performance.now();setElapsed(0);setRunning(true);setResult(null);setInterrupted(false);}
  else{const duration=performance.now()-started.current;events.current?.('timing-stop',duration);started.current=null;setRunning(false);const record=timingResult(duration);setResult(record);setElapsed(duration);setHolding(true);if(record.exact){setReceipt(null);setClaimError('');setWon(true);}onResult?.(record);}
 }
 return <section className={s.timingGame} aria-label="정확히 10초 맞추기" data-exhausted={exhausted||undefined}>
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
   <span role="status" aria-live="polite">{running?'지금이다 싶을 때 멈추세요!':result?result.exact?'정확히 10.00초! 대단해요!':`10초보다 ${result.difference}초 ${Number(result.seconds)<10?'빨랐어요':'늦었어요'}`:interrupted?'화면을 벗어나 도전이 초기화됐어요.':exhausted?'오늘 도전 횟수를 모두 썼어요':'당신의 시간 감각은?'}</span>
  </div>
  </div>
  <button className={s.timingButton} type="button" disabled={holding||(!running&&(!canStart||exhausted))} onClick={play}>{running?'멈추기':holding?'기록 확인 중…':exhausted?'오늘 도전 끝':result||interrupted?'다시 도전':'시작하기'}</button>
  {onTimingEvent&&<AiTimingReward state={receipt?.awarded===5?'granted':result?.exact?'checking':'available'}/>}
  <p className={s.waitingNote}>{!onTimingEvent?'연습 게임이에요. 이용권은 지급되지 않아요.':!attempts?'몇 번째 도전이든 정확히 성공하면 5장 · 하루 1회':exhausted?(attempts.sharesLeft?`오늘 도전 ${attempts.limit}번을 모두 썼어요. 카카오톡 친구에게 결과 사진을 보내면 ${attempts.shareBonus}번 더 도전할 수 있어요.`:'오늘 도전을 모두 썼어요. 내일 오전 9시에 다시 5번 도전할 수 있어요.'):`오늘 남은 도전 ${attempts.remaining}/${attempts.limit}번 · 정확히 성공하면 5장(하루 1회)`}</p>
  {won&&<AiTimingSuccessModal open={won} onClose={()=>setWon(false)} onClaim={onClaimTiming?()=>void claim():undefined} ready={!canStart} busy={claimBusy} receipt={receipt} error={claimError}/>}
 </section>;
}
