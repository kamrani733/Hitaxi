import { useMutation, useQueryClient } from '@tanstack/react-query';
import { GetUser } from '../services/api/getUser-api';

export function useGetUser() {
  const { mutate } = useMutation({
    mutationFn: () => GetUser(),
    onSuccess: () => {
      console.log('success');
    },
  });

  return { mutate };
}
