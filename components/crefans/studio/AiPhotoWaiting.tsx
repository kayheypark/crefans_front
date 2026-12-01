'use client';
import {useEffect,useRef,useState,type CSSProperties,type MouseEvent,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import s from './ai-photo.module.css';
import {AiArcadeBrand} from './AiArcadeBrand';
import type {AiTimingAttempts} from '@/types/crefans-studio-management';
import {AiPhotoTimingGame,type AiTimingResult,type AiTimingEvent,type AiTimingClaim} from './AiPhotoTimingGame';

type Kind='heart'|'candy'|'moon';
type Piece={id:number;kind:Kind;lane:number;delay:number;duration:number;expires:number;burst:boolean};
const names:Record<Kind,string>={heart:'하트',candy:'별사탕',moon:'달'};
function Symbol({kind}:{kind:Kind}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">{kind==='heart'?<path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"/>:kind==='moon'?<path d="M20.7 15.5A9 9 0 0 1 8.5 3.3 9.5 9.5 0 1 0 20.7 15.5Z"/>:<path d="m12 1 2.5 5.5 5.8-1-1 5.5 4.2 4-5.7 1.5L16 22l-4-3-4 3-1.8-5.5L.5 15l4.2-4-1-5.5 5.8 1Z"/>}</svg>;}
// 2026-11-15 사용자 변경: 3줄, 하트·별사탕·달 모두 같은 속도로 흐르고 하트 5개를 모을 때마다 1.2배씩(최대 5단계) 빨라진다.
export const HEART_GAME_LANES=3,HEART_GAME_BASE_SECONDS=4.5;
export function newPiece(id:number,kind:Kind,delay=0,level=0):Piece{const duration=HEART_GAME_BASE_SECONDS/Math.pow(1.2,Math.min(level,5));return {id,kind,lane:(id-1)%HEART_GAME_LANES,delay,duration,expires:Date.now()+(duration+delay)*1000,burst:false};}

// 2026-11-21 user request: a penalty (empty space or a non-heart piece) flashes a red vignette on all four screen edges, like
// an FPS hit. It is a manual popover so it sits above the modal dialog (top layer) and never takes clicks.
function HitVignette({flash}:{flash:number}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const node=ref.current;if(!flash||!node||typeof node.showPopover!=='function')return;if(!node.matches(':popover-open'))node.showPopover();const timer=setTimeout(()=>{if(node.isConnected&&node.matches(':popover-open'))node.hidePopover();},450);return()=>clearTimeout(timer);},[flash]);
 if(!flash)return null;
 const node=<div ref={ref} key={flash} popover="manual" className={s.hitVignette} data-testid="heart-hit-vignette" aria-hidden="true"/>;
 return typeof document!=='undefined'&&document.body?createPortal(node,document.body):node;
}

