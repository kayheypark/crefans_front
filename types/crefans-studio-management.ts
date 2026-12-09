/** 2026-11-21: review instead of the heart game on a repeat generation. */
/** 2026-11-23: shown after two AI successes; standard rewards by effort; detailed 1-star feedback may earn tickets. defaultsKept = 5/좋아요 untouched. */
export type AiReviewInput={rating:number;sentiment:'good'|'bad'|'unsure';comment?:string;defaultsKept?:boolean};
export type AiReviewReward={unit:'hearts'|'tickets';rating:number;comment:number;detailedOneStarTickets?:number};
export type AiReviewStatus={eligible:boolean;reward?:AiReviewReward};
export type AiReviewResult={id:string;hearts:number;tickets:number;capped:boolean;wallet?:{hearts:number;credits:number}};
export type AiReviewModel={status:()=>Promise<ApiResult<AiReviewStatus>>;submit:(input:AiReviewInput)=>Promise<ApiResult<AiReviewResult>>};
export type AiHeartInput={action:'start'|'click'|'finish'|'timing-start'|'timing-stop'|'timing-cancel'|'timing-status';id?:string;piece?:number;eventId?:string;elapsedMs?:number;mediaId?:string};
/** 2026-11-30: 10-second challenge attempts left today (5 a day, +3 per share of an own AI photo, 3 shares a day). */
export type AiTimingAttempts={limit:number;used:number;remaining:number;shareBonus:number;sharesLeft:number};
export type AiTimingSettlement={awarded:number;capped:boolean;exact:boolean;status:string;attempts?:AiTimingAttempts};
export type AiHeartResult={attempts?:AiTimingAttempts;granted?:boolean;timing?:AiTimingSettlement;remaining?:number;id?:string;kinds?:('heart'|'candy'|'moon')[];score?:number;hearts?:number;credits?:number;earned?:number;converted?:number;/** 2026-11-21 guest: credit paid for this game (0 or 0.5) and whether today's cap stopped it. */ticket?:number;capped?:boolean};
import type {ShopModel} from './crefans-shop';
import type {ShareReport} from '@/lib/api/share-report';
export type {ShareReport};
// 2026-11-19 이탈 분석: AI 사진 퍼널 단계(편집창 열림·사진 결정·결과 공유 완료). actor는 모델이 붙인다.
// 2026-11-20 이탈 분석(생성 성공 9개 중 8개가 사진 결정 없이 이탈): 결과 화면의 닫기·원본으로·계속 보정도 단계로 남긴다(actor·mode만).
// 2026-11-21: share button press and Coupang link click are funnel steps too (PostHog).
export type AiPhotoFunnelStep='ai_editor_opened'|'photo_decided'|'ai_result_share_clicked'|'ai_result_shared'|'costume_shop_clicked'|'ai_result_closed'|'ai_result_original'|'ai_result_continue'|'ai_generation_blocked';
// 2026-11-26 이탈 분석 수정안 A: 만들기가 서버 요청 전에 막힌 이유(고정 코드만, 프롬프트·문구는 보내지 않음).
export type AiPhotoBlockReason='no_source'|'credits'|'no_prompt'|'too_long'|'mask'|'invalid'|'heart_game'|'mask_build';
import type {ApiResult} from './crefans';
import type {CreatorTerms} from '@/lib/crefans/creator-payout-policy';

export type StudioContentStatus='draft'|'published'|'scheduled';
/** `processing`: an iPhone .mov being converted to MP4 on the server; `failed`: conversion failed (not shown in the post).
 * `preview`: the creator's own local copy (object URL) used as the thumbnail until conversion ends. */
