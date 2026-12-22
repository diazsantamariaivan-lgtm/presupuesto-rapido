// Funcionamiento sin internet. AL PUBLICAR UNA VERSIÓN NUEVA: cambiar VERSION (igual que APP_VERSION de index.html).
const VERSION='3.4.3';
const CACHE='presupuesto-rapido-'+VERSION;
const FILES=['./','index.html','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const XLSX_URL='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(async c=>{
    // cache:'reload' = pedir los archivos a internet, nunca la copia que el navegador guarda unos minutos.
    // Sin esto, una versión nueva podía instalarse con el index.html de la anterior y quedarse atascada.
    await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
    try{await c.add(XLSX_URL)}catch(_){} // Excel: si no hay internet ahora, se guarda la primera vez que se use
  }));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('presupuesto-rapido-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{if(e.data==='activar')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){ // la app abre siempre, con o sin internet
    e.respondWith(caches.match('index.html',{ignoreSearch:true}).then(x=>x||fetch(r)));return;
  }
  if(u.origin===location.origin||r.url===XLSX_URL){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).then(res=>{
      if(res.ok&&r.url===XLSX_URL){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}
      return res;
    })));
  }
});
