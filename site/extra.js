// Gallery is its own page; apply text edits saved from /admin
addEventListener('click',e=>{const a=e.target.closest('a[href="/gallery"]');if(a){e.preventDefault();e.stopPropagation();location.href='/gallery'}},true);
fetch('/api/media').then(r=>r.json()).then(({texts=[]})=>{if(!texts.length)return;
const run=()=>{const w=document.createTreeWalker(document.getElementById('root'),4);let n;while(n=w.nextNode()){let t=n.nodeValue;for(const x of texts)if(x.from&&!x.to.includes(x.from))t=t.split(x.from).join(x.to);if(t!==n.nodeValue)n.nodeValue=t}};
run();new MutationObserver(run).observe(document.getElementById('root'),{subtree:true,childList:true,characterData:true})}).catch(()=>{});
const bar=document.createElement('nav');bar.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:99;background:#6B0F0F;padding:10px;display:flex;flex-wrap:wrap;gap:16px;justify-content:center';
for(const [h,t] of [['/report','Reunion Report'],['/council','Vision Council'],['/nexus','Nexus Board'],['/gallery','Gallery']]){const a=document.createElement('a');a.href=h;a.textContent=t;a.style.color='#fff';bar.append(a)}
document.body.append(bar);document.body.style.paddingBottom='60px';
