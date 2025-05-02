import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditProfile } from '../../api/profile/edit-profile';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

export function useEditProfile() {
  const queryClient = useQueryClient();
  const { t } = useTranslation(['auth']);
  
  const { mutate, isPending } = useMutation({
    mutationFn: ({
      email,
      firstName,
      lastName,
      profileImageUrl,
      gender,
      phoneNumber,
      country,
      language,
      dateOfBirth,
      IsDarkModeOn,
      chatId,
    }: {
      email: string;
      firstName?: string;
      lastName?: string;
      profileImageUrl?: string;
      gender?: string;
      phoneNumber?: string;
      country?: string;
      language?: string;
      dateOfBirth?: string;
      IsDarkModeOn?: boolean;
      chatId?: string;
    }) =>
      EditProfile({
        email,
        firstName,
        lastName,
        dateOfBirth,
        profileImageUrl,
        gender,
        phoneNumber,
        IsDarkModeOn,
        country,
        language,
        chatId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['User'] });
    },
    onError: (error) => {
      toast.error(t('errors.profileNotUpdated'));
      throw error;
    },
  });

  isPending ? toast.loading(t('system.saving'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
