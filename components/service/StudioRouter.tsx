'use client';
import Link from 'next/link';
import strip from '@/components/crefans/social.module.css';
import {CreatorNotices} from '@/components/crefans/CreatorNotices';
import {ShopContainer} from './ShopContainer';
import {ShopPayment} from './ShopPayment';
import {PublicShop} from './PublicShop';

import {BeanStudioPage,type BeanStudioView} from '@/components/crefans/BeanPages';
import StudioShell from '@/components/crefans/studio/StudioShell';
import {DashboardPage,AnalyticsPage,CreatorStartPage,CreatorSettingsPage} from '@/components/crefans/studio/OverviewPages';
import {ContentManagementPage,ContentEditorPage,MembershipManagementPage,SubscriberManagementPage} from '@/components/crefans/studio/ManagementPages';
import {EarningsPage,SettlementsPage,WithdrawalPage,WithdrawalsPage,SettlementAccountsPage} from '@/components/crefans/studio/FinancePages';
import {CreatorMessagesPage,CreatorCommentsPage} from '@/components/crefans/studio/CommunityPages';
import {StudioQuestionsPage} from '@/components/crefans/CreatorQuestions';
import {useStudioModel} from '@/features/service/useStudioModel';
import {SignInPrompt} from '@/components/crefans/AccountPages';
import ServiceShell from '@/components/crefans/ServiceShell';
import {useService} from './ServiceProvider';
import {ReportPage} from '@/components/crefans/studio/ReportPage';
import type {StudioReportId} from '@/types/crefans-studio-reports';
import {WithdrawalSecurityPage} from '@/components/crefans/studio/WithdrawalSecurityPage';
import {DelayedSpinner} from '@/components/ui/DelayedSpinner';
import {CreatorGuardPage} from '@/components/crefans/GuardPage';
const basePath='/service/studio';
export default function StudioRouter({segments}:{segments:string[]}){
 const [screen='',id]=segments,{model:fan,common,loading:fanLoading}=useService(),{overview,management,finance,community,reports,error,loading,refresh}=useStudioModel(fan.signedIn,fan.data.categoryIcons,fan.viewerId);
 // The account loads first; until then signedIn is the empty default, so the login prompt must not flash (2026-10-31).
 // Loading rule: both waits return the same element, so one 1s timer spans the account and studio requests.
 if(fanLoading)return <DelayedSpinner/>;
 // 2026-11-17 user decision: the shop is open to signed-out visitors for browsing; buying asks them to sign in.
 if(!fan.signedIn&&screen==='shop'&&!id)return <ServiceShell model={fan} active="studio"><PublicShop/></ServiceShell>;
 if(!fan.signedIn)return <ServiceShell model={fan} active="studio" auth><SignInPrompt basePath="/service" description="크리에이터 스튜디오를 이용하려면 로그인해주세요."/></ServiceShell>;
 if(loading)return <DelayedSpinner/>;
 // Members who have not switched to creator get the guard page on every studio screen except the start form (2026-11-07)
 // and, since 2026-11-15, their own posts (members may write public posts without tips or memberships).
 const memberMode=!!overview&&!overview.started;
 if(memberMode&&screen!=='start'&&screen!=='content'&&screen!=='shop')return <ServiceShell model={fan} active="studio"><CreatorGuardPage studioPath={basePath} fanPath="/service"/></ServiceShell>;
 if(!overview||!management||!finance||!community)return <div role="alert"><p>{error||'화면을 불러오지 못했습니다.'}</p><button onClick={()=>void refresh()}>다시 불러오기</button></div>;
 const previewModel=memberMode&&fan.viewerId&&!fan.data.creators.some(creator=>creator.id===fan.viewerId)?{...fan,data:{...fan.data,creators:[...fan.data.creators,{...fan.viewer,id:fan.viewerId,isCreator:false} as unknown as (typeof fan.data.creators)[number]]}}:fan,previewCreatorId=memberMode?fan.viewerId||undefined:fan.data.creators.find(creator=>creator.handle===overview.profile.handle)?.id;
 const page=screen==='shop'?(id==='pay'?<ShopPayment/>:<ShopContainer/>):screen==='advertising'?<ShopContainer initialCategory="ads"/>:screen==='beans'?(['withdraw','tips','payouts'].includes(id||'')||!id?<BeanStudioPage receivables={finance.data.receivables} closingBlockers={finance.data.closingBlockers} view={(id||'overview') as BeanStudioView}/>:null):screen==='reports'?<ReportPage model={reports[(id||'revenue') as StudioReportId]} basePath={basePath}/>:screen==='start'?<CreatorStartPage model={overview} basePath={basePath}/>:screen==='content'?(id?<ContentEditorPage id={id==='new'?undefined:id} model={management} previewModel={previewModel} previewCreatorId={previewCreatorId} basePath={basePath} commentsGloballyEnabled={memberMode||overview.profile.commentsEnabled} memberMode={memberMode} draftOwner={fan.viewerId||undefined}/>:<ContentManagementPage model={management} previewModel={previewModel} previewCreatorId={previewCreatorId} basePath={basePath} commentsGloballyEnabled={memberMode||overview.profile.commentsEnabled}/>):screen==='memberships'?<MembershipManagementPage model={management} basePath={basePath}/>:screen==='subscribers'?<SubscriberManagementPage model={management} basePath={basePath}/>:screen==='messages'?<CreatorMessagesPage model={community} basePath={basePath}/>:screen==='comments'?<CreatorCommentsPage model={community} basePath={basePath}/>:screen==='questions'?<StudioQuestionsPage basePath={basePath}/>:screen==='analytics'?<AnalyticsPage model={overview} basePath={basePath}/>:screen==='earnings'?<EarningsPage model={finance} basePath={basePath}/>:screen==='settlements'?<SettlementsPage model={finance} basePath={basePath}/>:screen==='withdraw'?<WithdrawalPage model={finance} basePath={basePath}/>:screen==='withdrawals'?<WithdrawalsPage model={finance} basePath={basePath}/>:screen==='accounts'?<SettlementAccountsPage model={finance} basePath={basePath}/>:screen==='settings'?<CreatorSettingsPage model={overview} basePath={basePath} previewModel={fan} previewCreatorId={fan.data.creators.find(creator=>creator.handle===overview.profile.handle)?.id}/>:<DashboardPage model={overview} basePath={basePath}/>;
 return <StudioShell active={screen==='dashboard'?'':screen==='reports'?`reports/${id||'revenue'}`:screen} basePath={basePath} fanPath="/service" profile={overview.profile} memberOnly={memberMode}>{!memberMode&&(!screen||screen==='dashboard')&&<>{common?.creatorStudioBanner&&<Link className={`${strip.noticeStrip} ${strip.creatorStrip}`} href={`/service/notices/${encodeURIComponent(common.creatorStudioBanner.id)}`}><b>크리에이터</b><span>{common.creatorStudioBanner.title}</span>›</Link>}<Link className={strip.studioNoticeLink} href={`${basePath}/notices`}>크리에이터 공지 전체보기 ›</Link></>}{screen==='notices'&&common?<CreatorNotices notices={common.creatorNotices||[]}/>:screen==='security'?<WithdrawalSecurityPage model={finance} basePath={basePath} reset={id==='reset'}/>:page}</StudioShell>;
}
