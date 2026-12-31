const C='h2';
oninstall=()=>skipWaiting();
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
const save=(q,r)=>{if(r.status===200){const x=r.clone();caches.open(C).then(c=>c.put(q,x)).catch(()=>{})}return r};
onfetch=e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||q.headers.has('range'))return;
const fixed=u.hostname==='static.qurancdn.com'||u.hostname==='fonts.gstatic.com'||u.pathname.startsWith('/api/v4/verses/by_page/');
if(fixed)e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>save(q,r))));
else if(u.origin===location.origin||u.hostname==='fonts.googleapis.com')e.respondWith(fetch(q).then(r=>save(q,r)).catch(()=>caches.match(q)))};
