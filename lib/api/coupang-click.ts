// 2026-12-11 user request: every Coupang click goes to the operations Telegram, labelled by place
// (guide: +1 안내 버튼, result: 사진 결과 하단 의상 링크, banner: 쿠팡 다이나믹 배너). Never awaited, never blocks the link.
export type CoupangClickPlace='guide'|'result'|'banner';
export function reportCoupangClick(where:CoupangClickPlace){
 try{void fetch('/api/v1/telemetry/coupang',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({where}),keepalive:true}).catch(()=>{});}catch{/* never break the link */}
}
