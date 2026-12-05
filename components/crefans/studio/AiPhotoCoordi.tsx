import {useState} from 'react';
import {coordiSets,coordiStyles} from '@/lib/crefans/ai-photo-coordi';
import {SelectField} from '@/components/ui/SelectField';
import {WardrobeGrid} from './AiPhotoWardrobe';
import s from './ai-photo.module.css';

export function AiPhotoCoordi({selected,onPick,disabled}:{selected:(prompt:string)=>boolean;onPick:(prompt:string)=>void;disabled:boolean}){
 const [style,setStyle]=useState<string>('전체');
 const sets=style==='전체'?coordiSets:coordiSets.filter(set=>set.style===style);
 const cards=sets.map(set=>({...set,description:set.items,selected:selected(set.prompt)}));
 return <WardrobeGrid key={style} cards={cards} label="크레팬스 오리지널 코디" disabled={disabled} onPick={onPick}
  categoryPicker={<SelectField className={s.costumeCategoryPicker} label="코디 스타일" hideLabel value={style}
   options={['전체',...coordiStyles].map(value=>({value,label:value}))} onChange={setStyle} disabled={disabled}/>}/>;
}
