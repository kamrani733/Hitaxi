'use client';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { TelegramRegister } from '../core/services/api/telegram';
import { ITelegramUser } from '../core/types/telegram-user.type';

export function useTelegramRegister() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ user, hash }: { user: ITelegramUser; hash: string }) =>
      TelegramRegister({ user, hash }),
    onSuccess: () => {
      toast.success('Register successfully');
      router.push('/profilesetup');
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending
    ? toast.loading('Registering ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
