'use client';
import {useEffect,useState} from 'react';
import s from './ai-photo.module.css';

function showPopover(node:HTMLDivElement|null){node?.showPopover?.();}

export function useMethodToast(){
 const [notice,setNotice]=useState<{text:string;key:number}|null>(null);
 useEffect(()=>{
  if(!notice)return;
  const timer=setTimeout(()=>setNotice(null),2200);
  return ()=>clearTimeout(timer);
 },[notice]);
 return {
  show:(text:string)=>setNotice(previous=>({text,key:(previous?.key??0)+1})),
  toast:notice&&<div key={notice.key} ref={showPopover} popover="manual" className={s.methodToast} aria-hidden="true">{notice.text}</div>
 };
}
