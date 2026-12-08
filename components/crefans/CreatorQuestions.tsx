'use client';
// 2026-12-08 user request (익명 질문함): anyone, signed in or not, sends a creator an anonymous question from the profile; the creator
// answers in the studio and only answered questions appear on the profile (NGL/Peing-style). The server stores nothing about the asker.
import {useCallback,useEffect,useState,type FormEvent} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {displayTime} from '@/lib/crefans/display-time';
import {Dialog,TextAreaField} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action,Empty,PageTitle} from './ServiceUI';
import {BackButton} from './BackButton';
import s from './creator-questions.module.css';

export type CreatorQuestion={id:string;body:string;answer:string|null;answeredAt:string|null;createdAt:string};
type Page={items:CreatorQuestion[];nextCursor:string|null;pending?:number};
export const QUESTION_MAX=300,ANSWER_MAX=1000;

function useQuestionPages(path:string){
 const [items,setItems]=useState<CreatorQuestion[]>([]),[next,setNext]=useState<string|null>(null),[pending,setPending]=useState(0),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const load=useCallback(async(cursor?:string)=>{setLoading(true);setError('');const join=path.includes('?')?'&':'?';const r=await platformRequest<Page>(cursor?`${path}${join}cursor=${encodeURIComponent(cursor)}`:path);setLoading(false);if(!r.success||!r.data){setError(r.errorMessage||'질문을 불러오지 못했어요.');return;}const page=r.data;setItems(prev=>cursor?[...prev,...page.items]:page.items);setNext(page.nextCursor);setPending(page.pending??0);},[path]);
 useEffect(()=>{void load();},[load]);
 return {items,setItems,next,pending,setPending,loading,error,load};
}

function Answered({item}:{item:CreatorQuestion}){
 return <article className={s.card}><p className={s.question}>{item.body}</p>{item.answer&&<p className={s.answer}>{item.answer}</p>}<small className={s.time}>{displayTime(item.answeredAt||item.createdAt)}</small></article>;
}

export function ProfileQuestions({creatorId,name}:{creatorId:string;name:string}){
 const list=useQuestionPages(`/creators/${encodeURIComponent(creatorId)}/questions`);
 const [body,setBody]=useState(''),[sending,setSending]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState('');
 async function send(event:FormEvent){event.preventDefault();if(sending)return;const text=body.trim();if(!text){setError('질문을 입력해 주세요.');return;}setSending(true);setError('');setMessage('');const r=await platformRequest<{ok:boolean}>(`/creators/${encodeURIComponent(creatorId)}/questions`,{body:text});setSending(false);if(r.success){setBody('');setMessage('질문을 보냈어요. 답변이 달리면 여기에 공개돼요.');}else setError(r.errorMessage||'질문을 보내지 못했어요.');}
 return <section className={s.profile} aria-labelledby="profile-questions">
  <form className={s.ask} onSubmit={send}>
   <h2 id="profile-questions">{name}님에게 익명으로 질문하기</h2>
   <TextAreaField label="질문" value={body} maxLength={QUESTION_MAX} showCount rows={3} placeholder="궁금한 것을 물어보세요" onChange={event=>setBody(event.target.value)} disabled={sending}/>
   <p className={s.hint}>누가 보냈는지 크리에이터에게 알려지지 않아요. 답변한 질문만 공개돼요.</p>
   {error&&<p className={s.error} role="alert">{error}</p>}{message&&<p className={s.sent} role="status">{message}</p>}
   <Action type="submit" disabled={sending||!body.trim()}>익명으로 보내기</Action>
  </form>
  {list.error?<p className={s.error} role="alert">{list.error}</p>:list.items.length?<div className={s.list}>{list.items.map(item=><Answered key={item.id} item={item}/>)}</div>:!list.loading&&<Empty title="아직 답변한 질문이 없어요" illustration={false}/>}
  {list.next&&<Action variant="secondary" disabled={list.loading} onClick={()=>void list.load(list.next!)}>더 보기</Action>}
 </section>;
}

