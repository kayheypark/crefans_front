'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {useCreatorChat} from '@/features/creator-chat/useCreatorChat';
import {Dialog} from '@/components/ui/Primitives';
import {Toggle} from '@/components/ui/Toggle';
import {DialogActions} from '@/components/ui/DialogActions';
import {LoadingSpinner} from '@/components/ui/LoadingSpinner';
import {useDelayedLoading} from '@/components/ui/useDelayedLoading';
import {Action,PageTitle} from './ServiceUI';
import {BackButton} from './BackButton';
import Icon from './Icon';
import s from './creator-questions.module.css';
export const QUESTION_MAX=300,ANSWER_MAX=300;
function CreatorRoom({creatorId,name,settingsOpen=false,onSettingsClose}:{creatorId?:string;name?:string;settingsOpen?:boolean;onSettingsClose?:()=>void}){
 const chat=useCreatorChat(creatorId),[body,setBody]=useState(''),[deleting,setDeleting]=useState<string|null>(null),[deletingBusy,setDeletingBusy]=useState(false);
 const [editing,setEditing]=useState<string|null>(null),[editBody,setEditBody]=useState('');
 const thread=useRef<HTMLDivElement>(null),bottom=useRef(true),initial=useRef(true),input=useRef<HTMLTextAreaElement>(null);
 const delayed=useDelayedLoading(chat.loading),room=chat.room;
 useEffect(()=>{if(thread.current&&(bottom.current||initial.current)){thread.current.scrollTop=thread.current.scrollHeight;initial.current=false;}},[room?.items]);
 async function send(e:FormEvent){e.preventDefault();const value=body.trim();if(!value||chat.sending||chat.saving||(room?.enabled===false||room?.active===false))return;bottom.current=true;if(await chat.send(value)){setBody('');input.current?.focus();}}
 async function remove(){if(!deleting||deletingBusy)return;setDeletingBusy(true);try{if(await chat.remove(deleting))setDeleting(null);}finally{setDeletingBusy(false);}}
 if(creatorId&&room?.enabled===false)return null;
 return <section className={s.room} aria-label={`${name||room?.name||'크리에이터'} 익명 채팅`}>
  <p className={s.notice}>{(room?.enabled===false||room?.active===false)?room?.enabled===false?'익명 채팅이 팬 화면에 표시되지 않아요.':'지금은 대화만 볼 수 있어요. 메시지 전송은 쉬고 있어요.':'이 방에 보낸 메시지는 모두에게 공개돼요.'}</p>
  <div className={s.thread} ref={thread} onScroll={()=>{const el=thread.current;if(el)bottom.current=el.scrollHeight-el.scrollTop-el.clientHeight<60;}}>
   {room?.nextCursor&&<button className={s.older} onClick={()=>void chat.load(room.nextCursor!)}>이전 대화 보기</button>}
   {delayed&&<LoadingSpinner/>}
   {!chat.loading&&room&&!room.items.length&&<p className={s.empty}>첫 이야기를 남겨 보세요.</p>}
   {room?.items.map((item,i)=>{
    const own=room.isOwner?item.isCreator:!item.isCreator&&item.nickname===room.nickname;
    const right=room.isOwner?item.isCreator:!item.isCreator;
    const date=new Date(item.createdAt).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric'});
    const prev=room.items[i-1],previous=prev?new Date(prev.createdAt).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric'}):null;
    return <div key={item.id}>{date!==previous&&<p className={s.date}>{date}</p>}<article className={`${s.message} ${right?s.right:''}`}>
     <div className={s.sender}>{item.isCreator?(name||room.name):item.nickname}{item.isCreator&&<span className={s.badge}>{room.isOwner?'나':'크리에이터'}</span>}{!item.isCreator&&item.nickname===room.nickname&&<span className={s.me}>나</span>}</div>
     {editing===item.id?<form className={s.editForm} onSubmit={async e=>{e.preventDefault();if(editBody.trim()&&await chat.edit(item.id,editBody.trim()))setEditing(null);}}><textarea aria-label="메시지 수정" className="ph-mask" maxLength={QUESTION_MAX} value={editBody} onChange={e=>setEditBody(e.target.value)} disabled={chat.saving}/><div><button type="button" disabled={chat.saving} onClick={()=>setEditing(null)}>취소</button><button type="submit" disabled={chat.saving||!editBody.trim()}>저장</button></div></form>:<p className={`${s.bubble} ph-mask`}>{item.body}</p>}
     <div className={s.meta}>{room.isOwner&&item.isPrivate&&<span className={s.private}><Icon name="lock"/>나만 보기</span>}<time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit'})}</time>{(own||room.isOwner)&&<details className={s.more}><summary aria-label="메시지 더보기">···</summary><div className={s.moreMenu}>{room.isOwner&&<button type="button" disabled={chat.saving} onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');void chat.setPrivate(item.id,!item.isPrivate);}}>{item.isPrivate?'다시 공개':'나만 보기'}</button>}{own&&<button type="button" onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');setEditing(item.id);setEditBody(item.body);}}>수정</button>}<button type="button" className={s.delete} onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');setDeleting(item.id);}}>삭제</button></div></details>}</div>
    </article></div>;
   })}
  </div>
  {chat.error&&<p className={s.error} role="alert">{chat.error}<button type="button" onClick={()=>void chat.load()}>다시 불러오기</button></p>}
  <form className={s.composer} onSubmit={send}>
   <span className={s.avatar} aria-hidden="true"><Icon name="user"/></span>
   <textarea className="ph-mask" ref={input} aria-label="메시지" placeholder="메시지 보내기" rows={1} maxLength={QUESTION_MAX} value={body} onChange={e=>setBody(e.target.value)} disabled={!room||(room.enabled===false||room.active===false)||chat.sending||chat.saving} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/>
   <button type="submit" className={s.send} aria-label="메시지 보내기" disabled={!room||(room.enabled===false||room.active===false)||chat.sending||chat.saving||!body.trim()}><Icon name="arrowUp"/></button>
  </form>
  {!creatorId&&room?.isOwner&&<Dialog open={settingsOpen} onClose={()=>{if(!chat.saving)onSettingsClose?.();}} title="익명 채팅 설정"><div className={s.settings}><Toggle label="익명 채팅 사용" description="팬 화면에 채팅 탭을 표시해요." checked={room.enabled!==false} disabled={chat.saving} onChange={value=>void chat.setEnabled(value)}/><Toggle label="익명 채팅 활성화" description="메시지를 주고받을 수 있어요." checked={room.active!==false} disabled={chat.saving||room.enabled===false} onChange={value=>void chat.setActive(value)}/></div>{chat.error&&<p className={s.error} role="alert">{chat.error}</p>}<DialogActions><Action disabled={chat.saving} onClick={()=>onSettingsClose?.()}>완료</Action></DialogActions></Dialog>}
  <Dialog open={!!deleting} onClose={()=>{if(!deletingBusy)setDeleting(null);}} title="메시지를 삭제할까요?"><p>삭제한 메시지는 대화방에서 사라지고 되돌릴 수 없어요.</p><DialogActions><Action variant="secondary" disabled={deletingBusy} onClick={()=>setDeleting(null)}>취소</Action><Action variant="danger" disabled={deletingBusy} onClick={()=>void remove()}>삭제</Action></DialogActions></Dialog>
 </section>;
}
export function ProfileQuestions({creatorId,name}:{creatorId:string;name:string}){return <CreatorRoom creatorId={creatorId} name={name}/>;}
export function StudioQuestionsPage({basePath}:{basePath:string}){const [settingsOpen,setSettingsOpen]=useState(false);return <section className={s.page}><PageTitle back={<BackButton href={basePath} label="대시보드로 돌아가기"/>} action={<button type="button" className={s.settingsButton} aria-label="익명 채팅 설정" onClick={()=>setSettingsOpen(true)}><Icon name="settings"/>설정</button>}>익명 채팅</PageTitle><CreatorRoom settingsOpen={settingsOpen} onSettingsClose={()=>setSettingsOpen(false)}/></section>;}
