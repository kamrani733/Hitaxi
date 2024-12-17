export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        console.log('Notification permission granted');
      } else {
        console.warn('Notification permission denied');
      }
    } catch (error) {
      console.error('Error requesting notification permission', error);
    }
  } else {
    console.warn('This browser does not support notifications.');
  }
};
