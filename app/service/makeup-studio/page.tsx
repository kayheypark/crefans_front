import type {Metadata} from 'next';
import MakeupStudio from './MakeupStudio';

export const metadata:Metadata={title:'메이크업 스튜디오 | 크레팬스',robots:{index:false,follow:false}};
export default function Page(){return <MakeupStudio/>;}
