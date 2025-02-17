import { useQuery } from '@tanstack/react-query';
import { GetUser } from '../../api/profile/get-user';

export function useGetUser() {
  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['User'],
    queryFn: GetUser,
    staleTime: Infinity,
  });
  const User = data?.user;

  return { User, isLoading, isError, error, isSuccess };
}
