import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SetupProfile } from '../core/services/api/setupProfile-api';

export function useSetupProfile() {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: ({
      email,
      firstName,
      lastName,
      dateOfBirth,
      gender,
      phoneNumber,
    }: {
      email: string;
      firstName: string;
      lastName: string;
      dateOfBirth: string;
      gender: string;
      phoneNumber: string;
    }) =>
      SetupProfile({
        email,
        firstName,
        lastName,
        dateOfBirth,
        gender,
        phoneNumber,
      }),
    onSuccess: () => {
      console.log('success');
      queryClient.invalidateQueries({ queryKey: ['User'] });
    },
    onError: (error) => {
      console.error('Error during profile setup:', error);
      throw error;
    },
  });

  return { mutate };
}
