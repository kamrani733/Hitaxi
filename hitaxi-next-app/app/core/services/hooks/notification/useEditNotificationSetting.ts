import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { editNotificationSetting } from '../../api/notification/editNotificationSetting';
import { useTranslation } from 'react-i18next';

export function useEditNotificationSetting() {
  const queryClient = useQueryClient();
  const { t } = useTranslation('profile');

  const { mutate, isPending } = useMutation({
    mutationFn: (UpdatedObj: any) => editNotificationSetting(UpdatedObj),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['SettingOptions'] });
      toast.success(t('Notification settings updated successfully'));
    },
    onError: (error) => {
      toast.error('There was an error saving');
      throw error;
    },
  });

  isPending ? toast.loading(t('Updating notification settings...'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
