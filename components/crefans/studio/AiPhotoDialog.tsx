"use client";
import {writeSignupEdit,editMedia,type SignupEdit} from '@/lib/crefans/signup-photo-edit';
import {useMethodToast} from './useMethodToast';
import {ReplaySafePhoto} from './ReplaySafePhoto';
import {aiPhotoGroupIsNew} from '@/lib/crefans/ai-photo-new';
import {useAiPhotoNewExpiry} from '@/components/crefans/studio/useAiPhotoNewExpiry';
import {guestPresetAccess} from '@/lib/crefans/preset-access';
import {AiPhotoPromptTools} from './AiPhotoPromptTools';
import type {PromptToolsModel} from '@/types/crefans-prompt-tools';
import {AiPhotoSaveToLibrary} from './AiPhotoSaveToLibrary';
import {AiPhotoLibrary} from './AiPhotoLibrary';
import type {PhotoAsset,PhotoLibraryModel} from '@/types/crefans-photo-library';
import {PHOTO_LIBRARY_REFERENCE_MAX,photoAssetKind,photoAssetLabel} from '@/lib/crefans/photo-library';
import {AiPhotoCrop,AiPhotoRatioPresets} from './AiPhotoCrop';
import type {AiPhotoRatio} from '@/lib/crefans/ai-photo-crop';
import type {AiPhotoCropInput,ShareReport,AiPhotoFunnelStep,AiPhotoBlockReason} from '@/types/crefans-studio-management';
import {ShopPage} from './ShopPage';
import type {ShopModel} from '@/types/crefans-shop';
import {useEffect,useId,useRef,useState} from 'react';
import {fetchImageBlob} from '@/lib/browser/media-file';
import {takeAiPhotoHandoff} from '@/lib/crefans/ai-photo-handoff';
import {aiPhotoCostumeAvailable,aiPhotoCostumeAppearance,aiPhotoCostumes,cosplayCostumes,aiPhotoCostumeCategories,aiPhotoCostumeRequest,franchiseCostumeNotice,isFranchiseCostume,type AiPhotoCostumeCategory} from '@/lib/crefans/ai-photo-costumes';
import {aiPhotoSortByUsage} from '@/lib/crefans/ai-photo-popularity';
import {aiPhotoOutfitByPrompt,type AiPhotoOutfitPart} from '@/lib/crefans/ai-photo-outfits';
import {useCostumeLicenseOptions} from '@/lib/crefans/use-costume-license-options';
import {SelectField} from '@/components/ui/SelectField';
import {AiPresetPager} from './AiPresetPager';
import {shareTitleForPresets,inheritedSharePresets} from '@/lib/crefans/shared-result';
import {rememberEntrySource} from '@/lib/api/funnel';
import {platformRequest} from '@/lib/api/platform';
import {AiResultShare,friendShareBubble} from './AiResultShare';
import {createPhotoGameGate} from '@/lib/crefans/ai-photo-game-gate';
import {AiArcadeResults,type AiArcadeSummary} from './AiArcadeResults';
import {AiRewardExpiry,rewardValidUntil} from './AiRewardExpiry';
import {AiPhotoWaiting} from './AiPhotoWaiting';
import {CoupangFeedBanner} from '../CoupangFeedBanner';
import {AiPhotoReview,defaultReviewDraft,type AiReviewDraft} from './AiPhotoReview';
import {AiBodyAdjustments} from './AiBodyAdjustments';
import {AiPhotoWardrobe,CostumeGender} from './AiPhotoWardrobe';
import {CostumeLicenseAlert} from './CostumeLicenseAlert';
import Icon from '../Icon';
import type {ApiResult} from '@/types/crefans';
import type {AiHeartInput,AiHeartResult,AiTimingAttempts,AiPhotoEditInput,AiPhotoEditResult,AiPhotoKind,AiPhotoTicketResult,AiReviewInput,AiReviewModel,AiReviewReward,StudioMedia} from '@/types/crefans-studio-management';
import {SignupTicketBanner} from './SignupTicketBanner';
import {SignupOfferDialog} from '../SignupOfferDialog';
import {AiResultViewer,PhotoZoomButton} from './AiResultViewer';
import {CostumeShopCard} from './CostumeShopCard';
import Image from 'next/image';
import {Dialog,TextAreaField} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {aiPhotoSelectionLabels,type AiPhotoCaptionContext} from '@/lib/crefans/ai-photo-labels';
import {hairColor,hairColorPages} from '@/lib/crefans/ai-photo-hair';
import {AI_PHOTO_BODY_OPEN,AI_PHOTO_DEFAULT_METHOD,AI_PHOTO_PROMPT_MAX,aiPhotoGenerationMethods,aiPhotoKinds,aiPhotoProblem,aiPhotoPresetText,aiPhotoBodyControls,updateAiPhotoBodySelection,buildAiPhotoPrompt,type AiPhotoPresetSelection,type AiPhotoPromptPart,AI_PHOTO_OWN_BACKGROUND_PROMPT} from '@/lib/crefans/ai-photo';
import {Action,ActionLink} from '../ServiceUI';
import {useCurrentSignupHref} from '../useCurrentLoginHref';
import {aiPhotoBackgroundId,aiPhotoBackgrounds} from '@/lib/crefans/ai-photo-backgrounds';
import {useLowSuccessBackgroundIds} from '@/features/service/useLowSuccessBackgroundIds';
import {aiPhotoPresetLocation,AI_PHOTO_KEEP_ORIGINAL,aiPhotoMultiSelectKinds,aiPhotoPresetIsNew,aiPhotoMakeupGender,aiPhotoPresetMatches,aiPhotoPresetPage,aiPhotoPresetImage,aiPhotoPresetTitle,type AiPhotoPosePosture,type AiPhotoBackgroundCategory} from '@/lib/crefans/ai-photo-presets';
import {ResultVideoStudio} from './ResultVideoStudio';
import {AiPhotoCoordi} from './AiPhotoCoordi';
import {coordiSets} from '@/lib/crefans/ai-photo-coordi';
import {AiPhotoCategoryIcon} from './AiPhotoCategoryIcon';
import {PromptLayout,promptPrimary} from '../PromptLayout';
import {AiPhotoMask,buildAiMask,type MaskStroke} from './AiPhotoMask';
import s from './ai-photo.module.css';
import {AiPhotoDone,AI_PHOTO_TAP_LOCK_MS} from './AiPhotoDone';
import {costumeShopLink} from '@/lib/crefans/costume-shop-links';
import {GuestWatermarkOffer,GuestWatermarkOption} from './GuestWatermark';

const PUBLISH_OFFER_DELAY_MS=2000;
// 2026-11-21 user decision: guests earn 0.5 credit for 30 hearts, at most 3 a day (server guest-policy).
const GUEST_HEART_NOTE='하트 30개를 모으면 체험 이용권 0.5장을 드려요 (하루 최대 3장)';
type Props={resumeEdit?:SignupEdit;videoDraftOwner?:string;onAttachVideo?:(url:string,ext:string)=>Promise<void>;promptTools?:PromptToolsModel;/** 2026-11-23 user decision: signed-out trial — the photo the visitor just uploaded; it becomes the edit target once it is in images. */preferSourceId?:string;/** 2026-11-22: signed-out trial — opening the Coupang costume link pays 3 credits once a day; true when paid now. */shopReward?:{claim:()=>Promise<boolean>};shareReward?:{refresh:()=>Promise<void>};publishReward?:{credits:number;onWrite:()=>void};/** Signed-out trial: local game only; no balance or reward conversion. */noHearts?:boolean;/** 2026-11-19: share-button report and funnel steps, supplied by the page model. */onShareReport?:(report:ShareReport)=>void;onTrack?:(step:AiPhotoFunnelStep,props:{mode:string;kind?:string;reason?:AiPhotoBlockReason})=>void;library?:PhotoLibraryModel;onCrop?:(input:AiPhotoCropInput)=>Promise<ApiResult<StudioMedia>>;onHeartGame?:(input:AiHeartInput)=>Promise<ApiResult<AiHeartResult>>;/** 2026-11-21: review instead of the game on a repeat generation. */onReview?:AiReviewModel;shop?:ShopModel;shopBasePath?:string;open:boolean;onClose:()=>void;images:StudioMedia[];quota:{hearts?:number;rewardRemaining?:number;rewardExpiries?:{expiresAt:string;amount:number;orLater:boolean}[];paidExpiries?:{expiresAt:string;amount:number;orLater:boolean}[];rewardValidDays?:number|null;paidRemaining?:number;remaining:number;limit:number;typicalSeconds?:number|null;resetTickets?:{count:number;nextExpiresAt:string|null}};room:number;
 onUseTicket?:()=>Promise<ApiResult<AiPhotoTicketResult>>;
 onEdit:(input:AiPhotoEditInput)=>Promise<ApiResult<AiPhotoEditResult>>;/** 2026-11-20: upload a place photo to use as the background ('내 사진'). */onUploadBackground?:(file:File)=>Promise<ApiResult<StudioMedia>>;onAdd:(images:StudioMedia[],context?:AiPhotoCaptionContext,replaceSourceIds?:string[])=>void};

const buildPrompt=(presets:AiPhotoPromptPart[],custom:string,gender:'original'|'female'|'male')=>buildAiPhotoPrompt(aiPhotoCostumeRequest(presets).presets,custom,gender);



// Temporarily hidden at user request; keep the mask editor for later reactivation.
const OUTFIT_DETAIL_ENABLED=false;

