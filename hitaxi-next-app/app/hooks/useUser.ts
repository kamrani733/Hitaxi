import { useQuery } from '@tanstack/react-query';
import { GetUser } from '../core/services/api/getUser-api';

export function useGetUser() {
  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['User'], // Ensure the query key matches the invalidation key
    queryFn: GetUser,
    staleTime: Infinity, // Data is always fresh unless explicitly invalidated
  });
  console.log('user',data)
  const User = data?.user; // Extract the user object

  return { User, isLoading, isError, error, isSuccess };
}
