/* NEOSIMBR Treinamento IFR — app instalável. Rede primeiro; cópia guardada só para abrir sem internet.
   Não guarda chamadas ao servidor, nem as aulas e áudios protegidos. */
const C='neosimbr-ifr-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('neosimbr-ifr-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||/\.(nsv|bin|mp4)$/.test(u.pathname))return;
 /* a página sempre confere no servidor se há versão nova (sem esperar os 10 min de cópia do navegador) */
 const rede=r.mode==='navigate'?fetch(r.url,{cache:'no-cache',credentials:'same-origin',redirect:'manual'}):fetch(r);
 e.respondWith(rede.then(s=>{if(s.status===200){const c=s.clone();caches.open(C).then(k=>k.put(r,c))}return s}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./').then(n=>n||Response.error()):Response.error()))))});
