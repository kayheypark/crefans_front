'use client';
import {useEffect,useState} from 'react';

export default function FriendShareConnected(){
 const [message,setMessage]=useState('카카오 계정 연결을 확인하고 있어요.');
 useEffect(()=>{
  const cancelled=new URLSearchParams(window.location.search).has('cancelled');
  setMessage(cancelled?'연결이 취소됐어요. 이 창을 닫아 주세요.':'연결됐어요. 공유 화면으로 돌아가 주세요.');
  if(window.opener){
   window.opener.postMessage({type:'crefans-friend-connected',cancelled},window.location.origin);
   window.close();
  }
 },[]);
 return <main><p role="status">{message}</p></main>;
}
