'use client';
import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {designVariables} from '@/lib/design/tokens';
import {createPortal} from 'react-dom';
import Image from 'next/image';
import {Dialog,Field,TextAreaField} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {DelayedSpinner} from '@/components/ui/DelayedSpinner';
import {Action} from '../ServiceUI';
import {GuestWatermarkOffer} from './GuestWatermark';
import type {PromptLanguage,PromptToolsModel,SavedPrompt} from '@/types/crefans-prompt-tools';
import s from './prompt-tools.module.css';

const languages:{value:PromptLanguage;label:string;flag:string}[]=[{value:'ja',label:'일본어',flag:'/flags/jp.svg'},{value:'zh',label:'중국어',flag:'/flags/cn.svg'},{value:'en',label:'영어',flag:'/flags/us.svg'},{value:'ko',label:'한국어',flag:'/flags/kr.svg'}];
type Draft={id?:string;title:string;prompt:string};
type Props={translationOnly?:boolean;value:string;onChange:(value:string)=>void;model?:PromptToolsModel;member:boolean;signupHref:string;disabled?:boolean;renderPrompt?:(controls:ReactNode)=>ReactNode};
export function AiPhotoPromptTools({value,onChange,model,member,signupHref,disabled=false,renderPrompt,translationOnly=false}:Props){
 const [requestedLanguage,setRequestedLanguage]=useState<PromptLanguage|null>(null);
 const [original,setOriginal]=useState<{source:string;translated:string}|null>(null);
 useEffect(()=>{if(!value)setOriginal(null);},[value]);
 const [portal,setPortal]=useState<HTMLElement|null>(null);
 const [translating,setTranslating]=useState<PromptLanguage|null>(null),[notice,setNotice]=useState(''),[error,setError]=useState('');
 const [open,setOpen]=useState(false),[offer,setOffer]=useState(false),[items,setItems]=useState<SavedPrompt[]>([]),[loading,setLoading]=useState(false),[query,setQuery]=useState('');
 const [draft,setDraft]=useState<Draft|null>(null),[confirm,setConfirm]=useState<SavedPrompt|null>(null),[removeItem,setRemoveItem]=useState<SavedPrompt|null>(null),[saving,setSaving]=useState(false);
 const latest=useRef({value,revision:0});if(latest.current.value!==value)latest.current={value,revision:latest.current.revision+1};
 const alive=useRef(true),translation=useRef(0),translationPending=useRef(false),inFlight=useRef(false),listSequence=useRef(0);
 useEffect(()=>{alive.current=true;if(typeof document!=='undefined')setPortal(document.body);return()=>{alive.current=false;translation.current++;listSequence.current++;};},[]);
 useEffect(()=>{if(disabled){setRequestedLanguage(null);translation.current++;translationPending.current=false;setTranslating(null);}},[disabled]);
 useEffect(()=>{
  if(!open||!member||!model?.library)return;
  const sequence=++listSequence.current;let live=true;setLoading(true);setError('');
  void model.library.list().then(result=>{if(!live||sequence!==listSequence.current)return;if(result.success)setItems(result.data.items);else setError(result.errorMessage||'프롬프트를 불러오지 못했어요.');}).catch(()=>{if(live)setError('프롬프트를 불러오지 못했어요. 다시 열어 주세요.');}).finally(()=>{if(live&&sequence===listSequence.current)setLoading(false);});
  return()=>{live=false;listSequence.current++;};
 },[open,member,model]);
 async function translate(language:PromptLanguage){
  if(translationPending.current||disabled||!value.trim()||!model)return;
  translationPending.current=true;
  const request=++translation.current,source=value,revision=latest.current.revision,base=original?.translated===source?original.source:source;setTranslating(language);setError('');setNotice('');
  try{
   const result=await model.translate({prompt:source,language});
   if(!alive.current||request!==translation.current)return;
   if(latest.current.revision!==revision||latest.current.value!==source){setNotice('문장을 수정해서 번역 결과를 적용하지 않았어요.');return;}
   if(!result.success){setError(result.errorMessage||'변환하지 못했어요. 원문은 그대로 두었어요.');return;}
   if(!result.data.prompt.trim()||result.data.prompt.length>2000){setError('변환 결과가 너무 길거나 비어 있어 원문을 유지했어요.');return;}
   setOriginal({source:base,translated:result.data.prompt});onChange(result.data.prompt);setNotice(`${languages.find(item=>item.value===language)!.label}로 변경했어요.`);
  }catch{if(alive.current&&request===translation.current)setError('변환하지 못했어요. 원문은 그대로 두었어요.');}
  finally{if(alive.current&&request===translation.current){translationPending.current=false;setTranslating(null);}}
 }
 function restore(){if(disabled||!original)return;translation.current++;translationPending.current=false;setTranslating(null);onChange(original.source);setOriginal(null);setError('');setNotice('번역 전 문장으로 되돌렸어요.');}
 function showLibrary(){setError('');if(!member){setOffer(true);return;}if(!model?.library){setError('프롬프트 보관함을 불러올 수 없어요.');return;}setQuery('');setOpen(true);}
 function apply(item:SavedPrompt){if(value.trim()&&value!==item.prompt){setConfirm(item);return;}onChange(item.prompt);setOpen(false);setNotice('보관한 프롬프트를 불러왔어요.');}
 async function save(){
  if(inFlight.current||!model?.library||!draft?.title.trim()||!draft.prompt.trim())return;
  inFlight.current=true;setSaving(true);setError('');
  try{const result=await model.library.save({...draft,title:draft.title.trim(),prompt:draft.prompt.trim()});if(!result.success){setError(result.errorMessage||'보관하지 못했어요.');return;}setItems(previous=>[result.data.item,...previous.filter(item=>item.id!==result.data.item.id)]);setDraft(null);setNotice('프롬프트를 보관했어요.');}
  catch{setError('보관하지 못했어요. 입력한 내용은 그대로 두었어요.');}finally{inFlight.current=false;setSaving(false);}
 }
 async function remove(){
  if(inFlight.current||!model?.library||!removeItem)return;inFlight.current=true;setSaving(true);setError('');
  try{const result=await model.library.remove(removeItem.id);if(!result.success){setError(result.errorMessage||'삭제하지 못했어요.');return;}setItems(previous=>previous.filter(item=>item.id!==removeItem.id));setRemoveItem(null);setNotice('프롬프트를 삭제했어요.');}
  catch{setError('삭제하지 못했어요. 다시 시도해 주세요.');}finally{inFlight.current=false;setSaving(false);}
 }
 const filtered=items.filter(item=>`${item.title}\n${item.prompt}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
 const languageControls=<div className={s.languages} role="group" aria-label="프롬프트 언어 변환"><button type="button" disabled={disabled||!original||value===original.source} onClick={restore}>원본</button>{languages.map(language=><button type="button" key={language.value} disabled={disabled||!!translating||!value.trim()||!model} aria-busy={translating===language.value||undefined} onClick={()=>setRequestedLanguage(language.value)}><Image src={language.flag} alt="" aria-hidden="true" width={20} height={15} className={s.flag} unoptimized/>{language.label}</button>)}</div>;
 return <div className={`${s.tools} ${renderPrompt?s.withPrompt:''}`}>
  {renderPrompt?renderPrompt(languageControls):languageControls}
  <small className={s.note}>언어를 바꿀 때 문장이 외부 AI에 전달돼요. 개인정보는 넣지 마세요.</small>
  {!translationOnly&&<button type="button" className={s.library} disabled={disabled} onClick={showLibrary}><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 7V4h7l2 3h9v13H3Z"/><path d="M8 12h8M8 16h6"/></svg>자주 쓰는 프롬프트<span aria-hidden="true">›</span></button>}
  {!open&&error&&<p role="alert">{error}</p>}{!open&&notice&&<p role="status">{notice}</p>}
  {portal&&createPortal(<div style={designVariables as CSSProperties}><GuestWatermarkOffer feature="prompts" open={offer} onClose={()=>setOffer(false)} signupHref={signupHref}/>
  <Dialog open={!!requestedLanguage} title="언어 변경" onClose={()=>setRequestedLanguage(null)}><div className={s.body}><p>현재 입력한 내용을 {languages.find(item=>item.value===requestedLanguage)?.label}로 변경하시겠어요?</p><p>‘원본’을 누르면 번역 전 문장으로 돌아갈 수 있어요.</p><DialogActions><Action type="button" variant="secondary" onClick={()=>setRequestedLanguage(null)}>취소</Action><Action type="button" onClick={()=>{if(requestedLanguage){const language=requestedLanguage;setRequestedLanguage(null);void translate(language);}}}>변경하기</Action></DialogActions></div></Dialog>
  <Dialog open={open} title="자주 쓰는 프롬프트" persistent onClose={()=>{if(!inFlight.current){setOpen(false);setDraft(null);setConfirm(null);setRemoveItem(null);setError('');}}}>
   <div className={s.body}>
    {draft?<form className={s.body} onSubmit={event=>{event.preventDefault();event.stopPropagation();void save();}} aria-busy={saving}>
     <Field label="프롬프트 이름" value={draft.title} maxLength={60} required disabled={saving} onChange={event=>setDraft({...draft,title:event.target.value})}/>
     <TextAreaField label="보관할 프롬프트" value={draft.prompt} rows={5} maxLength={2000} showCount required disabled={saving} onChange={event=>setDraft({...draft,prompt:event.target.value})}/>
     {error&&<p role="alert">{error}</p>}<DialogActions><Action type="button" variant="secondary" disabled={saving} onClick={()=>{setDraft(null);setError('');}}>취소</Action><Action type="button" onClick={()=>void save()} disabled={saving||!draft.title.trim()||!draft.prompt.trim()}>{saving?'보관 중…':'보관하기'}</Action></DialogActions>
    </form>:<>
     <div className={s.heading}><p>내가 보관한 문장을 다시 불러와 사용하세요.</p><Action type="button" disabled={loading||saving} onClick={()=>{setError('');setDraft({title:'',prompt:value});}}>프롬프트 추가</Action></div>
     <Field label="프롬프트 검색" type="search" value={query} maxLength={60} onChange={event=>setQuery(event.target.value)}/>
     {loading&&<DelayedSpinner/>}{!loading&&!error&&!filtered.length&&<p className={s.empty}>{query?'검색 결과가 없어요.':'아직 보관한 프롬프트가 없어요.'}</p>}
     <ul className={s.list}>{filtered.map(item=><li key={item.id}><div className={s.pick}><strong>{item.title}</strong><span>{item.prompt}</span></div><div className={s.itemActions}><button type="button" disabled={saving||loading} aria-label={`${item.title} 수정`} onClick={()=>{setError('');setDraft(item);}}>수정</button><button type="button" disabled={saving||loading} aria-label={`${item.title} 삭제`} onClick={()=>{setError('');setRemoveItem(item);}}>삭제</button><button type="button" className={s.load} disabled={saving||loading} aria-label={`${item.title} 불러오기`} onClick={()=>apply(item)}>불러오기</button></div></li>)}</ul>
     {error&&<p role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}
    </>}
   </div>
  </Dialog>
  <Dialog open={!!confirm} title="프롬프트 불러오기" onClose={()=>setConfirm(null)}><div className={s.body}><p>지금 작성한 문장을 보관한 프롬프트로 바꿀까요?</p><p className={s.preview}>{confirm?.prompt}</p><DialogActions><Action type="button" variant="secondary" onClick={()=>setConfirm(null)}>취소</Action><Action type="button" onClick={()=>{if(confirm)onChange(confirm.prompt);setConfirm(null);setOpen(false);setNotice('보관한 프롬프트를 불러왔어요.');}}>문장 바꾸기</Action></DialogActions></div></Dialog>
  <Dialog open={!!removeItem} title="프롬프트 삭제" persistent onClose={()=>{if(!inFlight.current)setRemoveItem(null);}}><div className={s.body}><p>‘{removeItem?.title}’ 프롬프트를 삭제할까요?</p>{error&&<p role="alert">{error}</p>}<DialogActions><Action type="button" variant="secondary" disabled={saving} onClick={()=>setRemoveItem(null)}>취소</Action><Action type="button" variant="danger" disabled={saving} onClick={()=>void remove()}>{saving?'삭제 중…':'삭제'}</Action></DialogActions></div></Dialog></div>,portal)}
 </div>;
}
