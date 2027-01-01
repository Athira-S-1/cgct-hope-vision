const read=async n=>{try{const r=await fetch('/api/page?name='+n);if(r.ok&&r.headers.get('content-type').startsWith('text/plain'))return r.text()}catch{}return (await fetch('/content/'+n+'.txt')).text()};
const m=document.getElementById('m');
if(m)read(m.dataset.page).then(t=>{let row,box=m;const add=(tag,text,to,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;to.append(e);return e};
for(const l of t.split('\n').map(s=>s.trim()).filter(Boolean)){
if(l.startsWith('### ')){box=add('div','',row||m,'col');add('h3',l.slice(4),box)}
else if(l.startsWith('## ')){add('h3',l.slice(3),m);row=add('div','',m,'row');box=m}
else if(l.startsWith('# ')){row=null;box=m;add('h2',l.slice(2),m)}
else if(/^HOPE CARES:|^State/.test(l)){row=null;box=m;add('div',l,m,'card')}
else add(l.includes(':')&&l.length<80?'div':'p',l,box,l.includes(':')&&l.length<80?'card':'')}});
