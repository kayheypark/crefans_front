// Keep the provider credential out of the result page URL sent to the web server.
export function GET(request:Request){
  const query=new URL(request.url).searchParams;
  const key=query.get('billingKey');
  const target=key&&!query.get('code')?'/service/billing/success#'+new URLSearchParams({billingKey:key}):'/service/billing/fail';
  return new Response(null,{status:303,headers:{Location:target,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
}
