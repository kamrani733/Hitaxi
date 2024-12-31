import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditProfile } from '../core/services/api/editProfile-api';

type notifKeyType = {
  p256dh: string;
  auth: string;
  url: string;
};

export function useEditProfile() {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: ({
      email,
      firstName,
      lastName,
      profileImageUrl,
      gender,
      phoneNumber,
      country,
      language,
      notifKey,
    }: {
      email: string;
      firstName: string;
      lastName: string;
      profileImageUrl: string;
      gender: string;
      phoneNumber: string;
      country: string;
      language: string;
      notifKey?: notifKeyType;
    }) =>
      EditProfile({
        email,
        firstName,
        lastName,
        profileImageUrl,
        gender,
        phoneNumber,
        country,
        language,
        notifKey,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['User'] });
    },
    onError: (error) => {
      throw error;
    },
  });

  return { mutate };
}
