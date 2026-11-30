import type {Metadata} from 'next';
import AiPhotoLanding from '@/components/service/AiPhotoLanding';
import {SITE_NAME,SITE_URL,absoluteUrl} from '@/lib/seo/site';
import {jsonLdText} from '@/lib/seo/service-metadata';
export const dynamic='force-dynamic';
const PATH='/service/landing-ai-image-generation/christmas';
const TITLE='무료 크리스마스 AI 코스프레 생성 · 사진 한 장으로 코스튬 체인지 | 크레팬스';
const DESCRIPTION='사진 한 장으로 산타걸, 루돌프, 크리스마스 파티복을 입어 보세요. 메이크업과 포즈, 배경을 골라 나만의 AI 코스프레 사진을 만들 수 있어요. 비회원도 매일 체험 이용권 3장으로 시작할 수 있어요.';
const IMAGE={url:'/illustrations/landing/ai-photo/og-christmas-v1.jpg',width:1200,height:630,alt:'크레팬스 AI 사진 편집, 크리스마스 산타걸 코스튬 결과(가상 인물, AI 생성)'};
export const metadata:Metadata={title:TITLE,description:DESCRIPTION,keywords:['무료 크리스마스 AI 코스프레 생성','AI 코스프레 생성','무료 AI 코스프레','AI 코스프레 사진','코스프레 사진 만들기','AI 코스튬','AI 사진 편집','AI 이미지 생성','사진 의상 변경','크레팬스'],alternates:{canonical:PATH},robots:{index:true,follow:true},
 // Page-level openGraph replaces the root one, so the site fields are repeated here.
 openGraph:{type:'website',siteName:SITE_NAME,locale:'ko_KR',url:PATH,title:'무료 크리스마스 AI 코스프레 생성 | 크레팬스',description:'사진 한 장으로 오늘의 캐릭터가 되어 보세요. 로그인 없이 매일 체험 이용권 3장으로 무료 체험.',images:[IMAGE]},
 twitter:{card:'summary_large_image',title:'무료 크리스마스 AI 코스프레 생성 | 크레팬스',description:'사진 한 장으로 오늘의 캐릭터가 되어 보세요. 로그인 없이 매일 체험 이용권 3장으로 무료 체험.',images:[IMAGE.url]}};
const jsonLd={'@context':'https://schema.org','@graph':[
 {'@type':'WebPage','@id':`${SITE_URL}${PATH}#webpage`,url:absoluteUrl(PATH),name:TITLE,description:DESCRIPTION,inLanguage:'ko-KR',isPartOf:{'@id':`${SITE_URL}/#website`},primaryImageOfPage:absoluteUrl(IMAGE.url),mainEntity:{'@id':`${SITE_URL}${PATH}#app`}},
 {'@type':'WebApplication','@id':`${SITE_URL}${PATH}#app`,name:'크레팬스 무료 크리스마스 AI 코스프레 생성',alternateName:'크레팬스 AI 사진 편집',url:absoluteUrl('/service/try'),applicationCategory:'MultimediaApplication',operatingSystem:'Web',inLanguage:'ko-KR',description:DESCRIPTION,image:absoluteUrl(IMAGE.url),publisher:{'@type':'Organization','@id':`${SITE_URL}/#organization`,name:SITE_NAME,url:SITE_URL},offers:{'@type':'Offer',price:0,priceCurrency:'KRW',description:'비회원 매일 체험 이용권 3장'}},
 {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:SITE_NAME,item:absoluteUrl('/service/feed')},{'@type':'ListItem',position:2,name:'무료 크리스마스 AI 코스프레 생성',item:absoluteUrl(PATH)}]},
]};
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdText(jsonLd)}}/><AiPhotoLanding christmas/></>;}
