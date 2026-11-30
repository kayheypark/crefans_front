import {NextResponse} from 'next/server';

// 2026-11-30 user request: short inflow links for promotions (Instagram captions cannot hold clickable or long links).
// Each code maps to a landing with its campaign tags; an unknown code opens the AI photo landing untagged.
// Relative location: behind the proxy request.url carries the internal host. 302 so a changed target is never cached.
const tagged=(path:string,tags:Record<string,string>)=>`${path}?${new URLSearchParams(tags)}`;
export const SHORT_LINKS:Record<string,string>={
 xmas:tagged('/service/landing-ai-image-generation/christmas',{utm_source:'instagram',utm_medium:'social',utm_campaign:'christmas_carousel',utm_content:'caption'}),
};
const FALLBACK='/service/landing-ai-image-generation';
export async function GET(_request:Request,{params}:{params:Promise<{code:string}>}){
 const {code}=await params;
 return new NextResponse(null,{status:302,headers:{location:SHORT_LINKS[code.toLowerCase()]??FALLBACK,'X-Robots-Tag':'noindex','Cache-Control':'no-store'}});
}
export const HEAD=GET;
