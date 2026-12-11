'use client';
import {useEffect,useId,useRef,useState,type CSSProperties} from 'react';
import {platformRequest} from '@/lib/api/platform';
import {createPhotoGameGate} from '@/lib/crefans/ai-photo-game-gate';
import {SignupOfferDialog} from '../SignupOfferDialog';
import {SignupTicketBanner} from './SignupTicketBanner';
import {trackVideoJob} from '../VideoJobNotice';
import {VideoWaitLayer} from './VideoWaitLayer';
import Icon from '../Icon';
import {servicePhotoLibrary} from '@/lib/api/photo-library';
import {Toast} from '@/components/ui/Toast';
import {useVideoDraft} from './useVideoDraft';
import {useMethodToast} from './useMethodToast';
import {AiPhotoPromptTools} from './AiPhotoPromptTools';
import type {PromptToolsModel} from '@/types/crefans-prompt-tools';
import {motions,qualities,renderClip,isLocalCamera} from './result-video';
import {Action,ActionLink} from '../ServiceUI';
import {Checkbox} from '@/components/ui/Choice';
import {GuestWatermarkOffer,GuestWatermarkOption,GUEST_WATERMARK_COPY} from './GuestWatermark';
import {useCurrentLoginHref,useCurrentSignupHref} from '../useCurrentLoginHref';
import {AiPhotoCategoryIcon} from './AiPhotoCategoryIcon';
import {DialogActions} from '@/components/ui/DialogActions';
import {Dialog,TextAreaField} from '@/components/ui/Primitives';
import {AI_PHOTO_PROMPT_MAX} from '@/lib/crefans/ai-photo';
import {designVariables} from '@/lib/design/tokens';
import photo from './ai-photo.module.css';
import s from './result-video.module.css';
// 2026-12-08: verified-portrait (BytePlus) callback hosts; access itself is the server's ai_video_grants check.
// Dev host comes from the build (NEXT_PUBLIC_DEV_HOST) so production bundles do not name it (보안점검 2026-12-11 10번).
const PORTRAIT_HOSTS=['crefans.com',process.env.NEXT_PUBLIC_DEV_HOST];

const presetCards=[{id:null,name:'원본 유지',category:'인물 동작',image:null} as const,...motions];

