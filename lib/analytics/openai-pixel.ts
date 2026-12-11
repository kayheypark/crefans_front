// 2026-12-11 user request (ChatGPT 광고 전환 측정): OpenAI Ads Measurement Pixel, sent at the same steps as the X pixel
// (page view, trial start, sign-up, paid order). The pixel reads `oppref` from the ad landing URL itself and keeps it in the
// first-party cookies __oppref (30 days) / __obref (365 days); source_url is the page origin only
// (developers.openai.com/ads/measurement-pixel, /ads/supported-events, checked 2026-12-11).
// Off until the Pixel ID from Ads Manager (Conversions tab) is set here AND the privacy policy names OpenAI as an ad-measurement
// recipient (the user amends the policy). While null nothing is loaded and nothing is sent.
export const OPENAI_PIXEL_ID:string|null=null;
export const OPENAI_PIXEL_BASE_CODE=OPENAI_PIXEL_ID?`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;
var js=d.createElement(s);js.async=true;js.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(js,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
oaiq("init",{pixelId:${JSON.stringify(OPENAI_PIXEL_ID)}});`:'';
const TYPES={page_viewed:'contents',trial_started:'plan_enrollment',registration_completed:'customer_action',order_created:'contents'} as const;
type OpenAiEvent=keyof typeof TYPES;
function measure(name:OpenAiEvent,data:Record<string,string|number>={},eventId?:string){
 try{if(!OPENAI_PIXEL_ID||typeof window==='undefined')return;const w=window as {oaiq?:(...args:unknown[])=>void};
  if(typeof w.oaiq==='function')w.oaiq('measure',name,{type:TYPES[name],...data},eventId?{event_id:eventId}:{});}catch{}
}
export function openaiEvent(name:Exclude<OpenAiEvent,'order_created'>){measure(name);}
/** After the server approved the payment. KRW has no minor unit (ISO 4217 exponent 0), so the amount is whole won.
 * eventId is the same order id the X Purchase uses, so a later Conversions API event can be deduplicated. */
export function openaiPurchase(value:number,eventId:string){if(Number.isInteger(value)&&value>0&&eventId)measure('order_created',{amount:value,currency:'KRW'},eventId);}
