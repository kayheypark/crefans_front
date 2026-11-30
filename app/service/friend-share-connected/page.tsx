'use client';
import {useEffect,useState} from 'react';

export default function FriendShareConnected(){
 const [message,setMessage]=useState('카카오 계정 연결을 확인하고 있어요.');
 useEffect(()=>{
  const cancelled=new URLSearchParams(window.location.search).has('cancelled');
  setMessage(cancelled?'연결이 취소됐어요. 이 창을 닫아 주세요.':'연결됐어요. 공유 화면으로 돌아가 주세요.');
 },[]);
 return <main><p role="status">{message}</p><button type="button" onClick={()=>window.close()}>연결 창 닫기</button></main>;
}
