'use client';
import {useEffect,useState} from 'react';
import s from './ai-photo-landing.module.css';

// 2026-11-30 user request: the former AI photo trial landing shows a short notice, then moves to the Christmas landing.
// The query (utm_* etc.) is carried over so ad and share attribution is kept.
export const CHRISTMAS_LANDING='/service/landing-ai-image-generation/christmas';
const DELAY_MS=2500;

export default function ChristmasLandingNotice(){
 const [href,setHref]=useState(CHRISTMAS_LANDING);
 useEffect(()=>{const next=CHRISTMAS_LANDING+window.location.search;setHref(next);const timer=window.setTimeout(()=>window.location.replace(next),DELAY_MS);return ()=>window.clearTimeout(timer);},[]);
 return <main className={s.page}><section className={s.final} role="status" style={{minHeight:'100vh',alignContent:'center',borderTop:0}}>
  <h1 style={{margin:0,fontSize:'clamp(22px,5vw,30px)',fontWeight:800,wordBreak:'keep-all'}}>AI 사진 체험이 크리스마스 테마로 바뀌었어요</h1>
  <p className={s.lead} style={{margin:0}}>잠시 후 크리스마스 체험 페이지로 이동해요.</p>
  <a className={s.primary} href={href}>바로 이동하기</a>
 </section></main>;
}
