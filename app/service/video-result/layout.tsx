import type {Metadata} from 'next';
import type {ReactNode} from 'react';
export const metadata:Metadata={title:'내 영상 결과 | 크레팬스',robots:{index:false,follow:false}};
export default function Layout({children}:{children:ReactNode}){return children;}
