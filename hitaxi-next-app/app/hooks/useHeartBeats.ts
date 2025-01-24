import { useMutation } from '@tanstack/react-query';
import { PostHeartBeat } from '../core/services/api/heart-beat';
import toast from 'react-hot-toast';

export function useHeartBeats() {
  const { mutate } = useMutation({
    mutationFn: PostHeartBeat,
    onSuccess: () => {
      // console.log('HeartBeat: ', 'HeartBeat sent successfully');
    },
    onError: (error) => {
      console.log('HeartBeat: ', 'Error found');
      toast.error('Please Check your Network Connection');
      throw error;
    },
  });

  return { mutate };
}
