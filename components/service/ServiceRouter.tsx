'use client';
import {GuestClaimDialog} from './GuestClaimDialog';
import {MemberIdentityPrompt} from '@/components/crefans/MemberIdentityDialog';
import {ShopContainer} from './ShopContainer';
import {PublicShop} from './PublicShop';
import {BackButton} from '@/components/crefans/BackButton';
import {FoundingBadgeSettings} from '@/components/service/FoundingBadgeSettings';
import {FoundingBadgeEventDetail} from '@/components/service/FoundingBadgeEventDetail';
import {PromotionEventDetail} from '@/components/service/PromotionEventDetail';
import {EventsPage,EventDetailPage} from '@/components/crefans/EventPages';
import {serviceEvents} from '@/lib/content/events';
import {ProfileConnectionsPage} from '@/components/crefans/ProfileConnectionsPage';
import {loadProfileConnections} from '@/features/service/profile-connections';
import {BeanChargePage} from '@/components/crefans/BeanChargePage';
import {SignupCompletePage} from '@/components/crefans/SignupCompletePage';
import {BeanWalletPage,BeanHistoryPage,BeanReferralPage} from '@/components/crefans/BeanWalletPages';
import {ReferralHistoryPage} from '@/components/crefans/ReferralHistoryPage';
import {BeanPaymentResult} from '@/components/service/BeanPaymentResult';
import {Suspense,type ReactNode} from 'react';
import {useFunnelStep} from '@/features/service/useFunnelStep';
import {BeanWithdrawContainer} from './BeanWithdrawContainer';
import {useRouter,useSearchParams} from 'next/navigation';
import PublicMemberPage from '@/components/crefans/PublicMemberPage';
import GuestTrialPage from './GuestTrialPage';
import {useService} from './ServiceProvider';
import {PaymentResult} from './PaymentResult';
import {CheckoutPage,BillingResult} from './CheckoutPage';
import ServiceShell from '@/components/crefans/ServiceShell';
import {LoadingSpinner} from '@/components/ui/LoadingSpinner';
import {useDelayedLoading} from '@/components/ui/useDelayedLoading';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action} from '@/components/crefans/ServiceUI';
import {SignupPage,LoginPage,MyProfilePage,SettingsPage,SupportPage,SignInPrompt} from '@/components/crefans/AccountPages';
import {FeedPage,PostDetailPage,MessagesPage,NotificationsPage} from '@/components/crefans/SocialPages';
import {ExplorePage,CreatorProfilePage,MembershipPage,SubscriptionsPage} from '@/components/crefans/CreatorPages';
import {FollowingPage,FollowersPage,NoticesPage,NoticeDetailPage,LegalPage,PasswordResetPage,PaymentMethodsPage,CommonNavigation} from '@/components/crefans/CommonPages';
import type {LegalKind} from '@/types/crefans-common';
import s from '@/components/crefans/service.module.css';


