'use client';
import {useState} from 'react';
import {Dialog} from '@/components/ui/Primitives';
import {ReplaySafePhoto} from './ReplaySafePhoto';
import type {ApiResult} from '@/types/crefans';
import type {AiPhotoEditInput,AiPhotoEditResult,StudioMedia} from '@/types/crefans-studio-management';
import s from './ai-photo-face-correction.module.css';
const prompt='참고 사진들은 여러 각도에서 찍은 같은 성인인 제 얼굴이에요. 모든 참고 사진의 얼굴 특징을 참고해 결과 사진의 얼굴만 제 얼굴과 더 닮도록 보정해 주세요. 결과 사진의 표정, 시선, 헤어스타일, 체형, 의상, 소품, 자세, 구도와 배경은 그대로 유지해 주세요.';
export function AiPhotoFaceCorrection({source,upload,edit,onDone,onClose}:{source:StudioMedia;upload:(file:File)=>Promise<ApiResult<StudioMedia>>;edit:(input:AiPhotoEditInput)=>Promise<ApiResult<AiPhotoEditResult>>;onDone:(result:AiPhotoEditResult)=>void;onClose:()=>void}){
 const [photos,setPhotos]=useState<StudioMedia[]>([]),[uploading,setUploading]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[agreed,setAgreed]=useState(false);
 const blocked=busy||uploading;
 async function add(files:File[]){if(blocked)return;const room=10-photos.length;if(!room)return;setUploading(true);setError(files.length>room?`최대 10장까지 등록할 수 있어요. 남은 ${room}장만 추가해요.`:'');const added:StudioMedia[]=[];try{for(const file of files.slice(0,room)){const r=await upload(file);if(!r.success){setError(r.errorMessage||'사진을 올리지 못했어요.');break;}added.push(r.data);}}catch{setError('사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.');}finally{setPhotos(previous=>[...previous,...added]);setUploading(false);}}
 async function correct(){if(blocked||!photos.length||!agreed)return;setBusy(true);setError('');try{const result=await edit({source,kind:'face',style:'photo',mode:'general',generationMethod:'standard',aspectRatio:'original',faceReferenceIds:photos.map(photo=>photo.id),prompt,consent:true});if(!result.success){setError(result.errorMessage||'얼굴을 보정하지 못했어요.');return;}if(!result.data.images.length){setError('보정한 사진을 받지 못했어요. 다시 확인해 주세요.');return;}onDone(result.data);}catch{setError('얼굴을 보정하지 못했어요. 잠시 후 다시 시도해 주세요.');}finally{setBusy(false);}}
 return <Dialog open title="내 얼굴이 잘 안나왔어요" onClose={()=>{if(!blocked)onClose();}} persistent>
  <div className={s.body} aria-busy={blocked}>
   <p className={s.lead}>내 얼굴처럼 안 나왔어요?</p><p>여러 각도에서 잘 나온 내 얼굴 이미지를 최대한 많이 넣어보세요. <strong>(최대 10장)</strong></p>
   <p className={s.note}>얼굴만 추가 보정해요. 지금 결과의 의상·자세·배경은 유지하도록 요청해요.</p>
   <div className={s.source}><ReplaySafePhoto src={source.url} alt="얼굴을 추가 보정할 결과 사진"/><span>보정할 결과</span></div>
   <div className={s.heading}><strong>내 얼굴 사진</strong><span>{photos.length}/10</span></div>
   <div className={s.photos}>{photos.map((photo,index)=><div key={photo.id}><ReplaySafePhoto src={photo.url} alt={`얼굴 참고 사진 ${index+1}`}/><button type="button" aria-label={`${index+1}번 얼굴 사진 삭제`} disabled={blocked} onClick={()=>setPhotos(items=>items.filter(item=>item.id!==photo.id))}>×</button></div>)}</div>
   <label className={s.upload} aria-disabled={blocked||photos.length===10}><input aria-label="내 얼굴 사진 추가" type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={blocked||photos.length===10} onChange={event=>{const files=Array.from(event.currentTarget.files||[]);event.currentTarget.value='';void add(files);}}/>{uploading?'사진을 올리고 있어요…':'+ 얼굴 사진 추가'}</label>
   <p className={s.note}>같은 사람의 정면·측면 등 다양한 각도를 넣어주세요. 사진 수가 많아도 닮은 정도가 보장되지는 않아요.</p>
   <label className={s.consent}><input type="checkbox" checked={agreed} disabled={blocked} onChange={event=>setAgreed(event.target.checked)}/>추가한 사진은 모두 성인인 제 얼굴이며 AI 편집에 사용하는 데 동의해요.</label>
   {error&&<p role="alert" className={s.error}>{error}</p>}
   {busy&&<p role="status">얼굴을 보정하고 있어요. 완료되면 새 결과를 보여드릴게요.</p>}
   <div className={s.actions}><button type="button" disabled={blocked} onClick={onClose}>취소</button><button type="button" disabled={blocked||!photos.length||!agreed} onClick={()=>void correct()}>{busy?'보정하는 중…':'얼굴 보정하기 · 이용권 1장'}</button></div>
  </div>
 </Dialog>;
}