export function StudioQuestionsPage({basePath}:{basePath:string}){
 const [tab,setTab]=useState<'pending'|'answered'>('pending');
 const list=useQuestionPages(`/studio/questions?status=${tab}`);
 const [drafts,setDrafts]=useState<Record<string,string>>({}),[busy,setBusy]=useState(''),[error,setError]=useState(''),[deleting,setDeleting]=useState<CreatorQuestion|null>(null);
 async function answer(event:FormEvent,item:CreatorQuestion){event.preventDefault();if(busy)return;const text=(drafts[item.id]??item.answer??'').trim();if(!text){setError('답변을 입력해 주세요.');return;}setBusy(item.id);setError('');const r=await platformRequest<CreatorQuestion>(`/studio/questions/${item.id}/answer`,{answer:text});setBusy('');if(!r.success||!r.data){setError(r.errorMessage||'답변을 저장하지 못했어요.');return;}if(tab==='pending'){list.setItems(prev=>prev.filter(q=>q.id!==item.id));list.setPending(n=>Math.max(0,n-1));}else list.setItems(prev=>prev.map(q=>q.id===item.id?r.data!:q));setDrafts(({[item.id]:_,...rest})=>rest);}
 async function remove(){if(!deleting||busy)return;const item=deleting;setBusy(item.id);setError('');const r=await platformRequest<{ok:boolean}>(`/studio/questions/${item.id}`,undefined,'DELETE');setBusy('');setDeleting(null);if(!r.success){setError(r.errorMessage||'질문을 삭제하지 못했어요.');return;}list.setItems(prev=>prev.filter(q=>q.id!==item.id));if(!item.answeredAt)list.setPending(n=>Math.max(0,n-1));}
 return <section className={s.page}>
  <PageTitle back={<BackButton href={basePath} label="대시보드로 돌아가기"/>}>익명 질문</PageTitle>
  <p className={s.description}>프로필에서 받은 익명 질문이에요. 답변하면 프로필 &lsquo;질문&rsquo; 탭에 질문과 함께 공개돼요.</p>
  <div className={s.tabs} aria-label="질문 상태">{([['pending',`답변 전${list.pending&&tab==='pending'?` ${list.pending}`:''}`],['answered','답변함']] as const).map(([value,label])=><button type="button" key={value} aria-pressed={tab===value} onClick={()=>{setTab(value);setError('');}}>{label}</button>)}</div>
  {(error||list.error)&&<p className={s.error} role="alert">{error||list.error}</p>}
  {list.items.length?<div className={s.list}>{list.items.map(item=><form className={s.card} key={item.id} onSubmit={event=>void answer(event,item)}>
   <p className={s.question}>{item.body}</p><small className={s.time}>{displayTime(item.createdAt)}</small>
   <TextAreaField label="답변" value={drafts[item.id]??item.answer??''} maxLength={ANSWER_MAX} showCount rows={3} onChange={event=>setDrafts(prev=>({...prev,[item.id]:event.target.value}))} disabled={busy===item.id}/>
   <div className={s.actions}><Action type="button" variant="secondary" disabled={busy===item.id} onClick={()=>setDeleting(item)}>삭제</Action><Action type="submit" disabled={busy===item.id}>{item.answeredAt?'답변 수정':'답변하고 공개'}</Action></div>
  </form>)}</div>:!list.loading&&<Empty title={tab==='pending'?'새 질문이 없어요':'답변한 질문이 없어요'} description={tab==='pending'?'프로필의 질문 탭에서 누구나 익명으로 질문할 수 있어요.':undefined} illustration={false}/>}
  {list.next&&<Action variant="secondary" disabled={list.loading} onClick={()=>void list.load(list.next!)}>더 보기</Action>}
  <Dialog open={!!deleting} onClose={()=>setDeleting(null)} title="질문을 삭제할까요?"><p>삭제한 질문은 질문함과 프로필에서 사라지고 되돌릴 수 없어요.</p><DialogActions><Action variant="secondary" onClick={()=>setDeleting(null)}>취소</Action><Action variant="danger" disabled={!!busy} onClick={()=>void remove()}>삭제</Action></DialogActions></Dialog>
 </section>;
}
