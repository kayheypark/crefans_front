'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {useCreatorChat,type ChatBlock} from '@/features/creator-chat/useCreatorChat';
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
// 2026-12-09: report reasons shared with the server (user_reports.reason).
export const CHAT_REPORT_REASONS:[string,string][]=[['SPAM','스팸·광고'],['HARASSMENT','욕설·괴롭힘'],['INAPPROPRIATE','음란·부적절한 내용'],['PRIVACY','개인정보 노출'],['COPYRIGHT','명예훼손·권리 침해'],['OTHER','기타']];
function CreatorRoom({creatorId,name,settingsOpen=false,onSettingsClose,onSettingsOpen,onSetupChange}:{creatorId?:string;name?:string;settingsOpen?:boolean;onSettingsClose?:()=>void;onSettingsOpen?:()=>void;onSetupChange?:(needed:boolean)=>void}){
 const chat=useCreatorChat(creatorId),[body,setBody]=useState(''),[deleting,setDeleting]=useState<string|null>(null),[deletingBusy,setDeletingBusy]=useState(false);
 const [editing,setEditing]=useState<string|null>(null),[editBody,setEditBody]=useState('');
 const [reporting,setReporting]=useState<string|null>(null),[reason,setReason]=useState(''),[reported,setReported]=useState(false),[blocking,setBlocking]=useState<{id:string;nickname:string}|null>(null),[busy,setBusy]=useState(false),[blockList,setBlockList]=useState<ChatBlock[]|null>(null);
 async function submitReport(){if(!reporting||!reason||busy)return;setBusy(true);try{if(await chat.report(reporting,reason))setReported(true);}finally{setBusy(false);}}
 async function confirmBlock(){if(!blocking||busy)return;setBusy(true);try{if(await chat.block(blocking.id))setBlocking(null);}finally{setBusy(false);}}
 const thread=useRef<HTMLDivElement>(null),bottom=useRef(true),initial=useRef(true),input=useRef<HTMLTextAreaElement>(null);
 const delayed=useDelayedLoading(chat.loading),room=chat.room;
 useEffect(()=>{if(settingsOpen&&!creatorId&&room?.isOwner)void chat.blocks().then(setBlockList);},[settingsOpen,creatorId,room?.isOwner]);// eslint-disable-line react-hooks/exhaustive-deps
 // 2026-12-09 user request: in the studio, until both switches are on the room is covered by a layer that says which ones to turn on.
 const setupNeeded=!creatorId&&!!room?.isOwner&&(room.enabled===false||room.active===false);
 useEffect(()=>{onSetupChange?.(setupNeeded);},[setupNeeded]);// eslint-disable-line react-hooks/exhaustive-deps
 // 2026-12-10 user report (screenshot): two ··· menus stayed open at once and the top one was cut off by the thread's scroll edge.
 // One menu at a time, closed by an outside tap or Escape, and it opens downward when there is no room above inside the thread.
 useEffect(()=>{
  if(typeof document==='undefined')return;
  const menus=()=>Array.from(document.querySelectorAll<HTMLDetailsElement>(`details.${s.more}[open]`));
  const onToggle=(e:Event)=>{const d=e.target;if(!(d instanceof HTMLDetailsElement)||!d.classList.contains(s.more)||!d.open)return;
   menus().forEach(other=>{if(other!==d)other.open=false;});
   const menu=d.querySelector<HTMLElement>(`.${s.moreMenu}`),box=thread.current?.getBoundingClientRect(),top=d.getBoundingClientRect().top;
   if(menu&&box)d.toggleAttribute('data-down',top-box.top<menu.offsetHeight+6);};
  const onDown=(e:Event)=>{const t=e.target as Node|null;menus().forEach(d=>{if(!t||!d.contains(t))d.open=false;});};
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')menus().forEach(d=>{d.open=false;});};
  document.addEventListener('toggle',onToggle,true);document.addEventListener('pointerdown',onDown);document.addEventListener('keydown',onKey);
  return()=>{document.removeEventListener('toggle',onToggle,true);document.removeEventListener('pointerdown',onDown);document.removeEventListener('keydown',onKey);};
 },[]);
 useEffect(()=>{if(thread.current&&(bottom.current||initial.current)){thread.current.scrollTop=thread.current.scrollHeight;initial.current=false;}},[room?.items]);
 async function send(e:FormEvent){e.preventDefault();const value=body.trim();if(!value||chat.sending||chat.saving||(room?.enabled===false||room?.active===false))return;bottom.current=true;if(await chat.send(value)){setBody('');input.current?.focus();}}
 async function remove(){if(!deleting||deletingBusy)return;setDeletingBusy(true);try{if(await chat.remove(deleting))setDeleting(null);}finally{setDeletingBusy(false);}}
 if(creatorId&&room?.enabled===false)return null;
 return <section className={s.room} aria-label={`${name||room?.name||'크리에이터'} 익명 채팅`}>
  {setupNeeded&&<div className={s.setupLayer} role="note" aria-label="익명 채팅 사용 설정 안내"><div className={s.setupCard}><strong>익명 채팅을 쓰려면 설정을 켜 주세요</strong><ul>{([['익명 채팅 사용',room!.enabled!==false],['익명 채팅 활성화',room!.active!==false]] as [string,boolean][]).map(([label,on])=><li key={label} data-on={on||undefined}><span>설정 &gt; {label}</span><em>{on?'켜짐':'꺼짐'}</em></li>)}</ul><p>두 가지를 모두 켜면 팬이 채팅 탭에서 메시지를 보낼 수 있어요.</p>{onSettingsOpen&&<Action onClick={onSettingsOpen}>설정 열기</Action>}</div></div>}
  <p className={s.notice}>{room?.blocked?'크리에이터가 이 방에서 메시지를 보낼 수 없게 했어요.':(room?.enabled===false||room?.active===false)?room?.enabled===false?'익명 채팅이 팬 화면에 표시되지 않아요.':'지금은 대화만 볼 수 있어요. 메시지 전송은 쉬고 있어요.':'이 방에 보낸 메시지는 모두에게 공개돼요.'}</p>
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
     <div className={s.meta}>{room.isOwner&&item.isPrivate&&<span className={s.private}><Icon name="lock"/>나만 보기</span>}<time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit'})}</time><details className={s.more}><summary aria-label="메시지 더보기">···</summary><div className={s.moreMenu}>{room.isOwner&&<button type="button" disabled={chat.saving} onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');void chat.setPrivate(item.id,!item.isPrivate);}}>{item.isPrivate?'다시 공개':'나만 보기'}</button>}{own&&<button type="button" onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');setEditing(item.id);setEditBody(item.body);}}>수정</button>}{room.isOwner&&!item.isCreator&&<button type="button" onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');setBlocking({id:item.id,nickname:item.nickname});}}>작성자 차단</button>}{!own&&!room.isOwner&&<button type="button" onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');setReporting(item.id);setReason('');setReported(false);}}>신고</button>}{(own||room.isOwner)&&<button type="button" className={s.delete} onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');setDeleting(item.id);}}>삭제</button>}</div></details></div>
    </article></div>;
   })}
  </div>
  {chat.error&&<p className={s.error} role="alert">{chat.error}<button type="button" onClick={()=>void chat.load()}>다시 불러오기</button></p>}
  <form className={s.composer} onSubmit={send}>
   <span className={s.avatar} aria-hidden="true"><Icon name="user"/></span>
   <textarea className="ph-mask" ref={input} aria-label="메시지" placeholder="메시지 보내기" rows={1} maxLength={QUESTION_MAX} value={body} onChange={e=>setBody(e.target.value)} disabled={!room||room.blocked||(room.enabled===false||room.active===false)||chat.sending||chat.saving} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/>
   <button type="submit" className={s.send} aria-label="메시지 보내기" disabled={!room||room.blocked||(room.enabled===false||room.active===false)||chat.sending||chat.saving||!body.trim()}><Icon name="arrowUp"/></button>
  </form>
  {!creatorId&&room?.isOwner&&<Dialog open={settingsOpen} onClose={()=>{if(!chat.saving)onSettingsClose?.();}} title="익명 채팅 설정"><div className={s.settings}><Toggle label="익명 채팅 사용" description="팬 화면에 채팅 탭을 표시해요." checked={room.enabled!==false} disabled={chat.saving} onChange={value=>void chat.setEnabled(value)}/><Toggle label="익명 채팅 활성화" description="메시지를 주고받을 수 있어요." checked={room.active!==false} disabled={chat.saving||room.enabled===false} onChange={value=>void chat.setActive(value)}/></div><div className={s.blocks}><h3>차단한 작성자</h3>{blockList===null?<p>불러오는 중…</p>:blockList.length===0?<p>차단한 작성자가 없어요.</p>:<ul>{blockList.map(b=><li key={b.id}><span>{b.nickname}</span><button type="button" disabled={busy} onClick={async()=>{setBusy(true);try{if(await chat.unblock(b.id))setBlockList(list=>list?.filter(x=>x.id!==b.id)||null);}finally{setBusy(false);}}}>해제</button></li>)}</ul>}</div>{chat.error&&<p className={s.error} role="alert">{chat.error}</p>}<DialogActions><Action disabled={chat.saving} onClick={()=>onSettingsClose?.()}>완료</Action></DialogActions></Dialog>}
  <Dialog open={!!deleting} onClose={()=>{if(!deletingBusy)setDeleting(null);}} title="메시지를 삭제할까요?"><p>삭제한 메시지는 대화방에서 사라지고 되돌릴 수 없어요.</p><DialogActions><Action variant="secondary" disabled={deletingBusy} onClick={()=>setDeleting(null)}>취소</Action><Action variant="danger" disabled={deletingBusy} onClick={()=>void remove()}>삭제</Action></DialogActions></Dialog>
  <Dialog open={!!reporting} onClose={()=>{if(!busy)setReporting(null);}} title={reported?'신고를 접수했어요':'메시지 신고'}>{reported?<p>운영팀이 확인한 뒤 운영정책에 따라 조치해요.</p>:<div className={s.reasons} role="radiogroup" aria-label="신고 사유">{CHAT_REPORT_REASONS.map(([value,label])=><label key={value}><input type="radio" name="chat-report-reason" value={value} checked={reason===value} onChange={()=>setReason(value)}/>{label}</label>)}</div>}{chat.error&&!reported&&<p className={s.error} role="alert">{chat.error}</p>}<DialogActions>{reported?<Action onClick={()=>setReporting(null)}>확인</Action>:<><Action variant="secondary" disabled={busy} onClick={()=>setReporting(null)}>취소</Action><Action variant="danger" disabled={busy||!reason} onClick={()=>void submitReport()}>신고하기</Action></>}</DialogActions></Dialog>
  <Dialog open={!!blocking} onClose={()=>{if(!busy)setBlocking(null);}} title={`${blocking?.nickname||''}님을 차단할까요?`}><p>이 작성자는 대화를 볼 수 있지만 더 이상 메시지를 보낼 수 없어요. 설정에서 해제할 수 있어요.</p><DialogActions><Action variant="secondary" disabled={busy} onClick={()=>setBlocking(null)}>취소</Action><Action variant="danger" disabled={busy} onClick={()=>void confirmBlock()}>차단</Action></DialogActions></Dialog>
 </section>;
}
export function ProfileQuestions({creatorId,name}:{creatorId:string;name:string}){return <CreatorRoom creatorId={creatorId} name={name}/>;}
export function StudioQuestionsPage({basePath}:{basePath:string}){const [settingsOpen,setSettingsOpen]=useState(false),[setupNeeded,setSetupNeeded]=useState(false);return <section className={s.page}><PageTitle back={<BackButton href={basePath} label="대시보드로 돌아가기"/>} action={<span className={s.settingsAnchor}><button type="button" className={s.settingsButton} aria-label="익명 채팅 설정" onClick={()=>setSettingsOpen(true)}><Icon name="settings"/>설정</button>{setupNeeded&&!settingsOpen&&<span className={s.settingsHint} role="status">여기서 사용설정을 켜세요</span>}</span>}>익명 채팅</PageTitle><CreatorRoom settingsOpen={settingsOpen} onSettingsOpen={()=>setSettingsOpen(true)} onSettingsClose={()=>setSettingsOpen(false)} onSetupChange={setSetupNeeded}/></section>;}
