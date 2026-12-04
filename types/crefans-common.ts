import type {ApiResult} from './crefans';

export type CommonActionResult=ApiResult<{message:string}>;
export type ServiceNotice={id:string;title:string;category:string;date:string;pinned:boolean;paragraphs:string[]};
export type LegalKind='terms'|'privacy'|'policy';
export type LegalDocument={title:string;updatedAt:string;version?:string;publishedAt?:string;effectiveAt?:string|null;status?:'draft'|'published';notice?:string;sections:{title:string;body:string;links?:{label:string;href:string}[]}[]};
export type CommonModel={
  notices:ServiceNotice[];
  creatorNotices?:ServiceNotice[];
  creatorHomeBanner?:ServiceNotice|null;
  creatorStudioBanner?:ServiceNotice|null;
  bannerNotice?:ServiceNotice|null;
  /** `terms-next`/`policy-next`: a published revision before its effective date. */
  legal:Partial<Record<LegalKind|`${LegalKind}-next`,LegalDocument>>;
  /** Preview loads the published legal text from the public API; absent means ready. */
  legalStatus?:'loading'|'error';
  auth:{email:string;guidance:string;codeHint?:string};
  paymentMethods:{id:string;label:string;description:string;isDefault:boolean;requiresUpdate?:boolean}[];
  paymentGuidance:string;
  registrationPreview?:{cards:{value:'shinhan'|'samsung'|'kb';label:string;number:string}[];expiry:string;code:string};
  actions:{
    requestPasswordReset:(email:string)=>Promise<CommonActionResult>;
    resetPassword:(input:{email:string;code:string;password:string})=>Promise<CommonActionResult>;
    addPaymentMethod:(input?:{returnPath?:string;previewCard?:'shinhan'|'samsung'|'kb'})=>Promise<CommonActionResult>;
    removePaymentMethod:(id:string)=>Promise<CommonActionResult>;
    setDefaultPaymentMethod:(id:string)=>Promise<CommonActionResult>;
  };
};
