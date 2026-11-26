'use client';
import {useEffect,useState} from 'react';
import {saveAiPhotoHandoff} from '@/lib/crefans/ai-photo-handoff';
import {reportFunnelStep,rememberEntrySource} from '@/lib/api/funnel';
import {shareTitle,shareMessage,type sharedCatalog} from '@/lib/crefans/shared-result';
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
   if(navigator.share){await navigator.share({url,title:shareTitle,text:shareMessage});return;}
   await navigator.clipboard.writeText(url);setNotice('링크를 복사했어요.');
  }catch(error){if(!(error instanceof Error&&error.name==='AbortError'))setNotice('공유하지 못했어요. 다시 시도해 주세요.');}
 }
 return <main className={s.page}><header><img src="/brand/crefans-logo.svg" alt="크레팬스"/></header>
 <img className={s.hero} src={image} alt="공유된 AI 사진 편집 결과"/>
 {!!presets.length&&<section><h2>사용한 프리셋 <small>{picked.length}개 선택</small></h2><div className={s.row}>{presets.map(item=><button key={item.image} aria-pressed={picked.includes(item.image)} onClick={()=>setPicked(prev=>prev.includes(item.image)?prev.filter(src=>src!==item.image):[...prev,item.image])}>
 <img src={item.image} alt=""/><small>{item.label}</small><b>{item.title}</b></button>)}</div></section>}
 <footer><a href={'/service/landing-ai-image-generation?'+query} onClick={()=>{saveAiPhotoHandoff(presets.filter(item=>picked.includes(item.image)));reportFunnelStep('shared_result_create');}}>나도 만들어보기</a><button type="button" onClick={reshare}>결과 공유하기</button><small role="status">{notice}</small></footer></main>;
}
