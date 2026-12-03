import type {AiPhotoKind} from '@/types/crefans-studio-management';
import type {AiPhotoPresetSelection,aiPhotoGenerationMethods} from './ai-photo';
import type {AiPhotoRatio} from './ai-photo-crop';
import type {AiPhotoCostumeCategory} from './ai-photo-costumes';
import type {AiPhotoBackgroundCategory,AiPhotoPosePosture} from './ai-photo-presets';
import type {AiPhotoOutfitPart} from './ai-photo-outfits';

export type SignupEdit={
 owner:string;sourceId:string;backgroundId?:string;kind:AiPhotoKind;selectedPresets:AiPhotoPresetSelection[];
 customPrompt:string;bodySelection:Record<string,number>;targetGender:'original'|'female'|'male';genderChosen:boolean;
 aspectRatio:AiPhotoRatio;method:(typeof aiPhotoGenerationMethods)[number];cosplayOpen:boolean;
 costumeCategory:AiPhotoCostumeCategory;backgroundCategory:AiPhotoBackgroundCategory;posePosture:AiPhotoPosePosture;outfitPart:AiPhotoOutfitPart;
};
export type EditReceipt={memberId:string;sourceId:string;backgroundId?:string};
const key='crefans.signup.photo-edit.v1';
export function writeSignupEdit(draft:SignupEdit){
 try{sessionStorage.setItem(key,JSON.stringify({at:Date.now(),draft}));}catch{}
}
export function readSignupEdit(owner?:string):SignupEdit|null{
 try{
  const stored=JSON.parse(sessionStorage.getItem(key)||'null');
  if(!stored)return null;
  if(!(stored.at>Date.now()-86400000)){sessionStorage.removeItem(key);return null;}
  const draft=stored.draft as SignupEdit;
  if(!draft?.sourceId||!Array.isArray(draft.selectedPresets)||typeof draft.customPrompt!=='string')return null;
  return (owner?draft.owner===owner:draft.owner.startsWith('guest.'))?draft:null;
 }catch{return null;}
}
export function bindSignupEdit(draft:SignupEdit|null,receipt?:EditReceipt){
 if(draft&&receipt?.memberId&&receipt.sourceId===draft.sourceId)
  writeSignupEdit({...draft,owner:'member.'+receipt.memberId,backgroundId:receipt.backgroundId});
}
export function editMedia(id:string){return {id,type:'image' as const,url:'/api/v1/media/'+encodeURIComponent(id)+'/file'};}
