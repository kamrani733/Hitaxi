/* eslint-disable no-undef */
const domain = 'localhost:3000'; // Replace with your domain
const targetUrl = domain + (event.notification.data?.url || '/');
self.addEventListener('push', (event) => {
  const data = event.data ? JSON.parse(event.data.text()) : {};

  const title = data.title || 'Notification Title';
  const options = {
    body: data.body || 'Notification body text',
    icon: data.icon || '/icon.png',
    badge: data.badge || '/badge.png',
    data: data.click_action || '/',
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close(); // Close the notification

  const targetUrl = 'localhost:3000';
  // event.notification.data?.url ||
  // event.notification.click_action ||

  // Open the URL or focus the tab if already open
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((windowClients) => {
      for (let client of windowClients) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
