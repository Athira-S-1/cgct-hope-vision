export async function onRequestPut({env,request}){
  const n=new URL(request.url).searchParams.get('name');
  if(!/^(report|council|nexus|videos)$/.test(n))return new Response('Bad page',{status:400});
  await env.MEDIA.put('pages/'+n+'.txt',await request.text());return new Response('ok');
}
