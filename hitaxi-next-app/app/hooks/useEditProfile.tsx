import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditProfile } from '../services/api/editProfile-api';

export function useEditProfile() {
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
    }: {
      email: string;
      firstName: string;
      lastName: string;
      profileImageUrl: string;
      gender: string;
      phoneNumber: string;
      country: string;
      language: string;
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
      }),
    onSuccess: () => {
      console.log('success');
    },
    onError: (error) => {
      throw error;
    },
  });

  return { mutate };
}
