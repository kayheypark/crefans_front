import {useEffect,useState} from 'react';
import {requestLowSuccessBackgroundIds} from '@/lib/api/ai-costume-low-success';

/** 2026-12-06: background presets tagged "성공률 낮음" by the server's daily count (none until it answers). */
export function useLowSuccessBackgroundIds():readonly string[]{
 const [ids,setIds]=useState<readonly string[]>([]);
 useEffect(()=>{let live=true;void requestLowSuccessBackgroundIds().then(next=>{if(live)setIds(next);});return()=>{live=false;};},[]);
 return ids;
}
