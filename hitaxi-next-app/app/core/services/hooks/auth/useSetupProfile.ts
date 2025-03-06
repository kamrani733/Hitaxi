import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SetupProfile } from '../../api/profile/setup-profile';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { getItem } from '@/app/core/utils/storage.service';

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

      const isDriver = getItem('isDriver');
      isDriver ? router.push('/driversetup') : router.push('/home');
    },
    onError: (error) => {
      console.error('Error during profile setup:', error);
      toast.success('Setup profle failed');
      throw error;
    },
  });

  isPending ? toast.loading('loading ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
