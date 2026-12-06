'use client';
import {useState,type ReactNode} from 'react';
import Image from 'next/image';
import {Button,Dialog} from '@/components/ui/Primitives';
import {aiPhotoCostumeAppearance,aiPhotoCostumeGender,type AiPhotoCostume} from '@/lib/crefans/ai-photo-costumes';
import {useLowSuccessCostumeIds} from '@/features/service/useLowSuccessCostumeIds';
import {aiPhotoPresetText} from '@/lib/crefans/ai-photo';
import {AI_PHOTO_PRESET_PAGE_SIZE} from '@/lib/crefans/ai-photo-presets';
import s from './ai-photo.module.css';
import {AiPresetPager} from './AiPresetPager';

export function AiPhotoWardrobe({categoryPicker,searchStatuses,items,selectedPrompts,disabled,onPick,targetGender,mobilePreview=false}:{mobilePreview?:boolean;targetGender?:string;categoryPicker?:ReactNode;searchStatuses?:ReadonlyMap<string,string|undefined>;items:readonly AiPhotoCostume[];selectedPrompts:readonly string[];disabled:boolean;onPick:(prompt:string)=>void}){
 // 2026-11-19 user request: open on the page that holds the selected costume.
 const orderedItems=searchStatuses?[...items].sort((a,b)=>Number(!!searchStatuses.get(a.category))-Number(!!searchStatuses.get(b.category))):items;
 const lowSuccessIds=useLowSuccessCostumeIds();
 const cards=orderedItems.map(costume=>{
  const {name,image}=aiPhotoCostumeAppearance(costume,targetGender);
  const status=searchStatuses?.get(costume.category);
  const selected=selectedPrompts.includes(aiPhotoPresetText(costume.prompt));
  const warningId=lowSuccessIds.includes(costume.id)?`costume-low-success-${costume.id}`:undefined;
  return {id:costume.id,name,image,prompt:costume.prompt,selected,status,warningId,
   description:[costume.isNew&&'최근 추가된 프리셋',status].filter(Boolean).join(', ')||undefined,
   badges:<><CostumeGender gender={aiPhotoCostumeGender(costume)}/>
    {costume.isNew&&<b className={s.presetNewBadge}>NEW</b>}
    {warningId&&<span id={warningId} className={s.costumeLowSuccess}>성공률 낮음</span>}
    {costume.id==='4a0c8f'&&!selected&&<span className={s.costumePopular}>가장 인기 있어요</span>}</>};
 });
 return <WardrobeGrid previewAction={mobilePreview?'이 의상 적용':undefined} cards={cards} label="코스프레 의상" categoryPicker={categoryPicker} disabled={disabled} onPick={onPick}/>;
}

const topAlignedCostumeIds=new Set<string|number>(['88da10','d6a974','a4c6e2']);

type WardrobeCard={id:string|number;name:string;image:string;prompt:string;selected:boolean;description?:string;status?:string;warningId?:string;badges?:ReactNode};
export function WardrobeGrid({cards,label,categoryPicker,disabled,onPick,previewAction}:{previewAction?:string;cards:WardrobeCard[];label:string;categoryPicker?:ReactNode;disabled:boolean;onPick:(prompt:string)=>void}){
 const [preview,setPreview]=useState<WardrobeCard|null>(null);
 function pickCard(card:WardrobeCard){
  if(previewAction&&typeof window!=='undefined'&&window.matchMedia?.('(max-width: 767px)').matches)setPreview(card);
  else onPick(card.prompt);
 }
 const [page,setPage]=useState(()=>Math.max(0,Math.floor(cards.findIndex(card=>card.selected)/AI_PHOTO_PRESET_PAGE_SIZE)));
 const pages=Math.max(1,Math.ceil(cards.length/AI_PHOTO_PRESET_PAGE_SIZE)),pageIndex=page%pages;
 const visible=cards.slice(pageIndex*AI_PHOTO_PRESET_PAGE_SIZE,(pageIndex+1)*AI_PHOTO_PRESET_PAGE_SIZE);
 function step(direction:number){if(!disabled)setPage(previous=>(previous+direction+pages)%pages);}
 return <div className={s.wardrobeLayout}>
  <div className={s.costumeCategoryBar}>{categoryPicker}<div className={s.presetNavigation}><button type="button" aria-label="이전 의상 페이지" disabled={disabled||pages<=1} onClick={()=>step(-1)}>‹</button><span aria-live="polite">{pageIndex+1} / {pages}</span><button type="button" aria-label="다음 의상 페이지" disabled={disabled||pages<=1} onClick={()=>step(1)}>›</button></div></div>
  {!cards.length?<p className={s.presetEmpty} role="status">검색 결과가 없어요. 다른 검색어를 입력해 주세요.</p>:<AiPresetPager disabled={disabled||pages<=1} onStep={step}>
   <div className={s.costumeGrid} aria-label={label}>{visible.map(card=>{
    const tile=(
    <button type="button" key={card.id} className={s.costumeCard} aria-label={card.name} aria-description={card.description} aria-describedby={card.warningId} aria-pressed={card.selected} disabled={disabled} onClick={()=>pickCard(card)}>
     <span className={s.costumeImage}><Image style={topAlignedCostumeIds.has(card.id)?{objectPosition:'center top'}:undefined} src={card.image} alt="" width={240} height={240} sizes="(max-width:767px) 28vw, 180px"/>{card.badges}{card.selected&&<span className={s.costumeSelected} aria-hidden="true">✓</span>}</span>
     <strong className={s.presetCaption}>{card.name}{card.status&&<small className={s.searchLicense}>{card.status}</small>}</strong>
    </button>);
    if(!previewAction)return tile;
    return <div key={card.id} className={s.previewTile}>{tile}
     <button type="button" className={s.previewZoom} aria-label="크게 보기" aria-description={card.name} title="크게 보기" aria-haspopup="dialog" disabled={disabled} onClick={()=>setPreview(card)}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>
     </button>
    </div>;
   })}</div>
  </AiPresetPager>}
  {preview&&<Dialog open title={preview.name} onClose={()=>setPreview(null)}>
   <div className={s.coordiPreview}>
    <Image src={preview.image} alt={preview.name+' 착용 모습'} width={540} height={720} sizes="90vw"/>
    <Button type="button" disabled={disabled} onClick={()=>{setPreview(null);onPick(preview.prompt);}}>
     {preview.selected?'선택 해제':previewAction}
    </Button>
   </div>
  </Dialog>}
 </div>;
}

const genderMarks={female:[['female','♀']],male:[['male','♂']],both:[['female','♀'],['male','♂']]} as const;
const genderTitles={female:'원작 여성',male:'원작 남성',both:'원작 성별 무관·미표기'} as const;
// 코스튬(원작 성별)과 메이크업(카드 성별)이 같이 쓰는 ♀/♂ 배지. title은 쓰는 곳에서 바꿀 수 있다.
export function CostumeGender({gender,title}:{gender:keyof typeof genderMarks|undefined;title?:string}){
 if(!gender)return null;
 return <span className={s.costumeGender} title={title??genderTitles[gender]} data-gender={gender}>{genderMarks[gender].map(([tone,mark])=><span key={tone} className={tone==='female'?s.costumeGenderFemale:s.costumeGenderMale}><svg viewBox="0 0 24 24" aria-hidden="true">{tone==='female'?<path d="M12 13a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 0v7m-3-3h6"/>:<path d="M10 19a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm3.5-8.5L19 5m-5 0h5v5"/>}</svg><span className={s.costumeGenderText}>{mark}</span></span>)}</span>;
}
