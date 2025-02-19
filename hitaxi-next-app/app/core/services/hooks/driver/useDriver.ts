import { CreateDriverProfile } from '../../api/driver/create-driver';
import { useMutation } from '@tanstack/react-query';
import { Driver } from '@/app/core/types/Driver.type';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useCreateDriverProfile() {
  const router = useRouter();

  const { mutate, isPending, data, error } = useMutation({
    mutationFn: (driverProfile: Driver) => CreateDriverProfile(driverProfile),
    onSuccess: () => {
      //   toast.success('Profile successfully created.');
      router.push('/success');
    },
    onError: (error) => {
      //   router.push('/cancel');
      console.error('Error creating Profile:', error);
    },
  });
  isPending ? toast.loading('Creating Profile ...', { id: 'LoadingToastCreate' }) : toast.dismiss('LoadingToastCreate');
  return { mutate, isPending, data, error };
}
