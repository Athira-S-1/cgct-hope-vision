const $=id=>document.getElementById(id),say=t=>$('msg').textContent=t;
const el=(t,text,click)=>{const e=document.createElement(t);if(text)e.textContent=text;if(click)e.onclick=click;return e};
async function api(method,body,q=''){const r=await fetch('/admin/api/media'+q,{method,body});if(!r.ok){say('Error: '+await r.text());throw 0}return r.json()}
async function load(){const d=await api('GET');for(const k of ['photos','videos']){$(k).replaceChildren(...d[k].map(m=>{const f=el('div'),v=el(k=='photos'?'img':'video');v.src=m.url;if(k=='videos')v.controls=true;
f.append(v,el('div',m.caption),el('button','Edit caption',async()=>{const c=prompt('Caption',m.caption);if(c!==null){await api('PATCH',JSON.stringify({key:m.key,caption:c}));load()}}),' ',el('button','Delete',async()=>{if(confirm('Delete this file?')){await api('DELETE',null,'?key='+encodeURIComponent(m.key));load()}}));return f}))}
$('texts').replaceChildren(...d.texts.map((t,i)=>{const li=el('li',t.from+' → '+t.to+' ');li.append(el('button','Remove',()=>saveTexts(d.texts.filter((_,j)=>j!=i))));return li}));window.texts=d.texts}
async function saveTexts(texts){await api('PUT',JSON.stringify({texts}));load()}
$('save').onclick=()=>{const from=$('from').value.trim(),to=$('to').value.trim();if(from&&to)saveTexts([...window.texts,{from,to}])};
$('up').onclick=async()=>{for(const f of $('files').files){if(f.size>95e6){alert(f.name+' is over 95 MB, skipped');continue}say('Uploading '+f.name+'…');await api('POST',f,'?'+new URLSearchParams({name:f.name,type:f.type,caption:$('cap').value}))}say('Done');$('files').value='';load()};
load();
