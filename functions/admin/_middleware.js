// Second lock behind Cloudflare Access: only the admin email's signed token gets through
const dec=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const json=s=>JSON.parse(new TextDecoder().decode(dec(s)));
export async function onRequest({request,env,next}){
  try{
    const [h,p,s]=request.headers.get('Cf-Access-Jwt-Assertion').split('.');
    const iss=`https://${env.TEAM_DOMAIN}`,claims=json(p);
    const {keys}=await (await fetch(iss+'/cdn-cgi/access/certs')).json();
    const jwk=keys.find(k=>k.kid===json(h).kid);
    const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
    const ok=await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,dec(s),new TextEncoder().encode(h+'.'+p));
    if(ok&&env.ACCESS_AUD&&claims.iss===iss&&[].concat(claims.aud).includes(env.ACCESS_AUD)&&claims.exp>Date.now()/1000&&claims.email?.toLowerCase()==='athiras8988@gmail.com'){
      if(request.method!=='GET'&&request.headers.get('origin')!==new URL(request.url).origin)throw 0;
      return next();
    }
  }catch{}
  return new Response('Not allowed',{status:403});
}
