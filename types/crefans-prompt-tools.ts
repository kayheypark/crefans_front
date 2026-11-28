import type {ApiResult} from './crefans';
export type PromptLanguage='ja'|'zh'|'ko'|'en';
export type SavedPrompt={id:string;title:string;prompt:string;updatedAt:string};
export type PromptToolsModel={
 owner?:string;
 translate:(input:{prompt:string;language:PromptLanguage})=>Promise<ApiResult<{prompt:string}>>;
 library?:{
  list:()=>Promise<ApiResult<{items:SavedPrompt[]}>>;
  save:(input:{id?:string;title:string;prompt:string})=>Promise<ApiResult<{item:SavedPrompt}>>;
  remove:(id:string)=>Promise<ApiResult<{removed:true}>>;
 };
};
