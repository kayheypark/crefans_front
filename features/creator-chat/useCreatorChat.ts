'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import type {ApiResult} from '@/types/crefans';
import {platformRequest} from '@/lib/api/platform';
export type ChatMessage={id:string;body:string;nickname:string;isCreator:boolean;createdAt:string;isPrivate?:boolean};
type Room={items:ChatMessage[];nextCursor:string|null;name:string;isOwner:boolean;nickname:string;creatorId?:string;enabled:boolean;active:boolean;blocked?:boolean};
export type ChatBlock={id:string;nickname:string;blockedAt:string};
export function useCreatorChat(creatorId?:string){
 const path=creatorId?`/creators/${encodeURIComponent(creatorId)}/chat`:'/studio/chat';
 const [room,setRoom]=useState<Room|null>(null),[loading,setLoading]=useState(true),[sending,setSending]=useState(false),[error,setError]=useState(''),[saving,setSaving]=useState(false);
 const depth=useRef(1);
 const version=useRef(0),mounted=useRef(false),writing=useRef(false),reading=useRef(false);
 const load=useCallback(async(before?:string)=>{
  if(reading.current)return;reading.current=true;const v=version.current;
  try{let r=await platformRequest<Room>(path+(before?`?before=${encodeURIComponent(before)}`:''));if(!mounted.current||v!==version.current)return;
   if(!r.success){setError(r.errorMessage||'대화를 불러오지 못했어요.');return;}
   if(!before){for(let page=1;page<depth.current&&r.data.nextCursor;page++){
    const older:ApiResult<Room>=await platformRequest<Room>(path+`?before=${encodeURIComponent(r.data.nextCursor)}`);
    if(!mounted.current||v!==version.current)return;
    if(!older.success){setError(older.errorMessage||'대화를 불러오지 못했어요.');return;}
    r={...r,data:{...r.data,items:[...older.data.items,...r.data.items],nextCursor:older.data.nextCursor}};
   }}else depth.current++;
   setError('');setRoom(prev=>{
    const page=r.data;
    if(!prev)return page;
    if(before){const ids=new Set(prev.items.map(m=>m.id));return{...page,items:[...page.items.filter(m=>!ids.has(m.id)),...prev.items]};}
    // Re-fetch loaded pages so privately hidden older messages cannot survive in cached history.
    return page;
   });
  }finally{if(v===version.current){reading.current=false;setLoading(false);}}
 },[path]);
 useEffect(()=>{mounted.current=true;depth.current=1;version.current++;reading.current=false;setRoom(null);setLoading(true);setError('');void load();
  const refresh=()=>{if(!document.hidden&&!writing.current)void load();};const timer=setInterval(refresh,5000);document.addEventListener('visibilitychange',refresh);
  return()=>{mounted.current=false;version.current++;clearInterval(timer);document.removeEventListener('visibilitychange',refresh);};
 },[load]);
 async function send(body:string){
  if(writing.current||!room||(room.enabled===false||room.active===false))return false;version.current++;reading.current=false;writing.current=true;setSending(true);setError('');const v=version.current;
  try{const id=creatorId||room.creatorId;if(!id)return false;
   const r=await platformRequest<ChatMessage>(`/creators/${encodeURIComponent(id)}/chat`,{body});
   if(!mounted.current||v!==version.current)return false;
   if(!r.success){if(r.errorCode==='CHAT_DISABLED')setRoom(prev=>prev?{...prev,active:false}:prev);if(r.errorCode==='CHAT_BLOCKED')setRoom(prev=>prev?{...prev,blocked:true}:prev);setError(r.errorMessage||'메시지를 보내지 못했어요.');return false;}
   setRoom(prev=>prev?{...prev,items:prev.items.some(m=>m.id===r.data.id)?prev.items:[...prev.items,r.data]}:prev);return true;
  }finally{writing.current=false;if(mounted.current&&v===version.current)setSending(false);}
 }
 async function remove(id:string){const r=await platformRequest<{ok:boolean}>(`/creators/${encodeURIComponent(creatorId||room?.creatorId||'')}/chat/${encodeURIComponent(id)}`,undefined,'DELETE');if(!mounted.current)return false;if(!r.success){setError(r.errorMessage||'삭제하지 못했어요.');return false;}setRoom(prev=>prev?{...prev,items:prev.items.filter(m=>m.id!==id)}:prev);return true;}
 async function edit(id:string,body:string){
  if(writing.current||!room)return false;version.current++;reading.current=false;writing.current=true;setSaving(true);setError('');const v=version.current;
  try{const r=await platformRequest<ChatMessage>(`/creators/${encodeURIComponent(creatorId||room.creatorId||'')}/chat/${encodeURIComponent(id)}`,{body},'PUT');
   if(!mounted.current||v!==version.current)return false;
   if(!r.success){setError(r.errorMessage||'수정하지 못했어요.');return false;}
   setRoom(prev=>prev?{...prev,items:prev.items.map(m=>m.id===id?r.data:m)}:prev);return true;
  }finally{writing.current=false;if(mounted.current&&v===version.current)setSaving(false);}
 }
 async function setPrivate(id:string,isPrivate:boolean){
  if(writing.current||!room?.isOwner)return false;version.current++;reading.current=false;writing.current=true;setSaving(true);setError('');const v=version.current;
  try{const r=await platformRequest<{isPrivate:boolean}>(`/studio/chat/${encodeURIComponent(id)}/visibility`,{isPrivate},'PUT');
   if(!mounted.current||v!==version.current)return false;
   if(!r.success){setError(r.errorMessage||'공개 여부를 저장하지 못했어요.');return false;}
   setRoom(prev=>prev?{...prev,items:prev.items.map(m=>m.id===id?{...m,isPrivate:r.data.isPrivate}:m)}:prev);return true;
  }finally{writing.current=false;if(mounted.current&&v===version.current)setSaving(false);}
 }
 async function setSettings(settings:{enabled?:boolean;active?:boolean}){
  if(writing.current||!room?.isOwner)return false;
  version.current++;reading.current=false;writing.current=true;setSaving(true);setError('');const v=version.current;
  try{const r=await platformRequest<{enabled:boolean;active:boolean}>('/studio/chat/settings',settings,'PUT');
   if(!mounted.current||v!==version.current)return false;
   if(!r.success){setError(r.errorMessage||'사용 여부를 저장하지 못했어요.');return false;}
   setRoom(prev=>prev?{...prev,...r.data}:prev);return true;
  }finally{writing.current=false;if(mounted.current&&v===version.current)setSaving(false);}
 }
 async function report(id:string,reason:string){const r=await platformRequest<{message:string}>(`/creators/${encodeURIComponent(creatorId||room?.creatorId||'')}/chat/${encodeURIComponent(id)}/report`,{reason});if(!mounted.current)return false;if(!r.success){setError(r.errorMessage||'신고하지 못했어요.');return false;}return true;}
 async function block(id:string){if(!room?.isOwner)return false;const r=await platformRequest<{nickname:string}>(`/studio/chat/${encodeURIComponent(id)}/block`,{});if(!mounted.current)return false;if(!r.success){setError(r.errorMessage||'차단하지 못했어요.');return false;}return true;}
 async function blocks(){const r=await platformRequest<{items:ChatBlock[]}>('/studio/chat/blocks');return r.success?r.data.items:null;}
 async function unblock(aliasId:string){const r=await platformRequest<{ok:boolean}>(`/studio/chat/blocks/${encodeURIComponent(aliasId)}`,undefined,'DELETE');if(!r.success){setError(r.errorMessage||'차단을 해제하지 못했어요.');return false;}return true;}
 return{room,loading,sending,saving,error,send,remove,edit,load,report,block,blocks,unblock,setEnabled:(enabled:boolean)=>setSettings({enabled}),setActive:(active:boolean)=>setSettings({active}),setPrivate};
}

export function useChatAvailability(creatorId?:string){
 const [state,setState]=useState<{id:string;enabled:boolean}|null>(null);
 useEffect(()=>{if(!creatorId)return;let mounted=true,busy=false;
  const read=async()=>{if(busy||document.hidden)return;busy=true;try{const r=await platformRequest<{enabled:boolean}>(`/creators/${encodeURIComponent(creatorId)}/chat/settings`);if(mounted&&r.success)setState({id:creatorId,enabled:r.data.enabled});}finally{busy=false;}};
  void read();const timer=setInterval(read,5000);document.addEventListener('visibilitychange',read);
  return()=>{mounted=false;clearInterval(timer);document.removeEventListener('visibilitychange',read);};
 },[creatorId]);
 return !!state&&state.id===creatorId&&state.enabled;
}
