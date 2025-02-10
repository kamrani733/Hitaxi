import { useTelegram } from '@/app/components/providers/TelegramProvider';
import toast from 'react-hot-toast';

export const useInviteFreindsHandler = () => {
  const { webApp } = useTelegram();
  const InviteHandler = () => {
    if (!webApp) {
      toast.error('Telegram WebApp is not initialized.');
      return;
    }

    const inviteLink = `https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_BOT_NAME}?start=invite`;

    if (typeof webApp.openTelegramLink === 'function') {
      webApp.openTelegramLink(inviteLink);
    } else {
      toast.error('Your Telegram browser does not support inviting friends.');
    }
  };

  return { InviteHandler };
};
