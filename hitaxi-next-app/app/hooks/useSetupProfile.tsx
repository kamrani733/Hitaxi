import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SetupProfile } from '../services/api/setupProfile-api';

export function useSetupProfile() {
  const { mutate } = useMutation({
    mutationFn: ({
      email,
      firstName,
      lastName,
      profileImageUrl,
      dateOfBirth,
      gender,
      phoneNumber,
    }: {
      email: string;
      firstName: string;
      lastName: string;
      profileImageUrl: string;
      dateOfBirth: string;
      gender: string;
      phoneNumber: string;
    }) =>
      SetupProfile({
        email,
        firstName,
        lastName,
        profileImageUrl,
        dateOfBirth,
        gender,
        phoneNumber,
      }),
    onSuccess: () => {
      console.log('success');
    },
  });

  return { mutate };
}
