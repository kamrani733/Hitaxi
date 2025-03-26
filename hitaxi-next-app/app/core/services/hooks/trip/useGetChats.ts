import { useQuery } from '@tanstack/react-query';
import { GetHistory } from '../../api/trip/history';
import { GetChats } from '../../api/convorsation/chats';

export default function useGetChats(pageNumber: number, pageSize: number, category: number) {
  const {
    data: Chats,
    isLoading,
    isError,
    error,
    isRefetching,
  } = useQuery({
    queryKey: ['Chats', category],
    queryFn: () => GetChats(pageNumber, pageSize, category),
  });

  return { Chats, isLoading, isError, error, isRefetching };
}
