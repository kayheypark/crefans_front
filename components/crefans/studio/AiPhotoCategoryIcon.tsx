import {hairIcon} from '@/lib/crefans/ai-photo-hair';
import {aiPhotoGroupIsNew} from '@/lib/crefans/ai-photo-new';
import Image from 'next/image';
import s from './ai-photo.module.css';
import type {AiPhotoKind} from '@/types/crefans-studio-management';

export function AiPhotoCategoryIcon({kind,cosplay=true}:{kind:AiPhotoKind|'coordi';cosplay?:boolean}){
 return <>
  {aiPhotoGroupIsNew(kind==='outfit'&&cosplay?'costume':kind)&&<span className={s.skinNew}>NEW</span>}
  <Image src={kind==='hair'?hairIcon:`/brand/ai-photo/category-soft3d/${kind==='skin'?'skin-v3':kind+'-v2'}.png`} alt="" width={24} height={24} aria-hidden="true" draggable={false}/>
 </>;
}
