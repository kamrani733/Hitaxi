import { useQuery } from '@tanstack/react-query';
import { User } from '@/core/types/user';
import { getUser } from '../../api/user/get-user';

type ResponseType = {
  user: User[];
};

export default function useGetUser({ userId }: { userId: string }) {
  const { data, isLoading, isError, error } = useQuery<ResponseType>({
    queryKey: ['user', userId],
    queryFn: () => getUser(userId),
  });

  const user = data?.user || [];

  return { user, isLoading, isError, error };
}
