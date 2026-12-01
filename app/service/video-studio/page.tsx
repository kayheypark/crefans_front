import {cookies} from 'next/headers';
import {Brand} from '@/components/crefans/Brand';
import {ResultVideoStudio} from '@/components/crefans/studio/ResultVideoStudio';
import s from '@/components/crefans/studio/result-video.module.css';
export const metadata={title:'사진을 동영상으로 | 크레팬스',robots:{index:false,follow:false}};
export default async function Page(){const jar=await cookies();return <main className={s.page}><header><Brand href="/service/feed"/></header><h1>사진을 동영상으로</h1><p>내가 올린 사진이나 AI 결과 사진에 움직임을 더해 보세요.</p><ResultVideoStudio guest={!jar.has('access_token')&&!jar.has('refresh_token')} source="/illustrations/landing/ai-photo/hero-idol-v1.webp"/></main>;}
