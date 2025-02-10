import { useTelegram } from '@/app/components/providers/TelegramProvider';
import toast from 'react-hot-toast';

export const useInviteFreindsHandler = () => {
  const { webApp } = useTelegram();
  const InviteHandler = () => {
    if (!webApp) {
      toast.error('Telegram WebApp is not initialized.');
      return;
    }

    const inviteText = encodeURIComponent(
      `Join me on this amazing bot! 🚀 Click here: https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_BOT_NAME}?start=invite`
    );

    const inviteLink = `tg://msg_url?url=${inviteText}`;

    if (typeof webApp.showPopup === 'function') {
      webApp.showPopup({
        title: 'Invite Friends',
        message: 'Select friends to invite to this bot!',
        buttons: [
          {
            text: 'Invite Friends',
            type: 'default',
          },
        ],
      });

      // Open the Telegram contact selector after the popup
      setTimeout(() => {
        window.location.href = inviteLink;
      }, 500); // Delay slightly after popup
    } else {
      toast.error('Popup feature not supported.');
    }
  };

  return { InviteHandler };
};
