import { useMutation } from '@tanstack/react-query';
import { AcceptQuest } from '../../api/accept-quest';

export function useAcceptQuest() {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (id: string) => AcceptQuest(id),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data, isSuccess };
}
