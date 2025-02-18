import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { CreateCustomer } from '../../api/payment/create-customer';

export function useCreateCustomer() {
  const { mutate, isPending } = useMutation({
    mutationFn: ({ userName, email }: { userName: string; email: string }) => CreateCustomer(userName, email),
    onSuccess: () => {
      // toast.success('Customer created successfully');
    },
    onError: (error) => {
      toast.error('There is a problem with Customer');
      throw error;
    },
  });

  // isPending ? toast.loading('Saving ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
