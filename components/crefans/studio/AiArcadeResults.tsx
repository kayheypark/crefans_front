import {AiTimingReward} from './AiTimingReward';
import type {AiTimingSettlement} from '@/types/crefans-studio-management';
import {AiArcadeBrand} from './AiArcadeBrand';
import type {AiTimingResult} from './AiPhotoTimingGame';
import s from './ai-photo.module.css';
export type AiArcadeSummary={game:'heart'|'timing'|null;rounds:AiTimingResult[];score?:number;settlement?:{status:'confirmed'|'pending'|'practice';timing?:AiTimingSettlement;earned?:number;balance?:number;ticket?:number;converted?:number;capped?:boolean}};
/** validUntil (2026-12-07): members' reward credits last 90 days; the line under a reward says until when. */
export function AiArcadeResults({summary,guest,validUntil=''}:{summary:AiArcadeSummary;guest:boolean;validUntil?:string}){
 if(!summary.game)return null;
 const timing=summary.game==='timing',settlement=summary.settlement;
 return <section className={s.arcadeResults} aria-label="크레팬스 아케이드 기록">
  <AiArcadeBrand/>
  <div className={s.arcadeResultsHeading}><h4>{timing?'10초 맞추기 기록':'하트 모으기 기록'}</h4><span>{timing?`${summary.rounds.length}회 플레이`:'이번 플레이'}</span></div>
  {timing?<>{summary.rounds.length?<ol className={s.arcadeRoundList}>{summary.rounds.map((round,index)=><li key={index} data-exact={round.exact}>
   <span className={s.arcadeRoundNumber}>{String(index+1).padStart(2,'0')}</span><div><strong>{round.seconds}<small>초</small></strong><span>{round.exact?'목표 10.00초와 일치':`${round.difference}초 ${Number(round.seconds)<10?'빨랐어요':'늦었어요'}`}</span></div><b>{round.exact?'정확히 성공':'도전 기록'}</b>
  </li>)}</ol>:<p className={s.arcadeResultEmpty}>아직 완료한 게임 기록이 없어요.</p>}
   {settlement?.timing?.awarded===5?<><AiTimingReward state="granted"/>{guest&&<p className={s.arcadeResultNote}>받은 이용권은 다음 오전 9시까지 사용할 수 있어요.</p>}{!guest&&validUntil&&<p className={s.arcadeResultNote}>받은 이용권은 {validUntil}</p>}</>:settlement?.timing?.capped?<AiTimingReward state="limit"/>:<p className={s.arcadeResultNote}>{settlement?.status==='pending'?'보상 확인이 지연되고 있어요.':settlement?.status==='practice'?'연습 게임이에요. 이용권은 지급되지 않아요.':'이번 도전에서 지급된 이용권은 없어요.'}</p>}
   <p className={s.arcadeResultNote}>몇 번째 도전이든 10.00초 성공 시 5장 · 하루 1회</p>
  </>:<><div className={s.arcadeHeartScore}><span>모은 하트</span><strong>{summary.score||0}<small> / 30</small></strong></div>
   {settlement?.status==='confirmed'&&<>
    {!guest&&<p className={s.arcadeResultNote} aria-label={`누적 하트 ${settlement.balance||0}개 / 100개`}>누적 하트 {settlement.balance||0}/100 · 100개가 모이면 이용권 10개를 받아요</p>}
    <p className={s.arcadeResultNote}>{guest?`이번 플레이로 받은 이용권 ${settlement.ticket||0}장`:`이번 플레이에서 하트 ${settlement.earned||0}개 적립`}{!guest&&!!settlement.converted&&` · 이용권 ${settlement.converted}장으로 전환됐어요`}{settlement.capped&&' · 오늘의 보상 한도에 도달했어요'}</p>
    {!guest&&!!settlement.converted&&validUntil&&<p className={s.arcadeResultNote}>받은 이용권은 {validUntil}</p>}
   </>}
   {settlement?.status!=='confirmed'&&<p className={s.arcadeResultNote}>{settlement?.status==='pending'?'하트 적립 확인이 지연되고 있어요.':'체험 게임의 하트는 적립되거나 이용권으로 바뀌지 않아요.'}</p>}
  </>}
 </section>;
}
