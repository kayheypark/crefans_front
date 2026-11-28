import type {ImgHTMLAttributes} from 'react';
import {REPLAY_BLOCK_CLASS} from '@/lib/analytics/posthog';

/** Live browsers select the original source. Replay blocks that private source and uses the
 * recorder's downscaled img fallback, without reducing what the visitor sees or zooms. */
export function ReplaySafePhoto({src,...props}:Omit<ImgHTMLAttributes<HTMLImageElement>,'srcSet'|'sizes'>&{src:string}){
 return <picture style={{display:'contents'}}><source className={REPLAY_BLOCK_CLASS} srcSet={src}/>
  {/* eslint-disable-next-line @next/next/no-img-element -- private original with a bounded replay fallback */}
  <img {...props} src={src}/>
 </picture>;
}
