import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SetupProfile } from '../core/services/api/setupProfile-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useSetupProfile() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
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
      toast.success('Your setup profile has been successfully');
      queryClient.invalidateQueries({ queryKey: ['User'] });
      router.push('/profile');
    },
    onError: (error) => {
      console.error('Error during profile setup:', error);
      toast.success('Setup profle failed');
      throw error;
    },
  });

  isPending
    ? toast.loading('loading ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
