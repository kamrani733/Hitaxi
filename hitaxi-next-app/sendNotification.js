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
    'https://fcm.googleapis.com/fcm/send/cOIjb2wNi7c:APA91bFPUwOo1K8oAzKkokQqhFbgMV7EMXG7Ef_31OBqv96ZMMmQdi7HQCe4nqDvzufeuDB9sSUBU6DjrPASp1b4YnkbChf8-AJZHgeUVdZCopE5HwsnBJxf01kMiZPmLRb_Z_BwqHkF',
  keys: {
    p256dh:
      'BNUoWP6Cf3idG9vmcXMnu/rxx82KfqT6WW/UBDoSWJNT4hVFy5l+iuCJaw8wg46Fj0zTLM1opuB0+2kGk+NstlI=',
    auth: 'YM7G7zU6KiZO5ySvTFO37Q==',
  },
};

const payload = JSON.stringify({
  title: 'Hello Mahdi test from mohi',
  body: 'This is a push notification test.',
  icon: '/public/img/favicon.png',
  click_action: 'localhost:3000',
  // its just a mock notification for test
});

webPush
  .sendNotification(pushSubscription, payload)
  .then((response) => {
    console.log('Notification sent successfully:', response);
  })
  .catch((error) => {
    console.error('Error sending notification:', error);
  });
