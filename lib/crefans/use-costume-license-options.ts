import {useEffect,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {costumePickerOptions} from './ai-photo-costumes';

export function useCostumeLicenseOptions(){
 const [signed,setSigned]=useState<string[]>([]);
 useEffect(()=>{
  let active=true;
  platformRequest<string[]>('/guest/costume-licenses').then(response=>{
   if(active&&response.success&&Array.isArray(response.data))setSigned(response.data);
  }).catch(()=>{/* Keep the pending label when the status is unavailable. */});
  return ()=>{active=false;};
 },[]);
 return costumePickerOptions().map(option=>({...option,status:signed.includes(option.value)?undefined:'라이선스 확인 중'}));
}
