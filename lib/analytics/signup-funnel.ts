import {captureEvent,type AnalyticsEvent,type AnalyticsProps} from './posthog';
import {openaiEvent} from './openai-pixel';

export type SignupOperation='email_send'|'email_verify'|'identity_verify'|'create_account';
export type SignupBlocker='email_unverified'|'phone_unverified'|'password_short'|'password_mismatch'|'name_missing'|'nickname_missing'|'policies_unavailable'|'terms_missing'|'privacy_missing'|'identity_unverified'|'age_unconfirmed'|'referral_disclosure_missing';
const operations:SignupOperation[]=['email_send','email_verify','identity_verify','create_account'];
const blockers:SignupBlocker[]=['email_unverified','phone_unverified','password_short','password_mismatch','name_missing','nickname_missing','policies_unavailable','terms_missing','privacy_missing','identity_unverified','age_unconfirmed','referral_disclosure_missing'];
// Provider messages and arbitrary codes may contain personal data. Only these known categories leave the page.
function errorCategory(code?:string|null){
 if(code==='RESEND_COOLDOWN'||code==='RATE_LIMITED')return 'rate_limited';
 if(code==='SIGNUP_INVITE_REQUIRED')return 'invite_required';
 if(code==='EMAIL_ALREADY_EXISTS')return 'account_exists';
 if(code==='INVALID_CODE'||code==='CODE_EXPIRED')return 'verification_rejected';
 // 2026-12-08 이탈 분석: identity (PASS) failures were all 'request_failed', so popup blocks and abandoned popups were indistinguishable.
 if(code==='POPUP_BLOCKED')return 'popup_blocked';
 if(code==='IDENTITY_INCOMPLETE')return 'identity_incomplete';
 if(code==='IDENTITY_FAILED'||code==='IDENTITY_PROVIDER_UNAVAILABLE')return 'identity_failed';
 return 'request_failed';
}
export function createSignupFunnel(enabled:boolean,send:(name:AnalyticsEvent,props:AnalyticsProps)=>void=captureEvent,now=()=>Date.now()){
 const seen=new Set<string>();let lastStep=-1;
 // Analytics must never interrupt signup, even when a client or transport fails.
 function emit(name:AnalyticsEvent,props:AnalyticsProps){if(enabled)try{send(name,{...props,flow_version:'signup_v1'});}catch{}}
 return {
  gate(step:number,reasons:SignupBlocker[]){
   if(!Number.isInteger(step)||step<0||step>2)return;
   const safe=blockers.filter(value=>reasons.includes(value)),key=`${step}:${safe.join(',')}`;
   if(seen.has(key))return;seen.add(key);
   emit('signup_gate_observed',{signup_step:step===0?'contact':step===1?'account':'agreements',blockers:safe});
  },
  step(step:number){if(Number.isInteger(step)&&step>=0&&step<=2&&lastStep!==step){lastStep=step;emit('signup_step_viewed',{signup_step:step===0?'contact':step===1?'account':'agreements'});}},
  async run<T extends {success:boolean;errorCode?:string|null}>(operation:SignupOperation,request:()=>Promise<T>):Promise<T>{
   if(!operations.includes(operation))return request();
   const start=now();emit('signup_operation_started',{operation});
   const elapsed=()=>{const ms=Math.max(0,now()-start);return ms<1000?'under_1s':ms<5000?'1_5s':ms<15000?'5_15s':'over_15s';};
   try{const result=await request();if(result.success&&operation==='create_account')openaiEvent('registration_completed');emit(result.success?'signup_operation_succeeded':'signup_operation_failed',{operation,duration_bucket:elapsed(),...(!result.success?{reason:errorCategory(result.errorCode)}:{})});return result;}
   catch(error){emit('signup_operation_failed',{operation,duration_bucket:elapsed(),reason:'transport_or_unexpected'});throw error;}
  },
 };
}
