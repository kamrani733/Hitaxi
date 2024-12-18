const webPush = require('web-push');

const vapidKeys = {
  publicKey:
    'BLwe2jjuLKF4NG4WvFVDtjl7ol5dPV9j-3-l4eqQd0eE1MQtJDlhfdNwy8voDd2Mu3Xs9fBAfzy4lKEWgxCXGZE',
  privateKey: 'FKzbDsYWWq-wMKNP6M0p09Xm8pg1heF0MRMbX92Lwoc',
};

webPush.setVapidDetails(
  'mailto:3535bahr2089@gmail.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

const pushSubscription = {
  endpoint:
    'https://updates.push.services.mozilla.com/wpush/v2/gAAAAABnYYDc_w8uBKO4RJKIkn9v-pNuVjWbQ48wzql2sJ57llq2QNYcIG4BzOWWEK__IAAnmxWYF7XUoGlROdhyBnITRS7chll9-s5sk82mjKNytlUyStwvkUBSMdfnQg4kYQWnf03RA8FvdKlLKrwOa1hlfQSXkwwcMmToIarH7WnRsW9CcV0',
  keys: {
    p256dh:
      'BGGWDXfoEq2J7vUrYKPx+htr5f6NWT44BaZLq/VYqPO1ym9tFZNMsct6plYglDrgYjwa5SrDSjiXdlYdiw7SBRk=',
    auth: 'mxppp553vU7JLMmid8sq4A==',
  },
};

const payload = JSON.stringify({
  title: 'Hello Mahdi',
  body: 'This is a push notification test.',
  icon: '/public/img/favicon.png',
  click_action: 'localhost:3000', // its just a mock notification for test
});

webPush
  .sendNotification(pushSubscription, payload)
  .then((response) => {
    console.log('Notification sent successfully:', response);
  })
  .catch((error) => {
    console.error('Error sending notification:', error);
  });
