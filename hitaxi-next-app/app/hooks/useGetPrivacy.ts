import { useQuery } from '@tanstack/react-query';
import { GetPrivacies } from '../core/services/api/privacies';

export default function useGetPrivacy() {
  const {
    data: Privacies,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Privacies'],
    queryFn: GetPrivacies,
    staleTime: Infinity,
  });

  return { Privacies, isLoading, isError, error };
}
