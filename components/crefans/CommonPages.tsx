'use client';
import {useScrollTopOnChange} from '@/lib/design/scroll-top';
import {Toast} from '@/components/ui/Toast';
import {useSnackbarMessage} from '@/components/ui/SnackbarProvider';
import {MarqueeText} from '@/components/ui/MarqueeText';

import {BackButton} from './BackButton';
import {MembershipCompletePage} from './MembershipCompletePage';
import {CreatorName} from './CreatorName';
import {LegalDocumentBody} from './LegalDocumentBody';
import {DelayedSpinner} from '@/components/ui/DelayedSpinner';

import {DialogActions} from '@/components/ui/DialogActions';
import Link from 'next/link';
import {TextLink} from '@/components/ui/TextLink';
import {useEffect,useState,type FormEvent} from 'react';
import {Checkbox} from '@/components/ui/Choice';
import {SelectField} from '@/components/ui/SelectField';
import {Dialog,Field} from '@/components/ui/Primitives';
import type {ServiceViewModel} from '@/types/crefans';
import type {CommonActionResult,CommonModel,LegalKind} from '@/types/crefans-common';
import {Action,ActionLink,Avatar,Empty,Notice,PageTitle} from './ServiceUI';
import {FollowButton} from './FollowButton';
import Icon from './Icon';
import s from './common.module.css';
import complete from './signup-complete.module.css';
import billing from './billing-result.module.css';
import {billingMaintenance,useCardMaintenance} from './CardMaintenance';

function useTask(){
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useSnackbarMessage();
  async function run(action:()=>Promise<CommonActionResult>,success?:()=>void){if(busy)return;setBusy(true);setError('');setMessage('');try{const result=await action();if(result.success){setMessage(result.data.message);success?.();}else setError(result.errorMessage);}catch{setError('요청을 처리하지 못했어요. 다시 시도해 주세요.');}finally{setBusy(false);}}
  return {busy,error,message,run,setError,clearMessage:()=>setMessage('')};
}
function Status({task}:{task:ReturnType<typeof useTask>}){return <>{task.error&&<p className={s.error} role="alert">{task.error}</p>}<Toast message={task.message} onClose={task.clearMessage}/></>;}
export function CommonNavigation({basePath}:{basePath:string}){return <nav className={s.supportNav} aria-label="서비스 안내">{[['notices','공지사항'],['events','이벤트 안내'],['support','고객센터'],['legal/terms','이용약관'],['legal/privacy','개인정보처리방침'],['legal/policy','운영정책']].map(([path,label])=><Link key={path} href={`${basePath}/${path}`}>{label}</Link>)}</nav>;}

export function FollowingPage({model}:{model:ServiceViewModel}){
  const [query,setQuery]=useState('');
  /** Rows stay on screen after an unfollow so a change of heart is one click away; new follows are added as they happen. */
  const [shown,setShown]=useState(()=>model.following);
  useEffect(()=>{setShown(previous=>[...previous,...model.following.filter(id=>!previous.includes(id))]);},[model.following]);
  const following=model.data.creators.filter(creator=>model.following.includes(creator.id));
  const filtered=model.data.creators.filter(creator=>shown.includes(creator.id)&&`${creator.name} ${creator.handle}`.includes(query.trim()));
  return <section className={s.page}><PageTitle back={<BackButton href={`${model.basePath}/me`} label="내 프로필로 돌아가기"/>}>팔로잉 목록 <small>{following.length}</small></PageTitle><label className={s.search}><Icon name="search" width={18} height={18}/><input value={query} onChange={event=>setQuery(event.target.value)} aria-label="팔로잉 검색" placeholder="크리에이터 이름으로 검색"/></label><div className={s.followingList}>{filtered.map(creator=><div className={s.following} key={creator.id}><Link href={`${model.basePath}/creator/${creator.id}`}><Avatar creator={creator} size={52}/><span><strong><CreatorName person={creator}/></strong><small><MarqueeText text={`@${creator.handle}`}/></small><p>{creator.bio}</p></span></Link><FollowButton following={model.following.includes(creator.id)} name={creator.name} onToggle={()=>model.toggleFollow(creator.id)}/></div>)}</div>{!filtered.length&&<Empty title={query?'검색 결과가 없어요':'팔로잉한 크리에이터가 없어요'} action={<TextLink href={`${model.basePath}/explore`}>크리에이터 둘러보기</TextLink>}/>}</section>;
}

