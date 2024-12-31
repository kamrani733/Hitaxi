import { useQuery } from '@tanstack/react-query';
import { GetSettingNotifications } from '../core/services/api/notification-setting';

export default function useGetSettingNotification() {
  const {
    data: Options,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['SettingOptions'],
    queryFn: GetSettingNotifications,
    staleTime: Infinity,
  });

  return { Options, isLoading, isError, error };
}
