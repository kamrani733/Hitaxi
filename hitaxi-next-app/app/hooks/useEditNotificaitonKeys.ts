import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditProfile } from '../core/services/api/editProfile-api';
import toast from 'react-hot-toast';

type notifKeyType = {
  p256dh: string;
  auth: string;
  url: string;
};

export function useEditNotificationKeys() {
  const queryClient = useQueryClient();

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
      p256dh,
      auth,
      url,
    }: {
      email: string;
      firstName: string;
      lastName: string;
      profileImageUrl: string;
      gender: string;
      phoneNumber: string;
      country: string;
      language: string;
      p256dh: string;
      auth: string;
      url: string;
    }) => {
      EditProfile({
        email,
        firstName,
        lastName,
        profileImageUrl,
        gender,
        phoneNumber,
        country,
        language,
        p256dh,
        auth,
        url,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['User'] });
      toast.success('Notification Permission Informations saved successfully!');
    },
    onError: (error) => {
      toast.error('Error saving Notification Permission Informations!');
      throw error;
    },
  });

  isPending
    ? toast.loading('saving Your Notification Permission Informations ...', {
        id: 'LoadingToast',
      })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
