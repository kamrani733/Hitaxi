import { useQuery } from '@tanstack/react-query';
import { GetUser } from '../services/api/getUser-api';

export function useGetUser() {
  const {
    data: User,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['User'],
    queryFn: GetUser,
  });

  return { User, isLoading, isError, error };
}
