import {useEffect,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {costumePickerOptions} from './ai-photo-costumes';

export const COSTUME_LICENSE_PENDING='라이선스 확인 중';
// 2026-11-30 user request: a category still under license review cannot be used. isLocked is true only once the signed
// list has loaded (an unavailable status keeps the label but blocks nothing, so the signed categories never get stuck).
export function useCostumeLicenseOptions(){
 const [signed,setSigned]=useState<string[]|null>(null);
 useEffect(()=>{
  let active=true;
  platformRequest<string[]>('/guest/costume-licenses').then(response=>{
   if(active&&response.success&&Array.isArray(response.data))setSigned(response.data);
  }).catch(()=>{/* Keep the pending label when the status is unavailable. */});
  return ()=>{active=false;};
 },[]);
 const options=costumePickerOptions().map(option=>({...option,status:signed?.includes(option.value)?undefined:COSTUME_LICENSE_PENDING}))
  .sort((a,b)=>Number(!!a.status)-Number(!!b.status));
 const isLocked=(category?:string)=>!!category&&!!signed&&!signed.includes(category);
 return {options,isLocked};
}
