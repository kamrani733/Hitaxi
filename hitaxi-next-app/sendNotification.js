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
    'https://updates.push.services.mozilla.com/wpush/v2/gAAAAABncm4tqWIPM-Tqxbi8M0n_G0RZxZEBGu7J3Ho0yjzkhDEufchvaas9jW8ojHBKdrDQUEDshhMieSzsTUR-M0fvMfARiFNQ5oiihkxnccstFYEjrHiFDdZpCCo0Es8JskHb1NwsROmK0A9QFFifIhu3oWoziUSeTJI1EwLdtZ6u0IwsB8g',
  keys: {
    p256dh:
      'BLse60gAybnGxVMNe0Tq0Cq/zmaJZvfUvcHwSMuL/0x9Mmh+Ho2w3wiJvbwtdyA9aDqYYieMa5keglD2mnQo8JI=',
    auth: '08agciwpqrGjqdJ+6sBIKQ==',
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
