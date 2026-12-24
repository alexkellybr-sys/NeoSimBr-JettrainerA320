/* NEOSIMBR Cessna 172 — app instalável. Rede primeiro; cópia guardada só para abrir sem internet.
   Não guarda chamadas ao servidor, nem as aulas e áudios protegidos. */
const C='neosimbr-c172-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('neosimbr-c172-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||/\.(nsv|bin)$/.test(u.pathname))return;
 e.respondWith(fetch(r).then(s=>{if(s.status===200){const c=s.clone();caches.open(C).then(k=>k.put(r,c))}return s}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./').then(n=>n||Response.error()):Response.error()))))});
