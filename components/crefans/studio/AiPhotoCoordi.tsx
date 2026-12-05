import {useState} from 'react';
import {coordiSets,coordiStyles} from '@/lib/crefans/ai-photo-coordi';
import s from './ai-photo.module.css';

export function AiPhotoCoordi({selected,onPick,disabled}:{selected:(prompt:string)=>boolean;onPick:(prompt:string)=>void;disabled:boolean}){
 const [style,setStyle]=useState<string>('전체');
 const sets=style==='전체'?coordiSets:coordiSets.filter(set=>set.style===style);
 return <>
  <div className={s.coordiStyles} role="group" aria-label="코디 스타일">
   {['전체',...coordiStyles].map(value=><button type="button" key={value} aria-pressed={value===style} onClick={()=>setStyle(value)} disabled={disabled}>{value}</button>)}
  </div>
  <h3 className={s.coordiHeading}>크레팬스 오리지널 <small>{sets.length}세트</small></h3>
  <div className={s.coordiGrid}>{sets.map(set=><button type="button" key={set.id} aria-label={set.name} aria-pressed={selected(set.prompt)} disabled={disabled} onClick={()=>onPick(set.prompt)}>
   <span className={s.coordiPhoto}><img src={set.image} width={210} height={280} loading="lazy" alt=""/>{selected(set.prompt)&&<b aria-hidden="true">✓</b>}</span>
   <strong>{set.name}</strong><small>{set.items}</small>
  </button>)}</div>
 </>;
}