export default function ServiceRouter({segments,fallback,visibleIds=[]}:{segments:string[];visibleIds?:string[];fallback?:ReactNode}){
 const {model,common,loading,error,refresh,publicProfile,actionNotice,dismissFeedback,guestClaim}=useService(),query=useSearchParams(),router=useRouter(),[screen,id]=segments,basePath=model.basePath;
 const feedback=actionNotice||(error?{message:error,loginRequired:false}:null);
 // Loading rule: a page change shows nothing for the first second, then the shared spinner (no '불러오는 중…' text on every tab tap).
 const slow=useDelayedLoading(loading);
 // Funnel count (2026-11-18): the live signup form was shown to a signed-out visitor (once per tab session).
 useFunnelStep('signup_view',!loading&&!model.signedIn&&screen==='signup'&&id!=='complete');
 function content(){if(loading)return fallback??(slow?<LoadingSpinner/>:null);if(!model.signedIn&&!(['following','followers'].includes(screen)&&query.get('profile'))&&['messages','notifications','me','subscriptions','settings','following','followers','payment-methods','checkout','beans'].includes(screen))return <SignInPrompt basePath={basePath}/>;switch(screen){
  case 'checkout':return <CheckoutPage id={id}/>;
  case 'payment':return <PaymentResult success={id==='success'}/>;
  case 'billing':return <BillingResult success={id==='success'}/>;
  case 'explore':return <ExplorePage model={model}/>;
  case 'creator':return publicProfile?.isCreator===false?<PublicMemberPage profile={publicProfile} model={model}/>:<CreatorProfilePage model={model} id={publicProfile?.id||id}/>;
  case 'member':return publicProfile?<PublicMemberPage profile={publicProfile} model={model}/>:null;
  case 'membership':return <MembershipPage model={model} id={publicProfile?.id||id} initialPlanId={query.get('plan')||undefined}/>;
  // 2026-11-18: signup signs the member in; the return path (?next) rides along to the completion page's 계속하기.
  case 'signup':return id==='complete'?<SignupCompletePage memberId={model.viewerId||undefined} basePath={basePath} live leave={path=>router.replace(path)} next={query.get('next')} signedIn={loading?undefined:model.signedIn}/>:<SignupPage model={model} onComplete={()=>router.push(`${basePath}/signup/complete${query.get('next')?`?next=${encodeURIComponent(query.get('next')!)}`:''}`)}/>;
  case 'login':return <LoginPage model={model} next={query.get('next')} navigate={path=>router.replace(path)}/>;
  case 'beans':return id==='referral'?<BeanReferralPage/>:id==='referral-history'?<ReferralHistoryPage/>:id==='withdraw'?<BeanWithdrawContainer signedIn={model.signedIn} basePath={basePath}/>:id==='charges'||id==='history'||id==='tips'?<BeanHistoryPage key={id} kind={id}/>:id==='charge'?<BeanChargePage/>:id?<BeanPaymentResult success={id==='success'}/>:<BeanWalletPage/>;
  case 'feed':return <FeedPage model={model} latestNotice={common?.bannerNotice??undefined} creatorNotice={common?.creatorHomeBanner??undefined}/>;
  case 'try':return <GuestTrialPage model={model} done={id==='done'} showPromotion={visibleIds.includes('promotion-beans')}/>;
  case 'post':return <PostDetailPage model={model} id={id} forceLocked={query.get('locked')==='1'}/>;
  // 2026-12-10 user decision: 상점 is a bottom-menu tab (signed-out visitors browse, buying asks to sign in) and
  // 메시지 opens from the notification center, so the message list leads back there.
  case 'shop':return model.signedIn?<ShopContainer tab/>:<PublicShop/>;
  case 'messages':return <MessagesPage model={model} startWith={query.get('to')||undefined} back={<BackButton href={`${basePath}/notifications`} label="알림으로 돌아가기"/>}/>;
  case 'notifications':return <NotificationsPage model={model}/>;
  case 'me':return <MyProfilePage model={model}/>;
  case 'subscriptions':return <SubscriptionsPage model={model}/>;
  case 'settings':return <SettingsPage model={model} badgeSettings={<FoundingBadgeSettings showEvent={visibleIds.includes('founding-badge')} key={model.viewer.handle} signedIn={model.signedIn} actions={model.foundingBadge} basePath={basePath}/>}/>;
  case 'support':return <><SupportPage model={model}/><CommonNavigation basePath={basePath}/></>;
  case 'following':return query.get('profile')?<ProfileConnectionsPage key={query.get('profile')+'following'} id={query.get('profile')!} kind="following" basePath={basePath} load={loadProfileConnections}/>:<FollowingPage model={model}/>;
  case 'followers':return query.get('profile')?<ProfileConnectionsPage key={query.get('profile')+'followers'} id={query.get('profile')!} kind="followers" basePath={basePath} load={loadProfileConnections}/>:<FollowersPage model={model}/>;
  case 'payment-methods':return common?<PaymentMethodsPage model={common} basePath={basePath}/>:null;
  case 'events':return id==='founding-badge'?<FoundingBadgeEventDetail key={model.account.email} event={serviceEvents.find(event=>event.id===id)} basePath={basePath} signedIn={model.signedIn} actions={model.foundingBadge}/>:id==='promotion-beans'?<PromotionEventDetail key={model.account.email} event={serviceEvents.find(event=>event.id===id)} basePath={basePath}/>:id?<EventDetailPage event={serviceEvents.find(event=>event.id===id)} basePath={basePath}/>:<EventsPage events={serviceEvents.filter(event=>visibleIds.includes(event.id))} basePath={basePath}/>;
  case 'notices':return !common?null:id?<NoticeDetailPage id={id} model={common} basePath={basePath}/>:<NoticesPage model={common} basePath={basePath}/>;
  case 'legal':return common&&<LegalPage kind={id as LegalKind} model={common} basePath={basePath}/>;
  case 'reset-password':return common&&<PasswordResetPage model={common} basePath={basePath}/>;
  default:return <FeedPage model={model} latestNotice={common?.bannerNotice??undefined} creatorNotice={common?.creatorHomeBanner??undefined}/>;
 }}
 return <ServiceShell model={model} authLoading={loading} active={screen} scrollKey={segments.join('/')} auth={['signup','login','reset-password'].includes(screen)}><Suspense fallback={<p className={s.loading}>화면을 준비하고 있어요.</p>}>{content()}</Suspense><GuestClaimDialog claim={guestClaim} onDraftLinked={()=>router.push('/service/studio/content/new')}/>{!loading&&model.signedIn&&<MemberIdentityPrompt verified={model.account.identityVerified} verify={model.accountActions.verifyMemberIdentity} screen={screen||''}/>}<Dialog open={!!feedback} onClose={dismissFeedback} title={feedback?.loginRequired?'로그인이 필요해요':actionNotice?'알림':'화면을 불러오지 못했어요'}>{/* 2026-11-08: the login-needed notice reuses the sign-in prompt layout (lock, 로그인·회원가입). */}{feedback?.loginRequired?<SignInPrompt basePath={basePath} variant="dialog" hideTitle description="로그인 후 더 많은 기능을 이용해보세요." onNavigate={dismissFeedback}/>:<><p>{feedback?.message}</p><DialogActions style={{marginTop:24}}>{actionNotice?<Action onClick={dismissFeedback}>확인</Action>:<><Action variant="secondary" onClick={dismissFeedback}>닫기</Action><Action onClick={()=>{dismissFeedback();void refresh();}}>다시 불러오기</Action></>}</DialogActions></>}</Dialog></ServiceShell>;
}
