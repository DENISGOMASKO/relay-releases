self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { body: event.data ? event.data.text() : '' };
  }
  const title = data.title || 'Релей';
  const url = typeof data.url === 'string' && /^https?:\/\//i.test(data.url) ? data.url : '';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || '',
      icon: './icon.png',
      badge: './icon.png',
      tag: data.tag || 'relay-pause',
      renotify: true,
      data: { url },
      actions: url ? [{ action: 'open', title: 'Открыть плеер' }] : []
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data && event.notification.data.url;
  if (!url) return;
  event.waitUntil(self.clients.openWindow(url));
});
