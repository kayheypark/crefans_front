import {platformRequest as api} from './platform';
import type {PromptToolsModel} from '@/types/crefans-prompt-tools';
const path='/studio/ai-photo/prompts';
export const memberPromptTools:PromptToolsModel={
 translate:input=>api('/studio/ai-photo/translate',input),
 library:{list:()=>api(path),save:input=>api(path,input),remove:id=>api(path,{id,remove:true})},
};
export const guestPromptTools:PromptToolsModel={translate:input=>api('/guest/ai-photo/translate',input)};
