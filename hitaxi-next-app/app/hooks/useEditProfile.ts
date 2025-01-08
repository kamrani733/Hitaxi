import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditProfile } from '../core/services/api/editProfile-api';
import toast from 'react-hot-toast';

export function useEditProfile() {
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
      dateOfBirth,
      IsDarkModeOn,
    }: {
      email: string;
      firstName: string;
      lastName: string;
      profileImageUrl: string;
      gender: string;
      phoneNumber: string;
      country: string;
      language: string;
      dateOfBirth: string;
      IsDarkModeOn: boolean;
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
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['User'] });
      toast.success('Profile updated successfully');
    },
    onError: (error) => {
      toast.error('Profile not updated successfully');
      throw error;
    },
  });

  isPending
    ? toast.loading('Saving ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
