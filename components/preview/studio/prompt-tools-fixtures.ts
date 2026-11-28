import type {PromptToolsModel,SavedPrompt} from '@/types/crefans-prompt-tools';
export function createMockPromptTools():PromptToolsModel{
 let items:SavedPrompt[]=[{id:'preview-pose',title:'자연스러운 자세',prompt:'얼굴과 의상은 유지하고, 두 다리를 자연스럽게 살짝 벌려 줘.',updatedAt:'2026-11-28T00:00:00Z'}];
 const ok=<T,>(data:T)=>({success:true as const,data,errorMessage:null,errorCode:null});
 return {owner:'preview',translate:async({language})=>{await new Promise(resolve=>setTimeout(resolve,500));return ok({prompt:{ja:'顔と衣装を保ち、自然なポーズにしてください。',zh:'保持面部和服装，调整为自然的姿势。',ko:'얼굴과 의상은 유지하고 자연스러운 자세로 바꿔 줘.',en:'Keep the face and outfit unchanged and use a natural pose.'}[language]});},
 library:{list:async()=>ok({items:[...items]}),save:async input=>{const item={...input,id:input.id||crypto.randomUUID(),updatedAt:new Date().toISOString()};items=[item,...items.filter(previous=>previous.id!==item.id)];return ok({item});},remove:async id=>{items=items.filter(item=>item.id!==id);return ok({removed:true as const});}}};
}
