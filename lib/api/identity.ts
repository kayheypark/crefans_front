import {platformRequest as api} from './platform';
import type {ApiResult} from '@/types/crefans';
export type IdentityRequest = {storeId:string; channelKey:string; identityVerificationId:string};
export const identityRequestKey = 'crefans-inicis-request';
export const identityResultKey = (id:string) => 'crefans-inicis-result:' + id;
export async function verifyIdentity(purpose:'signup'|'withdrawal-pin'):Promise<ApiResult<{message:string;proof:string;verifiedName?:string}>>{
 const popup=window.open('about:blank','crefans-pass','width=480,height=720');
 const start=await api<{attemptId:string;state:string;redirectUrl?:string;portOne?:IdentityRequest}>('/identity/start',{purpose});
 if(!start.success){popup?.close();return start;}
 if(!popup)return{success:false,data:null,errorMessage:'본인인증 팝업을 허용해주세요.',errorCode:'POPUP_BLOCKED'};
 const {portOne,redirectUrl}=start.data;
 const resultKey=portOne ? identityResultKey(portOne.identityVerificationId) : null;
 if(portOne){
   popup.sessionStorage.setItem(identityRequestKey,JSON.stringify(portOne));
   popup.opener=null;
   popup.location.replace('/identity/inicis');
 }else if(redirectUrl)popup.location.href=redirectUrl;
 else{popup.close();return{success:false,data:null,errorMessage:'본인확인을 시작할 수 없어요.',errorCode:'IDENTITY_INCOMPLETE'};}
 for(let count=0;count<180;count++){
   await new Promise(resolve=>setTimeout(resolve,2000));
   if(resultKey){
     const marker=localStorage.getItem(resultKey);
     if(marker)localStorage.removeItem(resultKey);
     if(marker!=='complete'){
       if(marker==='failed'||popup.closed)break;
       continue;
     }
   }
   const result=await api<{status:string;proof:string|null;message:string;verifiedName?:string}>('/identity/status',{attemptId:start.data.attemptId,state:start.data.state,...(portOne?{complete:true}:{})});
   if(!result.success){popup.close();return result;}
   if(result.data.status==='verified'&&result.data.proof){popup.close();return{success:true,data:{message:result.data.message,proof:result.data.proof,verifiedName:result.data.verifiedName},errorMessage:null,errorCode:null};}
   if(popup.closed)break;
 }
 popup.close();return{success:false,data:null,errorMessage:'본인인증을 완료하지 못했습니다. 다시 시도해주세요.',errorCode:'IDENTITY_INCOMPLETE'};
}
