import { useQuery } from '@tanstack/react-query';
import { GetQuests } from '../../api/GetQuests';

export function useGetQuests() {
  const {
    data: Quests,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['Quests'],
    queryFn: GetQuests,
    staleTime: Infinity,
  });

  return { Quests, isLoading, isError, error, isSuccess };
}
