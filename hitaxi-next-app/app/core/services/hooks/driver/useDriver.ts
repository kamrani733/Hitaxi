import { UpdateDriverProfile } from '../../api/driver/create-driver';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface props {
  LicenseNumber: string;
  LicenseImgUrl: string;
}

export function useUpdateDriverProfile() {
  const router = useRouter();

  const { mutate, isPending, data, error } = useMutation({
    mutationFn: (driverProfile: props) => UpdateDriverProfile(driverProfile),
    onSuccess: () => {
      toast.success('Your Account successfully Updated.');
      router.push('/home');
    },
    onError: (error) => {
      console.error('Error creating Profile:', error);
    },
  });
  isPending
    ? toast.loading('Updating Your Account ...', { id: 'LoadingToastCreate' })
    : toast.dismiss('LoadingToastCreate');
  return { mutate, isPending, data, error };
}
