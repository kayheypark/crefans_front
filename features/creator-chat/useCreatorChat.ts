'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
export type ChatMessage={id:string;body:string;nickname:string;isCreator:boolean;createdAt:string};
type Room={items:ChatMessage[];nextCursor:string|null;name:string;isOwner:boolean;nickname:string;creatorId?:string;enabled:boolean};
export function useCreatorChat(creatorId?:string){
 const path=creatorId?`/creators/${encodeURIComponent(creatorId)}/chat`:'/studio/chat';
 const [room,setRoom]=useState<Room|null>(null),[loading,setLoading]=useState(true),[sending,setSending]=useState(false),[error,setError]=useState(''),[saving,setSaving]=useState(false);
 const version=useRef(0),mounted=useRef(false),writing=useRef(false),reading=useRef(false);
 const load=useCallback(async(before?:string)=>{
  if(reading.current)return;reading.current=true;const v=version.current;
  try{const r=await platformRequest<Room>(path+(before?`?before=${encodeURIComponent(before)}`:''));if(!mounted.current||v!==version.current)return;
   if(!r.success){setError(r.errorMessage||'대화를 불러오지 못했어요.');return;}
   setError('');setRoom(prev=>{
    const page=r.data;
    if(!prev)return page;
    if(before){const ids=new Set(prev.items.map(m=>m.id));return{...page,items:[...page.items.filter(m=>!ids.has(m.id)),...prev.items]};}
    // Keep previously loaded history; replace the current window so deleted messages disappear.
    const first=page.items[0],ids=new Set(page.items.map(m=>m.id));
    const history=first?prev.items.filter(m=>!ids.has(m.id)&&(m.createdAt<first.createdAt||(m.createdAt===first.createdAt&&m.id<first.id))):[];
    return{...page,items:[...history,...page.items],nextCursor:history.length?prev.nextCursor:page.nextCursor};
   });
  }finally{if(v===version.current){reading.current=false;setLoading(false);}}
 },[path]);
 useEffect(()=>{mounted.current=true;version.current++;reading.current=false;setRoom(null);setLoading(true);setError('');void load();
  const refresh=()=>{if(!document.hidden&&!writing.current)void load();};const timer=setInterval(refresh,5000);document.addEventListener('visibilitychange',refresh);
  return()=>{mounted.current=false;version.current++;clearInterval(timer);document.removeEventListener('visibilitychange',refresh);};
 },[load]);
 async function send(body:string){
  if(writing.current||!room||room.enabled===false)return false;version.current++;reading.current=false;writing.current=true;setSending(true);setError('');const v=version.current;
  try{const id=creatorId||room.creatorId;if(!id)return false;
   const r=await platformRequest<ChatMessage>(`/creators/${encodeURIComponent(id)}/chat`,{body});
   if(!mounted.current||v!==version.current)return false;
   if(!r.success){if(r.errorCode==='CHAT_DISABLED')setRoom(prev=>prev?{...prev,enabled:false}:prev);setError(r.errorMessage||'메시지를 보내지 못했어요.');return false;}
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
 async function setEnabled(enabled:boolean){
  if(writing.current||!room?.isOwner)return false;
  version.current++;reading.current=false;writing.current=true;setSaving(true);setError('');const v=version.current;
  try{const r=await platformRequest<{enabled:boolean}>('/studio/chat/settings',{enabled},'PUT');
   if(!mounted.current||v!==version.current)return false;
   if(!r.success){setError(r.errorMessage||'사용 여부를 저장하지 못했어요.');return false;}
   setRoom(prev=>prev?{...prev,enabled:r.data.enabled}:prev);return true;
  }finally{writing.current=false;if(mounted.current&&v===version.current)setSaving(false);}
 }
 return{room,loading,sending,saving,error,send,remove,edit,load,setEnabled};
}
