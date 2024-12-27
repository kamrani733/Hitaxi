import { useQuery } from '@tanstack/react-query';
import { GetFAQs } from '../core/services/api/FAQs';

export default function useGetGetFaq() {
  const {
    data: FAQs,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['FAQs'],
    queryFn: GetFAQs,
    staleTime: Infinity,
  });

  return { FAQs, isLoading, isError, error };
}