/** People following me: read-only rows, no follow-back button (the fan may not be a creator). */
export function FollowersPage({model}:{model:ServiceViewModel}){
  const [query,setQuery]=useState('');
  const followers=model.data.followers||[],filtered=followers.filter(person=>`${person.name} ${person.handle}`.includes(query.trim()));
  return <section className={s.page}><PageTitle back={<BackButton href={`${model.basePath}/me`} label="내 프로필로 돌아가기"/>}>팔로워 목록 <small>{followers.length}</small></PageTitle><label className={s.search}><Icon name="search" width={18} height={18}/><input value={query} onChange={event=>setQuery(event.target.value)} aria-label="팔로워 검색" placeholder="이름으로 검색"/></label><div className={s.followingList}>{filtered.map(person=><div className={s.following} key={person.id}><Avatar creator={person} size={52}/><span className={s.followerName}><strong><CreatorName person={person}/></strong><small><MarqueeText text={`@${person.handle}`}/></small></span></div>)}</div>{!filtered.length&&<Empty title={query?'검색 결과가 없어요':'아직 팔로워가 없어요'} description={query?undefined:'게시물과 댓글로 활동하면 팔로워가 생겨요.'}/>}</section>;
}

export function NoticesPage({model,basePath,title='공지사항'}:{model:CommonModel;basePath:string;title?:string}){
  const [query,setQuery]=useState('');
  const filtered=model.notices.filter(notice=>notice.title.includes(query.trim()));
  return <section className={s.page}><PageTitle>{title}</PageTitle><label className={s.search}><Icon name="search" width={18} height={18}/><input value={query} onChange={event=>setQuery(event.target.value)} aria-label="공지사항 검색" placeholder="공지 제목을 검색해 보세요"/></label><div className={s.noticeList}>{filtered.map(notice=><Link href={`${basePath}/notices/${notice.id}`} key={notice.id}><div>{notice.pinned&&<span className={s.badge}>중요</span>}<h2>{notice.title}</h2><small>{notice.date}</small></div><Icon name="chevron" width={18} height={18}/></Link>)}</div>{!filtered.length&&<Empty title={query?'검색 결과가 없어요':'등록된 공지가 없어요'}/>}<CommonNavigation basePath={basePath}/></section>;
}
export function NoticeDetailPage({id,model,basePath}:{id:string;model:CommonModel;basePath:string}){
  const notice=[...model.notices,...(model.creatorNotices||[]),model.bannerNotice,model.creatorHomeBanner,model.creatorStudioBanner].find(item=>item?.id===id);
  if(!notice)return <section className={s.page}><BackButton className={s.back} href={`${basePath}/notices`} label="공지사항 목록으로"/><Empty title="공지사항을 찾을 수 없어요" illustration={false}/></section>;
  const privateNotice=[...(model.creatorNotices||[]),model.creatorHomeBanner,model.creatorStudioBanner].some(item=>item?.id===id);
  const shopNotice=notice.category==='상점'||notice.title.trimStart().startsWith('[상점]');
  return <article className={s.page}><BackButton className={s.back} href={privateNotice?`${basePath}/studio/notices`:`${basePath}/notices`} label="공지사항 목록으로"/><header className={s.documentHead}><h1>{notice.title}</h1><small>{notice.date}</small></header><div className={s.documentBody}>{notice.paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div>{shopNotice&&<ActionLink href={`${basePath}/studio/shop`}>상점 바로가기</ActionLink>}<CommonNavigation basePath={basePath}/></article>;
}
export function LegalPage({kind,model,basePath}:{kind:LegalKind;model:CommonModel;basePath:string}){
  const document=model.legal[kind],[version,setVersion]=useState('');
  if(!document&&model.legalStatus==='loading')return <DelayedSpinner/>;
  if(!document)return <Empty title={model.legalStatus==='error'?'문서를 불러오지 못했어요':'문서를 찾을 수 없어요'} illustration={false} action={<TextLink href={`${basePath}/support`}>고객센터</TextLink>}/>;
  // 2026-11-01: the latest effective date is shown first (an announced revision included); earlier ones are chosen from the
  // select at the top right. Upcoming/current are plain text in the option label.
  const next=model.legal[`${kind}-next`],date=(value:string|null|undefined)=>value?value.replace(/-/g,'.'):'';
  const versions=[...(next?[{key:'next',doc:next,label:`${date(next.effectiveAt)} 시행 (예정)`}]:[]),{key:'current',doc:document,label:`${date(document.effectiveAt)} 시행${next?' (현재)':''}`}];
  const shown=versions.find(item=>item.key===version)||versions[0];
  return <article className={s.page}><PageTitle action={<SelectField className={s.legalVersion} label="시행일 선택" hideLabel options={versions.map(item=>({value:item.key,label:item.label}))} value={shown.key} onChange={setVersion}/>}>{document.title}</PageTitle><LegalDocumentBody document={shown.doc} idPrefix={shown.key==='next'?`${kind}-next`:kind} contents/><CommonNavigation basePath={basePath}/></article>;
}

export function PasswordResetPage({model,basePath}:{model:CommonModel;basePath:string}){
  const task=useTask(),[email,setEmail]=useState(model.auth.email),[code,setCode]=useState(''),[password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[requested,setRequested]=useState(false),[complete,setComplete]=useState(false);
  useScrollTopOnChange(complete?'complete':requested?'code':'email');
  function request(event:FormEvent){event.preventDefault();void task.run(()=>model.actions.requestPasswordReset(email),()=>{setRequested(true);setCode('');});}
  function reset(event:FormEvent){event.preventDefault();if(password.length<8){task.setError('새 비밀번호를 8자 이상 입력해 주세요.');return;}if(password!==confirm){task.setError('비밀번호가 서로 일치하지 않습니다.');return;}if(!code.trim()){task.setError('인증 코드를 입력해 주세요.');return;}void task.run(()=>model.actions.resetPassword({email,code,password}),()=>{setComplete(true);setPassword('');setConfirm('');setCode('');});}
  return <section className={s.authPage}><PageTitle back={<BackButton href={`${basePath}/login`} label="로그인 화면으로 돌아가기"/>}>비밀번호 재설정</PageTitle>{complete?<div className={s.complete}><Icon name="check"/><h2>비밀번호 재설정을 완료했습니다</h2><Link href={`${basePath}/login`} className={s.primaryLink}>로그인하기</Link></div>:<><p className={s.description}>가입한 이메일로 인증한 뒤 새 비밀번호를 설정하세요.</p><form className={s.form} onSubmit={request}><Field label="이메일" type="email" autoComplete="email" required value={email} disabled={task.busy} onChange={event=>{setEmail(event.target.value);setRequested(false);}}/><Action type="submit" disabled={task.busy||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())} variant={requested?'secondary':'primary'}>{requested?'인증 코드 다시 받기':'재설정 코드 받기'}</Action></form>{requested&&<form className={s.form} onSubmit={reset}><Field label="인증 코드" value={code} onChange={event=>setCode(event.target.value)} inputMode="numeric" autoComplete="one-time-code" maxLength={12}/>{model.auth.codeHint&&<small className={s.muted}>{model.auth.codeHint}</small>}<Field label="새 비밀번호" type="password" autoComplete="new-password" value={password} onChange={event=>setPassword(event.target.value)} hint="8자 이상 입력해 주세요."/><Field label="새 비밀번호 확인" type="password" autoComplete="new-password" value={confirm} onChange={event=>setConfirm(event.target.value)}/><Action type="submit" disabled={task.busy||!code.trim()||password.length<8||password!==confirm}>{task.busy?'변경 중...':'비밀번호 변경'}</Action></form>}</>}<Status task={task}/>{model.auth.guidance&&<Notice>{model.auth.guidance}</Notice>}</section>;
}

export function PaymentMethodsPage({model,basePath}:{model:CommonModel;basePath:string}){
  const task=useTask(),[selected,setSelected]=useState<string|null>(null),[adding,setAdding]=useState(false),maintenance=useCardMaintenance();
  const method=model.paymentMethods.find(item=>item.id===selected);
  return <section className={s.page} data-pull-refresh-block={task.busy||undefined}><PageTitle action={<Action disabled={task.busy} onClick={()=>{if(model.registrationPreview)setAdding(true);else if(billingMaintenance())maintenance.show();else void task.run(()=>model.actions.addPaymentMethod());}}>결제수단 등록</Action>}>결제수단 관리</PageTitle>{model.paymentMethods.length?<div className={s.paymentList}>{model.paymentMethods.map(item=><article key={item.id}><span className={s.cardIcon}><Icon name="card"/></span><div><strong>{item.label}</strong>{item.isDefault&&<span className={s.badge}>기본</span>}<p>{item.description}</p>{item.requiresUpdate&&<p role="status">사용할 수 없는 카드입니다. 다른 카드를 등록해주세요.</p>}</div><div className={s.paymentActions}>{!item.isDefault&&<button type="button" disabled={task.busy||item.requiresUpdate} onClick={()=>void task.run(()=>model.actions.setDefaultPaymentMethod(item.id))}>기본으로 설정</button>}<button type="button" onClick={()=>setSelected(item.id)}>삭제</button></div></article>)}</div>:<Empty title="등록된 결제수단이 없어요" description="결제수단을 등록하고 이곳에서 관리하세요."/>}<Status task={task}/>{model.paymentMethods.some(item=>item.requiresUpdate&&item.isDefault)&&<Notice>다른 카드를 등록하고 기본 결제수단으로 설정해주세요. 복구 기간 안에 변경하면 미결제 멤버십 갱신을 다시 시도합니다. 이미 갱신을 해지한 멤버십은 다시 결제하지 않습니다.</Notice>}{model.paymentGuidance&&<Notice>{model.paymentGuidance}</Notice>}<TextLink href={`${basePath}/subscriptions?tab=payments`} className={s.textLink}>결제 내역 확인</TextLink>{model.registrationPreview&&<PaymentRegistrationPreview config={model.registrationPreview} open={adding} onClose={()=>setAdding(false)} busy={task.busy} error={task.error} onRegister={card=>void task.run(()=>model.actions.addPaymentMethod({previewCard:card}),()=>setAdding(false))}/>}<Dialog open={!!method} onClose={()=>setSelected(null)} title="결제수단을 삭제할까요?"><p className={s.description}>{method?.label} 결제수단을 삭제합니다. 구독이 있다면 다음 결제에 사용할 결제수단을 확인해 주세요.</p><Status task={task}/><DialogActions style={{marginTop:24}}><Action variant="secondary" onClick={()=>setSelected(null)}>취소</Action><Action variant="danger" disabled={task.busy} onClick={()=>{if(method)void task.run(()=>model.actions.removePaymentMethod(method.id),()=>setSelected(null));}}>삭제하기</Action></DialogActions></Dialog>{maintenance.dialog}</section>;
}


function PaymentRegistrationPreview({config,open,onClose,busy,error,onRegister}:{config:NonNullable<CommonModel['registrationPreview']>;open:boolean;onClose:()=>void;busy:boolean;error:string;onRegister:(card:'shinhan'|'samsung'|'kb')=>void}){
 const [card,setCard]=useState<'shinhan'|'samsung'|'kb'>('shinhan'),[consent,setConsent]=useState(false),[code,setCode]=useState(''),[step,setStep]=useState(1);
 useEffect(()=>{if(open){setStep(1);setConsent(false);setCode('');}},[open]);
 const number=config.cards.find(item=>item.value===card)?.number||'';
 return <Dialog open={open} onClose={busy?()=>{}:onClose} title="카드 등록"><div className={s.registration}><p className={s.description}>{step===1?'카드 정보 확인':'본인 확인'}</p>{step===1?<><SelectField label="카드" value={card} onChange={value=>{if(value==='shinhan'||value==='samsung'||value==='kb')setCard(value);}} options={config.cards}/><Field label="카드번호" value={number} readOnly/><Field label="유효기간" value={config.expiry} readOnly/><Checkbox label="정기결제를 위한 카드 등록에 동의합니다." checked={consent} onChange={setConsent}/></>:<><p>등록할 카드: {number}</p><Field label="인증번호" value={code} onChange={event=>setCode(event.target.value.replace(/\D/g,''))} maxLength={6} inputMode="numeric" autoComplete="one-time-code"/><small className={s.muted}>인증번호: {config.code}</small></>}{error&&<p className={s.error} role="alert">{error}</p>}<DialogActions><Action variant="secondary" disabled={busy} onClick={()=>{if(step===2)setStep(1);else onClose();}}>{step===2?'이전':'취소'}</Action><Action disabled={busy||(step===1?!consent:code!==config.code)} onClick={()=>{if(step===1)setStep(2);else onRegister(card);}}>{busy?'등록 중…':step===1?'다음':'인증하고 등록'}</Action></DialogActions></div></Dialog>;
}

export function BillingRegistrationResultPage({status,message,returnPath,onRetry,retryLabel,kind='billing',basePath='/service'}:{basePath?:string;kind?:'billing'|'payment';retryLabel?:string;status:'loading'|'success'|'error'|'cancelled';message:string;returnPath:string;onRetry:()=>void}){
 const checkout=returnPath.startsWith(`${basePath}/checkout`),managementPath=`${basePath}/payment-methods`;
 if(kind==='payment'&&status==='success')return <MembershipCompletePage basePath={basePath} backHref={returnPath}/>;
 if(kind==='billing'&&status==='success')return <section className={s.page}>
  <PageTitle back={<BackButton href={returnPath} label={checkout?'멤버십 결제로 돌아가기':'결제수단 관리로 돌아가기'}/>}>카드 등록 완료</PageTitle>
  <div className={billing.complete}>
   <span className={complete.check} aria-hidden="true"><Icon name="check" width={50} height={50} strokeWidth={2.6}/></span>
   <div className={billing.message} role="status"><h2>카드 등록이 완료됐어요</h2><p>등록한 카드로 결제를 진행할 수 있어요.<br/>{checkout?'이전 화면에서 결제를 이어가세요.':'결제수단 관리에서 등록한 카드를 확인하세요.'}</p></div>
   <div className={billing.actions}><ActionLink href={returnPath} className={billing.return}>이전 화면으로 돌아가기</ActionLink>{returnPath!==managementPath&&<TextLink href={managementPath} className={billing.management}>결제수단 관리</TextLink>}</div>
  </div>
 </section>;
 return <section className={s.page}><PageTitle back={checkout?<BackButton href={returnPath} label="멤버십 결제로 돌아가기"/>:undefined}>{kind==='payment'?(status==='success'?'결제 완료':status==='cancelled'?'결제 취소':'결제 결과'):(status==='success'?'카드 등록 완료':status==='cancelled'?'카드 등록 취소':'카드 등록 결과')}</PageTitle><p role={status==='error'?'alert':'status'}>{message}</p><div className={s.paymentResultActions}>{status==='error'||status==='cancelled'&&(kind!=='payment'||retryLabel)?<Action onClick={onRetry}>{retryLabel||(status==='cancelled'?'다시 등록하기':'다시 확인하기')}</Action>:null}{!checkout&&<TextLink href={returnPath}>{kind==='payment'?'내 구독으로 이동':'결제수단 관리로 이동'}</TextLink>}</div></section>;
}
