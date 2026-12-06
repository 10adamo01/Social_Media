// =====================================================================
// SERVICE WORKER – odbiera powiadomienia push, nawet gdy strona jest zamknięta.
// Nie zapisuje stron w pamięci (strona zawsze ładuje się świeża z GitHuba).
// =====================================================================
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

function safeUrl(u) {
    try { const x = new URL(u || './', self.registration.scope); return x.origin === self.location.origin ? x.href : self.registration.scope; }
    catch (e) { return self.registration.scope; }
}

self.addEventListener('push', (e) => {
    let d = {};
    try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
    const title = String(d.title || 'Zawlox').slice(0, 80);
    e.waitUntil(self.registration.showNotification(title, {
        body: String(d.body || '').slice(0, 200),
        icon: 'ikony/ikona-192.png',
        tag: d.tag || undefined,
        renotify: !!d.tag,
        data: { url: safeUrl(d.url) }
    }));
});

self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
    e.waitUntil((async () => {
        const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const c of all) {
            if (c.url.startsWith(self.registration.scope) && 'focus' in c) { await c.focus(); if ('navigate' in c) c.navigate(url); return; }
        }
        await self.clients.openWindow(url);
    })());
});

// przeglądarka może sama zmienić dane subskrypcji – stronę o tym poinformujemy przy następnym otwarciu
self.addEventListener('pushsubscriptionchange', () => {});
