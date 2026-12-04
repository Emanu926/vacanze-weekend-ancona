const CACHE = 'weekend-ancona-v2';
const ASSETS = [
    './index.html',
    './css/style.css',
    './js/app.js',
    './js/zona.js',
    './js/notes.js',
    './js/fuel.js',
    './js/weather.js',
    './js/checklist.js',
    './js/spese.js',
    './js/listaspesa.js',
    './js/spiagge.js',
    './manifest.json',
    './icons/icon.svg'
];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', e => {
    // Prima la rete (versione sempre aggiornata), la cache solo se manca la connessione
    e.respondWith(
        fetch(e.request).then(res => {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
            return res;
        }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
});