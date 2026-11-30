'use client';
import {useEffect,useRef,useState} from 'react';
import {platformRequest} from '@/lib/api/platform';
import type {AiTimingAttempts} from '@/types/crefans-studio-management';
import s from './ai-photo.module.css';

type Friend={name:string;uuid:string;proof:string};
type Reply={granted:boolean;reason?:string;attempts:AiTimingAttempts};
export function AiFriendShare({code,title,onSent,onBack}:{code:string;title:string;onSent:(attempts:AiTimingAttempts)=>void;onBack:()=>void}){
 const [offset,setOffset]=useState(0),[refresh,setRefresh]=useState(0),[friends,setFriends]=useState<Friend[]>([]),[more,setMore]=useState(false);
 const [needsLogin,setNeedsLogin]=useState(false),[loading,setLoading]=useState(true),[sending,setSending]=useState(false),[notice,setNotice]=useState('');
 const [selected,setSelected]=useState<Friend|null>(null),popup=useRef<Window|null>(null),inFlight=useRef(false);
 useEffect(()=>{
  let active=true;
  setLoading(true);setSelected(null);setNotice('');setFriends([]);setMore(false);
  void platformRequest<{friends:Friend[];more:boolean}>('/media/friend-share/friends?offset='+offset).then(r=>{
   if(!active)return;
   setLoading(false);setNeedsLogin(!r.success&&r.errorCode==='FRIEND_LOGIN_REQUIRED');
   if(r.success){setFriends(r.data.friends);setMore(r.data.more);if(!r.data.friends.length)setNotice('메시지를 받을 수 있는 친구가 없어요.');}
   else setNotice(r.errorMessage);
  });
  return ()=>{active=false;};
 },[offset,refresh]);
 useEffect(()=>{
  function connected(e:MessageEvent){
   if(e.origin!==location.origin||!popup.current||e.source!==popup.current||e.data?.type!=='crefans-friend-connected')return;
   popup.current=null;
   if(e.data.cancelled)setNotice('카카오 연결을 취소했어요.');else setRefresh(n=>n+1);
  }
  window.addEventListener('message',connected);return ()=>window.removeEventListener('message',connected);
 },[]);
 function connect(){
  popup.current=window.open('/api/v1/media/friend-share/connect','crefans_friend_oauth','popup,width=460,height=640');
  setNotice(popup.current?'카카오 계정 연결 후 친구를 선택해 주세요.':'카카오 계정 연결을 위해 팝업을 허용해 주세요.');
 }
 async function send(){
  if(!selected||inFlight.current)return;
  inFlight.current=true;setSending(true);
  try{
   const r=await platformRequest<Reply>('/media/friend-share/send',{code,title,uuid:selected.uuid,proof:selected.proof});
   if(r.success&&r.data.granted){onSent(r.data.attempts);return;}
   if(!r.success&&r.errorCode==='FRIEND_LOGIN_REQUIRED')setNeedsLogin(true);
   setNotice(!r.success?r.errorMessage:r.data.reason==='pending'?'이 사진의 전송 결과를 확인 중이에요.':r.data.reason==='daily_max'?'오늘 친구 공유 기회 10번을 모두 사용했어요.':'오늘 이미 공유한 사진이에요. 다른 결과 사진을 선택해 주세요.');
  }finally{inFlight.current=false;setSending(false);}
 }
 return <div className={s.resultShareActions+" ph-no-capture rr-block"}>
  {notice&&<p role="status">{notice}</p>}
  {loading?<p>친구를 불러오는 중이에요.</p>:needsLogin?<><button type="button" onClick={connect}>카카오 계정 연결</button>{popup.current&&<button type="button" onClick={()=>setRefresh(n=>n+1)}>연결 상태 확인</button>}</>:<>
   {friends.length>0&&<label>받을 친구 <select disabled={sending} value={selected?.uuid||''} onChange={e=>setSelected(friends.find(f=>f.uuid===e.target.value)||null)}>
    <option value="">친구 선택</option>{friends.map(f=><option key={f.uuid} value={f.uuid}>{f.name}</option>)}
   </select></label>}
   {(offset>0||more)&&<div><button disabled={sending||offset===0} onClick={()=>setOffset(offset-50)}>이전</button><button disabled={sending||!more} onClick={()=>setOffset(offset+50)}>다음</button></div>}
   <button type="button" className={s.resultSharePrimary} disabled={!selected||sending} onClick={send}>{sending?'전송 중…':'선택한 친구에게 보내기'}</button>
  </>}
  <button type="button" className={s.resultShareCopy} disabled={sending} onClick={onBack}>돌아가기</button>
 </div>;
}