// Preview remains local. Signed-in games use server-issued kinds and report piece IDs; only server-verified points earn rewards.
export function AiPhotoWaiting({video=false,timingAttempts,elapsed,typical,score,onCollect,game,generating=true,showGame=true,practiceOnly=false,note,banner,onGameActive,onGameSelected,onTimingResult,onTimingEvent,onClaimTiming}:{video?:boolean;/** 2026-11-30: today's 10-second challenge attempts (null when unknown or a practice game). */timingAttempts?:AiTimingAttempts|null;/** 2026-11-21: optional card under the game (signed-out member-benefit banner). */onClaimTiming?:AiTimingClaim;onTimingEvent?:AiTimingEvent;banner?:ReactNode;onGameSelected?:(game:'heart'|'timing')=>void;onTimingResult?:(record:AiTimingResult)=>void;onGameActive?:(active:boolean)=>void;generating?:boolean;note?:string;game?:{kinds:Kind[];onHit:(piece:number)=>void};elapsed:number;typical?:number|null;score:number;onCollect:(delta:number)=>void;showGame?:boolean;practiceOnly?:boolean}){
 const [selectedGame,setSelectedGame]=useState<'heart'|'timing'>('timing');
 const [choosing,setChoosing]=useState(true),[choiceSeconds,setChoiceSeconds]=useState(5),[choiceProgress,setChoiceProgress]=useState(0);
 const notify=useRef(onGameActive);notify.current=onGameActive;
 useEffect(()=>{if(!showGame||!choosing)return;notify.current?.(true);const deadline=performance.now()+5000;const timer=setInterval(()=>{const remaining=Math.max(0,deadline-performance.now()),left=Math.ceil(remaining/1000);setChoiceProgress(1-remaining/5000);setChoiceSeconds(left);if(!left)setChoosing(false);},100);return()=>clearInterval(timer);},[showGame,choosing]);
 const selectionCallback=useRef(onGameSelected);selectionCallback.current=onGameSelected;
 useEffect(()=>{if(showGame&&!choosing)selectionCallback.current?.(selectedGame);},[showGame,choosing,selectedGame]);
 const [pieces,setPieces]=useState<Piece[]>(()=>(game?.kinds.slice(0,5)||['heart','candy','heart','moon','heart']).map((kind,index)=>newPiece(index+1,kind as Kind,-index*.45)));
 const nextId=useRef(6),collected=useRef(new Set<number>()),caught=useRef(0),liveScore=useRef(score),missId=useRef(0);
 const [flash,setFlash]=useState(0),[misses,setMisses]=useState<{id:number;x:number;y:number}[]>([]);
 useEffect(()=>()=>{missId.current=-1;},[]);
 const [finished,setFinished]=useState(score>=30);
 function changeScore(delta:number){if(liveScore.current>=30)return;const next=Math.max(0,Math.min(30,liveScore.current+delta));onCollect(next-liveScore.current);liveScore.current=next;if(next===30){setFinished(true);setPieces([]);}}
 // 2026-11-30 user request: the heart game ends as soon as the photo is ready, even below 30 hearts.
 const ended=finished||(!generating&&!video),live=useRef(true);live.current=!ended;
 useEffect(()=>{if(!showGame||(!choosing&&selectedGame!=='heart')||ended)return;const timer=setInterval(()=>{const id=nextId.current++,roll=Math.random(),piece=newPiece(id,game?.kinds[id-1]||(roll<.7?'heart':roll<.85?'candy':'moon'),0,Math.floor(caught.current/5));setPieces(previous=>[...previous.filter(item=>item.expires>Date.now()),piece]);},650);return()=>clearInterval(timer);},[ended,showGame,selectedGame,choosing]);
 useEffect(()=>{if(showGame&&!choosing&&selectedGame==='heart')notify.current?.(!ended);},[ended,showGame,choosing,selectedGame]);
 function collect(piece:Piece){if(!live.current||liveScore.current>=30||piece.expires<=Date.now()||piece.burst||collected.current.has(piece.id))return;collected.current.add(piece.id);game?.onHit(piece.id);if(piece.kind==='heart')caught.current++;changeScore(piece.kind==='heart'?1:-1);if(piece.kind!=='heart')setFlash(value=>value+1);setPieces(previous=>previous.map(item=>item.id===piece.id?{...item,burst:true,expires:Date.now()+380}:item));}

 // 2026-11-21 user request: tapping empty space also shows a "−1" where the finger landed (it already cost a heart silently).
 function miss(event?:MouseEvent<HTMLDivElement>){
  if(!live.current||liveScore.current>=30)return;game?.onHit(0);changeScore(-1);setFlash(value=>value+1);
  const box=event?.currentTarget?.getBoundingClientRect?.(),x=box&&event?event.clientX-box.left:undefined,y=box&&event?event.clientY-box.top:undefined;
  const id=++missId.current;setMisses(previous=>[...previous.slice(-4),{id,x:x??0,y:y??0}]);
  setTimeout(()=>{if(missId.current>=0)setMisses(previous=>previous.filter(item=>item.id!==id));},650);
 }
 return <div className={s.waiting}>
  {/* 2026-11-21 user request: one phone screen — the subtitle repeated the heading, so it is gone. */}
  <div className={s.waitingDots} data-generating={generating} aria-hidden="true"><i/><i/><i/></div>
  {showGame&&choosing&&<section className={s.gameChoice} aria-label="대기 게임 선택">
   <svg className={s.choiceCountdownBorder} aria-hidden="true"><rect width="100%" height="100%" rx="22" pathLength="100" strokeDasharray="100" style={{strokeDashoffset:100-choiceProgress*100}}/></svg>
   <AiArcadeBrand/><h4>기다리는 동안 한 게임 어때요?</h4>
   <p><strong>{choiceSeconds}초</strong> 뒤 선택한 게임이 시작돼요. 새로운 10초 맞추기를 먼저 골라 뒀어요.</p>
   <div className={s.waitingGamePicker} role="group" aria-label="게임 고르기">
    <button type="button" aria-pressed={selectedGame==='timing'} onClick={()=>setSelectedGame('timing')}><span aria-hidden="true">10.00</span>10초 맞추기<small>NEW · 흐르는 초를 보고 도전</small></button>
    <button type="button" aria-pressed={selectedGame==='heart'} onClick={()=>setSelectedGame('heart')}><span aria-hidden="true">♡</span>하트 모으기<small>하트를 톡톡 모아 보세요</small></button>
   </div>
   <button className={s.gameStart} type="button" onClick={()=>setChoosing(false)}>이 게임 시작하기</button>
  </section>}
  {showGame&&!choosing&&selectedGame==='timing'&&<AiPhotoTimingGame attempts={timingAttempts} onClaimTiming={onClaimTiming} onTimingEvent={onTimingEvent} onResult={onTimingResult} canStart={generating} onActive={active=>notify.current?.(active)}/>}
  {showGame&&!choosing&&selectedGame==='heart'&&<section className={s.heartGame} aria-label="기다리는 동안 하트 모으기">
   <AiArcadeBrand/>
   <div className={s.heartGameHeading}><h4>기다리는 동안 <span>하트 모으기</span></h4><output aria-label="모은 하트" aria-live="polite"><Symbol kind="heart"/>{score}</output></div>
   <div className={s.heartPlayfield} onClick={miss}>
    {/* eslint-disable-next-line @next/next/no-img-element -- existing generated mascot, decorative */}
    <img className={s.heartMascot} src="/brand/ai-photo/pose-mascot/pose-01-v1.webp" alt="" draggable={false}/>
    {misses.map(item=><b key={item.id} className={s.missMark} data-testid="heart-miss" aria-hidden="true" style={{left:item.x,top:item.y}}>−1</b>)}
    {finished?<p className={s.heartFinished} role="status">하트 30개를 모았어요!<br/>{video?'영상':'사진'}이 완성될 때까지 잠시 기다려 주세요.</p>:!generating?<p className={s.heartFinished} role="status">사진이 완성됐어요!<br/>하트 {score}개를 모았어요.</p>:pieces.map(piece=><button key={piece.id} type="button" className={s.collectHeart} data-kind={piece.kind} data-burst={piece.burst||undefined} aria-label={`${names[piece.kind]} ${piece.id}${piece.kind==='heart'?' 모으기':' 피하기 · 하트 1개 차감'}`} disabled={piece.burst} style={{top:`${8+piece.lane*30}%`,animationDelay:`${piece.delay}s`,animationDuration:`${piece.duration}s`,'--rest-left':`${8+piece.id%3*27}%`} as CSSProperties} onClick={event=>{event?.stopPropagation();collect(piece);}}>
     {piece.burst?<span className={s.heartBurst} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3"><path d="M24 2v8m0 28v8M2 24h8m28 0h8M8 8l6 6m20 20 6 6M8 40l6-6m20-20 6-6"/></svg><b>{piece.kind==='heart'?'+1':'−1'}</b></span>:<Symbol kind={piece.kind}/>}
    </button>)}
   </div>
  </section>}
  {showGame&&!choosing&&selectedGame==='heart'&&<p className={s.waitingNote}>{note?note:practiceOnly?'체험 게임이에요. 하트는 적립되거나 이용권으로 바뀌지 않아요.':'게임은 사진 결과에 영향을 주지 않아요'}</p>}
  {banner}
  <div className={s.waitingStatus} role="status" aria-live="polite">
   <div className={s.waitingTime} data-visible={generating} aria-hidden={!generating}><span>{elapsed}초 지남</span><p>{video?(typical?`최근 AI 영상 생성 평균 ${typical}초`:'영상을 만드는 중이에요.'):typical?`보통 약 ${typical}초 걸려요.`:'사진을 만드는 중이에요.'}</p></div>
   <p className={s.photoReady} data-visible={!generating&&showGame} aria-hidden={generating||!showGame}><span aria-hidden="true">✓</span> {video?'영상':'사진'}이 준비됐어요.<br/>이번 게임을 마치면 보여드릴게요.</p>
  </div>
  <HitVignette flash={flash}/>
 </div>;
}
