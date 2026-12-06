import {useState} from 'react';
import Image from 'next/image';
import {Button,Dialog} from '@/components/ui/Primitives';
import {coordiSets,coordiStyles,coordiCatalogId} from '@/lib/crefans/ai-photo-coordi';
import {aiPhotoCostumeAvailable} from '@/lib/crefans/ai-photo-costumes';
import {aiPhotoGroupIsNew,aiPhotoReleaseIsNew} from '@/lib/crefans/ai-photo-new';
import {SelectField} from '@/components/ui/SelectField';
import {CostumeGender,WardrobeGrid} from './AiPhotoWardrobe';
import s from './ai-photo.module.css';

const logoNames={전체:'all-v4',오피스룩:'office-v5',럭셔리:'luxury-v4',데일리:'daily-v4',짐웨어:'gym-v6'} as const;
const styleOptions=(['전체',...coordiStyles] as const).map(value=>({
 value,label:value,image:`/brand/ai-photo/category-logos/coordi-${logoNames[value]}.webp`,
}));

export function AiPhotoCoordi({selected,onPick,disabled,targetGender}:{targetGender:string;selected:(prompt:string)=>boolean;onPick:(prompt:string)=>void;disabled:boolean}){
 const [style,setStyle]=useState<string>('전체');
 const [preview,setPreview]=useState<(typeof coordiSets)[number]|null>(null);
 const sets=coordiSets.filter(set=>(style==='전체'||set.style===style)&&aiPhotoCostumeAvailable({id:String(set.id)},targetGender));
 const cards=sets.map(set=>{
  const outfit={id:String(set.id)};
  const female=aiPhotoCostumeAvailable(outfit,'female'),male=aiPhotoCostumeAvailable(outfit,'male');
  const gender=female&&male?'both':female?'female':'male';
  const isNew=aiPhotoReleaseIsNew('coordi',coordiCatalogId(set.id));
  const audience=gender==='both'?'여성·남성':gender==='female'?'여성':'남성';
  return {...set,description:[audience,isNew?'최근 추가':null,set.items].filter(Boolean).join(', '),selected:selected(set.prompt),badges:<>
   <CostumeGender gender={gender} title={audience}/>
   {isNew&&<b className={s.presetNewBadge}>NEW</b>}
  </>};
 });
 function openCard(prompt:string){
  if(typeof window!=='undefined'&&window.matchMedia?.('(max-width: 767px)').matches){
   setPreview(sets.find(set=>set.prompt===prompt)??null);
  }else onPick(prompt);
 }
 return <><WardrobeGrid key={style} cards={cards} label="크레팬스 오리지널 코디" disabled={disabled} onPick={openCard}
  categoryPicker={<SelectField className={`${s.costumeCategoryPicker} ${s.coordiCategoryPicker}`} label="코디 스타일" hideLabel value={style}
   options={styleOptions.map(option=>({...option,badge:aiPhotoGroupIsNew('coordi',option.value==='전체'?undefined:option.value)?'NEW':undefined}))} onChange={setStyle} disabled={disabled}/>}/>
  {preview&&<Dialog open title={preview.name} onClose={()=>setPreview(null)}>
   <div className={s.coordiPreview}>
    <Image src={preview.image} alt={preview.name+' 착용 모습'} width={540} height={720} sizes="90vw"/>
    <Button type="button" disabled={disabled} onClick={()=>{setPreview(null);onPick(preview.prompt);}}>
     {selected(preview.prompt)?'선택 해제':'이 코디 적용'}
    </Button>
   </div>
  </Dialog>}
 </>;
}
