export async function onRequestGet({env,request}){
  const n=new URL(request.url).searchParams.get('name');
  const o=/^(report|council|nexus|videos)$/.test(n)&&await env.MEDIA.get('pages/'+n+'.txt');
  return o?new Response(o.body,{headers:{'content-type':'text/plain;charset=utf-8'}}):new Response('',{status:404});
}
