import {list} from '../../_lib.js';
const q=r=>new URL(r.url).searchParams;
const mine=k=>/^(photos|videos)\//.test(k||'');
export const onRequestGet=async({env})=>Response.json(await list(env));
export async function onRequestPost({env,request}){
  const p=q(request),type=p.get('type')||'';
  if(!/^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime))$/.test(type))return new Response('Use JPG, PNG, WEBP, GIF, MP4, WEBM or MOV',{status:400});
  const key=(type.startsWith('image')?'photos/':'videos/')+Date.now()+'-'+p.get('name').replace(/[^\w.-]/g,'_');
  await env.MEDIA.put(key,request.body,{httpMetadata:{contentType:type},customMetadata:{caption:p.get('caption')||''}});
  return Response.json({key});
}
export async function onRequestPatch({env,request}){
  const {key,caption}=await request.json(),o=mine(key)&&await env.MEDIA.get(key);
  if(!o)return new Response('Not found',{status:404});
  await env.MEDIA.put(key,o.body,{httpMetadata:o.httpMetadata,customMetadata:{caption}});
  return Response.json({key});
}
export async function onRequestDelete({env,request}){
  const key=q(request).get('key');if(!mine(key))return new Response('Bad key',{status:400});
  await env.MEDIA.delete(key);return Response.json({key});
}
export async function onRequestPut({env,request}){
  const {texts}=await request.json();await env.MEDIA.put('texts.json',JSON.stringify(texts));return Response.json({ok:1});
}
