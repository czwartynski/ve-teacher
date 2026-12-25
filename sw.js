// Działa tylko na hostingu z https. Zawsze najpierw sieć, więc nowa wersja pojawia się od razu; kopia jest na brak internetu.
const WERSJA='2.2.0',NAZWA='ve-'+WERSJA,PLIKI=['./','manifest.webmanifest','ikona-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAZWA).then(c=>c.addAll(PLIKI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ve-')&&x!==NAZWA).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAZWA).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
