'use client';
import {useEffect,useRef,useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import cta from './standard-face-cta.module.css';
import {StandardFaceBadge} from './StandardFaceBadge';
import {ReplaySafePhoto} from './ReplaySafePhoto';
import type {PhotoAsset,PhotoLibraryModel,FaceProfile,StandardFace} from '@/types/crefans-photo-library';
import s from './ai-photo-face-profile.module.css';
const angles=['정면','왼쪽 45°','오른쪽 45°','왼쪽 옆모습','오른쪽 옆모습'];
const date=(v:string|null)=>v?new Date(v).toLocaleString('ko-KR',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
// A reopened generator waits for the same request before reading the current profile.
const pendingGeneration=new WeakMap<PhotoLibraryModel,Promise<unknown>>();
const releaseAfterMs=60000;
export function AiPhotoFaceProfile({model,onClose,onSaved}:{model:PhotoLibraryModel;onClose:()=>void;onSaved:()=>void}){
 const [photos,setPhotos]=useState<(PhotoAsset|null)[]>(Array(5).fill(null)),[profile,setProfile]=useState<FaceProfile|null>(null),[loading,setLoading]=useState(true),[loaded,setLoaded]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[agreed,setAgreed]=useState(false),[notice,setNotice]=useState('');
 const [choosing,setChoosing]=useState(false),[candidates,setCandidates]=useState<PhotoAsset[]>([]),[hasMore,setHasMore]=useState(false),[page,setPage]=useState(0),[listing,setListing]=useState(false);
 const [historyOpen,setHistoryOpen]=useState(false),[history,setHistory]=useState<StandardFace[]>([]),[selected,setSelected]=useState(''),[deleting,setDeleting]=useState<StandardFace|null>(null),[preview,setPreview]=useState<PhotoAsset|null>(null),[previewFailed,setPreviewFailed]=useState(false);
 const [started,setStarted]=useState<number|null>(null),[elapsed,setElapsed]=useState(0),[minimized,setMinimized]=useState(false);
 const [balance,setBalance]=useState<number|null>(null),[balanceFailed,setBalanceFailed]=useState(false),[balanceRevision,setBalanceRevision]=useState(0);
 const generating=started!==null;
 useEffect(()=>{
  let active=true;
  setBalance(null);setBalanceFailed(false);
  if(!generating){
   void Promise.resolve(pendingGeneration.get(model)).catch(()=>{}).then(()=>model.faceProfile!.quota()).then(result=>{
    if(!active)return;
    if(result.success&&Number.isFinite(result.data.remaining))setBalance(result.data.remaining);
    else setBalanceFailed(true);
   }).catch(()=>{if(active)setBalanceFailed(true);});
  }
  return()=>{active=false;};
 },[model,generating,balanceRevision]);
 const insufficient=balance!==null&&balance<1;
 const mounted=useRef(false);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
 useEffect(()=>{
  if(started===null||minimized)return;
  function update(){
   const ms=Date.now()-started!;
   setElapsed(Math.floor(ms/1000));
   if(ms>=releaseAfterMs)setMinimized(true);
  }
  const timer=setInterval(update,500);
  return()=>clearInterval(timer);
 },[started,minimized]);
 const count=photos.filter(Boolean).length;
 const blocked=loading||busy;
 function accept(value:FaceProfile){setProfile(value);const slots:(PhotoAsset|null)[]=Array(5).fill(null);value.items.slice(0,5).forEach((photo,i)=>{slots[value.slotIndices?.[i]??i]=photo;});setPhotos(slots);setAgreed(!!value.items.length);setLoaded(true);}
 useEffect(()=>{let live=true;void Promise.resolve(pendingGeneration.get(model)).catch(()=>{}).then(()=>model.faceProfile!.get()).then(r=>{if(!live)return;if(r.success)accept(r.data);else setError(r.errorMessage||'얼굴 사진을 불러오지 못했어요.');},()=>{if(live)setError('얼굴 사진을 불러오지 못했어요.');}).finally(()=>{if(live)setLoading(false);});return()=>{live=false;};},[model]);
 async function listFaces(next=0){if(listing||blocked||!loaded)return;setChoosing(true);setListing(true);setError('');try{const r=await model.list({q:'',category:'face',page:next});if(!r.success){setError(r.errorMessage||'보관함을 불러오지 못했어요.');return;}const items=r.data.items.filter((item):item is PhotoAsset=>item.type==='image'&&item.category==='face');setCandidates(previous=>next?[...previous,...items.filter(item=>!previous.some(old=>old.id===item.id))]:items);setHasMore(r.data.hasMore);setPage(next);}catch{setError('보관함을 불러오지 못했어요.');}finally{setListing(false);}}
 async function add(files:File[],slot:number){if(blocked||!loaded)return;const room=5-count;if(room<=0)return;setBusy(true);setError('');setNotice('');const added:PhotoAsset[]=[];try{for(const file of files.slice(0,room)){const uploaded=await model.upload(file);if(!uploaded.success)throw Error(uploaded.errorMessage||'사진을 올리지 못했어요.');const saved=await model.save({id:uploaded.data.id,title:`내 얼굴 ${count+added.length+1}`,category:'face'});if(!saved.success)throw Error(saved.errorMessage||'사진을 보관하지 못했어요.');if(saved.data.type!=='image')throw Error('사진만 등록할 수 있어요.');added.push(saved.data);}}catch(e){setError(e instanceof Error?e.message:'사진을 보관하지 못했어요.');}finally{setPhotos(old=>{const next=[...old];added.forEach((photo,i)=>{next[i===0?slot:next.indexOf(null)]=photo;});return next;});if(added.length)setAgreed(false);setBusy(false);}}
 async function generate(){
  if(blocked||insufficient||!loaded||!agreed||!count||pendingGeneration.has(model))return;
  setElapsed(0);setMinimized(false);setStarted(Date.now());setBusy(true);setError('');setNotice('');
  try{
   const request=model.faceProfile!.generate({ids:photos.flatMap(p=>p?[p.id]:[]),slotIndices:photos.flatMap((p,i)=>p?[i]:[]),consent:true});
   pendingGeneration.set(model,request);
   const result=await request;
   if(!result.success){if(mounted.current)setError(result.errorMessage||'표준 얼굴을 만들지 못했어요.');return;}
   onSaved();
   if(!mounted.current)return;
   const fresh=await model.faceProfile!.get();
   if(!mounted.current)return;
   if(fresh.success){accept(fresh.data);setNotice('표준 얼굴을 생성했어요.');}
   else setError('생성은 완료됐지만 얼굴을 불러오지 못했어요. 다시 열어 확인해 주세요.');
  }catch{if(mounted.current)setError('생성 결과 확인이 지연되고 있어요. 다시 열어 확인해 주세요.');}
  finally{pendingGeneration.delete(model);if(mounted.current){setStarted(null);setBusy(false);setBalanceRevision(n=>n+1);}}
 }
 async function openHistory(){setHistoryOpen(true);setBusy(true);setError('');try{const r=await model.faceProfile!.history();if(r.success){setHistory(r.data.items);setSelected(profile?.standard?.id||'');}else setError(r.errorMessage||'이력을 불러오지 못했어요.');}catch{setError('이력을 불러오지 못했어요.');}finally{setBusy(false);}}
 async function apply(){if(!selected||blocked)return;setBusy(true);setError('');try{const r=await model.faceProfile!.apply(selected);if(r.success){accept(r.data);setHistoryOpen(false);setNotice('선택한 표준 얼굴을 적용했어요.');onSaved();}else setError(r.errorMessage||'적용하지 못했어요.');}catch{setError('적용하지 못했어요.');}finally{setBusy(false);}}
 async function deleteHistory(){if(!deleting||blocked)return;setBusy(true);setError('');try{const r=await model.faceProfile!.remove(deleting.id);if(!r.success){setError(r.errorMessage||'이력을 삭제하지 못했어요.');return;}if(r.data.wasActive)accept(r.data.profile);else setProfile(r.data.profile);setHistory(old=>old.filter(face=>face.id!==deleting.id));if(selected===deleting.id)setSelected(r.data.profile.standard?.id||'');setDeleting(null);setNotice(r.data.wasActive?'이력을 삭제하고 표준 얼굴 적용을 해제했어요.':'이력을 삭제했어요. 보관함 사진은 유지돼요.');onSaved();}catch{setError('이력을 삭제하지 못했어요.');}finally{setBusy(false);}}
 async function clear(){if(blocked)return;setBusy(true);setError('');try{const r=await model.faceProfile!.save({ids:[],consent:false});if(r.success){accept(r.data);setNotice('적용을 해제했어요. 사진과 변경 이력은 보관함에 남아요.');onSaved();}else setError(r.errorMessage||'해제하지 못했어요.');}catch{setError('해제하지 못했어요.');}finally{setBusy(false);}}
 return <><Dialog open title={historyOpen?'표준 얼굴 변경 이력':'내 얼굴 등록'} onClose={()=>{if(!busy||started!==null){if(historyOpen)setHistoryOpen(false);else onClose();}}} persistent fullscreenOnMobile className={s.generatorDialog}>
 <div className={`${s.body} ${s.generatorBody}`} aria-busy={blocked}>{((started!==null&&minimized)||(loading&&pendingGeneration.has(model)))&&<p role="status">표준 얼굴을 만들고 있어요. 창을 닫고 나중에 보관함에서 확인할 수 있어요.</p>}{historyOpen?<><div className={s.history}>{history.map(face=><div className={s.historyEntry} key={face.id}><button type="button" className={s.historyCard} aria-pressed={selected===face.id} disabled={blocked} onClick={()=>setSelected(face.id)}><span className={s.historyPortrait}><ReplaySafePhoto src={face.url} alt="이전 표준 얼굴"/><StandardFaceBadge/></span><span>{profile?.standard?.id===face.id&&<em>현재 적용 중</em>}<strong>{date(face.createdAt)}</strong><small>등록 사진 {face.sourceCount}장</small></span><span className={s.radio}>{selected===face.id?'✓':''}</span></button><button type="button" className={s.deleteHistory} aria-label={`${date(face.createdAt)} 이력에서 삭제`} disabled={blocked} onClick={()=>{setError('');setDeleting(face);}}>이력에서 삭제</button></div>)}</div>{!busy&&!history.length&&<p className={s.note}>아직 생성한 표준 얼굴이 없어요.</p>}<div className={s.actions}><button type="button" disabled={blocked||!selected} onClick={()=>void apply()}>이 얼굴 적용하기</button></div></>:<>
 <div className={s.standard}>{profile?.standard?<button type="button" className={s.faceFrame} aria-label="표준 얼굴 전체보기" disabled={blocked} onClick={()=>{setPreviewFailed(false);setPreview(profile.standard!);}}><ReplaySafePhoto src={profile.standard.url} alt="적용 중인 표준 얼굴"/><StandardFaceBadge/></button>:<div className={s.emptyFace}><img src="/images/face-profile/angle-0-v1.webp" alt=""/></div>}<strong>{profile?.standard?'적용 중인 표준 얼굴':'표준 얼굴을 생성해 주세요'}</strong><div className={s.updated}>{profile?.savedAt&&<span>마지막 업데이트 {date(profile.savedAt)}</span>}<button type="button" disabled={blocked} onClick={()=>void openHistory()}>변경 이력 보기 ›</button></div></div>
 <div className={s.heading}><strong>내 얼굴 사진</strong><span>{count} / 5</span></div>{loading&&<p role="status">불러오고 있어요…</p>}
 <div className={s.photos}>{angles.map((label,index)=><div className={s.slot} key={label}>{photos[index]?<div className={s.photo}><ReplaySafePhoto src={photos[index]!.url} alt={`${label} 등록 사진`}/>{photos[index]!.standardFace&&<StandardFaceBadge/>}<button type="button" aria-label={`${index+1}번 사진 등록에서 제외`} disabled={blocked} onClick={()=>{setPhotos(old=>old.map((p,i)=>i===index?null:p));setNotice('');}}>×</button></div>:<label className={s.upload}><img src={`/images/face-profile/angle-${index}-v1.webp`} alt=""/><span>＋</span><input aria-label={`${label} 사진 추가`} type="file" accept="image/jpeg,image/png,image/webp" disabled={blocked||!loaded} onChange={event=>{const files=Array.from(event.currentTarget.files||[]);event.currentTarget.value='';void add(files.slice(0,1),index);}}/></label>}<small>{label}</small></div>)}</div>
 <button type="button" className={s.pickExisting} disabled={blocked||!loaded||listing} onClick={()=>void listFaces()}>보관함 얼굴 사진 선택 <span>›</span></button>
 {choosing&&<div className={s.existing}><div className={s.choices}>{candidates.map(photo=>{const selected=photos.some(item=>item?.id===photo.id);return <button key={photo.id} type="button" aria-label={`${photo.title} 등록에 선택`} aria-pressed={selected} disabled={blocked||(!selected&&count>=5)} onClick={()=>{setPhotos(previous=>selected?previous.map(item=>item?.id===photo.id?null:item):previous.map((item,i)=>i===previous.indexOf(null)?photo:item));if(!selected)setAgreed(false);}}><ReplaySafePhoto src={photo.url} alt=""/>{photo.standardFace&&<StandardFaceBadge/>}{selected&&<span>선택됨</span>}</button>;})}</div>{listing?<p role="status">불러오고 있어요…</p>:!candidates.length&&<p className={s.note}>얼굴 사진이 없어요.</p>}{hasMore&&<button type="button" disabled={listing||blocked} onClick={()=>void listFaces(page+1)}>더 보기</button>}</div>}
 <div className={s.cautions}><strong>유의사항</strong><label className={s.consent}><input type="checkbox" checked={agreed} disabled={blocked} onChange={event=>setAgreed(event.target.checked)}/>성인인 내 얼굴 사진의 AI 사용에 동의해요.</label><p>표준 얼굴 생성 시 이용권 1장이 사용돼요.<br/>별도 모델 훈련 없이 생성한 얼굴을 사진 편집에 사용해요.<br/>생성 및 보정할 때 적용 여부를 선택할 수 있어요.</p></div>
 <div className={s.actions}><button type="button" className={`${cta.button} ${s.generateWithCost}`} disabled={blocked||insufficient||!loaded||!count||!agreed} onClick={()=>void generate()}><span className={s.generationLabel}><span>{generating?'표준 얼굴 생성 중':'표준 얼굴 생성하기'}</span><small>AI 이용권 1장 사용</small></span><span className={s.ticketBalance}>{generating?'잔액 갱신 중':balance!==null?`남은 ${balance}장`:balanceFailed?'잔액 조회 실패':'잔액 확인 중'}</span></button></div>{profile?.standard&&<button type="button" className={s.clear} disabled={blocked} onClick={()=>void clear()}>적용 해제</button>}
 </>}{error&&<p role="alert" className={s.error}>{error}</p>}{notice&&<p role="status">{notice}</p>}</div></Dialog>{started!==null&&!minimized&&<Dialog open title="표준 얼굴 생성 중" persistent onClose={()=>setMinimized(true)}>
  <div className={s.generationWait}>
   <div className={s.faceOrbit} aria-hidden="true"><img src="/images/face-profile/standard-face-icon-v1.webp" alt=""/></div>
   <strong role="status">{elapsed<39?'표준 얼굴을 만들고 있어요':'예상보다 조금 더 걸리고 있어요'}</strong>
   <p>보통 약 39초 걸려요. <span role="timer">{elapsed}초 경과</span></p>
   <button type="button" onClick={()=>setMinimized(true)}>기다리는 화면 접기</button>
  </div></Dialog>}<Dialog open={!!deleting} title="표준 얼굴 이력 삭제" persistent onClose={()=>{if(!busy)setDeleting(null);}}><div className={s.body}><p>이 표준 얼굴을 이력에서 삭제할까요?</p><p className={s.note}>보관함 사진은 삭제되지 않아요.{deleting?.id===profile?.standard?.id&&' 현재 표준 얼굴 적용도 함께 해제돼요.'}</p><>{error&&<p role="alert" className={s.error}>{error}</p>}</><div className={s.deleteActions}><button type="button" disabled={blocked} onClick={()=>setDeleting(null)}>취소</button><button type="button" disabled={blocked} onClick={()=>void deleteHistory()}>삭제하기</button></div></div></Dialog><Dialog open={!!preview} title="표준 얼굴 전체보기" onClose={()=>setPreview(null)} wide fullscreenOnMobile>{preview&&<div className={s.fullPreview}>{previewFailed?<p role="alert">표준 얼굴을 불러오지 못했어요. 닫고 다시 열어 주세요.</p>:<><ReplaySafePhoto src={preview.url} alt="표준 얼굴 전체보기" onError={()=>setPreviewFailed(true)}/><StandardFaceBadge/></>}</div>}</Dialog></>;
}
