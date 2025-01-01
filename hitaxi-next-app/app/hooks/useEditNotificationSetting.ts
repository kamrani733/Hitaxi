import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { StatusResponseType } from '../core/types/notification-setting-options.type';
import { editNotificationSetting } from '../core/services/api/editNotificationSetting';

export function useEditNotificationSetting() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (UpdatedObj: any) => editNotificationSetting(UpdatedObj),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['SettingOptions'] });
      toast.success('Your Changes have been saved');
    },
    onError: (error) => {
      toast.error('There was an error saving');
      throw error;
    },
  });

  isPending
    ? toast.loading('loading ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
