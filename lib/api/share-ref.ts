// 2026-12-06 share analytics (운영 콘솔 공유 분석): a visit to a shared result page (/r/<code>) is counted for that link, and
// this browser remembers the code for 30 days so the first AI generation (trial) and a signup can be credited to the link.
// The server counts each kind once per link and visitor and ignores the link owner and bots; never awaited, never blocks.
const KEY='crefans-share-ref',DAYS=30;
type Ref={code:string;at:number;sent:string[]};
function send(code:string,kind:'visit'|'trial'|'signup'){
 try{void fetch(`/api/v1/media/result-shares/${code}/events`,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind}),keepalive:true}).catch(()=>{});}catch{/* never break the page */}
}
function read():Ref|null{
 try{const ref=JSON.parse(window.localStorage.getItem(KEY)||'null') as Ref|null;return ref&&/^[a-f0-9]{32}$/.test(ref.code)&&Date.now()-ref.at<DAYS*86400000?ref:null;}catch{return null;}
}
export function reportShareVisit(code:string){
 if(!/^[a-f0-9]{32}$/.test(code))return;
 const prev=read();
 try{if(prev?.code!==code)window.localStorage.setItem(KEY,JSON.stringify({code,at:Date.now(),sent:[]}));}catch{}
 send(code,'visit');
}
export function reportShareConversion(kind:'trial'|'signup'){
 const ref=read();if(!ref||ref.sent.includes(kind))return;
 try{window.localStorage.setItem(KEY,JSON.stringify({...ref,sent:[...ref.sent,kind]}));}catch{}
 send(ref.code,kind);
}
