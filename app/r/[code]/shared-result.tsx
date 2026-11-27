'use client';
import {useEffect,useState} from 'react';
import {saveAiPhotoHandoff} from '@/lib/crefans/ai-photo-handoff';
import {reportFunnelStep,rememberEntrySource} from '@/lib/api/funnel';
import type {sharedCatalog} from '@/lib/crefans/shared-result';
import {COSTUME_SHOP_NOTICE} from '@/lib/crefans/costume-shop-links';
import s from './shared-result.module.css';

export default function SharedResult({image,presets,campaign}:{image:string;presets:ReturnType<typeof sharedCatalog>;campaign:string}){
 const [notice,setNotice]=useState('');
 const [picked,setPicked]=useState(()=>presets.map(item=>item.image));
 const source={utmSource:'crefans_share',utmMedium:'share',utmCampaign:campaign,utmContent:'result'};
 const query=new URLSearchParams({utm_source:source.utmSource,utm_medium:source.utmMedium,utm_campaign:campaign,utm_content:source.utmContent});
 useEffect(()=>{rememberEntrySource({...source,landingPath:'/r/result'});reportFunnelStep('shared_result_view');},[campaign]); // eslint-disable-line react-hooks/exhaustive-deps
 async function reshare(){
  const url=window.location.href;
  try{
   if(navigator.share){await navigator.share({url});return;}
   await navigator.clipboard.writeText(url);setNotice('링크를 복사했어요.');
  }catch(error){if(!(error instanceof Error&&error.name==='AbortError'))setNotice('공유하지 못했어요. 다시 시도해 주세요.');}
 }
 const landing='/service/landing-ai-image-generation?'+query;
 function startTrial(){
  saveAiPhotoHandoff(presets.filter(item=>picked.includes(item.image)));
  reportFunnelStep('shared_result_create');
 }
 return <main className={s.page}><header><img src="/brand/crefans-logo.svg" alt="크레팬스"/></header>
 <img className={s.hero} src={image} alt="공유된 AI 사진 편집 결과"/>
 <aside className={s.invite}><div><h1>AI 코스프레, <em>0원</em>으로 생성</h1><p>내 사진이 없어도 샘플 사진으로<br/>바로 시작할 수 있어요.</p><a href={landing} onClick={startTrial}>무료 체험하기 <span lang="en">Try for free</span></a></div>
 <div className={s.looks} aria-hidden="true">{['gothic','idol'].map(name=><img key={name} src={'/illustrations/landing/ai-photo/thumb-'+name+'-v1.webp'} alt=""/>)}</div></aside>
 {!!presets.length&&<section><h2>사용한 프리셋 <small>{picked.length}개 선택</small></h2><div className={s.row}>{presets.map(item=><button key={item.image} aria-pressed={picked.includes(item.image)} onClick={()=>setPicked(prev=>prev.includes(item.image)?prev.filter(src=>src!==item.image):[...prev,item.image])}>
 <img src={item.image} alt=""/><small>{item.label}</small><b>{item.title}</b></button>)}</div></section>}
 {presets.some(item=>item.shopUrl)&&<aside aria-label="쿠팡 파트너스 광고" className={s.shop}>
  <small>광고 · 쿠팡 파트너스</small>
  {presets.map(item=>item.shopUrl&&<a key={item.image} href={item.shopUrl} target="_blank" rel="sponsored noopener noreferrer">
   <img src={item.image} alt=""/><span><strong>{item.title}</strong><span>쿠팡에서 의상 보기</span></span>
  </a>)}
  <p>{COSTUME_SHOP_NOTICE}</p>
 </aside>}
 <footer><a href={landing} onClick={startTrial}>나도 만들어보기</a><button type="button" onClick={reshare}>결과 공유하기</button><small role="status">{notice}</small></footer></main>;
}
