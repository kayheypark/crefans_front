/** 2026-11-23 user decision: costumes tagged "성공률 낮음" are recounted daily by the server worker (public, no cookie).
 * null when the server has no result yet or cannot be reached; callers then keep the built-in list. One request per page load. */
let pending:Promise<any>|undefined;
const lowSuccess=()=>pending??=fetch('/api/v1/ai-photo/low-success-costumes',{credentials:'omit'}).then(response=>response.json()).then(body=>body?.success?body.data:null).catch(()=>null);
const idList=(ids:unknown):readonly string[]|null=>Array.isArray(ids)&&ids.every(id=>typeof id==='string')?ids:null;
export function requestLowSuccessCostumeIds():Promise<readonly string[]|null>{
 return lowSuccess().then(data=>idList(data?.ids));
}
/** 2026-12-06 user decision: background presets get the same tag (server backgroundIds); [] when absent or unreachable. */
export function requestLowSuccessBackgroundIds():Promise<readonly string[]>{
 return lowSuccess().then(data=>idList(data?.backgroundIds)??[]);
}
