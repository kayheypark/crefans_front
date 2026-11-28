'use client';
import {useEffect,useRef,useState} from 'react';
import {useSearchParams,useRouter} from 'next/navigation';
import {billingAttemptKey,readBillingCallback,type BillingAttempt} from '@/lib/api/billing';
import {platformRequest as api} from '@/lib/api/platform';
export function useCheckoutModel(id:string,refresh:()=>Promise<void>){
 const [order,setOrder]=useState<any>(null),[sellerName,setSellerName]=useState(''),[sellerImage,setSellerImage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),paying=useRef(false);
 useEffect(()=>{let alive=true;setOrder(null);setError('');void api<any>(`/checkout/${encodeURIComponent(id)}`).then(r=>{if(alive){if(r.success)setOrder(r.data);else setError(r.errorMessage);}});return()=>{alive=false;};},[id]);
 // The seller is named in the checkout (전자상거래법 시행규칙 제11조의2); the order snapshot carries only the creator id.
 const creatorId=order?.snapshot?.creatorId;
 useEffect(()=>{let alive=true;setSellerName('');setSellerImage('');if(creatorId)void api<any>(`/profiles/${encodeURIComponent(creatorId)}`).then(r=>{if(alive&&r.success&&typeof r.data?.name==='string'){setSellerName(r.data.name);if(typeof r.data.image==='string')setSellerImage(r.data.image);}});return()=>{alive=false;};},[creatorId]);
 async function pay(paymentTerms?:string){if(paying.current)return;paying.current=true;setBusy(true);setError('');try{if(order?.status==='failed'){const retry=await api<any>(`/checkout/${encodeURIComponent(id)}/retry`,{});if(!retry.success){setError(retry.errorMessage);return;}setOrder(retry.data);}const result=await api<any>(`/checkout/${encodeURIComponent(id)}/pay`,paymentTerms?{paymentTerms}:{});if(result.success){setOrder(result.data.order);await refresh();}else{setError(result.errorMessage);const current=await api<any>(`/checkout/${encodeURIComponent(id)}`);if(current.success)setOrder(current.data);}}finally{paying.current=false;setBusy(false);}}
 return{order,error,busy,pay,setError,sellerName,sellerImage};
}
export function useBillingResult(success:boolean,refresh:()=>Promise<void>,signedIn=true){
 const query=useSearchParams(),router=useRouter(),started=useRef(false),captured=useRef<ReturnType<typeof readBillingCallback>|null>(null),confirming=useRef(false),completed=useRef(false);
 const [result,setResult]=useState({status:(success?'loading':'cancelled') as 'loading'|'success'|'error'|'cancelled',message:success?'카드 등록을 확인하고 있습니다.':'카드 등록을 취소했습니다.',returnPath:'/service/payment-methods',code:''});
 async function confirm(){if(confirming.current||completed.current)return;const input=captured.current;if(!input?.attempt){setResult(previous=>({...previous,status:'error',message:'카드 등록 요청을 찾을 수 없습니다. 새로 진행해주세요.',code:'REGISTRATION_EXPIRED'}));return;}confirming.current=true;try{setResult(previous=>({...previous,status:'loading',message:'카드 등록을 확인하고 있습니다.'}));const response=await api<{message:string;returnPath:string}>('/billing/methods',{...input.attempt,authKey:input.authKey});if(response.success){completed.current=true;captured.current={...input,authKey:null};setResult({status:'success',message:response.data.message,returnPath:response.data.returnPath,code:''});}else setResult(previous=>({...previous,status:'error',message:response.errorMessage,code:response.errorCode}));}finally{confirming.current=false;}}
 useEffect(()=>{if(started.current)return;started.current=true;let saved:BillingAttempt|null=null;try{saved=JSON.parse(sessionStorage.getItem(billingAttemptKey)||'null');}catch{}const input=readBillingCallback(new URLSearchParams(query.toString()),saved);const key=typeof window!=='undefined'?new URLSearchParams(window.location.hash.slice(1)).get('billingKey'):null;
 if(key){input.authKey='portone-dev:'+key;window.history.replaceState(null,'',window.location.pathname);}
 captured.current=input;if(input.attempt){sessionStorage.setItem(billingAttemptKey,JSON.stringify(input.attempt));setResult(previous=>({...previous,returnPath:input.attempt!.returnPath}));}router.replace(`/service/billing/${success?'success':'fail'}`,{scroll:false});if(!success)setResult(previous=>({...previous,status:input.code==='PAY_PROCESS_CANCELED'||!input.code?'cancelled':'error',message:input.code==='PAY_PROCESS_CANCELED'||!input.code?'카드 등록을 취소했습니다.':'카드 인증에 실패했습니다. 카드 정보를 확인하고 다시 등록해주세요.',code:'REGISTRATION_FAILED'}));},[success,query,router]);
 useEffect(()=>{if(success&&signedIn&&started.current)void confirm();},[success,signedIn]);
 return{...result,retry:confirm,start:()=>setResult(previous=>({...previous,status:'loading',message:'카드 등록창을 열고 있습니다.'})),setFailure:(message:string,code:string)=>setResult(previous=>({...previous,status:'error',message,code}))};
}
