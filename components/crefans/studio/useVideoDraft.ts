'use client';
import {useEffect,useRef,useState} from 'react';
import {AI_PHOTO_PROMPT_MAX} from '@/lib/crefans/ai-photo';
import {motions,type ActionPreset,type CameraPreset} from './result-video';

type Draft={action:ActionPreset|null;camera:CameraPreset;prompt:string};
const initial:Draft={action:'wave',camera:'original',prompt:''};

function readDraft(key:string):Draft|null{
 try{
  const value=JSON.parse(localStorage.getItem(key)||'null');
  if(!value||typeof value.prompt!=='string'||value.prompt.length>AI_PHOTO_PROMPT_MAX)return null;
  if(value.action!==null&&!motions.some(m=>m.category==='인물 동작'&&m.id===value.action))return null;
  if(!motions.some(m=>m.category==='카메라'&&m.id===value.camera))return null;
  return {action:value.action,camera:value.camera,prompt:value.prompt};
 }catch{return null;}
}

export function useVideoDraft(owner:string|undefined){
 const key=owner?'crefans.video-draft.v1.'+owner:'';
 const [draft,setDraft]=useState(initial),[notice,setNotice]=useState('');
 const current=useRef(initial);
 useEffect(()=>{
  const saved=key?readDraft(key):null;
  current.current=saved||initial;
  setDraft(current.current);
  setNotice(saved?'임시 저장한 프리셋과 프롬프트를 불러왔어요.':'');
 },[key]);
 function updateDraft(change:Partial<Draft>){
  const next={...current.current,...change};
  current.current=next;setDraft(next);
  if(!key)return;
  try{localStorage.setItem(key,JSON.stringify(next));}catch{/* Editing remains available when browser storage is disabled. */}
 }
 return {draft,updateDraft,notice,setNotice};
}
