import { useQuery } from '@tanstack/react-query';
import { GetUserProfile } from '../../api/profile/get-user-profile';

export function useGetUserProfile(id: string) {
  const {
    data: UserProfile,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['UserProfile'],
    queryFn: () => GetUserProfile(id),
    staleTime: Infinity,
  });

  return { UserProfile, isLoading, isError, error, isSuccess };
}