type VideoPrices=Record<480|720|1080,number>;
type VideoQuota={paidRemaining:number;videoPrices:VideoPrices};
function readPrices(data:VideoQuota):VideoPrices|null{
 return qualities.every(q=>Number.isSafeInteger(data.videoPrices?.[q.size])&&data.videoPrices[q.size]>0)?data.videoPrices:null;
}
export function ResultVideoStudio({source,sourceId,draftOwner,guest=false,onChangePhoto,promptTools,onAttach}:{onAttach?:(url:string,ext:string)=>Promise<void>;promptTools?:PromptToolsModel;source:string;sourceId?:string;draftOwner?:string;guest?:boolean;onChangePhoto?:()=>void}){
 const {draft,updateDraft,notice,setNotice}=useVideoDraft(draftOwner||(sourceId?'photo.'+sourceId:undefined));
 const {camera,prompt}=draft;
 const action=draft.action??undefined;
 const qualityHint=useMethodToast();
 const [size,setSize]=useState<typeof qualities[number]['size']>(720),[seconds,setSeconds]=useState(5);
 const [progress,setProgress]=useState<number|null>(null),[clip,setClip]=useState<{url:string;ext:string}|null>(null),[error,setError]=useState('');
 const [startingAuth,setStartingAuth]=useState(false),[checkingPortrait,setCheckingPortrait]=useState(false);
 const [verified,setVerified]=useState(false),[authLink,setAuthLink]=useState('');
 const loginHref=useCurrentLoginHref('/service');
 const readVerification=()=>platformRequest<{available:boolean;verified:boolean}>('/studio/ai-photo/video/portrait/available');
 useEffect(()=>{
  if(guest||!PORTRAIT_HOSTS.includes(location.hostname))return;
  let live=true;
  void readVerification().then(r=>{if(live&&r.success)setVerified(r.data.verified);});
  return ()=>{live=false;};
 },[guest]);
 useEffect(()=>{
  if(!authLink)return;
  let live=true,pending=false;
  async function check(){
   if(pending||document.hidden)return;
   pending=true;
   const r=await readVerification();
   pending=false;
   if(!live)return;
   if(r.success&&r.data.verified){
    setVerified(true);setAuthLink('');setConfirmPhoto(true);
   }
  }
  const timer=setInterval(()=>void check(),2000);
  window.addEventListener('focus',check);
  return ()=>{live=false;clearInterval(timer);window.removeEventListener('focus',check);};
 },[authLink]);
 async function makeVideo(){
  if(!sourceId){setConfirmPhoto(true);return;}
  if(localCamera){setConfirmPhoto(true);return;}
  if(guest){location.assign(loginHref);return;}
  if(startingAuth)return;
  setStartingAuth(true);
  try{
   const {storageKey}=await videoRequest();
   if(sessionStorage.getItem(storageKey)){void start(true);return;}
   const quota=await platformRequest<VideoQuota>('/studio/ai-photo/quota');
   const balance=quota.success?quota.data.paidRemaining:null;
   setPaid(balance);
   if(typeof balance!=='number'||!Number.isFinite(balance))throw Error('이용권 잔액을 확인할 수 없어요. 잠시 후 다시 시도해 주세요.');
   const latestPrices=quota.success?readPrices(quota.data):null;
   setPrices(latestPrices);
   if(!latestPrices)throw Error('영상 가격을 확인하지 못했어요. 잠시 후 다시 시도해 주세요.');
   if(balance<latestPrices[size])throw Error(`구매·구독 이용권이 ${latestPrices[size]-balance}장 더 필요해요. 현재 ${balance}장 보유 중이에요.`);
   if(!PORTRAIT_HOSTS.includes(location.hostname)){setConfirmPhoto(true);return;}
   const status=await readVerification();
   if(!status.success||!status.data.available)throw Error('얼굴 인증 상태를 확인할 수 없어요. 잠시 후 다시 시도해 주세요.');
   setVerified(status.data.verified);
   if(status.data.verified){setConfirmPhoto(true);return;}
   const r=await platformRequest<{url:string}>('/studio/ai-photo/video/portrait/start',{});
   if(!r.success)throw Error(r.errorMessage||'얼굴 인증을 시작하지 못했어요.');
   setAuthLink(r.data.url);
  }catch(e){setError(e instanceof Error?e.message:'얼굴 인증을 시작하지 못했어요.');setErrorOpen(true);}
  finally{setStartingAuth(false);}
 }
 const [average,setAverage]=useState<number|null>(null),[attaching,setAttaching]=useState(false);
 const attachLock=useRef(false);
 const [saving,setSaving]=useState(false),[saved,setSaved]=useState(false);
 const uploadId=useRef('');
 const resultHeading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{if(clip&&onAttach)resultHeading.current?.focus();},[clip,onAttach]);
 async function saveVideo(){
  if(!clip||saved||attachLock.current)return;
  attachLock.current=true;setSaving(true);
  try{
   let id=clip.url.match(/^\/api\/v1\/media\/([0-9a-f-]{36})\/file$/)?.[1]||uploadId.current;
   if(!id){
    if(!clip.url.startsWith('blob:'))throw Error('영상 파일을 확인할 수 없어요.');
    const blob=await (await fetch(clip.url)).blob();
    const upload=await servicePhotoLibrary.upload(new File([blob],'crefans-motion.'+clip.ext,{type:blob.type}));
    if(!upload.success)throw Error(upload.errorMessage);
    id=uploadId.current=upload.data.id;
   }
   const result=await servicePhotoLibrary.save({id,category:'video',title:resultTitle});
   if(!result.success)throw Error(result.errorMessage);
   setSaved(true);setNotice('영상을 내 보관함에 넣었어요.');
  }catch(e){setNotice(e instanceof Error&&e.message?e.message:'보관함에 저장하지 못했어요. 다시 시도해 주세요.');}
  finally{attachLock.current=false;setSaving(false);}
 }
 async function finish(){
  if(!clip||!onAttach||attachLock.current)return;
  attachLock.current=true;setAttaching(true);
  try{await onAttach(clip.url,clip.ext);}
  catch(e){setError(e instanceof Error?e.message:'영상을 첨부하지 못했어요.');setErrorOpen(true);}
  finally{attachLock.current=false;setAttaching(false);}
 }
 const [confirmPhoto,setConfirmPhoto]=useState(false);
 const [errorOpen,setErrorOpen]=useState(false);
 const [watermark,setWatermark]=useState(true);
 const [watermarkOffer,setWatermarkOffer]=useState(false);
 const signupHref=useCurrentSignupHref('/service');
 const panelId=useId();
 const categories=['인물 동작','카메라'] as const;
 const [category,setCategory]=useState<typeof categories[number]>('인물 동작');
 const gameGate=useRef(createPhotoGameGate());
 const [accepted,setAccepted]=useState(false),[playWhileWaiting,setPlayWhileWaiting]=useState(false);
 const [videoReady,setVideoReady]=useState(false);
 const job=useRef<AbortController|null>(null);
 useEffect(()=>()=>{job.current?.abort();gameGate.current.cancel();},[]);
 useEffect(()=>()=>{if(clip?.url.startsWith('blob:'))URL.revokeObjectURL(clip.url);},[clip]);
 function reset(){setClip(null);setError('');setSaved(false);uploadId.current='';}
 const localCamera=isLocalCamera(camera)&&!action&&!prompt.trim();
 const [prices,setPrices]=useState<VideoPrices|null>(null);
 const costAt=(resolution:typeof size)=>localCamera?0:prices?.[resolution];
 const ticketCost=costAt(size);
 async function videoRequest(){
    const verifiedPortrait=PORTRAIT_HOSTS.includes(location.hostname)&&!guest;
    const settings={sourceId,...(verifiedPortrait?{verifiedPortrait:true}:{}),action,camera,prompt:prompt.trim(),size,seconds,watermark:guest||watermark};
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(settings)));
    const storageKey='crefans.video.'+Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
    return {verifiedPortrait,settings,storageKey};
 }
 async function start(resumeOnly=false){
  if(job.current)return;
  const controller=new AbortController();job.current=controller;gameGate.current.cancel();setVideoReady(false);setAccepted(false);setPlayWhileWaiting(false);reset();setProgress(0);
  try{
   if(sourceId&&!localCamera){
    const path=(guest?'/guest':'/studio')+'/ai-photo/video';
    const {verifiedPortrait,settings,storageKey}=await videoRequest();
    let pending=sessionStorage.getItem(storageKey);
    if(!pending&&resumeOnly){setConfirmPhoto(true);return;}
    if(!pending){
     if(verifiedPortrait){
      setCheckingPortrait(true);
      let ready=false;
      for(let i=0;i<60;i++){
       if(controller.signal.aborted)return;
       const r=await platformRequest<{ready:boolean}>(path+'/portrait/prepare',{sourceId});
       if(!r.success)throw Error(r.errorMessage||'인증을 확인하지 못했어요.');
       if(r.data.ready){ready=true;break;}
       await new Promise(resolve=>setTimeout(resolve,4000));
      }
      setCheckingPortrait(false);
      if(!ready)throw Error('사진을 확인 중이에요. 잠시 후 다시 시도해 주세요.');
      if(controller.signal.aborted)return;
     }
     const requestKey=storageKey+'.request';
     const clientJobId=sessionStorage.getItem(requestKey)||crypto.randomUUID();
     sessionStorage.setItem(requestKey,clientJobId);
     const submitted=await platformRequest<{job:string;averageSeconds?:number|null}>(path,{...settings,selfPhotoConfirmed:true,clientJobId,confirmedUnits:ticketCost});
     if(!submitted.success)throw Error(submitted.errorMessage||'영상 요청에 실패했어요.');
     setAverage(submitted.data.averageSeconds??null);pending=submitted.data.job;sessionStorage.setItem(storageKey,pending);
    }
    trackVideoJob(pending);
    if(controller.signal.aborted)return;
    setAccepted(true);setNotice('영상을 만들고 있어요. 완성되면 알려드릴게요.');
    for(let i=0;i<180;i++){
     if(controller.signal.aborted)return;
     const check=await platformRequest<{status:string;url?:string}>(path+'?job='+encodeURIComponent(pending));
     if(controller.signal.aborted)return;
     if(!check.success){if(check.errorCode==='VIDEO_NOT_FOUND'){sessionStorage.removeItem(storageKey);sessionStorage.removeItem(storageKey+'.request');}throw Error(check.errorMessage||'영상 상태를 확인하지 못했어요.');}
     if(check.data.status==='done'&&check.data.url){
      setVideoReady(true);await gameGate.current.wait();
      if(controller.signal.aborted)return;
      setClip({url:check.data.url,ext:'mp4'});sessionStorage.removeItem(storageKey);sessionStorage.removeItem(storageKey+'.request');return;
     }
     if(check.data.status==='failed'){sessionStorage.removeItem(storageKey);sessionStorage.removeItem(storageKey+'.request');throw Error('영상 생성이 끝나지 않았어요. 다른 사진으로 시도해 주세요.');}
     await new Promise(resolve=>setTimeout(resolve,4000));
    }
    throw Error('아직 영상을 만들고 있어요. 같은 설정으로 다시 눌러 진행 상태를 확인해 주세요.');
   }
   if(!localCamera)return;
   const blob=await renderClip(source,camera,size,seconds,controller.signal,setProgress,guest||watermark);
   if(!controller.signal.aborted)setClip({url:URL.createObjectURL(blob),ext:blob.type.includes('mp4')?'mp4':'webm'});
  }catch(e){if(!controller.signal.aborted){setError(e instanceof Error&&e.message?e.message:'영상을 만들지 못했어요.');setErrorOpen(true);}}
  finally{if(!controller.signal.aborted)setProgress(null);job.current=null;setCheckingPortrait(false);}
 }
 const busy=progress!==null;
 const [signupOpen,setSignupOpen]=useState(false);
 const [paid,setPaid]=useState<number|null|undefined>(undefined);
 useEffect(()=>{
  if(guest||busy||confirmPhoto)return;
  let live=true,latest=0;
  async function refresh(){
   const request=++latest;
   const res=await platformRequest<VideoQuota>('/studio/ai-photo/quota');
   if(live&&request===latest){setPaid(res.success?res.data.paidRemaining:null);setPrices(res.success?readPrices(res.data):null); }
  }
  void refresh();window.addEventListener('focus',refresh);
  return ()=>{live=false;window.removeEventListener('focus',refresh);};
 },[guest,busy,confirmPhoto]);
 const keepFraming=camera==='fixed'||camera==='original';
 const resultTitle=(motions.find(m=>m.id===(action||camera))?.name||'AI 영상')+' · '+seconds+'초 · '+size+'p';
 const resultMode=!!clip&&!!onAttach;
 const waveDemo=!sourceId&&action==='wave'&&keepFraming&&!prompt.trim();
 return <div className={s.studio+' '+photo.videoControls} style={designVariables as CSSProperties}><Toast message={notice} onClose={()=>setNotice('')}/><div className={photo.previewFrame}>
  {waveDemo?<video className={photo.preview} controls playsInline preload="metadata" poster="/brand/ai-photo/pose-mascot/pose-01-v1.webp" src="/illustrations/landing/ai-photo/seedance-wave.mp4" aria-label="Seedance 2.5 마스코트 손 흔들기 예시"/>:clip?<video className={photo.preview} controls playsInline src={clip.url} aria-label="완성된 프리셋 영상"/>:<img className={photo.preview} src={source} alt="시작 사진"/>}
  {!clip&&!waveDemo&&<span className={s.film}>{busy?'영상 만드는 중':'시작 사진'}</span>}
 </div>{resultMode?<div className={s.resultSummary}><h2 ref={resultHeading} tabIndex={-1}>영상이 완성됐어요</h2><p>{resultTitle}</p></div>:<div className={s.settings}>
 <div className={photo.tabs} role="tablist" aria-label="움직임 카테고리">{categories.map((name,index)=><button key={name} type="button" role="tab" id={panelId+index} aria-selected={category===name} aria-controls={panelId} tabIndex={category===name?0:-1} disabled={busy} onClick={()=>setCategory(name)} onKeyDown={event=>{
  const next=event.key==='Home'?0:event.key==='End'?1:['ArrowLeft','ArrowRight'].includes(event.key)?1-index:null;
  if(next===null)return;
  event.preventDefault();setCategory(categories[next]);event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus();
 }}>
 <AiPhotoCategoryIcon kind={index===0?'pose':'camera'}/><span>{name}</span></button>)}</div>
 <div id={panelId} role="tabpanel" aria-labelledby={panelId+categories.indexOf(category)} className={photo.photoPresetGrid}>{presetCards.filter(m=>m.category===category).map(m=>{
  const selected=m.category==='인물 동작'?draft.action===m.id:camera===m.id;
  return <button className={photo.preset} type="button" key={m.id??'original-action'} disabled={busy} aria-pressed={selected} onClick={()=>{reset();if(m.category==='인물 동작')updateDraft({action:selected?null:m.id});else updateDraft({camera:selected?'original':m.id});}}>
   <img src={m.image??source} alt=""/><span className={photo.presetCaption}>{m.name}</span><span className={photo.presetCheck} aria-hidden="true">{selected?'✓':''}</span></button>;
 })}</div>
 {sourceId&&!action&&keepFraming&&!prompt.trim()&&<p className={s.note}>영상에 넣을 동작이나 카메라 움직임을 고르거나, 프롬프트를 입력해 주세요.</p>}
 {action==='turn'&&<p className={s.note}>한 바퀴 턴은 발끝까지 보이는 전신 사진을 추천해요.</p>}
 {camera==='detail'&&<p className={s.note}>디테일 확대는 소품이나 의상 장식이 잘 보이는 사진을 추천해요.</p>}
 {!waveDemo&&<div className={photo.posePosture+' '+s.optionRow} role="group" aria-label="영상 길이">{[4,5,8].map(n=><button type="button" key={n} disabled={busy} aria-pressed={seconds===n} onClick={()=>{reset();setSeconds(n);}}>{n}초</button>)}</div>}
 {sourceId&&<AiPhotoPromptTools translationOnly value={prompt} onChange={value=>{reset();updateDraft({prompt:value});}} model={promptTools} member={!guest} signupHref={signupHref} disabled={busy} renderPrompt={controls=><div className={photo.promptBrand}><TextAreaField label="커스텀 프롬프트" labelAction={controls} tooltip="움직일 사람과 동작의 속도, 카메라 방향을 구체적으로 적어 보세요." rows={3} showCount maxLength={AI_PHOTO_PROMPT_MAX} value={prompt} onChange={event=>{reset();updateDraft({prompt:event.target.value});}} placeholder="오른쪽 사람만 천천히 손을 흔들고, 카메라는 조금씩 가까워지게 해줘" disabled={busy}/></div>}/>}
 <p className={s.note}>{waveDemo?'Seedance 2.5로 만든 5초 손 흔들기 영상이에요.':localCamera?'카메라 움직임은 기기에서 무료로 만들어요.':sourceId?'선택한 사진을 Seedance에 보내 무음 영상을 만들어요.':'샘플에서는 카메라 움직임을 미리 볼 수 있어요. 내 사진을 올리면 인물 동작도 만들 수 있어요.'}</p>
 {sourceId&&(guest?<GuestWatermarkOption disabled={busy} onTryClear={()=>setWatermarkOffer(true)}/>:<div className={photo.watermarkOption}><Checkbox label={GUEST_WATERMARK_COPY.label} checked={watermark} disabled={busy} onChange={value=>{reset();setWatermark(value);}}/></div>)}
 {!busy&&!clip&&sourceId&&!guest&&!localCamera&&!verified&&<p className={s.note}>얼굴 인증 화면에 표시되는 ‘좋아하는일해야지’는 크레팬스의 상호예요.</p>}
 </div>}<div className={photo.footer+' '+s.footer}>
 {!clip&&!waveDemo&&<div role="radiogroup" aria-label="영상 화질" className={photo.methodChoices+' '+s.optionRow}>{qualities.map(q=><label key={q.size}>
 <input type="radio" name={panelId+'-quality'} checked={size===q.size} disabled={busy} onClick={()=>qualityHint.show(q.size+'p '+q.label+'로 영상을 만들어요.')} onChange={()=>{reset();setSize(q.size);}}/>
 <span><strong>{q.size}p</strong><small>{costAt(q.size)===undefined?'가격 확인 중':costAt(q.size)+'장'}</small></span></label>)}</div>}
 {qualityHint.toast}
 {busy&&accepted&&<div className={s.resultActions}><ActionLink href="/service/feed">피드 둘러보기</ActionLink><Action type="button" variant="secondary" onClick={()=>setPlayWhileWaiting(true)}>기다리며 게임하기</Action></div>}
 {busy&&(!accepted||playWhileWaiting)&&<VideoWaitLayer onLeave={accepted?()=>{gameGate.current.cancel();setPlayWhileWaiting(false);}:undefined} arcade={!!sourceId&&!localCamera} ready={videoReady} onActive={gameGate.current.setActive} onView={gameGate.current.cancel} source={source} average={localCamera?null:average} phase={checkingPortrait?'본인 인증과 사진을 확인하고 있어요':localCamera?'카메라 움직임을 담고 있어요':'사진을 영상으로 만들고 있어요'}/>}
 {resultMode&&<div className={s.resultActions}>
  <Action type="button" disabled={attaching||saving} onClick={()=>void finish()}><Icon name="check"/>{attaching?'첨부 중…':'이 영상 확정'}</Action>
  <div><Action type="button" variant="secondary" disabled={attaching||saving} onClick={()=>{reset();setNotice('');}}><Icon name="refresh"/>또 만들기</Action>
  <Action type="button" variant="secondary" disabled={attaching||saving||saved} onClick={()=>void saveVideo()}><Icon name={saved?'check':'folder'}/>{saving?'저장 중…':saved?'보관함에 저장됨':'보관함에 넣기'}</Action></div>
 </div>}
 {busy?<div className={s.status} role="status">{checkingPortrait?'본인 인증과 사진 일치를 확인하고 있어요…':!localCamera?'AI가 영상을 만들고 있어요…':'영상 만드는 중 · '+progress+'%'}<progress max={100} value={!localCamera?undefined:progress}/></div>:resultMode?null:clip?<ActionLink href={clip.url} target={!localCamera?'_blank':undefined} rel="noreferrer" download={!localCamera?undefined:'crefans-motion.'+clip.ext}>{!localCamera?'원본 영상 열기':'영상 저장하기 ↓'}</ActionLink>:!sourceId&&!localCamera?<ActionLink href="/service/landing-ai-image-generation">내 사진으로 체험하기</ActionLink>:<Action type="button" className={photo.createWithQuota} disabled={startingAuth||(!action&&keepFraming&&!prompt.trim())} onClick={()=>void makeVideo()}><span className={photo.createLabel}>{startingAuth?'인증 확인 중…':'영상 만들기'}</span><span className={photo.createQuota}>{guest?'0장 보유':paid===undefined?'잔액 확인 중':paid===null?'잔액 확인 불가':paid+'장 보유'}</span></Action>}
 {!busy&&!clip&&!guest&&paid!=null&&ticketCost!==undefined&&ticketCost>paid&&sourceId&&<p className={photo.methodShortage}>구매·구독 이용권이 {ticketCost-paid}장 더 필요해요.</p>}
 {guest&&!busy&&<SignupTicketBanner video onClick={()=>setSignupOpen(true)}/>}
 <Dialog open={!!authLink} title="얼굴 인증을 완료해 주세요" className={`${s.consentDialog} ${s.authDialog}`} illustration={<img src="/brand/video-presets/consent-selfie-v1.webp" alt="" width={840} height={280}/>} onClose={()=>setAuthLink('')}>
  <div className={s.consentBody}>
   <p>BytePlus에서 얼굴 인증을 마치고 돌아오면 영상 만들기를 이어갈 수 있어요.</p>
   <p className={s.authMerchant}>인증 화면의 ‘좋아하는일해야지’는 크레팬스의 상호예요.</p>
   {authLink&&<ActionLink href={authLink} target="_blank" rel="noreferrer">인증 창 열기</ActionLink>}
  </div>
 </Dialog>
 </div>{guest&&<SignupOfferDialog open={signupOpen} onClose={()=>setSignupOpen(false)} title="회원가입하면 AI 사진 매일 10장" art="/illustrations/try/guest-ticket-v1.webp" signupHref={signupHref}>무료 이용권은 AI 사진에 쓸 수 있어요. AI 영상은 구매·구독 이용권으로 만들어요.</SignupOfferDialog>}<Dialog open={confirmPhoto} onClose={()=>setConfirmPhoto(false)} title="영상을 만들까요?" className={s.reviewDialog}>
  <div className={s.reviewSource}>
   <img src={source} alt="영상에 사용할 시작 사진"/>
   <div><strong>{[motions.find(m=>m.id===action)?.name,motions.find(m=>m.id===camera)?.name].filter(Boolean).join(' · ')}</strong>
    <small>{seconds}초 · {size}p · {localCamera?'무료':ticketCost===undefined?'가격 확인 중':`이용권 ${ticketCost}장 사용`}</small></div>
  </div>
  {prompt.trim()&&<details className={s.reviewPrompt}><summary><img src="/brand/crefans-mark.svg" alt="" width={16} height={16}/>커스텀 프롬프트 보기<Icon name="chevron"/></summary><div>{prompt.trim()}</div></details>}
  {sourceId&&<p className={s.reviewNote}>내 사진을 영상으로 만드는 데 동의해요.</p>}
  <DialogActions className={s.reviewActions}><Action type="button" variant="secondary" onClick={()=>setConfirmPhoto(false)}>다시 선택</Action><Action type="button" disabled={ticketCost===undefined} onClick={()=>{setConfirmPhoto(false);void start();}}>{sourceId?'동의하고 만들기':'영상 만들기'}</Action></DialogActions>
 </Dialog><Dialog open={errorOpen} onClose={()=>setErrorOpen(false)} title="영상 생성 안내">
  <p>{error}</p>
  <DialogActions>{onChangePhoto&&<Action type="button" variant="secondary" onClick={()=>{setErrorOpen(false);onChangePhoto();}}>다른 사진 선택</Action>}<Action type="button" onClick={()=>setErrorOpen(false)}>확인</Action></DialogActions>
 </Dialog>{guest&&<GuestWatermarkOffer video open={watermarkOffer} onClose={()=>setWatermarkOffer(false)} signupHref={signupHref}/>}</div>;
}
