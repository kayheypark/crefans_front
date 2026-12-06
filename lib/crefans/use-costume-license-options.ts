import {useEffect,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {aiPhotoCostumeHint,costumePickerOptions} from './ai-photo-costumes';

// 2026-11-30 user request: a category still under license review cannot be used (isLocked guards picks and generation).
// 2026-12-06 user request: a category under license review is not shown at all — not in the category menu, not in search
// results and not in the bubble over the select. Until the signed list loads (or when it cannot load) only the category
// already selected is listed, so an unsigned category never flashes into view.
export function useCostumeLicenseOptions(current?:string){
 const [signed,setSigned]=useState<string[]|null>(null);
 useEffect(()=>{
  let active=true;
  platformRequest<string[]>('/guest/costume-licenses').then(response=>{
   if(active&&response.success&&Array.isArray(response.data))setSigned(response.data);
  }).catch(()=>{/* Keep listing only the selected category when the status is unavailable. */});
  return ()=>{active=false;};
 },[]);
 const isListed=(category?:string)=>!!category&&(signed?signed.includes(category):category===current);
 const options=costumePickerOptions().filter(option=>isListed(option.value));
 const isLocked=(category?:string)=>!!category&&!!signed&&!signed.includes(category);
 return {options,isLocked,isListed,hint:signed?aiPhotoCostumeHint(isListed):''};
}
