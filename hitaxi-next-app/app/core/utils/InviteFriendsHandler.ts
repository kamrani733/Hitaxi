import toast from 'react-hot-toast';

export const InviteFreindsHandler = () => {
  /* if (window.Telegram?.WebApp) {
    if (window.Telegram.WebApp.isTelegram) {
      if (typeof window.Telegram.WebApp.showPopup === 'function') {
        window.Telegram.WebApp.showPopup({
          title: 'Invite Friends',
          message: 'Share this app with your friends!',
          buttons: [{ text: 'Invite', type: 'default' }],
        });
      } else {
        console.warn('showPopup is not supported by the Telegram WebApp.');
        window.Telegram.WebApp.showAlert('Invite your friends!');
      }
    } else {
      console.warn('Not in Telegram browser.');
      // Fallback: Show a regular alert or perform a different action
      toast.error('You are not using Telegram browser.');
    }
  } */
  toast.error('feature was removed');
};