// 'HH:00' in KST of the next o'clock, when the guests' hourly trial window opens again (server windows are KST o'clock).
const nextKstHour=(now=Date.now())=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',hourCycle:'h23'}).format(new Date((Math.floor(now/3600000)+1)*3600000)).replace(/\D/g,'').padStart(2,'0')+':00';
export function AiPhotoDialog({resumeEdit,videoDraftOwner,onAttachVideo,promptTools,preferSourceId,onUploadBackground,library,onCrop,onHeartGame,onReview,open,onClose,images,quota,room,onEdit,onAdd,onUseTicket,onShareReport,onTrack,shop,shopBasePath='/service/studio',noHearts=false,publishReward,shareReward,shopReward}:Props){
 const lowSuccessBackgrounds=useLowSuccessBackgroundIds();
 useAiPhotoNewExpiry();
 const [libraryOpen,setLibraryOpen]=useState(false),[libraryAssets,setLibraryAssets]=useState<PhotoAsset[]>([]);
 const sourceOrigins=useRef(new Map<string,string>());
 // 2026-11-22 user request: presets used for each result, so editing that result tags those cards '이전 결과' (selection stays 원본 유지).
 const [useFaceProfile,setUseFaceProfile]=useState(false),[faceStatus,setFaceStatus]=useState<'loading'|'ready'|'empty'|'error'>('loading'),[showFaceHint,setShowFaceHint]=useState(false);

 const resultPresets=useRef(new Map<string,AiPhotoPresetSelection[]>());
 const resultSharePresets=useRef(new Map<string,string[]>());
 const [sourceId,setSourceId]=useState(images[0]?.id||''),[kind,setKind]=useState<AiPhotoKind>('outfit');
 const [selectedPresets,setSelectedPresets]=useState<AiPhotoPresetSelection[]>([]),[customPrompt,setCustomPrompt]=useState('');
 const [bodySelection,setBodySelection]=useState<Record<string,number>>({});
 const [targetGender,setTargetGender]=useState<'original'|'female'|'male'>('original');
 const [aspectRatio,setAspectRatio]=useState<AiPhotoRatio>('original'),[cropItem,setCropItem]=useState<StudioMedia|null>(null);
 const [saveItem,setSaveItem]=useState<StudioMedia|null>(null),[savedResults,setSavedResults]=useState<ReadonlySet<string>>(new Set()),[saveSignup,setSaveSignup]=useState(false);
 const [shareItem,setShareItem]=useState<StudioMedia|null>(null),[shareRewardOpen,setShareRewardOpen]=useState(false),[shopRewardOpen,setShopRewardOpen]=useState(false),photoFiles=useRef(new Map<string,Promise<File>>());
 const sharedResultTitle=shareTitleForPresets(shareItem?(resultSharePresets.current.get(shareItem.id)||shareItem.aiSharePresets||[]):[]);
 const captionContext=useRef<AiPhotoCaptionContext>({labels:[],prompt:''});
 // 2026-11-14 user decision: results are shared through the system share sheet as PNG files converted in the browser.
 // Files are prepared ahead so the share call stays inside the tap's user activation (iOS Safari rejects late calls).
 function photoFile(item:StudioMedia){let file=photoFiles.current.get(item.id);if(!file){file=(async()=>{const blob=await fetchImageBlob(item.url);if(!blob.type.startsWith('image/'))throw new Error('image');return new File([await toPng(blob)],'crefans-ai-photo.png',{type:'image/png'});})();photoFiles.current.set(item.id,file);file.catch(()=>photoFiles.current.delete(item.id));}return file;}
 const [shopOpen,setShopOpen]=useState(false);
 const [method,setMethod]=useState<(typeof aiPhotoGenerationMethods)[number]>(AI_PHOTO_DEFAULT_METHOD);
 // 2026-11-23 user request: on phones the method hint is hidden, so picking a method flashes it in the middle of the screen (2.2s: 1s was too short to read).
 const methodHint=useMethodToast();
 const [genderChosen,setGenderChosen]=useState(false);
 const libraryPresets=libraryAssets.map(item=>({kind:photoAssetKind(item.category),prompt:`참고 사진의 ${photoAssetLabel(item.category)} 적용`}));
 const prompt=buildPrompt([...selectedPresets,...libraryPresets],customPrompt,targetGender)||(useFaceProfile?'표준 얼굴의 얼굴 특징을 적용하고 요청하지 않은 부분은 유지해줘.':'')||(aspectRatio!=='original'?'Preserve the subject and appearance; adapt the composition to the requested image dimensions.':'');
 const editKinds=Array.from(new Set([...selectedPresets.map(item=>item.kind),...libraryAssets.map(item=>photoAssetKind(item.category)),...(useFaceProfile?['face' as const]:[]),...(customPrompt.trim()?[kind]:[])]));
 function changeGender(value:'original'|'female'|'male'){if(buildPrompt(selectedPresets,customPrompt,value).length>AI_PHOTO_PROMPT_MAX){setError('선택한 프리셋과 커스텀 프롬프트가 너무 길어요. 내용을 줄여 주세요.');return;}if(value!=='female'){setBodySelection({});if(kind==='body')changeKind('outfit');}setTargetGender(value);setGenderChosen(true);setPresetPages({});setSelectedPresets(previous=>previous.filter(item=>(item.kind!=='outfit'||aiPhotoCostumeAvailable(aiPhotoCostumes.find(costume=>aiPhotoPresetText(costume.prompt)===item.prompt)||{id:''},value))&&(item.kind!=='body'||value==='female')&&(item.kind!=='makeup'||value==='original'||aiPhotoMakeupGender(item.prompt)===value)&&(value==='original'||aiPhotoOutfitByPrompt(item.prompt)?.gender!==(value==='male'?'female':'male'))));setError('');}
 const [workingSources,setWorkingSources]=useState<StudioMedia[]>([]);
 const sources=[...images,...workingSources.filter(item=>!images.some(original=>original.id===item.id))],hasOutfit=editKinds.includes('outfit');
 const [cosplayOpen,setCosplayOpen]=useState(true);
 const [coordiTab,setCoordiTab]=useState(false);
 const activeTab=kind==='outfit'&&!cosplayOpen&&coordiTab?'coordi':kind;
 function chooseTab(value:AiPhotoKind|'coordi'){
  setCoordiTab(value==='coordi');
  changeKind(value==='coordi'?'outfit':value);
 }
 const [detailedOutfit,setDetailedOutfit]=useState(false);
 const requiresMask=OUTFIT_DETAIL_ENABLED&&hasOutfit&&detailedOutfit;
 const [presetQuery,setPresetQuery]=useState('');
 const [backgroundCategory,setBackgroundCategory]=useState<AiPhotoBackgroundCategory>('indoor');
 const [ownBackgroundTab,setOwnBackgroundTab]=useState(false),[ownBackground,setOwnBackground]=useState<StudioMedia|null>(null),[uploadedBackgrounds,setUploadedBackgrounds]=useState<StudioMedia[]>([]),[backgroundUploading,setBackgroundUploading]=useState(false);
 const [posePosture,setPosePosture]=useState<AiPhotoPosePosture>('sitting');
 const [colorPage,setColorPage]=useState(0);
 function stepColorPage(delta:number){setColorPage(page=>(page+delta+hairColorPages.length)%hairColorPages.length);}
 const [outfitPart,setOutfitPart]=useState<AiPhotoOutfitPart>('top');
 const lockedOutfit=(items:{kind:string;prompt:string}[])=>items.some(item=>item.kind==='outfit'&&costumeLocked(aiPhotoCostumes.find(costume=>aiPhotoPresetText(costume.prompt)===aiPhotoPresetText(item.prompt))?.category));
 const [costumeCategory,setCostumeCategory]=useState<AiPhotoCostumeCategory>('christmas');
 const {options:costumeOptions,isLocked:costumeLocked,isListed:costumeListed,hint:costumeHint}=useCostumeLicenseOptions(costumeCategory),[licenseAlert,setLicenseAlert]=useState(false);
 const costumes=aiPhotoSortByUsage('outfit',cosplayCostumes.filter(costume=>presetQuery.trim()?costumeListed(costume.category)&&aiPhotoPresetMatches(presetQuery,aiPhotoCostumeAppearance(costume,targetGender).name,costume.name,costume.detail,aiPhotoCostumeCategories.find(category=>category.value===costume.category)!.label):costume.category===costumeCategory),costume=>costume.id,costume=>'isNew' in costume&&costume.isNew);
 const cosplay=kind==='outfit'&&cosplayOpen;
 const costume=selectedPresets.length?aiPhotoCostumes.find(entry=>selectedPresets.some(item=>item.kind==='outfit'&&item.prompt===aiPhotoPresetText(entry.prompt))):undefined;
 const christmasTheme=costume?.category==='christmas'||(cosplay&&costumeCategory==='christmas');
 const style=hasOutfit&&(costume||cosplayOpen)?'cosplay':'photo';
 // 2026-11-18: a game/anime costume is picked → the result cannot go on tip or membership-only posts.
 const franchisePicked=selectedPresets.some(item=>item.kind==='outfit'&&aiPhotoCostumes.some(costume=>isFranchiseCostume(costume)&&aiPhotoPresetText(costume.prompt)===item.prompt));
 const [presetPages,setPresetPages]=useState<Partial<Record<AiPhotoKind,number>>>({});
 // 2026-11-19 user request: with no page chosen yet, a tab opens on the page of its selected preset (landing handoff included).
 const chosenHere=presetQuery.trim()?undefined:selectedPresets.find(item=>item.kind===kind),located=chosenHere?aiPhotoPresetLocation(kind,chosenHere.prompt,targetGender,outfitPart):null;
 const selectedPage=located&&(!located.posture||located.posture===posePosture)&&(!located.backgroundCategory||located.backgroundCategory===backgroundCategory)?located.page:0;
 const panelId=useId(),preset=aiPhotoPresetPage(kind,presetPages[kind]??selectedPage,targetGender,presetQuery,posePosture,backgroundCategory,outfitPart);
 function searchPresets(value:string){setPresetQuery(value);setPresetPages({});}
 function stepPreset(direction:number){if(busy||preset.pages<=1)return;setPresetPages(previous=>({...previous,[kind]:((previous[kind]??selectedPage)+direction+preset.pages)%preset.pages}));}
 function setCustom(value:string){setCustomPrompt(value);setError(buildPrompt(selectedPresets,value,targetGender).length>AI_PHOTO_PROMPT_MAX?'선택한 프리셋과 커스텀 프롬프트는 합쳐서 2000자까지 사용할 수 있어요.':'');}
 const previousPresets=resultPresets.current.get(sourceId)||[];
 function fromPreviousResult(value:string){return value!==AI_PHOTO_KEEP_ORIGINAL&&previousPresets.some(item=>item.kind===kind&&item.prompt===aiPhotoPresetText(value));}
 function isPresetSelected(value:string){if(value===AI_PHOTO_KEEP_ORIGINAL)return !selectedPresets.some(item=>item.kind===kind&&(kind!=='hair'||!hairColor(item.prompt)))&&!libraryAssets.some(item=>photoAssetKind(item.category)===kind);return selectedPresets.some(item=>item.kind===kind&&item.prompt===aiPhotoPresetText(value));}
 function applyPresets(next:AiPhotoPresetSelection[]){const selection=next,length=buildPrompt(selection,customPrompt,targetGender).length;if(length>AI_PHOTO_PROMPT_MAX&&length>prompt.length){setError('선택한 프리셋과 커스텀 프롬프트가 너무 길어요. 내용을 줄여 주세요.');return false;}setSelectedPresets(selection);setError(length>AI_PHOTO_PROMPT_MAX?'선택한 프리셋과 커스텀 프롬프트는 합쳐서 2000자까지 사용할 수 있어요.':'');return true;}
 // '내 사진' background: one uploaded photo; it replaces a background preset and vice versa (the server accepts one background).
 function pickOwnBackground(item:StudioMedia|null){setOwnBackground(item);const rest=selectedPresets.filter(preset=>preset.kind!=='background');applyPresets(item?[...rest,{kind:'background',prompt:AI_PHOTO_OWN_BACKGROUND_PROMPT}]:rest);setError('');}
 async function uploadOwnBackground(file:File){if(!onUploadBackground)return;setBackgroundUploading(true);setError('');try{const r=await onUploadBackground(file);if(!r.success||!r.data){setError(r.errorMessage||'사진을 올리지 못했어요.');return;}const item=r.data;setUploadedBackgrounds(items=>[...items,item]);pickOwnBackground(item);}catch{setError('사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.');}finally{setBackgroundUploading(false);}}
 const [memberPreset,setMemberPreset]=useState(false);
 async function allowedPresets(items:AiPhotoPresetSelection[]){
  if(!noHearts)return true;
  try{if(await guestPresetAccess(items))return true;setMemberPreset(true);}
  catch{setError('프리셋 설정을 확인하지 못했어요. 다시 눌러 주세요.');}
  return false;
 }
 const [outfitChange,setOutfitChange]=useState<{target:'코디'|'옷';name:string;apply:()=>void}|null>(null);
 const selectedOutfits=selectedPresets.filter(item=>item.kind==='outfit');
 const hasCoordi=selectedOutfits.some(item=>coordiSets.some(set=>set.prompt===item.prompt));
 useEffect(()=>{if(!open)setOutfitChange(null);},[open]);
 async function pickPreset(value:string){
  if(value!==AI_PHOTO_KEEP_ORIGINAL&&!isPresetSelected(value)&&lockedOutfit([{kind,prompt:value}])){setLicenseAlert(true);return;}
  if(noHearts&&value!==AI_PHOTO_KEEP_ORIGINAL&&!isPresetSelected(value)&&!await allowedPresets([{kind,prompt:value}]))return;
  if(kind==='outfit'&&!isPresetSelected(value)){
   const coordi=coordiSets.find(set=>set.prompt===value);
   const hasClothes=selectedOutfits.some(item=>!coordiSets.some(set=>set.prompt===item.prompt))||libraryAssets.some(item=>item.category==='outfit');
   if(coordi?hasClothes:hasCoordi){
    const name=coordi?.name||aiPhotoSelectionLabels([{kind,prompt:aiPhotoPresetText(value)}],[],targetGender)[0]||(value===AI_PHOTO_KEEP_ORIGINAL?'원본 옷':'선택한 옷');
    setOutfitChange({target:coordi?'코디':'옷',name,apply:()=>applyPreset(value)});return;
   }
  }
  applyPreset(value);
 }
 function applyPreset(value:string){
  if(kind==='hair'){
   const isColor=Boolean(hairColor(value));
   const other=selectedPresets.filter(item=>item.kind!=='hair'||Boolean(hairColor(item.prompt))!==isColor);
   applyPresets(value===AI_PHOTO_KEEP_ORIGINAL||isPresetSelected(value)?other:[...other,{kind,prompt:value}]);
   return;
  }
  setLibraryAssets(items=>items.filter(item=>photoAssetKind(item.category)!==kind));if(kind==='background')setOwnBackground(null);if(value===AI_PHOTO_KEEP_ORIGINAL){applyPresets(selectedPresets.filter(item=>item.kind!==kind));return;}const part=kind==='outfit'?aiPhotoOutfitByPrompt(aiPhotoPresetText(value))?.part:undefined,multi=aiPhotoMultiSelectKinds.includes(kind);applyPresets([...selectedPresets.filter(item=>item.kind!==kind||(multi&&item.prompt!==aiPhotoPresetText(value))||(!!part&&!!aiPhotoOutfitByPrompt(item.prompt)&&aiPhotoOutfitByPrompt(item.prompt)!.part!==part)),...(isPresetSelected(value)?[]:[{kind,prompt:aiPhotoPresetText(value)}])]);}
 // 2026-11-19 이탈 분석: 편집창이 열릴 때마다 퍼널 단계를 남긴다(모델이 actor를 붙여 PostHog로 보냄).
 useEffect(()=>{if(open)onTrack?.('ai_editor_opened',{mode:cosplayOpen?'cosplay':'general'});
 // eslint-disable-next-line react-hooks/exhaustive-deps -- count each open
 },[open]);
 // 2026-11-17 user request: presets picked on the AI photo landing are applied the first time the editor opens.
 const handoffTried=useRef(false);
 useEffect(()=>{if(!open||resumeEdit||handoffTried.current)return;handoffTried.current=true;const presets=takeAiPhotoHandoff();if(!presets.length)return;
  void (async()=>{if(lockedOutfit(presets)){setLicenseAlert(true);return;}if(!await allowedPresets(presets))return;
  if(applyPresets(presets)){if(presets.some(item=>item.kind==='outfit')){const isCoordi=presets.some(item=>coordiSets.some(set=>set.prompt===item.prompt));setCosplayOpen(!isCoordi);setCoordiTab(isCoordi);}setKind(presets[0].kind);for(const item of presets)revealSelection(item.kind,presets);}})();
 // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on the first open
 },[open]);
 function changeBody(key:string,level:number){const next=updateAiPhotoBodySelection(selectedPresets,bodySelection,key,level);if(applyPresets(next.presets))setBodySelection(next.values);}
 // 2026-11-15: 표정 탭도 '원본 유지'가 기본이다(무표정 자동 선택 없음).
 function changeKind(value:AiPhotoKind){if(value===kind)return;setKind(value);searchPresets('');setError('');revealSelection(value);}
 // 2026-11-19 user request: a tab opens on the costume category / posture / background category of its selected preset (the page follows, see selectedPage).
 const [revealed,setRevealed]=useState(0);
 function revealSelection(value:AiPhotoKind,selection=selectedPresets){
  const chosen=selection.find(item=>item.kind===value);if(!chosen)return;
  if(value==='outfit'){const costume=cosplayCostumes.find(item=>aiPhotoPresetText(item.prompt)===chosen.prompt);if(costume){setCostumeCategory(costume.category);setRevealed(count=>count+1);}return;}
  const location=aiPhotoPresetLocation(value,chosen.prompt,targetGender,outfitPart);if(!location)return;
  if(location.posture)setPosePosture(location.posture);if(location.backgroundCategory)setBackgroundCategory(location.backgroundCategory);}
 const [strokes,setStrokes]=useState<MaskStroke[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState('');
 // 2026-11-17: when the image server refuses the result (try not used up), the notice offers to try again.
 const [closureOffer,setClosureOffer]=useState(''),[closureHour,setClosureHour]=useState('');
 const [retryable,setRetryable]=useState(false),[signupOffer,setSignupOffer]=useState(false);
 // 2026-11-27 이탈 분석 수정안 3: the same request refused by the image server twice in a row (OUTPUT_MATERIAL_BLOCKED 5연속,
 // PROVIDER_OUTPUT_BLOCKED 4연속 sessions) stops offering 네(같은 요청 다시) and asks to change the options instead.
 const outputBlockRun=useRef<{key:string;count:number}|null>(null),[outputBlockedAgain,setOutputBlockedAgain]=useState(false);
 // 2026-11-23 user decision: the image server refused the uploaded photo itself; the notice asks for a different photo.
 // 'returned' = the try was given back (PROVIDER_INPUT_BLOCKED), 'used' = past the daily give-back cap (INPUT_BLOCKED_LIMIT).
 // 2026-11-23 user request: our own safety check (UNSAFE_INPUT, never charged) gets the same polished notice with its own art and words.
 const [inputBlocked,setInputBlocked]=useState<''|'returned'|'used'|'unsafe'>('');
 // 2026-11-20 user request: when the credits run out, members and guests see that credits refill every morning (09:00 KST) and can
 // add the refill to their calendar. Guests still get the publish-reward offer first while it is available.
 const [refillNotice,setRefillNotice]=useState(false),refillShown=useRef(false);
 // 2026-11-18: signup from the guest trial comes back here (signup signs the member in, the completion page offers 계속하기).
 const signupLink=useCurrentSignupHref('/service');
 const [results,setResults]=useState<StudioMedia[]>([]),[selected,setSelected]=useState<string[]>([]),[remaining,setRemaining]=useState(quota.remaining);
 const [publishOffer,setPublishOffer]=useState(false),publishOfferShown=useRef(false);
 const [watermarkOffer,setWatermarkOffer]=useState(false);
 const shortage=Math.max(0,method.cost-remaining);
 useEffect(()=>{if(typeof navigator!=='undefined'&&typeof navigator.share==='function')for(const item of results)void photoFile(item).catch(()=>{});},[results]);// eslint-disable-line react-hooks/exhaustive-deps
 const [heartGame,setHeartGame]=useState<{id:string;kinds:('heart'|'candy'|'moon')[]}|null>(null);
 // 2026-11-30 user request: 10-second challenge attempts a day (server-counted); a share adds 3 (timingBonus opens the notice).
 const [timingAttempts,setTimingAttempts]=useState<AiTimingAttempts|null>(null),[timingBonus,setTimingBonus]=useState<AiTimingAttempts|null>(null);

 const timingClaimReceipt=useRef<AiHeartResult|null>(null);
 const heartQueue=useRef(Promise.resolve()),gameEvent=useRef(0);
 function recordHeart(piece:number){if(!heartGame||!onHeartGame)return;const id=heartGame.id,eventId=String(++gameEvent.current);heartQueue.current=heartQueue.current.then(async()=>{await onHeartGame({action:'click',id,piece,eventId});}).catch(()=>{});}
 const [heartScore,setHeartScore]=useState(0);
 const heartScoreRef=useRef(0);
 function recordTiming(action:'timing-start'|'timing-stop'|'timing-cancel',elapsedMs?:number){if(!heartGame||!onHeartGame)return;const id=heartGame.id;if(action==='timing-start')setTimingAttempts(a=>a?{...a,used:a.used+1,remaining:Math.max(0,a.remaining-1)}:a);heartQueue.current=heartQueue.current.then(async()=>{const r=await onHeartGame({action,id,...(elapsedMs===undefined?{}:{elapsedMs})});if(r.success&&r.data.timing?.attempts)setTimingAttempts(r.data.timing.attempts);if(!r.success&&r.errorCode==='TIMING_ATTEMPTS')setTimingAttempts(a=>a?{...a,used:a.limit,remaining:0}:a);if(!r.success)throw new Error('timing verification failed');}).catch(()=>{});}
 async function claimTiming(){if(timingClaimReceipt.current?.timing)return timingClaimReceipt.current.timing;if(!heartGame||!onHeartGame)throw Error('보상 게임을 찾지 못했어요.');await heartQueue.current;const r=await onHeartGame({action:'finish',id:heartGame.id});if(!r.success)throw Error(r.errorMessage||'보상을 확인하지 못했어요. 다시 눌러 주세요.');if(r.data.remaining!==undefined)setRemaining(r.data.remaining);if(!r.data.timing)throw Error('기록을 확인하지 못했어요. 다시 눌러 주세요.');timingClaimReceipt.current=r.data;return r.data.timing;}
 const gameGate=useRef(createPhotoGameGate());
 const arcadeDraft=useRef<AiArcadeSummary>({game:null,rounds:[]});
 const [arcadeSummary,setArcadeSummary]=useState<AiArcadeSummary|null>(null);
 const [photoReady,setPhotoReady]=useState(false);
 useEffect(()=>()=>gameGate.current.cancel(),[]);
 const [doneLayer,setDoneLayer]=useState(0),tapLockUntil=useRef(0);
 function collectHeart(delta:number){heartScoreRef.current=Math.max(0,Math.min(30,heartScoreRef.current+delta));setHeartScore(heartScoreRef.current);}
 const baseKinds=AI_PHOTO_BODY_OPEN&&targetGender==='female'?aiPhotoKinds:aiPhotoKinds.filter(item=>item.value!=='body');
 const editorKinds:{value:AiPhotoKind|'coordi';label:string}[]=[...baseKinds];
 if(!cosplayOpen)editorKinds.unshift({value:'coordi',label:'코디'});
 const [shopLink,setShopLink]=useState<ReturnType<typeof costumeShopLink>>(null);
 const [stage,setStage]=useState<'edit'|'results'>('edit'),[closeAsk,setCloseAsk]=useState(false),[review,setReview]=useState<null|{done?:string;reward?:AiReviewReward}>(null),[reviewDraft,setReviewDraft]=useState<AiReviewDraft>(defaultReviewDraft),[resumed,setResumed]=useState(false),[signupNudge,setSignupNudge]=useState(false),[sourceConfirm,setSourceConfirm]=useState<null|'ask'|'pick'>(null),[changeUpload,setChangeUpload]=useState(false);
 // Keep the same waiting subtree until the review is saved, even if the image arrives first.
 const [videoSource,setVideoSource]=useState<{id:string;url:string}|null>(null);
 const waiting=busy||(stage==='results'&&!!review&&!review.done);
 useEffect(()=>{
  if(!waiting&&doneLayer)tapLockUntil.current=Date.now()+AI_PHOTO_TAP_LOCK_MS;
 },[waiting,doneLayer]);
 useEffect(()=>{
  if(!open||!publishReward||!genderChosen||waiting||error||publishOfferShown.current)return;
  if(!(remaining<=1||shortage>0))return;
  // 2026-11-20 user request: let the visitor see the result first. Offer the publish reward 2 seconds after the result screen
  // (or the edit screen they went back to) is showing; a screen change restarts the 2 seconds.
  const timer=setTimeout(()=>{publishOfferShown.current=true;setPublishOffer(true);},PUBLISH_OFFER_DELAY_MS);
  return()=>clearTimeout(timer);
 },[open,publishReward,genderChosen,waiting,error,remaining,shortage,stage]);

 const [viewer,setViewer]=useState<number|null>(null),[sourceViewer,setSourceViewer]=useState(false),[elapsed,setElapsed]=useState(0);
 const bodyRef=useRef<HTMLDivElement>(null),resultTitleRef=useRef<HTMLHeadingElement>(null),editRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(genderChosen)bodyRef.current?.querySelector<HTMLButtonElement>('[aria-label="생성 인물 성별"] button[aria-pressed="true"]')?.focus({preventScroll:true});},[genderChosen]);
 useEffect(()=>{setRemaining(quota.remaining);},[quota.remaining]);
 const [ticketBusy,setTicketBusy]=useState(false),[ticketNote,setTicketNote]=useState(''),tickets=quota.resetTickets?.count??0;
 // Credits used up (and no publish reward to offer): the refill notice, also 2 seconds after the screen is showing.
 useEffect(()=>{
  if(!open||publishReward||waiting||error||refillShown.current||remaining>0||tickets>0)return;
  const timer=setTimeout(()=>{refillShown.current=true;setRefillNotice(true);},PUBLISH_OFFER_DELAY_MS);
  return()=>clearTimeout(timer);
 },[open,publishReward,waiting,error,remaining,tickets,stage]);
 async function useTicket(){if(!onUseTicket||ticketBusy||busy)return;setTicketBusy(true);setError('');setTicketNote('');
  try{const r=await onUseTicket();if(r.success){setRemaining(r.data.remaining);setTicketNote(r.data.message);}else setError(r.errorMessage||'리셋권을 사용하지 못했어요. 잠시 후 다시 시도해 주세요.');}catch{setError('리셋권을 사용하지 못했어요. 잠시 후 다시 시도해 주세요.');}finally{setTicketBusy(false);}}
 useEffect(()=>{if(!sources.some(item=>item.id===sourceId))setSourceId(sources[0]?.id||'');},[images,workingSources,sourceId]);
 useEffect(()=>{if(bodyRef.current){bodyRef.current.scrollTop=0;const sheet=bodyRef.current.closest('dialog');if(sheet)sheet.scrollTop=0;}if(stage==='results')resultTitleRef.current?.focus({preventScroll:true});},[stage,waiting]);
 useEffect(()=>{if(!busy){setElapsed(0);return;}const begun=Date.now();const timer=setInterval(()=>setElapsed(Math.floor((Date.now()-begun)/1000)),1000);return()=>clearInterval(timer);},[busy]);
 const confirmFilters=sourceConfirm==='ask'?[
  ...selectedPresets.filter(item=>item.kind!=='body'&&!(costume&&item.prompt===aiPhotoPresetText(costume.prompt))).map(item=>({
   label:item.kind==='outfit'&&coordiSets.some(set=>set.prompt===item.prompt)?'코디':aiPhotoKinds.find(option=>option.value===item.kind)!.label,
   value:item.prompt===AI_PHOTO_OWN_BACKGROUND_PROMPT?'내 사진':aiPhotoSelectionLabels([item],[],targetGender)[0]
  })),
  ...Object.entries(bodySelection).map(([key,level])=>({label:aiPhotoBodyControls.find(control=>control.key===key)?.label,value:String(level)})),
  ...libraryAssets.map(asset=>({label:photoAssetLabel(asset.category),value:asset.title})),
  ...(aspectRatio==='original'?[]:[{label:'비율',value:aspectRatio}]),
  ...(targetGender==='original'?[]:[{label:'생성 인물',value:targetGender==='male'?'남성':'여성'}]),
  ...(customPrompt.trim()?[{label:'직접 입력',value:customPrompt.trim()}]:[])
 ].filter(item=>item.value):[];
 const source=sources.find(item=>item.id===sourceId),originalSource=sources.find(item=>item.id===(sourceOrigins.current.get(sourceId)||sourceId)),typical=quota.typicalSeconds;
 // The edit target is an AI result of this session (계속 보정), so 원본으로 has somewhere to go back to.
 const restoredEdit=useRef<SignupEdit|null>(null);
 useEffect(()=>{
  if(!open||!resumeEdit||resumeEdit===restoredEdit.current||!images.some(item=>item.id===resumeEdit.sourceId))return;
  restoredEdit.current=resumeEdit;
  const d=resumeEdit;
  setSourceId(d.sourceId);setKind(d.kind);setCoordiTab(d.selectedPresets.some(item=>coordiSets.some(set=>set.prompt===item.prompt)));setSelectedPresets(d.selectedPresets.filter(p=>(d.backgroundId||p.prompt!==AI_PHOTO_OWN_BACKGROUND_PROMPT)&&!(p.kind==='hair'&&p.prompt.endsWith('원래 머리카락은 가발 안에 정리해줘.'))));
  setCustomPrompt(d.customPrompt);setBodySelection(d.bodySelection);setTargetGender(d.targetGender);setGenderChosen(d.genderChosen);
  setAspectRatio(d.aspectRatio);setMethod(d.method);setCosplayOpen(d.cosplayOpen&&!d.selectedPresets.some(item=>coordiSets.some(set=>set.prompt===item.prompt)));setCostumeCategory(d.costumeCategory==='gymwear'?'christmas':d.costumeCategory);
  setBackgroundCategory(d.backgroundCategory);setPosePosture(d.posePosture);setOutfitPart(d.outfitPart);
  if(d.backgroundId){const bg=editMedia(d.backgroundId);setUploadedBackgrounds([bg]);setOwnBackground(bg);setOwnBackgroundTab(true);}
 },[open,resumeEdit,images]);
 useEffect(()=>{
  if(open&&sourceId&&noHearts&&videoDraftOwner?.startsWith('guest.'))
   writeSignupEdit({owner:videoDraftOwner,sourceId,backgroundId:ownBackground?.id,kind,selectedPresets,customPrompt,bodySelection,targetGender,genderChosen,aspectRatio,method,cosplayOpen,costumeCategory,backgroundCategory,posePosture,outfitPart});
 },[open,sourceId,noHearts,videoDraftOwner,ownBackground,kind,selectedPresets,customPrompt,bodySelection,targetGender,genderChosen,aspectRatio,method,cosplayOpen,costumeCategory,backgroundCategory,posePosture,outfitPart]);
 const unsafeFromResult=!!source?.aiGenerated&&!!originalSource&&originalSource.id!==source.id;
 function changeSource(id:string){setSourceId(id);setStrokes([]);setDetailedOutfit(false);setError('');}
 // 2026-11-23 user decision: like the member's recent-source pick, a newly uploaded trial photo is selected once (not the sample).
 const preferredApplied=useRef('');
 useEffect(()=>{if(!preferSourceId||preferredApplied.current===preferSourceId||!images.some(item=>item.id===preferSourceId))return;preferredApplied.current=preferSourceId;changeSource(preferSourceId);},[preferSourceId,images]);
 // 2026-11-28 이탈 분석 수정안 2: busy is state, so it is still false while onReview.status()·heart game start are awaited (and
 // in the same render for a second tap). A ref marks a run in progress so a second 만들기 can't send a second request.
 const generating=useRef(false);
 async function generate(retryImproved=false){
  if(busy||generating.current)return;
  if(lockedOutfit(selectedPresets)){setLicenseAlert(true);return;}
  generating.current=true;
  try{await runGenerate(retryImproved);}finally{generating.current=false;}
 }
 async function runGenerate(retryImproved:boolean){
  // 2026-11-26 이탈 분석 수정안 A: a 만들기 stopped before any request left no event, so these drop-offs were invisible in the
  // funnel. Each stop reports one fixed reason code (never the prompt or any text).
  const blocked=(reason:AiPhotoBlockReason)=>onTrack?.('ai_generation_blocked',{mode:cosplayOpen?'cosplay':'general',reason});
  if(!source){blocked('no_source');setError('편집할 사진을 먼저 올려 주세요.');return;}
  if(shortage>0){blocked('credits');if(publishReward){publishOfferShown.current=true;setPublishOffer(true);return;}
   if(remaining<=0&&tickets<=0){refillShown.current=true;setRefillNotice(true);return;}
   if(shop){setShopOpen(true);void shop.refresh();return;}
   if(noHearts){setSignupOffer(true);setError(remaining>0?'선택한 방식에 필요한 이용권이 부족해요. 느낌만 빠르게로 바꾸거나 회원가입 후 계속 만들 수 있어요.':'체험 이용권을 모두 썼어요. 회원가입하면 매일 무료로 계속 만들 수 있어요.');return;}
   setError(remaining>0?'선택한 생성 방식에 필요한 이용권이 부족해요. 다른 방식을 선택해 주세요.':tickets>0?'오늘 만들 수 있는 횟수를 모두 썼어요. 리셋권을 사용하면 다시 만들 수 있어요.':'오늘 만들 수 있는 횟수를 모두 썼어요. 매일 오전 9시에 다시 이용할 수 있어요.');return;}
  if(!prompt.trim()){blocked('no_prompt');setError('프리셋을 고르거나 커스텀 프롬프트를 적어 주세요.');return;}
  if(prompt.length>AI_PHOTO_PROMPT_MAX){blocked('too_long');setError('선택한 프리셋과 커스텀 프롬프트는 합쳐서 2000자까지 사용할 수 있어요.');return;}
  const requestKind=editKinds[0]||(targetGender!=='original'?'pose':aspectRatio!=='original'?'camera':kind);
  const problem=aiPhotoProblem({prompt,consent:true,kind:hasOutfit?'outfit':requestKind,requireMask:requiresMask,hasMask:strokes.length>0,remaining});if(problem){blocked(remaining<=0?'credits':hasOutfit&&requiresMask&&!strokes.length?'mask':'invalid');setError(problem);return;}
  // Remembered for the guest trial caption: names of what was chosen plus the visitor's own request text (no prompt internals).
  captionContext.current={labels:aiPhotoSelectionLabels(selectedPresets,libraryAssets,targetGender),prompt:customPrompt.trim()};
  gameGate.current.cancel();setPhotoReady(false);arcadeDraft.current={game:null,rounds:[]};timingClaimReceipt.current=null;
  let game:typeof heartGame=null,reviewing=false;
  // 2026-11-21 user request: after a first successful photo, the waiting game becomes a review (server decides who and how often).
  if(onReview){try{const st=await onReview.status();reviewing=!!(st.success&&st.data?.eligible);setReviewDraft(defaultReviewDraft);setReview(reviewing?{reward:st.data?.reward}:null);}catch{setReview(null);}}
  // 2026-11-21: signed-out visitors also play the server-verified game (30 hearts → 0.5 credit, 3 a day).
  if(onHeartGame&&!reviewing){setBusy(true);try{const r=await onHeartGame({action:'start'});if(!r.success||!r.data.id||!r.data.kinds){blocked('heart_game');setError(r.errorMessage||'하트 게임을 시작하지 못했어요.');return;}game={id:r.data.id,kinds:r.data.kinds};setHeartGame(game);heartQueue.current=Promise.resolve();gameEvent.current=0;void onHeartGame({action:'timing-status'}).then(s=>{if(s.success&&s.data.attempts)setTimingAttempts(s.data.attempts);}).catch(()=>{});}catch{blocked('heart_game');setError('하트 게임을 시작하지 못했어요.');return;}finally{setBusy(false);}}
  setResumed(false);setDoneLayer(0);heartScoreRef.current=0;setHeartScore(0);setBusy(true);setError('');setStage('results');
  let madeOk=false;
  let arcadeSettlement:AiArcadeSummary['settlement']={status:onHeartGame?'pending':'practice'};
  try{
   const mask=requiresMask?await buildAiMask(source.url,strokes):undefined;
   if(requiresMask&&!mask){blocked('mask_build');setError('칠한 영역을 처리하지 못했어요. 다시 칠해 주세요.');setStage('edit');return;}
   const ownBackgroundId=ownBackground&&selectedPresets.some(item=>item.kind==='background'&&item.prompt===AI_PHOTO_OWN_BACKGROUND_PROMPT)?ownBackground.id:undefined;
   const result=await onEdit({generationMethod:method.value,...(useFaceProfile?{useFaceProfile:true}:{}),...(ownBackgroundId?{backgroundMediaId:ownBackgroundId}:{}),...(retryImproved?{retryImproved:true}:{}),backgroundId:aiPhotoBackgroundId(selectedPresets.find(item=>item.kind==='background')?.prompt),presetKeys:selectedPresets.filter(item=>item.kind!=='outfit'&&!(item.kind==='background'&&(aiPhotoBackgroundId(item.prompt)||item.prompt===AI_PHOTO_OWN_BACKGROUND_PROMPT))).map(item=>({kind:item.kind,key:aiPhotoPresetTitle(item.kind,item.prompt,targetGender)})).filter(item=>item.key),aspectRatio,...(libraryAssets.length?{libraryIds:libraryAssets.map(item=>item.id)}:{}),...(game?{heartGameId:game.id,deferGameSettlement:true}:{}),source,mode:cosplayOpen?'cosplay':'general',kind:editKinds.length>1?'combined':requestKind,...(editKinds.length>1?{editKinds}:{}),prompt:prompt.trim(),style,...(costume?{costumeIds:aiPhotoCostumeRequest(selectedPresets).costumeIds}:{}),...(targetGender!=='original'?{targetGender}:{}),...(mask?{mask}:{}),consent:true});
   const outputBlocked=!result.success&&(result.errorCode==='OUTPUT_MATERIAL_BLOCKED'||result.errorCode==='PROVIDER_OUTPUT_BLOCKED'),requestKey=JSON.stringify([source.id,prompt.trim(),targetGender]);
   const blockRun=outputBlocked?(outputBlockRun.current?.key===requestKey?outputBlockRun.current.count+1:1):0;
   outputBlockRun.current=outputBlocked?{key:requestKey,count:blockRun}:null;
   if(!result.success&&outputBlocked&&blockRun>=2){setRetryable(false);setInputBlocked('');setOutputBlockedAgain(true);setError(`${(result.errorMessage||'').replace(/\s*다시 시도해 볼까요\?\s*$/,'')} 같은 조합으로 연속해서 막혔어요. 의상이나 요청을 바꿔 보세요.`.trim());setStage(results.length?'results':'edit');return;}
   if(!result.success){if(noHearts&&(result.errorCode==='GUEST_CLOSURE_SIGNUP_BONUS'||result.errorCode==='GUEST_HOURLY_SIGNUP_BONUS')){/* 2026-12-08: the hourly close offers the same signup bonus; the editor draft carries over through signup. */setClosureHour(result.errorCode==='GUEST_HOURLY_SIGNUP_BONUS'?nextKstHour():'');setClosureOffer(result.errorMessage || '가입 후 보상이 지급돼요.');setStage(results.length?'results':'edit');return;}if(noHearts&&result.errorCode==='MEMBER_ONLY_PRESET'){setMemberPreset(true);setStage('edit');return;}if(publishReward&&result.errorCode==='GUEST_AI_LIMIT'){publishOfferShown.current=true;setPublishOffer(true);}else if((result.errorCode==='DAILY_LIMIT'||result.errorCode==='GUEST_AI_LIMIT')&&tickets<=0){refillShown.current=true;setRefillNotice(true);}else if(result.errorCode==='DAILY_LIMIT'&&shop){setShopOpen(true);void shop.refresh();}else{{/* 2026-11-23 이탈 분석: the network (GUEST_IP_LIMIT) and all-guest daily (GUEST_DAILY_CLOSED) limits also say "sign up to continue". *//* 2026-12-07: signed-out edits are Korea-only (GUEST_REGION_BLOCKED); members may use a VPN, so offer sign-up. */if(noHearts&&(result.errorCode==='GUEST_AI_LIMIT'||result.errorCode==='GUEST_IP_LIMIT'||result.errorCode==='GUEST_DAILY_CLOSED'||result.errorCode==='GUEST_HOURLY_CLOSED'||result.errorCode==='GUEST_IP_HOURLY_LIMIT'||result.errorCode==='GUEST_REGION_BLOCKED'))setSignupOffer(true);setRetryable(result.errorCode==='OUTPUT_MATERIAL_BLOCKED'||result.errorCode==='PROVIDER_OUTPUT_BLOCKED');setInputBlocked(result.errorCode==='PROVIDER_INPUT_BLOCKED'?'returned':result.errorCode==='INPUT_BLOCKED_LIMIT'?'used':result.errorCode==='UNSAFE_INPUT'?'unsafe':'');setError(result.errorMessage);}}setStage(results.length?'results':'edit');return;}
   const sharePresets=inheritedSharePresets(resultSharePresets.current.get(source.id)||source.aiSharePresets||[],selectedPresets);
   const made=result.data.images.map(item=>({...item,aiGenerated:true,aiSharePresets:sharePresets}));for(const item of made){sourceOrigins.current.set(item.id,sourceOrigins.current.get(source.id)||source.id);resultPresets.current.set(item.id,selectedPresets);resultSharePresets.current.set(item.id,sharePresets);}
   setShopLink(costumeShopLink(selectedPresets.filter(item=>item.kind==='outfit').map(item=>item.prompt),targetGender));
   if(made.length)madeOk=true;setResults(made);setSelected(made.slice(0,1).map(item=>item.id));setRemaining(result.data.remaining);
  }catch{setError('사진을 만들지 못했어요. 잠시 후 다시 시도해 주세요.');setStage(results.length?'results':'edit');}
  finally{
   if(madeOk&&!reviewing){setPhotoReady(true);await gameGate.current.wait();}
   if(game&&onHeartGame){
    await heartQueue.current;
    try{const reward=timingClaimReceipt.current?{success:true as const,data:timingClaimReceipt.current}:await onHeartGame({action:'finish',id:game.id});if(reward.success){
     arcadeSettlement={status:'confirmed',timing:reward.data.timing,earned:reward.data.earned||0,balance:reward.data.hearts||0,ticket:reward.data.ticket,converted:reward.data.converted,capped:reward.data.capped};
     if(reward.data.remaining!==undefined)setRemaining(reward.data.remaining);
    }}catch{/* Pending settlement remains explicit in the result card. */}
    setHeartGame(null);
   }
   if(madeOk){setArcadeSummary(reviewing?null:{...arcadeDraft.current,rounds:[...arcadeDraft.current.rounds],score:heartScoreRef.current,settlement:arcadeSettlement});setDoneLayer(Date.now());}
   else setReview(previous=>previous?.done?previous:null);
   setBusy(false);
  }
 }
 // 2026-11-21 user report: taps that kept going from the heart game landed on the result and unselected it, so 사진 결정 was
 // disabled. Taps are ignored while the 완료 layer is up and briefly after, and a single result can't be unselected.
 function toggle(id:string){if(Date.now()<tapLockUntil.current)return;setSelected(previous=>previous.includes(id)?(results.length===1?previous:previous.filter(item=>item!==id)):[...previous,id]);setError('');}
 function add(){
  const picked=results.filter(item=>selected.includes(item.id));
  if(!picked.length){setError('게시물에 넣을 사진을 골라 주세요.');return;}
  const replaceSourceIds=Array.from(new Set(picked.map(item=>sourceOrigins.current.get(item.id)).filter((id):id is string=>!!id&&images.some(image=>image.id===id))));
  if(picked.length>room+replaceSourceIds.length){setError(`사진은 ${room+replaceSourceIds.length}장만 넣을 수 있어요.`);return;}
  setResumed(false);onTrack?.('photo_decided',{mode:cosplayOpen?'cosplay':'general'});onAdd(picked.map(item=>({...item,aiSharePresets:resultSharePresets.current.get(item.id)||item.aiSharePresets||[]})),captionContext.current,replaceSourceIds);sourceOrigins.current.clear();resultPresets.current.clear();resultSharePresets.current.clear();setAspectRatio('original');setMethod(AI_PHOTO_DEFAULT_METHOD);setResults([]);setUseFaceProfile(false);setArcadeSummary(null);setSelected([]);setCustomPrompt('');setSelectedPresets([]);setLibraryAssets([]);setBodySelection({});setKind('outfit');setPosePosture('sitting');setBackgroundCategory('indoor');searchPresets('');setWorkingSources([]);setTargetGender('original');setGenderChosen(false);setStrokes([]);setDetailedOutfit(false);setError('');setStage('edit');setCosplayOpen(true);setCostumeCategory('christmas');onClose();
 }
 function editResult(item:StudioMedia){setTargetGender('original');setWorkingSources(previous=>previous.some(source=>source.id===item.id)?previous:[...previous,item]);changeSource(item.id);setCustomPrompt('');setSelectedPresets([]);setLibraryAssets([]);setBodySelection({});setKind('pose');setPosePosture('sitting');setBackgroundCategory('indoor');searchPresets('');setStage('edit');}
 const sharedResult=results.find(item=>selected.includes(item.id));
 const [outfitPreview,setOutfitPreview]=useState<{name:string;image:string}|null>(null);
 const outfitZoomTrigger=useRef<HTMLButtonElement|null>(null);
 function openOutfitPreview(card:{name:string;image:string},trigger:HTMLButtonElement){
  outfitZoomTrigger.current=trigger;
  setOutfitPreview(card);
 }
 const viewing=viewer!==null||sourceViewer||outfitPreview!==null;
 async function sendReview(input:AiReviewInput){if(!onReview)return '';const r=await onReview.submit(input);if(!r.success){
  if(r.errorCode==='REVIEW_COMMENT_UNCLEAR')return {invalidComment:r.errorMessage||'한마디를 조금 더 구체적으로 한국어로 써 주세요. 별점만 남겨도 돼요.'};
  return r.errorMessage||'리뷰를 저장하지 못했어요.';
 }const d=r.data;setReview(v=>v&&{...v,done:d.tickets?`${v.reward?.unit==='tickets'?'체험 ':''}이용권 ${d.tickets}장을 받았어요.${v.reward?.unit!=='tickets'&&!noHearts&&quota.rewardValidDays?` ${rewardValidUntil(quota.rewardValidDays)}`:''}`:d.hearts?`하트 ${d.hearts}개를 받았어요.`:'오늘 받을 수 있는 보상은 모두 받았어요.'});return '';}
 function closeViewer(){const trigger=outfitZoomTrigger.current;outfitZoomTrigger.current=null;setOutfitPreview(null);setViewer(null);setSourceViewer(false);if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>(trigger??editRef.current??resultTitleRef.current)?.focus({preventScroll:true}));}
 // 2026-11-22 user request: a library photo can be the edit target itself, and the one last chosen opens as the target on every entry.
 function pickLibrarySource(item:PhotoAsset){setWorkingSources(previous=>previous.some(value=>value.id===item.id)?previous:[...previous,item]);changeSource(item.id);setLibraryAssets(items=>items.filter(value=>value.id!==item.id));setLibraryOpen(false);setStage('edit');void library?.rememberSource?.(item.id);}
 const recentSourceAsked=useRef(false);
 useEffect(()=>{if(!open){recentSourceAsked.current=false;return;}if(resumeEdit||recentSourceAsked.current||!library?.recentSource)return;recentSourceAsked.current=true;let live=true;
  void library.recentSource().then(r=>{const item=r.success?r.data.item:null;if(!live||!item)return;setWorkingSources(previous=>previous.some(value=>value.id===item.id)?previous:[...previous,item]);changeSource(item.id);}).catch(()=>{});
  return()=>{live=false;};
 // eslint-disable-next-line react-hooks/exhaustive-deps -- once per opening
 },[open]);
 // 2026-11-24: one library photo per edit kind (거울샷·셀카 replace each other, 뒷모습 replaces 포즈), up to PHOTO_LIBRARY_REFERENCE_MAX.
 function selectLibrary(item:PhotoAsset){
  if(item.category==='outfit'&&hasCoordi&&!libraryAssets.some(asset=>asset.id===item.id)){
   setOutfitChange({target:'옷',name:item.title,apply:()=>applyLibrary(item)});return;
  }
  applyLibrary(item);
 }
 function applyLibrary(item:PhotoAsset){if(item.category==='face')setUseFaceProfile(false);if(libraryAssets.some(value=>value.id===item.id)){setLibraryAssets(items=>items.filter(value=>value.id!==item.id));return;}const itemKind=photoAssetKind(item.category),next=[...libraryAssets.filter(value=>photoAssetKind(value.category)!==itemKind),item];if(next.length>PHOTO_LIBRARY_REFERENCE_MAX){setError(`내 보관함 사진은 최대 ${PHOTO_LIBRARY_REFERENCE_MAX}개까지 선택해 주세요.`);setLibraryOpen(false);return;}setSelectedPresets(items=>items.filter(value=>value.kind!==itemKind));setLibraryAssets(next);}
 const outfitSwitch=OUTFIT_DETAIL_ENABLED&&(kind==='outfit'||hasOutfit)&&<button type="button" role="switch" aria-checked={detailedOutfit} className={s.outfitSwitch} disabled={busy} onClick={()=>{setDetailedOutfit(!detailedOutfit);setError('');}}>옷 세부 지정<span aria-hidden="true"/></button>;
 const composer=<div className={s.composer}>
  {library&&<div className={s.libraryEntry}><button type="button" disabled={busy} onClick={()=>setLibraryOpen(true)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 7V4h7l2 3h9v13H3Z"/><path d="m8 16 3-3 2 2 2-2 3 4"/></svg>내 보관함<Icon name="chevron" width={18} height={18} className={s.libraryChevron}/></button>{libraryAssets.length>0&&<div className={s.librarySelected}>{libraryAssets.map(item=><button key={item.id} type="button" onClick={()=>setLibraryAssets(items=>items.filter(value=>value.id!==item.id))} aria-label={`${item.title} 선택 해제`}><img src={item.url} alt=""/><span>{photoAssetLabel(item.category)} · {item.title}</span><span aria-hidden="true">×</span></button>)}</div>}</div>}
  <div className={s.ratioSection}><strong>비율</strong><AiPhotoRatioPresets value={aspectRatio} onChange={setAspectRatio} disabled={busy}/></div>
  <AiPhotoPromptTools renderPrompt={controls=>(<div className={s.promptBrand}><TextAreaField label="커스텀 프롬프트" labelAction={controls} tooltip="다리가 붙어 보이거나 손 모양이 어색할 때, 바꾸고 싶은 부분을 구체적으로 적어 보세요. 예를 들어 “두 다리를 살짝 벌려 줘”처럼요." rows={3} showCount maxLength={AI_PHOTO_PROMPT_MAX} value={customPrompt} onChange={event=>setCustom(event.target.value)} placeholder="붙어있는 다리를 자연스럽게 떼줘, 오른쪽에 있는 사람에게 적용해줘, 화장은 특별히 신경 써줘" disabled={busy}/></div>)} key={promptTools?.owner||(!noHearts?'member':'guest')} value={customPrompt} onChange={setCustom} model={promptTools} member={!noHearts} signupHref={signupLink} disabled={busy||!open}/>
 </div>;

 useEffect(()=>{
  setShowFaceHint(false);setFaceStatus('loading');
  if(noHearts){setUseFaceProfile(false);return;}
  if(!open||!library?.faceProfile||libraryOpen)return;
  let live=true;
  void library.faceProfile.get().then(r=>{
   if(!live)return;
   const available=r.success&&!!r.data.standard;
   setFaceStatus(available?'ready':r.success?'empty':'error');
   if(!available)setUseFaceProfile(false);
  },()=>{if(live){setFaceStatus('error');setUseFaceProfile(false);}});
  return()=>{live=false;};
 },[open,library,libraryOpen,noHearts]);
 return <><Dialog open={open} onClose={()=>{if(viewing){closeViewer();return;}if(busy)return;if(results.length){setCloseAsk(true);return;}onClose();}} title="AI 사진 편집" persistent fullscreenOnMobile className={[s.editor,stage==='edit'&&christmasTheme?s.christmasEditor:''].join(' ')}>
  {!sources.length?<div className={s.body}><PromptLayout variant="dialog" icon="/brand/featured-creators-v1.png" title="바꿀 사진을 먼저 올려 주세요" description="게시물에 사진을 올리면 AI로 옷·포즈·배경을 바꿀 수 있어요." actions={<><Action type="button" className={promptPrimary} onClick={onClose}>사진 올리러 가기</Action>{library&&<Action type="button" variant="secondary" onClick={()=>setLibraryOpen(true)}>내 보관함</Action>}</>}/></div>:!genderChosen?<div className={s.genderEntry}><h3>남성인가요, 여성인가요?</h3><div className={s.genderEntryChoices}>{(['male','female'] as const).map(value=><button key={value} type="button" onClick={()=>changeGender(value)}>{/* 2026-11-17 user request: Seedream-made flat character icons instead of ♂/♀ symbols. */}{/* eslint-disable-next-line @next/next/no-img-element -- small static icon */}<img src={`/brand/ai-photo/gender-${value}-v1.webp`} alt="" width={88} height={88}/>{value==='male'?'남성':'여성'}</button>)}</div></div>:<>
   <div ref={bodyRef} className={s.body} inert={viewing}>
   {stage==='edit'&&!noHearts&&library?.faceProfile&&<div className={s.faceProfileToggle}><label><input type="checkbox" checked={useFaceProfile} disabled={busy} onChange={event=>{if(event.target.checked&&faceStatus!=='ready'){setShowFaceHint(true);return;}setUseFaceProfile(event.target.checked);if(event.target.checked)setLibraryAssets(items=>items.filter(item=>item.category!=='face'));}}/><span>표준 얼굴 적용</span></label> <button type="button" disabled={busy} onClick={()=>setLibraryOpen(true)}>{faceStatus==='empty'?'표준 얼굴 만들기':'보관함에서 관리'}<Icon name="chevron" width={14} height={14}/></button></div>}
   {stage==='edit'&&!noHearts&&showFaceHint&&faceStatus!=='ready'&&<p className={s.faceApplyHint} role="status">{faceStatus==='empty'?'아직 표준 얼굴이 없어요. ‘표준 얼굴 만들기’를 눌러 보관함에서 먼저 만들어 주세요.':faceStatus==='loading'?'표준 얼굴을 확인하고 있어요.':'표준 얼굴을 불러오지 못했어요. 보관함에서 다시 확인해 주세요.'}</p>}
   {stage==='edit'&&<div className={s.sourceSection}>
     <div className={s.sources} role="radiogroup" aria-label="편집할 이미지 고르기">{sources.map((item,index)=><button key={item.id} type="button" role="radio" aria-checked={item.id===sourceId} aria-label={`${index+1}번 사진`} className={s.source} onClick={()=>changeSource(item.id)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- uploaded draft thumbnail */}
      <img src={item.preview||item.url} alt=""/>{item.aiGenerated&&<span className={s.ai}>AI</span>}</button>)}</div>
     {source&&(OUTFIT_DETAIL_ENABLED&&(kind==='outfit'||hasOutfit)&&detailedOutfit?<><AiPhotoMask overlay={outfitSwitch} src={source.url} alt={source.aiGenerated?'편집할 이미지':'원본 사진'} strokes={strokes} onChange={next=>{setStrokes(next);setError('');}} disabled={busy}/></>:<div className={s.previewFrame}>
      {/* eslint-disable-next-line @next/next/no-img-element -- creator's own uploaded photo */}
      <img className={s.editPhotoBackdrop} src={source.url} alt="" aria-hidden="true" draggable={false}/>
      {/* eslint-disable-next-line @next/next/no-img-element -- local or authenticated source image */}
      <ReplaySafePhoto className={s.preview} src={source.url} alt={source.aiGenerated?'편집할 이미지':'원본 사진'}/><PhotoZoomButton ref={editRef} label="원본 사진 크게 보기" onClick={()=>setSourceViewer(true)}/>
      {outfitSwitch}
     </div>)}
     {onAttachVideo&&source&&<button type="button" className={s.sourceVideoAction} disabled={busy} onClick={()=>setVideoSource({id:source.id,url:source.url})}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 10 6-3v10l-6-3"/></svg>AI 동영상 편집<Icon name="chevron" width={16} height={16}/></button>}
   </div>}
    {stage==='edit'?<div className={s.controls}>
     <div className={s.modePicker}><div role="group" aria-label="편집 모드"><button type="button" className={s.cosplayMode} aria-pressed={cosplayOpen} disabled={busy} onClick={()=>{chooseTab('outfit');setCosplayOpen(true);searchPresets('');}}>{cosplayOpen&&<span className={s.modeHearts} aria-hidden="true">{Array.from({length:12},(_,index)=><svg key={index} viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"/></svg>)}</span>}<span className={s.modeLabel}>코스어 모드</span></button><button type="button" aria-pressed={!cosplayOpen} disabled={busy} onClick={()=>{if(cosplayOpen)chooseTab('coordi');setCosplayOpen(false);searchPresets('');}}>일반 모드<span aria-hidden="true" className={s.subCategoryNewBadge}>NEW</span></button></div></div>
     <div className={s.genderPicker}><span>생성 인물</span><div role="group" aria-label="생성 인물 성별">{(['female','male'] as const).map(value=><button key={value} type="button" aria-pressed={targetGender===value} disabled={busy} onClick={()=>changeGender(value)}>{value==='female'?'여성':'남성'}{kind==='makeup'&&aiPhotoGroupIsNew('makeup',value)&&<span className={s.subCategoryNewBadge}>NEW</span>}</button>)}</div></div>
     <div className={s.tabs} role="tablist" aria-label="편집 카테고리">{editorKinds.map((item,index)=><button key={item.value} id={`${panelId}-${item.value}`} type="button" role="tab" aria-controls={panelId} tabIndex={activeTab===item.value?0:-1} aria-selected={activeTab===item.value} onClick={()=>chooseTab(item.value)} onKeyDown={event=>{
      const next=event.key==='ArrowRight'?(index+1)%editorKinds.length:event.key==='ArrowLeft'?(index+editorKinds.length-1)%editorKinds.length:event.key==='Home'?0:event.key==='End'?editorKinds.length-1:null;
      if(next===null)return;event.preventDefault();chooseTab(editorKinds[next].value);event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
     }} disabled={busy}><AiPhotoCategoryIcon cosplay={cosplayOpen} kind={item.value}/><span>{item.label}</span>{activeTab===item.value&&<svg className={s.tabCheck} aria-hidden="true" width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="m2 6 3 3 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}</button>)}</div>
     {kind==='background'&&<div className={s.posePosture} role="group" aria-label="배경 카테고리">{(['indoor','outdoor'] as const).map(value=><button key={value} type="button" aria-pressed={!ownBackgroundTab&&backgroundCategory===value} disabled={busy} onClick={()=>{setOwnBackgroundTab(false);setBackgroundCategory(value);searchPresets('');}}>{value==='indoor'?'실내':'아웃도어'}{aiPhotoGroupIsNew('background',value)&&<span className={s.subCategoryNewBadge}>NEW</span>}</button>)}<button type="button" aria-pressed={ownBackgroundTab} disabled={busy} onClick={()=>setOwnBackgroundTab(true)}>내 사진</button></div>}
     {kind==='hair'&&<div className={s.hairPalette} role="group" aria-label="헤어 컬러">
      <div className={s.presetHeading}><strong>헤어 컬러</strong><div className={s.presetNavigation}>
       <button type="button" aria-label="이전 헤어 컬러 페이지" disabled={busy} onClick={()=>stepColorPage(-1)}>‹</button>
       <span aria-live="polite">{colorPage+1} / {hairColorPages.length}</span>
       <button type="button" aria-label="다음 헤어 컬러 페이지" disabled={busy} onClick={()=>stepColorPage(1)}>›</button>
      </div></div>
      <AiPresetPager onStep={stepColorPage} disabled={busy}><div className={s.hairSwatches}>
       {colorPage===0&&<button type="button" aria-label="헤어 컬러 원본 유지" disabled={busy} aria-pressed={!selectedPresets.some(item=>item.kind==='hair'&&hairColor(item.prompt))} onClick={()=>applyPresets(selectedPresets.filter(item=>item.kind!=='hair'||!hairColor(item.prompt)))}>
        <span aria-hidden="true" className={s.originalColorChip}/>원본 유지
       </button>}
       {hairColorPages[colorPage].map(color=><button type="button" key={color.title} disabled={busy} aria-pressed={isPresetSelected(color.prompt)} onClick={()=>pickPreset(color.prompt)}>
        <span aria-hidden="true" style={{backgroundColor:color.hex}}/>{color.title}
       </button>)}
      </div></AiPresetPager>
     </div>}
     {activeTab==='outfit'&&!cosplayOpen&&<div className={s.posePosture} role="group" aria-label="옷 부위">{(['top','bottom'] as const).map(value=><button key={value} type="button" aria-pressed={outfitPart===value} disabled={busy} onClick={()=>{setOutfitPart(value);searchPresets('');}}>{value==='top'?'상의':'하의'}{aiPhotoGroupIsNew('outfit',`${targetGender}-${value}`)&&<span className={s.subCategoryNewBadge}>NEW</span>}</button>)}</div>}
     {kind==='pose'&&<div className={s.posePosture} role="group" aria-label="포즈 자세">{(['sitting','standing'] as const).map(value=><button key={value} type="button" aria-pressed={posePosture===value} disabled={busy} onClick={()=>{setPosePosture(value);searchPresets('');}}>{value==='sitting'?'앉기':'서기'}{aiPhotoGroupIsNew('pose',value)&&<span className={s.subCategoryNewBadge}>NEW</span>}</button>)}</div>}
     {activeTab!=='coordi'&&kind!=='body'&&!(kind==='background'&&ownBackgroundTab)&&<div className={s.presetSearch}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input type="search" aria-label="프리셋 검색" placeholder={cosplay?'의상 이름·작품 검색':`${aiPhotoKinds.find(item=>item.value===kind)!.label} 프리셋 검색`} value={presetQuery} onChange={event=>searchPresets(event.target.value)} disabled={busy}/>{presetQuery&&<button type="button" aria-label="검색어 지우기" disabled={busy} onClick={()=>searchPresets('')}>×</button>}</div>}
     {activeTab==='coordi'?<div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-coordi`}><AiPhotoCoordi onPreview={openOutfitPreview} targetGender={targetGender} selected={isPresetSelected} onPick={pickPreset} disabled={busy}/></div>:kind==='outfit'&&cosplayOpen?<div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${kind}`} className={s.wardrobe}>
      {costumeHint&&<p className={s.costumeHint}>{costumeHint}</p>}
      <AiPhotoWardrobe targetGender={targetGender} onPreview={openOutfitPreview} categoryPicker={<SelectField className={s.costumeCategoryPicker} label="의상 카테고리" hideLabel value={costumeCategory} onChange={value=>{if(costumeLocked(value)){setLicenseAlert(true);return;}setCostumeCategory(value as AiPhotoCostumeCategory);searchPresets('');}} options={costumeOptions} disabled={busy}/>} key={`${costumeCategory}-${presetQuery}-${revealed}`} items={costumes.filter(costume=>aiPhotoCostumeAvailable(costume,targetGender))} selectedPrompts={selectedPresets.filter(item=>item.kind==='outfit').map(item=>item.prompt)} disabled={busy} onPick={pickPreset}/>
      {franchisePicked&&<p className={s.costumeNote} role="note" data-franchise-notice="true">{franchiseCostumeNotice}</p>}
     </div>:<div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${kind}`} className={s.presets}>
      {kind==='background'&&ownBackgroundTab?<div className={s.ownBackground}>
       <p className={s.ownBackgroundHint}>배경으로 쓸 장소 사진을 골라 주세요. 사진 속 장소와 분위기만 쓰고, 그 사진에 나온 사람은 넣지 않아요. 다른 사람이 나온 사진은 쓰지 말아 주세요.</p>
       <div className={s.sources} role="radiogroup" aria-label="배경으로 쓸 사진 고르기">{[...sources.filter(item=>item.id!==sourceId&&!item.aiGenerated),...uploadedBackgrounds.filter(item=>!sources.some(other=>other.id===item.id))].map(item=><button key={item.id} type="button" role="radio" aria-checked={ownBackground?.id===item.id} aria-label="배경 사진" className={s.source} disabled={busy} onClick={()=>pickOwnBackground(ownBackground?.id===item.id?null:item)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- the user's own uploaded photo */}
        <img src={item.preview||item.url} alt=""/></button>)}
        {onUploadBackground&&<label className={s.ownBackgroundUpload} aria-disabled={busy||backgroundUploading}><input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy||backgroundUploading} onChange={event=>{const file=event.target.files?.[0];event.target.value='';if(file)void uploadOwnBackground(file);}}/><span aria-hidden="true">+</span><small>{backgroundUploading?'올리는 중…':'배경 사진 올리기'}</small></label>}
       </div>
      </div>:kind==='body'?<AiBodyAdjustments controls={aiPhotoBodyControls} selection={bodySelection} onChange={changeBody} disabled={busy}/>:<>
      <div className={s.presetHeading}><span>{presetQuery.trim()?`검색 결과 ${preset.total}개`:'프리셋'}</span><div className={s.presetNavigation}><button type="button" aria-label="이전 프리셋 페이지" disabled={busy||preset.pages<=1} onClick={()=>stepPreset(-1)}>‹</button><span aria-live="polite">{preset.index+1} / {preset.pages}</span><button type="button" aria-label="다음 프리셋 페이지" disabled={busy||preset.pages<=1} onClick={()=>stepPreset(1)}>›</button></div></div>
      <AiPresetPager key={`${kind}-${presetQuery}`} onStep={stepPreset} disabled={busy||preset.pages<=1}><div className={s.photoPresetGrid}>{preset.examples.map(example=><button type="button" key={example} className={s.preset} aria-label={aiPhotoPresetTitle(kind,example,targetGender)} aria-pressed={isPresetSelected(example)} onClick={()=>pickPreset(example)} disabled={busy}>
       {/* eslint-disable-next-line @next/next/no-img-element -- static preset illustration or example photograph */}
       {example===AI_PHOTO_KEEP_ORIGINAL&&kind!=='skin'?<div className={s.keepOriginalPreview}><img src={aiPhotoPresetImage(kind,example,targetGender)} alt="" width={52} height={52} loading="lazy"/></div>:<img className={['expression','pose','camera','lens'].includes(kind)?s.presetIllustration:undefined} src={aiPhotoPresetImage(kind,example,targetGender)} alt="" loading="lazy"/>}{kind==='makeup'&&aiPhotoMakeupGender(example)&&<CostumeGender gender={aiPhotoMakeupGender(example)} title={aiPhotoMakeupGender(example)==='male'?'남성 메이크업':'여성 메이크업'}/>}{aiPhotoPresetIsNew(kind,example)&&<b className={s.presetNewBadge}>NEW</b>}{kind==='background'&&lowSuccessBackgrounds.includes(aiPhotoBackgrounds.find(item=>item.prompt===example)?.id??'')&&<span className={`${s.costumeLowSuccess} ${s.presetLowSuccess}`}>성공률 낮음</span>}<span className={s.presetCaption}>{aiPhotoPresetTitle(kind,example,targetGender)}</span>{fromPreviousResult(example)&&<span className={s.previousResultTag}>이전 결과</span>}<span className={s.presetCheck} aria-hidden="true">{isPresetSelected(example)?'✓':''}</span></button>)}</div></AiPresetPager>
      {preset.total===0&&<p className={s.presetEmpty} role="status">검색 결과가 없어요. 다른 검색어를 입력해 주세요.</p>}
     </>}
     </div>}
    {composer}
     <p className={s.hint}>만들기를 누르면 본인 또는 사용 허락을 받은 사진임을 확인합니다.</p>
     <details className={s.notice}><summary>AI 생성 표시 및 이용 안내</summary><p>나체·성적인 합성, 미성년자, 다른 사람 얼굴 합성은 만들 수 없어요. 만든 사진에는 ‘AI 생성’ 표시가 붙어요.</p></details>
    </div>:<div className={s.results}>
     {resumed&&!waiting&&<p className={s.resumeNote} role="status">닫기 전에 만든 사진이 그대로 있어요. 이 페이지를 나가거나 새로고침하면 사라져요.</p>}
     <div className={waiting?s.waitingHeading:s.resultHeading}><h3 ref={resultTitleRef} tabIndex={-1}>{!waiting&&<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/></svg>}{busy?'사진을 만들고 있어요':waiting?'리뷰를 마저 작성해 주세요':'사진이 완성됐어요'}</h3></div>
     <AiPhotoDone show={waiting?0:doneLayer} onDone={()=>setDoneLayer(0)}/>
    {waiting?<AiPhotoWaiting timingAttempts={heartGame&&onHeartGame?timingAttempts:null} onClaimTiming={heartGame&&onHeartGame?claimTiming:undefined} onTimingEvent={heartGame&&onHeartGame?recordTiming:undefined} onGameSelected={game=>{arcadeDraft.current.game=game;}} onTimingResult={record=>{arcadeDraft.current.rounds.push(record);}} onGameActive={active=>gameGate.current.setActive(active)} generating={busy&&!photoReady} elapsed={elapsed} typical={typical} score={heartScore} game={heartGame?{kinds:heartGame.kinds,onHit:recordHeart}:undefined} onCollect={collectHeart} practiceOnly={noHearts&&!heartGame} note={noHearts&&heartGame?GUEST_HEART_NOTE:undefined} showGame={!review} banner={<>{review&&<AiPhotoReview done={review.done} reward={review.reward} draft={reviewDraft} onDraft={setReviewDraft} onSubmit={sendReview}/>}{busy&&review?.done&&<CoupangFeedBanner/>}{noHearts&&<SignupWaitBanner/>}</>}/>:
      <><div className={s.grid}>{results.map((item,index)=><div key={item.id} className={s.resultItem}><div className={s.resultFrame}><button type="button" className={s.result} aria-pressed={selected.includes(item.id)} aria-label={`결과 ${index+1}`} onClick={()=>toggle(item.id)}>
       {/* eslint-disable-next-line @next/next/no-img-element -- generated draft image */}
       <ReplaySafePhoto src={item.url} alt=""/><span className={s.ai}>{/* eslint-disable-next-line @next/next/no-img-element -- existing decorative brand icon */}<img src="/brand/featured-creators-v1.png" alt="" aria-hidden="true" width={14} height={14} style={{width:14,height:14,flexShrink:0}}/>AI 생성</span><span className={s.selection} aria-hidden="true">{selected.includes(item.id)?'✓':''}</span></button>
       <PhotoZoomButton label={`결과 ${index+1} 크게 보기`} onClick={()=>setViewer(index)}/><div className={s.resultTools}>{onAttachVideo&&<button type="button" onClick={()=>setVideoSource({id:item.id,url:item.url})}>AI 동영상 편집</button>}{onCrop&&<button type="button" onClick={()=>setCropItem(item)} aria-label={`결과 ${index+1} 자르기`}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v13a2 2 0 0 0 2 2h13M3 6h13a2 2 0 0 1 2 2v13"/></svg>자르기</button>}</div></div></div>)}</div>
      {review&&<AiPhotoReview done={review.done} reward={review.reward} draft={reviewDraft} onDraft={setReviewDraft} onSubmit={sendReview}/>}{arcadeSummary&&<AiArcadeResults summary={arcadeSummary} guest={noHearts} validUntil={noHearts?'':rewardValidUntil(quota.rewardValidDays)}/>}</>}
    </div>}
    {stage==='results'&&!waiting&&<><div className={s.resultShareArea}>
     {(library||noHearts)&&<div className={s.resultLibraryArea}>
      {sharedResult&&savedResults.has(sharedResult.id)&&<span role="status">내 보관함에 추가했어요</span>}
      <button type="button" className={s.resultLibraryTrigger} disabled={!sharedResult} onClick={()=>{if(!sharedResult)return;if(savedResults.has(sharedResult.id)){setLibraryOpen(true);return;}if(library)setSaveItem(sharedResult);else setSaveSignup(true);}}>{sharedResult&&savedResults.has(sharedResult.id)?'내 보관함 열기':'내 보관함에 추가'}</button>
     </div>}

     <span className={s.resultShareBubble}>{friendShareBubble(!!shareReward,timingAttempts?.sharesLeft!==0)}</span>
     <button type="button" className={s.resultShareTrigger} disabled={!sharedResult} onClick={()=>{if(sharedResult){onTrack?.('ai_result_share_clicked',{mode:cosplayOpen?'cosplay':'general'});setShareItem(sharedResult);}}}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3m-4 4 4-4 4 4M6 11H4v10h16V11h-2"/></svg>친구에게 공유하기
     </button>
    </div><div className={s.resultActions}><Action type="button" variant="secondary" disabled={!originalSource} onClick={()=>{if(originalSource){onTrack?.('ai_result_original',{mode:cosplayOpen?'cosplay':'general'});editResult(originalSource);}}}>원본으로</Action><Action type="button" variant="secondary" onClick={()=>{const item=results.find(result=>selected.includes(result.id));if(item){onTrack?.('ai_result_continue',{mode:cosplayOpen?'cosplay':'general'});editResult(item);}}} disabled={selected.length!==1}>계속 보정</Action><Action type="button" onClick={add} disabled={!selected.length}>사진 결정</Action></div>
     {shopLink?<CostumeShopCard shopLink={shopLink} bubble={shopReward?"혹시 진짜로 입어볼 생각도 있어요? (3장)":undefined} onClick={()=>{onTrack?.('costume_shop_clicked',{mode:cosplayOpen?'cosplay':'general',kind:shopLink.category});if(shopReward)void shopReward.claim().then(paid=>{if(paid)setShopRewardOpen(true);});}}/>:<CoupangFeedBanner/>}
    </>}
    {/* 2026-12-07 user decision: members see when their reward credits expire (approved design ①②③). */}
    {!waiting&&stage==='edit'&&!noHearts&&<AiRewardExpiry expiries={quota.rewardExpiries||[]} paidExpiries={quota.paidExpiries||[]} reward={quota.rewardRemaining||0} paid={quota.paidRemaining||0} remaining={remaining}/>}
    {(!waiting&&(stage==='edit'||remaining<=0)&&onUseTicket&&tickets>0)&&<div className={s.quota}>{<span className={s.ticket}>리셋권 {tickets}장{quota.resetTickets?.nextExpiresAt&&<small> · {new Date(quota.resetTickets.nextExpiresAt).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric'})} 만료</small>}<button type="button" onClick={()=>void useTicket()} disabled={ticketBusy||busy||(remaining-(quota.paidRemaining||0)-(quota.rewardRemaining||0))>=quota.limit} title={(remaining-(quota.paidRemaining||0)-(quota.rewardRemaining||0))>=quota.limit?'오늘 아직 사용한 횟수가 없어요':undefined}>{ticketBusy?'사용 중…':'1장 써서 횟수 채우기'}</button></span>}</div>}
    {ticketNote&&<p className={s.ticketNote} role="status">{ticketNote}</p>}
    {/* 2026-11-23 user request: the fixed footer was too tall, so 워터마크 넣기 sits at the end of the scrolling body instead. */}
    {stage==='edit'&&noHearts&&<GuestWatermarkOption disabled={busy} onTryClear={()=>setWatermarkOffer(true)}/>}
   </div>
   {stage==='edit'&&<div className={s.footer} inert={viewing}>
    {/* 2026-11-19 user request: no '생성 방식' title or '사진 1장당 이용권' caption; the group keeps its accessible name. */}
    <div role="radiogroup" aria-label="생성 방식" className={s.methodChoices}>
     {aiPhotoGenerationMethods.map(option=><label key={option.value}>
      <input type="radio" name={`${panelId}-method`} value={option.value} checked={method.value===option.value} disabled={busy} onChange={()=>setMethod(option)} onClick={()=>methodHint.show(option.hint)} aria-label={`${option.label}, 이용권 ${option.cost}개`}/>
      <span><strong>{option.label}</strong><small>{option.cost}개</small></span>
     </label>)}
    </div>
    {methodHint.toast}
    <p className={s.methodHint} role="status">{method.hint.split(/(?<=\.) /).map(part=><span key={part}>{part}</span>)}</p>
    {/* 2026-11-23 user decision: guests see the watermark box checked; it cannot be cleared (clearing opens the signup offer). */}
    <Action type="button" className={s.createWithQuota} aria-label="만들기" aria-describedby={shortage>0?`${panelId}-remaining ${panelId}-shortage`:`${panelId}-remaining`} onClick={()=>{if(!source){void generate();return;}setSourceConfirm('ask');}} disabled={busy}>
     <span className={s.createLabel}>만들기</span><span id={`${panelId}-remaining`} className={s.createQuota}>{remaining}장 보유</span>
    </Action>
    {shortage>0&&<p id={`${panelId}-shortage`} role="status" className={s.methodShortage}>이용권이 {shortage}개 더 필요해요.</p>}
    {/* 2026-11-21 user request: signed-out visitors always see the member benefit under 만들기; tap opens the signup modal. */}
    {noHearts&&<SignupTicketBanner onClick={()=>setSignupNudge(true)}/>}
   </div>}
  </>}
  {viewer!==null&&results[viewer]&&<AiResultViewer items={results} index={viewer} selected={selected} onIndex={setViewer} onShare={setShareItem} onToggle={toggle} onClose={closeViewer}/>}
  {outfitPreview&&<AiResultViewer original title={outfitPreview.name} items={[{id:outfitPreview.image,type:'image',url:outfitPreview.image}]} index={0} selected={[]} onIndex={()=>{}} onClose={closeViewer}/>}
  {sourceViewer&&source&&<AiResultViewer items={[source]} index={0} selected={[]} onIndex={()=>{}} onClose={closeViewer} original/>}
 </Dialog>

 {library&&saveItem&&open&&<AiPhotoSaveToLibrary key={saveItem.id} media={saveItem} model={library} onClose={()=>setSaveItem(null)} onSaved={()=>{setSavedResults(previous=>new Set([...Array.from(previous),saveItem.id]));setSaveItem(null);}}/>}
 {noHearts&&<SignupOfferDialog open={open&&saveSignup} onClose={()=>setSaveSignup(false)} title="이 사진을 내 보관함에 담을까요?" previewUrl={sharedResult?.url} actionLabel="가입하고 보관하기" art="/illustrations/try/guest-ticket-v1.webp" signupHref={sharedResult?`${signupLink}${signupLink.includes('?')?'&':'?'}savePhoto=${encodeURIComponent(sharedResult.id)}`:signupLink}>가입이 끝나면 지금 선택한 사진을 내 보관함에 저장해요.</SignupOfferDialog>}
 {library&&stage==='results'?<AiPhotoLibrary open={open&&libraryOpen} model={library} manage onClose={()=>setLibraryOpen(false)}/>:library&&<AiPhotoLibrary open={open&&libraryOpen} model={library} selected={libraryAssets} onSelect={selectLibrary} onEditSource={pickLibrarySource} onChanged={id=>setLibraryAssets(items=>items.filter(item=>item.id!==id))} onClose={()=>setLibraryOpen(false)}/>}
 {open&&shareItem&&<AiResultShare onFriendSent={attempts=>{setTimingAttempts(attempts);setTimingBonus(attempts);setShareItem(null);}} title={sharedResultTitle} key={shareItem.id} createLink={async()=>{
  const presets=resultSharePresets.current.get(shareItem.id)||shareItem.aiSharePresets||[];
  const response=await platformRequest<{code:string;friendSharing:boolean;sharesLeft:number}>('/media/result-shares',{mediaId:shareItem.id,presets,campaign:rememberEntrySource().utmCampaign});
  if(!response.success)throw Error(response.errorMessage||'공유 링크를 만들지 못했어요.');
  return {url:new URL('/r/'+response.data.code,window.location.origin).href,friendSharing:response.data.friendSharing,sharesLeft:response.data.sharesLeft};
 }} item={shareItem} eligible={!!shareReward} onTicketGranted={()=>{setShareItem(null);setShareRewardOpen(true);void shareReward?.refresh();}} onClose={()=>setShareItem(null)} onReport={report=>{
  onShareReport?.(report);
  if(report.outcome==='done'){onTrack?.('ai_result_shared',{mode:cosplayOpen?'cosplay':'general'});
  }
 }}/>}
 {/* 2026-11-20 user report: a modal says the share reward arrived. */}
 <CostumeLicenseAlert open={open&&licenseAlert} onClose={()=>setLicenseAlert(false)} onChristmas={()=>{setLicenseAlert(false);setCostumeCategory('christmas');searchPresets('');}}/>
 {/* 2026-11-30: after the (guest) share reward notice, if both arrived. */}
 <Dialog open={open&&!!timingBonus&&!shareRewardOpen} onClose={()=>setTimingBonus(null)} title={`도전 ${timingBonus?.shareBonus??3}번 추가!`}><div className={s.timingBonusReward}>
  <div className={s.timingBonusArt}><Image src="/brand/ai-photo/timing-bonus-stopwatch.webp" alt="" width={128} height={128}/></div>
  <p>공유해 줘서 고마워요. 초세기 도전이 늘었어요.</p>
  <div className={s.timingBonusBalance}><span>오늘 남은 도전</span><strong>{timingBonus?.remaining??0}번</strong></div>
  <small>친구 공유 보너스는 하루 10번까지예요.</small>
 </div><DialogActions><Action type="button" onClick={()=>setTimingBonus(null)}>확인</Action></DialogActions></Dialog>
 <Dialog open={open&&shopRewardOpen} onClose={()=>setShopRewardOpen(false)} title="이용권 3장을 받았어요!"><div className={s.shareRewardDone}>{/* eslint-disable-next-line @next/next/no-img-element -- decorative ticket */}<img src="/brand/ai-photo/share-ticket-v1.webp" alt="" width={120} height={120}/><p>의상 구경 고마워요.<br/>받은 이용권으로 사진을 더 만들어 보세요.</p></div><DialogActions><Action type="button" onClick={()=>setShopRewardOpen(false)}>계속 만들기</Action></DialogActions></Dialog>
 <Dialog open={open&&shareRewardOpen} onClose={()=>setShareRewardOpen(false)} title="이용권 1장을 받았어요!"><div className={s.shareRewardDone}>{/* eslint-disable-next-line @next/next/no-img-element -- decorative ticket */}<img src="/brand/ai-photo/share-ticket-v1.webp" alt="" width={120} height={120}/><p>공유해 줘서 고마워요.<br/>받은 이용권으로 사진을 더 만들어 보세요.</p></div><DialogActions><Action type="button" onClick={()=>setShareRewardOpen(false)}>계속 만들기</Action></DialogActions></Dialog>
 {open&&onAttachVideo&&videoSource&&<Dialog open onClose={()=>setVideoSource(null)} title="사진을 동영상으로" fullscreenOnMobile><ResultVideoStudio draftOwner={videoDraftOwner} onAttach={onAttachVideo&& (async(url,ext)=>{await onAttachVideo(url,ext);setVideoSource(null);})} promptTools={promptTools} source={videoSource.url} sourceId={videoSource.id} guest={noHearts} onChangePhoto={()=>setVideoSource(null)}/></Dialog>}
 {open&&cropItem&&onCrop&&<AiPhotoCrop key={cropItem.id} item={cropItem} onClose={()=>setCropItem(null)} onApply={async crop=>{const r=await onCrop({sourceId:cropItem.id,...crop});if(!r.success)throw new Error(r.errorMessage||'사진을 저장하지 못했어요.');const next={...r.data,aiGenerated:true};sourceOrigins.current.set(next.id,sourceOrigins.current.get(cropItem.id)||sourceId);resultPresets.current.set(next.id,resultPresets.current.get(cropItem.id)||[]);resultSharePresets.current.set(next.id,resultSharePresets.current.get(cropItem.id)||cropItem.aiSharePresets||[]);setResults(items=>items.map(item=>item.id===cropItem.id?next:item));setSelected(ids=>ids.map(id=>id===cropItem.id?next.id:id));setCropItem(null);}}/>}
 {publishReward&&<Dialog open={open&&publishOffer} onClose={()=>setPublishOffer(false)} title={`게시하고 이용권 ${publishReward.credits}장 받기`} className={s.publishOffer}
   illustration={<div className={s.publishOfferArt}><Image src="/illustrations/try/guest-ticket-v1.webp" alt="" width={112} height={112}/></div>}>
  <div className={s.publishOfferBody}>
   <p>첫 게시글을 올리면 이용권 <strong>{publishReward.credits}장</strong>을 바로 받아요. 사진 편집을 이어서 즐겨 보세요.</p>
   <div className={s.publishOfferActions}>
    {/* 2026-12-07 user decision: asking about posting only annoys people — one button that just closes the offer. */}
    <Action type="button" variant="brand" onClick={()=>setPublishOffer(false)}>알겠어요, 일단 하던거 할게요</Action>
   </div>
  </div>
 </Dialog>}
 <Dialog open={open&&refillNotice} onClose={()=>setRefillNotice(false)} title="매일 이용권 횟수는 초기화돼요" className={s.publishOffer}
  illustration={<div className={s.publishOfferArt}><Image src="/illustrations/try/guest-ticket-v1.webp" alt="" width={112} height={112}/></div>}>
  <div className={s.publishOfferBody}><p>{new Date(Date.now()+9*3600000).getUTCHours()<9?'오늘':'내일'} 오전에 또 만나요<br/><small>매일 오전 9시(한국 시간)에 다시 채워져요.</small></p>
   <div className={s.publishOfferActions}>{noHearts?<ActionLink href={signupLink} variant="primary">회원가입하면 하루 10장</ActionLink>:shop?<Action type="button" variant="secondary" onClick={()=>{setRefillNotice(false);setShopOpen(true);void shop.refresh();}}>이용권 구매</Action>:null}<a className={`${s.refillCalendar} ${noHearts?s.refillCalendarQuiet:''}`} href={`/calendar/ai-photo-reset.ics${noHearts?'':'?for=member'}`}>캘린더에 추가하기</a></div></div>
 </Dialog>
 <Dialog open={open&&shopOpen} onClose={()=>setShopOpen(false)} title="AI 이용권 구매" fullscreenOnMobile>{shop&&<ShopPage model={shop} basePath={shopBasePath}/>}</Dialog>
 {noHearts&&<SignupOfferDialog open={open&&memberPreset} onClose={()=>setMemberPreset(false)} title="회원 전용 프리셋이에요" art="/illustrations/try/guest-ticket-v1.webp" signupHref={signupLink}>회원가입하면 이 프리셋으로 사진을 만들 수 있어요.</SignupOfferDialog>}
 {noHearts&&<SignupOfferDialog open={open&&signupNudge} onClose={()=>setSignupNudge(false)} title="회원가입하면 매일 10장" art="/illustrations/try/guest-ticket-v1.webp" signupHref={signupLink}>
  회원은 <strong>매일 10장</strong>을 무료로 만들 수 있어요.<br/><small>매일 오전 9시(한국 시간)에 다시 채워져요.</small>
 </SignupOfferDialog>}
 {noHearts&&<GuestWatermarkOffer open={open&&watermarkOffer} onClose={()=>setWatermarkOffer(false)} signupHref={signupLink}/>}
 {/* 2026-11-21 user request: closing with made photos says they stay (until the page is left) so nobody closes by mistake or thinks they are gone. */}
 {outfitChange&&<Dialog open={open} onClose={()=>setOutfitChange(null)} title={outfitChange.target==='코디'?'코디로 바꿀까요?':'옷으로 바꿀까요?'} className={s.compactConfirm}>
  <div className={s.compactConfirmBody}>
   <p>옷과 코디는 함께 적용할 수 없어요.</p>
   <p>{outfitChange.target==='코디'?'선택한 옷을 해제하고':'선택한 코디를 해제하고'} 새 선택을 적용해요.</p>
   <p>바꿀 항목　<strong>{outfitChange.name}</strong></p>
   <div className={s.compactConfirmActions}>
    <Action type="button" variant="secondary" onClick={()=>setOutfitChange(null)}>그대로 두기</Action>
    <Action type="button" onClick={()=>{outfitChange.apply();setOutfitChange(null);}}>{outfitChange.target==='코디'?'코디로 바꾸기':'옷으로 바꾸기'}</Action>
   </div>
  </div>
 </Dialog>}
 <Dialog open={open&&closeAsk} onClose={()=>setCloseAsk(false)} title="AI 사진 편집을 닫을까요?" className={s.compactConfirm} persistent>
  <div className={s.compactConfirmBody}>
   <p>다시 <strong>AI 사진 편집</strong>을 열면 만든 사진을 볼 수 있어요.</p>
   <p>이 페이지를 나가거나 새로고침하면 만든 사진이 사라져요.</p>
   <div className={s.compactConfirmActions}>
    <Action type="button" variant="secondary" onClick={()=>setCloseAsk(false)}>계속 보기</Action>
    <Action type="button" onClick={()=>{setCloseAsk(false);setResumed(true);if(stage==='results')onTrack?.('ai_result_closed',{mode:cosplayOpen?'cosplay':'general'});onClose();}}>네, 닫을래요</Action>
   </div>
  </div>
 </Dialog>
 {/* 2026-11-21 user request: 만들기 first asks whether this is the right photo; 대상 변경 picks another one (or closes the editor to upload one). */}
 <Dialog open={open&&!!sourceConfirm&&!!source} onClose={()=>setSourceConfirm(null)} title={sourceConfirm==='pick'?'바꿀 사진을 골라 주세요':'이 사진으로 만들까요?'}>
  {source&&<div className={s.sourceConfirm}>{sourceConfirm==='pick'?<div className={s.sourceConfirmPick} role="radiogroup" aria-label="편집할 이미지 고르기">{sources.map((item,index)=><button key={item.id} type="button" role="radio" aria-checked={item.id===sourceId} aria-label={`${index+1}번 사진`} className={s.source} onClick={()=>{changeSource(item.id);setSourceConfirm('ask');}}>
    {/* eslint-disable-next-line @next/next/no-img-element -- uploaded draft thumbnail */}
    <img src={item.preview||item.url} alt=""/>{item.aiGenerated&&<span className={s.ai}>AI</span>}</button>)}</div>:<>
   <div className={s.confirmPhoto}>
    {/* eslint-disable-next-line @next/next/no-img-element -- local or authenticated source image */}
    <ReplaySafePhoto className={s.sourceConfirmImage} src={source.url} alt="AI로 바꿀 사진"/>
    <span className={s.confirmOriginal}>원본 사진</span>
    {(costume||confirmFilters.length>0)&&<div className={s.confirmOverlay} role="group" aria-label="선택한 편집 옵션">
     {costume&&<div className={s.confirmCostume}><Image src={aiPhotoCostumeAppearance(costume,targetGender).image} alt="" width={40} height={48}/><div><small>선택한 의상</small><strong>{aiPhotoCostumeAppearance(costume,targetGender).name} <span>{aiPhotoCostumeCategories.find(category=>category.value===costume.category)?.label}</span></strong></div></div>}
     {confirmFilters.length>0&&<ul className={s.confirmFilters}>{confirmFilters.map((item,index)=><li key={index}><span>{item.label}</span> {item.value}</li>)}</ul>}
    </div>}
   </div></>}
   <div className={s.errorActions}>{sourceConfirm==='pick'?<Action type="button" variant="secondary" onClick={()=>setSourceConfirm('ask')}>돌아가기</Action>:<><Action type="button" variant="secondary" onClick={()=>{if(sources.length>1){setSourceConfirm('pick');return;}setSourceConfirm(null);setChangeUpload(true);}}>대상 변경</Action><Action type="button" onClick={()=>{setSourceConfirm(null);void generate();}}>이 사진으로 만들기</Action></>}</div>
  </div>}
 </Dialog>
 {/* Only one photo: another one is uploaded on the post form, so the editor closes (its choices stay for the next open). */}
 <Dialog open={open&&changeUpload} onClose={()=>setChangeUpload(false)} title="다른 사진으로 바꿀까요?" className={s.compactConfirm}>
  <div className={s.compactConfirmBody}>
   <p>게시물의 <strong>파일 업로드</strong>에서 새 사진을 올린 뒤 AI 사진 편집을 다시 열어 주세요.</p>
   <p>선택한 옷과 포즈는 그대로 유지돼요.</p>
   <div className={`${s.compactConfirmActions} ${s.changeUploadActions}`}>
    <Action type="button" variant="secondary" onClick={()=>setChangeUpload(false)}>취소</Action>
    <Action type="button" onClick={()=>{setChangeUpload(false);onClose();}}>사진 올리러 가기</Action>
   </div>
  </div>
 </Dialog>
 <Dialog open={open&&!!closureOffer} onClose={()=>setClosureOffer('')} title="비회원 체험 마감" className={s.closureOffer} persistent>
  <div className={s.closureArt}><Image src="/brand/ai-photo/share-ticket-v1.webp" width={112} height={112} alt=""/></div>
  <div className={s.closureBody}>
   <h3>{closureHour?'이번 시간 무료 체험이 마감됐어요':'오늘 무료 체험이 마감됐어요'}</h3>
   <p>무료 체험은 <strong>{closureHour||'오전 9시'}</strong>에 다시 열려요.<br/>지금 가입하면 이 사진으로 바로 이어갈 수 있어요.</p>
   <div className={s.closureReward}><span>지금 당신에게만 보이는 혜택</span><strong>{closureOffer}</strong></div>
   <ActionLink href={signupLink}>10초 가입하고 이어서 만들기</ActionLink>
  </div>
 </Dialog>
 <Dialog open={open&&!!error} onClose={()=>{setError('');setRetryable(false);setOutputBlockedAgain(false);setSignupOffer(false);setInputBlocked('');}} title="AI 사진 편집 안내" persistent className={inputBlocked?s.inputBlocked:''}>
  {inputBlocked?<div className={s.inputBlockedBody}>
   <div className={s.publishOfferArt}><Image src={inputBlocked==='unsafe'?'/brand/ai-photo/unsafe-input-v1.webp':'/brand/ai-photo/input-blocked-v1.webp'} alt="" width={142} height={142}/></div>
   {inputBlocked==='unsafe'?<><h3>사진 또는 요청 내용이<br/>안전 검사를 통과하지 못했어요</h3><p role="alert">사진과 요청 내용을 함께 검사한 결과예요. 어느 쪽이 원인인지는 확인되지 않았어요. 요청 내용을 바꾸거나 다른 사진으로 시도해 주세요.</p></>:<><h3>이 원본 사진은 이미 인형 같아서<br/>코스프레 할 이유가 없어 보이는데요?</h3><p role="alert">{error}</p></>}
   <div className={s.publishOfferActions}>
    {/* 2026-11-27 이탈 분석 수정안 2: UNSAFE_INPUT 5건이 모두 계속 보정(AI 결과가 편집 원본) 직후였다. 그때는 현재 계보의 원본으로 돌아가는 길을 준다(원본으로와 같은 동작, 자동 생성 없음). */}
    {inputBlocked==='unsafe'&&unsafeFromResult&&originalSource?<Action type="button" variant="brand" onClick={()=>{setError('');setInputBlocked('');editResult(originalSource);}}>원본으로 돌아가기</Action>:
    /* Same path as 대상 변경: pick another uploaded photo, or go upload one. */
    <Action type="button" variant="brand" onClick={()=>{setError('');setInputBlocked('');if(sources.length>1){setSourceConfirm('pick');return;}setChangeUpload(true);}}>다른 사진 고르기</Action>}
    <Action type="button" variant="secondary" onClick={()=>{setError('');setInputBlocked('');}}>닫기</Action>
   </div>
   {(inputBlocked==='returned'||inputBlocked==='unsafe')&&<small>이번 시도로 기회는 차감되지 않았어요.</small>}
  </div>:<div className={s.errorMessage}><p role="alert">{error}</p>{signupOffer?<div className={s.errorActions}><Action type="button" variant="secondary" onClick={()=>{setError('');setSignupOffer(false);}}>닫기</Action><ActionLink href={signupLink}>회원가입</ActionLink></div>:outputBlockedAgain?<div className={s.errorActions}><Action type="button" variant="secondary" onClick={()=>{setError('');setOutputBlockedAgain(false);}}>닫기</Action><Action type="button" onClick={()=>{setError('');setOutputBlockedAgain(false);setStage('edit');}}>옵션 바꾸기</Action></div>:retryable?<div className={s.errorActions}><Action type="button" variant="secondary" onClick={()=>{setError('');setRetryable(false);}}>아니요</Action><Action type="button" onClick={()=>{setError('');setRetryable(false);void generate(true);}}>네</Action></div>:<Action type="button" onClick={()=>setError('')}>확인</Action>}</div>}
 </Dialog></>;
}

/** Full-screen look at one result: swipe or arrows to move, pick it from here, Esc or 닫기 returns to the editor (the editor stays open). */
// 2026-11-14 user decision: downloads are always PNG, converted in the browser from the stored image (no server change).
export async function toPng(blob:Blob){
 if(blob.type==='image/png')return blob;
 const bitmap=await createImageBitmap(blob),canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;
 const context=canvas.getContext('2d');if(!context)throw new Error('canvas');context.drawImage(bitmap,0,0);bitmap.close?.();
 return await new Promise<Blob>((resolve,reject)=>canvas.toBlob(png=>png?resolve(png):reject(new Error('png')),'image/png'));
}


/** 2026-11-21 user request: signed-out visitors read the member benefit during the ~30 s wait. Not tappable: leaving now would lose the photo being made, and fingers are busy with the heart game. */
function SignupWaitBanner(){
 return <aside className={s.signupWait} aria-label="회원 혜택">
  <Image src="/illustrations/try/guest-ticket-v1.webp" alt="" width={56} height={56}/>
  <div><p className={s.signupWaitTitle}>회원은 <strong>매일 10장</strong> 무료</p><p className={s.signupWaitText}>비회원 이용권은 매일 오전 9시 충전<br/>사진이 완성되면 가입해 보세요.</p></div>
 </aside>;
}
