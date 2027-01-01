export async function onRequestGet({env,params,request}){
  const key=[].concat(params.path).map(decodeURIComponent).join('/');
  if(!/^(photos|videos)\//.test(key))return new Response('Not found',{status:404});
  const o=await env.MEDIA.get(key,{range:request.headers,onlyIf:request.headers});
  if(!o)return new Response('Not found',{status:404});
  const h=new Headers();o.writeHttpMetadata(h);h.set('etag',o.httpEtag);h.set('accept-ranges','bytes');h.set('x-content-type-options','nosniff');
  if(!o.body)return new Response(null,{status:304,headers:h});
  if(request.headers.has('range')&&o.range){const start=o.range.offset??o.size-o.range.suffix,len=o.range.length??o.size-start;
    h.set('content-range',`bytes ${start}-${start+len-1}/${o.size}`);return new Response(o.body,{status:206,headers:h})}
  return new Response(o.body,{headers:h});
}
