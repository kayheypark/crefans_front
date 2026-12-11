'use client';
import Link from 'next/link';
import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {designVariables} from '@/lib/design/tokens';
import {OfficialSocialLinks} from './OfficialSocialLinks';
import {useCurrentLoginHref,useCurrentSignupHref} from './useCurrentLoginHref';
import type {ServiceViewModel} from '@/types/crefans';
import {Brand} from './Brand';
import {UnreadBadge} from '@/components/ui/UnreadBadge';
import {HeaderAccountMenu} from './HeaderAccountMenu';
import {DelayedInlineSpinner} from '@/components/ui/DelayedSpinner';
import {NavigationIcon,NavigationAvatar} from './NavigationIcon';
import {ServiceLinks} from './ServiceLinks';
import {BusinessInfo} from './BusinessInfo';
import {CommentDock,CommentDockProvider} from './CommentComposer';
import {PullToRefresh,isPullRefreshPage} from './PullToRefresh';
import s from './service.module.css';
const menu=[{id:'feed',label:'홈',icon:'home'},{id:'explore',label:'탐색하기',icon:'explore'},{id:'shop',label:'상점',icon:'shop'},{id:'notifications',label:'알림',icon:'bell'},{id:'me',label:'내 프로필',icon:'user'}] as const;
export default function ServiceShell({model,active,children,auth=false,authLoading=false,scrollKey=active}:{model:ServiceViewModel;active:string;children:ReactNode;auth?:boolean;authLoading?:boolean;scrollKey?:string}){
  const {read,viewer,basePath,data,signedIn}=model,loginHref=useCurrentLoginHref(basePath),signupLink=useCurrentSignupHref(basePath);
  const scrollRef=useRef<HTMLDivElement>(null),rootRef=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  // React 19 treats inert as a boolean attribute (an empty string now means false), as in StudioShell.
  const interactionProps:Record<string,boolean>=ready?{}:{inert:true};
  useEffect(()=>{if(!auth&&window.matchMedia('(max-width:767px)').matches)scrollRef.current?.scrollTo(0,0);},[auth,scrollKey]);
  function scrollHome(event:{preventDefault:()=>void}){
    event.preventDefault();
    const viewport=window.matchMedia('(max-width:767px)').matches?scrollRef.current:window;
    viewport?.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  // 2026-12-10 user decision: 상점 replaced 메시지 in the menus; messages open from the notification center, so the
  // notification badge also counts unread incoming messages (otherwise they would be invisible from the menus).
  const messageUnread=signedIn?Object.values(model.messagesByCreator).flat().filter(message=>!message.mine&&message.unread).length:0;
  const unread=(signedIn?data.notifications.filter(item=>!read.includes(item.id)).length:0)+messageUnread;
  const counts:Record<string,number>={notifications:unread};
  const current=active==='messages'?'notifications':active;
  const menuLabel=(item:(typeof menu)[number])=>counts[item.id]>0?`${item.label}, 읽지 않은 ${counts[item.id]}개`:item.label;
  return <CommentDockProvider viewportRef={rootRef}><div ref={rootRef} className={s.root} data-mobile-shell={!auth||undefined} data-screen={active} style={designVariables as CSSProperties}><a href="#page-content" className={s.skip}>본문으로 이동</a>
    {<header className={s.header} data-auth={auth||undefined}><Brand href={`${basePath}/feed`}/><div className={s.headerActions} aria-busy={authLoading||undefined}>{authLoading?<span className={s.headerPending}><DelayedInlineSpinner loading={authLoading}/></span>:signedIn?<><Link aria-label={unread>0?`알림, 읽지 않은 ${unread}개`:'알림'} className={s.bell} href={`${basePath}/notifications`}><NavigationIcon name="bell" active={current==='notifications'} size={21}/><UnreadBadge count={unread}/></Link><HeaderAccountMenu viewer={viewer} basePath={basePath} routeKey={scrollKey} onLogout={model.accountActions.logout}/></>:<><Link className={s.authLink} href={loginHref}>로그인</Link><Link className={`${s.authLink} ${s.authPrimary}`} href={signupLink}>회원가입</Link></>}</div></header>}
    <div ref={scrollRef} data-service-scroll className={`${s.body} ${auth?s.authLayout:''}`}>
      {!auth&&<aside className={s.sidebar}><nav aria-label="사이드 메뉴">{menu.map(item=><Link key={item.id} aria-current={current===item.id?'page':undefined} href={`${basePath}/${item.id}`} aria-label={menuLabel(item)} onNavigate={active==='feed'&&item.id==='feed'?scrollHome:undefined}><span className={s.bell}><NavigationIcon name={item.icon} active={current===item.id} size={21}/><UnreadBadge count={counts[item.id]||0}/></span>{item.label}</Link>)}</nav><div className={s.sidebarBottom}><ServiceLinks basePath={basePath}/><BusinessInfo className={s.sidebarBusiness}/><OfficialSocialLinks className={s.sidebarSocial}/></div></aside>}
      <main id="page-content" {...interactionProps} aria-busy={!ready||undefined} className={`${s.main} ${auth?s.authMain:''} ${active==='creator'||active==='me'&&signedIn&&!model.account.route.profileTab?s.flushMain:''}`}>{children}</main>
    </div>
    <PullToRefresh scrollRef={scrollRef} enabled={!auth&&isPullRefreshPage(scrollKey)} routeKey={scrollKey}/>
    {!auth&&<CommentDock/>}
    {!auth&&<nav className={s.bottomNav} aria-label="하단 메뉴">{menu.map(item=><Link key={item.id} aria-current={current===item.id?'page':undefined} href={`${basePath}/${item.id}`} className={item.id==='shop'?s.shopTab:undefined} aria-label={item.id==='shop'?'상점, 네이버포인트':menuLabel(item)} onNavigate={active==='feed'&&item.id==='feed'?scrollHome:undefined}>{item.id==='shop'&&<span className={s.shopBubble} aria-hidden="true"><b>N</b>네이버포인트</span>}{item.id==='me'?<NavigationAvatar person={signedIn?viewer:undefined} active={current===item.id}/>:item.id==='notifications'?<span className={s.bell}><NavigationIcon name={item.icon} active={current===item.id}/><UnreadBadge count={counts[item.id]}/></span>:<NavigationIcon name={item.icon} active={current===item.id}/>}</Link>)}</nav>}
  </div></CommentDockProvider>;
}
