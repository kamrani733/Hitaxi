import { useTelegram } from '@/app/components/providers/TelegramProvider';
import toast from 'react-hot-toast';

export const useInviteFreindsHandler = () => {
  const { webApp } = useTelegram();
  const InviteHandler = () => {
    if (!webApp) {
      toast.error('Telegram WebApp is not initialized.');
      return;
    }

    // ✅ Create a shareable invite link for your bot
    const inviteText = encodeURIComponent('🚀 Join this amazing HiTaxi App! Click below to get started:');
    const inviteLink = encodeURIComponent(`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_BOT_NAME}?start=invite`);

    // ✅ Telegram share URL
    const shareUrl = `tg://msg_url?text=${inviteText}&url=${inviteLink}`;

    if (typeof webApp.openTelegramLink === 'function') {
      webApp.openLink(inviteLink);
    } else {
      toast.error('Your Telegram browser does not support inviting friends.');
    }
  };

  return { InviteHandler };
};
