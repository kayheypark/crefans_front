'use client';
import {useEffect,useState} from 'react';
import {SIGNUP_COMPLETE_KEY,loginHref,loginTarget} from '@/lib/crefans/login-return';
import {readSignupEdit} from '@/lib/crefans/signup-photo-edit';
import {GuardPage} from './GuardPage';

/** Dedicated page after a successful signup (2026-10-31, replaces the completion dialog). Live mode shows it only after a
 *  signup in this tab; opening the address directly goes back to the signup form. Preview always shows it.
 *  2026-11-18: signup signs the member in, so a signed-in member gets 계속하기 to the screen the signup started from (`next`,
 *  checked like the login return path, otherwise the feed). If that sign-in did not happen the page still offers login. */
export function SignupCompletePage({basePath,live,leave,next=null,signedIn,memberId}:{basePath:string;live:boolean;leave?:(path:string)=>void;next?:string|null;signedIn?:boolean;memberId?:string}){
  const [ready,setReady]=useState(!live),[resumeLogin,setResumeLogin]=useState(false),[photo,setPhoto]=useState<string|null>(null);
  useEffect(()=>{if(!live)return;let done=false;try{done=!!sessionStorage.getItem(SIGNUP_COMPLETE_KEY);setResumeLogin(sessionStorage.getItem('crefans-signup-edit-login')==='1');setPhoto(sessionStorage.getItem('crefans-signup-photo-result'));}catch{}if(done)setReady(true);else leave?.(`${basePath}/signup`);},[live,basePath,leave]);
  // Live mode waits for the session check so the button does not switch from 로그인 to 계속하기 after it is shown.
  if(!ready||(live&&signedIn===undefined))return null;
  const target=loginTarget(basePath,next);
  const welcome=photo==='saved'?'선택한 사진을 내 보관함에 저장했어요.':photo==='unavailable'?'선택한 체험 사진을 확인할 수 없어 보관하지 못했어요.':'크레팬스에 오신 것을 환영해요.';
  if(signedIn&&memberId&&readSignupEdit('member.'+memberId))return <GuardPage title="회원가입이 완료됐어요" description={<>{photo==='saved'&&<>{welcome}<br/></>}비회원으로 작성 중이던 AI 편집 정보를 가져왔어요.</>} primary={{href:basePath+'/studio/content/new?resumePhoto=1',label:'이어서 작성하기'}}/>;
  if(signedIn)return <GuardPage title="회원가입이 완료됐어요" description={<>{welcome}<br/>로그인도 함께 완료됐어요.</>} primary={{href:target,label:'계속하기'}}/>;
  if(live&&!signedIn&&resumeLogin)return <GuardPage title="회원가입이 완료됐어요" description="로그인하면 비회원으로 작성 중이던 AI 편집을 이어갈 수 있어요." primary={{href:loginHref(basePath,basePath+'/studio/content/new?resumePhoto=1'),label:'로그인하고 이어서 작성하기'}}/>;
  return <GuardPage title="회원가입이 완료됐어요" description={<>{welcome}<br/>로그인하고 새로운 이야기를 만나보세요.</>} primary={{href:next?loginHref(basePath,target):`${basePath}/login`,label:'로그인하러 가기'}}/>;
}
