export const subscribeToPush = async ({
  User,
  UpdateUser,
}: {
  User: any;
  UpdateUser: any;
}) => {
  if ('serviceWorker' in navigator && 'PushManager' in window) {
    try {
      const registration = await navigator.serviceWorker.ready;

      const pushSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey:
          'BLwe2jjuLKF4NG4WvFVDtjl7ol5dPV9j-3-l4eqQd0eE1MQtJDlhfdNwy8voDd2Mu3Xs9fBAfzy4lKEWgxCXGZE',
      });

      const getBase64Key = (key: ArrayBuffer | null): string | null => {
        if (!key) return null;
        return btoa(String.fromCharCode(...new Uint8Array(key)));
      };

      const p256dh = getBase64Key(pushSubscription.getKey('p256dh'));
      const auth = getBase64Key(pushSubscription.getKey('auth'));

      if (!p256dh || !auth) {
        console.error('Failed to extract keys from subscription');
        return null;
      } else {
        // Saving NotifKey :

        UpdateUser({
          email: User.email,
          fullName: User.fullName,
          profileImageUrl: User.profileImageUrl,
          dateOfBirth: User.dateOfBirth,
          gender: User.gender,
          phoneNumber: User.phoneNumber,
          country: User.country,
          language: User.language,
          rememberMe: User.rememberMe,
          p256dh: p256dh,
          auth: auth,
          url: pushSubscription.endpoint,
        });
      }
    } catch (error) {
      console.error('Push subscription failed', error);
    }
  } else {
    console.warn('Push notifications are not supported in this browser.');
  }
};
