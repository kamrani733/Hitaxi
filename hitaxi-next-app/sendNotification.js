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
    'https://updates.push.services.mozilla.com/wpush/v2/gAAAAABndQH63KJ-v9U6HFMKScIT-mkUKKmQlBJNMnSaHONq4W4MkSjGQfLoS_X63szYycnUfbImsdGRTFInLGm4n05F_ieaxf1EOWgwRJwCJsr6f6BcITwGweFD3VuWnk07H2OcbkJTVGpMiuB5gSv2vS7A9hOrHKysvLFLSXCM_R-Y18HiGnk',
  keys: {
    p256dh:
      'BEqtkM/Vyv6Gsttd6jrQmZeehLla+y5mW/S3ONk5y88anxay3W9Zii4s8D2fBSnoMlVBxT0A+FOHoGGL8vu4EH0=',
    auth: 'B1DXo7BGCKVeoqDiMBMq1Q==',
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
