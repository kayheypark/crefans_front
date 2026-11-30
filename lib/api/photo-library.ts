import {requestAiPhotoJob} from './ai-photo-job';
import {platformRequest as api} from './platform';
import {imageUploadMaxBytes,imageUploadMaxLabel} from '@/lib/design/image-upload';
import {optimizeImage} from '@/lib/design/image-optimize';
import type {PhotoLibraryModel} from '@/types/crefans-photo-library';
import type {StudioMedia} from '@/types/crefans-studio-management';

export async function uploadStudioMedia(original:File){
 const image=original.type.startsWith('image/');
 if(image&&original.size>imageUploadMaxBytes)return {success:false as const,data:null,errorMessage:`사진은 한 장에 ${imageUploadMaxLabel}까지 올릴 수 있어요.`,errorCode:'INVALID_IMAGE_SIZE'};
 const body=new FormData();
 body.append('file',image?await optimizeImage(original):original);
 return api<StudioMedia>('/media',body);
}

const path='/studio/ai-photo/library';
export const servicePhotoLibrary:PhotoLibraryModel={
 upload:uploadStudioMedia,
 faceProfile:{quota:()=>api('/studio/ai-photo/quota'),remove:id=>api('/studio/ai-photo/face-profile/history/remove',{id}),history:()=>api('/studio/ai-photo/face-profile/history'),apply:id=>api('/studio/ai-photo/face-profile/apply',{id}),generate:input=>{const body=new FormData();body.set('sourceId',input.ids.join(','));body.set('ids',JSON.stringify(input.ids));body.set('slotIndices',JSON.stringify(input.slotIndices));return requestAiPhotoJob('/studio/ai-photo/face-profile/generate',body,(path,data)=>api(path,data instanceof FormData?{ids:JSON.parse(String(data.get('ids'))),slotIndices:JSON.parse(String(data.get('slotIndices'))),consent:true,clientJobId:data.get('clientJobId')}:data));},get:()=>api('/studio/ai-photo/face-profile'),save:input=>api('/studio/ai-photo/face-profile',input)},
 list:({q,category,page})=>api(path+'?'+new URLSearchParams({q,category,page:String(page)})),
 save:input=>api(path,input),
 remove:id=>api(path,{id,remove:true}),
 recentSource:()=>api(path+'/source'),
 rememberSource:id=>api(path+'/source',{id}),
};
