import { useMutation } from '@tanstack/react-query';
import { UserReview } from '../core/services/api/user-reveiw';

type ItemType = {
  Score: number;
  TripId: string;
  Mood: number;
};

export function useSetUserReview() {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (item: ItemType) => UserReview(item),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data, isSuccess };
}
