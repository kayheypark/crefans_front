import {platformRequest} from '@/lib/api/platform';
import type {ApiResult} from '@/types/crefans';
import type {AiPhotoEditResult} from '@/types/crefans-studio-management';
type Job={job:string;status:'pending'|'done'|'failed';result?:AiPhotoEditResult;error?:{code:string;message:string}};
type Request=<T>(path:string,body?:unknown)=>Promise<ApiResult<T>>;
const pause=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
function foreground(){
 if(typeof document==='undefined'||document.visibilityState!=='hidden')return Promise.resolve();
 return new Promise<void>(resolve=>{const onVisible=()=>{if(document.visibilityState!=='hidden'){document.removeEventListener('visibilitychange',onVisible);resolve();}};document.addEventListener('visibilitychange',onVisible);onVisible();});
}
/** Never resubmit a generation with a new ID after an ambiguous network failure. */
export async function requestAiPhotoJob(path:string,body:FormData,request:Request=platformRequest,wait=pause,visible=foreground):Promise<ApiResult<AiPhotoEditResult>>{
 const key='crefans:pending-photo:'+path,source=String(body.get('sourceId')||'');
 let previous:{job:string;source:string;at:number}|null=null;
 try{const raw=sessionStorage.getItem(key);if(raw){const saved=JSON.parse(raw);if(saved.source===source&&Date.now()-saved.at<86400000&&/^[a-f0-9-]{36}$/i.test(saved.job))previous=saved;}}catch{}
 const job=previous?.job||crypto.randomUUID();body.set('async','true');body.set('clientJobId',job);
 try{sessionStorage.setItem(key,JSON.stringify({job,source,at:previous?.at||Date.now()}));}catch{}
 const clear=()=>{try{if(JSON.parse(sessionStorage.getItem(key)||'null')?.job===job)sessionStorage.removeItem(key);}catch{}};
 let accepted=!!previous;
 for(let attempt=0;attempt<600;attempt++){
  await visible();
  if(!accepted){
   const started=await request<Job>(path,body);
   if(started.success){accepted=true;const done=finish(started.data);if(done){clear();return done;}}
   else if(started.errorCode!=='NETWORK_ERROR'){clear();return started as ApiResult<AiPhotoEditResult>;}
  }
  const status=await request<Job>(path.replace(/\/(?:edit|face-profile\/generate)$/,'/edit-status')+'?job='+encodeURIComponent(job));
  if(status.success){accepted=true;const done=finish(status.data);if(done){clear();return done;}}
  else if(status.errorCode==='AI_JOB_NOT_FOUND'){if(accepted){clear();return {success:false,data:null,errorCode:'AI_JOB_EXPIRED',errorMessage:'생성 작업을 확인하지 못했어요. 이용 내역을 확인해 주세요.'};}}
  else if(status.errorCode==='UNAUTHORIZED'||status.errorCode==='FORBIDDEN')return status as ApiResult<AiPhotoEditResult>;
  // A disconnected status request is not a failed image generation. Retry only the receipt read.
  await wait(2000);
 }
 return {success:false,data:null,errorCode:'AI_JOB_PENDING',errorMessage:'생성 결과 확인이 지연되고 있어요. 이용 내역을 확인해 주세요. 중복 생성은 하지 않았어요.'};
}
function finish(job:Job):ApiResult<AiPhotoEditResult>|null{
 if(job.status==='done'&&job.result)return {success:true,data:job.result,errorCode:null,errorMessage:null};
 if(job.status==='failed')return {success:false,data:null,errorCode:job.error?.code||'AI_JOB_FAILED',errorMessage:job.error?.message||'사진을 만들지 못했어요.'};
 return null;
}
