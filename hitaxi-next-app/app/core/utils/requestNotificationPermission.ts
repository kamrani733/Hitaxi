import toast from 'react-hot-toast';
import { getItem } from './storage.service';

const CheckPermissionStatus = (permission: string) => {
  if (permission === 'granted') {
    return 'granted';
  } else {
    toast('Please allow Notifications permission');
    return 'denied';
  }
};

export const requestNotificationPermission = async () => {
  if ('Notification' in window && getItem('token')) {
    try {
      const permission = await Notification.requestPermission();
      return CheckPermissionStatus(permission);
    } catch (error) {
      console.error('Error requesting notification permission', error);
      toast.error('Error requesting notification permission');
    }
  } else {
    toast.error('This browser does not support notifications.');
  }
};
