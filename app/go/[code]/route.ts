import {NextResponse} from 'next/server';

// 2026-11-30 user request: short inflow links for promotions (Instagram captions cannot hold clickable or long links).
// Each code maps to a landing with its campaign tags; an unknown code opens the AI photo landing untagged.
// Relative location: behind the proxy request.url carries the internal host. 302 so a changed target is never cached.
// 2026-12-11: an incoming link that carries its own utm_* tags (e.g. utm_source=x on an X ad) replaces the code's
// default utm set as a whole; other incoming params (twclid, fbclid) are kept. One short link then serves every channel.
const tagged=(path:string,tags:Record<string,string>)=>`${path}?${new URLSearchParams(tags)}`;
const SHORT_LINKS:Record<string,string>={
 xmas:tagged('/service/landing-ai-image-generation/christmas',{utm_source:'instagram',utm_medium:'social',utm_campaign:'christmas_carousel',utm_content:'caption'}),
};
const FALLBACK='/service/landing-ai-image-generation';
const withIncoming=(target:string,incoming:URLSearchParams)=>{
 const [path,query='']=target.split('?'),merged=new URLSearchParams(query);
 if(Array.from(incoming.keys()).some(k=>k.startsWith('utm_')))Array.from(merged.keys()).forEach(k=>{if(k.startsWith('utm_'))merged.delete(k);});
 incoming.forEach((value,key)=>merged.set(key,value));
 const q=merged.toString();return q?`${path}?${q}`:path;
};
export async function GET(request:Request,{params}:{params:Promise<{code:string}>}){
 const {code}=await params;
 const location=withIncoming(SHORT_LINKS[code.toLowerCase()]??FALLBACK,new URL(request.url).searchParams);
 return new NextResponse(null,{status:302,headers:{location,'X-Robots-Tag':'noindex','Cache-Control':'no-store'}});
}
export const HEAD=GET;