export type StudioMedia={standardFace?:boolean;aiSharePresets?:string[];id:string;type:'image'|'video';url:string;processing?:boolean;failed?:boolean;preview?:string;thumbnailUrl?:string;/** Made by the studio AI photo editor; shown with an 'AI 생성' mark. */aiGenerated?:boolean;/** AI photo made with a game/anime costume (server metadata, 2026-11-18): the post stays fully public and takes no tips. */franchiseCostume?:boolean};
export type AiPhotoKind='outfit'|'skin'|'contacts'|'makeup'|'hair'|'expression'|'pose'|'background'|'camera'|'lens'|'body';
/** 2026-11-22: 'face' comes only from a personal library reference (내 보관함 얼굴), never from a preset tab. */
export type AiPhotoEditKind=AiPhotoKind|'face';
export type AiPhotoStyle='photo'|'cosplay'|'daily';
/** `mask`: PNG the size of the source, transparent where the photo may change (outfit edits). `consent`: the creator confirmed the person is themselves or agreed. */
export type AiPhotoCropInput={sourceId:string;left:number;top:number;width:number;height:number};
export type AiPhotoEditInput={useFaceProfile?:boolean;/** 2026-11-20: the user's own uploaded photo used as the background reference. */backgroundMediaId?:string;generationMethod?:import('@/lib/crefans/ai-photo').AiPhotoGenerationMethod;/** 2026-11-17: titles of the chosen non-outfit/background presets, counted by the server for HOT stats (aggregate only). */presetKeys?:{kind:string;key:string}[];/** 2026-11-17: 네 after an image-server refusal regenerates with the improved wording. */retryImproved?:boolean;backgroundId?:string;libraryIds?:string[];aspectRatio?:import('@/lib/crefans/ai-photo-crop').AiPhotoRatio;heartGameId?:string;deferGameSettlement?:boolean;source:StudioMedia;mode?:'general'|'cosplay';kind:AiPhotoEditKind|'combined';editKinds?:AiPhotoEditKind[];costumeIds?:string[];targetGender?:'female'|'male';prompt:string;style:AiPhotoStyle;mask?:Blob;consent:true};
export type AiPhotoEditResult={images:StudioMedia[];remaining:number};
/** `media` holds images and videos in display order, at most `mediaUploadMaxItems` (10). */
export type StudioContent={id:string;category?:string|null;title:string;body:string;/** Set when an operator hid the post (terms §8); only the author can still see it. */hiddenByOperator?:boolean;/** Set when the author or an operator unpublished the post (postings.is_public=false): only the author sees it until it is made public again. */unpublished?:boolean;media:StudioMedia[];/** Has a game/anime costume AI photo (server, 2026-11-18). */commercialRestricted?:boolean;/** Per-post switch; the studio-wide setting still takes precedence. */commentsEnabled:boolean;tipsEnabled?:boolean;/** 2026-12-09: creator public post shown to signed-out visitors without the signup blur. */guestVisible?:boolean;accessPlanId:string|null;/** Minimum purchased rank; mutually exclusive with accessPlanId. */accessLevel?:number|null;status:StudioContentStatus;scheduledAt:string|null;updatedAt:string};
export type StudioMembership={id:string;name:string;rank?:number;price:number;benefits:string[];active:boolean;version:number;image?:string;canDelete?:boolean};
export type StudioSubscriber={id:string;name:string;handle:string;image?:string;planId:string;planSnapshot:{name:string;price:number;benefits:string[];version:number;image?:string};status:'active'|'cancelled'|'expired';joinedAt:string;renewAt:string};
export type ContentInput=Omit<StudioContent,'id'|'updatedAt'>&{id?:string};
export type MembershipInput={id?:string;name:string;rank?:number;price:number;benefits:string[];image?:string};
export type StudioManagementModel={
  promptTools?:import('./crefans-prompt-tools').PromptToolsModel;
  photoLibrary?:import('./crefans-photo-library').PhotoLibraryModel;
  shop?:ShopModel;
  now:string;
  contents:StudioContent[];
  memberships:StudioMembership[];
  /** 2026-11-16: false when the creator has no partnership contract (verified badge); new memberships need it. Unknown = undefined. */
  membershipPartner?:boolean;
  subscribers:StudioSubscriber[];
  selectedContentStatus?:StudioContentStatus;
  selectedSubscriberPlanId?:string;
  selectedSubscriberId?:string;
  notice?:string;
  /** Today's AI photo edits left; absent when the editor is not offered. */
  aiPhotoQuota?:{hearts?:number;rewardRemaining?:number;rewardExpiries?:{expiresAt:string;amount:number;orLater:boolean}[];paidExpiries?:{expiresAt:string;amount:number;orLater:boolean}[];rewardValidDays?:number|null;paidRemaining?:number;remaining:number;limit:number;/** Storable reset tickets (2026-11-13): spend one to clear today's usage. */resetTickets?:{count:number;nextExpiresAt:string|null};/** Median seconds of recent real edits; null until one has finished. */typicalSeconds?:number|null};
  /** The creator's own fee terms from the studio finance API; absent means the default rate. */
  creatorTerms?:CreatorTerms|null;
  actions:{
    saveContent:(input:ContentInput)=>Promise<ApiResult<{id:string;message:string}>>;
    deleteContent:(id:string,confirmation:string)=>Promise<ApiResult<{message:string}>>;
    /** Unpublish (`false`) or publish again (`true`); operator hiding is not affected. */
    setContentPublic:(id:string,isPublic:boolean)=>Promise<ApiResult<{message:string}>>;
    saveMembership:(input:MembershipInput)=>Promise<ApiResult<{id:string;message:string}>>;
    deleteMembership:(id:string,confirmation:string)=>Promise<ApiResult<{message:string}>>;
    uploadMembershipImage:(file:File)=>Promise<ApiResult<{image:string}>>;
    discardMembershipImage:(image:string)=>void;
    uploadContentMedia:(file:File)=>Promise<ApiResult<StudioMedia>>;
    discardContentMedia:(url:string)=>void;
    /** Conversion state of an uploaded iPhone video; absent in the mock, where nothing converts. */
    mediaStatus?:(id:string)=>Promise<ApiResult<{status:'processing'|'completed'|'failed'}>>;
    setMembershipActive:(id:string,active:boolean)=>Promise<ApiResult<{message:string}>>;
    /** AI photo edit (outfit, pose, background). Absent until the server feature is connected: the editor button is hidden. */
    aiHeartGame?:(input:AiHeartInput)=>Promise<ApiResult<AiHeartResult>>;
    aiReview?:AiReviewModel;
    aiCropPhoto?:(input:AiPhotoCropInput)=>Promise<ApiResult<StudioMedia>>;
    aiEditPhoto?:(input:AiPhotoEditInput)=>Promise<ApiResult<AiPhotoEditResult>>;
    refreshAiPhotoQuota?:()=>Promise<void>;
    useAiPhotoTicket?:()=>Promise<ApiResult<AiPhotoTicketResult>>;
    // 2026-11-19: share-button report and AI photo funnel steps go through the model (components never call API/analytics directly).
    reportShare?:(report:ShareReport)=>void;
    trackAiPhoto?:(step:AiPhotoFunnelStep,props:{mode:string;kind?:string;reason?:AiPhotoBlockReason})=>void;
    /** 2026-11-24: the trial's 'AI로 내용 작성' for signed-in members (POST /studio/content/caption). */
    writeCaption?:(input:{category?:string;items:string[];prompt:string;title?:string;body?:string})=>Promise<ApiResult<{title:string;body:string;source:'ai'|'template'}>>;
  };
};

/** POST /studio/ai-photo/reset-ticket (2026-11-13). */
export type AiPhotoTicketResult={remaining:number;limit:number;resetTickets:{count:number;nextExpiresAt:string|null};message:string};
