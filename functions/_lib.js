export async function list(env){
  const out={photos:[],videos:[],texts:[]};
  for(const k of ['photos','videos']){
    let cursor;
    do{const r=await env.MEDIA.list({prefix:k+'/',include:['customMetadata'],cursor});
      for(const o of r.objects)out[k].push({key:o.key,url:'/media/'+o.key,caption:o.customMetadata?.caption||''});
      cursor=r.truncated?r.cursor:undefined}while(cursor);
    out[k].reverse();
  }
  const t=await env.MEDIA.get('texts.json');if(t)out.texts=await t.json();
  return out;
}
