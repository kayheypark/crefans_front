import type {StudioMedia} from '@/types/crefans-studio-management';

export const videoJobId=(id:string)=>/^video-[0-9a-f]{64}$/.test(id);
const key=(id:string)=>'crefans.video-post.'+id;
const editorPath=/^\/service\/studio\/content\/(?:new|[\w-]+\/edit)$/;
export type VideoPostDraft={owner:string;path:string;media:StudioMedia[];title:string;body:string;category?:string;access:string;commentsEnabled:boolean;tipsEnabled:boolean;guestVisible?:boolean;scheduleEnabled:boolean;scheduledAt:string;savedId?:string};
export function storeVideoPost(job:string,draft:VideoPostDraft){
 if(!videoJobId(job)||!editorPath.test(draft.path))return false;
 try{localStorage.setItem(key(job),JSON.stringify({...draft,media:draft.media.map(({preview,...item})=>item),at:Date.now()}));return true;}catch{return false;}
}
export function getVideoPost(job:string):VideoPostDraft|null{
 if(!videoJobId(job))return null;
 try{
  const data=JSON.parse(localStorage.getItem(key(job))||'null');
  if(!data||!editorPath.test(data.path)||!Array.isArray(data.media))return null;
  if(Date.now()-data.at>86400000){clearVideoPost(job);return null;}
  return data;
 }catch{return null;}
}
export function clearVideoPost(job:string){try{localStorage.removeItem(key(job));}catch{}}
export function videoPostHref(job:string){
 const path=getVideoPost(job)?.path||'/service/studio/content/new';
 return path+'?resumeVideo='+encodeURIComponent(job);
}
